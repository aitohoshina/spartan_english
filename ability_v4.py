"""Versioned, transcript-only rubric. Scores are derived locally, never guessed by AI."""
from statistics import mean
import re
DIMENSIONS=('accuracy','naturalness','fluency','preq','humor')
PARTS=('P','R','E','Q')
VALUES={'fail':0,'weak':.2,'limited':.4,'basic':.6,'strong':.8,'pass':1,'na':None}
POSITIVE=set(VALUES)-{'fail','na'}
ORDERS={'ordered','late','broken'}
RUBRIC_VERSION=4
WINDOW=20

def check(ok,msg):
    if not ok: raise ValueError('新能力評価: '+msg)

def text(s): return isinstance(s,str) and bool(s.strip())
def ids(v, valid, empty=False):
    return isinstance(v,list) and (empty or bool(v)) and all(type(i) is int and i in valid for i in v) and len(v)==len(set(v))
def score(values):
    v=[x for x in values if x is not None]
    return round(10*mean(v),2) if v else None

def normalize_turn_order(value, turns):
    """Canonicalize existing evidence IDs to transcript chronology only."""
    if not isinstance(value,dict) or not isinstance(value.get('ratings'),dict): return
    pos={t['id']:i for i,t in enumerate(turns)}
    def ordered(value):
        return sorted(value,key=lambda i:pos.get(i,float('inf'))) if isinstance(value,list) else value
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

def component_scores(scenes):
    return {k:score([VALUES[s['components'][k]['status']] for s in scenes]) for k in PARTS}
def scene_score(scene):
    return min(score([VALUES[scene['components'][k]['status']] for k in PARTS]),scene_cap(scene))

def scene_cap(scene):
    c=scene['components']; p=c['P']['status']; order=scene['order']
    caps=[10]
    if p=='fail':caps.append(2)
    if order=='broken':caps.append(2)
    elif order=='late':caps.append(4)
    if c['R']['status']==c['E']['status']=='fail':caps.append(4)
    if c['Q']['status']=='fail':caps.append(6)
    return min(caps)
def preq_score(scenes):
    return round(mean([scene_score(s) for s in scenes]),2) if scenes else None

