"""Regression: one original, one correction, useful advice; no fragment list."""
import json
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ITEM = {
    'original': 'I wanna improve English more.',
    'corrected': 'I want to improve my English.',
    'japanese_translation': 'もっと英語力を伸ばしたい。',
    'reason_ja': '動詞と目的語を確認せよ。',
    'changes': [
        {'wrong': 'improve English', 'right': 'improve my English', 'why_ja': '自分の英語力には my English を使え。'},
        {'wrong': 'English more', 'right': 'my English', 'why_ja': '自分の英語力には my English を使え。'},
    ]
}

@unittest.skipUnless(shutil.which('node'), 'Node unavailable')
class CleanFeedbackTests(unittest.TestCase):
    def run_js(self, script):
        subprocess.run(['node', '-e', script], input=json.dumps(ITEM, ensure_ascii=False), text=True, check=True, cwd=ROOT)

    def test_instruction_shows_full_sentences_once_and_preserves_advice(self):
        self.run_js(r'''const vm=require('vm'),fs=require('fs'),assert=require('assert');
const item=JSON.parse(fs.readFileSync(0,'utf8')),nodes={},window={},document={getElementById(id){return nodes[id]??={open:false,showModal(){this.open=true},close(){this.open=false},addEventListener(){},classList:{toggle(){}}}}};
vm.runInNewContext(fs.readFileSync('web/post-training.js','utf8'),{window,document});
const render=(item,stage='instruction')=>{window.PostTraining.render({sid:'chat-test',stage,status:'complete',result:{grammar:[item],summary_ja:'確認せよ。'},mission_results:[]});return nodes['post-body'].innerHTML;};
let h=render(item);const count=(s)=>h.split(s).length-1;
assert.equal(count(item.original),1);assert.equal(count(item.corrected),1);assert.equal(count(item.changes[0].why_ja),1);assert(!h.includes('class="post-change'));assert(h.includes(item.japanese_translation));
h=render({...item,changes:item.changes.map(c=>({...c,why_ja:''}))});assert(h.includes(item.reason_ja));assert(!h.includes('class="post-change'));
h=render(item,'practice');assert(h.includes(item.original)&&h.includes(item.corrected)&&h.includes('10回ずつ'));''')

    def test_history_shows_no_fragment_pairs(self):
        self.run_js(r'''const vm=require('vm'),fs=require('fs'),assert=require('assert');
const item=JSON.parse(fs.readFileSync(0,'utf8')),nodes={};
function el(tag){return {tag,children:[],style:{},textContent:'',append(...xs){this.children.push(...xs)},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(){}}}
const document={createElement:el,getElementById(id){return nodes[id]??=el(id)}};
const source=fs.readFileSync('web/conversation-review.js','utf8').split("$('refresh').onclick=")[0];
const ctx={document,item};vm.createContext(ctx);vm.runInContext(source+`\ndata={sid:'chat-test',session:{},analysis:{status:'complete',result:{summary_ja:'確認せよ。',grammar:[item],naturalness:[{...item,original:"I am very fine.",corrected:"I am doing great.",changes:[]}]}},drills:[],turns:[]};tab='grammar';render();`,ctx);
function texts(x){return [x.textContent,...x.children.flatMap(texts)]}let t=texts(nodes['review-detail']);assert(!t.includes('変更箇所'));assert.equal(t.filter(x=>x===item.original).length,1);assert.equal(t.filter(x=>x===item.corrected).length,1);assert.equal(t.filter(x=>x===item.changes[0].why_ja).length,1);assert(t.includes(item.japanese_translation));
assert(t.includes("I am doing great."));assert(t.includes("I am very fine."));''')
