const CACHE="elementra-1797774084970";
const SHELL=["./","./index.html","./atom.svg","./manifest.webmanifest","./icon-192.png","./icon-512.png","./elements.json","./assets/index-CpfxcUjK.js","./assets/index-D8PdKq_d.css"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('elementra-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(request.mode==='navigate')return await cache.match('./index.html')||fetch(request);
  const cached=await cache.match(request,{ignoreVary:true});if(cached)return cached;
  const response=await fetch(request);if(response.ok&&url.pathname.includes('/assets/'))await cache.put(request,response.clone());return response;
 })());
});
