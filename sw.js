const C="inspecao-oae-v22";
const A=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
async function baixa(c,u){let r=await fetch(new Request(u,{cache:"reload"}));if(!r.ok)throw new Error(u);if(r.redirected)r=new Response(await r.blob(),{status:200,headers:r.headers});await c.put(u,r)}
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>baixa(c,u)))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;if(new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match("./index.html"))))});
