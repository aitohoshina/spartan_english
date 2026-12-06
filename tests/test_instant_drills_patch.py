import json, tempfile, threading, time, unittest, urllib.request, urllib.error
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from instant_drills_v2.core import Drill, Round, Store, timing_status, evaluate
from instant_drills_v2.service import Service, RequestError
from instant_drills_v2.adapters import sqlite_drill_loader
import sqlite3
from contextlib import closing

D=Drill('1','田舎で育った。','I grew up in the countryside.','I grew up ...','chat-1')
D2=Drill('2','今は東京に住んでいる。','I currently live in Tokyo.','','chat-1')

def grade_ok(system,user):
    return dict(grammar_ok=True,naturalness_ok=True,meaning_ok=True,target_pattern_ok=True,asr_uncertain=False,corrected_answer='I grew up in the countryside.',explanation_ja='自然です。',alternative_answers=['I grew up in a rural area.'])

class FakeCapture:
    def __init__(self,device,threshold):
        self.closed=threading.Event();self.marked=threading.Event();self.display=None
    def start(self): pass
    def mark(self,display,uncertainty): self.display=display;self.marked.set()
    def collect(self):
        if not self.marked.wait(1) or self.closed.is_set(): raise RuntimeError('cancelled')
        return [0.1],1.2,.02
    def close(self): self.closed.set()

class TestCore(unittest.TestCase):
    def test_timing_boundaries(self):
        for t,status in [(2.99,'PASS'),(3.0,'PASS'),(3.01,'FAIL'),(None,'FAIL'),(-.1,'HOLD')]:self.assertEqual(timing_status(t),status)
    def test_uncertain_boundary(self): self.assertEqual(timing_status(3.01,.02),'HOLD')
    def test_natural_alternative(self):
        r=evaluate(D,'I grew up in a rural area.',2,.01,grade_ok)
        self.assertEqual(r['status'],'PASS');self.assertEqual(r['corrected_answer'],'I grew up in a rural area.')
    def test_late(self): self.assertEqual(evaluate(D,'I grew up in a rural area.',3.5,.01,grade_ok)['status'],'FAIL')
    def test_no_speech(self): self.assertEqual(evaluate(D,'',None,.01,lambda *_:self.fail('API called'))['status'],'FAIL')
    def test_empty_transcript(self): self.assertEqual(evaluate(D,'',1,.01,grade_ok)['status'],'HOLD')
    def test_grammar_fail(self): self.assertEqual(evaluate(D,"I'm grew up",1,0,lambda *a:dict(grade_ok(*a),grammar_ok=False))['status'],'FAIL')
    def test_asr_hold(self): self.assertEqual(evaluate(D,'unclear',1,0,lambda *a:dict(grade_ok(*a),asr_uncertain=True))['status'],'HOLD')
    def test_pattern_required(self): self.assertEqual(evaluate(D,'I was raised in a village.',1,0,lambda *a:dict(grade_ok(*a),target_pattern_ok=False))['status'],'FAIL')
    def test_pattern_optional(self): self.assertEqual(evaluate(D2,'I live in Tokyo now.',1,0,lambda *a:dict(grade_ok(*a),target_pattern_ok=False))['status'],'PASS')
    def test_bad_api_json(self):
        with self.assertRaises(ValueError):evaluate(D,'hi',1,0,lambda *_:{'grammar_ok':'true'})
    def test_no_answer_public(self):self.assertEqual(D.public(),{'id':'1','japanese':'田舎で育った。'})
    def test_normal(self):
        r=Round([D,D2],'normal');r.apply('a','FAIL');r.apply('b','PASS');self.assertTrue(r.done);self.assertEqual(r.correct,1)
    def test_streak(self):
        r=Round([D,D2],'streak');r.apply('a','PASS');r.apply('b','HOLD');self.assertEqual(r.streak,1);r.apply('c','FAIL');self.assertEqual((r.index,r.correct,r.streak),(0,0,0));r.apply('d','PASS');r.apply('e','PASS');self.assertTrue(r.done)
    def test_idempotency(self):
        r=Round([D,D2],'normal');r.apply('a','PASS');r.apply('a','PASS');self.assertEqual(r.index,1)
    def test_store_and_wrong_ids(self):
        with tempfile.TemporaryDirectory() as t:
            p=Path(t)/'test.db';s=Store(p);s.save('a',D,'r','normal','bad',1,0,{'status':'FAIL'});s.save('a',D,'r','normal','bad',1,0,{'status':'FAIL'});s.save('b',D,'r','normal','',None,0,{'status':'HOLD'});self.assertEqual(Store(p).wrong_ids(),['1']);self.assertEqual(len(s.history()),2);s.save('c',D,'r','normal','good',1,0,{'status':'PASS'});self.assertEqual(s.wrong_ids(),[])
    def test_sql_mapping(self):
        with tempfile.TemporaryDirectory() as t:
            p=Path(t)/'test.db'
            with closing(sqlite3.connect(p)) as db, db:
                db.execute('CREATE TABLE instant_drills(id INTEGER, jp TEXT, en TEXT, session TEXT, at INTEGER)');db.executemany('INSERT INTO instant_drills VALUES (?,?,?,?,?)',[(1,'a','a','old',1),(2,'b','b','new',2)])
            load=sqlite_drill_loader(p,id_column='id',japanese_column='jp',reference_column='en',session_column='session',order_column='at');self.assertEqual([d.id for d in load('latest')],['2']);self.assertEqual(len(load('all')),2)

