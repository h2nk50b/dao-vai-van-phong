import {OPT,LAB,ROLES,POOL,OKS,MAD,FOLLOWUPS,LEAVE,DAYS,SCHEDULE,BYE,SPECIAL_DIALOGS} from './data.js';
import {av,parse,esc,gaze} from './avatar.js';
import {scene,stfx,deskfront,animalFront} from './scene.js';
import {petSVG} from './animals.js';
import {gen,newMem,fresh} from './dialogue.js';
import {createEngine,legacyScenario,scenarioToTask,resolveLines,condOK} from './engine.js';
import TALK from './kb-su-kien.js';
import {propSVG} from './props.js';
import {EVENTS} from './events.js';
import * as audio from './audio.js';
import * as fx from './fx.js';
import * as voice from './voice.js';
import {S,clearAll,saveChar,loadChar,saveGame,loadGame,hasGame} from './state.js';
const $=s=>document.querySelector(s);
function setup(){saveChar();
 const o=S[S.tab],mine=S.tab=='me';
 const rows=Object.keys(OPT).map(k=>`<div class="row"><label>${LAB[k]}</label><div class="chips">${OPT[k].map(([l,v])=>`<button class="chip ${o[k]==v?'on':''}" onclick="pick('${k}','${v}')">${l}</button>`).join('')}</div></div>`).join('');
 $('#app').innerHTML=`<h1>Đảo Vai Văn Phòng</h1><p class="sub">Hôm nay anh sếp cũ làm nhân viên. Còn bạn là người ký duyệt.</p>
 <div class="grid"><div class="stage"><div class="scene">${scene(10,0)}</div><span class="tag">${esc(mine?(o.name||'Bạn')+' · '+S.role:'Nhân viên '+(o.name||'???'))}</span>${av(o,'ok')}</div>
 <div class="panel"><div class="tabs"><button class="${mine?'on':''}" onclick="tab('me')">Bạn (sếp mới)</button><button class="${mine?'':'on'}" onclick="tab('boss')">Sếp cũ (nhân viên)</button></div>
 <div class="row"><label>Tên ${mine?'của bạn':'sếp cũ'}</label><input type="text" maxlength="20" value="${esc(o.name)}" placeholder="${mine?'Ví dụ: Lan':'Ví dụ: Hùng'}" oninput="setName(this.value)"></div>
 ${mine?`<div class="row"><label>Chức vụ</label><div class="chips">${ROLES.map(r=>`<button class="chip ${S.role==r?'on':''}" onclick="S.role='${r}';setup()">${r}</button>`).join('')}</div></div>`:''}
 <div class="row"><label>Hoặc mô tả bằng lời</label><textarea rows="2" id="d" placeholder="Ví dụ: béo, lùn, tóc bạc, đeo kính, áo đỏ">${o.desc}</textarea><button class="chip" style="margin-top:6px" onclick="applyDesc()">Tạo theo mô tả</button></div>
 <div class="row"><button class="chip" onclick="randomize()">Ngẫu nhiên cả bộ</button></div>${rows}<div class="row"><button class="chip" onclick="wipe()">Xóa dữ liệu đã lưu</button></div><button class="go" onclick="start(true)">Ca làm việc mới</button>${hasGame()?' <button class="go alt" onclick="start(false)">Tiếp tục ca cũ</button>':''}</div></div>`;
}
function tab(t){audio.sfx('click');S.tab=t;setup()}
function pick(k,v){const o=S[S.tab];o[k]=['hair','shirt','skin'].includes(k)?v:+v;setup()}
function applyDesc(){const o=S[S.tab];o.desc=$('#d').value;parse(o.desc,o);setup()}

let G,hand=[],busy=false;
const NEWG=()=>({en:100,mad:20,pow:0,lies:0,broke:0,money:0,rej:0,day:1,hour:8,td:0,fired:[],snap:{b:0,m:0,r:0,p:0},loy:50,con:70,bud:5000000,seen:[],evd:0,gap:0,location:'office'});
const wd=()=>(G.day-1)%5,wk=()=>Math.floor((G.day-1)/5)+1;
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const eff=t=>{const W=DAYS[wd()];return{e:t[2]+(W.em||0),b:Math.max(0,Math.round(t[3]*.75)+(W.md||0)),p:Math.round(t[5]*(W.pm||1)),h:(t[8]&&t[8].cost&&t[8].cost.hours!==undefined)?t[8].cost.hours:(t[2]>=18?2:1)}};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const lf=s=>s.charAt(0).toLowerCase()+s.slice(1);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// ---- Sân khấu: vị trí đứng (% chiều ngang), trạm làm việc ----
const POS={door:5,desk:22,coffee:33,printer:47,cabinet:61,boss:73};
const HOT={desk:22,coffee:40,printer:54,cabinet:68,door:5};
const ST_NAME={desk:'Bàn làm việc',coffee:'Máy pha cà phê',printer:'Máy photo / in',cabinet:'Tủ hồ sơ',door:'Cửa ra vào'};
const STN={'ly':'coffee','ly trà sữa':'coffee','ấm trà':'coffee','máy photo':'printer','máy in':'printer','file khen':'printer','chậu cây':'cabinet','bình nước':'cabinet','ghế':'cabinet','ghế massage':'cabinet','tủ hồ sơ':'cabinet','cà vạt':'cabinet','dây dắt chó':'cabinet','đĩa quýt':'cabinet','bình tưới':'cabinet','sổ tay':'cabinet','cửa kính':'door'};
const stOf=t=>STN[t[1]]||'desk';
const ACT={coffee:{ms:2600,sfx:'coffee',carry:'cup'},printer:{ms:2600,sfx:'print',carry:'paper'},cabinet:{ms:2200,sfx:'drawer',carry:'box'},desk:{ms:2000,sfx:'type',carry:null},door:{ms:1800,sfx:'door',carry:null}};
let at='desk',cid=0,carry=null,held=null,sceneKey='',talking=false,seq=0;

