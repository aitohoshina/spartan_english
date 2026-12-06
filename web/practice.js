'use strict';
// Ephemeral SELF-only pronunciation practice. No transcript, target hint, audio file or external API.
window.phrasePractice=(()=>{
  const layer=document.getElementById('practice-layer'),panel=document.getElementById('practice-panel'),status=document.getElementById('practice-status'),output=document.getElementById('practice-text');
  let practice=null,speaking=null,voiceSequence=0;
  const live=p=>practice===p;
  const tracks=s=>s?.getTracks().forEach(t=>t.stop());
  function stopSpeaking(){voiceSequence++;const old=speaking;speaking=null;window.speechSynthesis?.cancel();if(old){old.button.textContent='再生';old.button.setAttribute('aria-pressed','false');}}
  function close(){const p=practice;practice=null;layer.hidden=true;output.textContent='';status.textContent='音声入力中';if(!p)return;clearTimeout(p.restart);clearTimeout(p.answerTimer);p.abort?.abort();if(p.rec){p.rec.onend=p.rec.onerror=p.rec.onresult=null;try{p.rec.abort();}catch{}}if(p.processor){p.processor.onaudioprocess=null;p.processor.disconnect();}p.source?.disconnect();p.gain?.disconnect();p.context?.close().catch(()=>{});tracks(p.stream);p.queue=[];p.parts=[];}
  function stopAll(){close();stopSpeaking();}
  function blocked(){return state?.active||state?.closing||state?.exam||state?.busy_exam||videoTransition||sessionVideo.isSaving();}
  function show(p,text){if(live(p))output.textContent=text;}
  function fail(p,e){if(live(p)){const handler=p.answerError;close();if(handler)handler(e);else notice(e.message||String(e),true);}}
  function localVoice(){const voices=window.speechSynthesis?.getVoices()||[];return voices.filter(v=>v.localService===true&&/^en[-_]US$/i.test(v.lang)).sort((a,b)=>rank(b)-rank(a))[0];}
  function rank(v){return (/siri/i.test(v.name)?100:0)+(/premium/i.test(v.name)?60:0)+(/enhanced/i.test(v.name)?40:0)+(/ava|allison|samantha|tom|alex|zoe|evan/i.test(v.name)?10:0)+(v.default?1:0);}
  async function speak(button){if(speaking?.button===button){stopSpeaking();return;}stopAll();floatingVideo.pause();if(blocked()){notice('会話終了後に再生せよ。',true);return;}if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){notice('このブラウザは読み上げ非対応です。',true);return;}
    const n=voiceSequence;let voice=localVoice();if(!voice){await new Promise(resolve=>{const synth=window.speechSynthesis;let timer;const done=()=>{clearTimeout(timer);synth.removeEventListener('voiceschanged',done);resolve();};synth.addEventListener('voiceschanged',done,{once:true});timer=setTimeout(done,700);});voice=localVoice();}
    if(n!==voiceSequence)return;if(!voice){notice('Macの英語（米国）読み上げ音声を追加してください。ローカル音声のみ使用します。',true);return;}
    const u=new SpeechSynthesisUtterance(button.dataset.speakText);u.voice=voice;u.lang='en-US';u.rate=1;speaking={button,u};button.textContent='停止';button.setAttribute('aria-pressed','true');const done=()=>{if(speaking?.u===u)stopSpeaking();};u.onend=done;u.onerror=e=>{if(speaking?.u===u){done();notice('読み上げ失敗: '+e.error,true);}};try{speechSynthesis.speak(u);}catch(e){done();notice(e.message,true);}
  }
  async function mic(p){const media=navigator.mediaDevices;if(!media?.getUserMedia)throw Error('マイク入力非対応です。');const name=String(state?.config?.mic||'').trim().toLowerCase();if(!name)throw Error('自分のマイクを設定せよ。');let devices=(await media.enumerateDevices()).filter(d=>d.kind==='audioinput');if(!devices.some(d=>d.label)){const permission=await media.getUserMedia({audio:true});tracks(permission);if(!live(p))return;devices=(await media.enumerateDevices()).filter(d=>d.kind==='audioinput');}if(!live(p))return;devices=devices.filter(d=>d.deviceId!=='default'&&d.deviceId!=='communications');const exact=devices.filter(d=>d.label.trim().toLowerCase()===name);const matches=exact.length?exact:devices.filter(d=>d.label.toLowerCase().includes(name));if(matches.length!==1)throw Error('自分のマイク「'+state.config.mic+'」を特定できません。');const stream=await media.getUserMedia({audio:{deviceId:{exact:matches[0].deviceId},channelCount:1,echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false});if(!live(p)){tracks(stream);return;}p.stream=stream;stream.getAudioTracks()[0].addEventListener('ended',()=>fail(p,Error('マイクが切断されました。')),{once:true});}
  // Prefer installed Chrome on-device recognition; never call default/cloud recognition.
  async function native(p){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R||typeof R.available!=='function')return false;const r=new R();if(!('processLocally' in r))return false;let available;try{available=await R.available({langs:['en-US'],processLocally:true});}catch{return false;}if(!live(p))return true;if(available!=='available')return false;
    // Only use native recognition when default input is also SELF; this guards older implementations that ignore start(track).
    const devices=await navigator.mediaDevices.enumerateDevices();if(!live(p))return true;const def=devices.find(d=>d.kind==='audioinput'&&d.deviceId==='default');const label=p.stream.getAudioTracks()[0].label.toLowerCase();if(!def||!label||!def.label.toLowerCase().includes(label))return false;
    r.processLocally=true;r.lang='en-US';r.interimResults=true;r.continuous=true;p.rec=r;let completed='';
    const start=()=>{if(!live(p))return;try{r.start(p.stream.getAudioTracks()[0]);}catch{switchToWhisper();}};
    function switchToWhisper(){if(!live(p)||p.rec!==r)return;clearTimeout(p.restart);r.onend=r.onerror=r.onresult=null;try{r.abort();}catch{}p.rec=null;p.completed=output.textContent;whisper(p).catch(e=>fail(p,e));}
    r.onresult=e=>{if(!live(p))return;let text='';for(let i=0;i<e.results.length;i++)text+=e.results[i][0].transcript+' ';p.nativeFinal='';for(let i=0;i<e.results.length;i++)if(e.results[i].isFinal)p.nativeFinal+=e.results[i][0].transcript+' ';show(p,(completed+' '+text).trim());};
    r.onend=()=>{if(!live(p))return;completed=(completed+' '+(p.nativeFinal||'')).trim();p.nativeFinal='';p.restart=setTimeout(start,150);};
    r.onerror=e=>{if(!live(p))return;if(e.error!=='no-speech'&&e.error!=='aborted')switchToWhisper();};status.textContent='音声入力中';start();return true;
  }
  function encode(parts){const length=parts.reduce((n,a)=>n+a.length,0),buf=new ArrayBuffer(length*2),view=new DataView(buf);let i=0;for(const part of parts)for(const x of part){view.setInt16(i*2,Math.round(Math.max(-1,Math.min(1,x))*32767),true);i++;}const bytes=new Uint8Array(buf);let str='';for(let j=0;j<bytes.length;j+=8192)str+=String.fromCharCode(...bytes.subarray(j,j+8192));return btoa(str);}
  async function request(p,job){p.inflight=true;const controller=new AbortController();p.abort=controller;try{const r=await fetch('/api/learning/practice/transcribe',{method:'POST',headers:{'Content-Type':'application/json','X-Spartan-Token':token},body:JSON.stringify({pcm:encode(job.parts)}),signal:controller.signal});const result=await r.json();if(!r.ok)throw Error(result.error||'文字起こし失敗');if(!live(p))return;const text=String(result.text||'').trim();if(job.final){p.completed=[p.completed,text||p.partial.get(job.id)||''].filter(Boolean).join(' ');p.partial.delete(job.id);show(p,p.completed);}else if(text){p.partial.set(job.id,text);show(p,[p.completed,text].filter(Boolean).join(' '));}}catch(e){if(live(p)&&e.name!=='AbortError')fail(p,e);}finally{p.inflight=false;if(live(p))pump(p);}}
  function pump(p){if(!live(p)||p.inflight)return;const job=p.queue.shift();if(job){request(p,job);return;}if(p.samples>=9600&&p.samples-p.sent>=8000){p.sent=p.samples;request(p,{parts:p.parts.slice(),id:p.utterance,final:false});}}
  async function whisper(p){if(!live(p)||p.context)return;if(!state?.audio?.ready)throw Error('ローカルWhisperを準備してから練習せよ。');const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('音声入力非対応です。');const ctx=new C();p.context=ctx;p.source=ctx.createMediaStreamSource(p.stream);p.processor=ctx.createScriptProcessor(4096,1,1);p.gain=ctx.createGain();p.gain.gain.value=0;p.source.connect(p.processor);p.processor.connect(p.gain).connect(ctx.destination);p.parts=[];p.samples=0;p.sent=0;p.silence=0;p.utterance=0;p.queue=[];p.partial=new Map();p.pre=[];const threshold=Math.max(.003,Number(state?.config?.threshold)||.008);
    p.processor.onaudioprocess=e=>{if(!live(p))return;const src=e.inputBuffer.getChannelData(0),rate=e.inputBuffer.sampleRate;let sum=0;for(const x of src)sum+=x*x;const voiced=Math.sqrt(sum/src.length)>=threshold;const count=Math.round(src.length*16000/rate),chunk=new Float32Array(count);for(let i=0;i<count;i++){const j=i*rate/16000,k=Math.min(src.length-1,Math.floor(j));chunk[i]=src[k]+(src[Math.min(k+1,src.length-1)]-src[k])*(j-k);}if(!p.samples&&!voiced){p.pre.push(chunk);if(p.pre.length>3)p.pre.shift();return;}if(!p.samples){p.parts=p.pre.splice(0);p.samples=p.parts.reduce((n,a)=>n+a.length,0);}p.parts.push(chunk);p.samples+=count;p.silence=voiced?0:p.silence+count;if(p.silence>=10000||p.samples>=160000){if(p.samples-p.silence>=4800){if(p.queue.length>=4){p.queue.length=0;p.partial.clear();status.textContent='古い文字起こし待ちを破棄した。続けて発話せよ。';}p.queue.push({parts:p.parts.slice(),id:p.utterance,final:true});}p.parts=[];p.samples=0;p.sent=0;p.silence=0;p.utterance++;}pump(p);};await ctx.resume();if(live(p))status.textContent='音声入力中';}
  async function start(){stopAll();floatingVideo.pause();if(blocked()){notice('会話終了後に練習せよ。',true);return;}const p={completed:'',queue:[],parts:[]};practice=p;output.textContent='';status.textContent='マイク準備中';layer.hidden=false;try{await mic(p);if(!live(p))return;const used=await native(p);if(!live(p))return;if(!used)await whisper(p);}catch(e){fail(p,e);}}
  // One-shot review answer: configured SELF microphone, local Whisper only.
  // No target text is passed to the recognizer. Silence or a second click submits.
  async function startAnswer(onStatus,onDone,onError){
    stopAll();floatingVideo.pause();
    if(blocked()||!state?.audio?.ready){onError(Error('会話終了後、ローカルWhisperの準備完了を待ってください。'));return;}
    const p={parts:[],queue:[],answerError:onError,answer:true,samples:0,silence:0,voiced:false};practice=p;
    onStatus('preparing');
    try{
      await mic(p);if(!live(p))return;
      const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('音声入力非対応です。');
      const ctx=new C();p.context=ctx;p.source=ctx.createMediaStreamSource(p.stream);p.processor=ctx.createScriptProcessor(4096,1,1);p.gain=ctx.createGain();p.gain.gain.value=0;
      p.source.connect(p.processor);p.processor.connect(p.gain).connect(ctx.destination);
      const threshold=Math.max(.003,Number(state?.config?.threshold)||.008),maxSamples=480000;
      p.finish=async()=>{
        if(!live(p)||p.finishing)return;p.finishing=true;clearTimeout(p.answerTimer);
        p.processor.onaudioprocess=null;p.processor.disconnect();p.source.disconnect();p.gain.disconnect();p.processor=p.source=p.gain=null;
        ctx.close().catch(()=>{});p.context=null;tracks(p.stream);p.stream=null;onStatus('processing');
        try{
          let text='';
          if(p.voiced&&p.samples>=4800){
            const controller=new AbortController();p.abort=controller;
            const r=await fetch('/api/learning/review/transcribe',{method:'POST',headers:{'Content-Type':'application/json','X-Spartan-Token':token},body:JSON.stringify({pcm:encode(p.parts)}),signal:controller.signal});
            const result=await r.json();if(!r.ok)throw Error(result.error||'文字起こし失敗');text=String(result.text||'').trim();
          }
          if(live(p)){close();onDone(text);}
        }catch(e){if(live(p))fail(p,e);}
      };
      p.processor.onaudioprocess=e=>{
        if(!live(p)||p.finishing)return;
        const src=e.inputBuffer.getChannelData(0),rate=e.inputBuffer.sampleRate;let sum=0;for(const x of src)sum+=x*x;
        const voiced=Math.sqrt(sum/src.length)>=threshold;
        const count=Math.min(maxSamples-p.samples,Math.round(src.length*16000/rate));if(count<=0){p.finish();return;}
        const chunk=new Float32Array(count);for(let i=0;i<count;i++){const j=i*rate/16000,k=Math.min(src.length-1,Math.floor(j));chunk[i]=src[k]+(src[Math.min(k+1,src.length-1)]-src[k])*(j-k);}
        // Keep a short pre-roll so the first consonant is not clipped.
        if(!p.voiced&&!voiced){p.parts.push(chunk);p.samples+=count;while(p.parts.length>3)p.samples-=p.parts.shift().length;return;}
        p.voiced=p.voiced||voiced;p.parts.push(chunk);p.samples+=count;p.silence=voiced?0:p.silence+count;
        if(p.silence>=17600||p.samples>=maxSamples)p.finish();
      };
      await ctx.resume();if(!live(p)||p.finishing)return;onStatus('recording');p.answerTimer=setTimeout(()=>p.finish(),30000);
    }catch(e){if(live(p))fail(p,e);}
  }
  function stopAnswer(){if(practice?.answer)practice.finish?.();}
  document.addEventListener('click',e=>{const a=e.target.closest('[data-speak-text]'),b=e.target.closest('[data-practice-text]');if(a&&!a.disabled)speak(a);else if(b&&!b.disabled)start();});
  layer.addEventListener('pointerdown',e=>{if(!panel.contains(e.target)){e.preventDefault();e.stopPropagation();close();}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&practice){e.preventDefault();close();}});
  window.addEventListener('pagehide',stopAll);
  return {stopAll,close,startAnswer,stopAnswer};
})();
