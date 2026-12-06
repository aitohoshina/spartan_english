"""Audit-preserving, attempt-scoped ASR correction and rejudgment."""
import json,time
from curriculum import BY_ID
from engine import grade_v2_result
from mastery_rules import arr, eligible_credit, rebuild

def migrate(db):
    db.execute('''CREATE TABLE IF NOT EXISTS judgment_revisions(id INTEGER PRIMARY KEY AUTOINCREMENT,attempt_id INTEGER NOT NULL,session_id TEXT NOT NULL,edits_json TEXT NOT NULL,before_json TEXT NOT NULL,after_json TEXT NOT NULL,created_at REAL NOT NULL)''')
    db.execute('CREATE INDEX IF NOT EXISTS idx_revision_session ON judgment_revisions(session_id,id)');db.commit()

def history(db,sid):
    return [dict(r) for r in db.execute('SELECT * FROM judgment_revisions WHERE session_id=? ORDER BY id DESC',(sid,))]

def prepare(db,d):
    aid=d.get('attempt_id');sid=d.get('sid')
    if type(aid)!=int or not isinstance(sid,str):raise ValueError('判定IDが不正')
    row=db.execute('SELECT * FROM mission_attempts WHERE id=? AND session_id=?',(aid,sid)).fetchone()
    if not row or row['legacy'] or row['self_turn_id'] is None:raise ValueError('元発話があるV2判定のみ再判定できます')
    a=dict(row);turns=[dict(r) for r in db.execute('SELECT * FROM turns WHERE session=? ORDER BY start,id',(sid,))];by={t['id']:t for t in turns};allowed=set(arr(a['evidence_ids']))|{a['self_turn_id']}
    if a['self_turn_id'] not in by:raise ValueError('元発話がありません')
    last=db.execute('SELECT edits_json FROM judgment_revisions WHERE attempt_id=? ORDER BY id DESC LIMIT 1',(aid,)).fetchone();edits=json.loads(last[0]) if last else {}
    updates=d.get('edits',{})
    if not isinstance(updates,dict):raise ValueError('訂正形式が不正')
    for key,value in updates.items():
        if not isinstance(key,str) or not key.isdecimal() or int(key) not in allowed or int(key) not in by or by[int(key)]['role']!='SELF' or not isinstance(value,str) or not value.strip() or len(value)>2000:raise ValueError('訂正できるのは該当判定のSELF発話のみです')
        if value.strip()==by[int(key)]['text']:edits.pop(key,None)
        else:edits[key]=value.strip()
    for k,v in edits.items():
        if int(k) in by:by[int(k)]['text']=v
    previous=[dict(r) for r in db.execute('SELECT * FROM mission_attempts WHERE mission_id=? AND (created_at<? OR (created_at=? AND id<?)) ORDER BY created_at,id',(a['mission_id'],a['created_at'],a['created_at'],aid))]
    return a,turns,previous,edits

def extract(response,a):
    rows=response.get('results') if isinstance(response,dict) else None
    if not isinstance(rows,list):raise ValueError('再判定応答が不正')
    matches=[r for r in rows if isinstance(r,dict) and r.get('mission_id')==a['mission_id'] and r.get('self_id')==a['self_turn_id'] and r.get('status') in ('PASS','FAIL','HOLD','DUPLICATE','SKIP')]
    if len(matches)!=1:raise ValueError('再判定の証拠が不足しています。元の判定は保持されます')
    if matches[0]['status']=='HOLD' or matches[0].get('asr_uncertain'):raise ValueError('再判定不能。元の判定は保持されます')
    return matches[0]

def apply(db,a,turn,turns,previous,edits,result,hidden):
    i=a['mission_id'];stage=a['attempt_stage'];sid=a['session_id'];aid=a['id'];now=time.time()
    status,reason=grade_v2_result(result,BY_ID[i],turns,previous,stage,hidden)
    if status=='PASS':
        result['evidence_ids']=sorted(set(result['evidence_ids'])|set(turn.get('group_ids',[])))
        status,why=eligible_credit(previous,stage,sid,hidden,str(result.get('semantic_summary') or ''),i,result['evidence_ids'],turn['id'])
        if why:reason=why
    if status=='HOLD':raise ValueError('再判定不能: '+reason)
    result=dict(result,status=status,reason_ja=reason)
    vals=[1 if result.get(k) is True else 0 if result.get(k) is False else None for k in ('grammar_ok','naturalness_ok','meaning_ok','context_ok','objective_ok','asr_uncertain')]
    db.execute('''UPDATE mission_attempts SET status=?,reason=?,grammar_ok=?,naturalness_ok=?,meaning_ok=?,context_ok=?,objective_ok=?,asr_uncertain=?,corrected_text=?,error_types=?,semantic_summary=?,semantic_category=?,evidence_ids=?,training_instruction=?,evaluation_json=?,updated_at=? WHERE id=?''',(status,reason,*vals,str(result.get('corrected_text') or ''),json.dumps(result.get('error_types') or []),str(result.get('semantic_summary') or ''),str(result.get('semantic_category') or ''),json.dumps(result.get('evidence_ids') or []),str(result.get('training_instruction_ja') or ''),json.dumps(result,ensure_ascii=False),now,aid))
    rebuild(db,i)
    after=dict(db.execute('SELECT * FROM mission_attempts WHERE id=?',(aid,)).fetchone())
    db.execute('INSERT INTO judgment_revisions(attempt_id,session_id,edits_json,before_json,after_json,created_at) VALUES(?,?,?,?,?,?)',(aid,sid,json.dumps(edits,ensure_ascii=False),json.dumps(a,ensure_ascii=False),json.dumps(after,ensure_ascii=False),now))
    db.execute('INSERT INTO judgments(session,mission,self_id,status,reason,ord,at) VALUES(?,?,?,?,?,?,?)',(sid,i,turn['id'],status,'再判定: '+reason,str(result.get('training_instruction_ja') or ''),now))
    return after
