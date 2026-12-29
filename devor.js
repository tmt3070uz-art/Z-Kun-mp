// BuShaxar devoridagi rasm/video: parol bilan almashtiriladi va boshqalarga ham yuboriladi
const DEVOR=['devor.jpg'];
(()=>{
const HASH=3150792996,MAX=15e6,hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
let mesh2=null,mesh=null,cur=null,mine={v:0,file:null},url=null;const cache={};
function media(u,video){if(cache[u])return cache[u];const e=document.createElement(video?'video':'img');
 if(video){e.muted=true;e.loop=e.playsInline=true}e.src=u;const t=video?new T.VideoTexture(e):new T.Texture(e);t.minFilter=T.LinearFilter;t.generateMipmaps=false;
 if(!video)e.onload=()=>t.needsUpdate=true;return cache[u]={e,t,v:video}}
// ovoz: 1 m da to'liq, 5 m da past, 6 m dan keyin eshitilmaydi
const vol=d=>d<=1?1:d<=5?1-(d-1)*.21:d<6?.16*(6-d):0;
function tick(){if(!mesh)return;const here=on&&PM().n=='Nuketown';
 const m=mine.file?media(url,mine.file.type.startsWith('video')):media(DEVOR[0],/\.(mp4|webm)$/i.test(DEVOR[0]));
 if(cur&&cur!==m&&cur.v)cur.e.pause();cur=m;
 if(m.v){if(!here){m.e.pause();return}
  if(!m.g&&AC){m.g=AC.createGain();m.g.gain.value=0;AC.createMediaElementSource(m.e).connect(m.g).connect(AC.destination);m.e.muted=false}
  if(m.g)m.g.gain.value=vol(Math.hypot(me.x+4.6,me.z+1.2));
  if(m.e.paused)m.e.play().catch(()=>{m.e.muted=true;m.g=m.g||null;m.e.play().catch(()=>{})})}
 const w=m.v?m.e.videoWidth:m.e.naturalWidth,h=m.v?m.e.videoHeight:m.e.naturalHeight;mesh.visible=!!w;mesh2.visible=!!w;if(!w)return;
 const k=Math.min(1.5/w,1.75/h);mesh.scale.set(w*k,h*k,1);mesh2.scale.copy(mesh.scale);
 if(mesh.material.map!==m.t){mesh.material.map=m.t;mesh.material.needsUpdate=true}}
addEventListener('pointerdown',()=>{if(cur&&cur.v&&cur.g)cur.e.muted=false},true);
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;lm(i);if(PM().n!='Nuketown')return;
 mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial());mesh.position.set(-4.99,2.02,-2.73);mesh.rotation.y=Math.atan2(.03,-1);mesh2=new T.Mesh(mesh.geometry,mesh.material);mesh2.position.set(-4.28,2.02,.37);mesh2.rotation.y=Math.atan2(.47,.88);mesh.visible=mesh2.visible=false;S.add(mesh,mesh2);tick()};
