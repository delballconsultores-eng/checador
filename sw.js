// Guarda la página y los modelos en la tablet para que abra aunque no haya internet.
const V='kk-chk-v10',FILES=['./','./index.html','./face-api.js','./manifest.json','./icon-192.png','./icon-512.png','./models/tiny_face_detector_model-weights_manifest.json','./models/tiny_face_detector_model.bin','./models/face_landmark_68_model-weights_manifest.json','./models/face_landmark_68_model.bin','./models/face_recognition_model-weights_manifest.json','./models/face_recognition_model.bin'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put(e.request,cp));return x}).catch(()=>caches.match('./index.html'))))});
