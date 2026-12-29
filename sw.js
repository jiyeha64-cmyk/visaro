const C='visaro-root-v23';
const FILES=['./','./index.html','./logo.png','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./manifest.webmanifest',
'./pose_hello.png','./pose_point.png','./pose_think.png','./pose_doc.png','./pose_cheer.png','./pose_sorry.png','./pose_pass.png','./face.png','./face_head.png','./pose_front.png',
'./ai.js','./bow_0.png','./bow_1.png','./bow_2.png','./bow_3.png','./bow_4.png','./bow_5.png','./bow_6.png','./bow_7.png','./bow_8.png'];
/* 설치할 때는 브라우저에 남은 옛 파일 대신 서버에서 새로 받아요 */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=(await caches.keys()).filter(k=>/^visaro-root-v(\d+)$/.test(k)&&k!==C);
  /* 저장된 화면을 먼저 보여 주던 예전 버전에서 넘어올 때만 한 번 새로고침 */
  const old=ks.some(k=>+k.match(/^visaro-root-v(\d+)$/)[1]<=17);
  await Promise.all(ks.map(k=>caches.delete(k)));await self.clients.claim();
  if(old)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})())});
/* 화면과 코드: 인터넷이 되면 최신 파일, 안 되거나 4초 넘게 걸리면 저장해 둔 파일. 그림: 저장해 둔 파일 먼저 */
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const save=res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return res};
  const kept=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('./index.html'):undefined));
  if(r.mode==='navigate'||/\.(html|js|webmanifest)$/.test(new URL(r.url).pathname)){
    const net=fetch(r.url,{cache:'no-cache'}).then(save);
    const slow=new Promise(ok=>setTimeout(ok,4000)).then(kept).then(x=>x||net);
    e.respondWith(Promise.race([net,slow]).catch(()=>kept().then(x=>x||Response.error())));
  }else e.respondWith(kept().then(x=>x||fetch(r).then(save)));
});
