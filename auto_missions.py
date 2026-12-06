"""Curated, deterministic missions; no API calls or manual target setup."""
import json

# A complete example is a hint, not a required verbatim answer.
BANK = [
('I can relate to that.', '共感した理由を自分の経験と結びつけて伝えろ。', 'I can relate to that. I get nervous when I speak English, too.'),
('What got you into …?', '相手の趣味や仕事に興味を持ったきっかけを聞け。', 'What got you into cooking?'),
('I have a hard time …ing.', '自分が苦労していることを具体的に伝えろ。', 'I have a hard time expressing my thoughts in English.'),
('Have you always been …?', '相手の性格や習慣が昔から続いているか聞け。', 'Have you always been this curious?'),
('I feel like …', '自分の感覚や意見を理由とともに伝えろ。', 'I feel like I learn more when I talk to people.'),
('I found it …', '過去に経験したことへの感想を伝えろ。', 'I found it harder than I expected.'),
('What made you want to …?', '相手が何かを始めようと思った理由を聞け。', 'What made you want to move abroad?'),
('I grew up …ing.', '子供の頃からの経験や習慣を伝えろ。', 'I grew up playing soccer.'),
('It sounds like …', '相手の話から理解したことを自分の言葉で伝えろ。', 'It sounds like you have a lot of responsibility at work.'),
("I don't get to … very often.", '普段なかなかできない経験について伝えろ。', "I don't get to meet people from other countries very often."),
('How long did it take you to …?', '相手が何かを習得するまでにかかった時間を聞け。', 'How long did it take you to get used to living there?'),
('I’m getting used to …', '慣れてきたことを名詞または動名詞で伝えろ。', "I'm getting used to speaking English every day."),
('What do you like most about …?', '相手が一番好きな点を聞いて話題を深めろ。', 'What do you like most about living there?'),
('I’d love to …', '興味のある体験や将来やりたいことを伝えろ。', "I'd love to visit your country someday."),
('I’ve never thought about it that way.', '相手の新しい視点に対して反応し、感想を伝えろ。', "I've never thought about it that way. That makes sense."),
('The more …, the more/better …', '二つの変化の関係を自分の経験から説明せよ。', 'The more I practice, the more confident I get.'),
('I used to …, but now …', '過去と現在の習慣や考え方を比較せよ。', 'I used to avoid speaking English, but now I enjoy it.'),
('What keeps you going?', '相手が努力を続ける原動力を聞け。', 'What keeps you going when things get tough?'),
('I’m working on …', '今改善しようとしていることを伝えろ。', "I'm working on sounding more natural."),
('Do you have anything like this …?', '相手の国や地域に似た文化やサービスがあるか聞け。', 'Do you have anything like this in your country?'),
('I can’t always tell if …', '自分では判断しにくいことを説明せよ。', "I can't always tell if my pronunciation is right."),
('What’s the hardest part of …?', '相手の経験の中で最も大変な点を聞け。', "What's the hardest part of learning English for you?"),
('That reminds me of …', '相手の発言から思い出した自分の経験を話せ。', 'That reminds me of my first day at school.'),
('I ended up …ing.', '予想とは違った結果になった経験を説明せよ。', 'I ended up staying there for a whole week.'),
('What surprised you most about …?', '相手が経験した驚きについて聞け。', 'What surprised you most about Japan?'),
('I wouldn’t say …', '単純には同意できない意見を穏やかに伝えろ。', "I wouldn't say it's easy, but it's definitely worth it."),
('If I were you, I’d …', '相手が助言を求めたとき、自分ならどうするか伝えろ。', "If I were you, I'd give it a try."),
('What’s the point of …ing?', '行動や習慣の目的について意見を交わせ。', "What's the point of learning a language if you never use it?"),
('One thing I like about … is …', '物や場所の好きな点を具体的に説明せよ。', 'One thing I like about Tokyo is how easy it is to get around.'),
('Just because … doesn’t mean …', '二つの事柄が必ずしも結びつかないことを説明せよ。', "Just because it's popular doesn't mean everyone likes it."),
('会話の深掘り', '相手の一つの話題に具体的な感想、自分の経験、追い質問を返せ。', 'That sounds tough. I had a similar experience. How did you deal with it?'),
('説明力', '自分の経験や知っていることを、理由と具体例を使って説明せよ。', 'The reason I built it is that I wanted more speaking practice. For example, it helps me review mistakes after each conversation.'),
]

