// O'lim jangi: online umumiy xonalar va botlarni yoqish/o'chirish
(()=>{
const ROOMS=8,PUB=PRE+'pub',ls=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
window.netOn=ls('tt_net')!=='0';window.tdmBots=ls('tt_tb')==='0'?0:1;
const go=document.querySelector('#menu .L .go');if(!go)return;

// ---- botlar tugmasi ----
const bb=document.createElement('button');bb.style.cssText='width:100%;margin-bottom:4px';go.parentNode.prepend(bb);
const paint=()=>{bb.textContent='🤖 Botlar: '+(tdmBots?'YOQILGAN':'O‘CHIRILGAN');bb.style.display=pick_=='tdm'?'':'none'};
bb.onclick=()=>{tdmBots=tdmBots?0:1;try{localStorage.setItem('tt_tb',tdmBots)}catch(e){}paint()};
setInterval(paint,300);paint();

// ---- umumiy xonada jamoa: odami kam tomonga ----
let pub=false,busy=false;
const seat0=seat;seat=function(id,want){
  if(pub){const h=t=>(myTeam==t?1:0)+Object.entries(meta).filter(([i,m])=>i!=id&&m.team==t&&conns.some(c=>c.peer==i)).length;want=h(0)<=h(1)?0:1}
  return seat0(id,want)};

const note=document.body.appendChild(document.createElement('div'));
note.style.cssText='position:fixed;left:50%;top:40%;transform:translateX(-50%);z-index:30;background:#000c;color:#fff;padding:14px 22px;border-radius:8px;font:700 18px system-ui;display:none';
const say=t=>{note.textContent=t;note.style.display=t?'block':'none'};

function solo(){busy=false;say('');if(peer)peer.destroy();peer=null;hostC=null;conns=[];isHost=true;pub=false;start()}

// 1) ochiq xonalarni so'raydi  2) eng ko'p odamli, to'lmaganiga qo'shiladi  3) bo'lmasa o'zi ochadi
function search(tries){
  busy=true;say('O‘yin qidirilmoqda…');
  if(peer)peer.destroy();hostC=null;conns=[];pub=false;
  const p=peer=new Peer(),found={},free={},links=[];let done=false,timer=setTimeout(()=>finish(),6000);
  const check=()=>{if(Object.keys(found).length+Object.keys(free).length>=ROOMS)finish()};
  p.on('error',e=>{if(done)return;
    if(e.type=='peer-unavailable'){const m=String(e.message).match(/pub(\d+)/);if(m){free[m[1]]=1;check()}}
    else{done=true;clearTimeout(timer);say('Internet yo‘q: yakka o‘yin');setTimeout(solo,1200)}});
  p.on('open',()=>{for(let n=1;n<=ROOMS;n++){const c=p.connect(PUB+n,{reliable:true});links.push(c);
    c.on('open',()=>c.send({t:'q'}));
    c.on('data',d=>{if(d.t=='qr'&&!done){found[n]={c,n:d.n};check()}})}});
  function finish(){if(done)return;done=true;clearTimeout(timer);
    const best=Object.values(found).filter(r=>r.n<10).sort((a,b)=>b.n-a.n)[0];
    if(best){links.forEach(c=>c!=best.c&&c.close());return join(best.c,tries)}
    let n=Object.keys(free)[0];if(!n)for(let i=1;i<=ROOMS;i++)if(!found[i]){n=i;break}
    p.destroy();if(!n){say('Hamma xona to‘la: yakka o‘yin');return setTimeout(solo,1500)}
    host(n,tries)}
}
const retry=tries=>{if(tries<4)search(tries+1);else solo()};

function join(c,tries){
  isHost=false;hostC=c;me.code='';keepAlive();say('O‘yinga qo‘shilmoqda…');let in_=false;
  const timer=setTimeout(()=>{if(!in_){c.close();retry(tries)}},8000);
  c.on('data',d=>{
    if(d.t=='go'){if(!in_){in_=true;busy=false;clearTimeout(timer);say('');start()}return}
    if(d.t=='full'){clearTimeout(timer);retry(tries);return}
    if(d.t!='qr'&&in_)onClientData(d)});
  c.on('close',()=>{if(!in_||hostC!==c)return;say('Xona egasi chiqib ketdi…');setTimeout(()=>location.reload(),2500)});
  c.send({t:'lb',name:myName,team:myTeam});
}

function host(n,tries){
  const p=peer=new Peer(PUB+n);keepAlive();
  p.on('error',e=>{if(e.type=='unavailable-id'){p.destroy();retry(tries)}else if(!p.open&&busy)solo()});
  p.on('open',()=>{if(!busy)return;busy=false;say('');isHost=true;pub=true;lbStarted=true;me.code='';myTeam=Math.random()*2|0;start()});
  p.on('connection',c=>{
    c.on('data',d=>{
      // sahifasi yopiq (to'xtab turgan) xonaga hech kim qo'shilmaydi
      if(d.t=='q'){c.send({t:'qr',n:document.hidden?10:1+conns.length});return}
      if(d.t=='lb'){if(!conns.includes(c)){if(conns.length>=9){c.send({t:'full'});return}conns.push(c)}LB[c.peer]={name:d.name,team:d.team};c.send({t:'go'});return}
      if(conns.includes(c))onHostData(c,d)});
    c.on('close',()=>{if(!conns.includes(c))return;conns=conns.filter(x=>x!=c);delete LB[c.peer];
      if(P[c.peer]){S.remove(P[c.peer].g);delete P[c.peer]}
      const m=meta[c.peer];delete meta[c.peer];counted.delete(c.peer);
      if(m&&tdmBots&&MODE=='tdm')addBot(m.team)})});
}

window.joinPub=pid=>{if(busy)return;busy=true;audio();if(peer)peer.destroy();hostC=null;conns=[];const p=peer=new Peer();p.on('error',()=>{busy=false;say('')});p.on('open',()=>join(p.connect(pid,{reliable:true}),4))};
const click=go.onclick;
go.onclick=e=>{
  if(busy)return;
  if(pick_=='tdm'&&netOn&&window.Peer&&!(peer&&conns.length)&&go.dataset.h){
    const nk=$('nick');if(!nk.value.trim())nk.value='O‘yinchi';
    if(!named())return;audio();try{document.documentElement.requestFullscreen().catch(()=>{})}catch(x){}
    search(0);return}
  click.call(go,e)};
})();
