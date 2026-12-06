'use strict';
// Keep this flow local: the original conversation analysis is already saved.
window.PostTraining=(()=>{
  const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const arr=x=>Array.isArray(x)?x:[];
  let current=null,key='',send=null,submitting=false;
  const dialog=$('post-training');
  function corrections(a){
    const items=[...arr(a.grammar).map(x=>({...x,type:'文法ミス',note:x.reason_ja||x.rule_ja})),...arr(a.naturalness).map(x=>({...x,type:'表現改善',note:x.nuance_ja})),...arr(a.disfluencies).filter(x=>x.corrected).map(x=>({...x,original:x.actual_text,type:'言いよどみ',note:x.advice_ja}))];
    const seen=new Set();return items.filter(x=>{const k=String(x.original)+'\n'+String(x.corrected);if(!x.corrected||seen.has(k))return false;seen.add(k);return true});
  }
  function hero(img,headline,summary){return `<section class="post-hero"><div class="post-portrait"><img src="/assets/${img}" alt="教官"></div><div class="post-command"><h2>${esc(headline)}</h2>${summary?`<p>${esc(summary)}</p>`:''}</div></section>`}
  function heading(text,n){return `<h2 class="post-section-title">${esc(text)} <span>${n}件</span></h2>`}
  function correctionAdvice(x){
    // Keep useful instruction, not repeated fragments of the two full sentences.
    const notes=[...new Set(arr(x.changes).map(c=>String(c?.why_ja||'').trim()).filter(Boolean))];
    if(!notes.length&&String(x.note||'').trim())notes.push(String(x.note).trim());
    return notes.map(note=>`<p class="post-note">${esc(note)}</p>`).join('');
  }
  function missionSection(rows){
    const pass=rows.filter(x=>x.status==='PASS').length,hold=rows.filter(x=>x.status==='HOLD').length,fail=rows.length-pass-hold;
    return rows.length?`<section class="post-section"><h2 class="post-section-title">任務結果 <span>${rows.length}件</span></h2><p class="post-mission-result">達成 ${pass}件　<span>不合格 ${fail}件</span>${hold?`　<small>保留 ${hold}件</small>`:''}</p>${rows.map(x=>`<div class="post-mission-line"><b>#${String(x.mission_id).padStart(3,'0')}</b><span class="${x.status==='PASS'?'post-right':x.status==='HOLD'?'post-neutral':'post-wrong'}">${x.status==='PASS'?'達成':x.status==='HOLD'?'保留':'不合格'}</span><div><strong lang="en">${esc(x.phrase||x.objective||'')}</strong>${x.attempt_stage?`<p>Lv.${x.attempt_stage} · ${esc(['','表現','表現 ＋ 理由','表現 ＋ 理由 ＋ 具体例'][x.attempt_stage]||'')}</p>`:''}${x.actual_phrase?`<p><small>実際の発言</small><br><span class="${x.status==='PASS'?'post-right':'post-wrong'}" lang="en">${esc(x.actual_phrase)}</span></p>`:''}${x.status!=='PASS'&&x.corrected_phrase?`<p><small>${['reason','example','objective'].includes(x.issue)?'任務達成例':'修正後'}</small><br><span class="post-right" lang="en">${esc(x.corrected_phrase)}</span></p>`:''}${!x.actual_phrase&&x.status!=='PASS'?`<p>${esc(x.status==='UNATTEMPTED'?'対象の発言なし。':x.reason||'')}</p>`:''}</div></div>`).join('')}</section>`:'';
  }
  function instruction(a,rows,sid){
    const errors=arr(a.grammar),natural=arr(a.naturalness),hes=arr(a.disfluencies),items=corrections(a);
    const list=items.map(x=>`<article class="post-correction"><div class="post-tag ${x.type==='文法ミス'?'bad':'neutral'}">${x.type}</div><div class="post-pair"><p><small>実際の発言</small><span class="post-wrong" lang="en">${esc(x.original)}</span></p><p><small>修正後</small><span class="post-right" lang="en">${esc(x.corrected)}</span></p></div>${x.japanese_translation?`<p class="post-translation">${esc(x.japanese_translation)}</p>`:''}${correctionAdvice(x)}</article>`).join('');
    const issues=arr(a.analysis_issues),partial=issues.length>0;
    const pass=rows.filter(x=>x.status==='PASS').length;
    const shown=n=>partial&&!n?'未確認':String(n);
    const advice=a.summary_ja||'具体的な会話の指導記録はない。';
    return hero('coach-instruction.png?v=20261125-jp-instructor','会話を深掘りせよ。',advice)+`<div class="post-stats"><div><strong>${shown(errors.length)}</strong><span>文法ミス</span></div><div><strong>${shown(natural.length)}</strong><span>表現改善</span></div><div><strong>${pass}</strong><span>任務達成</span></div></div>`+
      `<section class="post-section">${heading('修正すべき発言',items.length)}${list||(partial?'<p>修正文を取得できていない。</p>':'<p>今回、明確な文法ミス・表現改善は検出されなかった。</p>')}</section>`+
      missionSection(rows)+
      (hes.filter(x=>!x.corrected).length?`<section class="post-section">${heading('言いよどみ',hes.filter(x=>!x.corrected).length)}${hes.filter(x=>!x.corrected).map(x=>`<article class="post-extra"><p class="post-wrong" lang="en">${esc(x.actual_text)}</p><p>${esc(x.advice_ja)}</p></article>`).join('')}</section>`:'');
  }
  function practice(a){const items=corrections(a);return hero('coach-drill.png?v=20261125-jp-instructor',items.length?'これらを10回ずつ声に出して言え！':arr(a.analysis_issues).length?'修正文を確認できなかった。':'今回の確認は以上だ。',items.length?'全て言い終えてから訓練を終了せよ。':arr(a.analysis_issues).length?'確認できた指導を振り返ってから終了せよ。':'次の会話でも正確な英語を使え。')+`<section class="post-section">${heading('反復するフレーズ',items.length)}${items.map((x,i)=>`<article class="post-repeat"><div class="post-repeat-num">${String(i+1).padStart(2,'0')}</div><div><p class="post-repeat-answer" lang="en">${esc(x.corrected)}</p><p class="post-translation">${esc(x.japanese_translation||'日本語訳は取得できていない。')}</p><p class="post-repeat-original"><small>実際に言った英語</small><span lang="en">${esc(x.original)}</span></p></div></article>`).join('')||(arr(a.analysis_issues).length?'<p>修正文を取得できていない。確認できない英文は捏造しない。</p>':'<p>反復する修正英文はない。訓練を終了せよ。</p>')}</section>`}
  function controls(stage){const step=$('post-step1');step.tabIndex=stage==='practice'?0:-1;if(step.setAttribute)step.setAttribute('role',stage==='practice'?'button':'presentation')}
  function render(p){
    current=p;
    if(!p){if(dialog.open)dialog.close();key='';return}
    if(!dialog.open)dialog.showModal();
    const stage=p.stage==='practice'?'practice':'instruction',nextKey=JSON.stringify(p);
    if(nextKey===key)return;key=nextKey;
    $('post-title').textContent=stage==='practice'?'反省訓練':'教官の指導';
    $('post-step1').classList.toggle('current',stage==='instruction');$('post-step2').classList.toggle('current',stage==='practice');
    controls(stage);
    const button=$('post-action'),a=p.result||{};
    if(p.status==='waiting'){$('post-body').innerHTML=hero('coach-instruction.png?v=20261125-jp-instructor','会話の結果を確認している。','指導が出るまで待機せよ。');button.textContent='分析中…';button.disabled=true;return}
    if(p.status==='error'){$('post-body').innerHTML=hero('coach-instruction.png?v=20261125-jp-instructor','会話の分析を完了できなかった。','接続を確認し、分析を再試行せよ。');button.textContent='分析を再試行';button.disabled=submitting;return}
    $('post-body').innerHTML=stage==='practice'?practice(a):p.status==='empty'?hero('coach-instruction.png?v=20261125-jp-instructor','自分の英語発話を確認できなかった。','次の会話ではマイクの入力を確認せよ。')+missionSection(arr(p.mission_results)):instruction(a,arr(p.mission_results),p.sid);
    button.textContent=stage==='practice'?'訓練終了':'反省訓練';button.disabled=submitting;
    $('post-scroll').scrollTop=0;
  }
  dialog.addEventListener('cancel',e=>e.preventDefault());
  $('post-action').addEventListener('click',async()=>{
    if(!current||submitting||current.status==='waiting'||!send)return;
    const action=current.status==='error'?'retry':current.stage==='practice'?'finish':'practice';
    submitting=true;$('post-action').disabled=true;$('post-error').hidden=true;
    try{await send(action,current.sid)}catch(e){$('post-error').textContent=e.message;$('post-error').hidden=false}finally{submitting=false;$('post-action').disabled=!current||current.status==='waiting'}
  });
  $('post-step1').addEventListener('click',async()=>{if(!current||current.stage!=='practice'||submitting||!send)return;submitting=true;try{await send('instruction',current.sid)}catch(e){$('post-error').textContent=e.message;$('post-error').hidden=false}finally{submitting=false}});
  return {render,connect:fn=>send=fn};
})();
