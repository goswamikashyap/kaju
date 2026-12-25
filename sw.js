self.addEventListener('install',e=>{e.waitUntil(caches.open('k').then(c=>c.addAll(['./','index.html','manifest.json'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open('k').then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r)))});
