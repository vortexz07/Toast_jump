/* Toast Jump – Offline-Cache. Bei Änderungen an Dateien die Version V erhöhen. */
const V="toastjump-flat-v5";
const FILES=["./","index.html","style.css","storage.js","leaderboard.js","game.js","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).pathname.startsWith("/api/"))return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{
      if(r&&r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(ch=>ch.put(e.request,c))}
      return r;
    }).catch(()=>hit);
    return hit||net;
  }));
});
