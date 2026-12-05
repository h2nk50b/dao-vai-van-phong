// Động vật vẽ nhiều lớp (SVG): da/lông có đổ bóng, hoa văn, mắt có đồng tử, râu; từng bộ phận (đầu, hàm, đuôi, chân, tai, vòi) cử động riêng bằng CSS.
// petSVG(kind) trả về <svg>. Sự cố (incident) bật bằng cách thêm lớp inc-<tên> lên <svg>.
const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16&255,n>>8&255,n&255]};
const rgb=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return rgb(x.map((v,i)=>v+(y[i]-v)*t))};
const dk=(c,f=.2)=>mix(c,'#000000',f),lt=(c,f=.2)=>mix(c,'#ffffff',f);
let AID=0;const K='#1b2a41';
const lg=(id,a,b,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const shadow=(cx,rx)=>`<ellipse cx="${cx}" cy="141" rx="${rx}" ry="7" fill="#000" opacity=".28"/>`;
const wrap=(kind,inner,defs='')=>`<svg class="pet pet-${kind}" viewBox="0 0 250 150" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;

// ===== Họ mèo: hổ, báo, mèo =====
function felid(kind,o){
 const id='p'+(++AID),body='M34 84Q32 46 82 42L156 44Q196 48 198 82Q196 106 174 108L58 108Q34 106 34 84Z';
 const c1=o.c1,c2=o.c2,bel=o.bel;
 const defs=lg(id+'b',lt(c1,.14),c2)+lg(id+'d',dk(c1,.18),dk(c2,.3))+`<radialGradient id="${id}h" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="${lt(c1,.16)}"/><stop offset="1" stop-color="${c2}"/></radialGradient><clipPath id="${id}c"><path d="${body}"/></clipPath>`;
 let pat='';
 if(o.pat=='stripe')pat=['M62 42q8 24-2 52','M82 40q8 26 0 58','M104 40q6 28-2 62','M126 42q7 26-1 56','M148 44q6 24-2 48','M170 50q4 20-2 36','M44 62q8 8 4 24'].map(d=>`<path d="${d}" fill="none" stroke="#1a1210" stroke-width="6.5" stroke-linecap="round"/>`).join('');
 if(o.pat=='spot')pat=[[60,60],[84,52],[108,58],[132,52],[156,60],[72,80],[98,84],[122,80],[148,84],[172,76],[48,86],[84,98],[112,98],[140,100],[164,94]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${6+i%3}" fill="${dk(c1,.18)}" stroke="#2a1a0c" stroke-width="2.6" stroke-dasharray="${9+i%4} 3.5"/>`).join('');
 if(o.pat=='tabby')pat=['M60 44q4 20-2 42','M78 42q4 22 0 50','M98 42q3 24-1 56','M118 44q4 22 0 54','M138 44q4 22-1 48','M158 48q3 18-1 36'].map(d=>`<path d="${d}" fill="none" stroke="${dk(c2,.35)}" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>`).join('');
 const leg=(x,cls,far)=>`<g class="lg ${cls}"><path d="M${x} 100v28q0 12 11 12t11-12v-28z" fill="url(#${id}${far?'d':'b'})"/><path d="M${x} 100v28q0 12 11 12t11-12v-28" fill="none" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="${x+11}" cy="139" rx="13" ry="5.6" fill="${far?dk(c2,.3):c1}" stroke="${K}" stroke-width="2"/>${far?'':`<ellipse cx="${x+11}" cy="98" rx="19" ry="16" fill="url(#${id}b)"/>${o.pat=='stripe'?`<path d="M${x+2} 90q6 8 2 18M${x+14} 88q6 8 2 18" fill="none" stroke="#1a1210" stroke-width="5" stroke-linecap="round"/>`:o.pat=='spot'?`<circle cx="${x+8}" cy="96" r="5" fill="${dk(c1,.18)}" stroke="#2a1a0c" stroke-width="2.2" stroke-dasharray="8 3"/>`:''}`}</g>`;
 const tailRings=o.pat=='stripe'?`<path d="M34 76Q2 70 6 40Q8 22 30 20" fill="none" stroke="#1a1210" stroke-width="11.5" stroke-linecap="round" stroke-dasharray="7 11"/>`:o.pat=='spot'?`<path d="M34 76Q2 70 6 40Q8 22 30 20" fill="none" stroke="#2a1a0c" stroke-width="10" stroke-linecap="round" stroke-dasharray="3 10" opacity=".8"/>`:'';
 const ear=(x,y,far)=>o.cat?`<path d="M${x-8} ${y+8}L${x-3} ${y-14}L${x+9} ${y+4}Z" fill="${far?dk(c1,.2):c1}" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/><path d="M${x-4} ${y+4}L${x-2} ${y-7}L${x+4} ${y+3}Z" fill="#f2a1ad"/>`:`<circle cx="${x}" cy="${y}" r="7.5" fill="${far?dk(c1,.2):c1}" stroke="${K}" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="4" fill="${o.cat?'#f2a1ad':dk(bel,.1)}"/>`;
 const head=`<g transform="translate(206 62)"><g class="head">
  ${ear(-22,-15,1)}<ellipse rx="26" ry="22.5" fill="url(#${id}h)" stroke="${K}" stroke-width="2.4"/>${ear(-6,-21)}
  ${o.pat=='stripe'?`<path d="M-4 -20q2 8 -1 12M4 -20q1 7-1 12M-12 -16q2 6 0 10" fill="none" stroke="#1a1210" stroke-width="3" stroke-linecap="round"/><path d="M-22 4q6 8 16 8M-24 -4q5 4 12 4" fill="none" stroke="#1a1210" stroke-width="2.6" stroke-linecap="round"/>`:''}
  ${o.pat=='spot'?[[-6,-14],[4,-16],[-14,-8],[-10,4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#2a1a0c"/>`).join(''):''}
  <path d="M-22 6Q-10 24 14 19Q2 10 -22 6Z" fill="${bel}" opacity=".9"/>
  <g class="jaw"><ellipse cx="16" cy="17" rx="11" ry="5.6" fill="${bel}" stroke="${K}" stroke-width="2"/><ellipse class="tng" cx="16" cy="16" rx="7" ry="3" fill="#d9707a"/></g>
  <ellipse cx="17" cy="8" rx="13" ry="9.4" fill="${bel}" stroke="${K}" stroke-width="2"/>
  <path d="M23 0q6 0 6 4.4q-6 6.4-12 0q0-4.4 6-4.4z" fill="${o.cat?'#e58a96':'#4a2a2a'}" stroke="${K}" stroke-width="1.6"/><path d="M23 6v6M23 12q-4 4-9 2M23 12q4 4 9 1" fill="none" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>
  <g class="eye"><path d="M1 -6q7 -7 15 -1q-7 6-15 1z" fill="${o.eye}" stroke="${K}" stroke-width="1.8"/><ellipse cx="9" cy="-5.4" rx="1.9" ry="4" fill="#0a0a0a"/><circle cx="10.4" cy="-7.4" r="1.2" fill="#fff"/><path class="lid" d="M0 -7q8 -9 17 -1l-1 3q-8-6-15 0z" fill="${c1}" stroke="${K}" stroke-width="1.2"/></g>
  <g stroke="#fff" stroke-width="1.3" opacity=".85" stroke-linecap="round"><path d="M24 7l22-5M24 9l23 3M23 11l20 9"/></g></g></g>`;
 const s=o.scale||1;
 return wrap(kind,`${shadow(125,92)}<g class="rig" ${s!=1?`transform="translate(${125-125*s} ${140-140*s}) scale(${s})"`:''}>
  <g class="tail"><path d="M34 76Q2 70 6 40Q8 22 30 20" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M34 76Q2 70 6 40Q8 22 30 20" fill="none" stroke="${c1}" stroke-width="10.5" stroke-linecap="round"/>${tailRings}</g>
  ${leg(78,'lgB',1)}${leg(138,'lgA',1)}
  <g class="body"><path d="${body}" fill="url(#${id}b)" stroke="${K}" stroke-width="2.6"/><g clip-path="url(#${id}c)">${pat}<ellipse cx="116" cy="112" rx="84" ry="18" fill="${bel}" opacity=".85"/><ellipse cx="110" cy="48" rx="80" ry="10" fill="#fff" opacity=".12"/></g></g>
  ${leg(54,'lgA')}${leg(160,'lgB')}${head}</g>`,defs);
}
// ===== Lợn =====
function pig(){
 const id='p'+(++AID),c1='#f7b2bb',c2='#e48794';
 const defs=lg(id+'b',lt(c1,.18),c2)+`<radialGradient id="${id}h" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="${lt(c1,.2)}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
 const leg=(x,cls,far)=>`<g class="lg ${cls}"><path d="M${x} 104h20v26q0 6-10 6t-10-6z" fill="${far?dk(c2,.15):c1}" stroke="${K}" stroke-width="2.2"/>${far?'':`<ellipse cx="${x+10}" cy="102" rx="17" ry="15" fill="url(#${id}b)"/>`}<path d="M${x+1} 134h18v6h-18z" fill="#3a2a2a" stroke="${K}" stroke-width="1.6"/></g>`;
 return wrap('pig',`${shadow(125,92)}
  <g class="tail"><path d="M52 76q-18-8-10-22q8-10 14 0q4 8-6 8" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M52 76q-18-8-10-22q8-10 14 0q4 8-6 8" fill="none" stroke="${c2}" stroke-width="4" stroke-linecap="round"/></g>
  ${leg(76,'lgB',1)}${leg(150,'lgA',1)}
  <g class="body"><ellipse cx="116" cy="82" rx="76" ry="42" fill="url(#${id}b)" stroke="${K}" stroke-width="2.6"/><ellipse cx="110" cy="102" rx="60" ry="16" fill="#fff" opacity=".18"/><ellipse cx="100" cy="56" rx="50" ry="8" fill="#fff" opacity=".2"/>
   <g class="mud"><ellipse cx="90" cy="96" rx="34" ry="14" fill="#6b4a2c" opacity=".9"/><ellipse cx="140" cy="70" rx="26" ry="12" fill="#7a5632" opacity=".9"/><ellipse cx="70" cy="70" rx="18" ry="9" fill="#6b4a2c" opacity=".9"/><ellipse cx="156" cy="100" rx="22" ry="10" fill="#5e4026" opacity=".9"/><circle cx="110" cy="80" r="6" fill="#8a6a42"/></g></g>
  ${leg(56,'lgA')}${leg(166,'lgB')}
  <g transform="translate(196 76)"><g class="head"><path class="ear" d="M-10 -26q-18-8-20 8q10 6 22 0z" fill="${dk(c1,.1)}" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
   <circle r="30" fill="url(#${id}h)" stroke="${K}" stroke-width="2.4"/><path class="ear2" d="M6 -26q18-12 24 4q-8 8-22 6z" fill="${c1}" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
   <g class="jaw"><path d="M10 16q12 8 24 0" fill="none" stroke="${K}" stroke-width="2.2" stroke-linecap="round"/></g>
   <ellipse cx="30" cy="6" rx="14" ry="12" fill="${lt(c2,.12)}" stroke="${K}" stroke-width="2.4"/><ellipse cx="26" cy="4" rx="2.6" ry="4" fill="#5a2a33"/><ellipse cx="35" cy="4" rx="2.6" ry="4" fill="#5a2a33"/>
   <g class="eye"><ellipse cx="9" cy="-8" rx="4" ry="4.4" fill="#fff" stroke="${K}" stroke-width="1.6"/><circle cx="10" cy="-8" r="2.4" fill="#1a1210"/><circle cx="11" cy="-9.4" r="1" fill="#fff"/><path class="lid" d="M4 -12q6-6 12 0l-1 3q-5-4-10 0z" fill="${c1}" stroke="${K}" stroke-width="1.2"/></g>
   <path d="M2 -16q8-5 14 0" fill="none" stroke="${dk(c2,.3)}" stroke-width="2" stroke-linecap="round"/></g></g>`,defs);
}
// ===== Voi =====
function elephant(){
 const id='p'+(++AID),c1='#9aa3ad',c2='#69727d';
 const defs=lg(id+'b',lt(c1,.16),c2)+`<radialGradient id="${id}h" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="${lt(c1,.2)}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
 const leg=(x,cls,far)=>`<g class="lg ${cls}"><path d="M${x} 84h32v46q0 8-16 8t-16-8z" fill="${far?dk(c2,.1):c1}" stroke="${K}" stroke-width="2.4"/><path d="M${x+2} 116q14 3 28 0" stroke="${dk(c2,.2)}" stroke-width="1.6" fill="none"/>${[4,13,22].map(n=>`<ellipse class="nail" cx="${x+n+3}" cy="136" rx="4" ry="3.2" fill="#e7ddd0" stroke="${K}" stroke-width="1.4"/>`).join('')}</g>`;
 const wr=`<path d="M46 60q10 8 30 4M52 82q16 6 40 0M120 50q16 6 36 2M130 100q14 4 32 0" fill="none" stroke="${dk(c2,.25)}" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>`;
 return wrap('elephant',`${shadow(125,100)}
  <g class="tail"><path d="M40 76q-14 8-10 34" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M40 76q-14 8-10 34" fill="none" stroke="${c2}" stroke-width="4.4" stroke-linecap="round"/><path d="M26 110l-4 8M30 112l0 9M34 110l4 8" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/></g>
  ${leg(60,'lgB',1)}${leg(150,'lgA',1)}
  <g class="body"><ellipse cx="120" cy="70" rx="84" ry="56" fill="url(#${id}b)" stroke="${K}" stroke-width="2.8"/>${wr}<ellipse cx="108" cy="30" rx="60" ry="9" fill="#fff" opacity=".16"/></g>
  ${leg(40,'lgA')}${leg(166,'lgB')}
  <g transform="translate(198 64)"><g class="head"><g class="ear"><path d="M-6 -30q-34-10-40 22q-4 36 24 40q14-2 20-18z" fill="${dk(c1,.1)}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/><path d="M-12 -18q-18-2-20 16q0 16 14 20" fill="none" stroke="#c98a8f" stroke-width="2.6" opacity=".7"/></g>
   <circle r="36" fill="url(#${id}h)" stroke="${K}" stroke-width="2.6"/>
   <g class="trunk"><path d="M18 8Q38 14 38 44Q38 64 30 76" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M18 8Q38 14 38 44Q38 64 30 76" fill="none" stroke="${c1}" stroke-width="20" stroke-linecap="round"/>${[22,34,46,58].map((y,i)=>`<path d="M${28+(i%2)*2} ${y}q8 3 14 0" fill="none" stroke="${dk(c2,.3)}" stroke-width="1.6" opacity=".6"/>`).join('')}<ellipse cx="29" cy="78" rx="8" ry="5" fill="${dk(c2,.1)}" stroke="${K}" stroke-width="2"/></g>
   <path d="M20 14q20 10 18 34q-3-14-18-22z" fill="#f4eee0" stroke="${K}" stroke-width="2"/>
   <g class="eye"><ellipse cx="10" cy="-8" rx="4.2" ry="4.4" fill="#fff" stroke="${K}" stroke-width="1.6"/><circle cx="11" cy="-8" r="2.5" fill="#2a1a10"/><circle cx="12" cy="-9.4" r="1" fill="#fff"/><path class="lid" d="M4 -13q7-6 14 0l-1 3q-6-4-12 0z" fill="${c1}" stroke="${K}" stroke-width="1.2"/></g>
   <path d="M2 -16q8-6 16 0" fill="none" stroke="${dk(c2,.35)}" stroke-width="2" stroke-linecap="round"/></g></g>`,defs);
}
// ===== Trăn =====
function python(){
 const id='p'+(++AID),A='M8 132C40 96 72 150 104 120S158 86 184 112S226 128 230 84Q232 60 216 50',B='M8 132C36 112 76 138 104 120S160 100 184 112S224 118 230 84Q232 60 216 50',C='M8 132C44 90 70 148 104 120S156 80 184 112S228 130 230 84Q232 60 216 50';
 const an=`<animate attributeName="d" dur="5s" repeatCount="indefinite" values="${A};${B};${C};${A}"/>`;
 const defs=lg(id+'g','#9bb34a','#4d6420',0);
 return wrap('python',`<ellipse cx="120" cy="143" rx="104" ry="6" fill="#000" opacity=".26"/>
  <g class="body"><path d="${A}" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round">${an}</path><path d="${A}" fill="none" stroke="url(#${id}g)" stroke-width="19" stroke-linecap="round">${an}</path>
  <path d="${A}" fill="none" stroke="#2f3d12" stroke-width="12" stroke-linecap="butt" stroke-dasharray="11 15" opacity=".62">${an}</path><path d="${A}" fill="none" stroke="#e3efb0" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="3 8" opacity=".5" transform="translate(0 -5)">${an}</path></g>
  <g transform="translate(218 48) rotate(-20)"><g class="head"><ellipse rx="19" ry="12" fill="url(#${id}g)" stroke="${K}" stroke-width="2.4"/><path d="M-10 -6q14-8 26 2" fill="none" stroke="#2f3d12" stroke-width="3" opacity=".6"/>
   <g class="eye"><ellipse cx="6" cy="-3" rx="4" ry="3.4" fill="#e8c43a" stroke="${K}" stroke-width="1.4"/><ellipse cx="6.4" cy="-3" rx="1.1" ry="3" fill="#0a0a0a"/><path class="lid" d="M1 -7q6-4 11 0l-1 2.4q-5-3-9 0z" fill="#7d9340" stroke="${K}" stroke-width="1"/></g>
   <g class="tongue"><path d="M17 3l22 1M39 4l8-5M39 4l8 5" fill="none" stroke="#d6322f" stroke-width="2.2" stroke-linecap="round"/></g><circle cx="14" cy="-1" r="1.2" fill="${K}"/></g></g>`,defs);
}
const KINDS={
 tiger:()=>felid('tiger',{c1:'#e8892b',c2:'#b55a14',bel:'#fbeed4',pat:'stripe',eye:'#e0b83a'}),
 leopard:()=>felid('leopard',{c1:'#dcb36a',c2:'#a67a34',bel:'#f6e8c8',pat:'spot',eye:'#9bc34a',scale:.92}),
 cat:()=>felid('cat',{c1:'#b9a48a',c2:'#8a7358',bel:'#f4ece0',pat:'tabby',eye:'#7fc86a',cat:1,scale:.62}),
 pig,elephant,python
};
export const petKinds=Object.keys(KINDS);
export const petSVG=k=>KINDS[k]?KINDS[k]():'';
