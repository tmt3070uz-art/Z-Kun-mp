// Qishloq: kuchsiz telefonlar uchun yengil zombi xaritasi (rasmsiz, bitta material, qutilardan qurilgan)
(()=>{
const VIS_=[],COLL=[],MAP=[],win=[],doors=[],FH=3.2;
// quti: kind 'w' devor (to'siq+pol), 'f' faqat pol, 'd' faqat ko'rinish
function B(x0,y0,z0,x1,y1,z1,c,kind='w'){
 const p=(i)=>[i&1?x1:x0,i&2?y1:y0,i&4?z1:z0];
 const F=[[2,6,7,3],[0,4,6,2],[1,3,7,5],[0,2,3,1],[4,5,7,6]];
 F.forEach((q,n)=>{const[a,b,d,e]=q.map(p),t=[[a,b,d],[a,d,e]];for(const tr of t){VIS_.push([tr,c,[1,.72,.8,.66,.9][n]]);if(kind==='w'||(kind==='f'&&n===0))COLL.push(tr)}});
 if(kind!=='d'&&y0<1&&y1>.5)MAP.push([x0,z0,x1,z1,c])}
// devor: a..b oralig'ida, teshiklar [markaz, eni, past, tepa]
function wall(axis,at,a,b,y,h,c,holes=[]){const box=(s0,s1,y0,y1)=>{if(s1-s0<.01||y1-y0<.01)return;axis==='x'?B(s0,y0,at-.15,s1,y1,at+.15,c):B(at-.15,y0,s0,at+.15,y1,s1,c)};
 let s=a;for(const[m,w,lo,hi]of[...holes].sort((p,q)=>p[0]-q[0])){box(s,m-w/2,y,y+h);box(m-w/2,m+w/2,y,y+lo);box(m-w/2,m+w/2,y+hi,y+h);s=m+w/2}box(s,b,y,y+h)}
const D=m=>[m,2,0,2.5],W=m=>[m,1.6,1,2.3];
const window_=(axis,at,m,y)=>win.push(axis==='x'?[m,y+1,at,1.6,1.3,0,1]:[at,y+1,m,1.6,1.3,1,0]);
// ---- yer, to'siq devor, ko'lmaklar ----
B(-36,-.2,-36,36,0,36,0x47703a,'d');
for(const[a,x]of[['x',-34],['x',34],['z',-34],['z',34]])wall(a,x,-34,34,0,3,0x7a5230);
for(const[x,z,r]of[[-9,10,2.4],[6,18,3],[2,-4,1.8],[-24,-12,2.6],[25,-14,2],[-4,27,2.2],[14,-30,1.6]]){
 for(let k=0;k<9;k++){const a=k*.698,b=a+.698;VIS_.push([[[x,.02,z],[x+Math.cos(b)*r,.02,z+Math.sin(b)*r*.7],[x+Math.cos(a)*r,.02,z+Math.sin(a)*r*.7]],0x2f7fb5,1])}}
for(const[x0,z0,x1,z1]of[[-1.5,-12,1.5,34],[-20,9,20,12]])B(x0,0,z0,x1,.012,z1,0x8c6a45,'d');
// ---- ombor: 18x13, ikkita katta eshik, bitta xona ----
const O=0x4f7f86;
wall('x',-25,-9,9,0,4,O,[W(-4.5),W(5.5)]);window_('x',-25,-4.5,0);window_('x',-25,5.5,0);
wall('x',-12,-9,9,0,4,O,[[-1,3,0,3],W(6)]);window_('x',-12,6,0);
wall('z',-9,-25,-12,0,4,O,[W(-18.5)]);window_('z',-9,-18.5,0);
wall('z',9,-25,-12,0,4,O,[[-15.5,2.5,0,3]]);
wall('z',3,-25,-18,0,4,O,[D(-21.5)]);wall('x',-18,3,9,0,4,O);
doors.push([3,0,-21.5,2,1,0,0]);
B(-9.3,4,-25.3,9.3,4.2,-11.7,0xa8432f,'d');
for(const[x,z]of[[-6,-22],[-6,-15.5],[-1,-19],[7,-13.5]]){B(x-.7,0,z-.7,x+.7,1.4,z+.7,0x9a7448);B(x-.5,1.4,z-.5,x+.5,2.4,z+.5,0x87633c,'d')}
// ---- ikki qavatli uy: 12x10, ichida zina, tepada balkon ----
function house(x,z,c){const x0=x-6,x1=x+6,z0=z-5,z1=z+5;
 wall('x',z1,x0,x1,0,FH,c,[D(x-2.5),W(x+3)]);window_('x',z1,x+3,0);
 wall('x',z0,x0,x1,0,FH,c,[D(x+3.5),W(x-3)]);window_('x',z0,x-3,0);
 wall('z',x0,z0,z1,0,FH,c,[W(z+1)]);window_('z',x0,z+1,0);
 wall('z',x1,z0,z1,0,FH,c,[W(z)]);window_('z',x1,z,0);
 wall('z',x+1,z-2.5,z1,0,FH,c,[D(z+1.5)]);
 // zina shimoliy devor bo'ylab: 10 pog'ona
 for(let i=0;i<10;i++)B(x-3.75+i*.5,0,z0+.15,x-3.25+i*.5,(i+1)*.32,z0+2.15,0x8a6a45);
 // ikkinchi qavat poli (zina ustida teshik)
 B(x0,FH-.2,z0+2.15,x1,FH,z1,0x7d5f40,'f');B(x0,FH-.2,z0,x-3.75,FH,z0+2.15,0x7d5f40,'f');B(x+1.25,FH-.2,z0,x1,FH,z0+2.15,0x7d5f40,'f');
 B(x-3.75,FH,z0+2.15,x+.75,FH+1,z0+2.3,0x5a4028);
 wall('x',z1,x0,x1,FH,3,c,[D(x-2.5),W(x+3)]);
 wall('x',z0,x0,x1,FH,3,c,[W(x+3.5)]);window_('x',z0,x+3.5,FH);
 wall('z',x0,z0,z1,FH,3,c,[W(z+1)]);wall('z',x1,z0,z1,FH,3,c,[W(z)]);
 B(x0-.3,FH+3,z0-.3,x1+.3,FH+3.2,z1+.3,0x7a3b2e,'d');
 // balkon va panjara
 B(x-5,FH-.2,z1,x+2,FH,z1+2.2,0x7d5f40,'f');
 for(const[a0,b0,a1,b1]of[[x-5,z1+2.05,x+2,z1+2.2],[x-5,z1+.15,x-4.85,z1+2.2],[x+1.85,z1+.15,x+2,z1+2.2]])B(a0,FH,b0,a1,FH+1,b1,0x5a4028);
 for(const px of[x-4.8,x+1.8])B(px-.15,0,z1+1.9,px+.15,FH-.2,z1+2.2,0x5a4028)}
house(-19,0,0xc98a4b);house(19,2,0x5b79b0);
doors.push([-18,0,1.5,2,1,0,0],[20,0,3.5,2,1,0,0]);
// ---- kichik xonalar (bostirma) ----
wall('x',18,-14,-6,0,3,0x6f9a55,[D(-10)]);wall('x',25,-14,-6,0,3,0x6f9a55,[W(-10)]);window_('x',25,-10,0);
wall('z',-14,18,25,0,3,0x6f9a55);wall('z',-6,18,25,0,3,0x6f9a55,[D(21.5)]);B(-14.3,3,17.7,-5.7,3.2,25.3,0x55606a,'d');
// ---- daraxtlar, yashiklar ----
function tree(x,z,s){B(x-.25,0,z-.25,x+.25,2.2*s,z+.25,0x5a4028);
 for(const[y,r,h,c]of[[1.8*s,1.9*s,2.4*s,0x2f5d34],[3.2*s,1.4*s,2.2*s,0x3b7040]])for(let k=0;k<6;k++){const a=k*1.047,b=a+1.047;VIS_.push([[[x,y+h,z],[x+Math.cos(b)*r,y,z+Math.sin(b)*r],[x+Math.cos(a)*r,y,z+Math.sin(a)*r]],c,.75+k%3*.12])}}
[[-29,-18],[-25,-25],[-17,-29],[-28,-7],[-13,-7],[13,-9],[29,-20],[23,-27],[17,-19],[29,-6],[-29,15],[-24,22],[-18,29],[-29,7],[9,27],[15,22],[24,25],[29,17],[11,30],[-7,4],[7,5],[5,-31],[-7,-31],[28,8]].forEach(([x,z],i)=>tree(x,z,.85+i%3*.15));
for(const[x,z]of[[-5,14],[4,13],[11,-2],[-12,-2],[9,-28],[-22,14]])B(x-.8,0,z-.8,x+.8,1.2,z+.8,0x9a7448);
// ---- tun bezaklari: o't, gul, chiroqlar, oy (nur hisobisiz, juda yengil) ----
const GLOW=[];function glow(x,y,z,w,h,d,c){GLOW.push([x,y,z,w,h,d,c])}
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
for(let n=0;n<420;n++){const x=rnd()*64-32,z=rnd()*64-32,s=.15+rnd()*.3,c=n%14?(n%3?0x5d9a45:0x3f8a5a):[0xe8c23a,0xd9534f,0xb06fd0][n%3];
 VIS_.push([[[x-s/2,0,z],[x,s,z],[x+s/2,0,z]],c,1],[[[x,0,z-s/2],[x,s,z],[x,0,z+s/2]],c,.85])}
for(const[x,z]of[[-12,-7],[12,-7],[-8,14],[8,14],[-26,-20],[26,-20],[-26,22],[26,22]]){B(x-.08,0,z-.08,x+.08,3,z+.08,0x2b2b30,'d');glow(x,3.15,z,.38,.34,.38,0xffd27a);
 for(let k=0;k<8;k++){const a=k*.785,b=a+.785;VIS_.push([[[x,.03,z],[x+Math.cos(b)*1.8,.03,z+Math.sin(b)*1.8],[x+Math.cos(a)*1.8,.03,z+Math.sin(a)*1.8]],0xb58a45,1])}}
for(const[x,z]of[[-21.5,5.3],[16.5,7.3],[-1,-11.7],[-10,17.7]])glow(x,2.75,z,.3,.3,.16,0xffb255);
glow(-24,42,-62,6,6,1,0xdfe8ff);
// ---- ro'yxatga olish ----
const b64=()=>{const a=new Int16Array(COLL.length*9);COLL.forEach((t,i)=>t.flat().forEach((v,k)=>a[i*9+k]=Math.round(v*100)));let s='';const u=new Uint8Array(a.buffer);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const col=b64(),R=[-33.7,33.7,-33.7,33.7];
const id=PMAPS.push({n:'Qishloq',r:R,runs:[],a:[0,8],b:[0,8],m:[],col:[{p:col}],climb:1})-1;
ZNAV.Qishloq={start:[0,8],seeds:[[-19,FH,0],[19,FH,2]],win,doors,spawns:[[-30,-29],[30,-29],[-30,29],[30,29]]};
// menyu rasmi: tepadan ko'rinish
if(window.IMG){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#3f5a2e';g.fillRect(0,0,256,256);
 for(const[x0,z0,x1,z1,cl]of MAP){g.fillStyle='#'+cl.toString(16).padStart(6,'0');g.fillRect((x0+35)*3.66,(z0+35)*3.66,(x1-x0)*3.66+1,(z1-z0)*3.66+1)}IMG['maps/qishloq']=c.toDataURL()}
function draw(){const G=new Map(),col_=new T.Color();
 for(const[t,c,sh]of VIS_){const k=Math.floor((t[0][0]+36)/24)+','+Math.floor((t[0][2]+36)/24);const g=G.get(k)||G.set(k,{p:[],c:[]}).get(k);col_.setHex(c).multiplyScalar(sh*.85);
  for(const v of t){g.p.push(...v);g.c.push(col_.r,col_.g,col_.b)}}
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:2});
 for(const a of G.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('color',new T.Float32BufferAttribute(a.c,3));g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.matrixAutoUpdate=false;m.updateMatrix();S.add(m)}
 const hit=new T.MeshBasicMaterial({side:2,visible:false}),H=new Map();
 for(const t of COLL){const k=Math.floor(t[0][0]/6)+','+Math.floor(t[0][2]/6);(H.get(k)||H.set(k,[]).get(k)).push(...t.flat())}
 for(const a of H.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeBoundingSphere();const m=new T.Mesh(g,hit);m.visible=false;m.updateMatrixWorld();S.add(m);walls.push(m)}
 const lit=new Map();for(const[x,y,z,w,h,d,c]of GLOW){let m=lit.get(c);if(!m)lit.set(c,m=new T.MeshBasicMaterial({color:c,fog:y<30}));const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);S.add(o)}
 S.fog=new T.Fog(0x0a1122,10,58);S.background=new T.Color(0x0a1122)}
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;const keep=[...shops];lm(i);if(i!==id)return;
 const extra=shops.filter(s=>!keep.includes(s)),box=keep.find(s=>s.cost==1200),med=keep.find(s=>s.cost==2500),ammo=keep.find(s=>/sandig.*500/.test(s.n)&&s!==box);
 keep.forEach(s=>{s.g.visible=s.beam.visible=false});shops.length=0;
 const put=(s,x,z)=>{if(!s)return;s.ox??=s.x;s.oz??=s.z;s.x=x;s.z=z;s.g.position.set(x,0,z);s.g.visible=true;s.beam.position.x=x-s.ox;s.beam.position.z=z-s.oz;s.beam.visible=true;shops.push(s)};
 put(box,6,-22.5);put(ammo,-19,-3.5+6);put(med,-10,23);if(med)Object.assign(med,{n:'Dori qutisi 500',cost:500,f:()=>{me.hp=me.max}});
 shops.push(...extra);draw();const s=spawnAt(0);START.x=me.x=s.x;START.z=me.z=s.z;me.y=s.y};
const sa=spawnAt;spawnAt=t=>{if(!mapLoaded||mapI!==id)return sa(t);for(let i=0;i<60;i++){const x=(Math.random()-.5)*6,z=8+(Math.random()-.5)*5;if(!blocked(x,z,0))return{x,z,y:0}}return{x:0,z:8,y:0}};
const st=start;start=function(){if(isHost&&pick_=='zm'&&window.ZMAP=='qishloq'&&!mapLoaded){MODE='zm';loadMap(id)}st()};
})();