# Examples are illustrative, not required scripts or facts about the learner.
# Question missions model follow-ups after the partner has answered.
DEPTH_EXAMPLES = [
    ("I can relate to that. I get nervous when I have to speak English, too.", "Last week, I knew exactly what I wanted to say, but I couldn't get the words out."),
    ("What got you into cooking?\nWhat is it about cooking that you enjoy so much?", "What's a dish you really enjoyed making recently?"),
    ("I have a hard time expressing my thoughts in English because I keep translating in my head.", "The other day, it took me a while just to explain what I do for work."),
    ("Have you always been this curious?\nWhat do you think made you that way?", "Can you remember a time as a kid when you were like that?"),
    ("I feel like I learn more when I talk to people because I have to think on my feet.", "Yesterday, I learned a new expression just by asking someone to explain what they meant."),
    ("I found it harder than I expected because I'd never done anything like it before.", "On the first day, I couldn't even figure out how to use the equipment."),
    ("What made you want to move abroad?\nWhat was missing from your life back home?", "Was there a particular experience that made you realize you wanted to leave?"),
    ("I grew up playing soccer. I loved being part of a team.", "We used to practice after school and play matches on weekends."),
    ("It sounds like you have a lot of responsibility at work, especially since you manage the whole team.", "Even something like covering for someone who's sick sounds like a lot to deal with."),
    ("I don't get to meet people from other countries very often because most of my friends live here.", "Last month, the only people I met from abroad were on this app."),
    ("How long did it take you to get used to living there?\nWhat made adjusting so difficult at first?", "Can you give me an example of something that took you a while to get used to?"),
    ("I'm getting used to speaking English every day because I've made it part of my routine.", "I used to avoid speaking, but yesterday I talked to three people without feeling that nervous."),
    ("What do you like most about living there?\nWhy does that matter so much to you?", "What's a place you go to that really captures what you love about it?"),
    ("I'd love to visit your country someday because I'm really curious about the food.", "I'd especially like to try the dishes people actually eat at home."),
    ("I've never thought about it that way. I always assumed everyone learned English the same way I did.", "For example, we spent most of our classes memorizing grammar rules rather than speaking."),
    ("The more I practice, the more confident I get because speaking starts to feel familiar.", "Last week, I was afraid to start a conversation, but yesterday I talked to someone for twenty minutes."),
    ("I used to avoid speaking English, but now I enjoy it because I'm less worried about making mistakes.", "Yesterday, I kept talking even after I got a word wrong."),
    ("What keeps you going when things get tough?\nWhy is that so important to you?", "Can you tell me about a time when that helped you keep going?"),
    ("I'm working on sounding more natural because I want to feel comfortable chatting with people.", "For example, I've been replacing textbook phrases with things people actually say."),
    ("Do you have anything like this in your country?\nWhy do you think it became popular there?", "Can you tell me about a place where people actually use it?"),
    ("I can't always tell if my pronunciation is right because some English sounds are really similar to me.", "For example, I sometimes mix up 'fan' and 'fun'."),
    ("What's the hardest part of learning English for you?\nWhat makes that part so difficult?", "Can you think of a recent conversation where you ran into that problem?"),
    ("That reminds me of my first day at school. I felt the same way because I didn't know anyone there.", "I remember eating lunch by myself because I was too shy to join the others."),
    ("I ended up staying there for a whole week because I was having such a good time.", "I was only planning to visit for the weekend, but I kept finding new places to explore."),
    ("What surprised you most about Japan?\nWhat were you expecting instead?", "Can you remember the first time you noticed that difference?"),
    ("I wouldn't say it's easy, but it's definitely worth it because you learn something new every time.", "I used to struggle to introduce myself, but now I can have a proper conversation."),
    ("If I were you, I'd give it a try because you don't have much to lose.", "You could start with a free trial before committing to anything."),
    ("What's the point of learning a language if you never use it?\nWhy do you think schools focus so much on exams?", "Can you think of a lesson you took that didn't help you in a real conversation?"),
    ("One thing I like about Tokyo is how easy it is to get around because the trains go almost everywhere.", "For example, I can visit several neighborhoods in one day without needing a car."),
    ("Just because it's popular doesn't mean everyone likes it. People have different tastes.", "Take anime, for example. Plenty of people in Japan aren't interested in it."),
    ("How did you deal with it?\nWhat made that approach work for you?", "Can you tell me about a time when you actually tried that?"),
    ("I built an app to help me review my English because I kept making the same mistakes.", "For example, after a call, I can look at what I said and practice a more natural way to say it."),
]

