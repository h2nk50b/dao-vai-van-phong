// Âm thanh Web Audio v2: các kênh (hiệu ứng, giọng, môi trường, nhạc) + vang phòng + định vị trái/phải + nén âm. Không cần file.
let ctx=null,master,revIn,B={},cv=1,cp=null,cb='sfx',empPan=0,timer=null,mood='ok',step=0,ambT=null,amb=null,ambH=10;
const pref={sfx:true,mus:true,vSfx:1,vMus:.5,vVoc:1,vAmb:.6};
try{Object.assign(pref,JSON.parse(localStorage.getItem('dvvp_audio')))}catch(e){}
export const prefs=()=>pref;
const save=()=>{try{localStorage.setItem('dvvp_audio',JSON.stringify(pref))}catch(e){}};
const R=()=>1+(Math.random()-.5)*.14,clampP=p=>Math.max(-1,Math.min(1,p)),rp=()=>Math.random()*1.6-.8;
function applyVol(){if(!ctx)return;B.sfx.g.gain.value=pref.sfx?pref.vSfx:0;B.amb.g.gain.value=pref.sfx?pref.vAmb:0;B.voc.g.gain.value=pref.vVoc;B.mus.g.gain.value=pref.mus?pref.vMus:0}
function mkBus(send){
 const g=ctx.createGain();let o=g,p=null;
 if(ctx.createStereoPanner){p=ctx.createStereoPanner();g.connect(p);o=p}
 o.connect(master);
 if(send){const s=ctx.createGain();s.gain.value=send;o.connect(s);s.connect(revIn)}
 return{g,p};
}
function irBuf(){const n=Math.floor(ctx.sampleRate*1.4),b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const a=b.getChannelData(c);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
export function unlock(){
 if(!ctx){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  ctx=new AC();const comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.connect(ctx.destination);
  master=ctx.createGain();master.gain.value=.9;master.connect(comp);
  revIn=ctx.createGain();const conv=ctx.createConvolver();conv.buffer=irBuf();const rv=ctx.createGain();rv.gain.value=.5;revIn.connect(conv);conv.connect(rv);rv.connect(master);
  B={sfx:mkBus(.2),voc:mkBus(.12),amb:mkBus(.08),mus:mkBus(.16)};applyVol();
  try{const b=ctx.createBuffer(1,1,22050),s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.start(0)}catch(e){}
 }
 if(ctx.state!=='running')ctx.resume();
}
export const status=()=>ctx?ctx.state:(window.AudioContext||window.webkitAudioContext?'chưa khởi tạo':'không hỗ trợ');
export function autoUnlock(){['pointerdown','touchend','keydown','click'].forEach(e=>addEventListener(e,unlock,{passive:true}))}
export function toggle(k){pref[k]=!pref[k];save();applyVol();return pref[k]}
export function setVol(k,v){pref[k]=v;save();applyVol()}
export function setPan(p){empPan=clampP(p);if(B.sfx&&B.sfx.p)B.sfx.p.pan.value=empPan}
export function voicePan(who){if(B.voc&&B.voc.p)B.voc.p.pan.value=who=='boss'?empPan:who=='me'?.6:0}
function dst(b){const bus=B[b||cb];if(cp!==null&&ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=cp;p.connect(bus.g);return p}return bus.g}
function withOpt(o,fn){const s=[cv,cp,cb];cv=o.v??1;cp=o.pan??null;cb=o.bus||'sfx';try{fn()}finally{[cv,cp,cb]=s}}
function tone(f,d,type='sine',v=.2,to=null,t0=0,b){
 if(!ctx)return;const t=ctx.currentTime+t0,o=ctx.createOscillator(),g=ctx.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*cv,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(dst(b));o.start(t);o.stop(t+d+.05);
}
function noise(d,v=.2,type='lowpass',f=2000,to=null,t0=0,b){
 if(!ctx)return;const n=Math.floor(ctx.sampleRate*d),bf=ctx.createBuffer(1,n,ctx.sampleRate),a=bf.getChannelData(0);
 for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
 const s=ctx.createBufferSource();s.buffer=bf;const fl=ctx.createBiquadFilter();fl.type=type;const t=ctx.currentTime+t0;
 fl.frequency.setValueAtTime(f,t);if(to)fl.frequency.exponentialRampToValueAtTime(to,t+d);
 const g=ctx.createGain();g.gain.setValueAtTime(v*cv,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 s.connect(fl);fl.connect(g);g.connect(dst(b));s.start(t);
}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const SFX={
 click:()=>tone(660*R(),.05,'square',.07),
 pick:()=>tone(440*R(),.08,'triangle',.12,660),
 whoosh:()=>noise(.28,.1,'bandpass',500,2600),
 give:()=>{noise(.2,.14,'bandpass',1400,300);tone(120*R(),.15,'sine',.25,60,.05)},
 paper:()=>{noise(.22,.08,'highpass',3000,5200);noise(.15,.06,'highpass',3500,2500,.18)},
 break:()=>{const i=Math.floor(Math.random()*3);noise(.35,.28,'highpass',2500+i*600);tone(90,.12,'sine',.3,50);for(let k=0;k<6+i*2;k++)tone(2000+Math.random()*3500,.25,'sine',.07,null,.04*k+Math.random()*.06)},
 sigh:()=>{if(Math.random()<.5){noise(.9,.16,'bandpass',900,300);tone(210,.6,'sine',.025,150,.1)}else{noise(.6,.13,'bandpass',1300,600);tone(250,.45,'sine',.02,180,.05)}},
 gasp:()=>noise(.25,.2,'bandpass',500,1800),
 sniff:()=>{noise(.12,.14,'bandpass',2400,3600);noise(.1,.1,'bandpass',2600,3800,.18)},
 cough:()=>{noise(.08,.24,'bandpass',900,500);noise(.1,.2,'bandpass',800,450,.14)},
 sob:()=>{for(let i=0;i<3;i++){noise(.12,.11,'bandpass',700,500,i*.22);tone(300*R(),.1,'sine',.04,200,i*.22)}},
 step:()=>{noise(.045,.14,'bandpass',700*R(),400);tone(70*R(),.06,'sine',.12,45)},
 chair:()=>{tone(180,.4,'sawtooth',.03,230);noise(.3,.05,'bandpass',900,600)},
 door:()=>{tone(1200,.02,'square',.05);tone(180,.5,'sawtooth',.07,260,.03);noise(.4,.05,'bandpass',500,900,.03);tone(70,.15,'sine',.35,40,.55)},
 coffee:()=>{tone(90,.7,'sawtooth',.06);noise(.7,.13,'lowpass',500,200);noise(.8,.1,'highpass',4000,2500,.7);noise(1.2,.08,'bandpass',1800,3200,.8);tone(1318,.6,'sine',.12,null,2.1);tone(1760,.6,'sine',.06,null,2.1)},
 print:()=>{tone(120,2.2,'sawtooth',.04);for(let i=0;i<9;i++)noise(.08,.11,'highpass',2500,null,i*.22);tone(2000,.1,'square',.05,null,2.1)},
 drawer:()=>{noise(.5,.14,'bandpass',700,300);tone(80*R(),.15,'sine',.35,40,.5);noise(.2,.06,'highpass',3000,5000,.62)},
 type:()=>{const n=14+Math.floor(Math.random()*8);let t=0;for(let i=0;i<n;i++){t+=.07+Math.random()*.1;tone(1500+Math.random()*1200,.03,'square',.045,null,t);noise(.02,.05,'highpass',3000,null,t)}},
 mouse:()=>tone(900,.02,'square',.05),
 deliver:()=>{noise(.12,.1,'highpass',3500);tone(220,.08,'sine',.2,120,.05)},
 stamp:()=>{tone(90,.2,'sine',.5,40);noise(.08,.3,'lowpass',800);tone(600,.08,'sine',.04,400,.1)},
 bell:()=>{[880,1320,1760].forEach((f,i)=>tone(f,1.4,'sine',.12/(i+1)))},
 event:()=>{tone(523,.12,'triangle',.15);tone(784,.2,'triangle',.15,null,.1)},
 notify:()=>tone(880,.08,'triangle',.12,1320),
 lie:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,.15,'triangle',.1,null,i*.07))},
 relief:()=>{tone(392,.3,'sine',.12);tone(523,.4,'sine',.1,null,.15)},
 coin:()=>{tone(988,.08,'square',.07);tone(1319,.25,'square',.07,null,.08)},
 error:()=>tone(180,.25,'sawtooth',.1,120),
 phone:()=>{for(let i=0;i<6;i++)tone(i%2?1400:1100,.07,'square',.05,null,i*.16)},
 resign:()=>{noise(.35,.12,'highpass',4000,1500);tone(392,.4,'triangle',.15,null,.1);tone(330,.5,'triangle',.15,null,.4)},
 laugh:()=>{[0,.18,.36,.52,.68].forEach((t,i)=>setTimeout(()=>vowel(i%2?'E':'A','me'),t*1000))},
 pant:()=>{for(let i=0;i<3;i++){noise(.22,.14,'bandpass',1100,500,i*.5);noise(.2,.1,'bandpass',800,1400,i*.5+.25)}},
 scream:()=>{tone(700,.9,'sawtooth',.16,1500);tone(1050,.9,'square',.06,1800,.02);noise(.8,.08,'bandpass',2400,3600)},
 creak:()=>{tone(140,.9,'sawtooth',.06,320);noise(.9,.05,'bandpass',500,1200)},
 wind:()=>noise(1.8,.1,'bandpass',400,1100),
 owl:()=>{tone(420,.3,'sine',.1,380);tone(390,.4,'sine',.1,340,.4)},
 thud:()=>{tone(80,.2,'sine',.45,40);noise(.12,.25,'lowpass',500)},
 knock:()=>{[0,.18,.36].forEach(t=>{tone(180,.07,'square',.2,90,t);noise(.05,.15,'lowpass',700,null,t)})},
 bulb:()=>{tone(1800,.08,'square',.06);noise(.1,.1,'highpass',3500,null,.1);tone(300,.3,'sine',.12,700,.3)},
 ladder:()=>{noise(.15,.12,'highpass',2000);tone(800,.12,'triangle',.08,500,.05)},
 grunt:()=>{tone(110,.25,'sawtooth',.12,75);noise(.2,.08,'lowpass',500)},
 roar:()=>{tone(80,.9,'sawtooth',.2,45);noise(.9,.22,'lowpass',700,200);tone(160,.7,'sawtooth',.08,90,.05)},
 growl:()=>{tone(70,.7,'sawtooth',.14,55);noise(.7,.12,'lowpass',500,250)},
 purr:()=>{for(let i=0;i<14;i++)tone(26+Math.random()*4,.06,'sawtooth',.07,null,i*.07);noise(1,.05,'lowpass',300)},
 oink:()=>{tone(220,.12,'square',.1,150);tone(180,.18,'square',.09,130,.14);noise(.1,.05,'bandpass',900,600)},
 meow:()=>{tone(520,.22,'sine',.14,900);tone(900,.3,'sine',.12,560,.2)},
 hiss:()=>noise(.7,.16,'highpass',5500,3500),
 trumpet:()=>{tone(330,.7,'sawtooth',.12,480);tone(480,.5,'sawtooth',.1,300,.55);noise(.4,.04,'bandpass',900,1500)},
 splash:()=>{noise(.5,.22,'bandpass',1800,600);noise(.3,.12,'highpass',4000,2000,.1)},
 'poke-head':()=>{tone(300,.18,'sine',.3,80);noise(.06,.12,'lowpass',900)},
 'poke-body':()=>noise(.1,.12,'lowpass',600),
 'poke-legs':()=>{tone(150,.12,'square',.12,70);tone(110,.1,'square',.1,60,.1)}
};
export function sfx(n,o){if(!ctx||!pref.sfx||!SFX[n])return;try{withOpt(o||{},()=>SFX[n]())}catch(e){}}
export function steps(ms,p0,p1){for(let t=0;t<ms;t+=320)setTimeout(()=>{setPan(((p0+(p1-p0)*t/ms)-50)/55);sfx('step')},t)}
// ---- Tiếng nền văn phòng: máy lạnh, tiếng ồn xa, bàn phím, điện thoại, ghế... theo giờ ----
function noiseLoop(brown){
 const n=ctx.sampleRate*4,b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);let l=0;
 for(let i=0;i<n;i++){const w=Math.random()*2-1;a[i]=brown?(l=(l+.02*w)/1.02)*3.2:w}
 const s=ctx.createBufferSource();s.buffer=b;s.loop=true;return s;
}
function ambStart(){
 if(!ctx||amb)return;
 const a=noiseLoop(true),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=360;const g1=ctx.createGain();g1.gain.value=.55;a.connect(lp);lp.connect(g1);g1.connect(B.amb.g);a.start();
 const m=noiseLoop(false),bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=650;bp.Q.value=.8;const g2=ctx.createGain();g2.gain.value=.02;
 const lfo=ctx.createOscillator();lfo.frequency.value=.17;const ld=ctx.createGain();ld.gain.value=.012;lfo.connect(ld);ld.connect(g2.gain);lfo.start();
 m.connect(bp);bp.connect(g2);g2.connect(B.amb.g);m.start();
 const h=ctx.createOscillator();h.type='sawtooth';h.frequency.value=50;const hl=ctx.createBiquadFilter();hl.type='lowpass';hl.frequency.value=220;const g3=ctx.createGain();g3.gain.value=.015;h.connect(hl);hl.connect(g3);g3.connect(B.amb.g);h.start();
 amb={g2};ambT=setInterval(ambEvent,1800);setHour(ambH);
}
function ambEvent(){
 const h=ambH,busy=h>=17?0:(h>=11&&h<=13)?.3:1,r=Math.random(),o=(v)=>({v,pan:rp(),bus:'amb'});
 if(r<.28*busy)sfx('type',o(.28));else if(r<.33*busy)sfx('phone',o(.22));else if(r<.39*busy)sfx('chair',o(.4));
 else if(r<.43*busy)sfx('cough',o(.3));else if(r<.47*busy)sfx('print',o(.2));else if(r<.5*busy)sfx('door',o(.25));
}
export function ambience(on,h){if(h!=null)ambH=h;if(on)ambStart();else{if(ambT){clearInterval(ambT);ambT=null}}}
export function setHour(h){ambH=h;if(amb&&ctx)amb.g2.gain.value=h>=17?.004:(h>=11&&h<=13)?.012:.02}
// ---- Nhạc nền tự sinh: hợp âm đổi theo tâm trạng, bộ gõ nhẹ, lọc kiểu lo-fi ----
const CH={
 ok:{r:[0,-4,-2,-5],q:[[0,3,7,10],[0,4,7,11],[0,4,7,10],[0,3,7,10]],bpm:84,p:.55},
 tired:{r:[0,-4,-7,-5],q:[[0,3,7,10],[0,4,7,11],[0,3,7,10],[0,3,7,10]],bpm:62,p:.3},
 angry:{r:[0,1,0,-1],q:[[0,3,7,10],[0,4,7,11],[0,3,7,10],[0,3,6,9]],bpm:112,p:.75},
 cry:{r:[0,-4,-7,-2],q:[[0,3,7,10],[0,4,7,11],[0,3,7,10],[0,3,7,10]],bpm:68,p:.35}
};
const hz=s=>220*Math.pow(2,s/12);
function tick(){
 if(!ctx||!pref.mus)return;const c=CH[mood]||CH.ok,bar=Math.floor(step/8)%4,s=step%8,root=c.r[bar],q=c.q[bar],f=n=>hz(root+n);
 if(s==0){tone(f(-12),1.4,'sine',.2,null,0,'mus');[0,1,2].forEach(i=>{tone(f(q[i]),2.6,'triangle',.03,null,0,'mus');tone(f(q[i])*1.004,2.6,'triangle',.03,null,0,'mus')})}
 if(s==0||s==4)tone(62,.2,'sine',.16,36,0,'mus');
 if(s==4)noise(.12,.05,'bandpass',1800,1200,0,'mus');
 if(s%2==1)noise(.04,.035,'highpass',6500,null,0,'mus');
 if(Math.random()<c.p){const k=Math.floor(Math.random()*4);tone(f(q[k]+(k>1&&Math.random()<.4?12:0)),.55,'triangle',.06,null,0,'mus')}
 if(Math.random()<.15)noise(.02,.03,'highpass',5000,null,0,'mus');
 step++;
}
export function music(on){if(timer){clearInterval(timer);timer=null}if(on&&ctx){step=0;timer=setInterval(tick,60000/(CH[mood]||CH.ok).bpm/2)}}
export function setMood(m){if(m&&CH[m]&&m!==mood){mood=m;if(timer)music(true)}else if(m&&!CH[m]&&m=='shock'){}}
// ---- Giọng "ú ớ" theo nguyên âm (bộ lọc formant) và tiếng thử loa ----
const FM={A:[800,1250],E:[480,2000],I:[300,2300],O:[500,900],U:[320,800]};
const bq=(f,q)=>{const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;return b};
export const vbase={};
export function vowel(v,who){
 if(!ctx||v=='rest')return;voicePan(who);
 const base=vbase[who]||{boss:250,narr:170,me:115,x1:215,x2:135,x3:190,x4:160}[who]||170;
 if(v=='M'){withOpt({bus:'voc',v:.7},()=>tone(base,.12,'sine',.14));return}
 if(v=='F'){withOpt({bus:'voc',v:.5},()=>noise(.09,.09,'highpass',3500));return}
 const f=FM[v];if(!f)return;const t=ctx.currentTime,o=ctx.createOscillator();o.type='sawtooth';
 const fr=base*(.92+Math.random()*.2);o.frequency.setValueAtTime(fr,t);o.frequency.linearRampToValueAtTime(fr*(.95+Math.random()*.12),t+.16);
 const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.55,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.17);
 const f1=bq(f[0],7),f2=bq(f[1],9);o.connect(f1);o.connect(f2);f1.connect(g);f2.connect(g);g.connect(B.voc.g);o.start(t);o.stop(t+.2);
}
export function test(){if(!ctx)return;withOpt({bus:'voc'},()=>tone(880,.25,'sine',.4));['A','E','O'].forEach((v,i)=>setTimeout(()=>vowel(v,'boss'),300+i*220))}
