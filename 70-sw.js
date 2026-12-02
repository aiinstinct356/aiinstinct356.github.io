const CACHE='pi-bandit-v1';const N=11;
const MIME={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',json:'application/json',webmanifest:'application/manifest+json',mp3:'audio/mpeg',ogg:'audio/ogg',wav:'audio/wav',txt:'text/plain'};
async function unpack(buf){
  const dv=new DataView(buf),u8=new Uint8Array(buf);
  let e=buf.byteLength-22; while(e>0&&dv.getUint32(e,true)!==0x06054b50)e--;
  const n=dv.getUint16(e+10,true); let p=dv.getUint32(e+16,true); const cache=await caches.open(CACHE);
  for(let i=0;i<n;i++){
    const size=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
    const name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl)); p+=46+nl+xl+cl;
    if(name.endsWith('/'))continue;
    const lnl=dv.getUint16(off+26,true),lxl=dv.getUint16(off+28,true),start=off+30+lnl+lxl;
    const ext=name.split('.').pop().toLowerCase();
    await cache.put('/'+name,new Response(u8.slice(start,start+size),{headers:{'content-type':(u8[start]===0x52&&u8[start+1]===0x49&&u8[start+2]===0x46&&u8[start+3]===0x46)?'image/webp':(MIME[ext]||'application/octet-stream')}}));
  }
}
self.addEventListener('install',e=>{e.waitUntil((async()=>{const parts=[];for(let i=0;i<N;i++){const r=await fetch('/s'+(i<10?'0'+i:i)+'.bin');parts.push(new Uint8Array(await r.arrayBuffer()));}let tot=0;parts.forEach(a=>tot+=a.length);const all=new Uint8Array(tot);let o=0;parts.forEach(a=>{all.set(a,o);o+=a.length;});await unpack(all.buffer);await self.skipWaiting();})());});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(u.origin!==location.origin)return;
  let path=u.pathname; if(path==='/play'||path==='/play/')path='/index.html';
  if(path==='/'||path==='/sw.js'||/^\/s\d\d\.bin$/.test(path))return;
  e.respondWith((async()=>{const c=await caches.open(CACHE);const m=await c.match(path);return m||fetch(e.request);})());
});
