// Réseau d'abord, copie locale si hors connexion
const C="atelier-v6";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./index.html","./manifest.webmanifest","./pelote-192.png","./caprasimo.woff2","./figtree-400.woff2","./figtree-600.woff2"]))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
 .catch(()=>caches.match(e.request,{ignoreSearch:true})))});