function start(fresh=true){
 audio.unlock();
 S.me.name=S.me.name||'Bạn';S.boss.name=S.boss.name||'Hùng';
 G=Object.assign(NEWG(),fresh?{}:(loadGame()||{}));G.location='office';G.kind='';
 const bars=`<div class="bar"><b>Sức lực</b><i><u id="b1" style="background:#2e9e5b"></u></i></div><div class="bar"><b>Độ bực</b><i><u id="b2" style="background:#d6322f"></u></i></div><div class="bar"><b id="tm">Giờ</b><i><u id="b3" style="background:#3b73c4"></u></i></div><div class="bar"><b>Trung thành</b><i><u id="b4" style="background:#e8b93a"></u></i></div><div class="bar"><b>Lương tâm</b><i><u id="b5" style="background:#8a5fd1"></u></i></div>`;
 const tools=`<div class="tools"><button class="chip" id="snd" onclick="tgl('sfx')"></button><button class="chip" id="mus" onclick="tgl('mus')"></button><button class="chip" id="vox" onclick="tglVox()"></button><button class="chip" id="tst" onclick="testSound()">Thử loa</button><button class="chip" onclick="openSettings()">Cài đặt âm</button></div>`;
 const hot=Object.keys(HOT).map(k=>`<button style="left:${HOT[k]}%" data-st="${k}" data-l="${ST_NAME[k]}" aria-label="${ST_NAME[k]}: giao việc nhanh"></button>`).join('');
 $('#app').innerHTML=`<div class="hud">${bars}${tools}</div><p class="stats" id="st"></p>
 <div class="stage wide" id="stg"><div class="scene" id="sc"></div>${stfx()}<div class="hot" id="hot">${hot}</div>
  <div id="pet" class="actor"></div><div id="pf"></div><div id="crowd"></div><div id="props"></div><div id="npcs"></div><div id="me" class="actor"></div>
  <div id="emp" class="actor"><span class="nmtag" id="tg"></span><div id="av"></div></div><div id="dark"></div><div id="front"></div></div>
 <div class="caption" id="bub" aria-live="polite"><b id="who"></b><span id="txt"></span></div>
 <div class="panel"><h2>${esc(S.me.name)} ${S.role} giao việc hôm nay</h2><div class="banner" id="bn"></div><div class="notes" id="notes"></div><p class="hint">Mẹo: chạm vào nhân vật để trêu, chạm vào máy móc để giao việc nhanh, hoặc kéo giấy nhớ thả vào sếp cũ.</p>
 <button class="go alt" style="margin:0 6px 12px 0;font-size:15px;padding:8px 14px" onclick="lie()">Vẽ bánh: hứa thăng chức</button><button class="go alt" style="margin:0 6px 12px 0;font-size:15px;padding:8px 14px" onclick="rest()">Cho nghỉ 5 phút</button><button class="go alt" style="margin:0 0 12px 0;font-size:15px;padding:8px 14px" onclick="specials()">Cảnh đặc biệt</button><button class="go alt" style="margin:0 0 12px 6px;font-size:15px;padding:8px 14px" onclick="menu()">Về menu</button>
 <div class="log" id="log" role="log"></div></div><div id="m"></div>`;
 busy=false;sceneKey='';carry=null;cid++;fx.mount($('#stg'));fx.ambient(true);syncAudio();audio.music(true);audio.ambience(true,G.hour);
 $('#me').innerHTML=av(S.me,'ok');gaze($('#me svg'),-1.2,0);clearInterval(gzT);gzT=setInterval(idleGaze,2600);
 $('#stg').onpointermove=e=>{const r=$('#stg').getBoundingClientRect(),s=$('#stg').style;s.setProperty('--px',(((e.clientX-r.left)/r.width-.5)*2).toFixed(2));s.setProperty('--py',(((e.clientY-r.top)/r.height-.5)*2).toFixed(2))};
 deal();draw('ok');$('#av').onclick=poke;bindNotes();$('#hot').onclick=e=>{const b=e.target.closest('button');if(b)quick(b.dataset.st)};
 log(fresh?`${S.boss.name} đã nhận bàn ở góc khuất cạnh nhà vệ sinh.`:'Tiếp tục ca làm việc đang dở.');
 setTimeout(()=>{syncAudio();if(voice.getMode()=='babble'&&!voice.hasVN())log('Máy chưa có giọng tiếng Việt nên nhân vật đang nói "ú ớ". Hãy thêm giọng tiếng Việt trong phần cài đặt Văn bản sang giọng nói (tùy máy) để nghe nói thật.',1)},900);
 if(G.mad>=100){place('desk');resign()}
 else if(G.hour>=17){place('desk');endDay()}
 else if(fresh){arriveWork().then(()=>{if((INTERACT['ngay-moi']||[]).length)runInteraction('ngay-moi');else say('Dạ, chào '+S.role.toLowerCase()+'. Hôm nay em làm gì ạ?')})}
 else{place('desk');say('Dạ, sếp quay lại rồi ạ. Em vẫn ở đây...')}
}
function deal(){
 hand=[...POOL].sort(()=>Math.random()-.5).slice(0,4);
 $('#notes').innerHTML=hand.map((t,i)=>{const x=eff(t);return `<button class="note" style="--r:${[-2,1.5,-1,2.5][i]}deg" data-i="${i}">${t[0]}<small>${ST_NAME[stOf(t)]} · Tốn ${x.e} sức · ${x.h} giờ · +${x.p} quyền lực</small></button>`}).join('');
}
function mood(){return G.mad>=90?'cry':G.mad>=65?'angry':G.en<30?'tired':'ok'}
function renderEmp(m){
 $('#av').innerHTML=av(S.boss,m||expr||mood(),carry);
 const s=$('#av svg');if(s){if(talking)s.classList.add('talking');s.setAttribute('data-v',visNow);gaze(s,gz[0],gz[1])}
}
function draw(m){
 saveGame(G);audio.setMood(m||mood());audio.setHour(G.hour);
 const k=G.hour+'|'+G.td+'|'+G.location+'|'+(G.kind||'');if(k!==sceneKey){sceneKey=k;$('#sc').innerHTML=scene(G.hour,G.td,G.location,G.kind||'')}
 $('#front').innerHTML=G.location==='office'?deskfront(S.me.name):'';
 $('#stfx').style.display=G.location==='office'?'':'none';
 $('#hot').hidden=G.location!=='office';syncSpecial();
 renderEmp(m);$('#tg').textContent='Nhân viên '+S.boss.name;
 $('#b1').style.width=G.en+'%';$('#b2').style.width=G.mad+'%';$('#b3').style.width=((G.hour-8)/9*100)+'%';$('#b4').style.width=G.loy+'%';$('#b5').style.width=G.con+'%';$('#tm').textContent='Giờ: '+G.hour+':00';
 $('#bn').textContent=DAYS[wd()].name+': '+DAYS[wd()].note;
 const r=G.pow<100?'Sếp tập sự':G.pow<300?'Sếp thứ thiệt':G.pow<600?'Sếp độc tài':'Bạo chúa văn phòng';
 $('#st').innerHTML=`<span>Tuần <b>${wk()}</b> · <b>${DAYS[wd()].name}</b></span><span>Danh hiệu: <b>${r}</b></span><span>Quyền lực: <b>${G.pow}</b></span><span>Ngân sách: <b>${G.bud.toLocaleString('vi-VN')}đ</b></span><span>Đồ vỡ: <b>${G.broke}</b></span><span>Trừ lương: <b>${G.money.toLocaleString('vi-VN')}đ</b></span><span>Đơn nghỉ bị xé: <b>${G.rej}</b></span><span>Bánh vẽ: <b>${G.lies}</b></span>`;
}

