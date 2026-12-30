// Yangi xaritalar:
//  - "Mahalla arena"  (O‘lim jangi, 5×5)  — mahalla_arena.glb
//  - "Botqoq"         (Zombi rejimi)      — tuman_botqoq.glb
// Ko‘rinish GLB dan (mahalla_arena.js / botqoq.js, gzip+base64) xarita tanlanganda yuklanadi.
// To‘qnashuv, tug‘ilish va do‘kon nuqtalari xaritalar_data.js da (XD).
(()=>{
const X=window.XD;if(!X||typeof PMAPS=='undefined')return;
window.VIS=(f,v)=>visuals(f,v);const here=id=>mapLoaded&&PM()===PMAPS[id];

// ---- to‘qnashuv: har bir qutidan tepa (pol) va 4 yon devor uchburchaklari (Int16, sm) ----
function boxTris(boxes){
 const a=[];
 for(const[x0,y0,z0,x1,y1,z1]of boxes){
  const v=[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]];
  for(const[p,q,r]of[[4,5,6],[4,6,7],[0,1,5],[0,5,4],[1,2,6],[1,6,5],[2,3,7],[2,7,6],[3,0,4],[3,4,7]])
   for(const k of[p,q,r])a.push(Math.round(v[k][0]*100),Math.round(v[k][1]*100),Math.round(v[k][2]*100));
 }
 const u=new Uint8Array(Int16Array.from(a).buffer);let s='';
 for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));
 return btoa(s)}

const mahId=PMAPS.push({n:'Mahalla arena',r:X.mah.r,runs:[],a:X.mah.a,b:X.mah.b,m:[],col:[{p:boxTris(X.mah.boxes)}],climb:1})-1;
const botId=PMAPS.push({n:'Botqoq',r:COL.br,runs:[],a:X.bot.start,b:X.bot.start,m:[],col:[{p:COL.bot}],zm:true,climb:true})-1;

// ---- GLB ni yuklash ----
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=()=>{s.remove();ok()};s.onerror=()=>no(new Error(src+' topilmadi'));document.head.appendChild(s)});
const gunzip=async b64=>{const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));return new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()};
// Daraxt, buta, o‘t kabi takrorlanadigan jismlar (instancing): Python tomonda extras.inst ga ko‘chirilgan
function readInst(buf){
 const dv=new DataView(buf),jl=dv.getUint32(12,true),json=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jl))),bo=20+jl+8;
 const rd=(ai,n)=>{const a=json.accessors[ai],v=json.bufferViews[a.bufferView],o=bo+(v.byteOffset||0)+(a.byteOffset||0);return new Float32Array(buf.slice(o,o+a.count*n*4))};
 return((json.extras&&json.extras.inst)||[]).map(e=>({mesh:e.mesh,count:e.count,t:rd(e.T,3),r:rd(e.R,4),s:rd(e.S,3)}))}

const cache=new Map();
function lambert(m){
 if(cache.has(m))return cache.get(m);
 const o={color:m.color.clone().convertLinearToSRGB(),side:m.side,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest,depthWrite:m.depthWrite};
 if(m.map){m.map.encoding=T.LinearEncoding;try{m.map.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy())}catch(e){}o.map=m.map}
 if(m.emissive&&m.emissive.r+m.emissive.g+m.emissive.b>0){o.emissive=m.emissive.clone().convertLinearToSRGB();o.emissiveIntensity=m.emissiveIntensity}
 const n=new T.MeshLambertMaterial(o);n.name=m.name;cache.set(m,n);return n}

