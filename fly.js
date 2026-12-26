// VAQTINCHALIK uchish rejimi. O'chirish uchun index.html dagi fly.js qatorini olib tashlang.
(()=>{
let fly=false,dir=0,fy=0,x0=0,z0=0;
const SPEED=14,RISE=8,TOP=60;
const css=document.head.appendChild(document.createElement('style'));
css.textContent=`.flyb{position:fixed;z-index:8;display:none;border:2px solid #fff8;border-radius:50%;background:#000a;color:#fff;font:700 15px system-ui;touch-action:none;user-select:none;-webkit-user-select:none}
#flyt{left:12px;top:36%;width:74px;height:74px}#flyu{right:28px;bottom:150px;width:92px;height:92px;font-size:32px}#flyd{right:28px;bottom:40px;width:92px;height:92px;font-size:32px}
body.fly #fire,body.fly #rel,body.fly #jump,body.fly #duck,body.fly #aim,body.fly #swap,body.fly #buy,body.fly #chat,body.fly #mic,body.fly #spk,body.fly #cross,body.fly .slot,body.fly #wheel,body.fly #scope{display:none!important}`;
const btn=(id,text)=>{const b=document.body.appendChild(document.createElement('button'));b.id=id;b.className='flyb';b.textContent=text;
  b.addEventListener('contextmenu',e=>e.preventDefault());return b};
const tb=btn('flyt','✈️ Uchish'),up=btn('flyu','▲'),dn=btn('flyd','▼');

function set(v){
  if(fly==v)return;fly=v;dir=0;document.body.classList.toggle('fly',v);
  tb.textContent=v?'✖ Tushish':'✈️ Uchish';up.style.display=dn.style.display=v?'block':'none';
  firing=false;ads=false;duck=false;slide=0;vy=jy0=0;
  if(v){fy=(me.y||0)+1;x0=me.x;z0=me.z}
  else{gunM.visible=true;
    // zombi xaritasida devor ichiga tushib qolsa, uchgan joyiga qaytadi
    if(MODE!='tdm'&&!PM().climb){me.y=0;if(grid[cz_(me.z)*W+cx_(me.x)]){me.x=x0;me.z=z0}}}
}
const press=(b,f)=>b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();f(e)});
press(tb,()=>set(!fly));
for(const[b,d]of[[up,1],[dn,-1]]){press(b,e=>{dir=d;try{b.setPointerCapture(e.pointerId)}catch(x){}});
  for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>{if(dir==d)dir=0})}

// uchayotganda devorlardan o'tib yuradi
const mv=move;move=function(o,dx,dz){if(!fly||o!==me)return mv(o,dx,dz);
  const k=SPEED/5,r=MODE=='tdm'?PM().r:[-300,300,-250,250];
  o.x=Math.max(r[0],Math.min(r[1],o.x+dx*k));o.z=Math.max(r[2],Math.min(r[3],o.z+dz*k))};
const pl=play;play=function(k,...a){if(fly&&/^st/.test(k))return null;return pl(k,...a)};

const st=step;step=function(dt){
  tb.style.display=on?'block':'none';
  if(fly&&(!on||me.hp<=0))set(false);
  if(!fly)return st(dt);
  firing=false;ads=false;duck=false;slide=0;vy=jy0=0;
  fy=Math.max(0,Math.min(TOP,fy+dir*RISE*dt));me.y=fy;me.fv=0;
  st(dt);
  me.y=fy;me.fv=0;C.position.y=fy+1.6;gunM.visible=false;
};
})();
