import unittest
import learning, roadmap, test_learning

class RoadmapTests(unittest.TestCase):
    def setUp(self):
        self.case=test_learning.LearningTests();self.case.setUp();self.addCleanup(self.case.doCleanups)
        self.a=self.case.a;self.db=self.a.db
    def capture(self,mid=None,status='pass',answer="I'm Kai."):
        self.a.action('learning/start',{'mode':'train','theme_set_id':mid})
        sid=self.a.s['active']['id']
        self.a.on_turn(sid,'SELF',1,2,'I am struggle to speak English.')
        self.a.on_turn(sid,'PARTNER',2,3,'What should I call you?')
        self.a.on_turn(sid,'SELF',3,4,answer)
        self.a.action('stop',{});self.a.last_scan=0;self.a.clock_tick()
        d=self.case.fixture(sid);d['coverage'][1]['status']='ok'
        m=d['mission_results'][0];m.pop('reason_turn_ids');m.pop('example_turn_ids')
        m.update(status=status,reason_ja='テスト用判定',partner_evidence_turn_ids=[])
        if status in ('pass','fail'):m.update(evidence_turn_ids=d['coverage'][1]['turn_ids'],checks={k:status=='pass' for k in m['checks']})
        learning.import_result(self.db,d)
        return sid,d
    def test_sequential_distinct_sessions_and_revisions(self):
        c=roadmap.collection(self.db);first=c['current'];second=list(roadmap.SETS)[1]
        self.assertEqual(c['unlocked'],[first]);self.assertRaises(ValueError,roadmap.assignment,self.db,second)
        sid,d=self.capture();self.assertEqual(roadmap.collection(self.db)['counts'][first],1)
        self.assertTrue(learning.import_result(self.db,d)['duplicate'])
        d['summary']['overview_ja']='再分析';learning.import_result(self.db,d)
        self.assertEqual(roadmap.collection(self.db)['counts'][first],1)
        self.capture(status='not_attempted');self.capture(status='fail')
        self.assertEqual(roadmap.collection(self.db)['counts'][first],1)
        self.capture();self.assertEqual(roadmap.collection(self.db)['current'],first)
        self.capture();c=roadmap.collection(self.db);self.assertEqual(c['current'],second);self.assertEqual(c['counts'][first],3)
        self.assertEqual(roadmap.assignment(self.db,first)['theme_set_id'],first)
        self.assertEqual(roadmap.assignment(self.db)['theme_set_id'],second)
        self.case.api.assert_not_called()
        self.assertIn('自己表現ロードマップ',learning.export_prompt(self.db,sid))
        self.assertEqual(learning.dashboard(self.db)['theme_collection']['current'],second)
    def test_curriculum_integrity(self):
        self.assertEqual(len(roadmap.STAGES),10);self.assertEqual(len(roadmap.SETS),75)
        for stage in roadmap.STAGES:
            for item in stage['levels']:
                m=item['missions'][0]
                if m['exam']:
                    self.assertEqual(m['required_passes'],1);self.assertNotIn('references',m);self.assertNotIn('questions',m);self.assertTrue(m['partner_required'])
                else:
                    self.assertEqual(m['required_passes'],3);self.assertEqual(len(m['references']),3);self.assertGreaterEqual(len(m['questions']),2)
    def test_no_self_no_failure(self):
        self.a.action('learning/start',{'mode':'train'});self.a.action('stop',{});self.a.last_scan=0;self.a.clock_tick()
        c=roadmap.collection(self.db);self.assertEqual(c['states'][c['current']],'untried');self.assertEqual(c['counts'][c['current']],0);self.assertNotIn(c['current'],c['pending'])
    def test_filler_and_false_pass_rejected(self):
        _,d=self.capture(status='not_attempted',answer='Yeah.');m=d['mission_results'][0];m.update(status='pass',checks={k:True for k in m['checks']})
        with self.assertRaises(ValueError):learning.import_result(self.db,d)
        m['evidence_turn_ids']=d['coverage'][1]['turn_ids']
        with self.assertRaises(ValueError):learning.import_result(self.db,d)
        m.update(status='fail',evidence_turn_ids=[],checks={k:False for k in m['checks']})
        with self.assertRaises(ValueError):learning.import_result(self.db,d)
