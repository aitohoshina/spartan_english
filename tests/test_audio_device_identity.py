"""Regression tests for Mac PortAudio index churn; no real audio or API calls."""
import json
import sqlite3
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch
from app import App, init_state
from audio import Audio, DEFAULT_INPUTS


def device(name, inputs=2):
    return {'name': name, 'max_input_channels': inputs, 'default_samplerate': 48000}


class DeviceIdentityTests(unittest.TestCase):
    def setUp(self):
        with patch('audio.threading.Thread'):
            self.audio = Audio(Mock(), Mock())
        self.audio.ready = True
        self.sd = Mock()
        self.addCleanup(self.audio.stop, True)
        p = patch.dict('sys.modules', {'sounddevice': self.sd});p.start();self.addCleanup(p.stop)
        p = patch('audio.platform.system', return_value='Darwin');p.start();self.addCleanup(p.stop)

    def start(self, exam=False):
        self.audio.start(DEFAULT_INPUTS['mic'], DEFAULT_INPUTS['partner'], 'session', exam=exam)

    def ids(self):
        return [x.kwargs['device'] for x in self.sd.InputStream.call_args_list]

    def test_reordered_indices_across_conversations(self):
        self.sd.query_devices.return_value = [device('built-in'),device('Shure MV7+'),device('BlackHole 2ch')]
        self.start();self.assertEqual(self.ids(), [1, 2]);self.audio.stop(discard=True)
        self.sd.query_devices.return_value = [device('BlackHole 2ch'),device('built-in'),device('other'),device('Shure MV7+')]
        self.start();self.assertEqual(self.ids(), [1, 2, 3, 0]);self.assertEqual(self.sd._terminate.call_count,2);self.assertEqual(self.sd._initialize.call_count,2)

    def test_missing_input_never_falls_back_and_reconnect_recovers(self):
        self.sd.query_devices.return_value = [device('Shure MV7+'),device('Built-in microphone')]
        with self.assertRaisesRegex(ValueError,'BlackHole 2ch'):self.start()
        self.sd.InputStream.assert_not_called();self.assertFalse(self.audio.active)
        self.sd.query_devices.return_value = [device('BlackHole 2ch'),device('Shure MV7+')]
        self.start();self.assertEqual(self.ids(),[1,0])

    def test_duplicate_names_do_not_select_arbitrarily(self):
        self.sd.query_devices.return_value = [device('Shure MV7+'),device('Shure MV7+'),device('BlackHole 2ch')]
        with self.assertRaisesRegex(ValueError,'複数'):self.start()
        self.sd.InputStream.assert_not_called()

    def test_exam_needs_only_microphone(self):
        self.sd.query_devices.return_value = [device('output',0),device('Shure MV7+')]
        self.start(exam=True);self.assertEqual(self.ids(),[1])

    def test_listing_during_recording_does_not_reinitialize(self):
        self.sd.query_devices.return_value = [device('Shure MV7+'),device('BlackHole 2ch')]
        self.start();self.audio.devices();self.assertEqual(self.sd._terminate.call_count,1)

    def test_failed_reinitialization_can_retry(self):
        self.sd.query_devices.return_value = [device('Shure MV7+'),device('BlackHole 2ch')]
        self.sd._initialize.side_effect=[RuntimeError('temporarily unavailable'),None]
        with self.assertRaisesRegex(RuntimeError,'temporarily unavailable'):self.start()
        self.start();self.assertEqual(self.ids(),[0,1]);self.assertEqual(self.sd._terminate.call_count,1)

    def test_partial_open_failure_discards_streams(self):
        self.sd.query_devices.return_value = [device('Shure MV7+'),device('BlackHole 2ch')]
        stream=Mock();self.sd.InputStream.side_effect=[stream,RuntimeError('disconnected')]
        with self.assertRaisesRegex(RuntimeError,'disconnected'):self.start()
        self.assertFalse(self.audio.active);self.assertIsNone(self.audio.context);self.assertEqual(self.audio.streams,[]);stream.close.assert_called_once()


class SavedInputTests(unittest.TestCase):
    def make_app(self, config):
        folder=tempfile.TemporaryDirectory();self.addCleanup(folder.cleanup)
        path=Path(folder.name)/'test.sqlite3';state=init_state();state['config']=config
        with sqlite3.connect(path) as db:
            db.execute('CREATE TABLE state(id INTEGER PRIMARY KEY,data TEXT)');db.execute('INSERT INTO state VALUES(1,?)',(json.dumps(state),))
        with patch('app.Audio'),patch('app.threading.Thread'):
            a=App(path)
        self.addCleanup(a.db.close);return a

    def test_legacy_indices_migrate_to_known_names_without_querying_old_ids(self):
        a=self.make_app({'mic':4,'partner':5,'threshold':.013})
        self.assertEqual(a.s['config'],{**DEFAULT_INPUTS,'threshold':.013});a.audio.devices.assert_not_called()
        saved=json.loads(a.db.execute('SELECT data FROM state WHERE id=1').fetchone()[0]);self.assertEqual(saved['config'],a.s['config'])

    def test_custom_names_preserved(self):
        a=self.make_app({'mic':'Other USB mic','partner':'My loopback','threshold':.01})
        self.assertEqual(a.s['config']['mic'],'Other USB mic');self.assertEqual(a.s['config']['partner'],'My loopback')

    def test_save_uses_names_not_numbers(self):
        a=self.make_app({'mic':4,'partner':5,'threshold':.008});a.audio.devices.return_value=[{'id':19,'name':'Other mic'},{'id':0,'name':'BlackHole 2ch'}]
        a.action('config',{'mic':'Other mic','partner':'BlackHole 2ch','threshold':.009});self.assertEqual(a.s['config']['mic'],'Other mic')
        with self.assertRaises(ValueError):a.action('config',{'mic':19,'partner':0,'threshold':.009})
        self.assertEqual(a.s['config']['mic'],'Other mic')

    def test_failed_start_does_not_leave_ghost_session(self):
        a=self.make_app({'mic':4,'partner':5,'threshold':.008});a.s['last_session']='previous';a.audio.start.side_effect=ValueError('missing')
        with self.assertRaisesRegex(ValueError,'missing'):a.start()
        self.assertIsNone(a.s['active']);self.assertEqual(a.s['last_session'],'previous');self.assertEqual(a.s['sessions'],0)
        self.assertEqual(a.db.execute('SELECT count(*) FROM conversation_sessions').fetchone()[0],0)
        a.audio.start.side_effect=None;a.start();self.assertEqual(a.audio.start.call_args.args[:2],('Shure MV7+','BlackHole 2ch'));self.assertEqual(a.s['sessions'],1)
