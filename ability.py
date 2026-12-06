"""Rubric v2: deterministic scoring of structured transcript observations."""
from statistics import mean

DIMENSIONS = ('question_skill','grammar_accuracy','expression_range','reaction_skill','conversation_depth','opinion_expression','explanation_skill')
RUBRIC_VERSION = 2
WINDOW = 20
CRITERIA = {
    'question_skill': ('natural','clear','contextual','varied','initiative'),
    'expression_range': ('specific','structures','collocations','variety','paraphrase'),
    'reaction_skill': ('understanding','specific','empathy','variety','connection'),
    'conversation_depth': ('continuation','reasons','examples','related_experience','perspectives'),
    'opinion_expression': ('opinion','reason','example','logic','other_view'),
    'explanation_skill': ('main_point','background','sequence','details','adaptation'),
}
CAPS = {'question_skill': {'none':10,'routine_only':4}, 'expression_range': {'none':10,'basic_only':4}, 'reaction_skill': {'none':10,'backchannels_only':2}, 'conversation_depth': {'none':10,'interview_only':2}, 'opinion_expression': {'none':10,'no_opinion':0,'no_reason':2}, 'explanation_skill': {'none':10,'no_explanation':0,'facts_only':2}}
FIELDS = {'score','reason_ja','evidence_turn_ids','strengths_ja','improvements_ja','improved_en','breakdown'}

def check(ok, msg):
    if not ok: raise ValueError('能力分析: '+msg)

def ids_ok(ids, valid):
    return isinstance(ids,list) and all(type(i) is int and i in valid for i in ids) and len(ids)==len(set(ids))

def nonempty(s): return isinstance(s,str) and bool(s.strip())

def condition_points(success, opportunities):
    return 2 if success>=2 and success*5>=opportunities*4 else int(success>0)

def grammar_points(correct, total, complexity):
    if total==0: return 0
    thresholds=((100,10),(95,9),(90,8),(85,7),(80,6),(75,5),(70,4),(60,3),(50,2),(0,1))
    raw=next(p for threshold,p in thresholds if correct*100>=threshold*total)
    quantity=3 if total<5 else 5 if total<10 else 7 if total<15 else 9 if total<20 else 10
    return min(raw,quantity,{'simple':6,'intermediate':7,'varied':10}[complexity])

def normalize_duplicate_opportunities(value):
    """Remove exact repeated rubric scenes before the strict score check.

    A repeated scene is never an additional opportunity or success.  This is
    deliberately narrow: only the same set of turn IDs within the same
    criterion is coalesced; overlapping but distinct evidence still reaches
    the strict validator below.
    """
    if not isinstance(value,dict) or not isinstance(value.get('ratings'),dict): return
    for name in DIMENSIONS:
        if name=='grammar_accuracy': continue
        rating=value['ratings'].get(name)
        breakdown=rating.get('breakdown') if isinstance(rating,dict) else None
        criteria=breakdown.get('criteria') if isinstance(breakdown,dict) else None
        if not isinstance(criteria,dict): continue
        changed=False
        for criterion in criteria.values():
            events=criterion.get('opportunities') if isinstance(criterion,dict) else None
            if not isinstance(events,list): continue
            unique=[];seen=set()
            for event in events:
                ids=event.get('turn_ids') if isinstance(event,dict) else None
                signature=frozenset(ids) if isinstance(ids,list) and all(type(i) is int for i in ids) else None
                if signature is not None and signature in seen:
                    changed=True
                    continue
                if signature is not None: seen.add(signature)
                unique.append(event)
            if len(unique)!=len(events):
                criterion['opportunities']=unique
                criterion['points']=condition_points(sum(event.get('achieved') is True for event in unique),len(unique))
        if changed:
            cap=breakdown.get('cap')
            if cap in CAPS[name]:
                rating['score']=min(sum(criterion.get('points',0) for criterion in criteria.values()),CAPS[name][cap])

