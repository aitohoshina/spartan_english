"""Cumulative topic-based curriculum v2. New IDs never inherit v1 passes."""
import json, random
from pathlib import Path
LEVEL_NAMES=['基本情報','基本情報＋理由','理由＋具体的な経験','経験＋変化・比較','比較＋仮定・考察']

# Each topic has concrete content slots. Levels inherit all earlier requirements.
# M1: communicate own answer. M2: ask and obtain partner answer. M3: exchange.
# No required English wording; concrete content, rather than syntax, is evaluated.

def load():
    groups=[]; categories=[]
    for line in Path(__file__).with_name('topic_curriculum.tsv').read_text(encoding='utf-8').splitlines():
        if not line.strip():continue
        if line.startswith('# '):
            categories.append({'id':f'C{len(categories)+1:02d}','name':line[2:],'theme_ids':[]});continue
        name,base,reason,event,change,hypo,axis,en1,ja1,en2,ja2=line.split('|')
        category=categories[-1]; tid=f'{category["id"]}-T{len(category["theme_ids"])+1:02d}'
        category['theme_ids'].append(tid)
        group={'id':tid,'name':name,'category_id':category['id'],'category':category['name'],'levels':[], 'references':[[en1,ja1],[en2,ja2]]}
        slots=[base,reason,event,change,hypo]
        exchange=[
            f'「{axis}」について相手の答えを聞き、自分の答えも伝え、共通点または違いを一つ述べよ。',
            f'「{axis}」について互いの答えを交換し、共通点または違い一つと、その理由を自分の言葉で伝えよ。',
            f'相手が語った「{event}」の内容から一つ選び、自分の具体的な経験と関連づけて、共通点または違いとその理由を伝えよ。',
            f'「{change}」について互いの話を比較し、具体的な経験を根拠に共通点または違い一つとその理由を伝えよ。',
            f'「{hypo}」について互いの答えを比較し、相手の理由を踏まえ、自分の経験に基づく提案または別の考え方を理由付きで伝えよ。'
        ]
        titles=[('基本情報を伝える','相手の基本情報を聞く','お互いの答えを比べる'),('理由まで伝える','相手の理由を聞き出す','理由を交えて比較する'),('経験を交えて伝える','相手の具体的な経験を聞く','経験を関連づけて話す'),('経験と変化を説明する','相手の変化を聞く','経験と変化を比較する'),('仮定まで含めて説明する','相手の仮定への考えを聞く','相手の考えを踏まえて提案する')]
        for level in range(1,6):
            sid=f'{tid}-L{level}'; content='／'.join(f'{i+1}. {s}' for i,s in enumerate(slots[:level]));
            criteria=[f'次の内容をすべて自分について伝えよ：{content}。',f'次の内容をすべて相手に聞き、具体的な回答を得よ：{content}。',exchange[level-1]]
            missions=[{'id':f'{sid}-M{i+1}','target':titles[level-1][i],'criteria':criteria[i],'level':level,'theme_mission':True,'partner_required':i>0,'curriculum_version':2} for i in range(3)]
            group['levels'].append({'id':sid,'theme':name,'category':category['name'],'category_id':category['id'],'level':level,'objective':LEVEL_NAMES[level-1],'missions':missions})
        groups.append(group)
    assert len(categories)==20 and all(len(c['theme_ids'])==5 for c in categories)
    assert len(groups)==100 and all(len(g['levels'])==5 for g in groups)
    return groups,categories
THEMES,CATEGORIES=load(); SETS={s['id']:s for g in THEMES for s in g['levels']}; IDS={m['id'] for s in SETS.values() for m in s['missions']}

def collection(db):
    states={i:'untried' for i in IDS};pending=set()
    for r in db.execute('''SELECT s.hint_state_json,s.analysis_status,s.ended_at,(SELECT COUNT(*) FROM turns t WHERE t.session=s.id AND t.role='SELF') self_count,a.body FROM conversation_sessions s LEFT JOIN learning_active x ON s.id=x.session_id LEFT JOIN learning_analyses a ON x.analysis_id=a.id WHERE s.id LIKE 'chat-%' '''):
        meta=json.loads(r['hint_state_json'] or '{}')
        if meta.get('learning_dismissed') or not meta.get('theme_set_id'):continue
        if r['body']:
            for m in json.loads(r['body']).get('mission_results',[]):
                mid=m['mission_id']
                if mid in states and states[mid]!='pass':states[mid]='pass' if m['status']=='pass' else 'fail'
        elif r['ended_at'] is not None and r['analysis_status'] not in ('manual_recording','running') and not r['self_count']:
            for m in meta.get('learning_targets',[]):
                if m['id'] in states and states[m['id']]!='pass':states[m['id']]='fail'
        else:
            pending.update(m['id'] for m in meta.get('learning_targets',[]) if m['id'] in states)
    return {'themes':THEMES,'categories':CATEGORIES,'states':states,'pending':sorted(pending),'curriculum_version':2}

def random_set(db):
    states=collection(db)['states']; candidates=[]
    for g in THEMES:
        incomplete=[s for s in g['levels'] if any(states[m['id']]!='pass' for m in s['missions'])]
        if incomplete:candidates.append(incomplete[0])
    return random.choice(candidates or list(SETS.values()))

def assignment(db,set_id=None):
    # Old explicit IDs remain available for historical compatibility only.
    if set_id is None or (isinstance(set_id,str) and set_id.startswith("R")):
        import roadmap
        return roadmap.assignment(db,set_id)
    if set_id is not None and (not isinstance(set_id,str) or set_id not in SETS):raise ValueError('テーマ・レベルの選択が不正です')
    s=SETS[set_id] if set_id else random_set(db)
    return {'learning_topic':s['theme'],'theme_set_id':s['id'],'learning_targets':s['missions']}
