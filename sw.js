const C="wild-words-v6",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"}))).then(()=>c.add("music.mp3").catch(()=>{}))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("wild-words-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
e.respondWith(caches.open(C).then(async c=>{
const hit=await c.match(e.request,{ignoreSearch:e.request.mode==="navigate"});
const net=fetch(e.request).then(r=>{if(r.status===200||r.type==="opaque")c.put(e.request,r.clone());return r});
if(hit){e.waitUntil(net.catch(()=>{}));return hit}
return net.catch(async()=>(e.request.mode==="navigate"&&await c.match("index.html"))||Response.error())}))});
