// Moxriddin: har bir haqiqiy o'yinchining o'z telefonida ishlaydi (MX_CLIPS: 1..15 — videolar tartibida)
(()=>{
const NAME='Moxriddin',SNIPER=[10,11];
let audio=null,prio=0;const next_={};
const enabled=()=>{try{return localStorage.getItem('tt_bv2')!=='0'}catch(e){return true}};
const sub=document.body.appendChild(document.createElement('div'));
sub.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:25;display:none;max-width:70vw;text-align:center;background:#000a;color:#ffe9a8;padding:5px 12px;border-radius:12px;font:14px system-ui;pointer-events:none';
// p — muhimlik: muhimrog'i kamini to'xtatadi; wait — shu gap qayta aytilguncha soniya
function say(n,p=2,wait=0){const now=performance.now()/1000,c=window.MX_CLIPS&&MX_CLIPS[n-1];
 if(!c||!enabled()||now<(next_[n]||0))return;if(audio&&!audio.ended&&!audio.paused&&p<=prio)return;
 next_[n]=now+wait;prio=p;if(audio)audio.pause();
 sub.textContent=NAME+': '+c[0];sub.style.display='block';clearTimeout(sub.t);sub.t=setTimeout(()=>sub.style.display='none',3500);
 if(spkOn){audio=new Audio('data:audio/mpeg;base64,'+c[1]);audio.play().catch(()=>{})}}
const PR={1:2,7:2,8:2,9:3,10:3,11:4,12:2,13:2},WAIT={1:25,7:8,8:60,9:10,10:10,11:6,12:30,13:30};
Object.assign(PR,{16:3,17:3,18:2,19:4,20:2,21:2,22:3,23:3,24:6,25:3,26:3,27:1,28:4,29:3,30:2,31:3,32:3});
Object.assign(WAIT,{16:12,17:20,18:8,19:8,20:120,21:60,22:15,23:10,24:8,25:10,26:30,27:25,28:8,29:8,30:60,31:8,32:8});
const play_=n=>say(n,PR[n],WAIT[n]),any=(...a)=>a[Math.random()*a.length|0];
// jamoaga e'lon: o'zim eshitaman, jamoadosh odamlar ham
function team(n,tm){if(MODE=='zm'||tm===myTeam)play_(n);const m={t:'mx',n,tm};if(isHost)conns.forEach(c=>c.send(m));else if(hostC)hostC.send(m)}
const heard_=new WeakSet();
function listen(){const get=(c,fromGuest)=>{if(!c||heard_.has(c))return;heard_.add(c);c.on('data',m=>{if(m.t!='mx')return;if(MODE=='zm'||m.tm===myTeam)play_(m.n);if(fromGuest)conns.forEach(o=>o!==c&&o.send(m))})};
 if(isHost)conns.forEach(c=>get(c,true));else get(hostC,false)}
// snayper: ketma-ket 2 o'q tegmasa
let hitAt=0,misses=0,pend=0;const ph=pvpHit;pvpHit=function(id,d){hitAt=performance.now();ph(id,d)};
// botlar (faqat xona egasi): Moxriddinning o'ldirishlari va joni
const streak={},botHp={};const dt_=death;death=function(victim,killer){dt_(victim,killer);if(MODE!='tdm')return;const k=P[killer],v=P[victim];
 if(v&&v.name==NAME)streak[victim]=0;
 if(k&&k.bot&&k.name==NAME){if(v&&v.name==NAME)team(11,k.team);else{streak[killer]=(streak[killer]|0)+1;if(streak[killer]%3==0)team(10,k.team)}}};
let was=null,kills=0,said={},near0=1e9;
// Moxriddin sandiq ochdi: avval umid, keyin natija
window.mxBox=p=>{if(p.name!==NAME)return;team(18,p.team);const g=p.gun,n=g==9?19:SNIPER.includes(g)?28:0;if(n)setTimeout(()=>team(n,p.team),3500)};
// men yoki do'stim sandiqdan snayper / shotgun olsak
const gv=give;give=function(i){gv(i);if(MODE=='zm'){if(SNIPER.includes(i))team(31,myTeam);else if(i==1||i==2)team(32,myTeam)}};
const hd=heard;heard=function(who,i){hd(who,i);if(MODE=='zm'&&who=='Siz'&&i==0)team(29,myTeam)};
let mx=null,downAt=0,myDown=false,lost=false;
function zombie(){if(over){if(!lost){lost=true;say(24,6)}return}lost=false;
 if(me.hp<=0){if(!myDown){myDown=true;team(any(23,25,29),myTeam)}}else myDown=false;
 if(!isHost)return;const now=performance.now(),z=Object.values(Z);
 if(z.length>=14)team(any(21,30),myTeam);
 const p=Object.values(P).find(p=>p.bot&&p.name===NAME);if(!p){mx=null;return}
 const w=mx||{hp:p.hp,ammo:1};const near=z.filter(q=>Math.hypot(q.x-p.x,q.z-p.z)<2.5&&Math.abs((q.y||0)-(p.y||0))<1.5).length;
 const ammo=(p.mag|0)+(p.res|0);
 if(p.hp<=0){if(w.hp>0){downAt=now;team(16,p.team)}else if(downAt&&now-downAt>3500){downAt=0;team(22,p.team)}}
 else{downAt=0;if(near>=3)team(17,p.team);else if(p.hp<w.hp&&p.hp<45)team(16,p.team);else if(near&&Math.random()<.04)team(27,p.team);
  if(ammo<=0&&w.ammo>0)team(26,p.team);
  const real=[...(me.hp>0?[inv.some(x=>x&&x.id==9)]:[]),...Object.values(P).filter(o=>!o.bot&&o.hp>0).map(o=>+String(o.g.userData.key).split(',')[0]==9)];
  if(p.gun!=9&&real.length&&real.every(Boolean))team(20,p.team)}
 mx={hp:p.hp,ammo}}
setInterval(()=>{if(!on){was=null;return}listen();
 const now={k:me.k,dn:me.dn,hp:me.hp,mag:me.mag,rl:me.rl,gun:me.gun};const w=was||now;was=now;
 // o'qlash (zombi rejimida ham), ba'zi-bazida
 if(now.rl>0&&!(w.rl>0)&&me.hp>0&&Math.random()<.35)say(6,1,20);
 if(MODE!='tdm'){misses=0;if(MODE=='zm')zombie();return}
 const mine=score[myTeam]|0,other=score[1-myTeam]|0;
 if(mine+other==0){said={};kills=0;for(const k in streak)delete streak[k]}
 if(endT>0){if(!said.end){said.end=true;if(mine!=other)say((mine>other?2:4)+(Math.random()*2|0),6)}return}said.end=false;
 if(mine>=15&&other<15&&!said.s14){said.s14=true;say(14,5)}
 if(other>=15&&mine<15&&!said.s15){said.s15=true;say(15,5)}
 // 4 ta ketma-ket o'ldirish (men yoki jamoadosh odam)
 if(now.dn>w.dn){kills=0;misses=0}
 if(now.k>w.k){kills+=now.k-w.k;if(kills>=4){kills=0;team(9,myTeam)}}
 // snayper o'qi tegmadi
 if(SNIPER.includes(now.gun)&&now.gun==w.gun&&now.mag<w.mag&&!pend){const t=performance.now();pend=setTimeout(()=>{pend=0;if(hitAt>=t-250)misses=0;else if(++misses>=2){misses=0;team(7,myTeam)}},350)}
 if(isHost)for(const[id,p]of Object.entries(P))if(p.bot&&p.name==NAME){if(p.hp>0&&p.hp<35&&!(botHp[id]<35))team(1,p.team);botHp[id]=p.hp}
 if(me.hp<=0){near0=1e9;return}
 // ko'rinib turgan dushmanlar
 const eye={x:me.x,z:me.z,y:me.y||0},fx=-Math.sin(me.yaw),fz=-Math.cos(me.yaw);let near=1e9;
 for(const p of Object.values(P)){if(p.team===myTeam||!(p.hp>0))continue;const d=Math.hypot(p.x-me.x,p.z-me.z);if(d>55)continue;
  const gun=p.g&&p.g.userData.key?+p.g.userData.key.split(',')[0]:p.gun,front=((p.x-me.x)*fx+(p.z-me.z)*fz)/(d||1)>.7;
  if(!(d<14||front&&SNIPER.includes(gun))||!los(eye,{x:p.x,z:p.z,y:p.y||0}))continue;
  if(front&&SNIPER.includes(gun)&&PM().n!='Snayper')team(8,myTeam);near=Math.min(near,d)}
 // dushmanga yaqinlashayotganda o'q yoki jon kam bo'lsa
 if(near<13&&near<near0-.4){if(me.hp<35)team(13,myTeam);else if(me.rl<=0&&me.mag<=Math.ceil(G[me.gun][3]*.2))team(12,myTeam)}
 near0=near},250);
})();
