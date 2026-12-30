/* Keeps the whole app on the phone so it opens without a connection. Change VERSION whenever any file changes. */
const VERSION='9227ef2a54',CACHE='metro-guide-'+VERSION,FILES=["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "favicon-32.png", "icon-192.png", "icon-512.png", "icon.svg", "maskable-512.png", "figtree.woff2", "noto-sans-kannada-kannada-400-normal.woff2", "noto-sans-kannada-kannada-600-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('metro-guide-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){ /* newest page when online, saved page when offline or slow */
  e.respondWith((async()=>{const saved=await caches.match('./',{cacheName:CACHE}),net=fetch(q).then(r=>{if(!r.ok)throw 0;return r});net.catch(()=>{});
   if(!saved)return net;try{return await Promise.race([net,new Promise((_,n)=>setTimeout(n,2500))])}catch(x){return saved}})());return}
 e.respondWith(caches.match(q,{cacheName:CACHE}).then(r=>r||fetch(q)))});
