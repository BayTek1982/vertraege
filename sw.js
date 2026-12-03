// Vertrags-Wächter – Service Worker: App läuft auch ohne Internet
const CACHE='vertraege-v1';
const DATEIEN=['./','index.html','manifest.json','favicon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DATEIEN)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const url=new URL(r.url);
  if(url.origin===location.origin&&(r.mode==='navigate'||url.pathname.endsWith('.html'))){
    // Seite: zuerst Netz (für Updates), sonst Zwischenspeicher
    e.respondWith(fetch(r).then(res=>{const k=res.clone();caches.open(CACHE).then(c=>c.put('index.html',k));return res}).catch(()=>caches.match('index.html')));return}
  // Rest (Symbole, Schriften): zuerst Zwischenspeicher
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const k=res.clone();caches.open(CACHE).then(c=>c.put(r,k))}return res})));
});
