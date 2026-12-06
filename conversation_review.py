"""Read-only conversation history and evidence-checked analysis persistence."""
import json
import time
import re
from difflib import SequenceMatcher
import mission_report


def obj(raw):
    try:
        value = json.loads(raw or '{}')
        return value if isinstance(value, dict) else {}
    except (TypeError, ValueError):
        return {}


def history(db, limit=50, offset=0):
    # Old V1 conversations can exist without a conversation_sessions row.
    return [dict(r) for r in db.execute('''WITH chats AS (
      SELECT session AS sid, MIN(start) AS first_at, MAX(end) AS last_at,
        COUNT(*) AS turn_count, SUM(CASE WHEN role='SELF' THEN 1 ELSE 0 END) AS self_count
      FROM turns WHERE session LIKE 'chat-%' GROUP BY session
    ) SELECT c.*, COALESCE(s.started_at,c.first_at) AS started_at,
      COALESCE(s.ended_at,c.last_at) AS ended_at, p.label AS partner_label,
      COALESCE(a.status,'pending') AS status, a.updated_at,
      (SELECT COUNT(*) FROM instant_drills d WHERE d.session_id=c.sid) AS drill_count
      FROM chats c LEFT JOIN conversation_sessions s ON s.id=c.sid
      LEFT JOIN conversation_partners p ON p.id=s.partner_id
      LEFT JOIN conversation_analyses a ON a.session_id=c.sid
      ORDER BY started_at DESC,c.sid DESC LIMIT ? OFFSET ?''',(limit,offset))]


def detail(db, sid):
    if not isinstance(sid,str) or not sid.startswith('chat-') or len(sid)>100:
        raise ValueError('会話IDが不正です')
    turns=[dict(r) for r in db.execute('SELECT id,role,start,end,text FROM turns WHERE session=? ORDER BY start,id',(sid,))]
    if not turns: raise ValueError('会話記録がありません')
    session=db.execute('SELECT s.*,p.label AS partner_label FROM conversation_sessions s LEFT JOIN conversation_partners p ON p.id=s.partner_id WHERE s.id=?',(sid,)).fetchone()
    analysis=db.execute('SELECT * FROM conversation_analyses WHERE session_id=?',(sid,)).fetchone()
    a=dict(analysis) if analysis else {'status':'pending'}
    a['result']=obj(a.pop('analysis_json','{}'))
    attempts=[dict(r) for r in db.execute('''SELECT id,session_id,mission_id,attempt_stage,status,original_text,corrected_text,reason,training_instruction,self_turn_id,credited,legacy,evidence_ids,evaluation_json FROM mission_attempts WHERE session_id=? ORDER BY created_at,id''',(sid,))]
    for item in attempts:mission_report.attach_phrases(item,db)
    legacy=[dict(r) for r in db.execute('SELECT * FROM judgments WHERE session=? ORDER BY at,id',(sid,))]
    drills=[dict(r) for r in db.execute('SELECT id,prompt_ja FROM instant_drills WHERE session_id=? ORDER BY id',(sid,))]
    selection_turns=[dict(t) for t in db.execute('SELECT selected FROM turns WHERE session=? ORDER BY start,id',(sid,))]
    report_attempts=attempts or [{'mission_id':m['mission'],'status':m['status'],'credited':m['status']=='PASS','reason':m['reason']} for m in legacy]
    for cat in ('grammar','naturalness'):
        for item in a['result'].get(cat,[]):item['changes']=concrete_changes(item)
    return {'mission_results':mission_report.report(db,sid,selection_turns,report_attempts),'sid':sid,'session':dict(session) if session else {'started_at':turns[0]['start'],'ended_at':max(t['end'] for t in turns),'legacy':1},'turns':turns,'analysis':a,'attempts':attempts,'legacy_judgments':legacy,'drills':drills}


