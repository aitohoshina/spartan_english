import copy, json, os, tempfile, threading, unittest
from unittest.mock import patch
from urllib.request import urlopen
from http.server import ThreadingHTTPServer
from app import App, Handler
from conversation_review import validated, save_result
from weakness_review import snapshot, targets, categories
from test_conversation_review import SID, TURNS, RESULT, fresh

class WeaknessTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup)
        with patch('app.Audio'),patch('app.threading.Thread'):
            self.app=App(os.path.join(tmp.name,'db.sqlite3'))
        self.db=self.app.db;self.addCleanup(self.db.close);fresh(self.db)
        save_result(self.db,SID,validated(RESULT,TURNS));self.db.commit()
    def group(self,cat='article'):
        return next(g for g in snapshot(self.db)['groups'] if g['id']==cat)
    def another(self,text='I live in the countryside.',at=10):
        sid='chat-next';t={'id':3,'role':'SELF','start':at,'end':at+1,'text':text}
        self.db.execute('INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)',(3,sid,'SELF',at,at+1,text,'[]','[]'))
        self.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(sid,at,at+1));self.db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',?,?)",(sid,at,at));self.db.commit();return sid,t
    def test_aliases_and_unknown(self):
        self.assertEqual(categories(['冠詞','preposition'],'other_grammar'),{'article','preposition'});self.assertEqual(categories(['unmapped'],'other_grammar'),{'other_grammar'})
    def test_multiple_categories_shared(self):
        a=self.group();p=self.group('preposition');self.assertEqual(a['occurrences'],1);self.assertEqual(a['drills'][0]['id'],p['drills'][0]['id']);self.assertTrue(a['drills'][0]['shared']);self.assertIsNone(a['accuracy'])
    def test_reanalysis_does_not_duplicate(self):
        save_result(self.db,SID,validated(RESULT,TURNS));self.db.commit();self.assertEqual(self.group()['occurrences'],1)
    def test_same_turn_category_once(self):
        r=copy.deepcopy(RESULT);r['grammar'].append(dict(r['grammar'][0],original='countryside.'));save_result(self.db,SID,validated(r,TURNS));self.assertEqual(self.group()['occurrences'],1)
    def test_latest_analysis_not_archival_corrections(self):
        r=dict(RESULT,grammar=[]);save_result(self.db,SID,validated(r,TURNS));self.assertFalse(snapshot(self.db)['groups']);self.assertGreater(self.db.execute('SELECT count(*) FROM correction_records').fetchone()[0],0)
    def test_failed_reanalysis_preserves_counts(self):
        self.db.execute("UPDATE conversation_analyses SET status='error' WHERE session_id=?",(SID,));self.assertEqual(self.group()['occurrences'],1)
    def test_attempts_and_hold(self):
        d=self.app.load_drills('weakness:article')[0]
        for i,status in enumerate(['FAIL','PASS','HOLD']):self.app.drills.store.save(str(i),d,'round','normal','test',1,0,{'status':status})
        g=self.group();self.assertEqual((g['attempts'],g['passes'],g['holds'],g['wrong_drills'],g['accuracy']),(2,1,1,0,.5));self.assertFalse(g['reuse'])
    def test_scoped_round(self):
        r=self.app.drills.new_round('normal','weakness:article');self.assertEqual(r['total'],1)
        d=self.app.load_drills('weakness:article')[0];self.app.drills.store.save('fail',d,'round','normal','test',1,0,{'status':'FAIL'})
        self.assertEqual(self.app.drills.new_round('wrong','weakness:article')['total'],1);self.assertEqual(self.app.load_drills('weakness:tense'),[])
    def test_drill_inherits_correction_tags(self):
        self.db.execute('DELETE FROM instant_drills');r=copy.deepcopy(RESULT);r['grammar'][0]['error_types']=['article'];r['drill_candidates'][0]['error_types']=['preposition'];save_result(self.db,SID,validated(r,TURNS));self.assertEqual(len(self.group()['drills']),1);self.assertFalse(any(g['id']=='preposition' for g in snapshot(self.db)['groups']))
    def test_prior_target_and_valid_reuse(self):
        sid,t=self.another();prior=targets(self.db,sid);self.assertIn('article',{x['category'] for x in prior});r={'summary_ja':'ok','successful_reuse':[{'category':'article','prior_turn_id':2,'turn_id':3,'actual':t['text'],'why_ja':'同じ冠詞'}]};save_result(self.db,sid,validated(r,[t],prior));self.assertEqual(self.group()['reuse_sessions_after_last_error'],1);self.assertEqual(self.group()['reuse_after_last_error'],1);self.assertEqual(self.group('preposition')['reuse'],[])
    def test_reuse_wrong_reference_and_fabrication(self):
        sid,t=self.another();prior=targets(self.db,sid);good={'category':'article','prior_turn_id':2,'turn_id':3,'actual':t['text'],'why_ja':'ok'};r={'summary_ja':'ok','successful_reuse':[dict(good,prior_turn_id=999),dict(good,actual='fake'),dict(good,category='tense')]};clean=validated(r,[t],prior);self.assertEqual(clean['successful_reuse'],[])
    def test_no_future_targets(self):
        sid,t=self.another(at=.5);self.assertEqual(targets(self.db,sid),[])
    def test_reuse_credited_once_and_not_same_session(self):
        sid,t=self.another();good={'category':'article','prior_turn_id':2,'turn_id':3,'actual':t['text'],'why_ja':'ok'};r={'summary_ja':'ok','successful_reuse':[good,good]};save_result(self.db,sid,validated(r,[t],targets(self.db,sid)));self.assertEqual(len(self.group()['reuse']),1)
    def test_no_pass_from_absence_of_errors(self):
        sid,t=self.another();save_result(self.db,sid,validated({'summary_ja':'ok','successful_reuse':[]},[t],targets(self.db,sid)));self.assertEqual(self.group()['reuse'],[])
    def test_repeated_errors_distinct_sessions(self):
        sid,t=self.another('I live in countryside.');r={'summary_ja':'ok','grammar':[{'turn_id':3,'original':t['text'],'corrected':'I live in the countryside.','error_types':['article']}]};save_result(self.db,sid,validated(r,[t]));self.assertEqual((self.group()['sessions'],self.group()['occurrences']),(2,2))
    def test_http_page_and_api(self):
        server=ThreadingHTTPServer(('127.0.0.1',0),Handler);server.app=self.app;server.legacy_test_mode=True;th=threading.Thread(target=server.serve_forever,daemon=True);th.start()
        try:
            base=f'http://127.0.0.1:{server.server_port}'
            with urlopen(base+'/weaknesses.html') as r:self.assertIn('苦手表現',r.read().decode())
            with urlopen(base+'/api/weaknesses') as r:self.assertEqual(json.load(r)['analyzed_sessions'],1)
        finally:server.shutdown();server.server_close();th.join()

if __name__=='__main__':unittest.main()
