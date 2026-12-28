const prefix='koro:'+self.registration.scope+':'
const version=prefix+'e1f27338365f6e5e'
const files=["./","preview-big.webp","preview-roll.webp","preview-snake.webp","preview-gate.webp","preview-zig.webp","preview-loop.webp","preview-slide.webp","preview-hop.webp","preview-part-A.webp","preview-part-B.webp","preview-part-C.webp","preview-part-D.webp","preview-part-E.webp","preview-part-F.webp","preview-part-G.webp","preview-part-H.webp","preview-part-I.webp","preview-part-J.webp","preview-part-K.webp","preview-part-L.webp","assembly-parts.webp","assembly-models.webp","README.md","icon-180.png","icon-192.png","icon-512.png","short-courses.pdf","base.pdf","manifest.webmanifest","course-ai-hand.webp","course-ai-long.webp","course-dish-drop.webp","course-turn-back.webp","course-zigzag.webp","core.js","studioWorker.js","physics.js","NOTICE.txt","studio.js","index.html","studio.html","measure.html","preview-six-level.webp","six-level.html","six-level.json","preview-twin-valley-gentle.webp","twin-valley-gentle.html","twin-valley-gentle.json","preview-twin-valley-tower.webp","twin-valley-tower.html","twin-valley-tower.json","reader.js"]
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

