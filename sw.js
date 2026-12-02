const CACHE='pi-stage1-v6';const NAMES=['55-s00.bin','56-s01.bin','57-s02.bin','66-s03.bin','59-s04.bin','60-s05.bin','62-s06.bin','64-s07.bin','65-s08.bin','67-s09.bin','68-s10.bin','85-s11.bin','70-s12.bin','71-s13.bin','72-s14.bin','73-s15.bin','74-s16.bin','75-s17.bin','76-s18.bin','79-s19.bin','78-s20.bin','80-s21.bin','82-s22.bin','83-s23.bin'];const N=NAMES.length;const DNAMES=['b00.txt','b01.txt','b02.txt','b03.txt','b04.txt','b05.txt','b06.txt'];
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
self.addEventListener('install',e=>{e.waitUntil((async()=>{const parts=[];for(let i=0;i<N;i++){const r=await fetch('/'+NAMES[i]);parts.push(new Uint8Array(await r.arrayBuffer()));}let tot=0;parts.forEach(a=>tot+=a.length);const all=new Uint8Array(tot);let o=0;parts.forEach(a=>{all.set(a,o);o+=a.length;});await unpack(all.buffer);const dp=[];for(const dn of DNAMES){const r=await fetch('/'+dn);const t=(await r.text()).replace(/\s+/g,'');const bin=atob(t);const u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);dp.push(u);}let dt=0;dp.forEach(a=>dt+=a.length);const dall=new Uint8Array(dt);let dof=0;dp.forEach(a=>{dall.set(a,dof);dof+=a.length;});await unpack(dall.buffer);const dp2=[];for(const dn of ['b07.txt','b08.txt','b09.txt']){const r=await fetch('/'+dn);const t=(await r.text()).replace(/\s+/g,'');const bin=atob(t);const u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);dp2.push(u);}let dt2=0;dp2.forEach(a=>dt2+=a.length);const dall2=new Uint8Array(dt2);let dof2=0;dp2.forEach(a=>{dall2.set(a,dof2);dof2+=a.length;});await unpack(dall2.buffer);const dp3=[];for(const dn of ['b10.txt','b11.txt','b12.txt']){const r=await fetch('/'+dn);const t=(await r.text()).replace(/\s+/g,'');const bin=atob(t);const u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);dp3.push(u);}let dt3=0;dp3.forEach(a=>dt3+=a.length);const dall3=new Uint8Array(dt3);let dof3=0;dp3.forEach(a=>{dall3.set(a,dof3);dof3+=a.length;});await unpack(dall3.buffer);const dp4=[];for(const dn of ['b13.txt','b14.txt','b15.txt']){const r=await fetch('/'+dn);const t=(await r.text()).replace(/\s+/g,'');const bin=atob(t);const u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);dp4.push(u);}let dt4=0;dp4.forEach(a=>dt4+=a.length);const dall4=new Uint8Array(dt4);let dof4=0;dp4.forEach(a=>{dall4.set(a,dof4);dof4+=a.length;});await unpack(dall4.buffer);const dp5=[];for(const dn of ['b16.txt','b17.txt','b18.txt']){const r=await fetch('/'+dn);const t=(await r.text()).replace(/\s+/g,'');const bin=atob(t);const u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);dp5.push(u);}let dt5=0;dp5.forEach(a=>dt5+=a.length);const dall5=new Uint8Array(dt5);let dof5=0;dp5.forEach(a=>{dall5.set(a,dof5);dof5+=a.length;});await unpack(dall5.buffer);await self.skipWaiting();})());});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(u.origin!==location.origin)return;
  let path=u.pathname; if(path==='/play'||path==='/play/')path='/index.html';
  if(path==='/'||path==='/sw.js'||/^\/((\d+-)?s\d\d\.bin|b\d\d\.txt)$/.test(path))return;
  e.respondWith((async()=>{const c=await caches.open(CACHE);const m=await c.match(path);return m||fetch(e.request);})());
});
