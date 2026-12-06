import json, os, sqlite3, tempfile, threading, unittest
from unittest.mock import patch
from urllib.request import urlopen, Request
from urllib.error import HTTPError
from http.server import ThreadingHTTPServer
from app import App, Handler, TOKEN
from conversation_review import validated, save_result, history, detail

SID='chat-review-test'
TURNS=[{'id':1,'role':'PARTNER','start':1.0,'end':2.0,'text':'Where did you grow up?'},{'id':2,'role':'SELF','start':3.0,'end':4.0,'text':'I grew up countryside.'}]
RESULT={'summary_ja':'冠詞と前置詞を練習する。','strengths_ja':['質問に回答した。'],'priority_next_ja':['in the countryside'],'grammar':[{'turn_id':2,'original':'I grew up countryside.','corrected':'I grew up in the countryside.','japanese_translation':'田舎で育った。','reason_ja':'前置詞と冠詞が必要','rule_ja':'in the countryside','example':'I live in the countryside.','error_types':['article','preposition']}], 'naturalness':[], 'disfluencies':[], 'deepening':[{'partner_turn_id':1,'self_turn_id':2,'partner_actual':'Where did you grow up?','self_actual':'I grew up countryside.','question_example':'What about you?','why_ja':'相手にも尋ねる。'}], 'drill_candidates':[{'source_turn_id':2,'prompt_ja':'田舎で育った。','reference_answer':'I grew up in the countryside.','target_hint':'I grew up ...'}]}

def fresh(db):
    for t in TURNS:db.execute('INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)',(t['id'],SID,t['role'],t['start'],t['end'],t['text'],'[]','[]'))
    db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(SID,1,4))
    db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(SID,));db.commit()

