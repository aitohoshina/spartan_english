"""One-time local repair for the two user-reported #005 Lv.2 false passes.

Run with the app stopped, after a SQLite backup. No API calls. Preview only
unless explicit attempt IDs and --apply are provided. Not a runtime filter.
"""
import argparse
import json
import sqlite3
from pathlib import Path
import mastery_rules as rules

CASES={
    'But how long have you been working in your job?':('SKIP','objective',''),
    "I admire you. Actually, I'm working on my pronunciation.":('FAIL','reason',"I'm working on my pronunciation because [your reason]."),
}

def matches(db):
    cutoff,_=rules.depth_baseline(db,5)
    out={}
    for r in db.execute("SELECT * FROM mission_attempts WHERE mission_id=5 AND attempt_stage=2 AND status='PASS' AND id>?",(cutoff,)):
        row=dict(r);v=json.loads(row['evaluation_json'] or '{}')
        if not isinstance(v,dict) or not v.get('depth_rule'):continue
        actual=' '.join(str(v.get('actual_phrase') or v.get('successful_phrase') or row.get('original_text') or '').split())
        if actual not in CASES:continue
        out[row['id']] = (row,v,actual)
    return out

def preview(db):
    for aid,(row,_,actual) in matches(db).items():
        print(f"attempt={aid} session={row['session_id']} credited={row['credited']}  {actual}")
        # Show all available actual evidence and session context for the one-off repair.
        for t in db.execute('SELECT id,role,text FROM turns WHERE session=? ORDER BY start,id',(row['session_id'],)):
            print(f"  {t['id']} {t['role']}: {t['text']}")
        print()

def repair(db,attempt_ids):
    candidates=matches(db)
    if not attempt_ids or any(a not in candidates for a in attempt_ids):raise ValueError('修正対象のIDが報告済みの2発言と一致しない。変更なし。')
    with db:
        for aid in dict.fromkeys(attempt_ids):
            row,old,actual=candidates[aid];status,issue,corrected=CASES[actual]
            reason='理由が述べられていない。' if status=='FAIL' else '指定表現の使用なし。'
            v=dict(old,status=status,issue=issue,actual_phrase=actual,original_text=actual,corrected_text=corrected,objective_ok=False,reason_ja=reason,repair_previous_evaluation=old)
            v.pop('successful_phrase',None)
            db.execute('UPDATE mission_attempts SET status=?,credited=0,objective_ok=0,corrected_text=?,reason=?,training_instruction=?,evaluation_json=? WHERE id=?',(status,corrected,reason,'',json.dumps(v,ensure_ascii=False),aid))
            db.execute('UPDATE judgments SET status=?,reason=?,ord=? WHERE session=? AND mission=5 AND self_id=? AND status=\'PASS\'',(status,reason,'',row['session_id'],row['self_turn_id']))
        rules.rebuild(db,5)
    return len(set(attempt_ids))

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('db',type=Path);p.add_argument('--apply',action='store_true');p.add_argument('--attempt-id',type=int,action='append',default=[]);a=p.parse_args()
    if not a.db.is_file():p.error('既存DBを指定してください')
    db=sqlite3.connect(str(a.db));db.row_factory=sqlite3.Row
    try:
        if a.apply:
            print(f'{repair(db,a.attempt_id)}件を訂正しました。発話・他の任務は保存されています。')
        else:
            preview(db);print('プレビューのみ。全文に合格の根拠がないことを確認したIDだけ --apply --attempt-id ID で訂正する。')
    finally:db.close()
if __name__=='__main__':main()