def validate_ability(value, self_ids, turn_map=None):
    check(isinstance(value,dict) and set(value)=={'rubric_version','ratings'},'形式が不正')
    check(type(value['rubric_version']) is int and value['rubric_version']==RUBRIC_VERSION,'旧採点基準は取り込めません。新しい指示書を使用せよ')
    ratings=value['ratings'];check(isinstance(ratings,dict) and set(ratings)==set(DIMENSIONS),'7項目すべてを含めよ')
    for name in DIMENSIONS:
        r=ratings[name];check(isinstance(r,dict) and set(r)==FIELDS,name+' の形式が不正')
        s=r['score'];ids=r['evidence_turn_ids'];b=r['breakdown']
        check(type(s) is int and 0<=s<=10,name+' の点数は0〜10の整数')
        check(ids_ok(ids,self_ids),name+' の根拠IDが不正')
        check(nonempty(r['reason_ja']),name+' の理由が必要')
        for field in ('strengths_ja','improvements_ja','improved_en'):
            check(isinstance(r[field],list) and all(nonempty(t) for t in r[field]),name+' の '+field+' が不正')
        if s==0:check(bool(r['improvements_ja']),name+' の0点には具体的な次回指導が必要')
        check(isinstance(b,dict),name+' の採点内訳が必要')
        used=set()
        if name=='grammar_accuracy':
            check(set(b)=={'clauses','complexity','complexity_turn_ids','complexity_reason_ja'},name+' の内訳形式が不正')
            clauses=b['clauses'];complexity=b['complexity'];cids=b['complexity_turn_ids']
            check(isinstance(clauses,list) and complexity in ('simple','intermediate','varied'),name+' の節または複雑性が不正')
            check(ids_ok(cids,self_ids) and nonempty(b['complexity_reason_ja']),name+' の複雑性根拠が不正')
            check(complexity=='simple' or bool(cids),name+' の複雑性の根拠が必要')
            seen=set();correct=0
            for clause in clauses:
                check(isinstance(clause,dict) and set(clause)=={'turn_ids','original','correct'},name+' の節形式が不正')
                ci=clause['turn_ids'];original=clause['original'];ok=clause['correct']
                check(ids_ok(ci,self_ids) and bool(ci) and nonempty(original) and type(ok) is bool,name+' の節データが不正')
                check(turn_map is None or original in ' '.join(turn_map[i] for i in ci),name+' の節原文が存在しない')
                sig=(tuple(ci),original);check(sig not in seen,name+' の節が重複');seen.add(sig);used.update(ci);correct+=ok
            check(set(cids)<=used,name+' の複雑性根拠は評価対象節に含めよ')
            expected=grammar_points(correct,len(clauses),complexity)
        else:
            check(set(b)=={'criteria','cap','cap_reason_ja'},name+' の内訳形式が不正')
            cap=b['cap'];cs=b['criteria']
            check(isinstance(cap,str) and cap in CAPS[name] and nonempty(b['cap_reason_ja']),name+' の上限理由が不正')
            check(isinstance(cs,dict) and set(cs)==set(CRITERIA[name]),name+' の5条件が不足')
            raw=0
            for key,c in cs.items():
                check(isinstance(c,dict) and set(c)=={'points','opportunities','reason_ja'},name+'/'+key+' の内訳が不正')
                check(nonempty(c['reason_ja']) and isinstance(c['opportunities'],list),name+'/'+key+' の理由・機会が不正')
                seen=set();success=0;success_ids=set()
                for event in c['opportunities']:
                    check(isinstance(event,dict) and set(event)=={'turn_ids','achieved','reason_ja'},name+'/'+key+' の場面形式が不正')
                    ei=event['turn_ids'];ok=event['achieved'];valid=set(turn_map) if turn_map is not None else self_ids
                    check(ids_ok(ei,valid) and bool(ei) and type(ok) is bool and nonempty(event['reason_ja']),name+'/'+key+' の場面根拠が不正')
                    check(not ok or bool(set(ei)&self_ids),name+'/'+key+' の成功はSELF根拠が必要')
                    sig=frozenset(ei);check(sig not in seen,name+'/'+key+' の場面が重複');seen.add(sig)
                    if ok:
                        actual=set(ei)&self_ids
                        check(not actual&success_ids,name+'/'+key+' の同一SELF発言を複数成功に数えるな')
                        success_ids.update(actual);used.update(actual);success+=1
                points=condition_points(success,len(c['opportunities']))
                check(type(c['points']) is int and c['points']==points,name+'/'+key+' の条件得点が計算と不一致')
                raw+=points
            # Opinion must have an explicit opinion and reason to exceed its caps.
            if name=='opinion_expression':
                implied='no_opinion' if not cs['opinion']['points'] else 'no_reason' if not cs['reason']['points'] else 'none'
                check(cap==implied,name+' の上限と条件が矛盾')
            expected=min(raw,CAPS[name][cap])
        check(used<=set(ids),name+' の成功・節の根拠が評価根拠に含まれていない')
        if s>0:check(bool(ids),name+' の得点にはSELF根拠が必要')
        check(s==expected,name+f' の点数が固定基準と不一致（正しい計算値 {expected}）')

def summarize(records):
    """Newest first. Ignore legacy scores without deleting conversation/review data."""
    eligible=[]
    for d in records:
        a=d.get('ability_analysis') if d.get('schema_version')==2 else None
        if a and a.get('rubric_version')==RUBRIC_VERSION:
            ratings=a.get('ratings',{})
            if all(type(ratings.get(k,{}).get('score')) is int and 0<=ratings[k]['score']<=10 for k in DIMENSIONS):eligible.append(ratings)
    def cohort(rows):
        values={k:round(mean(r[k]['score'] for r in rows),2) if rows else None for k in DIMENSIONS}
        return {'sessions':len(rows),'scores':values,'counts':dict.fromkeys(DIMENSIONS,len(rows)),'overall':round(mean(values.values()),2) if rows else None}
    current=cohort(eligible[:WINDOW]);previous=cohort(eligible[-WINDOW:] if len(eligible)>=2*WINDOW else [])
    chronological=list(reversed(eligible));trend=[]
    for i,r in enumerate(chronological):
        row=cohort(chronological[max(0,i-WINDOW+1):i+1]);trend.append({'index':i+1,'overall':row['overall'],'scores':row['scores'],'session_overall':round(mean(r[k]['score'] for k in DIMENSIONS),2)})
    return {'rubric_version':RUBRIC_VERSION,'current':current,'previous':previous,'overall_delta':round(current['overall']-previous['overall'],2) if previous['sessions'] else None,'strongest':max(DIMENSIONS,key=lambda k:current['scores'][k]) if eligible else None,'weakest':min(DIMENSIONS,key=lambda k:current['scores'][k]) if eligible else None,'trend':trend}
