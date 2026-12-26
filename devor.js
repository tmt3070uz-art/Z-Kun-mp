// BuShaxar devoridagi rasm/video.
// Hammaga ko'rinadigan fayllar. Bir nechta yozsangiz har 10 soniyada almashadi, masalan: ['devor.jpg','kino.mp4']
const DEVOR=['devor.jpg'];
(()=>{
const W=2.5,H=1.75,cache={};let mesh=null,mine=null,idx=0,cur=null;
const isVid=(u,type)=>type?type.startsWith('video'):/\.(mp4|webm|mov)$/i.test(u);
function media(u,type){if(cache[u])return cache[u];const v=isVid(u,type),e=document.createElement(v?'video':'img');
 if(v){e.muted=e.loop=e.playsInline=true}e.src=u;const t=v?new T.VideoTexture(e):new T.Texture(e);t.minFilter=T.LinearFilter;t.generateMipmaps=false;
 if(!v)e.onload=()=>t.needsUpdate=true;return cache[u]={e,t,v}}
function tick(){if(!mesh)return;const m=mine?media(mine.url,mine.type):media(DEVOR[idx%DEVOR.length]);
 if(cur&&cur!==m&&cur.v)cur.e.pause();cur=m;if(m.v&&m.e.paused&&on)m.e.play().catch(()=>{});
 const w=m.v?m.e.videoWidth:m.e.naturalWidth,h=m.v?m.e.videoHeight:m.e.naturalHeight;mesh.visible=!!w;if(!w)return;
 // nisbat saqlanadi, devorga sig'adigan eng katta o'lcham
 const k=Math.min(W/w,H/h);mesh.scale.set(w*k,h*k,1);
 if(mesh.material.map!==m.t){mesh.material.map=m.t;mesh.material.needsUpdate=true}}
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;lm(i);if(PM().n!='Nuketown')return;
 mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial());mesh.position.set(7.02,1.24,-9.13);mesh.rotation.y=Math.atan2(-.975,.22);mesh.visible=false;S.add(mesh);tick()};
setInterval(tick,500);setInterval(()=>idx++,10000);
// telefondan tanlash (faqat shu telefonda ko'rinadi), IndexedDB da saqlanadi
const db=f=>{try{const r=indexedDB.open('tt_devor',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>f(r.result.transaction('f','readwrite').objectStore('f'))}catch(e){}};
function use(file){if(mine){URL.revokeObjectURL(mine.url);delete cache[mine.url]}mine=file?{url:URL.createObjectURL(file),type:file.type}:null;tick()}
db(s=>{const q=s.get('v');q.onsuccess=()=>q.result&&use(q.result)});
const sec=document.querySelector('#set .cols').appendChild(document.createElement('section'));sec.innerHTML='<h3>Devordagi rasm</h3>';
const inp=document.createElement('input');inp.type='file';inp.accept='image/*,video/*';
inp.onchange=()=>{const f=inp.files[0];if(!f)return;use(f);db(s=>s.put(f,'v'))};
for(const[t,f]of[['Rasm yoki video tanlash',()=>{inp.value='';inp.click()}],['Asl rasm',()=>{use(null);db(s=>s.delete('v'))}]]){const b=sec.appendChild(document.createElement('button'));b.textContent=t;b.onclick=f}
})();
