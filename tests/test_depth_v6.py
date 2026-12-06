import copy,json,unittest
import ability_v6,learning,test_learning

class DepthV6Tests(unittest.TestCase):
    def setUp(self):
        case=test_learning.LearningTests();case.setUp();self.addCleanup(case.doCleanups);self.case=case;self.sid=case.capture();self.db=case.a.db
        d=case.fixture(self.sid);x,y,z=[t['id'] for t in learning.packet(self.db,self.sid)['turns']]
        d.update(schema_version=3,summary={'overview_ja':'相手の共感に応じて、相手の経験をこう聞け。','strengths_ja':[],'priorities_ja':[],'next_tasks_ja':[]},reflection_training=[{'finding_id':'F1','priority_reason_ja':'重要な文法修正。','ipa':'/aɪ hæv ə hɑrd taɪm spikɪŋ ɪŋɡlɪʃ/','katakana':'アイハヴ','stress_text':'I have a HARD TIME speaking English.','rhythm':[{'text':'I have a hard time speaking English.','strength':2}],'pronunciation_notes_ja':['強勢を意識しろ。']}],ability_analysis={'rubric_version':6,'ratings':{**{k:{'reason_ja':'評価。','observations':[{'turn_ids':[x],'status':'weak','reason_ja':'評価。'}]} for k in ('accuracy','naturalness','fluency')},'interaction':{'reason_ja':'相手の反応を受けた深掘りはない。','observations':[{'turn_ids':[y,z],'status':'weak','reason_ja':'相づちのみ。'}]}}})
        d['opportunities'][0].update(response_en='Do you ever struggle with speaking too?',response_ja='あなたも話すことに苦労する？');self.data=d
    def test_import_and_register(self):
        json.loads((learning.ROOT/'analysis_schema.json').read_text())
        learning.import_result(self.db,self.data);saved=learning.detail(self.db,self.sid);en=self.data['opportunities'][0]['response_en'];self.assertIn(en,saved['selectable_phrases']);learning.select_phrase(self.db,self.sid,en,True);self.assertEqual(learning.card_rows(self.db)[0]['body']['answer_en'],en);self.assertEqual(set(learning.dashboard(self.db)['ability']['current']['scores']),set(ability_v6.DIMENSIONS));self.case.api.assert_not_called()
    def test_validation(self):
        for change in ('too_many','wrong_role','duplicate','preq','verbose'):
            d=copy.deepcopy(self.data)
            if change=='too_many':d['opportunities']*=4
            elif change=='wrong_role':d['opportunities'][0]['partner_turn_ids']=d['opportunities'][0]['self_turn_ids']
            elif change=='duplicate':d['opportunities'].append({**d['opportunities'][0],'id':'O2'})
            elif change=='preq':d['ability_analysis']['ratings']['preq']={}
            else:d['summary']['overview_ja']='長'*101
            with self.subTest(change=change),self.assertRaises(ValueError):learning.validate(self.db,d)
    def test_no_opportunities(self):
        d=copy.deepcopy(self.data);d['opportunities']=[];d['ability_analysis']['ratings']['interaction']['observations']=[];learning.import_result(self.db,d);self.assertIsNone(d['ability_analysis']['ratings']['interaction']['score'])
    def test_v5_common_axes(self):
        def row(version,score):return {'schema_version':3,'ability_analysis':{'rubric_version':version,'ratings':{**{k:{'score':score} for k in ability_v6.DIMENSIONS},'preq':{'score':0}}}}
        v=ability_v6.summarize([row(6,6),row(5,4),row(4,10)]);self.assertEqual(v['current']['overall'],5);self.assertEqual(v['current']['sessions'],2);self.assertNotIn('preq',v['current']['scores'])
