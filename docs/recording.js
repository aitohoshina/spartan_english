'use strict';
// Loaded before learning.js. All media stays on this machine. A selected screen
// can be reused; MediaRecorder is active only during a conversation.
const sessionVideo = (() => {
  let screen=null, inputs=[], audioContext=null, mixed=null, configKey='', active=null, saving=null;
  const limit=300*1024*1024;
  const el=id=>document.getElementById(id);
  const status=text=>{el('recording-status').textContent=text;el('recording-source').textContent=screen?'録画対象を解除':'録画対象を選択';el('recording-source').setAttribute('aria-pressed',String(!!screen));};
  const stopTracks=s=>s?.getTracks().forEach(t=>t.stop());
  function release(){
    stopTracks(screen);screen=null;inputs.forEach(stopTracks);inputs=[];mixed=null;
    if(audioContext)audioContext.close().catch(()=>{});audioContext=null;configKey='';
    status('録画対象未選択（会話のみ可能）');
  }
  function matchDevice(devices,name){
    const norm=s=>String(s||'').trim().toLowerCase();const n=norm(name);
    const exact=devices.filter(d=>norm(d.label)===n);
    const matches=exact.length?exact:devices.filter(d=>norm(d.label).includes(n));
    if(matches.length!==1)throw Error(`録画用音声入力「${name}」を特定できない。ブラウザのマイク許可と音声設定を確認せよ。`);
    return matches[0].deviceId;
  }
  async function select(config){
    if(active||saving)throw Error('会話・録画保存を終了せよ。');
    if(screen){release();return;}
    if(!navigator.mediaDevices?.getDisplayMedia||!window.MediaRecorder)throw Error('画面録画はMacのChromeで開いてください。');
    // Must be invoked directly from the click, before other asynchronous work.
    try{
      screen=await navigator.mediaDevices.getDisplayMedia({video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:15,max:15}},audio:false});
      const video=screen.getVideoTracks()[0];
      video.addEventListener('ended',()=>{if(active){active.failed='画面共有が終了したため録画が中断された。';stopRecorder(active);}release();},{once:true});
      try{await video.applyConstraints({width:{max:1280},height:{max:720},frameRate:{max:15}});}catch{}
      // Screen-only sharing on macOS does not reliably include partner audio.
      // Use the same two named input devices as Spartan's local transcription.
      const permission=await navigator.mediaDevices.getUserMedia({audio:true});stopTracks(permission);
      const devices=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audioinput'&&d.deviceId!=='default'&&d.deviceId!=='communications');
      for(const name of [config.mic,config.partner]){
        const id=matchDevice(devices,name);
        const stream=await navigator.mediaDevices.getUserMedia({audio:{deviceId:{exact:id},echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false});
        inputs.push(stream);
        stream.getAudioTracks()[0].addEventListener('ended',()=>{if(active){active.failed='録画用音声入力が切断された。';stopRecorder(active);}release();},{once:true});
      }
      audioContext=new AudioContext();mixed=audioContext.createMediaStreamDestination();
      for(const input of inputs){const gain=audioContext.createGain();gain.gain.value=0.7;audioContext.createMediaStreamSource(input).connect(gain).connect(mixed);}
      await audioContext.resume();configKey=JSON.stringify([config.mic,config.partner]);
      if(!screen||video.readyState!=='live')throw Error('画面共有が終了しました。');
      status('録画準備完了・選択した画面のみ／会話開始で録画');
    }catch(e){release();throw e;}
  }
  function stopRecorder(rec){if(rec.recorder.state!=='inactive')rec.recorder.stop();}
  async function begin(session,config){
    if(!screen)return;
    if(configKey!==JSON.stringify([config.mic,config.partner])){release();throw Error('音声設定が変更された。録画対象を選び直せ。');}
    if(!mixed||screen.getVideoTracks()[0]?.readyState!=='live'||inputs.some(x=>x.getAudioTracks()[0]?.readyState!=='live')){release();throw Error('録画機器が切断された。録画対象を選び直せ。');}
    await audioContext.resume();
    const mime=['video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
    if(!mime)throw Error('WebM録画非対応。Chromeで開いてください。');
    const recorder=new MediaRecorder(new MediaStream([screen.getVideoTracks()[0],mixed.stream.getAudioTracks()[0]]),{mimeType:mime,videoBitsPerSecond:900000,audioBitsPerSecond:128000});
    const rec={sid:session.id,recorder,chunks:[],bytes:0,startedAt:0,failed:null};
    rec.done=new Promise(resolve=>{recorder.onstop=resolve;});
    recorder.ondataavailable=e=>{if(e.data.size&&!rec.failed){rec.bytes+=e.data.size;if(rec.bytes>limit){rec.failed='録画が300MBを超えたため中断した。';rec.chunks=[];stopRecorder(rec);status(rec.failed);}else rec.chunks.push(e.data);}};
    recorder.onerror=()=>{rec.failed='録画エラー。';status(rec.failed);stopRecorder(rec);};
    rec.startedAt=Date.now()/1000;recorder.start(1000);active=rec;status('● 録画中・ローカル保存');
  }
  async function finish(token,discard=false){
    if(!active)return null;
    const rec=active;active=null;
    const operation=(async()=>{
      stopRecorder(rec);await rec.done;
      if(discard){rec.chunks=[];return null;}
      if(rec.failed)throw Error(rec.failed);
      const blob=new Blob(rec.chunks,{type:'video/webm'});rec.chunks=[];
      if(!blob.size)throw Error('録画データなし。');
      status('録画をローカルに保存中…');
      const r=await fetch(`/api/learning/recording/upload?sid=${encodeURIComponent(rec.sid)}&started_at=${rec.startedAt}`,{method:'POST',headers:{'Content-Type':'video/webm','X-Spartan-Token':token},body:blob});
      const result=await r.json();if(!r.ok)throw Error(result.error||'録画保存失敗');return {sid:rec.sid,recording:result.recording};
    })();saving=operation;
    try{return await operation;}finally{saving=null;status(screen?'録画準備完了・次の会話から録画':'録画対象未選択（会話のみ可能）');}
  }
  function update(a,closing){el('recording-source').disabled=!!a||!!closing||!!saving;}
  function activeId(){return active?.sid;}
  return {select,begin,finish,update,activeId,isSaving:()=>!!saving,hasSource:()=>!!screen};
})();

