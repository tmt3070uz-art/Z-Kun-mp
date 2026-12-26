// Do'stlik so'rovi (o'yinda bo'lmaganda ham saqlanadi): ochiq MQTT brokerlarda "retained" xabar
(()=>{
const F=window.FR;if(!F)return;const ROOT='tungitolqin-fr-7q2x/',enc=new TextEncoder(),dec=new TextDecoder();
const str=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,body)=>{let n=body.length;const l=[];do{let x=n%128;n=n/128|0;l.push(n?x|128:x)}while(n);return new Uint8Array([h,...l,...body])};
const socks=[],pend={};
function open(url){let ws,buf=[],ping;try{ws=new WebSocket(url,'mqtt')}catch(e){return}ws.binaryType='arraybuffer';
 ws.onopen=()=>ws.send(pkt(0x10,[...str('MQTT'),4,2,0,60,...str('tt'+F.id+Math.random().toString(36).slice(2,8))]));
 ws.onmessage=e=>{buf.push(...new Uint8Array(e.data));for(;;){let n=0,m=1,i=1,x;do{if(i>=buf.length)return;x=buf[i++];n+=(x&127)*m;m*=128}while(x&128);if(buf.length<i+n)return;
  const h=buf[0],b=buf.slice(i,i+n);buf=buf.slice(i+n);
  if(h>>4==2){ws.ok=true;socks.push(ws);ws.send(pkt(0x82,[0,1,...str(ROOT+F.id+'/+'),0]));ping=setInterval(()=>ws.send(new Uint8Array([0xc0,0])),30000)}
  else if(h>>4==3){const l=b[0]*256+b[1];got(dec.decode(new Uint8Array(b.slice(2,2+l))).split('/').pop(),dec.decode(new Uint8Array(b.slice(2+l))))}}};
 ws.onclose=()=>{clearInterval(ping);const k=socks.indexOf(ws);if(k>=0)socks.splice(k,1);setTimeout(()=>open(url),5000)}}
const pub=(to,from,obj)=>{socks.forEach(w=>w.readyState==1&&w.send(pkt(0x31,[...str(ROOT+to+'/'+from),...(obj?enc.encode(JSON.stringify(obj)):[])])));return socks.length>0};
const box=document.getElementById('menu').appendChild(document.createElement('div'));box.id='srv';
document.head.appendChild(document.createElement('style')).textContent=`#srv{position:fixed;right:8px;top:56px;z-index:40;display:flex;flex-direction:column;gap:6px;max-height:60%;overflow:auto}
#srv>div{display:flex;gap:8px;align-items:center;background:#000d;color:#fff;border:1px solid #ffc921;border-radius:8px;padding:8px}#srv button{padding:6px 12px;border:0;border-radius:6px;font:700 14px system-ui;background:#3fae8e;color:#fff}`;
function drop(id){if(pend[id]){pend[id].remove();delete pend[id]}}
function got(id,text){if(!/^\d{6}$/.test(id)||id==F.id)return;let m;try{m=JSON.parse(text)}catch(e){return drop(id)}
 const nm=String(m.name||id).slice(0,12);
 if(m.t=='ok'){F.add(id,nm);pub(F.id,id);return}
 if(m.t!='rq'||pend[id])return;
 const ok=()=>{F.add(id,nm);pub(id,F.id,{t:'ok',name:F.name()});pub(F.id,id);drop(id)};
 if(F.has(id))return ok();
 const r=pend[id]=box.appendChild(document.createElement('div'));r.appendChild(document.createElement('b')).textContent=nm;
 r.appendChild(document.createElement('span')).textContent='Do‘stlik so‘rovi';
 for(const[t,f]of[['Qabul qilish',ok],['Rad etish',()=>{pub(F.id,id);drop(id)}]]){const b=r.appendChild(document.createElement('button'));b.textContent=t;b.onclick=f}}
const inp=F.box.querySelector('input');
F.box.querySelector('button').onclick=()=>{const id=inp.value.trim();
 if(!/^\d{6}$/.test(id)||id==F.id)return F.say('Do‘stning 6 xonali ID raqamini yozing');
 if(F.has(id))return F.say('Bu o‘yinchi allaqachon do‘stingiz');
 F.say(pub(id,F.id,{t:'rq',name:F.name()})?'So‘rov yuborildi':'Internetga ulanilmoqda, birozdan so‘ng urining')};
open('wss://broker.emqx.io:8084/mqtt');open('wss://broker.hivemq.com:8884/mqtt');
})();
