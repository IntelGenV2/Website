// Set up the shared project page before the site's page.js runs.
try {
 if (location.pathname.endsWith('/index.html')) {
  history.replaceState(null, '', location.pathname.slice(0, -10) + location.search + location.hash);
 }
 if (sessionStorage.getItem('intelgen-wipe-to') === location.pathname + location.search) {
  document.documentElement.classList.add('wipe-arrival');
  sessionStorage.removeItem('intelgen-wipe-to');
 }
} catch { /* Storage can be disabled. */ }

function showConnection(online) {
 const status = document.getElementById('sys-status');
 status.textContent = online ? 'ONLINE' : 'OFFLINE';
 status.classList.toggle('disconnected', !online);
}
showConnection(navigator.onLine);
window.addEventListener('online', () => showConnection(true));
window.addEventListener('offline', () => showConnection(false));
// A cached launch can report a local network even without an internet route.
// HEAD bypasses the offline GET cache and sends no player information.
if (navigator.onLine && navigator.serviceWorker?.controller && !document.documentElement.classList.contains('portable')) {
 fetch('manifest.json', {method:'HEAD', cache:'no-store', credentials:'omit'})
  .catch(() => showConnection(false));
}


const pack=[
 {
  "name": "Knockback",
  "capacity": 10,
  "file": "scenes/arena.bin",
  "cover": "scenes/arena.webp",
  "size": 3286220,
  "version": "a3be43ae4f01"
 },
 {
  "name": "Pillow Fort",
  "capacity": 10,
  "file": "scenes/slumber.bin",
  "cover": "scenes/slumber.webp",
  "size": 3547253,
  "version": "9acdf96dd358"
 },
 {
  "name": "Free Fall",
  "capacity": 10,
  "file": "scenes/drop.bin",
  "cover": "scenes/drop.webp",
  "size": 3388371,
  "version": "d836636598c5"
 },
 {
  "name": "Splash Tag",
  "capacity": 10,
  "file": "scenes/splash.bin",
  "cover": "scenes/splash.webp",
  "size": 3684345,
  "version": "96f16e865a01"
 },
 {
  "name": "Redstone Rapids",
  "capacity": 10,
  "file": "scenes/workshop.bin",
  "cover": "scenes/workshop.webp",
  "size": 4008465,
  "version": "6784213cb46b"
 },
 {
  "name": "Midnight Matinee",
  "capacity": 10,
  "file": "scenes/theater.bin",
  "cover": "scenes/theater.webp",
  "size": 3413314,
  "version": "3cd0827c8640"
 },
 {
  "name": "Lantern Crossing",
  "capacity": 10,
  "file": "scenes/festival.bin",
  "cover": "scenes/festival.webp",
  "size": 3241209,
  "version": "3f91e17fa8db"
 },
 {
  "name": "Amethyst Express",
  "capacity": 10,
  "file": "scenes/mine.bin",
  "cover": "scenes/mine.webp",
  "size": 4028941,
  "version": "4d34efc2f07b"
 },
 {
  "name": "Snowfall Lodge",
  "capacity": 10,
  "file": "scenes/snow.bin",
  "cover": "scenes/snow.webp",
  "size": 3243580,
  "version": "809a17d7b5f8"
 },
 {
  "name": "Portal Run",
  "capacity": 10,
  "file": "scenes/nether.bin",
  "cover": "scenes/nether.webp",
  "size": 3429550,
  "version": "fe6fb2f9bcb6"
 },
 {
  "name": "Last Train Out",
  "capacity": 10,
  "file": "scenes/train.bin",
  "cover": "scenes/train.webp",
  "size": 2540651,
  "version": "85289ceaa78b"
 },
 {
  "name": "First Night",
  "capacity": 10,
  "file": "scenes/firstnight.bin",
  "cover": "scenes/firstnight.webp",
  "size": 2655637,
  "version": "64c65008bdde"
 },
 {
  "name": "Ice Boat Grand Prix",
  "capacity": 10,
  "file": "scenes/prix.bin",
  "cover": "scenes/prix.webp",
  "size": 2249415,
  "version": "a7abe6106f7f"
 },
 {
  "name": "The Floor Is Lava",
  "capacity": 10,
  "file": "scenes/lava.bin",
  "cover": "scenes/lava.webp",
  "size": 2743057,
  "version": "2c257d19780b"
 },
 {
  "name": "Fireworks on the Roof",
  "capacity": 10,
  "file": "scenes/roof.bin",
  "cover": "scenes/roof.webp",
  "size": 3703536,
  "version": "683f4758a390"
 },
 {
  "name": "The Gang",
  "capacity": 10,
  "file": "scenes/gang.bin",
  "cover": "scenes/gang.webp",
  "size": 2553963,
  "version": "5f0baa0732a2"
 },
 {
  "name": "You Said Starter Base",
  "capacity": 10,
  "file": "scenes/fort.bin",
  "cover": "scenes/fort.webp",
  "size": 3514059,
  "version": "08ac3ee4a7d4"
 },
 {
  "name": "Everybody Sneak",
  "capacity": 10,
  "file": "scenes/sneak.bin",
  "cover": "scenes/sneak.webp",
  "size": 2420261,
  "version": "4f602de1a3ad"
 },
 {
  "name": "Aquarium After Hours",
  "capacity": 10,
  "file": "scenes/aquarium.bin",
  "cover": "scenes/aquarium.webp",
  "size": 3646880,
  "version": "dc74fc2c369c"
 },
 {
  "name": "Last Hoop Wins",
  "capacity": 10,
  "file": "scenes/hoops.bin",
  "cover": "scenes/hoops.webp",
  "size": 2481363,
  "version": "0364b6e4f397"
 },
 {
  "name": "The Map Room",
  "capacity": 10,
  "file": "scenes/maproom.bin",
  "cover": "scenes/maproom.webp",
  "size": 3964806,
  "version": "9ca8c5e08d6c"
 },
 {
  "name": "Chicken Delivery",
  "capacity": 10,
  "file": "scenes/chickens.bin",
  "cover": "scenes/chickens.webp",
  "size": 2759262,
  "version": "2b5eb7e5e9d9"
 },
 {
  "name": "Last Torch",
  "capacity": 1,
  "items": [
   {
    "right": "torch",
    "left": "iron_pickaxe"
   }
  ],
  "file": "scenes/torch.bin",
  "cover": "scenes/torch.webp",
  "size": 1003643,
  "version": "e40cc1a752b0"
 },
 {
  "name": "One More Block",
  "capacity": 1,
  "items": [
   {}
  ],
  "file": "scenes/desktop.bin",
  "cover": "scenes/desktop.webp",
  "size": 924298,
  "version": "7e5cd030d0eb"
 },
 {
  "name": "Packed for Anything",
  "capacity": 1,
  "items": [
   {
    "right": "diamond_pickaxe",
    "left": "firework_rocket"
   }
  ],
  "file": "scenes/packed.bin",
  "cover": "scenes/packed.webp",
  "size": 795291,
  "version": "f2ce3f0f37fb"
 },
 {
  "name": "Respawn Point",
  "capacity": 1,
  "items": [
   {}
  ],
  "file": "scenes/respawn.bin",
  "cover": "scenes/respawn.webp",
  "size": 1536405,
  "version": "fe258d9d3a75"
 },
 {
  "name": "One Dirt Short",
  "capacity": 1,
  "items": [
   {}
  ],
  "file": "scenes/bridge.bin",
  "cover": "scenes/bridge.webp",
  "size": 2711641,
  "version": "13226b062edb"
 },
 {
  "name": "First Diamond",
  "capacity": 1,
  "items": [
   {
    "left": "torch",
    "right": "iron_pickaxe"
   }
  ],
  "file": "scenes/diamond.bin",
  "cover": "scenes/diamond.webp",
  "size": 916406,
  "version": "0c14d20e6f1c"
 },
 {
  "name": "End of the Line",
  "capacity": 1,
  "items": [
   {}
  ],
  "file": "scenes/station.bin",
  "cover": "scenes/station.webp",
  "size": 1243876,
  "version": "4b5ba2f10deb"
 },
 {
  "name": "The Wrong Bucket",
  "capacity": 1,
  "items": [
   {
    "right": "tropical_fish_bucket"
   }
  ],
  "file": "scenes/bucket.bin",
  "cover": "scenes/bucket.webp",
  "size": 1537468,
  "version": "4054df2084d5"
 },
 {
  "name": "The Night Shift",
  "capacity": 1,
  "items": [
   {
    "left": "lantern"
   }
  ],
  "file": "scenes/keeper.bin",
  "cover": "scenes/keeper.webp",
  "size": 1335638,
  "version": "a742f5cb1b69"
 },
 {
  "name": "Inventory Full",
  "capacity": 1,
  "items": [
   {
    "right": "stone_pickaxe"
   }
  ],
  "file": "scenes/inventory.bin",
  "cover": "scenes/inventory.webp",
  "size": 930982,
  "version": "88463a873a8c"
 },
 {
  "name": "Look Up!",
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "file": "scenes/lookup.bin",
  "cover": "scenes/lookup.webp",
  "size": 987133,
  "version": "5c353187ad10"
 },
 {
  "name": "Half a Heart",
  "capacity": 2,
  "items": [
   {
    "left": "golden_apple"
   },
   {
    "right": "golden_apple"
   }
  ],
  "file": "scenes/hearts.bin",
  "cover": "scenes/hearts.webp",
  "size": 1398074,
  "version": "d6f2995f37bc"
 },
 {
  "name": "Wrong End",
  "capacity": 2,
  "items": [
   {
    "left": "iron_pickaxe"
   },
   {
    "right": "iron_pickaxe"
   }
  ],
  "file": "scenes/tunnels.bin",
  "cover": "scenes/tunnels.webp",
  "size": 893669,
  "version": "823a7ba904f2"
 },
 {
  "name": "Double Take",
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "file": "scenes/mirror.bin",
  "cover": "scenes/mirror.webp",
  "size": 1075787,
  "version": "543d885f74e5"
 },
 {
  "name": "Missed the Boat",
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "file": "scenes/dock.bin",
  "cover": "scenes/dock.webp",
  "size": 2393639,
  "version": "eb09b145df3d"
 },
 {
  "name": "One Bed Short",
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "file": "scenes/bedtime.bin",
  "cover": "scenes/bedtime.webp",
  "size": 1505763,
  "version": "b5afdda78519"
 },
 {
  "name": "Trade Offer",
  "capacity": 2,
  "items": [
   {
    "left": "music_disc_cat"
   },
   {
    "right": "music_disc_cat"
   }
  ],
  "file": "scenes/market.bin",
  "cover": "scenes/market.webp",
  "size": 1151193,
  "version": "65bf299aff03"
 },
 {
  "name": "Hold the Ladder",
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "file": "scenes/ladder.bin",
  "cover": "scenes/ladder.webp",
  "size": 1914773,
  "version": "421986bab791"
 },
 {
  "name": "Photo Finish",
  "capacity": 2,
  "items": [
   {
    "right": "firework_rocket"
   },
   {
    "left": "firework_rocket"
   }
  ],
  "file": "scenes/finish.bin",
  "cover": "scenes/finish.webp",
  "size": 1487352,
  "version": "bad15411e29d"
 },
 {
  "name": "Save Me a Seat",
  "capacity": 2,
  "items": [
   {
    "right": "cookie"
   },
   {
    "left": "cookie"
   }
  ],
  "file": "scenes/swing.bin",
  "cover": "scenes/swing.webp",
  "size": 1894497,
  "version": "fa640d7ea312"
 }
];
const letters={"0":[5,14,17,25,21,19,17,14,0],"1":[5,4,6,4,4,4,4,31,0],"2":[5,14,17,16,12,2,17,31,0],"3":[5,14,17,16,12,16,17,14,0],"4":[5,24,20,18,17,31,16,16,0],"5":[5,31,1,15,16,16,17,14,0],"6":[5,12,2,1,15,17,17,14,0],"7":[5,31,17,16,8,4,4,4,0],"8":[5,14,17,17,14,17,17,14,0],"9":[5,14,17,17,30,16,8,6,0]," ":[3,0,0,0,0,0,0,0,0],"!":[1,1,1,1,1,1,0,1,0],"\"":[3,5,5,0,0,0,0,0,0],"#":[5,10,10,31,10,31,10,10,0],"$":[5,4,30,1,14,16,15,4,0],"%":[5,17,9,8,4,2,18,17,0],"&":[5,4,10,4,22,13,9,22,0],"'":[1,1,1,0,0,0,0,0,0],"(":[3,4,2,1,1,1,2,4,0],")":[3,1,2,4,4,4,2,1,0],"*":[3,5,2,5,0,0,0,0,0],"+":[5,0,4,4,31,4,4,0,0],",":[1,0,0,0,0,0,0,1,1],"-":[5,0,0,0,31,0,0,0,0],".":[1,0,0,0,0,0,0,1,0],"/":[5,16,8,8,4,2,2,1,0],":":[1,0,0,1,0,0,0,1,0],";":[1,0,0,1,0,0,0,1,1],"\u003c":[4,8,4,2,1,2,4,8,0],"=":[5,0,0,31,0,0,31,0,0],">":[4,1,2,4,8,4,2,1,0],"?":[5,14,17,16,8,4,0,4,0],"@":[6,0,30,33,45,37,61,1,30],"A":[5,14,17,31,17,17,17,17,0],"B":[5,15,17,15,17,17,17,15,0],"C":[5,14,17,1,1,1,17,14,0],"D":[5,15,17,17,17,17,17,15,0],"E":[5,31,1,7,1,1,1,31,0],"F":[5,31,1,7,1,1,1,1,0],"G":[5,30,1,25,17,17,17,14,0],"H":[5,17,17,31,17,17,17,17,0],"I":[3,7,2,2,2,2,2,7,0],"J":[5,16,16,16,16,16,17,14,0],"K":[5,17,9,7,9,17,17,17,0],"L":[5,1,1,1,1,1,1,31,0],"M":[5,17,27,21,17,17,17,17,0],"N":[5,17,19,21,25,17,17,17,0],"O":[5,14,17,17,17,17,17,14,0],"P":[5,15,17,15,1,1,1,1,0],"Q":[5,14,17,17,17,17,9,22,0],"R":[5,15,17,15,17,17,17,17,0],"S":[5,30,1,14,16,16,17,14,0],"T":[5,31,4,4,4,4,4,4,0],"U":[5,17,17,17,17,17,17,14,0],"V":[5,17,17,17,17,10,10,4,0],"W":[5,17,17,17,17,21,27,17,0],"X":[5,17,10,4,10,17,17,17,0],"Y":[5,17,10,4,4,4,4,4,0],"Z":[5,31,16,8,4,2,1,31,0],"[":[3,7,1,1,1,1,1,7,0],"\\":[5,1,2,2,4,8,8,16,0],"]":[3,7,4,4,4,4,4,7,0],"^":[5,4,10,17,0,0,0,0,0],"_":[5,0,0,0,0,0,0,0,31],"`":[2,1,2,0,0,0,0,0,0],"a":[5,0,0,14,16,30,17,30,0],"b":[5,1,1,13,19,17,17,15,0],"c":[5,0,0,14,17,1,17,14,0],"d":[5,16,16,22,25,17,17,30,0],"e":[5,0,0,14,17,31,1,30,0],"f":[4,12,2,15,2,2,2,2,0],"g":[5,0,0,30,17,17,30,16,15],"h":[5,1,1,13,19,17,17,17,0],"i":[1,1,0,1,1,1,1,1,0],"j":[5,16,0,16,16,16,17,17,14],"k":[4,1,1,9,5,3,5,9,0],"l":[2,1,1,1,1,1,1,2,0],"m":[5,0,0,11,21,21,17,17,0],"n":[5,0,0,15,17,17,17,17,0],"o":[5,0,0,14,17,17,17,14,0],"p":[5,0,0,13,19,17,15,1,1],"q":[5,0,0,22,25,17,30,16,16],"r":[5,0,0,13,19,1,1,1,0],"s":[5,0,0,30,1,14,16,15,0],"t":[3,2,2,7,2,2,2,4,0],"u":[5,0,0,17,17,17,17,30,0],"v":[5,0,0,17,17,17,10,4,0],"w":[5,0,0,17,17,21,21,30,0],"x":[5,0,0,17,10,4,10,17,0],"y":[5,0,0,17,17,17,30,16,15],"z":[5,0,0,31,8,4,2,31,0],"{":[3,4,2,2,1,2,2,4,0],"|":[1,1,1,1,1,1,1,1,0],"}":[3,1,2,2,4,2,2,1,0],"~":[6,38,25,0,0,0,0,0,0]}, $=id=>document.getElementById(id);
const blank=(off=false)=>({skin:null,arm:'classic',name:'',tag:'',off});
const people=Array.from({length:10},()=>blank());
let now=null,sceneIndex=-1,hitmap,hot=-1,slotIndex=0,seq=0;
let layouts=null,partners=[0,1],paired=false;
// A scene uses a view of the saved roster. Changing the size never
// truncates the roster or changes a player's saved gear and name.
const lineup={1:[0],2:[0,1],10:people.map((_,i)=>i)};
const lastScene=new Map(),presetItems=$('presetItems');
const sceneCapacity=s=>s?.capacity||10;
const slots=()=>lineup[layouts?.group.players.length||10];
const castHere=()=>slots().map(i=>people[i]);
function syncLineup(){
 const box=$('lineup'),order=slots();
 box.hidden=order.length===10;box.replaceChildren();
 if(!box.hidden)order.forEach((slot,j)=>{
  const sel=document.createElement('select');
  sel.setAttribute('aria-label',order.length===1?'Solo player':'Player in position '+(j+1));
  for(let i=0;i<people.length;i++){
   const p=people[i],label=p.skin?(p.tag||p.name||'Skin'):'Empty';
   sel.add(new Option((i+1)+' · '+label+(p.off?' (hidden)':''),i))
  }
  sel.value=slot;
  sel.onchange=()=>{
   const next=Number(sel.value),other=order.indexOf(next);
   if(other!==-1)order[other]=order[j];
   order[j]=next;
   if(order.length===2)partners=order.slice();
   refresh()
  };
  box.append(sel)
 });
 $('many').hidden=order.length===1;
 $('clear').textContent=order.length===10?'Clear skins':order.length===2?'Clear both':'Clear skin';
 $('restoreAll').textContent=order.length===10?'Restore all players':'Restore';
 const items=pack[sceneIndex]?.items;
 $('presetLabel').hidden=!items?.some(eq=>eq.left||eq.right)
}
function outfitFor(p,outfit){
 const items=pack[sceneIndex]?.items?.[p.spot];
 if(!items||!presetItems.checked)return outfit;
 return {...outfit,left:outfit.left||items.left||'',right:outfit.right||items.right||''}
}
function cleanInput(field){
 field.autocomplete='off';field.spellcheck=false;
 for(const a of ['data-1p-ignore','data-lpignore','data-bwignore','data-protonpass-ignore'])field.setAttribute(a,'true');
 field.dataset.formType='other'
}
function presentStage(){
 const stage=$('stage');
 stage.focus({preventScroll:true});
 stage.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})
}
const rail=$('themes');
const controls=document.createElement('div');
controls.className='railBar';
controls.innerHTML='<div role="group" class="sizes" aria-label="Players in scene"><button type="button" data-size="1">Solo</button><button type="button" data-size="2">Duo</button><button type="button" data-size="10">Group</button></div><div class="railNav"><button type="button" id="railPrev" aria-label="Previous locations">‹</button><button type="button" id="railNext" aria-label="Next locations">›</button></div>';
rail.before(controls);
rail.tabIndex=0;rail.setAttribute('aria-label','Locations');rail.setAttribute('role','region');
const sizeButtons=[...controls.querySelectorAll('[data-size]')];
function updateArrows(){
 $('railPrev').disabled=rail.scrollLeft<1;
 $('railNext').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2
}
function pageLocations(dir){rail.scrollBy({left:dir*rail.clientWidth*.84,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
$('railPrev').onclick=()=>pageLocations(-1);
$('railNext').onclick=()=>pageLocations(1);
rail.addEventListener('scroll',updateArrows,{passive:true});
new ResizeObserver(updateArrows).observe(rail);
rail.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 const slide=e.deltaY*(e.deltaMode===1?24:e.deltaMode===2?rail.clientWidth:1);
 if(slide<0&&rail.scrollLeft>0||slide>0&&rail.scrollLeft+rail.clientWidth<rail.scrollWidth-1){e.preventDefault();rail.scrollLeft+=slide}
},{passive:false});
rail.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 const visible=[...rail.querySelectorAll('button:not([hidden])')];
 let at=visible.indexOf(e.target);
 at=e.key==='Home'?0:e.key==='End'?visible.length-1:at+(e.key==='ArrowLeft'?-1:1);
 visible[Math.max(0,Math.min(visible.length-1,at))]?.focus();
 e.preventDefault()
};
function showRail(i){
 const count=sceneCapacity(pack[i]);
 for(const b of sizeButtons)b.setAttribute('aria-pressed',Number(b.dataset.size)===count);
 [...rail.children].forEach((b,j)=>{b.hidden=sceneCapacity(pack[j])!==count});
 const item=rail.children[i];
 if(!item)return;
 const r=rail.getBoundingClientRect(),a=item.getBoundingClientRect();
 if(a.right>r.right-3||a.left<r.left+3)rail.scrollLeft+=a.left-r.left-(r.width-a.width)/2;
 updateArrows()
}
for(const b of sizeButtons)b.onclick=()=>{
 const count=Number(b.dataset.size),index=lastScene.get(count)??pack.findIndex(x=>sceneCapacity(x)===count);
 if(index>=0){showRail(index);switchScene(index)}
};
presetItems.onchange=redraw;

// Swap the occupied poses, keeping each roster entry and its equipment together.
const seating=new Map(),swapButton=$('swapPlayers');
let swapping=false,firstSwap=-1;
function swapMode(on){
 swapping=on;firstSwap=-1;refresh()
}
function swapControls(){
 const solo=slots().length===1;
 if(solo)swapping=false;
 swapButton.hidden=solo;
 swapButton.disabled=castHere().filter(p=>!p.off).length<2&&!swapping;
 swapButton.setAttribute('aria-pressed',String(swapping));
 swapButton.textContent=swapping?'Cancel swap':'Swap positions';
 $('hint').textContent=swapping?firstSwap<0?'Choose the first player.':'Player '+(firstSwap+1)+' selected. Choose another player.':'Click a player or drop a PNG onto them.'
}
function choosePosition(i){
 if(i<0||people[i].off)return;
 if(firstSwap<0||firstSwap===i){firstSwap=firstSwap===i?-1:i;refresh();return}
 const a=firstSwap,b=i;
 const order=now.players.slice().sort((p,q)=>p.spot-q.spot).map(p=>p.slot===a?b:p.slot===b?a:p.slot);
 if(order.length===2)lineup[2]=order;
 else seating.set(sceneIndex,order);
 if(paired)partners=now.pair.map(n=>order[n-1]);
 swapping=false;firstSwap=-1;
 refresh();alertText('Swapped players '+(a+1)+' and '+(b+1)+'.')
}
swapButton.onclick=()=>swapMode(!swapping);
document.addEventListener('keydown',e=>{if(swapping&&e.key==='Escape')swapMode(false)});
$('roster').addEventListener('click',e=>{
 if(!swapping)return;
 const row=e.target.closest('.slot');
 if(row){e.preventDefault();e.stopPropagation();choosePosition(Number(row.dataset.slot))}
},true);

