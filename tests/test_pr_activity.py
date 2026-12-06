"""PR is local-only, including capture, result, history, time and export."""
import os, tempfile, unittest
from datetime import datetime
from pathlib import Path
from unittest.mock import patch
from app import App
import pr_activity as pr

class PRActivityTests(unittest.TestCase):
    def setUp(self):
        folder=tempfile.TemporaryDirectory();self.addCleanup(folder.cleanup)
        self.path=os.path.join(folder.name,'test.db')
        self.t=datetime(2026,11,26,23,59,50).timestamp()
        p=patch('app.time.time',side_effect=lambda:self.t);p.start();self.addCleanup(p.stop)
        p=patch('app.Audio');p.start();self.addCleanup(p.stop)
        p=patch('app.threading.Thread');p.start();self.addCleanup(p.stop)
        self.a=App(self.path);self.addCleanup(self.a.db.close);self.a.audio.pending=0
        self.a.s['last_session']='chat-existing';self.a.save()
        self.selection=self.a.s['selected'][:]
        self.api=patch('app.api').start();self.addCleanup(patch.stopall)
    def start(self):
        with patch.dict(os.environ,{'OPENAI_API_KEY':''}):self.a.action('pr/start',{})
        self.sid=self.a.s['active']['id'];self.assertTrue(pr.is_pr(self.sid))
    def stop(self):
        self.a.action('pr/stop',{});self.a.last_scan=0;self.a.clock_tick()
    def test_pr_without_api_key_and_no_mission_data(self):
        self.start();self.a.on_turn(self.sid,'SELF',self.t,self.t+1,'Have you heard of Saizeriya?')
        self.a.on_turn(self.sid,'PARTNER',self.t+1,self.t+2,'No, what is it?')
        self.t+=15;self.stop()
        self.assertFalse(self.a.s.get('post_training'));self.assertEqual(self.a.snapshot()['pr_result']['status'],'complete')
        self.assertEqual(self.a.snapshot()['total_seconds'],15);self.assertEqual(self.a.snapshot()['today_seconds'],5)
        self.assertEqual(self.a.s['selected'],self.selection);self.assertEqual(self.a.s['last_session'],'chat-existing')
        self.assertEqual(self.a.s['sessions'],1)
        self.assertEqual(self.a.db.execute('SELECT count(*) FROM conversation_analyses').fetchone()[0],0)
        self.assertEqual(self.a.db.execute('SELECT count(*) FROM mission_attempts').fetchone()[0],0)
        self.assertEqual(self.a.db.execute('SELECT count(*) FROM instant_drills').fetchone()[0],0)
        self.assertEqual(self.a.turns(self.sid)[0]['selected'],'[]')
        self.api.assert_not_called()
        self.a.action('pr/finish',{'sid':self.sid});self.assertIsNone(self.a.snapshot()['pr_result'])
        self.assertEqual(pr.history(self.a.db)['sessions'][0]['sid'],self.sid)
    def test_wait_for_last_transcription(self):
        self.start();self.a.audio.pending=1;self.t+=3;self.stop()
        self.assertEqual(self.a.snapshot()['pr_result']['status'],'waiting')
        with self.assertRaises(ValueError):pr.detail(self.a.db,self.sid)
        with self.assertRaises(ValueError):self.a.action('pr/finish',{'sid':self.sid})
        self.a.on_turn(self.sid,'SELF',self.t-2,self.t-1,'Last words')
        self.a.audio.pending=0;self.a.last_scan=0;self.a.clock_tick()
        self.assertEqual(pr.detail(self.a.db,self.sid)['text'],'SELF: Last words')
        self.api.assert_not_called()
    def test_pr_history_and_transcript_are_session_specific(self):
        self.start();self.a.on_turn(self.sid,'PARTNER',self.t+2,self.t+3,'Tell me more.');self.a.on_turn(self.sid,'SELF',self.t+1,self.t+2,'This is a Japanese restaurant.')
        self.t+=5;self.stop();r=pr.detail(self.a.db,self.sid)
        self.assertEqual(r['text'],'SELF: This is a Japanese restaurant.\nPARTNER: Tell me more.')
        self.assertEqual([t['role'] for t in r['turns']],['SELF','PARTNER'])
        for kind in ('SELF','PARTNER','judge','mission'):
            with self.assertRaises(ValueError):self.a.export(kind)
        self.assertFalse(hasattr(pr,'srt'))
        self.assertEqual(self.a.review_history()['sessions'],[])
        self.a.action('pr/finish',{'sid':self.sid});old=self.sid;self.start();self.t+=2;self.stop()
        self.assertEqual(pr.detail(self.a.db,self.sid)['text'],'');self.assertIn('restaurant',pr.detail(self.a.db,old)['text'])
        self.assertEqual(len(pr.history(self.a.db)['sessions']),2)
    def test_all_analysis_entrypoints_refuse_pr(self):
        self.start();self.a.on_turn(self.sid,'SELF',self.t,self.t+1,'Test');self.t+=2;self.stop()
        with self.assertRaisesRegex(ValueError,'AI分析の対象外'):self.a.request_analysis(self.sid)
        self.a.queue_analysis(self.sid);self.a.analyze_session(self.sid)
        self.api.assert_not_called();self.assertFalse(self.a.analysis_jobs)
    def test_cancel_rolls_back_time_and_rejects_late_turns(self):
        self.start();self.a.on_turn(self.sid,'SELF',self.t,self.t+1,'Test');self.t+=20;self.a.snapshot()
        self.a.action('cancel',{'sid':self.sid});self.a.on_turn(self.sid,'SELF',self.t,self.t+1,'Late turn')
        self.assertEqual(self.a.snapshot()['total_seconds'],0);self.assertEqual(self.a.s['sessions'],0)
        self.assertEqual(pr.history(self.a.db)['sessions'],[]);self.assertEqual(self.a.turns(self.sid),[])
        self.assertEqual(self.a.s['selected'],self.selection);self.api.assert_not_called()
    def test_reopen_pending_finalization_without_analysis(self):
        self.start();self.a.on_turn(self.sid,'SELF',self.t,self.t+1,'Saved words');self.a.audio.pending=1;self.t+=5;self.stop()
        b=App(self.path);self.addCleanup(b.db.close);b.audio.pending=0
        self.assertEqual(b.snapshot()['pr_result']['status'],'complete');self.assertEqual(pr.detail(b.db,self.sid)['text'],'SELF: Saved words')
        self.assertEqual(b.snapshot()['total_seconds'],5);self.api.assert_not_called()
    def test_reopen_active_recording_retains_checkpoint(self):
        self.start();self.a.on_turn(self.sid,'SELF',self.t,self.t+1,'Saved words');self.t+=4;self.a.snapshot();self.a.save();self.t+=100
        b=App(self.path);self.addCleanup(b.db.close);b.audio.pending=0
        self.assertIsNone(b.s['active']);self.assertEqual(b.snapshot()['total_seconds'],4)
        self.assertEqual(pr.detail(b.db,self.sid)['text'],'SELF: Saved words');self.api.assert_not_called()
    def test_navigation_all_pages(self):
        root=Path(__file__).resolve().parents[1]
        for rel in ('web/conversation-review.html','web/weaknesses.html','instant_drills_v2/web/index.html'):
            self.assertIn('訓練</a><a href="/#pr">PR活動</a><a href="/conversation-review.html"',(root/rel).read_text())
        html=(root/'web/index.html').read_text();self.assertIn('日本の魅力を海外に広めろ。',html);self.assertIn('/assets/coach-instruction.png',html)
