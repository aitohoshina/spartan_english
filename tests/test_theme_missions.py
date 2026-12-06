import copy, unittest
import theme_missions as tm, learning, test_learning
from test_ability import rated
class ThemeTests(unittest.TestCase):
    def setUp(self):
        self.case=test_learning.LearningTests();self.case.setUp();self.addCleanup(self.case.doCleanups);self.a=self.case.a;self.db=self.a.db
    def capture(self,set_id='C01-T01-L5',speech=True):
        self.a.action('learning/start',{'mode':'train','theme_set_id':set_id});sid=self.a.s['active']['id']
        if speech:
            self.a.on_turn(sid,'SELF',1,2,'I am struggle to speak English.');self.a.on_turn(sid,'PARTNER',2,3,'I understand.');self.a.on_turn(sid,'SELF',3,4,'Yeah.')
        self.a.action('stop',{});self.a.last_scan=0;self.a.clock_tick();return sid
    def fixture(self,sid):
        d=rated(self.case.fixture(sid))
        for m in d['mission_results']:
            m.pop('reason_turn_ids');m.pop('example_turn_ids');m.update(status='fail',reason_ja='任務を遂行できなかった。',partner_evidence_turn_ids=[],checks={**m['checks'],'objective':False})
        return d
    def test_curriculum_and_unlocked(self):
        self.assertEqual((len(tm.THEMES),len(tm.SETS),len(tm.IDS)),(100,500,1500));self.assertEqual(len(set(tm.IDS)),1500)
        self.assertEqual(len(tm.CATEGORIES),20);self.assertTrue(all(len(c['theme_ids'])==5 for c in tm.CATEGORIES));self.assertTrue(all(len(s['missions'])==3 for s in tm.SETS.values()));self.assertEqual(tm.random_set(self.db)['level'],1)
        sid=self.capture();p=learning.packet(self.db,sid);self.assertEqual(p['missions'],tm.SETS['C01-T01-L5']['missions']);self.assertIn('テーマ別実戦任務',learning.export_prompt(self.db,sid));self.assertEqual(len(tm.collection(self.db)['pending']),3);self.case.api.assert_not_called()
    def test_binary_pass_and_no_three_times(self):
        sid=self.capture();d=self.fixture(sid);m=d['mission_results'][1];x,y,z=[t['id'] for t in learning.packet(self.db,sid)['turns']]
        m.update(status='pass',evidence_turn_ids=[x],checks={k:True for k in m['checks']})
        with self.assertRaises(ValueError):learning.import_result(self.db,d)
        m['partner_evidence_turn_ids']=[y];learning.import_result(self.db,d);self.assertEqual(tm.collection(self.db)['states'][m['mission_id']],'pass');self.assertEqual(tm.collection(self.db)['states'][d['mission_results'][0]['mission_id']],'fail');self.assertTrue(learning.import_result(self.db,d)['duplicate'])
        sid2=self.capture();learning.import_result(self.db,self.fixture(sid2));self.assertEqual(tm.collection(self.db)['states'][m['mission_id']],'pass')
    def test_reject_legacy_status_and_wrong_level(self):
        d=self.fixture(self.capture());m=d['mission_results'][0];m['status']='not_attempted'
        with self.assertRaises(ValueError):learning.import_result(self.db,d)
        m['status']='fail';m['level']=1
        with self.assertRaises(ValueError):learning.import_result(self.db,d)
    def test_no_speech_is_failure(self):
        self.capture(speech=False);self.assertEqual([tm.collection(self.db)['states'][m['id']] for m in tm.SETS['C01-T01-L5']['missions']],['fail']*3)

    def test_cumulative_content_and_legacy_ids(self):
        import json
        from pathlib import Path
        for g in tm.THEMES:
            for i in range(1,5):
                for j in (0,1):
                    before=g['levels'][i-1]['missions'][j]['criteria'].rstrip('。')
                    after=g['levels'][i]['missions'][j]['criteria']
                    self.assertTrue(after.startswith(before+'／'))
        self.assertFalse(any(i.startswith('T') for i in tm.IDS))
        with self.assertRaises(ValueError):tm.assignment(self.db,'T01-L1')
        src=(Path(tm.__file__).parent/'web/theme-phrases.js').read_text()
        phrases=json.loads(src.split('Object.freeze(',1)[1].rsplit(');',1)[0])
        self.assertEqual(set(phrases),tm.IDS)
        self.assertTrue(all(len(p)==2 and all(len(pair)==2 and all(pair) for pair in p) for p in phrases.values()))
