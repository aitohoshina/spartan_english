import json, os, tempfile, unittest, shutil, subprocess
from pathlib import Path
from unittest.mock import patch
from app import App
import after_action, mission_report, conversation_review as review

class MissionReportTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup)
        with patch('app.Audio'),patch('app.threading.Thread'):self.a=App(os.path.join(tmp.name,'db'))
        self.addCleanup(self.a.db.close);self.db=self.a.db;self.sid='chat-report'
        self.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at,hint_state_json) VALUES(?,?,?,?)',(self.sid,1,5,json.dumps({'selected':[1,2,3,4,5]})))
        self.db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(self.sid,'SELF',1,2,'I did a mistake.','[1,2,3,4,5]','[]'))
        self.db.execute("INSERT INTO conversation_analyses(session_id,status,analysis_json,created_at,updated_at) VALUES(?,'complete',?,1,1)",(self.sid,json.dumps({'summary_ja':'確認せよ。','grammar':[],'naturalness':[]})))
        self.db.commit();self.a.s['post_training']={'sid':self.sid,'stage':'instruction'}
    def rows(self,attempts):return mission_report.report(self.db,self.sid,self.a.turns(self.sid),attempts)
    def test_all_five_including_three_unused(self):
        r=self.rows([{'mission_id':2,'status':'FAIL','reason':'出身表現に誤り。'},{'mission_id':4,'status':'FAIL','reason':'目的未達成。'}]);self.assertEqual([x['mission_id'] for x in r],[1,2,3,4,5]);self.assertEqual([x['status'] for x in r],['UNATTEMPTED','FAIL','UNATTEMPTED','FAIL','UNATTEMPTED'])
    def test_one_row_per_mission_success_wins(self):
        r=self.rows([{'mission_id':1,'status':'FAIL'},{'mission_id':1,'status':'PASS','credited':1},{'mission_id':1,'status':'FAIL'},{'mission_id':2,'status':'HOLD'},{'mission_id':3,'status':'DUPLICATE'}]);self.assertEqual([x['status'] for x in r],['PASS','HOLD','DUPLICATE','UNATTEMPTED','UNATTEMPTED'])
    def test_no_turn_still_reports_initial_selection(self):self.assertEqual(len(mission_report.report(self.db,self.sid,[],[])),5)
    def test_selection_history_includes_mission_selected_without_turn(self):
        self.a.remember_visibility(self.sid,[6],[]);self.assertEqual([r['mission_id'] for r in self.rows([])],[1,2,3,4,5,6])
    def test_snapshot_and_history_do_not_create_attempts(self):
        with patch('app.api') as api:
            self.assertEqual(len(after_action.snapshot(self.a)['mission_results']),5);self.assertEqual(len(review.detail(self.db,self.sid)['mission_results']),5);api.assert_not_called()
        self.assertEqual(self.db.execute('SELECT count(*) FROM mission_attempts').fetchone()[0],0)
    def test_exact_changes_from_ai(self):
        c={'original':'I did a mistake.','corrected':'I made a mistake.','changes':[{'wrong':'did a mistake','right':'made a mistake','why_ja':'mistake には do ではなく make を使え。'}]};self.assertEqual(review.concrete_changes(c),c['changes'])
    def test_fallback_uses_actual_diff_not_invented_words(self):
        c={'original':'I did a mistake.','corrected':'I made a mistake.','changes':[{'wrong':'invented','right':'made','why_ja':'誤り'}]};r=review.concrete_changes(c);self.assertTrue(r);self.assertIn('did',r[0]['wrong']);self.assertIn('made',r[0]['right']);self.assertNotIn('invented',str(r))
    @unittest.skipUnless(shutil.which('node'),'Node unavailable')
    def test_ui_five_rows_and_specific_words(self):
        p=after_action.snapshot(self.a);p['mission_results']=self.rows([{'mission_id':2,'status':'FAIL'},{'mission_id':4,'status':'FAIL'}]);p['result']['naturalness']=[{'original':'I did a mistake.','corrected':'I made a mistake.','changes':[{'wrong':'did a mistake','right':'made a mistake','why_ja':'mistake には make を使え。'}]}]
        script=r'''const vm=require('vm'),fs=require('fs'),assert=require('assert');const nodes={},window={},document={getElementById(id){return nodes[id]??={open:false,showModal(){this.open=true},close(){this.open=false},addEventListener(){},classList:{toggle(){}}}}};vm.runInNewContext(fs.readFileSync('web/post-training.js','utf8'),{window,document});window.PostTraining.render(JSON.parse(fs.readFileSync(0,'utf8')));const h=nodes['post-body'].innerHTML;assert(h.includes('達成 0件'));assert(h.includes('不合格 5件'));assert(!h.includes('不合格のみ'));assert.equal((h.match(/class="post-mission-line"/g)||[]).length,5);assert(h.includes('did a mistake'));assert(h.includes('made a mistake'));assert(h.includes('mistake には make を使え。'));'''
        subprocess.run(['node','-e',script],input=json.dumps(p,ensure_ascii=False),text=True,check=True,cwd=Path(__file__).resolve().parents[1])
