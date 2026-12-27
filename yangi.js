// Omborxona (zombi), ikki bir xil qurol, sirpanish ko'rinishi, do'stga qo'shilish, chat
// "Abandoned Warehouse" modeli: Arsen Ismailov, CC BY 4.0 (soddalashtirilgan)
// https://sketchfab.com/3d-models/abandoned-warehouse-698a34300af34095ac6593f348585daa
(()=>{
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const css=t=>document.head.appendChild(document.createElement('style')).textContent=t;
const mkEl=(tag,parent,text,fn)=>{const e=parent.appendChild(document.createElement(tag));if(text)e.textContent=text;if(fn)e.onclick=fn;return e};
// ---- Omborxona ----
const O=window.OMBOR,bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const id=PMAPS.push({n:'Omborxona',r:O.r,runs:[],m:[],a:O.start,b:O.start,zm:true,omb:true})-1;
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;const keep=[...shops];lm(i);if(i!==id)return;
 // to'siqlar: fizika va zombi yo'li uchun
 const col=new T.Group();
 for(const[a,b,z]of O.rows){const s=[a,b,z,z+.5];solids.push(s);
  for(let x=Math.floor(a/10);x<=Math.floor(b/10);x++)for(let q=Math.floor(z/10);q<=Math.floor((z+.5)/10);q++)(hash[x+','+q]||(hash[x+','+q]=[])).push(s);
  for(let x=a;x<b;x+=.5)grid[Math.floor(z+300)*W+Math.floor(x+350)]=1;
  const m=new T.Mesh(new T.BoxGeometry(b-a,2.4,.5));m.position.set((a+b)/2,1.2,z+.25);m.visible=false;col.add(m);walls.push(m)}
 S.add(col);col.updateMatrixWorld(true);
 for(const d of O.m){const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.p).buffer),v=>v/100),3));
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(bytes(d.u).buffer),2));g.computeVertexNormals();
  const mat=new T.MeshLambertMaterial({color:new T.Color(...d.c.slice(0,3)).convertLinearToSRGB(),side:2,transparent:d.a=='BLEND',opacity:d.c[3],alphaTest:d.a=='MASK'?.5:0});
  if(d.t){const im=new Image(),t=new T.Texture(im);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;im.onload=()=>t.needsUpdate=true;im.src=d.t;mat.map=t}
  S.add(new T.Mesh(g,mat))}
 shops.length=0;keep.slice(0,O.shops.length).forEach((s,n)=>{const[x,z]=O.shops[n];s.ox??=s.x;s.oz??=s.z;s.x=x;s.z=z;s.g.position.set(x,0,z);s.g.visible=s.beam.visible=true;s.beam.position.set(x-s.ox,s.beam.position.y,z-s.oz);S.add(s.g,s.beam);shops.push(s)});
 START.x=O.start[0];START.z=O.start[1];me.x=START.x;me.z=START.z};
const sp=spawnPoint;spawnPoint=function(p){if(!mapLoaded||!PM().omb)return sp(p);
 for(let i=0;i<40;i++){const[x,z]=O.free[Math.random()*O.free.length|0];if(Math.hypot(x-p.x,z-p.z)>10)return{x,z}}
 const[x,z]=O.free[0];return{x,z}};
const old=false;
const st=start;start=function(){if(isHost&&pick_=='zm'&&!old){MODE='zm';loadMap(id)}st();
 // yakka o'yin ham xona ochadi, do'st qo'shila olishi uchun
 if(isHost&&!peer&&window.netOn!==false&&window.Peer){lbStarted=true;conns=[];hostRoom(0)}};
// ---- ikki bir xil qurol ----
give=function(i){store();const o=1-me.cur,c=inv[o]?me.cur:o;inv[c]={id:i,mag:G[i][3],res:G[i][4]};equip(c)};
// ---- do'stning sirpanishi ----
const an=anim;anim=function(p,dt){an(p,dt);if(p.cr===3&&p.B){const B=p.B;B[0].position.y=.45;B[1].rotation.set(-1.45,0,0);B[3].rotation.set(-1.15,0,0);B[2].rotation.set(.15,0,0);B[4].rotation.set(.7,0,0)}};
// ---- do'stga qo'shilish (sorov.js chaqiradi) ----
window.joinInfo=()=>{if(!on||!peer)return null;const pid=isHost?peer.id:hostC&&hostC.peer;return pid?{pid,code:me.code||'',mode:pick_,mn:modeName}:null};
window.joinFriend=j=>{if(on)return;const nk=$('nick');if(!nk.value.trim())nk.value='O‘yinchi';
 pick_=j.mode;if(j.code)window.FR.join({room:j.code,mode:j.mode,modeName:j.mn});else if(window.joinPub)window.joinPub(j.pid)};
// ---- Raygun faqat zombi rejimida ----
if(myGun==9)myGun=4;const rb=$('wl').children[9];if(rb)rb.style.display='none';
// ---- botlar: faqat oldidagi 120° ni ko'radi, harakatdagiga kam tegadi ----
window.inView=(p,q)=>{const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||1;return(-Math.sin(p.yaw)*dx-Math.cos(p.yaw)*dz)/d>.5};
window.moveFactor=q=>(q===me&&jy0)?.15:(q.spd||0)>1?.25:1;
// ---- tezlik va boshqalarning qadam tovushi (1 m da baland, 5 m gacha) ----
const speed=(q,x,z,dt)=>{const d=q.lx===undefined?0:Math.hypot(x-q.lx,z-q.lz);q.lx=x;q.lz=z;if(d>2)return 0;q.spd=(q.spd||0)*.85+(d/dt)*.15;return d};
const stp=step;step=function(dt){stp(dt);if(!on||!(dt>0))return;speed(me,me.x,me.z,dt);
 for(const p of Object.values(P)){const g=p.g.position,d=speed(p,g.x,g.z,dt);
  if(!(p.hp>0)||(p.spd||0)<1){p.walked=1;continue}
  p.walked=(p.walked||0)+d;if(p.walked<1.5)continue;p.walked=0;
  const r=Math.hypot(g.x-me.x,g.z-me.z);if(r<=5&&Math.abs(g.y-(me.y||0))<3)play('st'+(Math.random()*4|0),r<=1?1.6:1.6-(r-1)*.3)}};
