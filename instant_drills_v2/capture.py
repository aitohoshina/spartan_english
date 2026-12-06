"""SELF-only PortAudio recording, with device sample clock mapped to monotonic."""
import queue, time, threading

class CaptureError(Exception): pass

class Capture:
    def __init__(self, device, threshold=.008, clock=time.monotonic):
        self.device=device; self.threshold=float(threshold); self.clock=clock
        self.q=queue.Queue(maxsize=800); self.stream=None; self.error=None; self.rate=None
        self.closed=threading.Event(); self.marked=threading.Event(); self.display=None; self.uncertainty=0
    def start(self):
        import sounddevice as sd
        import numpy as np
        self.np=np
        self.rate=int(sd.query_devices(self.device,'input')['default_samplerate'])
        def callback(indata, frames, t, status):
            if status.input_overflow: self.error='マイク入力が欠落しました'
            if self.closed.is_set(): return
            try:
                # ADC timestamp is start of block; subtract PortAudio's own current time.
                # No pre-roll subtraction from onset. Callback scheduling error is conservative.
                stamp=self.clock()+float(t.inputBufferAdcTime-t.currentTime)
                if not t.inputBufferAdcTime or not t.currentTime:
                    self.error='音声デバイスの時刻を取得できません'; return
                x=indata[:,0].copy()
                self.q.put_nowait((stamp,x))
            except Exception: self.error='マイク入力バッファエラー'
        try:
            self.stream=sd.InputStream(device=self.device,channels=1,samplerate=self.rate,dtype='float32',blocksize=max(1,int(self.rate*.02)),callback=callback)
            self.stream.start()
        except Exception:
            self.close(); raise
    def mark(self, display, uncertainty):
        self.display=display; self.uncertainty=uncertainty; self.marked.set()
    def close(self):
        self.closed.set(); self.marked.set()
        if self.stream is not None:
            stream,self.stream=self.stream,None
            try: stream.abort()
            finally: stream.close()
    def collect(self):
        if not self.marked.wait(15) or self.closed.is_set() or self.display is None:
            raise CaptureError('問題表示を確認できません')
        np=self.np; onset=None; chunks=[]; last_voice=None; prev_voice=False; pre=[]
        # Conservative tolerance: one 20ms block + clock sync error.
        error_bound=self.uncertainty+.020
        deadline=self.display+3.0+error_bound
        while not self.closed.is_set():
            if self.error: raise CaptureError(self.error)
            now=self.clock()
            try: stamp,x=self.q.get(timeout=.05)
            except queue.Empty:
                if onset is None and now>deadline+.3: raise CaptureError('発話時間を確認できる音声データが不足しています')
                if onset is not None and now>self.display+onset+20: raise CaptureError('音声入力が途切れました')
                continue
            rms=float(np.sqrt(np.mean(x*x)))
            voiced=rms>=self.threshold
            end=stamp+len(x)/self.rate
            if end<=self.display:
                prev_voice=voiced; continue
            if onset is None:
                if voiced:
                    if prev_voice or stamp<self.display-error_bound:
                        raise CaptureError('問題表示前から音声が検出されました。再試行してください')
                    onset=stamp-self.display
                    chunks.extend(pre); chunks.append(x); last_voice=end
                elif stamp>deadline:
                    return None, None, error_bound
                else:
                    pre=(pre+[x])[-3:]
                prev_voice=voiced
            else:
                chunks.append(x)
                if voiced: last_voice=end
                if end-last_voice>=.65 or end>=self.display+onset+15:
                    if end>=self.display+onset+15 and end-last_voice<.65:
                        raise CaptureError('録音上限に達しました。再試行してください')
                    break
        if self.closed.is_set(): raise CaptureError('録音を中止しました')
        if onset is None: return None,None,error_bound
        data=np.concatenate(chunks).astype(np.float32)
        # Convert to 16 kHz waveform for existing local Whisper adapter.
        if self.rate!=16000:
            n=max(1,round(len(data)*16000/self.rate))
            data=np.interp(np.arange(n)*self.rate/16000,np.arange(len(data)),data).astype(np.float32)
        return data,onset,error_bound
