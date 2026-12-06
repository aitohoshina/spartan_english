import json, os, tempfile, unittest, shutil, subprocess
from pathlib import Path
from unittest.mock import patch
from app import App
import batch_review
from mastery_rules import success_history

class SuccessfulPhraseTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup)
        with patch('app.Audio'),patch('app.threading.Thread'):
            self.a=App(os.path.join(tmp.name,'db'))
        self.addCleanup(self.a.db.close)
        self.db=self.a.db;self.sid='chat-phrases'
        self.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(self.sid,1,10))
        self.db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(self.sid,))
        for i,t in [(1,"I'm currently"),(2,'living in Tokyo. I like it here.')]:
            self.db.execute('INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)',(i,self.sid,'SELF',i,i+.5,t,'[1]','[]'))
        self.db.commit()
        self.result=dict(mission_id=1,self_id=2,partner_id=None,evidence_ids=[1,2],status='PASS',criteria={'target':True},grammar_ok=True,naturalness_ok=True,meaning_ok=True,context_ok=True,objective_ok=True,asr_uncertain=False,semantic_summary='Talking about living in Tokyo',semantic_category='location',reason_ja='達成')
    def analyze(self,phrase):
        r=dict(self.result,successful_phrase=phrase)
        with patch('app.api',return_value={'summary_ja':'達成','grammar':[],'naturalness':[],'results':[r]}) as api:
            self.a.analyze_session(self.sid);api.assert_called_once()
        return success_history(self.db,[1])[1]['1'][0]
    def test_exact_excerpt_single_analysis(self):
        h=self.analyze("I'm currently living in Tokyo.")
        self.assertEqual(h['phrase'],"I'm currently living in Tokyo.")
        self.assertEqual(h['quote_kind'],'excerpt')
        self.a.s['selected']=[2,3,4,5,6]
        self.assertEqual(self.a.snapshot()['success_history'][1]['1'][0]['phrase'],h['phrase'])
    def test_phrase_passes_directly_without_exact_match_filter(self):
        # Punctuation variation must not discard the supplied phrasebook entry.
        # Add punctuation variation that is not a substring of the recorded group.
        phrase="I'm currently living in Tokyo!"
        h=self.analyze(phrase)
        self.assertEqual(h['phrase'],"I'm currently living in Tokyo.")
        self.assertEqual(h['quote_kind'],'excerpt')
        row=self.db.execute('SELECT evaluation_json FROM mission_attempts WHERE mission_id=1').fetchone()
        self.assertEqual(json.loads(row[0])['successful_phrase'],h['phrase'])
    def test_prompt_distinguishes_quotation_from_summary(self):
        p=batch_review.PROMPT
        self.assertIn('For every PASS, fill actual_phrase',p)
        self.assertIn('verbatim complete relevant SELF quote',p)
        self.assertIn('copy, never rewrite',p)
    def test_legacy_summary_is_not_displayed_as_phrase(self):
        r=dict(self.result,semantic_summary="I'm working on my pronunciation, and I ask the partner what English skill they want to improve.",content_ja='発音に取り組んでいることを簡潔に述べている。')
        self.a.mastery.record_attempt(r,1,self.sid,None,1,{'id':2,'text':"I'm currently living in Tokyo."},True)
        self.assertEqual(success_history(self.db,[1])[1]['1'][0]['phrase'],"I'm currently living in Tokyo.")
    def test_legacy_history_without_new_analysis(self):
        self.a.mastery.record_attempt(self.result,1,self.sid,None,1,{'id':2,'text':"I'm currently living in Tokyo."},True)
        with patch('app.api') as api:
            self.assertEqual(success_history(self.db,[1])[1]['1'][0]['phrase'],"I'm currently living in Tokyo.")
            self.db.execute("UPDATE mission_attempts SET original_text=NULL WHERE mission_id=1")
            self.assertEqual(success_history(self.db,[1])[1]['1'][0]['phrase'],"I'm currently living in Tokyo. I like it here.")
            self.db.execute('DELETE FROM turns WHERE session=?',(self.sid,))
            self.assertEqual(success_history(self.db,[1])[1]['1'][0]['phrase'],'')
            api.assert_not_called()
    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_display_only_quotes_and_library(self):
        script=r'''
const vm=require('vm'),fs=require('fs'),assert=require('assert');const src=fs.readFileSync('web/app.js','utf8');const head=src.slice(src.indexOf('const $='),src.indexOf('async function get'));const fn=src.slice(src.indexOf('function successContent('),src.indexOf('function detail('));vm.runInNewContext(head+fn+`
s={success_history:{1:{'1':[{phrase:"I'm currently living in Tokyo.",meaning:'Talking about living in Tokyo'}],'2':[{phrase:"I'm currently living in Tokyo."},{phrase:'I am currently studying English.'}]}}};missions=[{id:1,phrase:"I'm currently ..."}];
assert(successContent(1,0,false).includes('living in Tokyo.'));assert(!successContent(1,0,false).includes('Talking about'));assert(phraseLibrary().includes('2件'));s.active={};assert.strictEqual(successContent(1,0,true),'');assert(!phraseLibrary().includes('living in Tokyo'));`,{assert});
'''
        subprocess.run(['node','-e',script],check=True,cwd=Path(__file__).resolve().parents[1])