// ---- Hội thoại có giọng nói: câu giao việc được xếp hàng theo đúng lượt ----
let visNow='rest',expr=null,gz=[1.3,-.2],emoT=0,gzT=0,speechQ=[],speaking=false;
const elFor=who=>who=='boss'?$('#av svg'):who=='me'?$('#me svg'):document.querySelector('[data-w="'+who+'"] svg');
function setViseme(v,who){const el=elFor(who);if(el)el.setAttribute('data-v',v);if(who=='boss')visNow=v}
function setGaze(dx,dy){gz=[dx,dy];gaze($('#av svg'),dx,dy)}
function emote(name,ms=1600){expr=name;renderEmp();clearTimeout(emoT);emoT=setTimeout(()=>{expr=null;renderEmp()},ms)}
let meT=0;
function emoteMe(name,ms=1600){const el=$('#me');el.innerHTML=av(S.me,name);gaze($('#me svg'),-1.2,0);clearTimeout(meT);meT=setTimeout(()=>{el.innerHTML=av(S.me,'ok');gaze($('#me svg'),-1.2,0)},ms)}
function idleGaze(){if(!G)return;setGaze(1.3+(Math.random()-.5)*1.6,(Math.random()-.5)*1.1);gaze($('#me svg'),-1.2+(Math.random()-.5)*1.6,(Math.random()-.5)*1)}
function setMouth(on,who){
 const el=elFor(who);
 if(who=='boss')talking=on;if(el)el.classList.toggle('talking',on);
}
function setBubble(who,t){
 $('#bub').className='caption'+(who=='me'?' me':'');
 $('#who').textContent=who=='me'?S.me.name+' ('+S.role.toLowerCase()+($('#stg').classList.contains('remote')?', qua điện thoại':'')+')':who=='boss'?S.boss.name:CROWD_NAME[who]||NPCN[who]||'Người dẫn chuyện';$('#txt').textContent=t;
}
async function playDialog(L,bubble=true){
 const id=++seq;voice.stop();setMouth(false,'boss');setMouth(false,'me');
 for(const [who,t,opt,sf] of L){
  if(id!==seq)return false;if(bubble)setBubble(who,t);
  const quiet=opt===true||opt==='q';if(sf)audio.sfx(sf);
  if(typeof opt==='string'&&!quiet){if(who==='boss')emote(opt,2600);else if(who==='me')emoteMe(opt,2200);else crowdEmote(who,opt)}
  if(who==='me')setGaze(1.3,-.2);
  if(!quiet)await voice.speak(who,t,setMouth,setViseme);
 }
 return id===seq;
}
async function dialog(L,bubble=true){hush();await playDialog(L,bubble)}
function hush(){seq++;speechQ=[];voice.stop();setMouth(false,'boss');setMouth(false,'me')}
async function flushSpeech(){
 speaking=true;
 while(speechQ.length)await playDialog([speechQ.shift()]);
 speaking=false;
}
function say(t,who='boss',quiet=false){
 speechQ.push([who,t,quiet]);
 if(!speaking)flushSpeech();
}
// Hội thoại sinh theo ngữ cảnh + trí nhớ (dialogue.js). Thỉnh thoảng xen kịch bản viết sẵn trong SPECIAL_DIALOGS.
function genItems(task,phase){
 const kind=task[7];if(!kind)return null;
 const mem=G.dlg=G.dlg||newMem(),key=kind+':'+phase;
 const own=SPECIAL_DIALOGS[kind]?.[phase];
 if(own&&mem.own!==key&&Math.random()<.3){mem.own=key;return own.map(([w,t])=>[w,t])}
 mem.own='';
 return gen(kind,phase,{boss:S.boss.name,me:S.me.name,mad:G.mad,loy:G.loy,hour:G.hour,wd:wd(),rej:G.rej,broke:G.broke,mem,last:mem.last});
}
function playTaskDialog(task,phase){
 if(phase!=='brief')return false;
 if(task[8]&&task[8].brief){const L=resolveLines({pool:task[8].brief,key:'brief'},{boss:S.boss.name,me:S.me.name,role:S.role.toLowerCase(),item:task[1],vars:pickVars(task[8]),sc:task[8],mem:(G.dlg=G.dlg||newMem()),idx:'brief'});L.forEach(l=>say(l[1],l[0],l[2]));return true}
 const items=genItems(task,'brief');if(!items)return false;
 items.forEach(it=>{if(Array.isArray(it))say(it[1],it[0],it[2])});
 return true;
}
// Chạy tuần tự các lượt nói; {inc} = sự cố của con vật (hoạt ảnh + tiếng + lời dẫn)
async function runItems(items,id){
 let grp=[];
 const flush=async()=>{if(!grp.length)return true;const g=grp;grp=[];const ok=await playDialog(g);return ok&&id===cid};
 for(const it of items){
  if(Array.isArray(it)){grp.push(it);continue}
  if(it.inc){if(!await flush())return false;petIncident(it.inc.a,it.inc.s);if(!await playDialog([['narr',it.inc.n]])||id!==cid)return false}
 }
 return flush();
}
const hold=t=>{held=t};
function log(t,bad){const p=document.createElement('p');p.textContent=t;if(bad)p.className='bad';$('#log').prepend(p)}
function wob(){const a=$('#av');a.classList.add('bowing');setTimeout(()=>a.classList.remove('bowing'),900)}

// ---- Diễn xuất: nhân viên đi lại, làm việc ở từng trạm ----
function curPct(){const r=$('#emp').getBoundingClientRect(),s=$('#stg').getBoundingClientRect();return s.width?((r.left+r.width/2-s.left)/s.width*100):POS[at]}
function place(name){const e=$('#emp');e.style.transition='none';e.style.left=POS[name]+'%';e.classList.remove('walking','gone');at=name}
async function walk(name,id,o={}){
 if(id!==cid)return false;
 const e=$('#emp'),from=curPct(),to=POS[name],dx=to-from;
 e.style.transition='none';e.style.left=from+'%';
 if(Math.abs(dx)<1.5){e.classList.remove('walking');return true}
 const ms=Math.abs(dx)/(o.slow?20:36)*1000;
 $('#av').classList.toggle('flip',dx<0);
 e.classList.add('walking');void e.offsetWidth;e.style.transition=`left ${ms}ms linear`;e.style.left=to+'%';audio.steps(ms,from,to);
 await sleep(ms);
 if(id!==cid)return false;
 e.classList.remove('walking');$('#av').classList.remove('flip');at=name;return true;
}
const fxOn=(st,on)=>{const g=document.querySelector('#fx-'+st);if(g)g.classList.toggle('on',on)};
async function choreo(t,line,broke){running++;try{return await choreoInner(t,line,broke)}finally{running--}}
async function choreoInner(t,line,broke){
 if(t[8])return runScenarioTask(t,line,broke);
 if(G.location!=='office')return specialChoreo(t,line,broke);
 return runScenarioTask(t,line,broke);
 const id=++cid,st=stOf(t),A=ACT[st];
 carry=null;renderEmp();
 if(!await walk(st,id))return false;
 fxOn(st,true);audio.setPan((HOT[st]-50)/55);audio.sfx(A.sfx);await sleep(A.ms);fxOn(st,false);
 if(id!==cid)return false;
 if(broke){breakFx();carry=null}else carry=A.carry;
 renderEmp();
 if(!await walk('boss',id))return false;
 audio.setPan((POS.boss-50)/55);audio.sfx('deliver');audio.sfx('paper');wob();carry=null;renderEmp();
 if(broke){
  say('Em xin lỗi sếp, em sẽ đền ạ...');
  say(rnd(FOLLOWUPS),'me');
 }else if(!playTaskDialog(t,'finish')){
  say(line);
  say(rnd(FOLLOWUPS),'me');
 }
 await sleep(1200);if(id!==cid)return false;
 if(!await walk('desk',id,{slow:G.en<30}))return false;
 return true;
}

