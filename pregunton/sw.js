// Subir el número al publicar cambios.
const V='pregunton-2',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// Solo borra cachés propias: el dominio se comparte con otras apps.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pregunton-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Con internet usa siempre la última versión; sin internet, la guardada.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.open(V).then(c=>c.match(e.request,{ignoreSearch:e.request.mode==='navigate'})).then(r=>r||Response.error())));
});
