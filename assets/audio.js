export function initAudio($,getGoal){
// ---- procedural jazz lofi, tactile noise, clicks and spoken guide ----
// Everything below is synthesized live with Web Audio. No audio files, samples or copied music.
const AudioGuide=(()=>{
 let ctx=null,master,musicBus,musicFilter,sfxBus,noiseBus,reverb,delaySend,noiseBuffer,vinylSource=null;
 let scheduler=null,nextStepTime=0,step=0,bar=0,started=false,welcomed=false,lastGuideAt=0,lastGuideText='',captionTimer=0,lastSliderTick=0,walkTimer=0,walkSide=1,guideTimer=0;
 let soundOn=localStorage.getItem('lcp-sound-v2')==='on';
 let voiceOn=localStorage.getItem('lcp-voice-v2')==='on';
 const soundBtn=$('soundBtn'),voiceBtn=$('voiceBtn'),caption=$('guideCaption');
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const midi=m=>440*Math.pow(2,(m-69)/12);
 let seed=20261227;
 const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);

 function syncButtons(){
  soundBtn.textContent='♪ '+(window.__lcpT?window.__lcpT(soundOn?'jazzOn':'jazzOff'):(soundOn?'Jazz on':'Jazz off'));
  soundBtn.classList.toggle('on',soundOn);soundBtn.setAttribute('aria-pressed',soundOn);
  voiceBtn.textContent=window.__lcpT?window.__lcpT(voiceOn?'voiceOn':'voiceOff'):(voiceOn?'Voice on':'Voice off');
  voiceBtn.classList.toggle('on',voiceOn);voiceBtn.setAttribute('aria-pressed',voiceOn);
 }
 function makeNoiseBuffer(){
  const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
  let pink=0;
  for(let i=0;i<len;i++){
   const white=Math.random()*2-1;
   pink=(pink+.035*white)/1.035;
   d[i]=(pink*3.2+white*.22)*.72;
  }
  return buf;
 }
 function makeImpulse(){
  const len=Math.floor(ctx.sampleRate*2.4),buf=ctx.createBuffer(2,len,ctx.sampleRate);
  for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);let smooth=0;
   for(let i=0;i<len;i++){const decay=Math.pow(1-i/len,2.6);smooth=smooth*.72+(Math.random()*2-1)*.28;d[i]=smooth*decay*.55;}}
  return buf;
 }
 function buildGraph(){
  ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
  const comp=ctx.createDynamicsCompressor();
  comp.threshold.value=-18;comp.knee.value=18;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.22;
  master=ctx.createGain();master.gain.value=.92;master.connect(comp);comp.connect(ctx.destination);

  // Gentle tape colour: soft saturation into a warm low-pass.
  const shaper=ctx.createWaveShaper();const curve=new Float32Array(256);
  for(let i=0;i<256;i++){const x=i/128-1;curve[i]=Math.tanh(1.35*x)/Math.tanh(1.35);}
  shaper.curve=curve;
  musicFilter=ctx.createBiquadFilter();musicFilter.type='lowpass';musicFilter.frequency.value=5600;musicFilter.Q.value=.35;
  musicBus=ctx.createGain();musicBus.gain.value=.5;
  musicBus.connect(shaper);shaper.connect(musicFilter);musicFilter.connect(master);

  reverb=ctx.createConvolver();reverb.buffer=makeImpulse();
  const wet=ctx.createGain();wet.gain.value=.34;reverb.connect(wet);wet.connect(master);

  const delay=ctx.createDelay(1);delay.delayTime.value=.405;
  const feedback=ctx.createGain();feedback.gain.value=.28;
  const delayFilter=ctx.createBiquadFilter();delayFilter.type='lowpass';delayFilter.frequency.value=2400;
  delaySend=ctx.createGain();delaySend.gain.value=.2;
  delaySend.connect(delay);delay.connect(delayFilter);delayFilter.connect(feedback);feedback.connect(delay);
  const delayOut=ctx.createGain();delayOut.gain.value=.5;delayFilter.connect(delayOut);delayOut.connect(master);delayOut.connect(reverb);

  sfxBus=ctx.createGain();sfxBus.gain.value=.82;sfxBus.connect(master);
  const sfxVerb=ctx.createGain();sfxVerb.gain.value=.12;sfxBus.connect(sfxVerb);sfxVerb.connect(reverb);
  noiseBus=ctx.createGain();noiseBus.gain.value=.9;noiseBus.connect(master);
  noiseBuffer=makeNoiseBuffer();
 }
 function noiseSource(){
  const src=ctx.createBufferSource();src.buffer=noiseBuffer;src.loop=true;return src;
 }
 function startVinyl(){
  if(vinylSource||!ctx)return;
  const src=noiseSource();
  const hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=900;
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;
  const g=ctx.createGain();g.gain.value=.012;
  src.connect(hp);hp.connect(lp);lp.connect(g);g.connect(noiseBus);src.start();vinylSource=src;
 }
 function stopVinyl(){
  if(!vinylSource)return;
  try{vinylSource.stop();}catch{}
  vinylSource.disconnect();vinylSource=null;
 }
 function env(g,t,peak,attack,decay,end=.0001){
  g.gain.setValueAtTime(.0001,t);
  g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),t+attack);
  g.gain.exponentialRampToValueAtTime(end,t+attack+decay);
 }
 function rhodes(note,t,dur=.9,vel=.12){
  const out=ctx.createGain();const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2100;lp.Q.value=.4;
  out.connect(lp);lp.connect(musicBus);lp.connect(reverb);
  [[1,'sine',1],[2,'sine',.34],[3.01,'triangle',.1]].forEach(([mult,type,amt])=>{
   const o=ctx.createOscillator();o.type=type;o.frequency.value=midi(note)*mult;o.detune.value=(rand()-.5)*5;
   const g=ctx.createGain();env(g,t,vel*amt,.012,dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.25);
  });
  // key and felt noise, very quiet
  const n=noiseSource(),bp=ctx.createBiquadFilter(),ng=ctx.createGain();
  bp.type='bandpass';bp.frequency.value=2600;bp.Q.value=.8;env(ng,t,vel*.12,.003,.055);
  n.connect(bp);bp.connect(ng);ng.connect(musicBus);n.start(t,rand());n.stop(t+.09);
 }
 function bass(note,t,dur=.62,vel=.2){
  const o=ctx.createOscillator(),o2=ctx.createOscillator(),lp=ctx.createBiquadFilter(),g=ctx.createGain();
  o.type='sine';o.frequency.value=midi(note);o2.type='triangle';o2.frequency.value=midi(note)*2;
  const g2=ctx.createGain();g2.gain.value=.16;lp.type='lowpass';lp.frequency.value=520;
  env(g,t,vel,.018,dur);o.connect(lp);o2.connect(g2);g2.connect(lp);lp.connect(g);g.connect(musicBus);
  o.start(t);o2.start(t);o.stop(t+dur+.15);o2.stop(t+dur+.15);
 }
 function brush(t,vel=.045,accent=false){
  const n=noiseSource(),bp=ctx.createBiquadFilter(),hp=ctx.createBiquadFilter(),g=ctx.createGain();
  bp.type='bandpass';bp.frequency.value=accent?7200:6100;bp.Q.value=.65;hp.type='highpass';hp.frequency.value=3800;
  env(g,t,vel,.008,accent?.2:.11);n.connect(hp);hp.connect(bp);bp.connect(g);g.connect(musicBus);g.connect(reverb);
  n.start(t,rand()*1.5);n.stop(t+.28);
 }
 function kick(t,vel=.11){
  const o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();
  o.type='sine';o.frequency.setValueAtTime(118,t);o.frequency.exponentialRampToValueAtTime(48,t+.16);
  lp.type='lowpass';lp.frequency.value=260;env(g,t,vel,.004,.19);
  o.connect(lp);lp.connect(g);g.connect(musicBus);o.start(t);o.stop(t+.24);
 }
 function vibes(note,t,vel=.075){
  const out=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3400;
  out.connect(lp);lp.connect(musicBus);lp.connect(reverb);lp.connect(delaySend);
  [[1,1],[3.98,.18],[9.8,.035]].forEach(([mult,amt])=>{
   const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=midi(note)*mult;
   env(g,t,vel*amt,.006,1.15);o.connect(g);g.connect(out);o.start(t);o.stop(t+1.35);
  });
 }
 function crackle(t){
  if(rand()>.42)return;
  const n=noiseSource(),hp=ctx.createBiquadFilter(),g=ctx.createGain();
  hp.type='highpass';hp.frequency.value=2600;env(g,t,.012+rand()*.025,.001,.018+rand()*.025);
  n.connect(hp);hp.connect(g);g.connect(noiseBus);n.start(t,rand()*1.8);n.stop(t+.07);
 }
 // Original four-bar loop: Cmaj9, Am9, Dm9, G13.
 const CHORDS=[
  {root:36,bass:[36,43,47,46],chord:[52,55,59,62],melody:[64,67,71,74]},
  {root:45,bass:[45,52,55,54],chord:[52,55,59,60],melody:[64,67,71,72]},
  {root:38,bass:[38,45,50,49],chord:[53,57,60,64],melody:[65,69,72,76]},
  {root:43,bass:[43,50,53,55],chord:[53,59,64,69],melody:[65,71,76,77]}
 ];
 const BPM=74,BEAT=60/BPM,STEP=BEAT/2;
 function scheduleStep(s,t){
  const chord=CHORDS[bar%4],beat=Math.floor(s/2),eighth=s%2;
  const swing=eighth?STEP*.22:0,tt=t+swing;
  brush(tt,eighth?.026:(beat%2?.062:.038),beat%2===1&&!eighth);
  if(!eighth){
   bass(chord.bass[beat],tt,beat===3?.5:.66,beat===0?.22:.17);
   if(beat===0||beat===2)kick(tt,beat===0?.105:.07);
  }
  if(s===0)chord.chord.forEach((n,i)=>rhodes(n,tt+i*.012,2.65,.073));
  if(s===5||s===7)chord.chord.slice(1).forEach((n,i)=>rhodes(n+12,tt+i*.008,.52,.035));
  // Sparse, singable vibraphone line. Deterministic variation keeps it musical, not random mush.
  const melodySteps=[2,5,7];
  if(melodySteps.includes(s)&&rand()>.22){
   const idx=Math.floor(rand()*chord.melody.length);
   vibes(chord.melody[idx],tt,.052+rand()*.025);
  }
  crackle(tt+rand()*STEP);
 }
 function schedulerTick(){
  while(nextStepTime<ctx.currentTime+.28){
   scheduleStep(step,nextStepTime);
   step++;nextStepTime+=STEP;
   if(step>=8){step=0;bar++;}
  }
 }
 async function start(){
  if(!soundOn)return false;
  if(!ctx)buildGraph();
  if(ctx.state==='suspended')await ctx.resume();
  if(started)return true;
  started=true;seed=20261227;step=0;bar=0;nextStepTime=ctx.currentTime+.06;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setTargetAtTime(.5,ctx.currentTime,.25);
  startVinyl();schedulerTick();scheduler=setInterval(schedulerTick,90);
  return true;
 }
 function stop(){
  if(!ctx)return;
  started=false;clearInterval(scheduler);scheduler=null;stopVinyl();
  musicBus.gain.setTargetAtTime(.0001,ctx.currentTime,.12);
 }
 function tone(freq,t,dur,vel,type='sine',slideTo=null,dest=sfxBus){
  const o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();
  o.type=type;o.frequency.setValueAtTime(freq,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  lp.type='lowpass';lp.frequency.value=3600;env(g,t,vel,.004,dur);
  o.connect(lp);lp.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.08);
 }
 function noiseHit(t,dur,vel,filterType,freq,q=.8,slideTo=null){
  const n=noiseSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
  f.type=filterType;f.frequency.setValueAtTime(freq,t);f.Q.value=q;
  if(slideTo)f.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  env(g,t,vel,.003,dur);n.connect(f);f.connect(g);g.connect(sfxBus);n.start(t,rand()*1.6);n.stop(t+dur+.06);
 }
 async function sfx(name){
  if(!soundOn)return;
  if(!(await start()))return;
  const t=ctx.currentTime+.01;
  switch(name){
   case 'click':noiseHit(t,.035,.055,'highpass',2100);tone(760,t,.045,.035,'sine',540);break;
   case 'filterOn':noiseHit(t,.04,.05,'highpass',2200);tone(587,t,.12,.045,'triangle');tone(880,t+.055,.14,.04,'triangle');break;
   case 'filterOff':noiseHit(t,.04,.05,'highpass',1900);tone(784,t,.11,.04,'triangle');tone(523,t+.055,.13,.038,'triangle');break;
   case 'slider':{
    const now=performance.now();if(now-lastSliderTick<55)break;lastSliderTick=now;
    noiseHit(t,.018,.018,'bandpass',2600,2);break;}
   case 'step':noiseHit(t,.07,.045,'lowpass',620);tone(330,t,.07,.025,'sine',260);break;
   case 'open':noiseHit(t,.16,.035,'bandpass',1100,.7,2100);[523,659,784].forEach((f,i)=>tone(f,t+i*.045,.32,.035,'triangle'));break;
   case 'pickup':noiseHit(t,.07,.035,'bandpass',900,.8,1800);tone(330,t,.09,.03,'sine',494);break;
   case 'plop':noiseHit(t,.11,.075,'lowpass',640);tone(292,t,.2,.15,'sine',64);tone(587,t+.055,.12,.045,'sine',880);break;
   case 'add':noiseHit(t,.09,.06,'bandpass',1500,.8,700);tone(155,t+.025,.19,.13,'sine',72);tone(659,t+.07,.16,.035,'triangle');break;
   case 'remove':noiseHit(t,.22,.055,'bandpass',950,1.1,320);tone(392,t,.16,.03,'triangle',294);break;
   case 'blocked':noiseHit(t,.08,.07,'lowpass',520);tone(185,t,.17,.09,'sine',112);tone(147,t+.09,.18,.06,'sine',98);break;
   case 'goal':tone(440,t,.16,.055,'triangle');tone(440,t+.17,.2,.055,'triangle');noiseHit(t,.05,.025,'lowpass',900);break;
   case 'swap':noiseHit(t,.1,.04,'bandpass',1200,.8,2200);tone(659,t,.18,.05,'triangle');tone(988,t+.075,.24,.045,'triangle');break;
   case 'reset':noiseHit(t,.28,.05,'bandpass',700,1,1800);tone(523,t+.08,.2,.035,'triangle',392);break;
   case 'crown':
    tone(132,t+.08,.28,.16,'sine',58);noiseHit(t+.08,.1,.08,'lowpass',760);
    noiseHit(t+.38,.045,.075,'highpass',2800);tone(1047,t+.42,.42,.045,'sine');tone(1319,t+.52,.5,.038,'sine');break;
   case 'pay':
    for(let i=0;i<5;i++)noiseHit(t+i*.055,.025,.035,'highpass',2400);
    tone(988,t+.3,.22,.045,'sine');tone(1319,t+.4,.34,.04,'sine');break;
   case 'walk':
    walkSide*=-1;noiseHit(t,.09,.026,'lowpass',walkSide>0?520:430);tone(walkSide>0?92:82,t,.09,.026,'sine',58);break;
  }
 }
 function showCaption(text){
  text=String(text??'').replace(/\baNaN\b/g,'').replace(/\bNaN\b/g,'').replace(/\bundefined\b/g,'').replace(/\s{2,}/g,' ').trim();
  if(!text){caption.classList.remove('show');return;}
  caption.textContent=text;caption.classList.add('show');
  clearTimeout(captionTimer);captionTimer=setTimeout(()=>caption.classList.remove('show'),4200);
 }
 function duck(on){
  if(!ctx||!started)return;
  musicBus.gain.setTargetAtTime(on?.16:.5,ctx.currentTime,on?.06:.28);
 }
 function speak(text){
  if(!voiceOn||!('speechSynthesis' in window))return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  const voices=speechSynthesis.getVoices();
  u.voice=voices.find(v=>/^en[-_]CA/i.test(v.lang))||voices.find(v=>/^en[-_]US/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))||null;
  u.rate=.98;u.pitch=.92;u.volume=.92;const L=window.__lcpLang?window.__lcpLang():null;if(L){u.lang=L.code;const v=voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith(L.code.slice(0,2)));if(v)u.voice=v;}
  u.onstart=()=>duck(true);u.onend=u.onerror=()=>duck(false);
  speechSynthesis.speak(u);
 }
 function guide(text,force=false){
  const now=performance.now();
  if(!force&&text===lastGuideText&&now-lastGuideAt<3000)return;
  if(!force&&now-lastGuideAt<620){clearTimeout(guideTimer);guideTimer=setTimeout(()=>guide(text,true),660-(now-lastGuideAt));return;}
  lastGuideAt=now;lastGuideText=text;showCaption(text);speak(text);
 }
 function welcome(){
  if(welcomed)return;welcomed=true;
  setTimeout(()=>{if(performance.now()-lastGuideAt>2500)guide(window.__lcpT?window.__lcpT('c2'):'Pick a health need above.');},650);
 }
 async function firstGesture(){
  if(soundOn)await start();
  welcome();
 }
 addEventListener('pointerdown',firstGesture,{once:true,capture:true});
 addEventListener('keydown',firstGesture,{once:true,capture:true});
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return;
  if(document.hidden){ctx.suspend();if('speechSynthesis' in window)speechSynthesis.cancel();duck(false);}
  else if(soundOn&&started)ctx.resume();
 });
 soundBtn.onclick=async()=>{
  soundOn=!soundOn;localStorage.setItem('lcp-sound-v2',soundOn?'on':'off');syncButtons();
  if(soundOn){await start();sfx('click');guide('Jazz on. Music, clicks and room noise are all made live in your browser.');}
  else{stop();guide('Jazz off. Voice guide is still '+(voiceOn?'on.':'off.'));}
 };
 voiceBtn.onclick=()=>{
  voiceOn=!voiceOn;localStorage.setItem('lcp-voice-v2',voiceOn?'on':'off');syncButtons();
  if(voiceOn){guide('Voice guide on. I will talk you through each choice.',true);}
  else{if('speechSynthesis' in window)speechSynthesis.cancel();duck(false);showCaption('Voice guide off. Captions will still show here.');}
 };
 // Generic tactile click for controls without their own sound.
 addEventListener('pointerdown',e=>{
  const b=e.target.closest?.('button');if(!b||b.disabled)return;
  if(b.matches('.tile,.piece,.card,[data-filter],[data-goal]'))return;
  if(['crown','bReset','bPay','shopBtn','listBtn','listBack','bagBtn','bBack','soundBtn','voiceBtn','swapBtn'].includes(b.id))return;
  sfx('click');
 },true);
 document.querySelectorAll('[data-goal]').forEach(b=>b.addEventListener('click',()=>{
  sfx('filterOn');guide(b.textContent+' goal set. '+getGoal().sugar+' grams sugar, '+getGoal().sod+' milligrams sodium.');
 }));
 $('goalSugar').addEventListener('input',()=>sfx('slider'));
 $('goalSod').addEventListener('input',()=>sfx('slider'));
 $('goalSugar').addEventListener('change',()=>guide('Sugar limit '+getGoal().sugar+' grams.'));
 $('goalSod').addEventListener('change',()=>guide('Sodium limit '+getGoal().sod+' milligrams.'));
 $('bagBtn').addEventListener('click',()=>sfx('click'));
 syncButtons();
 return {
  sfx,guide,
  walk(dt,keys){
   if(!started||!soundOn)return;
   const moving=keys.has('w')||keys.has('s')||keys.has('arrowup')||keys.has('arrowdown');
   if(!moving){walkTimer=0;return;}
   walkTimer-=dt;
   if(walkTimer<=0){sfx('walk');walkTimer=.43;}
  }
 };
})();
function sfx(name){return AudioGuide.sfx(name);}
function guide(text){return AudioGuide.guide(text);}
function audioWalk(dt,keys){try{return AudioGuide.walk(dt,keys);}catch(e){}}


return AudioGuide;
}