// ---- Cảnh đặc biệt: khu động vật và phòng họp ----
const CROWD_NAME={x1:'Chị Lan (kế toán)',x2:'Anh Bảo (bảo vệ)',x3:'Cô Thủy (tạp vụ)',x4:'Đồng nghiệp'};
const PET={tiger:{x:74,h:36,b:20,walk:1},pig:{x:60,h:34,b:21},leopard:{x:44,h:36,b:20},python:{x:63,h:26,b:25},elephant:{x:60,h:52,b:19},cat:{x:56,h:38,b:40}};
const SPOT={tiger:{at:50,carry:'bucket',sfx:'drawer'},python:{at:44,carry:'box',sfx:'drawer'},leopard:{at:28,carry:'leash',sfx:'step'},elephant:{at:40,carry:'shears',sfx:'drawer'},pig:{at:42,carry:'brush',sfx:'whoosh'},cat:{at:43,carry:'shears',sfx:'whoosh'},review:{at:22,carry:'folder',sfx:'paper'}};
let petKind='',crowdOn=false,followT=0;const attOpts={};
function syncSpecial(){
 const loc=G.location,want=loc==='animal'?(G.kind||''):'';
 $('#stg').classList.toggle('special',loc!=='office');$('#stg').classList.toggle('remote',REMOTE.has(loc));
 if(want!==petKind){
  petKind=want;const p=$('#pet'),c=PET[want];
  p.innerHTML=want?petSVG(want):'';p.dataset.k=want;p.classList.remove('flip','working','walk');
  if(want&&c){p.style.left=c.x+'%';p.style.height=c.h+'%';p.style.bottom=c.b+'%';p.style.setProperty('--mud',want==='pig'?.12:0);if(c.walk)p.classList.add('walk')}
  $('#pf').innerHTML=want?animalFront(want):'';
 }
 if(loc==='meeting'&&!crowdOn)mountCrowd();else if(loc!=='meeting'&&crowdOn){$('#crowd').innerHTML='';crowdOn=false}
}
function mountCrowd(){
 crowdOn=true;const pick=a=>a[Math.floor(Math.random()*a.length)][1];
 const xs=[['x1',38],['x2',54],['x3',70],['x4',84]];
 $('#crowd').innerHTML=xs.map(([w,x])=>{
  const o={name:CROWD_NAME[w],body:Math.floor(Math.random()*3),h:Math.floor(Math.random()*3),hs:Math.floor(Math.random()*6),hair:pick(OPT.hair),gl:Math.random()<.35?1:0,shirt:pick(OPT.shirt),tie:Math.random()<.4?1:0,skin:pick(OPT.skin),beard:w=='x2'&&Math.random()<.6?1:0,acc:0,top:Math.floor(Math.random()*3)};
  attOpts[w]=o;return `<div class="att" data-w="${w}" style="left:${x}%">${av(o,'ok')}</div>`}).join('');
 document.querySelectorAll?.('#crowd .att svg')?.forEach?.(s=>gaze(s,.6,.2));
}
function crowdEmote(w,name){
 const el=document.querySelector('[data-w="'+w+'"]');if(!el)return;
 const o=attOpts[w];if(!o)return;
 el.innerHTML=av(o,name);clearTimeout(el.__t);el.__t=setTimeout(()=>{el.innerHTML=av(o,'ok')},2200);
}
function petIncident(a,s){
 if(s)audio.sfx(s);
 const [cx0,cy0]=[0,0];void cx0;void cy0;
 if(petKind){
  const sv=$('#pet svg');if(sv){sv.classList.add('inc-'+a);setTimeout(()=>sv.classList.remove('inc-'+a),2600)}
  const r=$('#pet').getBoundingClientRect(),st=$('#stg').getBoundingClientRect();
  const px=r.left+r.width*.82-st.left,py=r.top+r.height*.4-st.top;
  if(a==='spray')fx.emit('water',px,py,22);
  if(a==='snort')fx.emit('mud',px,py,16);
  if(a==='roll')fx.emit('mud',r.left+r.width*.5-st.left,r.top+r.height*.5-st.top,12);
  if(a==='roar'||a==='sprint'||a==='strike')fx.shake($('#stg'),380);
 }else if(['laugh','yawn','phone','clap'].includes(a)){
  const w=a==='laugh'?'x1':a==='yawn'?'x2':a==='phone'?'x3':'x4',el=document.querySelector('#crowd [data-w="'+w+'"]');
  if(el){el.classList.add('react');setTimeout(()=>el.classList.remove('react'),1800)}
  crowdEmote(w,a==='yawn'?'tired':a==='phone'?'shock':'smile');
 }
}
function startFollow(id){clearInterval(followT);followT=setInterval(()=>{if(id!==cid||petKind!=='leopard'){clearInterval(followT);return}const p=curPct(),pet=$('#pet');pet.style.left=Math.max(8,Math.min(92,p+13))+'%'},60)}
async function specialChoreo(t,line,broke){
 const id=++cid,k=t[7],P=SPOT[k]||SPOT.review,pet=$('#pet');
 POS.spot=P.at;carry=P.carry;renderEmp();
 const lopard=k==='leopard';
 if(lopard)startFollow(id);
 if(!await walk('spot',id))return false;
 audio.setPan((P.at-50)/55);audio.sfx(P.sfx);
 pet.classList.add('working');if(k==='pig')pet.style.setProperty('--mud',1);
 if(lopard){await sleep(500);for(const to of [58,70,52]){POS.spot=to;pet.classList.toggle('flip',to<curPct());if(!await walk('spot',id))return false}}
 else await sleep(1500);
 if(id!==cid)return false;
 let items=genItems(t,'finish')||[];
 if(broke){breakFx();items=[['boss',`Em xin lỗi sếp, ${t[1]} bị hỏng mất rồi ạ...`,'shock'],['me','Hỏng là hỏng. Trừ lương.'],...items]}
 hush();
 if(!await runItems(items,id))return false;
 pet.classList.remove('working');pet.classList.remove('flip');
 if(lopard){POS.spot=28}
 carry=null;renderEmp();
 await sleep(700);if(id!==cid)return false;
 if(!await walk('desk',id,{slow:G.en<30}))return false;
 return true;
}


