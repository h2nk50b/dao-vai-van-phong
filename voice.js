// Giọng nói nhân vật: (1) file thu sẵn trong voice/ nếu có, (2) giọng đọc tiếng Việt của trình duyệt, (3) giọng "ú ớ" nếu máy không có tiếng Việt.
import * as audio from './audio.js';
import * as lip from './lipsync.js';
const synth=typeof speechSynthesis!='undefined'?speechSynthesis:null;
let voices=[],mode='auto',manifest={boss:{},me:{}},sid=0,curRes=null,curAudio=null,timer=0,stopLip=null;
try{mode=localStorage.getItem('dvvp_voice')||'auto'}catch(e){}
export const profiles={};
export function profile(id,p){profiles[id]=p;audio.vbase[id]=Math.round((p.pitch||1)*170)}
export function init(){
 if(synth){const l=()=>{voices=synth.getVoices()||[]};l();synth.onvoiceschanged=l}
 if(typeof fetch=='function')fetch('voice/index.json').then(r=>r.ok?r.json():null).then(j=>{if(j)manifest=Object.assign(manifest,j)}).catch(()=>{});
}
const vi=()=>voices.filter(v=>/^vi/i.test(v.lang));
export const hasVN=()=>vi().length>0;
export const getMode=()=>mode=='auto'?(hasVN()?'tts':'babble'):mode;
export function cycle(){
 const order=hasVN()?['tts','babble','off']:['babble','off'];
 mode=order[(order.indexOf(getMode())+1)%order.length];
 try{localStorage.setItem('dvvp_voice',mode)}catch(e){}
 return getMode();
}
export function stop(){
 sid++;if(synth)try{synth.cancel()}catch(e){}
 if(curAudio){try{curAudio.pause()}catch(e){}curAudio=null}
 clearTimeout(timer);if(stopLip){stopLip();stopLip=null}const r=curRes;curRes=null;if(r)r();
}
export function speak(who,text,mouth=()=>{},viseme=()=>{}){
 return new Promise(res=>{
  const m=getMode();if(m=='off'){res();return}
  const my=++sid;curRes=res;audio.voicePan(who);
  const alive=()=>my===sid;
  const done=()=>{if(my===sid){if(stopLip){stopLip();stopLip=null}viseme('rest',who);mouth(false,who);curRes=null}res()};
  if(/\(/.test(text))audio.sfx('sigh');
  const clean=text.replace(/\([^)]*\)/g,' ').replace(/\.{2,}/g,', ').trim();
  const f=manifest[who]&&manifest[who][text];
  const startLip=ms=>{if(stopLip)stopLip();stopLip=lip.play(lip.timeline(clean,ms),v=>viseme(v,who),alive)};
  if(f){const a=new Audio('voice/'+f);curAudio=a;a.onplay=()=>{if(alive()){mouth(true,who);startLip(isFinite(a.duration)&&a.duration>0?a.duration*1000:lip.estimate(clean))}};a.onended=a.onerror=done;a.play().catch(done);return}
  if(m=='tts'&&synth&&hasVN()&&clean){
   const L=vi(),u=new SpeechSynthesisUtterance(clean);
   u.lang='vi-VN';u.voice=(who=='me'&&L[1])?L[1]:(who=='narr'&&L[2])?L[2]:(who=='x2'&&L[1])?L[1]:L[0];u.pitch=(profiles[who]&&profiles[who].pitch)||({boss:1.3,me:.7,narr:1,x1:1.2,x2:.85,x3:1.08}[who]||1);u.rate={boss:1.05,me:.95,narr:.98,x1:1.02,x2:.92,x3:1}[who]||1;
   u.onstart=()=>{if(alive()){mouth(true,who);startLip(lip.estimate(clean,u.rate))}};u.onend=u.onerror=done;
   synth.speak(u);timer=setTimeout(done,12000);return;
  }
  const ms=Math.max(700,clean.split(/\s+/).filter(Boolean).length*230);
  mouth(true,who);if(stopLip)stopLip();
  stopLip=lip.play(lip.timeline(clean,ms),v=>{viseme(v,who);audio.vowel(v,who)},alive);
  timer=setTimeout(done,ms+150);
 });
}
