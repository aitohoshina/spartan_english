"""Evidence-based, read-only cross-session weakness metrics. No network calls."""
import re
from collections import defaultdict
from conversation_review import obj, correction_quote

LABELS = {
 'be_verb':'be動詞と一般動詞・動詞形', 'article':'冠詞', 'preposition':'前置詞',
 'tense':'時制', 'gerund':'動名詞', 'infinitive':'不定詞', 'number':'単数・複数',
 'agreement':'主語と動詞の一致', 'word_order':'語順', 'pronoun':'代名詞',
 'collocation':'コロケーション', 'literal_translation':'直訳調', 'naturalness':'自然な表現',
 'disfluency':'言いよどみ・自己修正', 'other_grammar':'その他の文法',
}
ALIASES = {
 'be_verb':('be verb','auxiliary','verb form','double verb','be動詞','一般動詞','verb conjugation'),
 'article':('article','determiner','冠詞'), 'preposition':('preposition','前置詞'),
 'tense':('tense','aspect','時制'), 'gerund':('gerund','動名詞'), 'infinitive':('infinitive','不定詞'),
 'number':('plural','singular','countability','uncountable','noun number','number','単数','複数','不可算'),
 'agreement':('agreement','一致'), 'word_order':('word order','syntax','語順'), 'pronoun':('pronoun','代名詞'),
 'collocation':('collocation','word choice','コロケーション','語彙選択'),
 'literal_translation':('literal translation','direct translation','直訳'),
 'naturalness':('naturalness','awkward','不自然'), 'disfluency':('disfluency','hesitation','restart','self correction','言いよどみ'),
}

def categories(tags, fallback):
    if not isinstance(tags,list): tags=[]
    out=set()
    for tag in tags:
        if not isinstance(tag,str): continue
        key=re.sub(r'[_\-/]+',' ',tag.casefold()).strip()
        for ident, aliases in ALIASES.items():
            if key==ident.replace('_',' ') or any(a in key for a in aliases):out.add(ident)
        if tag in LABELS:out.add(tag)
    return out or {fallback}

def items(data,key):
    value=data.get(key,[])
    return [x for x in value if isinstance(x,dict)] if isinstance(value,list) else []