const pairFields=[$('partnerA'),$('partnerB')];
function isPartner(i){return paired&&partners.includes(i)}
function applyLayout(){
 if(!layouts)return;
 const active=slots().filter(i=>!people[i].off);
 if(layouts.couple&&(active.length<2||partners.some(i=>people[i].off)))$('couple').checked=false;
 $('couple').disabled=!layouts.couple||active.length<2;
 $('pairPanel').hidden=!layouts.couple;
 paired=!!layouts.couple&&$('couple').checked;
 $('pairChoices').hidden=!paired;$('pairHint').hidden=paired;
 $('pairHint').textContent=active.length<2?'Restore two players to enable this pose.':'Choose two players to pose together.';
 $('pairPanel').classList.toggle('active',paired);
 now=paired?layouts.couple:layouts.group;
 const order=(seating.get(sceneIndex)||slots()).slice();
 if(order.length===2&&!partners.every(i=>order.includes(i)))partners=order.slice();
 if(paired){
  now.pair.forEach((num,j)=>{
   const other=order.indexOf(partners[j]),anchor=num-1;
   [order[other],order[anchor]]=[order[anchor],order[other]]
  });
  pairFields.forEach((el,j)=>{
   el.replaceChildren();
   for(const i of active){
    const tag=people[i].tag?.trim();
    el.add(new Option(tag?(i+1)+' · '+tag:'Player '+(i+1),String(i)));
   }
   el.value=String(partners[j])
  })
 }
 for(const p of now.players){
  p.slot=order[p.spot];p.role='Player '+(p.slot+1)
 }
}
$('couple').onchange=()=>{
 if($('couple').checked){
  const available=slots().filter(i=>!people[i].off);
  const full=available.filter(i=>people[i].skin);
  if(partners.some(i=>!available.includes(i))||full.some(i=>!partners.includes(i))&&partners.some(i=>!people[i].skin))
   partners=[...full,...available.filter(i=>!people[i].skin)].slice(0,2)
 }
 refresh()
};
pairFields.forEach((el,j)=>el.onchange=()=>{
 const chosen=Number(el.value);
 if(chosen===partners[1-j])partners[1-j]=partners[j];
 partners[j]=chosen;refresh()
});
$('hearts').onchange=()=>{$('heartKind').disabled=!$('hearts').checked;redraw()};$('heartKind').onchange=redraw;
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function alertText(s){$('status').textContent=s}
function picture(url){return new Promise((ok,fail)=>{let im=new Image();im.onload=()=>ok(im);im.onerror=()=>fail(Error('Could not read this image. Choose a skin PNG.'));im.src=url})}
function pixels(im){let c=canvas(im.width,im.height),g=c.getContext('2d');g.drawImage(im,0,0);return g.getImageData(0,0,c.width,c.height).data}
function bytes(b64){return Uint8Array.from(atob(b64),c=>c.charCodeAt(0))}
async function unpack(buf,n){let ds=new DecompressionStream('deflate');return new Response(new Blob([buf.subarray(n)]).stream().pipeThrough(ds)).arrayBuffer()}
// Gear follows the selected slot through scene changes and partner swaps.
const kit={"glintItems":["wooden_pickaxe","stone_pickaxe","copper_pickaxe","iron_pickaxe","golden_pickaxe","diamond_pickaxe","netherite_pickaxe","wooden_shovel","stone_shovel","copper_shovel","iron_shovel","golden_shovel","diamond_shovel","netherite_shovel","wooden_axe","stone_axe","copper_axe","iron_axe","golden_axe","diamond_axe","netherite_axe","wooden_hoe","stone_hoe","copper_hoe","iron_hoe","golden_hoe","diamond_hoe","netherite_hoe","shears","brush","fishing_rod","compass_16"],"patterns":["bolt","coast","dune","eye","flow","host","raiser","rib","sentry","shaper","silence","snout","spire","tide","vex","ward","wayfinder","wild"],"inlays":["amethyst","copper","diamond","emerald","gold","iron","lapis","netherite","quartz","redstone","resin"],"cape":[[[5,0,0,0.171875,0],[-5,0,0,0.015625,0],[-5,0,-1,0.015625,0.03125],[5,0,-1,0.171875,0.03125]],[[5,16,-1,0.328125,0.03125],[-5,16,-1,0.171875,0.03125],[-5,16,0,0.171875,0],[5,16,0,0.328125,0]],[[-5,0,-1,0.015625,0.03125],[-5,0,0,0,0.03125],[-5,16,0,0,0.53125],[-5,16,-1,0.015625,0.53125]],[[5,0,-1,0.171875,0.03125],[-5,0,-1,0.015625,0.03125],[-5,16,-1,0.015625,0.53125],[5,16,-1,0.171875,0.53125]],[[5,0,0,0.1875,0.03125],[5,0,-1,0.171875,0.03125],[5,16,-1,0.171875,0.53125],[5,16,0,0.1875,0.53125]],[[-5,0,0,0.34375,0.03125],[5,0,0,0.1875,0.03125],[5,16,0,0.1875,0.53125],[-5,16,0,0.34375,0.53125]]],"armor":["leather","chainmail","iron","copper","gold","diamond","netherite"],"pieces":["helmet","chestplate","leggings","boots"],"materials":["wooden","stone","copper","iron","golden","diamond","netherite"],"tools":["pickaxe","shovel","axe","hoe"],"extra":["shears","brush","fishing_rod","spyglass","compass_16","clock_00","lead","bucket","water_bucket","lava_bucket","milk_bucket","torch","lantern","book","apple","bread","cookie","melon_slice","poppy","firework_rocket","golden_apple","tropical_fish_bucket","music_disc_cat"],"held":{"wooden_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"shears":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"brush":[[[0,4,0],[0,0,45],[0.9,0.9,0.9]],[[0,4,0],[0,0,-45],[0.9,0.9,0.9]]],"fishing_rod":[[[0,4,2.5],[0,90,55],[0.85,0.85,0.85]],[[0,4,2.5],[0,-90,-55],[0.85,0.85,0.85]]],"spyglass":[[[0,-2,0],[0,0,0],[1,1,1]],[[0,-2,0],[0,0,0],[1,1,1]]],"compass_16":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"clock_00":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lead":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"water_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lava_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"milk_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"torch":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lantern":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"book":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"apple":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bread":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"cookie":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"melon_slice":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"poppy":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"firework_rocket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"golden_apple":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"tropical_fish_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"music_disc_cat":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]]},"scope":[{"lo":[7,8.5,7],"hi":[9,13.5,9],"faces":{"north":[0,2,2,7],"east":[0,2,2,7],"south":[0,2,2,7],"west":[0,2,2,7],"up":[0,0,2,2]}},{"lo":[6.9,2.4,6.9],"hi":[9.1,8.6,9.1],"faces":{"north":[0,7,2,13],"east":[0,7,2,13],"south":[0,7,2,13],"west":[0,7,2,13],"up":[0,5,2,7],"down":[0,13,2,15]}}],"offsets":{"humanoid_leather":[0,0],"humanoid_leggings_leather":[64,0],"humanoid_chainmail":[128,0],"humanoid_leggings_chainmail":[192,0],"humanoid_iron":[0,32],"humanoid_leggings_iron":[64,32],"humanoid_copper":[128,32],"humanoid_leggings_copper":[192,32],"humanoid_gold":[0,64],"humanoid_leggings_gold":[64,64],"humanoid_diamond":[128,64],"humanoid_leggings_diamond":[192,64],"humanoid_netherite":[0,96],"humanoid_leggings_netherite":[64,96],"humanoid_leather_overlay":[128,96],"humanoid_leggings_leather_overlay":[192,96],"humanoid_turtle_scute":[0,128],"humanoid_elytra":[64,128],"slot_helmet":[0,160],"slot_chestplate":[16,160],"slot_leggings":[32,160],"slot_boots":[48,160],"slot_pickaxe":[64,160],"leather_helmet":[80,160],"leather_chestplate":[96,160],"leather_leggings":[112,160],"leather_boots":[128,160],"chainmail_helmet":[144,160],"chainmail_chestplate":[160,160],"chainmail_leggings":[176,160],"chainmail_boots":[192,160],"iron_helmet":[208,160],"iron_chestplate":[224,160],"iron_leggings":[240,160],"iron_boots":[0,176],"copper_helmet":[16,176],"copper_chestplate":[32,176],"copper_leggings":[48,176],"copper_boots":[64,176],"gold_helmet":[80,176],"gold_chestplate":[96,176],"gold_leggings":[112,176],"gold_boots":[128,176],"diamond_helmet":[144,176],"diamond_chestplate":[160,176],"diamond_leggings":[176,176],"diamond_boots":[192,176],"netherite_helmet":[208,176],"netherite_chestplate":[224,176],"netherite_leggings":[240,176],"netherite_boots":[0,192],"turtle_helmet":[16,192],"wooden_pickaxe":[32,192],"stone_pickaxe":[48,192],"copper_pickaxe":[64,192],"iron_pickaxe":[80,192],"golden_pickaxe":[96,192],"diamond_pickaxe":[112,192],"netherite_pickaxe":[128,192],"wooden_shovel":[144,192],"stone_shovel":[160,192],"copper_shovel":[176,192],"iron_shovel":[192,192],"golden_shovel":[208,192],"diamond_shovel":[224,192],"netherite_shovel":[240,192],"wooden_axe":[0,208],"stone_axe":[16,208],"copper_axe":[32,208],"iron_axe":[48,208],"golden_axe":[64,208],"diamond_axe":[80,208],"netherite_axe":[96,208],"wooden_hoe":[112,208],"stone_hoe":[128,208],"copper_hoe":[144,208],"iron_hoe":[160,208],"golden_hoe":[176,208],"diamond_hoe":[192,208],"netherite_hoe":[208,208],"shears":[224,208],"brush":[240,208],"fishing_rod":[0,224],"spyglass":[16,224],"spyglass_model":[32,224],"compass_16":[48,224],"clock_00":[64,224],"lead":[80,224],"bucket":[96,224],"water_bucket":[112,224],"lava_bucket":[128,224],"milk_bucket":[144,224],"torch":[160,224],"lantern":[176,224],"book":[192,224],"apple":[208,224],"bread":[224,224],"cookie":[240,224],"melon_slice":[0,240],"poppy":[16,240],"firework_rocket":[32,240],"golden_apple":[48,240],"tropical_fish_bucket":[64,240],"music_disc_cat":[80,240],"glint_armor":[0,256],"glint_item":[128,256],"trim_humanoid_bolt":[0,384],"trim_humanoid_coast":[64,384],"trim_humanoid_dune":[128,384],"trim_humanoid_eye":[192,384],"trim_humanoid_flow":[0,416],"trim_humanoid_host":[64,416],"trim_humanoid_raiser":[128,416],"trim_humanoid_rib":[192,416],"trim_humanoid_sentry":[0,448],"trim_humanoid_shaper":[64,448],"trim_humanoid_silence":[128,448],"trim_humanoid_snout":[192,448],"trim_humanoid_spire":[0,480],"trim_humanoid_tide":[64,480],"trim_humanoid_vex":[128,480],"trim_humanoid_ward":[192,480],"trim_humanoid_wayfinder":[0,512],"trim_humanoid_wild":[64,512],"trim_humanoid_leggings_bolt":[128,512],"trim_humanoid_leggings_coast":[192,512],"trim_humanoid_leggings_dune":[0,544],"trim_humanoid_leggings_eye":[64,544],"trim_humanoid_leggings_flow":[128,544],"trim_humanoid_leggings_host":[192,544],"trim_humanoid_leggings_raiser":[0,576],"trim_humanoid_leggings_rib":[64,576],"trim_humanoid_leggings_sentry":[128,576],"trim_humanoid_leggings_shaper":[192,576],"trim_humanoid_leggings_silence":[0,608],"trim_humanoid_leggings_snout":[64,608],"trim_humanoid_leggings_spire":[128,608],"trim_humanoid_leggings_tide":[192,608],"trim_humanoid_leggings_vex":[0,640],"trim_humanoid_leggings_ward":[64,640],"trim_humanoid_leggings_wayfinder":[128,640],"trim_humanoid_leggings_wild":[192,640],"swatch_amethyst":[0,672],"swatch_copper":[0,673],"swatch_copper_darker":[0,674],"swatch_diamond":[0,675],"swatch_diamond_darker":[0,676],"swatch_emerald":[0,677],"swatch_gold":[0,678],"swatch_gold_darker":[0,679],"swatch_iron":[0,680],"swatch_iron_darker":[0,681],"swatch_lapis":[0,682],"swatch_netherite":[0,683],"swatch_netherite_darker":[0,684],"swatch_quartz":[0,685],"swatch_redstone":[0,686],"swatch_resin":[0,687],"swatch_trim_palette":[0,688]},"atlas":"iVBORw0KGgoAAAANSUhEUgAAAQAAAALACAYAAAB8cqxPAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42uy9CbhlVXnnfYOCVKVK6lqVoqyiKOuWFwqhoAShZBCQoZBJZhCRQWYUBBlLjaI4Ik44i6aJRo1tYiYHYhK1NTFDJ18mo9HO3Ol0Z+gMz5Pk+9Kdtve3f+/a/7Xfs+7e++xz7lC36q79POs55+x577P+//XOa2JiyPJjP/ZjxUc+8hFrfFfTuom87NXLV77ylaLrMy97+QLYv/MHfzDQfvu3f9sa2/IbyiSQlyVAAJ/73OeKX/qlX4otE8DSA3/a8ttZAgtiPgQA6CEBNX5nAlg6JNAE/kwCS5AAJP7Tsg0gSwB5WQIEANhTAoAUsgSQJYD8dpaADUCgl+4vY2CWALIBMC9LgAC6XIH5DWUSyMteCPAU7MOIoGt71775H9i9yyc/9UkT6Zs+adpHn03r2o7v85n/gUXk5/cGPln5ZQTUOjXsAQKzVANvH5CNII0j8PtmG8LiIICuz/c/+v7W/4htIoVxW/4HJhafm4/v0vHbRnS/ret4EYAnDhkTMwHsGSQw2+Nne/68zDMBeGA2ifJdx6YE4UnAE4SPIfDb8z+QwZ+XRWQDmAtCSfX8phiC7EbMJJBJYIkQjEggtQ9kCWBxg79L/8/gz8vIkkG2/i/ORUBv+5zt8bM9f17ykpcFAv98k0kG/x62pNb9xWKzmC9J4rOf/WxBe/zxx+0z94DFt3zhC18o/Odcn1vhzvNx/j1u8XkAi4UAvB1hPgjgL/7sz4o//MM/NBLIcFs64J9oyHtY8i/cBwgtBgLwbsX5IABAD/i/+MUvZgJYgiSQCaDDTbgY3HY+9mA+VABA71uG29KSALIKMEe5BF26+6j7d+UadOUw9CEI6fzS+6X7eztA27ZMEHV+gBqgaTLwsY5to+4/2zbRw2g5Tggzx2VDptPJFdqr3x7Uqingt6e/U+CmocRNuQXDfvclAMT9b37zmxHgfG/6LfDzPasI7XEAArrfR2Cci/0n5jjOQPum0kXbZ45laMkl8OD1uQQe8On+TclI2p7mEvjkI08QyjPQ+fzvPiK/CEAAxwZA00iv3xr1+a79swxYAuHjzaBOR+K4fdz9x/zMgUzzLAEIcB6wMhp6YKeATQnCGxt9XkIbwJvONyoBpCM8AO+SADwhZAJoAF0bYNpA+qkxj5sD8GcSmOOKQamIL9dhur1p/zTV2EsMvghp129PAH29BH7E94BHKvAivwCfEkIeAmYG97SBse9+w46by2CjDP45zCYUINMSYh7w6f6eENLmjXrDUpPHNQJ6FUAEwG+vAjQRgn5n8L+/WMyfWQIYI3uvC1BN69ICIgJwkwTQtH86+i9kunAK6DQOwEsAniBEGBN7oWtt1M/FAOL5yoTc6yWA1IrujXhNVvWm300VgvwEIgJ80/6eMHzVoYUqGNJk5QfgnhBSI2FqI+hyE6YuRf/ptzdtWwiCmS0A9mTwz4UUs8fHCkgE90a2FLBNI7zfP5UKNIL72YS8yJ/un47+CznxSJO/f1hsQLqPQof9bzXZF9LtXqLw+/tjFkrFmK2hbW8ggd1JortVypARLbXSe53ej8h+/zaAah9PBF3ifJP6saekDHuVQQQBiCUlSJrwEkPf/ReCAHIq7xIGv5cAUpE/1dn9dv3uAul8h+wulqUpkEgA92D2bkQPcG9kTPdfKBtDJoHZvTtFBs7H54IX6miyundZ4pd6B0htBsNsCk02hq79M/jzsluXb3zjG8UTTzxhje9qWpff0N69/MLVzys+ffEOa3xX07r8hpYAAWj5q7/6K2vf+973rLEtv6G9nwD+/Ze/ZO3/fOQha//jhy+3xrb8hpYIAXz1q18tfu/3fi+2TABLiwB+58ZTi+/c8YLYMgEskQUxn1Ef0EMCavzOBLD3L4j5jPqAHhJQ43cmgCVIABL/adkGsPQIQOI/LdsAlggBAPaUACCFLAEsDQIA7CkBQApZAlgiNgCBXrq/jIFZAlgaNgCBXrq/jIFZAlgiBNDlCsxvaO8ngC5XYH5DeynAU7API4Ku7V375n9gcQI8BfswIuja3rVv/gcWiZvP+/cl7gukLFqnhj1AYJZq4O0DLAK6jyPw+2YbwuJx83n/vsR9gZTtWqeGPUBglmrg7QMcI6D7OAK/b7YhTCxONx/fpeML5DIGeuBre9fxIgBPHDImZgKYWJRuPr5LxxfIZQz0wNf2ruNFAJ44ZEzMBLBICMADs0mU174KCPLHpiK/JwFPED6GwG/P/8DuJwAPzCZRXvsqIMgfm4r8ngQ8QfgYAr89/wOLzAbQta/AO4xQUj1fBONViOxGXJw2gK59Bd5hhJLq+SIYr0JkN+ISSyZKXYjZCLi0kolSF2I2Ai5BVSNb/5e2qpGt/3nJS17ysictqXV/sdgs5kuSSOMVlvr/n1r3F4vNYr4kiTReYckTgM8DWCwEoJiC+QCozp+TncLi8wAWCwEopmA+AKrz52SnavEBQouBALxbcT4IQPEOueJRWHyA0GIgAO9WnA8CSOMdJrIVf3GJxD72YD4AOt/nn9iD3YSLQST2sQfzAdD5Pv+SySXo0t1H3b8r16Arh6EPgLvuqc91M0E05wB06e6j7t+Va9CVw9AHwF331Oe6mQCczixwpPq5xGqfG5Dun4KLxYcS65zaP801SEOP+6Yr+zgFn9vQ9FvX81GOmQBqnVngSPVzidU+NyDdPwUX+/hQYp1T+6e5Bmnocd90ZUUvKjJRuQ1Nv3U9nwsxkf37dS6AB6/PJfCAT/dvSkbSdgEw/Y3+7wHfBNi+NgLdo78fn6wk8vJ2AZ8sNZH9+zEXwIPX5xJ4wKf7NyUjabsAmP4GfB7wTYDtayPgGF/izNc/8DkQMgr6AinZS1CNoCkABXiB2QMo3d8ThDc2CsACpyeY9LevUei395UA2s7fJAF4QsgEEEbQFIACvMDsAZTu7wnCGxsFYEUReoJJf3sA++19JYC28zdJAJ4QMgEkFYO8iO7j/n0V4T77+2zBNPOwbX6CVG/vK6L7+/GA9+dM798TQiaAwRHTj9hNVYT77O+zBdPMw7b5CVK9va+O7u+nSYLw6c7+d5YAGrIJ0xEybWlyUEoITfsvlFfBg97bLNJtKUFkFWDHjBHbj+a+pclBKSE07b8Q95/aAFICaiKE+XJD7ja3Wl9LeNO6tIBIWjzEj6BN+6ej/0KmC6eATuMAvATg99lb0plHtao3rUsLiKTFQ/wI2rR/OvovZLpwCuimuge6f08Qe006c2pl90a8PlZ2b3RLdWav0zcZ6bxRLd13oSSAJit/WgglNRKmzzOKezI9b5O7cyHjEFIruzfi9bGyp1ZxLyJ7nb7JSOeNaum+CyUBNFn5fW2EJiNh+jyjuCdTFaXJ3bmgcQgSwVMruO/gbSN8m68+zf1PRf50/3T0X8iJR9qknL7AbnJr+hJoqUqThhr7/dNjFuL5JYKnVnDfwdtG+DZffZr7n4rQ6f7p6L+QE4+0STl9gd3k1vQl0FKVJg019vunxyyIiiEremoES63wXoQfVtLLW+b9aD9KMNGeIl57lSF1c3pPR0qoffZfCALQCNdmBPO5/H5E7OqgftTs4zNvAteeIl57lSF1czapNCLUPvsvCAGoQ6aBNqnO7rfrdxdIl0pIbZOh0NsQmtyWHuD+2HT/hVIB/EQfssqnOrvfrt9dIF0qIbVNgUQCuAfzMLdl0/4L8t7axNsUwG2uuOwFeWLGu2oCfFdr23+hJIC2ETh1vTW54rIXZEcErt5NE+D99r77L4r3++c/t7341gePtsZ3Na2byMtevWz/3a8W237l56zxXU3r8hvayxfAzvJ/i68U3y/ut1b804utsS2/ob2fAMw4Wfzv4gvf/wdrL//nv7TGtvyGlgABAP5//fmDiuK7z6tbJoAlQwCA/4g//25xzt9/L7ZMAEtkQcy3Ub8EPSSgxu9MAHv/gpjPqA/oIQE1fmcCWIIEIPGflm0AS48AJP7Tsg1giRCAAT4hAEghSwBLgwAAe0oAH//3v84SwJIxAmrUr3R/GQOzBLA0bAACvXR/wI9UkCWAJUIAXa7A/Ib2fgLocgXmN7SXAjwF+zAi6NretW/+BxYnwFOwDyOCru1d++Z/YJG4+bx/X+K+QGqLVICqYQ8QmKUaePsA5xTQ+R6v4fbNNoTF4+bz/n2J+wIpi9apYQ8QmKUaqHEuzimg813X8PtmG8LE4nTz8V06vkAuY6AHvrZ3HS8C8MQhY2ImgIlF6ebjO3q+H81lDPTA13b2TY+XjUAE4IlDxsRMAIvFyu+A2STKa18FBPljU5Hfk4AnCB9D4Lfnf2D3E4AHZpMor30VEOSPTUV+TwLaBhn4GAK/Pf8Di8wG0LWvwDuMUFI9P7oQnQqR3YiL0wbQta/AO4xQUj2/KYYguxGXEMGIBLwLMRsBl1YyUepCzEbAJahqZOv/0lY1svU/L3nJS172pCW17i8Wm8V8SRJpvEIW4Qd994vFZjFfkkQar5AJwOcBLBICYJkvI2J0W+ZkpxlegsUguqs+gewI8xUXkZOdqmUgQGgREIB3K84HAaTxDlkC+OqiCtzxbsX5uJ803mEiW/EXl0jsYw/mA6Dzff492U24WAjAtz3t/Esml6BLdx91/65cg64chj4A7rqnPtfNBNGcA9Clu4+6f1euQVcOQx8Ad91Tn+tmAnA6s8CR6ucSq31uQLp/Ci72ibkGTufX/iz6re3p/n0JwEcmxtyGht/xei4XIhNArTMLHKl+LrHa5wak+6fgYh8fSqxzan8Wfz6/Xb/7EoCPTFRuQ9NvnX8x2UQmFlMugU8e8rkESibSdr9/UzKStguA6W/ANwD4BsD2tRFwjC9x5usf+BwIGQV9gZTsJRjMJfDJQwKgTybSdr9/UzKStguA6W/A99i//VMnYPvaCDjGlzhLbR4iLxkFfYGU7CWQVT4FoLIHBWYHoHR/jfZpJqIAHKMIPcEkvz2A/fa+EkDb+ZskAE8ImQDCCJoCUIAXmD2A0v012qeZiAKwvBCeYPg+7L76AjQd4f31miQATwiZAJKKQQMiuq8g7KoI99nfZwummYdt8xOkentfHd3fT5ME4dOdB35nCaDRS+BH7KYqwn3299mCaeZhX2PkKDaAJoLyiVHp/XtCyCqAS/ZJR8i0pclBKSE07b8Q95/aAFICaiKE+XJD7slxAukImbY0OSglhKb9F+L+UxtASkBNhDBfbsjd5lbrawlvWjejgEhSPMSPoI37J6P/QqYLp4Buqnug+x8giL0knXlUq3rTurSASFo8xI+gTfuno/9CpgungG6qe6D79wSx16QzeyNcasRLjXS+wEdqhJsBGF8lqMVIN2BUS/ZdKAmgycrvayM0GgmT5xnFPZmqKE3uzoWMQ0it6N6I12RVb/rdVCHIV/5pM9J5o1q670JJAE1Wfl8boclImD7PKO7JVKVpcncuaBxCFMFTK7gHbMsI3+arnzGLUCJCp/uno/9CTjzSJuX0BXaTW9NPpZaqNGmosS+Zlh6zEM8vETy1gvsO3jbCt/nq01mEUhE63T8d/Rdy4pE2KacvsJvcmlrSMmvp/p5Qfdm0BTUyxhGuxQjmc/kHRsSODupHzT4+8yZw7SnitVcZUjdnk0ojQu2z/0IQgEa4NiOYz+X3I2JXB/WjZh+feRO49hTx2qsMqZuzSaURofbZf0EIQB1yRqBNorP77frdBdKlElLbGEhUAdyDeZjbsmn/hVIB5K7zVvlUZ/fb9bsLpEslpLYpkEgA92D2EpQHeFqSze+/IO+tTbxNAdzmistekKMjcKNNowHwfnvf/RdKAmgbgVPXW1MNwKX+/x/xjZ+pwcv3snnAN233v9M4B799Ubzfow89tKCdsv3E4v6X3V9cdMYL7bvWT+RlySznHLGuoOU3sYQWgf/s408prr78amt8FwnkN7R0lhc/9xkFLb+JJbQ8c9MzBiQACEDgZ1t+Q5kA8rIECIAmAtDvTABLa7n+pGcUtPwmltAi8Z9PwC8bgNblN7R0lpedelhBy29iCRIATRKAfmcCyASQlyWgAgB2Rn4RAN9Zl1WATAB5mdj7vQAAniYvgH5nL0C2AeRlLxLx9V16vprALwnA2wL8Pv4c+o6UoKbz+HX5H1g6BHDxc55R0PKbXESLH9nVALoHu1/XtS09jzcY+n29GpH/gYkl4wbMEsQiDvQRWFNR3wcCCeg+ECjd35/LRxE27ZeNiBN7XCTgbAgg2xAWMQEIsN7Fl0b7afRuOtaTgj823aft3HlZGipEJoCJxWflb9LJPXC1Ti5Abz9IgZyeLyWBlBzyPzCxpLwIWQXYgxaN2ONu94QgwPsowmwEzEbEvEwsbg+BdPd0m9flZyNp5GUiGxHzsjiX5cuXR7fgRIP3gG3sk99UXvKyxGwEu2uRJ0G5CXN9/mO3bSt8m8iW/8K3jIglSACTk5PWFgMBeFdkJoCFIQCMd4jumQAyARSLwTAp9SMTwML5/jHeZQLIKkBWAbIKkJe8NI/Iiv1v8gxom99fGYVtkYJsU/hwGrIsAkgJym/rQxAcA9APLCUcGsfw+5lPf7r9TrfbdcptrJsPAspLXib2xFyClASagOaBnu6f5hr4/b3On4YcpwSQhjT3GfF3HLsjgN4Rjn6n2yUZpFGReclLlgCSrMA041Db0v19tqFPFvLb/G+OVR5CEwGwrc19mS7nn32+nV8g59OTQLqd37pH1uUeMJHjFSZyOvGMdGIP2nTET/fXdj/C+8pDHvi+IGmbCuALmQ67f0AskPN51smnRALgd7qd3yIA9s09YO8D/z0vOCx6PvIbmRg9magtfbgpWWjY/k3pxp4smgjA79OXAARuQC0S4He6XRKC9ss9YO8jAGUtZgIYQwXwo7oHbioh9N1fo7nPKUjXNeUd9PVaSOxPCUC/0+1SAzIBZBVgrxzNvfjcJ2MvHdGHifRN+7eVHFOikRfndT9d9zVKlmGboa/v7wyXvOw1Zb99ea+0GIjf3vQ7XZeO6MP2b9L1F6JgCK49WfYB96i/9YwTLRGLfbe3tdxDF/eiMmdqxEqk69q2de27YOXTmqzyaTmv1ICXGuTSET0Ftwf9qPsvBAFIXRjw9ff8LQNhkw1DtoOu7RCJVA7fWJcljD2DAGQzEGj12zciKf329HdTWxAC8OK+3GheD0+3p7/bJIo2nb5tf+/ma3IlLtZFIJZaIDtCE6C1Xft7u4I/RuDPbsaJPSpUOgV42rSd78qtUK5F2/4TCzn1l75LF/frUkNc19Rg3hbgiaSLhFIVYE+pFpSCuokEmsCv37xDv95vz3UT9iwVQIAeJtanTUbHtC0YAbSV8Wra1jc3IBX1R3UnTuxhuRJt6kIfNaLt3bItQywvu3U57LVnF6d88rSCz+e+8wRrfl1+Q+MvOy+6ulB78N2PN7b8lvKyWxcP+LO+do41Twj5Dc0NCeQ3kZdFuQjsAr+aSCG/obklgtPOe1HhJQOty28oL7tl8YD3TevzG5p7AmgigSwl5GW32wD49N+zDWDuSaCLALIkkJfdpgI02QCyCrCwBJClgLxkG8ASIIAmW8AFL3mZtfyW8rLgNgCRgG+SCPIbmh8C0PdzLr8hgp927Z2vz+88L3Or4+PO8/q9/P0CeZsKoO9pfIDWNZ073Sf/A/UC2D0B8FsN8L/o5vsyAeRlfgjAA9av2373KQPg9yTAtq5jBfiUHPy6/A8MEoAHvG+sgwBo+U3lZc4WQCyg8l3Ng1e/PbAF/q5j+T594zGRRLxkoW35H6gXAd1/+pGfdsuut+d3lpe5WwBh2jyYBeg+65rO1XZOrd9b3+sDb3usGJcENNJ74HsCyCHCeZmzZcNVz45g5Ps12582dufi2PR8vjWtzwQwuKSgT0f/Ox58byaAvMzfcscpm4vdcezetowL0qZRn3WAPxNAXjIB7OUSQDrap4314547L3npJcbvjmOzBBAWAd+P+GnLEkBe8rKXEoAnAU8EXvzPBJCXvOylKoAIoGn055xq+Q3nJS97qQQAwDlen7lSUF7ysoQIQMeLBNQyAeQlL3vIMtuIvabRP6sAecnLEiEAkUCbGpDfcF7ykpe85CUveclLXvKSl7zkJS95yUte8pKXvOQlL3nJS17ykpe85CUveclLXvKSl7zkJS95yUte8pKXvOQlL3nJS15mvVx22WVFV5vv4+fzOebrWpdcckmRtnH2adtP7dhjj12USUTbtm0r0jbOPm37qT396U/Pzz8bEPc5pu+527b1Ob7vvXetG+cafc+TArQLsNr+O7/zO9Y+//nPtxLAKPv4xv60e+65ZygJNBHMMNLp2wm79mf57ne/W3zwgx9sBUCffdiuhe+0X/3VX7VjXv7ylw8FQdP99nmGuXp+7nXY83ft0/b8tD7P3wmw2QC3zzGzJYAU9MO+j0KCfe8BkNDZ0vVd4BNwBVSOTwHIOr9PH5JIG+foIgB/vN+vbX1bZ+Y6Aqo+uzqfOi77CawpAP25hgHAgz797AKAB5nfr2191/MLdH3Ap/vWvl3Pr336PH/ahj3/2ADcGwmg77mbwA9Q0m2sbyMBjvNA5XiRgM6ZgrmLADzg/bGzJQDO0XW876h+tB5GAh40fn+NnE1A7gJAG/j5HEYAAlBKADrvsOPT5/fg63p+D9S25/etz/Or7bEEMOroO18EoGOGnUdAbiOANgByHOQgsAqE6agvELPvMALQtWjsPwoBpED3BDWMAASgFPz6bAMA4FBn9eJrE6DZtwsAHmw0vveVAJruUwDtc7wAnIJfbdznT4mkDwGM+vyzGoFHAVafc4wD4PkggBT8TWTQBBQPUIGwDYAeqF53bxr5JUW0EYk/57DvXfc/LgEI7KnxiU7YJkL7jpp2/FQ18MDukiT8dr73lQCa9mtb3zWSNz1/GwC7nr9NlRgmSaTPPxIBtBnRlhoBdI38XQTQNDoDnGEjMNu8Du+lgj4AnAtvRJOkMKoEoE6ftmEdUB21Dfx9ATjbEXy2x8/m+bvAP9/PP6c6+ELr8F2qwihqxDCgz4YAhlnh2SYVQEAcxYg320XX6dreZOBMR8o2AAyzQgsAqcFvFCPeuCO4B0nX8V33MIwA+jy/J8BRjXizJoDZAnx3EcCwdaPaLbpAPowAusT8vgTgxf1RjXizUQHmwp8tMX9cAHh91X9q/TgAGCYCp+BP7zPV0bvO43XvcQmgrfUlwKbn77JB7HUEMO4+wwDe1w3Yped3vRupCR7wqUV/GAE0eRt03j5xAHNBAl16btex6qgCe9NnHwCk+/nzdhnh2nRsD+A+Ls3ZPn8b+PsSwKjPvyAuuvkmgD5BOsP26wP++Vy8sVCA9RbkPhIE+zQRQNP6xbakIGv67CNBNAGgaX0K2mEgTUf0+Xz+ptZXghr1+ccCy3xLEHPtxx9X59+dJJCSQR8Jwrdh6/c0EugzgjYBdL6BuxAk0Ae8i+b55yoPYLZkNM49L4ZOkAJ2TwDuXIOgqeXnz0te8pKXvOQlL3nJS17ykpc9f7n2iIOKtI2zT9t+aqcdNLko9aiHrl5bpG2cfdr2UzvlyKcuyud/6inHFWkbZ5+2/dT2n37Gonz+Z256RpG2cfZp20/twMke/X8u8qHbANi1//f/4DeL//ORh4rv3PGCVgLosw/b2U/7an/a64/fPJQEmu63zzP0AWHX/izfL+4v/vYfrmglgD77sF0L37U/7Y8/uHooCTTdb59n6APCrv1ZPv7vf12c8/ffayWAPvuwXQvftT9t/Wd/fCgJNN1vn2foA8Ku/c8/+/zirJNPKXYcu6OVANjGPuzbts/Vl19d3P+y+63xncb+tGNL/HaSwFzkQwOSj73w2RF0fcAn4Gpfjk8ByDq/TxcB+P184xxdBOBJxu/Xtr4NQH/zsz8UQdcHfAKu9uX4FICs8/t0EYDfzzfO0UUAnmT8fm3r2wD0jG9+MYKuD/gEXO3L8SkAWef36SIAv59vnKOLADzJ+P3a1reBWSD1rQt8OgaAC9yHHrQx7st3kYRIoIsAPOh947ihBDCbfGgPVD9aC3xtJMBxHqgcJxJoI5QuAvDX9Mf2IQARSEoAOm/X8R6ofrQW+NpIgOM8UDlOJNBGKF0E4K/pj+1DACKQlAB03q7jPVD9aC3wtZEAx3mgcpxIoI1QugjAX9Mf24cARCApAei8Xcd78GsE9uBrIwGN7mz3IzzA9+DXObqkhPSanox6E0BTMkSfbCQBOR2FBcQ2AHIc5CCwevE9Hc1FJMMIQNeisf8oBJAC3RPUMAIQgJuA2AZAjoMcBFYvvqejuYhkGAHoWjT2H4UAUqB7ghpGAAJwExDbAMhxkIPA6sX3dDQXkQwjAF2Lxv6jEEAKdE9QwwigbeRVayMAie6AW9+lOohM2KbvwwhA16JBGr0JoAnooxKARmhvfBPAmwDkgdoG/FSVGCZJ+O1870sATcePSgAaob3xTQBvApAHahvwU1VimCTht/O9LwE0HT8qAWiE9sY3AbwJQB6obcBPVYlhkoTfzve+BNB0/KgEIOAKjPrdRQACqkT8VJeXiiApou08Ih2/ne8jEUBbOmFfAhDo0zYMgGzrAv8wAOr66XXa1o96fF8CEOjTNgyAbOsC/zAA6vrpddrWj3p8XwIQ6NM2DIBs6wL/MADq+ul12taPevwoBCDQCYxdBOCBKvBznNfnRQJdx3tVwe/Xtr519G8igD750MMIYJgVXiP1bIx44xKAB3nT8VJPus4xjACGWeE1Us/GiDcuAXiQNx0v9aTrHMMIYJgVXiP1bIx44xKAB3nT8VJPus7hR2CRgFofKzzbGOW9GuDFf9q8EEAK/nHzoQWUJvCPQgBtrQ8BNNkaJH102SC6jJWpjaLtPAJKE/hHIYC21ocAmmwNkj66bBBdxsrURtF2HgGlCfyjEEBb60MATbYGSR9dNoguY2Vqo2g7jzcCpgTQZRUfI4YAACAASURBVARMJQCJ+7512RDS66f7+fO2EkCaddSUTdQnM6kt4KZNb0/3abL4e0NiHwJIAazzdnkhdP4mG4NXYbrOI7B06fldzy+gtoG/LwGkANZ5u7wQOn+TjcGrMF3nEVi69Pyu5xdQ28DflwBSAOu8XV4Inb/JxuBVmK7zeH2+CdzDAnEkAXTZAPoQQEo0QwloseRDe2NhU+sjQbBPEwE0rU9JaxhJpRLNXD+/NxY2tT4SBPs0EUDT+pS0hpFUKtHM9fN7Y2FT6yNBsE8TATStT0lrGEmlEs1cP78MgXIHygYg8PaRIJr2a1u/KJc2EugTxdcG0PkG7kKQQJ8ovjaAzjdwF4IE+kTxtQF0voE71yTgPQLDLP9Nx6b7tq1f1CTQ1CaWyNJmQ1gqz99mQ1gqz58Cdo8Bbl7ykpe85CUveclLXvKSl7yMuew4bFWRtlGOP/vss4u0TcxxjYKu5YwzzijSNjHHNQImZplj37Wcc9ipRdrm6j99xrrlY51L/+O6deuK2dSdGNeepP9x3OvPti7DbOsaDP0vn71169C8ZfZZCPC/7eZDivtetLl42YUHW+M7688+7ofs97CO8thjjxUPP/xw8eCDD1rju3Wg8vhbX3jw0JRmohH/8qHbYxwC31nf53g6idKnv/71r1vjO+v7HJ8m9Sg2gPV9jqeTHPN3v1kc/ms/WRz6c49Z4zvr+xxPB3nLa94S21233GXuKHWeozZPFeP8p2+56RBrL79o08gkoP+Uxv85KgjTVPFRSUD/KQv/56jX95mWw+I5uv5TGv/nqCSQ/qdbVj2taAS4spDatvWxRm646tlFUxu1w9BJ1EQEEMPWg3+w6NNh+JPUIhHccmiv49PYABFB3+M1UqiJCPoen/rmRQR9j0992yKCvsfTYegkahecdLKRwD1nnt7ceXqAHxIH/HwfhQBSQuf7KABMCb1PXYcuQmcZ5fopofepq9BF6HwfhQAEfsUVQOitBNCVaphmGbWB/5RPnlac9bVzBhrrlj973djSAyOXJIJxREiOVwcaR4TjeHWgcURIjlcHGvf6fcKBu45XBxpHhGTUFwmMQgAp+PkchQBS8PM5CgGk4OdzFAJIwc/nKASQgl+5Hn3/wxT8fI5CAIBfEpz+v6EE0JRMoBjnLgIQ+LfffcoACfh145CAxH5GLqkDI40gldjL8epEo4DQH69ONAoJ+OPVica9vjrRKCTgj1cnGoUEAP91zzl6QBIYhQS4/jjg98ePA35//Djg98ePA35//Djg98ePA/4m8m4Ff1c+cdv6JgIQ6AF80/dRCYCH92K/1IHeI8hxg2Kz1IG+f2J6vNSBvp2o6fqjSAHp8X3SiruOlzrQtxPRebzYz2dnJ+q4/rjg1/Hjgl/Hjwt+HT8u+HX8uODX8eOCX//f0P9trgiAkd7r/oBeEsEoBOBHfq0bhQD8yKd1oxBA0/GjEEDb9fsSQNPxoxBA0/GjEIAf+bWO761GpCHkMxvw693N5vjZgH8urj8b8Ou/Gxf8+u96gb9LBehKSQTsjPYCfdrY1pcA0pHfE0AfFSB9eR6AfVSAtuPpRH1UgK7r91EB2o5XyvCwztR2PJ2ojwqQdp5RCaCJfEbt/Pn48Y9vIu/e4E+zhtjuCxa2kYBsAE3glxTQhwCaRn5PABBDFwF0vTyAN0yU7DpeVYu6CGDY9YeJkl3Hq2pQFwF0HQ/wh4mSdJ4Tjz+xsfP0IYA28hl35MvHjw7+tv9vaCGBpswjX9RgWGEDjf7pepHAuCN/SgKzeXnDwDfs+GHgn+/rDwP/sOOHgf/0U7tdfcPAn0fu3TvyjwR+X8RgWNbRfGcndY38+c9fpJ3HXXs2I1c+fnbH89/1Ie9Fu/QZ+bPYN79i4zhBPvn97R3/325fePBxHz4fP/vjFfGX/8Ol/R/mJS95yUte8pKXvEwMpnGOrd+PkY470ZDGOe7x46TjTjSkcU7McvrrcY8fNx133FTqppTq2U77Ppv/bdz/btxU6nFnBZ75v51cqO1O/L71FVcVahOzSeMcpyP5NM5xOpJP4xynI/k0znE6kk/jHKcj+TTOcTqST+MchQT4rx6+JSThKJV6nP+NoCmlUo/zvxE0pVTqcf43TVY7Tj2FYbMp903CUSr1qOD36bfjksCdxx5efOYznym+/e1vW+P7qOD/h19+rPijTz9afO0DDxYjkYHAr0SOcTuRz8cfpxP5fPxxOpHPxx+nE/l8/HE6kc/HHwf8JHLQRpUClErt/78+9QAmXLyCQqdHqacwkRR3HbWeQnr9UespTDTMZzBKPYWJpDjpqPUUtGxY80MFjRh8/sejDz20UIReX/DfddddM8DflwQEfhGA/z6UADz41UZ5eA9+tVGOT6f6po1yvAe/2ijHe/CrjXK8B7/aKMcrjVPgVzZX386TEoH+Q6SCUWPy03oKo8bEj1NPIb2+r6cw6vXHqaeQEsGo9RRSIlAmHq46fvcB/yOnHxdHfw9+fvcBv0DvwU/rNfrTSXwe95WnP90++z68Qm6Vx3377bfbZ9/jFXKrPG7NGDTK9X0eNzMa8dn3eIXc+umy+Ox7vEJulcd98NsfsM++xyt7y4Ofz9n46fVf5noKu6eegv7DYQQA+D99wSmt4O9LAIAdsd8TgH7fc+0Li94ipPK5RQJ9O5BEOOVziwT6/oESIZXPLRLo24H89T0J9L2+REjlc3dN8d0lQiqfWyTQtwPJr6uOgwg5DglI8tD/OTFmhKHe58QsIhTHBf9cXH/c+RX8/Y8LfiQ3qQR9wP+SbZtM/G8Cfx8VQBIAgE/B35sA0oeXGDmbYhyjjiBpMY5RR5C0GMeoI0hajGPUESQtxjHqCJIW4xiVAEKE2SHjF+KsItTGLYQ5VxFyu/v6s43Q6yP2pwSgdV4SgBT8tmHg1+g/NvjTfO5RwZ/mU48KvjSfe1Twz+X1Rx1BmvK5RwV/ms89Kvg18k/MIrdgNuCbi9yG3X392abkzgb8LJIE2D4M/CyfOvuQgiYS+NQb74zAH2vkz4k1izyfO4/8e/zI7w1/HuSsU+sLfmxn//7LXzISAPwjAT+Db3GAfzZZXXnkXxz/3yjgl6ivkV4NQkhJoeu+Mdzf8ZzNxddffJx9jgT8nFW1BxZzyCP/ovz/xgG/F/k98EcBP4Z6vD2AP4+8eeTPI/8eMPIL9Pp+2mmn9Qa+B78Cvsb6//PIvTfk4+eRf0/S+dMF4NPGuXfF7Iz7/+dc7D08l3tcH/9EEjOxu55/d19/tsf38fFPzHNBndn8/3nJS17ysvDLB7/4neJrf/B3i465fu7GycK3/E/lJS/VcuONN46cWfen7z2h+MrLtlrz6wH/f/3H7xeLDfjf/9drrf3v75xjbSGJ4Nhjjy2a2lI5fi6Xk8+4ZFbXffbmJxdq457jvq37zOoebjr3wMK33Q5+9I1R9CXAf/BNNxfHvOc9xa1f+coACRxz4NOKyw6bLhYDgAC4zd5aAp/PEy75SWt8hwT4HEYCb965ofipe84daJ++5XkF6/ve99133215C2ryDw97Dm3ftWuXtQ9/+MMDre/xf/mOU4rHH9xVfOkdr7H2Wzu3Wpvv688H+M++8KZiNsC/+MhVBrpLT149Fgm8bsdTi0ufuayYDfDfcfPBxSde9UxrfB9GAl++59iiqc36hfp87L4E8KOXTxb/8uc3RPCzeBL40YsmCwhiLoEvwDz00EPFNddcEz+7OqAHv4D/W781YU2/h5GAwM8n7ZqjVsU2jAQEfNq1114bm9aJFPhsegYBb8sFv1Uc+aJvFWfc+TfFc679L9b4TWMb+7QdD+gB+n/7/ZdYgwho+s42CKHr+j/5W98u/uSf/7XwC79pbGu7/rwYxkrwjyoBpMBP26gkMO7oL+D/0sOHDjSRQFNIuoD+yLmHF+duPbD43htPHmizIgKBX66SPioA4AfcEICXAGgCPUQwFwSw7sADI9jpYEcdddRAYx3baezbRAAe/EUxMdDOvvW7kQTa/lSALgIYZZsABOAvvfTS2FICEDm0ARCAA/wXP/TP1kQCfOeT3+zTdjwA94D3ROBJoO14AD5sYZ+FIoBRwN8G/DOml49MAh9bdWBBo58w+vM5ChFwDQ/2lAiaCABgA/K//vCFM5pfz3cIYlbg17q+4E9JgE+Bfi5UAIG/CfjFmjWNROBJQOCX2A/YmwiAJnWg6Q8F5ACc0X5UgvCqiicATwJd6ozfBsgFeJGAgN91PFLTgycfMUAEXiLgO1LIsOtLCvCSgIC/UGqAxP9hUoAHPmJ+06ifkkCbOgDov7D64KL44I/YJ+Bn3Z8cOG2/+xCBwN806rdJAIBfAL/iqPXxuyQBffdk0JsEmsAvW0Cn7nPK8QZ6Fk8C+q79AP8Dzz161gTQBP4mAhAJNBGARn+BPQV/XymgjQS0nn2aAETBC6/rp01qQBsA5+p4SMA3EcJ8Xr9pKb5bvv93T4zVNx65eHvxhlO3WON7FwGk4G8a9dN1/PYkEMF/0OFFcc1tRgKx8btcP4wEmsDvSUCjP/t5AgDUAF/glsjPOhGA307rpQq0gX8YAQD+z1z7ogHAywNwyeGD5wH880UAF5x/vhEA9zqMAAB1SgD//v89EYmhLwGIBKT3+yYbQRcB+CZbhnT/PgCcr+MhAY4XwOf6+o0EUHzIBpDZjP7DpIBRRH+tp1111WBZrQECaGhIAZ4E2nT+NrFf4Ked99zJGQTgRf50tE+/s30oAQwz+N17771FF/hpfO8CvzwEkMRsCUAds4kEUvBjJ2giAD7XrV0bm9yAfp327aPTeSMg4P/iZx4vPv3R9w0lAJUyawJQHwDuicc3LY8/eGFxxxWjV1Jm1P/lG6aKf3r0bGt8Z10XATzxxBOthj8P/I985CO2L59NBCCg+081/b502VOLYaO/F/s9+NPR3xOAPjXqe/Cn+3QSQB9rf5sEgEgv8POdhp7fBP65JABAraVJFaCxDw1S8AQAmAV2Rn2N/LL6+5iALhvAMDIA/Hdfd2mrERBwzAaA83l8HwlgNtdvWj5w387isjOPLMYR/wH+//qNm63xvU0NWLtqXwP+d77znUgCqTrggS/wQxqs930IAhAJSO/Xb0kHTQTQZfEfBn573nJETwEuY58nA9kH2Hbms1YXY2dFtYEfkGP8k2FP4B8WIzBXBOBHIBZ1SJpcgYC/iQCo9+cDf9R8VWCBn31HJYAu8d+7AYcBqEuE35OPb5MATjt2aiwCAPhF8e3i+99/xL532QGaSGAY8DmG1kQAvnkikArQRAACe5vY3wZ+FsAsEvBGwDaPAPu2EoDA/4XPf95a05/V5AEA/BL1RQLDwD/XbkAPeIFenVAuwBT8TSTgicADf1zw9yGAJj06BdAw8OzpxzcRwLgSAKAH/JDAMAJoIoG+wE/7UBPw/e828V+BPqOCPyUBuQN9U0yAYgQ6wa8oP/6sJgJoAz8iv8DfJu43LTIUzoXrB2B7IkgJQNvb/jz0ewDuiUBkwDqFA7cRQJvlX9GAXeBPxWgBSNGAfQG4Jx8/VyoA+n6qArTZAIaRgCSBLuD7PiRbQJM6wLYmArji+WtmRPuNAn5PAp4IfBPwe4Hf+3Vri2ywxjZZZRnpIQBan1F/Yp6TgQT0tPWJ2vIk4EE/DPzezedDgDXqDwN/E4jGGT339OP9ggHweds3zqsXoI0ERgG+XwC4SEABQV3gFwHIDjAu+JuIIG0Ts8mH5g/scsn0FfnTZbElA8lPKyLwwB8m+j9y17UD4b+jAD8nAzWrACceuWHB+4ZAPwrwUxJQf7FowPJ3G/i14NrzXofU1ZeX3UQEo4Zx5mXuFiSAHc86cMm8e4F+3AlM8pKXvOQlL7PJyLrtyGXFL154RGz57eUlL+XypoefUVx58/oFB8SXDzusmG2Bj7752ID/z65cXvzLnTZ7T/Hv3/1GJILdVdAiL3nZ7cvXnr2l+NX37ip+7KMLSwIfKcH/nWc9q7jjwAOLhRr9RQA0EQDfRyGCzZs3F2nLvSgveyz41RaSBAA/oz+fEMAoJOAt933zsQG2xP+/+5l3F//4lY9bExnwXYTQRAIe7KeeeuqMlskgL3sk+H967Q8Wr173VCOA73zpoyMTwN9vP6L46NTohPFlRwC0N23Y0Kuk1x99YnXxf4v/bp+An3X/8zfPtN9dRKA8ekgAAhDw//XtL4jSAJ9NBTWaQH/RRRfFT333ZJB7V14WPfi/ftK2QiRAgwD62gIA/temDzPw6/vI+vtv/V5BGwX8f/sPVxT/77+910hAjd+s7yIB769WEY0+BTU8+D3YzyvrCKilpJBJIC97jNh/5boDIgmIAM64oNtHKcDfu+VJ9jmuFPAv//IvUQoYhQCaGlKAJ4E+BS1S4DdFtIkAPLgB/aZbJ4pDDjnEPptIIBNAXha12K/myWAUAvBtHPB7NQApoC8BCOj+U02/L33ast4FLSCBrmy2VALwJOAlgFQVyASQl0UL/nTkp/3nV17dmwDsXOXI/4ydhxSHvHj8en+AHymgDwEwqkMAIgHp/fot6aAPAfh01pQA0nx2gMxIn+r/3gaQ2gfYPxNAXhal2I/Bz4/8+i4DYB/w++Wcd28du6MDflofFcATgG+eCKQCtBHAuAUtJicnDdRqTV4Av539c4/Ly8RiCvLBxefFfTWN/LL+LzQB9LUBNEkBTUTQBP6ughbDVABPAmoe7B70arnH5WVRLYAagEMCgD1tsvyPCv7ZEkCTDWDbmmUFrSudNwW+wG9RgU9bNu8FLTzYM+jzskeRgBqg98AfBfxe9z/8rmfZJ79HtQcAfsAuAmgDvl8AuEhAAUF9wD8fBS3ykpc9jgSa2jjnggT0qe/jLl2jfhsJDORjl7+HgX8+ClrkJS9LepEkMFsCWOhlMc1um5e8zOvy5CevL37gB/Yt9tkHPXWf8nNZ8aQnrS323XeqbBvtc9lTjihWPGVbsXbZicWBy04qplecX6xetqPYuPz04tAVFxSHr7y8OH3DPcW12z9UXLDlDcWZB91fnLbu7mLH5I3FcatuLI4+4Jpi0w+ebceuXna8nW/ffbcU++23tbrOVLVuU3HA/tvtOpx//fLTys/j7FiuyTWOOeC64oinXlEctuKSYnO5nuP22Wd52VaU93hUec5Div33O6x8htX2HPvbNTYWT37yBlu3zz6ryt/Ttl/5+PbM4XOwcc4f+IEnWQvHrazOs97eBefhnT35yevsOmvK5+JZt6w4r1i/7GR7Bp7lgP2Ptv15x5w3nPMpdiz3wP1zLMfxPDzX4SsvtU97xhXnFEeWz8s7PH/qDcXJa2+362w/4GrbzjW4V56D9xiee/WM5+CT9bwH7mnV/sfYM5275TXFyQfdXJz5jLuLE9ffUDx/48uLc6Z2FRce8sbihc98sLhw+qHiime9s7jyWe8prj/qPxQ3bH+8eMVxP1Nce+RHiluO/lRx546fK+45/ueLN5/+B8VjF/xr8e4X/NfibWd8t/z9reK1J/9a8cMn/2qx66T/VNx2zH8srt/+H8rjHrPzXXzom4tLtz5cXDD9BmuXH/aO8vP1xVVHvK946VEfs/Pf9OwfK67Z9uHituf8R7vmW07/dvGqk75R3HvCLxSvfO4Xipc95yfsuNMOvqM4fdMriisPf7S4ZOvbymrUjxQv2Hx/+RyvKi4rr/HC6QeL8575Wlt35qZXFpcc+tby2m8rjv6hS4uTNtxQHLZqZ7Fj3VXF4ZNn27oT1r+0fA+3l9tuLJ634SY77oxNdxXnP/N19r54F5xnZ/nOzt3y6uLs8n1dd+RHy2f9ZnHHsT9V3Pjsj5fP8CP2LFcd8f7iRc96V/mObymOO/DFds5TN95WHnuv3cMVh73Tjr3j2J8un+ez5XN9sbj7uU/Y8/H95c/5yeK+E36xfO6vF+96wV8Ub3j+b9s7feDEr9l2rnHawbfbc1x4yEN2r2dtvtee45gfuszeDdfkk23nl++Be7p62wfLd3ZnMUHnDR1lpXVSOgkdSeCkk9JZaOuXn2qgPPKpV1qHpaMCSDrkWRt3RQJ4/rq7ihNX31Z22quL7U+9qiSJiwzQnA8ABUBNVuCfNhBwfn4DFr6vLMHMMWzbUF6T65150L2RADgngFluYJy0xnGQAB1coOeckAPEpibSaSOAANBV9hnAM2kACufbaOcXwQSS3GSgP371TUaI3C8EwL2H9zgdryOy5frswzPwLJAo36dKwEN4B//gmfad9w3QeY/nb36wOHHNy+0daP9w7nDfgQDWGilpXXjXK8rPNfbuUwIA7HR4OvgpB91qnYSOBDgvKkmATvqSIz5g7aZnf8JAed8Jv1TccdxPW0d99fO+YR3y4TO/FwngTad9q3j9qeVMxGUnvf/ErxR37fi8ARpSOW/LD9s1AMBFh7zJwAgI6JD8Blx8f3EJZo6BLG4++pN2vbee8Z3yer9sBMA5IYArSnBBXjufcY8dd+Xh77EOLtBzTsjh1I0vswbBcR+sf/aaiwcI4IinnWsgPeWg28pzvtKACgFwfgAEeCABzs8zAHxIEuIC9K875deNEG8u3xEkBjnxHi859C12nXDuW404ID1IgmfgWe4+/gkjgNuP/ZyR5S1Hf9q+874hA97jO8/68/K9/j/2DiBd9r+4PPdz111d3v9L7H/jns4pSen4p5czWj39OrtPnv/sqQeMvBoIYI11SgGTT0ZNgEQHBmCM2oBRoA/gvsaAT6fnk9H5qiMfLc7e9BrbTicFDIzcdOIgaTylAsBy66SAnevQVpYjGfvQoRnB+WR04x4Aw3R5Lk8AgAKAQBQCYpAwjrPOzboA+MkI9DD67juUAAJhrLL9w+9VlQQQjuMa3H8A/7RJM0hDJ6y51Z4ZYPM8rA/bp+26QZpYUywrnw/C4BkAP413CzA5VhIEz80zcU6kgHM3vdakKp7fJI2SkOvnmKiutbEiPZHdRnsHKQHQ+D9esPkBkwDoHIwc5z3zh8tR8+02mtKBARijNmAU6B889TdtVGfEe23Z6SEAJIAPn/9Pxdt3/rFtp5MCBkZuOjHnB1gAADDRSV/0rHfbdWgvPvy9dm0IgRGcjs3odkV5D4DhFcf9bCAAJwEAEIiCkR5gXl9KJ0gMdG7WAfadJtm8tDiplG4AM88K+DwBPGvyBUaCR5cj5onrry9OP/gVRgDsz3q+Q5AcB3lwDUZ+wA+4kWaQhh485T8Xd5b3eX0JbJ7nokPebNtpSABBmnigfK+PGGEwggN+GhLAS0pgcqwkCJ4bqYn3iBTwyM4/Nanq3uN/wf4LCJl7ggAAPO8uENIbItnxG3JMCYAGwU2EzjIZR2c6kUZhAfPgH9xpoxKgpwMi4gN6GoBk/SkH3lV2nEdM9Ec8hSjoyICF80gEBkjhOlsiwCEcGsALwJqy7eEethm4IBIRABIIIyDAkGTBfXO9oAZsdddb7sC9zwwCqEXzfR0BLLN78SpAkIwCmAGnV124HqM+74P3NGnPvC2qOewTALjByBRgS9zfXKlG68p75x0ATJ6J9yZJArCzLyQbJKoL7DgRgIgtXHParsl7DupOSgCBeLkO+9BZNCIxOgM8gBlG0wDMW4/5jI1KgJ4OiIgP6CEAJADWv+m03y/ed+7fmuiPeApR0JEBC6MyAHjuumts1KEjXlyC46rD32ejP4RDA3gAC3ACKu4B8RlwQSSSAO4vJRBGTIABMQVJ4i12Pe6ZUReiee7TrzGyOe7Aq+w7JOAJADGZ/SCCU8r7QwqAAAAP9+JVgBdsvi+CGXBKitAoj5TCO+E9Xb3tQybJQABsQ4oBgIAPMr3lmE/byA8B8IladcP2Hy2J7+0GTJ6J98Y5kSQAO/uiAj1w4lftuV9eHgcBcB/cI8/BuwrqzcNGWGeUakpKALxf7o3rmARAh6l15SkbnUInPN46JZ3siBJsdLznleInIigEAOgR8fkEjEgCF2x5o30C1nUGxm3WGferwB0Avn7AthCIZ4O1ALa1EWgQAPsEArggEg/X5H64LtfRyCc1ApG8Fuf3bSQA2QC4p3Q/rwJABgKOJCKIhuNraWXK9HjuC3BDACsrcuOegmSywz4BNcercZxULO5b5GsqV7kdkuQYAH/K2jtNEkBiQPrhWoE4l0cViGsGu8jkAAEEElhtz8H/y3X5TodGbASAiJCMTqETPmadkk527/Ffto73hlL8RASFAAD9rpO+Zp+Io6875TdK8f+/mRgMWDmWDklnpAGoAPDXxFEK8ACi80y0fq11ZEbuALS3mtoBQQQC+NlIPFwTkZjrch32RQJgf873wlIkZ0R8ztorDBjHHnjlAAEEFedtJeCvNvGY7RDAMWsvt9HUqwCMogKOJCKIhuMlrfAs6PHo6bce8+NGABAn+3NPSCaAmtEcUN9Y3jPnuHH7x+04iI6GKsE702+2IwVxDETx0PN/1yQBJAakH4gEGwckB4lzLbvH8p0Bek8AZ5UqF0TGc/D/Xlf+v0hhE2HUmKrAeoh9Avqgm15g4qaMeSIAdPwAwEutMULxmxGKkYqOHkTg6Tja0Nk0EqnROcP31VFFkHTgJQAkEDr9WRtfbeqFJA/uDaLiHAA5EEow1DURQNDnl0XjWzB6rojbvAqgc3rRf6XZFwIga3F7o5EWAJexk1FbDTKEqGTQ5H6l+vB7ZaVq8RsS5LskowOqdyh1IBDAlfbOJQWsMBVoTXUPQfLwBMC7CM8xWb3bQFbrjTg32mhPB+aTTs3oAOjRLxlpELdlzBMBoONDCIzydz/3SzZCAUjUAERzRjQAAEDo0HQ4Oh4dERFYjc7JyHRWOboi/gO885AOytGfRofmeCQQOv3bz/wjUy+4FyQP7g2i4hwAGXWBcwJYQI0RbIAAyhEdQGMoBCgQAscFY+CNAyoA98cnIymEQUPdMECWKo2J26WdITzDLgM4BIAEgISgjAG5SQAAIABJREFUBhlCVDJocr9XmurzHvvNOQEsvyFB7kuSEdfiOkgBEMsbT/vdIP2U7xxVA1LgOJ4fW841R37Y3pcnAKQ6nhEC4L0gMVx31EeNgLj3iWAwC/o2HYiOBojDCH9NFPsB3Y7Jm4pjV11vINxa7gPw6fDhuJ22X/i9I46CodMfZyDXiBr04X2t03pjWrBFrIu68+rqHHR0wI4RDBAgZaBmAK5gBAznBNgarWcSwD6VaL8qjpIS91NVQGARsOQ1MONk5aUI1v811X61F8CAWY7OgRwvr1QVGUG3RJsBzcBaShDB5rLNeV+CB0ZSGdfjvUK8/B+8C84fvDHHVc+8PiGAlVF6Cc+zwa6JxAJB8z9zL4DzkkrfpkPS0QAxoywdWmI/oHvtyb9evOZ53zQQ3rXjC2bxpsOH4z5j+/EbMGgUvKb8pDH6aERFHaABnGCtD8Y01jEqAX46fgDIe62jo/diBGMURMpAzQBcjMicE6BDYHRyzuEJABUAsCPaY70HZDRIgWO9CiAjHecJwHqV3QukEYyT7zU9HUKDJACY9wKYeH7sTwZyLNUUwC8jqJ5LBAfpInEhfQFcroXXxaSY8n2YVFb+hkh4rxAv/wfEBwnw/Lxb7oH79QQAcfFsbIMMgkH0zSaxQNDYF7iXCToNYAVkBrSyw8qy70mAEZ5PRFBIQKKuJAgAwHHBcn2qdTIAE9xgR0WgeWDKhSb9WMZIufLWmPHxeAMQgMfDgARydOUC4373N33/SZUbbHoGAcgGIPDTwvm3DqgA9X7L40gpq3+QLKbj56QR2tooxSC6o6YAUMiJ98P9ygh6ULkt3Nu6CFadV14CwCmPQzh3rZYxWssLwrl5fiSBQCyDBKBz1jYAuXODPYL/QjYI9g1Gsw/ZiI9eeU8p7qNnA3gRAJ+M+HxHBH3N837FOhDH0YltVCkBwKgcLNefsE4GYCAYRinAd0wpkttoXIrZiOLnTL3awA/Q6KAQABLApZUrj5GKERMAAfh3lR4GJJBd5gL7gt0zIjCqA8Y8OrQnAFQAxGOMgFyfERECsPOX4PIqAPth8ONTIyX3BBABFCSpT547kNcD0QuAmgJAISfeD/crI+jN5bZwb6+OYOU47yUAnM/bENyxEEFwYb7dyACV4faSbLGBQMA8P54Y3ktKADqnbAAcj3oktyv/Bf8d7w6JaUL+Z4BNo+OKAI60keZyIwW5qtifTr2s0n0lcgN4rOBIBoCBUUsjHJ2vydWmUVRAClbrTVH8BTiylnMvuBpN9K8MgBrFZhLAekcAk9WovqzSlZcnKsBk3C/EQHg36KZor6glkykjAHkBICqIDoLEBoKfPhpBK31fEkNQLVZHySHYETYO+O6Dv35tjDeABEK8xUX2/LxjGUI9AXCMtwHoHLKz8D8AfvaRu5H7omPRGQA2jY4rAuA3Ixg2ADob3xn16dSMXIxOErkB/OtKKziSAWBAbNUIR+cGZIc/7Zzy80WmnyMNQACACALgPGa1LsEk8Rfg0PkxgHEvD5/5X4IbsLwfRGCklYvNxXbjAAHQuAaN0ZxRHQLAXw7AvQqAaMx+AI/rI5GgEoUYhdcbeCCDcyvJBEBBAPICQFQQHSoQNpCHnv870QiK2B8s+h+z/VEp8LQY4ZWghYg4RzAy3m8qyPPLewT8bOf9QQK8T94/z887JhYiJQCI1NsAwjleY7+5f/4HDKTcq9yN3NcEnfWIKtBEBEBnlrVZBEEnZGSXUUujtyzwgBHVgGPWmfHqaDf6bGwggFoC0IgbgmO2WqdeU1nL5SvHCIiNIRgdg90hJQABCuDKgh8I4ElR/5cKEDwTT7Hry/bg9WQZR4PXYl1FUlucFyAYKRHNuRdGZlQUxQJsKlWiIMEcV1ncJ6NbMrSV8fyBoFZGL4lIR/EQPD/ki4s1JYDg8qxtABBnbQydCsZIB35UEd4f75H7prMiUjLKiwDozLI2B4L4CeuEjOx0IMBOh6aTyZcPGPH9A0wMc7i0iCNATwZEjMbbVp9vYjaAM3G/kgA04iKqAjw6NUYqzkkn5foYAbGCI4XI7sBI5glAgAK4SAU0CCBY8282gEsFCFLJbXZ9PrkHSABbhJ6JUZ6RNAT7PFCJ8MELICMlojn3wsiMiqJYgNtKlQipCAkLKQiiMRXEYhbutvPy/rDEQ1D8hgD4HUjnITs/NoKXmWT286Ub8I9nEAD7eBsAxMm6YLd4Y2WMrMGPKsL74z1y3xN03COq0d9HoTGSM4Ipem9/60TbKt18RzU6TsdRHsMYNgA6Kx0NINcW/40tEsCGGKwjA14wjgXL+JrKYKZAIBkfD2sgAECk0U7itADl9X9G2toNtqoinpUxik4SRG08W16J7sELAKB0bT5FkjKCAkzeASTIvtZMBVoVici7G2UPkSQSJJAtNvKLQEL8xSAB8J8hifGeRFrrzO16vB0HGfIfTFZuWPbTe0S6M0mlvGc6LgQA+EMU2pdMvGYkZwS7wSzYj9lIx4gEAOhEgCy4DN9lHQxLNTYAOisdDSAzMtGZIQH0cAgASUASAEYvxGx5BNj3SgsAeszOgQrA+Tk3RPTmyvj4yoQA5AZj5AO8QZy+yQJhANSJlf6PSMxIKzcYln6uLR9/sJK/xkZOPhmxg0rw6ugFAFBIQVybT8AuIygEBTAZYSFB9g3tUSOeoKrcaLYH1CDZLmR3QCXhHiAaRn6eHwLh2VMC4D9DEgPsvGfun2vy7jgOMuQ/MJdkSXbsp4AqpLsgqXw1SACA/Ygqsmxz5V6i0XEEKAAg0RlJYP/KeCU3GKMio8r66P47JI5kKQGE0XhFHQlorsft9nv/ym8uwyS/Oae5wQ6cSQC1G2yFu9+pBhVgZXSDiVxk4AtxEJuiiiA9fNALMB198pAmn7UR9HgDI6A6zIjz1EheCqhqDjhSdGKQMoKLcmMMvVZgkycAJIyjK6kNCYDrSL9X4JBcsBhI2c46JDiN/MRqKKaAER+wI1ZjAyD0lM5NA4yMJHRIACDRGUngssp4dZmJ+G+yUZFRBZFXHgW5+yCA56x9UZQAAAHgkv8+uB7fZyoFOn3Qtd9q67gGagDEQqzBAAFEN9jtMRSYc3JN9H6vApxREoHcYIDhOvMe7LLrMzqjejy/UhE4hm3eC8B+hEIDenR8ri8jKKADjIAK8uT9XOes/cQBIKGgAvEOiDg8Zu1lRgA0SAq7BVKRbA68wxuqwCZPAARe7aqkNiQAwC79nv9MMQVmDCwbUkgw+n0qjvzEaiimYIJOsLkSY+W6YnSkEwa9dWU1Sm+K4uXGyqglsAEstiFFrK9Gvv1NAtjQKAFIz1VHry3XqxxpTEWJY11CAN4NVocCr4gGSa8C1ECejNLG6goUcjn6iEF9lxdA8QUBQJfbtWUEDQE7OyrD2k4bnRUDoTBmuQub8w0mo2s0SCKrquc+yqSGQQK41GwAEAASgFQ3yEbvkffBKE+Tt0LuXCQT7pvRHwKArHgeRi5GLDo04naIYX+/AR2whBj41xpAcE8BnlsqoxbA0MjJNqQICIBRD+CeXxnRJAE8+4cuMWBaJGAp/gIMOmqQIt5hIzJSACDm3FeaxPFW69CeAGo32GdjKDAEwHlCbkGtAhiQKzcY94NYHGIcHg8BSSV4JJqfUBkLvReA+9czA0J0exlBkYRoEA9eEEZnxUBcU67nmSAOnmnb08rIzfI/OfSA040AkIR2ViHMXAfy4/ktHNoCsB4dIACeGRsABIAEYKpb6RmBbDDmQRi8D1yUjPT8ByHUOLhzcR9y3yFq81tGVjzPBKMIoF0Xg1s2RcOeROb9qkg9ucHYt06uCeBjPeCkQyoaT4AbHJFXRNtBGLGn4zUVdSfSSAnAu8EUChwIYLkB16sAGl3rEOcNMQBIRKeRvlYVai+AIviU/OTFfT4Vo6B7XG8q0E2RSFkv41wdjjwxEJQkr4DUKUUbegKQ0Q4CsDDr0gsidyzvGyJaWSUdSSri/rgf7lteHEgjeBCuMfAT08H+d5ajCKCl09qoXRm+gk4cRGZGFwAtNxj7AiYMWgCLkZL1kAkdUtF451fiPaADXBYJWO5r7i4AXo6OwZ/+egOaou6MNMr2ohkEULnBjq9DgSEACIWR1KsA/AbMyj04rwI/zwjRMZoHi/sukxQYhb0XgPsHwEp+iuJ+9WmRkuX96R5Rl3CTsh3goWbIRch1DnnqacXBy48tw47PsoAj1BJsIOzD83MO7pNPTwDBaPcTRgBIAHhBgjv2V4wMsZPw7iFtiILfkCP3w31j26HhoeEY3h8JRcR0mA2A0UKJP8F1tDxawgcj9qZjZJ8SSSQuQxR0QEYZhePuHzP9tlRi9vIBC7dCfhULINddEMcHCUBuMGUDcp2YDViqD2k2IC3cnw9xnorRe3JPKvnJewFkfQdIiPcY82QE3VDZRHRdhd3KVcfoGlSnbe59TjYSAPdc+/yD6uMJYEUlvgvYSFdkAyIFIWlAArwL2VyQFCBGb9BFVcAuIwKQgZf7lBTDaBESf95kIAhZY/cF0V3ZgJX760oT7R+2EfEM2/d2G8EgCjogo4zCcSGMEHIbfN8G0nJ/AGFW61K6gAQAIIFA/EY3BixmN3AEIDcYYqtCgetswEcGVICg+77NJBfuzSINy+sp+o/zyT2p5CfvBcAIyHUZ4clCxJgnIyjvClAyql5e5Svo3fHcxAEAwOAafcjugfNCkiQcTT/1VAs64nq8D/YJhPUme1+eADgH4v1LKmAjXZEN+MbTfs9yDiABJIGXVzYXJAXUAm/QRVXALiMCQGqANJACJMVM1Om0k9FqLrdRTQLTcQTlM6TDroh6NZ8rTQW40iQApcDKd862EFm3MgJNFvjaIr66kQD2r+LsFQrclQ0o1UVBNd6XXrssQyw896RgJO5F+5jYXEoWIdkmAH6NM0oqK1IuQUkwiPw8f/AQbLH3pPBbSRle9w9i/3QDAUxFVx7X5nwKzMLNCAkyguNxkS0CdymfqAeQA9sVqg0BHFkRA1LE1iqzEPGfayidlo4arOb3xpBgRszgQ35LFUgSfON0TunHkAWfJgGUwEQCUAosxyHmsw0xV4AIo/NtRgYhYu0u6/wYwTwBXFm5wQCeQoGVDXinZQPWKgAge0mlunB/tS/94aiqBMkmJCFxTxCAvABBUglBN9hBQrJNMIIGIH7APgEbz4jqwPuBGFE5UAV4fqQLtiH92H2VUhL3gfqD/o9hMrgbH6j8/4MEwHcIl/fGtTkfZAeIcTNCgojvBGNhwEXiwF0KSRCODTmw3WI4KgKADBQ8hL0HEkD8tziA0Dn3iSNxneE2HV1jtTtsfTVCHlUF1ayIAAZ8jDCMlMrIk/U5SAyrZojAOraZAKYikaBfKxswVQECuayO0XjKwZc7kFE/kE8NxkEvwJZoQQfYMoDSONfyiiz2rwyVPFPIP5hyqtJKAxP3xLOHc26MXgVvA5DRLyWAICXVNgDeGfcACQFWwE5nhgSRAgC5gK5AKd4PkZJabzkcLiCJ96ggICQW3gkACOLoLuus6OuKxUcUDjrqLpMOGElpV1ZWbUgAwgDAgJ4RhpFSGXmyPtPYHwMgDQs41+TcnPf0ykAnAjDJw9xg74+hwMoGpGN7FQAgK5oQw5ty8C1MtwQmoz5ggyCQNHgWCEBeAPn2lffACC4jqGUjltc3mwaGytLOwTOxr+olhFDbOw1MeFF4ds7J9U31MBH/QRv1eXbAHwhvkAB439wP55XLjnuAhO45Ptgd3nvOXxsJYgtBjBfQFSjF+yFSUutDDkcdkMR7VBAQEgvvekLJInUuee26U6GJANIVbmQ+Kq6THYCObyIpkYCuIIb0/GYj2KoZBFCrH9MxtHVjNcKdvmEwG1BuMBGGTwfWcwWALo/2DHkBuD9JF/IyyDYg0qprImytQnePMkJgn0CKy2OEI0QTCOD4SuqYdjaQ6bhfMwHUNgCIBGlC4b8AlhGb0Z1sSwyB2ALUADzkQBMBIAXo/RxWuXN5RgsUqgKXAgEus1ERYxSdkJFKUWqst0ITJVDpsICddXLVGXAtZv4+Axe+e8RMwmB9QQzp+RgBsYJboYoq6YYO7wkAFUCjoEKBlQ3IiPyW0+tsQEAhNxj3xAju04FZx30BQJNwSgKCAOQFwAYg6YL7BRQygioZB/EeFSiI+W+uLPrvsn0gEtkeji9HdYgGAjCXaXnei83499r4LNgjyDNICSB4SWobABIM0gT3ggoCIWFbwfj3/jLbEkMgKdeP7PwTa28sAY8kQBMBYIxkhOf9cE8KSOKZLq8ClyBA7mViPxM911RusJUxhFT+81o/9hVxjhqoiKNIQF8QI8QKTDe6AZsIILjBnuQi5OpsQK8ChBDlq6MUENxgdTqwjHOKha+BKi/AtI2EAES+fBlBzQVZAkQiuJ5XzyEjY1rhh0+O5Zy8B7n+5OIMdopBAqgLoniPR/C0cA7ZPSBURnNE/quPfL9JAaE9Yp+oBAo9RjIIbsJr4nPV7tzpqAKtrBKR+E7nNmt32QlD+OhdBhY+GaXptGdWgSuAyksAqogDaVxvkYB1QYxrLPb9LVH0RgSefurzTQyGBDwBWFBMeR6CdRQKrEAbAOFVAMsGrNxgdG7Ecp8OHIxz77FzAjpIDaDKCxCClj5jAAlFN34qGkEBLgBRroBGeM4d1KJ3xKIlhDJj1ERtggA4NmQnPm7vBzH+4srFSUsJQKqWUpODByNUROJdck+QHuoIhjtE/o+88J+L95VSAJIAqdd8RyUA/Iz02AdeZ16Cr8fngkAgrosrbwT/FwZGgoYsGzBYzFcMlJGS31xFLGTplwQwWBFnaqAgBh2PzrV/FQgkS3i3G2x15QXw2YCDKgC6a+oGG0wH3mJkEGLhD4mjs7wAOp9GVKXuyggaALixGo0V+7A+PqPyFRSo49+VcvGRTA6qVCCuFQnFEUAdljwZjYgKfea+OZYRO1jzQ6EQwM/ofsuOH7WqSxDBlUe82wiAEV+Vl5QkBTlCIssr92qtAq2151NsAM+LuBpCVO+rwmevs8QYgEknV0UcLwGEijj3xUhAXxADnZRRGEBIZWA/3GBbVp48QAByg8ny77MBOa9XAdBd5QZDCqDD+3RgjsHnHWLh32ag914AgMZ9A3rlNfBdRlDUAqkNin3gXuSxUD4/74ltvCsIADsC/ntIAcnk5koF4t5rQqkJgP1DoZJ7jVgureIeLPOvvG+AyYjNvVmhkJIEAP9bytH9Ry/+v1Z1CSL44Hn/YASABKDKS9gA5B6EiK6oEoOkAiG1QDKQJtv5LycUN59GqNUVcfZxEoAq4uyIQFHyCR0KUAEoGQAVotpMAPvEbVI7ZJTzKoCyATFgUREHN5hPB1ZH5jiBznsBBEJGw6nKuCcjmGwBUiEGy3xNVcBZXpHhk6K0IgLw65A8lA4s670ngMFsw5XR26B7EHkp9ZfzbK+SfiA+OvntJ5RW6GM+VkkCj8TcgxAXcVGswhTSlaecCrQy5jLwbmRc5HkZvSknxejLKE3HtpDZqiIOUoAkABnKEFEBii+IQYdi5AFQgIkRJ8T577LmCaB2g70qhgLHbMDyt1cBlA0Y3GB/am4wnw7MdTk2xMIHCcl7AS4zd16owIPNAEDJCCZbgGIPZLCDCNDFAT1Ewrl4F6YKlcQIAQBmraMheSgdGCJKCeBkl23I/or1V7o0xwBWMg0ZtRH/LSy7JJW3leXW3nvO/yh+/LKi+JEL/1eQBEoJAKMgtgCLiyjJAq+ASWDlf8D9SwVSOHMoUPI2kzBQgSCzCWXBzSSAlTMq4lgkYAUmiemyHQQ3YACkPAgCVBMBKBS4zgZcP6ACLKuyAQFWdIO5dGDAhgoQYuFXV8FItRcAECs6blOV6eiNYKGe3lQVSThZ2QxWRsOdjKO+bJgnFVUN0vNxr4jimxMCULZfXaGozjeQrQGiU+gw73arhWRfbuBGrL9o+s1mZIIAkAA0+mMDUCFShfkqAlFuWu/OlXFXdhLeNx18+5qLrDMTraeKOLj5FEwTCk3eV0UCPjJQEEO2Azox1mYAGTwID8W6eSIAucHQ9RUKHLMBy47qVYDLq2xAgAVoObdPBwZsqACoCUqm8V4AQAwxGZhKUEIiMoLhOkPnD9b3h00SgQTkjQhBQME4SvISn8eX9ywvBsC2CL4qpoEGgDHUcR1PACHb761GAFKnQu5DiPU3F1456it0mHeLtIONA3Aj1r/n7L8qPnDu/zQCQAL40Hn/aGoANgBcj7ebJyCES4cIxKACmauxtGEot+DiyrjL9bgu/60jgH0bJABVxAkRfYMFMTZFz4Gi8LA6y7jWRQCqjBuSbFZHFcBnA66oKu9wPp8ODCiUv4CR64DECyAwKeddNQlVnkwx8estmGld9NeHkXLZQHy+v18ZKIMX4ahEWtho9+kJQAVR9qukAHlNFPijdGea1QGs7glSU80FRn5EfwiAP+624z8R7QDEBLCNd84zKXcglFg7LJKqbBmS3lR0hHvimfDNMyKrIk6I039ZrIjDd0X0+YIYiJIhJfY+AwKdjlRijFeqLiQCkBvsiJIEFAqsbECIRSoAoOK8AjEVcTifTwfGwg3QFAvP/XgvAFIDYIKIAL9qEqo8GR3/5ur3OTYqvjGWKVPw0ClVvYLtZZ2Ao9ZcWElCL42VhtHxQ1bfrmgwxTDoCQAwK04AMpPXxKSd8hkt3Zm4/XJfjtU9Qmqch8QqVB5EfwgACeCTlxY2+gP+d571F2b0w9LPM9EnpAKFqsgPxGxAyFDVl/kvkTS4J/6LifaKOKvjiKiCGIxqoUjocVWHXh5tBXSqw2cQwJoZbjAPqkEVoE7KUcix0oERcRHbUQGk5870AkwPVDHaVLm6FCmn4BpJFhKBQ029p8RIwKamYqYCUjCgbXCZgzUBqECKgqFUpVgVkRSQtKKK9FNgkQqHMKIz6tNEAEg+kAA2ACSBUHo91AYIMQkbYzqwXIgCeyiSsi7aAcI7no71EFQRh04eRHNVxLk/xs+rIAajPHolQKJD4yVQNWHuC7F6kAAeiAlBCgVWNqDKf0kFAIici1EZd5sBtUoHJvwWsf0dFMWsioHIyi0vAPp0rGJU6sCM+jKCAcYQXPOuKFlwn7INQEaQAPfHu0ASwhZCdh6/2c4zytvA81siU5WE4wlABVIUDKUqxYjgiOQXTIeAJNZfb3H7jwcVpxzxITrUG0Z9XH0iACSfR8/+72YDQBKACFUbANelVCDVcVQ2IDEboUhKyGYMWYh3VqXM3m7POEMCqMtWb4ojfx1MMx0DdDRS6tMTgKLkaoBMDckG3BjTb4MbLKQDay6BUFYrxMIT2LLdeQGUesyo7isGyxpPNlytroRKPNgwOL9cg83A32eGsVIjeqinN0gAdU1ApQHvGKiIVBcYma6MfkebhV91Fngu7p+RXwSgoB+eG/JT2XW2Af5aBQqSiLIBRYq+zkJtfFwRE654NkAcimMGHZWRb6d11NfHghh0FiXE0NkZnUNln5tjhR9PAIqSE0DQR5UNSFqwVwEkXdApIQRGLKUDAyaF4sZY+DKw5QHnBVDqMSKwnzMgWOPfY9lwgODiqugG+js2DM6vUGcqAvHs2CiI0w+qUCjjrejEs5zRjpE2JYC6JmCVBlxeo66I9OE4+loZ9DLIh3vGZao6CyFi7xvlyP+bkQAU9IMNAPL7aCy7/vtGNlKBVBVZ2YBygyqXIUg1t8Zip8E2ESoiTfiKOD4SUAUxNEJLTDaQVkYt5diLAI6IbrBtMyLwZmYDrhwIgpHernRgmxikcuupgq73AgA2UwWqIiUy7qlQiI9ElJiu6ymnod/EIE+J5bSl0w8SgGoCHh8j83xFJE2m4l2JStLhfjkG78nzqnr/EABNEX1K3SWBB8OfwB+iIS+w6yobUO9rpU0WoizIVY7YV7iKSIdFCUAVcUIk4D0DBTEUGyDDVQDpI9FDMEgAXw7AK9UBhQIrGxDpwqsAjLjafkmVVuzTgQGp3HqaMMN7AQCbqQLlNdF9aVjCkQDQ8xWJqDRjicGQUcizf68FHpGlt3nFCTb6QwBHrb7ARkZNDKJaAZChdHpPAGH0fZXds2UJlvfhKyJZ3kH5PSRPvdHuR/MBcL8cg9+e2HwRAOI/HhVNAsInCTzEAQj8IRry5+y6ygbU++LZ+B/5X5DUUF/4buXOVRGp/A8rApiMFvnBghhTifV7WdT596/KbnsCkBtMocDd2YDL4sw40pGVDhys4ttdLPygF0CGMURgRQYSry8jmEpp+zLnArCMjkEimOoU+aUCeWlokADWDdgAAJ8qIh1c3Y9q/KPfa9TXffKuBHQRgDL2lLSj6kdK6JEKpBJtygbcvwpUUhJSXSRlwv2Hy6LK5isi0VEY7ZS0ooIYF5pIfme0dDN6nF3F7QMETwCMLnKDKRRY2YByHdbZgNdHN5hy1n06cMjVf1+IhS+BxncIQF4ARkRGSERgRQYSr69cd/R7LNxhEpLXGLkIwNyPpQCX1+UZmQkIDwgEgGTCb0Z9QH+WhTjfae/nhZU05AlAMwLJBhAmBgkVkW6t7uelVY1/9Hsr9llJKlY/oHxXuPc4RgSgjD1aSOL5hhGcyrJJBVJVZGUDov9DAlwvlAZ/S6w7IA+GKiJBvJe6ikgTsn77aaWU4FNbv5cNeANqAtg3usEUClxnAx7SqAL4ops+HTiE9K4diIX3XgA6PA+KCEzDAi4jmPzuEr9VJKP24a+ubBbLYt3BtuCkWgra6GYwqglAVvQ6k286VkRSiu1mm91np4H/oGpOg+Db3xnsGVXZNcXzK00XdUAx+5o0RFl9QQUKVZGVCARhBOkikJ1INJRF38fVQ3hSnJClroi0LUYC+oIYmrUH8RhiUOFM7w0QAdDkGlMosLIBARlkolGXUcgX3WT09OnAjFqKK1BZK5XMZnTHBvC+c/7GRGDd4LppAAAgAElEQVR0YCzgMoKFSjjvr8Tvx2KRjLMrl6KmBJPaovBcAI89gkQdMgHJ0ccTsdOChl5nhr6UAACXJgZRkJAqIjFSI84j2kNKgP/mak4DSID7g8is7FoJ7hDP/ytVmu43TR0IMftPVEVZPh+z+jiOqshICCQC4QaFMJA0eMeQ3FXlO0RV434VxKWKSEgAEECsiFQSrUUCqiCGd3upswwawWoCUGCLMgeViEOHVDGKNBvQBxX5dOA6Z346EpEviEED/IjANxz9WCQBwA9oQmnscL11lQh8QEUmPt3XNxGTt32EQJ19YsbiTAJYF+/TRx/GXPwS9EgmvAMAq4QiQKwyZpAD2+XfVzwD31VJSPX+JT2YClSuO0LZgFWor84ZDLJh6rI6HXqqRQIINg8fCaiCGMoJCMEqt5gIzOiIG0xTZIkAGLHpPMoc5HhlA6KHehVAlXA1M46KXiodWMU/aFZ8Y/qh6AW4oTKShZLj3yp94P9mwS8ygiEe49ILtfMeruwBHzAjItcAvHxCPhCZDJBBd3+oqgZ8q0kmPA/PH2oV7JpBAFYQpZoYBGKC1KRiQGBE7CGZUBEIwFpCUTnbDyBWGTPIgXck/z6gV3kvVRIiViGUQvuRKNJDKBAD2YC4QR+0qkBfN6LAxsD7575Rw3h/vFtVROKdBlVGFZHuC5GA22Ik4MaB8tjN9fSfEqe1UjKNQoFjNmDZqZqyARXpJq+Bt/rXk4NurHL4V0Zi0FRkjPCyiEMAgB8y0PRkPjOvzj/YVjS5N/0cevXEIJMNlYM8AayM6cuQzPJq3gSJ0WGare1x8lKB+4gqHReRHclA+QuAlmdiuwKSFPGnvH49A88D2djcgM4NGgq2hvkZw7sNZFwXRJlKJAD/XHUkIM9ER1chDICACHxCpTPy3ROAymT7yTHrbMBHG7MBNTOOjcAuHbi2M4S0Ywx08gJcWc0LiKjMCC+LOASABAAZaHoyZebhRUD0l/oAIAA9ACfOARuEZv4J136bbd9ZFQI5M1YOumuAAEIQTZgYBFLDC8I1NbFnmGbrfQZ65kV4oKrYi3hOhB4xC0gGIX/h5ysi+LIBWpObaGow5fXrGSABJBqkAe8GhThsfsZSMgL0VlmofLcco4pIiPcQgCoiIaWZyuIiAY0AZARsKtqZlq7yk2O2ZQOmM+NoejGlA9fuqMmBoqFKhgkTk4QJMVWaXEYwHpZ8APRlGcL8NF1rYiLOplbLviYGCfH8Kgq6bzVvQQ0UGT4DKW2K7skDqqnS9FyaxgsQa15EmopuKGtPVYw0n4ISdZSEVFvzp2J0oGUDVrEBmhyU0Z/vWwdmR16ZVESackFca2ZEAobZl4+z58cICEAAARbwkK9+3QAByD/uJ8eUXztU47nTZQN+emBmHEZ5nw6Ma5BRNXga3hCLfygZJkxMEibEVGny2gj2d5YPgL4cDIC/YJFziqm/7sjHqtmAX2+GTYKPwpx/l9jvk6rZjwEvYFFRUNQCJBtPAMHwGfIUFB6MZAE4EeX1XJrGCxCjlkBMNBXdsE9F65X5DDafQklsStTBGKgEJKlAig7kXaoqMirQO8/6M7MXhAlXv1DVJXhHlVAVKiLpXdQVkR6onqmOBMQwidpkcwM2jZAzCWCls9orG3D5gApAh/Iz46hUliLdAsCeVKkCT0m8AFORMKZsOuwgEssIxicjKb5wpAF0YE1JFsTxjTGTTrH/aRBPXYpsdZx+S6P7IAEsd7X5V1dGw1ARabJyTyKSczy/Fbob0nUfqWwTYXp0EUBIkroozrEoYNsMSjFRZzpGGSob0E8OyrMOlkW/yO6jrojkJYAtUSqYGQm4KZZg453Q6Zkc00+PLQJABZAhSXYCWeoZYb0KgCjqZ8a5xkplhXRgTQyi4p10PJ1PyTCAiREVEZjRkiYjGJ8Yv/CFIw2gA2tKMkYz7onzX2FlzMIkp5AaFn3EX8DPaIgOzDbNQKwAIE8AoSZgCAlWaHBdESm4JxHJQ8bgh+IknvjkCc+FBDQ9uggAKQCC0ByL1DJEvL/eZlB6NKpACl1WNiCqACO1pmDHHWgh0FWZdtQMVUQ6zSSAdw1URGK9/jNFAuLZ4fkhDgsE6nKDaUZdicJ1NuC2gWxAPzOOstA0qkkd8NlzgQAmow6tundy98kIZiOkEUKocoMOLBF4ezU5yAHm8lpezQswNVBj3z+HwJ9Ojy0CkDdE3o60IpJEcsUlANJQrz+AE/FffnoRgGZUEjGqwnLQ1bc4FUiZhpuqGZoqN2g1ndgmK4t+vquIdEVdESkWdKkrIikSsC6IsjFGXYaaA9NRBfLTY4sAGDWxAZxYzagbgoLuiqXCvAoga7hmxrmjykLTqCZ1QBKFXGtKhgH0jEaIwHL3yQjGdzo5YcCQCzqwXGMP2OQgX7QR2dKWy+dQ9GGosX+pzQwECE6qdHvWp9NjiwDOtFmEg4SABKB8f6uIVKowPDMqhuISACkJUAIn4r+mRxcBaEYlyArgMzcgbjvOJ9edSBBAKhtQblBNJ8axXJO4gGAz+EVXESkUdFFFpEsqFx+SlgqiYPAMMxkFY2iYQPRt9o4aCcBPjllnAy4fUAE0wYUy6AC9Twe2gCA3882ggXFlXX3HovdCMAzHTZkFPYySYZah0wZE4BMrf/nhVRVjX2ugrmlQzwykUOV0emwRgK8JKEnAV0TSlGCqBMT9SP+GqDSJCqOzCIDahcFGcXUVm3BRnMVYRVZqFWg6TiIq8V/zAaiwqFyHwyoiKRJQCU6qRxBUtWVuyvDaM+MJABUgzGFfT44pwx2dzKsAAWj1zDjBDVanA4eAoHrmG64Tzn1rHP3lD2c0IxIuxLN/LoySlqr7uagOIPYSEUcyEHEAgA7CYFQjsxBpJWTt7TLdVpmN3CfgSKfHFgEAdghPEY3sr4pIF1U1BFXUBN2f+zH9u5oqnREZkD9cjs6PxUCdb5kvX1l6mhosuCZ/OKpASnqCBLkfuUGDLz/YQSALuQ7fesYfxopId1lFpJ+IFZE4pyIBVRDF6iCW5+T5UeE0ZbhKkWEEnWguV73CZQPWefvqOH5mHEXYKR0YAgDYIRZ+SxRvJQEARCUUydWlQB46rqzfqQjMqIcfnFEVACjgxrsY6wk7p1xnT6fH3lAZ2o4esAHUacMbY10+zQasEVmglwES4EN6IoCrjnw02gGUmScXoJKdpGaoNFkIUQ72BLkV968iKTVJaMhpuCBOjz5QEcnyEoLR0hdECbr/MlePcJ94/ZQAUAGCrlxPjqlswGAge6XLBnzjwMw4gNunA6Pnopcj0od6gMFyrmQYSEMJRYzgYabbnzIJgOi46yvrNwQCCTBqQiqMesQBMKqi+4eSXZ+we4IAALwVGK1Kkauzp9NjiwBo3gYg1SFURAp1+TQbsEZkgV4GSCQeVBMRwIfP/ycr1sF2gKpKPJAG55cKZJ6GqjQZ19E07LhNNeOwyqKj1vAeVBHp1S7aMVREejRGAqogSkiQeqCKt7jbvCAnVdKcnx7dCMCHAA8a/VbMyAYUmL3hTaM8oxRAYPSu5wzcEgN9NLKurmb8kbi/uRKNVZAjTE0eDGuSJAAe+1IRSNF+VtaqIoDBiUGmq7nxBqfHrglgnSsJtjKmzfrAIY3CAia6O/egiVJVmERuPNZjm8AGgOgfpwarEpC8CiS1g3cjgO9f2RjqZKGpgdmRN1axBCIAeRTqSMCpWD1ZFZlr8l7eOD26CMDcYG5yTGUDQgJhRp2bqtH+vgjml5rh7Y0D6cCMUgCB0dsmoyhHsmB0CoE+irsHTOjAjF4ygqmWPSHHYWryYFgLwTQfM+CxLxWBNGMR7j8IgPvgPi0f4VnvrMTbh2dMjy0CgLg0MYiiEVURidE5THby7jiaAkx0d1QbTZSqwiQQABIA67FNYANA9NfUYEpAkgpkVZErtePi8t1oFmCbX6FsvPPzLC8i1FjgHlQRCSIxAnAVkRQJqIIo5oKtKjLzv2G/gWyOowybmx59gADqZKB9G1UAFdXQzDjLqyw9xddrYpA6Fr72AgjQYWTaYZ8bqmIXFiFXNgXuBBF4UwSfidwW5x+yD21eAJseO4TAyl9eTwwyGQHjp8cWAchlyXMo/16+fZ5PcQshKvFoA5bqBCoaT9OjQwAquiljJJIA+fl8am4AkeN+FbjrkugbB9QMqVZKkBLRqiJSIABfEamOBAwFUbbE+QvS0OtBI29NALIBIB76bEBGU68CMIoIOBoRfTowo1WwwCsW/sejF4BODdCut9mFPmKjOaCWEYxsPwX70FAl6PD6zfYwR+AnjSjwgSMJhCnLPmcjY5gYJEzmoenE/fTYIgAMlZoYJOTfP2ajsCIFlcAUohLfX80dEOoEKhpP06NDAPzeddLXojGSYhzk56MGaW4AkSMNcNMUPRj0/jCpinIulCCl4CKeh2cJBOAqIrlIQK4TipC+zvbXzMJIREQ3DkyP7giA/29INuCaxPo/laQDT0cXXoiF3zFQEEP19UIU2+UD04xJ9LWCH5WozW+lqmpkPKBKqZU6EAjgSpsZSFJASM2t58ZLCaCe4qsOc64r4kxFy7lmM1pR+fl9ZqGMec+zmvw3xinKQnDPpQNTgyGp1CrQdJQ26qo8a9yEqJtcWfT1SUWkWgJAAgmTgw5GAnJvq22GozX2jL6MWRsBBLVoOnoBlA3IKOpVAERIucHCPHMPDaQDh3r+wYVHpwbgviCG6usBBgCCGCwjmGbMCQU/QvksfiOeW8hsNTJalZzyOrKIQwChJLgmBvkJO87PjZcSQCjaGSYG0RyE8oMDBEZ7fVqWnrkhP1FnFpbitox5b7Ca/L9mOn6YoOSJOE9hCFb6AxPNpQJx73LphWy8e+y9qr3Qci1CeDXiv6+IRBOhhYpIn7dIwAddJCAEcK3NcPSAPeMVVRkzntNPj+4JAELnvnjPVTbgssZsQM2MoxFJ6cCacUYppgq5VUEMA2Y5OivyTYEuwQi2ZSArT+m5+1cluWrr+9RAFqIKZCJmqyow5/dz42l67JoAVkbppa4HGPzgShMOevbRUd+2clyVbcJPja7a+pqQAxDKn6/0X0AqFYhnlRQkaSa4GZ8yUG/AuxpVEamehdhVREoiAS0luiQcnn+5y8xU+LU3gtYEsM/A5KgiADqEVwFCqO69cWacMCLV6cB0bDp4sCo/EENuVRADYOImM3CUYqoCXa61GoFvjuW7aJo9mNGXjm4RgtMPxVHMRuXpUKobYkHMtolBqhLXfm48TY8tAoC4rM5/ZXQLZc2DHxzpA+kh6NnvtxEXsoGQkDoAseLvJfaHz183dx8gNH9+NTUYxwFSqUA8q6QgGRCRPiRRnVzVGwj1FEItg1gRqZqF2FdEskjA4+tIQKQMCIfnRyJTPkZI/a2nR/cEcFI1P6JCgRuzAf3MOF40VQy8dOxJ8+uvdV6AjSYVqCililTKCHZQNZWY4ucVi++9BJrQs/bBr42hrTYzUAkC5cD7ufE0PbYIQOdUcVMfabhflZ8vG4RckDyPqgQp7kCitibaUB1BVBBNqlHbOoJUwXHBcxGyAVWiPMRNLGuYHXm9q4i0Ia6TKy/EUwxGAsq7IPvJ/lHf99Ojr0vcoHWRlzobcOuMbEA/M86F1RwASgeWy45POnfovA/EZBjEdBWlDLPW1OWob66mElP8vEqAeS+BJvRUqLBSg1WyGxAoB97PjafpsUUAOmeIXQhTbYW5DYI9AolBpbGvsNTjD9vz8PvlNgvvl+P06FZau5poQ3UEUUE0qQbHSYKAABmVg+ciZAOqRHmYifhlJpLbaFyqWTI8xopI5buGAFQRCdUK4rs2iQQkF2CXuUBDINBllb7vp0f3BMD/eWIV6cn7iNmAJbmSDTnhQ2GDD3x1Q5julBuZai9A0J1DJh8AUY26aASrqtwEiWF9LDQiyUETiHrffT0b7/oolgd/+0VmaU+nxxYBqCCGct0VzScS8VNkK+ZeBkZ+H1nNkKxEnRBue4VJMAq8ObxKPYbUgv6+MYrcAF7ZgDJeSsLxRUQH6yGsc+pAXRFJGZE+EhAiGgwEumDG9Og1AaxvmBx1WQwY8tmAiMZ+ZhwZ66wkdjUxCJ/nViMTgJIXAOBdVmXyMSKhA4dZZ4MRTFVuEOE1226opBMkB00gqqpAqCCEtOrcEsvRgQE74cDp9NgigFAT8ANGVhAVBKKKOCENt54iWzH33FeY/vyzBmxNjy4C4DcSjAJv+M6oD6lxPqlAPNsNVhU5ZAPKDSoJh/cGICmLTmRlCL0OFZFC3cQHYkWkF1Z2EN6pjwSEiHh+cwOW94OkhS3FT48uAqBZ0dIq1Fm1AE6rJj/VJK8cM6GZcWpRuc5wqycEWVd10i0uGSYYqTZVE4syKuKnVyzAplgY47jK4j4Z3VL1bEBro/+9nptv5cDEINgIVDHHT48tApDLixautd0ZwzaFCEMHfsRzzZK7uSq86afT0vRZ8jaIICAhRnbl+NfpwFMxG1BuUBUp8aHOTZGWOkddEUmRgCHikHNa5KEFAl1gNgYlAaXTowPmekbmenLUwWzAZS4b8Cj73zUzTpgL8O7KFRWMUIzyKihJJw2iaUiGkZEKkRcdmJEZP71iAW5TYYxtIVMPotEknDurIqOAFKu4YgMgAH4rcu0lpnI8arp+Oj22CIB74N4AUsgKfF+siINRMYQk1+BHPNcsuZxXxUU0ndYDle9e3oZAEGFqMEZ2ziEVSKG7ygaUG1RFSogjgCR4Hkb/o1ZfGBOSQgHUV8ewY0hKkYAqiMI5+eT6GAEJBFJikZ8eXQQgQn2hmxzVZwNasVdlA5bvw0KBfSkuGaPUgvFMI3JIhgFQ6nyaKFPFLeigymqzMNdyX2vVPALqlN7dWKcVT7qJQbbEGnfp9NgigLom4NERQKqIA8hVa2CyKs+lWoCcS0U2VJBDBOCjELdWE2rIcLl/NV9A0M13xMk8NMpvsMlBb4xz9aksusisuyLSVDTgqSCKpiLj/LpvGR8PayCA2g06MxvQ6/8QpZ8ZidHepwNb7nw1ijBiB5Xg1TEZBkAxCtL5NFEmIyigoYMqq+0GC3N9b9XCPAJBVA156ojB0l2VIoxIyj3gIuNaGOvS6bFFAHVNwPfH5CJVxAHkqjVgLskqJFkBNYzuQVL5qhGXCCBEIX6pSsX9QpwazCb7KElEKhDnh1wurgqZQDCcG1vBy6q5+lQWXWXEVBEJSSDUXQwVkc6rJlBV4RIVROEcPD/nV8FPGR9fmRCA4guuqFSmNBvwRKf/Q5Ryg+LpienAYWKQ5QOx8Jr/T519XTVZhSrfhMkzz7YOCxgBVZiJ5tTYeRVQ0xxwtCxWIA4Tg+wbbQMzp8cOBBAKYtQ2gDWuIo4Ch5SSvLwqKlLX3QsjP756y9yrCACwH1FFFm6u3Iv1hBpTUQWS6ByKcBxW+e8Pi4ZKZSdKdalj8LsqIk0PFESpJyUJhsn9q0o/fnp0TwC+QvHwbMB6ZqQ15j1YG9OBGTWeX4mIgNGmA6vm/wsz1wQ/M6C3yjdlB2T0D0avxwyMgArwMFJe56z9+OcZoagIBAiIOCT33rLYqK5LRF5JMOjFjGAALZ0eWwRgBTGcDQCQSL8HEIopMGNg2ZBCYt29auTHVw9ZiQAAO2I1NgBCjzU1GGAMHpCgAkl0tiIclfHyssqVh76u7ESpLnL3IQVQZoxn9xWRJD34giiqhaBAIK6BYdJPj+4JAIkhvMNXDGQDhkrG10YVoK54HGZGus68B7s0Mcgylxa7zHkBVkf/MiKw0lllBAsBOzsqw9pOG53lA1cYq9yF7TMDTVbqxVSMU/fTY9cEcOmMiUFUESfm5JcgYbSkyVvB/YRIwitj4Q0IQMU7ANTmSo3hXCGl+OhoRwjktCHG6dM2VkZNgU0lyVEh1lflvbsrIi2PcRXyWihl2hdRSadH9wQgyWt5LAHuCWCTC+Ja69ygG2IwVkgHXm/gkWiutOCdVelq9HX5lxGBQzrrE9EIxkh4rSX9PGpWcEZn+cBJBqIzq44gmXnry/dy6AGnGwEwEjICyTVG5+d3Oj22CCDWBDwlzIqrCTAA3BVV/QAkD/RvRkwkD7khkVJUbYfRHwKArCw/v5RcOE6RhWFKs1BeXCqQ1S0kTr/KBrylMmpyz5KcVBYdm4diIFTvEAKoKyK9NEYCqiBKqNL7Dnv+8yp1wOolzJgevSaA4AYNk6MOZANOB9WnzgbcFd2g51dTpIcYh8ftP57wsfB1xtzaaPVX8otGYYn98lHHKbxNBL7JtssAJuNc0/TYKkOmMtlKB04JQEY7CMDCbM0XX5FACQZV/dU02mFGnQtiJR258thfpbaUqquCHZoaLIzam5wKtKqaD2FrzAlYWU3dpVmClGuwsjKE1hWRtrq5AacGYiwE8nrKrk0uEGj1jOnRPQFo0k8lSvlswFoF2OJSuNfHJCgFAClGQ5ODMlLQieQFYJ18xUp+uaMahSX2hym43h2n8EZcxk3GdkCEmCkXIeRyyFNPMwJ41uRZFnegiUFCdZ56bryUAILRThOD/LEF4sgPDhhU9feqahptfgMOVdIJpbXC9NgQgAX0VKm6gJ4JNTQ1mI3aVP+pVCAVDTVPRblN9fbCrDqvNYJUWXSbHbkkE1VE4pjzK/Ee0PFuLRKwKg2ugighnuL1MRBIJdL99OieAMwNWkorSFo+GxDpDSLx2YByg9okpRX4lQ5MYpNNDupn5ZUbKgSfnFmJ+DsNSIx6Gyqd2FxoVby6vAWAiNG1Lsg55aYDn2zMNvTpwPX02NOxhPeMiUEqP7gPhpHOjaSgGHkZ9DQ9dvh9ZTTwcZ+SYuqgpqmBFGdvwJMbNIj2W+Nsx1KX+K6KSOurcFxfEWm/GK24IpKe5iSoA4HWNU6P7lWvxmxAq84Uzr2yygas3aA+xHlqIMIw5ELsa51DXgBERTonHY8RntlpbrOZeX/GRj1G1iBOfzZW/g0TZ77JQERoLADkeDq4JtKgkXBE0c2QbnxtmLTCzY2n6bFFAFYT8Ki6JBijq/zgJNpAAkgCL690biQFVQqWQU/TY/NblXggDaQASTE8k2bplQoEqH2tArlBrzTR/mG7nsqiI8FAFKqIxHtQSfDwbEE9sYy9KhLQvBalBMDzKxCI36pArOnRPQHwDlBb8AIMZgM+UtX6e4WRpmwfmhlJIc5+YhBlafJ/TygZRkUvLEOvKmclI9gaZ5RSVpxcghrBEPmPjAU6ttiI46fkbioK6sXomgAGS4JxPvnBqQegUtmqp8d9EmeACoJ6oGq6PlSX+1Lw0NYqsxBpRnH4up+mqshKDtIIymdIh14R9WqriFSObk0VkVQ1yEdWBuPnU6J01Dw9+sZY6sxPjjo8G3BbDKry6cD1dOZ1EhL/u5JhVPSC0dvKWZlIHIxgANH0xgqQqsLDiHJJlWOOKkDHZHQJoamvDeW0qwk0EH/RgU+wirv13HiaHlsEwHdGMpUE43zygzNBhkplh3p6If2YOIOggvyGWeI1PTYEIDJQ8BD6vqYGQ3VAh5YKFKzmYdJOVUUOMQRvqQKJQtgu9yb7SF0R6b0zKiKpBLgiAVU/MRRYuc3eS4hYvGtgenRPAJrBWKHAyga807IBgwqwsypbrshBjlMshdKBVRfgXJeEZAQgICvuXQYwGvru8qpgp/z9dJwQfz4VfeAKQw3TYx8X9X4f5ZZOOzY4Pbam0F4VRWM6s/nBy84PWEPBjYcNBIjCqrQjtxgEoemxtR5R2QckKX9gczVpiK+FqJHYF8+Qa7S2BQTVIJTdbq6ItNEmB90R1QVFAs6svFTPudhMAFOxNNjBJoVdEKsgS9JRGTHFVaiKsk8HRiKow5BXJ16AlQZWWdDpvIzgMoJZNlpVsNP8/YeH6b7ZV/nyFmp7cAhDZfRlJFaYsGbS4TujPgawdHpsEQDHMJJyXrnsuAdIiMQXRmxmxAEEiMKI8QK6Cm1qemytR1T2AUnKHwA4jNQh6GhXpY7sitmAuh+kIdUVBLia7JT3oYpIEAbPU1dE+lQVCfjBgUhA9uX5aXhAuObOqpqSpkf3BGAViKw0WAgFVjZgeC5lA/5UrLbEvWLYU/CR0oGRCDQ5aIi3eCDOich1JzRNlkpTqZAHTeL9flXZaYC5vCqMUU+7HSLc6GihSOXxUWSudeDpGdNjDxJAbQMI0Xk7YvivZvNldCfbDkMgtgA1AK/KuiIApADNHARQNEuQJdeURCYR2KcLezeoRuC6mMjKgdmRQ2TfSjeDUqiIFCMBq+AnAdjXLGibHl0EUKsf0zG0GVIJKsC90fYxc2akqYF0YD1XILHlM7wA7Mv/xOgCGACF4veVjBOCgR6qxPw3Vxb9d9k+jF6me5aAJqacjgYQzWVWjlp+1ARM6fTYIoBgJX99NZno/WZ3UEUcVBAICd0a4x918TEEknJL5R0as+MiCdBEABgjNXMQpKRZgngmRGaJwNwLYFM2oNygim60QiMlUG3kLgEsnz4EZcC1nIm6IpIiAVUQRQDm+TECEghkhUqqpCtNjy4CQAWQFKRQYGUDIpGRDWnZgFUtQT8zEu9R6cCaGESTg2qCUwhAXgCkK/6nCU0oqXTcZZW/2yeW+EktZJ32FX745NjD48QgdbXfdHpsEUBdEGOTs3gHS7tqAlgQTgkoRj1Efs2LF9oj9olKIAJQKDL7qzJR7c6bjiKwr4q7X5wcdJMT0VdF/3kdJekrIh01UBFJkYC+IMpklISmhnhBVjo36JNchGSdDehVgBCiXM+M5CsUi+TqyUGXOaKejDMThfLkl9u7CRNKfjSk48bZbEOsuEZ4gBoy5YKfGQMfagNGLcRmCIBjw3Tdj8dqv6Fq7uD02CIAidqaZZiOroo4gB8Q0elRRzB8IfLbrLilFIAkQOot31EJRAAKRWaUvL2qTASBcD8XV94IAGBVcY8MVXEhN7lBVcaTTpsAACAASURBVPqM0V3+81Ba+95YEYn3cWUV16CKSHUkYF0QhfiDiyuC4zhUICZH9dOjiwAsKKo8D+9SocB1NuA7BlQAywZ0MyOhlikdWCSnyUE1lwMEIC9ACFr6jP1XSEMmAexXJeMMzqDz/7f37jGWX9W95wmO7e5OF+6+3dPp203RppoC41cTSGwZk+CQ2A6JwdgYGwcMxsYGE4MfYLexeTj2Ddi8bAeIMw4R3CRkEIireyfkhTR5MGGSm/lndJPR1SijPJTRaCbJ3EQzmkhXo5kz57PW/u69frvOqaq2m+6uc9aSfqqqU+fx+/3OXmuv5/d7uMPW31sz37G1VY08IgZ5gbnAF62hx45DRzEHINRg37UO+0BOGRkWWIiIMuHGA3UHQyCGXO+Ou6l6CYIKQyF3lBJbc4EbKu4BC2OERryzwxE8vXYoNkSk5gE0RKR99V4JEIXz5RrUCNSYhqcZgDam7FWA4TSgcgko7DkdM5L4ET0c81kKkYM6PfqOQRVAnZXyqDCSvJbFhRKIUdepsR+x0OAq61X/UEHaOVoy3/fZ/6zVdL+j7tJlJmIQ4nEHpRjSY8sA8PyYAzDU4IKIw/uimLj9LE5Dy50YAZSfnR9uPFB3MAS/cNV/qgZAyDvkAI6WPnkU8oZSYpMLjDJcXVBxURbNCHiL8n12TYJFRzFFfmLAp5PniOTEEZHuq52AERCFnATXr0YgsSlFenQZgCsKkg+fjbFdOw34+TAN+M0BM5L4ETHcGrASOSgGhIQm91xVAAyRgEY118BrR4oXI5tv+3tvJZNoDEFL1QDEx1BgtddGemwZgOG04VKtNgjCSotXo7+HSpsu78nC5yKhx771lV8snsCn6uyBI+5eU9t3PbO/ElzghopLLkPJRbn8s9mRTxvE6spXtE7AlerpYFBiI5CHNHtn0qO3vMO+wTRgbC9Wa3NkRqIMKiCS8wsdu0ayuY8qWcrLqiPOk/NbKcnd88uUJo+zKFjULGSBYLoReNSUnt1D6EBKYrHYUBQ9xtgwCszO29NjywD8SJg2FM2YklE+n/9Lpqy02Rql98T9P1qSeIBhwo4LPfYvv/E/uycw8QCYPaiIuxNjIWowjBrnLxdY7cyEMeQycJUpg7lL/JDBiaH07NIYAWuZLdeMF3B5aV1WSU+dgAJEYW1iUDhXNQKx+3P/Ij16NABiY/rJctRpwNBebG3U530ulEH/0sqgeAE2Dvyqb5mhEzko99zxBx6rVQBHQHYMB8ITQa1jPDjP0bbqAi+HOPFAgco6bcCfp0UVu8+0gHt6bBkATfs1RJw2l69cgyi9SWixUM+xltzrKw0Y2X9cIQwAHoB2f3IAAiJVu6w6EP1ch6i4cq0VJ7sBm4aHsL0SakREJOsEBM6s8ALIxZfyXVgUUkAfs+jRWytwnAY8MAgBxGI8KINOZi00DqzWZY0aqxlJFRR1VMqYvsjyKVfUJKjjKa7YfbyiJJ5at9hDtjgdUfctpavs7bWsh2I76uz7a7a5p8eWAfBpv09USLDLS5OR9/p/wUt4FzqlNwktFiq7HYk/lBu3nuw/rLgYADyAp6/6RwsDyAFQerzTKgG/VsKZZ6oLbKXGSWOMkmpyrRUno+CCRed3JwW9pUzO3VWbaUSI4p2An6q8ANeWJCbXr0YgFJLnRHr0aAC0+2v+ok0DfthYiRQCiMWY80RpeW9mLTQOrNZljRpjvN9WGpjkzfG7GdNJDoTvBU8CD4DSKTkfzr3OAvhOuX3Qn98z5WpBOwjHngE3Xm8ABIghSDBlzbXDbSsLXOAhmhwksaWZe9FjYwD44u645FdqHoCeAFGDqfdeXoRQcSPST2vpPVhDgzguO90DOLPjQ3h5AERpYB7qwjt/DT36RgZgf4BbWy4G61BVYiUTzbsJxCCaX+BeeRVgT8Vk8BDKx5F1P3VvZfiU+OXzGVgRTJXw/19T5tVfPsEJOLL3jSUWfmfN6hNTq7ynhFlvAFBm9QmwmJU1f50h7j5iOzHK6uAhv1wnB0ls8T7U+kWPjQHAA/i168a2+6P8n7nybyo1mPfeP15dYKHiXmVIP4/XfgMx9N5g/fsOi42rHBGRvE//vRURSXwIXKc6AYnx8QB8JNobgTA6jBIP6dGbAcC7IAnIZ8ZpQE1C2jTg5Fx4X5VBaQHm/QiFIjGIyEG5V9xnYQpwPzFuGkfW/dS9leG7vfxdmIFWKk7/emSZypi7Cxy58VYGBkAAGWqHlYvfxl5Xilt6pFJ/CX2Hhc6OLnpsDAA/2fkwAuQA8AREDcbneU/Cch0HVgkxlsE0zdhc+dU6Dz8bEWnPmk5A7bBOx7WrZtd7evRoAGbxEKpNdzgNuKuW/7gG8imRGETkoIr/h1WA1XofY+VDnZJqrpJnoRDIATTvMCPAImWHYickscd0Hn83RfBsc+TGU5JLBkAAGWqHxVioDs4BJZch70wev6VQf2E0cN1Z6Li3osfGAPA7Ox+cAOQA8AREDUbij8UuF1g4fuyKsQymaUavud9VoMw+adcoRCR2egxAQ0S6f00noFqEuT41AglNONKjRwOggSC1AmsaUPBfmgbEEPN57MoYGlPUSV4hEoOIHFTxf6wCkE8RihE5EFU+1CnpzVWfrZ4F58n5jWLyq49R+2RV5MZr9NhuAIQJKEgw4uSlgrLjvQErNQut5hgy/Cg9yUM69kSYidLzU00/GAIWv6jBRJHdXGD3RDQNKKWIc/Yt+bizYgZM8wAaNPihrhPwUK0k7AwoPJEefWgAVqeSo0aj2qC7D5VGqH3VwGgcWK3YmoUQJ4KagRQ6sasLJ1BJUJSeakQLVw6XROvF9v4YHBYBLjALExfVocHfars+MN4ASl5eGk0iN57osWUAhAkoSDBmAVh4lMdQGO2+ao7BXQXkA6VngtA79pweG6XHA1DTDzkAFr+owUSRLRdYqLiaBlQZLM7ZayYe5fbcxKcLaOadZgCEiITn452ADw86ATUQxfuyO4todEiP3gyAlUEPN3JUTQMyFszn+jTgR+ucAa8RCEocB1YrtmYhxImgYSiFToRAhhNYEINVjaEa0cIVTy6Sw+A7smnAWcQg4gRQrLqWHvtg3d0cj++S2pknF1Sz856oaqVE8QFoGk/02DIAos0WCQgKzwAPiT8p//kFHHRPmAZUGcwbdTQFtyskH3cGRJyXDTwADMG0TkDt4gqTTElLUjPSo3Nd59cy6AVd6LHeNOBKbTOO48BGDCJy0Mm96qsAmm04v8xnCJdQQCGxE3FY3Vmp90iw4NBjszvRrw+bDjvjawongGLVnh5bBsB33w+Z4tmU4CQOlwuKIlrf+eR3G54xYI5PVz4AFiyvET22DADKT0ZdJCAovFOD/V1Vfu+Gc1RcTQOqDIZCsNuj9OzUlxauQ4M7FyLOZCdEESMikncCfmDQCaiciBKXrqSfGtCjNwPwu3bd6uBT2IE3gnfBNCRGxnMPd9XQ5E1lrDiOA6Okuh529r4KoNkGQiByHxxKghLni5uRcMI6C0s3IJ4GRpN7RC5iNEv51eLa02M3AyAwC4+PWaxCxFGPver5xKDa9Q3ht9B/SdFlADSxp6Edod9ooEcucETF9RDAdzcNITWQjJ4d1132iIgjRiC15cZdu71WNfW9HT16MwBeBr2htgLPngZ8Xi2Dqm8/jgMLDUizEH0VgCQgRpAQSJ2BzGsoCar7HmHOZcC9jLuveATulZABxwCwM8EMxK6P0l9pLa53raHHlgEQI5DIQpwYxBFx1GMvhltiUAP7nOz6PE5tn5Ih5T1eIwOgiT0OH+L5dkXk5W+5wBEVF2OjMhifp8Yb4Q6guG7I3lt65u8qSbZPW5MP16dOQAGiaKRWicBWUz86oEeXAcDQkAMgUadWYE0DqnSIB6Dsv8qg6tuP48A+q+/koNxnrwJ8rVYBSALiIRECqTOQeQ1hHRDfU+FwEpKHKurxVXYuH7HvjM/lGvm+R9NiU1UFhvTYB6tru6dgAkb0IJQehTbGHmP3ucKU/wUF095r+1fUtl3t9ii/xnRxadWzL9IQTfW5C9xQcXkNBkPovpyLlMjJQeM8/GmB929XTbK1TsClAa2YBnzae2wfVAOaATi9dgRaK/BgGvAlU0OACLqq89hZ2q2VIFUjVqwC8N6iRuewLsiJIcBAqu/ihQWFSUCprYdjT81ZaOBLRol4lEEdElPM6JOJvuLsD66hx5YBYEEZtXSZ5BN6EO4qOzduMK49ixLlv71g2mMEyEKrbReCCxkAH9P9jrm03rP/2wWU4zfqVB+vAxX34YKKy2ucjvxLpjgschTHAEUn59uaeBoiDgagIuJMFE2dgBEQhYPrxz3mPTAiPC9WA2QAONQlaMNAg2nAx8yYaNflXBro6r127zQO/JbSbq0SoBqxBJmOYpMD+NxP/u8WApEDoQKCN4SBdCSkz9v9JXQQUCrKrg5HsTNzzj6B+TE3AK08t722vQ7psWUA9g9yANF1tVn8idKzIFFKFFYDReeVHVwowZrKE+6e4L04RA2GMZH3YC5wRMWdfAZGQ3j8npDbHWCx1yLiNA/Ak3rqBNTYsxRySF+2Ywo9ejMA8iikXMNpwAsG04Aqg0bQU808NMyE1WqIYhUAA8f9IgQiB4IRwBNg9+f+OTS6f97+cr/OKsYkzjpEIy/DVIlBJu4/i/zS0vYa6bFlAH6qYOgrB8AOI0QcDnZ1dibieRTWBoombD8YBMFY2fx9mcrDAKD0gve6z5qInBoMYyLvAQUwVNxXOSoun/ExQwX6Q0MdJl4mPyFYbIxBj4jjfIQOiokyqBPwdTb2/PEKGS6j8RqDz7rTvKNIjx4NgJdB77R8wZppwIlxUQgghF8MUAQ91TiwwD84ZIhUyqMKgIHjfhECkQOh+QlPiN2f8IiSnoccjxcosi+Y18BnaI7h1cWQKQHpuYlHRAzSoLiGPPLLNQzQ+CqLbEfBzRdElvjsRV7JYkURzi/juLjsxPJis8EQsGvxf/W0q+NPc/1ygTECeztUXJXBxM8nWOwhO+4sRJx9ZXJRgBj7607YsyT3RCnNAOwL5KgbTwOq01E7cMz698CrMgBnFdpx4yWY3B9VRMQ9iDEQPVmczIzzB9PKm5FDUcQgVxQgkJ4eWwbAm2geqpBglNCEiOPY/c5nj9KDi89iRZlxz+nQo2ZNLO9sNr9TDMHvmkKrp906/ibGQnP9coExAjcHVNwnfuJvSxnsO87PN4l7BYv9o8aO2xBxWPQYACHi4PqrE1CAGJTBuE6uX41AhEAYgUiPHg0ACsXnqF14vWlAlUHZ6bUDaxxYwKsaO+a8eR9VAcgBGC/B5F6pIvJLhXsQYyB6Mk1m4mXg+uvekdOwXM7k2knykoMQ85OIQQwWXOPAvQFQ4qtBgq3UOjiupmizROOFEosXj0OgG5raO6+g2AhPX4M6GkJq2fyVOq0mVFwLGwo5KLu/oeIM2HGX1kBitSaevYNOQAFicM5iQNqIHj0yJKGs600DOlLSRZXuXPdJ59HKkbsHmAMCYeX5tBVzfaId4/6h9OxwzANwX5UIjTRte+sg1srMyg7Xoe5AgYJGemwZAE983VUhwWw6rdTBcTXZvVj0ovFCiXFLWZgcAt2wn+rWm/SzG57+xKXVoA7JQA0gyQUWmYZQcQkJrAx25V9ZyOCoON8suASfHiLilMRaQ8Q5Wq7pwcoLQGISDwDFRjFREIwAFZBIjx4NgNpqMRjDacAP2Oe3acBfr2VQB998sk7saQhK5KCqoDjH4idKj8VT1lbM9eEd4elw/zwJ+vc2D8B99QTgt6xzUtd884XuIfI7iU2aj7gurk/cABhLJ0B5wkFBRY/dDMCOASSYJ428Dq7yES45CkuJSa27LFSy9BgB0WOzUPEAfEjmGjMcmvCTe7tUB3VWAyruxYMymCi4h7DY16xBxGkG4HD1CuIOK+wChS2zdsi1jUFLAa1Y04ANPIQDpVcZ1A3MxbUnoRGDnFZCgTPXVAG0c68UUhW8CV0rP7mH9ELgDZADUQjk4dhynaTU9xZzOk35/XxFv8Y5iB5bBsAxAT9YIcFYlKqDe/noGXPJfWLwaVNeFj27Ee25GAHRY7NQ8QA4MBAYDmP+LdRgtxhw6FPVBRYqrj5HZTBRcEPAKVhs3i8i4rzWPIDPDhBxeFxKJkAMPABcdJ6rmBxy1EiPHg2AEoluCNs0oH+mg4dwnwhFVAblnrzdoNKeHBCDCLwTxfvxwkuoKgCGlfMiBMLg4U0oCcpPkp/0QuANkAMRJRk1fc6J98fT4HtTaRcD4N2cNxaK9DvtexYDsY0DywAoG94gwVYGwBRyyVWXZoGzUzkL0PXm/stFxQCwa4lSS4ohhF2Pew8HF1g99YeGZbBJTgDFOmSw2K+fjohjHsCO4gEcqSU+le8EiKGuuzaE9JI1/Q49YpEYdeXmt2nACwbTgGqFVltyHAdWOBAZetwA7K45FOEeHixU6EqCCvbrwoJaTA5EpVGRg5xl3siOwguwMuBYGJY3d9aqTaRHlwG43Fhkb62QYJr352DBcOBiqi6NkrJTYQxYiLj/ose2XWqya4lSi8WKYogajIWq0p2UgN3SlDOUwUgAspsyF8Bn0hfgOYOIiPNpR9uZeAC89k2lxOdNOA9VQAxnMrrfjIwTiD5WKNEaPXo0AOQALi2MurxO04DcL+6FTwN+oMKDo/TkNN5XphA1DqxwQAbFEXrvqMNQ/A9vhBCIHIgjE3sSlN8xclwvxoUciEqjTg7ym/YZXD/XoYSfcyxcV4lBDIS0dGH29OgDTMDWBNOIK4WFJyQglFLxNwtVybwYowJfLQYbxfk+QLNSQTaaC7wapgFX6u7kibqL6zgsn7c5RJxhJ6DH1jsDAvH2LjP/vKm7v1qB2zTgjtAS3E8DHjKlj+PAGIDIfNRPGsplFyAp90hJUHlJzjL02toJSAikfonzCopxfG/NJURmoBh6RHp0GQCUHTdRHW0sHpFkXlMw5LSLEW+ilBZ/F6ps6tGix5YBAL6aioCm9DAQKLSXpj5cXWANvWgaUGUwr+U/Za/BWKjE9Ykf/48VEeduQ8T5unkAl5epOu8EfHLQCch7YhxEF87B9YkdtzcAKCn5ALUCK3GHIqms59OA95ecws+a4fIyaBsHJsyIzEfE3v7e76l8i8L8N9DTSUJTSVDzkiZelbMM/aoZA+4jHZF4VdwD7imvxatxsJW32TXZgNHEKPEYORDneLx7DT16MAB7A03VnhqPKkO9w3Yo35Gl9EpAofgsehmAt174VM0DaJGqBKhhF4UZEZpKZTCVFbcVvEGRhKIMQsSRAUApUJAlm0vwpGUExPCFvz3gET6vfv5GBkANQ62SsKubBryoJhDVg6BxYAxAIwc9vKYKoEYitfgqAcqBYqr6odBKIRBeANl/vCquXw1XMd5vhK0rwdj19OgHS6L1FWbgWCCiqRIijnD5xAasHVlKrwQUOx6uqQzAL77+nwysg/+zSFnUKgHy/nKBhYqraUCVwZyUxBmHry1uMXkPlEGIOA8WTgBHxPmGGQp1AkZADK7L6+33WiMQLrCXA4f02BgAQgCMoKP2eiuwpgF5nN9NaVcdIlyt0B67f3wwDkyeQ+Sg6rzjOaoCoKAYVwwGOziGDAOAB0B35C2l+qHQCq8Jo4IXQB8AXhXXLxRjrgVl5zAkpgJFLoPX06PLAHAEYpDddfeQW6rddKkk/VhwIsoUMIUMAI8Tm5IDIPav1GBlACW6wKoqCGFIuHzbCoW2wDIjO+5y6SWQAVBFoXUCNkAMjMYZlS9vNCjnRXpsKU5sAZ49Dbi3ApaKrTiGLmcU3D6RgzbOwMO1CiDPak/JbWjnF4mKAFmcmtwTq/IkeB7GgutXt5/BmhUDIMMWKw89PXozAPurweUaWSxCxEGRvLT3RO2rZyETu+PaiihTwBQyADxObEoOgNhf1GAaQJELbKi4ZfDoWiEMTXZ/w9efHI6Y+2CdsecchIiDITEDACLOxAPBuKgTMAJiYDSuK3x53ur7Pmtn7umxeY23AHuWXK3AmgbkPDEYHgIcLYClXgZ9pyXeHq01ez6P3VvkoOIMFCAoXoxm8jlfciDs3igxP8VlQMuxU5N7YtWbqb5oz8NYMBglxiLKfxgAzoPz5DrUBHWdTXgO6dFlALi/eFl8r+YBnFF60JU99q60V9hCZVHS0KNuPNxP5tEjMo2SURgCUYOJG0DKcUZR7gaJvTxAGJJrrR0yotfyHDcAERHn7TW0aIAYKwNKsFn02DIAygG0YaA+669pwB1VceQRHagQ4quVGESzECINXaoU568ohvBiU3RN4ulQ446f+6FqfC3kKgaNZiqDBTd6dG+BVr/Etoo43EBBIz26DEAEaPXv170YFgu7kgZYvCvt86VU9mVr6FE3Hu4n8+iNp/73azIKMA5Rg4kbQMrBgXILElu7lBCGNG2nARk1FzkizmeKAQiIOKUTMAJi8H48X41A7Ih0N/b02DIAhDYoPOFBPw0IMIdCAHIBUhx5RBgajRbjrYgclDhdpKGqAnAveT5KzW5uEGyTc+Yx6vxq9uG4uvAC6m/+b9OHk+vHUNAFiCfglGXfqMQgnrj9QAUFjfToMgD0OqiMyTkJEWmkzLnYbHaWOr/w/3E3lcz7YcPkf1elqPLmnusG1GDsVM0FXq0lPRabdiKBU2qOQAm7HhFHC7oh4ngnYATEcIabvaERaHlAjtkbAHeLV8Mw0KxpwL0h+++7/ZJNNr48QIkvh1mIYRWAY38Zx8VQKaG5JzAmWbmweEH8jSF0o9GMhzwOlN0NwI0DYhAfzd47hR59dyUaacQgB9YgIondVmw27A7sLI6Z/1+bu6lk3s8aJv8fV4oqowCflPdEDUYiENdcLjAKopIeCiQSEE9UHa1TfGSmcf/XIuJ8YYCIo07ACogxKYORBWd3UyOQyDp7emwZANxicR7004BMPyoE8LLdXTVe5/hpAy/xcWABn/J5GFB27FgFYOfGOGEMMVRKaL4jMCZ5ufApU1j+xhCa0Tjvc/bY24y6/BP2XlREMAB4P40Y5OvmpWl3j/ToMgAG2nro/RWHISIice4jLbKzyuSeYlP138vt95+31Vl91fM1/ouSygVmt9MuKMAPL4OdGfAGzqzKHxFxGgvxaq2nDzoBCyAGBgflipN5ar+NSbCYfVc34EbTgK0Murd6JBoHFuOQRozVcotSeTvz1TVXcl5B3nEW44vrdcnAaTx3W4FkixBjbQpxpQKkVmKQ0i7t1ZghPXozAEuld2F/rVZERCTxCr7VFpnH2yxIdh2UWP33cvv9559YEw4xvtXzJ2GBxn9RUrnAjor7dEXFpUSG0qPgGp4RLLZm2SsiTmEhFnAH72GdgJd8q/IC4GVgcFAutfSi6D76O6THlgF4deDHi9OANOeQC3hNQCxSGRTFco/kE3UcmPMROShGTOAp7OSERBjN9xmT0W9bmKJGJ+6JrksGTuzBnA+Kax2CkzwD4ZFNIeKVrT7iAKmT+1qJQQrEOdff06PLAGC4uC8yvBERiZAD74FzGbFodpd4kx1FdWe52iLOFI4cLqhINVqs6y5wRcUtFFtC3/W6+fYp7LgREedgfUylPK+nDzsBVV2Q57GtxvuRHnt/V84b1VHgNg14zpppQJVB1amn0EQzEGrb3W0GrdF6s6sSpuAZaV4/wpG/oFCJCUNBYVCsEqCcMj5DTP+VSgwiDITIjdgbAL2nrrWVcw8X7McjNQfBcz1p9nQZ0vm6demJHtsgqAtxpnDkcEFFqqFYVy6wUHFFsSX0XXY3lA+XXLDYSjw2RJyPmAEQIg4Llfd4R+gEpAceD+AByzG45/HmEu9HeuxoAHCPLy2UZ4NpwIlyAcPN7kh23p93ayFDdXquq0poImIQkYPeZAbtaPVi2FUJU/CMPlrm9SMc+e2FSkwYCgqDYpUA5VQ5tmH6f9JCGhGDCAMhciP2BkDvyXXhAQgRSWVXvgtBo+Mxjdi5WQwotuix1YF2oe0019fGG1GDsai9TLhcXW52FWXBlbzSDhdBRNci4uwdzO0rDvaOw8urR8KCp9KgEViNvUZ67OkGYHfAAvDmnbXTgKNKX65k3ZAYZCV4JitmAFQFkMuuMp2xDisJWuJ99xgOVKARGTwRiCosiryB6jfACGBcuP9xHFj06DIAAkTZVpOO++rAkXI7KpHyfWOoOS92bhYDii16bAyAlJ0dTI03ogZjUbNzyQVuqLh/OiiDaYdj8aGQIOLQWRcRcVCiOLf/hhIHOwffr1dADBY87bAagcUFJpkW6bGjATDQ0skOr1ZgTQOi4CL55DXExp7pv9c+X8m6SAwiclCRoWAAVAXwOP9ztUznrMOeBBUSD/dCbMuOpHS0gpXwHgqLMJB4JDIUGivGuHD/Izei6NFlABwT8AtmrDBUPqz1kJ2fj2E3inS+bww15zUSuIQUXvRZyjZL4VmE7Oya8VcDjDLwKKMMwH5LXr1i0Ew0rdbeRooPVBDPM7pOQNXKSQKCi6/Bop4eWwZAO7Iy+G0asA0EKeZWzkE/h+PAq4EQZH9FQ9YwFMpLOCC8PQyTkqDcg0NlMk+TejIwSsip5VqueuNmXKpGR/0QkRtR9OgyACp5cghENCZDLRkZlJ97652GXkoUuIQYdI6W2r2yzXcWhWcRsrOzgOQCRwBLYlSVwXwo5fPWR6DuORb3kT1vrAMpDoD5YG07ZpE6iOWwE1C1cpKA4OJrsCjSY0cD4GScjRxT04BMORrYp6YBzStxrAP9jOPAvJfIQdVEpJIe3g7KSzjgeHtfs51ZSVDu2x02mef05nhBGBoRr15RQEZFOOKDSnfbPeJvdS763P5TA25E0aPLAPAcDApGxKcCP2ePeXvwwyUZ2ZSfe8t78V1zD0fqKRfIpLrQzimwUure0/CPx+YXV4Qc8eUdNHLQd1WuvjMKpOP6RwAAIABJREFULLYW83QP4GBt1lECT52AQgrm/dUIpOTjy6YYAIFyKIaO04Ax/lcrrCvlrsEQjpKRjRx0Z9iR99fdXp+tRGlMgqKY/C2kHjssBGqGKJYbI0x6IwY5XDEOe3p0GQBhAnqC9UANFdSzIawBD9OOVCxAvlPCO/NUJufMwpUB8C603yqjuN+0Djx2diP7KMM/KIBQcTUNqDIYuYL3Fq4+HlPvPDuqEHHwBBx37w4HFSkEmihlBMQwpOBJsor3F+Cnko/3dAZA/QU3lKoC7rSmAVGoS0P8jyL7zP3nLdPvc/9tHNhm5ws5KDu2VwEerFUAFAwviM8WUaqSoHQqopj8LaQeP56q1GMYI4dUv2mAVIRRICSRoWHn5/p7enQZAGECch0aLhIiEt+PsAbwVtQcxX3kOyW8c0/l99wAoOznl86yF5XyUiPUWKkusFxnTQPGMhhegU2nlXFYubezEXF2tk7AAIjRSEk8MbmtIP309NhSwohQHM93OA145hpmHK8etHFgJwbZUUtqqizIOHA9isWFfOTkqa8zpUMZUSqMJ/dnb8j2K9yY1m6s3d+JQU6vYcVaenQ3AN53cVMNy/YGRCSRt+4v38GOAirCYx5GXG3fEb0aNrlZDADKjltNDoDWU1GDoYyeAXcXWK6zpgFVBkPpiNfZnXF5VVFQuQ8vAJxBDAAegFpTtdNGQAwrtZURWR5DEd41hR7bDMArvQyGIqkVWNOAjmT8Dg8BrPdeiMfOjINnEceB8RpEDsprrLJQ+P+4B1w7CobSG/LR5PPZ/T3p+YwpI0qF8eT+3Byy/fQB4KHQm889YOgI7AUxK2GkCFvwirhnXH9Pjy4DYH0XRo3uYRlGQvG9yFs5T0sGTg4nffmSeXAYK74jejUwVmYAWARqSlH5SuCXzQU+WFl7UJ7lktSSsqEsgsU+UHa+2Yg4Lc6NgBjqr48gGtPosVV+1M67o0KAx2nAQ6GJZ18ogx2szTg+DnwgDA7tnloF4NxRQq5Z48xt6u/iOvRDLoXdWT0QamNWWDKbGWh3BUt1j2RIj94MgGMCCjsxIiKpisD9wAhwqFqh71ZoS+z+MgAYUnYudiwWtKjBBH4pF1i4dZSnUJ53l6SWptBwPwWLjQEQIKjq+xgAgWJeKgryyYKPgBhvsZbee2z3RYltXv7cJ9fQY3v5UWUwJ8ccTAOuuuvrIcDtdg38T8w4juvv48A/VUqOIgf1seD3FMafhwoZykdNCblmH2f+7Tr1x077Dhv6eaqQk/5p7YFgGMg5Az5u9wDlhx79pWf9mBkAPCGuV006XC9/9/ToMgDCBBR2YkRE8irCE3Y/yL9gCPgOHHrtaw4XVtCW2P1lADCkI+0i+2tzy6HgAjdU3G2FFpuFtd8gpQ8GBJ2d9vgQEeecwA24Mpisi4AYMdmmwZtp9NgvimWwiSJqUCZOA8YQoGfG0bloHJijAWYMqwFqSRZDMUotd18/IxOvdSFaCHRbNaQ8LgiuafToeAQNWfnQGnp0GQAl7bhetVlHRCSh/mKA5RVxfgcK9JpKucIQ1HgxPR08H0INUYPZrg36T3GBIyoui0x4ezzXWYI+WGGxbR5+gIjzuD1HoJgovjoBIyDGdTas83BtBDKI7JJcjPTYMgBWBpvsfuy0cRqQ3Zuds04DTv5mdxUzzlVF+TUOzGCTyEHxFLiGVxXj9FMGpfWJylCMUsvd10+n4HqiniMJP8qk/B/Fw3hdVSC4+BzwFjEA5+6+skKDkQNxdJ6H19CjywB40u7rFp7hAfSISEL9xQCj6PyNceR8KJ86tNofVgxBa+gqo9qWA2hNLSuDEdeYwNNOpnjfB0l2VXd5LSLOkQEiTitLNUAM7fStEWj/VHpsGQAnx9zcNKB/XuMfjIk9dRh6L/zpA1ZeGYylUoFwF9+rJHgAcrHtc0sIpIlGrpvdNYZOOodpBqCFQD09+mqdjxDBirH5BEQkGQHuhXIueAqakcAQX1gAWdTDISQm/sd5YgxEDSaWXrnAjor7s3UaULG/u/aPmxcgWGx2sDWIOJPFK0QctcNaPF0AMTzOds56NQIpc9/TY8sAsLjZtahQrJ0GvLOGAIp9xYxjlN7ls64tHYYqT7LbY8T0uV43f8gUih2eePkOq5J83TwAudiOQ/CpCvjBZ3Dd9AGIi5DPE5EKBwNHIgbh8yBV0VBSpEeXATBMwCNOsMK1R0QkBq0wAngCP1NyLngK4gvES+IeESq4x/CHFYmJ/+EFYAyMGqzF0LunoOK2GnLbzQWLvXNTiDjqaIuddQ1Oa1/IiO+ZagC2ldhWrcAbTQMqrBjW0pcDnXkbQhIVl0N0r1RgUSX4DhSFV7uufkYUHmEM4PJz/T4n4PdL19UTg0RuxLUGoOVB9NlqzIIKTVDpGAHlIugzUCOW0JR957+pVnfUPKR8D+EMn0EMLRfYs+YfrKi47JiqITvT76MVFlvx8XqIOIIAFy+AqMWE4IMx8I61u9fQY8sAoBgix4zTgHfZNODX6jQgLj6GSXBarZb+eEXEFTmohpAwABggEpKC79IQjg/b/KopvCviFypTj1B4uD9vKhgDhAJcP94F/8P7cUbeD1ZiEOL/V9moceNG7A0Av2NwuW/22aUPAiWGCk1Q6TRjkb95n7EifaU2YlGJET36A4VaDWOg5iHlewhnrA9AmHGxJVcLW6Wxlgs4UHfIWYg4y0YOenENF9TXLhd72Ja7ew09djMAKxUkI04DqjnpZaUTUWg76sbTDH4kBmnkoF6DH1YBVmsGXcqvg/faUQZntpVEJYbD5w9W6mdw/s4LcF3hQFitIB09MUhDXdo7MACejNxVQ6OKiDQxQigrys5ixgjiBQhpSeVA7r3o0f3xG0zRY0NSpAbDY+GeoABCxWWxxjIYu6Fw5VBckV0OEXEcNqwh4nyldAL+Qu0E5OC5KgGSAb/UEHnvHdBjRwNgCESFXjtOA1pz0iWaBvw3FW1HzDiawY/EICIHdRaeo2YAVAWQErIbquVWSVCbRiyTiiQ7yYGwu/Pcawpegiv6XaZMKBg7sdqERQzC7z6y27gRRY8uA8BrOB+MivgSOQeMEDRp7NgwIjEPQSiEG4+i31/Kgdx70aPzuCn9RNFjQ5KowTCceCzc65GGRXomG1FVCSg0suN6Z99SYNDZbQvfXNLQCSgFjjPrs+ixZQBa+LFaW1sxKh4CfLAmwDRq7ArnBiOOA+u63IjtGFQBUC5xFeBdqNdAuQEZLXlB/vNwdc2dVWdfxRngvDE0bgAuCcQgB+u1RPDVtQbgUOk72FOIQS6u7b9i8yX7z7QliUByAfopjEQODIBg1nV/vCrx2gqwSuiiEIhzQdlQxFgGE90XrvWrC1AoChwRcUxxjUHnPlMuGlKIM4k71QkoBWZx05QDLr4BVUyGbiI9djQA2gXVCqxpQHZk+gBsGtAGgX67tsKq1BjHgQ3TsJCDEtb4bnyfeQAo162FqwDvghwISqEkqIZxriu0Yu7m+/Qi58NzzChamfBnbH4AQ4MBsJJpIQZ5vXlN/2rAjSh6dBkAr5J4SZVrx4PBgFr77yQEwSBxvWT/4UUgEcjINWQpoC9hCESPjgH4WIFZF3MQIYEakrgmQheFQJzL6IxKDnoouOi7av28xccREefIABFnWifg7roTrmyQBV8KZbBGjhmnAWMIoClEG4qZLO693TiwknMNy39fgDlzjwCl0iShCEU1jru99DvEwaJIaiJD0GYHvK7Pa8+rxCAN7benR5cBaIAoh0LFwystwgSwceGSyMPlhxcRWLA3W1Lu8UqPjvKz0+MZaDxbyEQtJ7FaQyChImsaUGUwQV8J8LJBa3+wIuKgUBgAR8S5t9TIHzLli52A1J+vLQuc1+ECrz7/sgE9djQA5AAIQdQKrGlAFEIhQJ0GLMCjLG7c8jgO7Mm5JwOW/wNmAFQF4L3ZBTVJ6ISingRtbMYOy40hFPS5SE1w77l+2nZx551B+BZ7rb/nl+z/uPFcf0+PLgOgUOsNhWUYw0IogdFE+bkWjB6JThJ3uPzwIjpP4v9mh+jRUX52evIDIg69syATKSdxbWE14vsSKnLhBjxcd/LeTY1Q1tEDWIuI0wAxaDFlcW0rjUBqU51uANqYqlqB2zTgSs0ltGnA1gorfrw2Dny4koM6PfawCqD3046KkvBajMsZpYymLkJdk9qKG1bCcm3UifeqEYPcaPG4uv8iPboMQGz8iajB7rUcLuSery3ZfAcLQfnZ3d/1yl821CUMgRiSVc+Xl/DyAhWGIRIJaguB9g2mAbk+FrS3qN5XgCVutsEYlFLkF7iKPEckF46Ic1/tBIyAGLSYsgujEAoZeF5Pj40BuKIg+fDZagXWNCDv+7aSS9A0YGTGET+exoF5jchBUXJyDALyFMqR3GrNNfBajAtGUIy6AkC1vEdpK+bv11Wk5Pvsf0LcwaVnd8fo3G/Q5l+x6+/p0WUAeL7Tj99rhsXwAgoiEu+LYrJjc56GljwxAig/WABfuub/MdQlDMEvXPWfqgHAQ+BgJPuoQYU5NdgNZTBIIZBQkTUNiOEeaXR2LT32rtpi2zwAIeJcXBVFwycsKMFUy+1XbD7dADyvI8dcrkm5GAL0zDjgEcRxYHfll+ucuwBMtcvWEefJ+a0UrgIlwZQLUAgxZDxeCc1AuwND0FI1APGx3WUcuKdHlwGIHoM8HiUj2ZFlvJSHwP0XxDrKzyKHHv3WV36xGgDBpHtfxDW1fdsrOyshBFoaTAMq1OF6WQQoIzVzdmkWti/Qe8rudqstVnXLoQzqBIyAGCwodh7cf5SJHccJQYf02BgAJ+G81eGrSlWgTgOG9mJrozVmnK9XZhzwCOo48CSxxULXWDFK5/gDj9UqAL+/pczwY5xQKCXBlAtAsflMgaBiCBxe62hBB7q3MgRhGFFUlFmPcdxUQEF7enQZgB8p04bcZ2sDDslIdmReg7LSZm2U3hP339qyJ0YF5YcdGXr0X37jf64GgOGoirg8MRaiBsOo4bEoBFI7s6YBVQY1ctDp8/A9Is6e0g9QOgEDIIZ65tUIhEIKT3Bjeuw4DXhgEAL0zDi8N732GgdW67IQdznUwKTdXHBi6tePSTDH01spnYS7K0NQHPGNiLoNHXj3oPtQ19fTo8sAaNovtibLyzkrjEurdZh7e461ZF9fiVJx+0kyyQBo9ycH4CPYjRpMHYh+rjsGlRx9X8qTYJQon4GIw2KmW0+IOKLFioQY6gSMgBjsYgKZIPGEQrLge3psGQDt/uq/b9OAHzblUAhgzDhHGjMO7+3DNv9DdXNFDurn90FTOlUBUGp+N2Wyfv2v1yQYpTNifs++P26eiBiCNFvPNXHtDC95V+Hba1lPxCAYB1Ubenp0GQCf9vtEDRUiIhLuvpXwJru+Woe5t3g75Dg+VohScfthRZYBePqqf7QQgBwApUdRg3k480wNgQh94jSgyqB8Hp+LURpNI5BoHoDw8L0TUIAYgqJS5UBdeOdPocde3wDsr8rbpgGHzDi8n7LckRhEvfBeBdhTqwAs7P0FctyrB6+vSTAtfKHyyL2XUkbg0B5IRAlKYfcPQ6DlNQZAgCjKAwwRkQ7ZTszzRNWtc+R8FfMT8rD7ywDcccmv2O7PolVPAPdcU4DyIhwVee9gGrC1dB+smAFcE65yj4jjZcF7Ai24dwIKEENQVD7P741ALDpGiXt6bBkAvAumAdkFh9OAjmKrEAAvg51QzDi8n7Lc7HhODPJHtRcepRGmwM2FGRhlwhCh/MIkFDyZ0W6Xv3/SdsVHa4VDoKFcM8rx8glOwJG9byy5kHdWRB12bQyiQEEjPboMAOclhcMgDhCRaPyBpntyvjyX1+ocOV+MG7V+Qh52fxmAX7tubLs/yv+ZK/+mUoNxTW8unI0YPUdFPhqmAR+p6Mt8l04T/mn7LkazEXH2DDoBBYgh+moh5SpXsJYee2VqGSzGzsMQYKWWwbQzEk9rHBj3VuSgiv9RFmX8UTSUDxf4ZWWQSUmwpVK+03iylE65Ac0KTCfTaMQgCg08gTakR5cBEECKmqF6RCR1I+4snX5qLFKXodiQxQbETzwfjMC7L/6yGQJRg/F5boyX6zhwREXG0DhIyv5ASLKrznBwbRERx13zW0p2//5BJ6AAMZy++hfNvaZKIDThnh5bBkADQbQCD6cBby+7p4cAKCKfJ2YcU9RJPK1xYCMGKeSgiv9RFjwA3h9PhF0dF5gYmF1fSTCUUeCjKCOeBeep0d/LyqwA18+9wBMiF4IB4O9mCL3awPX39OgyAAJIUTNURES60shAHnHkpUli7hbr2/+SGQ3rMpx4OoQ37PpiA+J3PB84Ab587f9nhkDUYCT/MMYKgYTjKFRkDI2DpDzoxKZwHh66p85wcI2jaYg4rhiHatJvW23XbcQacZJtugFYnUqOOX0a8FANJWRgIjFIIwd9wBREI8woulxndnX1xysJhjIQm7dw5XBJtPm4sRu4vTNZdPpkZeRG7A1AwwT0MWAhIjkM2EUBYKQ1R0X+RPX4y+3np5p+uG6UXrDrokhvIZDnLfYHL0c4A/Ks2rE0QERCiR0c02NUdj7vBHy4dgIyY85iUtMLu7Mj+9ze0WM3A8DuJwWJ04CMvFIS1DSgvAsx47iBeXpADCJyUBQCBdEIM4ZBrjMusPXHF8Rgz8Y/abE5SnBtAd3AFfZx418qBu6oXT/XTrsuffoeCt1aiUHUaBS5EXsDIEzA95QxYCEicS0YBO2+ao4iRKBkqkEf9fg/XNx+PAA1/VDyQ+l/qcKuO0W6QiChItsMQiiDRpwFDJjATiMi0ij2wK/tBDxUd/E2ILOvJrUiPbYMgCteJMecNQ04ZMZR3D4gBhE56GSH7KsAOnCBDxXUYiXBvPR1QUDxWQ7dgCu1SWkjYhDPgZw54EZs9OgHq3fjmICX1M48dmX18YtMJZYSeQzvhvPlGkSPLiQmsSaLBETUYPQBSPnPL+Cge8o0YCyDeqPW7kD4oupDRERqHgCDKcSL3gn4gVr7RtnVG8Djyuh7UqvRY0cDgOKpg0/Kz27E7kofgCfCbrOFKNdUBBlxHBglVVmPnT1WAVAUkoBiziEGtoGXkgQjzhc3H+GEdRaWbkA8DZ+z/3nHCZxM6b14kpsgRMEAHNlzdSUGcVrxOwbciKJHlwHw3fdDds42JTg5D3Zl9fFbwq30HKiUiLeAd8P5cg2iR//Qq51jAeWnoiISkEYN9ndV+b0b0lGRhVOg+8W18X1psInwhe9ogIg0+Q6LAdg9oxNwJTDr7io19b0dPXYzAF4Gu6G2Aq8/Dejvpb79OA4sNKDWC//yASCGOt2s660MB8UkmNCI2gzAasXD13COewQrM11+IQNFbkTRozcDsL8y7XB9KB9Ki6HCAOk8DP138rt2fcF8o8BSdA48AE3saWhHBk4DPQqBBNGmaUB5NxpC6pOODQzFQ7aIiMRCUUY+dgL6nPxdpQx4T6mpHx3QY0cDQA6ARJ1agTUNqNIhHoAPwdxSkHeO1r79OA7ss/pOcImieRXgaxUQQ51uuMAogwNxfrWShxDfk+F2EpKHTDGEh8/hVGeP2TVeYAbpbWYA8ExEDMK1Xmktzo0bUfToMgDuVj9Qr9GJQf7UDBUGyCG9HeOf+F4IwWT5rRIxUWDRo3PgAWhij8OHeL5dEZn5WyGQUJE1DagyKJ+nxivBonP+bsjeW2Ym7qpJVpq8Rsp+Nx753TVWbNnv7WvosVX/VkegWoHbNOBLpoYAcdw2jgMvFUrr2AsfqwAseCM+nLjAKIIZg5IEU91d7jevkbeCYrTr2lFxB2c1JzUvqKdHP1hDG1GLtyYhR0RCoY2xx9h9rjDlf0HhNPDy3hV1nFjuPsqvMV2SnerZF2nIAWuCUgj04GAasJVB3djJiDosesRDOC3wPu6q9x3vRtlvdQLSoMKB0l9aaKVR2J4eGwPAoS5BtQJrGpCcAcZEuy67UAPdvNd2zzgOzK6lEqAacQSZjcKQAyD5hQuMIpABVxLMkXA+X9zvZ2yH5/1RUNx+z2fcawrAOas9FwNAPoJBHRKTeClUIq6wpqEhPboMAAYFN9shtz5cIcwJV9i58YJw7TFKKP/thdPgnVbe+6oZMtGjywD4mO53LNnpPfu/XUBZfsOMh0IgoSJrGlBlUAwnRg7DKVj01sR1byFEebddf0VEOvdJEYOsVoXUotFimU6Pvac2tmhykNcPpwEvGEwDRmac1pCyUuGvGzno0poqAAsc5ccFJgbGCCgJhtI4NLZ/3v7iAp9lLEMNDTcmOJ1BZ3kNMYg36jxvCj26DMD+QcNRDF04X5Qeg8Q9QGEV36s+L5RgTeXJ3Re8F4eowTAm8h4sBIqoyKHb77xi/Pw8dwwy/tM9gIaIJCMmQAwWkBYN+QBcYHbHnh4bA8CO7eSbd9ZW4ME04GRxKQQQEq6YcQR6KbZhgX9wyBCplEcVgAXukON/ZjEwzS9KguEeU9LzkOPxAkX2BXvfiIaLAmDIlID0ZN4jBQ34PeaZeEvvrWvo0WUADBClsABhmPAwhIjE+dKxR+xOhyIKy9+w/dxd6vNOi/47dSrvQXP3v1Phve6zJiKnBsOYyHvAABoqcpgGVBkU1GFyDJwnIRxhmLMXPVIRkbgert9Lu/fY98X3gxHDQI56RZhFj90YcvYFcsyNpwHV6abx4Zj1H04cNmiuswrtuJp2lAhTEgxjIHqyOJkX5w+mEX5EDr1GDNKguCI9ejMAS9WbUPJMiEhi8uEzRV6q5p3zDWT1RlNWDe3IAHBN/F8zDaIG01y/roHrGU4DNnJQ8TP6vd3esSP3iEin1+/KJxcbIAoK50AY77Y42Aksb1lDjy2qbZQXhVO78OxpwCfquCw7Pc/XBKCSZyIHJY5m5+J9VAUQFRk7PDEw8b+SYBgD0ZNpMg8vA9df4QO5DXXq0efA7i7mHxGDOGjoB+z6e3p0GQBvonmokqdERCT+dpqtz5nSw4twtLQp457zE2Xl/Lk3MgCUS1FokZuIGkxz/boGjECcBlQZFMMhfkaUXtOVzkbk4RvuPdcvUFTNW7zBJhcbIMpo7ZTeaAZTzvbqOq83DehIOY0ZR/RikaRySA66XMt4Mi4ixBQ6sZJgXCzzACTM5AJHmq69dRBnZWZmn+tQd2ADBT19jQFQB523QB8aICKpv36pGCqul51egB1Ses5zOLV3deVTEMiIhpBaNn+llg7bNOB1FXWYkMFg0abiIVww8ABktCPlmgBRuFdcvxqBUAIy4D09tgyA2mpRjOE04AdscbVpwF+veP4C39TEnoZgRA6qDLpz7HkVwIlJfrUs+m/bwm9JsL935uFJwszRgb9lMbWSiTcbdqF7HiQ2cfG5Lq5P3AAoixOgPFETfJEeXQaAx3+8DDwZYMkAEenX63WJxoudnrAEw/SRovScp/0sBgCgDuNTmCiugYwUajANICkEUulQ04COQvR7k3LgX1nI4LBo3yy4BI0d2RCRyr1QE5dIU+i5iIAo3CsLAabtkGsbg5YCWq2mAXcOQoCeGUdQWZqscwU7rZKC9FUAGYwVoxu/zhRGSTB+olTUwnGBiYHlArsBWK5jvur9jzF9U/4d1QUWO+5aA7AjYPPvGSAiqXyIS87rKfWpdZfzMSTZiRHASGGwZAAcKfgaywGoP0HhzVId1FmtXYZxGlDkoFwrXpDuyRAPYUfnARweMCEPAVEODRqBWPTnTpJfPT22DIASSZ4MC9OAE8UQeIimASMzztsNKuvJOg7M7iPwTtXdVSXAtUaZCAdwgVnwKIySYPxEqaiFE/cTA4uSjMXMOfmY72crySlKjwHA/ZXyE7JcWVxgseP2BsAxAb0l2BGPGiKS0IpxyX1i8OmKH8D50K6LEcBIYbBkAPACMBDkAKw/oVCDUR2guUohEIbxzQUVWWQg7NRk+7lWCFgND6HgAYodmXN+rXkAn22ISKWpifsbAVGMgn1y/bURaL0ymBh1104DXjCYBozMOJpCkzuucCAy9LgBaH36wr07WHZ+JcEE+3VhQS0mBpYL/Ioy9OJjrTsKLPhKVdq+nCfl1zhwbwBUDdEEYQxNlJNQSc/HkC+2ASjOj10d918hCgaA8xSlmgyjqME0VXhGKJX6Y4fMaMqAik7sUIVF3zwikjoVBYiirss2hOQhUE+PLQNADoCYWCAhmgZEYVhAcRoQZREzzvvKFJrGgQUOIoPiCL132HuqT58kHi4wMbAjE3sSjN+JpakuuAv8N7U09oANvfymvT8KwHWo+QjFtbHjQgyCEXBjdX8dB+4NwOVWLnMP4SdLhx+eCTE1IQzXTIihvgSUlAEojAG7Ou6/6NHNS5mcpyjVMA5qEML95v0E5CkjiEKack4MAsrP+4tOjLkAh0X/Hy13sBYR6X0VEelNpbKirkUBogjaHCPjBKKP2T2aagBcIXZ104A7aslrOA3oHWcovTDxVQKLzDd9FUAuu0Ar2eGUBNMcvLMMvbZ2AuICq14uFOP43mpPjsQgalVWolP02DIADRNwaXBummdAUSpZ5yT253zwTg5Z9941NZmnHAUeAPDlYjDy3gRRg63UnooWAq1WuHG5/+IDcC+qwaJvBhFJYCICK/Hcys6AQLx9UJnpDYBz2L/bqgBxGpBFppKXTwN6m6+YcbwM9icDYpDIfEPs7e/tVQCUVZj/Bno5SWgpCYaysKs6y5CHAyLeYFfVLshr2dUcbONtZYDngQovRgzMeQoUNNJjywCg7IQJ6mjUmO71hnbsLrO8GGJ/zof4G6VkF6YfQfToGACvTvyZVQQeKBwLogbz0uSHawikoSc8n1gG9Vr+U/YawaITLkREpOgBXF6mKjlHvK4IiMJ7cv2vLdORGDhBkZEEHU2Hq94ZpgHb3H6bBrwo1PhXB+PAGIBGDnp4UAVwhfQ6vObdNfLKoTpDKzgUAAAgAElEQVT5gYDOIxcYpSP7z656fiG1OFCm3poBWA0Jxe01bzGkxz5YEm2vKPyEewNN2Z56TZrp32EeyiU1Kcm5oNzC1sPo8ZPd+a0XPlXzACiqkHg4Tw07KcyI04Aqg6qsKMh1VUkiIpIMAEYRA7lUyEE57wiI4rH/9uANPa9+/jQDgBI4au8tZQLOpwGdNccTfp5hfrS2wnrs/vHBODBxrshB1XnHcwSIgYKiVJp3ZyErCfa2UieXB4ERgFEXo4LSMQ3IrooCCLKL3dPHmN9RiUG8vfe9FRQ00mPLAHDgiRA6iKYMzwHFES6f2IDVmGSEqZPrI853bD2nR3ek3T8f/+Lr/8nAOvg/iiokHs6T91cIJFRkTQOqDErZVG26gkUn7xURkR4snACOiPQNMxRCL46AKFwX109oQwmWEMjLgY0e3QxAbAEeDgPtHCSSBFjJjh4Tb9rl2aVEDto4Aw/XRh/RYe0ps+ja+V9U4lwBcjh1tSfW5EnwPBY8CqAd1WCtigHQwo6Vh54euxmA/VXhZNQaItK+WtrTbuoAoR67iyhVwCQq4/E4uQk69Yj9KzVYac2NIVCcBpSR2VZyDG1YaGXAjrxceglkAFRRUCgSAVEwGmdUvsTRoJwb6dFlAJQlVyuwpgExAs6oc1uhrrqvzq+/0xJvjw7GgdmlRA4qzkABgrKb+iL9iCmTcP6VBBOWPQk8pyb3xJqaaXge7j4KgOJhNCj/oVicB+fJdagJ5jqb8BvSY8sA4Aqzy6JweAAoAx4J14LLfG0BP1VfPc9T7C6iVAGTYADwAHic3MTnJp16xP6iBtMAkkIgoSJrGtA4Aya7P/kFDu65YNExnJyDEJEwJGYAQESaGMN7CyIS9yoComA0rit8ieRvMDY0YfX06LzGQoBp5TKP0XcNsv/C8d9R6vMi2BQxSOuFv7z2wav7zXemptRKgnGoccf71w9V5TOXu1CMWawNLLjRY7v7q3q5K86O4AIP6bFlABom4L7KOuRkJ+cMiDi9K/EVZqj2WxffZbUMR/gBHkFEJlIyEk9A1GDiBpBxbKjIOweIyKrbq0tRPAYRvZjnuAEYIiKphNgAUVYGlGCz6NFlAJQDUCuwpgEZ1YXFV9OAQsoVM84NZbZeBJvsViIHJU4XaaiqANb9ZuxCTamVBKPOr2YfjqsLL6D+5v9vs2z4V8xQ0AVI/Otewzfss4hxReYhOvFIjy0DQAiguNhYhyaGiF0YZVGJT66/G6FnzCjh9mN8DE57En6AR1CRiV79+zUZCRiHqMHEDSDjKFRkTQOqDHp9YTJSlyJK62zEH6+ISFyLG4AhIpJKiAJE4f14vhqB8Ijobuzp0TEA3ur9mEGwrTMNuDdk/33H0DhwIwZZDr3wwyqADpRBHW1Kgsn1tXJh2QX5GyVQPNxQclZrOOAG4EYjtBAxyM7iAq+lx95diUZiDiAi4jTo8ZXKZuRlyMuqh4K7rWSeDIAoyry557oBNRjGooVAq9004FLl8XO3/VD1riJHoUInGTQ8EJGDEl5EQBRnOPJSX4Qxm17OPa2WQdUKHKcBXzFJmikE8LLdXZUZh0PjwCIGEX4/CoRyxyqA8PVQBnW0KQkmxhwvFzp8Fn+jBGY0aBCygZkv2OcIrBMDcL9BgYkY5Ou2S2t3j/TYMgAoG9d4eSH7iIg4Qh5GecRm5GXIX3GylALHrWSeDIAoyowCvLAUe7PSn5trrhDIuQXaNKDKoJVZeHIuaq/G/cfwChGJQwbNEZGcHJTwIgKicC0q9d1QYMy4zp4e3ece3mUG/U2xFXjaNGBkxtGOpHFgMc5oxFRNMqoCmGKWUp7KVy0JdngwlafxXI3NRoixNoW4UktilRiktMsKFDTSYzcDsFS8l9YRKEQcYQV4nP2KGm8bHJfN5F9d++/l9nNtasFFCcWdqOy+YLn974sH04CtDHpmnZ3w/MO+QTJVhKm6T+qnMNr2DhCFMIPr3xEmM9V+HZOgsfoSyVEjHoB3xL07tOp+sDLj+I70iToOzMIWOSiLWE0yqgKgmGTGUQ6Vr5QEU1egFrjYg8Vs4x2Cj9r/bAqRXXmSd1BJrBKDlHZZgYJGemwZAJTNvZfWEShEHKfK+vUSZ3/edlwMGwYJr4PdVv33cvtROm/B/Y4poXEnFmowXidYbqcK+y8H04Aqg8qjUinU8RQcy6AiIhUWYiEi8R4YOnoeIiAKYQbXj0em9/TR3yE9Oo8TAqgHQq3AHGUceOeg7NeYcVZqok898Grb3W1tpI3Wm50M115tqkZAEeCoX1A8BgGIqqFI8a9cXhmfIab/SgXvVPuvQEEjPbYMgNxuJTIjIo5j/x2pqEAaPd5dQhMeV9+Bync6hCMoBmWFOvIgMIC8bqWgImsa0MugRyom4DR2ZOVHlIzUtJ6Tg14yAETBA1EJlGvYVuP9WfToOwbKz6GcQz8NeKnVyt9X2XqvKok+YvM3lck6frK46y5WqgC49mpTdQKKBkd9e/EYRHstCDADryj99deWRKFahb2E9ckK2U2i0Nt/v1NBQSM9tgyA3G6uCw8gIuLwOJ6GoLFvKNgGXA/nj5dBlx5xNsosA8BP4QiKQVmhjjwIDCC7slcu2jQgBsaZiN9rTVUYWcIsx0N4MCAifcSuX4hIby64BXhMERAFD+SBgvvHNbzZ4v3b19Cj850SAuh7VSswBsBDt08qBNg9YMYRSEak7BI5qFpudxdEWSnxWYUWjB3KWGeVBCvxvnsMByrQiBa8qMjkBmvBqhNPPf5ObOkucE+PLQMgQAy16/aIOJEiG8VBUTWggzJfaK27N9Q+fSk7HowabyJdupcJl6vLHVGROV9N5vnzDq+DiLR3MLfP/dA9jYAoeABcv3VA2vlcPZUefa0B2B2ASL1fIIYAxMae6b+3TOndH9p0Hy4Y/U4OKrBOFj5/S4nZPVWmc9ZZT4IJ5YYdXGy7TpRxtGL2yw3mcwlB8Eg0aKOxYkIOucA9PbYMgGMCfsEWtoAwGyLOowOKbOfL+0YJLb5qJKMotpQbAyBlx4NR442owTBqvJ9CIK7t1oCKzPny3vJwuG/swiAioZhDRKSjg7l97ofKghEQBa+H6/cOyN81TwuD1dOjywCoMqJW4DoNOPkOBiGAmHHizL+yyo0QZH9Fw1VMziLCPRXeHgtTSTAW56EymadJPRmYNm24u8bFAqpQllxGR/XwOA7cGwCVvDj2BCpsJcMsGRmUH/fcOw1v8Ni9gItUBh3INArKrhRe1GDs7Jrx1+6texXLoPtL8nIWHkLvAUREpDOsE7ABoqhX4qWlEciTjmvp0WUA5JGpgjOcBtwepgGP2PcuZhznArx3QAwiclA1kaikR2yP8uKeOt7e18w1VhIMJbijAGMYsOdkF8TQiAb7ikKXhQKQFffd6W4zAPwtYhCf238qgIL+z2sMAM9xA3LUPAAh4nhL7MMlGdmUH/ec90K5eV+Bi4hBBw8AY8aOz3XgeYgajJ2d91AIFAFMYxnUh5I+b30EancGZGSIiPTu6gHI4yLxiuGNgCjqleBcaATCMN3b0aNHAyCPTK3AcRowhgDuldzhw0BxHFjudEue7Siu+/5Spnt5pRA/VBZmTIKhmPwtpB47zAXeXRflsEvv9AE7rwyNMO40Dix6bBkAYQJ6gu1ADRVUs1dH3O5gFHDzOWcl9DhnzRSou05diOcUQg2vYFxiLrlCoIaKvDoog5IrEFefYNHj5OF6iEhK4AkQRZUK/lYjkJKPL5tiAATKohxKnAaMIcCwFXpXmfu/e0AMInJQJ764s2D/P1iGXz5nMb5x502Un4WpJBgLFMXkbyH1+PFURdbFXRU7EO6pdicWqohBMDR8lkBBIz22DIAwATEuyqrzmarZC2sAb0Utybj5NPAooYeSY7h4L++u+01TLh/F/WalBjOyj4kRUQgkVGTH/W9lUHIF7y1cfYJFF4yYEJHwABx30RGRriqISLxPBESxSsXk+jl3AX4q+XjPFAPgsGyNHDVOAyoEuPyQQ7yp2QiDU8eBnRhkR+iF31v5/4Qtp5o8uyY/WxLsElNG3H9normsotOq1t2P5MoAaPf3sd3Ta1ghZt5Gj+0GwEdhb6pu+d6CiCMlVE8Br99RQEV4zOm9r6ujxRVPf/Je4ssztOBi3CLJp0KgiopcpgFb044nKiMsuoc3y+sgIu1snYABEEUJujOKsd1WINcjPXo0AK0MujMQgPTTgGcGZqSDlecwjgOzCEUOijIKEluAGLiNtMLiArNrsgCVBGPBooy4/ygPO+XNIdtPRp8FiQJwXLjnDZOSo7fpGrpuIQZhlxIZqZh5RY8tA2CAGOzaxS1HSRTfi7wTQ2DJwMnhpB9fsh3aZ/F/r9Jj8zvXIr48egtoPRY1GMroFRAPgeQ6axpQTTsoHV6RphNVUVBTEqECHgDXjgeAwv5YIQd9UyEPUSeglVon18/18BiG5F0dPXo1AK9UGbSRo4qMxZGMSwhgsxd3WbUBo2M8h5Pvp4wDHx7swH0VgMXLgvE4/OoKaOFTfxfXoR9iaXZn1cB5vM36r8cMtLt8zkoFrIz02M0AOCagsPPkursyehUBJcEIcKhaIfdZaDvs/jIA5xV3XyU/lS4FftpCoIODacDIqCz+AMGiHyiez8aISPsGgCiar4ggKtPo0VV+lOfVWoF3hWGgQ6GJa1/Jq+ytrcEaB+a8UB6Rg/pY8HtKj/9DtcPMJ+C+Yru9T6Z5Eoyd8B029POUxdLszqqB8ziLWeVCBnOgx37pWT9mBoCdkB1ITTosfufqG9JjywAIE1DYeea6F0QcVRHwPGhDxhDgeaCUAgoV2o537bkBsPHciediJb+JQql0KfBThUDCLdQ0IJ/hEF+PFM/paIVFJ+dhXIIFEclwFSfXjwfgnZbvLPMGHxoAorzFWnrvqY1ARp8+hR7dy48qgzZyVHZ3mwZcfSSEALdXZiQ1YmHMNA7MdztqvfCtGqCWVDHUSkEUE/NTNWot0gPmAt9WFUl1fTEATxvNVVXAYbKH9NgyAEra4VlYm+3EdVc5DqUW6q9otJ1R52o7H9FqCV5LBkCjumpFFjWYkpItBNo1mAZUGXS/QYofDEhDO+1xlLMhIp0TuAFXuh6LfZUENCZbBboyjR6de0AIEMlRSWTGacAYAvTMSDoXrpH7ynckclB2CnYkDICqAA5n/emKWsvOryQYP52C64lK4Y27TJmMll6UCCVmwbEAWaDg7b1wxw9NJg+vLNBgt1oM7Og8D6+hx5YB8KTd1809xwMgCy5EHJRaqL9vLTTa/I1ycD6EKg6t9YeWoZcB0KiutfbiRRRqMCUlFQJFVGTN/vNZPJdru7JMQnLvDA9hYkyEiMRreI6TqTxq95bdX1wCpuAT7+g6G9ZxAFaBrgiM9S1rDMCfeRn0ktYKrGlAvDeFABj1nhnpqqL8XCONWXhzRg4aWXm1YMTIe8Bi5itqEkwutpXQigusiTZ2PpQLT0Cus4g0phmA5gL39NirtT9eBBtqyBEijmPoOTioYm48BSkGiugThDeZxyAD8PLSQcd5YgxEDabdXIrUCEqX67mpqYfr1SCRwiUMxRAR6cgaRKT23vsG3YANi3H/VHp0tfhGclTxIk6fBlTnYeMfbAAsL6nDTT4Lcbpl5TEAqgKw8Fl4mkUnmackmFxsn0P/VAX8YNGx81GiwxOQ6ywiDQ7mDUQMwue9trjAPT22DIBhAh5xgo07S0OOEHE+Zhh6Dg76MyXmxlMQUjC7JLsxoYJ7DG4AvDz5e2YEMAaiBhNLr0IgR0Vu04Aqg95orv3j9nm41LjeeDAYigEiUoEE95Zbr+lLSQWIohFdZ2W+r2bue3p0XvuuUgat5KjWDBWnAVsIoM5DMSNxXfosz4s8VsuTeHu1CiCqL3XdadhGHPWKGzUVp5KgZsxxK1mYPidwuNJmq9FlGihodKObAWhxsD67IeI8WqGyacYRCi/lMjXiCE3Xd/6bCtjmDbV5SPE+7r/6EBQCRVRkTQNqOKjt5ssVcajxJ8xGROIzIiCKDK0agTRqvZYefbmWQSM5qsaBZ00DKqzoeykanXmbhcAAqAogTjwN4WjYxjjqTRG/UJNyQuFhR/E2VEeZYWHiRvM/p82+u5T9nBiEGPhVxQXu6bFlAPidnQz32D47IOI88RP/S4XKphmHBB4eCeUyNeJgHPi/1fCLATCqbGse+q0a7+P+32B9CI/XEEijz2oJ5vq8h+DjtoN62+5HHXGotPbORkQqqMST64iAKDK0agTyjsW719CjYwBuLGXQSI6KAVA7dAwB8EREpqqmKo0Dq5NT5KD8n3MyAyBF3h8m8HQQ8+4oi2VbSVSxy3j/+UodOWUBs/BQVMfAP1whtXoAzun02Ctll9xVXeOIiIPCouxcDEqAFzBE2vFGGUMKLqjBtaQXGpIiNRi7qpqOIipym3BcDZOE++oQz5AdeS0i0nIhB40kHe4x7JyCTrR7DT16MwBDctRoAAbTgMW4qBtTGAyRGKSRg+6pqEtemt1lyqoMulpulQSzabQyqUayixgYt5XnUuJyGnFXdJSJ3Zed2Dr5JnGviEH4nYw0LnBPjy0DgCFhJ0XpbrSW44aIg8KyYwMKihIQC+PGo+j3l3IguzuNQkINNqWfvC42JIkaDMVhp/ZS5AMlHHkgTAN+vNbUUVAUiXPWzi12ZEdEcqyEhoj0lTqRFwFReC7Xr0YgPlNoSpEenXMyz8PKoI0c1acB/2MBSYnTgD9fOjadGUkYDJEYROSgYjMSJ6JVAdhdVGtWEkyLVu69/zxcXXNn1dlXFMA73FhobgAuCcQgB6tyR/DNtQZAxCB71iDiiM2X7D/TdiQCyQXw05hzJgovKG0MgGC2NS33slLOE8AmO7tcYLH9xGnAVrpbDmAiSwN2ZDcAS8EDaIhI5B0iIIo8gY3o0WUAWvixWlubMSp9CLCWGWmlJk29TLlcm6GEBqxQg9fwXO41uwsxMEqhJJiGca4ru4e7+T69xoLkOSiFlwl/xlpKWWgYACuZFWKQ15ddU6CgkR5bBsCz5F5SQwkGiDiTkh0Gidia7D+4+CQCGbmFLMOYcyYKjyfAgQH4WIHZFnMQ56SGJK6JnV0uMOfCrkjSk/PgmtSlyOO41pUU1KDBAiJSgQvrEZHIO0RAFE0o0otPI5ABlZShq0iPLgMgL0itwJoGxCOLIcAHyjSgmJE4f40Dc/+EkoTBIvzAYGEA8AB4Dd4V39NIhJIax91e6t1xsCSSWsgQRLZbfvLaRgxypFYANA4sQyED0AAxDg0Qcc4q2XvFvUrk4fLDiwcs2JstKfN4pcdG+dl9I2KukIlaOW+1usBLZRBJSL+tDLpUjl0dLHqPiHRkDSIS1x0BUXabJ7Q6sxGoNwBCL1YrcJwGjCFAbIXGuEWEYgxdIwZZqtUG5SrUfck90SShE0p6Eqyx2XqvOIog6GuRWrC7owC0srKri/SS14oY5MYy4KMcQaTHlgGQq/2GwDJMKIHSoPzCC6AsR+ILlx9ePHjy8AQ4RI+N8rP7RsTcOwsyEQYEw+UGyV1gEow0Df1kQfpVGVTQZyiLYNEdWrshIkUPICIi3WKdgA0Qhf6Da8t943WEQKvPv2xAjx4NAOcSyVHbNOCnByGApgHvszzAb1pYpnHg2+xznRiE8+Wec24YgCsN6ty7L/GCNEloHsAZpYwmt1HJK7WVtln55Zqoix1tjRjkRovHNcQS6bFlAGLjT0QN9p3ssA/klL58gYWg/OzucONhBESPjQHAA9B4rOYQRA22owwGNRd432AaUJN32smHqEVLHSJS8wCGiEgrA0AU3HLNJChkmE6PPhqMKbdW4OU6LBVDADEjqRFK/Igy3IIr9x6Cl6ypAii00rwDRpLXsrhQUtxCuY2OH/dzthhZmPz9uoqUe58tTiHuEEeKGOR+g7b+Sh1iifTYMgA83+nH7634AhgLFi6fiWKykFmkuPYYAZQfkky48TACosfGAOABaDyWkdyjpU8eQ3RDGQySC+xknm0a8KfK5J23KN9n1yRYdJQyIiLxHJGcOCLSfYV34F8NAFFwy7l+DJpCBpQw0qPLAFxRkHwiOWpj8v25QQggZiS8G7wA8SO64X68wpV7Y9Jja6oAXnV4yu6ryEbMALR4caWD+VoJzUC7O2zA1QHFFwcKbC5wR48tAxA9BsXTahRiR9biVR7iUGnTxaiw8Fl0osd2htxPWVKQeN/r4tfU9t2DBShE/QzaYTUNqFBHOYrZ7MinDWL1iIgUPZczSrNObATykGbvTHbklndorcAiTI0hwFJlRrreEJEog0Y+AdXzhXPQVwH0Hbg3dEWFWuf9OE8WM4uOhUwMzGLFEDi81tGCDnRvbStFMfguUBS5xxwoMDtvT48tA/AjZdqQXU7xtBBx2JF5Dcp6ixFo/Ffm/rPIMSq4+wBuih4bAwD4BklBcgFWFy/4+7YDT4waOy9Kz+eonVnTgEbXNSmDqfPRMRAcFh0j4AbqnuLd3GrXr25JFAkFj54LRgyDwvWrEchDmqNr6NExAE7CeuuAHJX39vbgDw1CAJ8G/FpphPpLK4NqHJh7g6ETOSj3vK8CvLl4YO4NfbVCrfN+nOdoW0HPEUNQHPGNiLpxx2qZ8511Eff02DIAwgRsram7686rxhoWulqHWajnWEvu9ZUoU/TYMgDa/ckF+AhuowZTB6LKdHEaUMk9JekiAcqwRXl7JdSIhCjq2jtQewZW68yEGoFQSFUQNqZHP1gbrgQZ5iHAOWuYkS4M48B4ARibRg7q5xerAOqoVCL1RZZPaUlQx1Ncsft4Rck8s2g0W89CRAGYYPOusrfXHn4U2zr4Sk2bo6fHlgFwTMBP1FBBc/kg4uDuWwlvsuurdZiFym5HjPuxQpQpemwZgKev+kcLAcDfo/QoajAPZ54xb4RrwfWN04Ci6+bz+Fx2eJ4DIhLn56Sgt5TZhLtqP70IUdS1J0AUR/P9eAUZIfGIQnoFYUiPjgEgBLDdP5CjquGKGYwWAjy+hhmJ99Y48MesHfoPKzmogFBjFQAjzu8YUzwqvhclQSmdYlQwNHUWwHfKxiLbI8koQeVZ5COdC7y8xgAIEENKExFxvPHHx11F1a1EHYktxfzs/Lj+MgB3XPIrZfd/vPYEsJup915exLYKQXYgkIOu1BHnHWVKL0JmTfcAOj6EAogiD0OVA2Hynz+FHn2aAYiko824LFeDFZmReL84Dqykp2YhvAqwp1YBPITycWTdT91bGT6hMuEVkc1nV2enFJQ0CsBuBD32kb1vLLHwOyuiDru2Mso9PbYMAMoshUMhIiKONf4w7jpRVp7La5WoI7HF4gZUE5cX118G4NeuG9vuj/J/5sq/qdRg3nv/eHWBee84DShiUDH03lBowq0qMXGV2ZGFiOR9+u+tiEj8rsSgAFFuL1BkPs9/n10XRodBop4e3UBKJ/cM70LkqM7U4wNYPKeGAJNz4RzVCg02Ae+nKscTP/G3ZgBEC8a94j4LU4D7idegcWTdT91bVSduL38T3o3c9TyzTuNN5wg4M8SnDRQ00mPLAAggQ80wQ0Sc3bUhZWfp9FNjkboM2dFRbA4ZAHY+jAA5AAyBqMH4PO9JWK7jwHEaUEkvjd02mLDVOg8/GxFpT2DTaYAoOwqMuZiOlCtYS4++Uo3QrGnAPgRQGVSekcaB1X4tclDF/8MqwKolTLmPLytgJUqCLpXyrcaTZXS5NgfQdJx+FIAdip2QzD4GgL+lCDalt/pIBQWN9NgyAALIUDNMRMS50shAvCGFxNwt1rf/pTrtxk6He8uuj3LLALDzwQlADgBDIGowkn8sdrnAwvHTNKBGjp3I0/MAJO+8h/+Tdo0REcld81tKdv9+8wLUnCRAFIwH18f7UCUQmnBPj+4G4GgdCFIrMAbgVcbWe/sgBGA3xuiIGckUtYwDq/1a5KCK/2MVAE+ECgT3kRyI8Q+UJChGQuCj1xecAc6TaxuxSGex6MRkVQQFHdJjuwFomIA+BhwRcTxmFsDIasUKFH8ei1k9/nL7OdT0gyFg8Qt3XxTZzQX2vEWcBlQZTDtr827iPPxaD6BBgx/qAFEO1UrCzoDC09OjGxx66ZKcRo46axpQoYRASriHIgZp5KA+C6E5CK5fo8fs6mIMVhIUped7aOHK4ZJodYITDA6LFAVgYRKjwg7krvCtlRjEGk0mLqaSdpEeWwZAmIDvKWPAEREHhdHuazDYBvf1eVuwGvRRj//Dxe3HAKjphxwAi1/UYKLIlguMInEOcRqQv+ucfUmICexU7LgOmnmnXb8QkfB8nLXo4QEgig1ElUoCu7OzIt++hh7d4dA/VZqHPlxbgTEAjAMTUsUQQHMGYka63kBKfBxYxCAiB9UshEaYuX6NHhMCGWNwQQz2asyT9j1wvddaz4UnF53g5Je8D2A9YpDoqq6lxz5YdzfHBLzElLJHxBGZRiwl8hi7G4uV1xDTCu8fD0CsuSIBETUYiT8pv2PjX22fq/h+WAbbXQlImmLvLDP3jrjTz0Ao4RcBUZQobANS+2pSM9KjywC44l3QdeCtTJkGHDIjKW4fEIOIHLTMQmAA8AC4T5ptIOw4VJJ7SoJ66fOCgOK0PAiDdI8EC/6ina+y3QkDcGTP1ZUYxGml3VXt6bFlAHz3/ZApHkrZI+JYwm3yuw/PeCkRb4HdjYYWXkNmm978D73aMfZx/4lzRQLSqMH+rio/C53djs8VTkEsg5EAe40RkNxr4QtKagnNQ/dUxB0UsUdE4nUREEWJQh5XRt+TmkN6dBkAU7xAjqoDdJ4YAhB2aZjoTYVkVD0GIgZR7wLxOspuBmDiAVAF0GwDIRA5EAypkqDE+bUTcRJOWGdhCYMI+Rxn4ect+TmarvzbqwusceC1BkBgFgcrJj1KSwKPBShIb0P/nfyuXd8m9Izt5xqreW0AAB2dSURBVMaq6N7b/646sceh/n2VrDjkAguiCyPQUHEPVxSeYdIxsuO6yx4RcRoOwb4OEGUlkIUs1fblIT16MwAqg6oVeKNpQDEjqU+iJwZpsxAvr4AoXD85AIygdT0WjMSYBNV9bzMAq9WAazjLPQI3ShBqYABYoCIGYae80lpc76rjwL0BcLf6gUoWIkQcEngsQEF6s4hRzIoQPHmM2j4ZbNFjf9R6+/+4Tuxx+BDPt2vJir/lAvO37XaXfKui4mIE+Dw13ggWm/N3Q1YQcSbXdF1AxBE5qIaWBIjiOAl3Vb5AXi8AT9GjRwOgMqhagTUNqNIhHoAPQXkvhJiR1Ccham/ex8FAn7D7zOMYAAdE+UvLAeAhEQJhDB2I9auVPIT4ngqHk5A8ZMZFfAgazuJz+Sy+79Fa1/S0sNvtGbjD6vATtXRrElo1pUeh2QVfZOw+V5jyv6Bg2gt+CwMh2C3182tKj2SXevbZ8YQm3FzgB+01GgQ6v2TdtdilRA6LHefhTwu8f7tqks1nIJYHgCgRsai9x/ZBNWBoAJYGrcBtGvAlU0MAKb8SlLUUWolB2ixErALw3iS6CIEwBFRAlAQV6pLCL14jbwXD6Ne1qwKwxLwESS8RgxADk4kWKGikx5YBYEHh0gu2S22zxJrs3OyCuPYsSpT/9oJp/04r73k9W/TY3s//R2VK7zuW7BLgp4NyOJqwXOBPXv4XFiIwCCRUXAwPeQnOV0rE+bYmnoaIgwGoiDjnPlnc8I8OAFG4dg7yBbwHRgSFjdWAaACsSzCQo7ZpwMdqCMCue2mZBnTlv9funcaBxT/AYyotsnPHKgDvTfKTEAhD6AxEngSlqsHne/j1jBkQ3sv7FH7OzlvszJy32rPNAMQW3UagGemxZQD21502dp8JhRelZ0GyC6Kwiu9RYnYpfooeW/X9WM/mEDUYxkTeg7nAk8fiNKC8gPPK4lcmvo3DrszwABoijoyYOgG9H+B5A2Oxlh7dDYAamyI5KufZpgEvmDINuL0aV1VPBH/eyEGX1lQBOARiQg4EI6AkKPfPodH98/aX+3WWGZP9g1mHaORlaEQMws7EwhQoaKTHlgH4qdI1p4YTR+/9eEksfdp2dXYmOtRQWP5mNBglZsfmp+ixVd9H6QXvdZ81ETk1GMZE3gMKgEGJ04Dq9oMcg3iZ8xQstrMXPTJAxPGsu4Ni/kQhB8WIoSDqBMSAiAvxNQafdad5R5EeXQaAHZv7FclROc86DRhCAIUnfL6aijQObPDnhjLk5KAyRCrlUQUgCeiQ439mORCan5QEJTyipOfYiY+XfMAX7H2FhsxnyZAJjsxzN484M1CE4or02M0ALNXdhEW2o+Dmbytw3uKzR+kNZaco9/llHFdU2epft/8BtAkAZyG3EDWY5vrVQy8a6zYN2MhBeR9eI1jsITtuj4hzesjoH6qAGFERepbkniilMSTtG5CjalBo+jTg4dparR04Nlo1ctDlNVUArltNO0qEKgmKMXDuwbcPJjPj/MG08mbkUBQxyBUFCKSnx5YB8Caahyp5BllwIeJoRp6dF6UHF/9oaVPFPadD76OFKtv713+n/PxdU2iRW4gaTHP93kP/hBmBOA0IKi5JQQwHn8HOKFjsHzV23Ceq+457jwEQKKb67d9QJhfxHNSA40Ao3ghECPSqkjOI9Oii2haFuVqBBRoybRqQ3RdjwU6vHbjxKf5sJQfl774KwHWraYf7R/yvJCjGAO9JCEQO1vqouf66dxgnlF3MT3h3Yn7yz37McwBr6bGXqnvfhmAODRBx1F/vWX5n/GGHFy+elF702G1q72oLAYSsK8BNDSA1oIwLBtOAkRyUfAG/nzOYh1+qtfjoAUhpvf9gf134MiyeJNy5CXp08Qw2ctQ2yTecBuyZkXSfWjvy3o4cdLmW8dRjQVsx1yx0YiVB2eGYB+C+KhEaadr21kGsQzMrOyIGUQjU02PLAPD4j5eBFwOsCIg4Dpfl9Fpi/GGHxy1lYX6kKL3osWUAAOogBGBhYzBEDaYBJHXBqXSoaUDN+H/myr+yfIHTg32z4BJ8uvTTv98RcUpiTU08Is0AfESAGCTZUDAUm/+hICg9FZCeHh0DoN6ISI6qMV5N9LVpwCEzku4T5+Ftv0crOagqKM6x+InaY0FbsRu9b5vha0nQv3fm4cl99QTgtyynomu+2bALP2nJSxKbNB9xXVyfKNK5FmdlfsJBQdcagB0Bm3/PABFndylP4ZKjsPyt1l0WqiHJTowAi5QFKwPgQzLXVI49ubbswkt1UGe1dhlqGjCSg+IpsAsqMWjz8B0iTjMAhwdMuBHpWAZGZcBpO+RaAxDJUZdLlWHnIATomZEElaZORychPa2SgvRVAO3cK4VUBYOpa+Un95BeCEIgciAKgdwAeMlT8wfDuYbTgvL7d9tAQZfWGADHBPSWYDyAiIhzUylP4ZL7xODTFT+A3Yh2XYwAi5QFKwOAF4CBEMeeqMGoDtBcIxdYrauaBiQUYKcWwQgMvBb7FzxAwgwh4rzWPIDPVlBMNTWhGALE0HAOOzjKKSKUcyexcE+P7q3Lbytl0Huqe47CGq/gC98/CAF6ZqS3G1SaJ/QIUzAAIge9rGD0qUIgYhLOixCIHAgGU0lQfmJU6YUg7icHIkoy7pMm/wgnlLtB6TEAhD9V+Sf3iHMVKCiGa5SSkpKSkpKSMlv+4A/+YKzjy1/+croOKSmLJFHp0wCkpCyIPPzww2OO3gDo8bxDKSkpKSkpi+D+ZxiQkpKSkpIyrzH/zTffbMe0+H9aHiA+P+9gSsoCuPvHEhZMMwynirGYZsS4Do5Y+vzrv/7rer783pdFZRB746n303votXr+aIuUgHXuOv94P1Lm0ADExRkX+7ReAD13nvMCvQIvynrgemcZ+83eh2hEo/Hcat99vwHMjcsfd7DnsivFHS++X5YRt6aR20jJo6c0yzjOahw7FgOSkp2EKd9lpT9e30s0CBu9Z66DlJSUlJSUlJSUlJSUlJSU0SZyF3ndKSkLKtmHkJKSBiAlJSVd4bzu0Tx3Jq7XhbhRk0qqyuJ5APPkHcTOyb4Ve1aD1Qlt157VA993/k17Xnx8NKOr8Nk2kKTyz7fyr7cTLsKswnrXd1K8hF5Z14MQ65+73rDQtJmDzbQQZ5vxqeOqbmZBxh1uPeO92T78eTcCG7Von/Qpwuiu9ye7nrHYzEWkATj1F2e/AWy0YKOyxtdPm094LpOtJ1onnus6nBUCrPcaPOz+np4UAzDLWvXPPdY4nwvc6Hw285ytOIrbK4NCKh39cM6p4p6ut2iP9fmjLTZWP9ebkS60HyOeZgB6t34e4nTlNabhCEzzhmIupH9Nr9xb9f5IoeNutZmkXbxvW9l9jzqw2bC13wC37EU/Gw+gf/2JtJh81jTAi2kj0xHIYyMEpH5+fBHj/+jJHWvS6mTes2OZ918vfxWvf9bz4rrqPeITsgEcK5iHdqY+vlkvrt8oB3CqZ1ifzRexqAAisxR6oxxA/P9GicCTXWvfKMGo8FMh2int7U6LlY8Fsqov7U27YP0en7NZzMFTBQJr3nEa+t6JaS7ptP9vRqE3s5spaXWi73cM2dYrS2+U6FxPr07p9RNj0WOJQda7ST0mXjQMm2n2ySaeE5/D2azC9/9PJqmNjUuuspSUlJSUlJSUlJSUrRbHTINFzjg9JWW0GCWdaXXtTHCkpCzw/HEagJSUUc5dp6SkzLEBmKboJ3PYJCUl5SR7Aan8KSmjxaKPmktyxJSUlOOP8JKSMtoiU6xqVb/sssvsiK3s67Ww98+b9vpZ77HRe49OFvBmPwQTRztHU8Y9Z70mjoH2HsPJBqx4NmCk0wA55oHstMcwmDYJOWu6bxYKVD9Yc6yYjyknGc6rV9x+OGcaiMWs94zgENMAI06lHSAORh0vcNQ4aNXf01NVAaYN+8zyAOOw0GiTU6enElrTZnZvHu9ft95z+/+d8rB1xxOFpW8Syj6C+dkURonAPJrrUt/xUMjeK5gFTniyQR9SUlJO4G7ShwCp/Ckpo6wipKSkpKSkpKSkjJIhNyUlJQ1ASkpKGoCUlJQ0ACkpKTmlmZKNSqNjbkYaJQPPaF77S+a9n2Rae/HoWdL1nTRlfa4KeaytyouCWbjIBiD7SrYAM+zoOA3/bDRPMMtDmPeFMYtS7UTvUD3T8UY79maGr+IkYf/cWWSicRJxXqYNp3kAmxmmOlZv4ZQGEZ1FoT0LqGSe6MX6MeReMdabUT9Z19+Pgm/GMOWOnjwCo60MKNHP1c8i4ezn5I9l3n4eXfTN8gueyt+/duhZI8T9eHD//FnjxidkB+9nuzea8+9n2jeTod5KybhpXsbxeJ/RKUonvhEj7rGCnjyb+fdTIZQZLTre37SF91zKTMfq0vWu7slC/ukX3rT/Kyadt0XahxT997bZ610khT7WHf1YPYaTmshbL8scn7MeJNhGkGM9clAyD538Bb1IO/AshTxly2wnygDMcvumxfiJOry4aEApKSkpc+EBKLTbbLg0Fx7ANMTb9RJgJytZlZLy3RApf96J50ATljJaiGSxqgWpMAtsAHLXX1zlj8myzBMsqAHIL37xXOS+TyA9gQXfCfJOjBaqItAru/7OtZAGIGW0GFlyuf193TzvUIYAKQvSGBSVf64bYVIyCZjScgCjGSWzzAFkCJCyQHXyWb+npAHIPoItrOBnn332AHAiuvixN17Piay6CgOUE9Bgi95T66VnSc6W4wUMAU71EKJHtolTgLOAR/oZ/1OJ+nozMk35ZQA08Sgljwqv+xSNwzQjICXX/YxALaeSARB/5XPZoCJoSxqALWIAIuTU8fJgIoRVv/PFQatTIYmmc5Uh6GP8fqqz/3tajoD3ivcgeo/xuk+lJCLn8lyH3PTdZnI0qwhbygPQ8Wx65Kc9L75nNK69N3EqeUvr4RMea8/EVvMCM4mYckKALXvAi7wzo8XsKss7sZieRgwR8o6kpKSkpKSkpKSkjJIcdLTp3oV5If4YfRf4N7IXIQ3AaN6TiouOSbCwDXVpAHIRqEFpkddBdtSmLHQIsOgGYKGuPWcINm8ATvR9UiweOx43okaLr3k2LMd4APH9YpehHp/3PoPvBgdnuv1JD/6sx4WjUvdGQH/3ih+7COPMhV6r//WdijEEiLMb+uw4ozBP7F2jjptjIRruekt/rFx7o6QHP2F0Yr0ixqGpafThfYdgbzjiVGFsIFInoRQ94vrHxxaVvOWUUf5s/T3xXZUnOjvesyNHJe9Hf+MRR41nXcd6LcTTiDz0d5xmnEcPYKNrO2WuO1t/j1/+41gmCdejHf9uhgAbfWY/DTgLZnwa/Fh8/mYW+Mn2AjRefDwwNPpp0o1CHHlCJ80D7i86PYHRXJfkZiX6phmkaCAiBsG0MePcPLZo0m0WjnxWHUandGfdZkd+e9CQHkhlM+xC0X2P4CIRfXi0RUBTZ13zenoU78MsD+iEuvJ94iaWV57tl3EsO3/cIU6Gt7AR8s+iKn+v9NNgwbWIVZ6b5QFEJe8XdzQKW23nn1aJmLa++lzJeu8xFyO+6/1vGvRWT0x6IgzBRrvWrPh1XmCx4zX0xmC9nb9HBVbMvVFychGwAGYhQGVsMZofrPx5i0+LMtsRgEHHzwb9d1Z2PkPAlJRTF/Zbx1T4784Q1OdulIXfijt+7tgpiyTjKQo9+LszAOMZrxltZZi6aS3Ffe9C35SW3amjxWm6GZ2q3VYpKSknLlE2mqMEYEpKSnoAKSkpaQBSUlJGp+rYbUpKShqAlJSU0SmAvJMGICVlQY1AKn9KShqAUSYRU0bzkOHue5+ndUDNAqaYNt0UgQvia/v/b7Wd9Nme81bNIawH8nEqUZyPjkMr9DRK92NZ/xHhKLZBR6iy+LpTDrbsuU4uzVL2aTvoVh20eC494lvx+ntlmDYZOU8NURvNLWzU/ruRUm928nQ0z9Tgi4znnlNmKSmJtJQGICVlkb2gvBMpKaPFTLimAUhJSUlJSUlJcsiU/P5TRskMnHLsZCF5J9IApCzo7p/ffy6CXAD5/afkAji5i0PdcfGY1QkaOR/641i77vL7/4NTnx045eSEACfSPewZfSLDVN8A1ffLx1bj3iAkseyx41SOEq9ydEoyxJyM+P9kxojRCETl32jmoD9yBR3bhOncegC6IC3qyDm/nnt0sm/ERhTNm3GBp1GmbYU4UUbghJNcLkAL+UYt5Sc9SXg8udGOVfn1+KkQPx7LFzGPw1LHo/V52jjuZu7Peqy9o+8yXfq0icBny5AkQxpZhDe6r8eD2PeEY+j1BmOeYvRFLdlw3Yvmys/yeE5p1uPeZY67bJz71v/7n8cDAedkKUxP+3Q83KeN8BAWZXpxkacftww3Yu8y90Zg1vP1M2Z1hXyyHj10fG7MGseFor9PpsWMWeseGKM3iPOKIvxcO84WGf+gZ0fOTMYoYcQXLYbfCh1rvUHvSUD7smX//81k4rMuP8oSzVZcBM/VAGzVhObxGNvuPcbUipTRVkxoPRdFUHiXdzIlZc66zU6EAUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUkZPQvQhdi6qU6wfqgjTu/FTq/4HtkBlpIy2nrtnr0Cx4GOON4ZnzNrjn49A5IGIiVlwQZKoodxKk5JxZHPOPY5a749joXG0dH81lNStpCBijPfx8OIRLCTaFD6cdMcE01JGS1WniXDn5SUlJSUlJSUlJSUUbIDp6SkpAFISUlJA5CSkpIGICUl5dSkB8+Gp5SU0alFPjJ6DhwEPfHkRhTdaQBSRid6ViEOLU2bKYhtx/PUcDONYmu9a3s2HYaz3q+nRztekOEpKTMppNZT7H4aMS7SWf/fyoqu+Yl+0nK9HTjONBwPj+J4eRmn6tqbRj8e73u85z1FWCrvJseHI5noNGbeflho0Vpme0U/0R7WtO/xeBqMlNF897lr0WxGoeeJMWYWseSsnWYaw/Cs55/Ie3SsCp0GICVlE2FND7KylQhN0wAsoAsf3b9pCEF9LJ53cOP4ch55AKM3d6weXfSAZr12q4xLR6+uz9VMQ8qa9vxpXuEJzTFMc+HXgwDbCrzvKd9dA9A//1gWa//cqAzzMjId9SN1ZQ6y8dPi/rxTx88AzFuVYauFgKNFTmBOc99muW0RPSiNwLNT2P650+5j3tuUlDkNIfrnpgFISUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSRktJq1ZT8gAIvAsuOpI0pl3MGXLK8A0xpLNvm60gDj383TdPSvuZtZAfF5q0BwbhVnElluVfvt44dzP08Kf9T1Oo82OR2rJgnkGixYCjDaBbT8P9yUyOY8WmL8xGrskSE1ZOEOfu/par6fnKtwMrXtKSkpKSkpKSkqy5W4yVoz5hK2UW4ghRF9N2MxzpiWVFyH3tBAKsAj0yFqo0/oIRqHU1seRfZI1kmHOQ4x5rAYwqwxzqPy9AmzGWCSn+mhuegtm/Z0b4Jxe6HoZ5bgL9lnWWR13aQRSRluAFj16f7PWbfQAYzVBx8033zy+7LLL7OB3PZ53OCUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJWWrS4/HznEsrx3NGVNwrojR4hIbzCL1mEZ2kNxto7mkCd+IyktGcl6IW3pK8GNhMJpb4ppZir2ZBbIoHoCeP28KEL/jnr9QjDXzrgA9c1XP66gNM7eNlIXaAFJSUlJSUlJiCBEJHnUQIvThgo5jeX7e4ZRTXgG0qHt21JhU6eOo/nXT3NBkR00ZbUGW7J4SfL3/zfUNGR1DsigagYxBU0ZbsHoyK8E663+RLnzWkXc4JSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJWU0P9wWozlnfh6txw48Chjnm8UjT9zylHnUgfUem3t6cJEc9IotJp/NEiKMtiiJyayfi8CSHOnhp1FkswYik3AagDm6+EgDzaGLFz1XpM+WcdCCGM0JHfR6Pzd6/rwpwSwDsN7/540NeWG8Wyl13P2120fl16GFEI1BytZe/D0PozaCnstx2v9HC0plNzcipY6EnfF/HGeffbYd+nvhEiUpo0Uh+Fwo5e8VfdpjKP7kTzumGYGUlEUg+lwo0Y4fHpIRWPP/SPMd6b6jSxkfi8/tKcKjaymvZKvG0jr/rXodzyaG1s9IDx9/6vH++THnNO3xE3kdx+sz+/V/vJ9/PGXqTr8ZIxGNwixrutlYMVYitrLCaLHHa55nAzAvyj+r2nU8EoubLauPtmICss8JTEsmzbrBMak4rbdgKyvOtC90YUpLGUocU1VhS1chlBfo3flZ7pWeJ69jltXtjclW9QTmtWyY0jY59U5slESMfRSbff6WzBnMiulnPV9GQR5AX43YqgYgHqkqKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpo2MhDl2Ea+wJUiOYaUQ87v/OVZIymnfiyEXEcR9NgSnPFZGyUAKc9SIYgM3gr8+rATgWL0aY9qNFo9BeZAOwCG6uSBr6UGAWPfaihXq9J6j7NW/kHqnxU25MxrmLx3ITefzmfZfv2XrisVE+aO49oEUJAVKme0R5J0aZBEwPICVllGXAlNkupFzlPofQu5KznidDG3MO+n/e4cVaS6fUd666d341KcfqOfYGcF43kll5ko3IYeNGMK2/JDfflC3XQ7Ge5zKNJbp/bq8sW8kDignDaQrfJxVz5aQsbMNY3N1iKDStLJt3N2VLLP5Z8f2s+L8/ppWYUgFSvuvy75/4v8bPvO2/G9/5uq+Nr73oE+PXvvT+8UUveO/4xTvfNP7+My7NBZiSMs/yt4/cOf7me14/fubK88cfevU54/f94Nnjd5y3f3zV2bvGP7z/+9IApKTMszz0oz80/pmLzhnfeO6/HF/14n3jy164e3zRvzxr/LK9O8cHn78tDUBKyjzLfz/+v8fv/4f/MD7/W18dL//CM+OdD3xmfOZtD4y/95p3jL/n1VemAUhJmWf5L37jX493fPFfj7/3Z39u/LwP3js+46a3jrdf8xPj06547fh7L/uRNAApKfMsj/zzN8bP/+Prxru/fNF410MvHj//3pXx9lsPjk97457x8374+WkAUlLmWcb/75Pjf/ifXjP+y393wfjfvftfjL98+Y7xwz902vieC0bjGw6P0gCkpMyzfPuL546/9ehLx7/6jr3jx6/cOVD+Hzl4WhqAlJR5lu/8hz8f//6//5PxL3/ta+OHHn98fM9HPjK+7e67xzfceuv4imuuSQOQkjLP8iv/9jfGn/z5p8Z33X+/Kf0Pv+514x+49NLxeT/4g+Plc85JA5CSMs/yo+9/evyC139x/KLXPTT+F6+8bbz7wlvHO8/56fH2F14+Pn3fRWkAUlLmWX76hp8e//irLh3/wIU/MD7y0peOD7/wheMD+/aNd+3cOd5+5plpAFJS5lkuPOdl43NevDo+Z3l5/OIDB8aHvv/7x8t79oz3nnXW+Pu2b08DkJIyz/J//uP/Mf7nv/ur8d/+xR+Nf+sbvzB+8rMPj2975/Xjy3/s1eNzz1lJA5CSMs/yv569bfzfTI6n9505fmD394xv+77vGV+7dMb4om2njZdPf14agJSUeZbxf3vd+J+/dOn4n37u3PE/3Lt3/Bfv2DX+49ftGH/l0t3jh889kAYgJWW0IKQYAqW47LLLxmeffTbKnwYgJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJeXEy/8PMo8iKWGMSeoAAAAASUVORK5CYII="};
const equipmentSlots=[...kit.pieces,'right','left'];
const emptyGear=()=>({helmet:'',chestplate:'',leggings:'',boots:'',right:'',left:'',rightGrip:{},leftGrip:{},dye:'#a06540',enchanted:false,trim:'',inlay:'diamond',cape:true});
let gear=people.map(emptyGear),draftGear=null,gearSlot=0,kitPixels,kitImage;
const hasGear=outfit=>equipmentSlots.some(k=>outfit[k]);
const kitReady=picture('data:image/png;base64,'+kit.atlas).then(im=>{kitImage=im;kitPixels=pixels(im)});
async function unpackSetDepth(encoded){
 const data=new Uint16Array(await unpack(bytes(encoded),0));
 if(data.length!==1920*1080)throw Error('Bad room depth');
 for(let i=0;i<data.length;i+=1920)for(let j=i+1;j<i+1920;j++)data[j]+=data[j-1];
 return data
}
function shadeAt(player,x,y){
 const n=player.aw,ox=Math.floor((x+.5)*n/64),oy=Math.floor((y+.5)*n/64),i=4*(ox+oy*n);
 return player.atlas.subarray(i,i+3)
}
function kitPixel(name,x,y){
 const [u,v]=kit.offsets[name],k=4*(u+x+256*(v+y));
 return kitPixels[k+3]<100?null:[kitPixels[k],kitPixels[k+1],kitPixels[k+2]]
}
function armorTex(tier,legs,x,y,dye,pattern,inlay){
 const skin=legs?'humanoid_leggings_':'humanoid_';
 const base=kitPixel(skin+tier,x,y);
 if(base&&pattern){
  const pixel=kitPixel('trim_'+skin+pattern,x,y);
  if(pixel){
   const palette='swatch_'+inlay+(tier===inlay&&kit.offsets['swatch_'+inlay+'_darker']?'_darker':'');
   for(let n=0;n<8;n++){
    const original=kitPixel('swatch_trim_palette',n,0);
    if(original&&original.every((c,i)=>c===pixel[i]))return kitPixel(palette,n,0)
   }
  }
 }
 if(tier!=='leather')return base;
 const detail=kitPixel(skin+'leather_overlay',x,y);
 if(!base||detail)return detail;
 return base.map((c,i)=>Math.round(c*dye[i]/255))
}
// A placement override belongs to this scene and pose, not to every
// subsequent pose where the same player may have a different arm angle.
function gripKey(slot=gearSlot){
 return sceneIndex+'/'+(now===layouts.couple?'pair':'group')+'/'+now.players.find(p=>p.slot===slot).spot
}
const defaultGrip=[0,0,0,0,0,0];
function gripAt(eq,hand,slot=gearSlot){return eq[hand+'Grip'][gripKey(slot)]||defaultGrip}
function rotateXYZ(x,y,z){
 const d=Math.PI/180,cx=Math.cos(x*d),sx=Math.sin(x*d),cy=Math.cos(y*d),sy=Math.sin(y*d),cz=Math.cos(z*d),sz=Math.sin(z*d);
 return (a,b,c)=>{
  const h=cz*a-sz*b,k=sz*a+cz*b,l=cy*c-sy*h;
  return [cy*h+sy*c,cx*k-sx*l,sx*k+cx*l]
 }
}
function handPoint(name,left,grip){
 const [t,r,scale]=kit.held[name][+left],sign=left?-1:1;
 // Java ItemTransform reflects X translation and the Y and Z angles
 // for the left hand, including when the pack specifies a left transform.
 const model=rotateXYZ(r[0],r[1]*sign,r[2]*sign);
 const [side,forward,along,pitch,yaw,roll]=grip;
 const adjust=rotateXYZ(-pitch,-roll,yaw);
 // ItemInHandLayer translates by (+/-1,2,-10) after -90 X, 180 Y.
 // The exported frame is centered on the arm, 4 px below the shoulder.
 // Its X already includes Java's half-pixel correction for Slim.
 return (x,y,z)=>{
  const [a,b,c]=model((x-8)*scale[0],(y-8)*scale[1],(z-8)*scale[2]);
  const [i,j,k]=adjust(-a-t[0]*sign,-b-t[1],c+t[2]);
  return [i+side,j-2-forward,k-6+along]
 }
}
// Freeze the two Java glint textures at a fixed phase so PNG and preview agree.
function glintPixel(col,u,v,offset){
 const idx=4*(offset+(Math.floor(u)&127)+256*(256+(Math.floor(v)&127)));
 let out=0xff000000;
 for(let k=0;k<3;k++){
  const src=kitPixels[idx+k];
  out|=Math.min(255,((col>>>(k*8))&255)+Math.round(src*src/255))<<(k*8)
 }
 return out
}
function gearMesh(player,outfit,arm){
 const cape=outfit.cape&&people[player.slot].skin?.cape;
 const key=arm+!!now.rig.wings+JSON.stringify(outfit);
 if(player.gearCache?.key===key&&player.gearCache.cape===cape)return player.gearCache;
 const frames=now.rig.frames[player.spot],lens=now.rig.focal,verts=[],tris=[],colors=[],glint=[];
 const dye=outfit.dye.slice(1).match(/../g).map(h=>parseInt(h,16));
 const project=(ref,x,y,z)=>{
  const [o,a,b,c]=ref;
  const d=o[2]+a[2]*x+b[2]*y+c[2]*z,f=lens/d;
  return [1920+(o[0]+a[0]*x+b[0]*y+c[0]*z)*f,1080+(o[1]+a[1]*x+b[1]*y+c[1]*z)*f,(d-now.zMin)*now.zFactor]
 };
 function face(points,pixel,light,brightness,tx,ty,item=false,eligible=true){
  let at=verts.length/5;
  for(let j=0;j<4;j++){
   const v=points[j];
   let u=0,w=0;
   if(outfit.enchanted&&eligible){
    const x=(tx+(j===1||j===2?1:0))*(item?4:.32),y=(ty+(j>=2?1:0))*(item?4:.64);
    u=x*.98480775-y*.17364818;w=x*.17364818+y*.98480775
   }
   verts.push(v[0],v[1],v[2],u,w)
  }
  tris.push(at,at+1,at+2,at,at+2,at+3);
  if(outfit.enchanted){const layer=eligible?(item?128:0):255;glint.push(layer,layer)}
  let rgba=0xff000000;
  for(let k=0;k<3;k++){
   const channel=tone[(pixel[k]<<8)+light[k]]*brightness;
   rgba|=Math.min(255,Math.round(channel))<<(k*8)
  }
  colors.push(rgba,rgba)
 }
 // Each armor texel is a quad on an inflated cuboid. The inner and outer
 // sheets use different offsets so boots sit outside leggings at the ankle.
 function armor(part,slot,ref,uv,lightUV,w,d,h,inflate,mirror=false){
  const tier=outfit[slot];if(!tier)return;
  const slim=part==='arm'&&arm==='slim';
  const X=(slim?1.5:w/2)+inflate,Y=d/2+inflate,Z=h/2+inflate;
  function panel(a,b,c,cols,rows,du,dv,index){
   const rx=slim&&[0,1,4,5].includes(index)?3:cols;
   const u0=lightUV[0]+(slim?[d,d*2+3,0,d+3,d,d+3][index]:du);
   const at=(i,j)=>{
    const p=a.map((v,k)=>v+(b[k]-v)*i/cols+(c[k]-v)*j/rows);
    return project(ref,mirror?-p[0]:p[0],p[1],p[2])
   };
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const tex=armorTex(tier,slot==='leggings',uv[0]+du+i,uv[1]+dv+j,dye,outfit.trim,outfit.inlay);
    if(!tex)continue;
    const ij=mirror&&(index===0||index===1||index>3)?cols-i-1:i;
    const tx=mirror&&(index===2||index===3)?lightUV[0]+(index===2?d+(slim?3:w):0)+cols-i-1:u0+Math.floor((ij+.5)*rx/cols);
    const lit=shadeAt(player,tx,lightUV[1]+dv+j);
    face([at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)],tex,lit,1.035,uv[0]+du+i,uv[1]+dv+j)
   }
  }
  panel([-X,-Y,Z],[X,-Y,Z],[-X,-Y,-Z],w,h,d,d,0);
  panel([X,Y,Z],[-X,Y,Z],[X,Y,-Z],w,h,2*d+w,d,1);
  panel([-X,Y,Z],[-X,-Y,Z],[-X,Y,-Z],d,h,0,d,2);
  panel([X,-Y,Z],[X,Y,Z],[X,-Y,-Z],d,h,d+w,d,3);
  panel([-X,Y,Z],[X,Y,Z],[-X,-Y,Z],w,d,d,0,4);
  panel([-X,-Y,-Z],[X,-Y,-Z],[-X,Y,-Z],w,d,d+w,0,5)
 }
 // The Java elytra is an attachment, so it follows slot edits and shares
 // the same depth buffer with skins, armor and the race gates.
 // Java's cape hangs from the back of the torso. Wings use the
 // equipped cape's elytra pixels in flight, on the same hinged mesh.
 const cloth=now.rig.wings||(cape&&kit.cape.map(q=>q.map(([x,y,z,u,v])=>[-x,2.43-z+y*.32+(outfit.chestplate?1:0),6-y*.948,u*64,v*32])));
 if(cloth){
  const light=shadeAt(player,22,23);
  for(const q of cloth){
   const [o,a,,b]=q;
   const width=Math.round(Math.hypot(a[3]-o[3],a[4]-o[4]));
   const height=Math.round(Math.hypot(b[3]-o[3],b[4]-o[4]));
   if(!width||!height)continue;
   const at=(i,j,k)=>o[k]+(a[k]-o[k])*i/width+(b[k]-o[k])*j/height;
   const point=(i,j)=>project(frames.Body,at(i,j,0),at(i,j,1),at(i,j,2));
   for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const u=Math.floor(at(x+.5,y+.5,3)),v=Math.floor(at(x+.5,y+.5,4));
    const offset=4*(u+v*64);
    const px=cape&&cape[offset+3]>99?[cape[offset],cape[offset+1],cape[offset+2]]:now.rig.wings?kitPixel('humanoid_elytra',u,v):null;
    if(px)face([point(x,y),point(x+1,y),point(x+1,y+1),point(x,y+1)],px,light,width>4&&height>4?1.08:.74,u,v,false,!!now.rig.wings)
   }
  }
 }
 armor('head','helmet',frames.Head,[0,0],[0,0],8,8,8,1);
 armor('body','chestplate',frames.Body,[16,16],[16,16],8,4,12,1);
 armor('body','leggings',frames.Body,[16,16],[16,16],8,4,12,.51);
 for(const side of ['R','L']){
  const left=side==='L',a=frames['Arm.'+side+(arm==='slim'?'s':'')],leg=frames['Leg.'+side];
  const armUV=left?[32,48]:[40,16],legUV=left?[16,48]:[0,16];
  armor('arm','chestplate',a,[40,16],armUV,4,4,12,1,left);
  armor('leg','leggings',leg,[0,16],legUV,4,4,12,.54,left);
  armor('leg','boots',leg,[0,16],legUV,4,4,12,1,left);
  const hand=left?'left':'right',name=outfit[hand];if(!name)continue;
  const eligible=kit.glintItems.includes(name);
  const local=handPoint(name,left,gripAt(outfit,hand,player.slot));
  const point=(x,y,z)=>project(a,...local(x,y,z));
  const lit=shadeAt(player,armUV[0]+5,armUV[1]+13);
  if(name==='spyglass'){
   // The held spyglass uses two actual boxes. Its flat icon is GUI-only.
   for(const {lo,hi,faces} of kit.scope){
    const [x,y,z]=lo,[X,Y,Z]=hi;
    const panels={
     north:[[X,Y,z],[x,Y,z],[X,y,z]],south:[[x,Y,Z],[X,Y,Z],[x,y,Z]],
     east:[[X,Y,Z],[X,Y,z],[X,y,Z]],west:[[x,Y,z],[x,Y,Z],[x,y,z]],
     up:[[x,Y,z],[X,Y,z],[x,Y,Z]],down:[[x,y,Z],[X,y,Z],[x,y,z]]
    };
    for(const [key,[u,v,U,V]] of Object.entries(faces)){
     const [o,h,l]=panels[key];
     const at=(i,j)=>point(...o.map((e,k)=>e+(h[k]-e)*(i-u)/(U-u)+(l[k]-e)*(j-v)/(V-v)));
     for(let j=v;j<V;j++)for(let i=u;i<U;i++)
      face([at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)],kitPixel('spyglass_model',i,j),lit,key==='down'?.72:1,i,j,true,eligible)
    }
   }
   continue
  }
  // ItemModelGenerator extrudes the alpha silhouette from z=7.5 to 8.5.
  const get=(x,y)=>x<0||x>=16||y<0||y>=16?null:kitPixel(name,x,y);
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){
   const rgb=get(x,y);if(!rgb)continue;
   const corners=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]];
   const front=corners.map(([i,j])=>point(i,16-j,8.5)),back=corners.map(([i,j])=>point(i,16-j,7.5));
   face(front,rgb,lit,1,x,y,true,eligible);face(back,rgb,lit,1,x,y,true,eligible);
   for(let j=0;j<4;j++){
    const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][j];
    if(!get(x+dx,y+dy)){
     const n=(j+1)%4;
     face([front[j],front[n],back[n],back[j]],rgb,lit,[.94,.77,.62,.79][j],x,y,true,eligible)
    }
   }
  }
 }
 const data={key,cape,player,pos:new Float32Array(verts),tri:new Uint32Array(tris),paint:new Uint32Array(colors),glint:outfit.enchanted?new Uint8Array(glint):null,ranges:[[0,colors.length]]};
 player.gearCache=data;
 return data
}


