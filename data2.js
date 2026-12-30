
(()=>{ // AI sherik "Ustoz": faqat shu qurilmada eshitiladi
const NAME='Moxriddin',pick=a=>a[Math.random()*a.length|0];
const L={
start:['Uyquni och, zombilar nonushtaga chiqdi!','Men Moxriddinman. Orqamda yur, akasi o‘rgatadi!','Kettik! Bugun kim kimni ko‘tararkan, ko‘ramiz.','Isinib ol, ukam, hozir shou boshlanadi.'],
die:['Yiqilish bo‘yicha senga medal berish kerak!','Turaver, yer sovuq, shamollab qolasan.','Telefonni teskari ushlab olmadingmi?','Chiroyli yiqilding, qayta ko‘rsat!','Ha-ha! Yerni tekshiryapsanmi?','O‘zi ko‘zing ochiqmi, lapashang?','Voy polvon-e, bir teginishga yotding.','Men hech narsa ko‘rmadim. Kuldim, xolos.'],
dieMany:['Ketingni yuvganmisan o‘zi bugun!','Sen raqibga ishlayapsanmi deyman?'],
kill:['Voy, o‘zing otdingmi yo telefoningmi?','Bo‘ladi-ku, qachon xohlasang!','Voy-bo‘, qo‘ling ochilib ketdi-ku!','O‘h-ho, tegdi-ku! Tasodifdir.','Zo‘r! Mendan o‘rganyapsan.','Ko‘zingni yumib otdingmi?'],
kill4:['Bizgayam qolsin kill!','Hoy ochofat, bittasini menga qoldir!'],
botKill:['Navbatdagisi kelsin, qabul ochiq!','Men otmadim, u o‘qimga o‘zi urildi.','Bittasi tayyor. Daftarga yozib qo‘y!','Mana bunday otiladi!','Uxlab yotibman desam ham uraman.'],
bot3:['Avtograf keyin, hozir bandman!','O‘rgan, ukaxon!','Uchta ketma-ket! Qarsak qani?'],
botDie:['Hisobmas, burnim qichib ketdi!','Men o‘lmadim, taktik uxlayapman.','Barmog‘im sirg‘alib ketdi!','Pin bo‘lyapti!','Bu men emas, internet aybdor!','Ataylab yotdim, dam olyapman.','Orqamni kim yopadi, a?!'],
low:['Qooch, oyog‘ingni qo‘lga ol!','Joning oz, qooch!','Qooch! Qahramonlik keyin!'],
sniper:['Snayper! Boshingni egib yur!'],
reload:['O‘qlayapman.','Bir daqiqa, o‘q solyapman.'],
bigReload:['O‘qlayapman, qarab tur!','Lentani almashtiryapman, meni qo‘riqla!'],
ammo:['O‘qim tugadi, pana qil!','Sandiq qayerda edi?','O‘qim tugadi, onasni emsin!'],
help:['Yordam ber, yordaaam!','Ko‘z oldim qorong‘ilashib ketyapti...','Tashlab ketma, qarzim bor edi-ku!'],
thanks:['O‘o‘o‘, rahmat!','Raximat, sensiz ham eplardim!','Keldingmi axir, choy ichib keldingmi?'],
coming:['Ho‘p!','Hozir, qisib tur!','Ketyapman, xo‘rir!','Yotaver, yetib boraman, erkatoy.'],
swarm:['Akasi, bular navbat degan narsani bilmaydi!','Orqaga qara, butun mahalla kelyapti!','Navbat bilan, hammangga o‘q yetadi!','Qoziqorinday ko‘payib ketishyapti-yu!','Bularning to‘yi bormi bugun?'],
touch:['Fuu, bla, cho‘milib tur!','Og‘zingni yuv avval, keyin yaqin kel!'],
open:['Sandiq ochyapman, chiqaqol pis-pis!','Qani, omad, bu safar pis-pis bo‘lsin!'],
ray:['Bu shaharda hech kimda pis-pis yo‘q, mendan tashqari!'],
win:['Chichib turib yutib qo‘yamiz','Raqiblar yig‘lab yubormasin tag‘in.'],
lose:['Eplab bo‘lmayapti!','Ular zo‘r emas, biz shunchaki saxiymiz.'],
tip:['Zombi ham sendan tezroq o‘ylayapti.','Shunaqa otsang, zombilar senga rahmat aytadi.','Raqiblar seni ko‘rib xursand bo‘lib ketyapti.','Qornim ochdi, zombilarda somsa yo‘qmi?','Zerikdim. Biror zombi hazil aytsa bo‘lardi.','Men aybdor emasman, qurol qiyshiq.','Sen yurishingni qara, pingvinga o‘xshaysan.','Agar yutqazsak, aybi senda. Kelishdikmi?','Bitta joyda qotma, haykal emassan.','Mening reytingim baland, shunchaki yashirib yuraman.']};
const sub=document.body.appendChild(document.createElement('div'));
sub.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);max-width:60%;z-index:30;background:#000a;color:#ffe9a8;padding:6px 12px;border-radius:10px;font:600 14px system-ui;display:none;pointer-events:none;text-align:center';
let hide_,last=0;
const hasBot=()=>on&&Object.values(P).some(p=>p.name==NAME&&(MODE!='tdm'||p.team==myTeam));
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null};
let botVoice=ls('tt_bv2')=='1';
function say(t,preview){if(!preview&&!hasBot())return;last=Date.now();
  sub.textContent=NAME+': '+t;clearTimeout(hide_);hide_=setTimeout(()=>sub.style.display='none',3500);
  if((!botVoice&&!preview)||!spkOn)return;
 if(VO[t])return play_(VO[t]);
 }
