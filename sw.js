const prefix='koro:'+self.registration.scope+':'
const version=prefix+'355b0c989b1e3bc9'
const files=["./","preview-big.webp","preview-roll.webp","preview-snake.webp","preview-gate.webp","preview-zig.webp","preview-loop.webp","preview-slide.webp","preview-hop.webp","README.md","icon-180.png","icon-192.png","icon-512.png","short-courses.pdf","base.pdf","big-goal.pdf","big-measure.pdf","manifest.webmanifest","core.js","NOTICE.txt","reader.js","studio.js","index.html","studio.html","measure.html"]
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 event.respondWith((async()=>{
  const cache=await caches.open(version)
  const response=await cache.match(req,{ignoreSearch:true})
  if(!response)return fetch(req)
  const range=req.headers.get('range')
  if(!range)return response
  const m=/^bytes=(\d+)-(\d*)$/.exec(range)
  if(!m)return response
  const blob=await response.blob()
  const start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),blob.size-1):blob.size-1
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}})
  return new Response(blob.slice(start,end+1),{status:206,headers:{'Content-Type':blob.type,'Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Accept-Ranges':'bytes'}})
 })())
})