const gearLabels={helmet:'Helmet',chestplate:'Chestplate',leggings:'Leggings',boots:'Boots',right:'Right hand',left:'Left hand',compass_16:'Compass',clock_00:'Clock',turtle_scute:'Turtle shell'};
function gearName(id){return gearLabels[id]||id.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase())}
function armorIcon(tier,slot){
 if(!tier)return 'slot_'+slot;
 return tier==='turtle_scute'?'turtle_helmet':tier+'_'+slot
}
function gearIcon(c,id){
 const ctx=c.getContext('2d'),[x,y]=kit.offsets[id];ctx.clearRect(0,0,16,16);
 ctx.imageSmoothingEnabled=false;ctx.drawImage(kitImage,x,y,16,16,0,0,16,16)
}
function gearButton(i){
 const button=document.createElement('button'),icon=canvas(16,16),loadout=gear[i];
 button.className='add key editGear';button.title='Tools & armor for player '+(i+1);
 button.setAttribute('aria-label',button.title);button.setAttribute('aria-haspopup','dialog');
 const piece=kit.pieces.find(slot=>loadout[slot]);
 button.classList.toggle('equipped',hasGear(loadout));
 gearIcon(icon,loadout.right||loadout.left||(piece?armorIcon(loadout[piece],piece):'slot_chestplate'));
 button.append(icon);button.onclick=()=>openGear(i);
 return button
}
const gripAxes=['Side','Forward','Up arm','Pitch','Yaw','Roll'];
let gripHand=null;
function writeGrip(i,value,typing=false){
 const eq=draftGear[gearSlot],grip=gripAt(eq,gripHand).slice();
 grip[i]=value;
 eq[gripHand+'Grip'][gripKey()]=grip;
 $('gripRange'+i).value=value;if(!typing)$('gripNumber'+i).value=value;
 $('gripReset').disabled=!grip.some(Boolean);
 $('adjust-'+gripHand).classList.toggle('tuned',grip.some(Boolean));
 requestGearPreview()
}
function initGrip(){
 gripAxes.forEach((name,i)=>{
  const rot=i>=3,limit=rot?180:6,step=rot?1:.25;
  const field=document.createElement('div');field.className='gripField';
  const label=document.createElement('label');label.textContent=name;
  const slider=document.createElement('input'),num=document.createElement('input');
  slider.type='range';num.type='number';
  slider.id=label.htmlFor='gripRange'+i;num.id='gripNumber'+i;
  for(const input of [slider,num]){
   input.min=-limit;input.max=limit;input.step=step;
   input.setAttribute('aria-label',name+' in '+(rot?'degrees':'pixels'))
  }
  slider.oninput=()=>writeGrip(i,+slider.value);
  num.oninput=()=>{if(num.value&&num.validity.valid)writeGrip(i,+num.value,true)};
  num.onchange=()=>{slider.value=num.value||'0';writeGrip(i,+slider.value)};
  const unit=document.createElement('span');unit.textContent=rot?'°':'px';
  field.append(label,slider,num,unit);$(rot?'rotationAxes':'positionAxes').append(field)
 });
 $('gripReset').onclick=()=>{
  delete draftGear[gearSlot][gripHand+'Grip'][gripKey()];refreshGear()
 };
 $('gripDone').onclick=()=>{gripHand=null;refreshGrip()}
}
function refreshGrip(){
 const eq=outfitFor(now.players.find(p=>p.slot===gearSlot),draftGear[gearSlot]);
 if(!eq[gripHand])gripHand=null;
 for(const hand of ['right','left']){
  const b=$('adjust-'+hand);b.hidden=!eq[hand];
  b.setAttribute('aria-expanded',String(hand===gripHand));
  b.classList.toggle('tuned',gripAt(eq,hand).some(Boolean))
 }
 $('gripPanel').hidden=!gripHand;
 if(!gripHand)return;
 const grip=gripAt(eq,gripHand);
 $('gripTitle').textContent=gearName(gripHand)+' · '+gearName(eq[gripHand]);
 $('gripReset').disabled=!grip.some(Boolean);
 grip.forEach((val,i)=>{$('gripRange'+i).value=val;$('gripNumber'+i).value=val})
}
function buildGearControls(){
 initGrip();
 for(const [key,values] of [['trim',kit.patterns],['inlay',kit.inlays]]){
  for(const v of values)$(key).add(new Option(gearName(v),v));
  $(key).onchange=e=>{draftGear[gearSlot][key]=e.target.value;refreshGear()}
 }
 $('wearCape').onchange=e=>{draftGear[gearSlot].cape=e.target.checked;refreshGear()};
 const gearSets=$('gearSets');
 for(const tier of ['',...kit.armor]){
  const b=document.createElement('button'),icon=canvas(16,16);
  b.dataset.tier=tier;
  b.title=tier?'Equip full '+gearName(tier).toLowerCase()+' armor':'Remove armor';
  b.setAttribute('aria-label',b.title);
  gearIcon(icon,armorIcon(tier,'chestplate'));
  b.append(icon);
  b.onclick=()=>{
   for(const slot of kit.pieces)draftGear[gearSlot][slot]=tier;
   refreshGear()
  };
  gearSets.append(b)
 }
 for(const slot of equipmentSlots){
  const field=document.createElement('div'),title=document.createElement('label'),select=document.createElement('select');
  const hand=slot==='left'||slot==='right';
  field.className='gearField';
  select.id=title.htmlFor='gear-'+slot;
  title.textContent=gearName(slot);
  const icon=canvas(16,16);icon.id='icon-'+slot;
  const box=document.createElement('div');box.className='gearPick';box.append(icon,select);
  field.append(title,box);select.add(new Option(hand?'Empty':'None',''));
  if(hand){
   for(const kind of [...kit.tools,'other']){
    const group=document.createElement('optgroup');group.label=kind==='other'?'Other items':gearName(kind)+'s';
    for(const tool of kind==='other'?kit.extra:kit.materials.map(t=>t+'_'+kind))group.append(new Option(gearName(tool),tool));
    select.append(group)
   }
   const adjust=document.createElement('button');
   adjust.id='adjust-'+slot;adjust.className='adjustGrip';adjust.textContent='Position & rotation';
   adjust.setAttribute('aria-controls','gripPanel');
   adjust.setAttribute('aria-label',gearName(slot)+' position and rotation');
   adjust.onclick=()=>{
    gripHand=gripHand===slot?null:slot;refreshGrip();
    if(gripHand)$('gripPanel').scrollIntoView({block:'nearest'})
   };
   field.append(adjust)
  }else{
   for(const tier of kit.armor)select.add(new Option(gearName(tier),tier));
   if(slot==='helmet')select.add(new Option('Turtle shell','turtle_scute'))
  }
  select.onchange=()=>{
   const eq=draftGear[gearSlot];eq[slot]=select.value;
   if(hand&&eq[slot])gripHand=slot;
   refreshGear()
  };
  $(hand?'toolFields':'armorFields').append(field)
 }
}
let gearDraw=0;
function requestGearPreview(){
 if(gearDraw)return;
 gearDraw=requestAnimationFrame(()=>{gearDraw=0;if(draftGear)drawGearPreview()})
}
function drawGearPreview(){
 const subject=now.players.find(q=>q.slot===gearSlot);
 redraw();
 const mini=$('gearPreview'),ctx=mini.getContext('2d'),main=$('preview');
 // Center the crop on the actual pose, including airborne and seated players.
 const frames=now.rig.frames[subject.spot],lens=now.rig.focal;
 const eq=draftGear[gearSlot],scale=main.width/3840;
 let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
 for(const key of ['Head','Arm.R','Arm.L','Leg.R','Leg.L','Body']){
  const [x,y,z]=frames[key][0],r=key==='Head'?6.8:8;
  const f=lens/z*scale,cx=main.width/2+x*f,cy=main.height/2+y*f;
  x0=Math.min(x0,cx-r*f/16);x1=Math.max(x1,cx+r*f/16);y0=Math.min(y0,cy-r*f/16);y1=Math.max(y1,cy+r*f/16)
 }
 if(hasGear(eq)){
  const pos=subject.gearCache.pos;
  for(let i=0;i<pos.length;i+=5){
   const x=pos[i]*scale,y=pos[i+1]*scale;
   x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
  }
 }
 const ratio=mini.width/mini.height;
 let h=Math.max(y1-y0,(x1-x0)/ratio)*1.12;
 h=Math.min(h,main.height,main.width/ratio);
 const w=h*ratio,x=Math.max(0,Math.min(main.width-w,(x0+x1-w)/2)),y=Math.max(0,Math.min(main.height-h,(y0+y1-h)/2));
 ctx.drawImage(main,x,y,w,h,0,0,mini.width,mini.height)
}
function refreshGear(){
 const eq=draftGear[gearSlot];
 const player=now.players.find(p=>p.slot===gearSlot),equipped=outfitFor(player,eq);
 const defaults=presetItems.checked&&pack[sceneIndex].items?.[player.spot];
 $('gearPlayer').value=String(gearSlot);
 for(const slot of equipmentSlots){
  $('gear-'+slot).value=eq[slot];
  const hand=slot==='left'||slot==='right';
  if(hand)$('gear-'+slot).options[0].textContent=defaults?.[slot]?'Scene · '+gearName(defaults[slot]):'Empty';
  gearIcon($('icon-'+slot),hand?equipped[slot]||'slot_pickaxe':armorIcon(eq[slot],slot));
  }
 refreshGrip();
 const same=kit.pieces.every(k=>eq[k]===eq.helmet);
 $('setName').textContent=same?(eq.helmet?gearName(eq.helmet)+' set':'No armor'):'Mixed armor';
 for(const b of $('gearSets').children)b.setAttribute('aria-pressed',String(same&&b.dataset.tier===eq.helmet));
 $('trim').value=eq.trim;$('inlay').value=eq.inlay;
 $('trim').disabled=!kit.pieces.some(k=>eq[k]);
 $('inlay').disabled=$('trim').disabled||!eq.trim;
 $('capeControl').hidden=!people[gearSlot].skin?.cape;
 $('wearCape').checked=eq.cape;
 const canEnchant=!!now.rig.wings||kit.pieces.some(key=>!!eq[key])||[equipped.left,equipped.right].some(key=>kit.glintItems.includes(key));
 $('gearGlint').disabled=!canEnchant;
 $('gearGlint').checked=canEnchant&&eq.enchanted;
 $('gearGlint').parentElement.title=canEnchant?'Only enchantable equipment will glow.':'Equip enchantable gear to use the glint.';
 $('dyeControl').hidden=!kit.pieces.some(k=>eq[k]==='leather');
 $('leatherColor').value=eq.dye;
 $('swapTools').disabled=!eq.right&&!eq.left;
 $('clearGear').disabled=!hasGear(eq)&&!eq.enchanted&&!eq.trim&&eq.cape;
 $('gearHint').textContent=people[gearSlot].skin?'Gear stays with this player across scenes.':'Add a skin to include this player in your wallpaper.';
 requestGearPreview()
}
function openGear(i){
 if(!now||!kitPixels||i<0||people[i].off)return;
 if(!$('gearSets').children.length)buildGearControls();
 draftGear=structuredClone(gear);gearSlot=i;gripHand=null;
 const list=$('gearPlayer');list.replaceChildren();
 people.forEach((p,j)=>{if(slots().includes(j)&&!p.off)list.add(new Option('Player '+(j+1)+(p.skin&&p.tag?' · '+p.tag:''),String(j)))});
 $('gearDialog').showModal();$('gearDialog').scrollTop=0;refreshGear()
}
function closeGear(apply){
 if(!draftGear)return;
 if(apply)gear=draftGear;
 draftGear=null;$('gearDialog').close();refresh();
 if(apply)alertText('Equipment updated.')
}
$('gearPlayer').onchange=e=>{gearSlot=Number(e.target.value);refreshGear()};
$('gearGlint').onchange=e=>{draftGear[gearSlot].enchanted=e.target.checked;refreshGear()};
$('leatherColor').oninput=e=>{draftGear[gearSlot].dye=e.target.value;requestGearPreview()};
$('swapTools').onclick=()=>{
 const g=draftGear[gearSlot];
 [g.left,g.right]=[g.right,g.left];[g.leftGrip,g.rightGrip]=[g.rightGrip,g.leftGrip];
 if(gripHand)gripHand=gripHand==='right'?'left':'right';refreshGear()
};
$('clearGear').onclick=()=>{draftGear[gearSlot]=emptyGear();refreshGear()};
$('gearClose').onclick=$('cancelGear').onclick=()=>closeGear(false);
$('gearDialog').oncancel=e=>{e.preventDefault();closeGear(false)};
$('applyGear').onclick=()=>closeGear(true);
$('openGear').onclick=()=>{
 const filled=slots().find(i=>people[i].skin&&!people[i].off);
 openGear(filled??slots().find(i=>!people[i].off))
};