function tts(t){
 const S_=window.speechSynthesis;if(!S_)return;S_.cancel();const u=new SpeechSynthesisUtterance(t.replace(/[‘’ʻ']/g,'')),v=S_.getVoices(),
 f=v.find(x=>/^uz/i.test(x.lang))||v.find(x=>/^tr/i.test(x.lang));if(!f)return;u.lang=f.lang;u.voice=f;u.rate=1.05;u.pitch=.75;S_.speak(u)}
function offline(q){q=q.toLowerCase().replace(/[‘’ʻ'`]/g,'');
 const R=[[/salom|assalom/,'Vaalaykum assalom, shogird! Qani, o‘ynaymizmi?'],[/qanday|qanaqa|orgat|yordam/,pk(L.tip)],[/ot|moljal|teg/,'Mo‘ljalni bos, boshga qarat va qisqa-qisqa ot.'],
 [/oqla|oq tug|qurol/,'O‘qlashni panada qil. Magazin bo‘shasa, to‘pponchaga almashtirish tezroq.'],[/qayer|dushman/,'Tepadagi xabarlarga va otishma ovoziga qara, o‘sha tomonda.'],
 [/ahmoq|jinni|tentak|lapashang|yomon/,'O‘zingga qara! Hisobingni ko‘rib keyin gapir.'],[/rahmat/,'Arzimaydi. Endi yiqilmasang bo‘ldi.'],[/isming|kimsan/,'Men Moxriddinman, sening aqlli sheriging.']];
 const h=R.find(r=>r[0].test(q));return h?h[1]:pick(['Gapni qo‘y, oldingga qara!','Tushunmadim, shogird. Qisqaroq ayt.','Hozir jang payti, keyin suhbatlashamiz!'])}
const hist=[];
async function ask(q){hist.push({role:'user',content:q});let a;
 try{const c=new AbortController();setTimeout(()=>c.abort(),7000);
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:1000,
   system:'Sen mobil otishma o‘yinidagi Moxriddin ismli botsan, jamoadosh o‘yinchi sifatida jang qilayapsan. Faqat o‘zbekcha, 1-2 qisqa gap bilan gapir. O‘ynashni o‘rgat, do‘stona masxara qil; yengil so‘zlar (lapashang, kallavaram) mumkin, qo‘pol haqorat va uyatli so‘z yo‘q. O‘yin holati: jon '+me.hp+', o‘ldirgan '+me.k+', o‘lgan '+me.dn+'.',messages:hist.slice(-7).filter((m,i)=>i||m.role=='user')})});
  a=(await r.json()).content.map(x=>x.text||'').join('').trim()}catch(e){}
 a=a||offline(q);hist.push({role:'assistant',content:a});say(a)}
// gapirish oynasi
const el=(t,css,txt,p=document.body)=>{const e=p.appendChild(document.createElement(t));e.style.cssText=css;if(txt)e.textContent=txt;return e};
const BT='border:0;border-radius:18px;background:#000a;color:#fff;font:700 13px system-ui;padding:8px 12px';
const btn=el('button','position:fixed;left:58%;top:6px;z-index:30;display:none;'+BT,'🤖 Moxriddin',document.createElement('div'));
const box=el('div','position:fixed;left:50%;top:48px;transform:translateX(-50%);z-index:31;display:none;gap:6px');
const inp=el('input','width:44vw;border-radius:18px;border:0;padding:8px 12px;font:14px system-ui','',box);inp.placeholder='Moxriddinga yozing…';
const mic=el('button',BT,'🎤',box),go=el('button',BT,'➤',box);
const send=()=>{const q=inp.value.trim();inp.value='';box.style.display='none';if(q)ask(q)};
btn.onclick=()=>box.style.display=box.style.display=='none'?'flex':'none';go.onclick=send;
for(const ev of['keydown','keyup'])inp.addEventListener(ev,e=>{e.stopPropagation();if(ev=='keydown'&&e.key=='Enter')send()});
mic.onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return say('Bu yerda ovozingni eshitolmayapman, yozib yubor.');
 const r=new SR();r.lang='uz-UZ';mic.textContent='🔴';r.onresult=e=>{inp.value=e.results[0][0].transcript;send()};r.onerror=()=>say('Mikrofon ishlamadi, yozib yubor.');r.onend=()=>mic.textContent='🎤';r.start()};
