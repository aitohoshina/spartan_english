"""One persisted, session-specific post-conversation training flow. No API calls."""
import time
import conversation_review as review
import mission_report


def pending(app):
    value=app.s.get('post_training')
    return value if isinstance(value,dict) and value.get('sid') else None


def snapshot(app):
    p=pending(app)
    if not p:return None
    sid=p['sid']; stage=p.get('stage','instruction')
    out={'sid':sid,'stage':stage,'status':'waiting'}
    if app.pending_close or sid in app.analysis_jobs:return out
    row=app.db.execute('SELECT status,analysis_json FROM conversation_analyses WHERE session_id=?',(sid,)).fetchone()
    if row and row['status']=='complete':
        out.update(status='complete',result=review.obj(row['analysis_json']))
        # Use the entire saved analysis, not a sample or an arbitrary item limit.
        out['attempts']=[]
        for r in app.db.execute('SELECT session_id,mission_id,attempt_stage,status,credited,reason,self_turn_id,original_text,corrected_text,grammar_ok,naturalness_ok,evidence_ids,evaluation_json FROM mission_attempts WHERE session_id=? ORDER BY created_at,id',(sid,)):
            row=dict(r);ev=review.obj(row['evaluation_json']);mission_report.attach_phrases(row,app.db);row['correction_turn_ids']=ev.get('correction_turn_ids',[]);row['japanese_translation']=ev.get('japanese_translation','')
            out['attempts'].append(row)
        # Old analyses sometimes contain language failures but no saved review corrections.
        # Recover only already-saved, verifiable corrections; no reanalysis or new API call.
        a=out['result'];issues=list(a.get('analysis_issues') or []);raw=app.turns(sid)
        grouped={t['id']:t for t in app.grouped_turns(raw)}
        for row in out['attempts']:
            if row['status']!='FAIL':continue
            cat='grammar' if row['grammar_ok']==0 else 'naturalness' if row['naturalness_ok']==0 else None
            if not cat:
                if row['grammar_ok'] is None or row['naturalness_ok'] is None:
                    if any(w in row['reason'] for w in ('文法','冠詞','前置詞','語順','コロケーション','時制','不自然')):issues.append('以前の任務判定に対応する修正文を確認できていない。')
                continue
            tid=row['self_turn_id'];ids=grouped.get(tid,{}).get('group_ids',[tid]);pool=a.get(cat,[])+(a.get('grammar',[]) if cat=='naturalness' else [])
            if any(set(ids).intersection(x.get('turn_ids') or [x.get('turn_id')]) for x in pool):continue
            if row['corrected_text'] and row['corrected_text'].strip()!=row['original_text'].strip() and review.correction_quote(raw,tid,ids,row['original_text']):
                a.setdefault(cat,[]).append({'turn_id':tid,'turn_ids':ids,'original':row['original_text'],'corrected':row['corrected_text'],'reason_ja':row['reason'],'nuance_ja':row['reason'],'japanese_translation':row['japanese_translation']})
                row['correction_turn_ids']=ids
                if not row['japanese_translation']:issues.append('保存済みの任務修正文を復元した。日本語訳は未取得。')
            else:issues.append('以前の任務判定に対応する修正文が保存されていない。')
        if issues:a['analysis_issues']=list(dict.fromkeys(issues))
        for row in out['attempts']:
            row['corrected_phrase']=row.get('corrected_text') or ''
        out['mission_results']=mission_report.report(app.db,sid,raw,out['attempts'])
        for category in ('grammar','naturalness'):
            for item in a.get(category,[]):item['changes']=review.concrete_changes(item)
        out['attempts']=[{k:r[k] for k in ('mission_id','status','credited','reason','correction_turn_ids')} for r in out['attempts']]
    elif not app.db.execute("SELECT 1 FROM turns WHERE session=? AND role='SELF' LIMIT 1",(sid,)).fetchone():
        out.update(status='empty',result={},attempts=[],mission_results=mission_report.report(app.db,sid,app.turns(sid),[]))
    else:
        out['status']='error'  # interrupted or failed initial analysis; explicit retry only
    return out


def transition(app,action,sid):
    p=pending(app)
    if not p or sid!=p['sid']:raise ValueError('対象の訓練結果がありません')
    state=snapshot(app)
    if action=='retry':
        if state['status']!='error':raise ValueError('初回分析に失敗した場合のみ再試行できます')
        app.request_analysis(sid)
        return
    if state['status'] not in ('complete','empty'):raise ValueError('分析が完了していません')
    if action=='practice':
        if p['stage']!='instruction':raise ValueError('すでに反省訓練中です')
        p['stage']='practice'
    elif action=='instruction':
        if p['stage']!='practice':raise ValueError('教官の指導を表示できません')
        p['stage']='instruction'
    elif action=='finish':
        if p['stage']!='practice':raise ValueError('先に反省訓練を開始してください')
        app.s['last_post_training']={'sid':sid,'finished_at':time.time()}
        app.s.pop('post_training',None)
        app.assign_next_missions(completed_session=sid)
    else:raise ValueError('不明な操作')
