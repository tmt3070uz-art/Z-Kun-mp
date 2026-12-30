// Yaxta xaritasi, BuShaxar tug'ilish nuqtalari, Botqoqda zombi yo'l topishi va derazalar
(()=>{
// ---- Yaxta ----
const yId=PMAPS.push({n:'Yaxta',r:[-70,70,-24,24],runs:[],a:[-48.5,0],b:[48.5,0],m:[],col:[{p:YAXTA_COL}],climb:1})-1;
const mp=$('mp'),btn=mp.appendChild(document.createElement('button'));btn.dataset.v=yId;btn.textContent='Yaxta';
btn.onclick=()=>{for(const o of mp.children)o.classList.toggle('sel',o===btn);selMap=yId};
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;lm(i);if(i!==yId)return;
 // o'q to'sig'i: 8 m bo'laklarga bo'lingan ko'rinmas to'r (otishda faqat yaqin bo'laklar tekshiriladi)
 const s=atob(YAXTA_COL),v=new Int16Array(Uint8Array.from(s,c=>c.charCodeAt(0)).buffer),ch={};
 for(let k=0;k<v.length;k+=9){const c=Math.floor(v[k]/400)+','+Math.floor(v[k+2]/400);const a=ch[c]||(ch[c]=[]);for(let n=0;n<9;n++)a.push(v[k+n]/100)}
 const mat=new T.MeshBasicMaterial({side:2,visible:false});
 for(const a of Object.values(ch)){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.visible=false;m.updateMatrixWorld();S.add(m);walls.push(m)}
 ground.visible=false;findSpawns();const p=spawnAt(0);START.x=me.x=p.x;START.z=me.z=p.z;me.y=p.y;VIS('yaxta.js?r=4','YAXTA_GZ');sea()};
// dengiz: takrorlanadigan to'lqin rasmi, sekin oqadi
function sea(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#14527e';g.fillRect(0,0,128,128);
 for(let i=0;i<150;i++){g.strokeStyle=['#1b6596','#0f4369','#2a7aa8'][i%3];g.lineWidth=2;const x=Math.random()*128,y=Math.random()*128,l=6+Math.random()*14;
  for(const ox of[-128,0,128]){g.beginPath();g.moveTo(x+ox,y);g.quadraticCurveTo(x+ox+l/2,y-4,x+ox+l,y);g.stroke()}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(100,100);
 const m=new T.Mesh(new T.PlaneGeometry(1400,1400),new T.MeshBasicMaterial({map:t,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.y=-2.9;
 m.onBeforeRender=()=>{t.offset.x=performance.now()*4e-5%1};S.add(m)}
// botlarning ko'rish tekshiruvi 0,25 s eslab qolinadi (qotishlarning oldini oladi)
const seenL=new Map();let cleared=0;const los0=los;los=(a,b)=>{if(!mapLoaded)return los0(a,b);
 const now=performance.now();if(now-cleared>250){seenL.clear();cleared=now}
 const k=[a.x,a.y||0,a.z,b.x,b.y||0,b.z].map(Math.round).join();let v=seenL.get(k);if(v===undefined)seenL.set(k,v=los0(a,b));return v};
// paluba ustidami? (ostida pol uchburchagi bormi)
function deck1(x,z){return phCell(x,z).some(t=>{if(!t.f)return false;const d=(t[5]-t[8])*(t[0]-t[6])+(t[6]-t[3])*(t[2]-t[8]);if(!d)return false;
 const a=((t[5]-t[8])*(x-t[6])+(t[6]-t[3])*(z-t[8]))/d,b=((t[8]-t[2])*(x-t[6])+(t[0]-t[6])*(z-t[8]))/d,c=1-a-b;return a>-.01&&b>-.01&&c>-.01&&a*t[1]+b*t[4]+c*t[7]>-.6})}
const onDeck=(x,z)=>deck1(x,z)||deck1(x+.25,z)||deck1(x-.25,z)||deck1(x,z+.25)||deck1(x,z-.25);
const onY=()=>mapLoaded&&mapI===yId;
// tug'ilish joylari: asosiy palubaning eng katta bog'langan qismidan, atrofi ochiq nuqtalar
let SPW=[[],[]];
function findSpawns(){const seen=new Set();let best=[];
 for(let sx=-80;sx<=80;sx+=10)for(const sz of[-12,-6,0,6,12]){const sy=floorAt(sx*.5,sz*.5,.3);if(seen.has(sx+','+sz)||!onDeck(sx*.5,sz*.5)||blocked(sx*.5,sz*.5,sy))continue;
  const comp=[],q=[[sx,sz,sy]];seen.add(sx+','+sz);
  while(q.length){const[i,k,h]=q.pop();comp.push([i*.5,k*.5,h]);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const I=i+a,K=k+b,key=I+','+K;if(seen.has(key))continue;const x=I*.5,z=K*.5;if(!onDeck(x,z))continue;const v=floorAt(x,z,h);if(h-v>.7||blocked(x,z,v))continue;seen.add(key);q.push([I,K,v])}}
  if(comp.length>best.length)best=comp}
 const open=([x,z,h])=>h<.7&&[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].every(([a,b])=>onDeck(x+a*1.2,z+b*1.2)&&!blocked(x+a*1.2,z+b*1.2,h)&&!blocked(x+a*.6,z+b*.6,h));
 const L=best.filter(open);SPW=[L.filter(p=>p[0]>-42&&p[0]<-33),L.filter(p=>p[0]>35&&p[0]<44)]}
const sa=spawnAt;spawnAt=t=>{if(!onY())return sa(t);const L=SPW[t?1:0];if(!L.length)return{x:0,z:0,y:0};const[x,z,y]=L[Math.random()*L.length|0];return{x,z,y}};
// botlar suv ustidan yurmaydi
const wk=walk;walk=function(ax,az,y,bx,bz){if(onY()&&!onDeck(bx,bz))return null;return wk(ax,az,y,bx,bz)};
// suvga tushgan o'yinchi cho'kadi va 2 soniyada o'ladi
let wet=null;const st1=step;step=function(dt){st1(dt);if(!onY()||me.hp<=0){if(me.hp>0)wet=null;return}
 if(!wet){if((me.y||0)>.3||onDeck(me.x,me.z))return;wet={x:me.x,z:me.z,t:0};play('land',1)}
 wet.t+=dt;me.x=wet.x;me.z=wet.z;me.y=Math.max(-3.4,-wet.t*7);C.position.set(me.x,me.y+1.6,me.z);
 if(wet.t>=2){wet=null;me.hp=0;me.dn++;firing=false;deadT=4;const m=myName+' suvga cho‘kdi';feed(m);if(isHost)conns.forEach(c=>c.send({t:'kf',m}));else if(hostC)hostC.send({t:'drown',m})}};
// xona egasi mehmonning cho'kkanini hammaga e'lon qiladi
const heardW=new WeakSet();setInterval(()=>{if(onY()&&isHost)for(const c of conns)if(!heardW.has(c)){heardW.add(c);c.on('data',d=>{if(d.t=='drown'){feed(d.m);conns.forEach(o=>o!==c&&o.send({t:'kf',m:d.m}))}})}},1000);

// ---- Botqoq: yo'l to'ri ----
// xarita sozlamalari; boshqa fayllar o'z xaritasini ZNAV ga qo'shadi
window.ZNAV={Botqoq:{start:XD.bot.start,seeds:COL.yellow.map(([x,y,z])=>[x,y,z]),
 win:[[10.8,1.05,-13.97,1.8,1.4,1,0],[10.8,4.7,-15.99,1.95,1.35,1,0],[-5.62,1.05,-20.4,1.8,1.4,0,1],[8.15,4.7,-20.4,1.65,1.35,0,1],[-12,4.7,-15.99,2.05,1.35,1,0],[-3.7,1.05,1.6,1.95,1.4,0,1],[-12.86,4.64,-8.4,1.15,1.45,0,1]],
 doors:[[0.25,0.1,-12.31,2.85,1.0,0.0,0],[0.25,0.1,-6.53,1.9,1.0,0.0,0],[3.16,0.1,-8.75,2.45,-0.0,1.0,0],[-5.54,3.75,-8.75,3.95,-0.0,1.0,0],[10.95,0.1,-19.29,1.75,1.0,0.0,0],[-12.05,0.1,-18.14,1.95,1.0,0.0,0],[-9.87,0.1,1.75,2.0,-0.0,1.0,0],[-5.7,3.75,1.75,2.75,-0.0,1.0,0],[5.85,0.1,-17.35,2.35,-0.0,1.0,0],[-23.6,0.1,32.47,2.35,-0.71,0.71,0],[-38.88,0.1,-33.97,2.4,0.36,0.93,0],[39.94,0.1,-37.92,1.35,-0.59,0.81,0],[38.62,0.1,-38.87,1.3,-0.59,0.81,0],[26.37,0.1,32.96,2.75,0.74,0.67,0],[6.65,0.1,-51.45,3.35,-0.0,1.0,0],[9.38,0.1,-14.85,2.5,-0.0,1.0,0],[-42.52,0.1,-44.05,3.3,-0.0,1.0,0],[42.08,0.1,-43.65,1.6,-0.59,0.81,0],[11.15,0.1,-2.75,3.3,1.0,0.0,0],[1.85,0.1,3.0,1.7,-1.0,0.0,1],[17.1,0.1,-14.75,1.7,-1.0,0.0,1],[-17.54,0.1,30.37,1.7,-0.77,0.64,1],[4.1,0.1,-18.75,1.7,-1.0,0.0,1]],
 deck:[[[-3.92,3.72,-42.1],[-2.52,3.72,-40.97],[-2.49,3.72,-40.12],[-2.5,3.72,-38.7],[-4.2,3.7,-37.92],[-4.2,3.64,-36.89],[-4.2,3.58,-35.87],[-4.2,3.53,-34.78],[-4.2,3.5,-33.76],[-4.2,3.47,-32.74],[-4.2,3.45,-31.71],[-4.2,3.44,-30.69],[-4.2,3.44,-29.67],[-4.26,3.45,-28.72],[-4.21,3.47,-27.79],[-4.2,3.51,-26.77],[-4.23,3.55,-25.71],[-4.2,3.59,-24.66],[-4.23,3.65,-23.62],[-4.24,3.72,-22.59],[-3.88,3.73,-22.12]],[[-14.03,3.72,-10.5],[-15.06,3.62,-10.5],[-16.09,3.53,-10.53],[-17.13,3.46,-10.5],[-18.19,3.4,-10.53],[-19.26,3.36,-10.5],[-20.29,3.34,-10.5],[-21.31,3.34,-10.5],[-22.26,3.36,-10.56],[-23.24,3.4,-10.53],[-24.32,3.45,-10.53],[-25.2,3.5,-10.47],[-26.19,3.59,-10.47],[-27.23,3.68,-10.5],[-28.0,3.72,-10.5],[-29.31,3.72,-10.52],[-30.08,3.72,-10.48],[-31.4,3.72,-10.5]]]}};
const cfg=()=>ZNAV[PMAPS[mapI]?.n],STEP=.5,DIR=[[1,0],[-1,0],[0,1],[0,-1]];
let N=[],id=new Map(),head=0,wins=[],dist=null,at=0;
const here=()=>mapLoaded&&MODE=='zm'&&!!cfg();
const key=(i,k,y)=>i+','+k+','+Math.round(y/1.5);
function node(i,k,y){const q=key(i,k,y);let n=id.get(q);if(n===undefined){n=N.length;id.set(q,n);N.push({i,k,x:i*STEP,z:k*STEP,y,e:[],r:[]})}return n}
function link(a,b,c,w){const d=doorOf(N[a],N[b]);N[a].e.push({to:b,c,w,d});N[b].r.push({from:a,c,d})}
// ---- pulga ochiladigan eshik va zina to'siqlari (500) ----
let doors=[];
// eshik tekisligiga nisbatan: u — eni bo'ylab, v — normal bo'ylab
const uv=(d,x,z)=>[(x-d.x)*-d.nz+(z-d.z)*d.nx,(x-d.x)*d.nx+(z-d.z)*d.nz];
function doorOf(a,b){for(let k=0;k<doors.length;k++){const d=doors[k];if(Math.abs(a.y-d.y)>1.5)continue;const p=uv(d,a.x,a.z),q=uv(d,b.x,b.z);if(p[1]*q[1]<=0&&p[1]!==q[1]&&Math.abs(p[0])<d.w/2+.2&&Math.abs(q[0])<d.w/2+.2)return k}}
// zombilar yopiq eshikni faqat boshqa yo'l umuman bo'lmasa kesib o'tadi
const cost=e=>e.c+(e.d!==undefined&&!doors[e.d].open?4000:0);
let sign;function label(){if(!sign){const c=document.createElement('canvas');c.width=256;c.height=96;const g=c.getContext('2d');g.fillStyle='#1c1410';g.fillRect(0,0,256,96);g.fillStyle='#ffd45a';g.font='bold 56px sans-serif';g.textAlign='center';g.fillText('🔒 500',128,68);sign=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:2})}return sign}
function makeDoors(){const geo2=new T.BoxGeometry(1,1,1),iron=new T.MeshLambertMaterial({color:0x6e3b24}),hit=new T.MeshBasicMaterial({side:2,visible:false});
 doors=cfg().doors.map(([x,fy,z,w,nx,nz,kind],k)=>{const h=kind?1.6:2.3,g=new T.Group(),yaw=Math.atan2(nx,nz);
  const bar=(bw,bh,px,py,rz)=>{const m=new T.Mesh(geo2,iron);m.scale.set(bw,bh,.14);m.position.set(px,py,0);m.rotation.z=rz;g.add(m)};
  for(let i=0;i<4;i++)bar(w,.16,0,.3+i*(h-.45)/3,0);for(let i=0;i<=2;i++)bar(.14,h,(i-1)*(w/2-.08),h/2,0);bar(Math.hypot(w,h-.4),.14,0,h/2,Math.atan2(h-.4,w));
  for(const s of[-.09,.09]){const p=new T.Mesh(new T.PlaneGeometry(.8,.3),label());p.position.set(0,h*.62,s);g.add(p)}
  g.position.set(x,fy,z);g.rotation.y=yaw;S.add(g);
  // o'q to'sig'i
  const wall=new T.Mesh(new T.PlaneGeometry(w,h),hit);wall.position.set(x,fy+h/2,z);wall.rotation.y=yaw;wall.visible=false;wall.updateMatrixWorld();walls.push(wall);
  const d={x,y:fy,z,w,nx,nz,g,wall,open:false};
  // do'kon tugmasi sifatida: faqat shu qavatda va yopiq bo'lsa ko'rinadi
  const near=()=>!d.open&&Math.abs((me.y||0)-fy)<1.5;
  shops.push({n:(kind?'Zinani':'Eshikni')+' ochish 500',cost:500,g,beam:{visible:false,position:{y:0}},get x(){return near()?x:1e9},get z(){return near()?z:1e9},
   f:()=>{openDoor(k);const msg={t:'door',k};if(isHost)conns.forEach(c=>c.send(msg));else if(hostC)hostC.send(msg)}});
  return d})}
function openDoor(k){const d=doors[k];if(!d||d.open)return;d.open=true;S.remove(d.g);const i=walls.indexOf(d.wall);if(i>=0)walls.splice(i,1);dist=null;play('land',.9)}
// yopiq eshikdan o'yinchi o'tolmaydi
const st0=step;step=function(dt){const px=me.x,pz=me.z;st0(dt);if(!here())return;
 for(const d of doors){if(d.open||Math.abs((me.y||0)-d.y)>1.7)continue;const p=uv(d,px,pz),q=uv(d,me.x,me.z);
  if(Math.abs(q[0])<d.w/2+.25&&(Math.abs(q[1])<.4||p[1]*q[1]<0)){const s=(p[1]>=0?1:-1)*.4-q[1];me.x+=d.nx*s;me.z+=d.nz*s}}}
const hit=(x,y,z)=>phCell(x,z).some(t=>!t.f&&dist2(x,y,z,t)<.07);
function build(ms){const end=performance.now()+ms;
 while(head<N.length&&performance.now()<end){const a=head++,n=N[a];
  for(const[di,dk]of DIR){const x=n.x+di*STEP,z=n.z+dk*STEP;
   const y=floorAt(x,z,n.y);
   if(n.y-y<1.3&&!blocked(x,z,y)&&!blocked(x-di*STEP/2,z-dk*STEP/2,Math.max(y,n.y))){const to=node(n.i+di,n.k+dk,y);if(Math.abs(N[to].y-y)<.2)link(a,to,1);continue}}}
 if(head>=N.length&&!linked){linked=true;wins.forEach((w,o)=>{link(w.a,w.b,6,o);link(w.b,w.a,6,o)})}
 return head>=N.length}
let geo,wood,linked=false;
// [x, tokcha balandligi, z, eni, bo'yi, devor normali x, z] — GLB devoridagi teshiklardan olingan
function setup(){linked=false;for(const[x,y,z,wd,h,nx,nz]of cfg().win){const side=d=>{const i=Math.round((x+nx*d*.7)/STEP),k=Math.round((z+nz*d*.7)/STEP);return node(i,k,floorAt(i*STEP,k*STEP,y-.9))};
 const w={x,y:y-1,z,hp:4,t:0,a:side(-1),b:side(1)};wins.push(w);boards(w,y,wd,h,nx,nz)}}
function boards(w,sill,wd,h,nx,nz){geo=geo||new T.BoxGeometry(1,1,1);wood=wood||new T.MeshLambertMaterial({color:0x9a7448});
 const g=w.m=new T.Group();for(let k=0;k<4;k++){const b=new T.Mesh(geo,wood);b.scale.set(wd+.16,.17,.22);b.position.y=h*(k+.5)/4;b.rotation.z=(k%2?1:-1)*.05;g.add(b)}
 g.position.set(w.x,sill,w.z);g.rotation.y=Math.atan2(nx,nz);S.add(g)}
function show(o,hp){const w=wins[o];if(!w)return;w.hp=hp;w.m.children.forEach((b,k)=>b.visible=k<hp)}
function nearest(x,z,y){const i=Math.round(x/STEP),k=Math.round(z/STEP);
 // avval bir xil balandlikdagi nuqta (zina yonida tiqilib qolmaslik uchun)
 for(const lim of[.4,1.4])for(let r=0;r<4;r++){let best,bd=1e9;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)for(const h of[0,-1,1]){const n=id.get(i+a+','+(k+b)+','+(Math.round(y/1.5)+h));if(n===undefined||Math.abs(N[n].y-y)>=lim)continue;const d=Math.hypot(N[n].x-x,N[n].z-z);if(d<bd){bd=d;best=n}}if(best!==undefined)return best}}
function flowZ(){at=performance.now();dist=new Int32Array(N.length).fill(1e9);const B=[[]];
 const put=(n,d)=>{if(d<dist[n]){dist[n]=d;(B[d]||(B[d]=[])).push(n)}};
 for(const p of[me,...Object.values(P)])if(p&&p.hp>0){const n=nearest(p.x,p.z,p.y||0);if(n!==undefined)put(n,0)}
 for(let d=0;d<B.length;d++)for(const n of B[d]||[])if(dist[n]===d)for(const e of N[n].r)put(e.from,d+cost(e))}
const lm2=loadMap;loadMap=function(i){if(mapLoaded)return;lm2(i);if(!cfg())return;
 N=[];id=new Map();head=0;wins=[];dist=null;bridgeFloor();makeDoors();const s=cfg().start,I=Math.round(s[0]/STEP),K=Math.round(s[1]/STEP);node(I,K,floorAt(I*STEP,K*STEP,.5));
 setup();bridgeSeeds();for(const[px,py,pz]of cfg().seeds){const i=Math.round(px/STEP),k=Math.round(pz/STEP);node(i,k,floorAt(i*STEP,k*STEP,py))}const tick=()=>{if(!build(10))setTimeout(tick,20)};tick()};
const nx=next;next=function(z,t){if(!here())return nx(z,t);
 if(z.v_){const v=z.v_;v.p=Math.min(1,(performance.now()-v.t)/700);z.x=v.x+(v.X-v.x)*v.p;z.z=v.z+(v.Z-v.z)*v.p;z.y=v.y+Math.sin(v.p*Math.PI)*.9;if(v.p>=1){z.y=v.y;z.v_=null}return[z.x,z.z]}
 if(!dist||performance.now()-at>500||dist.length!==N.length&&performance.now()-at>200)flowZ();
 const ty=t===me?me.y||0:t.y||0;if(Math.hypot(t.x-z.x,t.z-z.z)<1.2&&Math.abs(ty-(z.y||0))<1)return[t.x,t.z];
 const n=nearest(z.x,z.z,z.y||0);if(n===undefined||dist[n]>=1e9)return nx(z,t);
 const tm=performance.now();if(!z.s_||Math.hypot(z.x-z.s_.x,z.z-z.s_.z)>.25)z.s_={x:z.x,z:z.z,t:tm};else if(tm-z.s_.t>1500&&!N[n].e.some(e=>e.w!==undefined)){z.x=N[n].x;z.z=N[n].z;z.s_.t=tm}
 let best=null,d=dist[n];for(const e of N[n].e)if(dist[e.to]+cost(e)<=d&&dist[e.to]<dist[n]){d=dist[e.to]+cost(e);best=e}
 if(!best)return[t.x,t.z];const m=N[best.to];
 if(best.w!==undefined){const w=wins[best.w];
  if(w.hp>0){const now=performance.now();
   if(!w.by||w.by===z||now-w.seen>400||!Object.values(Z).includes(w.by)){if(w.by!==z||now-w.seen>400){w.by=z;w.t=now}w.seen=now;
    if(now-w.t>=2000){w.t=now;show(best.w,w.hp-1);play('land',.8);conns.forEach(c=>c.send({t:'wb',o:best.w,hp:w.hp}))}}
   return[z.x,z.z]}
  z.v_={x:z.x,z:z.z,X:m.x,Z:m.z,y:m.y,t:performance.now()};return[z.x,z.z]}
 // nuqtaga yetib qolmaslik uchun bir qadam oldinga qaraydi
 let f=null;for(const e of m.e)if(e.w===undefined&&dist[e.to]<dist[best.to]){f=N[e.to];break}
 return f&&Math.hypot(m.x-z.x,m.z-z.z)<.35?[f.x,f.z]:[m.x,m.z]};
// ko'prik taxtalari orasidagi tirqishlardan tushib ketmaslik uchun ko'rinmas tekis pol
function bridgeFloor(){for(const P of cfg().deck||[]){const pts=[...P],ext=(a,b)=>a.map((v,i)=>v+(v-b[i])*.6);pts.unshift(ext(P[0],P[1]));pts.push(ext(P[P.length-1],P[P.length-2]));
 for(let n=0;n+1<pts.length;n++){const[x1,y1,z1]=pts[n],[x2,y2,z2]=pts[n+1],l=Math.hypot(x2-x1,z2-z1)||1,ox=-(z2-z1)/l*.75,oz=(x2-x1)/l*.75;
  const a=[x1+ox,y1,z1+oz],b=[x1-ox,y1,z1-oz],c=[x2+ox,y2,z2+oz],d=[x2-ox,y2,z2-oz];
  for(const t of[[...a,...b,...c],[...b,...d,...c]]){t.f=true;for(let x=Math.floor(Math.min(t[0],t[3],t[6])-.3);x<=Math.max(t[0],t[3],t[6])+.3;x++)for(let z=Math.floor(Math.min(t[2],t[5],t[8])-.3);z<=Math.max(t[2],t[5],t[8])+.3;z++){const k=x*1000+z;let q=PH.c.get(k);if(!q)PH.c.set(k,q=[]);q.push(t)}}}}}
// zombilar faqat osma ko'priklarning uzoq uchidan keladi: [boshi, oxiri, balandlik]
const BRIDGE=[[-5.1,-41.5,-5.1,-37,3],[-31,-10.5,-27,-10.5,4.2]];let SP=[];
function bridgeSeeds(){SP=[];const own=cfg().spawns;
 if(own){for(const[px,pz]of own)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const i=Math.round((px+a)/STEP),k=Math.round((pz+b)/STEP);if(!blocked(i*STEP,k*STEP,0))SP.push(node(i,k,0))}return}for(const[x1,z1,x2,z2,h]of BRIDGE)for(let s=0;s<=1;s+=.125)for(const o of[0,-.5,.5,-1,1]){const x=x1+(x2-x1)*s+(z1===z2?0:o),z=z1+(z2-z1)*s+(z1===z2?o:0),i=Math.round(x/STEP),k=Math.round(z/STEP),fy=floorAt(i*STEP,k*STEP,h+.3);
 if(fy>2.5&&!blocked(i*STEP,k*STEP,fy))SP.push(node(i,k,fy))}}
