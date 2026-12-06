import os,json,tempfile,unittest
from unittest.mock import patch
from app import App
from batch_review import PROMPT

class DepthTrainingTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.addCleanup(self.tmp.cleanup)
        self.path=os.path.join(self.tmp.name,'db')
        self.a=self.open();self.addCleanup(lambda:self.a.db.close());self.n=0
    def open(self):
        with patch('app.Audio'),patch('app.threading.Thread'):return App(self.path)
    def analyze(self,text,status='PASS',issue=None,corrected=None,hidden=False,disfluencies=None):
        self.n+=1;sid=f'chat-depth-{self.n}';db=self.a.db;ids='[5]' if hidden else '[]'
        db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at,hint_state_json) VALUES(?,?,?,?)',(sid,1,2,json.dumps({'selected':[5],'hidden':[5] if hidden else [],'ever_visible':[] if hidden else [5]})))
        db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(sid,))
        cur=db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(sid,'SELF',1,2,text,'[5]',ids));tid=cur.lastrowid;db.commit()
        expected_stage=self.a.stage(5)
        result={'mission_id':5,'self_id':tid,'evidence_ids':[tid],'status':status,'actual_phrase':text}
        if status=='PASS':
            result['criteria']={'target':True}
            if expected_stage>=2:result['criteria']['reason']='because I want to be understood'
            if expected_stage>=3:result['criteria'].update(example='people sometimes ask me to repeat myself',fluent=True)
        if issue:result['issue']=issue
        if corrected:result['corrected_text']=corrected
        resp={'summary_ja':'発音について話した。','results':[result],'grammar':[],'naturalness':[]}
        if disfluencies:resp['disfluencies']=[dict(x,turn_ids=[tid]) for x in disfluencies]
        with patch('app.api',return_value=resp) as api:
            self.a.analyze_session(sid);api.assert_called_once();payload=api.call_args.args[1];mission=payload['missions'][0]
            self.assertEqual(mission['attempt_stage'],expected_stage);self.assertNotIn('previous',mission)
        self.assertEqual(db.execute('SELECT status FROM conversation_analyses WHERE session_id=?',(sid,)).fetchone()[0],'complete')
        return self.a.snapshot()
    def test_three_levels_one_pass_each_same_topic_and_failed_steps(self):
        base="I'm working on my pronunciation.";why="I'm working on my pronunciation because I want to be understood.";full=why+" For example, people sometimes ask me to repeat myself."
        self.assertEqual(self.analyze(base)['mastery'][5]['mastery_level'],1)
        s=self.analyze(base,'FAIL','reason',why);self.assertEqual(s['mastery'][5]['mastery_level'],1);self.assertEqual(s['attempts'][0]['corrected_phrase'],why)
        self.assertEqual(self.analyze(why)['mastery'][5]['mastery_level'],2)
        s=self.analyze(why,'FAIL','example',full,True);self.assertEqual(s['mastery'][5]['mastery_level'],2)
        s=self.analyze(full,hidden=False);self.assertEqual(s['mastery'][5]['mastery_level'],2);self.assertEqual(s['attempts'][0]['status'],'HOLD')
        s=self.analyze(full,hidden=True);self.assertEqual(s['mastery'][5]['mastery_level'],3)
        self.assertEqual([s['success_history'][5][str(i)][0]['phrase'] for i in range(1,4)],[base,why,full]);self.assertEqual(s['mastery'][5]['stage_progress'],'Lv.2 1/1 · Lv.3 1/1')
    def test_old_records_are_preserved_without_pretending_new_criteria(self):
        self.analyze("I'm working on my pronunciation.")
        # Simulate an already-earned state from the old program, with old partial history.
        db=self.a.db;db.execute("DELETE FROM mastery_rule_meta WHERE key LIKE 'depth_%'")
        db.execute("UPDATE mission_mastery SET mastery_level=2,level2_completed_at=42 WHERE mission_id=5")
        db.execute("UPDATE mission_attempts SET evaluation_json=? WHERE mission_id=5",(json.dumps({'successful_phrase':'A summary, not a quote'}),));db.commit()
        old=[tuple(x) for x in db.execute('SELECT * FROM mission_attempts')];db.close();self.a=self.open()
        s=self.a.snapshot();self.assertEqual(s['mastery'][5]['mastery_level'],2);self.assertEqual(s['mastery'][5]['old_mastery_level'],2);self.assertEqual(s['success_history'][5]['2'],[]);self.assertEqual(s['success_history'][5]['1'][0]['phrase'],"I'm working on my pronunciation.");self.assertEqual(old,[tuple(x) for x in self.a.db.execute('SELECT * FROM mission_attempts')])
        self.n+=1;s=self.analyze("I'm working on my pronunciation because I want to be understood. For example, people sometimes ask me to repeat myself.",hidden=True);self.assertEqual(s['mastery'][5]['mastery_level'],3);self.assertEqual(old,[tuple(x) for x in self.a.db.execute('SELECT * FROM mission_attempts WHERE id=1')])
    def test_fluency_failure_reuses_correction_without_new_api(self):
        self.analyze("I'm working on my pronunciation.")
        self.analyze("I'm working on my pronunciation because I want to be understood.")
        raw="I'm working on my pronunciation because I, I want to be understood."
        s=self.analyze(raw,'FAIL','fluency',hidden=True,disfluencies=[{'kind':'restart','actual_text':'I, I want to be understood.','corrected':'I want to be understood.','japanese_translation':'理解してもらいたい。','advice_ja':'一息で言え。'}]);self.assertEqual(s['mastery'][5]['mastery_level'],2);self.assertEqual(s['attempts'][0]['actual_phrase'],'I, I want to be understood.');self.assertEqual(s['attempts'][0]['corrected_phrase'],'I want to be understood.')
    def test_prompt_removed_old_fields(self):
        schema=PROMPT.split('Schema (omit optional fields when irrelevant):\n',1)[1].split('\n',1)[0];fields=json.loads(schema)['results'][0]
        for field in ('semantic_summary','semantic_category','reason_ja','training_instruction_ja','successful_phrase','content_ja'):self.assertNotIn(field,fields)
        self.assertNotIn('prior_duplicates',json.loads(schema));self.assertIn('One PASS completes that stage',PROMPT)
