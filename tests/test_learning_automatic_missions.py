import unittest, json, threading
from urllib.request import urlopen, Request
from urllib.error import HTTPError
from unittest.mock import patch
import test_learning
import auto_missions, learning
from app import Handler, ThreadingHTTPServer, TOKEN

class AutoLearningTests(unittest.TestCase):
    def setUp(self):
        self.case=test_learning.LearningTests(); self.case.setUp(); self.addCleanup(self.case.doCleanups); self.a=self.case.a
    def current(self):return [m['id'] for m in auto_missions.assignments(self.a.db)]
    def test_five_fixed_until_pass_and_no_manual_inputs(self):
        initial=self.current();self.assertEqual(initial,[f'auto-{i:03d}' for i in range(1,6)])
        sid=self.case.capture();p=learning.packet(self.a.db,sid);self.assertEqual([m['id'] for m in p['missions']],initial)
        self.assertEqual(self.current(),initial)
        d=self.case.fixture(sid);learning.import_result(self.a.db,d);self.assertEqual(self.current(),initial)
        # Use real evidence from a different conversation for the passed mission.
        with patch.dict('os.environ',{'OPENAI_API_KEY':''}), patch('theme_missions.assignment',side_effect=lambda db,*a: {'learning_topic':'Culture','learning_targets':auto_missions.assignments(db)}):self.a.action('learning/start',{'mode':'train','target_ids':[9999]})
        active=self.a.s['active'];sid=active['id'];self.assertEqual([m['id'] for m in active['missions']],initial)
        self.a.on_turn(sid,'SELF',1,2,'I am struggle to speak English.')
        self.a.on_turn(sid,'PARTNER',2,3,'I have trouble speaking English too.')
        self.a.on_turn(sid,'SELF',3,4,'I can relate to that. I get nervous too.')
        self.a.action('stop',{});self.a.last_scan=0;self.a.clock_tick();d=self.case.fixture(sid)
        # Fixture uses the final utterance as filler, so adjust to its real status.
        d['coverage'][1]['status']='ok';m=d['mission_results'][0];m.update(status='pass',evidence_turn_ids=d['coverage'][1]['turn_ids'],reason_ja='自分の経験を結びつけた。',checks={k:True for k in m['checks']})
        learning.import_result(self.a.db,d);self.assertEqual(set(self.current()),set(initial[1:]+['auto-006']))
        self.assertEqual([m['id'] for m in learning.packet(self.a.db,sid)['missions']],initial)
        self.assertEqual(len(learning.packet(self.a.db,self.case.capture('pr',False))['missions']),3)
    def test_legacy_http_routes_unavailable(self):
        server=ThreadingHTTPServer(('127.0.0.1',0),Handler);server.app=self.a
        thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
        try:
            base=f'http://127.0.0.1:{server.server_port}'
            for route in ('/index.html','/instant-drills'):
                with urlopen(base+route) as r:
                    html=r.read().decode();self.assertIn('id="start"',html);self.assertIn('id="training" class="page"',html);self.assertNotIn('id="home"',html);self.assertNotIn('data-page="home"',html)
            for route in ('/api/learning/target','/api/learning/target-toggle','/api/start','/api/exam','/api/instant-v2/round','/api/review/analyze'):
                with self.assertRaises(HTTPError) as e:urlopen(Request(base+route,data=b'{}',headers={'X-Spartan-Token':TOKEN,'Content-Type':'application/json'}))
                self.assertEqual(e.exception.code,404)
        finally:server.shutdown();server.server_close();thread.join()
