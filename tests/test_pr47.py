import copy,json,unittest
import learning,pr47,auto_missions,test_learning
from test_ability import rated

class PR47Tests(unittest.TestCase):
    def setUp(self):
        self.case=test_learning.LearningTests();self.case.setUp();self.addCleanup(self.case.doCleanups);self.a=self.case.a;self.db=self.a.db
    def capture(self,generic=False):
        self.a.action('learning/start',{'mode':'pr','topic':'任意のテーマは使わせない'});sid=self.a.s['active']['id'];
        pairs=[('The Aomori Nebuta Festival runs from August 2 to 7. Giant illuminated floats up to about nine meters wide go through the streets.','I would love to visit Aomori to see those giant floats in August.'),('Hirosaki Park has about 2,600 cherry trees. Their petals turn the moat pink.','A pink moat sounds beautiful. I would love to visit Aomori in spring to see it.'),('Oirase is a 14-kilometer stream from Lake Towada where you can hike through the forest and see waterfalls.','I love hiking, so I would love to visit Aomori and walk along that stream.')]
        for i,(s,p) in enumerate(pairs):
            self.a.on_turn(sid,'SELF',i*3+1,i*3+2,s);self.a.on_turn(sid,'PARTNER',i*3+2,i*3+3,'Nice.' if generic else p)
        self.a.action('stop',{});self.a.last_scan=0;self.a.clock_tick();return sid
    def fixture(self,sid,passes=(True,True,True),appeal=True):
        p=learning.packet(self.db,sid);pairs=list(zip(p['turns'][::2],p['turns'][1::2]));d={'schema_version':1,'session_id':sid,'transcript_hash':p['transcript_hash'],'summary':{'overview_ja':'伝え方を確認しろ。','strengths_ja':[],'priorities_ja':[],'next_tasks_ja':[]},'coverage':[{'turn_ids':[t['id'] for t in p['turns'] if t['role']=='SELF'],'status':'ok','note_ja':''}],'findings':[],'opportunities':[],'explanation_rewrites':[],'review_cards':[],'mission_results':[]}
        for m,(s,t),ok in zip(p['missions'],pairs,[x and appeal for x in passes]):
            d['mission_results'].append({'mission_id':m['id'],'status':'pass' if ok else 'fail','evidence_turn_ids':[s['id']] if ok else [],'partner_evidence_turn_ids':[t['id']] if ok else [],'checks':{'grammar':False,'meaning':ok,'context':ok,'spontaneous':ok,'objective':ok},'reason_ja':'内容を伝えた。' if ok else '説明を具体化しろ。'})
        d['pr_evaluation']={'policy_version':2,'prefecture_code':p['pr_prefecture'],'overall_status':'pass' if all(passes) and appeal else 'fail','appeal':{'status':'pass' if appeal else 'fail','partner_turn_ids':[t['id'] for (s,t),ok in zip(pairs,passes) if ok] if appeal else [],'reason_ja':'具体的に興味を示した。' if appeal else '相手の興味を引き出せ。'}};return rated(d,7)
    def test_catalog(self):
        self.assertEqual(len(pr47.CATALOG),47);self.assertEqual(len({m['id'] for p in pr47.CATALOG for m in p['missions']}),141);self.assertTrue(all(len(p['missions'])==3 for p in pr47.CATALOG));self.assertEqual(pr47.ORDER[:3],['02','37','42']);self.assertEqual(len(set(pr47.ORDER)),47)
    def test_initial_and_snapshot(self):
        sid=self.capture();p=learning.packet(self.db,sid);self.assertEqual(p['pr_prefecture'],'02');self.assertEqual(p['missions'],pr47.BY_CODE['02']['missions']);self.assertEqual(pr47.campaign(self.db)['current']['code'],'02');self.assertEqual(pr47.campaign(self.db)['prefectures'][1]['pending'],1);self.assertIn('全国47都道府県PR任務',learning.export_prompt(self.db,sid));self.case.api.assert_not_called()
    def test_pass_advances_only_once(self):
        sid=self.capture();d=self.fixture(sid);before=auto_missions.assignments(self.db);learning.import_result(self.db,d);self.assertEqual(pr47.campaign(self.db)['completed'],1);self.assertEqual(pr47.campaign(self.db)['current']['code'],'37');self.assertEqual(pr47.campaign(self.db)['prefectures'][1]['session_id'],sid);self.assertTrue(learning.import_result(self.db,d)['duplicate']);self.assertEqual(pr47.campaign(self.db)['completed'],1);self.assertEqual(before,auto_missions.assignments(self.db));self.assertEqual(learning.dashboard(self.db)['mission_counts'],{});self.assertIsNone(learning.dashboard(self.db)['ability']['current']['overall'])
    def test_fail_keeps_prefecture(self):
        sid=self.capture();learning.import_result(self.db,self.fixture(sid,appeal=False));self.assertEqual(pr47.campaign(self.db)['completed'],0);self.assertEqual(pr47.campaign(self.db)['current']['code'],'02');self.assertEqual(pr47.campaign(self.db)['prefectures'][1]['pending'],0)
    def test_combining_separate_sessions(self):
        sid=self.capture();learning.import_result(self.db,self.fixture(sid,(True,True,False)));sid=self.capture();learning.import_result(self.db,self.fixture(sid,(False,False,True)));self.assertEqual(pr47.campaign(self.db)['completed'],1);self.assertEqual(pr47.campaign(self.db)['prefectures'][1]['attempts'],2);self.assertEqual(pr47.campaign(self.db)['prefectures'][1]['completed_missions'],3)
    def test_partial_persists_despite_later_failure(self):
        first=self.capture();learning.import_result(self.db,self.fixture(first,(True,False,False)))
        c=pr47.campaign(self.db);self.assertEqual(c['current']['completed_missions'],1);self.assertEqual(c['current']['missions'][0]['session_id'],first)
        second=self.capture();self.assertEqual(learning.packet(self.db,second)['missions'],pr47.BY_CODE['02']['missions']);learning.import_result(self.db,self.fixture(second,appeal=False))
        self.assertEqual(pr47.campaign(self.db)['current']['completed_missions'],1)
        self.assertEqual(learning.detail(self.db,second)['analysis']['mission_results'][0]['status'],'fail')
        third=self.capture();learning.import_result(self.db,self.fixture(third,(False,True,False)));self.assertEqual(pr47.campaign(self.db)['current']['completed_missions'],2)
        fourth=self.capture();learning.import_result(self.db,self.fixture(fourth,(False,False,True)));self.assertEqual(pr47.campaign(self.db)['completed'],1)
    def test_requires_visit_evidence_for_each_pass(self):
        sid=self.capture();d=self.fixture(sid,(True,False,False));d['pr_evaluation']['appeal']['partner_turn_ids']=[learning.packet(self.db,sid)['turns'][-1]['id']];self.assertRaisesRegex(ValueError,'訪問意思',learning.import_result,self.db,d)
    def test_no_visit_no_credit(self):
        sid=self.capture();d=self.fixture(sid,(True,False,False));d['pr_evaluation']['appeal'].update(status='fail',partner_turn_ids=[]);self.assertRaisesRegex(ValueError,'訪問意思',learning.import_result,self.db,d)
    def test_legacy_partial_not_credited_until_reanalysis(self):
        sid=self.capture();d=self.fixture(sid,(True,False,False));d['pr_evaluation'].pop('policy_version');learning.import_result(self.db,d);self.assertEqual(pr47.campaign(self.db)['current']['completed_missions'],0)
        learning.import_result(self.db,self.fixture(sid,(True,False,False)));self.assertEqual(pr47.campaign(self.db)['current']['completed_missions'],1)
    def test_legacy_full_pass_preserved(self):
        sid=self.capture();d=self.fixture(sid);aid=learning.import_result(self.db,d)['analysis_id'];d['pr_evaluation'].pop('policy_version');self.db.execute('UPDATE learning_analyses SET body=?,content_hash=? WHERE id=?',(learning.dump(d),learning.digest(d),aid));self.db.commit();self.assertEqual(pr47.campaign(self.db)['completed'],1)
    def test_reject_new_legacy_full_pass(self):
        sid=self.capture();d=self.fixture(sid);d['pr_evaluation'].pop('policy_version');self.assertRaisesRegex(ValueError,'再分析',learning.import_result,self.db,d)
    def test_revision_updates_map(self):
        sid=self.capture();learning.import_result(self.db,self.fixture(sid));learning.import_result(self.db,self.fixture(sid,appeal=False));self.assertEqual(pr47.campaign(self.db)['completed'],0);self.assertEqual(pr47.campaign(self.db)['current']['code'],'02')
    def test_pending_same_prefecture_stale_snapshot(self):
        a=self.capture();b=self.capture();learning.import_result(self.db,self.fixture(b));learning.import_result(self.db,self.fixture(a));self.assertEqual(pr47.campaign(self.db)['completed'],1);self.assertEqual(pr47.campaign(self.db)['current']['code'],'37');self.assertEqual(learning.packet(self.db,a)['pr_prefecture'],'02')
    def test_invalid_results(self):
        sid=self.capture();d=self.fixture(sid)
        for variant in ['overall','missing_mission','missing_pr','wrong_pref','self_as_partner','partner_as_self','no_evidence','nonbinary']:
            v=copy.deepcopy(d)
            if variant=='overall':v['pr_evaluation']['overall_status']='fail'
            elif variant=='missing_mission':v['mission_results'].pop()
            elif variant=='missing_pr':v.pop('pr_evaluation')
            elif variant=='wrong_pref':v['pr_evaluation']['prefecture_code']='37'
            elif variant=='self_as_partner':v['pr_evaluation']['appeal']['partner_turn_ids']=v['mission_results'][0]['evidence_turn_ids']
            elif variant=='partner_as_self':v['mission_results'][0]['evidence_turn_ids']=v['mission_results'][0]['partner_evidence_turn_ids']
            elif variant=='no_evidence':v['mission_results'][0]['partner_evidence_turn_ids']=[]
            elif variant=='nonbinary':v['mission_results'][0]['status']='partial'
            with self.subTest(variant=variant):self.assertRaises(ValueError,learning.import_result,self.db,v)
        self.assertEqual(pr47.campaign(self.db)['completed'],0)
    def test_generic_reaction_fails(self):
        sid=self.capture(generic=True);self.assertRaisesRegex(ValueError,'相づち',learning.import_result,self.db,self.fixture(sid));learning.import_result(self.db,self.fixture(sid,(False,False,False),False));self.assertEqual(pr47.campaign(self.db)['completed'],0)
    def test_legacy_pr_compatible(self):
        sid=self.case.capture('pr',False);r=self.db.execute('SELECT hint_state_json FROM conversation_sessions WHERE id=?',(sid,)).fetchone();meta=json.loads(r[0]);meta.pop('pr_prefecture');meta['learning_targets']=[];self.db.execute('UPDATE conversation_sessions SET hint_state_json=? WHERE id=?',(json.dumps(meta),sid));self.db.commit();d=self.case.fixture(sid);learning.import_result(self.db,d);self.assertEqual(pr47.campaign(self.db)['completed'],0);self.assertEqual(learning.detail(self.db,sid)['analysis'],d)
    def test_regular_rejects_pr_payload(self):
        sid=self.case.capture();d=self.case.fixture(sid);d['pr_evaluation']={};self.assertRaises(ValueError,learning.import_result,self.db,d)
    def test_complete_campaign(self):
        # Test all 47 transitions with actual persisted sessions and their assigned mission snapshots.
        for code in pr47.ORDER:
            self.assertEqual(pr47.campaign(self.db)['current']['code'],code);sid=self.capture();learning.import_result(self.db,self.fixture(sid))
        c=pr47.campaign(self.db);self.assertEqual(c['completed'],47);self.assertIsNone(c['current']);self.assertRaises(ValueError,pr47.assignment,self.db);self.case.api.assert_not_called()