// Skin pixels are local browser data. Save normalized textures, never files,
// account responses, image URLs, canvas elements or renderer caches.
function restoredGear(saved){
 const result=emptyGear();
 if(!saved||typeof saved!=='object')return result;
 for(const slot of kit.pieces){
  const value=saved[slot];
  if(kit.armor.includes(value)||(slot==='helmet'&&value==='turtle_scute'))result[slot]=value
 }
 for(const hand of ['left','right']){
  if(typeof saved[hand]==='string'&&Object.hasOwn(kit.held,saved[hand]))result[hand]=saved[hand];
  const key=hand+'Grip';
  for(const [pose,values] of Object.entries(saved[key]||{})){
   if(/^\d+\/(group|pair)\/\d$/.test(pose)&&Array.isArray(values)&&values.length===6&&
      values.every((n,i)=>Number.isFinite(n)&&Math.abs(n)<=(i<3?6:180)))result[key][pose]=values
  }
 }
 if(typeof saved.dye==='string'&&/^#[\da-f]{6}$/i.test(saved.dye))result.dye=saved.dye;
 if(kit.patterns.includes(saved.trim))result.trim=saved.trim;
 if(kit.inlays.includes(saved.inlay))result.inlay=saved.inlay;
 result.cape=saved.cape!==false;
 result.enchanted=saved.enchanted===true;
 return result
}
function restoredSkin(record){
 if(!record)return null;
 const {size,rgba}=record;
 if(!Number.isInteger(size)||size<64||size>1024||size%64||
    !(rgba instanceof Uint8ClampedArray)||rgba.length!==size*size*4)return null;
 const surface=canvas(size,size);
 surface.getContext('2d').putImageData(new ImageData(rgba,size,size),0,0);
 const cape=record.cape instanceof Uint8ClampedArray&&record.cape.length===8192?record.cape:undefined;
 return {size,rgba,icon:skinIcon(surface),cape}
}
const playerMemory=(()=>{
 const toggle=$('rememberPlayers'),note=$('playerSaveState');
 let db=null,channel=null,snapshot='',textures=[],serial=0,ready=false;
 function status(text){
  if(note.textContent!==text)note.textContent=text
 }
 function report(){
  const filled=people.filter(p=>p.skin).length;
  if(!toggle.checked)status('Saving is off. Closing this tab clears these players.');
  else if(filled)status(filled===1?'1 skin saved in this browser.':filled+' skins saved in this browser.');
  else status('Skins and gear stay in this browser.')
 }
 function unavailable(message){
  channel?.close();channel=null;
  db?.close();db=null;toggle.disabled=true;toggle.checked=false;
  status(message)
 }
 function rows(){
  return people.map(({name,tag,off,arm},i)=>({name,tag,off,arm,gear:gear[i]}))
 }
 function restore(records){
  const saved=records.find(r=>r.id==='players');
  toggle.checked=saved?.remember!==false;
  if(toggle.checked&&Array.isArray(saved?.rows)){
   for(const [i,row] of saved.rows.slice(0,people.length).entries()){
    if(!row||typeof row!=='object')continue;
    const p=blank(row.off===true);
    p.skin=restoredSkin(records.find(r=>r.id===i));
    if(p.skin){
     p.name=typeof row.name==='string'?row.name.slice(0,255):'';
     p.tag=typeof row.tag==='string'?row.tag.slice(0,16):'';
     p.arm=row.arm==='slim'||(saved.armMapping!==3&&slimPadding(p.skin))?'slim':'classic'
    }
    people[i]=p;gear[i]=restoredGear(row.gear)
   }
  }
  snapshot=JSON.stringify(rows());textures=people.map(p=>p.skin);
  ready=true;toggle.disabled=false;report();
  // Never broadcast player data. Guard other open tabs from writing their
  // stale copy back after a player is forgotten or saving is switched off.
  try{
   channel=new BroadcastChannel('block-party-players');
   channel.onmessage=()=>unavailable('Players changed in another tab. Reload to use the updated list.')
  }catch{ /* Browser does not allow cross-tab notifications. */ }
 }
 const opened=new Promise(resolve=>{
  let settled=false;
  function fail(){
   if(settled)return;
   settled=true;clearTimeout(timer);
   unavailable('Browser storage is unavailable. Changes will last for this tab only.');
   resolve()
  }
  // A blocked database should not prevent the wallpaper editor from opening.
  const timer=setTimeout(fail,5000);
  try{
   const request=indexedDB.open('block-party-players',1);
   request.onupgradeneeded=()=>request.result.createObjectStore('roster',{keyPath:'id'});
   request.onblocked=request.onerror=fail;
   request.onsuccess=()=>{
    if(settled){request.result.close();return}
    db=request.result;
    db.onversionchange=()=>unavailable('Reload to use the updated player storage.');
    try{
     const read=db.transaction('roster').objectStore('roster').getAll();
     read.onerror=fail;
     read.onsuccess=()=>{
      if(settled)return;
      try{restore(read.result)}catch{fail();return}
      settled=true;clearTimeout(timer);resolve()
     }
    }catch{fail()}
   }
  }catch{fail()}
 });
 function save(force=false){
  if(!ready||!db||(!toggle.checked&&!force))return;
  const remember=toggle.checked;
  const state=remember?rows():[],json=JSON.stringify(state);
  const skins=remember?people.map(p=>p.skin):[];
  if(!force&&json===snapshot&&skins.every((s,i)=>s===textures[i]))return;
  const previous=textures,token=++serial;
  // Queue every write before returning from the input event. Do not put
  // them in a get() callback, which could be lost during an immediate reload.
  let tx;
  const failed=()=>unavailable('Couldn’t update saved players. Earlier saves may remain. Check your browser storage.');
  try{
   tx=db.transaction('roster','readwrite');
   const store=tx.objectStore('roster');
   if(force)store.clear();
   skins.forEach((s,i)=>{
    if(!force&&s===previous[i])return;
    if(s)store.put({id:i,size:s.size,rgba:s.rgba,...(s.cape?{cape:s.cape}:{})});
    else store.delete(i)
   });
   store.put({id:'players',remember,armMapping:3,rows:state});
   tx.oncomplete=()=>{
    if(!db||token!==serial)return;
    report();
    channel?.postMessage('changed')
   };
   tx.onabort=failed;
   tx.commit?.();
   snapshot=json;textures=skins
  }catch{
   try{tx?.abort()}catch{}
   failed()
  }
 }
 toggle.onchange=()=>save(true);
 return {opened,save}
})();

async function openScene(i,alternate=false,plate=null,data=pack[i]){
  let scene=alternate?data.couple:data,m=scene.manifest,src=alternate?{...data.files,...scene.files}:scene.files;
  function img(file){return picture('data:image/'+(file.endsWith('webp')?'webp':'png')+';base64,'+src[file])}
  const raw=bytes(src[m.mesh.file]),q=bytes(src[m.positions.file]),header=new DataView(q.buffer);
  const [bg,mf,pf]=await Promise.all([plate||img(m.background),unpack(raw,20),unpack(q,36)]);
  let n=m.mesh.welded,uv=new Uint16Array(mf,0,2*n),mapping=new Uint32Array(mf,4*n,n),tri=new Uint32Array(mf,8*n),xyz=new Int16Array(pf);
  let pos=new Float32Array(n*5),sub=header.getFloat32(16,true);
  for(let k=0;k<n;k++){let v=3*mapping[k];pos.set([xyz[v]/sub,2160-xyz[v+1]/sub,xyz[v+2],uv[k*2]/65535,1-uv[k*2+1]/65535],k*5)}
  const players=await Promise.all(m.players.map(async p=>{
    let [a,b]=await Promise.all([img(p.atlas),img(p.shadow)]),slot=Number(p.label.slice(6))-1;
    let [l,r]=p.parts.find(q=>q.label==='hat').tri_range;
    let x0=3840,y0=2160,x1=0,y1=0;
    for(let t=l*3;t<r*3;t++){
      const x=pos[5*tri[t]],y=pos[5*tri[t]+1];
      x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
    }
    const [start,end]=p.parts.find(q=>q.label==='body').tri_range;
    let sx=0,sy=0;
    for(let t=start*3;t<end*3;t++){sx+=pos[5*tri[t]];sy+=pos[5*tri[t]+1]}
    const pinX=end>start?sx/((end-start)*3):(x0+x1)/2,pinY=end>start?sy/((end-start)*3):y1+44;
    return {pinX,pinY,spot:slot,slot,parts:p.parts,atlas:pixels(a),aw:a.width,shadow:pixels(b),sw:b.width,sh:b.height,x:(x0+x1)/2,y:(y0+y1)/2,head:{x0,y0,x1,y1},role:'Player '+(slot+1)}
  }));
  const zMin=header.getFloat32(24,true),zFactor=header.getFloat32(32,true)/(header.getFloat32(28,true)-zMin);
  return {bg,tri,pos,players,mapping,name:scene.name,pair:scene.pair,rig:scene.rig,zMin,zFactor}
}

// Match the four corners of a skin pixel across Blender's two UV layers.
// Each exposed edge gets a depth-tested quad, including borders across a cube seam.
// The underside of a Java arm runs from high V at the front to
// low V at the back. The exported mesh uses the opposite cap direction.
function skinRow(x,y,size,arm){
 const f=size/64,u=x/f,v=y/f,w=arm==='slim'?3:4;
 if(v<16||v%16>=4)return y;
 const start=(v>=48?(u>=48?48:32):40)+4+w;
 return u>=start&&u<start+w?(32*Math.floor(v/16)+4)*f-1-y:y
}
function skinWalls(player,tex,arm){
 const cache=player.walls;
 if(cache?.tex===tex&&cache.arm===arm)return cache;
 const {tri,pos,mapping}=now,N=tex.size,f=N/64;
 const active=player.parts.filter(p=>!p.variant||p.variant===arm);
 let vertices=[],indices=[],tones=[];
 function tiles(part){
  let cells=new Map();
  for(let t=part.tri_range[0]*3;t<part.tri_range[1]*3;t+=3){
   const ids=[tri[t],tri[t+1],tri[t+2]];
   const uv=ids.map(idx=>[pos[5*idx+3]*64,pos[5*idx+4]*64]);
   const x=Math.floor((uv[0][0]+uv[1][0]+uv[2][0])/3);
   const y=Math.floor((uv[0][1]+uv[1][1]+uv[2][1])/3);
   const key=x+64*y;
   if(!cells.has(key))cells.set(key,{x,y,v:[]});
   const q=cells.get(key);
   for(let i=0;i<3;i++){
    const dx=uv[i][0]-x,dy=uv[i][1]-y,ix=Math.round(dx),iy=Math.round(dy);
    if(Math.abs(dx-ix)<.002&&Math.abs(dy-iy)<.002)q.v[ix+2*iy]=ids[i]
   }
  }
  return cells
 }
 const opaque=(x,y)=>tex.rgba[4*(skinRow(x,y,N,arm)*N+x)+3]>=100;
 const point=i=>[pos[5*i],pos[5*i+1],pos[5*i+2]];
 const interp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
 function quad(a,b,c,d,x,y,shade){
  const idx=vertices.length/5;
  for(let v of [a,b,c,d])vertices.push(v[0],v[1],v[2],(x+.5)/N,(y+.5)/N);
  indices.push(idx,idx+1,idx+2,idx,idx+2,idx+3);tones.push(shade,shade)
 }
 for(const layer of active.filter(p=>p.overlay)){
  const name=layer.label,baseName=name.replace('hat','head').replace('jacket','body').replace('sleeve','arm').replace('pant','leg');
  const paired=active.find(p=>p.label===baseName);
  if(!paired)continue;
  const base=tiles(paired),tops=tiles(layer),seams=new Map();
  let offset=name==='hat'?-32:name==='pant_left'?16:name.startsWith('sleeve_left')?-16:-16*64;
  for(let [key,tile] of tops){
   let under=base.get(key+offset);
   if(!under||![0,1,2,3].every(j=>tile.v[j]!==undefined&&under.v[j]!==undefined))continue;
   let u=tile.x*f,v=tile.y*f;
   // Along the boundaries, the same welded corner IDs also link adjacent UV faces.
   for(let [i,j,dx,dy,sx,sy,shade] of [[0,1,0,0,1,0,.91],[2,3,0,f-1,1,0,.59],[0,2,0,0,0,1,.73],[1,3,f-1,0,0,1,.79]]){
    const first=mapping[tile.v[i]],last=mapping[tile.v[j]],forward=first<last;
    const line=Math.min(first,last)*65536+Math.max(first,last);
    let edge=seams.get(line);
    if(!edge){seams.set(line,{u:u+dx,v:v+dy,sx,sy,forward,shade});continue}
    seams.delete(line);
    for(let m=0;m<f;m++){
     const t=forward===edge.forward?m:f-1-m,x=u+dx+m*sx,y=v+dy+m*sy,x2=edge.u+t*edge.sx,y2=edge.v+t*edge.sy;
     const own=opaque(x,y),other=opaque(x2,y2);
     if(own===other)continue;
     const a=point(tile.v[i]),b=point(tile.v[j]),c=point(under.v[i]),d=point(under.v[j]);
     quad(interp(a,b,m/f),interp(a,b,(m+1)/f),interp(c,d,(m+1)/f),interp(c,d,m/f),own?x:x2,own?y:y2,own?shade:edge.shade)
    }
   }
   if(f===1)continue;
   function at(q,x,y){return interp(interp(point(q.v[0]),point(q.v[1]),x/f),interp(point(q.v[2]),point(q.v[3]),x/f),y/f)}
   for(let j=0;j<f;j++)for(let i=0;i<f;i++){
    const x=u+i,y=v+j,on=opaque(x,y);
    if(i+1<f&&on!==opaque(x+1,y))
      quad(at(tile,i+1,j),at(tile,i+1,j+1),at(under,i+1,j+1),at(under,i+1,j),on?x:x+1,y,on?.79:.73);
    if(j+1<f&&on!==opaque(x,y+1))
      quad(at(tile,i,j+1),at(tile,i+1,j+1),at(under,i+1,j+1),at(under,i,j+1),x,on?y:y+1,on?.59:.91)
   }
  }
 }
 player.walls={player,tex,arm,tri:new Uint32Array(indices),pos:new Float32Array(vertices),ranges:[[0,indices.length/3]],tones:new Float32Array(tones)};
 return player.walls
}

// Rasterize the exported Nova Skin triangles in tiles. Depth is shared across players.
const tone=new Uint8ClampedArray(65536);
for(let c=0;c<256;c++)for(let a=0;a<256;a++){
 let v=c*(Math.max(3,a)/186.1);
 tone[(c<<8)+a]=v>218?218+37*(1-Math.exp((218-v)/37)):v;
}
function drawStage(target,save=false){
 const {bg,tri,pos,players}=now;
 const W=target.width,H=target.height,scale=save?2:1,F=W*scale/3840,sw=W*scale;
 const ctx=target.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(bg,0,0,W,H);
 const shown=players.filter(p=>!people[p.slot].off&&(people[p.slot].skin||(!save&&($('guides').checked||draftGear&&gearSlot===p.slot))));
 if(!save)hitmap=new Uint8Array(W*H);
 if(!shown.length)return;
 let map=canvas(shown[0].sw,shown[0].sh),gc=map.getContext('2d'),mins=gc.createImageData(map.width,map.height);
 let md=mins.data;md.fill(255);
 for(let p of shown)for(let k=0;k<md.length;k+=4){let v=p.shadow[k];if(v<md[k])md[k]=md[k+1]=md[k+2]=v}
 gc.putImageData(mins,0,0);
 ctx.globalCompositeOperation='multiply';ctx.drawImage(map,0,0,W,H);ctx.globalCompositeOperation='source-over';
 let bucket=save?180:H;
 const layer=$('outer').checked;
 const fields=shown.map(player=>{
  const user=people[player.slot],tex=user.skin;
  let ranges=player.parts.filter(p=>(!p.variant||p.variant===user.arm)&&(!p.overlay||(tex&&layer))).map(p=>p.tri_range);
  return {player,user,tex,ranges,tri,pos}
 });
 if(layer&&$('depth').checked)for(const p of shown){
  const user=people[p.slot];
  if(user.skin)fields.push(skinWalls(p,user.skin,user.arm))
 }
 const outfits=draftGear||gear;
 for(const p of shown){
  const eq=outfitFor(p,outfits[p.slot]);
  if(now.rig.wings||hasGear(eq)||people[p.slot].skin?.cape)fields.push(gearMesh(p,eq,people[p.slot].arm))
 }
 const {setDepth,zMin,zFactor}=now;
 let zbuf=new Float32Array(sw*bucket*scale),block=new Uint32Array(sw*bucket*scale);
 for(let start=0;start<H;start+=bucket){
  let hh=Math.min(bucket,H-start)*scale;zbuf.fill(Infinity);block.fill(0);
  for(let {player:p,tex,ranges,tri,pos,tones,paint,glint} of fields){
   const light=p.atlas,A=p.aw,edge=tex?tex.size:64,sd=tex?.rgba;
   for(let [startTri,endTri] of ranges)for(let t=startTri*3;t<endTri*3;t+=3){
    let a=5*tri[t],b=5*tri[t+1],c=5*tri[t+2];
    let ya=pos[a+1]*F-start*scale,yb=pos[b+1]*F-start*scale,yc=pos[c+1]*F-start*scale;
    let loY=Math.max(0,Math.ceil(Math.min(ya,yb,yc)-.5)),hiY=Math.min(hh-1,Math.floor(Math.max(ya,yb,yc)-.5));
    if(loY>hiY)continue;
    let xa=pos[a]*F,xb=pos[b]*F,xc=pos[c]*F;
    let loX=Math.max(0,Math.ceil(Math.min(xa,xb,xc)-.5)),hiX=Math.min(sw-1,Math.floor(Math.max(xa,xb,xc)-.5));
    let dx=xb-xa,dy=yb-ya,ex=xc-xa,ey=yc-ya,det=dx*ey-dy*ex;
    if(Math.abs(det)<.000001)continue;
    let inv=1/det;
    for(let y=loY;y<=hiY;y++)for(let x=loX;x<=hiX;x++){
     let x1=x+.5-xa,y1=y+.5-ya,u=(x1*ey-y1*ex)*inv,v=(dx*y1-dy*x1)*inv,w=1-u-v;
     if(u<-.000005||v<-.000005||w<-.000005)continue;
     let pix=y*sw+x,z=w*pos[a+2]+u*pos[b+2]+v*pos[c+2];if(z>=zbuf[pix])continue;
     if(paint){
      const dx=Math.floor((x+.5)/(2*F)),dy=Math.floor((y+start*scale+.5)/(2*F));
      if(setDepth[dy*1920+dx]/512+.002<zMin+z/zFactor)continue;
      block[pix]=glint&&glint[t/3]!==255?glintPixel(paint[t/3],w*pos[a+3]+u*pos[b+3]+v*pos[c+3],w*pos[a+4]+u*pos[b+4]+v*pos[c+4],glint[t/3]):paint[t/3];zbuf[pix]=z;
      if(!save)hitmap[pix]=p.slot+1;
      continue
     }
     let su=Math.max(0,Math.min(.9999999,w*pos[a+3]+u*pos[b+3]+v*pos[c+3])),sv=Math.max(0,Math.min(.9999999,w*pos[a+4]+u*pos[b+4]+v*pos[c+4]));
     let sx=su*edge|0,idx=4*(sx+skinRow(sx,sv*edge|0,edge,people[p.slot].arm)*edge);
     if(tex&&sd[idx+3]<100)continue;
     // The light atlas is baked on a four-wide arm. Sample the same
     // face on it, keeping the actual skin UVs three-wide for Slim.
     let lu=su;
     if(people[p.slot].arm==='slim'){
      let x=su*64,y=sv*64,base=y>=48?(x>=48?48:32):40;
      if(y>=16&&x>=base&&x<base+14){
       let a=x-base,cap=(y%16)<4;
       if(a>=4)lu=(base+(a<7?4+(a-4)*4/3:cap?8+(a-7)*4/3:a<11?a+1:12+(a-11)*4/3))/64
      }
     }
     let li=4*((lu*A|0)+(sv*A|0)*A);
     let r=tex?sd[idx]:197,g=tex?sd[idx+1]:207,blue=tex?sd[idx+2]:222;
     // The blank preview gets two tiny orientation marks in the head's front UV.
     if(!tex){
      const fx=Math.floor(su*64),fy=Math.floor(sv*64);
      if((fy===11||fy===12)&&(fx===10||fx===13)){r=39;g=49;blue=69}
     }
     let cr=tone[(r<<8)+light[li]],cg=tone[(g<<8)+light[li+1]],cb=tone[(blue<<8)+light[li+2]];
     if(tones){let brightness=tones[t/3];cr*=brightness;cg*=brightness;cb*=brightness}
     block[pix]=0xff000000|(cb<<16)|(cg<<8)|cr;zbuf[pix]=z;
     if(!save)hitmap[pix]=p.slot+1;
    }
   }
  }
  let dst=ctx.getImageData(0,start,W,hh/scale),px=new Uint32Array(dst.data.buffer);
  if(!save){for(let o=0;o<px.length;o++)if(block[o])px[o]=block[o]}
  else{
   for(let y=0;y<hh/2;y++)for(let x=0;x<W;x++){
    let o=x+y*W,j=2*x+2*y*sw,back=px[o],q=block[j]||back,r=block[j+1]||back,s=block[j+sw]||back,t=block[j+sw+1]||back;
    if(q===r&&q===s&&q===t){px[o]=q;continue}
    let rb=((q&0xff00ff)+(r&0xff00ff)+(s&0xff00ff)+(t&0xff00ff)+0x20002)>>>2;
    let gg=((q&0xff00)+(r&0xff00)+(s&0xff00)+(t&0xff00)+512)>>>2;
    px[o]=0xff000000|(rb&0xff00ff)|(gg&0xff00);
   }
  }
  ctx.putImageData(dst,0,start)
 }
 const heartBoxes=paired&&$('hearts').checked?drawHearts(ctx,shown):[];
 if($('tags').checked)drawNames(ctx,shown,heartBoxes)
}
const sprites={"hud":[[null,null,"#000000","#000000",null,"#000000","#000000",null,null],[null,"#000000","#ff1313","#ff1313","#000000","#ff1313","#ff1313","#000000",null],["#000000","#ff1313","#ffc8c8","#ff1313","#ff1313","#ff1313","#ff1313","#ff1313","#000000"],["#000000","#ff1313","#ff1313","#ff1313","#ff1313","#ff1313","#ff1313","#ff1313","#000000"],["#000000","#bb1313","#ff1313","#ff1313","#ff1313","#ff1313","#ff1313","#bb1313","#000000"],[null,"#000000","#bb1313","#ff1313","#ff1313","#ff1313","#bb1313","#000000",null],[null,null,"#000000","#bb1313","#ff1313","#bb1313","#000000",null,null],[null,null,null,"#000000","#bb1313","#000000",null,null,null],[null,null,null,null,"#000000",null,null,null,null]],"particle":[[null,null,null,null,null,null,null,null],[null,"#d32a2a","#d32a2a",null,null,"#d32a2a","#d32a2a",null],["#d32a2a","#ff8484","#f06c6c","#d32a2a","#d32a2a","#9e1a1a","#9e1a1a","#891414"],["#d32a2a","#f06c6c","#d32a2a","#9e1a1a","#9e1a1a","#9e1a1a","#9e1a1a","#891414"],["#d32a2a","#d32a2a","#9e1a1a","#9e1a1a","#9e1a1a","#9e1a1a","#891414","#891414"],[null,"#d32a2a","#9e1a1a","#9e1a1a","#9e1a1a","#891414","#891414",null],[null,null,"#891414","#891414","#891414","#891414",null,null],[null,null,null,"#891414","#891414",null,null,null]]};
function drawHearts(ctx,shown){
 const pair=shown.filter(p=>isPartner(p.slot));
 if(pair.length!==2)return [];
 const [a,b]=pair.sort((p,q)=>p.x-q.x),factor=ctx.canvas.width/3840;
 const grid=sprites[$('heartKind').value];
 const center=(a.x+b.x)/2,unit=Math.min(13,Math.max(8,(a.head.x1-a.head.x0+b.head.x1-b.head.x0)/36));
 const high=Math.min(a.head.y0,b.head.y0),blocked=shown.flatMap(p=>[p.head,{x0:p.pinX-62,x1:p.pinX+62,y0:p.pinY-62,y1:p.pinY+62}]);
 let best=null;
 for(let single of [false,true])for(let size of [1,.82,.66,.56])for(let dy of [0,-4,3,-8,8,-15])for(let dx of [0,4,-4,8,-8,12,-12,17,-17,22,-22,28,-28]){
  const u=unit*size,x=center+dx*u,y=high+(dy-6.2)*u;
  const w=single?5.5:12.4;
  const box={x0:x-w*u,y0:y-(single?5.6:8.6)*u,x1:x+w*u,y1:y+5.5*u};
  if(box.y0<5||box.x0<4||box.x1>3836||box.y1>2155)continue;
  const occupied=blocked.some(h=>h.x1>box.x0&&h.x0<box.x1&&h.y1>box.y0&&h.y0<box.y1);
  const score=(occupied?2000:0)+Math.abs(dy)+Math.abs(dx)*1.15+(1-size)*32+(single?11:0);
  if(!best||best.score>score)best={x,y,u,box,score,single}
 }
 if(!best)return [];
 function heart(x,y,size){
  const px=q=>Math.round(q*factor);
  grid.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]){
   ctx.fillStyle=row[i];
   const l=x+(i-grid.length/2)*size,t=y+(j-grid.length/2)*size;
   ctx.fillRect(px(l),px(t),px(l+size)-px(l),px(t+size)-px(t))
  }})
 }
 const {x,y,u,box}=best;
 heart(x,y,u);
 if(!best.single){heart(x-8.3*u,y-3.4*u,.61*u);heart(x+8.1*u,y-4.8*u,.73*u)}
 return [box]
}
function drawNames(ctx,shown,heartBoxes){
 const factor=ctx.canvas.width/3840;
 const blocked=[...shown.map(p=>p.head),...heartBoxes],placed=[];
 const overlaps=(a,b)=>a.x0<b.x1+9&&a.x1>b.x0-9&&a.y0<b.y1+9&&a.y1>b.y0-9;
 for(let p of [...shown].sort((a,b)=>a.y-b.y)){
  const name=people[p.slot].tag?.trim();
  if(!people[p.slot].skin||!name)continue;
  const glyphs=Array.from(name,c=>letters[c]||letters['?']);
  const columns=glyphs.reduce((n,g)=>n+g[0]+1,0)+3;
  const size=Math.min(6.4,Math.max(4.4,(p.head.y1-p.head.y0)/44));
  let best,score=Infinity;
  for(let zoom of [1,.89,.77,.67]){
   const unit=size*zoom,w=columns*unit,h=11*unit;
   for(let delta of [0,-1,1,-2,2,-3,3,-4,4,-5,5]){
    for(let level of [0,1,2,3,4]){
     const x=Math.min(3840-w-12,Math.max(12,p.x-w/2+delta*.15*w));
     const y=p.head.y0-19-h-level*(h+10);
     if(y<7)continue;
     const box={x0:x,y0:y,x1:x+w,y1:y+h};
     const cost=blocked.filter(b=>overlaps(box,b)).length*6000+placed.filter(b=>overlaps(box,b)).length*4800+
         (1-zoom)*270+Math.abs(x+w/2-p.x)*.7+level*(h+15);
     if(cost<score){best={x,y,w,h,unit,box};score=cost}
    }
   }
  }
  if(!best)continue;
  let {x,y,w,h,unit,box}=best;placed.push(box);
  const px=q=>Math.round(q*factor);
  ctx.fillStyle='rgba(8,7,13,.57)';ctx.fillRect(px(x),px(y),px(w),px(h));
  for(let offset of [1,0]){
   let col=2+offset;ctx.fillStyle=offset?'rgba(27,25,28,.87)':'#fff';
   for(const g of glyphs){
    for(let j=0;j<8;j++)for(let i=0;i<g[0];i++)if(g[j+1]&(1<<i)){
     let ax=x+(col+i)*unit,ay=y+(j+1+offset)*unit;
     ctx.fillRect(px(ax),px(ay),px(ax+unit)-px(ax),px(ay+unit)-px(ay))
    }
    col+=g[0]+1
   }
  }
 }
}
function skinIcon(c){
 const f=c.width/64;
 let icon=canvas(32,32),ic=icon.getContext('2d');ic.imageSmoothingEnabled=false;
 ic.drawImage(c,8*f,8*f,8*f,8*f,0,0,32,32);ic.drawImage(c,40*f,8*f,8*f,8*f,0,0,32,32);
 return icon
}
// Slim skins leave two strips on each arm unused. Some services fill those
// strips with opaque black. Check both arms and their caps, never the name.
function slimPadding({size:n,rgba:p}){
 const f=n/64;
 for(const [x,y] of [[40,16],[32,48]]){
  let colored=false;
  for(let j=0;j<16*f;j++){
   const edge=(x+(j<4*f?10:14))*f;
   for(let i=edge;i<edge+2*f;i++){
    let k=4*((y*f+j)*n+i);
    if(p[k+3]>=128&&(p[k]||p[k+1]||p[k+2]))return false
   }
   let k=4*((y*f+j)*n+edge-1);
   if(p[k+3]>=128&&(p[k]||p[k+1]||p[k+2]))colored=true
  }
  if(!colored)return false
 }
 return true
}
async function readSkin(file){
 const b=new Uint8Array(await file.slice(0,24).arrayBuffer());
 if(b.length!==24||b[0]!==137||b[1]!==80||b[2]!==78||b[3]!==71)throw Error('Choose a PNG skin file.');
 const head=new DataView(b.buffer),n=head.getUint32(16),h=head.getUint32(20);
 if(n<64||n%64||n>1024||(h!==n&&h*2!==n))throw Error('Use a Minecraft skin PNG, 64 × 64, 64 × 32 or an HD multiple up to 1024 pixels wide.');
 let url=URL.createObjectURL(file),im;
 try{im=await picture(url)}finally{URL.revokeObjectURL(url)}
 let c=canvas(n,n),g=c.getContext('2d'),f=n/64;g.imageSmoothingEnabled=false;g.drawImage(im,0,0);
 if(n===h*2){
  function mirror(x,y,dx,dy,w,ht){g.save();g.translate((dx+w)*f,dy*f);g.scale(-1,1);g.drawImage(im,x*f,y*f,w*f,ht*f,0,0,w*f,ht*f);g.restore()}
  for(let [x,dx] of [[0,16],[40,32]]){
   mirror(x+4,16,dx+4,48,4,4);mirror(x+8,16,dx+8,48,4,4);
   for(let [from,to] of [[0,8],[4,4],[8,0],[12,12]])mirror(x+from,20,dx+to,52,4,12)
  }
 }
 const data=g.getImageData(0,0,n,n).data;
 let opaque=0,slim=0;
 for(let i=3;i<data.length;i+=4)if(data[i]>127)opaque++;
 if(!opaque)throw Error('This PNG is entirely transparent.');
 if(opaque===n*n)for(let [x,y,w,ht] of [[32,0,32,16],[0,32,64,16],[0,48,16,16],[48,48,16,16]])g.clearRect(x*f,y*f,w*f,ht*f);
 for(let j=20*f;j<32*f;j++)if(data[(j*n+54*f)*4+3]<128)slim++;
 const icon=skinIcon(c);
 const tag=(file.name||'').replace(/\.png$/i,'').replace(/[^ -~]/g,'').trim().slice(0,16);
 return {skin:{rgba:g.getImageData(0,0,n,n).data,size:n,icon},name:file.name,tag,off:false,arm:h===n&&(slim>9*f||slimPadding({size:n,rgba:data}))?'slim':'classic'}
}
function chooseFile(i){slotIndex=i;let input=$('file');input.value='';input.multiple=i<0;input.click()}
let lookupRequest=null;
function stopLookup(){
 lookupRequest?.abort();lookupRequest=null;
 $('target').disabled=$('skinSearch').disabled=$('find').disabled=false;
 $('find').textContent='Use skin'
}
function closePicker(){stopLookup();$('skinDialog').close()}
function choose(i){
 if(i<0)return chooseFile(i);
 if(!now)return;
 const sel=$('target');sel.replaceChildren();
 for(const j of slots()){
  const label=now.players.find(p=>p.slot===j).role;
  sel.add(new Option(label+(people[j].skin?' — '+people[j].name:''),String(j)))
 }
 sel.value=String(i);$('skinSearch').value='';$('lookupMessage').textContent='';
 $('skinDialog').showModal();$('skinSearch').focus()
}
$('byName').onclick=()=>choose(slots().find(j=>!people[j].skin&&!people[j].off)??slots()[0]);
$('dismiss').onclick=closePicker;
$('skinDialog').oncancel=stopLookup;
$('skinDialog').onclick=e=>{if(e.target===e.currentTarget){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePicker()}};
$('png').onclick=()=>{const i=Number($('target').value);closePicker();chooseFile(i)};
$('skinSearch').oninput=()=>{$('lookupMessage').textContent=''};
cleanInput($('skinSearch'));
$('skinSearch').onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('find').click()}
};
$('find').onclick=async e=>{
 e.preventDefault();
 if(lookupRequest)return;
 const name=$('skinSearch').value.trim(),slot=Number($('target').value),msg=$('lookupMessage');
 if(!/^[A-Za-z0-9_]{1,16}$/.test(name)){msg.textContent='Use up to 16 letters, numbers or underscores. Enter only the Java name.';return}
 const request=new AbortController();lookupRequest=request;
 const timer=setTimeout(()=>request.abort(),18000);
 const options={cache:'no-store',signal:request.signal,credentials:'omit',referrerPolicy:'no-referrer'};
 $('target').disabled=$('skinSearch').disabled=$('find').disabled=true;
 $('find').textContent='Finding…';msg.textContent='Looking up '+name+'…';
 try{
  const profile=await fetch('https://playerdb.co/api/player/minecraft/'+encodeURIComponent(name),options);
  if(profile.status===429)throw Error('Too many searches. Wait a moment or choose a skin PNG.');
  if(profile.status>=500)throw Error('The lookup service is unavailable. Try again or choose a skin PNG.');
  const account=await profile.json(),p=account.data?.player;
  if(account.code==='minecraft.invalid_username'||profile.status===404)throw Error('No Java player found. Check the spelling or choose a skin PNG.');
  const id=(p?.raw_id||p?.id||'').replaceAll('-','');
  if(!profile.ok||!account.success||!p||p.username?.toLowerCase()!==name.toLowerCase()||!/^[a-f0-9]{32}$/i.test(id))throw Error('Could not verify that username. Try again or choose a skin PNG.');
  msg.textContent='Loading '+p.username+'’s skin…';
  const hash=/^https?:\/\/textures\.minecraft\.net\/texture\/([a-f0-9]{56,64})$/i.exec(p.skin_texture||'')?.[1];
  const reply=await fetch('https://mc-heads.net/skin/'+(hash||id),options);
  if(!reply.ok)throw Error('Could not get this skin. Try again or choose a skin PNG.');
  const skin=await reply.blob();
  if(skin.size>2097152)throw Error('Unexpected skin size. Choose a skin PNG instead.');
  const result=await readSkin(skin);result.name=result.tag=p.username;
  try{
   const texture=p.properties.find(q=>q.name==='textures');
   const {SKIN:details,CAPE}=JSON.parse(atob(texture.value)).textures;
   if(details)result.arm=details.metadata?.model==='slim'?'slim':'classic';
   const capeId=/^https?:\/\/textures\.minecraft\.net\/texture\/([a-f0-9]{56,64})$/i.exec(CAPE?.url||'')?.[1];
   if(capeId){
    const cloth=await fetch('https://textures.minecraft.net/texture/'+capeId,{...options,signal:AbortSignal.any([request.signal,AbortSignal.timeout(3500)])});
    if(cloth.ok){
     const blob=await cloth.blob();
     if(blob.size<131072){
      const bitmap=await createImageBitmap(blob);
      if(bitmap.width===64&&bitmap.height===32||bitmap.width===22&&bitmap.height===17){
       const ctx=canvas(64,32).getContext('2d');
       ctx.drawImage(bitmap,0,0);result.skin.cape=ctx.getImageData(0,0,64,32).data
      }
      bitmap.close()
     }
    }
   }
  }catch{}
  if(lookupRequest!==request||request.signal.aborted)return;
  people[slot]=result;closePicker();refresh();alertText('Added '+result.name+' to player '+(slot+1)+'.')
 }catch(err){
  if(lookupRequest!==request)return;
  msg.textContent=request.signal.aborted?'The request timed out. Try again or choose a skin PNG.':err instanceof TypeError?'Could not connect. Check your internet or choose a skin PNG.':err.message
 }finally{clearTimeout(timer);if(lookupRequest===request){stopLookup();$('skinSearch').focus()}}
};
async function add(files,i){
 let list=Array.from(files),targets=i<0?slots().filter(j=>!people[j].skin&&!people[j].off):[i],issues=[];
 if(i<0&&list.length>targets.length)issues.push('Only empty slots were filled. Click a player to replace their skin.');
 for(let j=0;j<Math.min(list.length,targets.length);j++){
  try{people[targets[j]]=await readSkin(list[j])}catch(err){issues.push(list[j].name+' — '+err.message)}
 }
 alertText(issues.join(' '));refresh()
}
function highlight(i){
 if(i===hot)return;hot=i;
 const p=now?.players.find(p=>p.slot===i);
 if(!swapping)$('hint').textContent=p?p.role+(people[p.slot].tag?' · '+people[p.slot].tag:''):'Click a player or drop a PNG onto them.';
 for(let el of document.querySelectorAll('[data-slot]'))el.classList.toggle('hot',Number(el.dataset.slot)===i)
}
function findSlot(e){
 let pin=e.target.closest('.pin');if(pin)return Number(pin.dataset.slot);
 let rect=$('preview').getBoundingClientRect(),x=Math.floor((e.clientX-rect.left)*1600/rect.width),y=Math.floor((e.clientY-rect.top)*900/rect.height);
 return (hitmap?.[x+y*1600]||0)-1
}
function redraw(){if(now)drawStage($('preview'))}
function refresh(){
 if(!layouts)return;
 playerMemory.save();
 applyLayout();
 let count=castHere().filter(p=>p.skin&&!p.off).length;
 $('count').textContent=count+' / '+slots().length+' filled';$('clear').disabled=!castHere().some(p=>p.skin||p.off)&&!slots().some(i=>hasGear(gear[i]));$('many').disabled=!castHere().some(p=>!p.off&&!p.skin);
 $('restoreAll').hidden=!castHere().some(p=>p.off);
 $('openGear').disabled=castHere().every(p=>p.off);
 gearIcon($('openGear').querySelector('canvas'),'diamond_pickaxe');
 $('roster').replaceChildren();$('pins').replaceChildren();
 syncLineup();swapControls();
 slots().forEach(i=>{
  const user=people[i];
  let p=now.players.find(x=>x.slot===i),row=document.createElement('div');row.className='slot';row.dataset.slot=i;
  row.classList.toggle('together',isPartner(i));row.classList.toggle('chosen',swapping&&firstSwap===i);
  row.innerHTML='<button class="slotname"><span class="num"></span><span class="copy"><b></b><small></small></span></button>';
  row.querySelector('.num').append(user.skin&&!user.off?user.skin.icon:String(i+1).padStart(2,'0'));
  row.querySelector('b').textContent=p.role;
  row.querySelector('small').textContent=user.skin?user.name:'Choose skin';
  let pick=row.querySelector('.slotname');
  pick.title='Choose a skin for '+p.role;pick.setAttribute('aria-label',pick.title);
  pick.onclick=()=>choose(i);
  if(user.off){
   row.classList.add('inactive');
   let restore=document.createElement('button');restore.className='restore';restore.textContent='Restore';
   restore.setAttribute('aria-label','Restore '+p.role);
   restore.onclick=()=>{user.off=false;alertText('');refresh()};row.append(restore);
   if(user.skin||hasGear(gear[i])){
    const forget=document.createElement('button');forget.className='smallbtn forget';forget.textContent='Forget';
    forget.setAttribute('aria-label','Forget player '+(i+1)+' and their gear');
    forget.onclick=()=>clearPlayers(i);row.append(forget)
   }
  }else if(user.skin){
   row.classList.add('filled');
   pick.querySelector('.copy').hidden=true;
   const details=document.createElement('div'),label=document.createElement('label'),tag=document.createElement('input');
   details.className='details';label.textContent=(i+1)+' · Name tag';tag.id=label.htmlFor='tag-'+i;
   tag.value=user.tag;tag.maxLength=16;tag.className='tagname';tag.placeholder='No tag';cleanInput(tag);
   tag.oninput=()=>{user.tag=tag.value;playerMemory.save();if(isPartner(i)){for(const field of pairFields){const opt=Array.from(field.options).find(o=>Number(o.value)===i);if(opt)opt.textContent=user.tag.trim()?(i+1)+' · '+user.tag.trim():p.role}}requestAnimationFrame(redraw)};
   tag.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();tag.blur();redraw()}};details.append(label,tag);row.append(details);
   let sel=document.createElement('select');sel.setAttribute('aria-label','Arm style for player '+(i+1));sel.innerHTML='<option value="classic">Classic</option><option value="slim">Slim</option>';sel.value=user.arm;
   sel.onchange=()=>{user.arm=sel.value;playerMemory.save();redraw()};row.append(sel)
  }else{
   const plus=document.createElement('button');plus.className='add key';plus.textContent='+';
   plus.title='Add skin to '+p.role;plus.setAttribute('aria-label',plus.title);plus.onclick=()=>choose(i);row.append(plus)
  }
  if(!user.off){
   row.append(gearButton(i));
   let a=document.createElement('button');a.className='add remove key';a.textContent='×';
   a.title='Hide '+p.role;a.setAttribute('aria-label',a.title);a.onclick=()=>{user.off=true;alertText('');refresh()};row.append(a);
  }
  row.onpointerenter=()=>highlight(i);row.onpointerleave=()=>highlight(-1);
  row.ondragover=e=>{e.preventDefault();highlight(i)};row.ondragleave=()=>highlight(-1);
  row.ondrop=e=>{e.preventDefault();highlight(-1);add(e.dataTransfer.files,i)};
  $('roster').append(row);
  if(!user.off&&(swapping||!user.skin&&$('guides').checked)){
   let pin=document.createElement('button');pin.className='pin';pin.dataset.slot=i;pin.textContent=i+1;pin.classList.toggle('chosen',swapping&&firstSwap===i);
   pin.classList.toggle('together',isPartner(i));
   pin.style.left=p.pinX/38.4+'%';pin.style.top=p.pinY/21.6+'%';pin.title=p.role+(people[p.slot].tag?' · '+people[p.slot].tag:'');pin.setAttribute('aria-label',(swapping?'Swap position of ':'Choose a skin for ')+p.role);$('pins').append(pin)
  }
 });
 hot=-2;highlight(-1);redraw()
}


