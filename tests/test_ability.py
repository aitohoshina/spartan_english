import copy,json,unittest
import ability,learning,test_learning

def rated(d, score=0, missing=()):
    """Zero-rating test fixture, independent of mission and PR pass/fail fixtures."""
    d=copy.deepcopy(d);d['schema_version']=2;ratings={}
    for k in ability.DIMENSIONS:
        r={'score':0,'reason_ja':'テスト用の不足','evidence_turn_ids':[],'strengths_ja':[],'improvements_ja':['次回は発揮せよ'],'improved_en':[]}
        if k=='grammar_accuracy':r['breakdown']={'clauses':[],'complexity':'simple','complexity_turn_ids':[],'complexity_reason_ja':'テスト用'}
        else:r['breakdown']={'criteria':{c:{'points':0,'opportunities':[],'reason_ja':'テスト用'} for c in ability.CRITERIA[k]},'cap':{'opinion_expression':'no_opinion','explanation_skill':'no_explanation'}.get(k,'none'),'cap_reason_ja':'テスト用'}
        ratings[k]=r
    d['ability_analysis']={'rubric_version':2,'ratings':ratings};return d

class AbilityTests(unittest.TestCase):
    def setUp(self):
        self.case=test_learning.LearningTests();self.case.setUp();self.addCleanup(self.case.doCleanups);self.db=self.case.a.db;self.sid=self.case.capture();self.d=self.case.fixture(self.sid)
    def test_zero_roundtrip(self):
        d=rated(self.d);learning.import_result(self.db,d);self.assertEqual(learning.detail(self.db,self.sid)['analysis'],d);a=learning.dashboard(self.db)['ability'];self.assertIsNone(a['current']['overall']);self.assertEqual(a['current']['sessions'],0);self.assertEqual(set(a['current']['counts'].values()),{0});self.case.api.assert_not_called()
    def test_old_version_excluded(self):
        old=rated(self.d);old['ability_analysis']['rubric_version']=1
        self.assertEqual(ability.summarize([old])['current']['sessions'],0);self.assertRaises(ValueError,learning.import_result,self.db,old)
        # Simulate already stored legacy analysis without deleting feedback/cards.
        learning.import_result(self.db,self.d);self.assertEqual(learning.dashboard(self.db)['ability']['current']['sessions'],0)
    def test_invalid_values(self):
        for v in (None,-1,11,True,7.5,'7'):
            d=rated(self.d);d['ability_analysis']['ratings']['question_skill']['score']=v;self.assertRaises(ValueError,learning.import_result,self.db,d)
    def test_condition_math(self):
        for successes,total,expected in [(0,0,0),(0,3,0),(1,1,1),(2,2,2),(2,3,1),(4,5,2),(3,4,1)]:self.assertEqual(ability.condition_points(successes,total),expected)
    def test_grammar_math(self):
        for a,b,c,v in [(0,0,'simple',0),(1,1,'simple',3),(5,5,'simple',5),(10,10,'simple',6),(15,15,'varied',9),(20,20,'varied',10),(19,20,'varied',9),(18,20,'varied',8),(17,20,'varied',7),(16,20,'varied',6),(15,20,'varied',5),(14,20,'varied',4),(12,20,'varied',3),(10,20,'varied',2),(9,20,'varied',1),(20,20,'intermediate',7)]:self.assertEqual(ability.grammar_points(a,b,c),v)
    def test_grammar_evidence(self):
        d=rated(self.d);r=d['ability_analysis']['ratings']['grammar_accuracy'];x=self.d['coverage'][0]['turn_ids'][0];r['breakdown']['clauses']=[{'turn_ids':[x],'original':'I am struggle to speak English.','correct':False}];r['score']=1;r['evidence_turn_ids']=[x];learning.import_result(self.db,d)
        for original in ('invented',):
            r['breakdown']['clauses'][0]['original']=original;self.assertRaises(ValueError,learning.import_result,self.db,d)
    def test_inconsistent_or_duplicate_success(self):
        d=rated(self.d);r=d['ability_analysis']['ratings']['question_skill'];x,y,z=[t['id'] for t in learning.packet(self.db,self.sid)['turns']];c=r['breakdown']['criteria']['clear'];c['opportunities']=[{'turn_ids':[x],'achieved':True,'reason_ja':'テスト'}];c['points']=1;r['score']=1;r['evidence_turn_ids']=[x];learning.import_result(self.db,d)
        r['score']=2;self.assertRaises(ValueError,learning.import_result,self.db,d);c['points']=2;c['opportunities'].append({'turn_ids':[x,y],'achieved':True,'reason_ja':'重複'});self.assertRaises(ValueError,learning.import_result,self.db,d)
    def test_exact_duplicate_opportunity_is_coalesced_before_scoring(self):
        d=rated(self.d);r=d['ability_analysis']['ratings']['question_skill'];x=learning.packet(self.db,self.sid)['turns'][0]['id'];c=r['breakdown']['criteria']['clear'];c['opportunities']=[{'turn_ids':[x],'achieved':True,'reason_ja':'テスト'},{'turn_ids':[x],'achieved':True,'reason_ja':'重複'}];c['points']=2;r['score']=2;r['evidence_turn_ids']=[x]
        learning.import_result(self.db,d)
        saved=learning.detail(self.db,self.sid)['analysis']['ability_analysis']['ratings']['question_skill']
        self.assertEqual(len(saved['breakdown']['criteria']['clear']['opportunities']),1)
        self.assertEqual(saved['breakdown']['criteria']['clear']['points'],1)
        self.assertEqual(saved['score'],1)
    def test_no_opinion_cap_and_zero_instruction(self):
        d=rated(self.d);r=d['ability_analysis']['ratings']['opinion_expression'];r['breakdown']['cap']='none';self.assertRaises(ValueError,learning.import_result,self.db,d);r['breakdown']['cap']='no_opinion';r['improvements_ja']=[];self.assertRaises(ValueError,learning.import_result,self.db,d)
    def test_moving_20_and_initial20(self):
        def row(v):
            d=rated(self.d)
            for r in d['ability_analysis']['ratings'].values():r['score']=v
            return d
        rows=[row(8) for _ in range(20)]+[row(5) for _ in range(5)]+[row(2) for _ in range(20)];a=ability.summarize(rows);self.assertEqual(a['current']['overall'],8);self.assertEqual(a['previous']['overall'],2);self.assertEqual(a['overall_delta'],6);self.assertEqual(a['trend'][-1]['overall'],8);self.assertEqual(len(a['trend']),45);self.assertIsNone(ability.summarize(rows[:25])['overall_delta'])
    def test_prompt_and_schema(self):
        prompt=learning.export_prompt(self.db,self.sid);self.assertIn('rubric_version=6',prompt);schema=json.loads((learning.ROOT/'analysis_schema.json').read_text());old=schema['$defs']['ability_v2'];self.assertEqual(old['properties']['rubric_version']['const'],2);self.assertEqual(old['properties']['ratings']['required'],list(ability.DIMENSIONS));self.assertEqual(schema['$defs']['ability_v3']['properties']['rubric_version']['const'],3);self.assertEqual(schema['$defs']['ability_v5']['properties']['rubric_version']['const'],5)