// ---- Cầu nối bộ máy kịch bản <-> giao diện (đạo cụ, nhân vật phụ, di chuyển, âm thanh...) ----
const REMOTE=new Set(['stairs','street','abandoned','hall','cafe']);
const NPCN={};let emB=20,sweatT=0,darkT=0,chRes=null;
const pickVars=sc=>{const o={};for(const k in (sc.vars||{})){const v=sc.vars[k];o[k]=Array.isArray(v)?rnd(v):v}return o};
function placeAt(x,b=20){const e=$('#emp');e.style.transition='none';e.style.left=x+'%';e.style.bottom=b+'%';emB=b;e.classList.remove('walking','gone')}
function setScene(place,kind='',at,b){G.location=place;G.kind=kind||'';sceneKey='';draw();if(at!==undefined)placeAt(at,b===undefined?20:b)}
async function go(to,b,id,o={}){
 if(id!==cid)return false;
 const e=$('#emp'),from=curPct(),fb=emB;
 let tx=typeof to==='string'?POS[to]:to;if(tx===undefined||tx===null)tx=from;
 let tb=b===undefined?20:b;
 if(o.frac){tx=from+(tx-from)*o.frac;tb=fb+(tb-fb)*o.frac}
 const dist=Math.hypot(tx-from,(tb-fb)*1.6);
 e.style.transition='none';e.style.left=from+'%';e.style.bottom=fb+'%';
 if(dist<1.5){emB=tb;e.style.bottom=tb+'%';return true}
 const ms=dist/(o.run?62:o.slow?19:36)*1000;
 $('#av').classList.toggle('flip',tx<from);
 e.classList.add('walking');e.classList.toggle('running',!!o.run);void e.offsetWidth;
 e.style.transition=`left ${ms}ms linear,bottom ${ms}ms linear`;e.style.left=tx+'%';e.style.bottom=tb+'%';audio.steps(ms,from,tx);
 await sleep(ms);
 if(id!==cid)return false;
 e.classList.remove('walking','running');$('#av').classList.remove('flip');emB=tb;return true;
}
function setHeavy(on){
 $('#emp').classList.toggle('heavy',on);clearInterval(sweatT);
 if(on){emote('tired',999999);sweatT=setInterval(()=>{const r=$('#emp').getBoundingClientRect(),s=$('#stg').getBoundingClientRect();fx.emit('water',r.left+r.width*.55-s.left,r.top+r.height*.12-s.top,2)},700)}
 else{expr=null;renderEmp()}
}
function setScare(on){$('#emp').classList.toggle('scared',on);if(on)emote('shock',999999);else{expr=null;renderEmp()}}
function propOp(s){
 const P=$('#props');
 if(s.clear){P.innerHTML='';return}
 const find=id=>P.querySelector?P.querySelector('[data-id="'+id+'"]'):null;
 if(s.add){const a=s.add;let el=find(a.id);if(!el){el=document.createElement('div');el.dataset.id=a.id;P.appendChild(el)}
  el.className='prop '+(a.cls||'');el.style.left=a.x+'%';el.style.bottom=a.b+'%';el.style.height=a.h+'%';el.innerHTML=propSVG(a.name,a.p||{})}
 if(s.remove){const el=find(s.remove);if(el)el.remove()}
 if(s.cls){const el=find(s.cls.id);if(el){if(s.cls.add)el.classList.add(s.cls.add);if(s.cls.remove)el.classList.remove(s.cls.remove)}}
}
function npcOp(s){
 const N=$('#npcs');
 if(s.add){const a=s.add,look={name:a.name,body:1,h:1,hs:0,hair:'#222222',gl:0,shirt:'#888888',tie:0,skin:'#f1c9a0',beard:0,acc:0,top:0,...(a.look||{})};
  attOpts[a.id]=look;NPCN[a.id]=a.name;if(a.pitch)voice.profile(a.id,{pitch:a.pitch});
  const el=document.createElement('div');el.className='npc';el.dataset.w=a.id;el.style.left=a.x+'%';el.style.bottom=(a.b??20)+'%';el.innerHTML=av(look,'ok');N.appendChild(el);gaze(el.querySelector?el.querySelector('svg'):null,-.6,0)}
 if(s.remove){const el=N.querySelector?N.querySelector('[data-w="'+s.remove+'"]'):null;if(el)el.remove();delete attOpts[s.remove]}
}
function fxOp(s){
 if(s.shake)fx.shake($('#stg'),380);
 if(s.flash)fx.flash($('#stg'));
 if(s.emit){const e=s.emit,st=$('#stg').getBoundingClientRect();let x,y;
  if(e.x==='emp'||e.x===undefined){const r=$('#emp').getBoundingClientRect();x=r.left+r.width*.5-st.left;y=r.top+r.height*.4-st.top}else{x=e.x/100*st.width;y=(100-(e.y||40))/100*st.height}
  fx.emit(e.kind||'water',x,y,e.n||12)}
}
function statOp(f){
 for(const k of ['en','mad','loy','con'])if(f[k])G[k]=clamp(G[k]+f[k]);
 if(f.pow)G.pow=Math.max(0,G.pow+f.pow);if(f.bud)G.bud+=f.bud;if(f.lies)G.lies+=f.lies;draw();
}
const letterInner=()=>`<h2>ĐƠN XIN NGHỈ VIỆC</h2><p>Kính gửi ${S.role} ${esc(S.me.name)},</p><p>Tôi, <b>${esc(S.boss.name)}</b>, xin nghỉ việc vì: <i>${esc(curVars.reason||'')}</i></p><p style="text-align:right">Ký tên: ${esc(S.boss.name)} (đã khóc)</p>`;
const letterModal2=()=>`<div class="modal sheet"><div class="paper">${letterInner()}</div></div>`;
function chooseOp(prompt,labels,o){
 return new Promise(r=>{const was=busy;busy=true;const L=o&&o.letter;
  $('#m').innerHTML=`<div class="modal sheet"><div class="paper">${L?letterInner():`<h2>${esc(prompt||'Bạn quyết định thế nào?')}</h2>`}${labels.map((l,i)=>`<button class="go alt choice" onclick="pickChoice(${i})">${esc(l)}</button>`).join('')}</div></div>`;
  audio.sfx('event');chRes=i=>{busy=was;$('#m').innerHTML=L?letterModal2():'';r(i)}});
}
function letterOp(s){if(s.show)$('#m').innerHTML=letterModal2();else if(s.hide)$('#m').innerHTML=''}
async function stampOp(s){audio.sfx('stamp');document.querySelector('.paper')?.insertAdjacentHTML?.('beforeend','<div class="stamp">'+esc(s.text||'KHÔNG DUYỆT')+'</div>');await sleep(1000)}
function resolveOp(s){
 if(s.kind==='reject'){G.rej++;G.loy=clamp(G.loy-4);G.con=clamp(G.con-3);G.mad=55;G.en=Math.max(15,G.en-10);G.pow+=40;log(`Bạn xé đơn xin nghỉ việc lần thứ ${G.rej}. Tăng KPI cho ${S.boss.name}.`,1)}
 else if(s.kind==='delay'){G.rej++;G.loy=clamp(G.loy-5);G.con=clamp(G.con-2);G.mad=62;G.pow+=25;log(`Bạn gác đơn của ${S.boss.name}: "đi công tác, về rồi xem xét sau". Không ai biết bao giờ.`,1)}
 else{statOp(s.fx||{});if(G.mad>=100)G.mad=60;log(`Bạn xoa dịu ${S.boss.name}, đơn nghỉ việc được rút lại.`)}
 busy=false;$('#m').innerHTML='';audio.sfx(s.kind==='soft'?'relief':'sniff');draw();deal();
}
function pickChoice(i){const r=chRes;chRes=null;if(r)r(i)}
async function waitIdle(id){for(let n=0;n<60&&speaking&&id===cid;n++)await sleep(120)}
const HOST={
 dead:id=>id!==cid,warn:m=>console.warn(m),
 ctx:c=>({boss:S.boss.name,me:S.me.name,role:S.role.toLowerCase(),item:c.item,vars:{td:G.td,broke:G.broke,rej:G.rej,lies:G.lies,bye:byeLine,...(c.vars||{})},sc:c.sc,mem:c.mem,idx:c.idx,mad:G.mad,loy:G.loy,broke:c.broke,station:c.sc&&c.sc.station}),
 state:c=>({lies:G.lies,brokeN:G.broke,mad:G.mad,loy:G.loy,con:G.con,en:G.en,pow:G.pow,bud:G.bud,hour:G.hour,wd:wd(),rej:G.rej,day:G.day,td:G.td,broke:!!c.broke,wasBroke:!!c.wasBroke,...(c.flags||{})}),
 setScene,placeAt,go,
 carry:it=>{carry=it;renderEmp()},heavy:setHeavy,scare:setScare,
 rest:async(ms,id)=>{audio.sfx('pant');emote('tired',ms);$('#emp').classList.add('panting');await sleep(ms);$('#emp').classList.remove('panting');return id===cid},
 work:async(s,id)=>{if(s.station){fxOn(s.station,true);audio.setPan((HOT[s.station]-50)/55)}if(s.sfx)audio.sfx(s.sfx);await sleep(s.ms||1500);if(s.station)fxOn(s.station,false);return id===cid},
 prop:propOp,npc:npcOp,
 speak:async(L,id)=>{await waitIdle(id);if(id!==cid)return false;const ok=await playDialog(L);return ok&&id===cid},
 emote:(who,name,ms)=>{if(who==='boss')emote(name,ms);else if(who==='me')emoteMe(name,ms);else crowdEmote(who,name)},
 sfx:(n,pan)=>{if(pan!==undefined)audio.setPan(pan);audio.sfx(n)},
 fxop:fxOp,wait:async(ms,id)=>{await sleep(ms);return id===cid},stat:statOp,log:(t,b)=>log(t,b),
 dark:s=>{$('#dark').classList.toggle('on',!!s.on);clearInterval(darkT);if(s.on){$('#dark').style.setProperty('--dr',(s.r||150)+'px');darkT=setInterval(()=>{$('#dark').style.setProperty('--dx',curPct()+'%');$('#dark').style.setProperty('--dy',(100-emB-24)+'%')},50)}},
 choose:chooseOp,letter:letterOp,stamp:stampOp,resolve:resolveOp,
 brk:async c=>{breakFx();carry=null;renderEmp();await playDialog([['boss',`Em xin lỗi sếp, ${c.item} bị hỏng mất rồi ạ...`,'shock'],['me','Hỏng là hỏng. Trừ lương.']])}
};
const engine=createEngine(HOST);
function resetStage(){propOp({clear:true});$('#npcs').innerHTML='';setHeavy(false);setScare(false);HOST.dark({on:false});const e=$('#emp');e.style.transition='none';e.style.bottom='20%';emB=20;e.classList.remove('heavy','scared','panting','running')}
async function runScenarioTask(t,line,broke){
 const sc=t[8]||legacyScenario(t,stOf(t)),id=++cid;
 resetStage();carry=null;renderEmp();
 const ctx={id,sc,broke,heavy:false,idx:'',flags:{},mem:(G.dlg=G.dlg||newMem()),item:t[1],vars:pickVars(sc)};
 let r;try{r=await engine.run(sc.steps,ctx)}catch(e){console.warn('Lỗi kịch bản',sc.id,e);r=false}
 if(id!==cid)return false;
 resetStage();setScene('office');carry=null;renderEmp();placeAt(POS.desk,20);
 return r!==false;
}
async function loadScenarios(){
 try{
  const list=(await import('./kb-danh-sach.js')).default;
  for(const f of list){
   try{const mod=await import('./'+f);
    for(const sc of mod.default){
     if(!sc||!sc.id||!Array.isArray(sc.steps)){console.warn('Bỏ qua kịch bản thiếu id/steps trong',f);continue}
     if(sc.trigger){(INTERACT[sc.trigger]=INTERACT[sc.trigger]||[]).push(sc);continue}
     if(!sc.title){console.warn('Bỏ qua kịch bản thiếu title:',sc.id);continue}
     if(POOL.some(t=>t[8]&&t[8].id===sc.id))continue;
     for(const nm of [sc.title,...(sc.replaces||[])]){const k=POOL.findIndex(t=>!t[8]&&t[0]===nm);if(k>=0)POOL.splice(k,1)}
     POOL.push(scenarioToTask(sc));
    }
   }catch(e){console.warn('Không đọc được kịch bản',f,e.message)}
  }
 }catch(e){console.warn('Không tìm thấy kb-danh-sach.js',e.message)}
}
const INTERACT={};let curVars={},running=0,resigning2=false;
async function runInteraction(trigger,o={}){
 const L=(INTERACT[trigger]||[]).filter(sc=>condOK(sc.when,HOST.state({})));
 if(!L.length)return false;
 const mem=G.dlg=G.dlg||newMem(),sc=fresh(L,'ix:'+trigger,mem);
 const id=o.owner?++cid:cid;
 if(o.owner)resetStage();
 const ctx={id,sc,flags:{},mem,vars:pickVars(sc),item:''};curVars=ctx.vars;
 let r=true;try{r=await engine.run(sc.steps,ctx)}catch(e){console.warn('Lỗi kịch bản',sc.id,e)}
 if(o.owner&&id===cid){resetStage();setScene('office');carry=null;renderEmp();placeAt(POS.desk,20)}
 return r!==false;
}
function lie(){
 if(!G||busy)return;
 if(running>0){log('Nhân viên đang bận làm việc, đợi xong rồi hãy hứa nhé.');audio.sfx('error');return}
 if(!(INTERACT['banh-ve']||[]).length)return lieOld();
 audio.sfx('lie');busy=true;
 runInteraction('banh-ve',{owner:true}).catch(e=>console.warn(e)).finally(()=>{busy=false;draw();deal();check()});
}
function rest(){
 if(!G||busy)return;
 if(running>0){log('Nhân viên đang bận làm việc, đợi xong rồi hãy cho nghỉ nhé.');audio.sfx('error');return}
 if(!(INTERACT['nghi-ngoi']||[]).length)return restOld();
 audio.sfx('relief');busy=true;
 runInteraction('nghi-ngoi',{owner:true}).catch(e=>console.warn(e)).finally(()=>{busy=false;draw();deal()});
}
async function resign(){
 if(resigning2)return;
 if(!(INTERACT.resign||[]).length)return resignOld();
 resigning2=true;busy=true;carry='letter';
 audio.sfx('resign');audio.sfx('sob');fx.flash($('#stg'));fx.shake($('#stg'),300);draw('cry');
 try{await runInteraction('resign',{owner:true})}catch(e){console.warn(e)}
 finally{resigning2=false;busy=false;$('#m').innerHTML=''}
 if(G.mad>=100)G.mad=60;
 draw();deal();check();
}

