const CACHE='training-v360';
const CORE=['./','./index.html'];
const OPTIONAL=['./appicon-barbell-2a-512.png','./install-barbell-2b.html','./manifest-barbell-2b.json','./install-barbell-2a.html','./appicon-barbell-2b-192.png','./appicon-barbell-2b-512.png','./appicon-barbell-2a-192.png','./manifest-barbell-2a.json','./version.json','./dialogue-pack.js','./big-cabeza.png','./manifest.json','./icon.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await Promise.allSettled(OPTIONAL.map(x=>c.add(x)));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith('training-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;
 const scope=new URL(self.registration.scope),relative=u.pathname.slice(scope.pathname.length);
 if(!u.pathname.startsWith(scope.pathname))return;
 const root=relative===''||relative==='index.html',install=/^install-[a-z]+-[a-z0-9]+\.html$/.test(relative);
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 if(e.request.mode!=='navigate'&&relative!=='version.json'&&relative!=='dialogue-pack.js'){const hit=await c.match(e.request,{ignoreSearch:relative.startsWith('appicon-')||relative.startsWith('manifest-')});if(hit)return hit}
 try{const res=await fetch(e.request,{cache:root||install||relative==='version.json'||relative==='dialogue-pack.js'?'no-cache':'default'});if(res.ok){await c.put(e.request,res.clone());return res}if(!root&&!install&&relative!=='dialogue-pack.js')return res;}catch{}
 const hit=await c.match(e.request,{ignoreSearch:relative.startsWith('appicon-')||relative.startsWith('manifest-')});if(hit)return hit;
 if(relative==='dialogue-pack.js')return new Response('window.CABEZA_DIALOGUE_PACK={schema:1,entries:{}};', {headers:{'Content-Type':'text/javascript'}});
 if(root){const shell=await c.match('./index.html');if(shell)return shell}
 if(install)return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Icon installation</title><h1>Installation page unavailable</h1><p>Reconnect to the internet and reload this page in Safari. Your workout data has not been changed.</p>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
 return Response.error();
 })());
});
