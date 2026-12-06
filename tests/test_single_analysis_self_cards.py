import json,os,tempfile,time,unittest
from unittest.mock import patch
from app import App
from instant_drills_v2.core import Drill
from instant_drills_v2.self_service import SelfService
from conversation_review import detail
from test_conversation_review import RESULT
import batch_review

class SimpleTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup);self.path=os.path.join(tmp.name,'db')
        with patch('app.Audio'),patch('app.threading.Thread'):self.a=App(self.path)
        self.addCleanup(self.a.db.close);self.db=self.a.db;self.a.audio.pending=0
        self.sid='chat-batch'
        self.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at,hint_state_json) VALUES(?,?,?,?)',(self.sid,1,20,'{"selected":[3],"hidden":[],"ever_visible":[3]}'))
        self.db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(self.sid,))
        self.add(1,'I grew up in Chiba.',1)
        self.add(99,'I was grew up in Chiba.',18,selected='[]')
        self.db.commit()
    def add(self,i,text,start,selected='[3]',hidden='[]'):
        self.db.execute('INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)',(i,self.sid,'SELF',start,start+1,text,selected,hidden))
    def result(self,i,meaning='Chiba',status='PASS'):
        return dict(mission_id=3,self_id=i,partner_id=None,evidence_ids=[i],status=status,criteria={'target':True},actual_phrase=(self.db.execute('SELECT text FROM turns WHERE id=?',(i,)).fetchone() or [''])[0],grammar_ok=status=='PASS',naturalness_ok=True,meaning_ok=True,context_ok=True,objective_ok=True,asr_uncertain=False,semantic_summary=meaning,reason_ja='判定')
    def response(self,*results):return dict(summary_ja='総評',results=list(results),grammar=[dict(turn_id=99,original='I was grew up in Chiba.',corrected='I grew up in Chiba.',japanese_translation='千葉で育った。',rule_ja='be動詞を入れるな。',error_types=['be_verb'])])
    def test_one_call_all_results_saved_and_no_rerun(self):
        with patch('app.api',return_value=self.response(self.result(1))) as api:
            self.a.analyze_session(self.sid);self.a.analyze_session(self.sid);api.assert_called_once()
        self.assertEqual(self.a.mastery.mastery(3)['mastery_level'],1)
        self.assertEqual(detail(self.db,self.sid)['analysis']['status'],'complete');self.assertEqual(len(self.a.load_drills('all')),1)
    def test_no_api_while_recording(self):
        self.a.s['config'].update(mic=1,partner=2);self.a.select([3]);self.a.start()
        with patch('app.api') as api,patch('app.time.monotonic',return_value=10000):self.a.clock_tick();api.assert_not_called()
    def test_waits_for_transcription(self):
        self.a.pending_close=True;self.a.close_context=self.sid;self.a.audio.pending=1
        with patch.object(self.a,'queue_analysis') as q,patch('app.time.monotonic',return_value=100):self.a.clock_tick();q.assert_not_called()
        self.a.audio.pending=0
        with patch.object(self.a,'queue_analysis') as q,patch('app.time.monotonic',return_value=104):self.a.clock_tick();q.assert_called_once_with(self.sid)
    def test_multiple_passes_only_one_assigned_level(self):
        self.add(2,'I grew up playing soccer.',7);self.add(3,'I grew up in a big family.',13);self.db.commit()
        with patch('app.api',return_value=self.response(self.result(3,'family'),self.result(1),self.result(2,'soccer'))) as api:self.a.analyze_session(self.sid);api.assert_called_once()
        self.assertEqual(self.a.mastery.mastery(3)['mastery_level'],1)
        self.assertEqual(sum(x['credited'] for x in self.a.mastery.attempts(3)),1)
    def test_fake_candidate_ignored(self):
        with patch('app.api',return_value=self.response(self.result(999),dict(self.result(1),mission_id=5))):self.a.analyze_session(self.sid)
        self.assertFalse(self.a.mastery.attempts(3));self.assertFalse(self.a.mastery.attempts(5))
    def test_invalid_response_rolls_back(self):
        with patch('app.api',return_value=self.response(self.result(1))),patch('app.review.save_result',side_effect=RuntimeError('write error')):self.a.analyze_session(self.sid)
        self.assertFalse(self.a.mastery.attempts(3));self.assertEqual(detail(self.db,self.sid)['analysis']['status'],'error')
    def test_failed_attempt_can_retry_initial_analysis(self):
        with patch('app.api',side_effect=RuntimeError('offline')):self.a.analyze_session(self.sid)
        with patch('app.api',return_value=self.response(self.result(1))) as api:self.a.analyze_session(self.sid);api.assert_called_once()
        self.assertEqual(self.a.mastery.mastery(3)['mastery_level'],1)
    def test_complete_reanalysis_endpoint_blocked(self):
        with patch('app.api',return_value=self.response(self.result(1))):self.a.analyze_session(self.sid)
        with patch.dict(os.environ,{'OPENAI_API_KEY':'mock'}),patch('app.api') as api:
            with self.assertRaisesRegex(ValueError,'分析済み'):self.a.request_analysis(self.sid)
            api.assert_not_called()
    def test_deselected_not_evaluated(self):
        self.add(2,'I grew up playing soccer.',7,selected='[]');self.db.commit()
        with patch('app.api',return_value=self.response(self.result(2))) as api:self.a.analyze_session(self.sid);self.assertEqual(len(api.call_args.args[1]['candidates']),1)
        self.assertFalse(self.a.mastery.attempts(3))
    def test_failure_recorded_and_cards_generated(self):
        self.db.execute("UPDATE turns SET selected='[3]' WHERE id=99");self.db.commit()
        with patch('app.api',return_value=self.response(self.result(99,status='FAIL'))):self.a.analyze_session(self.sid)
        self.assertEqual(self.a.mastery.attempts(3)[0]['status'],'FAIL');self.assertEqual(len(self.a.load_drills('all')),1)
    def test_self_card_no_api_no_mic_and_persistence(self):
        with patch('app.api',return_value=self.response(self.result(1))):self.a.analyze_session(self.sid)
        d=self.a.drills;self.assertIsInstance(d,SelfService)
        with patch('app.api') as api:
            r=d.new_round('normal','all');c=d.begin(r['round_id'])['card'];self.assertNotIn('answer',c)
            with self.assertRaises(ValueError):d.grade(c['id'],'PASS')
            shown=d.reveal(c['id'])['card'];self.assertEqual(shown['answer']['reference_answer'],'I grew up in Chiba.');self.assertTrue(shown['answer']['explanation_ja'])
            d.grade(c['id'],'FAIL');d.grade(c['id'],'FAIL');api.assert_not_called()
        self.a.audio.start.assert_not_called();self.assertEqual(len(d.store.history()),1);self.assertEqual(d.store.history()[0]['result']['grading_method'],'self');self.assertEqual(d.new_round('wrong','all')['total'],1)
        self.assertEqual(self.a.mastery.mastery(3)['mastery_level'],1)
    def test_card_ui_omits_pattern_even_for_old_cards(self):
        from pathlib import Path
        root=Path(__file__).resolve().parents[1]/'instant_drills_v2'/'web'
        self.assertNotIn('id="pattern"',(root/'index.html').read_text())
        self.assertNotIn("text('pattern'",(root/'app.js').read_text())
        self.assertNotIn('構文：',(root/'app.js').read_text())
        self.assertIn("text('explanation',a?.explanation_ja)",(root/'app.js').read_text())
    def test_self_card_streak(self):
        d=SelfService(db_path=self.path,load_drills=lambda _: [Drill('a','一','one'),Drill('b','二','two')]);r=d.new_round('streak')
        for status in ('PASS','FAIL','PASS','PASS'):
            c=d.begin(r['round_id'])['card'];d.reveal(c['id']);last=d.grade(c['id'],status)
        self.assertTrue(last['round']['done']);self.assertEqual(last['round']['streak'],2)
    def test_http_self_card_and_removed_endpoints(self):
        from urllib.request import urlopen,Request
        from urllib.error import HTTPError
        from http.server import ThreadingHTTPServer
        from app import Handler,TOKEN
        import threading
        with patch('app.api',return_value=self.response(self.result(1))):self.a.analyze_session(self.sid)
        server=ThreadingHTTPServer(('127.0.0.1',0),Handler);server.app=self.a;server.legacy_test_mode=True
        th=threading.Thread(target=server.serve_forever,daemon=True);th.start()
        try:
            base=f'http://127.0.0.1:{server.server_port}'
            def get(p):
                with urlopen(base+p) as f:return json.load(f)
            token=get('/api/instant-v2/state')['csrf']
            def post(p,b,header='X-Drill-Token',t=token):
                with urlopen(Request(base+p,data=json.dumps(b).encode(),headers={header:t,'Content-Type':'application/json'})) as f:return json.load(f)
            with patch('app.api') as api:
                r=post('/api/instant-v2/round',{'mode':'normal','source':'all'})
                c=post('/api/instant-v2/begin',{'round_id':r['round_id']})['card'];self.assertNotIn('answer',c)
                self.assertIn('answer',post('/api/instant-v2/reveal',{'attempt_id':c['id']})['card'])
                self.assertTrue(post('/api/instant-v2/grade',{'attempt_id':c['id'],'status':'PASS'})['round']['done'])
                for path,header,t in [('/api/review/rejudge','X-Spartan-Token',TOKEN),('/api/review/analyze','X-Spartan-Token',TOKEN),('/api/instant-v2/mark','X-Drill-Token',token)]:
                    with self.assertRaises(HTTPError):post(path,{'sid':self.sid},header,t)
                api.assert_not_called()
            self.assertEqual(len(get('/api/instant-v2/history')['attempts']),1)
        finally:server.shutdown();server.server_close();th.join()
