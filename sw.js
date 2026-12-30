// Dosyaları telefonda saklar; oyun internetsiz de açılır. İnternet varsa arka planda tazeler.
const CACHE='ev-avi-1';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png',
 ...[500,700,800].flatMap(w=>['latin','latin-ext'].map(s=>`fonts/baloo-2-${s}-${w}-normal.woff2`))];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
// Aynı adreste başka uygulamalar var: yalnızca bu oyunun eski kopyaları silinir.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ev-avi-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const old=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
  if(old){e.waitUntil(net.catch(()=>{}));return old}
  return net}))});
