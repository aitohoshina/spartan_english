"""Review navigation and full transcript copy are local UI operations."""
import shutil, subprocess, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

@unittest.skipUnless(shutil.which('node'),'Node unavailable')
class ReviewNavigationTests(unittest.TestCase):
    def run_js(self,script):
        subprocess.run(['node','-e',script],cwd=ROOT,check=True)

    def test_copy_selected_transcript_and_empty_state(self):
        self.run_js(r'''
const vm=require('vm'),fs=require('fs'),assert=require('assert');
function el(tag){return {tag,children:[],textContent:'',append(...xs){this.children.push(...xs)},setAttribute(){},addEventListener(type,fn){this[type]=fn}}}
const writes=[],document={createElement:el};const navigator={clipboard:{async writeText(t){writes.push(t)}}};
const src=fs.readFileSync('web/conversation-review.js','utf8').split("$('refresh').onclick=")[0];
(async()=>{const ctx={document,navigator};vm.createContext(ctx);vm.runInContext(src,ctx);
const turns=[{role:'PARTNER',text:'Where are you from?'},{role:'SELF',text:'Japan.\nI live in Tokyo.'}];
ctx.turns=turns;const row=vm.runInContext('transcriptHeader(turns)',ctx);const [h,b]=row.children;assert.equal(h.textContent,'会話全文');assert.equal(b.textContent,'コピー');assert(!b.disabled);await b.click();assert.equal(writes[0],'PARTNER: Where are you from?\nSELF: Japan.\nI live in Tokyo.');assert.equal(b.textContent,'コピー済み');
const empty=vm.runInContext('transcriptHeader([])',ctx);assert(empty.children[1].disabled);
navigator.clipboard.writeText=async()=>{throw Error('denied')};await b.click();assert.equal(b.textContent,'コピー失敗');})().catch(e=>{console.error(e);process.exit(1)});
''')

    def test_brand_goes_to_training_without_reload_when_home_loaded(self):
        self.run_js(r'''
const fs=require('fs'),vm=require('vm'),assert=require('assert');let handler,called,href;
const src=fs.readFileSync('web/app.js','utf8');const start=src.indexOf("document.querySelector('.brand').addEventListener");const end=src.indexOf("document.querySelectorAll('[data-tab],[data-go]')",start);assert(start>=0&&end>start);
const ctx={s:{active:true},document:{querySelector(selector){assert.equal(selector,'.brand');return {addEventListener(type,fn){handler=fn}}}},location:{hash:'#growth',pathname:'/',search:''},history:{replaceState(a,b,url){href=url}},go(tab){called=tab}};vm.runInNewContext(src.slice(start,end),ctx);let prevented=false;handler({button:0,preventDefault(){prevented=true}});assert(prevented);assert.equal(called,'train');assert.equal(href,'/');prevented=false;handler({button:0,metaKey:true,preventDefault(){prevented=true}});assert(!prevented);
''')

    def test_logo_link_on_every_page(self):
        for name in ('web/index.html','web/conversation-review.html','web/weaknesses.html','instant_drills_v2/web/index.html'):
            self.assertIn('class="brand" href="/" aria-label="Spartan English — 訓練"',(ROOT/name).read_text())