// o'z ovozingiz: har gapni yozing yoki audio fayl tanlang
const VO={};let db;
try{const o=indexedDB.open('ustoz2',1);o.onupgradeneeded=()=>o.result.createObjectStore('v');o.onsuccess=()=>{db=o.result;db.transaction('v').objectStore('v').openCursor().onsuccess=e=>{const c=e.target.result;if(c){VO[c.key]=c.value;c.continue()}}}}catch(e){}
function keep(t,blob){const r=new FileReader();r.onload=()=>{VO[t]=r.result;try{db.transaction('v','readwrite').objectStore('v').put(r.result,t)}catch(e){}};r.readAsDataURL(blob)}
const pan=el('div','position:fixed;inset:8% 12%;z-index:40;display:none;overflow:auto;background:#111d;color:#fff;border-radius:14px;padding:12px;font:13px system-ui;touch-action:pan-y');
for(const ev of['pointerdown','touchstart','touchmove'])pan.addEventListener(ev,e=>e.stopPropagation());
const rb=el('button','position:fixed;left:70%;top:6px;z-index:30;'+BT,'🎙 Ovoz',document.createElement('div'));
rb.onclick=()=>{if(pan.style.display=='block'){pan.style.display='none';return}pan.style.display='block';pan.textContent='';
 el('button',BT,'✕ Yopish',pan).onclick=()=>pan.style.display='none';
 for(const[k,h]of[['key','ElevenLabs API kaliti'],['voice','Erkak ovozning Voice ID raqami']]){const i=el('input','display:block;width:90%;margin-top:8px;padding:8px','',pan);i.placeholder=h;i.type=k=='key'?'password':'text';i.style.textTransform='none';i.autocapitalize='off';i.spellcheck=false;i.value=cfg(k);i.oninput=()=>{try{localStorage.setItem('ustoz_'+k,i.value.trim())}catch(e){}}}
 const gen=el('button',BT+';margin-top:8px','⚡ Hamma gaplarni ElevenLabs ovozida yaratish',pan);
 gen.onclick=async()=>{if(!cfg('key')||!cfg('voice'))return gen.textContent='Avval kalit va Voice ID kiriting';gen.disabled=true;const all=Object.values(L).flat();
  try{for(let i=0;i<all.length;i++){gen.textContent=(i+1)+' / '+all.length;await make(all[i])}gen.textContent='✅ Tayyor';play_(VO[all[0]])}catch(e){gen.textContent=e.message||'Ulanib bo‘lmadi'}gen.disabled=false};
 const ex=el('button',BT+';margin-top:8px','📦 Ovozlarni faylga saqlash',pan);
 ex.onclick=()=>{const all=Object.values(L).flat(),o={};for(const t of all)if(VO[t])o[t]=VO[t];const n=Object.keys(o).length;
  if(!n)return ex.textContent='Hali ovoz yo‘q: avval ⚡ ni bosing';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='moxriddin_ovoz.json';document.body.appendChild(a);a.click();a.remove();ex.textContent='✅ '+n+' / '+all.length+' gap saqlandi'};
 for(const t of Object.values(L).flat()){const row=el('div','margin-top:10px','',pan);el('div','',(VO[t]?'✅ ':'')+t,row);
  const b=el('button',BT,'⏺ Yozish',row);let mr;
  b.onclick=async()=>{if(mr&&mr.state=='recording')return mr.stop();try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),parts=[];mr=new MediaRecorder(st);
   mr.ondataavailable=e=>parts.push(e.data);mr.onstop=()=>{st.getTracks().forEach(x=>x.stop());keep(t,new Blob(parts,{type:mr.mimeType}));b.textContent='✅ Qayta yozish'};mr.start();b.textContent='⏹ Tugatish'}catch(e){b.textContent='Mikrofon yo‘q, fayl tanlang'}};
  el('button',BT,'▶',row).onclick=()=>say(t,1);
  const f=el('input','display:block;margin-top:4px','',row);f.type='file';f.accept='audio/*';f.onchange=()=>f.files[0]&&keep(t,f.files[0])}};
