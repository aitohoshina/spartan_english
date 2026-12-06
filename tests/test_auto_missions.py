import os, tempfile, unittest, time
from pathlib import Path
from unittest.mock import patch
from app import App

class AutomaticMissionTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup);self.path=os.path.join(tmp.name,'db')
        self.a=self.open_app();self.addCleanup(self.a.db.close)
        self.a.audio.pending=0;self.a.s['config'].update(mic=1,partner=2)
        self.n=0
    def open_app(self):
        with patch('app.Audio'),patch('app.threading.Thread'):return App(self.path)
    def record(self,mid,stage,meaning,sid='chat-past',status='PASS'):
        self.n+=1
        self.a.db.execute('INSERT OR IGNORE INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(sid,1,2))
        self.a.db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(sid,'SELF',self.n,self.n+1,'example',f'[{mid}]',f'[{mid}]' if stage==3 else '[]'))
        tid=self.a.db.execute('SELECT last_insert_rowid()').fetchone()[0]
        self.a.mastery.record_attempt(dict(status=status,semantic_summary=meaning,evidence_ids=[tid]),mid,sid,None,stage,{'id':tid,'text':'example'},stage!=3)
    def finish(self,sid='chat-current'):
        # Same persisted assignment lifecycle as real post-training completion.
        self.a.s['post_training']={'sid':sid,'stage':'practice'}
        self.a.db.execute('INSERT OR IGNORE INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(sid,1,2))
        self.a.db.execute("INSERT INTO conversation_analyses(session_id,status,analysis_json,created_at,updated_at) VALUES(?,'complete','{}',1,1)",(sid,));self.a.db.commit()
        with patch('app.api') as api:
            self.a.action('post-training/finish',{'sid':sid});api.assert_not_called()
    def test_initial_five_and_no_manual_controls(self):
        self.assertEqual(self.a.s['selected'],[1,2,3,4,5])
        for path in ('select','recommend'):
            with self.assertRaisesRegex(ValueError,'自動'):self.a.action(path,{'ids':[6]})
        root=Path(__file__).resolve().parents[1]/'web'
        self.assertNotIn('指令を更新',(root/'index.html').read_text());self.assertNotIn('id="choose"',(root/'index.html').read_text())
    def test_only_cleared_slots_replaced(self):
        self.record(1,1,'A','chat-current');self.record(3,1,'B','chat-current',status='FAIL')
        self.finish();self.assertEqual(self.a.s['selected'],[6,2,3,4,5])
    def test_lv2_rotates_on_one_pass(self):
        self.record(2,1,'A');self.record(2,2,'A','chat-current')
        self.finish();self.assertEqual(self.a.s['selected'],[1,6,3,4,5])
    def test_lv3_rotates_on_one_pass(self):
        self.record(3,1,'A');self.record(3,2,'A');self.record(3,3,'A','chat-current')
        self.finish();self.assertEqual(self.a.s['selected'],[1,2,6,4,5])
    def test_failed_lv2_kept(self):
        self.record(2,1,'A');self.record(2,2,'A','chat-current',status='FAIL')
        self.finish();self.assertEqual(self.a.s['selected'],[1,2,3,4,5])
    def test_no_pass_keeps_all_and_restart(self):
        self.record(1,1,'A','chat-current',status='FAIL');self.finish();self.a.save()
        other=self.open_app()
        try:self.assertEqual(other.s['selected'],[1,2,3,4,5])
        finally:other.db.close()
    def test_no_rotation_until_reflection_finished(self):
        self.record(1,1,'A','chat-current');self.a.s['post_training']={'sid':'chat-current','stage':'instruction'};self.a.save()
        other=self.open_app()
        try:
            self.assertEqual(other.s['selected'],[1,2,3,4,5]);self.assertRaises(ValueError,other.assign_next_missions)
        finally:other.db.close()
        self.finish();self.assertEqual(self.a.s['selected'],[6,2,3,4,5])
    def test_no_immediate_reassignment_when_no_candidate(self):
        with patch.object(self.a,'eligible_ids',return_value=[1,2,3,4,5]):
            self.record(1,1,'A','chat-current');self.finish();self.assertEqual(self.a.s['selected'],[2,3,4,5]);self.a.assign_next_missions();self.assertEqual(self.a.s['selected'],[2,3,4,5])
        self.a.assign_next_missions();self.assertEqual(self.a.s['selected'],[2,3,4,5,6])
    def test_multiple_cleared_slots_keep_order(self):
        self.record(1,1,'A','chat-current');self.record(4,1,'B','chat-current');self.finish();self.assertEqual(self.a.s['selected'],[6,2,3,7,5])
    def test_unqualified_attempt_does_not_rotate(self):
        self.record(1,1,'A');self.record(1,2,'A','chat-current',status='FAIL');self.finish();self.assertEqual(self.a.s['selected'],[1,2,3,4,5])
