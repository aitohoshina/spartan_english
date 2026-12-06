import json, os, tempfile, unittest, time
from unittest.mock import patch
from app import App
from curriculum import BY_ID
from mastery_rules import project, recommend, eligible_credit, rebuild
from judgment_revision import prepare, extract, apply, history
from engine import grade_v2_result


def row(n,stage=1,meaning=None,partner=None,status='PASS',hidden=False,session=None,legacy=0):
    return dict(id=n,mission_id=3,attempt_stage=stage,semantic_summary=meaning or str(n),partner_id=partner,status=status,hint_visible=int(not hidden),session_id=session or f'chat-{n}',self_turn_id=n,evidence_ids=json.dumps([n]),legacy=legacy,created_at=float(n*10000),credited=1)

def sequence():
    return [row(1),row(2,2,meaning='1'),row(3,3,meaning='1',hidden=True)]

class ProjectTests(unittest.TestCase):
    def test_l1(self):self.assertEqual(project(sequence()[:1],3)['mastery_level'],1)
    def test_l2(self):self.assertEqual(project(sequence()[:2],3)['mastery_level'],2)
    def test_l3(self):self.assertEqual(project(sequence(),3)['mastery_level'],3)
    def test_l2_delay(self):self.assertEqual(project(sequence()[:2],3)['next_review_at'],23600)
    def test_l3_delay(self):self.assertEqual(project(sequence(),3)['next_review_at'],116400)
    def test_retention_intervals(self):
        r=sequence()+[row(4,3,hidden=True),row(5,3,hidden=True)]
        self.assertEqual(project(r[:4],3)['next_review_at'],40000+3*86400)
        self.assertEqual(project(r,3)['next_review_at'],50000+7*86400)
    def test_failure_keeps_mastery(self):
        p=project(sequence()+[row(4,3,status='FAIL')],3);self.assertEqual(p['mastery_level'],3);self.assertEqual(p['next_review_at'],40000)
    def test_failed_prerequisite(self):
        r=sequence();r[0]['status']='FAIL';p=project(r,3);self.assertEqual(p['mastery_level'],0);self.assertEqual(sum(p['credits'].values()),0)
    def test_same_content_all_levels(self):self.assertEqual(project(sequence(),3)['mastery_level'],3)
    def test_same_level_cannot_advance(self):
        r=[row(1),row(2),row(3)];p=project(r,3);self.assertEqual(p['mastery_level'],1);self.assertEqual(sum(p['credits'].values()),1)
    def test_no_registration_required(self):
        r=sequence()
        for a in r:a['partner_id']=None
        self.assertEqual(project(r,3)['mastery_level'],3)
    def test_same_session_retention_not_counted(self):
        r=sequence()+[row(4,3,hidden=True,session='chat-3')];p=project(r,3);self.assertEqual(p['credits'][4],0);self.assertEqual(p['next_review_at'],116400)
    def test_visible_hint(self):
        r=sequence();r[-1]['hint_visible']=1;self.assertEqual(project(r,3)['mastery_level'],2)
    def test_upper_levels(self):self.assertEqual(project(sequence(),101)['mastery_level'],3)
    def test_legacy_never_l3(self):
        r=[row(i,legacy=1) for i in range(1,6)];self.assertEqual(project(r,3)['mastery_level'],1)
    def test_same_turn_across_stages(self):
        r=sequence();r[1]['self_turn_id']=1;self.assertEqual(project(r,3)['mastery_level'],1)
    def test_missing_session_not_counted(self):
        r=sequence();r[-1]['session_id']=None;self.assertEqual(project(r,3)['mastery_level'],2)
    def test_old_baseline_preserved(self):self.assertEqual(project([],3,baseline={'mastery_level':2,'level1_completed_at':1,'level2_completed_at':2})['mastery_level'],2)

class AppTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.addCleanup(self.tmp.cleanup)
        with patch('app.Audio'),patch('app.threading.Thread'):
            self.a=App(os.path.join(self.tmp.name,'x.db'))
        self.db=self.a.db;self.addCleanup(self.db.close)
    def add(self,sid,tid,text='I grew up in Chiba.',status='PASS',stage=1,meaning='Chiba',hidden=False,mission=3):
        self.db.execute('INSERT OR IGNORE INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)',(sid,1,2))
        self.db.execute('INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)',(tid,sid,'SELF',1,2,text,json.dumps([mission]),json.dumps([mission] if hidden else [])))
        result=dict(status=status,mission_id=mission,self_id=tid,evidence_ids=[tid],semantic_summary=meaning,grammar_ok=True,naturalness_ok=True,meaning_ok=True,context_ok=True,objective_ok=True,asr_uncertain=False)
        self.a.mastery.record_attempt(result,mission,sid,None,stage,{'id':tid,'text':text},not hidden)
        return dict(self.db.execute('SELECT * FROM mission_attempts WHERE self_turn_id=?',(tid,)).fetchone()),result
    def test_initial_five(self):self.assertEqual(self.a.recommend(),[1,2,3,4,5])
    def test_recommend_mix_and_failure(self):
        self.add('chat-a',1,mission=1);self.add('chat-b',2,mission=2,status='FAIL');r=self.a.recommend();self.assertEqual(r,[3,4,5,2,1])
    def test_review_cooldown(self):
        self.add('chat-a',1,mission=1);self.db.execute('UPDATE review_queue SET next_review_at=? WHERE mission_id=1',(time.time()+1000,));self.assertNotIn(1,self.a.recommend())
    def test_completed_manually_eligible(self):
        self.db.execute('INSERT INTO mission_mastery(mission_id,mastery_level,updated_at) VALUES(1,3,1)');self.a.select([1]);self.assertEqual(self.a.s['hidden'],[1])
    def test_190_gate(self):self.assertFalse(self.a.eligible(BY_ID[190]))
    def test_hidden_entire_session(self):
        self.add('chat-a',1,hidden=True);self.a.remember_visibility('chat-a',[3],[]);t=self.a.turns('chat-a')[0];self.assertFalse(self.a.hidden_for_session('chat-a',3,t))
    def test_no_live_scan(self):
        self.assertFalse(hasattr(self.a,'scan'))
        self.assertFalse(hasattr(self.a,'judge_worker'))
    def test_asr_uncertain_fail_is_hold(self):
        a,r=self.add('chat-a',1);r.update(status='FAIL',asr_uncertain=True);self.assertEqual(grade_v2_result(r,BY_ID[3],self.a.turns('chat-a'),[],1)[0],'HOLD')
    def test_fake_evidence(self):
        a,r=self.add('chat-a',1);r['evidence_ids']=[1,999];self.assertEqual(grade_v2_result(r,BY_ID[3],self.a.turns('chat-a'),[],1)[0],'HOLD')
    def test_correction_and_audit(self):
        a,r=self.add('chat-a',1,text='I grew up countryside.',status='FAIL');d={'sid':'chat-a','attempt_id':a['id'],'edits':{'1':'I grew up in the countryside.'}}
        aa,turns,previous,edits=prepare(self.db,d);self.assertEqual(turns[0]['text'],d['edits']['1']);r['status']='PASS'
        with self.db:after=apply(self.db,aa,turns[0],turns,previous,edits,r,False)
        self.assertEqual(after['status'],'PASS');self.assertEqual(self.a.mastery.mastery(3)['mastery_level'],1);self.assertEqual(self.a.turns('chat-a')[0]['text'],'I grew up countryside.');self.assertEqual(len(history(self.db,'chat-a')),1)
        self.assertEqual(self.db.execute('SELECT count(*) FROM mission_attempts').fetchone()[0],1)
    def test_rejudge_hold_keeps_record(self):
        a,r=self.add('chat-a',1);r['status']='HOLD'
        with self.assertRaises(ValueError):extract({'results':[r]},a)
        self.assertEqual(self.a.mastery.mastery(3)['mastery_level'],1)
    def test_rejudge_wrong_turn_rejected(self):
        a,r=self.add('chat-a',1)
        with self.assertRaises(ValueError):prepare(self.db,{'sid':'chat-a','attempt_id':a['id'],'edits':{'999':'fake'}})
    def test_rejudge_api_removed(self):
        with patch('app.api') as api:
            with self.assertRaisesRegex(ValueError,'不明な操作'):self.a.action('review/rejudge',{})
            api.assert_not_called()
    def test_no_rejudge_worker(self):
        self.assertFalse(hasattr(self.a,'rejudge_worker'))
    def test_database_session_counts_without_identity(self):
        for n in range(1,4):
            self.add(f'chat-{n}',n,stage=n,meaning='same topic',hidden=n==3)
            self.assertEqual(self.a.mastery.mastery(3)['mastery_level'],n)
        self.assertEqual(self.a.snapshot()['mastery'][3]['stage_progress'],'Lv.2 1/1 · Lv.3 1/1')
        self.add('chat-3',4,stage=3,meaning='same topic',hidden=True)
        self.assertEqual(self.db.execute('SELECT credited FROM mission_attempts WHERE self_turn_id=4').fetchone()[0],0)
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM conversation_partners').fetchone()[0],0)
    def test_start_session_needs_no_registration_and_preserves_old_labels(self):
        self.db.execute("INSERT INTO conversation_partners(label,status,created_at,last_seen_at) VALUES('old label','known',1,1)")
        self.a.s['config']={'mic':1,'partner':2,'threshold':.008}
        self.a.select([3]);self.a.start();sid=self.a.s['active']['id']
        self.assertTrue(sid.startswith('chat-'))
        self.assertIsNone(self.db.execute('SELECT partner_id FROM conversation_sessions WHERE id=?',(sid,)).fetchone()[0])
        self.assertEqual(self.db.execute('SELECT label FROM conversation_partners').fetchone()[0],'old label')
    def test_no_registration_ui(self):
        from pathlib import Path
        root=Path(__file__).resolve().parents[1]
        html=(root/'web/index.html').read_text();js=(root/'web/app.js').read_text()
        for name in ('partner-name','partner-new','save-partner'):
            self.assertNotIn(name,html);self.assertNotIn(name,js)
        self.assertIn('英文を見ずに、理由と具体例まで文法ミスや言いよどみなく伝えよ',js)
        self.assertNotIn('Lv.1含む',js)
    def test_same_attempt_id_stable(self):
        a,r=self.add('chat-a',1);self.a.mastery.record_attempt(r,3,'chat-a',None,1,{'id':1,'text':'I grew up in Chiba.'},True)
        self.assertEqual(self.db.execute('SELECT id FROM mission_attempts').fetchone()[0],a['id'])
        self.assertEqual(self.db.execute('SELECT count(*) FROM mission_attempts').fetchone()[0],1)

if __name__=='__main__':unittest.main()
