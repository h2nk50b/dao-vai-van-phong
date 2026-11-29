// Đồng bộ khẩu hình với lời nói: chuyển câu tiếng Việt thành chuỗi khẩu hình (A E I O U M F) theo nguyên âm.
const BASE=s=>s.toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const VOW={a:'A',e:'E',i:'I',y:'I',o:'O',u:'U'};
export const estimate=(text,rate=1)=>Math.max(600,text.trim().split(/\s+/).filter(Boolean).length*260/rate);
export function timeline(text,totalMs){
 const words=text.replace(/[^\p{L}\s]/gu,' ').trim().split(/\s+/).filter(Boolean);
 if(!words.length)return[];
 const wt=words.map(w=>Math.max(2,w.length)),sum=wt.reduce((a,b)=>a+b,0),out=[];
 words.forEach((w,i)=>{
  const b=BASE(w),ms=totalMs*wt[i]/sum,vs=[];
  if(/^[mbp]/.test(b))vs.push('M');else if(/^[fv]/.test(b))vs.push('F');
  const vo=[...b].filter(c=>VOW[c]).map(c=>VOW[c]).filter((v,k,a)=>k==0||v!==a[k-1]);
  if(vo.length)vs.push(vo[0]);if(vo.length>1)vs.push(vo[vo.length-1]);
  if(/[mp]$/.test(b))vs.push('M');
  if(!vs.length)vs.push('E');
  const open=ms*.86,step=open/vs.length;
  vs.forEach(v=>out.push({v,ms:step}));out.push({v:'rest',ms:ms-open});
 });
 return out;
}
// Chạy chuỗi khẩu hình; alive() trả false thì dừng. Trả về hàm hủy.
export function play(tl,onStep,alive){
 let i=0,t=0,dead=false;
 const run=()=>{if(dead||!alive())return;if(i>=tl.length){onStep('rest');return}const s=tl[i++];onStep(s.v);t=setTimeout(run,Math.max(40,s.ms))};
 run();return()=>{dead=true;clearTimeout(t)};
}
