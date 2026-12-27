// Only cache this topic's static files. External covers and video stay online.
const build = 'mobile-20261228-01';
const prefix = 'lone-health-';
const cacheName = prefix+build;
const assets = ['index.html','health.css','study.css','health.js','study.js','films.js','study-data.js','cover.jpg'];
const scope = self.registration.scope;
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(name=>new Request(new URL(name,scope),{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(name=>name.startsWith(prefix)&&name!==cacheName).map(name=>caches.delete(name)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||!url.href.startsWith(scope))return;
 const name=url.pathname.slice(new URL(scope).pathname.length)||'index.html';
 if(!assets.includes(name))return;
 event.respondWith(caches.open(cacheName).then(cache=>cache.match(new URL(name,scope))).then(response=>response||fetch(event.request)));
});
