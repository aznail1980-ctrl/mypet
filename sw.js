/* 인터넷이 없어도 열리게 한다. 늘 새것을 먼저 받고, 못 받으면 남겨 둔 것을 쓴다. 날씨 등 바깥 주소는 건드리지 않는다 */
const N='mypet';
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(['./','icon-180.png','icon-512.png','manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(N),k=r.mode==='navigate'?'./':r,t=new AbortController(),w=setTimeout(()=>t.abort(),4000);
  try{const a=await fetch(r.url,{signal:t.signal,cache:'no-cache'});if(a.ok){c.put(k,a.clone());return a}return await c.match(k)||a}catch(x){return await c.match(k)||Response.error()}finally{clearTimeout(w)}})())});