// sozlama, bot soni, sandiq, yordam
{const s=el('button',BT+';margin:6px 0','',$('sndb').parentNode);$('set').querySelector('.bar').before(s);
 const paint_=()=>s.textContent='🤖 Bot ovozi: '+(botVoice?'yoqilgan':'o‘chirilgan');paint_();
 s.onclick=()=>{botVoice=!botVoice;ls('tt_bv2',botVoice?'1':'0');paint_();if(!botVoice){now_&&now_.pause();window.speechSynthesis&&speechSynthesis.cancel()}};
 window.zmBots=+ls('tt_zb')||0;const r=document.createElement('div');r.className='fr';const h=[...document.querySelectorAll('b')].find(b=>b.textContent=='Do‘stlar'),add=document.querySelector('#menu .fr');h?h.after(r):add&&add.parentNode.insertBefore(r,add);
 let n;const set=d=>{zmBots=Math.max(0,Math.min(4,zmBots+d));ls('tt_zb',zmBots);n.textContent='Bot: '+zmBots};
 const mk=(t,f)=>{const q=document.createElement('button');q.textContent=t;q.onclick=f;r.appendChild(q)};mk('-',()=>set(-1));n=document.createElement('span');r.appendChild(n);mk('+',()=>set(1));n.style.cssText='flex:1;overflow:visible;white-space:nowrap;text-align:center;font-weight:800';set(0)}
const pk=a=>pick(a.filter(t=>!(MODE=='zm'?/raqib|Ular zo/i:/zombi/i).test(t)));
const used=[],NOW_=['help','coming','open','ray','thanks'];
const fresh=a=>{const v=a.filter(t=>VO[t]),b=v.length?v:a,c=b.filter(t=>!used.includes(t)),t=pk(c.length?c:b);used.push(t);if(used.length>15)used.shift();return t};
const sayK=k=>{if(!NOW_.includes(k)&&Date.now()-last<9000)return;if((k=='reload'||k=='bigReload')&&Math.random()>.35)return;const t=fresh(L[k]);if(t)say(t)};
const heard1=heard;heard=function(who,i){heard1(who,i);const p=Object.values(P).find(p=>p.bot&&p.name==NAME);
 if(who=='Siz'&&i==0&&p&&p.hp>0){p.help=Date.now()+20000;setTimeout(()=>sayK('coming'),700)}};
