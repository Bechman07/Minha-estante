const C="estante-v1",SHELL=["./","index.html","manifest.webmanifest","jszip.min.js","purify.min.js","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
if(e.request.method!=="GET"||!(u.origin===location.origin||/cdnjs\.cloudflare|fonts\.(googleapis|gstatic)/.test(u.host)))return;
const save=r=>{if(r.ok||r.type==="opaque"){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
e.respondWith(u.origin===location.origin?fetch(e.request).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(h=>h||fetch(e.request).then(save)))});
