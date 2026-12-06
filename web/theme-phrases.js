// Curriculum v2: optional topic and level references, not scoring conditions.
const THEME_PHRASES = Object.freeze({
  "C01-T01-L1-M1": [
    [
      "I grew up in ...",
      "〜で育ったよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C01-T01-L1-M2": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C01-T01-L1-M3": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C01-T01-L2-M1": [
    [
      "I grew up in ...",
      "〜で育ったよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C01-T01-L2-M2": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C01-T01-L2-M3": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C01-T01-L3-M1": [
    [
      "I grew up in ...",
      "〜で育ったよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C01-T01-L3-M2": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C01-T01-L3-M3": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C01-T01-L4-M1": [
    [
      "I grew up in ...",
      "〜で育ったよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C01-T01-L4-M2": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C01-T01-L4-M3": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C01-T01-L5-M1": [
    [
      "I grew up in ...",
      "〜で育ったよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C01-T01-L5-M2": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C01-T01-L5-M3": [
    [
      "What's your hometown like?",
      "地元はどんなところ？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C01-T02-L1-M1": [
    [
      "I'm currently working on ...",
      "今は〜に取り組んでる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C01-T02-L1-M2": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C01-T02-L1-M3": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C01-T02-L2-M1": [
    [
      "I'm currently working on ...",
      "今は〜に取り組んでる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C01-T02-L2-M2": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C01-T02-L2-M3": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C01-T02-L3-M1": [
    [
      "I'm currently working on ...",
      "今は〜に取り組んでる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C01-T02-L3-M2": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C01-T02-L3-M3": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C01-T02-L4-M1": [
    [
      "I'm currently working on ...",
      "今は〜に取り組んでる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C01-T02-L4-M2": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C01-T02-L4-M3": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C01-T02-L5-M1": [
    [
      "I'm currently working on ...",
      "今は〜に取り組んでる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C01-T02-L5-M2": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C01-T02-L5-M3": [
    [
      "What do you do these days?",
      "最近は何をしてるの？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C01-T03-L1-M1": [
    [
      "I'd describe myself as ...",
      "自分は〜な性格だと思う。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C01-T03-L1-M2": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C01-T03-L1-M3": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C01-T03-L2-M1": [
    [
      "I'd describe myself as ...",
      "自分は〜な性格だと思う。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C01-T03-L2-M2": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C01-T03-L2-M3": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C01-T03-L3-M1": [
    [
      "I'd describe myself as ...",
      "自分は〜な性格だと思う。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C01-T03-L3-M2": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C01-T03-L3-M3": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C01-T03-L4-M1": [
    [
      "I'd describe myself as ...",
      "自分は〜な性格だと思う。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C01-T03-L4-M2": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C01-T03-L4-M3": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C01-T03-L5-M1": [
    [
      "I'd describe myself as ...",
      "自分は〜な性格だと思う。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C01-T03-L5-M2": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C01-T03-L5-M3": [
    [
      "Are you more outgoing or reserved?",
      "社交的な方？それとも控えめな方？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C01-T04-L1-M1": [
    [
      "I'm pretty good at ...",
      "〜は結構得意だよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C01-T04-L1-M2": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C01-T04-L1-M3": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C01-T04-L2-M1": [
    [
      "I'm pretty good at ...",
      "〜は結構得意だよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C01-T04-L2-M2": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C01-T04-L2-M3": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C01-T04-L3-M1": [
    [
      "I'm pretty good at ...",
      "〜は結構得意だよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C01-T04-L3-M2": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C01-T04-L3-M3": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C01-T04-L4-M1": [
    [
      "I'm pretty good at ...",
      "〜は結構得意だよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C01-T04-L4-M2": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C01-T04-L4-M3": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C01-T04-L5-M1": [
    [
      "I'm pretty good at ...",
      "〜は結構得意だよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C01-T04-L5-M2": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C01-T04-L5-M3": [
    [
      "What are you good at?",
      "何が得意？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C01-T05-L1-M1": [
    [
      "I've always struggled with ...",
      "ずっと〜が苦手なんだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C01-T05-L1-M2": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C01-T05-L1-M3": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C01-T05-L2-M1": [
    [
      "I've always struggled with ...",
      "ずっと〜が苦手なんだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C01-T05-L2-M2": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C01-T05-L2-M3": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C01-T05-L3-M1": [
    [
      "I've always struggled with ...",
      "ずっと〜が苦手なんだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C01-T05-L3-M2": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C01-T05-L3-M3": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C01-T05-L4-M1": [
    [
      "I've always struggled with ...",
      "ずっと〜が苦手なんだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C01-T05-L4-M2": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C01-T05-L4-M3": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C01-T05-L5-M1": [
    [
      "I've always struggled with ...",
      "ずっと〜が苦手なんだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C01-T05-L5-M2": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C01-T05-L5-M3": [
    [
      "Is there anything you find difficult?",
      "何か苦手なことはある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C02-T01-L1-M1": [
    [
      "I'm usually up by ...",
      "普段は〜時までに起きるよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C02-T01-L1-M2": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C02-T01-L1-M3": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C02-T01-L2-M1": [
    [
      "I'm usually up by ...",
      "普段は〜時までに起きるよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C02-T01-L2-M2": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C02-T01-L2-M3": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C02-T01-L3-M1": [
    [
      "I'm usually up by ...",
      "普段は〜時までに起きるよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C02-T01-L3-M2": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C02-T01-L3-M3": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C02-T01-L4-M1": [
    [
      "I'm usually up by ...",
      "普段は〜時までに起きるよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C02-T01-L4-M2": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C02-T01-L4-M3": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C02-T01-L5-M1": [
    [
      "I'm usually up by ...",
      "普段は〜時までに起きるよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C02-T01-L5-M2": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C02-T01-L5-M3": [
    [
      "What's the first thing you do in the morning?",
      "朝起きて最初に何をする？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C02-T02-L1-M1": [
    [
      "I usually take it easy on weekends.",
      "週末はたいていのんびりするよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C02-T02-L1-M2": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C02-T02-L1-M3": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C02-T02-L2-M1": [
    [
      "I usually take it easy on weekends.",
      "週末はたいていのんびりするよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C02-T02-L2-M2": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C02-T02-L2-M3": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C02-T02-L3-M1": [
    [
      "I usually take it easy on weekends.",
      "週末はたいていのんびりするよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C02-T02-L3-M2": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C02-T02-L3-M3": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C02-T02-L4-M1": [
    [
      "I usually take it easy on weekends.",
      "週末はたいていのんびりするよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C02-T02-L4-M2": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C02-T02-L4-M3": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C02-T02-L5-M1": [
    [
      "I usually take it easy on weekends.",
      "週末はたいていのんびりするよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C02-T02-L5-M2": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C02-T02-L5-M3": [
    [
      "What do you usually do on your days off?",
      "休みの日は普段何してる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C02-T03-L1-M1": [
    [
      "I usually get around ... hours of sleep.",
      "普段は大体〜時間寝てる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C02-T03-L1-M2": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C02-T03-L1-M3": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C02-T03-L2-M1": [
    [
      "I usually get around ... hours of sleep.",
      "普段は大体〜時間寝てる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C02-T03-L2-M2": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C02-T03-L2-M3": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C02-T03-L3-M1": [
    [
      "I usually get around ... hours of sleep.",
      "普段は大体〜時間寝てる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C02-T03-L3-M2": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C02-T03-L3-M3": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C02-T03-L4-M1": [
    [
      "I usually get around ... hours of sleep.",
      "普段は大体〜時間寝てる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C02-T03-L4-M2": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C02-T03-L4-M3": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C02-T03-L5-M1": [
    [
      "I usually get around ... hours of sleep.",
      "普段は大体〜時間寝てる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C02-T03-L5-M2": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C02-T03-L5-M3": [
    [
      "How much sleep do you usually get?",
      "普段どれくらい寝てる？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C02-T04-L1-M1": [
    [
      "It takes me about ... to get there.",
      "そこまで大体〜かかるよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C02-T04-L1-M2": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C02-T04-L1-M3": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C02-T04-L2-M1": [
    [
      "It takes me about ... to get there.",
      "そこまで大体〜かかるよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C02-T04-L2-M2": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C02-T04-L2-M3": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C02-T04-L3-M1": [
    [
      "It takes me about ... to get there.",
      "そこまで大体〜かかるよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C02-T04-L3-M2": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C02-T04-L3-M3": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C02-T04-L4-M1": [
    [
      "It takes me about ... to get there.",
      "そこまで大体〜かかるよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C02-T04-L4-M2": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C02-T04-L4-M3": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C02-T04-L5-M1": [
    [
      "It takes me about ... to get there.",
      "そこまで大体〜かかるよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C02-T04-L5-M2": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C02-T04-L5-M3": [
    [
      "How do you usually get around?",
      "普段どうやって移動してる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C02-T05-L1-M1": [
    [
      "I spend most of my free time ...ing.",
      "自由時間のほとんどを〜に使ってる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C02-T05-L1-M2": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C02-T05-L1-M3": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C02-T05-L2-M1": [
    [
      "I spend most of my free time ...ing.",
      "自由時間のほとんどを〜に使ってる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C02-T05-L2-M2": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C02-T05-L2-M3": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C02-T05-L3-M1": [
    [
      "I spend most of my free time ...ing.",
      "自由時間のほとんどを〜に使ってる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C02-T05-L3-M2": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C02-T05-L3-M3": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C02-T05-L4-M1": [
    [
      "I spend most of my free time ...ing.",
      "自由時間のほとんどを〜に使ってる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C02-T05-L4-M2": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C02-T05-L4-M3": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C02-T05-L5-M1": [
    [
      "I spend most of my free time ...ing.",
      "自由時間のほとんどを〜に使ってる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C02-T05-L5-M2": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C02-T05-L5-M3": [
    [
      "What takes up most of your day?",
      "一日の大半は何に使ってる？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C03-T01-L1-M1": [
    [
      "I like taking pictures of ...",
      "〜の写真を撮るのが好き。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C03-T01-L1-M2": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C03-T01-L1-M3": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C03-T01-L2-M1": [
    [
      "I like taking pictures of ...",
      "〜の写真を撮るのが好き。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C03-T01-L2-M2": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C03-T01-L2-M3": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C03-T01-L3-M1": [
    [
      "I like taking pictures of ...",
      "〜の写真を撮るのが好き。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C03-T01-L3-M2": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C03-T01-L3-M3": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C03-T01-L4-M1": [
    [
      "I like taking pictures of ...",
      "〜の写真を撮るのが好き。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C03-T01-L4-M2": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C03-T01-L4-M3": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C03-T01-L5-M1": [
    [
      "I like taking pictures of ...",
      "〜の写真を撮るのが好き。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C03-T01-L5-M2": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C03-T01-L5-M3": [
    [
      "What do you like taking pictures of?",
      "どんな写真を撮るのが好き？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C03-T02-L1-M1": [
    [
      "I'm a big fan of ... movies.",
      "〜系の映画が大好き。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C03-T02-L1-M2": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C03-T02-L1-M3": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C03-T02-L2-M1": [
    [
      "I'm a big fan of ... movies.",
      "〜系の映画が大好き。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C03-T02-L2-M2": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C03-T02-L2-M3": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C03-T02-L3-M1": [
    [
      "I'm a big fan of ... movies.",
      "〜系の映画が大好き。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C03-T02-L3-M2": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C03-T02-L3-M3": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C03-T02-L4-M1": [
    [
      "I'm a big fan of ... movies.",
      "〜系の映画が大好き。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C03-T02-L4-M2": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C03-T02-L4-M3": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C03-T02-L5-M1": [
    [
      "I'm a big fan of ... movies.",
      "〜系の映画が大好き。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C03-T02-L5-M2": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C03-T02-L5-M3": [
    [
      "What's a movie you'd watch again?",
      "もう一度観たい映画って何？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C03-T03-L1-M1": [
    [
      "I've been listening to ... a lot lately.",
      "最近〜をよく聴いてる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C03-T03-L1-M2": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C03-T03-L1-M3": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C03-T03-L2-M1": [
    [
      "I've been listening to ... a lot lately.",
      "最近〜をよく聴いてる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C03-T03-L2-M2": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C03-T03-L2-M3": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C03-T03-L3-M1": [
    [
      "I've been listening to ... a lot lately.",
      "最近〜をよく聴いてる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C03-T03-L3-M2": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C03-T03-L3-M3": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C03-T03-L4-M1": [
    [
      "I've been listening to ... a lot lately.",
      "最近〜をよく聴いてる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C03-T03-L4-M2": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C03-T03-L4-M3": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C03-T03-L5-M1": [
    [
      "I've been listening to ... a lot lately.",
      "最近〜をよく聴いてる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C03-T03-L5-M2": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C03-T03-L5-M3": [
    [
      "What kind of music are you into?",
      "どんな音楽が好き？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C03-T04-L1-M1": [
    [
      "I got hooked on ...",
      "〜にハマったよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C03-T04-L1-M2": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C03-T04-L1-M3": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C03-T04-L2-M1": [
    [
      "I got hooked on ...",
      "〜にハマったよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C03-T04-L2-M2": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C03-T04-L2-M3": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C03-T04-L3-M1": [
    [
      "I got hooked on ...",
      "〜にハマったよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C03-T04-L3-M2": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C03-T04-L3-M3": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C03-T04-L4-M1": [
    [
      "I got hooked on ...",
      "〜にハマったよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C03-T04-L4-M2": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C03-T04-L4-M3": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C03-T04-L5-M1": [
    [
      "I got hooked on ...",
      "〜にハマったよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C03-T04-L5-M2": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C03-T04-L5-M3": [
    [
      "Have you read anything good lately?",
      "最近何か面白い本読んだ？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C03-T05-L1-M1": [
    [
      "I spend a lot of my free time ...ing.",
      "自由時間の多くを〜することに使ってる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C03-T05-L1-M2": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C03-T05-L1-M3": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C03-T05-L2-M1": [
    [
      "I spend a lot of my free time ...ing.",
      "自由時間の多くを〜することに使ってる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C03-T05-L2-M2": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C03-T05-L2-M3": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C03-T05-L3-M1": [
    [
      "I spend a lot of my free time ...ing.",
      "自由時間の多くを〜することに使ってる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C03-T05-L3-M2": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C03-T05-L3-M3": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C03-T05-L4-M1": [
    [
      "I spend a lot of my free time ...ing.",
      "自由時間の多くを〜することに使ってる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C03-T05-L4-M2": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C03-T05-L4-M3": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C03-T05-L5-M1": [
    [
      "I spend a lot of my free time ...ing.",
      "自由時間の多くを〜することに使ってる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C03-T05-L5-M2": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C03-T05-L5-M3": [
    [
      "What do you like doing in your free time?",
      "自由時間は何をするのが好き？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C04-T01-L1-M1": [
    [
      "My go-to dish is ...",
      "定番でよく食べる料理は〜だよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C04-T01-L1-M2": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C04-T01-L1-M3": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C04-T01-L2-M1": [
    [
      "My go-to dish is ...",
      "定番でよく食べる料理は〜だよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C04-T01-L2-M2": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C04-T01-L2-M3": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C04-T01-L3-M1": [
    [
      "My go-to dish is ...",
      "定番でよく食べる料理は〜だよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C04-T01-L3-M2": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C04-T01-L3-M3": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C04-T01-L4-M1": [
    [
      "My go-to dish is ...",
      "定番でよく食べる料理は〜だよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C04-T01-L4-M2": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C04-T01-L4-M3": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C04-T01-L5-M1": [
    [
      "My go-to dish is ...",
      "定番でよく食べる料理は〜だよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C04-T01-L5-M2": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C04-T01-L5-M3": [
    [
      "What's your favorite thing to eat?",
      "何を食べるのが一番好き？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C04-T02-L1-M1": [
    [
      "I usually have ... for lunch.",
      "普段昼は〜を食べるよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C04-T02-L1-M2": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C04-T02-L1-M3": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C04-T02-L2-M1": [
    [
      "I usually have ... for lunch.",
      "普段昼は〜を食べるよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C04-T02-L2-M2": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C04-T02-L2-M3": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C04-T02-L3-M1": [
    [
      "I usually have ... for lunch.",
      "普段昼は〜を食べるよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C04-T02-L3-M2": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C04-T02-L3-M3": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C04-T02-L4-M1": [
    [
      "I usually have ... for lunch.",
      "普段昼は〜を食べるよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C04-T02-L4-M2": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C04-T02-L4-M3": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C04-T02-L5-M1": [
    [
      "I usually have ... for lunch.",
      "普段昼は〜を食べるよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C04-T02-L5-M2": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C04-T02-L5-M3": [
    [
      "What do you normally eat in a day?",
      "普段一日何食べる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C04-T03-L1-M1": [
    [
      "I tend to cook simple meals.",
      "簡単な料理を作ることが多いよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C04-T03-L1-M2": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C04-T03-L1-M3": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C04-T03-L2-M1": [
    [
      "I tend to cook simple meals.",
      "簡単な料理を作ることが多いよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C04-T03-L2-M2": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C04-T03-L2-M3": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C04-T03-L3-M1": [
    [
      "I tend to cook simple meals.",
      "簡単な料理を作ることが多いよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C04-T03-L3-M2": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C04-T03-L3-M3": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C04-T03-L4-M1": [
    [
      "I tend to cook simple meals.",
      "簡単な料理を作ることが多いよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C04-T03-L4-M2": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C04-T03-L4-M3": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C04-T03-L5-M1": [
    [
      "I tend to cook simple meals.",
      "簡単な料理を作ることが多いよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C04-T03-L5-M2": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C04-T03-L5-M3": [
    [
      "Do you cook much at home?",
      "家でよく料理する？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C04-T04-L1-M1": [
    [
      "There's a place I go to quite often.",
      "結構よく行く店があるんだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C04-T04-L1-M2": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C04-T04-L1-M3": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C04-T04-L2-M1": [
    [
      "There's a place I go to quite often.",
      "結構よく行く店があるんだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C04-T04-L2-M2": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C04-T04-L2-M3": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C04-T04-L3-M1": [
    [
      "There's a place I go to quite often.",
      "結構よく行く店があるんだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C04-T04-L3-M2": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C04-T04-L3-M3": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C04-T04-L4-M1": [
    [
      "There's a place I go to quite often.",
      "結構よく行く店があるんだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C04-T04-L4-M2": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C04-T04-L4-M3": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C04-T04-L5-M1": [
    [
      "There's a place I go to quite often.",
      "結構よく行く店があるんだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C04-T04-L5-M2": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C04-T04-L5-M3": [
    [
      "What kind of restaurants do you like?",
      "どんな店が好き？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C04-T05-L1-M1": [
    [
      "It's a local specialty made with ...",
      "〜を使った地元の名物だよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C04-T05-L1-M2": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C04-T05-L1-M3": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C04-T05-L2-M1": [
    [
      "It's a local specialty made with ...",
      "〜を使った地元の名物だよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C04-T05-L2-M2": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C04-T05-L2-M3": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C04-T05-L3-M1": [
    [
      "It's a local specialty made with ...",
      "〜を使った地元の名物だよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C04-T05-L3-M2": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C04-T05-L3-M3": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C04-T05-L4-M1": [
    [
      "It's a local specialty made with ...",
      "〜を使った地元の名物だよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C04-T05-L4-M2": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C04-T05-L4-M3": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C04-T05-L5-M1": [
    [
      "It's a local specialty made with ...",
      "〜を使った地元の名物だよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C04-T05-L5-M2": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C04-T05-L5-M3": [
    [
      "What's a popular dish where you're from?",
      "地元で人気の料理って何？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C05-T01-L1-M1": [
    [
      "We get along really well.",
      "すごく気が合うんだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C05-T01-L1-M2": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C05-T01-L1-M3": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C05-T01-L2-M1": [
    [
      "We get along really well.",
      "すごく気が合うんだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C05-T01-L2-M2": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C05-T01-L2-M3": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C05-T01-L3-M1": [
    [
      "We get along really well.",
      "すごく気が合うんだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C05-T01-L3-M2": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C05-T01-L3-M3": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C05-T01-L4-M1": [
    [
      "We get along really well.",
      "すごく気が合うんだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C05-T01-L4-M2": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C05-T01-L4-M3": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C05-T01-L5-M1": [
    [
      "We get along really well.",
      "すごく気が合うんだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C05-T01-L5-M2": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C05-T01-L5-M3": [
    [
      "What do you usually do with your friends?",
      "友達とは普段何する？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C05-T02-L1-M1": [
    [
      "We try to make time for each other.",
      "お互いのために時間を作るようにしてる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C05-T02-L1-M2": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C05-T02-L1-M3": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C05-T02-L2-M1": [
    [
      "We try to make time for each other.",
      "お互いのために時間を作るようにしてる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C05-T02-L2-M2": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C05-T02-L2-M3": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C05-T02-L3-M1": [
    [
      "We try to make time for each other.",
      "お互いのために時間を作るようにしてる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C05-T02-L3-M2": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C05-T02-L3-M3": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C05-T02-L4-M1": [
    [
      "We try to make time for each other.",
      "お互いのために時間を作るようにしてる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C05-T02-L4-M2": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C05-T02-L4-M3": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C05-T02-L5-M1": [
    [
      "We try to make time for each other.",
      "お互いのために時間を作るようにしてる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C05-T02-L5-M2": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C05-T02-L5-M3": [
    [
      "How do you usually spend time with your family?",
      "家族とは普段どう過ごす？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C05-T03-L1-M1": [
    [
      "There's someone I really look up to.",
      "すごく尊敬してる人がいる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C05-T03-L1-M2": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C05-T03-L1-M3": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C05-T03-L2-M1": [
    [
      "There's someone I really look up to.",
      "すごく尊敬してる人がいる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C05-T03-L2-M2": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C05-T03-L2-M3": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C05-T03-L3-M1": [
    [
      "There's someone I really look up to.",
      "すごく尊敬してる人がいる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C05-T03-L3-M2": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C05-T03-L3-M3": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C05-T03-L4-M1": [
    [
      "There's someone I really look up to.",
      "すごく尊敬してる人がいる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C05-T03-L4-M2": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C05-T03-L4-M3": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C05-T03-L5-M1": [
    [
      "There's someone I really look up to.",
      "すごく尊敬してる人がいる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C05-T03-L5-M2": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C05-T03-L5-M3": [
    [
      "Who do you look up to?",
      "誰を尊敬してる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C05-T04-L1-M1": [
    [
      "I usually meet people through ...",
      "普段は〜を通じて人と知り合うよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C05-T04-L1-M2": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C05-T04-L1-M3": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C05-T04-L2-M1": [
    [
      "I usually meet people through ...",
      "普段は〜を通じて人と知り合うよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C05-T04-L2-M2": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C05-T04-L2-M3": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C05-T04-L3-M1": [
    [
      "I usually meet people through ...",
      "普段は〜を通じて人と知り合うよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C05-T04-L3-M2": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C05-T04-L3-M3": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C05-T04-L4-M1": [
    [
      "I usually meet people through ...",
      "普段は〜を通じて人と知り合うよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C05-T04-L4-M2": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C05-T04-L4-M3": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C05-T04-L5-M1": [
    [
      "I usually meet people through ...",
      "普段は〜を通じて人と知り合うよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C05-T04-L5-M2": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C05-T04-L5-M3": [
    [
      "How do you usually meet new people?",
      "普段どうやって新しい人と知り合う？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C05-T05-L1-M1": [
    [
      "I try to hear them out first.",
      "まずは相手の話を最後まで聞くようにしてる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C05-T05-L1-M2": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C05-T05-L1-M3": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C05-T05-L2-M1": [
    [
      "I try to hear them out first.",
      "まずは相手の話を最後まで聞くようにしてる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C05-T05-L2-M2": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C05-T05-L2-M3": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C05-T05-L3-M1": [
    [
      "I try to hear them out first.",
      "まずは相手の話を最後まで聞くようにしてる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C05-T05-L3-M2": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C05-T05-L3-M3": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C05-T05-L4-M1": [
    [
      "I try to hear them out first.",
      "まずは相手の話を最後まで聞くようにしてる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C05-T05-L4-M2": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C05-T05-L4-M3": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C05-T05-L5-M1": [
    [
      "I try to hear them out first.",
      "まずは相手の話を最後まで聞くようにしてる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C05-T05-L5-M2": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C05-T05-L5-M3": [
    [
      "What do you do when you disagree with someone?",
      "人と意見が合わない時どうする？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C06-T01-L1-M1": [
    [
      "A big part of my day involves ...",
      "一日のかなりの時間は〜に費やしてる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C06-T01-L1-M2": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C06-T01-L1-M3": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C06-T01-L2-M1": [
    [
      "A big part of my day involves ...",
      "一日のかなりの時間は〜に費やしてる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C06-T01-L2-M2": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C06-T01-L2-M3": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C06-T01-L3-M1": [
    [
      "A big part of my day involves ...",
      "一日のかなりの時間は〜に費やしてる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C06-T01-L3-M2": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C06-T01-L3-M3": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C06-T01-L4-M1": [
    [
      "A big part of my day involves ...",
      "一日のかなりの時間は〜に費やしてる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C06-T01-L4-M2": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C06-T01-L4-M3": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C06-T01-L5-M1": [
    [
      "A big part of my day involves ...",
      "一日のかなりの時間は〜に費やしてる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C06-T01-L5-M2": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C06-T01-L5-M3": [
    [
      "What does a typical workday or study day look like for you?",
      "普段の仕事や勉強の一日はどんな感じ？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C06-T02-L1-M1": [
    [
      "I've been thinking about getting into ...",
      "〜の分野に進もうか考えてる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C06-T02-L1-M2": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C06-T02-L1-M3": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C06-T02-L2-M1": [
    [
      "I've been thinking about getting into ...",
      "〜の分野に進もうか考えてる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C06-T02-L2-M2": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C06-T02-L2-M3": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C06-T02-L3-M1": [
    [
      "I've been thinking about getting into ...",
      "〜の分野に進もうか考えてる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C06-T02-L3-M2": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C06-T02-L3-M3": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C06-T02-L4-M1": [
    [
      "I've been thinking about getting into ...",
      "〜の分野に進もうか考えてる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C06-T02-L4-M2": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C06-T02-L4-M3": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C06-T02-L5-M1": [
    [
      "I've been thinking about getting into ...",
      "〜の分野に進もうか考えてる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C06-T02-L5-M2": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C06-T02-L5-M3": [
    [
      "What kind of work would you like to do?",
      "どんな仕事をしたい？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C06-T03-L1-M1": [
    [
      "I finally managed to ...",
      "ようやく〜できたんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C06-T03-L1-M2": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C06-T03-L1-M3": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C06-T03-L2-M1": [
    [
      "I finally managed to ...",
      "ようやく〜できたんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C06-T03-L2-M2": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C06-T03-L2-M3": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C06-T03-L3-M1": [
    [
      "I finally managed to ...",
      "ようやく〜できたんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C06-T03-L3-M2": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C06-T03-L3-M3": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C06-T03-L4-M1": [
    [
      "I finally managed to ...",
      "ようやく〜できたんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C06-T03-L4-M2": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C06-T03-L4-M3": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C06-T03-L5-M1": [
    [
      "I finally managed to ...",
      "ようやく〜できたんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C06-T03-L5-M2": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C06-T03-L5-M3": [
    [
      "What's something you're proud of accomplishing?",
      "達成して誇りに思ってることは何？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C06-T04-L1-M1": [
    [
      "I work best when ...",
      "〜の時が一番集中できる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C06-T04-L1-M2": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C06-T04-L1-M3": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C06-T04-L2-M1": [
    [
      "I work best when ...",
      "〜の時が一番集中できる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C06-T04-L2-M2": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C06-T04-L2-M3": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C06-T04-L3-M1": [
    [
      "I work best when ...",
      "〜の時が一番集中できる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C06-T04-L3-M2": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C06-T04-L3-M3": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C06-T04-L4-M1": [
    [
      "I work best when ...",
      "〜の時が一番集中できる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C06-T04-L4-M2": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C06-T04-L4-M3": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C06-T04-L5-M1": [
    [
      "I work best when ...",
      "〜の時が一番集中できる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C06-T04-L5-M2": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C06-T04-L5-M3": [
    [
      "Where do you feel most productive?",
      "どこだと一番はかどる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C06-T05-L1-M1": [
    [
      "I try to strike a balance between ... and ...",
      "〜と〜のバランスを取ろうとしてる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C06-T05-L1-M2": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C06-T05-L1-M3": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C06-T05-L2-M1": [
    [
      "I try to strike a balance between ... and ...",
      "〜と〜のバランスを取ろうとしてる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C06-T05-L2-M2": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C06-T05-L2-M3": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C06-T05-L3-M1": [
    [
      "I try to strike a balance between ... and ...",
      "〜と〜のバランスを取ろうとしてる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C06-T05-L3-M2": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C06-T05-L3-M3": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C06-T05-L4-M1": [
    [
      "I try to strike a balance between ... and ...",
      "〜と〜のバランスを取ろうとしてる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C06-T05-L4-M2": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C06-T05-L4-M3": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C06-T05-L5-M1": [
    [
      "I try to strike a balance between ... and ...",
      "〜と〜のバランスを取ろうとしてる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C06-T05-L5-M2": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C06-T05-L5-M3": [
    [
      "How do you balance work or study with your free time?",
      "仕事や勉強と自由時間をどう両立してる？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C07-T01-L1-M1": [
    [
      "I'm working on my English.",
      "英語を鍛えてるんだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C07-T01-L1-M2": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C07-T01-L1-M3": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C07-T01-L2-M1": [
    [
      "I'm working on my English.",
      "英語を鍛えてるんだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C07-T01-L2-M2": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C07-T01-L2-M3": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C07-T01-L3-M1": [
    [
      "I'm working on my English.",
      "英語を鍛えてるんだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C07-T01-L3-M2": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C07-T01-L3-M3": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C07-T01-L4-M1": [
    [
      "I'm working on my English.",
      "英語を鍛えてるんだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C07-T01-L4-M2": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C07-T01-L4-M3": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C07-T01-L5-M1": [
    [
      "I'm working on my English.",
      "英語を鍛えてるんだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C07-T01-L5-M2": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C07-T01-L5-M3": [
    [
      "What language are you learning these days?",
      "最近何の言語を勉強してる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C07-T02-L1-M1": [
    [
      "I used to enjoy ... in school.",
      "学校では〜が好きだった。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C07-T02-L1-M2": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C07-T02-L1-M3": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C07-T02-L2-M1": [
    [
      "I used to enjoy ... in school.",
      "学校では〜が好きだった。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C07-T02-L2-M2": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C07-T02-L2-M3": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C07-T02-L3-M1": [
    [
      "I used to enjoy ... in school.",
      "学校では〜が好きだった。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C07-T02-L3-M2": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C07-T02-L3-M3": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C07-T02-L4-M1": [
    [
      "I used to enjoy ... in school.",
      "学校では〜が好きだった。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C07-T02-L4-M2": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C07-T02-L4-M3": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C07-T02-L5-M1": [
    [
      "I used to enjoy ... in school.",
      "学校では〜が好きだった。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C07-T02-L5-M2": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C07-T02-L5-M3": [
    [
      "What was your favorite subject in school?",
      "学校で一番好きだった科目は？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C07-T03-L1-M1": [
    [
      "I usually break it down into smaller tasks.",
      "普段は小さな課題に分けて進めるよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C07-T03-L1-M2": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C07-T03-L1-M3": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C07-T03-L2-M1": [
    [
      "I usually break it down into smaller tasks.",
      "普段は小さな課題に分けて進めるよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C07-T03-L2-M2": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C07-T03-L2-M3": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C07-T03-L3-M1": [
    [
      "I usually break it down into smaller tasks.",
      "普段は小さな課題に分けて進めるよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C07-T03-L3-M2": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C07-T03-L3-M3": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C07-T03-L4-M1": [
    [
      "I usually break it down into smaller tasks.",
      "普段は小さな課題に分けて進めるよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C07-T03-L4-M2": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C07-T03-L4-M3": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C07-T03-L5-M1": [
    [
      "I usually break it down into smaller tasks.",
      "普段は小さな課題に分けて進めるよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C07-T03-L5-M2": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C07-T03-L5-M3": [
    [
      "How do you prepare for a big test or assignment?",
      "大きな試験や課題にどう備える？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C07-T04-L1-M1": [
    [
      "They made things easy to understand.",
      "分かりやすく説明してくれたんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C07-T04-L1-M2": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C07-T04-L1-M3": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C07-T04-L2-M1": [
    [
      "They made things easy to understand.",
      "分かりやすく説明してくれたんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C07-T04-L2-M2": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C07-T04-L2-M3": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C07-T04-L3-M1": [
    [
      "They made things easy to understand.",
      "分かりやすく説明してくれたんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C07-T04-L3-M2": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C07-T04-L3-M3": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C07-T04-L4-M1": [
    [
      "They made things easy to understand.",
      "分かりやすく説明してくれたんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C07-T04-L4-M2": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C07-T04-L4-M3": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C07-T04-L5-M1": [
    [
      "They made things easy to understand.",
      "分かりやすく説明してくれたんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C07-T04-L5-M2": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C07-T04-L5-M3": [
    [
      "Was there a teacher who really stood out to you?",
      "特に印象に残った先生はいた？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C07-T05-L1-M1": [
    [
      "I'm trying to get the hang of ...",
      "〜のコツをつかもうとしてる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C07-T05-L1-M2": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C07-T05-L1-M3": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C07-T05-L2-M1": [
    [
      "I'm trying to get the hang of ...",
      "〜のコツをつかもうとしてる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C07-T05-L2-M2": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C07-T05-L2-M3": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C07-T05-L3-M1": [
    [
      "I'm trying to get the hang of ...",
      "〜のコツをつかもうとしてる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C07-T05-L3-M2": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C07-T05-L3-M3": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C07-T05-L4-M1": [
    [
      "I'm trying to get the hang of ...",
      "〜のコツをつかもうとしてる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C07-T05-L4-M2": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C07-T05-L4-M3": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C07-T05-L5-M1": [
    [
      "I'm trying to get the hang of ...",
      "〜のコツをつかもうとしてる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C07-T05-L5-M2": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C07-T05-L5-M3": [
    [
      "Is there a skill you're trying to pick up?",
      "身につけようとしてるスキルはある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C08-T01-L1-M1": [
    [
      "I've always wanted to visit ...",
      "ずっと〜に行ってみたいんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C08-T01-L1-M2": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C08-T01-L1-M3": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C08-T01-L2-M1": [
    [
      "I've always wanted to visit ...",
      "ずっと〜に行ってみたいんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C08-T01-L2-M2": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C08-T01-L2-M3": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C08-T01-L3-M1": [
    [
      "I've always wanted to visit ...",
      "ずっと〜に行ってみたいんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C08-T01-L3-M2": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C08-T01-L3-M3": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C08-T01-L4-M1": [
    [
      "I've always wanted to visit ...",
      "ずっと〜に行ってみたいんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C08-T01-L4-M2": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C08-T01-L4-M3": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C08-T01-L5-M1": [
    [
      "I've always wanted to visit ...",
      "ずっと〜に行ってみたいんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C08-T01-L5-M2": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C08-T01-L5-M3": [
    [
      "Where would you love to travel someday?",
      "いつかどこに旅行したい？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C08-T02-L1-M1": [
    [
      "One of my favorite trips was to ...",
      "お気に入りの旅行先の一つは〜だったよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C08-T02-L1-M2": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C08-T02-L1-M3": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C08-T02-L2-M1": [
    [
      "One of my favorite trips was to ...",
      "お気に入りの旅行先の一つは〜だったよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C08-T02-L2-M2": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C08-T02-L2-M3": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C08-T02-L3-M1": [
    [
      "One of my favorite trips was to ...",
      "お気に入りの旅行先の一つは〜だったよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C08-T02-L3-M2": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C08-T02-L3-M3": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C08-T02-L4-M1": [
    [
      "One of my favorite trips was to ...",
      "お気に入りの旅行先の一つは〜だったよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C08-T02-L4-M2": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C08-T02-L4-M3": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C08-T02-L5-M1": [
    [
      "One of my favorite trips was to ...",
      "お気に入りの旅行先の一つは〜だったよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C08-T02-L5-M2": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C08-T02-L5-M3": [
    [
      "What's a trip you still remember fondly?",
      "今でもいい思い出になってる旅行は？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C08-T03-L1-M1": [
    [
      "It's definitely worth checking out.",
      "ぜひ行ってみる価値があるよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C08-T03-L1-M2": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C08-T03-L1-M3": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C08-T03-L2-M1": [
    [
      "It's definitely worth checking out.",
      "ぜひ行ってみる価値があるよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C08-T03-L2-M2": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C08-T03-L2-M3": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C08-T03-L3-M1": [
    [
      "It's definitely worth checking out.",
      "ぜひ行ってみる価値があるよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C08-T03-L3-M2": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C08-T03-L3-M3": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C08-T03-L4-M1": [
    [
      "It's definitely worth checking out.",
      "ぜひ行ってみる価値があるよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C08-T03-L4-M2": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C08-T03-L4-M3": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C08-T03-L5-M1": [
    [
      "It's definitely worth checking out.",
      "ぜひ行ってみる価値があるよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C08-T03-L5-M2": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C08-T03-L5-M3": [
    [
      "What's one place you'd recommend visiting near you?",
      "近くでおすすめの場所はどこ？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C08-T04-L1-M1": [
    [
      "I like to pack light.",
      "荷物は少なめにするのが好き。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C08-T04-L1-M2": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C08-T04-L1-M3": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C08-T04-L2-M1": [
    [
      "I like to pack light.",
      "荷物は少なめにするのが好き。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C08-T04-L2-M2": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C08-T04-L2-M3": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C08-T04-L3-M1": [
    [
      "I like to pack light.",
      "荷物は少なめにするのが好き。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C08-T04-L3-M2": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C08-T04-L3-M3": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C08-T04-L4-M1": [
    [
      "I like to pack light.",
      "荷物は少なめにするのが好き。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C08-T04-L4-M2": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C08-T04-L4-M3": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C08-T04-L5-M1": [
    [
      "I like to pack light.",
      "荷物は少なめにするのが好き。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C08-T04-L5-M2": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C08-T04-L5-M3": [
    [
      "What do you always bring on a trip?",
      "旅行に必ず持っていくものは？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C08-T05-L1-M1": [
    [
      "I usually figure out the route beforehand.",
      "普段は事前にルートを確認しておく。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C08-T05-L1-M2": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C08-T05-L1-M3": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C08-T05-L2-M1": [
    [
      "I usually figure out the route beforehand.",
      "普段は事前にルートを確認しておく。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C08-T05-L2-M2": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C08-T05-L2-M3": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C08-T05-L3-M1": [
    [
      "I usually figure out the route beforehand.",
      "普段は事前にルートを確認しておく。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C08-T05-L3-M2": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C08-T05-L3-M3": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C08-T05-L4-M1": [
    [
      "I usually figure out the route beforehand.",
      "普段は事前にルートを確認しておく。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C08-T05-L4-M2": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C08-T05-L4-M3": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C08-T05-L5-M1": [
    [
      "I usually figure out the route beforehand.",
      "普段は事前にルートを確認しておく。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C08-T05-L5-M2": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C08-T05-L5-M3": [
    [
      "How do you get around in a new city?",
      "初めての街ではどう移動する？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C09-T01-L1-M1": [
    [
      "It's held every year in ...",
      "毎年〜で開催されるんだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C09-T01-L1-M2": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C09-T01-L1-M3": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C09-T01-L2-M1": [
    [
      "It's held every year in ...",
      "毎年〜で開催されるんだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C09-T01-L2-M2": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C09-T01-L2-M3": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C09-T01-L3-M1": [
    [
      "It's held every year in ...",
      "毎年〜で開催されるんだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C09-T01-L3-M2": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C09-T01-L3-M3": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C09-T01-L4-M1": [
    [
      "It's held every year in ...",
      "毎年〜で開催されるんだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C09-T01-L4-M2": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C09-T01-L4-M3": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C09-T01-L5-M1": [
    [
      "It's held every year in ...",
      "毎年〜で開催されるんだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C09-T01-L5-M2": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C09-T01-L5-M3": [
    [
      "Are there any big festivals where you live?",
      "住んでいるところに大きなお祭りはある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C09-T02-L1-M1": [
    [
      "It's common to ... when you meet someone.",
      "人に会う時は〜するのが一般的だよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C09-T02-L1-M2": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C09-T02-L1-M3": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C09-T02-L2-M1": [
    [
      "It's common to ... when you meet someone.",
      "人に会う時は〜するのが一般的だよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C09-T02-L2-M2": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C09-T02-L2-M3": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C09-T02-L3-M1": [
    [
      "It's common to ... when you meet someone.",
      "人に会う時は〜するのが一般的だよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C09-T02-L3-M2": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C09-T02-L3-M3": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C09-T02-L4-M1": [
    [
      "It's common to ... when you meet someone.",
      "人に会う時は〜するのが一般的だよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C09-T02-L4-M2": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C09-T02-L4-M3": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C09-T02-L5-M1": [
    [
      "It's common to ... when you meet someone.",
      "人に会う時は〜するのが一般的だよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C09-T02-L5-M2": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C09-T02-L5-M3": [
    [
      "How do people usually greet each other where you're from?",
      "地元では普段どう挨拶する？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C09-T03-L1-M1": [
    [
      "We usually celebrate by ...ing.",
      "普段は〜してお祝いするよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C09-T03-L1-M2": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C09-T03-L1-M3": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C09-T03-L2-M1": [
    [
      "We usually celebrate by ...ing.",
      "普段は〜してお祝いするよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C09-T03-L2-M2": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C09-T03-L2-M3": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C09-T03-L3-M1": [
    [
      "We usually celebrate by ...ing.",
      "普段は〜してお祝いするよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C09-T03-L3-M2": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C09-T03-L3-M3": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C09-T03-L4-M1": [
    [
      "We usually celebrate by ...ing.",
      "普段は〜してお祝いするよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C09-T03-L4-M2": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C09-T03-L4-M3": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C09-T03-L5-M1": [
    [
      "We usually celebrate by ...ing.",
      "普段は〜してお祝いするよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C09-T03-L5-M2": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C09-T03-L5-M3": [
    [
      "Is there a holiday you really look forward to?",
      "楽しみにしてる行事はある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C09-T04-L1-M1": [
    [
      "Something that's pretty common here is ...",
      "ここでは〜が結構普通なんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C09-T04-L1-M2": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C09-T04-L1-M3": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C09-T04-L2-M1": [
    [
      "Something that's pretty common here is ...",
      "ここでは〜が結構普通なんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C09-T04-L2-M2": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C09-T04-L2-M3": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C09-T04-L3-M1": [
    [
      "Something that's pretty common here is ...",
      "ここでは〜が結構普通なんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C09-T04-L3-M2": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C09-T04-L3-M3": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C09-T04-L4-M1": [
    [
      "Something that's pretty common here is ...",
      "ここでは〜が結構普通なんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C09-T04-L4-M2": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C09-T04-L4-M3": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C09-T04-L5-M1": [
    [
      "Something that's pretty common here is ...",
      "ここでは〜が結構普通なんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C09-T04-L5-M2": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C09-T04-L5-M3": [
    [
      "What's something people do a lot in your country?",
      "君の国でよくすることって何？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C09-T05-L1-M1": [
    [
      "I've always been curious about ...",
      "ずっと〜に興味があったんだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C09-T05-L1-M2": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C09-T05-L1-M3": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C09-T05-L2-M1": [
    [
      "I've always been curious about ...",
      "ずっと〜に興味があったんだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C09-T05-L2-M2": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C09-T05-L2-M3": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C09-T05-L3-M1": [
    [
      "I've always been curious about ...",
      "ずっと〜に興味があったんだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C09-T05-L3-M2": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C09-T05-L3-M3": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C09-T05-L4-M1": [
    [
      "I've always been curious about ...",
      "ずっと〜に興味があったんだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C09-T05-L4-M2": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C09-T05-L4-M3": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C09-T05-L5-M1": [
    [
      "I've always been curious about ...",
      "ずっと〜に興味があったんだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C09-T05-L5-M2": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C09-T05-L5-M3": [
    [
      "Is there a culture you'd like to learn more about?",
      "もっと知りたい文化はある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C10-T01-L1-M1": [
    [
      "I'm a big fan of ...",
      "〜の大ファンなんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C10-T01-L1-M2": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C10-T01-L1-M3": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C10-T01-L2-M1": [
    [
      "I'm a big fan of ...",
      "〜の大ファンなんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C10-T01-L2-M2": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C10-T01-L2-M3": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C10-T01-L3-M1": [
    [
      "I'm a big fan of ...",
      "〜の大ファンなんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C10-T01-L3-M2": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C10-T01-L3-M3": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C10-T01-L4-M1": [
    [
      "I'm a big fan of ...",
      "〜の大ファンなんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C10-T01-L4-M2": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C10-T01-L4-M3": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C10-T01-L5-M1": [
    [
      "I'm a big fan of ...",
      "〜の大ファンなんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C10-T01-L5-M2": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C10-T01-L5-M3": [
    [
      "Who's someone you enjoy following?",
      "よくチェックしてる人って誰？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C10-T02-L1-M1": [
    [
      "I tend to watch ... in my free time.",
      "自由時間は〜を観ることが多い。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C10-T02-L1-M2": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C10-T02-L1-M3": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C10-T02-L2-M1": [
    [
      "I tend to watch ... in my free time.",
      "自由時間は〜を観ることが多い。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C10-T02-L2-M2": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C10-T02-L2-M3": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C10-T02-L3-M1": [
    [
      "I tend to watch ... in my free time.",
      "自由時間は〜を観ることが多い。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C10-T02-L3-M2": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C10-T02-L3-M3": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C10-T02-L4-M1": [
    [
      "I tend to watch ... in my free time.",
      "自由時間は〜を観ることが多い。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C10-T02-L4-M2": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C10-T02-L4-M3": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C10-T02-L5-M1": [
    [
      "I tend to watch ... in my free time.",
      "自由時間は〜を観ることが多い。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C10-T02-L5-M2": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C10-T02-L5-M3": [
    [
      "What do you usually watch for fun?",
      "楽しむために普段何を観る？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C10-T03-L1-M1": [
    [
      "I play it mostly to relax.",
      "主にリラックスするためにやってる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C10-T03-L1-M2": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C10-T03-L1-M3": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C10-T03-L2-M1": [
    [
      "I play it mostly to relax.",
      "主にリラックスするためにやってる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C10-T03-L2-M2": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C10-T03-L2-M3": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C10-T03-L3-M1": [
    [
      "I play it mostly to relax.",
      "主にリラックスするためにやってる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C10-T03-L3-M2": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C10-T03-L3-M3": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C10-T03-L4-M1": [
    [
      "I play it mostly to relax.",
      "主にリラックスするためにやってる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C10-T03-L4-M2": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C10-T03-L4-M3": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C10-T03-L5-M1": [
    [
      "I play it mostly to relax.",
      "主にリラックスするためにやってる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C10-T03-L5-M2": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C10-T03-L5-M3": [
    [
      "Are you into any games?",
      "何かゲームにハマってる？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C10-T04-L1-M1": [
    [
      "I usually get my news from ...",
      "ニュースは普段〜から得てる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C10-T04-L1-M2": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C10-T04-L1-M3": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C10-T04-L2-M1": [
    [
      "I usually get my news from ...",
      "ニュースは普段〜から得てる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C10-T04-L2-M2": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C10-T04-L2-M3": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C10-T04-L3-M1": [
    [
      "I usually get my news from ...",
      "ニュースは普段〜から得てる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C10-T04-L3-M2": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C10-T04-L3-M3": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C10-T04-L4-M1": [
    [
      "I usually get my news from ...",
      "ニュースは普段〜から得てる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C10-T04-L4-M2": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C10-T04-L4-M3": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C10-T04-L5-M1": [
    [
      "I usually get my news from ...",
      "ニュースは普段〜から得てる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C10-T04-L5-M2": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C10-T04-L5-M3": [
    [
      "How do you keep up with the news?",
      "どうやってニュースをチェックしてる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C10-T05-L1-M1": [
    [
      "I'm more of a lurker than a poster.",
      "投稿するより見る専門なんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C10-T05-L1-M2": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C10-T05-L1-M3": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C10-T05-L2-M1": [
    [
      "I'm more of a lurker than a poster.",
      "投稿するより見る専門なんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C10-T05-L2-M2": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C10-T05-L2-M3": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C10-T05-L3-M1": [
    [
      "I'm more of a lurker than a poster.",
      "投稿するより見る専門なんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C10-T05-L3-M2": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C10-T05-L3-M3": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C10-T05-L4-M1": [
    [
      "I'm more of a lurker than a poster.",
      "投稿するより見る専門なんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C10-T05-L4-M2": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C10-T05-L4-M3": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C10-T05-L5-M1": [
    [
      "I'm more of a lurker than a poster.",
      "投稿するより見る専門なんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C10-T05-L5-M2": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C10-T05-L5-M3": [
    [
      "What do you mainly use social media for?",
      "SNSは主に何に使う？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C11-T01-L1-M1": [
    [
      "I try to get some exercise every day.",
      "毎日少し運動するようにしてる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C11-T01-L1-M2": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C11-T01-L1-M3": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C11-T01-L2-M1": [
    [
      "I try to get some exercise every day.",
      "毎日少し運動するようにしてる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C11-T01-L2-M2": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C11-T01-L2-M3": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C11-T01-L3-M1": [
    [
      "I try to get some exercise every day.",
      "毎日少し運動するようにしてる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C11-T01-L3-M2": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C11-T01-L3-M3": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C11-T01-L4-M1": [
    [
      "I try to get some exercise every day.",
      "毎日少し運動するようにしてる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C11-T01-L4-M2": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C11-T01-L4-M3": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C11-T01-L5-M1": [
    [
      "I try to get some exercise every day.",
      "毎日少し運動するようにしてる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C11-T01-L5-M2": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C11-T01-L5-M3": [
    [
      "How often do you exercise?",
      "どれくらいの頻度で運動する？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C11-T02-L1-M1": [
    [
      "I've been a fan of ... for a while.",
      "しばらく〜のファンなんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C11-T02-L1-M2": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C11-T02-L1-M3": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C11-T02-L2-M1": [
    [
      "I've been a fan of ... for a while.",
      "しばらく〜のファンなんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C11-T02-L2-M2": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C11-T02-L2-M3": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C11-T02-L3-M1": [
    [
      "I've been a fan of ... for a while.",
      "しばらく〜のファンなんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C11-T02-L3-M2": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C11-T02-L3-M3": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C11-T02-L4-M1": [
    [
      "I've been a fan of ... for a while.",
      "しばらく〜のファンなんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C11-T02-L4-M2": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C11-T02-L4-M3": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C11-T02-L5-M1": [
    [
      "I've been a fan of ... for a while.",
      "しばらく〜のファンなんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C11-T02-L5-M2": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C11-T02-L5-M3": [
    [
      "Is there a team or athlete you follow?",
      "応援してるチームや選手はいる？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C11-T03-L1-M1": [
    [
      "I'm working toward ...",
      "〜を目指して取り組んでる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C11-T03-L1-M2": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C11-T03-L1-M3": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C11-T03-L2-M1": [
    [
      "I'm working toward ...",
      "〜を目指して取り組んでる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C11-T03-L2-M2": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C11-T03-L2-M3": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C11-T03-L3-M1": [
    [
      "I'm working toward ...",
      "〜を目指して取り組んでる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C11-T03-L3-M2": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C11-T03-L3-M3": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C11-T03-L4-M1": [
    [
      "I'm working toward ...",
      "〜を目指して取り組んでる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C11-T03-L4-M2": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C11-T03-L4-M3": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C11-T03-L5-M1": [
    [
      "I'm working toward ...",
      "〜を目指して取り組んでる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C11-T03-L5-M2": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C11-T03-L5-M3": [
    [
      "Do you have any fitness goals?",
      "運動に関する目標はある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C11-T04-L1-M1": [
    [
      "I try to stay active.",
      "なるべく体を動かすようにしてる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C11-T04-L1-M2": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C11-T04-L1-M3": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C11-T04-L2-M1": [
    [
      "I try to stay active.",
      "なるべく体を動かすようにしてる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C11-T04-L2-M2": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C11-T04-L2-M3": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C11-T04-L3-M1": [
    [
      "I try to stay active.",
      "なるべく体を動かすようにしてる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C11-T04-L3-M2": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C11-T04-L3-M3": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C11-T04-L4-M1": [
    [
      "I try to stay active.",
      "なるべく体を動かすようにしてる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C11-T04-L4-M2": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C11-T04-L4-M3": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C11-T04-L5-M1": [
    [
      "I try to stay active.",
      "なるべく体を動かすようにしてる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C11-T04-L5-M2": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C11-T04-L5-M3": [
    [
      "What's one thing you do to stay healthy?",
      "健康のためにしてることは何？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C11-T05-L1-M1": [
    [
      "It came down to the last minute.",
      "最後の最後まで勝負がわからなかった。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C11-T05-L1-M2": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C11-T05-L1-M3": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C11-T05-L2-M1": [
    [
      "It came down to the last minute.",
      "最後の最後まで勝負がわからなかった。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C11-T05-L2-M2": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C11-T05-L2-M3": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C11-T05-L3-M1": [
    [
      "It came down to the last minute.",
      "最後の最後まで勝負がわからなかった。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C11-T05-L3-M2": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C11-T05-L3-M3": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C11-T05-L4-M1": [
    [
      "It came down to the last minute.",
      "最後の最後まで勝負がわからなかった。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C11-T05-L4-M2": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C11-T05-L4-M3": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C11-T05-L5-M1": [
    [
      "It came down to the last minute.",
      "最後の最後まで勝負がわからなかった。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C11-T05-L5-M2": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C11-T05-L5-M3": [
    [
      "Have you ever played or watched a really memorable match?",
      "印象に残ってる試合はある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C12-T01-L1-M1": [
    [
      "I usually shop for ... at ...",
      "普段〜は〜で買うよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C12-T01-L1-M2": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C12-T01-L1-M3": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C12-T01-L2-M1": [
    [
      "I usually shop for ... at ...",
      "普段〜は〜で買うよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C12-T01-L2-M2": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C12-T01-L2-M3": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C12-T01-L3-M1": [
    [
      "I usually shop for ... at ...",
      "普段〜は〜で買うよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C12-T01-L3-M2": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C12-T01-L3-M3": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C12-T01-L4-M1": [
    [
      "I usually shop for ... at ...",
      "普段〜は〜で買うよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C12-T01-L4-M2": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C12-T01-L4-M3": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C12-T01-L5-M1": [
    [
      "I usually shop for ... at ...",
      "普段〜は〜で買うよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C12-T01-L5-M2": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C12-T01-L5-M3": [
    [
      "Where do you usually do your shopping?",
      "普段どこで買い物する？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C12-T02-L1-M1": [
    [
      "It's been worth every penny.",
      "払った分だけの価値があったよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C12-T02-L1-M2": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C12-T02-L1-M3": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C12-T02-L2-M1": [
    [
      "It's been worth every penny.",
      "払った分だけの価値があったよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C12-T02-L2-M2": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C12-T02-L2-M3": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C12-T02-L3-M1": [
    [
      "It's been worth every penny.",
      "払った分だけの価値があったよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C12-T02-L3-M2": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C12-T02-L3-M3": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C12-T02-L4-M1": [
    [
      "It's been worth every penny.",
      "払った分だけの価値があったよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C12-T02-L4-M2": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C12-T02-L4-M3": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C12-T02-L5-M1": [
    [
      "It's been worth every penny.",
      "払った分だけの価値があったよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C12-T02-L5-M2": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C12-T02-L5-M3": [
    [
      "What's something you've bought that was really worth it?",
      "買って本当によかったものは？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C12-T03-L1-M1": [
    [
      "I've been trying to cut back on ...",
      "〜への出費を減らそうとしてる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C12-T03-L1-M2": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C12-T03-L1-M3": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C12-T03-L2-M1": [
    [
      "I've been trying to cut back on ...",
      "〜への出費を減らそうとしてる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C12-T03-L2-M2": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C12-T03-L2-M3": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C12-T03-L3-M1": [
    [
      "I've been trying to cut back on ...",
      "〜への出費を減らそうとしてる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C12-T03-L3-M2": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C12-T03-L3-M3": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C12-T03-L4-M1": [
    [
      "I've been trying to cut back on ...",
      "〜への出費を減らそうとしてる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C12-T03-L4-M2": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C12-T03-L4-M3": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C12-T03-L5-M1": [
    [
      "I've been trying to cut back on ...",
      "〜への出費を減らそうとしてる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C12-T03-L5-M2": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C12-T03-L5-M3": [
    [
      "Is there anything you try to save money on?",
      "何か節約してるものはある？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C12-T04-L1-M1": [
    [
      "I usually check the reviews first.",
      "まずレビューを確認するよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C12-T04-L1-M2": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C12-T04-L1-M3": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C12-T04-L2-M1": [
    [
      "I usually check the reviews first.",
      "まずレビューを確認するよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C12-T04-L2-M2": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C12-T04-L2-M3": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C12-T04-L3-M1": [
    [
      "I usually check the reviews first.",
      "まずレビューを確認するよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C12-T04-L3-M2": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C12-T04-L3-M3": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C12-T04-L4-M1": [
    [
      "I usually check the reviews first.",
      "まずレビューを確認するよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C12-T04-L4-M2": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C12-T04-L4-M3": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C12-T04-L5-M1": [
    [
      "I usually check the reviews first.",
      "まずレビューを確認するよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C12-T04-L5-M2": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C12-T04-L5-M3": [
    [
      "Do you prefer shopping online or in person?",
      "ネットと店頭、どっちで買うのが好き？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C12-T05-L1-M1": [
    [
      "I've had my eye on ...",
      "前から〜が気になってる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C12-T05-L1-M2": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C12-T05-L1-M3": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C12-T05-L2-M1": [
    [
      "I've had my eye on ...",
      "前から〜が気になってる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C12-T05-L2-M2": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C12-T05-L2-M3": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C12-T05-L3-M1": [
    [
      "I've had my eye on ...",
      "前から〜が気になってる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C12-T05-L3-M2": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C12-T05-L3-M3": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C12-T05-L4-M1": [
    [
      "I've had my eye on ...",
      "前から〜が気になってる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C12-T05-L4-M2": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C12-T05-L4-M3": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C12-T05-L5-M1": [
    [
      "I've had my eye on ...",
      "前から〜が気になってる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C12-T05-L5-M2": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C12-T05-L5-M3": [
    [
      "Is there anything you're thinking of buying?",
      "何か買おうと思ってるものはある？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C13-T01-L1-M1": [
    [
      "My room is pretty small, but ...",
      "部屋は結構狭いけど〜。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C13-T01-L1-M2": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C13-T01-L1-M3": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C13-T01-L2-M1": [
    [
      "My room is pretty small, but ...",
      "部屋は結構狭いけど〜。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C13-T01-L2-M2": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C13-T01-L2-M3": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C13-T01-L3-M1": [
    [
      "My room is pretty small, but ...",
      "部屋は結構狭いけど〜。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C13-T01-L3-M2": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C13-T01-L3-M3": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C13-T01-L4-M1": [
    [
      "My room is pretty small, but ...",
      "部屋は結構狭いけど〜。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C13-T01-L4-M2": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C13-T01-L4-M3": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C13-T01-L5-M1": [
    [
      "My room is pretty small, but ...",
      "部屋は結構狭いけど〜。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C13-T01-L5-M2": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C13-T01-L5-M3": [
    [
      "What's your room like?",
      "部屋はどんな感じ？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C13-T02-L1-M1": [
    [
      "It's a pretty convenient place to live.",
      "かなり住みやすい場所だよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C13-T02-L1-M2": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C13-T02-L1-M3": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C13-T02-L2-M1": [
    [
      "It's a pretty convenient place to live.",
      "かなり住みやすい場所だよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C13-T02-L2-M2": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C13-T02-L2-M3": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C13-T02-L3-M1": [
    [
      "It's a pretty convenient place to live.",
      "かなり住みやすい場所だよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C13-T02-L3-M2": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C13-T02-L3-M3": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C13-T02-L4-M1": [
    [
      "It's a pretty convenient place to live.",
      "かなり住みやすい場所だよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C13-T02-L4-M2": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C13-T02-L4-M3": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C13-T02-L5-M1": [
    [
      "It's a pretty convenient place to live.",
      "かなり住みやすい場所だよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C13-T02-L5-M2": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C13-T02-L5-M3": [
    [
      "What's the area you live in like?",
      "住んでいる地域はどんな感じ？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C13-T03-L1-M1": [
    [
      "I try to keep on top of the housework.",
      "家事をためないようにしてる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C13-T03-L1-M2": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C13-T03-L1-M3": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C13-T03-L2-M1": [
    [
      "I try to keep on top of the housework.",
      "家事をためないようにしてる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C13-T03-L2-M2": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C13-T03-L2-M3": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C13-T03-L3-M1": [
    [
      "I try to keep on top of the housework.",
      "家事をためないようにしてる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C13-T03-L3-M2": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C13-T03-L3-M3": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C13-T03-L4-M1": [
    [
      "I try to keep on top of the housework.",
      "家事をためないようにしてる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C13-T03-L4-M2": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C13-T03-L4-M3": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C13-T03-L5-M1": [
    [
      "I try to keep on top of the housework.",
      "家事をためないようにしてる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C13-T03-L5-M2": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C13-T03-L5-M3": [
    [
      "How do you usually handle chores?",
      "普段家事はどうしてる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C13-T04-L1-M1": [
    [
      "Location matters a lot to me.",
      "立地はかなり重要なんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C13-T04-L1-M2": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C13-T04-L1-M3": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C13-T04-L2-M1": [
    [
      "Location matters a lot to me.",
      "立地はかなり重要なんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C13-T04-L2-M2": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C13-T04-L2-M3": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C13-T04-L3-M1": [
    [
      "Location matters a lot to me.",
      "立地はかなり重要なんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C13-T04-L3-M2": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C13-T04-L3-M3": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C13-T04-L4-M1": [
    [
      "Location matters a lot to me.",
      "立地はかなり重要なんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C13-T04-L4-M2": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C13-T04-L4-M3": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C13-T04-L5-M1": [
    [
      "Location matters a lot to me.",
      "立地はかなり重要なんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C13-T04-L5-M2": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C13-T04-L5-M3": [
    [
      "What matters most to you when choosing a place to live?",
      "住む場所を選ぶ時一番大事なのは？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C13-T05-L1-M1": [
    [
      "There's a ... within walking distance.",
      "歩いて行けるところに〜がある。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C13-T05-L1-M2": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C13-T05-L1-M3": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C13-T05-L2-M1": [
    [
      "There's a ... within walking distance.",
      "歩いて行けるところに〜がある。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C13-T05-L2-M2": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C13-T05-L2-M3": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C13-T05-L3-M1": [
    [
      "There's a ... within walking distance.",
      "歩いて行けるところに〜がある。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C13-T05-L3-M2": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C13-T05-L3-M3": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C13-T05-L4-M1": [
    [
      "There's a ... within walking distance.",
      "歩いて行けるところに〜がある。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C13-T05-L4-M2": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C13-T05-L4-M3": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C13-T05-L5-M1": [
    [
      "There's a ... within walking distance.",
      "歩いて行けるところに〜がある。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C13-T05-L5-M2": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C13-T05-L5-M3": [
    [
      "What's useful to have close to your home?",
      "家の近くにあると便利なものは？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C14-T01-L1-M1": [
    [
      "I use my phone mostly for ...",
      "スマホは主に〜に使ってる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C14-T01-L1-M2": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C14-T01-L1-M3": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C14-T01-L2-M1": [
    [
      "I use my phone mostly for ...",
      "スマホは主に〜に使ってる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C14-T01-L2-M2": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C14-T01-L2-M3": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C14-T01-L3-M1": [
    [
      "I use my phone mostly for ...",
      "スマホは主に〜に使ってる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C14-T01-L3-M2": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C14-T01-L3-M3": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C14-T01-L4-M1": [
    [
      "I use my phone mostly for ...",
      "スマホは主に〜に使ってる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C14-T01-L4-M2": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C14-T01-L4-M3": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C14-T01-L5-M1": [
    [
      "I use my phone mostly for ...",
      "スマホは主に〜に使ってる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C14-T01-L5-M2": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C14-T01-L5-M3": [
    [
      "What do you use your phone for the most?",
      "スマホを一番何に使う？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C14-T02-L1-M1": [
    [
      "It's my go-to app for ...",
      "〜する時の定番アプリだよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C14-T02-L1-M2": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C14-T02-L1-M3": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C14-T02-L2-M1": [
    [
      "It's my go-to app for ...",
      "〜する時の定番アプリだよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C14-T02-L2-M2": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C14-T02-L2-M3": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C14-T02-L3-M1": [
    [
      "It's my go-to app for ...",
      "〜する時の定番アプリだよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C14-T02-L3-M2": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C14-T02-L3-M3": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C14-T02-L4-M1": [
    [
      "It's my go-to app for ...",
      "〜する時の定番アプリだよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C14-T02-L4-M2": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C14-T02-L4-M3": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C14-T02-L5-M1": [
    [
      "It's my go-to app for ...",
      "〜する時の定番アプリだよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C14-T02-L5-M2": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C14-T02-L5-M3": [
    [
      "What's an app you find really useful?",
      "本当に便利だと思うアプリは？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C14-T03-L1-M1": [
    [
      "I use AI to help me with ...",
      "〜を手伝ってもらうためにAIを使ってる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C14-T03-L1-M2": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C14-T03-L1-M3": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C14-T03-L2-M1": [
    [
      "I use AI to help me with ...",
      "〜を手伝ってもらうためにAIを使ってる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C14-T03-L2-M2": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C14-T03-L2-M3": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C14-T03-L3-M1": [
    [
      "I use AI to help me with ...",
      "〜を手伝ってもらうためにAIを使ってる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C14-T03-L3-M2": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C14-T03-L3-M3": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C14-T03-L4-M1": [
    [
      "I use AI to help me with ...",
      "〜を手伝ってもらうためにAIを使ってる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C14-T03-L4-M2": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C14-T03-L4-M3": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C14-T03-L5-M1": [
    [
      "I use AI to help me with ...",
      "〜を手伝ってもらうためにAIを使ってる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C14-T03-L5-M2": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C14-T03-L5-M3": [
    [
      "Have you found any useful ways to use AI?",
      "AIの便利な使い方を見つけた？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C14-T04-L1-M1": [
    [
      "It saves me a lot of time.",
      "かなり時間の節約になるよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C14-T04-L1-M2": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C14-T04-L1-M3": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C14-T04-L2-M1": [
    [
      "It saves me a lot of time.",
      "かなり時間の節約になるよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C14-T04-L2-M2": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C14-T04-L2-M3": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C14-T04-L3-M1": [
    [
      "It saves me a lot of time.",
      "かなり時間の節約になるよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C14-T04-L3-M2": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C14-T04-L3-M3": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C14-T04-L4-M1": [
    [
      "It saves me a lot of time.",
      "かなり時間の節約になるよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C14-T04-L4-M2": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C14-T04-L4-M3": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C14-T04-L5-M1": [
    [
      "It saves me a lot of time.",
      "かなり時間の節約になるよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C14-T04-L5-M2": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C14-T04-L5-M3": [
    [
      "What appliance could you hardly do without?",
      "ないとかなり困る家電は何？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C14-T05-L1-M1": [
    [
      "I'm curious about how ... works.",
      "〜がどう動くのか気になる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C14-T05-L1-M2": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C14-T05-L1-M3": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C14-T05-L2-M1": [
    [
      "I'm curious about how ... works.",
      "〜がどう動くのか気になる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C14-T05-L2-M2": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C14-T05-L2-M3": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C14-T05-L3-M1": [
    [
      "I'm curious about how ... works.",
      "〜がどう動くのか気になる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C14-T05-L3-M2": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C14-T05-L3-M3": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C14-T05-L4-M1": [
    [
      "I'm curious about how ... works.",
      "〜がどう動くのか気になる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C14-T05-L4-M2": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C14-T05-L4-M3": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C14-T05-L5-M1": [
    [
      "I'm curious about how ... works.",
      "〜がどう動くのか気になる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C14-T05-L5-M2": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C14-T05-L5-M3": [
    [
      "Is there a technology or science topic you're curious about?",
      "気になる技術や科学の話題はある？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C15-T01-L1-M1": [
    [
      "Public transportation is pretty reliable here.",
      "ここは公共交通が結構正確で頼れるよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C15-T01-L1-M2": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C15-T01-L1-M3": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C15-T01-L2-M1": [
    [
      "Public transportation is pretty reliable here.",
      "ここは公共交通が結構正確で頼れるよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C15-T01-L2-M2": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C15-T01-L2-M3": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C15-T01-L3-M1": [
    [
      "Public transportation is pretty reliable here.",
      "ここは公共交通が結構正確で頼れるよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C15-T01-L3-M2": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C15-T01-L3-M3": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C15-T01-L4-M1": [
    [
      "Public transportation is pretty reliable here.",
      "ここは公共交通が結構正確で頼れるよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C15-T01-L4-M2": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C15-T01-L4-M3": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C15-T01-L5-M1": [
    [
      "Public transportation is pretty reliable here.",
      "ここは公共交通が結構正確で頼れるよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C15-T01-L5-M2": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C15-T01-L5-M3": [
    [
      "How good is public transportation where you live?",
      "住んでるところの公共交通はどう？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C15-T02-L1-M1": [
    [
      "You're supposed to ... in public places.",
      "公共の場では〜することになってる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C15-T02-L1-M2": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C15-T02-L1-M3": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C15-T02-L2-M1": [
    [
      "You're supposed to ... in public places.",
      "公共の場では〜することになってる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C15-T02-L2-M2": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C15-T02-L2-M3": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C15-T02-L3-M1": [
    [
      "You're supposed to ... in public places.",
      "公共の場では〜することになってる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C15-T02-L3-M2": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C15-T02-L3-M3": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C15-T02-L4-M1": [
    [
      "You're supposed to ... in public places.",
      "公共の場では〜することになってる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C15-T02-L4-M2": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C15-T02-L4-M3": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C15-T02-L5-M1": [
    [
      "You're supposed to ... in public places.",
      "公共の場では〜することになってる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C15-T02-L5-M2": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C15-T02-L5-M3": [
    [
      "Are there any public rules people tend to follow there?",
      "そこではみんながよく守る公共のルールはある？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C15-T03-L1-M1": [
    [
      "I feel pretty safe walking around here.",
      "ここは歩いていて結構安心できるよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C15-T03-L1-M2": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C15-T03-L1-M3": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C15-T03-L2-M1": [
    [
      "I feel pretty safe walking around here.",
      "ここは歩いていて結構安心できるよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C15-T03-L2-M2": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C15-T03-L2-M3": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C15-T03-L3-M1": [
    [
      "I feel pretty safe walking around here.",
      "ここは歩いていて結構安心できるよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C15-T03-L3-M2": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C15-T03-L3-M3": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C15-T03-L4-M1": [
    [
      "I feel pretty safe walking around here.",
      "ここは歩いていて結構安心できるよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C15-T03-L4-M2": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C15-T03-L4-M3": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C15-T03-L5-M1": [
    [
      "I feel pretty safe walking around here.",
      "ここは歩いていて結構安心できるよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C15-T03-L5-M2": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C15-T03-L5-M3": [
    [
      "Do you feel safe in your neighborhood?",
      "近所は安心して過ごせる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C15-T04-L1-M1": [
    [
      "There's a community event where people ...",
      "地域でみんなが〜するイベントがある。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C15-T04-L1-M2": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C15-T04-L1-M3": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C15-T04-L2-M1": [
    [
      "There's a community event where people ...",
      "地域でみんなが〜するイベントがある。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C15-T04-L2-M2": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C15-T04-L2-M3": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C15-T04-L3-M1": [
    [
      "There's a community event where people ...",
      "地域でみんなが〜するイベントがある。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C15-T04-L3-M2": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C15-T04-L3-M3": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C15-T04-L4-M1": [
    [
      "There's a community event where people ...",
      "地域でみんなが〜するイベントがある。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C15-T04-L4-M2": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C15-T04-L4-M3": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C15-T04-L5-M1": [
    [
      "There's a community event where people ...",
      "地域でみんなが〜するイベントがある。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C15-T04-L5-M2": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C15-T04-L5-M3": [
    [
      "Are there any community events where you live?",
      "住んでるところに地域イベントはある？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C15-T05-L1-M1": [
    [
      "I make use of the local ...",
      "地元の〜を活用してる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C15-T05-L1-M2": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C15-T05-L1-M3": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C15-T05-L2-M1": [
    [
      "I make use of the local ...",
      "地元の〜を活用してる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C15-T05-L2-M2": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C15-T05-L2-M3": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C15-T05-L3-M1": [
    [
      "I make use of the local ...",
      "地元の〜を活用してる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C15-T05-L3-M2": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C15-T05-L3-M3": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C15-T05-L4-M1": [
    [
      "I make use of the local ...",
      "地元の〜を活用してる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C15-T05-L4-M2": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C15-T05-L4-M3": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C15-T05-L5-M1": [
    [
      "I make use of the local ...",
      "地元の〜を活用してる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C15-T05-L5-M2": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C15-T05-L5-M3": [
    [
      "What public facilities do you use most often?",
      "どんな公共施設をよく使う？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C16-T01-L1-M1": [
    [
      "I'm more of a summer person.",
      "どちらかというと夏が好き。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C16-T01-L1-M2": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C16-T01-L1-M3": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C16-T01-L2-M1": [
    [
      "I'm more of a summer person.",
      "どちらかというと夏が好き。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C16-T01-L2-M2": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C16-T01-L2-M3": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C16-T01-L3-M1": [
    [
      "I'm more of a summer person.",
      "どちらかというと夏が好き。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C16-T01-L3-M2": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C16-T01-L3-M3": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C16-T01-L4-M1": [
    [
      "I'm more of a summer person.",
      "どちらかというと夏が好き。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C16-T01-L4-M2": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C16-T01-L4-M3": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C16-T01-L5-M1": [
    [
      "I'm more of a summer person.",
      "どちらかというと夏が好き。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C16-T01-L5-M2": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C16-T01-L5-M3": [
    [
      "What's your favorite time of year?",
      "一年でどの時期が一番好き？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C16-T02-L1-M1": [
    [
      "The weather can be pretty unpredictable here.",
      "ここの天気は結構変わりやすいんだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C16-T02-L1-M2": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C16-T02-L1-M3": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C16-T02-L2-M1": [
    [
      "The weather can be pretty unpredictable here.",
      "ここの天気は結構変わりやすいんだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C16-T02-L2-M2": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C16-T02-L2-M3": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C16-T02-L3-M1": [
    [
      "The weather can be pretty unpredictable here.",
      "ここの天気は結構変わりやすいんだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C16-T02-L3-M2": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C16-T02-L3-M3": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C16-T02-L4-M1": [
    [
      "The weather can be pretty unpredictable here.",
      "ここの天気は結構変わりやすいんだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C16-T02-L4-M2": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C16-T02-L4-M3": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C16-T02-L5-M1": [
    [
      "The weather can be pretty unpredictable here.",
      "ここの天気は結構変わりやすいんだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C16-T02-L5-M2": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C16-T02-L5-M3": [
    [
      "What's the weather usually like where you live?",
      "住んでるところは普段どんな天気？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C16-T03-L1-M1": [
    [
      "I love being out in nature.",
      "自然の中にいるのが大好き。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C16-T03-L1-M2": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C16-T03-L1-M3": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C16-T03-L2-M1": [
    [
      "I love being out in nature.",
      "自然の中にいるのが大好き。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C16-T03-L2-M2": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C16-T03-L2-M3": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C16-T03-L3-M1": [
    [
      "I love being out in nature.",
      "自然の中にいるのが大好き。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C16-T03-L3-M2": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C16-T03-L3-M3": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C16-T03-L4-M1": [
    [
      "I love being out in nature.",
      "自然の中にいるのが大好き。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C16-T03-L4-M2": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C16-T03-L4-M3": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C16-T03-L5-M1": [
    [
      "I love being out in nature.",
      "自然の中にいるのが大好き。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C16-T03-L5-M2": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C16-T03-L5-M3": [
    [
      "Are you more of a beach person or a mountain person?",
      "海派？山派？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C16-T04-L1-M1": [
    [
      "We separate our trash into ...",
      "ごみは〜に分別するよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C16-T04-L1-M2": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C16-T04-L1-M3": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C16-T04-L2-M1": [
    [
      "We separate our trash into ...",
      "ごみは〜に分別するよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C16-T04-L2-M2": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C16-T04-L2-M3": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C16-T04-L3-M1": [
    [
      "We separate our trash into ...",
      "ごみは〜に分別するよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C16-T04-L3-M2": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C16-T04-L3-M3": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C16-T04-L4-M1": [
    [
      "We separate our trash into ...",
      "ごみは〜に分別するよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C16-T04-L4-M2": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C16-T04-L4-M3": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C16-T04-L5-M1": [
    [
      "We separate our trash into ...",
      "ごみは〜に分別するよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C16-T04-L5-M2": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C16-T04-L5-M3": [
    [
      "How do people recycle where you live?",
      "住んでるところではどうリサイクルしてる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C16-T05-L1-M1": [
    [
      "I try not to waste water or electricity.",
      "水や電気を無駄にしないようにしてる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C16-T05-L1-M2": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C16-T05-L1-M3": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C16-T05-L2-M1": [
    [
      "I try not to waste water or electricity.",
      "水や電気を無駄にしないようにしてる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C16-T05-L2-M2": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C16-T05-L2-M3": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C16-T05-L3-M1": [
    [
      "I try not to waste water or electricity.",
      "水や電気を無駄にしないようにしてる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C16-T05-L3-M2": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C16-T05-L3-M3": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C16-T05-L4-M1": [
    [
      "I try not to waste water or electricity.",
      "水や電気を無駄にしないようにしてる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C16-T05-L4-M2": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C16-T05-L4-M3": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C16-T05-L5-M1": [
    [
      "I try not to waste water or electricity.",
      "水や電気を無駄にしないようにしてる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C16-T05-L5-M2": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C16-T05-L5-M3": [
    [
      "Do you do anything to save energy at home?",
      "家で節電のために何かしてる？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C17-T01-L1-M1": [
    [
      "I used to spend hours ...ing.",
      "昔は何時間も〜してたよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C17-T01-L1-M2": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C17-T01-L1-M3": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C17-T01-L2-M1": [
    [
      "I used to spend hours ...ing.",
      "昔は何時間も〜してたよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C17-T01-L2-M2": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C17-T01-L2-M3": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C17-T01-L3-M1": [
    [
      "I used to spend hours ...ing.",
      "昔は何時間も〜してたよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C17-T01-L3-M2": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C17-T01-L3-M3": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C17-T01-L4-M1": [
    [
      "I used to spend hours ...ing.",
      "昔は何時間も〜してたよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C17-T01-L4-M2": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C17-T01-L4-M3": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C17-T01-L5-M1": [
    [
      "I used to spend hours ...ing.",
      "昔は何時間も〜してたよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C17-T01-L5-M2": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C17-T01-L5-M3": [
    [
      "What did you do for fun as a kid?",
      "子どもの頃は何をして遊んでた？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C17-T02-L1-M1": [
    [
      "One thing I remember from school is ...",
      "学校の思い出の一つは〜だよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C17-T02-L1-M2": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C17-T02-L1-M3": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C17-T02-L2-M1": [
    [
      "One thing I remember from school is ...",
      "学校の思い出の一つは〜だよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C17-T02-L2-M2": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C17-T02-L2-M3": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C17-T02-L3-M1": [
    [
      "One thing I remember from school is ...",
      "学校の思い出の一つは〜だよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C17-T02-L3-M2": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C17-T02-L3-M3": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C17-T02-L4-M1": [
    [
      "One thing I remember from school is ...",
      "学校の思い出の一つは〜だよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C17-T02-L4-M2": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C17-T02-L4-M3": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C17-T02-L5-M1": [
    [
      "One thing I remember from school is ...",
      "学校の思い出の一つは〜だよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C17-T02-L5-M2": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C17-T02-L5-M3": [
    [
      "What's one of your favorite memories from school?",
      "学校時代のお気に入りの思い出は？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C17-T03-L1-M1": [
    [
      "I learned the hard way that ...",
      "失敗を通じて〜と学んだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C17-T03-L1-M2": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C17-T03-L1-M3": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C17-T03-L2-M1": [
    [
      "I learned the hard way that ...",
      "失敗を通じて〜と学んだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C17-T03-L2-M2": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C17-T03-L2-M3": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C17-T03-L3-M1": [
    [
      "I learned the hard way that ...",
      "失敗を通じて〜と学んだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C17-T03-L3-M2": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C17-T03-L3-M3": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C17-T03-L4-M1": [
    [
      "I learned the hard way that ...",
      "失敗を通じて〜と学んだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C17-T03-L4-M2": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C17-T03-L4-M3": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C17-T03-L5-M1": [
    [
      "I learned the hard way that ...",
      "失敗を通じて〜と学んだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C17-T03-L5-M2": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C17-T03-L5-M3": [
    [
      "Have you ever learned something from a mistake?",
      "失敗から何か学んだことはある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C17-T04-L1-M1": [
    [
      "I'd never done it before.",
      "それまではやったことがなかったんだ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C17-T04-L1-M2": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C17-T04-L1-M3": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C17-T04-L2-M1": [
    [
      "I'd never done it before.",
      "それまではやったことがなかったんだ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C17-T04-L2-M2": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C17-T04-L2-M3": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C17-T04-L3-M1": [
    [
      "I'd never done it before.",
      "それまではやったことがなかったんだ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C17-T04-L3-M2": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C17-T04-L3-M3": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C17-T04-L4-M1": [
    [
      "I'd never done it before.",
      "それまではやったことがなかったんだ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C17-T04-L4-M2": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C17-T04-L4-M3": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C17-T04-L5-M1": [
    [
      "I'd never done it before.",
      "それまではやったことがなかったんだ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C17-T04-L5-M2": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C17-T04-L5-M3": [
    [
      "What's something you tried for the first time?",
      "初めて挑戦したことって何？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C17-T05-L1-M1": [
    [
      "That was a turning point for me.",
      "それが自分の転機だった。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C17-T05-L1-M2": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C17-T05-L1-M3": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C17-T05-L2-M1": [
    [
      "That was a turning point for me.",
      "それが自分の転機だった。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C17-T05-L2-M2": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C17-T05-L2-M3": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C17-T05-L3-M1": [
    [
      "That was a turning point for me.",
      "それが自分の転機だった。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C17-T05-L3-M2": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C17-T05-L3-M3": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C17-T05-L4-M1": [
    [
      "That was a turning point for me.",
      "それが自分の転機だった。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C17-T05-L4-M2": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C17-T05-L4-M3": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C17-T05-L5-M1": [
    [
      "That was a turning point for me.",
      "それが自分の転機だった。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C17-T05-L5-M2": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C17-T05-L5-M3": [
    [
      "Has anything changed your daily life in a big way?",
      "日々の生活が大きく変わったことはある？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C18-T01-L1-M1": [
    [
      "My goal for this month is to ...",
      "今月の目標は〜すること。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C18-T01-L1-M2": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C18-T01-L1-M3": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C18-T01-L2-M1": [
    [
      "My goal for this month is to ...",
      "今月の目標は〜すること。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C18-T01-L2-M2": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C18-T01-L2-M3": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C18-T01-L3-M1": [
    [
      "My goal for this month is to ...",
      "今月の目標は〜すること。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C18-T01-L3-M2": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C18-T01-L3-M3": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C18-T01-L4-M1": [
    [
      "My goal for this month is to ...",
      "今月の目標は〜すること。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C18-T01-L4-M2": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C18-T01-L4-M3": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C18-T01-L5-M1": [
    [
      "My goal for this month is to ...",
      "今月の目標は〜すること。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C18-T01-L5-M2": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C18-T01-L5-M3": [
    [
      "Is there anything you want to get done this month?",
      "今月やり遂げたいことはある？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C18-T02-L1-M1": [
    [
      "I'd love to live somewhere with ...",
      "〜があるところに住みたいな。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C18-T02-L1-M2": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C18-T02-L1-M3": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C18-T02-L2-M1": [
    [
      "I'd love to live somewhere with ...",
      "〜があるところに住みたいな。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C18-T02-L2-M2": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C18-T02-L2-M3": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C18-T02-L3-M1": [
    [
      "I'd love to live somewhere with ...",
      "〜があるところに住みたいな。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C18-T02-L3-M2": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C18-T02-L3-M3": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C18-T02-L4-M1": [
    [
      "I'd love to live somewhere with ...",
      "〜があるところに住みたいな。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C18-T02-L4-M2": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C18-T02-L4-M3": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C18-T02-L5-M1": [
    [
      "I'd love to live somewhere with ...",
      "〜があるところに住みたいな。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C18-T02-L5-M2": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C18-T02-L5-M3": [
    [
      "Where would you like to live in the future?",
      "将来どこに住みたい？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C18-T03-L1-M1": [
    [
      "I'm trying to make a habit of ...ing.",
      "〜を習慣にしようとしてる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C18-T03-L1-M2": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C18-T03-L1-M3": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C18-T03-L2-M1": [
    [
      "I'm trying to make a habit of ...ing.",
      "〜を習慣にしようとしてる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C18-T03-L2-M2": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C18-T03-L2-M3": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C18-T03-L3-M1": [
    [
      "I'm trying to make a habit of ...ing.",
      "〜を習慣にしようとしてる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C18-T03-L3-M2": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C18-T03-L3-M3": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C18-T03-L4-M1": [
    [
      "I'm trying to make a habit of ...ing.",
      "〜を習慣にしようとしてる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C18-T03-L4-M2": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C18-T03-L4-M3": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C18-T03-L5-M1": [
    [
      "I'm trying to make a habit of ...ing.",
      "〜を習慣にしようとしてる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C18-T03-L5-M2": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C18-T03-L5-M3": [
    [
      "Is there a habit you'd like to build?",
      "身につけたい習慣はある？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C18-T04-L1-M1": [
    [
      "I'd like to eventually work in ...",
      "将来的には〜の分野で働きたい。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C18-T04-L1-M2": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C18-T04-L1-M3": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C18-T04-L2-M1": [
    [
      "I'd like to eventually work in ...",
      "将来的には〜の分野で働きたい。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C18-T04-L2-M2": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C18-T04-L2-M3": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C18-T04-L3-M1": [
    [
      "I'd like to eventually work in ...",
      "将来的には〜の分野で働きたい。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C18-T04-L3-M2": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C18-T04-L3-M3": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C18-T04-L4-M1": [
    [
      "I'd like to eventually work in ...",
      "将来的には〜の分野で働きたい。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C18-T04-L4-M2": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C18-T04-L4-M3": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C18-T04-L5-M1": [
    [
      "I'd like to eventually work in ...",
      "将来的には〜の分野で働きたい。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C18-T04-L5-M2": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C18-T04-L5-M3": [
    [
      "What do you hope to do for work someday?",
      "将来どんな仕事をしたい？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C18-T05-L1-M1": [
    [
      "It's on my bucket list.",
      "いつかやりたいことリストに入ってる。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C18-T05-L1-M2": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C18-T05-L1-M3": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C18-T05-L2-M1": [
    [
      "It's on my bucket list.",
      "いつかやりたいことリストに入ってる。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C18-T05-L2-M2": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C18-T05-L2-M3": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C18-T05-L3-M1": [
    [
      "It's on my bucket list.",
      "いつかやりたいことリストに入ってる。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C18-T05-L3-M2": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C18-T05-L3-M3": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C18-T05-L4-M1": [
    [
      "It's on my bucket list.",
      "いつかやりたいことリストに入ってる。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C18-T05-L4-M2": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C18-T05-L4-M3": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C18-T05-L5-M1": [
    [
      "It's on my bucket list.",
      "いつかやりたいことリストに入ってる。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C18-T05-L5-M2": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C18-T05-L5-M3": [
    [
      "What's something you've always wanted to try?",
      "ずっとやってみたいと思ってることは？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C19-T01-L1-M1": [
    [
      "It helps me clear my head.",
      "頭がすっきりするんだ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C19-T01-L1-M2": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C19-T01-L1-M3": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C19-T01-L2-M1": [
    [
      "It helps me clear my head.",
      "頭がすっきりするんだ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C19-T01-L2-M2": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C19-T01-L2-M3": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C19-T01-L3-M1": [
    [
      "It helps me clear my head.",
      "頭がすっきりするんだ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C19-T01-L3-M2": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C19-T01-L3-M3": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C19-T01-L4-M1": [
    [
      "It helps me clear my head.",
      "頭がすっきりするんだ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C19-T01-L4-M2": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C19-T01-L4-M3": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C19-T01-L5-M1": [
    [
      "It helps me clear my head.",
      "頭がすっきりするんだ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C19-T01-L5-M2": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C19-T01-L5-M3": [
    [
      "What helps you relax after a long day?",
      "長い一日の後どうやってリラックスする？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C19-T02-L1-M1": [
    [
      "It really made my day.",
      "すごく嬉しい気分になったよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C19-T02-L1-M2": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C19-T02-L1-M3": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C19-T02-L2-M1": [
    [
      "It really made my day.",
      "すごく嬉しい気分になったよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C19-T02-L2-M2": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C19-T02-L2-M3": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C19-T02-L3-M1": [
    [
      "It really made my day.",
      "すごく嬉しい気分になったよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C19-T02-L3-M2": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C19-T02-L3-M3": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C19-T02-L4-M1": [
    [
      "It really made my day.",
      "すごく嬉しい気分になったよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C19-T02-L4-M2": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C19-T02-L4-M3": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C19-T02-L5-M1": [
    [
      "It really made my day.",
      "すごく嬉しい気分になったよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C19-T02-L5-M2": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C19-T02-L5-M3": [
    [
      "What's something that made you happy recently?",
      "最近嬉しかったことは何？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C19-T03-L1-M1": [
    [
      "It keeps me going.",
      "それが原動力になってる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C19-T03-L1-M2": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C19-T03-L1-M3": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C19-T03-L2-M1": [
    [
      "It keeps me going.",
      "それが原動力になってる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C19-T03-L2-M2": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C19-T03-L2-M3": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C19-T03-L3-M1": [
    [
      "It keeps me going.",
      "それが原動力になってる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C19-T03-L3-M2": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C19-T03-L3-M3": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C19-T03-L4-M1": [
    [
      "It keeps me going.",
      "それが原動力になってる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C19-T03-L4-M2": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C19-T03-L4-M3": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C19-T03-L5-M1": [
    [
      "It keeps me going.",
      "それが原動力になってる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C19-T03-L5-M2": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C19-T03-L5-M3": [
    [
      "What keeps you motivated?",
      "何がやる気を保ってくれる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C19-T04-L1-M1": [
    [
      "What matters most to me is ...",
      "自分にとって一番大事なのは〜。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C19-T04-L1-M2": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C19-T04-L1-M3": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C19-T04-L2-M1": [
    [
      "What matters most to me is ...",
      "自分にとって一番大事なのは〜。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C19-T04-L2-M2": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C19-T04-L2-M3": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C19-T04-L3-M1": [
    [
      "What matters most to me is ...",
      "自分にとって一番大事なのは〜。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C19-T04-L3-M2": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C19-T04-L3-M3": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C19-T04-L4-M1": [
    [
      "What matters most to me is ...",
      "自分にとって一番大事なのは〜。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C19-T04-L4-M2": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C19-T04-L4-M3": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C19-T04-L5-M1": [
    [
      "What matters most to me is ...",
      "自分にとって一番大事なのは〜。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C19-T04-L5-M2": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C19-T04-L5-M3": [
    [
      "What matters most to you in everyday life?",
      "普段の生活で何を一番大切にしてる？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C19-T05-L1-M1": [
    [
      "I feel more confident when ...",
      "〜の時は自信が持てる。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C19-T05-L1-M2": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C19-T05-L1-M3": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C19-T05-L2-M1": [
    [
      "I feel more confident when ...",
      "〜の時は自信が持てる。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C19-T05-L2-M2": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C19-T05-L2-M3": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C19-T05-L3-M1": [
    [
      "I feel more confident when ...",
      "〜の時は自信が持てる。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C19-T05-L3-M2": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C19-T05-L3-M3": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C19-T05-L4-M1": [
    [
      "I feel more confident when ...",
      "〜の時は自信が持てる。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C19-T05-L4-M2": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C19-T05-L4-M3": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C19-T05-L5-M1": [
    [
      "I feel more confident when ...",
      "〜の時は自信が持てる。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C19-T05-L5-M2": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C19-T05-L5-M3": [
    [
      "When do you feel most confident?",
      "どんな時に一番自信を感じる？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C20-T01-L1-M1": [
    [
      "I like to plan things out in advance.",
      "前もって計画するのが好き。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C20-T01-L1-M2": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C20-T01-L1-M3": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C20-T01-L2-M1": [
    [
      "I like to plan things out in advance.",
      "前もって計画するのが好き。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C20-T01-L2-M2": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C20-T01-L2-M3": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C20-T01-L3-M1": [
    [
      "I like to plan things out in advance.",
      "前もって計画するのが好き。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C20-T01-L3-M2": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C20-T01-L3-M3": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C20-T01-L4-M1": [
    [
      "I like to plan things out in advance.",
      "前もって計画するのが好き。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C20-T01-L4-M2": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C20-T01-L4-M3": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C20-T01-L5-M1": [
    [
      "I like to plan things out in advance.",
      "前もって計画するのが好き。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C20-T01-L5-M2": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C20-T01-L5-M3": [
    [
      "Are you much of a planner?",
      "計画を立てる方？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C20-T02-L1-M1": [
    [
      "I usually weigh my options first.",
      "普段はまず選択肢を比較するよ。"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C20-T02-L1-M2": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C20-T02-L1-M3": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C20-T02-L2-M1": [
    [
      "I usually weigh my options first.",
      "普段はまず選択肢を比較するよ。"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C20-T02-L2-M2": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C20-T02-L2-M3": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C20-T02-L3-M1": [
    [
      "I usually weigh my options first.",
      "普段はまず選択肢を比較するよ。"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C20-T02-L3-M2": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C20-T02-L3-M3": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C20-T02-L4-M1": [
    [
      "I usually weigh my options first.",
      "普段はまず選択肢を比較するよ。"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C20-T02-L4-M2": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C20-T02-L4-M3": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C20-T02-L5-M1": [
    [
      "I usually weigh my options first.",
      "普段はまず選択肢を比較するよ。"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C20-T02-L5-M2": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C20-T02-L5-M3": [
    [
      "How do you decide when you're torn between two options?",
      "二択で迷った時どう決める？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C20-T03-L1-M1": [
    [
      "I usually reach out to ... when I get stuck.",
      "困った時は普段〜に相談するよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C20-T03-L1-M2": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C20-T03-L1-M3": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C20-T03-L2-M1": [
    [
      "I usually reach out to ... when I get stuck.",
      "困った時は普段〜に相談するよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C20-T03-L2-M2": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C20-T03-L2-M3": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C20-T03-L3-M1": [
    [
      "I usually reach out to ... when I get stuck.",
      "困った時は普段〜に相談するよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C20-T03-L3-M2": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C20-T03-L3-M3": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C20-T03-L4-M1": [
    [
      "I usually reach out to ... when I get stuck.",
      "困った時は普段〜に相談するよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C20-T03-L4-M2": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C20-T03-L4-M3": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C20-T03-L5-M1": [
    [
      "I usually reach out to ... when I get stuck.",
      "困った時は普段〜に相談するよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C20-T03-L5-M2": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C20-T03-L5-M3": [
    [
      "Who do you turn to when you need help?",
      "助けが必要な時は誰に相談する？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ],
  "C20-T04-L1-M1": [
    [
      "Does that work for you?",
      "それで都合いい？"
    ],
    [
      "I usually ...",
      "普段は〜するよ。"
    ]
  ],
  "C20-T04-L1-M2": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "How often do you do that?",
      "どれくらいの頻度でそれをする？"
    ]
  ],
  "C20-T04-L1-M3": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "I’m the same way. / I’m a little different.",
      "自分も同じだよ。／自分はちょっと違うかな。"
    ]
  ],
  "C20-T04-L2-M1": [
    [
      "Does that work for you?",
      "それで都合いい？"
    ],
    [
      "One of the main reasons is that ...",
      "主な理由の一つは〜なんだ。"
    ]
  ],
  "C20-T04-L2-M2": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "What makes you feel that way?",
      "どうしてそう思うの？"
    ]
  ],
  "C20-T04-L2-M3": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "I can see why. For me, though, ...",
      "そう思う理由はわかるよ。ただ自分の場合は〜。"
    ]
  ],
  "C20-T04-L3-M1": [
    [
      "Does that work for you?",
      "それで都合いい？"
    ],
    [
      "The other day, I ..., and I felt ...",
      "この前〜して、その時は〜と感じたよ。"
    ]
  ],
  "C20-T04-L3-M2": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "Can you tell me about a time when you ...?",
      "〜した時のことを教えてくれる？"
    ]
  ],
  "C20-T04-L3-M3": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "That reminds me of a time when I ...",
      "それを聞いて、自分が〜した時のことを思い出した。"
    ]
  ],
  "C20-T04-L4-M1": [
    [
      "Does that work for you?",
      "それで都合いい？"
    ],
    [
      "I used to ..., but these days ...",
      "以前は〜してたけど、最近は〜。"
    ]
  ],
  "C20-T04-L4-M2": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "Has that changed much over time?",
      "それは時間が経って結構変わった？"
    ]
  ],
  "C20-T04-L4-M3": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "Compared with before, I’d say ...",
      "前と比べると、〜だと思う。"
    ]
  ],
  "C20-T04-L5-M1": [
    [
      "Does that work for you?",
      "それで都合いい？"
    ],
    [
      "If that were the case, I’d probably ... because ...",
      "もしそうだったら、たぶん〜するよ。理由は〜。"
    ]
  ],
  "C20-T04-L5-M2": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "What would you do in that situation, and why?",
      "その状況ならどうする？それはなぜ？"
    ]
  ],
  "C20-T04-L5-M3": [
    [
      "How do you usually make plans with friends?",
      "友達とは普段どうやって予定を決める？"
    ],
    [
      "Given what you said, one thing you could consider is ...",
      "今の話を踏まえると、〜という選択肢もありそうだね。"
    ]
  ],
  "C20-T05-L1-M1": [
    [
      "I usually deal with it by ...ing.",
      "普段は〜して対処するよ。"
    ],
    [
      "Most of the time, I ...",
      "大抵は〜するよ。"
    ]
  ],
  "C20-T05-L1-M2": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "What’s that like for you?",
      "君の場合はどんな感じ？"
    ]
  ],
  "C20-T05-L1-M3": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "That’s where we differ, I guess.",
      "そこが自分たちの違いみたいだね。"
    ]
  ],
  "C20-T05-L2-M1": [
    [
      "I usually deal with it by ...ing.",
      "普段は〜して対処するよ。"
    ],
    [
      "What I like about it is ...",
      "いいと思うところは〜だよ。"
    ]
  ],
  "C20-T05-L2-M2": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "What made you choose that?",
      "それを選んだきっかけは何？"
    ]
  ],
  "C20-T05-L2-M3": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "I feel the same, mainly because ...",
      "自分も同じ気持ちだよ。主な理由は〜。"
    ]
  ],
  "C20-T05-L3-M1": [
    [
      "I usually deal with it by ...ing.",
      "普段は〜して対処するよ。"
    ],
    [
      "One time, I ..., which ...",
      "ある時〜したんだけど、それで〜。"
    ]
  ],
  "C20-T05-L3-M2": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "What happened the last time you ...?",
      "最後に〜した時は何があった？"
    ]
  ],
  "C20-T05-L3-M3": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "I had a similar experience when ...",
      "〜した時、自分も似た経験があるよ。"
    ]
  ],
  "C20-T05-L4-M1": [
    [
      "I usually deal with it by ...ing.",
      "普段は〜して対処するよ。"
    ],
    [
      "Back then, I ..., whereas now ...",
      "当時は〜してたけど、今は〜。"
    ]
  ],
  "C20-T05-L4-M2": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "What’s different about it now?",
      "今は何が違うの？"
    ]
  ],
  "C20-T05-L4-M3": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "It sounds like we’ve changed in different ways.",
      "お互い違う変化をしてきたみたいだね。"
    ]
  ],
  "C20-T05-L5-M1": [
    [
      "I usually deal with it by ...ing.",
      "普段は〜して対処するよ。"
    ],
    [
      "If I had to make that choice, I’d go with ...",
      "もしそういう選択をしなきゃいけないなら、〜にするよ。"
    ]
  ],
  "C20-T05-L5-M2": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "If you had to choose, what would you go for?",
      "選ばなきゃいけないなら何にする？"
    ]
  ],
  "C20-T05-L5-M3": [
    [
      "What's a small problem you run into a lot?",
      "よく遭遇するちょっとした問題は何？"
    ],
    [
      "Another way to look at it might be ...",
      "別の見方をすると〜かもしれないね。"
    ]
  ]
});
