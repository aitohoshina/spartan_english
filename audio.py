"""Two independent PortAudio input streams; local Whisper only. No cloud audio for training."""
import queue, threading, time, os, io, wave, platform

# PortAudio indices are transient. Persist names, never an index.
DEFAULT_INPUTS = {'mic': 'Shure MV7+', 'partner': 'BlackHole 2ch'}


def input_name(value, role):
    # This project has two known inputs. A legacy numeric index cannot safely
    # identify either after a Mac reboot; migrate to the known role's name.
    return value.strip() if isinstance(value, str) and value.strip() else DEFAULT_INPUTS[role]


def resolve_input(devices, name):
    matches = [d for d in devices if d['name'].strip().casefold() == name.strip().casefold()]
    if not matches:
        raise ValueError(f'音声入力「{name}」が見つかりません。接続してからもう一度開始してください。')
    if len(matches) != 1:
        raise ValueError(f'同名の音声入力「{name}」が複数あります。設定で入力を確認してください。')
    return matches[0]


class Audio:
    def __init__(self, on_turn, on_error):
        self.inference_lock=threading.Lock();self.on_turn=on_turn;self.on_error=on_error;self.streams=[];self.jobs=queue.Queue(maxsize=80);self.levels={};self.model=None;self.active=False;self.context=None;self.pending=0;self.lock=threading.RLock();self.raw=[];self.dropped=0;self.engine=os.getenv('STT_ENGINE','mlx' if platform.machine()=='arm64' and platform.system()=='Darwin' else 'faster');self.ready=False;self._portaudio_needs_init=False
        threading.Thread(target=self.worker,daemon=True).start()
    def devices(self):
        import sounddevice as sd
        # PortAudio can retain its device list until reinitialized on macOS.
        # App serializes start/settings/device enumeration; never reset it
        # while recording or while an input stream still exists.
        if platform.system() == 'Darwin' and not self.active and not self.streams:
            if not self._portaudio_needs_init:
                sd._terminate()
                self._portaudio_needs_init=True
            sd._initialize()
            self._portaudio_needs_init=False
        return [dict(id=i,name=d['name'],channels=d['max_input_channels'],rate=d['default_samplerate']) for i,d in enumerate(sd.query_devices()) if d['max_input_channels']>0]
    def warmup(self):
        import numpy as np
        if self.engine=='mlx':
            import mlx_whisper
            self.model=mlx_whisper;self.model.transcribe(np.zeros(16000,dtype=np.float32),path_or_hf_repo=os.getenv('MLX_MODEL','mlx-community/whisper-small-mlx'),language='en',condition_on_previous_text=False,verbose=None)
        else:
            from faster_whisper import WhisperModel
            self.model=WhisperModel(os.getenv('WHISPER_MODEL','small.en'),device='cpu',compute_type='int8')
        self.ready=True
    def prepare(self):
        if self.ready:return
        with self.lock:
            if self.pending:return
            self.pending+=1
        self.jobs.put(('warm',))
    def start(self,mic,partner,context,exam=False,threshold=.008):
        import sounddevice as sd
        import numpy as np
        if self.active or self.pending:raise RuntimeError('音声処理が完了するまで待機してください')
        if not self.ready:raise RuntimeError('Whisperモデルを先に準備してください')
        devices=self.devices()
        mic_device=resolve_input(devices,mic)
        partner_device=None if exam else resolve_input(devices,partner)
        if partner_device and mic_device['id']==partner_device['id']:raise ValueError('別々の入力デバイスを指定してください')
        self.context=context;self.active=True;self.raw=[];self.dropped=0;self.levels={};self.buffers={}
        try:
            for role,d in [('SELF',mic_device)]+([] if exam else [('PARTNER',partner_device)]):
                device=d['id'];rate=int(d['rate']); channels=min(2,int(d['channels'])) if role=='PARTNER' else 1
                b={'rate':rate,'chunks':[],'start':0,'last':0,'pre':[],'role':role,'ctx':context,'exam':exam,'threshold':threshold};self.buffers[role]=b
                def cb(indata,frames,ti,status,b=b):
                    now=time.time(); data=indata.mean(axis=1).astype(np.float32,copy=True)
                    if status:
                        self.dropped+=1
                    with self.lock:
                        if not self.active:return
                        rms=float(np.sqrt(np.mean(data*data)));self.levels[b['role']]=rms
                        if b['exam']:self.raw.append((now,data.copy(),b['rate']))
                        voiced=rms>=b['threshold']; block=frames/b['rate']
                        if not b['chunks']:
                            b['pre'].append(data);b['pre']=b['pre'][-3:]
                            if voiced:b['chunks']=b['pre'][:];b['pre']=[];b['start']=now-block*len(b['chunks']);b['last']=now
                        else:
                            b['chunks'].append(data)
                            if voiced:b['last']=now
                            if now-b['last']>=.65 or now-b['start']>=12:self.flush(b,now)
                stream=sd.InputStream(device=device,samplerate=rate,channels=channels,dtype='float32',blocksize=max(1,int(rate*.1)),callback=cb);self.streams.append(stream);stream.start()
        except Exception:
            self.stop(discard=True);raise
    def flush(self,b,now):
        if not b['chunks']:return
        chunks=b['chunks'];start=b['start'];end=max(start,b['last']);b['chunks']=[];b['pre']=[]
        if end-start<.25:return
        try:
            self.jobs.put_nowait(('turn',b['ctx'],b['role'],start,end,chunks,b['rate']));self.pending+=1
        except queue.Full:self.dropped+=1
    def stop(self,discard=False):
        with self.lock:
            self.active=False
            if discard:self.context=None
        for s in self.streams:
            try:s.stop()
            except Exception:pass
            try:s.close()
            except Exception:pass
        self.streams=[]
        with self.lock:
            if not discard:
                for b in getattr(self,'buffers',{}).values():self.flush(b,time.time())
            else:self.raw=[];self.levels={}
            self.buffers={}
    @staticmethod
    def resample(data,rate):
        import numpy as np
        if rate==16000:return data.astype(np.float32)
        return np.interp(np.arange(round(len(data)*16000/rate))*rate/16000,np.arange(len(data)),data).astype(np.float32)
    def exam_wav(self):
        import numpy as np
        # Three 15-second speech-bearing windows selected across the exam, max 45 sec.
        with self.lock: raw=self.raw[:]
        if not raw:return None
        rate=raw[0][2]; data=np.concatenate([x[1] for x in raw]); windows=[]
        for section in np.array_split(data,3):
            size=min(len(section),15*rate)
            if size<rate:continue
            starts=range(0,max(1,len(section)-size+1),max(1,rate*5)); best=max(starts,key=lambda s:float(np.mean(section[s:s+size]**2))); part=section[best:best+size]
            if float(np.sqrt(np.mean(part**2)))>.004:windows.append(self.resample(part,rate))
        if not windows:return None
        data=np.concatenate(windows);buf=io.BytesIO()
        with wave.open(buf,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes((np.clip(data,-1,1)*32767).astype('<i2').tobytes())
        return buf.getvalue()
    def practice_transcribe(self, raw):
        """One in-memory, 16 kHz mono PCM snapshot; never calls on_turn or writes data."""
        import numpy as np
        if not self.ready or self.active or self.pending:
            raise ValueError('文字起こし準備中、または会話中です。')
        data=np.frombuffer(raw,dtype='<i2').astype(np.float32)/32768
        if len(data)<4800 or float(np.sqrt(np.mean(data*data)))<.003:return ''
        with self.inference_lock:
            if self.active or self.pending:raise ValueError('会話終了後に練習せよ。')
            return self.transcribe(data, practice=True)
    def transcribe(self,data,practice=False):
        if self.engine=='mlx':
            r=self.model.transcribe(data,path_or_hf_repo=os.getenv('MLX_MODEL','mlx-community/whisper-small-mlx'),language='en',condition_on_previous_text=False,verbose=None)
            return ' '.join(s['text'] for s in r.get('segments',[]) if s.get('no_speech_prob',0)<.65 and s.get('avg_logprob',0)>-1.3).strip()
        seg,_=self.model.transcribe(data,language='en',beam_size=1 if practice else 3,vad_filter=not practice,condition_on_previous_text=False)
        return ' '.join(s.text for s in seg if s.no_speech_prob<.65 and s.avg_logprob>-1.3).strip()
    def worker(self):
        while True:
            job=self.jobs.get()
            try:
                if job[0]=='warm':self.warmup();continue
                _,ctx,role,start,end,chunks,rate=job
                if ctx!=self.context:continue
                import numpy as np
                data=self.resample(np.concatenate(chunks),rate)
                with self.inference_lock:text=self.transcribe(data)
                if text and ctx==self.context:self.on_turn(ctx,role,start,end,text)
            except Exception as e:
                if job[0]=='warm' or job[1]==self.context:self.on_error('STT: '+str(e));self.dropped+=1
            finally:
                with self.lock:self.pending=max(0,self.pending-1)
                self.jobs.task_done()
