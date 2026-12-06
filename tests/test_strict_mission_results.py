import json, tempfile, os, unittest
from unittest.mock import patch
from app import App
import batch_review as batch
import conversation_review as review
import mission_report
import after_action

class StrictMissionResults(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.addCleanup(self.tmp.cleanup)
        with patch('app.Audio'),patch('app.threading.Thread'):self.a=App(os.path.join(self.tmp.name,'db'))
        self.db=self.a.db;self.addCleanup(self.db.close)
        self.db.execute("INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES('chat-base',1,2)")
        cur=self.db.execute("INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES('chat-base','SELF',1,2,?, '[5]','[]')",("I'm working on my pronunciation.",))
        self.a.mastery.record_attempt(dict(status='PASS',evidence_ids=[cur.lastrowid]),5,'chat-base',None,1,{'id':cur.lastrowid,'text':"I'm working on my pronunciation."},True)
        self.sid='chat-strict'
        self.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at,hint_state_json) VALUES(?,?,?,?)',(self.sid,10,30,json.dumps({'selected':[5],'attempt_stages':{'5':2}})))
        self.db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(self.sid,))
        self.db.commit()
    def turn(self,text,role='SELF'):
        t=self.db.execute('SELECT COALESCE(MAX(end),10)+4 FROM turns').fetchone()[0]
        c=self.db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(self.sid,role,t,t+1,text,'[5]','[]'));self.db.commit();return c.lastrowid
    def result(self,tid,text,**kw):
        return dict(mission_id=5,self_id=tid,evidence_ids=[tid],actual_phrase=text,**kw)
    def analyze(self,results,**kw):
        with patch('app.api',return_value=dict(summary_ja='指導',results=results,**kw)) as api:
            self.a.analyze_session(self.sid);api.assert_called_once()
        self.assertEqual(self.db.execute('SELECT status FROM conversation_analyses WHERE session_id=?',(self.sid,)).fetchone()[0],'complete')
        return review.detail(self.db,self.sid)
    def test_reported_wrong_passes_without_required_criteria_never_credit(self):
        texts=['But how long have you been working in your job?',"I admire you. Actually, I'm working on my pronunciation."]
        ids=[self.turn(t) for t in texts]
        data=self.analyze([self.result(ids[0],texts[0],status='PASS',criteria={'target':False}),self.result(ids[1],texts[1],status='PASS',criteria={'target':True})]);self.assertEqual(self.a.stage(5),2)
        self.assertEqual(len(data['attempts']),1);self.assertEqual(data['mission_results'][0]['status'],'HOLD');self.assertEqual(data['attempts'][0]['credited'],0)
    def test_reported_correctly_failed_reason_shows_actual_and_model(self):
        a='But how long have you been working in your job?';b="I admire you. Actually, I'm working on my pronunciation.";i=self.turn(a);j=self.turn(b)
        corrected="I'm working on my pronunciation because [your reason]."
        data=self.analyze([self.result(i,a,status='SKIP'),self.result(j,b,status='FAIL',issue='reason',corrected_text=corrected)])
        r=data['mission_results'][0];self.assertEqual(r['status'],'FAIL');self.assertEqual(r['actual_phrase'],b);self.assertEqual(r['corrected_phrase'],corrected);self.assertEqual(r['attempt_stage'],2);self.assertEqual(self.a.stage(5),2)
        self.a.s['post_training']={'sid':self.sid,'stage':'instruction'};self.assertEqual(after_action.snapshot(self.a)['mission_results'][0],r)
    def test_one_judgment_even_if_model_returns_multiple_valid_passes(self):
        texts=["I'm working on my pronunciation because I want to sound natural.","I'm working on my English because I want to talk to more people."]
        results=[self.result(self.turn(t),t,status='PASS',criteria={'target':True,'reason':t.split('because ')[1]}) for t in texts]
        data=self.analyze(results);self.assertEqual(len(data['attempts']),1);self.assertEqual(data['attempts'][0]['credited'],1);self.assertEqual(data['mission_results'][0]['actual_phrase'],texts[0]);self.assertEqual(data['mission_results'][0]['reason'],'');self.assertEqual(self.a.stage(5),3)
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM judgments WHERE session=?',(self.sid,)).fetchone()[0],1)
    def test_deepening_uses_actual_text_from_ids(self):
        partner='I have to train new employees.';own='Oh, nice.';i=self.turn(partner,'PARTNER');j=self.turn(own)
        example="What's the hardest part of training new employees?"
        data=self.analyze([],deepening=[{'partner_turn_id':i,'self_turn_id':j,'reaction_example':example}])
        self.assertEqual(data['analysis']['result']['deepening'],[])
    def test_stage_at_session_start_is_frozen(self):
        t="I'm working on my pronunciation.";self.turn(t)
        self.db.execute('UPDATE mission_mastery SET mastery_level=2 WHERE mission_id=5');self.db.commit()
        self.assertEqual(batch.prepare(self.a,self.sid,self.a.turns(self.sid))[2][0]['attempt_stage'],2)
    def test_targeted_repair_preserves_original_evidence_and_rebuilds_mastery(self):
        import repair_reported_005 as fix
        text="I admire you. Actually, I'm working on my pronunciation."
        tid=self.turn(text);wrong=dict(status='PASS',depth_rule=True,actual_phrase=text,successful_phrase=text,evidence_ids=[tid])
        aid=self.a.mastery.record_attempt(wrong,5,self.sid,None,2,{'id':tid,'text':text},True)
        self.assertEqual(self.a.stage(5),3);self.assertIn(aid,fix.matches(self.db))
        self.assertEqual(fix.repair(self.db,[aid]),1);self.assertEqual(self.a.stage(5),2)
        row=dict(self.db.execute('SELECT * FROM mission_attempts WHERE id=?',(aid,)).fetchone());self.assertEqual(row['status'],'FAIL');self.assertEqual(row['credited'],0);self.assertEqual(json.loads(row['evaluation_json'])['repair_previous_evaluation'],wrong)
        self.assertEqual(self.db.execute('SELECT text FROM turns WHERE id=?',(tid,)).fetchone()[0],text)
        self.assertNotIn(aid,fix.matches(self.db))
    def test_old_duplicates_shown_once_without_changing_storage(self):
        for text in ["I'm working on my pronunciation because I want to be understood.","I'm working on my English because I want to talk to people."]:
            tid=self.turn(text);self.a.mastery.record_attempt(dict(status='PASS',depth_rule=True,actual_phrase=text,evidence_ids=[tid]),5,self.sid,None,2,{'id':tid,'text':text},True)
        old=[dict(r) for r in self.db.execute('SELECT * FROM mission_attempts WHERE session_id=?',(self.sid,))];self.assertEqual(len(old),2)
        recent=[r for r in self.a.snapshot()['attempts'] if r['session_id']==self.sid];self.assertEqual(len(recent),1);self.assertEqual(recent[0]['status'],'PASS');self.assertEqual(recent[0]['credited'],1)
        self.assertEqual(old,[dict(r) for r in self.db.execute('SELECT * FROM mission_attempts WHERE session_id=?',(self.sid,))])
    def test_both_result_views_show_actual_and_model_not_internal_reason(self):
        import shutil,subprocess
        from pathlib import Path
        if not shutil.which('node'):self.skipTest('Node unavailable')
        script=r'''const fs=require('fs'),vm=require('vm'),assert=require('assert');const nodes={},window={};function el(tag){return {tag,children:[],style:{},textContent:'',append(...xs){this.children.push(...xs)},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(type,fn){this[type]=fn},open:false,showModal(){this.open=true},close(){this.open=false},classList:{toggle(){}}}};const document={createElement:el,getElementById(id){return nodes[id]??=el(id)}};const ctx={document,window};vm.createContext(ctx);const rows=[{mission_id:5,phrase:"I'm working on ...",attempt_stage:2,status:'FAIL',issue:'reason',actual_phrase:'I am working on my pronunciation.',corrected_phrase:'I am working on my pronunciation because [your reason].',reason:'今回の成功を計上した。'}];ctx.rows=rows;vm.runInContext(fs.readFileSync('web/post-training.js','utf8'),ctx);window.PostTraining.render({sid:'chat-test',stage:'instruction',status:'complete',result:{summary_ja:'指導'},mission_results:rows});const h=nodes['post-body'].innerHTML;assert(h.includes('実際の発言'));assert(h.includes('任務達成例'));assert(h.includes(rows[0].corrected_phrase));assert(!h.includes(rows[0].reason));const src=fs.readFileSync('web/conversation-review.js','utf8').split("$('refresh').onclick=")[0];vm.runInContext(src+`\ndata={sid:'chat-test',session:{},analysis:{status:'complete',result:{summary_ja:'指導'}},drills:[],turns:[],mission_results:rows};tab='missions';render();`,ctx);function texts(x){return [x.textContent,...x.children.flatMap(texts)]};const t=texts(nodes['review-detail']);assert(t.includes(rows[0].actual_phrase));assert(t.includes(rows[0].corrected_phrase));assert(!t.includes(rows[0].reason));'''
        subprocess.run(['node','-e',script],cwd=Path(__file__).resolve().parents[1],check=True)
