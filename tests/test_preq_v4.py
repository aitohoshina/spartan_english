import copy,json,unittest
import ability_v4 as a,learning,test_learning
from test_preq_v3 import review,observation,component

def scene(ids,statuses,order='ordered',partner=(),evidence=None):
    return {'self_turn_ids':ids,'partner_turn_ids':list(partner),'order':order,'order_reason_ja':'構成の実際の根拠','components':{k:component(st, (evidence or {}).get(k,[ids[0]] if st in a.POSITIVE else [])) for k,st in zip(a.PARTS,statuses)}}
def ratings(ids,scenes=(),status='fail'):
    return {'rubric_version':4,'ratings':{**{k:{'reason_ja':'評価','observations':[observation(ids,status)] if ids else []} for k in ('accuracy','naturalness','fluency')},'preq':{'reason_ja':'評価','scenes':list(scenes)},'humor':{'reason_ja':'対象外','observations':[]}}}

class StrictTests(unittest.TestCase):
    def setUp(self):
        words=['For me, I changed.','I change POD.','I train... I change part.','Part which...',"It's hard. It's hard to explain.",'I train every...','Every body parts','Different day.','so I can train every day.','If I am hard, I train foot.','You know what I mean?']
        self.turns=[{'id':0,'role':'PARTNER','text':'Yeah, because every day hurts.'}]+[{'id':i,'role':'SELF','text':w} for i,w in enumerate(words,1)];self.ids=list(range(1,12))
    def test_reported_failure_is_zero(self):
        s=scene(self.ids,['fail']*4,'broken',[0]);d=ratings(self.ids,[s]);a.validate(d,review(0),self.turns);self.assertEqual(d['ratings']['preq']['score'],0);self.assertEqual(a.component_scores([s]),dict.fromkeys(a.PARTS,0.0));self.assertEqual(a.scene_cap(s),2)
    def test_caps_and_scene_average(self):
        bad=scene([1],['fail','pass','pass','pass'],'broken');good=scene([2],['pass']*4);self.assertEqual(a.scene_score(bad),2);self.assertEqual(a.preq_score([bad,good]),6);self.assertEqual(a.scene_score(scene([1],['limited','pass','pass','pass'],'late')),4);self.assertEqual(a.scene_score(scene([1],['pass','pass','pass','fail'])),6);self.assertEqual(a.scene_score(scene([1],['pass','na','na','na'])),10)
    def test_reject_old_labels_and_skipped_fragments(self):
        d=ratings([1],[scene(self.ids,['fail']*4,'broken')]);cov=[{'status':'fragment','turn_ids':self.ids}];self.assertRaisesRegex(ValueError,'採点から除外',a.validate,d,review(0),self.turns,cov)
        d=ratings(self.ids,[scene(self.ids,['fail']*4,'broken')],status='partial');self.assertRaises(ValueError,a.validate,d,review(0),self.turns)
    def test_order_and_understanding_question(self):
        d=ratings(self.ids,[scene(self.ids,['pass','pass','fail','fail'],'ordered',evidence={'P':[5],'R':[3]})]);self.assertRaisesRegex(ValueError,'順序',a.validate,d,review(0),self.turns)
        d=ratings(self.ids,[scene(self.ids,['fail','fail','fail','strong'],'broken',evidence={'Q':[11]})]);self.assertRaisesRegex(ValueError,'理解確認',a.validate,d,review(0),self.turns)
        d=ratings(self.ids,[scene(self.ids,['strong','fail','fail','fail'],'broken')]);self.assertRaisesRegex(ValueError,'最大4点',a.validate,d,review(0),self.turns)
    def test_import_schema_trend_and_retained_legacy(self):
        case=test_learning.LearningTests();case.setUp();self.addCleanup(case.doCleanups);sid=case.capture();d=case.fixture(sid);x=d['coverage'][0]['turn_ids'][0]
        learning.import_result(case.a.db,copy.deepcopy(d));d.update(schema_version=3,opportunities=[],explanation_rewrites=[],reflection_training=[{'finding_id':'F1','priority_reason_ja':'頻出表現','ipa':'/aɪ hæv ə hɑrd taɪm spikɪŋ ɪŋɡlɪʃ/','katakana':'アイハヴ','stress_text':'I have a HARD TIME speaking English.','rhythm':[{'text':'I have a hard time speaking English.','strength':2}],'pronunciation_notes_ja':['強勢を意識しろ。']}],ability_analysis=ratings([x],[scene([x],['weak','fail','fail','fail'],'late')],status='weak'),preq_review=review(0))
        try: import jsonschema
        except ImportError: jsonschema=None
        if jsonschema:jsonschema.Draft202012Validator(json.loads((learning.ROOT/'analysis_schema.json').read_text())).validate(d)
        learning.import_result(case.a.db,d);saved=learning.detail(case.a.db,sid);self.assertEqual(len(saved['versions']),2);self.assertEqual(saved['analysis']['ability_analysis']['ratings']['preq']['score'],.5);r=learning.dashboard(case.a.db)['ability'];self.assertEqual(r['rubric_version'],6);self.assertEqual(r['current']['sessions'],0);self.assertTrue(learning.import_result(case.a.db,d)['duplicate'])
    def test_trend_excludes_old(self):
        def row(version,v):return {'schema_version':3,'ability_analysis':{'rubric_version':version,'ratings':{k:{'score':v} for k in a.DIMENSIONS}}}
        r=a.summarize([row(3,10),row(4,2)]);self.assertEqual(r['current']['scores']['preq'],2);self.assertEqual(r['current']['sessions'],1)