# Replay the latest valid analyses in conversation order. A pass credits only
# the stage actually issued for that session, never the current stage.
MISSION_COUNT = 5
REVISIT_GAP = 5


def definition(i, mastered):
    phrase, _, example = BANK[i-1]
    level = min(3, mastered + 1)
    if i == 1: example = 'I can relate to that.'
    if i == 31: example = 'How did you deal with it?'
    if i == 32: example = 'I built an app to help me review my English.'
    if level >= 2:
        example, concrete = DEPTH_EXAMPLES[i-1]
        if level == 3:example += ('\n' if phrase.endswith('?') or i == 31 else ' ') + concrete
    question = phrase.endswith('?') or i == 31
    if i <= 30:
        base = '指定フレーズを自然な文脈で使え。'
    else:
        base = ('相手の発言に沿って追い質問をせよ。' if i == 31 else '自分の経験や知っていることを説明せよ。')
    if level >= 2:
        base += ' 相手の答えの理由をさらに掘り下げろ。' if question else ' 理由を付け加えろ。'
    if level >= 3:
        base += ' 具体的な経験・例をさらに聞き出せ。' if question else ' 具体例を付け加えろ。'
    return {'id':f'auto-{i:03d}', 'target':phrase, 'criteria':base,
            'example':example, 'level':level, 'mastered_level':mastered,
            'reason_mode':'ask' if question else 'tell'}


def projection(db):
    ids = [f'auto-{i:03d}' for i in range(1,len(BANK)+1)]
    levels = dict.fromkeys(ids,0)
    queue = ids[:]
    for r in db.execute("""SELECT a.body,s.hint_state_json FROM learning_active x
            JOIN learning_analyses a ON a.id=x.analysis_id
            JOIN conversation_sessions s ON s.id=x.session_id
            WHERE s.id LIKE 'chat-%' ORDER BY s.started_at,s.id"""):
        try:
            assigned = {str(m['id']):m for m in json.loads(r['hint_state_json'] or '{}').get('learning_targets',[])}
            results = json.loads(r['body']).get('mission_results',[])
        except (ValueError, TypeError, KeyError):
            continue
        cleared=[]
        for m in results:
            mid=m.get('mission_id'); snapshot=assigned.get(mid)
            if mid not in levels or not snapshot or m.get('status')!='pass' or mid in cleared:continue
            # Old flat missions can be credited as Lv.1 only; never infer a higher stage.
            stage=snapshot.get('level',1)
            if stage!=min(3,levels[mid]+1):continue
            if 'level' in snapshot and m.get('level')!=stage:continue
            if stage>=2 and (m.get('level')!=stage or not m.get('reason_turn_ids')):continue
            if stage>=3 and not m.get('example_turn_ids'):continue
            levels[mid]=min(3,levels[mid]+1);cleared.append(mid)
        if not cleared:continue
        # Uncleared missions remain in the active group. Cleared levels wait
        # behind other candidates, then return automatically at the next stage.
        queue=[i for i in queue if i not in cleared]
        advancing=[mid for mid in cleared if levels[mid]<3]
        position=min(len(queue),MISSION_COUNT+REVISIT_GAP)
        queue[position:position]=advancing
        queue.extend(mid for mid in cleared if levels[mid]==3)
    return levels,queue


def assignments(db):
    levels,queue=projection(db)
    return [definition(int(mid.split('-')[1]),levels[mid]) for mid in queue[:MISSION_COUNT]]
