"""Recorded speech is the sole source of mission quotations (no API)."""
import json
import re


def excerpt(text, claimed):
    """Return a verbatim span, tolerating casing/punctuation, never changed words."""
    if not isinstance(claimed,str) or not claimed.strip():return ''
    # Retain contractions as single tokens, so 'not' cannot disappear.
    pattern=r"[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*"
    tokens=list(re.finditer(pattern,text or ''))
    def key(w):return w.lower().replace('’',"'")
    words=[key(m.group()) for m in re.finditer(pattern,claimed)]
    actual=[key(m.group()) for m in tokens]
    if not words:return ''
    for i in range(len(actual)-len(words)+1):
        if actual[i:i+len(words)]!=words:continue
        a=tokens[i].start();b=tokens[i+len(words)-1].end()
        # Include punctuation only if it actually appears in the recording.
        if claimed.rstrip()[-1] in '.?!,;:…':
            while b<len(text) and text[b] in '.?!,;:…':b+=1
        return text[a:b]
    return ''


def recorded(db,row):
    """Reconstruct an attempt's recorded evidence, not its model-authored fields."""
    try: ids=json.loads(row.get('evidence_ids') or '[]')
    except (TypeError,ValueError):ids=[]
    if not isinstance(ids,list):ids=[]
    ids=set(i for i in ids if type(i) is int)
    if type(row.get('self_turn_id')) is int:ids.add(row['self_turn_id'])
    if not ids:return ''
    sql=','.join('?' for _ in ids)
    return ' '.join(t[0] for t in db.execute(f"SELECT text FROM turns WHERE session=? AND role='SELF' AND id IN ({sql}) ORDER BY start,id",(row.get('session_id'),*sorted(ids))))


def display_quote(db,row):
    raw=recorded(db,row)
    if not raw:return ''
    return excerpt(raw,row.get('original_text')) or raw
