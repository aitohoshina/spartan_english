import json, os, tempfile, unittest, shutil, subprocess
from pathlib import Path
from unittest.mock import patch
from app import App
from conversation_review import validated, detail
import batch_review, after_action, weakness_review

class CoherentFeedbackTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup)
        with patch('app.Audio'),patch('app.threading.Thread'):self.a=App(os.path.join(tmp.name,'db'))
        self.addCleanup(self.a.db.close);self.db=self.a.db;self.sid='chat-feedback'
        self.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(self.sid,1,5))
        self.db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(self.sid,))
        for i,role,t in [(1,'SELF','I grew up'),(2,'SELF','countryside.')]:
            self.db.execute('INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)',(i,self.sid,role,i,i+.5,t,'[3]','[]'))
        self.db.commit();self.a.s['post_training']={'sid':self.sid,'stage':'instruction'}
        self.correction={'turn_id':2,'turn_ids':[1,2],'original':'I grew up countryside.','corrected':'I grew up in the countryside.','japanese_translation':'田舎で育った。','reason_ja':'countryside の前に in the を入れろ。','error_types':['article','preposition']}
        self.mission={'mission_id':3,'self_id':2,'partner_id':None,'evidence_ids':[1,2],'status':'FAIL','grammar_ok':False,'naturalness_ok':True,'meaning_ok':True,'context_ok':True,'objective_ok':True,'asr_uncertain':False,'reason_ja':'冠詞が欠けている。','semantic_summary':'rural childhood'}
    def run_response(self,r):
        with patch('app.api',return_value=r) as api:self.a.analyze_session(self.sid);api.assert_called_once()
        self.assertEqual(detail(self.db,self.sid)['analysis']['status'],'complete')
        return after_action.snapshot(self.a)
    def response(self,corrections=None,mission=None):return {'summary_ja':'語句を正確に使え。','grammar':corrections or [],'naturalness':[],'results':[self.mission if mission is None else mission]}
    def test_split_failure_correction_shared_by_review_and_drill(self):
        p=self.run_response(self.response([self.correction]));a=p['result'];self.assertEqual(a['grammar'][0]['turn_ids'],[1,2]);self.assertEqual(p['attempts'][0]['status'],'FAIL');self.assertEqual(p['attempts'][0]['correction_turn_ids'],[1,2]);self.assertEqual(a['drill_candidates'][0]['reference_answer'],self.correction['corrected']);self.assertEqual(len(self.a.load_drills('all')),1);self.assertEqual(weakness_review.snapshot(self.db)['groups'][0]['occurrences'],1)
    def test_recover_missing_split_ids_without_second_call(self):
        c=dict(self.correction);c.pop('turn_ids');p=self.run_response(self.response([c]));self.assertEqual(p['result']['grammar'][0]['turn_ids'],[1,2]);self.assertEqual(p['attempts'][0]['status'],'FAIL')
    def test_mission_only_correction_reused(self):
        m=dict(self.mission,original_text=self.correction['original'],corrected_text=self.correction['corrected'],japanese_translation=self.correction['japanese_translation']);p=self.run_response(self.response(mission=m));self.assertEqual(len(p['result']['grammar']),1);self.assertEqual(len(self.a.load_drills('all')),1)
    def test_missing_correction_cannot_be_claimed_as_grammar_failure(self):
        p=self.run_response(self.response());self.assertEqual(p['attempts'][0]['status'],'HOLD');self.assertTrue(p['result']['analysis_issues']);self.assertEqual(p['result']['grammar'],[])
    def test_objective_failure_does_not_invent_language_error(self):
        m=dict(self.mission,grammar_ok=True,objective_ok=False,reason_ja='目的未達成');p=self.run_response(self.response(mission=m));self.assertEqual(p['attempts'][0]['status'],'FAIL');self.assertEqual(p['result']['grammar'],[]);self.assertFalse(p['result'].get('analysis_issues'))
    def test_substantive_partner_interruption_cannot_be_joined(self):
        turns=self.a.turns(self.sid)+[dict(id=3,role='PARTNER',start=1.6,end=1.8,text='Where do you live?')];r=validated(self.response([self.correction]),turns);self.assertFalse(r['grammar']);self.assertTrue(r['analysis_issues'])
    def test_disfluency_repair_becomes_card_not_grammar_count(self):
        c={'turn_ids':[1,2],'actual_text':'I grew up countryside.','kind':'restart','corrected':'I grew up in the countryside.','japanese_translation':'田舎で育った。','advice_ja':'まとめて言え。'};r=validated({'summary_ja':'確認','disfluencies':[c]},self.a.turns(self.sid));self.assertEqual(r['grammar'],[]);self.assertEqual(r['drill_candidates'][0]['reference_answer'],c['corrected'])
    def test_old_failure_recovery_does_not_reanalyze(self):
        # Persisted historic mission correction; original transcript and scoring unchanged.
        p=self.run_response(self.response([self.correction]));self.db.execute("UPDATE conversation_analyses SET analysis_json=? WHERE session_id=?",(json.dumps({'summary_ja':'old','grammar':[],'naturalness':[]}),self.sid));self.db.commit()
        with patch('app.api') as api:p=after_action.snapshot(self.a);api.assert_not_called()
        self.assertEqual(p['result']['grammar'][0]['corrected'],self.correction['corrected']);self.assertEqual(p['result']['grammar'][0]['japanese_translation'],self.correction['japanese_translation']);self.assertEqual(p['attempts'][0]['status'],'FAIL')
    def test_local_priority_does_not_copy_generic_ai_order(self):
        r=self.response([self.correction]);r['priority_next_ja']=['汎用命令'];p=self.run_response(r);self.assertEqual(p['result']['priority_next_ja'],[self.correction['reason_ja']]);self.assertIn('No fixed UI text, separate flashcards',batch_review.PROMPT)
    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_rendered_instruction_and_repetition(self):
        p=self.run_response(self.response([self.correction]));script=r'''
const vm=require('vm'),fs=require('fs'),assert=require('assert');const nodes={};const window={};const document={getElementById(id){return nodes[id]??=( {open:false,showModal(){this.open=true},close(){this.open=false},addEventListener(){},classList:{toggle(){}}} )}};
vm.runInNewContext(fs.readFileSync('web/post-training.js','utf8'),{window,document});const p=JSON.parse(fs.readFileSync(0,'utf8'));window.PostTraining.render(p);let html=nodes['post-body'].innerHTML;assert(html.includes('任務結果'));assert(!html.includes('指令の結果'));assert(!html.includes('post-orders'));assert(html.includes('I grew up in the countryside.'));assert(html.includes('田舎で育った。'));assert(html.includes('countryside の前に in the を入れろ。'));p.stage='practice';window.PostTraining.render(p);html=nodes['post-body'].innerHTML;assert(html.includes('10回ずつ'));assert(html.includes('I grew up countryside.'));assert(html.includes('I grew up in the countryside.'));assert(html.includes('田舎で育った。'));p.result={summary_ja:'old',analysis_issues:['missing'],grammar:[],naturalness:[]};p.stage='instruction';window.PostTraining.render(p);html=nodes['post-body'].innerHTML;assert(!html.includes('明確な文法ミス・表現改善は検出されなかった'));assert(html.includes('修正文を取得できていない'));
''';subprocess.run(['node','-e',script],input=json.dumps(p,ensure_ascii=False),text=True,check=True,cwd=Path(__file__).resolve().parents[1])
