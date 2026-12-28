const C='visaro-root-v12';
const FILES=['./','./index.html','./logo.png','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./manifest.webmanifest',
'./pose_hello.png','./pose_point.png','./pose_think.png','./pose_doc.png','./pose_cheer.png','./pose_sorry.png','./pose_pass.png','./face.png','./face_head.png','./pose_front.png',
'./ai.js','./bow_0.png','./bow_1.png','./bow_2.png','./bow_3.png','./bow_4.png','./bow_5.png','./bow_6.png','./bow_7.png','./bow_8.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return res}).catch(()=>caches.match('./index.html'))))});
