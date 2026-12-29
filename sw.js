// Campus Plate as an app: opens without internet, keeps dish photos and the price table that were already seen.
// The page itself always comes from the network first, so a new version shows up the next time the site or app is opened.
const V='cp-1',SHELL=V+'-shell',PHOTOS='cp-photos',FONTS='cp-fonts',MAX_PHOTOS=80;
const CORE=['/','/manifest.webmanifest','/logo-mark.webp','/hero-logo.webp','/favicon.png?v=2','/icons/icon-192.png','/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cp-')&&![SHELL,PHOTOS,FONTS].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=async(name,key,res)=>{const c=await caches.open(name);await c.put(key,res);if(name===PHOTOS){const ks=await c.keys();await Promise.all(ks.slice(0,Math.max(0,ks.length-MAX_PHOTOS)).map(k=>c.delete(k)))}};
// Network first; the saved copy only when there is no connection (or, for the page, no answer within `wait` ms).
async function netFirst(e,key,wait){
  const saved=await caches.match(key,{cacheName:SHELL});
  const net=fetch(e.request).then(r=>{if(r.ok&&r.type==='basic')e.waitUntil(put(SHELL,key,r.clone()));return r});
  if(!saved)return net;net.catch(()=>{});
  return Promise.race([net.catch(()=>saved),...(wait?[new Promise(r=>setTimeout(()=>r(saved),wait))]:[])]);
}
async function cacheFirst(e,name,good){const hit=await caches.match(e.request,{cacheName:name});if(hit)return hit;const r=await fetch(e.request);if(good(r))e.waitUntil(put(name,e.request,r.clone()));return r}
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(cacheFirst(e,FONTS,r=>r.ok));return}
  if(u.origin!==self.location.origin)return;
  if(q.mode==='navigate'){if(u.pathname==='/'||u.pathname==='/index.html')e.respondWith(netFirst(e,'/',6000));return}
  if(u.pathname==='/api/dish-image'){e.respondWith(cacheFirst(e,PHOTOS,r=>r.ok&&(r.headers.get('content-type')||'').startsWith('image/')));return}
  if(u.pathname==='/api/ingredients'){e.respondWith(netFirst(e,'/api/ingredients',0));return}
  if(u.pathname.startsWith('/api/'))return;
  if(/\.(png|webp|jpg|webmanifest)$/.test(u.pathname))e.respondWith(netFirst(e,u.pathname+u.search,2500));
});
