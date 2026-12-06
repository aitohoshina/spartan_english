import os
import tempfile
import unittest
from datetime import datetime
from pathlib import Path
from unittest.mock import Mock, patch
from app import App
from audio import Audio


class CancelConversationTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.t = datetime(2026, 11, 25, 23, 59, 50).timestamp()
        clock = patch('app.time.time', side_effect=lambda: self.t)
        clock.start()
        self.addCleanup(clock.stop)
        with patch('app.Audio'), patch('app.threading.Thread'):
            self.a = App(os.path.join(folder.name, 'test.db'))
        self.addCleanup(self.a.db.close)
        self.a.audio.pending = 0
        self.a.s['config'].update(mic=1, partner=2)
        self.a.select([1, 2, 3, 4, 5])
        # A previous real conversation must survive the cancellation.
        self.old = 'chat-old'
        self.a.s['last_session'] = self.old
        self.a.s['sessions'] = 1
        self.a.s['training_calendar']['daily_seconds']['2026-11-25'] = 50
        self.a.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)', (self.old,self.t-70,self.t-20))
        self.a.db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(self.old,'SELF',self.t-70,self.t-20,'Previous conversation','[]','[]'))
        self.a.start()
        self.sid = self.a.s['active']['id']

    def test_cancel_removes_only_current_session_and_credited_time(self):
        self.a.on_turn(self.sid,'SELF',self.t,self.t+1,'Canceled conversation')
        self.t += 15
        self.assertEqual(self.a.snapshot()['total_seconds'],65)
        before = self.a.s['selected'][:]
        with patch('app.api') as api, patch.object(self.a,'queue_analysis') as analysis:
            self.a.action('cancel',{'sid':self.sid})
            self.a.last_scan = 0
            self.a.clock_tick()
            api.assert_not_called()
            analysis.assert_not_called()
        self.a.audio.stop.assert_called_once_with(discard=True)
        self.assertEqual(self.a.s['sessions'],1)
        self.assertEqual(self.a.snapshot()['total_seconds'],50)
        self.assertEqual(self.a.snapshot()['today_seconds'],0)
        self.assertIsNone(self.a.s['active'])
        self.assertFalse(self.a.pending_close)
        self.assertFalse(self.a.s.get('post_training'))
        self.assertEqual(self.a.s['selected'],before)
        self.assertEqual(self.a.transcript_text(),'SELF: Previous conversation')
        self.assertEqual(self.a.turns(self.sid),[])
        self.assertIsNone(self.a.db.execute('SELECT id FROM conversation_sessions WHERE id=?',(self.sid,)).fetchone())

    def test_late_transcription_cannot_restore_canceled_session(self):
        self.a.action('cancel',{'sid':self.sid})
        self.a.start()
        new = self.a.s['active']['id']
        self.a.on_turn(self.sid,'SELF',self.t,self.t+1,'late canceled turn')
        self.a.on_turn(new,'SELF',self.t,self.t+1,'new turn')
        self.assertEqual(self.a.turns(self.sid),[])
        self.assertEqual(self.a.turns(new)[0]['text'],'new turn')
        self.a.stop()
        self.a.on_turn(new,'PARTNER',self.t,self.t+1,'normal final turn')
        self.assertEqual(len(self.a.turns(new)),2)

    def test_stale_cancel_does_not_affect_new_or_ended_conversation(self):
        with self.assertRaises(ValueError):self.a.action('cancel',{'sid':'chat-stale'})
        self.assertEqual(self.a.s['active']['id'],self.sid)
        self.a.stop()
        with self.assertRaises(ValueError):self.a.action('cancel',{'sid':self.sid})
        self.assertTrue(self.a.pending_close)

    def test_uncheckpointed_time_is_not_subtracted_from_prior_session(self):
        self.t += 5
        self.a.action('cancel',{'sid':self.sid})
        self.assertEqual(self.a.snapshot()['total_seconds'],50)

    def test_discard_stops_streams_without_flushing(self):
        with patch('audio.threading.Thread'):
            audio=Audio(Mock(),Mock())
        stream=Mock();audio.streams=[stream];audio.active=True;audio.context=self.sid
        audio.buffers={'SELF':{'chunks':[1]}};audio.raw=[1]
        with patch.object(audio,'flush') as flush:
            audio.stop(discard=True)
            flush.assert_not_called()
        stream.stop.assert_called_once();stream.close.assert_called_once()
        self.assertIsNone(audio.context);self.assertFalse(audio.active)
        self.assertEqual(audio.buffers,{})

    def test_ui_cancel_available_in_both_training_modes(self):
        root=Path(__file__).resolve().parents[1]
        html=(root/'web/index.html').read_text();js=(root/'web/app.js').read_text()
        self.assertIn('id="cancel" type="button" class="cancel-action" hidden',html)
        self.assertIn('id="silent-cancel"',html)
        self.assertIn("$('cancel').hidden=!active",js)
        self.assertIn("act('cancel',{sid})",js)
        self.assertIn("$('cancel').onclick=$('silent-cancel').onclick=cancelConversation",js)
