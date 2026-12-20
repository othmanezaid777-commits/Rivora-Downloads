const prefix='rivora-iphone-'+self.registration.scope+'::';
const cacheName=prefix+'d7f806f9b758be7e';
const shell=["app.js", "cinema.css", "cinema.js", "firebase-config.js", "i18n.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "iphone.css", "iphone.js", "lib/jsQR.js", "lib/qrcode.js", "living.css", "manifest.webmanifest", "mark.webp", "rivora-cast.js", "rivora-discover.js", "rivora-ext.css", "rivora-ext.js", "rivora-party.js", "rivora-plans.js", "rivora-tv.js", "rivora-v2.css", "style.css", "tv-config.js"];
const urls=new Set(shell.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell.map(p=>new Request(p,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='activate')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||r.headers.has('Range')||u.origin!==location.origin)return;
 const home=r.mode==='navigate'&&(u.pathname===new URL(self.registration.scope).pathname||u.pathname===new URL('index.html',self.registration.scope).pathname);
 if(!home&&!urls.has(r.url))return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);return await c.match(home?'index.html':r)||fetch(r)})());
});