const sp=spawnPoint;spawnPoint=function(p){if(!here())return sp(p);if(!dist)flowZ();
 const ok=SP.filter(n=>dist[n]<1e9),L=ok.length?ok:SP;if(!L.length)return sp(p);const n=N[L[Math.random()*L.length|0]];return{x:n.x,z:n.z,y:n.y}};
// botlar uchun sandiqqacha yo'l (derazadan sakramaydi, yopiq eshikdan o'tmaydi)
const paths=new WeakMap();
window.zPath=(p,c)=>{if(!here()||head<N.length)return null;let f=paths.get(c);
 if(!f||f.len!==N.length||performance.now()-f.at>2000){const D=new Map(),t=nearest(c.x,c.z,0);if(t===undefined)return null;D.set(t,0);const Q=[t];
  for(let h=0;h<Q.length;h++){const n=Q[h];for(const e of N[n].r){if(D.has(e.from)||e.c>1||(e.d!==undefined&&!doors[e.d].open))continue;D.set(e.from,D.get(n)+1);Q.push(e.from)}}
  paths.set(c,f={D,len:N.length,at:performance.now()})}
 let n=nearest(p.x,p.z,p.y||0),d=f.D.get(n);if(d===undefined)return null;
 for(let k=0;k<2;k++){const e=N[n].e.find(e=>f.D.get(e.to)<d);if(!e)break;n=e.to;d=f.D.get(n)}return N[n]};
// mehmon telefonlarda ham taxtalar sinadi
const seen=new WeakSet();setInterval(()=>{if(here()&&!isHost&&hostC&&!seen.has(hostC)){seen.add(hostC);hostC.on('data',m=>{if(m.t=='wb')show(m.o,m.hp);if(m.t=='door')openDoor(m.k);if(m.t=='doors')m.o.forEach(openDoor)})}
 if(here()&&isHost){for(const c of conns){if(!seen.has(c)){seen.add(c);c.on('data',m=>{if(m.t=='door'){openDoor(m.k);conns.forEach(o=>o!==c&&o.send(m))}})}c.send({t:'doors',o:doors.flatMap((d,k)=>d.open?[k]:[])})}}},1000);
})();