// ---- lobbi chati ----
const F=window.FR,KEY='tt_msgs';let log={},cur=null;try{log=JSON.parse(get(KEY))||{}}catch(e){}
css(`#cht{position:fixed;inset:0;z-index:55;background:#000d;color:#fff;display:none;grid-template-columns:minmax(90px,17%) 1fr minmax(170px,31%);grid-template-rows:minmax(0,1fr) 42px;grid-template-areas:"fr ms qk" "fr in qk";gap:8px;padding:8px max(10px,env(safe-area-inset-right,0px)) 8px max(10px,env(safe-area-inset-left,0px));font:600 15px system-ui}
#cht .fl{grid-area:fr;display:flex;flex-direction:column;gap:6px;overflow:auto}
#cht .ms{grid-area:ms;display:flex;flex-direction:column;gap:6px;overflow:auto;background:#ffffff26;padding:10px}
#cht .qk{grid-area:qk;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;justify-content:center;overflow:auto;padding-top:46px}
#cht .in{grid-area:in;display:flex}
#menu #cht button{width:auto!important;height:auto!important;min-height:0!important;flex:none!important;margin:0!important;border:0;border-radius:3px;padding:9px 12px;font:700 14px system-ui;background:#333!important;color:#fff!important}
#menu #cht .fl button.on{background:#ffc921!important;color:#111!important}
#menu #cht>.cx{position:absolute;top:8px;right:max(10px,env(safe-area-inset-right,0px));font-size:18px}
#cht p{margin:0;align-self:flex-start;max-width:75%;overflow-wrap:anywhere}#cht p.me{align-self:flex-end}
#menu #cht input{flex:1;min-width:0;width:auto;margin:0;border:0;border-radius:0;padding:0 8px;font-size:16px;background:#fff;color:#111;text-align:center}
#menu #cht .in button{padding:0 28px!important;border-radius:0}
#iv button{font-size:0!important;width:52px;height:48px;border:0!important;margin:3px;background:url(data:image/png;base64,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) center/70% no-repeat #fff!important}
#iv button:nth-of-type(2){background-image:url(data:image/png;base64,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)!important}`);
const box=mkEl('div',document.getElementById('menu'));box.id='cht';
const head=mkEl('div',box),list=mkEl('div',box),quick=mkEl('div',box),row=mkEl('div',box);head.className='fl';list.className='ms';quick.className='qk';row.className='in';
mkEl('button',box,'✕',()=>box.style.display='none').className='cx';
const inp=mkEl('input',row);inp.maxLength=200;inp.placeholder='Xabar yozing';
const friends=()=>{try{return JSON.parse(get('tt_fr'))||[]}catch(e){return[]}};
function draw(){const fs=friends();if(!fs.some(f=>f.id==cur))cur=fs[0]&&fs[0].id;head.textContent='';
 for(const f of fs)mkEl('button',head,f.name,()=>{cur=f.id;draw()}).className=f.id==cur?'on':'';
 if(!fs.length)mkEl('span',head,'Avval do‘st qo‘shing');list.textContent='';
 for(const m of log[cur]||[])mkEl('p',list,m.x).className=m.me?'me':'';list.scrollTop=1e9}
function store_(){put(KEY,JSON.stringify(log))}
function send(x){x=x.trim();if(!x||!cur)return;const a=log[cur]||(log[cur]=[]);a.push({i:Date.now(),x,me:1});store_();draw();
 // oxirgi 30 xabar brokerda saqlanadi: do'st keyin kirsa ham oladi
 if(window.MQ)window.MQ(cur,'m-'+F.id,a.filter(m=>m.me).slice(-30).map(m=>[m.i,m.x]))}
window.chatGot=(from,arr)=>{if(!Array.isArray(arr)||!friends().some(f=>f.id==from))return;const a=log[from]||(log[from]=[]);let n=0;
 for(const[i,x]of arr)if(!a.some(m=>!m.me&&m.i==i)){a.push({i:+i,x:String(x).slice(0,200)});n++}
 if(n){a.sort((p,q)=>p.i-q.i);store_();if(box.style.display=='grid')draw();else btn.textContent='💬 •'}};
for(const t of['Salom','Yaxshi','Raxmat','Ha','Yo‘q','Ok','Nima o‘ynaymiz?','Zombi','Arena','Snayper'])mkEl('button',quick,t,e=>send(e.target.textContent));
inp.onkeydown=e=>{if(e.key=='Enter'){send(inp.value);inp.value=''}};mkEl('button',row,'➤',()=>{send(inp.value);inp.value=''});
const btn=document.createElement('button');btn.textContent='💬';btn.onclick=()=>{box.style.display='grid';btn.textContent='💬';draw()};
const gear=[...document.querySelectorAll('#menu button')].find(b=>b.textContent.includes('⚙'));
if(gear){btn.className=gear.className;gear.before(btn)}else{btn.style.cssText='position:fixed;right:60px;top:8px;z-index:41;font-size:22px';document.getElementById('menu').appendChild(btn)}
})();
