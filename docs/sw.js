const CACHE="ojt-tracker-download-shell-v231-frame-guard-footer-v3";
const SHELL=["./","index.html","workspace.html","frame-guard.js","manifest.webmanifest","pwa-icon-192.png","pwa-icon-512.png","apple-touch-icon.png","app.js","tanaw.js","model-adapter.js","external-research-models.js","research-model-worker.js","research-model-ui.js","i18n.js","style.css","logo.png","credits-developer.jpg","credits-co-developer.jpg","brand-silhouette.svg","release-config.js","release-qr.svg","welcome.js","landing-motion.css","offline.js","drive-api.js","drive-ui.js","privacy.html","terms.html","fonts/InterVariable.woff2","offline-guide.js","ocr/photo-text.js","ocr/photo-text.css","ocr/pdfjs/pdf.min.mjs","ocr/pdfjs/pdf.worker.min.mjs","tour/dashboard-dark.png","tour/dashboard-light.png","tour/progress-dark.png","tour/progress-light.png","tour/requirements-dark.png","tour/requirements-light.png","tour/worklog-dark.png","tour/worklog-light.png"];
const allowed=new Set(SHELL.map(p=>new URL(p,self.registration.scope).pathname));
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(path=>new Request(new URL(path,self.registration.scope),{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("ojt-tracker-download-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==self.location.origin||!allowed.has(u.pathname))return;
 const key=u.origin+u.pathname;
 e.respondWith(fetch(new Request(e.request,{cache:"no-cache"})).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(key,r.clone())}return r}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(key)||new Response("Open Tracker once while online to prepare offline use.",{status:503})}));
});
