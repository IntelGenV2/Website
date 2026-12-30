const prefix='ig-minecanvas-';
const cacheName=prefix+'ca1dd0b8c9e8';
const absolute=path=>new URL(path,self.registration.scope).href;
const shell=["./","theme.js","studio.js","studio.css","manifest.json","block-192.png","block-512.png","scenes/arena.webp","scenes/slumber.webp","scenes/drop.webp","scenes/splash.webp","scenes/workshop.webp","scenes/theater.webp","scenes/festival.webp","scenes/mine.webp","scenes/snow.webp","scenes/nether.webp","scenes/train.webp","scenes/firstnight.webp","scenes/prix.webp","scenes/lava.webp","scenes/roof.webp","scenes/gang.webp","scenes/fort.webp","scenes/sneak.webp","scenes/aquarium.webp","scenes/hoops.webp","scenes/maproom.webp","scenes/chickens.webp","scenes/torch.webp","scenes/desktop.webp","scenes/packed.webp","scenes/respawn.webp","scenes/bridge.webp","scenes/diamond.webp","scenes/station.webp","scenes/bucket.webp","scenes/keeper.webp","scenes/inventory.webp","scenes/lookup.webp","scenes/hearts.webp","scenes/mirror.webp","scenes/dock.webp","scenes/bedtime.webp","scenes/market.webp","scenes/ladder.webp","scenes/finish.webp","scenes/swing.webp","scenes/settrust.webp","scenes/setbuttons.webp","scenes/setfine.webp","scenes/setbee.webp","scenes/setpumpkin.webp","scenes/setpearl.webp","scenes/setdisco.webp","scenes/setdebris.webp","scenes/setcake.webp","scenes/setcrown.webp","scenes/setpoint.webp","scenes/setduel.webp","scenes/setfish.webp","scenes/setsnowball.webp","scenes/setrepeat.webp","scenes/setportal.webp","scenes/setchess.webp","scenes/setband.webp","scenes/settnt.webp","scenes/setfeast.webp","scenes/setdragon.webp","scenes/setcourt.webp","scenes/sethoney.webp","scenes/setgoal.webp","scenes/setspleef.webp","scenes/setraid.webp","scenes/setpig.webp","scenes/setheist.webp","scenes/setsteps.webp","scenes/setcitadel.webp","scenes/sethall.webp","scenes/setomega.webp","scenes/setpodcast.webp","scenes/setarcade.webp","scenes/setmix.webp","scenes/setbrew.webp","scenes/setstage.webp","scenes/setphoto.webp","scenes/setwool.webp","scenes/settiny.webp","scenes/setdinner.webp","scenes/setdream.webp","scenes/setapiary.webp","scenes/setflock.webp","scenes/setanvils.webp","scenes/setclutch.webp","scenes/setbubble.webp","scenes/setdrive.webp","scenes/setcurtains.webp","scenes/arena.bin"].map(absolute);
const theme=new URL(self.registration.scope).pathname==='/minecanvas/'?["/css/variables.css?v=a8ffb3de","/css/main.css?v=31c9d752","/css/animations.css?v=3443dd84","/css/page.css?v=418eb309","/js/main.js?v=972ed0a5","/js/page.js?v=8589befb","/assets/c64/page-wipe.png","/assets/logo.png?v=f36dce4a","/assets/github-mark.png","/assets/fonts/C64_Pro-STYLE.woff2","/assets/c64/bar.png","/assets/c64/panel.png","/assets/c64/key.png","/assets/c64/tab.png","/assets/c64/download-orange.png"].map(absolute):[];
const scenes=["scenes/arena.bin","scenes/slumber.bin","scenes/drop.bin","scenes/splash.bin","scenes/workshop.bin","scenes/theater.bin","scenes/festival.bin","scenes/mine.bin","scenes/snow.bin","scenes/nether.bin","scenes/train.bin","scenes/firstnight.bin","scenes/prix.bin","scenes/lava.bin","scenes/roof.bin","scenes/gang.bin","scenes/fort.bin","scenes/sneak.bin","scenes/aquarium.bin","scenes/hoops.bin","scenes/maproom.bin","scenes/chickens.bin","scenes/torch.bin","scenes/desktop.bin","scenes/packed.bin","scenes/respawn.bin","scenes/bridge.bin","scenes/diamond.bin","scenes/station.bin","scenes/bucket.bin","scenes/keeper.bin","scenes/inventory.bin","scenes/lookup.bin","scenes/hearts.bin","scenes/mirror.bin","scenes/dock.bin","scenes/bedtime.bin","scenes/market.bin","scenes/ladder.bin","scenes/finish.bin","scenes/swing.bin","scenes/settrust.bin","scenes/setbuttons.bin","scenes/setfine.bin","scenes/setbee.bin","scenes/setpumpkin.bin","scenes/setpearl.bin","scenes/setdisco.bin","scenes/setdebris.bin","scenes/setcake.bin","scenes/setcrown.bin","scenes/setpoint.bin","scenes/setduel.bin","scenes/setfish.bin","scenes/setsnowball.bin","scenes/setrepeat.bin","scenes/setportal.bin","scenes/setchess.bin","scenes/setband.bin","scenes/settnt.bin","scenes/setfeast.bin","scenes/setdragon.bin","scenes/setcourt.bin","scenes/sethoney.bin","scenes/setgoal.bin","scenes/setspleef.bin","scenes/setraid.bin","scenes/setpig.bin","scenes/setheist.bin","scenes/setsteps.bin","scenes/setcitadel.bin","scenes/sethall.bin","scenes/setomega.bin","scenes/setpodcast.bin","scenes/setarcade.bin","scenes/setmix.bin","scenes/setbrew.bin","scenes/setstage.bin","scenes/setphoto.bin","scenes/setwool.bin","scenes/settiny.bin","scenes/setdinner.bin","scenes/setdream.bin","scenes/setapiary.bin","scenes/setflock.bin","scenes/setanvils.bin","scenes/setclutch.bin","scenes/setbubble.bin","scenes/setdrive.bin","scenes/setcurtains.bin"].map(absolute);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  const fresh=url=>new Request(url,{cache:'reload',credentials:'omit'});
  await cache.addAll(shell.map(fresh));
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
async function serve(url){
 const cache=await caches.open(cacheName);
 const cached=await cache.match(url);
 if(cached)return cached;
 const response=await fetch(url,{credentials:'omit',cache:'no-cache'});
 if(!response.ok||response.redirected)throw Error('Download failed');
 try{
  // Keep a short recent list. Installing and updating never fetch the library.
  if(scenes.includes(url)&&!shell.includes(url)){
   const recent=(await cache.keys()).filter(r=>scenes.includes(r.url)&&!shell.includes(r.url));
   for(const r of recent.slice(0,Math.max(0,recent.length-2)))await cache.delete(r);
  }
  await cache.put(url,response.clone())
 }catch{ /* The preview can still use this response. */ }
 return response;
}
self.addEventListener('fetch',event=>{
 const r=event.request;
 // Only this app and its explicit shared theme files are handled here.
 if(r.method!=='GET')return;
 const url=r.mode==='navigate'&&[absolute('./'),absolute('index.html')].includes(r.url.split(/[?#]/,1)[0])?absolute('./'):r.url;
 if(shell.includes(url)||scenes.includes(url)||theme.includes(url))event.respondWith(serve(url));
});
