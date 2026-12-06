"""PR activity is a local transcript-only session. No model/API dependencies."""
PREFIX = 'pr-'


def is_pr(sid):
    return isinstance(sid, str) and sid.startswith(PREFIX)


def history(db, offset=0, limit=50):
    rows = db.execute("""SELECT s.id AS sid,s.started_at,s.ended_at,
        (SELECT COUNT(*) FROM turns t WHERE t.session=s.id) AS turn_count
        FROM conversation_sessions s WHERE s.id LIKE 'pr-%' AND s.analysis_status='pr_complete'
        ORDER BY s.started_at DESC,s.id DESC LIMIT ? OFFSET ?""", (limit+1, offset)).fetchall()
    return {'sessions': [dict(r) for r in rows[:limit]], 'more': len(rows)>limit}


def detail(db, sid):
    if not is_pr(sid) or len(sid)>100:
        raise ValueError('PR活動の会話IDが不正です')
    row = db.execute("SELECT started_at,ended_at FROM conversation_sessions WHERE id=? AND analysis_status='pr_complete'", (sid,)).fetchone()
    if row is None:
        raise ValueError('PR活動の記録がありません')
    turns = [dict(r) for r in db.execute("SELECT id,role,start,end,text FROM turns WHERE session=? ORDER BY start,id", (sid,))]
    return {'sid': sid, **dict(row), 'turns': turns,
            'text': '\n'.join(f"{t['role']}: {t['text']}" for t in turns)}


def recover(db, state):
    """Keep already persisted subtitles if the app was closed mid-PR recording."""
    active = state.get('active') or {}
    sid = active.get('id')
    if is_pr(sid):
        end = active.get('stats_at', active['start'])
        db.execute("UPDATE conversation_sessions SET ended_at=MAX(started_at,?),analysis_status='pr_complete' WHERE id=? AND analysis_status='pr_recording'", (end,sid))
        state['pr_result'] = sid
    # A stop may have been saved before the final local STT jobs finished.
    db.execute("UPDATE conversation_sessions SET analysis_status='pr_complete' WHERE id LIKE 'pr-%' AND analysis_status='pr_recording' AND ended_at IS NOT NULL")
    # In a crash before state.active was saved, recover orphaned saved turns too.
    db.execute("""UPDATE conversation_sessions SET ended_at=MAX(started_at,COALESCE((SELECT MAX(end) FROM turns WHERE session=conversation_sessions.id),started_at)),analysis_status='pr_complete' WHERE id LIKE 'pr-%' AND analysis_status='pr_recording'""")
