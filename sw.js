const C='instant-13',F=['./','manifest.json','icone-180.png','icone-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* réseau d'abord, copie gardée si pas de réseau */
addEventListener('fetch',e=>{if(e.request.method!=='GET'||!/^https:\/\/fonts\./.test(e.request.url)&&!e.request.url.startsWith(self.location.origin))return;const own=e.request.url.startsWith(self.location.origin);e.respondWith((own?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