// harakatsiz jismlarni material va 24 m li katak bo'yicha birlashtiradi
function merge(root){const G=new Map(),c=new T.Vector3();
 root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||!o.visible||o.matrixWorld.determinant()<0)return;
  const g=o.geometry,A=Object.keys(g.attributes).sort();if(A.some(n=>g.attributes[n].isInterleavedBufferAttribute)||Object.keys(g.morphAttributes).length)return;
  g.computeBoundingBox();g.boundingBox.getCenter(c).applyMatrix4(o.matrixWorld);
  const M=o.material,k=[M.type,M.color&&M.color.getHex(),M.emissive&&M.emissive.getHex(),M.map&&M.map.uuid,M.side,M.vertexColors,M.flatShading,M.opacity,M.alphaTest,Math.floor(c.x/24),Math.floor(c.z/24),...A.map(n=>n+g.attributes[n].array.constructor.name+g.attributes[n].normalized)].join();
  (G.get(k)||G.set(k,[]).get(k)).push(o)});
 for(const L of G.values()){if(L.length<2)continue;
  const gs=L.map(o=>o.geometry.clone().applyMatrix4(o.matrixWorld)),out=new T.BufferGeometry(),idx=[];let base=0;
  for(const n in gs[0].attributes){const a=gs[0].attributes[n],arr=new a.array.constructor(gs.reduce((s,g)=>s+g.attributes[n].array.length,0));let p=0;
   for(const g of gs){arr.set(g.attributes[n].array,p);p+=g.attributes[n].array.length}out.setAttribute(n,new T.BufferAttribute(arr,a.itemSize,a.normalized))}
  for(const g of gs){const n=g.attributes.position.count,ix=g.index;for(let i=0,m=ix?ix.count:n;i<m;i++)idx.push(base+(ix?ix.getX(i):i));base+=n;g.dispose()}
  out.setIndex(idx);out.computeBoundingSphere();root.add(new T.Mesh(out,L[0].material));L.forEach(o=>o.parent.remove(o))}}

window.mergeStatic=merge;
function addVisuals(buf,onDone){
 // o‘yinda `const self=mate()` bor: u window.self ni yopib qo‘yadi, GLTFLoader esa self.URL dan foydalanadi
 try{if(typeof self!='undefined'&&self&&!self.URL){self.URL=window.URL;self.webkitURL=window.webkitURL}}catch(e){}
 const fail=e=>{if(onDone)onDone();alert('Xarita yuklanmadi: '+(e&&e.message||e))};
 new T.GLTFLoader().parse(buf,'',gl=>{
  const root=gl.scene,inst=readInst(buf);
  Promise.all(inst.map(d=>gl.parser.getDependency('mesh',d.mesh))).then(objs=>{
   inst.forEach((d,n)=>{
    const obj=objs[n],parts=[];obj.updateMatrixWorld(true);obj.traverse(o=>{if(o.isMesh)parts.push(o)});
    const V=new T.Vector3(),Q=new T.Quaternion(),Sc=new T.Vector3(),mats=[];
    for(let k=0;k<d.count;k++){V.set(d.t[3*k],d.t[3*k+1],d.t[3*k+2]);Q.set(d.r[4*k],d.r[4*k+1],d.r[4*k+2],d.r[4*k+3]);Sc.set(d.s[3*k],d.s[3*k+1],d.s[3*k+2]);mats.push(new T.Matrix4().compose(V,Q,Sc))}
    for(const p of parts){
     const im=new T.InstancedMesh(p.geometry,lambert(p.material),d.count);
     for(let k=0;k<d.count;k++)im.setMatrixAt(k,mats[k].clone().multiply(p.matrixWorld));
     im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;root.add(im)}});
   root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)o.material=lambert(o.material)});
   root.updateMatrixWorld(true);merge(root);root.updateMatrixWorld(true);root.traverse(o=>{o.matrixAutoUpdate=false});
   S.add(root);if(onDone)onDone()}).catch(fail)},fail)}

function note(text){const d=document.createElement('div');d.textContent=text;
 d.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:99;background:#000b;color:#fff;font:600 14px system-ui;padding:8px 16px;border-radius:6px;pointer-events:none';
 document.body.appendChild(d);return d}
async function visuals(file,varName){
 const n=note('Yuklanmoqda…');
 try{if(!window[varName])await loadScript(file+'?v=2');
  const buf=await gunzip(window[varName]);try{delete window[varName]}catch(e){window[varName]=null}
  addVisuals(buf,()=>n.remove())}
 catch(e){n.remove();alert('Xarita yuklanmadi: '+e.message)}}

