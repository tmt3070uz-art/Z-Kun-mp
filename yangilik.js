// Yaxta xaritasi, BuShaxar tug'ilish nuqtalari, Botqoqda zombi yo'l topishi va derazalar
(()=>{
// ---- Yaxta ----
const yId=PMAPS.push({n:'Yaxta',r:[-58.5,59.8,-13.5,14.1],runs:[],a:[-48.5,0],b:[48.5,0],m:[],col:[{p:YAXTA_COL}],climb:1})-1;
const mp=$('mp'),btn=mp.appendChild(document.createElement('button'));btn.dataset.v=yId;btn.textContent='Yaxta';
btn.onclick=()=>{for(const o of mp.children)o.classList.toggle('sel',o===btn);selMap=yId};
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;lm(i);if(i!==yId)return;
 // o'q to'sig'i: 8 m bo'laklarga bo'lingan ko'rinmas to'r (otishda faqat yaqin bo'laklar tekshiriladi)
 const s=atob(YAXTA_COL),v=new Int16Array(Uint8Array.from(s,c=>c.charCodeAt(0)).buffer),ch={};
 for(let k=0;k<v.length;k+=9){const c=Math.floor(v[k]/400)+','+Math.floor(v[k+2]/400);const a=ch[c]||(ch[c]=[]);for(let n=0;n<9;n++)a.push(v[k+n]/100)}
 const mat=new T.MeshBasicMaterial({side:2});
 for(const a of Object.values(ch)){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.visible=false;m.updateMatrixWorld();S.add(m);walls.push(m)}
 const p=spawnAt(0);START.x=me.x=p.x;START.z=me.z=p.z;me.y=p.y;VIS('yaxta.js?r=3','YAXTA_GZ');sea()};
// dengiz: takrorlanadigan to'lqin rasmi, sekin oqadi
function sea(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#14527e';g.fillRect(0,0,128,128);
 for(let i=0;i<150;i++){g.strokeStyle=['#1b6596','#0f4369','#2a7aa8'][i%3];g.lineWidth=2;const x=Math.random()*128,y=Math.random()*128,l=6+Math.random()*14;
  for(const ox of[-128,0,128]){g.beginPath();g.moveTo(x+ox,y);g.quadraticCurveTo(x+ox+l/2,y-4,x+ox+l,y);g.stroke()}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(100,100);
 const m=new T.Mesh(new T.PlaneGeometry(1400,1400),new T.MeshBasicMaterial({map:t,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.y=-3.1;
 m.onBeforeRender=()=>{t.offset.x=performance.now()*4e-5%1};S.add(m)}
// botlarning ko'rish tekshiruvi 0,25 s eslab qolinadi (qotishlarning oldini oladi)
const seenL=new Map();let cleared=0;const los0=los;los=(a,b)=>{if(!mapLoaded||mapI!==yId)return los0(a,b);
 const now=performance.now();if(now-cleared>250){seenL.clear();cleared=now}
 const k=[a.x,a.y||0,a.z,b.x,b.y||0,b.z].map(Math.round).join();let v=seenL.get(k);if(v===undefined)seenL.set(k,v=los0(a,b));return v};
const sa=spawnAt;spawnAt=t=>{if(!mapLoaded||mapI!==yId)return sa(t);const bx=t?48.5:-48.5;
 for(let i=0;i<80;i++){const x=bx+(Math.random()-.5)*5,z=(Math.random()-.5)*7,y=floorAt(x,z,.6);if(!blocked(x,z,y))return{x,z,y}}return{x:bx,z:0,y:0}};

// ---- Botqoq: yo'l to'ri ----
const bot=PMAPS.findIndex(m=>m.n=='Botqoq'),STEP=.5,DIR=[[1,0],[-1,0],[0,1],[0,-1]];
let N=[],id=new Map(),head=0,wins=[],dist=null,at=0;
const here=()=>mapLoaded&&mapI===bot&&MODE=='zm';
const key=(i,k,y)=>i+','+k+','+Math.round(y/1.5);
function node(i,k,y){const q=key(i,k,y);let n=id.get(q);if(n===undefined){n=N.length;id.set(q,n);N.push({i,k,x:i*STEP,z:k*STEP,y,e:[],r:[]})}return n}
function link(a,b,c,w){N[a].e.push({to:b,c,w});N[b].r.push({from:a,c})}
const hit=(x,y,z)=>phCell(x,z).some(t=>!t.f&&dist2(x,y,z,t)<.07);
function build(ms){const end=performance.now()+ms;
 while(head<N.length&&performance.now()<end){const a=head++,n=N[a];
  for(const[di,dk]of DIR){const x=n.x+di*STEP,z=n.z+dk*STEP;
   const y=floorAt(x,z,n.y);
   if(n.y-y<1.3&&!blocked(x,z,y)&&!blocked(x-di*STEP/2,z-dk*STEP/2,Math.max(y,n.y))){link(a,node(n.i+di,n.k+dk,y),1);continue}}}
 if(head>=N.length&&!linked){linked=true;wins.forEach((w,o)=>{link(w.a,w.b,6,o);link(w.b,w.a,6,o)})}
 return head>=N.length}
let geo,wood,linked=false;
// [x, tokcha balandligi, z, eni, bo'yi, devor normali x, z] — GLB devoridagi teshiklardan olingan
const WIN=[[10.8,1.05,-13.97,1.8,1.4,1,0],[10.8,4.7,-15.99,1.95,1.35,1,0],[-5.62,1.05,-20.4,1.8,1.4,0,1],[8.15,4.7,-20.4,1.65,1.35,0,1],[-12,4.7,-15.99,2.05,1.35,1,0],[-3.7,1.05,1.6,1.95,1.4,0,1],[-12.86,4.64,-8.4,1.15,1.45,0,1]];
function setup(){linked=false;for(const[x,y,z,wd,h,nx,nz]of WIN){const side=d=>{const i=Math.round((x+nx*d*.7)/STEP),k=Math.round((z+nz*d*.7)/STEP);return node(i,k,floorAt(i*STEP,k*STEP,y-.9))};
 const w={x,y:y-1,z,hp:4,t:0,a:side(-1),b:side(1)};wins.push(w);boards(w,y,wd,h,nx,nz)}}
function boards(w,sill,wd,h,nx,nz){geo=geo||new T.BoxGeometry(1,1,1);wood=wood||new T.MeshLambertMaterial({color:0x9a7448});
 const g=w.m=new T.Group();for(let k=0;k<4;k++){const b=new T.Mesh(geo,wood);b.scale.set(wd+.16,.17,.22);b.position.y=h*(k+.5)/4;b.rotation.z=(k%2?1:-1)*.05;g.add(b)}
 g.position.set(w.x,sill,w.z);g.rotation.y=Math.atan2(nx,nz);S.add(g)}
function show(o,hp){const w=wins[o];if(!w)return;w.hp=hp;w.m.children.forEach((b,k)=>b.visible=k<hp)}
function nearest(x,z,y){const i=Math.round(x/STEP),k=Math.round(z/STEP);
 for(let r=0;r<4;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)for(const h of[0,-1,1]){const n=id.get(i+a+','+(k+b)+','+(Math.round(y/1.5)+h));if(n!==undefined&&Math.abs(N[n].y-y)<1.4)return n}}
function flowZ(){at=performance.now();dist=new Int32Array(N.length).fill(1e9);const B=[[]];
 const put=(n,d)=>{if(d<dist[n]){dist[n]=d;(B[d]||(B[d]=[])).push(n)}};
 for(const p of[me,...Object.values(P)])if(p&&p.hp>0){const n=nearest(p.x,p.z,p.y||0);if(n!==undefined)put(n,0)}
 for(let d=0;d<B.length;d++)for(const n of B[d]||[])if(dist[n]===d)for(const e of N[n].r)put(e.from,d+e.c)}
const lm2=loadMap;loadMap=function(i){if(mapLoaded)return;lm2(i);if(i!==bot)return;
 N=[];id=new Map();head=0;wins=[];dist=null;const s=XD.bot.start,I=Math.round(s[0]/STEP),K=Math.round(s[1]/STEP);node(I,K,floorAt(I*STEP,K*STEP,.5));
 setup();for(const[px,py,pz]of COL.yellow){const i=Math.round(px/STEP),k=Math.round(pz/STEP);node(i,k,floorAt(i*STEP,k*STEP,py))}const tick=()=>{if(!build(10))setTimeout(tick,20)};tick()};
const nx=next;next=function(z,t){if(!here())return nx(z,t);
 if(z.v_){const v=z.v_;v.p=Math.min(1,(performance.now()-v.t)/700);z.x=v.x+(v.X-v.x)*v.p;z.z=v.z+(v.Z-v.z)*v.p;z.y=v.y+Math.sin(v.p*Math.PI)*.9;if(v.p>=1){z.y=v.y;z.v_=null}return[z.x,z.z]}
 if(!dist||performance.now()-at>500||dist.length!==N.length&&performance.now()-at>200)flowZ();
 const ty=t===me?me.y||0:t.y||0;if(Math.hypot(t.x-z.x,t.z-z.z)<1.2&&Math.abs(ty-(z.y||0))<1)return[t.x,t.z];
 const n=nearest(z.x,z.z,z.y||0);if(n===undefined||dist[n]>=1e9)return nx(z,t);
 let best=null,d=dist[n];for(const e of N[n].e)if(dist[e.to]+e.c<=d&&dist[e.to]<dist[n]){d=dist[e.to]+e.c;best=e}
 if(!best)return[t.x,t.z];const m=N[best.to];
 if(best.w!==undefined){const w=wins[best.w];
  if(w.hp>0){const now=performance.now();if(now-w.t>1000){w.t=now;show(best.w,w.hp-1);play('land',.8);conns.forEach(c=>c.send({t:'wb',o:best.w,hp:w.hp}))}return[z.x,z.z]}
  z.v_={x:z.x,z:z.z,X:m.x,Z:m.z,y:m.y,t:performance.now()};return[z.x,z.z]}
 // nuqtaga yetib qolmaslik uchun bir qadam oldinga qaraydi
 let f=null;for(const e of m.e)if(e.w===undefined&&dist[e.to]<dist[best.to]){f=N[e.to];break}
 return f&&Math.hypot(m.x-z.x,m.z-z.z)<.35?[f.x,f.z]:[m.x,m.z]};
// zombilar faqat yo'l bor joyda paydo bo'ladi
const sp=spawnPoint;spawnPoint=function(p){if(!here())return sp(p);if(!dist||performance.now()-at>500)flowZ();
 for(let i=0;i<300;i++){const n=Math.random()*N.length|0,d=dist[n];if(d>24&&d<90&&Math.abs(N[n].y-N[0].y)<.6)return{x:N[n].x,z:N[n].z,y:N[n].y}}return sp(p)};
// mehmon telefonlarda ham taxtalar sinadi
const seen=new WeakSet();setInterval(()=>{if(here()&&!isHost&&hostC&&!seen.has(hostC)){seen.add(hostC);hostC.on('data',m=>{if(m.t=='wb')show(m.o,m.hp)})}},1000);
})();
