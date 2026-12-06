import os, tempfile, unittest, json
from datetime import datetime, timedelta
from unittest.mock import patch
from app import App
import training_calendar as cal

class ManualConversationStopTests(unittest.TestCase):
    def setUp(self):
        directory=tempfile.TemporaryDirectory();self.addCleanup(directory.cleanup)
        self.path=os.path.join(directory.name,'test.db')
        self.t=datetime(2026,11,25,12).timestamp()
        self.clock=patch('app.time.time',side_effect=lambda:self.t);self.clock.start();self.addCleanup(self.clock.stop)
        with patch('app.Audio'),patch('app.threading.Thread'): self.a=App(self.path)
        self.addCleanup(self.a.db.close)
        self.a.audio.pending=0;self.a.s['config'].update(mic=1,partner=2)
        self.a.select([1]);self.a.start();self.sid=self.a.s['active']['id']
        self.a.last_scan=100;self.a.last_save=100
    def tick(self,dt):
        self.t+=dt
        with patch('app.time.monotonic',return_value=100.4): self.a.clock_tick()
    def test_seven_minutes_and_longer_keep_same_session(self):
        self.tick(420);self.tick(900);self.assertEqual(self.a.s['active']['id'],self.sid)
        self.assertEqual(self.a.snapshot()['today_seconds'],1320);self.a.audio.stop.assert_not_called()
    def test_unassisted_mode_is_also_manual(self):
        self.a.s['active']['hidden_mode']=True;self.tick(900);self.a.audio.stop.assert_not_called()
    def test_no_daily_or_total_cap(self):
        self.tick(216001);s=self.a.snapshot();self.assertEqual(s['total_seconds'],216001)
        self.assertGreater(s['day'],3);self.assertEqual(self.a.s['active']['id'],self.sid);self.a.audio.stop.assert_not_called()
    def test_midnight_allocates_to_both_days(self):
        self.tick(43200-2);self.tick(5);s=self.a.snapshot()
        self.assertEqual(s['day'],2);self.assertEqual(s['today_seconds'],3);self.assertEqual(s['total_seconds'],43203)
    def test_idle_midnight_and_more_than_five_days(self):
        self.tick(10);self.a.stop();self.tick(8*86400);s=self.a.snapshot()
        self.assertEqual(s['day'],9);self.assertEqual(s['today_seconds'],0);self.assertEqual(s['total_seconds'],10)
    def test_stop_counts_final_interval_and_no_double_count(self):
        self.tick(5);self.t+=2;self.a.stop();self.assertEqual(self.a.snapshot()['total_seconds'],7)
        self.tick(15);self.assertEqual(self.a.snapshot()['total_seconds'],7)
    def test_restart_does_not_count_offline_time(self):
        self.tick(22);self.a.save();self.t+=200
        with patch('app.Audio'),patch('app.threading.Thread'): other=App(self.path)
        try:self.assertEqual(other.snapshot()['total_seconds'],22);self.assertIsNone(other.s['active'])
        finally:other.db.close()
    def test_legacy_total_and_migration_idempotence(self):
        state={'seconds':[100,200]};cal.initialize(self.a.db,state,self.t);cal.initialize(self.a.db,state,self.t)
        self.assertEqual(cal.stats(state,self.t)['total_seconds'],300);self.assertEqual(state['seconds'],[100,200])
    def test_historical_completed_session_recovers_dates(self):
        start=self.t-86400-100;end=start+70
        self.a.db.execute("INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES('chat-old',?,?)",(start,end))
        state={'seconds':[50]};cal.initialize(self.a.db,state,self.t);s=cal.stats(state,self.t)
        self.assertEqual(s['day'],2);self.assertEqual(s['total_seconds'],70);self.assertEqual(s['today_seconds'],0)
    def test_exam_available_without_baseline_and_repeatable(self):
        self.a.stop();self.a.pending_close=False
        for kind in ('after','before','after'):
            with patch.dict(os.environ,{'OPENAI_API_KEY':'test-not-real'}): self.a.exam_start(kind,False)
            e=self.a.s['exam'];self.a.archive_exam(e);self.a.s['exam']=None
        self.assertEqual(len(self.a.s['exam_history']),1);self.assertNotEqual(self.a.s['exam_history'][0]['id'],self.a.s['exams']['after']['id'])
    def test_exam_and_idle_time_not_counted(self):
        self.tick(10);self.a.stop();self.a.pending_close=False;self.a.s['exam']={'start':self.t,'kind':'before','prompts':[],'ack':[]}
        with patch.object(self.a,'exam_tick') as exam:self.tick(60);exam.assert_called_once()
        self.assertEqual(self.a.snapshot()['total_seconds'],10)
    def test_no_manual_day_action(self):
        with self.assertRaisesRegex(ValueError,'不明な操作'):self.a.action('day',{})
    def test_ui_restored_without_quota(self):
        from pathlib import Path
        root=Path(__file__).resolve().parents[1];js=(root/'web/app.js').read_text();html=(root/'web/index.html').read_text()
        for wanted in ('DAY','TODAY','TOTAL','MISSIONS','s.today_seconds','s.total_seconds','renderExam'):self.assertIn(wanted,js)
        for forbidden in ('s.day}/5','216000','nextday','!s.exams.before?.scores'):self.assertNotIn(forbidden,js)
        self.assertNotIn('次の日へ',html)
    def test_stop_button_runs_existing_final_analysis(self):
        self.tick(900);self.a.action('stop',{});self.assertIsNone(self.a.s['active']);self.assertTrue(self.a.pending_close);self.a.audio.stop.assert_called_once()
        with patch('app.api') as api,patch.object(self.a,'queue_analysis') as analyze,patch('app.time.monotonic',return_value=105):
            self.a.clock_tick();api.assert_not_called();analyze.assert_called_once_with(self.sid)
        self.assertFalse(self.a.pending_close);self.a.action('stop',{});self.a.audio.stop.assert_called_once()

if __name__=='__main__':unittest.main()
