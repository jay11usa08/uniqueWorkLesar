// Only handle the app entrance. No staff data, session, drawing or API caches.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url),scope=new URL(self.registration.scope)
 if(req.method!=='GET'||req.mode!=='navigate'||url.origin!==scope.origin||
    ![scope.pathname,scope.pathname+'index.html'].includes(url.pathname))return
 e.respondWith(fetch(req,{cache:'no-cache'}).catch(()=>new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unique Laser Work</title>
 <body style="margin:0;background:#f4f8fc;color:#123954;font:16px system-ui;display:grid;place-items:center;min-height:100dvh"><main style="max-width:340px;padding:28px;text-align:center"><b>Unique Laser Work</b><h1>You're offline</h1><p>Connect to the internet to see the latest tasks and sign in.</p><button onclick="location.reload()" style="border:none;border-radius:12px;background:#07577c;color:white;font:inherit;padding:14px 30px">Try again</button></main></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})))
})

self.addEventListener('push',event=>{
 let data
 try{data=event.data.json()}catch{return}
 if(data?.data?.kind!=='work-update')return
 event.waitUntil(self.registration.showNotification('Unique Laser Work',{body:'You have a production update. Sign in to review.',tag:'uw-work'}))
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 e.waitUntil((async()=>{
  const pages=await self.clients.matchAll({type:'window'})
  const page=pages.find(p=>p.url.startsWith(self.registration.scope))
  if(page)return page.focus()
  return self.clients.openWindow(self.registration.scope)
 })())
})