async function arriveWork(){
 const id=++cid,e=$('#emp');carry=null;renderEmp();
 e.style.transition='none';e.style.left=POS.door+'%';e.classList.remove('gone');at='door';
 fxOn('door',true);audio.setPan(-.85);audio.sfx('door');await sleep(500);fxOn('door',false);
 await walk('desk',id);
}
async function leaveWork(){
 const id=++cid;carry=null;renderEmp();fxOn('door',true);
 if(await walk('door',id,{slow:G.en<30})){audio.sfx('door');$('#emp').classList.add('gone')}
 fxOn('door',false);
}
function check(){if(G.mad>=100)resign();else if(G.hour>=17)endDay();else maybeEvent()}

// ---- Giao việc ----
function act(i){actTask(hand[i])}
function quick(st){const L=POOL.filter(t=>stOf(t)==st);if(L.length)actTask(rnd(L))}
function actTask(t){
 if(busy||!G||!t||G.mad>=100||G.hour>=17)return;
 const x=eff(t),h0=G.hour;
 const lo=G.loy<25?2:G.loy>=75?-2:0,cr=x.b>=16?1:0;
 G.location=t[6]||'office';G.kind=t[7]||'';G.en=clamp(G.en-x.e);G.mad=clamp(G.mad+x.b+lo);G.pow+=x.p;G.td++;G.gap++;G.hour=Math.min(17,G.hour+x.h);
 G.loy=clamp(G.loy-(x.b>=14?1:0));G.con=clamp(G.con-cr);
 setGaze(1.3,-.2);giveFx();if(!playTaskDialog(t,'brief'))say(`${S.boss.name}, ${lf(t[0])}.`,'me');log(`[${h0}h] Giao: ${t[0]}.`);
 held=null;let broke=false;
 if(Math.random()<t[4]*(1.3-.6*G.loy/100)){const c=(2+Math.floor(Math.random()*8))*50000;G.broke++;G.money+=c;G.bud+=c;broke=true;
  log(`Choang! ${S.boss.name} làm vỡ ${t[1]}. Trừ lương ${c.toLocaleString('vi-VN')}đ.`,1);hold('Á! Em không cố ý đâu ạ!')}
 else hold(G.mad>45?rnd(MAD):rnd(OKS));
 if(G.en==0){audio.sfx('sigh');log(`${S.boss.name} ngã quỵ xuống sàn. Bạn bảo "diễn sâu quá".`,1);hold('Em... hết... pin...')}
 sched();draw();deal();
 choreo(t,held,broke).then(ok=>{if(ok)check()});
}
function sched(){for(const ev of SCHEDULE[wd()]||[]){const k=G.day+':'+ev.h;if(!G.fired.includes(k)&&G.hour>=ev.h){G.fired.push(k);G.en=clamp(G.en+ev.e);G.mad=clamp(G.mad+ev.m);G.pow+=ev.p;log(`[${ev.h}h] ${ev.t}`,1);hold(ev.say)}}}
function after(){if(G.mad>=100){resign();return}if(G.hour>=17){endDay();return}if(!maybeEvent())deal()}
function specials(){
 if(!G||busy)return;
 const tasks=POOL.filter(t=>t[6]);
 $('#m').innerHTML=`<div class="modal sheet"><div class="paper"><h2>CẢNH ĐẶC BIỆT</h2><p>Chọn một bối cảnh để giao việc.</p>${tasks.map((t,i)=>`<button class="go alt choice" onclick="actSpecial(${i})">${esc(t[0])}</button>`).join('')}<button class="go alt" onclick="closeSpecials()">Đóng</button></div></div>`;
}
function closeSpecials(){$('#m').innerHTML=''}
function actSpecial(i){
 const task=POOL.filter(t=>t[6])[i];
 closeSpecials();actTask(task);
}
function lieOld(){if(!G||busy)return;audio.sfx('lie');G.lies++;G.mad=Math.max(0,G.mad-30);G.loy=clamp(G.loy+(G.lies>5?-3:2));G.con=clamp(G.con-3);log('Bạn hứa: "Tháng sau anh được thăng chức." Không có thật.');say('Cố gắng lên, tháng sau tôi sẽ đề bạt anh.','me');say('Thật không ạ? Em tin sếp!');draw();emote('smile',2200)}
function restOld(){if(!G||busy)return;audio.sfx('relief');G.en=Math.min(100,G.en+30);G.pow=Math.max(0,G.pow-10);G.loy=clamp(G.loy+2);G.con=clamp(G.con+2);log('Cho nghỉ 5 phút. Quyền lực -10 vì quá nhân từ.');say('Nghỉ năm phút đi, đừng nói tôi không nhân từ.','me');say('Cảm ơn sếp... nhưng chỉ 5 phút thôi à?');draw();emote('smile',1800)}