async function loadSceneData(entry){
 if(!entry.file)return entry;
 const response=await fetch(entry.file);
 if(!response.ok)throw Error('Scene unavailable');
 const body=response.body.pipeThrough(new DecompressionStream('gzip'));
 return new Response(body).json()
}
async function switchScene(i,focus=false){
 const n=++seq;
 $('wait').hidden=false;$('wait').textContent='Opening '+pack[i].name+'…';$('save').disabled=true;
 try{
  const [data]=await Promise.all([loadSceneData(pack[i]),kitReady,playerMemory.opened]);
  if(n!==seq)return;
  const [result,room]=await Promise.all([openScene(i,false,null,data),unpackSetDepth(data.setDepth)]);
  result.setDepth=room;
  const couple=data.couple?await openScene(i,true,result.bg,data):null;
  if(n!==seq)return;
  if(couple)couple.setDepth=room;
  if(draftGear)closeGear(false);
  swapping=false;firstSwap=-1;layouts={group:result,couple};now=result;sceneIndex=i;
  lastScene.set(sceneCapacity(pack[i]),i);showRail(i);
  if(pack[i].file&&(i||location.hash)){
    try{history.replaceState(history.state,'',sceneHash(pack[i]))}catch{}
  }
  document.querySelectorAll('.card').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)});
  alertText('');refresh();$('sceneName').textContent=pack[i].name;$('wait').hidden=true;$('save').disabled=false;
  if(focus)presentStage()
 }catch(err){
  if(n!==seq)return;
  const msg=navigator.onLine?'Couldn’t load '+pack[i].name+'. Select the scene to try again.':'That scene is offline. Choose one you’ve opened before or reconnect to download it.';
  if(now){$('wait').hidden=true;$('save').disabled=false;$('hint').textContent=msg}
  else {$('wait').textContent=msg}
  alertText(msg)
 }
}
$('file').onchange=e=>add(e.target.files,slotIndex);
$('guides').onchange=refresh;$('depth').onchange=$('tags').onchange=redraw;
$('outer').onchange=()=>{$('depth').disabled=!$('outer').checked;redraw()};
$('restoreAll').textContent='Restore all players';
$('restoreAll').onclick=()=>{castHere().forEach(p=>p.off=false);alertText('');refresh()};
function clearPlayers(slot=null){
 const old=people.slice(),oldGear=gear.slice(),affected=slot===null?slots().slice():[slot];
 people.forEach((p,i)=>{
  if(affected.includes(i)){people[i]=blank();gear[i]=emptyGear()}
 });
 refresh();alertText(slot===null?'Selected skins and gear cleared. ':'Player '+(slot+1)+' forgotten. ');
 const undo=document.createElement('button');undo.textContent='Undo';undo.className='smallbtn';
 undo.onclick=()=>{
  old.forEach((p,i)=>{if(affected.includes(i)){gear[i]=oldGear[i];people[i]=p}});
  alertText('');refresh()
 };
 $('status').append(undo)
}
$('clear').onclick=()=>clearPlayers();
$('many').onclick=()=>{if(now)choose(-1)};
$('stage').onclick=e=>{if(!now)return;let i=findSlot(e);if(swapping)choosePosition(i);else if(i>=0)choose(i)};
$('stage').onpointermove=e=>{let i=findSlot(e);$('stage').style.cursor=i<0?'default':'pointer';highlight(i)};
$('stage').onpointerleave=()=>highlight(-1);
$('stage').ondragover=e=>{e.preventDefault();$('stage').classList.add('drag');highlight(findSlot(e))};
$('stage').ondragleave=()=>{$('stage').classList.remove('drag');highlight(-1)};
$('stage').ondrop=e=>{e.preventDefault();if(!now)return;$('stage').classList.remove('drag');let i=findSlot(e);highlight(-1);add(e.dataTransfer.files,e.dataTransfer.files.length>1?-1:i)};
for(let t of ['dragover','drop'])document.addEventListener(t,e=>e.preventDefault());
$('save').onclick=async()=>{
 if(!now)return;
 let b=$('save'),label=b.innerHTML;
 b.disabled=true;b.textContent='Saving…';
 try{
  await new Promise(ok=>setTimeout(ok,50));
  let c=canvas(3840,2160);drawStage(c,true);
  let filename=now.name.replaceAll(' ','-')+'-4K.png';
  const blob=await new Promise(ok=>c.toBlob(ok,'image/png'));
  if(!blob)throw Error('PNG export failed. Try another browser.');
  const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),45000);
  c.width=1;alertText('Saved '+filename+' with '+castHere().filter(p=>p.skin&&!p.off).length+' of '+slots().length+' players.')
 }catch(err){alertText(err.message)}
 finally{b.disabled=false;b.innerHTML=label}
};
pack.forEach((s,i)=>{
 let b=document.createElement('button');b.className='card';let image=document.createElement('img');image.alt='';image.src=s.cover||'data:image/webp;base64,'+s.thumb;
 let name=document.createElement('span');name.textContent=s.name;b.append(image,name);b.onclick=()=>switchScene(i,true);$('themes').append(b)
});
function sceneHash(scene){return '#'+scene.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}
function openLinkedScene(){
 const index=pack.findIndex(scene=>sceneHash(scene)===location.hash.toLowerCase());
 if(pack.length){showRail(Math.max(0,index));switchScene(Math.max(0,index))}
}
addEventListener('hashchange',openLinkedScene);
openLinkedScene();

