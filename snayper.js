// "Snayper" xaritasi: 3 jamoa, 3 ta tom, faqat snayper, tomdan yiqilgan o'ladi
(()=>{
const D=window.SNP,NM=['Ko‘k','Qizil','Yashil'],COL=['#4d9bff','#ff5a4d','#4caf50'];
const id=PMAPS.push({n:'Snayper',r:[-80,80,-80,80],runs:[],m:[],a:D.free[0][0],b:D.free[1][0]})-1;
const here=()=>mapLoaded&&PM().n=='Snayper',bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const key=(x,z)=>Math.floor(x*2)+','+Math.floor(z*2),cells=r=>{const s=new Set();for(const[a,b,z]of r)for(let x=a;x<b;x+=.5)s.add(key(x+.1,z+.1));return s};
const roof=cells(D.roof),ob=cells(D.ob),C0=[0,1].map(k=>D.free.reduce((a,f)=>a+f[0][k],0)/3);
const HM=Uint8Array.from(atob(D.hm),c=>c.charCodeAt(0));
const hm=(x,z)=>{const i=Math.floor((x+80)*5),j=Math.floor((z+80)*5),v=i<0||j<0||i>=800||j>=800?0:HM[j*800+i];return v?(v-1)/100:null};
const tall=(x,z,y)=>[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3],[.21,.21],[-.21,.21],[.21,-.21],[-.21,-.21]].some(([a,b])=>hm(x+a,z+b)>y+.35);
const bl=blocked;blocked=(x,z,y)=>here()?tall(x,z,y):bl(x,z,y);
// poydevor: tom ustida yuza, tashqarida yer
const fa=floorAt;floorAt=(x,z,y)=>{if(!here())return fa(x,z,y);let g=null;for(const[a,b]of[[0,0],[.15,0],[-.15,0],[0,.15],[0,-.15]]){const h=hm(x+a,z+b);if(h!==null)g=Math.max(g??0,h<=y+.4?h:0)}return g??-D.ground};
let acc=0,told=new Set(),ray=null;const meshes=[];
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;lm(i);if(i!==id)return;
 walls[0].visible=false;ray=new T.Raycaster();
 for(const d of D.m){const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.p)),v=>v/100),3));
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(bytes(d.u)),2));g.computeVertexNormals();
  const mat=new T.MeshLambertMaterial({color:new T.Color(...d.c),side:2,transparent:d.o<1,opacity:d.o,alphaTest:.3*(d.o>=1)});
  if(d.t){const im=new Image(),t=new T.Texture(im);t.wrapS=t.wrapT=T.RepeatWrapping;im.onload=()=>t.needsUpdate=true;im.src=d.t;mat.map=t}
  const m=new T.Mesh(g,mat);S.add(m);m.updateMatrixWorld(true);walls.push(m);meshes.push(m)}
 // yer va 1-qavatgacha quyuq tuman
 const plane=(y,c,o)=>{const m=new T.Mesh(new T.PlaneGeometry(600,600),new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o==1,side:2,fog:o==1}));m.rotation.x=-Math.PI/2;m.position.y=y;S.add(m)};
 plane(-D.ground,0x3a3f42,1);for(let k=1;k<=10;k++)plane(-D.ground+k*.55,0xaeb8bd,.28)};
