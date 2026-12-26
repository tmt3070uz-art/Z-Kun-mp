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
let old=get('tt_zmap')=='old';
const st=start;start=function(){if(isHost&&pick_=='zm'&&!old){MODE='zm';loadMap(id)}st();
 // yakka o'yin ham xona ochadi, do'st qo'shila olishi uchun
 if(isHost&&!peer&&window.netOn!==false&&window.Peer){lbStarted=true;conns=[];hostRoom(0)}};
const sec=mkEl('section',document.querySelector('#set .cols'));mkEl('h3',sec,'Zombi xaritasi');
const mb=mkEl('button',sec,'',()=>{old=!old;put('tt_zmap',old?'old':'new');paint()});
const paint=()=>mb.textContent=old?'Oxirgi bekat':'Omborxona';paint();
mkEl('small',sec,'Omborxona modeli: Arsen Ismailov, CC BY 4.0 (Sketchfab), soddalashtirilgan');
// ---- ikki bir xil qurol ----
give=function(i){store();const o=1-me.cur,c=inv[o]?me.cur:o;inv[c]={id:i,mag:G[i][3],res:G[i][4]};equip(c)};
// ---- do'stning sirpanishi ----
const an=anim;anim=function(p,dt){an(p,dt);if(p.cr===3&&p.B){const B=p.B;B[0].position.y=.45;B[1].rotation.set(-1.45,0,0);B[3].rotation.set(-1.15,0,0);B[2].rotation.set(.15,0,0);B[4].rotation.set(.7,0,0)}};
// ---- do'stga qo'shilish (sorov.js chaqiradi) ----
window.joinInfo=()=>{if(!on||!peer)return null;const pid=isHost?peer.id:hostC&&hostC.peer;return pid?{pid,code:me.code||'',mode:pick_,mn:modeName}:null};
window.joinFriend=j=>{if(on)return;const nk=$('nick');if(!nk.value.trim())nk.value='O‘yinchi';
 pick_=j.mode;if(j.code)window.FR.join({room:j.code,mode:j.mode,modeName:j.mn});else if(window.joinPub)window.joinPub(j.pid)};
// ---- lobbi chati ----
const F=window.FR,KEY='tt_msgs';let log={},cur=null;try{log=JSON.parse(get(KEY))||{}}catch(e){}
css(`#cht{position:fixed;inset:0;z-index:55;background:#000e;color:#fff;display:none;flex-direction:column;gap:6px;padding:10px;font:600 15px system-ui}
#cht>div{display:flex;gap:6px;flex-wrap:wrap}#cht .ms{flex:1;flex-direction:column;flex-wrap:nowrap;overflow:auto;min-height:0}
#cht button{border:0;border-radius:8px;padding:7px 12px;font:700 14px system-ui;background:#333;color:#fff}#cht button.on{background:#ffc921;color:#111}
#cht p{margin:0;align-self:flex-start;background:#2b3a36;border-radius:10px;padding:6px 10px;max-width:80%;overflow-wrap:anywhere}#cht p.me{align-self:flex-end;background:#3fae8e}
#cht input{flex:1;min-width:0;border:0;border-radius:8px;padding:8px;font-size:16px}`);
const box=mkEl('div',document.getElementById('menu'));box.id='cht';
const head=mkEl('div',box),list=mkEl('div',box);list.className='ms';const quick=mkEl('div',box),row=mkEl('div',box);
const inp=mkEl('input',row);inp.maxLength=200;inp.placeholder='Xabar yozing';
const friends=()=>{try{return JSON.parse(get('tt_fr'))||[]}catch(e){return[]}};
function draw(){const fs=friends();if(!fs.some(f=>f.id==cur))cur=fs[0]&&fs[0].id;head.textContent='';
 mkEl('button',head,'✕',()=>box.style.display='none');for(const f of fs)mkEl('button',head,f.name,()=>{cur=f.id;draw()}).className=f.id==cur?'on':'';
 if(!fs.length)mkEl('span',head,'Avval do‘st qo‘shing');list.textContent='';
 for(const m of log[cur]||[])mkEl('p',list,m.x).className=m.me?'me':'';list.scrollTop=1e9}
function store_(){put(KEY,JSON.stringify(log))}
function send(x){x=x.trim();if(!x||!cur)return;const a=log[cur]||(log[cur]=[]);a.push({i:Date.now(),x,me:1});store_();draw();
 // oxirgi 30 xabar brokerda saqlanadi: do'st keyin kirsa ham oladi
 if(window.MQ)window.MQ(cur,'m-'+F.id,a.filter(m=>m.me).slice(-30).map(m=>[m.i,m.x]))}
window.chatGot=(from,arr)=>{if(!Array.isArray(arr)||!friends().some(f=>f.id==from))return;const a=log[from]||(log[from]=[]);let n=0;
 for(const[i,x]of arr)if(!a.some(m=>!m.me&&m.i==i)){a.push({i:+i,x:String(x).slice(0,200)});n++}
 if(n){a.sort((p,q)=>p.i-q.i);store_();if(box.style.display=='flex')draw();else btn.textContent='💬 •'}};
for(const t of['Salom','Yaxshi','Raxmat','Ha','Yo‘q','Ok','Nima o‘ynaymiz?','Zombi','Arena','Snayper'])mkEl('button',quick,t,e=>send(e.target.textContent));
inp.onkeydown=e=>{if(e.key=='Enter'){send(inp.value);inp.value=''}};mkEl('button',row,'➤',()=>{send(inp.value);inp.value=''});
const btn=document.createElement('button');btn.textContent='💬';btn.onclick=()=>{box.style.display='flex';btn.textContent='💬';draw()};
const gear=[...document.querySelectorAll('#menu button')].find(b=>b.textContent.includes('⚙'));
if(gear){btn.className=gear.className;gear.before(btn)}else{btn.style.cssText='position:fixed;right:60px;top:8px;z-index:41;font-size:22px';document.getElementById('menu').appendChild(btn)}
})();