// ---- xaritani qurish ----
const lm=loadMap;
loadMap=function(i){
 if(mapLoaded)return;
 const keep=[...shops];
 lm(i);
 if(i!==mahId&&i!==botId)return;
 const zm=i===botId,D=zm?X.bot:X.mah;
 // o‘q va ko‘rish uchun ko‘rinmas devorlar (tekis qutilar)
 const col=new T.Group(),geo=new T.BoxGeometry(1,1,1),mat=new T.MeshBasicMaterial({side:2});
 for(const[x0,y0,z0,x1,y1,z1]of zm?[]:D.boxes){const m=new T.Mesh(geo,mat);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.scale.set(x1-x0,y1-y0,z1-z0);m.visible=false;col.add(m);walls.push(m)}
 S.add(col);col.updateMatrixWorld(true);col.traverse(o=>{o.matrixAutoUpdate=false});
 if(zm){
  // botqoq: tuman va xira yorug‘lik
  const fc=0x5e7771;S.fog=new T.Fog(fc,10,78);S.background=new T.Color(fc);
  for(const o of S.children){if(o.isHemisphereLight){o.color.set(0xb8d2cc);o.groundColor.set(0x3d4a3a);o.intensity=.95}if(o.isDirectionalLight){o.color.set(0xd8e6dc);o.intensity=.55}}
  // do‘konlar
  shops.length=0;
  keep.slice(0,D.shops.length).forEach((s,n)=>{const[x,z]=D.shops[n];s.ox??=s.x;s.oz??=s.z;s.x=x;s.z=z;s.g.position.set(x,0,z);s.g.visible=s.beam.visible=true;s.beam.position.set(x-s.ox,s.beam.position.y,z-s.oz);S.add(s.g,s.beam);shops.push(s)});
  START.x=D.start[0];START.z=D.start[1];me.x=START.x;me.z=START.z;
  visuals('botqoq.js','BOTQOQ_GZ');
 }else{
  if(walls[0]&&walls[0].material&&walls[0].material.color)walls[0].material.color.set(0xe6d3a0);
  visuals('mahalla_arena.js','MAHALLA_GZ');
 }};

// ---- tug‘ilish ----
// o‘lim jangi: 5 ta nuqta har jamoa uchun (A — ko‘k, B — qizil)
const sa=spawnAt;
spawnAt=t=>{if(!here(mahId))return sa(t);
 const L=t?X.mah.B:X.mah.A,p=L[Math.random()*L.length|0];
 for(let k=0;k<8;k++){const x=p[0]+(k?(Math.random()-.5)*1.2:0),z=p[1]+(k?(Math.random()-.5)*1.2:0);if(!blocked(x,z,0))return{x,z,y:0}}
 return{x:p[0],z:p[1],y:0}};
// zombi: botqoqdagi nuqtalardan, o‘yinchidan kamida 10 m uzoqda
const sp=spawnPoint;
spawnPoint=function(p){if(!here(botId))return sp(p);
 const F=X.bot.Zfree;for(let i=0;i<40;i++){const[x,z]=F[Math.random()*F.length|0];if(Math.hypot(x-p.x,z-p.z)>10)return{x,z}}
 const[x,z]=F[0];return{x,z}};

// ---- tanlash: o‘lim jangi tugmasi ----
const mp=$('mp'),btn=mp.appendChild(document.createElement('button'));
btn.dataset.v=mahId;btn.textContent='Mahalla arena';
btn.onclick=()=>{for(const o of mp.children)o.classList.toggle('sel',o===btn);selMap=mahId};

// ---- tanlash: zombi xaritasi (menyuda "Botqoq" kartasi window.ZMAP='botqoq' qo‘yadi) ----
const st=start;
start=function(){if(isHost&&pick_=='zm'&&window.ZMAP=='botqoq'&&!mapLoaded){MODE='zm';loadMap(botId)}st()};
})();