const pick=t=>{const f=D.free[t||0],p=f[Math.random()*f.length|0];return{x:p[0],z:p[1],y:0}};
const sa=spawnAt;spawnAt=t=>here()?pick(t):sa(t);
const sniper=()=>myGun>=10?myGun:10;
const lo=loadout;loadout=function(){lo();if(!here())return;const g=sniper();inv=[0,1].map(()=>({id:g,mag:G[g][3],res:G[g][4]}));equip(0);me.y=0;me.fv=0;jy0=0;me.yaw=Math.atan2(me.x-C0[0],me.z-C0[1]);};
// ---- botlar ----
const bs=botStep;botStep=function(dt){if(!here())return bs(dt);
 const all=[[myId(),me,myTeam],...Object.entries(P).map(([i,p])=>[i,p,p.team|0])];
 for(const[bid,p]of Object.entries(P)){if(!p.bot)continue;
  if(p.hp<=0){p.dead=(p.dead??5)-dt;if(p.dead<=0){p.dead=undefined;p.hp=100;Object.assign(p,pick(p.team))}continue}
  if(!p.go||Math.hypot(p.go.x-p.x,p.go.z-p.z)<.6){p.go=pick(p.team);p.wait=2+Math.random()*5}
  if((p.wait-=dt)<0){const dx=p.go.x-p.x,dz=p.go.z-p.z,l=Math.hypot(dx,dz),x=p.x+dx/l*dt*1.8,z=p.z+dz/l*dt*1.8,k=key(x,z);
   if(hm(x,z)!==null&&!tall(x,z,0)){p.x=x;p.z=z;p.yaw=Math.atan2(-dx,-dz)}else p.go=null}
  p.cd=(p.cd??2)-dt;
  // turganda dushman binolari tomonga qarab, asta atrofni kuzatadi
  if(p.wait>0&&!p.tid){const o=D.free[(p.team+(p.wait%4<2?1:2))%3][0],want=Math.atan2(p.x-o[0],p.z-o[1]),df=Math.atan2(Math.sin(want-p.yaw),Math.cos(want-p.yaw));p.yaw+=df*Math.min(1,dt*1.5)}
  if((p.look=(p.look||0)-dt)<0){p.look=.3;
   const from=new T.Vector3(p.x,1.55,p.z),sees=t=>{if(!window.inView(p,t))return false;const dir=new T.Vector3(t.x,1.2,t.z).sub(from),len=dir.length();ray.set(from,dir.normalize());ray.far=len-.5;return!ray.intersectObjects(meshes).length};
   const en=all.filter(a=>a[2]!==p.team&&a[1].hp>0&&(a[1]!==me||(me.y||0)>-2)),kept=en.find(a=>a[0]===p.tid);
   if(!(kept&&sees(kept[1]))){const c=en[Math.random()*en.length|0];p.tid=c&&sees(c[1])?c[0]:null;p.aim=0}}
  const e=p.tid&&all.find(a=>a[0]===p.tid);if(!e||!(e[1].hp>0)){p.tid=null;continue}
  const t=e[1];p.yaw=Math.atan2(p.x-t.x,p.z-t.z);p.aim+=dt;if(p.aim<1.6||p.cd>0)continue;
  p.cd=3+Math.random()*3;p.aim=.6;const k='g'+GS[p.gun];
  sendShot({t:'sh',k,x:p.x,z:p.z});play(k,Math.min(.5,8/(Math.hypot(p.x-me.x,p.z-me.z)+8)));
  if(Math.random()<.35*window.moveFactor(t))hurt(e[0],100,bid)}};
// ---- 3 jamoa: har birida 5 kishi ----
function teams(){conns.forEach((c,i)=>{const t=(i+1)%3,p=P[c.peer];if(p)p.team=t;if(c.open&&!told.has(c)){told.add(c);c.send({t:'tm',team:t})}});
 for(let t=0;t<3;t++){const humans=(myTeam===t)+conns.filter((c,i)=>(i+1)%3===t).length;
  const bots=Object.entries(P).filter(([,p])=>p.bot&&p.team===t);
  for(const[k,p]of bots.slice(Math.max(0,5-humans))){S.remove(p.g);delete P[k]}
  for(let n=bots.length;n<5-humans;n++){addBot(t)}
  for(const p of Object.values(P))if(p.bot&&p.team===t&&!(p.gun>=10)){p.gun=10+(Math.random()*2|0);p.mag=G[p.gun][3];setGuns(p.g,p.gun,-1)}}}
const cd=onClientData;onClientData=function(d){if(d.t=='tm'){myTeam=d.team;loadout();return}cd(d)};
const st=step;step=function(dt){if(!on||!here())return st(dt);
 if(score.length<3){score=[0,0,0];if(isHost){myTeam=0;teams()}loadout()}
 if(isHost&&(acc+=dt)>1){acc=0;teams()}
 st(dt);
 const fog=0xaeb8bd;S.background=new T.Color(fog);S.fog=new T.Fog(fog,55,200);if(C.far!==500){C.far=500;C.updateProjectionMatrix()}
 // faqat yerga tekkanda o'ladi
 if(me.hp>0&&(me.y||0)+jy0<=-D.ground+.25){me.hp=0;me.dn++;firing=false;deadT=4;jy0=0;me.y=-D.ground}};
// Sozlamalardagi qurollar ro'yxati
setInterval(()=>{for(const b of $('wl').children){const n=(window.uz?uz(b):b.textContent).trim();b.style.display=(here()?n=='M24'||n=='Koshka':n!='Raygun'||MODE=='zm')?'':'none'}},500);
const hu=hudT;hudT=()=>here()?score.map((s,i)=>`<span style="color:${COL[i]}">${NM[i]} ${s}</span>`).join(' : ')+`<br>Jon ${Math.ceil(me.hp)}<br>K/O‘ ${me.k}/${me.dn}${me.code?'<br>Kod: '+me.code:''}`:hu();
// ---- xarita tanlash ----
const mp=$('mp'),btn=mp.appendChild(document.createElement('button'));btn.dataset.v='snp';btn.textContent='Snayper';
btn.addEventListener('click',()=>[...mp.children].forEach(b=>b.classList.toggle('sel',b===btn)));
for(const b of mp.children)if(b!==btn)b.addEventListener('click',()=>btn.classList.remove('sel'));
const start_=start;start=function(){if(isHost&&pick_=='tdm'&&btn.classList.contains('sel')){MODE='tdm';loadMap(id)}start_()};
})();
