const prefix='ig-block-party-';
const cacheName=prefix+'3330d5e0f153';
const absolute=path=>new URL(path,self.registration.scope).href;
const shell=["./","theme.js","studio.js","studio.css","manifest.json","block-192.png","block-512.png","scenes/arena.webp","scenes/slumber.webp","scenes/drop.webp","scenes/splash.webp","scenes/workshop.webp","scenes/theater.webp","scenes/festival.webp","scenes/mine.webp","scenes/snow.webp","scenes/nether.webp","scenes/train.webp","scenes/firstnight.webp","scenes/prix.webp","scenes/lava.webp","scenes/roof.webp","scenes/gang.webp","scenes/fort.webp","scenes/sneak.webp","scenes/aquarium.webp","scenes/hoops.webp","scenes/maproom.webp","scenes/chickens.webp","scenes/torch.webp","scenes/desktop.webp","scenes/packed.webp","scenes/respawn.webp","scenes/bridge.webp","scenes/diamond.webp","scenes/station.webp","scenes/bucket.webp","scenes/keeper.webp","scenes/inventory.webp","scenes/lookup.webp","scenes/hearts.webp","scenes/tunnels.webp","scenes/mirror.webp","scenes/dock.webp","scenes/bedtime.webp","scenes/market.webp","scenes/ladder.webp","scenes/finish.webp","scenes/swing.webp","scenes/arena.bin"].map(absolute);
const theme=new URL(self.registration.scope).pathname==='/block-party/'?["/css/variables.css?v=a8ffb3de","/css/main.css?v=6b6c8233","/css/animations.css?v=3443dd84","/css/page.css?v=eac7ebb0","/js/main.js?v=f8f3eefd","/js/page.js?v=06af473e","/assets/c64/page-wipe.png","/assets/logo.png?v=f25255a0","/assets/github-mark.png","/assets/fonts/C64_Pro-STYLE.woff2","/assets/c64/panel.png","/assets/c64/key.png","/assets/c64/tab.png","/assets/c64/download-orange.png"].map(absolute):[];
const scenes=["scenes/arena.bin","scenes/slumber.bin","scenes/drop.bin","scenes/splash.bin","scenes/workshop.bin","scenes/theater.bin","scenes/festival.bin","scenes/mine.bin","scenes/snow.bin","scenes/nether.bin","scenes/train.bin","scenes/firstnight.bin","scenes/prix.bin","scenes/lava.bin","scenes/roof.bin","scenes/gang.bin","scenes/fort.bin","scenes/sneak.bin","scenes/aquarium.bin","scenes/hoops.bin","scenes/maproom.bin","scenes/chickens.bin","scenes/torch.bin","scenes/desktop.bin","scenes/packed.bin","scenes/respawn.bin","scenes/bridge.bin","scenes/diamond.bin","scenes/station.bin","scenes/bucket.bin","scenes/keeper.bin","scenes/inventory.bin","scenes/lookup.bin","scenes/hearts.bin","scenes/tunnels.bin","scenes/mirror.bin","scenes/dock.bin","scenes/bedtime.bin","scenes/market.bin","scenes/ladder.bin","scenes/finish.bin","scenes/swing.bin"].map(absolute);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  const saved=new Set(shell);
  for(const key of await caches.keys()){
   if(!key.startsWith(prefix)||key===cacheName)continue;
   const old=await caches.open(key);
   // Keep offline scene selections when the app moves to a different URL.
   for(const r of await old.keys()){
    const scene=absolute(new URL(r.url).pathname.split('/').slice(-2).join('/'));
    if(scenes.includes(scene))saved.add(scene);
   }
  }
  const fresh=url=>new Request(url,{cache:'reload',credentials:'omit'});
  await cache.addAll([...saved].map(fresh));
  // The public folder can also be served without the surrounding website.
  try{await cache.addAll(theme.map(fresh))}catch{ /* Use the built-in editor styles. */ }
  await self.skipWaiting();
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
 // Only this app and its explicit shared theme files are handled here.
 if(r.method!=='GET')return;
 const url=r.mode==='navigate'&&[absolute('./'),absolute('index.html')].includes(r.url.split(/[?#]/,1)[0])?absolute('./'):r.url;
 if(shell.includes(url)||scenes.includes(url)||theme.includes(url))event.respondWith(serve(url));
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
