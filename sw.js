const C='qcm-epals-1',F=['./','index.html','questions.js','manifest.webmanifest','police-400.woff2','police-700.woff2','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qcm-epals-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Affiche la copie locale tout de suite, puis la met a jour en arriere-plan pour la prochaine ouverture.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const net=fetch(r,{cache:'no-cache'}).then(async s=>{if(s.ok)await (await caches.open(C)).put(r,s.clone());return s});
 e.waitUntil(net.catch(()=>{}));e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||net))});