// Keep the editor and reusable templates offline. Skins stay in this window.
let installPrompt;
const installButton=$('install'),offlineButton=$('offline');
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
installButton.hidden=!!standalone();
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();installPrompt=e;installButton.hidden=false;
});
window.addEventListener('appinstalled',()=>{installButton.hidden=true;installPrompt=null;$('installHelp').close()});
installButton.onclick=async()=>{
 if(!installPrompt){$('installHelp').showModal();return}
 const prompt=installPrompt;installPrompt=null;
 await prompt.prompt();await prompt.userChoice;
};
$('closeHelp').onclick=()=>$('installHelp').close();
if('serviceWorker' in navigator&&isSecureContext){
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(()=>{
  offlineButton.disabled=false
 }).catch(()=>{$('offlineState').textContent='Open the site in a regular browser window to save scenes offline.'})
}else{offlineButton.hidden=true}
offlineButton.onclick=async()=>{
 offlineButton.disabled=true;
 const status=$('offlineState');
 try{
  const ready=await navigator.serviceWorker.ready;
  const channel=new MessageChannel();
  const done=new Promise((resolve,reject)=>{
   let timer;
   function reset(){clearTimeout(timer);timer=setTimeout(()=>reject(Error('Timeout')),90000)}
   reset();
   channel.port1.onmessage=({data})=>{
    if(data.error){clearTimeout(timer);reject(Error('Not saved'));return}
    status.textContent='Saving '+data.count+' of '+pack.length+' scenes…';
    reset();
    if(data.count===pack.length){clearTimeout(timer);resolve()}
   };
  });
  ready.active.postMessage('offline',[channel.port2]);
  await done;
  status.textContent='All '+pack.length+' scenes are ready offline on this device.';
  offlineButton.textContent='Saved offline';
 }catch(e){
  offlineButton.disabled=false;status.textContent='Couldn’t save all the scenes. Check your connection and available storage, then try again.';
 }
};