class TestService(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.reserved=False
        self.s=Service(db_path=Path(self.tmp.name)/'data.db',load_drills=lambda _:[D,D2],grade=grade_ok,transcribe=lambda a:'I grew up in a rural area.',mic_config=lambda:('fake',.008),reserve_audio=self.reserve,release_audio=self.release,capture_factory=FakeCapture)
    def tearDown(self):self.tmp.cleanup()
    def reserve(self):
        if self.reserved:return False
        self.reserved=True;return True
    def release(self):self.reserved=False
    def wait(self):
        until=time.monotonic()+3
        while time.monotonic()<until:
            s=self.s.state()
            if s['result'] and not s['attempt']:return s['result']
            time.sleep(.005)
        self.fail('attempt not completed')
    def start(self):
        r=self.s.new_round('normal');b=self.s.begin(r['round_id']);self.assertNotIn('reference',b['question']);return b
    def test_complete_flow(self):
        b=self.start();self.assertEqual(self.s.state()['attempt']['stage'],'ready');self.s.mark(b['attempt_id'],time.monotonic(),.001);r=self.wait();self.assertEqual(r['status'],'PASS');self.assertEqual(r['onset_seconds'],1.2);self.assertEqual(r['round']['index'],2);self.assertFalse(self.reserved);self.assertEqual(len(self.s.store.history()),1)
    def test_api_failure_hold(self):
        def fail(*_):raise TimeoutError()
        self.s.grade=fail;b=self.start();self.s.mark(b['attempt_id'],time.monotonic(),0);r=self.wait();self.assertEqual(r['status'],'HOLD');self.assertNotIn('reference_answer',r);self.assertEqual(r['round']['index'],1)
    def test_cancel(self):
        b=self.start();self.s.cancel(b['attempt_id']);r=self.wait();self.assertEqual(r['status'],'HOLD');self.assertFalse(self.reserved)
    def test_audio_exclusion(self):
        self.reserved=True;r=self.s.new_round('normal');self.assertRaises(RequestError,self.s.begin,r['round_id'])
    def test_wrong_mode(self):
        self.s.store.save('a',D,'r','normal','bad',1,0,{'status':'FAIL'});r=self.s.new_round('wrong');self.assertEqual(r['total'],1)
    def test_no_mission_data_changes(self):
        with self.s.store.connect() as db:
            db.execute('CREATE TABLE state(id INTEGER PRIMARY KEY,data TEXT)');db.execute("INSERT INTO state VALUES(1,'original')")
        b=self.start();self.s.mark(b['attempt_id'],time.monotonic(),0);self.wait()
        with self.s.store.connect() as db:self.assertEqual(db.execute('SELECT data FROM state').fetchone()[0],'original')
    def test_http_end_to_end(self):
        service=self.s
        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                if not service.handle(self):self.send_error(404)
            do_POST=do_GET
            def log_message(self,*a):pass
        server=ThreadingHTTPServer(('127.0.0.1',0),Handler);thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start();base=f'http://127.0.0.1:{server.server_port}'
        def get(p):return json.loads(urllib.request.urlopen(base+p).read())
        def post(p,data,token):
            req=urllib.request.Request(base+p,data=json.dumps(data).encode(),headers={'Content-Type':'application/json','X-Drill-Token':token});return json.loads(urllib.request.urlopen(req).read())
        try:
            self.assertIn('瞬間英作文',urllib.request.urlopen(base+'/instant-drills').read().decode());token=get('/api/instant-v2/state')['csrf'];r=post('/api/instant-v2/round',{'mode':'normal'},token);b=post('/api/instant-v2/begin',{'round_id':r['round_id']},token);post('/api/instant-v2/mark',{'attempt_id':b['attempt_id'],'display':time.monotonic(),'uncertainty':0},token);self.wait();self.assertEqual(get('/api/instant-v2/state')['result']['status'],'PASS');self.assertEqual(len(get('/api/instant-v2/history')['attempts']),1)
            with self.assertRaises(urllib.error.HTTPError) as ctx:post('/api/instant-v2/round',{'mode':'normal'},'bad')
            self.assertEqual(ctx.exception.code,403)
        finally:server.shutdown();server.server_close();thread.join()

if __name__=='__main__':unittest.main()
