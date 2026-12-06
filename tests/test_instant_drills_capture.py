import unittest
try:
    import numpy as np
except ImportError:
    np=None
from instant_drills_v2.capture import Capture, CaptureError

@unittest.skipIf(np is None,'NumPy not installed')
class CaptureTests(unittest.TestCase):
    def make(self,voice_start=None,voice_end=None,prevoice=False):
        c=Capture('fake',.008,clock=lambda:100.0);c.np=np;c.rate=16000;c.mark(100.0,.005)
        for i in range(-4,201):
            t=i*.02;voiced=(voice_start is not None and voice_start<=i<voice_end) or (prevoice and -3<=i<=2)
            c.q.put((100+t,np.full(320,.05 if voiced else 0,dtype=np.float32)))
        return c
    def test_onset_excludes_preroll_and_end(self):
        c=self.make(60,100);audio,onset,err=c.collect();self.assertAlmostEqual(onset,1.2);self.assertGreater(len(audio),16000);self.assertAlmostEqual(err,.025)
    def test_silence_times_out(self):
        c=self.make();audio,onset,_=c.collect();self.assertIsNone(audio);self.assertIsNone(onset)
    def test_speech_before_prompt_is_hold(self):
        c=self.make(prevoice=True)
        with self.assertRaises(CaptureError):c.collect()