def snapshot(db, exclude_session=None):
    """Use latest saved analysis only, even if a later retry failed. Old corrections remain archival."""
    turns={r['id']:dict(r) for r in db.execute("SELECT id,session,role,start,end,text FROM turns WHERE session LIKE 'chat-%'")}
    analyses={r['session_id']:obj(r['analysis_json']) for r in db.execute('SELECT session_id,analysis_json FROM conversation_analyses') if r['session_id']!=exclude_session}
    session_turns=defaultdict(list)
    for t in turns.values():session_turns[t['session']].append(t)
    errors={}; by_turn=defaultdict(set); by_kind=defaultdict(set)
    def add(sid,tid,category,original,corrected,kind,rule='',ids=None):
        t=turns.get(tid) if type(tid) is int else None
        if not t or t['session']!=sid or t['role']!='SELF' or not isinstance(original,str) or not original.strip() or not correction_quote(session_turns[sid],tid,ids,original):return
        key=(sid,tid,category)
        if key not in errors:errors[key]={'session':sid,'turn_id':tid,'category':category,'original':original,'corrected':str(corrected or ''),'kind':kind,'rule':str(rule or ''),'at':t['start']}
        by_turn[(sid,tid)].add(category);by_kind[(sid,tid,kind)].add(category)
    for sid,data in analyses.items():
        for kind in ('grammar','naturalness'):
            for x in items(data,kind):
                for cat in categories(x.get('error_types'), 'other_grammar' if kind=='grammar' else 'naturalness'):
                    add(sid,x.get('turn_id'),cat,x.get('original'),x.get('corrected'),kind,x.get('rule_ja') or x.get('nuance_ja'),x.get('turn_ids'))
        for x in items(data,'disfluencies'):
            ids=x.get('turn_ids');actual=x.get('actual_text')
            if not isinstance(ids,list) or not ids or not isinstance(actual,str):continue
            # Same evidence group counts once, not once per split transcript turn.
            ts=[turns.get(i) for i in ids if type(i) is int]
            if len(ts)!=len(ids) or not all(t and t['session']==sid and t['role']=='SELF' for t in ts):continue
            if actual not in ' '.join(t['text'] for t in ts):continue
            t=ts[0];key=(sid,t['id'],'disfluency')
            errors.setdefault(key,{'session':sid,'turn_id':t['id'],'category':'disfluency','original':actual,'corrected':'','kind':'disfluency','rule':str(x.get('advice_ja') or ''),'at':t['start']})
            for turn in ts:by_turn[(sid,turn['id'])].add('disfluency');by_kind[(sid,turn['id'],'disfluencies')].add('disfluency')
    # An older drill can remain after reanalysis; only link it when its source still
    # supports a weakness. Broad multi-category drills are explicitly shared.
    drills={}; drill_categories={}
    for r in db.execute('SELECT id,session_id,prompt_ja,expected_hint,created_at FROM instant_drills'):
        p=obj(r['expected_hint']);sid=r['session_id'];tid=p.get('source_turn_id')
        if type(tid) is not int or not isinstance(p.get('reference_answer'),str) or not p['reference_answer'].strip():continue
        linked=by_turn.get((sid,tid),set()).copy()
        kind=p.get('category')
        if kind in ('grammar','naturalness','disfluencies'):linked=by_kind.get((sid,tid,kind),set()).copy()
        explicit=categories(p.get('error_types'),'')- {''}
        if explicit:linked &= explicit
        if not linked:continue
        did='analysis-'+str(r['id']);drills[did]={'id':did,'prompt_ja':r['prompt_ja'],'session':sid,'turn_id':tid,'created_at':r['created_at'],'shared':len(linked)>1};drill_categories[did]=linked
    attempts=defaultdict(list)
    if db.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='instant_drill_attempts_v2'").fetchone():
        for r in db.execute('SELECT attempt_id,drill_id,status,created_at,onset_seconds FROM instant_drill_attempts_v2 ORDER BY created_at,attempt_id'):
            if r['drill_id'] in drills:attempts[r['drill_id']].append(dict(r))
    successes=defaultdict(dict); evaluated_sessions=set()
    for sid,data in analyses.items():
        if isinstance(data.get('successful_reuse'),list):evaluated_sessions.add(sid)
        for x in items(data,'successful_reuse'):
            tid=x.get('turn_id'); prior=x.get('prior_turn_id'); cat=x.get('category');actual=x.get('actual');why=x.get('why_ja')
            if type(tid) is not int or type(prior) is not int or not isinstance(cat,str) or not isinstance(actual,str) or not actual.strip() or not isinstance(why,str) or not why.strip():continue
            t=turns.get(tid);p=turns.get(prior)
            if not t or not p or t['session']!=sid or t['role']!='SELF' or p['session']==sid or p['start']>=t['start'] or actual not in t['text']:continue
            old=errors.get((p['session'],prior,cat))
            if not old or (sid,tid,cat) in errors:continue
            successes[cat][(sid,tid)]={'session':sid,'turn_id':tid,'prior_turn_id':prior,'actual':actual,'why_ja':why,'at':t['start']}
    groups=[]
    for cat in LABELS:
        es=sorted((e for e in errors.values() if e['category']==cat),key=lambda e:(e['at'],e['turn_id']),reverse=True)
        if not es:continue
        ds=[dict(drills[d],last_status=next((a['status'] for a in reversed(attempts[d]) if a['status']!='HOLD'),None)) for d,cats in drill_categories.items() if cat in cats]
        ids={d['id'] for d in ds}; aa=[a for d in ids for a in attempts[d]]; decisive=[a for a in aa if a['status']!='HOLD']; passed=sum(a['status']=='PASS' for a in decisive)
        ds.sort(key=lambda d:(d['last_status']!='FAIL',d['last_status']=='PASS',-d['created_at'],d['id']))
        reuse=sorted(successes[cat].values(),key=lambda x:x['at'],reverse=True)
        later=[x for x in reuse if x['at']>es[0]['at']]
        groups.append({'id':cat,'label':LABELS[cat],'occurrences':len(es),'sessions':len({e['session'] for e in es}),'last_error_at':es[0]['at'],'errors':es,'drills':ds,'attempts':len(decisive),'passes':passed,'holds':len(aa)-len(decisive),'accuracy':passed/len(decisive) if decisive else None,'reuse':reuse,'reuse_after_last_error':len(later),'reuse_sessions_after_last_error':len({x['session'] for x in later}),'wrong_drills':sum(d['last_status']=='FAIL' for d in ds)})
    groups.sort(key=lambda g:(-g['wrong_drills'],-g['sessions'],-g['occurrences'],-g['last_error_at'],g['id']))
    return {'groups':groups,'analyzed_sessions':sum(bool(a.get('summary_ja')) for a in analyses.values()),'recorded_sessions':len({t['session'] for t in turns.values()}),'reuse_evaluated_sessions':len(evaluated_sessions)}

def targets(db,sid,limit=12):
    """Only earlier sessions qualify; future records must not affect old reanalysis."""
    row=db.execute('SELECT MIN(start) FROM turns WHERE session=?',(sid,)).fetchone(); start=row[0] if row else None
    if start is None:return []
    out=[]
    for g in snapshot(db,exclude_session=sid)['groups']:
        e=next((e for e in g['errors'] if e['at']<start and e['kind'] in ('grammar','naturalness')),None)
        if e:out.append({'category':g['id'],'prior_turn_id':e['turn_id'],'original':e['original'],'corrected':e['corrected'],'rule':e['rule']})
        if len(out)>=limit:break
    return out

def drill_ids(db,category):
    if category not in LABELS:raise ValueError('不明な弱点分類です')
    return [d['id'] for g in snapshot(db)['groups'] if g['id']==category for d in g['drills']]
