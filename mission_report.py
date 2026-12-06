"""Local, session-scoped report. Never creates attempts or calls an API."""
import json
from curriculum import BY_ID
from speech_evidence import display_quote


def ids(value):
    if isinstance(value,str):
        try:value=json.loads(value)
        except (TypeError,ValueError):return []
    return [i for i in value if type(i) is int and i in BY_ID] if isinstance(value,list) else []


def selected_ids(db,sid,turns=(),attempts=()):
    row=db.execute('SELECT hint_state_json FROM conversation_sessions WHERE id=?',(sid,)).fetchone()
    try:state=json.loads(row[0] or '{}') if row else {}
    except (ValueError,TypeError):state={}
    if not isinstance(state,dict):state={}
    all_ids=ids(state.get('selected'))+ids(state.get('assigned_missions'))
    for t in turns:all_ids+=ids(t.get('selected'))
    for a in attempts:all_ids+=ids([a.get('mission_id')])
    return list(dict.fromkeys(all_ids))


def attach_phrases(row,db=None):
    try:v=json.loads(row.get('evaluation_json') or '{}')
    except (TypeError,ValueError):v={}
    if not isinstance(v,dict):v={}
    row['actual_phrase']=display_quote(db,row) if db is not None else (row.get('raw_text') or '')
    row['corrected_phrase']=row.get('corrected_text') or ''
    row['issue']=v.get('issue') or ''
    row['correction_turn_ids']=v.get('correction_turn_ids') or row.get('correction_turn_ids') or []
    return row


def report(db,sid,turns,attempts):
    row=db.execute('SELECT hint_state_json FROM conversation_sessions WHERE id=?',(sid,)).fetchone()
    try:assigned=json.loads(row[0] or '{}').get('attempt_stages',{}) if row else {}
    except (TypeError,ValueError,AttributeError):assigned={}
    rows=[]
    for mid in selected_ids(db,sid,turns,attempts):
        group=[a for a in attempts if a.get('mission_id')==mid]
        # One result per assigned mission, not per utterance. Any earned success wins.
        earned=[a for a in group if a.get('credited')]
        failed=[a for a in group if a.get('status')=='FAIL']
        held=[a for a in group if a.get('status')=='HOLD']
        duplicate=[a for a in group if a.get('status')=='DUPLICATE' or a.get('status')=='PASS']
        if earned:status='PASS';chosen=earned[0];reason=''
        elif failed:status='FAIL';chosen=failed[-1];reason=chosen.get('reason') or '任務の条件を満たしていない。'
        elif held:status='HOLD';chosen=held[-1];reason=chosen.get('reason') or '判定に必要な証拠が不足している。'
        elif duplicate:status='DUPLICATE';chosen=duplicate[-1];reason=chosen.get('reason') or '新しい成功として計上する条件を満たしていない。'
        else:status='UNATTEMPTED';chosen={};reason='対象の発言を確認できなかった。次の会話で使え。'
        rows.append({'mission_id':mid,'phrase':BY_ID[mid]['phrase'],'objective':BY_ID[mid]['objective'],'status':status,'reason':reason,'attempt_stage':chosen.get('attempt_stage') or assigned.get(str(mid)),'actual_phrase':chosen.get('actual_phrase') or '', 'corrected_phrase':chosen.get('corrected_phrase') or chosen.get('corrected_text') or '', 'issue':chosen.get('issue',''),'correction_turn_ids':chosen.get('correction_turn_ids') or []})
    return rows
