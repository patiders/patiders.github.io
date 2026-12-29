/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
// Ağ varsa hep güncel dosya gelir, ağ yoksa son kopya açılır.
const D='almanca-1',L=['./index.html','./stil.css','./veri.js','./cekirdek.js','./uygulama.js','../tema.js','./b.woff2','./be.woff2','./i.woff2','./ie.woff2','./simge.png','./uygulama.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(D).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('almanca-')&&x!==D).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(D).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))))});
