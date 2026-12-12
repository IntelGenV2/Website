const prefix='ig-block-party-';
const cacheName=prefix+'e74c61a1e56e';
const absolute=path=>new URL(path,self.registration.scope).href;
const shell=["./","studio.js","studio.css","manifest.json","block-192.png","block-512.png","scenes/arena.webp","scenes/slumber.webp","scenes/drop.webp","scenes/splash.webp","scenes/workshop.webp","scenes/theater.webp","scenes/festival.webp","scenes/mine.webp","scenes/snow.webp","scenes/nether.webp","scenes/arena.bin"].map(absolute);
const scenes=["scenes/arena.bin","scenes/slumber.bin","scenes/drop.bin","scenes/splash.bin","scenes/workshop.bin","scenes/theater.bin","scenes/festival.bin","scenes/mine.bin","scenes/snow.bin","scenes/nether.bin"].map(absolute);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  const saved=new Set(shell);
  for(const key of await caches.keys()){
   if(!key.startsWith(prefix)||key===cacheName)continue;
   const old=await caches.open(key);
   for(const r of await old.keys())if(scenes.includes(r.url))saved.add(r.url)
  }
  await cache.addAll([...saved].map(url=>new Request(url,{cache:'reload',credentials:'omit'})));
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys()){
   if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
  }
  await self.clients.claim();
 })());
});
async function serve(url,strict=false){
 const cache=await caches.open(cacheName);
 const cached=await cache.match(url);
 if(cached)return cached;
 const response=await fetch(url,{credentials:'omit'});
 if(!response.ok||response.redirected)throw Error('Download failed');
 try{await cache.put(url,response.clone())}catch(e){if(strict)throw e}
 return response;
}
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const url=r.mode==='navigate'&&[absolute('./'),absolute('index.html')].includes(r.url.split('?')[0])?absolute('./'):r.url;
 if(shell.includes(url)||scenes.includes(url))event.respondWith(serve(url));
});
self.addEventListener('message',event=>{
 if(event.data!=='offline'||!event.ports[0])return;
 event.waitUntil((async()=>{
  let count=0;const port=event.ports[0];
  try{
   for(const url of scenes){await serve(url,true);port.postMessage({count:++count})}
  }catch(e){port.postMessage({error:true})}
 })());
});