def correction_quote(turns, anchor, ids, original):
    """Verify a raw or contiguous split SELF quote; never alter original transcript."""
    if ids is None:ids=[anchor]
    if type(anchor) is not int or not isinstance(ids,list) or not ids or any(type(i) is not int for i in ids) or len(set(ids))!=len(ids) or anchor not in ids or not isinstance(original,str) or not original.strip():return False
    ordered=sorted(turns,key=lambda t:(t['start'],t['id']));by={t['id']:t for t in ordered}
    if any(i not in by or by[i]['role']!='SELF' for i in ids):return False
    pos={t['id']:n for n,t in enumerate(ordered)}
    if ids!=sorted(ids,key=pos.get):return False
    ack={'yes','yeah','yep','okay','ok','right','uh huh','i see','sure'}
    for t in ordered[pos[ids[0]]:pos[ids[-1]]+1]:
        if t['id'] in ids:continue
        if t['role']!='PARTNER' or ' '.join(re.findall(r'[a-z0-9]+',t['text'].lower())) not in ack:return False
    if any(by[b]['start']-by[a]['end']>3.0 for a,b in zip(ids,ids[1:])):return False
    return ' '.join(original.split()) in ' '.join(' '.join(by[i]['text'] for i in ids).split())


def concrete_changes(item):
    """Show actual word replacements, even if older AI advice was abstract."""
    old=str(item.get('original') or '')
    new=str(item.get('corrected') or '')
    if not old or not new:return []
    supplied=item.get('changes')
    valid=[]
    for c in supplied if isinstance(supplied,list) else []:
        if not isinstance(c,dict):continue
        a,b=c.get('wrong'),c.get('right')
        if not isinstance(a,str) or not isinstance(b,str) or a==b:continue
        if (a and a not in old) or (b and b not in new):continue
        valid.append({'wrong':a,'right':b,'why_ja':str(c.get('why_ja') or '')})
    if valid:return valid
    # Deterministic word-level difference, not an additional AI correction.
    a=old.split();b=new.split();out=[]
    for tag,i,j,k,l in SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if tag=='equal':continue
        # Include one adjacent word on either side where possible to show context.
        x=' '.join(a[max(0,i-1):min(len(a),j+1)])
        y=' '.join(b[max(0,k-1):min(len(b),l+1)])
        if x!=y:out.append({'wrong':x,'right':y,'why_ja':''})
    return out

def validated(result, turns, prior_targets=None):
    if not isinstance(result,dict) or not isinstance(result.get('summary_ja'),str) or not result['summary_ja'].strip():
        raise ValueError('会話分析の応答形式が不正です')
    by_id={t['id']:t for t in turns}
    def items(key):
        v=result.get(key,[])
        return [x for x in v if isinstance(x,dict)] if isinstance(v,list) else []
    def exact(i,role,text):
        return type(i) is int and isinstance(text,str) and bool(text.strip()) and i in by_id and by_id[i]['role']==role and text in by_id[i]['text']
    def strings(key):
        v=result.get(key,[])
        return [x for x in v if isinstance(x,str) and x.strip()] if isinstance(v,list) else []
    clean={'summary_ja':result['summary_ja'],'strengths_ja':strings('strengths_ja'),'priority_next_ja':strings('priority_next_ja')}
    seen=set();issues=[]
    for key in ('grammar','naturalness'):
        clean[key]=[]
        for x in items(key):
            if not correction_quote(turns,x.get('turn_id'),x.get('turn_ids'),x.get('original')) or not isinstance(x.get('corrected'),str) or not x['corrected'].strip() or x['corrected'].strip()==x['original'].strip():
                issues.append('修正発言の根拠または修正文を確認できなかった。');continue
            x=dict(x);x['turn_ids']=x.get('turn_ids') or [x['turn_id']]
            signature=(tuple(x['turn_ids']), ' '.join(x['original'].split()), ' '.join(x['corrected'].split()))
            if signature in seen:continue
            seen.add(signature);x['changes']=concrete_changes(x);clean[key].append(x)
            if not isinstance(x.get('japanese_translation'),str) or not x['japanese_translation'].strip():issues.append('一部の修正文に日本語訳が取得できなかった。')
    # Legacy exchange fields are not used by the current summary UI.
    clean['deepening']=[]

    clean['disfluencies']=[]
    for x in items('disfluencies'):
        ids=x.get('turn_ids'); actual=x.get('actual_text')
        if isinstance(ids,list) and ids and correction_quote(turns,ids[0],ids,actual):
            x=dict(x)
            if not isinstance(x.get('corrected'),str) or not x['corrected'].strip() or x['corrected'].strip()==actual.strip():x.pop('corrected',None)
            elif not isinstance(x.get('japanese_translation'),str) or not x['japanese_translation'].strip():issues.append('一部の修正文に日本語訳が取得できなかった。')
            clean['disfluencies'].append(x)
    if issues:clean['analysis_issues']=list(dict.fromkeys(issues))
    # Build the next command locally, from an actual correction rather than a second AI instruction list.
    notes=[x.get('reason_ja') or x.get('rule_ja') or x.get('nuance_ja') for x in clean['grammar']+clean['naturalness']]
    clean['priority_next_ja']=[n for n in notes if isinstance(n,str) and n.strip()][:1]
    # Flashcards are a direct view of the correction pair, not a second AI task.
    clean['drill_candidates']=[]
    for category in ('grammar','naturalness','disfluencies'):
        for x in clean[category]:
            if not isinstance(x.get('corrected'),str) or not x['corrected'].strip():continue
            ja=x.get('japanese_translation')
            if not isinstance(ja,str) or not ja.strip():continue  # No translation to copy.
            notes=('reason_ja','rule_ja') if category=='grammar' else ('advice_ja',) if category=='disfluencies' else ('nuance_ja',)
            clean['drill_candidates'].append({
                'source_turn_id':x.get('turn_id', (x.get('turn_ids') or [None])[0]), 'prompt_ja':ja,
                'reference_answer':x['corrected'], 'target_hint':'',
                'category':category, 'error_types':x.get('error_types',[]),
                'explanation_ja':next((x[k] for k in notes if isinstance(x.get(k),str) and x[k].strip()),''),
            })
    if isinstance(result.get('successful_reuse'),list):
        allowed={(x['category'],x['prior_turn_id']) for x in (prior_targets or [])}
        clean['successful_reuse']=[]
        seen_reuse=set()
        for x in items('successful_reuse'):
            cat=x.get('category'); prior=x.get('prior_turn_id'); tid=x.get('turn_id')
            if not isinstance(cat,str) or type(prior) is not int or type(tid) is not int:continue
            if (cat,prior) not in allowed or not exact(tid,'SELF',x.get('actual')) or not isinstance(x.get('why_ja'),str) or not x['why_ja'].strip():continue
            if any(tid in (e.get('turn_ids') or [e.get('turn_id')]) for e in clean['grammar']+clean['naturalness']):continue
            if (cat,tid) in seen_reuse:continue
            seen_reuse.add((cat,tid));clean['successful_reuse'].append(x)
    return clean


