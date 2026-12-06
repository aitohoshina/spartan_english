"""Sequential self-expression curriculum. Independent IDs and derived progress."""
import json
from pathlib import Path

VERSION = 3

def load():
    stages=[]
    for line in Path(__file__).with_name('roadmap.tsv').read_text(encoding='utf-8').splitlines():
        if not line.strip(): continue
        if line.startswith('# '):
            name,objective=line[2:].split('|'); n=len(stages)+1
            stages.append(dict(id=f'R{n:02}',name=name,objective=objective,levels=[]));continue
        stage=stages[-1]; n=len(stages); order=len(stage['levels'])+1
        exam=line.startswith('!'); parts=line.lstrip('!').split('|'); target,criteria=parts[:2]
        sid=f'R{n:02}-M{order:02}'
        m=dict(id=sid,target=target,criteria=criteria,level=n,theme_mission=True,curriculum_version=VERSION,roadmap=True,exam=exam,required_passes=1 if exam else 3,partner_required=exam or target in ('聞き返して答える','自分の話から相手につなぐ','相手の話に自分の経験をつなぐ','質問に答えて話を広げる'))
        if not exam:
            m['questions']=parts[2].split(' / ')
            m['references']=[p.split('~',1) for p in parts[3].split(' / ')]
            assert len(m['references'])==3 and all(len(p)==2 for p in m['references'])
        stage['levels'].append(dict(id=sid,theme=target,category=stage['name'],objective=stage['objective'],level=n,missions=[m]))
    assert len(stages)==10 and all(s['levels'][-1]['missions'][0]['exam'] for s in stages)
    return stages

STAGES=load()
SETS={s['id']:s for g in STAGES for s in g['levels']}
MISSIONS={i:s['missions'][0] for i,s in SETS.items()}

def collection(db):
    successes={i:set() for i in SETS}; failures=set(); pending=set()
    for r in db.execute('''SELECT s.id,s.hint_state_json,s.analysis_status,s.ended_at,a.body,
        EXISTS(SELECT 1 FROM turns t WHERE t.session=s.id AND t.role='SELF') AS has_self
        FROM conversation_sessions s LEFT JOIN learning_active x ON s.id=x.session_id
        LEFT JOIN learning_analyses a ON x.analysis_id=a.id WHERE s.id LIKE 'chat-%' '''):
        meta=json.loads(r['hint_state_json'] or '{}'); mid=meta.get('theme_set_id')
        if mid not in SETS or meta.get('learning_dismissed'):continue
        if r['body']:
            for m in json.loads(r['body']).get('mission_results',[]):
                if m['mission_id']!=mid:continue
                if m['status']=='pass':successes[mid].add(r['id'])
                elif m['status']=='fail':failures.add(mid)
        elif r['ended_at'] is None or r['analysis_status'] in ('manual_recording','running') or r['has_self']:
            pending.add(mid)
    counts={i:min(len(successes[i]),MISSIONS[i]['required_passes']) for i in SETS}
    states={i:'pass' if counts[i]>=MISSIONS[i]['required_passes'] else 'fail' if i in failures and not counts[i] else 'untried' for i in SETS}
    current=next((i for i in SETS if states[i]!='pass'),None)
    unlocked=list(SETS) if current is None else list(SETS)[:list(SETS).index(current)+1]
    return dict(themes=STAGES,states=states,counts=counts,pending=sorted(pending),current=current,unlocked=unlocked,curriculum_version=VERSION)

def assignment(db,set_id=None):
    c=collection(db); selected=set_id or c['current']
    if selected is None:return {'learning_topic':'自由会話（ロードマップ修了）','learning_targets':[]}
    if not isinstance(selected,str) or selected not in SETS or selected not in c['unlocked']:
        raise ValueError('未解放の任務です。現在の任務を攻略してください。')
    s=SETS[selected]
    # Keep session snapshots immutable; example phrases are UI-only, not part of the AI task.
    m={k:v for k,v in MISSIONS[selected].items() if k not in ('questions','references')}
    return {'learning_topic':s['theme'],'theme_set_id':selected,'learning_targets':[m]}
