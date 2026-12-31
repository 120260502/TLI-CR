const C='tlicr-17',B='ocrdata-1',F=['./','lib.js','ocr.js','ocr-worker.js','sync.js','app.js','logo.webp','manifest.webmanifest','icon-192.png','icon-512.png'],O=['ocr-run.js','ocr-run.mjs','ocr-run.wasm','ocr-det.onnx','ocr-rec.onnx','ocr-dict.txt'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const x of await caches.keys())if(x.startsWith('tlicr-')&&x!==C||x.startsWith('ocrdata-')&&x!==B)await caches.delete(x);await clients.claim()})()));
// 程式先抓新版，沒網路才用存檔；辨識資料很大，第一次辨識時下載一次，之後更新 App 也不用重抓
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const nav=r.mode==='navigate',big=O.some(x=>u.pathname.endsWith('/'+x)),net=async()=>{const x=await fetch(nav?r.url:r,{cache:'no-cache'});if(x.ok){const y=x.clone();e.waitUntil(caches.open(big?B:C).then(c=>c.put(nav?'./':r,y)).catch(()=>{}))}return x};
e.respondWith((async()=>{const h=async()=>caches.match(nav?'./':r,{ignoreSearch:true});if(big)return(await h())||net();try{return await net()}catch{return(await h())||Response.error()}})())});
