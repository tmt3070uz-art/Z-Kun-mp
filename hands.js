// Birinchi shaxs qo'llari tanlangan persanaj rangida bo'ladi (teri, yeng, qo'lqop)
(()=>{const ORIG={c68b66:'hand',[ '3b4433']:'arm','23271d':'cuff'},C={};
function pick(i){if(C[i])return C[i];const g=chGeo(i),p=g.attributes.position,c=g.attributes.color;if(!c)return null;
 const k=c.array instanceof Uint8Array?1/255:1;
 // o'yin holatidagi qo'l nuqtalari: kaft, bilak, yelka
 const med=pts=>{const R=[[],[],[]];for(const r of [.07,.12,.2]){for(let v=0;v<p.count;v++){const x=p.getX(v),y=p.getY(v),z=p.getZ(v);
   if(pts.some(q=>Math.hypot(x-q[0],y-q[1],z-q[2])<r))for(let j=0;j<3;j++)R[j].push(c.array[v*c.itemSize+j]*k)}if(R[0].length>5)break}
  if(!R[0].length)return null;return new T.Color(...R.map(a=>a.sort((m,n)=>m-n)[a.length>>1]))};
 const hand=med([[.09,1.12,.28],[-.06,1.12,.36]]),arm=med([[.2,1.15,.12],[-.17,1.15,.22]]);if(!hand||!arm)return null;
 // yalang qo'l bo'lsa manjet ham teri rangida qoladi
 const bare=Math.hypot(hand.r-arm.r,hand.g-arm.g,hand.b-arm.b)<.12;
 return C[i]={hand,arm,cuff:bare?arm:arm.clone().multiplyScalar(.7)}}
setInterval(()=>{let col=null;gunM.traverse(o=>{const m=o.material;if(!m||!m.color)return;
 const role=m.userData.role||(m.userData.role=ORIG[m.color.getHexString()]);if(!role||m.userData.ch===myCh)return;
 col=col||pick(myCh);if(!col)return;m.color.copy(col[role]);m.userData.ch=myCh})},150)})();
// 7 talik shotgun yarim avtomat: otgandan keyin pompa tortilmaydi
{const rr=R.render.bind(R);R.render=(s,c)=>{if(me.gun==1&&!(me.rl>0)&&lh&&pump){pump.position.z=0;lh.position.z=0;if(shell)shell.visible=false}rr(s,c)}}
