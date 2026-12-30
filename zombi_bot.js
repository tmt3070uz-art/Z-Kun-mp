// zombi rejimi: botlar to'pponcha bilan boshlaydi, pul yig'adi, sandiq ochadi, o'qi tugaydi (faqat xona egasida ishlaydi)
(()=>{
const bots=()=>Object.values(P).filter(p=>p.bot);
const arm=(p,g,res)=>{p.gun=g;p.mag=G[g][3];p.res=res??G[g][4];p.rl=0;setGuns(p.g,g,-1)};
const rs=restart;restart=function(){rs();if(MODE=='zm')for(const p of bots()){arm(p,0);p.pts=500;p.chest=null;p.next=0}};
// sandiqqa yo'l: yangi xaritalarda devorlarni aylanib boradi
setInterval(()=>{if(!on||!isHost||MODE!='zm'||over)return;const now=performance.now(),box=shops.find(s=>s.cost==1200);
 for(const p of bots()){if(p.pts===undefined){p.pts=500;arm(p,0)}if(p.hp<=0){p.chest=null;continue}
  // o'qi tugasa: sandiq, yoki 500 ga o'q, bo'lmasa to'pponcha
  if(p.mag<=0&&!(p.rl>0)){if(p.res>0)p.rl=1.8;
   else if(p.pts>=1200&&box){if(!p.chest)p.next=0}
   else if(p.pts>=500){p.pts-=500;p.res=G[p.gun][4];p.rl=1.8}
   else if(p.gun!=0){arm(p,0,48)}
   else if(!p.dry)p.dry=now+20000;else if(now>p.dry){p.dry=0;p.res=24;p.rl=1.8}}
  if(!p.chest&&box&&p.pts>=1200&&now>(p.next||0)&&!(box.busy>now)){p.chest=box;p.until=now+30000}
  if(!p.chest)continue;
  if(now>p.until){p.chest=null;p.next=now+20000;continue}
  if(Math.hypot(p.x-p.chest.x,p.z-p.chest.z)<2.4&&(p.y||0)<1.5){p.pts-=1200;arm(p,1+Math.random()*11|0);p.chest.open=1.5;p.chest=null;p.next=now+45000;window.mxBox&&mxBox(p)}}},250);
const bs=botStep;botStep=function(dt){bs(dt);if(MODE!='zm'||!window.zPath)return;
 for(const p of bots()){if(!p.chest||p.hp<=0)continue;const w=zPath(p,p.chest);if(!w)continue;const dx=w.x-p.x,dz=w.z-p.z,d=Math.hypot(dx,dz);if(d<.05)continue;const s=Math.min(d,2.4*dt);move(p,dx/d*s,dz/d*s);if(w.y!==undefined)p.y=floorAt(p.x,p.z,p.y||0)}};
})();