let S0={},streak=0,bStreak=0,cool={};
const once=(k,c,gap=20000)=>{const t=Date.now();if(c&&t-last>3000&&t>(cool[k]||0)){cool[k]=t+gap;sayK(k)}};
let helpT=0;
setInterval(()=>{if(!on){S0={};return}const p=Object.values(P).find(p=>p.name==NAME&&(MODE!='tdm'||p.team==myTeam));if(!p)return;
 const z=MODE=='zm'?Object.values(Z):[],near_=z.filter(q=>Math.hypot(q.x-p.x,q.z-p.z)<1.6).length,o=S0;
 if(o.k!=null){
  if(me.dn>o.dn){streak=0;if(me.dn%3==0)sayK('dieMany')}
  if(me.k>o.k){streak+=me.k-o.k;if(streak>=4){streak=0;sayK('kill4')}}
  if(p.hp<=0&&o.hp>0){bStreak=0;sayK('botDie')}
  if((p.k|0)>o.bk){if(bStreak<2)once('botKill',true,8000);bStreak+=p.k-o.bk;if(bStreak>=3){bStreak=0;sayK('bot3')}}
  if(o.hp<=0&&p.hp>0&&p.hp<90){p.dead=undefined;sayK('thanks')}
  once(G[p.gun|0][3]>=100?'bigReload':'reload',p.rl>0,45000)}
 once('help',p.hp<=0,6000);once('touch',near_>0&&p.hp>0,25000);once('swarm',z.length>=12,40000);
 once('ammo',me.hp>0&&!me.mag&&!me.res);
 if(MODE=='tdm'){const d=score[myTeam]-score[1-myTeam];once('win',d>=5,60000);once('lose',d<=-5,60000);
  once('sniper',me.hp<o.mhp&&Object.values(P).some(q=>q.team!=myTeam&&q.hp>0&&Math.hypot(q.x-me.x,q.z-me.z)>22),25000)}
 if(isHost&&MODE=='zm'&&p.hp>0){
  const c=shops.filter(s=>s.cost==1200).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0];if(c&&!p.chest&&Date.now()>(p.next||0)&&Math.hypot(c.x-me.x,c.z-me.z)<60){p.chest=c;p.until=Date.now()+30000}
  if(p.chest&&Date.now()>p.until){p.chest=null;p.next=Date.now()+30000}
  if(p.chest&&Math.hypot(p.x-p.chest.x,p.z-p.chest.z)<2.6){const g=1+Math.random()*11|0;p.gun=g;p.mag=30;setGuns(p.g,g,-1);p.chest.open=1.5;p.chest=null;p.next=Date.now()+45000;
   sayK('open');if(g==9&&me.gun!=9)setTimeout(()=>sayK('ray'),3000)}
  if(me.hp<=0&&p.help>Date.now()){const d=Math.hypot(me.x-p.x,me.z-p.z);
   if(d>2){move(p,(me.x-p.x)/d*1.5,(me.z-p.z)/d*1.5);helpT=0}else if(++helpT>=4){helpT=0;p.help=0;me.hp=50}}}
 S0={k:me.k,dn:me.dn,hp:p.hp,bk:p.k|0,mhp:me.hp}},500);
let was=null,tipAt=0,now_;
const cfg=k=>{try{return localStorage.getItem('ustoz_'+k)||''}catch(e){return''}};
function play_(src){if(now_)now_.pause();now_=new Audio(src);now_.play().catch(()=>{})}
async function make(t){const r=await fetch('https://api.elevenlabs.io/v1/text-to-speech/'+encodeURIComponent(cfg('voice')),{method:'POST',headers:{'xi-api-key':cfg('key'),'Content-Type':'application/json'},body:JSON.stringify({text:t.replace(/[‘ʻ]/g,"'").replace(/’/g,"'"),model_id:'eleven_v3',language_code:'uz'})});
 if(!r.ok){let why='';try{const d=(await r.json()).detail;why=d.message||d.status||JSON.stringify(d)}catch(e){}throw Error('Xato '+r.status+': '+why)}const b=await r.blob();await new Promise(done=>{const f=new FileReader();f.onload=()=>{VO[t]=f.result;try{db.transaction('v','readwrite').objectStore('v').put(f.result,t)}catch(e){}done()};f.readAsDataURL(b)})}
setInterval(()=>{rb.style.display=on?'none':'';if(!on){btn.style.display=box.style.display='none';was=null;return}btn.style.display='';
 // o'z jamoamdagi bitta bot Ustoz bo'ladi
 if(isHost)for(const tm of MODE=='tdm'?[0,1]:[null]){const g=Object.values(P).filter(p=>p.bot&&(tm==null||p.team==tm));if(g[0]&&!g.some(p=>p.name==NAME))g[0].name=NAME}
 // AI bot o'zi ham o'yinchi: urilsa va dushman ursa gapiradi
 const ai=Object.values(P).find(p=>p.name==NAME&&(MODE!='tdm'||p.team==myTeam));
 
 const now={k:me.k,dn:me.dn,hp:me.hp,mag:me.mag},t=Date.now();
 if(!was){say(fresh(L.start));tipAt=t+20000}
 else{let ev=now.dn>was.dn?'die':now.k>was.k?'kill':now.hp>0&&now.hp<40&&was.hp>=40?'low':now.mag<=4&&was.mag>4?'ammo':null;
  if(ev&&t-last>9000)say(fresh(L[ev]));else if(t>tipAt&&t-last>15000){say(fresh(L.tip));tipAt=t+45000+Math.random()*25000}}
 was=now},500);
})();
