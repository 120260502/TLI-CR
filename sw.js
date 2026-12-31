const C='tlicr-10',F=['./','lib.js','ocr.js','sync.js','app.js','logo.webp','manifest.webmanifest','icon-192.png','icon-512.png'],O=['ocr-main.js','ocr-worker.js','ocr-core.js','ocr-eng.json','ocr-chi_tra.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(F);c.addAll(O).catch(()=>{})}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const x of await caches.keys())if(x.startsWith('tlicr-')&&x!==C)await caches.delete(x);await clients.claim()})()));
// 程式先抓新版，沒網路才用存檔；辨識檔很大，先用存檔
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const nav=r.mode==='navigate',big=O.some(x=>u.pathname.endsWith('/'+x)),net=async()=>{const x=await fetch(nav?r.url:r,{cache:'no-cache'});if(x.ok)(await caches.open(C)).put(nav?'./':r,x.clone());return x};
e.respondWith((async()=>{const h=async()=>caches.match(nav?'./':r,{ignoreSearch:true});if(big)return(await h())||net();try{return await net()}catch{return(await h())||Response.error()}})())});
