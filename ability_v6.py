"""Rubric v6: four-axis transcript assessment; no PREQ."""
from statistics import mean
import re

DIMENSIONS=('accuracy','naturalness','fluency','interaction')
VALUES={'fail':0,'weak':.2,'limited':.4,'basic':.6,'strong':.8,'pass':1,'na':None}
RUBRIC_VERSION=6
WINDOW=20

def check(ok,msg):
    if not ok: raise ValueError('対話力評価: '+msg)

def text(s): return isinstance(s,str) and bool(s.strip())
def ids(v, valid, empty=False):
    return isinstance(v,list) and (empty or bool(v)) and all(type(i) is int and i in valid for i in v) and len(v)==len(set(v))
def score(values):
    v=[x for x in values if x is not None]
    return round(10*mean(v),2) if v else None

def normalize_turn_order(value, turns):
    """Canonicalize supplied evidence ordering without altering its content."""
    if not isinstance(value,dict) or not isinstance(value.get('ratings'),dict): return
    pos={t['id']:i for i,t in enumerate(turns)}
    def ordered(value): return sorted(value,key=lambda i:pos.get(i,float('inf'))) if isinstance(value,list) else value
    for name,rating in value['ratings'].items():
        if not isinstance(rating,dict): continue
        if name=='preq':
            for scene in rating.get('scenes',[]):
                if isinstance(scene,dict):
                    scene['self_turn_ids']=ordered(scene.get('self_turn_ids'))
                    scene['partner_turn_ids']=ordered(scene.get('partner_turn_ids'))
                    for component in (scene.get('components') or {}).values():
                        if isinstance(component,dict): component['evidence_turn_ids']=ordered(component.get('evidence_turn_ids'))
        else:
            for observation in rating.get('observations',[]):
                if isinstance(observation,dict): observation['turn_ids']=ordered(observation.get('turn_ids'))

def validate(value,turns,coverage=None):
    self_ids={t['id'] for t in turns if t['role']=='SELF'};partner_ids={t['id'] for t in turns if t['role']=='PARTNER'};all_ids=self_ids|partner_ids
    pos={t['id']:i for i,t in enumerate(turns)};turn_text={t['id']:t['text'] for t in turns}
    check(isinstance(value,dict) and set(value)=={'rubric_version','ratings'} and value['rubric_version']==RUBRIC_VERSION,'rubric_version=6 が必要')
    ratings=value['ratings'];check(isinstance(ratings,dict) and set(ratings)==set(DIMENSIONS),'正確性・自然さ・流暢さ・対話力の4項目が必要')
    for k,r in ratings.items():
        field='observations'
        check(isinstance(r,dict) and set(r)-{'score'}=={field,'reason_ja'} and text(r['reason_ja']) and isinstance(r[field],list),k+' の形式が不正')
        used=set()
        for o in r[field]:
            check(isinstance(o,dict) and set(o)=={'turn_ids','status','reason_ja'},k+' の観察形式が不正')
            ti=o['turn_ids'];check(ids(ti,all_ids) and bool(set(ti)&self_ids) and ti==sorted(ti,key=pos.get),k+' のSELF根拠が不正')
            check(not (used & (set(ti)&self_ids)),k+' のSELF場面が重複');used.update(set(ti)&self_ids)
            check(isinstance(o['status'],str) and o['status'] in VALUES and o['status']!='na' and text(o['reason_ja']),k+' の観察判定が不正')
        r['score']=score([VALUES[o['status']] for o in r[field]])
    def units(k): return {tuple(i for i in o['turn_ids'] if i in self_ids) for o in ratings[k]['observations']}
    check(units('accuracy')==units('naturalness')==units('fluency'),'正確性・自然さ・流暢さは同じSELF発話単位を使え')
    if coverage is not None:
        required={i for g in coverage if g['status'] not in ('filler','uncertain') for i in g['turn_ids']}
        observed={i for unit in units('accuracy') for i in unit}
        check(required<=observed,'意味のある発言・失敗した断片を採点から除外するな')
def summarize(records):
    eligible=[]
    for d in records:
        a=d.get('ability_analysis') or {};r=a.get('ratings',{})
        if d.get('schema_version')==3 and a.get('rubric_version') in (5,RUBRIC_VERSION) and all(k in r for k in DIMENSIONS):eligible.append({k:r[k].get('score') for k in DIMENSIONS})
    def avg(vals):
        vals=[v for v in vals if v is not None];return round(mean(vals),2) if vals else None
    def cohort(rows):
        values={k:avg([r[k] for r in rows]) for k in DIMENSIONS};complete=[mean(r.values()) for r in rows if all(v is not None for v in r.values())]
        return {'sessions':len(rows),'scores':values,'counts':{k:sum(r[k] is not None for r in rows) for k in DIMENSIONS},'overall':avg(complete),'overall_count':len(complete)}
    current=cohort(eligible[:WINDOW]);previous=cohort(eligible[-WINDOW:] if len(eligible)>=2*WINDOW else [])
    chronological=list(reversed(eligible));trend=[]
    for i,r in enumerate(chronological):
        row=cohort(chronological[max(0,i-WINDOW+1):i+1]);trend.append({'index':i+1,'overall':row['overall'],'scores':row['scores'],'session_scores':r,'session_overall':round(mean(r.values()),2) if all(v is not None for v in r.values()) else None})
    c,p=current['overall'],previous['overall'];available=[k for k in DIMENSIONS if current['scores'][k] is not None]
    return {'rubric_version':RUBRIC_VERSION,'current':current,'previous':previous,'overall_delta':round(c-p,2) if c is not None and p is not None else None,'strongest':max(available,key=lambda k:current['scores'][k]) if available else None,'weakest':min(available,key=lambda k:current['scores'][k]) if available else None,'trend':trend}
