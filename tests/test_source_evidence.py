"""Regression cases for fabricated mission evidence and summary-only output."""
import json,os,tempfile,unittest
from unittest.mock import patch
from app import App
import after_action,conversation_review as review
from speech_evidence import excerpt

RAW="I need to use these fridges. I'm used to. I'm trying not to. I'm getting used to. AI, AI will suggest suggest me to use expressions. That's used by native speaker."
FABRICATED="I'm trying to use expressions that AI suggests, which are used by native speakers."

class SourceEvidenceTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory();self.addCleanup(tmp.cleanup)
        with patch('app.Audio'),patch('app.threading.Thread'):self.a=App(os.path.join(tmp.name,'db'))
        self.db=self.a.db;self.addCleanup(self.db.close);self.sid='chat-source'
    def run_case(self,text,quote,mid=6,stage=1,criteria=None,grammar=None):
        db=self.db;sid=self.sid
        if stage>1:db.execute('INSERT INTO mission_mastery(mission_id,mastery_level,updated_at) VALUES(?,?,1) ON CONFLICT(mission_id) DO UPDATE SET mastery_level=excluded.mastery_level',(mid,stage-1))
        db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at,hint_state_json) VALUES(?,?,?,?)',(sid,1,9,json.dumps({'selected':[mid],'attempt_stages':{str(mid):stage}})))
        db.execute("INSERT INTO conversation_analyses(session_id,status,created_at,updated_at) VALUES(?,'running',1,1)",(sid,))
        tid=db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(sid,'SELF',1,8,text,json.dumps([mid]),'[]')).lastrowid
        db.commit();self.a.s['selected']=[mid];self.a.s['post_training']={'sid':sid,'stage':'instruction'}
        response={'summary_ja':'相手の発言を具体的に拾え。','grammar':[dict(x,turn_id=tid,turn_ids=[tid]) for x in (grammar or [])],'results':[{'mission_id':mid,'self_id':tid,'evidence_ids':[tid],'status':'PASS','criteria':criteria or {'target':True},'actual_phrase':quote}]}
        with patch('app.api',return_value=response) as api:self.a.analyze_session(sid);api.assert_called_once()
        result=review.detail(db,sid);self.assertEqual(result['analysis']['status'],'complete')
        return result
    def test_reported_fabricated_pass_cannot_advance_or_display_as_actual(self):
        result=self.run_case(RAW,FABRICATED,grammar=[{'original':'AI will suggest suggest me to use expressions.','corrected':'AI will suggest expressions for me to use.','japanese_translation':'AIが使う表現を提案してくれる。','reason_ja':'suggestの使い方を直せ。'}]);row=result['attempts'][0]
        self.assertEqual(row['status'],'HOLD');self.assertEqual(row['credited'],0);self.assertEqual(row['actual_phrase'],RAW);self.assertEqual(self.a.stage(6),1)
        self.assertEqual(result['mission_results'][0]['actual_phrase'],RAW)
        self.assertEqual(after_action.snapshot(self.a)['mission_results'][0]['actual_phrase'],RAW)
        self.assertEqual(self.a.snapshot()['attempts'][0]['actual_phrase'],RAW)
        self.assertEqual(self.a.load_drills('all')[0].reference,'AI will suggest expressions for me to use.')
    def test_real_success_preserves_original_punctuation(self):
        text="Actually, I'm trying to improve my English.";r=self.run_case(text,"I'm trying to improve my English!")
        self.assertEqual(r['attempts'][0]['status'],'PASS');self.assertEqual(self.a.stage(6),2)
        self.assertEqual(self.a.snapshot()['success_history'][6]['1'][0]['phrase'],"I'm trying to improve my English.")
    def test_invented_reason_not_credited(self):
        text="I'm trying to improve my English.";r=self.run_case(text,text,stage=2,criteria={'target':True,'reason':'because I want to work overseas'})
        self.assertEqual(r['attempts'][0]['status'],'HOLD');self.assertEqual(r['attempts'][0]['credited'],0)
    def test_different_construction_not_credited(self):
        text="I'm trying not to worry.";r=self.run_case(text,text);self.assertEqual(r['attempts'][0]['status'],'HOLD')
    def test_legacy_fabricated_quote_reads_original_recording(self):
        self.db.execute('INSERT INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(self.sid,1,9))
        tid=self.db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(self.sid,'SELF',1,8,RAW,'[6]','[]')).lastrowid
        aid=self.a.mastery.record_attempt({'status':'PASS','depth_rule':True,'actual_phrase':FABRICATED,'successful_phrase':FABRICATED,'evidence_ids':[tid]},6,self.sid,None,1,{'id':tid,'text':RAW},True)
        self.assertEqual(review.detail(self.db,self.sid)['attempts'][0]['actual_phrase'],RAW)
        self.assertEqual(self.a.snapshot()['success_history'][6]['1'][0]['phrase'],RAW)
        from repair_unspoken_passes import matches,repair
        self.assertIn(aid,matches(self.db));self.assertEqual(repair(self.db,[aid]),1);self.assertEqual(self.a.stage(6),1)
        self.assertEqual(self.db.execute('SELECT text FROM turns WHERE id=?',(tid,)).fetchone()[0],RAW)
        self.assertEqual(self.db.execute('SELECT status FROM mission_attempts WHERE id=?',(aid,)).fetchone()[0],'HOLD')
    def test_excerpt_words_not_rewritten(self):
        self.assertFalse(excerpt(RAW,FABRICATED));self.assertFalse(excerpt("I'm trying not to worry.","I'm trying to worry."))
