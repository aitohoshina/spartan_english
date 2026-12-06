"""Local flashcards: reveal a saved reference, then self-grade. No microphone or API."""
import json, re, secrets, threading, uuid
from pathlib import Path
from urllib.parse import urlsplit
from .core import Store, Round, Drill

class SelfService:
    def __init__(self, *, db_path, load_drills):
        self.store=Store(db_path);self.load_drills=load_drills;self.lock=threading.RLock()
        self.csrf=secrets.token_urlsafe(32);self.round=None;self.card=None;self.result=None
    def new_round(self,mode,source='latest'):
        if not isinstance(source,str) or not (source in ('all','latest') or (source.startswith('session:chat-') and len(source)<=108) or re.fullmatch(r'weakness:[a-z_]{1,40}',source)):raise ValueError('問題範囲が不正です')
        if mode not in ('normal','wrong','streak'):raise ValueError('モードが不正です')
        with self.lock:
            ds={d.id:d for d in self.load_drills('all' if mode=='wrong' and source in ('all','latest') else source)}
            if mode=='wrong':ds={k:ds[k] for k in self.store.wrong_ids() if k in ds}
            if not ds:raise ValueError('復習問題がありません。会話分析が完了すると追加されます。')
            self.round=Round(list(ds.values())[:10],mode);self.card=None;self.result=None;return self.round.public()
    def begin(self,rid):
        with self.lock:
            if not self.round or self.round.id!=rid or self.round.done:raise ValueError('ラウンドがありません')
            if not self.card:self.card={'id':uuid.uuid4().hex,'revealed':False};self.result=None
            return self.state()
    def reveal(self,aid):
        with self.lock:
            if not self.card or aid!=self.card['id']:raise ValueError('カードが変わりました')
            self.card['revealed']=True;return self.state()
    def grade(self,aid,status):
        if status not in ('PASS','FAIL'):raise ValueError('正解か不正解を選択してください')
        with self.lock:
            if self.result and aid==self.result['attempt_id']:return self.state()
            if not self.card or self.card['id']!=aid or not self.card['revealed']:raise ValueError('解答を表示してから採点してください')
            d=self.round.current
            result={'status':status,'grading_method':'self','reference_answer':d.reference,'explanation_ja':d.explanation,'target_pattern':d.target_pattern,'alternative_answers':list(d.alternatives),'prompt_ja':d.japanese}
            self.store.save(aid,d,self.round.id,self.round.mode,'',None,0,result)
            self.round.apply(aid,status);self.result={'attempt_id':aid,**result};self.card=None;return self.state()
    def state(self):
        with self.lock:
            card=None
            if self.card and self.round and not self.round.done:
                d=self.round.current;card={**self.card,'question':d.public()}
                if card['revealed']:card['answer']={'reference_answer':d.reference,'explanation_ja':d.explanation,'target_pattern':d.target_pattern,'alternative_answers':list(d.alternatives)}
            return {'round':self.round.public() if self.round else None,'card':card,'result':self.result}
    def handle(self,h):
        path=urlsplit(h.path).path;base='/api/instant-v2/'
        pages={'/instant-drills':('index.html','text/html; charset=utf-8'),'/instant-drills.js':('app.js','text/javascript; charset=utf-8'),'/instant-drills.css':('style.css','text/css; charset=utf-8')}
        if path not in pages and not path.startswith(base):return False
        def send(code,data,ctype='application/json; charset=utf-8'):
            raw=data if isinstance(data,bytes) else json.dumps(data,ensure_ascii=False).encode();h.send_response(code);h.send_header('Content-Type',ctype);h.send_header('Content-Length',str(len(raw)));h.send_header('Cache-Control','no-store');h.send_header('X-Content-Type-Options','nosniff');h.end_headers();h.wfile.write(raw)
        try:
            if h.command=='GET' and path in pages:
                name,ctype=pages[path];send(200,(Path(__file__).parent/'web'/name).read_bytes(),ctype);return True
            action=path[len(base):]
            if h.command=='GET':
                if action=='state':data={**self.state(),'csrf':self.csrf}
                elif action=='history':data={'attempts':self.store.history()}
                else:send(404,{'error':'Not found'});return True
            elif h.command=='POST':
                if h.headers.get('X-Drill-Token')!=self.csrf or h.headers.get('Sec-Fetch-Site') not in (None,'same-origin','none') or h.headers.get('Origin') not in (None,f'http://127.0.0.1:{h.server.server_port}',f'http://localhost:{h.server.server_port}'):
                    send(403,{'error':'Forbidden'});return True
                n=int(h.headers.get('Content-Length','0'))
                if not 0<n<=16384:raise ValueError('入力サイズが不正です')
                b=json.loads(h.rfile.read(n))
                if not isinstance(b,dict):raise ValueError('入力が不正です')
                if action=='round':data=self.new_round(b.get('mode'),b.get('source','latest'))
                elif action=='begin':data=self.begin(b.get('round_id'))
                elif action=='reveal':data=self.reveal(b.get('attempt_id'))
                elif action=='grade':data=self.grade(b.get('attempt_id'),b.get('status'))
                else:send(404,{'error':'Not found'});return True
            else:send(405,{'error':'Method not allowed'});return True
            send(200,data)
        except (ValueError,TypeError,KeyError) as e:send(400,{'error':str(e)})
        except (BrokenPipeError,ConnectionResetError):pass
        except Exception:send(503,{'error':'復習データを読み書きできませんでした。'})
        return True