// ---- Hết ngày / sang ngày ----
let byeLine='';
function endDay(){
 busy=true;draw();audio.sfx('bell');leaveWork();
 const s=G.snap,fri=wd()==4;byeLine=rnd(BYE);
 $('#m').innerHTML=`<div class="modal sheet"><div class="paper"><h2>HẾT NGÀY LÀM VIỆC</h2><p style="text-align:center"><b>Tuần ${wk()} · ${DAYS[wd()].name}</b></p>
 <p>Việc đã giao: <b>${G.td}</b><br>Đồ vỡ: <b>${G.broke-s.b}</b><br>Trừ lương: <b>${(G.money-s.m).toLocaleString('vi-VN')}đ</b><br>Đơn nghỉ bị xé: <b>${G.rej-s.r}</b><br>Quyền lực: <b>+${G.pow-s.p}</b><br>Chi phí vận hành: <b>-500.000đ</b> (ngân sách còn <b>${(G.bud-500000).toLocaleString('vi-VN')}đ</b>)</p>
 <p><i>${esc(S.boss.name)}: "${esc(byeLine)}"</i></p>${fri?'<p><b>Cuối tuần:</b> sếp cũ được nghỉ 2 ngày. Bạn vẫn nhắn Zalo giao việc "đọc cho biết".</p>':''}
 <button class="go" style="font-size:16px" onclick="nextDay()">${fri?'Chốt tuần, sang tuần mới':'Sang ngày mới'}</button></div></div>`;
 if((INTERACT['het-ngay']||[]).length)runInteraction('het-ngay');else dialog([['narr',`Hết ngày làm việc. Hôm nay bạn đã giao ${G.td} việc.`],['boss',byeLine]],false);
}
function nextDay(){
 const fri=wd()==4;G.day++;G.hour=8;G.td=0;G.fired=[];G.snap={b:G.broke,m:G.money,r:G.rej,p:G.pow};G.bud-=500000;G.evd=0;G.gap=0;G.location='office';G.loy=clamp(G.loy+(fri?6:2));G.con=clamp(G.con+(fri?4:1));if(G.bud<0){G.pow=Math.max(0,G.pow-20);log('Quỹ phòng âm tiền: quyền lực -20.',1)}
 G.en=clamp(G.en+(fri?100:55));G.mad=clamp(G.mad-(fri?40:30));busy=false;$('#m').innerHTML='';
 log(`— Tuần ${wk()} · ${DAYS[wd()].name} —`);draw();deal();arriveWork().then(()=>{if((INTERACT['ngay-moi']||[]).length)runInteraction('ngay-moi');else say('Dạ, lại một ngày mới ạ...')});
}

// ---- Bộ máy sự kiện ngẫu nhiên (dữ liệu ở events.js) ----
let CUR=null;
const statNow=()=>({h:G.hour,day:G.day,loy:G.loy,con:G.con,bud:G.bud,pow:G.pow,rej:G.rej,en:G.en,mad:G.mad});
function eligible(e){
 if(e.once&&G.seen.includes(e.id))return false;
 if(G.seen.slice(-8).includes(e.id))return false;
 const W=e.when||{},v=statNow();
 for(const k in W){if(k=='wd'){if(!W.wd.includes(wd()))return false}else if(v[k]<W[k][0]||v[k]>W[k][1])return false}
 return true;
}
function maybeEvent(){
 if(G.gap<2||G.evd>=2||Math.random()>.45)return false;
 const L=EVENTS.filter(eligible);if(!L.length)return false;
 const w=L.map(e=>Object.keys(e.when||{}).some(k=>!['h','wd','day'].includes(k))?3:1);
 let r=Math.random()*w.reduce((a,b)=>a+b),e=L[0];
 for(let i=0;i<L.length;i++){r-=w[i];if(r<=0){e=L[i];break}}
 G.seen.push(e.id);G.evd++;G.gap=0;showEv(e);return true;
}
const fill=s=>s.replaceAll('{boss}',S.boss.name);
function showEv(e){
 CUR=e;busy=true;audio.sfx('event');
 $('#m').innerHTML=`<div class="modal sheet"><div class="paper"><h2>${esc(fill(e.t))}</h2><p>${esc(fill(e.x))}</p>${e.ch.map((c,i)=>{const lack=(c[1].bud||0)<0&&G.bud+c[1].bud<0;return `<button class="go alt choice" ${lack?'disabled':''} onclick="pickEv(${i})">${esc(fill(c[0]))}${lack?' (thiếu quỹ)':''}</button>`}).join('')}</div></div>`;
 dialog([['narr',fill(e.t)+'. '+fill(e.x)]],false);
}
function pickEv(i){
 const c=CUR.ch[i],f=c[1],res=fill(c[2]);
 for(const k of ['en','mad','loy','con'])if(f[k])G[k]=clamp(G[k]+f[k]);
 if(f.pow)G.pow=Math.max(0,G.pow+f.pow);if(f.bud)G.bud+=f.bud;
 log(`[Sự kiện] ${fill(CUR.t)}: ${res}`);
 const nm={en:'Sức lực',mad:'Độ bực',pow:'Quyền lực',loy:'Trung thành',con:'Lương tâm',bud:'Ngân sách'};
 const delta=Object.entries(f).map(([k,v])=>nm[k]+' '+(v>0?'+':'')+(k=='bud'?v.toLocaleString('vi-VN')+'đ':v)).join(' · ');
 $('#m').innerHTML=`<div class="modal sheet"><div class="paper"><h2>${esc(fill(CUR.t))}</h2><p><b>Quyết định của bạn:</b> ${esc(fill(c[0]))}</p><p>${esc(res)}</p>${delta?`<p class="delta">${esc(delta)}</p>`:''}<button class="go" onclick="contEv()">Tiếp tục</button></div></div>`;
 (async()=>{if(!await dialog([['me',fill(c[0])],['narr',res]],false))return;const key=CUR.id+':'+i,good=(f.loy||0)>0||(f.con||0)>3||(f.mad||0)<0,bad=(f.mad||0)>5||(f.loy||0)<0;
  let L=TALK[key];
  if(L)L=L.map(l=>[l[0],fill(l[1]),l[2]]);
  else{const pn=good?'after_good':bad?'after_bad':'after_neutral';L=resolveLines({pool:pn,key:'ev:'+pn},{boss:S.boss.name,me:S.me.name,role:S.role.toLowerCase(),item:'',vars:{},sc:{id:'ev'},mem:(G.dlg=G.dlg||newMem()),idx:'ev'})}
  await playDialog(L)})();
 draw();if((f.loy||0)>0||(f.mad||0)<0)emote('smile',2500);else if((f.mad||0)>8)emote('angry',2500);
}
function contEv(){hush();busy=false;$('#m').innerHTML='';if(G.mad>=100){resign();return}if(G.hour>=17){endDay();return}deal()}

// ---- Hiệu ứng và âm thanh gắn vào game ----
function center(){const a=$('#av').getBoundingClientRect(),s=$('#stg').getBoundingClientRect();return[a.left+a.width/2-s.left,a.top+a.height*.6-s.top]}
function giveFx(){audio.sfx('give');const[x,y]=center();fx.emit('paper',x,y-40,8)}
function breakFx(){audio.sfx('break');audio.sfx('gasp');emote('shock',1400);const[x,y]=center();fx.emit('shard',x,y,18);fx.shake($('#stg'))}
function syncAudio(){const vm=voice.getMode();$('#vox').textContent='Giọng: '+(vm=='tts'?'Nói thật':vm=='babble'?'Ú ớ':'Tắt');const p=audio.prefs();$('#snd').textContent='Âm thanh: '+(p.sfx?'Bật':'Tắt');$('#mus').textContent='Nhạc: '+(p.mus?'Bật':'Tắt')}
function testSound(){audio.unlock();audio.test();const s=audio.status();log(s=='running'?'Đang phát tiếng thử. Nếu vẫn không nghe: tăng âm lượng phương tiện (media), tắt chế độ im lặng của iPhone, hoặc thử trình duyệt khác.':'Âm thanh chưa bật (trạng thái: '+s+'). Hãy chạm vào màn hình rồi bấm Thử loa lần nữa.',s!='running')}
function tglVox(){voice.cycle();syncAudio();audio.sfx('click')}
function tgl(k){audio.toggle(k);syncAudio();audio.sfx('click')}

