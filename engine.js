// Bộ máy kịch bản nhiệm vụ. Mỗi nhiệm vụ là một khối dữ liệu (xem HUONG_DAN_THEM_NHIEM_VU.md); bộ máy chạy các bước theo thứ tự.
// Bộ máy không biết gì về giao diện: mọi thao tác thật (đi, nói, vẽ đạo cụ...) do main.js cung cấp qua đối tượng A.
import {fresh,newMem} from './dialogue.js';
import POOLS from './pools.js';
const rnd=a=>a[Math.floor(Math.random()*a.length)];
export const NAMED=POOLS;
// Điều kiện: {mad:[60,100], wd:[0,1], chance:.4, broke:true, not:{...}}
export function condOK(c,x){
 if(!c)return true;
 for(const k in c){
  if(k==='chance'){if(Math.random()>c.chance)return false;continue}
  if(k==='wd'){if(!c.wd.includes(x.wd))return false;continue}
  if(typeof c[k]==='boolean'){if(!!x[k]!==c[k])return false;continue}
  if(k==='not'){if(condOK(c.not,x))return false;continue}
  const v=x[k];if(v===undefined)continue;
  if(v<c[k][0]||v>c[k][1])return false;
 }
 return true;
}
const alt=s=>s.replace(/\{([^{}|]+(?:\|[^{}|]+)+)\}/g,(_,a)=>rnd(a.split('|')));
const sub=(s,c)=>alt(s.replaceAll('{boss}',c.boss).replaceAll('{me}',c.me).replaceAll('{role}',c.role||'sếp').replaceAll('{item}',c.item||'đồ vật')).replace(/\{(\w+)\}/g,(m,k)=>c.vars&&c.vars[k]!==undefined?c.vars[k]:m);
const norm=(l,c)=>{const a=Array.isArray(l)?l:[l.w,l.t,l.e,l.s];return[a[0],sub(a[1],c),a[2]||undefined,a[3]||undefined]};
// Đổi một bước "say" thành danh sách lượt nói
export function resolveLines(step,c){
 let L=step.lines;
 if(!L&&step.pool){
  let pool=step.pool;
  if(pool==='auto'){const k=c.station&&Math.random()<.55?c.station:(c.loy>=70?'loyal':c.mad>=65?'high':c.mad>=35?'mid':'calm');pool=NAMED[c.broke?'broke':k]}
  else if(typeof pool==='string')pool=NAMED[pool.replace(/^@/,'')];
  if(!pool||!pool.length)return[];
  c.mem=c.mem||newMem();
  L=fresh(pool,(c.sc&&c.sc.id||'x')+':'+(step.key||c.idx||'p'),c.mem);
 }
 return(L||[]).map(l=>norm(l,c));
}
// Việc cũ (mảng dữ liệu cũ) được tự động dựng thành kịch bản có diễn tiến theo trạm làm việc
const ST={coffee:{carry:'cup',sfx:'coffee',ms:2600},printer:{carry:'paper',sfx:'print',ms:2600},cabinet:{carry:'box',sfx:'drawer',ms:2200},desk:{carry:null,sfx:'type',ms:2000},door:{carry:null,sfx:'door',ms:1800}};
export function legacyScenario(t,st){
 const a=ST[st]||ST.desk,heavy=t[2]>=18,steps=[];
 steps.push({do:'walk',to:st,slow:heavy});
 if(heavy)steps.push({do:'say',pool:'heavy_start'});
 steps.push({do:'act',station:st,ms:a.ms,sfx:a.sfx});
 if(a.carry||heavy)steps.push({do:'carry',item:heavy?'box':a.carry,heavy});
 if(heavy)steps.push({do:'walk',to:'boss',frac:.5,slow:true},{do:'rest',ms:1500},{do:'say',pool:'heavy_rest'},{do:'walk',to:'boss',slow:true});
 else steps.push({do:'walk',to:'boss'});
 steps.push({do:'checkbreak'},{do:'carry',item:null,heavy:false});
 if(heavy)steps.push({do:'say',pool:'heavy_arrive'});
 steps.push({do:'say',pool:'auto',key:'main'});
 steps.push({do:'random',branches:[[],[],[],[],[{do:'say',pool:'redo'},{do:'walk',to:st},{do:'act',station:st,ms:Math.round(a.ms*.7),sfx:a.sfx},{do:'carry',item:a.carry},{do:'walk',to:'boss'},{do:'carry',item:null},{do:'say',pool:'redo_ok'}]]});
 steps.push({do:'walk',to:'desk',slow:heavy});
 return{id:'legacy:'+t[0],title:t[0],steps,station:st};
}
// Kịch bản -> mảng nhiệm vụ cũ [tên, đồ vật, sức, bực, tỉ lệ vỡ, quyền lực, nơi, loại, kịch bản] để dùng chung bộ chọn việc
export function scenarioToTask(sc){
 const c=sc.cost||{};
 return[sc.title,sc.item||'đồ vật',c.en??12,c.mad??12,sc.break??.1,c.pow??14,sc.place||'office','',sc];
}
export function createEngine(A){
 const H={
  scene:async s=>A.setScene(s.place,s.kind,s.at,s.b),
  place:async s=>A.placeAt(s.at,s.b),
  walk:async(s,c)=>A.go(s.to,s.b,c.id,{slow:s.slow||c.heavy,run:s.run,frac:s.frac}),
  carry:async(s,c)=>{A.carry(s.item||null);if('heavy'in s){c.heavy=!!s.heavy;A.heavy(c.heavy)}return true},
  heavy:async(s,c)=>{c.heavy=!!s.on;A.heavy(c.heavy);return true},
  scare:async s=>{A.scare(!!s.on);return true},
  rest:async(s,c)=>A.rest(s.ms||1500,c.id),
  act:async(s,c)=>A.work(s,c.id),
  prop:async s=>{A.prop(s);return true},
  npc:async s=>{A.npc(s);return true},
  say:async(s,c)=>{const L=resolveLines(s,A.ctx(c));if(!L.length)return true;return A.speak(L,c.id)},
  emote:async s=>{A.emote(s.who||'boss',s.name,s.ms||1600);return true},
  sfx:async s=>{A.sfx(s.name,s.pan);return true},
  fx:async s=>{A.fxop(s);return true},
  wait:async(s,c)=>A.wait(s.ms||500,c.id),
  stat:async s=>{A.stat(s);return true},
  log:async s=>{A.log(s.text,s.bad);return true},
  dark:async s=>{A.dark(s);return true},
  checkbreak:async(s,c)=>{if(c.broke){await A.brk(c);c.broke=false;c.wasBroke=true}return true},
  choice:async(s,c)=>{const i=await A.choose(s.prompt,s.options.map(o=>o.label),s);if(i==null)return false;const o=s.options[i];if(o.fx)A.stat(o.fx);return run(o.steps||[],c)},
  if:async(s,c)=>run((condOK(s.cond,A.state(c))?s.then:s.else)||[],c),
  random:async(s,c)=>run(rnd(s.branches),c),
  letter:async s=>{A.letter(s);return true},
  stamp:async s=>{await A.stamp(s);return true},
  resolve:async(s,c)=>{A.resolve(s);return true},
  flag:async(s,c)=>{(c.flags=c.flags||{})[s.set]=s.value!==false;return true},
  end:async()=>'end'
 };
 async function run(steps,c){
  for(let i=0;i<steps.length;i++){
   const s=steps[i];if(A.dead(c.id))return false;
   if(s.when&&!condOK(s.when,A.state(c)))continue;
   c.idx=(c.idx||'')+'.'+i;
   const h=H[s.do];if(!h){A.warn('Bước không hợp lệ: '+s.do+' (kịch bản '+(c.sc&&c.sc.id)+')');continue}
   const r=await h(s,c);
   if(r===false)return false;if(r==='end')return 'end';
  }
  return true;
 }
 return{run,steps:Object.keys(H)};
}
export const STEP_NAMES=['scene','place','walk','carry','heavy','scare','rest','act','prop','npc','say','emote','sfx','fx','wait','stat','log','dark','checkbreak','choice','if','random','flag','letter','stamp','resolve','end'];