const floatingVideo=(()=>{
  const box=document.getElementById('floating-video'),video=document.getElementById('conversation-video'),bar=document.getElementById('video-seek'),time=document.getElementById('video-time'),message=document.getElementById('video-message');
  let current=null,meta=null,clipEnd=null,sequence=0,drag=null;
  const url=sid=>'/api/learning/recording/video?sid='+encodeURIComponent(sid);
  const fmt=t=>{const n=Math.max(0,Math.floor(Number(t)||0));return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;};
  function clampBox(){const r=box.getBoundingClientRect();if(!r.width)return;box.style.left=Math.max(0,Math.min(r.left,window.innerWidth-r.width))+'px';box.style.top=Math.max(0,Math.min(r.top,window.innerHeight-r.height))+'px';box.style.right='auto';box.style.bottom='auto';}
  document.getElementById('video-drag').addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=box.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top};e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault();});
  document.getElementById('video-drag').addEventListener('pointermove',e=>{if(!drag)return;box.style.left=(e.clientX-drag.x)+'px';box.style.top=(e.clientY-drag.y)+'px';box.style.right='auto';box.style.bottom='auto';clampBox();});
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])document.getElementById('video-drag').addEventListener(evt,()=>{drag=null;});
  window.addEventListener('resize',clampBox);
  if(window.ResizeObserver)new ResizeObserver(()=>{if(!box.hidden)clampBox();}).observe(box);
  const available=r=>!!r&&(r.keep===true||r.expires_at>Date.now()/1000);
  function error(text=''){message.textContent=text;message.hidden=!text;}
  function reset(){sequence++;clipEnd=null;video.pause();video.removeAttribute('src');video.load();current=null;meta=null;error();box.hidden=true;}
  function sync(detail,visible){
    const r=detail?.recording, id=detail?.packet?.session_id;
    if(!visible||!available(r)){if(current)reset();return;}
    if(current!==id){reset();current=id;meta=r;error();video.src=url(id);video.load();}
    meta=r;box.hidden=false;clampBox();
  }
  function refresh(){const duration=Number.isFinite(video.duration)?video.duration:meta?.duration||0;bar.max=duration||1;bar.value=video.currentTime;time.textContent=`${fmt(video.currentTime)} / ${fmt(duration)}`;}
  function checkEnd(){if(clipEnd!==null&&video.currentTime>=clipEnd){video.pause();clipEnd=null;}refresh();}
  video.addEventListener('timeupdate',checkEnd);video.addEventListener('loadedmetadata',refresh);video.addEventListener('play',refresh);video.addEventListener('pause',refresh);video.addEventListener('ended',()=>{clipEnd=null;refresh();});video.addEventListener('error',()=>{if(current)error('録画を再生できません（保存期限・ファイルを確認）');});
  // timeupdate can be sparse; use video frames where the browser supports them.
  if(video.requestVideoFrameCallback){const check=()=>{checkEnd();video.requestVideoFrameCallback(check);};video.requestVideoFrameCallback(check);}
  function toggle(){sequence++;if(video.paused){error();video.play().catch(e=>error(e.message));}else video.pause();}
  video.addEventListener('click',toggle);
  video.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle();}});
  video.addEventListener('play',()=>window.phrasePractice?.stopAll());
  bar.addEventListener('input',()=>{sequence++;clipEnd=null;video.currentTime=Number(bar.value);refresh();error();});
  function pause(){sequence++;video.pause();}
  document.getElementById('video-minimize').onclick=e=>{box.classList.toggle('video-collapsed');e.currentTarget.textContent=box.classList.contains('video-collapsed')?'展開':'縮小';clampBox();};
  function range(p,ids,r){if(!available(r))return null;const wanted=new Set((ids||[]).map(String));const turns=p.turns.filter(t=>wanted.has(String(t.id))&&Number.isFinite(t.start)&&Number.isFinite(t.end));if(!turns.length)return null;const start=Math.max(0,Math.min(...turns.map(t=>t.start))-r.started_at-.5),end=Math.min(r.duration,Math.max(...turns.map(t=>t.end))-r.started_at+.8);return end>start&&start<r.duration?{start,end}:null;}
  function button(p,ids,r){const segment=range(p,ids,r);return segment?`<button type="button" class="video-clip-button" data-video-start="${segment.start}" data-video-end="${segment.end}" title="該当場面を再生" aria-label="該当場面を再生">▶</button>`:'';}
  async function clip(start,end){
    if(!current)return;const n=++sequence;box.classList.remove('video-collapsed');document.getElementById('video-minimize').textContent='縮小';box.hidden=false;clampBox();video.pause();clipEnd=null;
    try{
      if(video.readyState===0)await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{clean();reject(Error('録画の読み込みがタイムアウトした。'));},10000);const ok=()=>{clean();resolve();},fail=()=>{clean();reject(Error('録画を読み込めない。'));};function clean(){clearTimeout(timer);video.removeEventListener('loadedmetadata',ok);video.removeEventListener('error',fail);}video.addEventListener('loadedmetadata',ok);video.addEventListener('error',fail);});
      if(n!==sequence)return;clipEnd=Math.min(end,video.duration);video.currentTime=Math.min(start,video.duration);error();await video.play();
    }catch(e){if(n===sequence){clipEnd=null;error(e.message);}}
  }
  document.addEventListener('click',e=>{const b=e.target.closest('[data-video-start]');if(b)clip(Number(b.dataset.videoStart),Number(b.dataset.videoEnd));});
  return {sync,button,reset,pause,available};
})();
