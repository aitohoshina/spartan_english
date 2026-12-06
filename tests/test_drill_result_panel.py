"""Round completion uses a local result panel and returns to the setup screen."""
import shutil, subprocess, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

class DrillResultMarkupTests(unittest.TestCase):
    def test_dialog_reuses_instruction_portrait(self):
        html=(ROOT/'instant_drills_v2/web/index.html').read_text()
        self.assertIn('<dialog id="drill-result"',html)
        self.assertIn('src="/assets/coach-instruction.png?v=08374d3a"',html)
        self.assertIn('id="drill-result-close" class="primary" autofocus>訓練終了',html)
        self.assertNotIn('復習完了 ·',(ROOT/'instant_drills_v2/web/app.js').read_text())

@unittest.skipUnless(shutil.which('node'),'Node unavailable')
class DrillResultFlowTests(unittest.TestCase):
    def test_result_flow_and_reload(self):
        subprocess.run(['node','-e',r'''
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('instant_drills_v2/web/app.js','utf8');
const memory=new Map(),calls=[];let index=0,correct=0,roundId='r1',done=false,revealed=false,started=false;
function round(){return {round_id:roundId,index:Math.min(index+1,4),total:4,correct,streak:correct,done};}
function state(){return {csrf:'token',round:started?round():null,card:started&&!done?{id:`${roundId}-${index}`,question:{japanese:'例文'},revealed,answer:revealed?{reference_answer:'Example.'}:null}:null};}
function boot(){const nodes=new Map();function el(id){if(!nodes.has(id))nodes.set(id,{textContent:'',hidden:false,style:{},dataset:{},options:[],open:false,replaceChildren(){},append(){},addEventListener(type,fn){this[type]=fn},showModal(){assert(!this.open);this.open=true;},close(){this.open=false},focus(){this.focused=true}});return nodes.get(id);}
el('training').hidden=true;el('source').value='latest';const start=el('start');start.dataset.mode='normal';
const ctx={document:{getElementById:el,querySelectorAll(){return [start]},querySelector(){return start},createElement(){return el('tmp')}},location:{search:''},URLSearchParams,localStorage:{getItem(k){return memory.get(k)},setItem(k,v){memory.set(k,v)}},fetch:async(url,opts)=>{const action=url.split('/').pop();calls.push(action);if(action==='round'){started=true;roundId='r'+(calls.filter(x=>x==='round').length);index=0;correct=0;done=false;revealed=false;return {ok:true,json:async()=>round()}}if(action==='reveal')revealed=true;if(action==='grade'){const b=JSON.parse(opts.body);if(b.status==='PASS')correct++;index++;done=index===4;revealed=false;}return {ok:true,json:async()=>action==='history'?{attempts:[]}:state()};}};vm.createContext(ctx);vm.runInContext(src,ctx);return {el,start,ctx};}
const settle=()=>new Promise(r=>setImmediate(r));
(async()=>{let p=boot();await settle();await p.start.onclick();for(let i=0;i<4;i++){await p.el('reveal').onclick();await p.el(i===0?'wrong':'right').onclick();assert.equal(p.el('drill-result').open,i===3);}assert.equal(p.el('drill-result-correct').textContent,'3 / 4');assert.equal(p.el('drill-result-wrong').textContent,'不正解 1 件');assert.equal(p.el('drill-result-fill').style.width,'75%');assert(p.el('drill-result-praise').textContent);assert(p.el('training').hidden);assert(!p.el('setup').hidden);let prevented=false;p.el('drill-result').cancel({preventDefault(){prevented=true}});assert(prevented);const before=calls.length;p.el('drill-result-close').onclick();assert(!p.el('drill-result').open);assert(p.start.focused);assert.equal(calls.length,before);p=boot();await settle();assert(!p.el('drill-result').open);assert(!p.el('setup').hidden);await p.start.onclick();assert(!p.el('training').hidden);for(let i=0;i<4;i++){await p.el('reveal').onclick();await p.el('wrong').onclick();}assert(p.el('drill-result').open);assert.equal(p.el('drill-result-correct').textContent,'0 / 4');assert.equal(p.el('drill-result-fill').style.width,'0%');p=boot();await settle();assert(p.el('drill-result').open);assert.equal(p.el('drill-result-correct').textContent,'0 / 4');assert(calls.every(a=>['state','history','round','begin','reveal','grade'].includes(a)));})().catch(e=>{console.error(e);process.exit(1)});
'''],cwd=ROOT,check=True)
