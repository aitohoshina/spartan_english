import copy, json, unittest
import ability_v3 as a, learning, test_learning


def observation(ids,status):return {'turn_ids':ids,'status':status,'reason_ja':'観察根拠'}
def component(st,ids=()):return {'status':st,'evidence_turn_ids':list(ids),'reason_ja':'発言に即した理由'}
def scene(s,p,statuses):return {'self_turn_ids':[s],'partner_turn_ids':p,'components':{k:component(st,[s] if st in ('pass','partial') else []) for k,st in zip(a.PARTS,statuses)}}
def review(i):return {'scene_index':i,'diagnosis_ja':'実際の説明の要点を先に述べろ。','parts':{k:{'en':en,'ja':'日本語訳','explanation_ja':'順番と表現を修正しろ。'} for k,en in zip(a.PARTS,['I want to improve my English.','It is important for my career.','For instance, I could apply for jobs abroad.','What motivates you?'])},'comparison_en':'','comparison_ja':'','next_task_ja':'結論を先に述べろ。'}
def ratings(ids,scenes=(),humor=()):
    return {'rubric_version':3,'ratings':{**{k:{'reason_ja':'評価','observations':[observation([i],st) for i,st in ids]} for k in ('accuracy','naturalness','fluency')},'preq':{'reason_ja':'評価','scenes':list(scenes)},'humor':{'reason_ja':'評価','observations':list(humor)}}}

class PreqV3(unittest.TestCase):
    turns=[{'id':1,'role':'PARTNER','text':'Why English?'},{'id':2,'role':'SELF','text':'I want to improve.'},{'id':3,'role':'PARTNER','text':'What matters?'},{'id':4,'role':'SELF','text':'My career.'}]
    def test_scores_and_focus(self):
        data=ratings([(2,'pass'),(4,'partial')],[scene(2,[1],['pass','partial','fail','na']),scene(4,[3],['partial','fail','fail','fail'])]);a.validate(data,review(1),self.turns);r=data['ratings'];self.assertEqual(r['accuracy']['score'],7.5);self.assertIsNone(r['humor']['score']);self.assertEqual(a.component_scores(r['preq']['scenes']),{'P':7.5,'R':2.5,'E':0.0,'Q':0.0});self.assertEqual(r['preq']['score'],2.5)
    def test_reject_wrong_focus_partner_and_duplicate(self):
        data=ratings([(2,'pass'),(4,'partial')],[scene(2,[1],['pass','pass','fail','fail']),scene(4,[3],['fail','fail','fail','fail'])]);self.assertRaises(ValueError,a.validate,copy.deepcopy(data),review(0),self.turns)
        for mode in ('partner','duplicate','unit'):
            d=copy.deepcopy(data);r=d['ratings']
            if mode=='partner':r['accuracy']['observations'][0]['turn_ids']=[1]
            if mode=='duplicate':r['accuracy']['observations'].append(observation([2],'pass'))
            if mode=='unit':r['fluency']['observations'].pop()
            self.assertRaises(ValueError,a.validate,d,review(1),self.turns)
    def test_out_of_order_observation_is_canonicalized(self):
        d=ratings([(2,'pass')],humor=[observation([4,3],'partial')])
        a.normalize_turn_order(d,self.turns)
        self.assertEqual(d['ratings']['humor']['observations'][0]['turn_ids'],[3,4])
        a.validate(d,None,self.turns)
    def test_empty_and_tie(self):
        d=ratings([]);a.validate(d,None,self.turns);self.assertTrue(all(r['score'] is None for r in d['ratings'].values()))
        d=ratings([(2,'pass'),(4,'pass')],[scene(2,[1],['pass','fail','fail','fail']),scene(4,[3],['pass','fail','fail','fail'])]);a.validate(d,review(0),self.turns);self.assertRaises(ValueError,a.validate,d,review(1),self.turns)
    def test_trends_separate_versions_and_missing(self):
        def row(v):return {'schema_version':3,'ability_analysis':{'rubric_version':3,'ratings':{k:{'score':v if k!='humor' else None} for k in a.DIMENSIONS}}}
        report=a.summarize([row(8)]*20+[row(2)]*20+[{'schema_version':2,'ability_analysis':{'rubric_version':2}}]);self.assertEqual(report['current']['scores']['preq'],8);self.assertEqual(report['previous']['scores']['preq'],2);self.assertEqual(report['current']['counts']['humor'],0);self.assertIsNone(report['current']['overall']);self.assertEqual(len(report['trend']),40)
    def test_integration_import_and_registration(self):
        case=test_learning.LearningTests();case.setUp();self.addCleanup(case.doCleanups);sid=case.capture();d=case.fixture(sid);x=d['coverage'][0]['turn_ids'][0];d.update(schema_version=3,opportunities=[],explanation_rewrites=[],reflection_training=[{'finding_id':'F1','priority_reason_ja':'頻出表現','ipa':'/aɪ hæv ə hɑrd taɪm spikɪŋ ɪŋɡlɪʃ/','katakana':'アイハヴ','stress_text':'I have a HARD TIME speaking English.','rhythm':[{'text':'I have a hard time speaking English.','strength':2}],'pronunciation_notes_ja':['強勢を意識しろ。']}],ability_analysis=ratings([(x,'partial')],[scene(x,[],['pass','fail','fail','fail'])]),preq_review=review(0))
        # Old mission data and transcript fingerprint are compatible with v3.
        try: import jsonschema
        except ImportError: jsonschema=None
        if jsonschema: jsonschema.Draft202012Validator(json.loads((learning.ROOT/'analysis_schema.json').read_text())).validate(d)
        learning.import_result(case.a.db,d);saved=learning.detail(case.a.db,sid);self.assertEqual(saved['analysis']['ability_analysis']['ratings']['preq']['score'],2.5);self.assertTrue(learning.import_result(case.a.db,d)['duplicate']);self.assertIsNone(learning.dashboard(case.a.db)['ability']['current']['scores']['accuracy']);en=d['preq_review']['parts']['Q']['en'];self.assertIn(en,saved['selectable_phrases']);learning.select_phrase(case.a.db,sid,en,True);self.assertEqual(learning.card_rows(case.a.db)[0]['body']['answer_en'],en);case.api.assert_not_called()
