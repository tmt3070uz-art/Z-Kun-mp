// Har bir jangchiga o'z skeleti: bosh, bo'yin, o'mrov(yelka), umurtqa, bel, dumg'aza, oyoq, tizza, to'piq, qo'l, tirsak, bilak
// Yangi suyaklar: 16 bosh, 17 dumg'aza, 18-19 yelka. Brauzerda #skelet qo'shilsa suyaklar ko'rinadi.
(()=>{
const geo0=chGeo,G={};
// har bir persanaj bo'yiga qarab o'z bosh balandligi o'lchanadi
chGeo=function(i){if(G[i])return G[i];const g=geo0(i).clone(),P=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight;
 let top=0;for(let v=0;v<P.count;v++)if(Math.abs(P.getX(v))<.12&&Math.abs(P.getZ(v))<.2)top=Math.max(top,P.getY(v));
 const head=Math.max(1.6,Math.min(1.75,top-.26)),cl=x=>Math.max(0,Math.min(1,x));
 for(let v=0;v<P.count;v++){const x=P.getX(v),y=P.getY(v),m=W.getX(v)>=W.getY(v)?I.getX(v):I.getY(v);
  const set=(a,b,w)=>{I.setXYZW(v,a,b,0,0);W.setXYZW(v,1-w,w,0,0)};
  if(![0,5,10,11].includes(m))continue;
  if([[I.getX(v),W.getX(v)],[I.getY(v),W.getY(v)]].some(([q,w])=>q>=6&&q<=9&&w>.02))continue; // qo‘lga bog‘langan nuqtalar uzilmaydi
  if(y>head-.12&&Math.abs(x)<.24){if(y>head-.04)set(10,16,cl((y-head+.04)/.08));else set(11,10,cl((y-head+.12)/.08))}
  else if(y>1.32&&Math.abs(x)>.09&&Math.abs(x)<.3)set(11,x>0?18:19,.6*cl((Math.abs(x)-.09)/.12));
  else if(y>.82&&y<1.02)set(m,17,.7*cl(1-Math.abs(y-.92)/.1))}
 g.userData.head=head;return G[i]=g};

function up(p){const B=p&&p.B;if(!B||!p.sk||B.length!==16)return;
 const m=p.sk,geo=chGeo(p.ch),b=p.g.children[0];
 // bog'lash holatiga qaytarish
 const keep=B.map(o=>o.quaternion.clone()),pos0=B[0].position.clone();
 B.forEach(o=>o.quaternion.identity());B[0].position.set(0,.95,0);
 const add=(par,x,y,z)=>{const n=new T.Bone();B.push(n);b.updateMatrixWorld(true);par.add(n);
  n.position.copy(par.worldToLocal(b.localToWorld(new T.Vector3(x,y,z))));return n};
 add(B[10],0,geo.userData.head,0);add(B[0],0,.92,0);
 for(const [k,s] of[[6,1],[8,-1]]){const c=add(B[11],s*.07,1.45,0);b.updateMatrixWorld(true);c.attach(B[k])}
 m.geometry=geo;b.updateMatrixWorld(true);m.bind(new T.Skeleton(B),m.matrixWorld);
 B.slice(0,16).forEach((o,k)=>o.quaternion.copy(keep[k]));B[0].position.copy(pos0);
 if(location.hash==='#skelet'){const h=new T.SkeletonHelper(B[0]);h.material.depthTest=false;let s=p.g;while(s.parent)s=s.parent;s.add(h)}}

// qo'shimcha animatsiya: nafas, qadam ritmi, nishon tomonga bosh, to'piq
function life(p){const B=p.B;if(!B||B.length<20)return;
 const t=performance.now()/1000+(p.g.id%7),live=1-Math.min(1,p.die||0),m=Math.min(1,(p.spd||0)/4)*live,
  ph=p.ph||0,s=Math.sin(ph),br=Math.sin(t*1.8)*live,
  look=Math.max(-.6,Math.min(.6,p.pitch||0)),idle=(1-m)*live;
 B[17].rotation.set(0,s*.09*m,s*.05*m);                       // dumg'aza tebranishi
 B[11].rotation.set(br*.018+.05*m,-s*.1*m,-s*.025*m);          // umurtqa teskari buriladi
 B[10].rotation.set(-look*.3-.03*m,s*.05*m,0);                 // bo'yin
 B[16].rotation.set(-look*.4+Math.abs(s)*.05*m+br*.01,Math.sin(t*.45)*.22*idle+s*.04*m,Math.sin(t*.7)*.025*idle);
 B[18].rotation.set(0,0,br*.025+s*.03*m);B[19].rotation.set(0,0,-br*.025+s*.03*m);
 for(const [f,h] of[[12,1],[13,3]])B[f].quaternion.copy(B[h].quaternion).multiply(B[h+1].quaternion).invert().slerp(new T.Quaternion(),.25+.75*(1-live))}

const sk0=skin;skin=function(p,i){const was=p.ch;sk0(p,i);if(was!==p.ch)up(p)};
const an=anim;anim=function(p,dt){up(p);an(p,dt);life(p)};
const lp=window.lobbyPose;if(lp)window.lobbyPose=p=>{up(p);lp(p);life(p)};
})();
