// O'lim jangi yakuni: yashil fonsiz video, hisob, Menyu / Yana o'ynash
(()=>{
const d=document.body.appendChild(document.createElement('div'));d.id='nat';
d.innerHTML='<canvas width="906" height="810"></canvas><div class="sc"><b></b><i>:</i><b></b></div><div class="bt"><button>Menyu</button><button>Yana o‘ynash</button></div>';
document.head.appendChild(document.createElement('style')).textContent=`#nat{position:fixed;inset:0;z-index:80;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1.5vh;background:#000d}
#nat canvas{width:min(92vw,66vh);aspect-ratio:1208/1080}#nat .sc{display:flex;gap:16px;font:900 min(13vh,64px) Impact,sans-serif;color:#fff}#nat .sc i{font-style:normal}
#nat .bt{display:flex;gap:14px}#nat button{min-width:140px;padding:13px 18px;border:0;border-radius:8px;font:800 17px system-ui;background:#e8e4d0;color:#141d1a;touch-action:manipulation}
#nat button+button{background:#ffc921}#nat button.on{outline:4px solid #4caf50;opacity:.7}`;
const cv=d.querySelector('canvas'),[bm,ba]=d.querySelectorAll('button');
const vid=['galaba.mp4','maglubiyat.mp4'].map(s=>{const v=document.createElement('video');v.src=s;v.preload='auto';v.playsInline=true;return v});
addEventListener('pointerdown',()=>vid.forEach(v=>{v.muted=true;v.play().then(()=>{if(v!==cur){v.pause();v.currentTime=0}v.muted=false}).catch(()=>{})}),{once:true,capture:true});
const gl=cv.getContext('webgl');
if(gl){const p=gl.createProgram();[[35633,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0,1);}'],
 [35632,'precision mediump float;varying vec2 u;uniform sampler2D s;void main(){vec3 c=texture2D(s,u).rgb;float m=max(c.r,c.b),k=c.g-m,al=1.-smoothstep(.1,.55,k);c.g=min(c.g,m);if(u.x<.015||u.x>.985||u.y<.015||u.y>.985)al=0.;al*=step(.06,al);gl_FragColor=vec4(c*al,al);}']]
 .forEach(([t,src])=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)});gl.linkProgram(p);gl.useProgram(p);
 gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,1,-1,-1,1,1,1]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
 gl.bindTexture(3553,gl.createTexture());for(const[k,v]of[[10242,33071],[10243,33071],[10241,9729]])gl.texParameteri(3553,k,v)}
let cur=null,ended=false,timer=0,votes=new Set(),n0=0;
function draw(){if(!ended)return;requestAnimationFrame(draw);if(gl&&cur.readyState>1){gl.texImage2D(3553,0,6408,6408,5121,cur);gl.drawArrays(5,0,4)}}
const pub=()=>!!peer&&!me.code;
function show(sc){if(ended)return;ended=true;firing=false;votes.clear();n0=conns.length;
 const t=myTeam,col=['#4d9bff','#ff5a4d','#4caf50'];d.querySelector('.sc').innerHTML=[t,...sc.map((_,i)=>i).filter(i=>i!==t)].map(k=>`<b style="color:${col[k]}">${sc[k]}</b>`).join('<i>:</i>');
 bm.className=ba.className='';d.style.display='flex';
 cur=vid[sc[t]>=Math.max(...sc)?0:1];if(gl){gl.clearColor(0,0,0,0);gl.clear(16384)}cur.currentTime=0;cur.muted=false;cur.play().catch(()=>{cur.muted=true;cur.play().catch(()=>{})});draw();
 clearTimeout(timer);
 // yakka/umumiy: 10 s; do'stlar xonasi: xost hal qiladi, mijozda zaxira taymer
 timer=setTimeout(()=>decide('m'),pub()||isHost?10000:13000);
 if(pub()){if(isHost){const p=peer;setTimeout(()=>p.destroy(),1500)}else{const c=hostC;hostC=null;setTimeout(()=>c&&c.close(),300)}}}
const sc0=()=>score.map(()=>0);
function again(){ended=false;clearTimeout(timer);cur.pause();d.style.display='none';score=sc0();endT=0;deadT=0;me.k=me.dn=0;
 for(const p of Object.values(P)){p.k=p.dn=0;if(p.bot){p.hp=100;p.dead=undefined;p.path=[];Object.assign(p,spawnAt(p.team))}}loadout()}
function decide(v){clearTimeout(timer);if(!pub()&&isHost)conns.forEach(c=>c.send({t:'res',v}));
 if(v=='a')again();else setTimeout(()=>location.reload(),400)}
const check=()=>{if(votes.size>conns.length)decide('a')};
function press(v,b){if(!ended||b.className)return;b.className='on';
 if(pub()){if(v=='a')try{sessionStorage.setItem('tt_again','1')}catch(e){}clearTimeout(timer);return location.reload()}
 if(isHost){if(v=='m')return decide('m');votes.add('host');check()}
 else{if(hostC&&hostC.open)hostC.send({t:'ev',v});else location.reload()}}
bm.onclick=()=>press('m',bm);ba.onclick=()=>press('a',ba);
setInterval(()=>{if(ended&&!pub()&&isHost&&conns.length<n0)decide('m')},500);
const hs=hostStep;hostStep=function(dt){if(ended)return;hs(dt);if(MODE=='tdm'&&Math.max(...score)>=30){endT=0;const sc=score.slice();conns.forEach(c=>c.send({t:'end',sc}));show(sc)}};
const st=step;step=function(dt){if(!ended)st(dt)};
const se=showEnd;showEnd=function(){if(!ended)se()};
const hd=onHostData;onHostData=function(c,m){if(m.t=='ev'){if(ended){if(m.v=='m')decide('m');else{votes.add(c.peer);check()}}return}hd(c,m)};
const cd=onClientData;onClientData=function(m){if(m.t=='end'){show(m.sc);return}if(m.t=='res'){if(ended)decide2(m.v);return}cd(m)};
function decide2(v){clearTimeout(timer);v=='a'?again():location.reload()}
// umumiy xonada "Yana o'ynash": yangi o'yin qidiradi
addEventListener('load',()=>setTimeout(()=>{try{if(!sessionStorage.getItem('tt_again'))return;sessionStorage.removeItem('tt_again')}catch(e){return}
 addEventListener('pointerdown',()=>{audio()},{once:true});$('gm').children[1].click();document.querySelector('#menu .L .go').click()},800));
})();