def drill_key(prompt,target):
    return (' '.join(str(prompt).split()),' '.join(str(target or '').casefold().split()))


def save_result(db,sid,result):
    """Caller owns app lock/transaction. Preserve previously issued drill IDs/history."""
    now=time.time()
    db.execute("UPDATE conversation_analyses SET status='complete',analysis_json=?,error=NULL,updated_at=? WHERE session_id=?",(json.dumps(result,ensure_ascii=False),now,sid))
    for category in ('grammar','naturalness'):
        for item in result[category]:
            key=f'{sid}:{item["turn_id"]}:{category}:{item["original"]}'
            db.execute('''INSERT INTO correction_records(session_id,turn_id,original_text,corrected_text,japanese_translation,error_types,explanation,category,occurrence_key,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)
            ON CONFLICT(occurrence_key) DO UPDATE SET corrected_text=excluded.corrected_text,japanese_translation=excluded.japanese_translation,error_types=excluded.error_types,explanation=excluded.explanation,updated_at=excluded.updated_at''',(sid,item['turn_id'],item['original'],item['corrected'],str(item.get('japanese_translation','')),json.dumps(item.get('error_types',[])),json.dumps({k:item.get(k,'') for k in ('reason_ja','rule_ja','example','nuance_ja')},ensure_ascii=False),category,key,now,now))
    existing={drill_key(r['prompt_ja'],obj(r['expected_hint']).get('target_hint')) for r in db.execute('SELECT prompt_ja,expected_hint FROM instant_drills WHERE session_id=?',(sid,))}
    for item in result['drill_candidates']:
        key=drill_key(item['prompt_ja'],item.get('target_hint'))
        if key in existing:continue
        db.execute('INSERT INTO instant_drills(mission_id,prompt_ja,expected_hint,created_at,session_id) VALUES(NULL,?,?,?,?)',(item['prompt_ja'],json.dumps(item,ensure_ascii=False),now,sid));existing.add(key)
    db.execute("UPDATE conversation_sessions SET analysis_status='complete' WHERE id=?",(sid,))
