// Offline support. You should not need to edit this file:
// it reads the cache name and picture counts from custom/settings.js.
importScripts('custom/settings.js');
const M=self.MESSAGES,C='custom/',V=M.cacheName||'wordle-kit';
const F=['./','index.html','app.js','manifest.json','icon-180.png','icon-192.png','icon-512.png',
 ...['settings.js','words.txt','guesses.txt','definitions.txt','greetings.txt','nicknames1.txt','nicknames2.txt','wrong.txt','quick.txt','win.txt'].map(f=>C+f),
 C+'img/speaker.jpg',C+'img/hint.jpg'];
for(let i=1;i<=(M.winImages||0);i++)F.push(`${C}img/win/${i}.jpg`);
for(let i=1;i<=(M.lossImages||0);i++)F.push(`${C}img/loss/${i}.jpg`);
// A missing optional file never breaks the install.
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))));self.skipWaiting()});
// Only this copy's own cache is ever touched, so other copies on the same address are safe.
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Online: fetch the latest file and refresh the saved copy. Offline, or if the site errors: use the saved copy.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}else return caches.match(e.request).then(c=>c||r);return r}).catch(()=>caches.match(e.request)))});
