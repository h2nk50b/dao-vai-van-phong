// Nhân vật SVG v2: da/tóc/áo có đổ bóng, mắt có mí và tròng nhìn được, lông mày theo cảm xúc, miệng có 8 khẩu hình (đồng bộ lời nói).
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=c=>c.length==4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c;
const hex=c=>{const n=parseInt(norm(c).slice(1),16);return[n>>16&255,n>>8&255,n&255]};
const rgb=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return rgb(x.map((v,i)=>v+(y[i]-v)*t))};
const dk=(c,f=.14)=>mix(c,'#000000',f),lt=(c,f=.2)=>mix(c,'#ffffff',f);
let UID=0;
export function gaze(svg,dx,dy){if(!svg)return;svg.style.setProperty('--lx',dx+'px');svg.style.setProperty('--ly',dy+'px')}
export function av(o,mood,carry=null){
 const id='a'+(++UID),bw=[24,32,46][o.body],sc=[.88,1,1.1][o.h],sk=o.skin||'#f1c9a0',sd=dk(sk,.16),hr=o.hair,tp=o.top||0,hs=o.hs,L='#1b2a41';
 const S=(w=2,c=L)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,sw=S();
 const X=60-bw,lw=bw*.45,HF=`url(#${id}h)`;
 const lip=mix(sk,'#b8434f',.55),lipd=mix(sk,'#7a2230',.7),cav='#4a1a22',teeth='#f8f6ee',tongue='#d9707a';
 const circ=a=>a.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
 // --- tóc ---
 const fr0=`<path d="M38 44Q36 20 60 20Q84 20 82 44Q76 32 66 33Q58 28 50 34Q42 32 38 44Z" fill="${HF}" ${sw}/><path d="M45 30Q54 24 64 27" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 const fr5=`<path d="M38 45Q36 19 61 19Q85 20 82 45Q78 33 70 31Q52 36 38 45Z" fill="${HF}" ${sw}/><path d="M52 24Q62 21 72 25" stroke="#fff" stroke-opacity=".4" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
 let back='',hair=fr0;
 if(hs==1)hair=`<path d="M39 43Q34 52 40 59Q42 50 41 44Z" fill="${HF}" ${sw}/><path d="M81 43Q86 52 80 59Q78 50 79 44Z" fill="${HF}" ${sw}/><path d="M48 28Q58 23 68 28" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 if(hs==2)back=`<path d="M36 44Q36 16 60 16Q84 16 84 44L87 88Q60 96 33 88Z" fill="${HF}" ${sw}/>`;
 if(hs==3){back=`<g fill="${HF}" ${sw}>${circ([[42,30,10],[55,23,11],[68,23,11],[79,30,10],[37,42,8],[83,42,8]])}</g>`;hair=`<g fill="${HF}" ${sw}>${circ([[48,29,7],[60,26,8],[72,29,7]])}</g>`}
 if(hs==4)back=`<path d="M80 34Q110 34 100 82Q94 62 80 50Z" fill="${HF}" ${sw}/><circle cx="82" cy="37" r="3.2" fill="#d6322f" ${S(1.5)}/>`;
 if(hs==5)hair=fr5;
 // --- mắt ---
 const LID={ok:[1.2,1.2],angry:[3.8,1.8],tired:[5,5.6],cry:[1.6,4],shock:[0,0],smile:[2.4,2.4]}[mood]||[1.2,1.2];
 const eye=(x,side)=>{
  const ci=LID[0],co=LID[1],cl=side<0?co:ci,cr=side<0?ci:co,y=47,top=y-5.4;
  const big=mood=='shock',pr=big?1.1:1.55,ir=big?2.5:3;
  return `<ellipse cx="${x}" cy="${y}" rx="4.8" ry="5.2" fill="#fff" ${S(1.2)}/>
  <g clip-path="url(#${id}e${side<0?1:2})"><g class="gz"><circle cx="${x}" cy="${y+.4}" r="${ir}" fill="${o.iris||'#5a3a22'}"/><circle cx="${x}" cy="${y+.4}" r="${pr}" fill="#0e0e12"/><circle cx="${x+1.1}" cy="${y-.9}" r=".95" fill="#fff"/>${mood=='cry'?`<ellipse cx="${x}" cy="${y+3}" rx="3" ry="1" fill="#cfe9ff" opacity=".85"/>`:''}</g>
  <path d="M${x-5.2} ${top-1}H${x+5.2}V${top-1+cr}L${x-5.2} ${top-1+cl}Z" fill="${sk}"/><path d="M${x-5.2} ${top-1+cl}L${x+5.2} ${top-1+cr}" stroke="${dk(sk,.4)}" stroke-width="1.1" opacity=".7"/>
  <rect class="bl" x="${x-5.4}" y="${top-1.5}" width="10.8" height="12.6" fill="${sk}" style="animation-duration:${(4+Math.random()*3).toFixed(1)}s;animation-delay:-${(Math.random()*4).toFixed(1)}s"/></g>
  <path d="M${x-5} ${y-2.6}Q${x} ${y-6.6} ${x+5} ${y-2.6}" fill="none" ${S(1.5)} opacity=".85"/>
  ${mood=='tired'||mood=='cry'?`<path d="M${x-4} ${y+6.3}Q${x} ${y+8.3} ${x+4} ${y+6.3}" fill="none" stroke="${dk(sk,.32)}" stroke-width="1.3" opacity=".6"/>`:''}
  ${mood=='cry'?`<ellipse cx="${x}" cy="${y}" rx="5.6" ry="6" fill="none" stroke="#e36a6a" stroke-width="1.2" opacity=".5"/>`:''}`;
 };
 // --- lông mày ---
 const BR={ok:[38.4,38.8,2.2],angry:[41,36.4,-.5],tired:[38.4,40.2,1.2],cry:[36.2,40.6,1.6],shock:[33.8,34.6,3.2],smile:[37.8,37.6,2.8]}[mood]||[38.4,38.8,2.2];
 const brow=side=>{const xo=side<0?44.5:75.5,xi=side<0?57:63,xm=(xo+xi)/2,[bi,bo,ar]=BR,ym=Math.min(bi,bo)-ar;
  return `<path d="M${xo} ${bo-1}Q${xm} ${ym-1.3} ${xi} ${bi-1.4}L${xi} ${bi+1.2}Q${xm} ${ym+1.1} ${xo} ${bo+.5}Z" fill="${HF}"/>`};
 // --- miệng: nghỉ theo cảm xúc + 7 khẩu hình ---
 const REST={
  ok:`<path d="M52.5 60.8Q60 64.2 67.5 60.8" fill="none" ${S(2,lipd)}/><path d="M55.5 63.6Q60 65.4 64.5 63.6" fill="none" ${S(2.2,lip)} opacity=".75"/>`,
  smile:`<path d="M51.5 60Q60 67 68.5 60Q60 62.6 51.5 60Z" fill="${teeth}" ${S(1.6,lipd)}/>`,
  tired:`<path d="M53 62.6Q57 61 60 62.4Q63 63.8 67 62.4" fill="none" ${S(2,lipd)}/>`,
  angry:`<path d="M53.5 63.4Q60 60.4 66.5 63.4L66 65.2Q60 62.4 54 65.2Z" fill="${teeth}" ${S(1,lipd)}/><path d="M52 65Q60 59.5 68 65" fill="none" ${S(2.2,lipd)}/>`,
  cry:`<path d="M52.5 65.4Q60 58.8 67.5 65.4" fill="none" ${S(2.4,lipd)}/><path d="M54 66.4Q60 63.8 66 66.4" fill="none" ${S(2,lip)} opacity=".8"/>`,
  shock:`<ellipse cx="60" cy="63.6" rx="4.4" ry="5.3" fill="${cav}" ${S(2.2,lipd)}/>`
 }[mood]||'';
 const VIS=`<g class="v v-rest">${REST}</g>
 <g class="v v-A"><path d="M52 59.5Q60 57.5 68 59.5Q66.5 67.5 60 68Q53.5 67.5 52 59.5Z" fill="${cav}" ${S(1.8,lipd)}/><path d="M54 59.6Q60 58.2 66 59.6L65.6 61.8Q60 60.6 54.4 61.8Z" fill="${teeth}"/><ellipse cx="60" cy="65.6" rx="4.2" ry="2.1" fill="${tongue}"/></g>
 <g class="v v-E"><path d="M50.5 60.5Q60 58.5 69.5 60.5Q68 65.8 60 66.2Q52 65.8 50.5 60.5Z" fill="${cav}" ${S(1.8,lipd)}/><path d="M52.5 60.8Q60 59.4 67.5 60.8L67 62.6Q60 61.6 53 62.6Z" fill="${teeth}"/></g>
 <g class="v v-I"><path d="M51.2 61.2Q60 59.6 68.8 61.2Q67 64.6 60 65Q53 64.6 51.2 61.2Z" fill="${cav}" ${S(1.8,lipd)}/><path d="M53 61.4Q60 60.2 67 61.4L66.6 62.8Q60 62 53.4 62.8Z" fill="${teeth}"/></g>
 <g class="v v-O"><ellipse cx="60" cy="63.6" rx="4" ry="4.8" fill="${cav}" ${S(2.2,lipd)}/><ellipse cx="60" cy="63.6" rx="5.4" ry="6" fill="none" stroke="${lip}" stroke-width="1.2" opacity=".6"/></g>
 <g class="v v-U"><ellipse cx="60" cy="63" rx="2.8" ry="3" fill="${cav}" ${S(2.4,lipd)}/><ellipse cx="60" cy="63" rx="4.4" ry="4.6" fill="none" stroke="${lip}" stroke-width="1.2" opacity=".55"/></g>
 <g class="v v-M"><path d="M53 62.2Q60 60.8 67 62.2" fill="none" ${S(3,lip)}/><path d="M53 62.2Q60 60.8 67 62.2" fill="none" ${S(1,lipd)} opacity=".8"/></g>
 <g class="v v-F"><path d="M53 60.6Q60 59 67 60.6L66 63.4Q60 62 54 63.4Z" fill="${teeth}" ${S(1,lipd)}/><path d="M54 63.6Q60 66.8 66 63.6" fill="none" ${S(2.4,lip)}/></g>`;
 const beard=o.beard==1?`<path d="M40 50Q40 76 60 77Q80 76 80 50Q76 63 60 63Q44 63 40 50Z" fill="${HF}" ${sw}/>`:o.beard==2?`<path d="M51 57Q55 54 60 56Q65 54 69 57Q64 60 60 58Q56 60 51 57Z" fill="${HF}" ${S(1.8)}/>`:'';
 const mask=o.acc==1?`<path d="M41 54Q60 52 79 54L77 70Q60 78 43 70Z" fill="#e8f1f4" ${sw}/><path d="M46 60h24M47 65h22" stroke="#b7c9cf" stroke-width="1.4"/>`:'';
 const cap=o.acc==2?`<path d="M37 41Q38 15 61 15Q84 15 83 41Q60 34 37 41Z" fill="#c9302c" ${sw}/><path d="M78 38Q100 35 101 42Q92 45 80 42Z" fill="#9e2220" ${sw}/><circle cx="61" cy="15.5" r="2.4" fill="#9e2220"/>`:'';
 const extra=(mood=='cry'?'<g class="tear"><path d="M46 52q-3 6 0 9q3-3 0-9zM74 52q3 6 0 9q-3-3 0-9z" fill="#7fc1ff" stroke="#1b2a41" stroke-width="1"/></g>':'')+(mood=='tired'?'<g class="sweat"><path d="M86 30q5 8 0 12q-5-4 0-12z" fill="#7fc1ff" stroke="#1b2a41" stroke-width="1.5"/></g>':'');
 const wr=(mood=='angry'||mood=='shock')?`<path d="M50 32.5Q60 31 70 32.5M51 35.5Q60 34.2 69 35.5" fill="none" stroke="${dk(sk,.3)}" stroke-width="1" opacity=".4"/>`:'';
 const blush={ok:.25,smile:.5,angry:.4,cry:.55,tired:.12,shock:.1}[mood]||.25;
 // --- áo ---
 const tie=o.tie&&tp!=1?`<path d="M56 79h8l-2 6h-4zM58 85h4l3 36-5 5-5-5z" fill="#d6322f" ${S(1.8)}/><path d="M60 88v30" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>`:'';
 let neck=`<path d="M51 70L60 83L69 70Z" fill="#fff" ${sw}/>`;
 if(tp==1)neck=`<path d="M51 70Q60 84 69 70Z" fill="${sd}" ${sw}/>`;
 if(tp==2)neck=`<path d="M51 70L60 100L69 70Z" fill="#fff" ${sw}/><path d="M51 70L58 104L44 88Z" fill="${dk(o.shirt,.25)}" ${sw}/><path d="M69 70L62 104L76 88Z" fill="${dk(o.shirt,.25)}" ${sw}/>`;
 const cx0=60+bw*.3,hand=`<circle cx="${cx0+9}" cy="118" r="5" fill="${sk}" ${sw}/>`;
 const itm=({
  cup:`<g transform="translate(${cx0} 112)"><path d="M-7 -10h14l-2.5 16h-9z" fill="#fff" ${sw}/><path d="M7 -6q7 2 0 9" fill="none" ${sw}/><path d="M-3 -13q-3-5 0-9M3 -13q-3-5 0-9" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/></g>${hand}`,
  paper:`<g transform="translate(${cx0} 110) rotate(-8)"><rect x="-11" y="-14" width="22" height="28" fill="#fff" ${sw}/><path d="M-6 -6h12M-6 0h12M-6 6h8" stroke="#9fb3b8" stroke-width="1.6"/></g>${hand}`,
  box:`<g transform="translate(${cx0} 114)"><rect x="-13" y="-12" width="26" height="24" fill="#c9a06b" ${sw}/><path d="M-13 -4h26" stroke="#8a6a3a" stroke-width="2"/></g>${hand}`,
  chair:`<g transform="translate(${cx0+4} 104) scale(.46)"><rect x="-30" y="-52" width="64" height="86" rx="20" fill="#5a3a26" stroke="#1b2a41" stroke-width="7"/><rect x="-22" y="-42" width="46" height="62" rx="14" fill="#7a4e32"/><rect x="-44" y="22" width="104" height="34" rx="12" fill="#5a3a26" stroke="#1b2a41" stroke-width="7"/><rect x="-52" y="-4" width="26" height="46" rx="10" fill="#4a2e1c" stroke="#1b2a41" stroke-width="7"/></g>${hand}`,
  jug:`<g transform="translate(${cx0} 108) scale(.5)"><path d="M-16 -22q0-14 16-14t16 14v6q12 6 12 18v38q0 10-14 10h-28q-14 0-14-10V2q0-12 12-18z" fill="#9fd8f0" stroke="#1b2a41" stroke-width="5"/><rect x="-10" y="-40" width="20" height="10" rx="3" fill="#2e6aa8" stroke="#1b2a41" stroke-width="4"/></g>${hand}`,
  bulb:`<g transform="translate(${cx0} 106)"><path d="M-6 -4q-8 6-6 16q2 8 12 8t12-8q2-10-6-16z" fill="#fff6b8" ${sw}/><rect x="-5" y="-12" width="10" height="9" rx="2" fill="#8a929b" ${sw}/></g>${hand}`,
  bucket:`<g transform="translate(${cx0} 114)"><path d="M-11 -8h22l-3 20h-16z" fill="#8a929b" ${sw}/><path d="M-11 -8q11 -12 22 0" fill="none" ${sw}/><path d="M-8 0h16" stroke="#fff" stroke-opacity=".3" stroke-width="2"/></g>${hand}`,
  brush:`<g transform="translate(${cx0} 112) rotate(-20)"><rect x="-13" y="-6" width="26" height="9" rx="3" fill="#a06a3a" ${sw}/><rect x="-11" y="3" width="22" height="6" fill="#f1e0b0" ${sw}/></g>${hand}`,
  leash:`<g transform="translate(${cx0} 112)"><path d="M0 -14q-14 6-8 18q8 6 12-2" fill="none" stroke="#c9302c" stroke-width="3.4" stroke-linecap="round"/><circle cx="4" cy="-14" r="2.8" fill="#e8b93a" ${S(1.4)}/></g>${hand}`,
  shears:`<g transform="translate(${cx0} 112) rotate(-18)"><path d="M-12 10L0 -10M12 10L0 -10" stroke="#8a929b" stroke-width="4.4" stroke-linecap="round"/><circle cx="-12" cy="11" r="3.4" fill="none" ${S(2)}/><circle cx="12" cy="11" r="3.4" fill="none" ${S(2)}/></g>${hand}`,
  folder:`<g transform="translate(${cx0} 112) rotate(-6)"><rect x="-11" y="-13" width="22" height="26" fill="#e8b93a" ${sw}/><path d="M-6 -4h12M-6 2h12M-6 8h8" stroke="#8a6a1a" stroke-width="1.6"/></g>${hand}`,
  letter:`<g transform="translate(${cx0} 112) rotate(-6)"><rect x="-10" y="-13" width="20" height="26" fill="#fffef6" ${sw}/><circle cx="0" cy="2" r="4" fill="#d6322f"/></g>${hand}`
 })[carry]||'';
 const gl=o.gl?`<g fill="#fff" fill-opacity=".22" stroke="${L}" stroke-width="2"><circle cx="52" cy="47" r="8"/><circle cx="68" cy="47" r="8"/><path d="M44 46L39 45M76 46L81 45" fill="none" stroke-linecap="round"/></g><path d="M47 43l3-2.4M63 43l3-2.4" stroke="#fff" stroke-width="1.6" opacity=".8" stroke-linecap="round"/>`:'';
 return `<svg viewBox="0 0 120 200" class="m-${mood}${carry?' hold':''}" data-v="rest" role="img" aria-label="Nhân vật ${esc(o.name||'')}"><defs>
 <radialGradient id="${id}f" cx=".4" cy=".35" r=".85"><stop offset="0" stop-color="${lt(sk,.2)}"/><stop offset=".6" stop-color="${sk}"/><stop offset="1" stop-color="${dk(sk,.15)}"/></radialGradient>
 <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lt(hr,.25)}"/><stop offset=".55" stop-color="${hr}"/><stop offset="1" stop-color="${dk(hr,.32)}"/></linearGradient>
 <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${lt(o.shirt,.12)}"/><stop offset=".5" stop-color="${o.shirt}"/><stop offset="1" stop-color="${dk(o.shirt,.24)}"/></linearGradient>
 <clipPath id="${id}e1"><ellipse cx="52" cy="47" rx="4.8" ry="5.2"/></clipPath><clipPath id="${id}e2"><ellipse cx="68" cy="47" rx="4.8" ry="5.2"/></clipPath></defs>
 <g transform="translate(60 196) scale(${sc}) translate(-60 -196)">
 <ellipse cx="60" cy="194" rx="${bw+16}" ry="5" fill="#000" opacity=".22"/><g class="fig">
 <g class="bd">
 <g class="legL"><rect x="${60-bw*.5}" y="136" width="${lw}" height="54" rx="3" fill="#2b3350" ${sw}/><ellipse cx="${60-bw*.5+lw/2-1}" cy="191" rx="${lw/2+5}" ry="5" fill="#15151c" ${sw}/></g>
 <g class="legR"><rect x="${60+bw*.05}" y="136" width="${lw}" height="54" rx="3" fill="#2b3350" ${sw}/><ellipse cx="${60+bw*.05+lw/2+1}" cy="191" rx="${lw/2+5}" ry="5" fill="#15151c" ${sw}/></g>
 <rect x="54" y="60" width="12" height="16" fill="${sd}" ${sw}/><path d="M50 67Q60 76 70 67L70 74H50Z" fill="#000" opacity=".12"/>
 <g class="armL"><rect x="${X-10}" y="74" width="12" height="50" rx="6" fill="${HF.replace(id+'h',id+'s')}" ${sw}/><circle cx="${X-4}" cy="128" r="6" fill="${sk}" ${sw}/></g>
 <g class="armR"><rect x="${60+bw-2}" y="74" width="12" height="50" rx="6" fill="url(#${id}s)" ${sw}/><circle cx="${60+bw+4}" cy="128" r="6" fill="${sk}" ${sw}/></g>
 <rect x="${X}" y="70" width="${bw*2}" height="74" rx="20" fill="url(#${id}s)" ${sw}/>
 <path d="M${X+7} 112Q60 120 ${60+bw-7} 112M${X+5} 98Q${X+12} 104 ${X+8} 112M${60+bw-5} 96Q${60+bw-12} 104 ${60+bw-8} 112" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="1.4" stroke-linecap="round"/>
 <rect x="${X+1}" y="128" width="${bw*2-2}" height="7" fill="#3a2a1d" ${S(1.8)}/><rect x="56" y="127" width="8" height="9" rx="1.5" fill="#e8b93a" ${S(1.6)}/>
 ${neck}${tie}${itm}</g>
 <g class="hd">${back}
 <circle cx="39" cy="49" r="5" fill="${sk}" ${sw}/><circle cx="81" cy="49" r="5" fill="${sk}" ${sw}/><circle cx="39.5" cy="49.5" r="2.4" fill="${sd}" opacity=".5"/><circle cx="80.5" cy="49.5" r="2.4" fill="${sd}" opacity=".5"/>
 <ellipse cx="60" cy="46" rx="21" ry="22" fill="url(#${id}f)" ${sw}/>${wr}
 <ellipse cx="46" cy="56.5" rx="4.6" ry="3" fill="#f2828a" opacity="${blush}"/><ellipse cx="74" cy="56.5" rx="4.6" ry="3" fill="#f2828a" opacity="${blush}"/>
 <ellipse cx="47" cy="53" rx="4" ry="2.2" fill="${lt(sk,.4)}" opacity=".3"/><ellipse cx="73" cy="53" rx="4" ry="2.2" fill="${lt(sk,.4)}" opacity=".3"/>
 ${beard}<g class="eyes">${eye(52,-1)}${eye(68,1)}</g><g class="brows">${brow(-1)}${brow(1)}</g>
 <path d="M59 49.5Q63 54.5 59.4 56" stroke="${sd}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M56.4 56.6Q60 58 63.6 56.6" fill="none" stroke="${sd}" stroke-width="1.2" opacity=".6" stroke-linecap="round"/>
 <ellipse cx="60" cy="67" rx="4.5" ry="1.1" fill="${dk(sk,.28)}" opacity=".28"/>
 <g class="mouth">${VIS}</g>${mask}${extra}
 ${hair}${gl}${cap}</g></g></g></svg>`;
}

export function parse(t,o){
 t=t.toLowerCase();
 if(/béo|mập|bự|phì/.test(t))o.body=2;
 if(/gầy|ốm|còm|mảnh/.test(t))o.body=0;
 if(/cao|lêu/.test(t))o.h=2;
 if(/thấp|lùn|bé tí/.test(t))o.h=0;
 if(/hói|trọc|sói/.test(t))o.hs=1;
 if(/tóc dài|tóc xõa/.test(t))o.hs=2;
 if(/tóc ngắn/.test(t))o.hs=0;
 if(/bạc|trắng xóa/.test(t)&&/tóc|bạc/.test(t)){o.hair='#cfd3d8';}
 if(/tóc (đen)/.test(t))o.hair='#222';
 if(/tóc nâu/.test(t))o.hair='#6b4226';
 if(/tóc đỏ/.test(t))o.hair='#b3382c';
 if(/tóc vàng/.test(t))o.hair='#d9a93a';
 if(/kính/.test(t))o.gl=/không.*kính/.test(t)?0:1;
 if(/cà vạt|vest/.test(t))o.tie=1;
 const c={'trắng':'#f4f4f0','xanh':'#3b73c4','hồng':'#e58aa9','đen':'#26272b','đỏ':'#c9302c','vàng':'#e8b93a'};
 const m=t.match(/áo\s+(?:màu\s+)?(trắng|xanh|hồng|đen|đỏ|vàng)/);
 if(m)o.shirt=c[m[1]];
 if(/xoăn|quăn/.test(t))o.hs=3;
 if(/đuôi ngựa|buộc tóc/.test(t))o.hs=4;
 if(/rẽ ngôi/.test(t))o.hs=5;
 if(/da (đen|nâu)/.test(t))o.skin='#8d5a3b';
 else if(/da ngăm/.test(t))o.skin='#c98f63';
 else if(/da (trắng|sáng)/.test(t))o.skin='#f9d5b4';
 if(/\bria\b/.test(t))o.beard=2;
 if(/râu|quai nón/.test(t))o.beard=1;
 if(/khẩu trang/.test(t))o.acc=1;
 else if(/(^|[\s,])(mũ|nón)([\s,.]|$)/.test(t))o.acc=2;
 if(/áo thun|áo phông/.test(t))o.top=1;
 if(/vest|com lê/.test(t))o.top=2;
 if(/sơ mi/.test(t))o.top=0;
}

