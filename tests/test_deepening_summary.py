import json, shutil, subprocess, unittest
from pathlib import Path
from batch_review import PROMPT
from conversation_review import validated

ROOT=Path(__file__).resolve().parents[1]
TURNS=[{'id':1,'role':'PARTNER','start':1,'end':2,'text':'I started playing soccer when I was six.'},{'id':2,'role':'SELF','start':3,'end':4,'text':'Oh, nice.'}]
RESULT={'summary_ja':'6歳で始めたという話を拾え。サッカーを始めたきっかけを聞け。','strengths_ja':['相手の話に反応した。'],'deepening':[{'partner_turn_id':1,'self_turn_id':2,'partner_actual':TURNS[0]['text'],'self_actual':TURNS[1]['text'],'reaction_example':'What got you into soccer at such a young age?'}],'analysis_issues':['missing']}

class DeepeningSummaryTests(unittest.TestCase):
    def test_schema_uses_one_advice_and_existing_exchange(self):
        schema=json.loads(PROMPT.split('Schema (omit optional fields when irrelevant):\n',1)[1].split('\n',1)[0])
        self.assertIn('deepen',schema['summary_ja']);self.assertNotIn('deepening',schema)
        clean=validated(RESULT,TURNS);self.assertEqual(clean['summary_ja'],RESULT['summary_ja']);self.assertEqual(clean['deepening'],[])

    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_instruction_reuses_advice_and_exchange_without_warning(self):
        self.run_js(r'''const vm=require('vm'),fs=require('fs'),assert=require('assert');const fixture=JSON.parse(fs.readFileSync(0,'utf8')),nodes={},window={},document={getElementById(id){return nodes[id]??={open:false,showModal(){this.open=true},close(){this.open=false},addEventListener(){},classList:{toggle(){}}}}};vm.runInNewContext(fs.readFileSync('web/post-training.js','utf8'),{window,document});window.PostTraining.render({sid:'chat-test',stage:'instruction',status:'complete',result:fixture.result,mission_results:[]});const h=nodes['post-body'].innerHTML;assert(h.includes(fixture.result.summary_ja));for(const v of ['相手の発言','自分の返答','改善例'])assert(!h.includes(v));assert(!h.includes('件数は確認済み'));assert(!h.includes('一部の指摘'));assert(h.includes('会話を深掘りせよ。'));''')

    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_review_summary_transcript_and_evidence_navigation(self):
        self.run_js(r'''const vm=require('vm'),fs=require('fs'),assert=require('assert');const fixture=JSON.parse(fs.readFileSync(0,'utf8')),nodes={};function el(tag){return {tag,children:[],style:{},textContent:'',append(...xs){this.children.push(...xs)},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(type,fn){this[type]=fn}}};const document={createElement:el,getElementById(id){return nodes[id]??=el(id)}};const source=fs.readFileSync('web/conversation-review.js','utf8').split("$('refresh').onclick=")[0];const ctx={document,fixture};vm.createContext(ctx);vm.runInContext(source+`\ndata={sid:'chat-test',session:{},analysis:{status:'complete',result:fixture.result},drills:[],turns:fixture.turns};render();`,ctx);function texts(x){return [x.textContent,...x.children.flatMap(texts)]}const root=nodes['review-detail'],t=texts(root);assert(t.includes(fixture.result.summary_ja));assert(!t.includes('達成事項'));assert(t.indexOf('会話全文')>t.indexOf(fixture.result.summary_ja));assert(!t.includes('改善例'));assert(t.includes(fixture.turns[0].text));assert(!t.some(x=>x.includes('件数は確認済み')));const nav=root.children.find(x=>x.className==='review-tabs');const tabs=nav.children.map(x=>x.textContent);assert(!tabs.includes('会話全文'));assert(!tabs.includes('会話の深掘り'));assert(!tabs.includes('自然な英語'));assert(tabs.includes('文法・表現'));let scroll=false;nodes['turn-2']={classList:{add(c){assert.equal(c,'highlight')}},scrollIntoView(){scroll=true}};vm.runInContext(`tab='grammar';const tmp=node('div');evidence(tmp,[2]);tmp.children[0].click();`,ctx);assert(scroll);assert.equal(vm.runInContext('tab',ctx),'summary');''')

    def run_js(self, script):
        subprocess.run(['node','-e',script],input=json.dumps({'result':RESULT,'turns':TURNS},ensure_ascii=False),text=True,cwd=ROOT,check=True)
