"""Calendar-based conversation statistics, never an eligibility condition."""
from datetime import datetime, date, timedelta
import math
import time


def day_at(ts):
    return datetime.fromtimestamp(ts).date()


def add_interval(days, start, end):
    """Allocate actual elapsed seconds to local calendar days, including midnight."""
    while start < end:
        d = day_at(start)
        boundary = datetime.combine(d + timedelta(days=1), datetime.min.time()).timestamp()
        stop = min(end, boundary)
        key = d.isoformat()
        days[key] = days.get(key, 0.0) + stop - start
        start = stop


def initialize(db, state, now=None):
    if 'training_calendar' in state:
        return
    now = time.time() if now is None else now
    days = {}
    # Completed V2 sessions have reliable start/end timestamps. For older
    # sessions lacking boundaries use the observed transcript span, a lower bound.
    spans = {r[0]: (r[1], r[2]) for r in db.execute(
        "SELECT session,MIN(start),MAX(end) FROM turns WHERE (session LIKE 'chat-%' OR session LIKE 'pr-%') GROUP BY session")}
    for sid, start, end, legacy in db.execute(
        "SELECT id,started_at,ended_at,legacy FROM conversation_sessions WHERE id LIKE 'chat-%' OR id LIKE 'pr-%'"):
        if not legacy and start is not None and end is not None and end > start:
            spans[sid] = (start, end)
    intervals = sorted((max(0., float(a)), min(now, float(b))) for a,b in spans.values()
                       if a is not None and b is not None and 0 < a < b and math.isfinite(a) and math.isfinite(b))
    # Union intervals, not a sum of overlapping recordings.
    merged = []
    for a,b in intervals:
        if b <= a: continue
        if merged and a <= merged[-1][1]: merged[-1][1] = max(merged[-1][1], b)
        else: merged.append([a,b])
    for a,b in merged: add_interval(days,a,b)
    old = sum(float(x) for x in state.get('seconds',[]) if isinstance(x,(int,float)) and math.isfinite(x) and x>=0)
    first = day_at(merged[0][0]) if merged else day_at(now)
    state['training_calendar'] = {'first_date':first.isoformat(),'daily_seconds':days,
                                  'undated_seconds':max(0.,old-sum(days.values()))}


def checkpoint(state, now):
    active = state.get('active')
    if not active: return
    # Persist a per-session cursor along with totals. On restart active is reset,
    # so closed-app time cannot be charged to a session.
    last = active.get('stats_at', active['start'])
    if now <= last: return
    calendar = state['training_calendar']
    add_interval(calendar['daily_seconds'], last, now)
    active['stats_at'] = now


def rollback(state, active):
    """Remove only the interval already credited to a canceled recording."""
    credited = {}
    add_interval(credited, active.get('stats_start', active['start']),
                 active.get('stats_at', active['start']))
    days = state['training_calendar']['daily_seconds']
    for day, seconds in credited.items():
        remaining = max(0.0, days.get(day, 0.0) - seconds)
        if remaining > 1e-6: days[day] = remaining
        else: days.pop(day, None)


def stats(state, now):
    calendar = state['training_calendar']
    today = day_at(now)
    first = date.fromisoformat(calendar['first_date'])
    days = calendar['daily_seconds']
    return {'day':max(1,(today-first).days+1),
            'today_seconds':days.get(today.isoformat(),0.0),
            'total_seconds':calendar['undated_seconds']+sum(days.values()),
            'date':today.isoformat(),
            'recent_days':[{'date':(today-timedelta(days=i)).isoformat(),
                            'seconds':days.get((today-timedelta(days=i)).isoformat(),0.0)}
                           for i in range(6,-1,-1)]}
