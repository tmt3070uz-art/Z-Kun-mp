// jonli animatsiya: nafas, qadam ritmi, nishon tomonga bosh, to'piq
(()=>{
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

const an=anim;anim=function(p,dt){an(p,dt);life(p)};
const lp=window.lobbyPose;if(lp)window.lobbyPose=p=>{lp(p);life(p)};
})();
