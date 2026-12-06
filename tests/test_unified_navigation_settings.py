"""Unified navigation and settings use existing local endpoints."""
import unittest, shutil, subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class UnifiedNavigationTests(unittest.TestCase):
    def test_settings_link_on_all_review_pages(self):
        for rel in ('web/conversation-review.html','web/weaknesses.html','instant_drills_v2/web/index.html'):
            html=(ROOT/rel).read_text()
            self.assertIn('href="/#settings" class="settings-nav"',html)
            self.assertIn('href="/#growth">戦績</a>',html)
    def test_home_initial_settings_route(self):
        js=(ROOT/'web/app.js').read_text()
        self.assertIn("location.hash==='#settings'?'settings'",js)
        self.assertIn("if(initial!=='train')go(initial)",js)
    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_settings_status_and_saved_inputs(self):
        subprocess.run(['node','-e',r'''
const fs=require('fs'),vm=require('vm'),assert=require('assert');const js=fs.readFileSync('web/app.js','utf8');const code=js.slice(js.indexOf('function renderSettings(){'),js.indexOf('async function poll(){'));const fields={};const $=id=>fields[id]??=( {dataset:{}} );let calls=[];const ctx={$: $,s:{config:{mic:"Shure MV7+",partner:"BlackHole 2ch"},audio:{ready:true,pending:0},key:true},act:async(n,d)=>{calls.push([n,d]);return true}};vm.createContext(ctx);vm.runInContext(code,ctx);vm.runInContext('renderSettings()',ctx);assert.equal($('ready-input-text').textContent,'保存済み');assert($('prepare').disabled);assert.equal($('ready-ai-text').textContent,'キー設定済み');ctx.s.audio.ready=false;ctx.s.audio.pending=0;vm.runInContext('renderSettings()',ctx);assert(!$('prepare').disabled);$('mic').value='Shure MV7+';$('partner').value='BlackHole 2ch';$('threshold').value='.008';(async()=>{await vm.runInContext('saveSettings()',ctx);assert.equal(calls.length,1);assert.equal(calls[0][0],'config');assert.equal(calls[0][1].mic,"Shure MV7+");assert.equal(calls[0][1].threshold,.008);$('mic').value='';await vm.runInContext('saveSettings()',ctx);assert.equal(calls.length,1)})().catch(e=>{console.error(e);process.exit(1)});
'''],cwd=ROOT,check=True)
