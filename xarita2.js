(()=>{const C=COL;C.a=[-7,31];C.b=[-1,-34];const bot=PMAPS.findIndex(m=>m.n=='Botqoq'),K=PMAPS[0];
Object.assign(K,{r:C.kr,a:C.a,b:C.b,runs:[],m:[],col:[{p:C.koc}],climb:1,glb:0});
const free=(x,z,y)=>{for(let r=0;r<12;r+=.5)for(let k=0;k<12;k++){const X=x+Math.cos(k/1.91)*r,Z_=z+Math.sin(k/1.91)*r;if(!blocked(X,Z_,y)&&Math.abs(floorAt(X,Z_,y)-y)<.6)return{x:X,z:Z_,y}}return{x,z,y}};
const sa=spawnAt;spawnAt=t=>{if(!mapLoaded)return sa(t);if(mapI===bot){const p=C.yellow[Math.random()*C.yellow.length|0];return free(p[0],p[2],p[1])}
 if(mapI===0){const p=t?C.b:C.a;return free(p[0]+Math.random()*4-2,p[1]+Math.random()*4-2,0)}return sa(t)};
const sp=spawnPoint;spawnPoint=p=>{const s=sp(p);return s&&mapI===bot?{...s,y:floorAt(s.x,s.z,4)}:s};
const put=(s,p)=>{s.x=p[0];s.z=p[2];s.g.position.set(p[0],p[1],p[2]);s.beam.visible=false;s.g.visible=true};
let box,at=0,fly=null;const go=k=>{at=k;fly={t:0,k}};
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;lm(i);
 if(i===0){VIS('kocha.js','KOCHA_GZ');return}if(i!==bot)return;
 const all=[...shops];box=all.find(s=>s.cost==1200);const med=all.find(s=>s.cost==2500);
 all.forEach(s=>{if(s!==box&&s!==med){s.g.visible=s.beam.visible=false}});shops.length=0;shops.push(box,med);
 put(box,C.red[0]);put(med,C.med);Object.assign(med,{n:'Dori qutisi 500',cost:500,f:()=>{me.hp=me.max}});
 const s=spawnAt(0);START.x=me.x=s.x;START.z=me.z=s.z;me.y=s.y};
const seen=new WeakSet();let last=performance.now();
setInterval(()=>{const now=performance.now(),dt=(now-last)/1000;last=now;if(!mapLoaded||mapI!==bot||!box)return;
 if(box.mb&&!box.w){box.w=1;const f=box.f;box.f=()=>{f();if(Math.random()<.01){const k=(at+1+Math.random()*4|0)%5;setTimeout(()=>{go(k);const m={t:'bx',k};isHost?conns.forEach(c=>c.send(m)):hostC.send(m)},6000)}}}
 for(const c of isHost?conns:[hostC])if(c&&!seen.has(c)){seen.add(c);c.on('data',m=>{if(m.t=='bx'){go(m.k);if(isHost)conns.forEach(o=>o!==c&&o.send(m))}})}
 if(fly){const g=box.g;fly.t+=dt;if(fly.t<2){g.position.y+=dt*2.5;g.rotation.y+=dt*fly.t*9}else{put(box,C.red[fly.k]);g.rotation.y=Math.PI/2;fly=null}}},30)})();
