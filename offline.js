const base=self.registration.scope
const prefix='smashcat:'+base+':'
const version=prefix+'3de8f0df2e8dd9c9'
const digest={"app.webmanifest":"sha256-IkgFE1GtUkc+lUgf4VC6XeydE+C1Gd64uVJg4DriY+8=","index.html":"sha256-fIetOYBgK7nnUmW32RSUiUaMkH15uTBLiXoVo67z1rM=","cat-180.png":"sha256-Z/Bt8K7upQxkHPpu+2TQGibMah88nJ0mEEiOs04+YPM=","cat-192.png":"sha256-16J7pBdkrI9diFbebFj+iRgUjuIeyLkQAytx9UGAx2s=","cat-512.png":"sha256-DOlsdl+9uJmHofJ1qoS0Tn28ur1Xk8rojRohIR1cr8Y="}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 const requests=Object.entries(digest).map(([file,integrity])=>new Request(new URL(file,base),{cache:'reload',integrity}))
 await cache.addAll(requests)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 if(url.origin!==self.location.origin)return
 if(url.search==='?v=70Team')url.search=''
 const name=url.href===base?'index.html':Object.keys(digest).find(file=>new URL(file,base).href===url.href)
 if(!name)return
 e.respondWith(caches.open(version).then(cache=>cache.match(new URL(name,base).href)).then(hit=>hit||fetch(e.request)))
})
