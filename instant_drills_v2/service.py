"""Mountable HTTP service for the existing local app. Host adapters are explicit."""
import json, math, secrets, threading, time, uuid
from pathlib import Path
import re
from urllib.parse import urlsplit
from .core import Store, Round, evaluate, Drill
from .capture import Capture

class RequestError(Exception): pass

class Service:
    def __init__(self, *, db_path, load_drills, grade, transcribe, mic_config, reserve_audio, release_audio, capture_factory=Capture):
        self.store=Store(db_path); self.load_drills=load_drills; self.grade=grade
        self.transcribe=transcribe; self.mic_config=mic_config
        self.reserve_audio=reserve_audio; self.release_audio=release_audio; self.capture_factory=capture_factory
        self.lock=threading.RLock(); self.round=None; self.attempt=None; self.result=None
        self.csrf=secrets.token_urlsafe(32)
    def new_round(self, mode, source='latest'):
        if not isinstance(source,str) or (source not in ('latest','all') and not (source.startswith('session:chat-') and len(source)<=108) and not re.fullmatch(r'weakness:[a-z_]{1,40}',source)): raise RequestError('不明な問題範囲です')
        with self.lock:
            if self.attempt: raise RequestError('採点処理中です')
            if mode not in ('normal','wrong','streak'): raise RequestError('不明なモードです')
            drills=list(self.load_drills('all' if mode=='wrong' and source in ('all','latest') else source))
            if any(not isinstance(d,Drill) for d in drills): raise ValueError('load_drills must return Drill objects')
            dedup={}
            for d in drills: dedup.setdefault(d.id,d)
            if mode=='wrong': drills=[dedup[k] for k in self.store.wrong_ids() if k in dedup]
            else: drills=list(dedup.values())
            if not drills: raise RequestError('復習問題がありません。会話分析を実行してください。')
            self.round=Round(drills[:10],mode); self.result=None
            return self.round.public()
    def begin(self, round_id):
        with self.lock:
            if not self.round or self.round.id!=round_id or self.round.done: raise RequestError('ラウンドがありません')
            if self.attempt: raise RequestError('録音中または採点中です')
            if not self.reserve_audio(): raise RequestError('会話または試験が実行中です')
            cap=None
            try:
                device,threshold=self.mic_config()
                cap=self.capture_factory(device,threshold)
                cap.start()
                a={'id':uuid.uuid4().hex,'cap':cap,'drill':self.round.current,'round':self.round,'stage':'ready','created':time.monotonic(),'cancel':False,'marked':False}
                self.attempt=a; self.result=None
                threading.Thread(target=self._work,args=(a,),daemon=True).start()
                return {'attempt_id':a['id'],'question':a['drill'].public()}
            except Exception:
                try:
                    if cap: cap.close()
                finally: self.release_audio()
                raise
    def mark(self, aid, display, uncertainty):
        with self.lock:
            a=self.attempt
            if not a or a['id']!=aid or a['cancel'] or a['marked']: raise RequestError('録音の状態が変化しました')
            if not all(type(v) in (float,int) and math.isfinite(v) for v in (display,uncertainty)): raise RequestError('不正な時刻です')
            now=time.monotonic()
            if not 0<=uncertainty<=.15 or not a['created']-.1<=display<=now+.1 or now-display>5:
                raise RequestError('表示時刻を確認できません。再試行してください。')
            a['marked']=True; a['stage']='recording'; a['cap'].mark(display,uncertainty)
            return {'ok':True}
    def cancel(self, aid):
        with self.lock:
            if self.attempt and self.attempt['id']==aid:
                self.attempt['cancel']=True
                # Wake worker; it owns stream disposal. Cancellation during grading is honored before save.
                self.attempt['cap'].closed.set(); self.attempt['cap'].marked.set()
            return {'ok':True}
    def _work(self,a):
        transcript=''; seconds=None; uncertainty=0; result=None
        try:
            try: audio,seconds,uncertainty=a['cap'].collect()
            finally: a['cap'].close()
            with self.lock: a['stage']='transcribing'
            if audio is not None:
                transcript=self.transcribe(audio)
                if not isinstance(transcript,str): raise ValueError('STT adapter must return string')
            with self.lock: a['stage']='grading'
            result=evaluate(a['drill'],transcript,seconds,uncertainty,self.grade)
        except Exception:
            # Do not expose API keys/tracebacks to browser or treat failures as learner mistakes.
            result={'status':'HOLD','explanation_ja':'録音・文字起こし・AI判定のいずれかを確認できませんでした。再試行してください。'}
        finally:
            try:
                with self.lock:
                    if a['cancel']: result={'status':'HOLD','explanation_ja':'回答を中止しました。'}
                    if result['status']!='HOLD':
                        result['reference_answer']=a['drill'].reference
                        if a['drill'].target_pattern: result['target_pattern']=a['drill'].target_pattern
                    else:
                        # HOLD retries the same question: never reveal the answer.
                        result={k:v for k,v in result.items() if k not in ('corrected_answer','alternative_answers','reference_answer','target_pattern')}
                    try:
                        self.store.save(a['id'],a['drill'],a['round'].id,a['round'].mode,transcript,seconds,uncertainty,result)
                        a['round'].apply(a['id'],result['status'])
                    except Exception:
                        result={'status':'HOLD','explanation_ja':'結果を保存できませんでした。再試行してください。'}
                    self.result={'attempt_id':a['id'],'transcript':transcript,'onset_seconds':seconds,'timing_uncertainty':uncertainty,**result,'round':a['round'].public()}
                    self.attempt=None
                    self.release_audio()
            except Exception:
                with self.lock: self.attempt=None
    def state(self):
        with self.lock:
            return {'round':self.round.public() if self.round else None,'attempt':{'id':self.attempt['id'],'stage':self.attempt['stage']} if self.attempt else None,'result':self.result}
    def handle(self, handler):
        """Call first from existing do_GET / do_POST. True means response already sent."""
        path=urlsplit(handler.path).path
        base='/api/instant-v2/'
        pages={'/instant-drills':('index.html','text/html; charset=utf-8'),'/instant-drills.js':('app.js','text/javascript; charset=utf-8'),'/instant-drills.css':('style.css','text/css; charset=utf-8')}
        if path not in pages and not path.startswith(base): return False
        def send(code,data,ctype='application/json; charset=utf-8'):
            raw=data if isinstance(data,bytes) else json.dumps(data,ensure_ascii=False).encode()
            handler.send_response(code); handler.send_header('Content-Type',ctype); handler.send_header('Content-Length',str(len(raw))); handler.send_header('Cache-Control','no-store'); handler.send_header('X-Content-Type-Options','nosniff'); handler.end_headers(); handler.wfile.write(raw)
        try:
            if handler.command=='GET' and path in pages:
                name,ctype=pages[path]; send(200,(Path(__file__).parent/'web'/name).read_bytes(),ctype); return True
            action=path[len(base):]
            if handler.command=='GET':
                if action=='clock': data={'monotonic':time.monotonic()}
                elif action=='state': data={**self.state(),'csrf':self.csrf}
                elif action=='history': data={'attempts':self.store.history()}
                else: send(404,{'error':'Not found'}); return True
            elif handler.command=='POST':
                # No CORS. Require local same-origin token; reject cross-site writes.
                if handler.headers.get('X-Drill-Token')!=self.csrf or handler.headers.get('Sec-Fetch-Site') not in (None,'same-origin','none'):
                    send(403,{'error':'Forbidden'}); return True
                n=int(handler.headers.get('Content-Length','0'))
                if not 0<n<=16384: raise RequestError('Invalid request size')
                body=json.loads(handler.rfile.read(n));
                if not isinstance(body,dict): raise RequestError('Invalid request')
                if action=='round': data=self.new_round(body.get('mode'),body.get('source','latest'))
                elif action=='begin': data=self.begin(body.get('round_id'))
                elif action=='mark': data=self.mark(body.get('attempt_id'),body.get('display'),body.get('uncertainty'))
                elif action=='cancel': data=self.cancel(body.get('attempt_id'))
                else: send(404,{'error':'Not found'}); return True
            else: send(405,{'error':'Method not allowed'}); return True
            send(200,data)
        except (RequestError,ValueError,TypeError,KeyError) as e:
            send(400,{'error':str(e) if isinstance(e,RequestError) else '入力または設定を確認してください。'})
        except (BrokenPipeError,ConnectionResetError): pass
        except Exception:
            send(503,{'error':'処理に失敗しました。既存の音声設定・DB・API状態を確認してください。'})
        return True
