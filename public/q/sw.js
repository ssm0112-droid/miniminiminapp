/* 한 번 연 다음에는 인터넷이 끊겨도 열리게 해요. 인터넷이 되면 언제나 새 판을 먼저 받아요. */
const V='q-2fd8e6e351', FILES=['/q','/q/app.webmanifest','/q/icon-192.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('q-')&&x!==V&&x!=='q-font').map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{ const r=e.request, u=new URL(r.url); if(r.method!=='GET') return;
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){ e.respondWith(caches.open('q-font').then(async c=>{ const m=await c.match(r); if(m) return m; const n=await fetch(r); if(n.ok||n.type==='opaque') c.put(r,n.clone()); return n; })); return; }
  if(u.origin!==location.origin||!(u.pathname==='/q'||u.pathname.startsWith('/q/'))) return;
  if(r.mode==='navigate'){ e.respondWith((async()=>{ const c=await caches.open(V), old=await c.match('/q'); const net=fetch('/q',{cache:'no-cache'}).then(n=>{ if(n.ok) c.put('/q',n.clone()); return n; }); if(!old) return net; return Promise.race([net.catch(()=>old),new Promise(s=>setTimeout(()=>s(old),4000))]).then(x=>x.clone()); })()); return; }
  e.respondWith(caches.match(r).then(m=>m||fetch(r))); });
