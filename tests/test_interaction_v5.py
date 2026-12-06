import copy
import unittest
import ability_v5 as ability
import learning
import test_learning


def observation(ids,status):
    return {'turn_ids':ids,'status':status,'reason_ja':'実際のやり取りに基づく評価と次回の指示。'}


def ratings(interaction=()):
    base={k:{'reason_ja':'評価の総評。','observations':[observation([2,4],'basic')]} for k in ('accuracy','naturalness','fluency')}
    return {'rubric_version':5,'ratings':{**base,'preq':{'reason_ja':'PREQ総評。','scenes':[]},'interaction':{'reason_ja':'対話力の総評。','observations':list(interaction)}}}


class InteractionV5Tests(unittest.TestCase):
    def setUp(self):
        self.turns=[
            {'id':1,'role':'PARTNER','text':'I practice English every day.'},
            {'id':2,'role':'SELF','text':'What is difficult for you?'},
            {'id':3,'role':'PARTNER','text':'Speaking is difficult.'},
            {'id':4,'role':'SELF','text':'Why do you think that happens?'},
        ]
        self.coverage=[{'turn_ids':[2,4],'status':'ok'}]

    def test_all_six_interaction_levels_are_scored(self):
        expected={'fail':0,'weak':2,'limited':4,'basic':6,'strong':8,'pass':10}
        for status,score in expected.items():
            with self.subTest(status=status):
                data=ratings([observation([1,2,3,4],status)])
                ability.validate(data,None,self.turns,self.coverage)
                self.assertEqual(data['ratings']['interaction']['score'],score)

    def test_no_eligible_interaction_is_ungraded(self):
        data=ratings()
        ability.validate(data,None,self.turns,self.coverage)
        self.assertIsNone(data['ratings']['interaction']['score'])

    def test_interaction_requires_self_and_disallows_duplicate_self(self):
        data=ratings([observation([1],'limited')])
        with self.assertRaisesRegex(ValueError,'SELF根拠'):
            ability.validate(data,None,self.turns,self.coverage)
        data=ratings([observation([1,2],'limited'),observation([2,3],'basic')])
        with self.assertRaisesRegex(ValueError,'重複'):
            ability.validate(data,None,self.turns,self.coverage)

    def test_v4_humor_cannot_contaminate_v5_summary(self):
        old={'schema_version':3,'ability_analysis':{'rubric_version':4,'ratings':{'accuracy':{'score':10},'naturalness':{'score':10},'fluency':{'score':10},'preq':{'score':10},'humor':{'score':10}}}}
        new={'schema_version':3,'ability_analysis':ratings([observation([1,2,3,4],'limited')])}
        ability.validate(new['ability_analysis'],None,self.turns,self.coverage)
        report=ability.summarize([old,new])
        self.assertEqual(report['current']['sessions'],1)
        self.assertEqual(report['current']['scores']['interaction'],4)

    def test_v5_json_imports_and_v4_remains_readable(self):
        case=test_learning.LearningTests();case.setUp();self.addCleanup(case.doCleanups)
        sid=case.capture();data=case.fixture(sid);packet=learning.packet(case.a.db,sid);x,y,z=[t['id'] for t in packet['turns']]
        data.update(schema_version=3,opportunities=[],explanation_rewrites=[],preq_review=None,
                    reflection_training=[{'finding_id':'F1','priority_reason_ja':'重要な文法修正。','ipa':'/aɪ hæv ə hɑrd taɪm spikɪŋ ɪŋɡlɪʃ/','katakana':'アイハヴ','stress_text':'I have a HARD TIME speaking English.','rhythm':[{'text':'I have a hard time speaking English.','strength':2}],'pronunciation_notes_ja':['強勢を意識しろ。']}],
                    ability_analysis={'rubric_version':5,'ratings':{
                        **{k:{'reason_ja':'評価。','observations':[observation([x],'weak')]} for k in ('accuracy','naturalness','fluency')},
                        'preq':{'reason_ja':'評価対象なし。','scenes':[]},
                        'interaction':{'reason_ja':'相手の反応を受けた深掘りはない。','observations':[observation([y,z],'limited')]},
                    }})
        learning.import_result(case.a.db,data)
        saved=learning.detail(case.a.db,sid)['analysis']
        self.assertEqual(saved['ability_analysis']['ratings']['interaction']['score'],4)
        self.assertEqual(learning.dashboard(case.a.db)['ability']['current']['scores']['interaction'],4)
