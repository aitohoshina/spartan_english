import json, os, tempfile, unittest, shutil, subprocess
from pathlib import Path
from unittest.mock import patch
from app import App
import batch_review as batch

class MeaningFeedbackTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup)
        with patch('app.Audio'),patch('app.threading.Thread'):
            self.a=App(os.path.join(tmp.name,'db'))
        self.db=self.a.db;self.addCleanup(self.db.close)
    def turn(self,i,sid,text):
        self.db.execute('INSERT OR IGNORE INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(sid,1,20))
        self.db.execute('INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)',(i,sid,'SELF',i,i+.1,text,'[5]','[]'))
        self.db.commit()
    def old(self,i,stage,meaning,phrase):
        sid=f'chat-old-{i}';self.turn(i,sid,phrase)
        self.a.mastery.record_attempt(dict(status='PASS',semantic_summary=meaning,evidence_ids=[i],successful_phrase=phrase,reason_ja='work on ～の正しい使い方を示している'),5,sid,None,stage,{'id':i,'text':phrase},True)
        return self.a.mastery.attempts(5)[-1]['id']
    def test_same_topic_with_reason_advances_without_prior_payload(self):
        self.old(1,1,'improving pronunciation',"I'm working on my pronunciation.")
        sid='chat-now';phrase="I'm working on my pronunciation because I want to be understood.";self.turn(2,sid,phrase)
        self.db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(sid,));self.db.commit()
        r=dict(mission_id=5,self_id=2,evidence_ids=[2],status='PASS',actual_phrase=phrase,criteria={'target':True,'reason':'because I want to be understood'})
        with patch('app.api',return_value=dict(summary_ja='発音について話した。',results=[r])) as api:
            self.a.analyze_session(sid);api.assert_called_once()
            payload=api.call_args.args[1];self.assertEqual(payload['missions'][0]['attempt_stage'],2);self.assertNotIn('previous',payload['missions'][0])
        s=self.a.snapshot();self.assertEqual(s['mastery'][5]['mastery_level'],2);self.assertEqual(s['success_history'][5]['2'][0]['phrase'],phrase)
        self.assertEqual(s['attempts'][0]['actual_phrase'],phrase);self.assertEqual(s['attempts'][0]['reason'],'')
    def test_failure_missing_reason_model_is_not_grammar_error(self):
        self.old(1,1,'a',"I'm working on my pronunciation.");sid='chat-fail';phrase="I'm working on my pronunciation.";self.turn(2,sid,phrase)
        g,c,m=batch.prepare(self.a,sid,self.a.turns(sid));r=dict(mission_id=5,self_id=2,evidence_ids=[2],status='FAIL',issue='reason',actual_phrase=phrase,corrected_text=phrase[:-1]+' because [your reason].')
        review={'grammar':[],'naturalness':[]};batch.apply(self.a,sid,g,c,{'results':[r]},review);self.db.commit()
        s=self.a.snapshot();self.assertEqual(s['mastery'][5]['mastery_level'],1);self.assertEqual(s['attempts'][0]['issue'],'reason');self.assertEqual(s['attempts'][0]['corrected_phrase'],r['corrected_text']);self.assertFalse(review['grammar'])
    def test_actual_and_corrected_from_linked_correction(self):
        sid='chat-fail';self.turn(1,sid,'I am working pronunciation.');raw=self.a.turns(sid);g,c,m=batch.prepare(self.a,sid,raw)
        # Explicit fixture: candidate detection is intentionally independent of this test.
        c=[dict(mission_id=5,self_id=1,group_ids=[1])];g[0]['group_ids']=[1]
        r=dict(mission_id=5,self_id=1,evidence_ids=[1],status='FAIL',grammar_ok=False,naturalness_ok=True,meaning_ok=True,context_ok=True,objective_ok=True,asr_uncertain=False,reason_ja='前置詞 on を入れろ。')
        corr=dict(turn_id=1,turn_ids=[1],original='working pronunciation',corrected='working on my pronunciation',japanese_translation='発音に取り組んでいる。')
        batch.apply(self.a,sid,g,c,{'results':[r]},{'grammar':[corr],'naturalness':[]});self.db.commit()
        result=self.a.snapshot()['attempts'][0];self.assertEqual(result['actual_phrase'],corr['original']);self.assertEqual(result['corrected_phrase'],corr['corrected'])
    def test_prompt_depth_requirements(self):
        self.assertIn('One PASS completes that stage',batch.PROMPT);self.assertIn('add a concrete example',batch.PROMPT);self.assertIn('no grammar errors or genuine hesitation',batch.PROMPT)
    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_history_ui_not_generic_praise(self):
        script=r'''const vm=require('vm'),fs=require('fs'),assert=require('assert');const src=fs.readFileSync('web/app.js','utf8');const head=src.slice(src.indexOf('const $='),src.indexOf('async function get'));const fn=src.slice(src.indexOf('function judgmentHistory('),src.indexOf('function detail('));vm.runInNewContext(head+fn+`
const h=judgmentHistory([{status:'PASS',actual_phrase:"I'm working on my pronunciation.",reason:'work on ～の正しい使い方を示している'},{status:'FAIL',actual_phrase:'I am working pronunciation.',corrected_phrase:'I am working on my pronunciation.',reason:'generic'},{status:'DUPLICATE',actual_phrase:'I am working on pronunciation.'}]);assert(h.includes('実際の発言'));assert(h.includes('修正後'));assert(h.includes('I am working on my pronunciation.'));assert(h.includes('旧判定'));assert(!h.includes('正しい使い方'));assert(!h.includes('generic'));`,{assert});'''
        subprocess.run(['node','-e',script],check=True,cwd=Path(__file__).resolve().parents[1])