setInterval(tick,100);
const db=f=>{try{const r=indexedDB.open('tt_devor',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>f(r.result.transaction('f','readwrite').objectStore('f'))}catch(e){}};
function set(v,file,save){if(url){if(cur&&cur.v)cur.e.pause();delete cache[url];URL.revokeObjectURL(url);url=null}
 mine={v,file};if(file)url=URL.createObjectURL(file);if(save)db(s=>s.put(mine,'w'));tick()}
db(s=>{const q=s.get('w');q.onsuccess=()=>q.result&&q.result.v>mine.v&&set(q.result.v,q.result.file)});
// ---- o'yindagilarga yuborish (PeerJS) ----
const seen=new Map();
async function push(c){const{v,file}=mine;const buf=file?await file.arrayBuffer():null;if(c.open)c.send({t:'wall',v,buf,type:file?file.type:''})}
const links=()=>isHost?conns:hostC?[hostC]:[];
function got(c,d){if(!d)return;const st=seen.get(c);
 if(d.t=='wv'&&mine.v>d.v&&st.sent!==mine.v){st.sent=mine.v;push(c)}
 if(d.t=='wall'&&d.v>mine.v&&(!d.buf||(d.buf.byteLength<=MAX&&/^(image|video)\//.test(d.type)))){
  st.sent=d.v;set(d.v,d.buf?new Blob([d.buf],{type:d.type}):null,true);if(isHost)conns.forEach(o=>{if(o!==c){seen.get(o)&&(seen.get(o).sent=d.v);push(o)}})}}
let n=0;setInterval(()=>{n++;for(const c of links()){if(!c.open)continue;let st=seen.get(c);const first=!st;
 if(first){seen.set(c,st={});c.on('data',d=>got(c,d))}if(first||n%5==0)c.send({t:'wv',v:mine.v})}},1000);
// ---- rasm: ochiq serverda saqlanadi, o'yinda birga bo'lmaganlar ham ko'radi ----
let netV=0,pending=null;
window.wallGot=m=>{if(!m||!(m.v>mine.v))return;netV=m.v;if(!m.d)return set(m.v,null,true);
 if(String(m.d).startsWith('data:image/'))fetch(m.d).then(r=>r.blob()).then(b=>{if(m.v>mine.v)set(m.v,b,true)})};
setInterval(()=>{if(pending&&window.MQ&&MQ('wall','img',pending))pending=null},2000);
function small(file){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(file);im.onerror=no;im.onload=()=>{const k=Math.min(1,960/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.75))};im.src=u})}
// ---- sozlamalar: parol ----
const sec=document.querySelector('#set .cols').appendChild(document.createElement('section'));
const el_=(tag,text,fn)=>{const e=sec.appendChild(document.createElement(tag));if(text)e.textContent=text;if(fn)e.onclick=fn;return e};
el_('h3','Devordagi rasm');const pw=el_('input');pw.type='password';pw.placeholder='Parol';pw.style.cssText='touch-action:auto;padding:8px;font-size:16px;border-radius:6px;border:0';
const note=el_('small');let open_=false;const hid=[];
const inp=document.createElement('input');inp.type='file';inp.accept='image/*,video/*';
inp.onchange=async()=>{const f=inp.files[0];if(!f||!open_)return;const v=Date.now();
 if(f.type.startsWith('video')){if(f.size>MAX)return note.textContent='Video 15 MB dan kichik bo‘lsin';set(v,f,true);note.textContent='Video o‘yinga kirganlarga yuboriladi'}
 else try{const d=await small(f);const b=await(await fetch(d)).blob();set(v,b,true);pending={v,d};note.textContent='Rasm hammaga yuborildi'}catch(e){note.textContent='Bu faylni ochib bo‘lmadi'}
 links().forEach(c=>{if(c.open){seen.get(c)&&(seen.get(c).sent=v);push(c)}})};
const unlock=el_('button','Ochish',()=>{if(hash(pw.value.trim())!==HASH)return note.textContent='Noto‘g‘ri parol';open_=true;pw.value='';note.textContent='';hid.forEach(b=>b.hidden=false);pw.hidden=unlock.hidden=true});
hid.push(el_('button','Rasm yoki video tanlash',()=>{inp.value='';inp.click()}),el_('button','Asl rasm',()=>{const v=Date.now();set(v,null,true);pending={v,d:''};links().forEach(c=>c.open&&push(c))}));hid.forEach(b=>b.hidden=true);
// ---- sozlamalarni barmoq bilan surish ----
const box=document.getElementById('set');let y=null,moved=0;
document.head.appendChild(document.createElement('style')).textContent='#set{position:fixed!important;inset:0!important;overflow-y:auto!important;justify-content:flex-start!important;padding-bottom:90px!important}#set section button[hidden]{display:none}';
box.addEventListener('touchstart',e=>{y=e.touches[0].clientY;moved=0},{passive:true});
box.addEventListener('touchmove',e=>{if(y===null||e.target.type=='range')return;const ny=e.touches[0].clientY;box.scrollTop+=y-ny;moved+=Math.abs(y-ny);y=ny;e.preventDefault()},{passive:false});
box.addEventListener('click',e=>{if(moved>10){e.stopPropagation();e.preventDefault()}moved=0},true);
})();
