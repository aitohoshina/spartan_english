"""Offline prefectural PR campaign. Active validated analyses are the source of truth."""
import json, re
from pathlib import Path
ROOT=Path(__file__).resolve().parent
CATALOG=[]
for i,line in enumerate((ROOT/'pr47_data.txt').read_text().splitlines(),1):
    name,*entries=line.split('|');code=f'{i:02d}'
    CATALOG.append({'code':code,'name':name,'missions':[{'id':f'pr-{code}-{j}', 'target':title,'criteria':criteria} for j,(title,criteria) in enumerate((e.split('~',1) for e in entries),1)]})
BY_CODE={p['code']:p for p in CATALOG}
# Approved trial themes first, then JIS order.
ORDER=['02','37','42']+[p['code'] for p in CATALOG if p['code'] not in {'02','37','42'}]

POLICY_VERSION=2

def visit_intent_candidate(text):
    """Surface guard only. Destination, context and independent intent require human/ChatGPT judgment."""
    t=text.casefold().replace('’', "'")
    # Require an affirmative first-person intention to visit/travel or experience the place.
    # Do not require the prefecture name in every response: 'there' can refer to it.
    for clause in re.split(r'[.!?;]+',t):
        if re.search(r"\b(?:i|we)\s+(?:don't|do not|wouldn't|would not|won't|will not|never)\b",clause):continue
        if re.search(r"\b(?:i|we)(?:(?:'d| would)\s+(?:really\s+)?(?:love|like)\s+to|(?:'ll| will)|\s+(?:really\s+|definitely\s+|actually\s+)*(?:want to|wanna|hope to|plan to|need to|should|must|would definitely|can't wait to|cannot wait to)|(?:'m|'re| am| are)\s+(?:really\s+)?(?:going to|planning to|hoping to))\s+(?:(?:really|definitely|actually|also|someday|one day|just)\s+)*(?:go|visit|travel|come|see|experience|attend|explore|check|walk|hike|watch|take|make|try)\b",clause):return True
        if re.search(r"\b(?:i|we)(?:'ve| have)\s+always\s+wanted\s+to\s+(?:go|visit|travel|come|see|experience|attend|explore)\b",clause):return True
    return False

def outcomes(db):
    out={p['code']:{'attempts':0,'passed':False,'session_id':None,'latest_session_id':None,'pending':0,'mission_passes':{}} for p in CATALOG}
    for r in db.execute("SELECT s.id,s.hint_state_json,a.body FROM conversation_sessions s LEFT JOIN learning_active x ON x.session_id=s.id LEFT JOIN learning_analyses a ON a.id=x.analysis_id WHERE s.id LIKE 'pr-%' AND s.ended_at IS NOT NULL ORDER BY s.started_at,s.id"):
        meta=json.loads(r['hint_state_json'] or '{}');code=meta.get('pr_prefecture');o=out.get(code)
        if o is None:continue
        o['attempts']+=1;o['latest_session_id']=r['id']
        if not r['body']:o['pending']+=1;continue
        a=json.loads(r['body']);v=a.get('pr_evaluation') or {};results=a.get('mission_results',[])
        known={m['id'] for m in BY_CODE[code]['missions']}
        assigned={str(m['id']) for m in meta.get('learning_targets',[])}
        if assigned!=known or len(results)!=3 or {m['mission_id'] for m in results}!=known or v.get('prefecture_code')!=code or (v.get('appeal') or {}).get('status')!='pass':continue
        # Legacy partial results used a weaker appeal criterion and must be reanalysed.
        # Preserve previously achieved full-prefecture passes (legacy rule).
        if v.get('policy_version')!=POLICY_VERSION:
            if v.get('overall_status')!='pass' or not all(m['status']=='pass' for m in results):continue
        for m in results:
            if m['status']=='pass':o['mission_passes'].setdefault(m['mission_id'],r['id'])
        if not o['passed'] and set(o['mission_passes'])==known:o.update(passed=True,session_id=r['id'])
    return out

def campaign(db):
    o=outcomes(db);prefectures=[]
    for p in CATALOG:
        v=o[p['code']];missions=[{**m,'passed':m['id'] in v['mission_passes'],'session_id':v['mission_passes'].get(m['id'])} for m in p['missions']]
        prefectures.append({**p,**v,'missions':missions,'completed_missions':len(v['mission_passes'])})
    by_code={p['code']:p for p in prefectures};current=next((by_code[c] for c in ORDER if not by_code[c]['passed']),None)
    return {'current':current,'completed':sum(v['passed'] for v in o.values()),'total':47,'prefectures':prefectures}

def assignment(db):
    p=campaign(db)['current']
    if p is None:raise ValueError('全国PR任務は達成済みだ。')
    # Keep the exact existing three-mission packet and fingerprint format.
    return {'learning_topic':p['name']+'の魅力を伝えよ。','learning_targets':BY_CODE[p['code']]['missions'],'pr_prefecture':p['code']}
