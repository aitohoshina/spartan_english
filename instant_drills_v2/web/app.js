'use strict';
const $=id=>document.getElementById(id);let csrf='',state=null,busy=false;
async function request(action,body){const r=await fetch('/api/instant-v2/'+action,body===undefined?{cache:'no-store'}:{method:'POST',headers:{'Content-Type':'application/json','X-Drill-Token':csrf},body:JSON.stringify(body)});const d=await r.json();if(!r.ok)throw Error(d.error||'通信エラー');return d;}
function error(e=''){$('error').textContent=e.message||e;}
async function run(fn){if(busy)return;busy=true;error();try{await fn();}catch(e){error(e);}finally{busy=false;}}
function text(id,value){$(id).textContent=value||'';}
const praiseLines=[
  'よくやった。次の会話で成果を示せ。',
  '最後までやり抜いたな。その調子で鍛え続けろ。',
  'ご苦労。学んだ表現を実戦で使え。',
  'よく取り組んだ。積み重ねを力に変えろ。',
  '訓練完遂だ。次も集中を切らすな。',
  'よし。今日の訓練を次の一歩につなげろ。'
];
let dismissedRound='';
function wasDismissed(id){if(dismissedRound===id)return true;try{return localStorage.getItem('spartan-drill-dismissed-round')===id;}catch{return false;}}
function showSetup(){ $('setup').hidden=false;$('training').hidden=true;text('feedback',''); }
function showResult(r){
  showSetup();
  if(wasDismissed(r.round_id)||$('drill-result').open)return;
  text('drill-result-praise',praiseLines[Math.floor(Math.random()*praiseLines.length)]);
  text('drill-result-correct',`${r.correct} / ${r.total}`);
  text('drill-result-wrong',r.mode==='streak'?'全問連続正解':`不正解 ${r.total-r.correct} 件`);
  $('drill-result-wrong').classList?.toggle('is-streak',r.mode==='streak');
  $('drill-result-fill').style.width=(r.total?r.correct/r.total*100:0)+'%';
  $('drill-result').showModal();
}
$('drill-result').addEventListener('cancel',e=>e.preventDefault());
$('drill-result-close').onclick=()=>{
  dismissedRound=state?.round?.round_id||'';
  try{localStorage.setItem('spartan-drill-dismissed-round',dismissedRound);}catch{}
  $('drill-result').close();showSetup();state=null;
  document.querySelector('[data-mode="normal"]').focus();
};
function render(){const r=state?.round,c=state?.card,a=c?.answer; if(!r)return;if(r.done){showResult(r);return;} $('setup').hidden=true;$('training').hidden=false;text('position',`${r.index} / ${r.total}`);text('correct',`正解 ${r.correct}`);text('streak',`連続正解 ${r.streak}`);$('bar').style.width=((r.index-1)/r.total*100)+'%';text('question',c?.question.japanese||'次の問題を準備中');$('answer').hidden=!a;text('reference',a?.reference_answer);text('alternatives',a?.alternative_answers?.length?'別解：'+a.alternative_answers.join(' / '):'');text('explanation',a?.explanation_ja);$('reveal').hidden=!c||c.revealed;$('right').hidden=!c?.revealed;$('wrong').hidden=!c?.revealed;}
async function next(){if(state.round&&!state.round.done&&!state.card)state=await request('begin',{round_id:state.round.round_id});render();}
async function history(){const d=await request('history');const root=$('history');root.replaceChildren();for(const a of d.attempts){const el=document.createElement('div');el.className='history-row';const top=document.createElement('strong');top.textContent=`${a.status==='PASS'?'正解':a.status==='FAIL'?'不正解':'保留'} · ${new Date(a.created_at*1000).toLocaleString('ja-JP')}`;const p=document.createElement('p');p.textContent=a.result?.reference_answer||a.transcript||'';el.append(top,p);root.append(el);}}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>run(async()=>{const r=await request('round',{mode:b.dataset.mode,source:$('source').value});state={round:r};text('feedback','');await next();}));
$('reveal').onclick=()=>run(async()=>{state=await request('reveal',{attempt_id:state.card.id});render();});
function grade(status){return run(async()=>{state=await request('grade',{attempt_id:state.card.id,status});$('feedback').dataset.status=status;text('feedback',status==='PASS'?'正解。次へ進め。':'不正解。覚え直して再挑戦せよ。');await next();await history();});}
$('right').onclick=()=>grade('PASS');$('wrong').onclick=()=>grade('FAIL');$('end').onclick=showSetup;$('history-refresh').onclick=()=>run(history);
const params=new URLSearchParams(location.search),sid=params.get('session'),weak=params.get('weakness');
const source=$('source');
if(sid?.startsWith('chat-')&&sid.length<=100){const o=document.createElement('option');o.value='session:'+sid;o.textContent='選択した会話';source.append(o);source.value=o.value;}
else if(!sid&&weak&&Array.from(source.options).some(o=>o.value==='weakness:'+weak)){source.value='weakness:'+weak;}
run(async()=>{state=await request('state');csrf=state.csrf;if(state.round&&!sid&&!weak)await next();await history();});
