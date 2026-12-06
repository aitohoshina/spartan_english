"""Offline preview/repair of confirmed post-depth PASS records with unspoken evidence.
Stop app, back up DB, inspect full transcript, then explicitly select invalid IDs.
No API, no deletion, no automatic changes to historic data on startup.
"""
import argparse,json,sqlite3
from pathlib import Path
from speech_evidence import excerpt,recorded
import mastery_rules as rules


def matches(db):
    cutoff,_=rules.depth_baseline(db,0);out={}
    for raw in db.execute("SELECT * FROM mission_attempts WHERE status='PASS' AND id>? ORDER BY id",(cutoff,)):
        row=dict(raw)
        try:v=json.loads(row['evaluation_json'] or '{}')
        except (ValueError,TypeError):continue
        if not isinstance(v,dict) or not v.get('depth_rule'):continue
        quote=v.get('actual_phrase') or v.get('successful_phrase') or row.get('original_text')
        source=recorded(db,row)
        if quote and source and not excerpt(source,quote):out[row['id']]=(row,v,source,quote)
    return out


def repair(db,attempt_ids):
    candidates=matches(db)
    if not attempt_ids or any(i not in candidates for i in attempt_ids):raise ValueError('対象の発話証拠を確認できません。変更なし。')
    mids=set()
    with db:
        for i in dict.fromkeys(attempt_ids):
            row,old,source,quote=candidates[i];mid=row['mission_id'];mids.add(mid)
            v=dict(old,status='HOLD',actual_phrase=source,original_text=source,reason_ja='実際の発話に合格証拠がない。',repair_previous_evaluation=old)
            v.pop('successful_phrase',None)
            db.execute('UPDATE mission_attempts SET status=?,credited=0,original_text=?,reason=?,evaluation_json=? WHERE id=?',('HOLD',source,v['reason_ja'],json.dumps(v,ensure_ascii=False),i))
            db.execute("UPDATE judgments SET status='HOLD',reason=?,ord='' WHERE session=? AND mission=? AND self_id=? AND status='PASS'",(v['reason_ja'],row['session_id'],mid,row['self_turn_id']))
        for mid in mids:rules.rebuild(db,mid)
    return len(set(attempt_ids))


def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('db',type=Path);p.add_argument('--apply',action='store_true');p.add_argument('--attempt-id',type=int,action='append',default=[]);args=p.parse_args()
    if not args.db.is_file():p.error('既存DBを指定してください')
    db=sqlite3.connect(args.db);db.row_factory=sqlite3.Row
    try:
        if args.apply:print(f'{repair(db,args.attempt_id)}件を訂正しました。')
        else:
            for i,(r,_,source,quote) in matches(db).items():
                print(f"attempt={i} mission={r['mission_id']} session={r['session_id']} Lv.{r['attempt_stage']}\nAIの記録: {quote}\n元の証拠: {source}")
                for t in db.execute('SELECT role,text FROM turns WHERE session=? ORDER BY start,id',(r['session_id'],)):print(f"  {t['role']}: {t['text']}")
            print('プレビューのみ。全文にも正当な合格根拠がないことを確認したIDのみ --apply --attempt-id ID で訂正。')
    finally:db.close()
if __name__=='__main__':main()
