const prefix='smashcat:'+self.registration.scope+':'
const version=prefix+'fa97772847c1'
const files=['index.html','app.webmanifest','cat-192.png','cat-512.png','cat-180.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const base=self.registration.scope
 const url=new URL(e.request.url)
 if(url.origin!==self.location.origin)return
 const name=url.href===base?'index.html':files.find(file=>new URL(file,base).href===url.href)
 if(!name)return
 e.respondWith(caches.open(version).then(c=>c.match(new URL(name,base).href)).then(hit=>hit||fetch(e.request)))
})
