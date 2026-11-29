// Cảnh văn phòng rộng 800x400. scene(h,t): nền tĩnh (giờ, chồng giấy). stfx(): lớp hiệu ứng trạm. deskfront(): mặt trước bàn sếp.
const L='#1b2a41';
export function scene(h,t){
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
 return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <rect width="800" height="300" fill="#cfe0e3"/><rect y="190" width="800" height="110" fill="#b9cfd3"/><rect y="188" width="800" height="4" fill="#fff" opacity=".7"/>
 <rect y="300" width="800" height="100" fill="#4d787c"/><path d="M0 335H800M0 370H800M200 300L120 400M400 300V400M600 300L680 400" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
 <rect y="294" width="800" height="8" fill="#fff" stroke="${L}" stroke-width="2"/>
 <rect x="14" y="105" width="56" height="195" fill="#8a6a4a" stroke="${L}" stroke-width="3"/><rect x="20" y="111" width="44" height="189" fill="#a98458"/><circle cx="57" cy="212" r="3.5" fill="#e8b93a" stroke="${L}"/>
 <text x="42" y="97" text-anchor="middle" font-size="10" font-weight="800" fill="#2e9e5b">LỐI RA</text>
 ${win('w1',112,36,150,92)}${win('w2',290,36,130,92)}
 <circle cx="490" cy="64" r="22" fill="#fff" stroke="${L}" stroke-width="3"/><path d="M490 46v4M490 78v4M472 64h4M504 64h4" stroke="${L}" stroke-width="2"/><path d="M490 64L${hx} ${hy}" stroke="${L}" stroke-width="3" stroke-linecap="round"/><path d="M490 64V47" stroke="#d6322f" stroke-width="2.4" stroke-linecap="round"/><circle cx="490" cy="64" r="2.8" fill="${L}"/>
 <rect x="574" y="46" width="104" height="70" fill="#ffe45e" stroke="${L}" stroke-width="2.5" transform="rotate(-2 626 81)"/>
 <g transform="rotate(-2 626 81)" text-anchor="middle" fill="${L}"><text x="626" y="68" font-size="11" font-weight="800">KPI THÁNG NÀY</text><text x="626" y="92" font-size="19" font-weight="800" fill="#d6322f">+300%</text><text x="626" y="106" font-size="8">(không có thưởng)</text></g>
 <rect x="106" y="232" width="140" height="9" fill="#8a6a4a" stroke="${L}" stroke-width="2.5"/><rect x="114" y="241" width="8" height="59" fill="#6e5238" stroke="${L}" stroke-width="2"/><rect x="230" y="241" width="8" height="59" fill="#6e5238" stroke="${L}" stroke-width="2"/>
 <rect x="150" y="224" width="52" height="8" rx="2" fill="#2b3350" stroke="${L}" stroke-width="2"/><rect x="158" y="192" width="36" height="32" rx="2" fill="#2b3350" stroke="${L}" stroke-width="2"/><rect x="162" y="196" width="28" height="24" fill="${night?'#ffd34d':'#7fc8d8'}"/>${papers}
 <rect x="285" y="230" width="70" height="70" fill="#8a6a4a" stroke="${L}" stroke-width="2.5"/><path d="M285 262H355" stroke="${L}" stroke-width="2"/>
 <rect x="298" y="172" width="44" height="58" rx="4" fill="#3b3f56" stroke="${L}" stroke-width="2.5"/><rect x="294" y="166" width="52" height="9" rx="3" fill="#2b2e45" stroke="${L}" stroke-width="2"/><rect x="306" y="182" width="16" height="9" fill="#7fe0a0"/><circle cx="332" cy="187" r="3.5" fill="#d6322f"/><rect x="316" y="206" width="8" height="8" fill="#9fa4bd" stroke="${L}" stroke-width="1.5"/><rect x="306" y="226" width="28" height="4" fill="#1b2a41"/>
 <rect x="395" y="235" width="75" height="65" fill="#8a6a4a" stroke="${L}" stroke-width="2.5"/>
 <rect x="410" y="203" width="44" height="32" rx="3" fill="#d9dee2" stroke="${L}" stroke-width="2.5"/><rect x="416" y="196" width="32" height="9" fill="#fff" stroke="${L}" stroke-width="2"/><circle cx="447" cy="214" r="3" fill="#2e9e5b"/><rect x="414" y="228" width="36" height="7" fill="#aab4ba" stroke="${L}" stroke-width="1.5"/>
 <rect x="522" y="185" width="44" height="115" fill="#6e7f87" stroke="${L}" stroke-width="2.5"/>${[192,226,260].map((y,i)=>`<rect x="526" y="${y}" width="36" height="${i<2?30:34}" fill="#889aa2" stroke="${L}" stroke-width="2"/><rect x="537" y="${y+12}" width="14" height="4" rx="2" fill="${L}"/>`).join('')}
 <path d="M628 300h30l-3-32h-24z" fill="#c9764a" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><g fill="#4b9a5a" stroke="${L}" stroke-width="2"><ellipse cx="643" cy="248" rx="7" ry="22"/><ellipse cx="630" cy="258" rx="6" ry="18" transform="rotate(-35 630 270)"/><ellipse cx="656" cy="258" rx="6" ry="18" transform="rotate(35 656 270)"/></g>
 <rect x="730" y="150" width="46" height="76" rx="16" fill="#2b3350" stroke="${L}" stroke-width="2.5"/>
 <rect x="688" y="226" width="112" height="74" fill="#7d5c3d" stroke="${L}" stroke-width="2.5"/>
 <path d="M400 0v18" stroke="${L}" stroke-width="2.5"/><path d="M382 32Q400 12 418 32Z" fill="#e8b93a" stroke="${L}" stroke-width="2.5"/>
 ${night?'<rect width="800" height="300" fill="#0b1630" opacity=".32"/><ellipse cx="400" cy="140" rx="200" ry="150" fill="#ffd34d" opacity=".07"/>':''}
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
