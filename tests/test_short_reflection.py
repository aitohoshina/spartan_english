"""Small corrections are shared by reflection and cards; no extra API calls."""
import json, os, shutil, subprocess, tempfile, unittest
from pathlib import Path
from unittest.mock import patch
from app import App
import batch_review, after_action
from conversation_review import validated

ROOT = Path(__file__).resolve().parents[1]
ORIGINAL = 'I like English. I want to improve English. I want to know him more. How about you?'
ITEMS = [
    {'turn_id':1,'turn_ids':[1], 'original':'I want to improve English.', 'corrected':'I want to improve my English.', 'japanese_translation':'英語力を伸ばしたい。', 'reason_ja':'my English を使え。','error_types':['naturalness']},
    {'turn_id':1,'turn_ids':[1], 'original':'I want to know him more.', 'corrected':'I want to get to know him better.', 'japanese_translation':'彼のことをもっと知りたい。', 'nuance_ja':'get to know him better を使え。','error_types':['collocation']},
]
RESPONSE={'summary_ja':'短い表現を正確に使え。','grammar':[], 'naturalness':[{**ITEMS[0],'nuance_ja':ITEMS[0]['reason_ja']},ITEMS[1]], 'results':[]}

class ShortReflectionTests(unittest.TestCase):
    def test_active_prompt_defines_learning_unit_and_translation(self):
        for text in ('ONE ENTRY = ONE SHORT LEARNING UNIT','per independent mistake','faithful natural Japanese translation','not a rewritten speech','Preserve meaning','Do not duplicate the same error'):
            self.assertIn(text,batch_review.PROMPT)

    def test_two_short_corrections_same_raw_turn_preserved(self):
        r=validated(RESPONSE,[dict(id=1,role='SELF',start=1,end=8,text=ORIGINAL)])
        self.assertEqual(len(r['naturalness']),2)
        self.assertEqual([x['original'] for x in r['naturalness']],[x['original'] for x in ITEMS])
        self.assertEqual([(x['prompt_ja'],x['reference_answer']) for x in r['drill_candidates']],[(x['japanese_translation'],x['corrected']) for x in ITEMS])
        self.assertFalse(r.get('analysis_issues'))

    def test_one_api_call_persists_both_cards_and_reflection(self):
        with tempfile.TemporaryDirectory() as tmp:
            with patch('app.Audio'),patch('app.threading.Thread'):a=App(os.path.join(tmp,'db'))
            try:
                sid='chat-short-reflection'
                a.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(sid,1,9))
                a.db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(sid,))
                a.db.execute('INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)',(1,sid,'SELF',1,8,ORIGINAL,'[]','[]'))
                a.db.commit();a.s['post_training']={'sid':sid,'stage':'practice'}
                with patch('app.api',return_value=RESPONSE) as api:
                    a.analyze_session(sid);p=after_action.snapshot(a);api.assert_called_once()
                self.assertEqual(p['status'],'complete')
                self.assertEqual(len(p['result']['naturalness']),2)
                self.assertEqual(a.db.execute('SELECT COUNT(*) FROM instant_drills WHERE session_id=?',(sid,)).fetchone()[0],2)
                self.assertEqual(a.db.execute('SELECT COUNT(*) FROM correction_records WHERE session_id=?',(sid,)).fetchone()[0],2)
            finally:a.db.close()

    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_reflection_renders_individual_units_not_whole_answer(self):
        script=r'''const vm=require('vm'),fs=require('fs'),assert=require('assert');const nodes={},window={},document={getElementById(id){return nodes[id]??={open:false,showModal(){this.open=true},close(){this.open=false},addEventListener(){},classList:{toggle(){}}}}};vm.runInNewContext(fs.readFileSync('web/post-training.js','utf8'),{window,document});const x=JSON.parse(fs.readFileSync(0,'utf8'));window.PostTraining.render({sid:'chat-test',stage:'practice',status:'complete',result:{naturalness:x}});const html=nodes['post-body'].innerHTML;assert.equal((html.match(/class="post-repeat"/g)||[]).length,2);for(const c of x){for(const k of ['original','corrected','japanese_translation'])assert(html.includes(c[k].replaceAll("'",'&#39;')))}assert(!html.includes('日本語訳は取得できていない'));assert(!html.includes('How about you?'));'''
        subprocess.run(['node','-e',script],input=json.dumps(ITEMS,ensure_ascii=False),text=True,check=True,cwd=ROOT)