class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.addCleanup(self.tmp.cleanup)
        # Do not load real Whisper or start endless background workers in these tests.
        with patch('app.Audio'),patch('app.threading.Thread'):
            self.app=App(os.path.join(self.tmp.name,'db.sqlite3'))
        self.db=self.app.db;self.addCleanup(self.db.close);fresh(self.db)
    def test_history_detail_and_source(self):
        save_result(self.db,SID,validated(RESULT,TURNS));self.db.commit()
        self.assertEqual(history(self.db)[0]['drill_count'],1)
        d=detail(self.db,SID);self.assertEqual(d['turns'][1]['text'],TURNS[1]['text']);self.assertEqual(d['analysis']['result']['grammar'][0]['turn_id'],2)
        self.assertEqual(len(self.app.load_drills('session:'+SID)),1);self.assertEqual(self.app.load_drills('session:chat-other'),[])
    def test_reanalysis_is_idempotent_and_preserves_drills(self):
        clean=validated(RESULT,TURNS);save_result(self.db,SID,clean);self.db.commit()
        first=self.db.execute('SELECT id FROM instant_drills').fetchone()[0]
        save_result(self.db,SID,clean);self.db.commit()
        self.assertEqual(self.db.execute('SELECT count(*) FROM instant_drills').fetchone()[0],1);self.assertEqual(self.db.execute('SELECT id FROM instant_drills').fetchone()[0],first)
        self.assertEqual(self.db.execute('SELECT count(*) FROM correction_records').fetchone()[0],1)
    def test_fabricated_and_wrong_role_evidence_rejected(self):
        fake=dict(RESULT,grammar=[dict(RESULT['grammar'][0],original='invented'),dict(RESULT['grammar'][0],turn_id=1)],deepening=[dict(RESULT['deepening'][0],partner_turn_id=2)],drill_candidates=[dict(RESULT['drill_candidates'][0],source_turn_id=999)])
        c=validated(fake,TURNS);self.assertEqual(c['grammar'],[]);self.assertEqual(c['deepening'],[]);self.assertEqual(c['drill_candidates'],[])
    def test_cards_copy_correction_pairs_not_ai_drill_text(self):
        r=dict(RESULT,drill_candidates=[dict(source_turn_id=2,prompt_ja='元の英文を練習せよ。',reference_answer='wrong')])
        save_result(self.db,SID,validated(r,TURNS));self.db.commit()
        card=self.db.execute('SELECT * FROM instant_drills').fetchone()
        self.assertEqual(card['prompt_ja'],RESULT['grammar'][0]['japanese_translation'])
        payload=json.loads(card['expected_hint'])
        self.assertEqual(payload['reference_answer'],RESULT['grammar'][0]['corrected'])
        self.assertEqual(payload['error_types'],RESULT['grammar'][0]['error_types'])
        self.assertEqual(payload['explanation_ja'],RESULT['grammar'][0]['reason_ja'])
        self.assertEqual(payload['target_hint'],'')
    def test_naturalness_pair_also_becomes_card_without_extra_generation(self):
        r=dict(RESULT,grammar=[],naturalness=[dict(RESULT['grammar'][0],nuance_ja='自然な言い方を覚えろ。')]);r.pop('drill_candidates')
        cards=validated(r,TURNS)['drill_candidates']
        self.assertEqual(len(cards),1);self.assertEqual(cards[0]['category'],'naturalness')
        self.assertEqual(cards[0]['prompt_ja'],'田舎で育った。')
        self.assertEqual(cards[0]['reference_answer'],'I grew up in the countryside.')
    def test_no_separate_cards_if_no_correction(self):
        self.assertEqual(validated(dict(RESULT,grammar=[],naturalness=[]),TURNS)['drill_candidates'],[])
    def test_bad_analysis_format_is_rejected(self):
        with self.assertRaises(ValueError):validated({'grammar':[]},TURNS)
    def test_old_conversation_without_session_row(self):
        self.db.execute("INSERT INTO turns(session,role,start,end,text) VALUES('chat-old','SELF',5,6,'Hello')");self.db.commit()
        self.assertEqual(history(self.db)[0]['sid'],'chat-old');self.assertEqual(detail(self.db,'chat-old')['analysis']['status'],'pending')
    def test_exam_not_a_conversation(self):
        self.db.execute("INSERT INTO turns(session,role,start,end,text) VALUES('exam-old','SELF',5,6,'Hello')")
        self.assertEqual(len(history(self.db)),1)
        with self.assertRaises(ValueError):detail(self.db,'exam-old')
    def test_completed_analysis_is_not_reanalyzed(self):
        save_result(self.db,SID,validated(RESULT,TURNS));self.db.commit()
        with patch('app.api') as api:
            self.app.analyze_session(SID);api.assert_not_called()
        d=detail(self.db,SID);self.assertEqual(d['analysis']['status'],'complete');self.assertEqual(d['analysis']['result']['summary_ja'],RESULT['summary_ja']);self.assertEqual(len(d['drills']),1)
    def test_duplicate_job_rejected(self):
        self.app.analysis_jobs.add(SID)
        with self.assertRaisesRegex(ValueError,'分析中'):self.app.request_analysis(SID)
    def test_review_blocked_during_exam_and_training(self):
        for key in ('exam','active'):
            self.app.s[key]={'id':'x'}
            with self.assertRaises(ValueError):self.app.review_history()
            self.app.s[key]=None
    def test_queue_and_worker_with_mock_api(self):
        with patch('app.api',return_value=dict(RESULT,results=[])),patch.dict(os.environ,{'OPENAI_API_KEY':'fake'}):
            self.app.request_analysis(SID)
            import time
            deadline=time.monotonic()+2
            while self.app.analysis_jobs and time.monotonic()<deadline:time.sleep(.01)
        self.assertFalse(self.app.analysis_jobs);self.assertEqual(detail(self.db,SID)['analysis']['status'],'complete')
    def test_http_routes_and_token(self):
        server=ThreadingHTTPServer(('127.0.0.1',0),Handler);server.app=self.app;server.legacy_test_mode=True
        th=threading.Thread(target=server.serve_forever,daemon=True);th.start()
        try:
            base=f'http://127.0.0.1:{server.server_port}'
            with urlopen(base+'/conversation-review.html') as r:self.assertIn('会話分析',r.read().decode())
            with urlopen(base+'/api/review/history') as r:self.assertEqual(json.load(r)['sessions'][0]['sid'],SID)
            with urlopen(base+'/api/review/detail?sid='+SID) as r:self.assertEqual(json.load(r)['sid'],SID)
            req=Request(base+'/api/review/analyze',data=json.dumps({'sid':SID}).encode(),headers={'Content-Type':'application/json'})
            with self.assertRaises(HTTPError) as cm:urlopen(req)
            self.assertEqual(cm.exception.code,403)
        finally:server.shutdown();server.server_close();th.join()
    def test_session_scope_in_drill_service(self):
        save_result(self.db,SID,validated(RESULT,TURNS));self.db.commit()
        r=self.app.drills.new_round('normal','session:'+SID);self.assertEqual(r['total'],1)

if __name__=='__main__':unittest.main()
