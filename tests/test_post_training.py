import os,tempfile,time,unittest
from unittest.mock import patch
from app import App
import after_action

class PostTrainingTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup);self.path=os.path.join(tmp.name,'db')
        with patch('app.Audio'),patch('app.threading.Thread'):self.a=App(self.path)
        self.addCleanup(self.a.db.close);self.a.audio.pending=0;self.a.s['config'].update(mic=1,partner=2);self.a.select([3]);self.a.start();self.sid=self.a.s['active']['id']
    def add(self):
        self.a.db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(self.sid,'SELF',time.time(),time.time()+1,'I grew up countryside.','[3]','[]'));self.a.db.commit()
    def stop(self,with_turn=True):
        if with_turn:self.add()
        self.a.stop();self.a.pending_close=False
    def complete(self):
        self.stop();tid=self.a.turns(self.sid)[0]['id']
        self.a.db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(self.sid,));self.a.db.commit()
        response={'summary_ja':'冠詞を徹底しろ。','results':[],'grammar':[{'turn_id':tid,'original':'I grew up countryside.','corrected':'I grew up in the countryside.','japanese_translation':'田舎で育った。','reason_ja':'冠詞を忘れるな。'}]}
        with patch('app.api',return_value=response) as api:self.a.analyze_session(self.sid);api.assert_called_once()
    def test_stop_opens_pending_instruction_while_transcription_finishes(self):
        self.a.stop();p=self.a.snapshot()['post_training'];self.assertEqual(p['sid'],self.sid);self.assertEqual(p['stage'],'instruction');self.assertEqual(p['status'],'waiting')
        with self.assertRaisesRegex(ValueError,'処理中'):self.a.start()
        with self.assertRaises(ValueError):self.a.action('post-training/practice',{'sid':self.sid})
    def test_full_loop_uses_saved_correction_no_additional_api(self):
        self.complete();p=self.a.snapshot()['post_training'];self.assertEqual(p['status'],'complete');self.assertEqual(p['result']['grammar'][0]['japanese_translation'],'田舎で育った。')
        with patch('app.api') as api:
            self.a.action('post-training/practice',{'sid':self.sid});self.assertEqual(self.a.snapshot()['post_training']['stage'],'practice')
            self.a.start();self.a.cancel(self.a.s['active']['id'])
            self.assertIsNone(self.a.snapshot()['post_training']);api.assert_not_called()
        self.assertIsNone(self.a.s['active'])
    def test_finish_before_practice_and_wrong_session_rejected(self):
        self.complete()
        for path,sid in [('finish',self.sid),('practice','chat-other'),('retry',self.sid)]:
            with self.assertRaises(ValueError):self.a.action('post-training/'+path,{'sid':sid})
    def test_restart_preserves_stage(self):
        self.complete();self.a.action('post-training/practice',{'sid':self.sid})
        with patch('app.Audio'),patch('app.threading.Thread'):other=App(self.path)
        try:self.assertEqual(after_action.snapshot(other)['stage'],'practice');other.action('post-training/finish',{'sid':self.sid});self.assertIsNone(after_action.snapshot(other))
        finally:other.db.close()
    def test_no_self_no_fabricated_result_or_api(self):
        self.stop(False);p=after_action.snapshot(self.a);self.assertEqual(p['status'],'empty');self.assertEqual(p['result'],{})
        with patch('app.api') as api:
            self.a.action('post-training/practice',{'sid':self.sid});self.a.action('post-training/finish',{'sid':self.sid});api.assert_not_called()
    def test_failed_analysis_can_retry_only_current_session(self):
        self.stop();self.assertEqual(after_action.snapshot(self.a)['status'],'error')
        with patch.object(self.a,'request_analysis') as f:self.a.action('post-training/retry',{'sid':self.sid});f.assert_called_once_with(self.sid)
    def test_only_current_session_result_even_if_other_analysis_exists(self):
        self.complete();self.a.db.execute("INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES('chat-other',2,3)");self.a.db.execute("INSERT INTO conversation_analyses(session_id,status,analysis_json,created_at,updated_at) VALUES('chat-other','complete','{\"summary_ja\":\"other\"}',2,2)")
        self.assertEqual(after_action.snapshot(self.a)['result']['summary_ja'],'冠詞を徹底しろ。')
    def test_old_database_does_not_open_old_result(self):
        self.complete();self.a.s.pop('post_training');self.a.save()
        with patch('app.Audio'),patch('app.threading.Thread'):other=App(self.path)
        try:self.assertIsNone(after_action.snapshot(other))
        finally:other.db.close()
