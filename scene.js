// Cảnh văn phòng rộng 800x400. scene(h,t): nền tĩnh (giờ, chồng giấy). stfx(): lớp hiệu ứng trạm. deskfront(): mặt trước bàn sếp.
const L='#1b2a41';
export function scene(h,t,place='office'){
 if(place==='meeting')return meetingScene();
 if(place==='animal')return animalScene();
 const night=h>=17,sky=h<10?'#bfe3f2':h<15?'#8fd0ee':h<17?'#f6c58a':'#26335f',p=Math.min(1,Math.max(0,(h-8)/9));
 const win=(id,x,y,w,hh)=>{
  const k=w/130,sx=x+12+p*(w-24),sy=y+hh-14-Math.sin(p*Math.PI)*(hh-44);
  const bld=[[0,.5,22],[26,.36,28],[58,.58,20],[82,.42,26],[112,.52,18]].map(([bx,bh,bw])=>`<rect x="${x+bx*k}" y="${y+hh*(1-bh)}" width="${bw*k}" height="${hh*bh}" fill="${night?'#161f40':'#5f8a93'}" opacity=".85"/>`).join('');
  const lt=night?[[30,.55],[66,.62],[88,.5],[118,.64]].map(([bx,by])=>`<rect x="${x+bx*k}" y="${y+hh*by}" width="4" height="4" fill="#ffd34d"/>`).join(''):'';
  const st=night?[[.1,.15],[.45,.2],[.8,.12],[.62,.3]].map(([a,b])=>`<circle cx="${x+w*a}" cy="${y+hh*b}" r="1.3" fill="#fff"/>`).join(''):'';
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${hh}"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${sky}"/>${st}<circle cx="${sx}" cy="${sy}" r="11" fill="${night?'#f4f1d0':'#ffd34d'}"/>${bld}${lt}</g><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="none" stroke="${L}" stroke-width="4"/><path d="M${x+w/2} ${y}V${y+hh}M${x} ${y+hh/2}H${x+w}" stroke="${L}" stroke-width="3"/>`;
 };
 const ang=(h%12)*30,hx=490+Math.sin(ang*Math.PI/180)*13,hy=62-Math.cos(ang*Math.PI/180)*13;
 const papers=Array.from({length:Math.min(t,10)},(_,i)=>`<rect x="${206+(i%2?1.5:-1)}" y="${229-i*3.2}" width="30" height="3.2" fill="#fff" stroke="${L}" stroke-width="1"/>`).join('');
 const sh=(p-.5)*110,beam=night?0:h<10?.2:h<15?.17:.22,warm=h>=15&&h<17;
 const shadow=[[176,82],[320,40],[432,46],[544,32],[745,60],[643,22]].map(([x,r])=>`<ellipse cx="${x}" cy="302" rx="${r}" ry="6" fill="#000" opacity=".26" filter="url(#bl)"/>`).join('');
 const beams=[[112,150],[290,130]].map(([x,w])=>`<path d="M${x} 128H${x+w}L${x+w+sh+30} 300H${x+sh-10}Z" fill="url(#gbeam)" opacity="${beam}" style="mix-blend-mode:screen"/><path d="M${x+sh} 300H${x+w+sh}L${x+w+sh+60} 392H${x+sh+20}Z" fill="${warm?'#ffd9a0':'#fff'}" opacity="${beam*.9}" style="mix-blend-mode:screen"/>`).join('');
 const tint=night?'':h<10?'<rect width="800" height="400" fill="#ffd9a0" opacity=".12" style="mix-blend-mode:multiply"/>':warm?'<rect width="800" height="400" fill="#ff9a4a" opacity=".17" style="mix-blend-mode:multiply"/>':'';
 return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs><linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3eef0"/><stop offset="1" stop-color="#c3d6d9"/></linearGradient>
 <linearGradient id="gwa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd1d5"/><stop offset="1" stop-color="#a6bec3"/></linearGradient>
 <linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8a8f"/><stop offset="1" stop-color="#3c6165"/></linearGradient>
 <linearGradient id="gao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
 <linearGradient id="gbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <radialGradient id="gvig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient>
 <radialGradient id="glamp" cx=".5" cy=".1" r=".6"><stop offset="0" stop-color="#fff2b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></radialGradient>
 <radialGradient id="gglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd34d" stop-opacity=".5"/><stop offset="1" stop-color="#ffd34d" stop-opacity="0"/></radialGradient>
 <filter id="bl"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <rect width="800" height="300" fill="url(#gw)"/><rect y="190" width="800" height="110" fill="url(#gwa)"/><rect y="188" width="800" height="4" fill="#fff" opacity=".7"/><path d="M0 230H800M0 262H800" stroke="#000" stroke-opacity=".05" stroke-width="2"/>
 <rect y="300" width="800" height="100" fill="url(#gf)"/><path d="M0 300L800 400V300Z" fill="#fff" opacity=".04"/><path d="M0 335H800M0 370H800M200 300L120 400M400 300V400M600 300L680 400" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
 <rect y="294" width="800" height="8" fill="#fff" stroke="${L}" stroke-width="2"/><rect y="282" width="800" height="14" fill="url(#gao)"/>${shadow}
 <rect x="14" y="105" width="56" height="195" fill="#8a6a4a" stroke="${L}" stroke-width="3"/><rect x="20" y="111" width="44" height="189" fill="#a98458"/><circle cx="57" cy="212" r="3.5" fill="#e8b93a" stroke="${L}"/>
 <text x="42" y="97" text-anchor="middle" font-size="10" font-weight="800" fill="#2e9e5b">LỐI RA</text>
 ${win('w1',112,36,150,92)}${win('w2',290,36,130,92)}
 <circle cx="490" cy="64" r="22" fill="#fff" stroke="${L}" stroke-width="3"/><path d="M490 46v4M490 78v4M472 64h4M504 64h4" stroke="${L}" stroke-width="2"/><path d="M490 64L${hx} ${hy}" stroke="${L}" stroke-width="3" stroke-linecap="round"/><path class="sec" d="M490 64V45" stroke="#d6322f" stroke-width="1.4" stroke-linecap="round"/><circle cx="490" cy="64" r="2.8" fill="${L}"/>
 <rect x="574" y="46" width="104" height="70" fill="#ffe45e" stroke="${L}" stroke-width="2.5" transform="rotate(-2 626 81)"/>
 <g transform="rotate(-2 626 81)" text-anchor="middle" fill="${L}"><text x="626" y="68" font-size="11" font-weight="800">KPI THÁNG NÀY</text><text x="626" y="92" font-size="19" font-weight="800" fill="#d6322f">+300%</text><text x="626" y="106" font-size="8">(không có thưởng)</text></g>
 <rect x="106" y="232" width="140" height="9" fill="#8a6a4a" stroke="${L}" stroke-width="2.5"/><rect x="114" y="241" width="8" height="59" fill="#6e5238" stroke="${L}" stroke-width="2"/><rect x="230" y="241" width="8" height="59" fill="#6e5238" stroke="${L}" stroke-width="2"/>
 <rect x="150" y="224" width="52" height="8" rx="2" fill="#2b3350" stroke="${L}" stroke-width="2"/><rect x="158" y="192" width="36" height="32" rx="2" fill="#2b3350" stroke="${L}" stroke-width="2"/><rect x="162" y="196" width="28" height="24" fill="${night?'#ffd34d':'#7fc8d8'}"/>${papers}
 <rect x="285" y="230" width="70" height="70" fill="#8a6a4a" stroke="${L}" stroke-width="2.5"/><path d="M285 262H355" stroke="${L}" stroke-width="2"/>
 <rect x="298" y="172" width="44" height="58" rx="4" fill="#3b3f56" stroke="${L}" stroke-width="2.5"/><rect x="294" y="166" width="52" height="9" rx="3" fill="#2b2e45" stroke="${L}" stroke-width="2"/><rect x="306" y="182" width="16" height="9" fill="#7fe0a0"/><circle cx="332" cy="187" r="3.5" fill="#d6322f"/><rect x="316" y="206" width="8" height="8" fill="#9fa4bd" stroke="${L}" stroke-width="1.5"/><rect x="306" y="226" width="28" height="4" fill="#1b2a41"/><path d="M303 178v44" stroke="#fff" stroke-opacity=".16" stroke-width="3" stroke-linecap="round"/>
 <rect x="395" y="235" width="75" height="65" fill="#8a6a4a" stroke="${L}" stroke-width="2.5"/>
 <rect x="410" y="203" width="44" height="32" rx="3" fill="#d9dee2" stroke="${L}" stroke-width="2.5"/><rect x="416" y="196" width="32" height="9" fill="#fff" stroke="${L}" stroke-width="2"/><circle cx="447" cy="214" r="3" fill="#2e9e5b"/><rect x="414" y="228" width="36" height="7" fill="#aab4ba" stroke="${L}" stroke-width="1.5"/>
 <rect x="522" y="185" width="44" height="115" fill="#6e7f87" stroke="${L}" stroke-width="2.5"/>${[192,226,260].map((y,i)=>`<rect x="526" y="${y}" width="36" height="${i<2?30:34}" fill="#889aa2" stroke="${L}" stroke-width="2"/><rect x="537" y="${y+12}" width="14" height="4" rx="2" fill="${L}"/>`).join('')}
 <path d="M628 300h30l-3-32h-24z" fill="#c9764a" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><g class="sway" fill="#4b9a5a" stroke="${L}" stroke-width="2"><ellipse cx="643" cy="248" rx="7" ry="22"/><ellipse cx="630" cy="258" rx="6" ry="18" transform="rotate(-35 630 270)"/><ellipse cx="656" cy="258" rx="6" ry="18" transform="rotate(35 656 270)"/></g>
 <rect x="730" y="150" width="46" height="76" rx="16" fill="#2b3350" stroke="${L}" stroke-width="2.5"/>
 <rect x="688" y="226" width="112" height="74" fill="#7d5c3d" stroke="${L}" stroke-width="2.5"/>
 <path d="M400 0v18" stroke="${L}" stroke-width="2.5"/><path d="M382 32Q400 12 418 32Z" fill="#e8b93a" stroke="${L}" stroke-width="2.5"/>
 ${beams}<ellipse cx="400" cy="90" rx="230" ry="150" fill="url(#glamp)" opacity="${night?1:.45}"/>${night?'<rect width="800" height="300" fill="#0b1630" opacity=".34"/><ellipse cx="176" cy="212" rx="70" ry="46" fill="url(#gglow)"/>':''}${tint}<rect width="800" height="400" fill="url(#gvig)"/>
 </svg>`;
}

function meetingScene(){
 return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <rect width="800" height="300" fill="#dce8e6"/><rect y="300" width="800" height="100" fill="#4d7775"/>
 <rect x="42" y="42" width="212" height="106" rx="4" fill="#f4f4f0" stroke="${L}" stroke-width="4"/><text x="148" y="86" text-anchor="middle" font-size="20" font-weight="800" fill="${L}">KIỂM ĐIỂM</text><path d="M76 108h144M76 126h100" stroke="#d6322f" stroke-width="5"/>
 <rect x="556" y="48" width="174" height="94" rx="8" fill="#3b73c4" stroke="${L}" stroke-width="4"/><rect x="570" y="62" width="146" height="66" fill="#8fd0ee"/><path d="M570 113l38-30 27 20 31-35 50 45" fill="none" stroke="#fff" stroke-width="5"/>
 <ellipse cx="400" cy="276" rx="250" ry="51" fill="#8a6a4a" stroke="${L}" stroke-width="5"/><ellipse cx="400" cy="263" rx="228" ry="37" fill="#b6885c" stroke="${L}" stroke-width="3"/><path d="M260 250h280" stroke="#f4f4f0" stroke-width="4" stroke-dasharray="14 12"/>
 <g fill="#6e7f87" stroke="${L}" stroke-width="4"><path d="M173 296h58l-8 56h-42z"/><path d="M569 296h58l-8 56h-42z"/><path d="M284 306h58l-8 46h-42z"/><path d="M466 306h58l-8 46h-42z"/></g>
 <rect y="292" width="800" height="10" fill="#f4f4f0" stroke="${L}" stroke-width="2"/><text x="400" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="${L}">PHÒNG HỌP · KHÔNG AI ĐƯỢC VỀ SỚM</text>
 </svg>`;
}

function animalScene(){
 return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <rect width="800" height="300" fill="#bfe3f2"/><path d="M0 184Q130 132 248 184T490 176T800 166V300H0Z" fill="#7cb36b"/><rect y="300" width="800" height="100" fill="#b99162"/>
 <rect x="40" y="50" width="186" height="122" rx="8" fill="#ffe45e" stroke="${L}" stroke-width="4"/><text x="133" y="96" text-anchor="middle" font-size="22" font-weight="800" fill="${L}">KHU CHĂM SÓC</text><text x="133" y="122" text-anchor="middle" font-size="13" font-weight="800" fill="${L}">ĐỘNG VẬT</text>
 <g stroke="${L}" stroke-width="4"><rect x="496" y="82" width="248" height="190" rx="10" fill="#d9b36f"/><path d="M526 82v190M566 82v190M606 82v190M646 82v190M686 82v190M726 82v190"/><path d="M496 135h248M496 204h248"/></g>
 <g stroke="${L}" stroke-width="3"><ellipse cx="620" cy="222" rx="47" ry="24" fill="#f0a23b"/><circle cx="660" cy="207" r="20" fill="#f0a23b"/><path d="M610 216l14 12m5-20 14 12m-7 15 14 10"/><circle cx="666" cy="202" r="2.5" fill="${L}"/></g>
 <rect x="275" y="238" width="132" height="25" rx="5" fill="#6e5238" stroke="${L}" stroke-width="4"/><path d="M290 238v-54h101v54" fill="#9bb66b" stroke="${L}" stroke-width="4"/><path d="M310 208h60" stroke="#fff" stroke-width="5"/>
 <text x="400" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="${L}">KHU CHĂM SÓC · LUÔN CÓ QUẢN THÚ ĐI CÙNG</text>
 </svg>`;
}
// Lớp hiệu ứng ở các trạm (giữ nguyên DOM, chỉ bật/tắt lớp "on")
export function stfx(){
 return `<svg id="stfx" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <g id="fx-coffee" class="sf"><rect class="cup" x="314" y="216" width="12" height="13" rx="2" fill="#fff" stroke="${L}" stroke-width="2"/><rect class="fill" x="316" y="219" width="8" height="9" fill="#6b3f1f"/><path class="drip" d="M320 214v6" stroke="#6b3f1f" stroke-width="2.4"/><g class="steam"><path d="M316 212q-4-8 0-14"/><path d="M322 212q-4-8 0-14"/><path d="M328 212q-4-8 0-14"/></g></g>
 <g id="fx-printer" class="sf"><rect class="sh" x="418" y="200" width="28" height="3" fill="#fff" stroke="${L}" stroke-width="1"/><rect class="sh" x="418" y="200" width="28" height="3" fill="#fff" stroke="${L}" stroke-width="1"/><rect class="sh" x="418" y="200" width="28" height="3" fill="#fff" stroke="${L}" stroke-width="1"/><circle class="led" cx="447" cy="214" r="3" fill="#ffd34d"/></g>
 <g id="fx-cabinet" class="sf"><rect class="open" x="526" y="226" width="36" height="30" fill="#1b2a41"/><g class="files"><rect x="530" y="217" width="6" height="14" fill="#ffe45e" stroke="${L}"/><rect x="538" y="214" width="6" height="17" fill="#fff" stroke="${L}"/><rect x="546" y="218" width="6" height="13" fill="#9fd8f0" stroke="${L}"/><rect x="554" y="215" width="5" height="16" fill="#f2828a" stroke="${L}"/></g></g>
 <g id="fx-desk" class="sf"><rect class="glow" x="162" y="196" width="28" height="24" fill="#fff"/><text class="dots" x="160" y="184" font-size="14" font-weight="800" fill="${L}">...</text></g>
 <g id="fx-door" class="sf"><rect class="gap" x="20" y="111" width="44" height="189" fill="#0b1630"/><rect class="swing" x="20" y="111" width="44" height="189" fill="#a98458" stroke="${L}" stroke-width="2"/></g>
 </svg>`;
}
export function deskfront(name){
 const n=String(name||'SẾP').slice(0,10).toUpperCase().replace(/[&<>"]/g,'');
 return `<svg id="deskfront" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="684" y="222" width="116" height="14" fill="#a98458" stroke="${L}" stroke-width="2.5"/><rect x="688" y="236" width="112" height="64" fill="#8a6a4a" stroke="${L}" stroke-width="2.5"/><rect x="716" y="256" width="56" height="16" rx="2" fill="#ffe45e" stroke="${L}" stroke-width="2"/><text x="744" y="268" text-anchor="middle" font-size="9" font-weight="800" fill="${L}">${n}</text></svg>`;
}
