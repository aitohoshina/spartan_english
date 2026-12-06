"""Deterministic mastery and review projection from persisted evidence."""
import json
import time
from engine import norm
from curriculum import BY_ID
from speech_evidence import recorded, excerpt

L2_DELAY = 3600
RETENTION = (86400, 3*86400, 7*86400, 14*86400, 30*86400)

def arr(raw):
    try:
        v=json.loads(raw or '[]'); return v if isinstance(v,list) else []
    except (ValueError,TypeError): return []

def eligible_credit(previous, stage, session, hidden, meaning, mission_id, evidence, self_id, **kwargs):
    # Evidence cannot be credited twice; content itself may be identical.
    credited=[p for p in previous if p.get('status')=='PASS' and p.get('credited',1)]
    ev=set(evidence);ev.add(self_id)
    if self_id is not None and any(p.get('self_turn_id') in ev for p in credited):
        return 'DUPLICATE','同じ発話証拠は再計上しない'
    if stage==3 and (not isinstance(session,str) or not session.startswith('chat-')):return 'HOLD','有効な会話記録が必要'
    if stage==3 and not hidden:return 'HOLD','英文ヒントを表示したため計上不可'
    if stage==3 and any(p.get('attempt_stage')==3 and p.get('session_id')==session for p in credited):
        return 'DUPLICATE','同じ会話での定着確認は1回まで'
    return 'PASS',''


def project(rows, mission_id, grandfather=0, baseline=None):
    """One qualifying performance per level; previous completed levels are retained."""
    base=baseline or {}; level=int(base.get('mastery_level',0));l1=base.get('level1_completed_at');l2=base.get('level2_completed_at');l3=base.get('level3_completed_at')
    due=base.get('next_review_at');interval=base.get('review_interval_stage',0) or 0;reason='旧方式の達成記録' if level else None
    accepted=[];changes={}
    for r in rows:
        at=float(r['created_at']);stage=r['attempt_stage'];status=r['status'];changes[r['id']]=0
        if status=='FAIL':due=at;reason='次の会話で再挑戦';continue
        if status!='PASS' or stage!=min(3,level+1):continue
        if r.get('legacy') and stage>1:continue
        if eligible_credit(accepted,stage,r.get('session_id'),not r.get('hint_visible'),'',mission_id,arr(r.get('evidence_ids')),r.get('self_turn_id'))[0]!='PASS':continue
        changes[r['id']]=1;accepted.append(dict(r,credited=1))
        if level==0:level=1;l1=at;due=at;reason='次の会話で理由を説明'
        elif level==1:level=2;l2=at;due=at+L2_DELAY;reason='次の会話で具体例を追加'
        elif level==2:level=3;l3=at;interval=0;due=at+RETENTION[0];reason='Lv.3達成：24時間後'
        else:interval=min(interval+1,len(RETENTION)-1);due=at+RETENTION[interval];reason='定着確認'
    return dict(mastery_level=level,level1_completed_at=l1,level2_completed_at=l2,level3_completed_at=l3,next_review_at=due,review_interval_stage=interval,reason=reason,credits=changes)


def initialize_depth(db):
    """Freeze pre-upgrade earned state and leave every historical attempt untouched."""
    db.execute('CREATE TABLE IF NOT EXISTS mastery_rule_meta(key TEXT PRIMARY KEY,value TEXT NOT NULL)')
    if db.execute("SELECT 1 FROM mastery_rule_meta WHERE key='depth_v1'").fetchone():return
    with db:
        cutoff=db.execute('SELECT COALESCE(MAX(id),0) FROM mission_attempts').fetchone()[0]
        for m in db.execute('SELECT * FROM mission_mastery').fetchall():
            db.execute('INSERT INTO mastery_rule_meta VALUES(?,?)',(f'depth_base:{m["mission_id"]}',json.dumps(dict(m))))
        db.execute("INSERT INTO mastery_rule_meta VALUES('depth_v1',?)",(str(cutoff),))


def depth_baseline(db,mission_id):
    meta=db.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='mastery_rule_meta'").fetchone()
    if not meta:return 0,{}
    cutoff=db.execute("SELECT value FROM mastery_rule_meta WHERE key='depth_v1'").fetchone()
    base=db.execute('SELECT value FROM mastery_rule_meta WHERE key=?',(f'depth_base:{mission_id}',)).fetchone()
    return int(cutoff[0]) if cutoff else 0,json.loads(base[0]) if base else {}