def validate(value,review,turns,coverage=None):
    self_ids={t['id'] for t in turns if t['role']=='SELF'}; partner_ids={t['id'] for t in turns if t['role']=='PARTNER'}; all_ids=self_ids|partner_ids
    pos={t['id']:i for i,t in enumerate(turns)}
    turn_text={t['id']:t['text'] for t in turns}
    check(isinstance(value,dict) and set(value)=={'rubric_version','ratings'} and value['rubric_version']==RUBRIC_VERSION,'rubric_version=4 が必要')
    ratings=value['ratings'];check(isinstance(ratings,dict) and set(ratings)==set(DIMENSIONS),'5項目をすべて含めよ')
    for k,r in ratings.items():
        field='scenes' if k=='preq' else 'observations'
        check(isinstance(r,dict) and set(r)-{'score'}=={field,'reason_ja'} and text(r['reason_ja']) and isinstance(r[field],list),k+' の形式が不正')
        if k=='preq': continue
        used=set()
        for o in r[field]:
            check(isinstance(o,dict) and set(o)=={'turn_ids','status','reason_ja'},k+' の観察形式が不正')
            ti=o['turn_ids'];check(ids(ti,all_ids) and bool(set(ti)&self_ids) and ti==sorted(ti,key=pos.get),k+' のSELF根拠が不正')
            check(not (used & (set(ti)&self_ids)),k+' のSELF場面が重複');used.update(set(ti)&self_ids)
            check(isinstance(o['status'],str) and o['status'] in VALUES and o['status']!='na' and text(o['reason_ja']),k+' の観察判定が不正')
        r['score']=score([VALUES[o['status']] for o in r[field]])
    def units(k):
        return {tuple(i for i in o['turn_ids'] if i in self_ids) for o in ratings[k]['observations']}
    check(units('accuracy')==units('naturalness')==units('fluency'),'正確性・自然さ・流暢さは同じSELF発話単位を使え')
    if coverage is not None:
        required={i for g in coverage if g['status'] not in ('filler','uncertain') for i in g['turn_ids']}
        observed={i for unit in units('accuracy') for i in unit}
        check(required<=observed,'意味のある発言・失敗した断片を採点から除外するな')
    scenes=ratings['preq']['scenes'];used=set(); last=-1
    for s in scenes:
        check(isinstance(s,dict) and set(s)=={'self_turn_ids','partner_turn_ids','components','order','order_reason_ja'},'PREQ場面の形式が不正')
        si=s['self_turn_ids']; pi=s['partner_turn_ids']; check(ids(si,self_ids) and ids(pi,partner_ids,True),'PREQ話者根拠が不正')
        check(si==sorted(si,key=pos.get) and pi==sorted(pi,key=pos.get) and pos[si[0]]>last,'PREQ場面は時系列順'); last=pos[si[-1]]
        check(not used.intersection(si),'PREQ場面のSELFが重複');used.update(si)
        check(isinstance(s['order'],str) and s['order'] in ORDERS and text(s['order_reason_ja']),'PREQ構成順序が不正')
        c=s['components'];check(isinstance(c,dict) and set(c)==set(PARTS),'PREQの4要素が必要')
        for k,v in c.items():
            check(isinstance(v,dict) and set(v)=={'status','evidence_turn_ids','reason_ja'},'PREQ '+k+' の形式が不正')
            st=v['status'];check(isinstance(st,str) and st in VALUES and text(v['reason_ja']),'PREQ '+k+' の判定が不正')
            check(k!='P' or st!='na','結論Pは評価対象必須')
            ei=v['evidence_turn_ids'];check(ids(ei,set(si),True) and (st not in POSITIVE or bool(ei)),'PREQ '+k+' のSELF根拠が不正')
            check(ei==sorted(ei,key=pos.get),'PREQ根拠は時系列順')
            if k=='Q' and st in POSITIVE:
                normalized=re.sub(r'[^a-z ]','', ' '.join(turn_text[i].lower() for i in ei)).strip()
                check(normalized not in {'you know what i mean','do you know what i mean','do you understand','does that make sense','you know','right','okay','ok'},'理解確認だけではQを加点できない')
        starts=[pos[c[k]['evidence_turn_ids'][0]] for k in PARTS if c[k]['status'] in POSITIVE]
        if s['order']=='ordered': check(starts==sorted(starts),'PREQ順序が根拠発言と矛盾')
        if s['order'] in ('late','broken'): check(VALUES[c['P']['status']]<=.4,'結論が遅い・崩れている場面のPは最大4点')
    ratings['preq']['score']=preq_score(scenes)
    if not scenes:
        check(review is None,'評価場面がない場合はpreq_review=null');return
    check(isinstance(review,dict) and set(review)=={'scene_index','diagnosis_ja','parts','comparison_en','comparison_ja','next_task_ja'},'詳細講評を1場面だけ記録せよ')
    worst=min(range(len(scenes)),key=lambda i:(scene_score(scenes[i]),i))
    check(type(review['scene_index']) is int and review['scene_index']==worst,'PREQ最低得点の場面（同点なら最初）を選べ')
    check(text(review['diagnosis_ja']) and text(review['next_task_ja']),'PREQ具体的な指導が必要')
    check(isinstance(review['comparison_en'],str) and isinstance(review['comparison_ja'],str) and bool(review['comparison_en'].strip())==bool(review['comparison_ja'].strip()),'比較表現の英文・訳が不一致')
    parts=review['parts'];check(isinstance(parts,dict) and set(parts)==set(PARTS),'PREQ改善英文は4要素必須')
    for k,p in parts.items(): check(isinstance(p,dict) and set(p)=={'en','ja','explanation_ja'} and all(text(p[x]) for x in p),'PREQ '+k+' の改善英文・訳・解説が必要')

def summarize(records):
    eligible=[]
    for d in records:
        a=d.get('ability_analysis') or {}
        if d.get('schema_version')!=3 or a.get('rubric_version')!=RUBRIC_VERSION:continue
        r=a.get('ratings',{})
        if all(k in r for k in DIMENSIONS):eligible.append({k:r[k].get('score') for k in DIMENSIONS})
    def avg(vals):
        vals=[v for v in vals if v is not None];return round(mean(vals),2) if vals else None
    def cohort(rows):
        values={k:avg([r[k] for r in rows]) for k in DIMENSIONS}
        complete=[mean(r.values()) for r in rows if all(v is not None for v in r.values())]
        return {'sessions':len(rows),'scores':values,'counts':{k:sum(r[k] is not None for r in rows) for k in DIMENSIONS},'overall':avg(complete),'overall_count':len(complete)}
    current=cohort(eligible[:WINDOW]);previous=cohort(eligible[-WINDOW:] if len(eligible)>=2*WINDOW else [])
    chronological=list(reversed(eligible));trend=[]
    for i,r in enumerate(chronological):
        row=cohort(chronological[max(0,i-WINDOW+1):i+1]);trend.append({'index':i+1,'overall':row['overall'],'scores':row['scores'],'session_scores':r,'session_overall':round(mean(r.values()),2) if all(v is not None for v in r.values()) else None})
    c,p=current['overall'],previous['overall'];available=[k for k in DIMENSIONS if current['scores'][k] is not None]
    return {'rubric_version':RUBRIC_VERSION,'current':current,'previous':previous,'overall_delta':round(c-p,2) if c is not None and p is not None else None,'strongest':max(available,key=lambda k:current['scores'][k]) if available else None,'weakest':min(available,key=lambda k:current['scores'][k]) if available else None,'trend':trend}
