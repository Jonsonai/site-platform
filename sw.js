// 先用手機內的檔案開啟（工地訊號弱也不會等），有新版時背景更新，下次開啟生效
const P='site-platform-',C=P+'v7-95718f4c51';const F=['./','./index.html','./schedule.html','./war.html','./three.min.js','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(q).catch(()=>q.mode==='navigate'?caches.match('./index.html'):Response.error())))});
