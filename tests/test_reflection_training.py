import copy, json, unittest
from pathlib import Path
import learning
from test_ability import rated
import test_learning


def guide(fid, target):
    return {'finding_id':fid,'priority_reason_ja':'頻出表現を身につけろ。','ipa':'/aɪ hæv ə hɑrd taɪm/','katakana':'アイ ハヴ','stress_text':target.upper(),'rhythm':[{'text':word,'strength':2} for word in target.split()], 'pronunciation_notes_ja':['強勢の位置に注意しろ。']}


class ReflectionTests(unittest.TestCase):
    def setUp(self):
        self.case=test_learning.LearningTests();self.case.setUp();self.addCleanup(self.case.doCleanups)
        self.db=self.case.a.db;self.sid=self.case.capture();self.d=rated(self.case.fixture(self.sid))
        self.f=self.d['findings'][0];self.d['reflection_training']=[guide(self.f['id'],self.f['natural'])]

    def test_new_field_roundtrip_and_legacy(self):
        learning.import_result(self.db,self.d)
        self.assertEqual(learning.detail(self.db,self.sid)['analysis'],self.d)
        legacy=copy.deepcopy(self.d);del legacy['reflection_training'];learning.validate(self.db,legacy)
        self.assertIn('reflection_training',learning.export_prompt(self.db,self.sid))

    def test_bad_guide_rejected(self):
        for k,v in [('finding_id','F99'),('stress_text','Wrong target.'),('rhythm',[{'text':'wrong','strength':3}]),('pronunciation_notes_ja',[]),('ipa',''),('priority_reason_ja','')]:
            d=copy.deepcopy(self.d);d['reflection_training'][0][k]=v
            with self.subTest(k=k),self.assertRaises(ValueError):learning.validate(self.db,d)
        d=copy.deepcopy(self.d);d['reflection_training'][0]['rhythm'][0]['strength']=True
        with self.assertRaises(ValueError):learning.validate(self.db,d)
        d=copy.deepcopy(self.d);d['reflection_training']=[]
        with self.assertRaises(ValueError):learning.validate(self.db,d)

    def test_three_unique_candidates_not_all_findings(self):
        items=[{**self.f,'id':f'F{i}','natural':f'Practice sentence {i}.'} for i in range(4)]
        d={**self.d,'findings':items,'reflection_training':[guide(f['id'],f['natural']) for f in items[:3]]}
        learning.validate_reflection(d,{f['id']:f for f in items})
        for rows in [d['reflection_training'][:2],d['reflection_training']+[guide(items[3]['id'],items[3]['natural'])],[d['reflection_training'][0]]*3]:
            with self.assertRaises(ValueError):learning.validate_reflection({**d,'reflection_training':rows},{f['id']:f for f in items})
        self.assertEqual(len(d['findings']),4)

    def test_schema(self):
        try:
            from jsonschema import Draft202012Validator
        except ImportError:
            self.skipTest("optional jsonschema package not installed")
        schema=json.loads((Path(learning.__file__).parent/'analysis_schema.json').read_text())
        Draft202012Validator.check_schema(schema);Draft202012Validator(schema).validate(self.d)
