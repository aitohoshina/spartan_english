import copy,json,unittest,shutil,subprocess
import learning
import test_communication_v6

class RestoredReflection(unittest.TestCase):
    def setUp(self):
        self.case=test_communication_v6.CommunicationV6();self.case.setUp();self.addCleanup(self.case.doCleanups)
        self.db=self.case.db;self.sid=self.case.sid
        self.old=self.case.upgraded();self.d=copy.deepcopy(self.old);self.d['schema_version']=7;self.d['reflection_training']=copy.deepcopy(self.case.d['reflection_training'])
    def test_roundtrip_and_upgrade(self):
        learning.import_result(self.db,self.old)
        phrase=self.old['findings'][0]['natural'];learning.select_phrase(self.db,self.sid,phrase,True)
        learning.import_result(self.db,self.d);result=learning.detail(self.db,self.sid)
        self.assertEqual(result['analysis'],self.d);self.assertEqual(len(result['versions']),2);self.assertEqual(len(learning.card_rows(self.db)),1)
        self.assertEqual(result['speech_accuracy'],learning.speech_accuracy(self.old))
    def test_required_original_guide(self):
        from jsonschema import Draft202012Validator
        for name in ('analysis_schema.json','analysis_schema_v7.json'):
            v=Draft202012Validator(json.loads((learning.ROOT/name).read_text()));v.validate(self.d)
            bad=copy.deepcopy(self.d);bad.pop('reflection_training');self.assertFalse(v.is_valid(bad))
        for change in ('missing','empty','bad_rhythm'):
            d=copy.deepcopy(self.d)
            if change=='missing':d.pop('reflection_training')
            elif change=='empty':d['reflection_training']=[]
            else:d['reflection_training'][0]['rhythm']=[{'text':'wrong','strength':3}]
            with self.subTest(change=change),self.assertRaises(ValueError):learning.validate(self.db,d)
    def test_unlimited_communication_with_reflection(self):
        d=copy.deepcopy(self.d)
        for i in range(4):
            cur=self.db.execute('INSERT INTO turns(session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?)',(self.sid,'PARTNER',5+i*3,6+i*3,f'Question {i}?','[]','[]'))
            d['opportunities'].append(dict(d['opportunities'][0],id=f'O{i+2}',partner_turn_ids=[cur.lastrowid],self_turn_ids=[],category='missing_response',partner_ja=f'質問{i}？',self_ja='',response_en=f'Could you clarify question {i}?'))
        self.db.commit();d['transcript_hash']=learning.packet(self.db,self.sid)['transcript_hash']
        learning.validate(self.db,d);self.assertEqual(len(d['opportunities']),5)
    def test_export_reflection(self):
        raw=learning.export_prompt(self.db,self.sid);self.assertIn('重点反復訓練 reflection_training（必須）',raw);self.assertIn('自然な発音の一例',raw);self.assertIn('件数制限なし',raw)

@unittest.skipUnless(shutil.which('node'),'Node unavailable')
class RestoredPanelUI(unittest.TestCase):
    def test_stage_and_original_panel(self):
        script=r'''
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('web/learning.js','utf8');
const pick=(name,next)=>src.slice(src.indexOf('function '+name+'('),src.indexOf('function '+next+'('));
const el={innerHTML:'',querySelectorAll:()=>[]};let stage=1;
const a={schema_version:7,summary:{overview_ja:'講評'},findings:[{id:'F1',kind:'grammar',category:'article',confidence:'high',original:'I have dog.',corrected:'I have a dog.',natural:'I have a dog.',translation_ja:'犬を飼っている。',explanation_ja:'冠詞を入れろ。',turn_ids:[1]}],reflection_training:[{finding_id:'F1',priority_reason_ja:'頻出',ipa:'/test/',katakana:'テスト',stress_text:'I HAVE A DOG.',rhythm:[{text:'I',strength:1},{text:'have',strength:2},{text:'a',strength:1},{text:'dog',strength:3}],pronunciation_notes_ja:['注意']}],opportunities:[]};
const ctx={esc:x=>String(x??''),pill:x=>x,kindNames:{grammar:'文法'},categoryNames:{article:'冠詞'},floatingVideo:{sync:()=>{},button:()=>''},detail:{packet:{session_id:'chat-1',turns:[]},analysis:a},data:{sessions:[]},page:'debrief',debriefStage:1,reviewStarted:null,rhythmResizeObserver:{disconnect:()=>{},observe:()=>{}},$:()=>el,empty:x=>x,phraseCopy:()=>'',phraseLine:x=>x,normPhrase:x=>x.toLowerCase(),accuracySummary:()=>'',fitRhythmLabels:()=>{},summaryFocus:()=>'',renderDepth:()=>'',debriefHero:(_i,t,o)=>t+o};vm.createContext(ctx);
vm.runInContext(pick('debriefButton','debriefQuote')+pick('reflectionKey','fitRhythmLabels')+pick('debriefCorrection','debriefOpportunity')+pick('renderDebrief','renderDepth'),ctx);
ctx.renderDebrief();assert(el.innerHTML.includes('data-step="2"'));assert(el.innerHTML.includes('反復訓練'));
ctx.debriefStage=2;ctx.renderDebrief();for(const s of ['重点反復訓練','実際の発言','文法修正・10回発話せよ','I have a dog.','教官指導','発音・アクセント','強弱の一例','優先して覚える理由','data-step="3"','会話力改善'])assert(el.innerHTML.includes(s),s);
ctx.debriefStage=3;ctx.renderDebrief();assert(el.innerHTML.includes('講評終了'));assert(el.innerHTML.includes('会話力改善'));
ctx.detail.analysis={...a,schema_version:6};delete ctx.detail.analysis.reflection_training;ctx.debriefStage=2;ctx.renderDebrief();assert(el.innerHTML.includes('I have a dog.'));assert(el.innerHTML.includes('この分析には発音教材が含まれていない。'));
'''
        subprocess.run(['node','-e',script],cwd=learning.ROOT,check=True)
