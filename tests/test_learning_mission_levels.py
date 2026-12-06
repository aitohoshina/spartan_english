"""Stage progression uses immutable assignment snapshots and active analyses."""
import copy, json, unittest
import auto_missions, learning, test_learning
from test_ability import rated

class MissionLevelTests(unittest.TestCase):
    def setUp(self):
        self.case=test_learning.LearningTests();self.case.setUp();self.addCleanup(self.case.doCleanups)
        self.db=self.case.a.db;self.mid='auto-001'
    def levels(self):return auto_missions.projection(self.db)[0]
    def assigned(self):return {m['id']:m for m in auto_missions.assignments(self.db)}
    def capture(self):
        sid=self.case.capture();p=learning.packet(self.db,sid)
        final=p['turns'][-1]['id']
        self.db.execute('UPDATE turns SET text=? WHERE id=?',('I can relate to that. I struggle with speaking because I get nervous. For example, yesterday I forgot a word during a call.',final));self.db.commit()
        d=rated(self.case.fixture(sid));d['coverage'][1]['status']='ok';return sid,d,final
    def mark(self,d,final,mid,status='pass'):
        m=next(x for x in d['mission_results'] if x['mission_id']==mid)
        m.update(status=status,evidence_turn_ids=[final] if status!='not_attempted' else [],reason_ja='テスト用の判定',checks={k:True for k in m['checks']})
        if m.get('level',1)>=2:m['reason_turn_ids']=[final]
        if m.get('level',1)>=3:m['example_turn_ids']=[final]
        return m
    def clear(self,mid):
        sid,d,final=self.capture();self.mark(d,final,mid);learning.import_result(self.db,d);return sid,d
    def return_to(self,mid):
        # Synthetic pass fixtures exercise the queue, not semantic AI accuracy.
        for _ in range(10):
            if mid in self.assigned():return
            sid,d,final=self.capture()
            for m in d['mission_results']:self.mark(d,final,m['mission_id'])
            learning.import_result(self.db,d)
        self.fail('cleared mission did not return')
    def test_three_levels_rotate_and_return(self):
        for stage in (1,2,3):
            self.return_to(self.mid);m=self.assigned()[self.mid]
            self.assertEqual((m['level'],m['mastered_level']),(stage,stage-1))
            if stage==1:self.assertNotIn('理由',m['criteria'])
            if stage>=2:self.assertIn('理由',m['criteria'])
            if stage==3:self.assertIn('具体例',m['criteria'])
            sid,d=self.clear(self.mid);self.assertEqual(self.levels()[self.mid],stage);self.assertNotIn(self.mid,self.assigned())
            self.assertEqual(learning.packet(self.db,sid)['missions'][next(i for i,x in enumerate(learning.packet(self.db,sid)['missions']) if x['id']==self.mid)]['level'],stage)
            self.assertTrue(learning.import_result(self.db,d)['duplicate']);self.assertEqual(self.levels()[self.mid],stage)
        self.case.api.assert_not_called()
    def test_failure_partial_hold_no_rotation(self):
        before=self.assigned();sid,d,final=self.capture()
        for status in ('partial','fail','hold','not_attempted'):
            self.mark(d,final,self.mid,status);learning.import_result(self.db,d);self.assertEqual(self.assigned(),before)
    def test_stale_level_cannot_promote(self):
        first,d1,e1=self.capture();second,d2,e2=self.capture();self.mark(d1,e1,self.mid);self.mark(d2,e2,self.mid)
        learning.import_result(self.db,d2);learning.import_result(self.db,d1);self.assertEqual(self.levels()[self.mid],1)
    def test_missing_level_fields_rejected(self):
        _,d,e=self.capture();m=self.mark(d,e,self.mid);del m['level'];self.assertRaisesRegex(ValueError,'レベル',learning.import_result,self.db,d)
    def test_lv2_requires_real_self_reason_evidence(self):
        self.clear(self.mid);self.return_to(self.mid);sid,d,e=self.capture();m=self.mark(d,e,self.mid)
        m['reason_turn_ids']=[];self.assertRaisesRegex(ValueError,'理由',learning.import_result,self.db,d)
        m['reason_turn_ids']=[learning.packet(self.db,sid)['turns'][1]['id']];self.assertRaises(ValueError,learning.import_result,self.db,d)
        m['reason_turn_ids']=[learning.packet(self.db,sid)['turns'][0]['id']];self.assertRaises(ValueError,learning.import_result,self.db,d)
        m['reason_turn_ids']=[e];learning.import_result(self.db,d);self.assertEqual(self.levels()[self.mid],2)
    def test_lv3_requires_example_and_reason(self):
        self.clear(self.mid);self.return_to(self.mid);self.clear(self.mid);self.return_to(self.mid);_,d,e=self.capture();m=self.mark(d,e,self.mid)
        m['example_turn_ids']=[];self.assertRaisesRegex(ValueError,'具体例',learning.import_result,self.db,d)
        m['example_turn_ids']=[e];m['reason_turn_ids']=[];self.assertRaisesRegex(ValueError,'理由',learning.import_result,self.db,d)
    def test_reanalysis_recomputes_progress(self):
        sid,d=self.clear(self.mid);self.assertEqual(self.levels()[self.mid],1)
        m=next(m for m in d['mission_results'] if m['mission_id']==self.mid);m.update(status='not_attempted',evidence_turn_ids=[],checks={k:None for k in m['checks']});learning.import_result(self.db,d)
        self.assertEqual(self.levels()[self.mid],0);self.assertIn(self.mid,self.assigned())
    def test_old_flat_mission_credits_at_most_lv1(self):
        sid,d,e=self.capture();r=self.db.execute('SELECT hint_state_json FROM conversation_sessions WHERE id=?',(sid,)).fetchone();meta=json.loads(r[0]);
        for m in meta['learning_targets']:
            for key in ('level','mastered_level','reason_mode'):m.pop(key,None)
        self.db.execute('UPDATE conversation_sessions SET hint_state_json=? WHERE id=?',(json.dumps(meta),sid));self.db.commit()
        d=self.case.fixture(sid);d['coverage'][1]['status']='ok';self.mark(d,e,self.mid);learning.import_result(self.db,d);self.assertEqual(self.levels()[self.mid],1)
    def test_question_criteria_and_pr(self):
        self.assertEqual(auto_missions.definition(2,1)['reason_mode'],'ask');self.assertIn('聞き出せ',auto_missions.definition(2,2)['criteria'])
        sid=self.case.capture('pr',False);self.assertEqual(len(learning.packet(self.db,sid)['missions']),3)