def rebuild(db, mission_id):
    cutoff,base=depth_baseline(db,mission_id)
    rows=[dict(r) for r in db.execute('SELECT * FROM mission_attempts WHERE mission_id=? AND id>? ORDER BY created_at,id',(mission_id,cutoff))]
    p=project(rows,mission_id,baseline=base);now=time.time()
    for i,credit in p['credits'].items():db.execute('UPDATE mission_attempts SET credited=? WHERE id=?',(credit,i))
    db.execute('''INSERT INTO mission_mastery(mission_id,mastery_level,level1_completed_at,level2_completed_at,level3_completed_at,next_review_at,review_interval_stage,updated_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(mission_id) DO UPDATE SET mastery_level=excluded.mastery_level,level1_completed_at=excluded.level1_completed_at,level2_completed_at=excluded.level2_completed_at,level3_completed_at=excluded.level3_completed_at,next_review_at=excluded.next_review_at,review_interval_stage=excluded.review_interval_stage,updated_at=excluded.updated_at''',(mission_id,p['mastery_level'],p['level1_completed_at'],p['level2_completed_at'],p['level3_completed_at'],p['next_review_at'],p['review_interval_stage'],now))
    if p['next_review_at'] is None:db.execute('DELETE FROM review_queue WHERE mission_id=?',(mission_id,))
    else:db.execute('''INSERT INTO review_queue(mission_id,next_review_at,needs_review,reason,updated_at) VALUES(?,?,1,?,?) ON CONFLICT(mission_id) DO UPDATE SET next_review_at=excluded.next_review_at,needs_review=1,reason=excluded.reason,updated_at=excluded.updated_at''',(mission_id,p['next_review_at'],p['reason'],now))
    return p

def recommend(db, eligible_ids, now=None, current_session=None):
    now=time.time() if now is None else now
    mastery={r['mission_id']:dict(r) for r in db.execute('SELECT * FROM mission_mastery')}
    latest={r['mission_id']:dict(r) for r in db.execute('SELECT a.* FROM mission_attempts a WHERE a.id=(SELECT b.id FROM mission_attempts b WHERE b.mission_id=a.mission_id AND b.status IN (\'PASS\',\'FAIL\') ORDER BY b.created_at DESC,b.id DESC LIMIT 1)')}
    due={r['mission_id']:dict(r) for r in db.execute('SELECT * FROM review_queue WHERE needs_review=1')}
    fresh=[];reviews=[]
    for i in eligible_ids:
        l=mastery.get(i,{}).get('mastery_level',0);last=latest.get(i,{});q=due.get(i)
        if current_session and last.get('session_id')==current_session:continue
        fail=last.get('status')=='FAIL'
        if q and q['next_review_at']>now and not fail:continue
        if l==0 and not fail:fresh.append(i)
        else:reviews.append((0 if fail else 1 if q else 2 if l==1 else 3 if l==2 else 4, q['next_review_at'] if q else 0,i))
    fresh.sort();r=[x[2] for x in sorted(reviews)]
    # Final exercise is never mixed into a normal conversation.
    f=[i for i in fresh if i!=190];rr=[i for i in r if i!=190]
    out=f[:3]+rr[:2];out+=(f[3:]+rr[2:])[:max(0,5-len(out))]
    return out or ([190] if 190 in fresh or 190 in r else [])


def success_history(db, mission_ids):
    result={i:{'1':[], '2':[], '3':[], 'old':[]} for i in mission_ids}
    if not result:return result
    placeholders=','.join('?' for _ in result)
    cutoff,_=depth_baseline(db,0)
    baselines={i:depth_baseline(db,i)[1] for i in result}
    for raw in db.execute(f"SELECT a.*,t.text AS raw_text FROM mission_attempts a LEFT JOIN turns t ON t.id=a.self_turn_id AND t.session=a.session_id AND t.role='SELF' WHERE a.mission_id IN ({placeholders}) AND a.credited=1 AND a.status='PASS' ORDER BY a.created_at,a.id",tuple(result)):
        r=dict(raw);i=r['mission_id'];stage=r['attempt_stage']
        try:v=json.loads(r['evaluation_json'] or '{}')
        except (TypeError,ValueError):v={}
        if not isinstance(v,dict):v={}
        old=r['id']<=cutoff
        source=recorded(db,r);quote=excerpt(source,r.get('original_text'));phrase=quote or source
        item={'phrase':phrase,'quote_kind':'excerpt' if quote else 'recorded' if phrase else 'missing','at':r['created_at'],'stage':stage,'old':old}
        bucket=result[i][str(stage)]
        base=baselines[i]
        if old:
            if stage==1 and not bucket and base.get('mastery_level',0)>=1:bucket.append(item)
            else:result[i]['old'].append(item)
        elif not bucket:bucket.append(item)
    return result
