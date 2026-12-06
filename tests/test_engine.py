import os,tempfile,unittest
from curriculum import MISSIONS,BY_ID
from engine import grade_result,grade_v2_result,plausible,RUBRIC,EXAMS
from storage import migrate,MasteryStore
from app import App

class CurriculumTests(unittest.TestCase):
 def test_frozen_curriculum(self):
  self.assertEqual([sum(m['phase']==p for m in MISSIONS) for p in (1,2,3)],[100,60,30]);self.assertEqual(sum(m['target'] for m in MISSIONS),680);self.assertEqual(len(EXAMS),2);self.assertEqual(sum(RUBRIC.values()),95)
 def test_phrase(self):self.assertTrue(plausible(BY_ID[1],'I am currently learning English.'))

class V2JudgeTests(unittest.TestCase):
 def setUp(self):
  self.turns=[{'id':1,'role':'SELF','start':1,'end':3,'text':'I used to play soccer.'},{'id':2,'role':'PARTNER','start':4,'end':5,'text':'okay'}]
  self.result={'mission_id':21,'self_id':1,'partner_id':2,'evidence_ids':[1,2],'status':'PASS','grammar_ok':True,'naturalness_ok':True,'meaning_ok':True,'context_ok':True,'objective_ok':True,'asr_uncertain':False,'semantic_summary':'played soccer'}
 def test_basic_does_not_need_partner_evidence(self):self.assertEqual(grade_v2_result(self.result,BY_ID[21],self.turns,[],1)[0],'PASS')
 def test_same_topic_is_allowed(self):self.assertEqual(grade_v2_result(self.result,BY_ID[21],self.turns,[{'status':'PASS','semantic_summary':'played soccer'}],2)[0],'PASS')
 def test_interaction_requires_partner(self):
  self.result['mission_id']=141;self.result['partner_id']=None
  self.assertEqual(grade_v2_result(self.result,BY_ID[141],self.turns,[],1)[0],'HOLD')
 def test_old_guard_duplicate_is_duplicate(self):
  r={'self_id':1,'partner_id':2,'mission_id':21,'status':'PASS','meaning':'played soccer','topic':0}
  self.assertEqual(grade_result(r,BY_ID[21],self.turns,{'passes':[{'self_id':9,'meaning':'played soccer','topic':1,'session':'x','at':0}]},'x',9)[0],'DUPLICATE')
 def test_malformed_attempt_is_candidate(self):self.assertTrue(plausible(BY_ID[3],"I'm also grew up countryside."))
 def test_asr_uncertain_holds(self):
  self.result['asr_uncertain']=True;self.assertEqual(grade_v2_result(self.result,BY_ID[21],self.turns,[],1)[0],'HOLD')
 def test_missing_evidence_rejected(self):
  self.result['self_id']=99;self.assertEqual(grade_v2_result(self.result,BY_ID[21],self.turns,[],1)[0],'HOLD')
 def test_hint_visible_rejects_l3(self):self.assertEqual(grade_v2_result(self.result,BY_ID[21],self.turns,[],3,False)[0],'HOLD')
 def test_long_final_requires_hidden(self):
  self.result.update({'mission_id':190,'evidence_ids':[1,2]});self.turns[0]['end']=400;self.turns[1]['end']=401
  self.assertEqual(grade_v2_result(self.result,BY_ID[190],self.turns,[],3,False)[0],'HOLD')

class StorageTests(unittest.TestCase):
 def test_legacy_migration_and_stages(self):
  with tempfile.NamedTemporaryFile(suffix='.sqlite3') as f:
   import sqlite3;db=sqlite3.connect(f.name);db.row_factory=sqlite3.Row
   migrate(db,{'progress':{'1':{'passes':[{'self_id':1,'session':'old','meaning':'a','at':1}]}}})
   self.assertEqual(MasteryStore(db).mastery(1)['mastery_level'],1);self.assertEqual(db.execute('PRAGMA user_version').fetchone()[0],1)
 def test_app_selection_without_partner_registration(self):
  with tempfile.TemporaryDirectory() as d:
   a=App(os.path.join(d,'x.sqlite3'));self.assertEqual(a.snapshot()['selected'],[1,2,3,4,5]);self.assertNotIn('partners',a.snapshot())
 def test_grouped_self_turns(self):
  with tempfile.TemporaryDirectory() as d:
   a=App(os.path.join(d,'x.sqlite3')); turns=[{'id':1,'role':'SELF','start':0,'end':1,'text':'I grew up'},{'id':2,'role':'PARTNER','start':1.1,'end':1.2,'text':'okay'},{'id':3,'role':'SELF','start':1.3,'end':2,'text':'in the countryside'}]
   self.assertEqual(a.grouped_turns(turns)[2]['group_ids'],[1,3])
 def test_max_five(self):
  with tempfile.TemporaryDirectory() as d:
   a=App(os.path.join(d,'x.sqlite3'))
   with self.assertRaises(ValueError):a.action('select',{'ids':[1,2,3,4,5,6]})
 def test_partner_registration_removed(self):
  with tempfile.TemporaryDirectory() as d:
   a=App(os.path.join(d,'x.sqlite3'));self.assertNotIn('partner_id',a.snapshot())
   with self.assertRaises(ValueError):a.action('partner',{'label':'Alice','status':'new'})
   self.assertEqual(a.db.execute('SELECT count(*) FROM conversation_partners').fetchone()[0],0)

if __name__=='__main__':unittest.main()
