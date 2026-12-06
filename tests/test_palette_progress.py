import unittest, shutil, subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class PaletteProgressTests(unittest.TestCase):
    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_labels(self):
        script=r'''
const vm=require('vm'),fs=require('fs'),assert=require('assert');const src=fs.readFileSync('web/app.js','utf8');const head=src.slice(src.indexOf('const $='),src.indexOf('async function get'));const fn=src.slice(src.indexOf('function progress('),src.indexOf('function masteryView('));vm.runInNewContext(head+fn+`
s={mastery:{1:{mastery_level:0},2:{mastery_level:1,lv2_successes:2},3:{mastery_level:2,lv3_successes:1},4:{mastery_level:3}},hidden:[]};
assert.strictEqual(stageLabel({id:1},0),'Lv.1');assert.strictEqual(stageLabel({id:2},1),'Lv.2');assert.strictEqual(stageLabel({id:3},2),'Lv.3');assert.strictEqual(stageLabel({id:4},3),'Lv.3');assert.strictEqual((bars(3).match(/class="ok"/g)||[]).length,2);`,{assert});
'''
        subprocess.run(['node','-e',script],cwd=ROOT,check=True)
    def test_no_duplicate_current_stage(self):
        js=(ROOT/'web/app.js').read_text()
        self.assertNotIn('現在 Lv.',js)
        self.assertNotIn('class="detail-state"',js)
