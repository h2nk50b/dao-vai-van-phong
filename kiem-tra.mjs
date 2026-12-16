// Kiểm tra nhanh các kịch bản trước khi đưa lên: node kiem-tra.mjs
// Báo lỗi thường gặp: thiếu id/steps, tên bước sai, kho thoại không tồn tại, đạo cụ/bối cảnh không có.
import {STEP_NAMES,NAMED} from './engine.js';
import {PROPS} from './props.js';
import {extraPlaces} from './scenes_extra.js';
const PLACES=new Set(['office','meeting','animal',...extraPlaces]);
let list;try{list=(await import('./kb-danh-sach.js')).default}catch(e){console.log('Không đọc được kb-danh-sach.js:',e.message);process.exit(1)}
const TRIG=new Set(['banh-ve','nghi-ngoi','resign','poke-head','poke-body','poke-legs','ngay-moi','het-ngay']);
let bad=0,total=0,ids=new Set();
const err=(id,m)=>{bad++;console.log(` ✗ [${id}] ${m}`)};
function checkLines(L,id,where){for(const l of L){const a=Array.isArray(l)?l:[l.w,l.t];if(!a[0]||typeof a[1]!=='string')err(id,where+': lượt nói sai dạng '+JSON.stringify(l))}}
function walk(steps,id,path){
 if(!Array.isArray(steps)){err(id,path+': "steps" phải là danh sách');return}
 steps.forEach((s,i)=>{const w=path+'#'+(i+1);
  if(!STEP_NAMES.includes(s.do)){err(id,`${w}: bước "${s.do}" không tồn tại`);return}
  if(s.do==='say'){if(!s.lines&&!s.pool)err(id,w+': "say" cần lines hoặc pool');
   if(typeof s.pool==='string'&&s.pool!=='auto'&&!NAMED[s.pool.replace(/^@/,'')])err(id,`${w}: kho thoại "${s.pool}" không có`);
   if(s.lines)checkLines(s.lines,id,w);
   if(Array.isArray(s.pool))s.pool.forEach(v=>checkLines(v,id,w))}
  if(s.do==='scene'&&!PLACES.has(s.place))err(id,`${w}: bối cảnh "${s.place}" không có`);
  if(s.do==='prop'&&s.add&&!PROPS[s.add.name])err(id,`${w}: đạo cụ "${s.add.name}" không có`);
  if(s.do==='choice'){(s.options||[]).forEach((o,k)=>walk(o.steps||[],id,w+'.lựa chọn'+(k+1)))}
  if(s.do==='if'){walk(s.then||[],id,w+'.then');walk(s.else||[],id,w+'.else')}
  if(s.do==='random')(s.branches||[]).forEach((b,k)=>walk(b,id,w+'.nhánh'+(k+1)));
 });
}
for(const f of list){
 let arr;try{arr=(await import('./'+f)).default}catch(e){err(f,'file lỗi cú pháp: '+e.message);continue}
 for(const sc of arr){total++;const id=sc.id||'(không id)';
  if(!sc.id)err(id,'thiếu id');else if(ids.has(sc.id))err(id,'trùng id');ids.add(sc.id);
  if(!sc.title&&!sc.trigger)err(id,'thiếu title');
  if(!sc.cost&&!sc.trigger)err(id,'thiếu cost (en, mad, pow, hours)');
  walk(sc.steps,id,'steps');
  if(sc.trigger&&!TRIG.has(sc.trigger))err(id,'trigger "'+sc.trigger+'" không có. Hợp lệ: '+[...TRIG].join(', '));
 }
}
console.log(bad?`\nCó ${bad} lỗi.`:`\nTất cả ${total} kịch bản hợp lệ.`);
process.exit(bad?1:0);
