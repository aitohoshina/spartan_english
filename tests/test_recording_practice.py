import json
import tempfile
import time
import unittest
from unittest.mock import patch
from recording import Recordings, RETENTION
from audio import Audio

SID='chat-0123456789abcdef'

class RecordingRetentionTests(unittest.TestCase):
    def test_keep_survives_expiry_and_restart_then_unkeep_deletes(self):
        with tempfile.TemporaryDirectory() as tmp:
            store=Recordings(tmp); video,meta,*_=store.paths(SID)
            expiry=time.time()+100
            video.write_bytes(b'video');meta.write_text(json.dumps({'expires_at':expiry}))
            self.assertTrue(store.set_keep(SID,True)['keep'])
            store.cleanup(expiry+1)
            self.assertTrue(video.exists())
            store=Recordings(tmp)
            with patch('recording.time.time',return_value=expiry+1):
                self.assertTrue(store.info(SID)['keep'])
                self.assertIsNone(store.set_keep(SID,False))
                self.assertFalse(video.exists());self.assertFalse(meta.exists())
    def test_unkeep_preserves_original_expiry(self):
        with tempfile.TemporaryDirectory() as tmp:
            store=Recordings(tmp); video,meta,*_=store.paths(SID)
            expiry=time.time()+100
            video.write_bytes(b'video');meta.write_text(json.dumps({'expires_at':expiry}))
            store.set_keep(SID,True)
            self.assertEqual(store.set_keep(SID,False)['expires_at'],expiry)
            with self.assertRaises(ValueError):store.set_keep(SID,'true')
            with self.assertRaises(ValueError):store.set_keep('../outside',True)
            store.cleanup(expiry+1);self.assertFalse(video.exists())
    def test_finder_reveals_exact_validated_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            store=Recordings(tmp); video,meta,*_=store.paths(SID)
            video.write_bytes(b'video');meta.write_text(json.dumps({'expires_at':time.time()+100}))
            with patch('recording.sys.platform','darwin'),patch('recording.subprocess.run') as run:
                store.reveal(SID)
                self.assertEqual(run.call_args.args[0],['/usr/bin/open','-R',str(video.resolve())])
                with self.assertRaises(ValueError):store.reveal('../outside')
                self.assertEqual(run.call_count,1)

class PracticeAudioTests(unittest.TestCase):
    def test_no_turn_callback_and_no_prompt(self):
        import numpy as np
        from unittest.mock import Mock
        on_turn=Mock();a=Audio(on_turn,Mock());a.ready=True
        a.transcribe=Mock(return_value='Hello there')
        raw=np.full(16000,1000,dtype='<i2').tobytes()
        self.assertEqual(a.practice_transcribe(raw),'Hello there')
        self.assertTrue(a.transcribe.call_args.kwargs['practice'])
        self.assertEqual(len(a.transcribe.call_args.args[0]),16000)
        on_turn.assert_not_called()
        self.assertEqual(a.practice_transcribe(bytes(32000)),'')
        self.assertEqual(a.transcribe.call_count,1)
        a.active=True
        with self.assertRaises(ValueError):a.practice_transcribe(raw)