// ---- Cảm ứng: chạm nhân vật, kéo giấy nhớ thả vào nhân vật ----
let lastPoke=0;
const POKE={
 head:{l:['Ái! Sao sếp lại gõ đầu em?','Em không phải cái chuông ạ!','Đau... nhưng em không dám nói.'],mad:3,con:-1,t:'Bực +3'},
 body:{l:['Dạ... sếp vỗ vai em ạ?','Em xúc động quá...','Sếp tốt quá, em suýt khóc.'],mad:-2,loy:1,con:1,t:'Bực -2 · Trung thành +1'},
 legs:{l:['Ơ! Em vấp rồi!','Sếp dẫm lên chân em ạ?','Em đi giày đôi chứ không phải giày đạp ạ.'],en:-2,t:'Sức -2'}
};
function floatTxt(t,x,y){
 const s=$('#stg');if(!s||!s.getBoundingClientRect)return;const r=s.getBoundingClientRect();
 const f=document.createElement('span');f.className='fl';f.textContent=t;f.style.left=(x-r.left)+'px';f.style.top=(y-r.top)+'px';
 s.appendChild(f);setTimeout(()=>f.remove(),1000);
}
function poke(e){
 if(busy||!G||Date.now()-lastPoke<350)return;lastPoke=Date.now();
 const a=$('#av'),r=a.getBoundingClientRect(),f=(e.clientY-r.top)/r.height,key=f<.32?'head':f<.75?'body':'legs',z=POKE[key];
 G.mad=clamp(G.mad+(z.mad||0));G.loy=clamp(G.loy+(z.loy||0));G.con=clamp(G.con+(z.con||0));G.en=clamp(G.en+(z.en||0));
 audio.sfx('poke-'+key);{const s=$('#stg').getBoundingClientRect();fx.emit('spark',e.clientX-s.left,e.clientY-s.top,8)}emote(key=='body'?'smile':'shock',key=='body'?1500:800);if((INTERACT['poke-'+key]||[]).length)runInteraction('poke-'+key);else say(rnd(z.l));floatTxt(z.t,e.clientX,e.clientY);
 a.classList.add('poke');setTimeout(()=>a.classList.remove('poke'),400);
 draw();if(G.mad>=100)resign();
}
const hit=ev=>{const r=$('#av').getBoundingClientRect();return ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom};
function bindNotes(){
 const box=$('#notes');
 box.onclick=e=>{if(e.detail===0){const b=e.target.closest('.note');if(b)act(+b.dataset.i)}};
 box.onpointerdown=e=>{
  const b=e.target.closest('.note');if(!b||busy)return;audio.sfx('pick');
  const i=+b.dataset.i,r=b.getBoundingClientRect(),sx=e.clientX,sy=e.clientY;let drag=null;
  const mv=ev=>{
   if(!drag&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>10){
    drag=b.cloneNode(true);drag.classList.add('dragging');
    drag.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;z-index:30;pointer-events:none`;
    document.body.appendChild(drag);b.style.opacity='.3';
   }
   if(drag){drag.style.transform=`translate(${ev.clientX-sx}px,${ev.clientY-sy}px) rotate(5deg)`;$('#av').classList.toggle('target',hit(ev))}
  };
  const end=ev=>{
   removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);
   if(drag){const ok=ev.type=='pointerup'&&hit(ev);drag.remove();b.style.opacity='';$('#av').classList.remove('target');if(ok)act(i)}
   else if(ev.type=='pointerup')act(i);
  };
  addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',end);
 };
}

// ---- Đơn xin nghỉ việc: nhân viên đi lên trình, sếp quyết định bằng lời ----
let reasonNow='';
async function resignOld(){
 busy=true;const id=++cid;carry='letter';draw('cry');
 audio.sfx('resign');audio.sfx('sob');fx.flash($('#stg'));fx.shake($('#stg'),300);
 say('Sếp ơi... em có chuyện muốn trình...');
 if(!await walk('boss',id,{slow:true}))return;
 reasonNow=rnd(LEAVE);
 $('#m').innerHTML=`<div class="modal sheet"><div class="paper"><h2>ĐƠN XIN NGHỈ VIỆC</h2><p>Kính gửi ${S.role} ${esc(S.me.name)},</p><p>Tôi, <b>${esc(S.boss.name)}</b>, xin nghỉ việc vì: <i>${esc(reasonNow)}</i></p>
 <p style="text-align:right">Ký tên: ${esc(S.boss.name)} (đã khóc)</p>
 <button class="go" style="font-size:16px" onclick="rej()">Không duyệt (xé đơn)</button> <button class="go alt" style="font-size:16px" onclick="ok()">Duyệt</button><div class="toast" id="ts"></div></div></div>`;
 dialog([['boss',`Kính gửi ${S.role} ${S.me.name}. Tôi, ${S.boss.name}, xin nghỉ việc vì: ${reasonNow} Ký tên, ${S.boss.name}.`]],false);
}
function ok(){$('#ts').textContent='Hệ thống: Bạn không đủ quyền hạn để duyệt đơn này.';dialog([['me','Duyệt... à không, hệ thống không cho phép tôi duyệt.']],false)}
let rejB=false;
async function rej(){
 if(rejB)return;rejB=true;audio.sfx('stamp');
 document.querySelector('.paper')?.insertAdjacentHTML?.('beforeend','<div class="stamp">KHÔNG DUYỆT</div>');
 await Promise.all([dialog([['me',`Không duyệt. Quay về làm việc, và tăng KPI cho ${S.boss.name}.`]],false),sleep(1000)]);
 finishRej();
}
function finishRej(){
 rejB=false;G.rej++;G.loy=clamp(G.loy-4);G.con=clamp(G.con-3);G.mad=55;G.en=Math.max(15,G.en-10);G.pow+=40;busy=false;$('#m').innerHTML='';
 log(`Bạn xé đơn xin nghỉ việc lần thứ ${G.rej}. Tăng KPI cho ${S.boss.name}.`,1);
 const id=++cid;carry=null;draw();deal();audio.sfx('sniff');audio.sfx('sigh');emote('cry',2200);say('...Dạ vâng. Em hiểu rồi ạ.');
 walk('desk',id,{slow:true}).then(ok=>{if(ok)check()});
}

function openSettings(){
 if(busy||!G)return;const p=audio.prefs(),row=(k,l)=>`<label class="rng">${l}<input type="range" min="0" max="1" step="0.05" value="${p[k]}" oninput="setVol('${k}',this.value)"></label>`;
 $('#m').innerHTML=`<div class="modal sheet"><div class="paper"><h2>CÀI ĐẶT ÂM THANH</h2>${row('vMus','Nhạc nền')}${row('vSfx','Hiệu ứng')}${row('vVoc','Giọng nói')}${row('vAmb','Tiếng nền văn phòng')}<button class="go" style="font-size:16px" onclick="closeSettings()">Xong</button></div></div>`;
}
function setVol(k,v){audio.setVol(k,+v)}
function closeSettings(){$('#m').innerHTML=''}
function randomize(){const o=S[S.tab];for(const k of Object.keys(OPT)){const a=OPT[k];o[k]=a[Math.floor(Math.random()*a.length)][1]}setup()}
function menu(){cid++;resetStage();petKind='';crowdOn=false;clearInterval(followT);hush();audio.music(false);audio.ambience(false);fx.ambient(false);clearInterval(gzT);busy=false;$('#m')&&($('#m').innerHTML='');setup()}
function wipe(){if(confirm('Xóa nhân vật và ca làm việc đã lưu?')){clearAll();location.reload()}}
function setName(v){S[S.tab].name=v;saveChar()}
Object.assign(window,{pickChoice,openSettings,setVol,closeSettings,testSound,tglVox,tgl,pickEv,contEv,nextDay,menu,wipe,randomize,S,setup,tab,pick,applyDesc,setName,start,act,actSpecial,specials,closeSpecials,lie,rest,rej,ok});
voice.init();loadScenarios();
if(typeof addEventListener=='function')audio.autoUnlock();
loadChar();setup();
