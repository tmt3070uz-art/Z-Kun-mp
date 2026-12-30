// zombi droplari: 3% max patron, 2% bomba; ko'k nuqtalar
if(window.XD)XD.bot.Zfree=[[-48.16, -31.01], [10.51, -48.28], [14.58, -49.52], [-4.98, -40.75], [0.95, -31.45], [-2.06, -27.91], [-7.1, -25.7], [5.29, -28.8], [21.39, -15.96], [22.9, -11.09], [-29.58, -10.82], [-29.14, 14.59], [-26.84, 12.82]];
(()=>{const D=[],full=()=>{for(const w of inv){w.mag=G[w.id][3];w.res=G[w.id][4]}me.mag=G[me.gun][3];me.res=G[me.gun][4]};
const add=(id,k,x,y,z)=>{const c=k?0xff3b30:0x39ff6a,m=new T.Mesh(new T.OctahedronGeometry(.35),new T.MeshBasicMaterial({color:c}));m.position.set(x,y+.8,z);S.add(m);D.push({id,k,m,end:Date.now()+25000})};
const del=id=>{const i=D.findIndex(d=>d.id===id);if(i>=0)S.remove(D.splice(i,1)[0].m)};
const all=m=>conns.forEach(c=>c.open&&c.send(m));let n=0;
const dm=damage;damage=function(id,hp,who){const z=Z[id],p=z&&z.g.position.clone();dm(id,hp,who);
 if(!z||Z[id]||!isHost)return;const r=Math.random(),k=r<.02?1:r<.05?0:-1;if(k<0)return;const m={t:'dr',id:++n,k,x:p.x,y:p.y,z:p.z};add(m.id,k,p.x,p.y,p.z);all(m)};
const seen=new WeakSet();
setInterval(()=>{if(!isHost&&hostC&&!seen.has(hostC)){seen.add(hostC);hostC.on('data',m=>{if(m.t=='dr')add(m.id,m.k,m.x,m.y,m.z);if(m.t=='drx'){del(m.id);if(m.k===0)full()}})}
 for(const d of[...D]){d.m.rotation.y+=.15;if(Date.now()>d.end){del(d.id);continue}if(!isHost)continue;
  if(![me,...Object.values(P)].some(p=>{const q=p===me||!p.g?p:p.g.position;return p.hp>0&&!(p.bot&&!d.k)&&Math.hypot(q.x-d.m.position.x,q.z-d.m.position.z)<1.3}))continue;
  del(d.id);all({t:'drx',id:d.id,k:d.k});if(d.k){for(const id in Z)kill(id);left=0}else full()}},50)})();
