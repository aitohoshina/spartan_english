import io
import json
import shutil
import subprocess
import tempfile
import time
import unittest
from pathlib import Path
from recording import Recordings, byte_range, RETENTION

SID='chat-0123456789abcdef'

class RecordingTests(unittest.TestCase):
    def test_range(self):
        self.assertEqual(byte_range(None,100),(0,99,False))
        self.assertEqual(byte_range('bytes=10-19',100),(10,19,True))
        self.assertEqual(byte_range('bytes=90-',100),(90,99,True))
        self.assertEqual(byte_range('bytes=-12',100),(88,99,True))
        for bad in ('bytes=100-','bytes=8-2','bytes=1-2,3-4','bytes=-0'):
            with self.assertRaises(ValueError):byte_range(bad,100)
    def test_expiry_and_path_safety(self):
        with tempfile.TemporaryDirectory() as tmp:
            store=Recordings(tmp);video,meta,*_=store.paths(SID)
            video.write_bytes(b'video');meta.write_text(json.dumps({'expires_at':time.time()+5}))
            self.assertIsNotNone(store.info(SID));store.cleanup(time.time()+6)
            self.assertFalse(video.exists());self.assertFalse(meta.exists())
            with self.assertRaises(ValueError):store.paths('../secret')
    @unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'),'ffmpeg required')
    def test_remux_and_seekable_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);source=root/'sample.webm'
            subprocess.run(['ffmpeg','-v','error','-f','lavfi','-i','color=size=160x90:rate=15','-f','lavfi','-i','sine=frequency=440','-t','1','-c:v','libvpx','-c:a','libopus',str(source)],check=True,capture_output=True)
            store=Recordings(root/'recordings');body=source.read_bytes();end=time.time()
            result=store.save(SID,io.BytesIO(body),len(body),end-1,end)
            self.assertAlmostEqual(result['duration'],1,delta=.2)
            self.assertEqual(result['expires_at'],end+RETENTION)
            with store.open_video(SID) as f:self.assertEqual(len(f.read()),result['bytes'])
            self.assertEqual(store.info(SID),result)
            self.assertFalse(store.paths(SID)[2].exists())
            with self.assertRaises(ValueError):store.save(SID,io.BytesIO(body),len(body),end-1,end)
            self.assertEqual(store.info(SID),result)
