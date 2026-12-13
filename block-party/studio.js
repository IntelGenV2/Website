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
  "file": "scenes/arena.bin",
  "cover": "scenes/arena.webp",
  "size": 3286220,
  "version": "a3be43ae4f01"
 },
 {
  "name": "Pillow Fort",
  "file": "scenes/slumber.bin",
  "cover": "scenes/slumber.webp",
  "size": 3547253,
  "version": "9acdf96dd358"
 },
 {
  "name": "Free Fall",
  "file": "scenes/drop.bin",
  "cover": "scenes/drop.webp",
  "size": 3388371,
  "version": "d836636598c5"
 },
 {
  "name": "Splash Tag",
  "file": "scenes/splash.bin",
  "cover": "scenes/splash.webp",
  "size": 3684345,
  "version": "96f16e865a01"
 },
 {
  "name": "Redstone Rapids",
  "file": "scenes/workshop.bin",
  "cover": "scenes/workshop.webp",
  "size": 4036057,
  "version": "89bff2b45dcd"
 },
 {
  "name": "Midnight Matinee",
  "file": "scenes/theater.bin",
  "cover": "scenes/theater.webp",
  "size": 3421993,
  "version": "ae8e6263eaf8"
 },
 {
  "name": "Lantern Crossing",
  "file": "scenes/festival.bin",
  "cover": "scenes/festival.webp",
  "size": 3241209,
  "version": "3f91e17fa8db"
 },
 {
  "name": "Amethyst Express",
  "file": "scenes/mine.bin",
  "cover": "scenes/mine.webp",
  "size": 4028941,
  "version": "4d34efc2f07b"
 },
 {
  "name": "Snowfall Lodge",
  "file": "scenes/snow.bin",
  "cover": "scenes/snow.webp",
  "size": 3243580,
  "version": "809a17d7b5f8"
 },
 {
  "name": "Portal Run",
  "file": "scenes/nether.bin",
  "cover": "scenes/nether.webp",
  "size": 3429550,
  "version": "fe6fb2f9bcb6"
 },
 {
  "name": "Last Train Out",
  "file": "scenes/train.bin",
  "cover": "scenes/train.webp",
  "size": 2540651,
  "version": "85289ceaa78b"
 },
 {
  "name": "First Night",
  "file": "scenes/firstnight.bin",
  "cover": "scenes/firstnight.webp",
  "size": 2655637,
  "version": "64c65008bdde"
 },
 {
  "name": "Ice Boat Grand Prix",
  "file": "scenes/prix.bin",
  "cover": "scenes/prix.webp",
  "size": 2249415,
  "version": "a7abe6106f7f"
 },
 {
  "name": "The Floor Is Lava",
  "file": "scenes/lava.bin",
  "cover": "scenes/lava.webp",
  "size": 2743057,
  "version": "2c257d19780b"
 },
 {
  "name": "Fireworks on the Roof",
  "file": "scenes/roof.bin",
  "cover": "scenes/roof.webp",
  "size": 3703536,
  "version": "683f4758a390"
 },
 {
  "name": "The Gang",
  "file": "scenes/gang.bin",
  "cover": "scenes/gang.webp",
  "size": 2529917,
  "version": "4440ac295b21"
 },
 {
  "name": "You Said Starter Base",
  "file": "scenes/fort.bin",
  "cover": "scenes/fort.webp",
  "size": 3213030,
  "version": "f5791e04a43e"
 },
 {
  "name": "Everybody Sneak",
  "file": "scenes/sneak.bin",
  "cover": "scenes/sneak.webp",
  "size": 2420261,
  "version": "4f602de1a3ad"
 },
 {
  "name": "Aquarium After Hours",
  "file": "scenes/aquarium.bin",
  "cover": "scenes/aquarium.webp",
  "size": 3646880,
  "version": "dc74fc2c369c"
 },
 {
  "name": "Last Hoop Wins",
  "file": "scenes/hoops.bin",
  "cover": "scenes/hoops.webp",
  "size": 2334504,
  "version": "4d50a116a37e"
 },
 {
  "name": "The Map Room",
  "file": "scenes/maproom.bin",
  "cover": "scenes/maproom.webp",
  "size": 3964806,
  "version": "9ca8c5e08d6c"
 },
 {
  "name": "Chicken Delivery",
  "file": "scenes/chickens.bin",
  "cover": "scenes/chickens.webp",
  "size": 2759262,
  "version": "2b5eb7e5e9d9"
 }
];
const letters={"0":[5,14,17,25,21,19,17,14,0],"1":[5,4,6,4,4,4,4,31,0],"2":[5,14,17,16,12,2,17,31,0],"3":[5,14,17,16,12,16,17,14,0],"4":[5,24,20,18,17,31,16,16,0],"5":[5,31,1,15,16,16,17,14,0],"6":[5,12,2,1,15,17,17,14,0],"7":[5,31,17,16,8,4,4,4,0],"8":[5,14,17,17,14,17,17,14,0],"9":[5,14,17,17,30,16,8,6,0]," ":[3,0,0,0,0,0,0,0,0],"!":[1,1,1,1,1,1,0,1,0],"\"":[3,5,5,0,0,0,0,0,0],"#":[5,10,10,31,10,31,10,10,0],"$":[5,4,30,1,14,16,15,4,0],"%":[5,17,9,8,4,2,18,17,0],"&":[5,4,10,4,22,13,9,22,0],"'":[1,1,1,0,0,0,0,0,0],"(":[3,4,2,1,1,1,2,4,0],")":[3,1,2,4,4,4,2,1,0],"*":[3,5,2,5,0,0,0,0,0],"+":[5,0,4,4,31,4,4,0,0],",":[1,0,0,0,0,0,0,1,1],"-":[5,0,0,0,31,0,0,0,0],".":[1,0,0,0,0,0,0,1,0],"/":[5,16,8,8,4,2,2,1,0],":":[1,0,0,1,0,0,0,1,0],";":[1,0,0,1,0,0,0,1,1],"\u003c":[4,8,4,2,1,2,4,8,0],"=":[5,0,0,31,0,0,31,0,0],">":[4,1,2,4,8,4,2,1,0],"?":[5,14,17,16,8,4,0,4,0],"@":[6,0,30,33,45,37,61,1,30],"A":[5,14,17,31,17,17,17,17,0],"B":[5,15,17,15,17,17,17,15,0],"C":[5,14,17,1,1,1,17,14,0],"D":[5,15,17,17,17,17,17,15,0],"E":[5,31,1,7,1,1,1,31,0],"F":[5,31,1,7,1,1,1,1,0],"G":[5,30,1,25,17,17,17,14,0],"H":[5,17,17,31,17,17,17,17,0],"I":[3,7,2,2,2,2,2,7,0],"J":[5,16,16,16,16,16,17,14,0],"K":[5,17,9,7,9,17,17,17,0],"L":[5,1,1,1,1,1,1,31,0],"M":[5,17,27,21,17,17,17,17,0],"N":[5,17,19,21,25,17,17,17,0],"O":[5,14,17,17,17,17,17,14,0],"P":[5,15,17,15,1,1,1,1,0],"Q":[5,14,17,17,17,17,9,22,0],"R":[5,15,17,15,17,17,17,17,0],"S":[5,30,1,14,16,16,17,14,0],"T":[5,31,4,4,4,4,4,4,0],"U":[5,17,17,17,17,17,17,14,0],"V":[5,17,17,17,17,10,10,4,0],"W":[5,17,17,17,17,21,27,17,0],"X":[5,17,10,4,10,17,17,17,0],"Y":[5,17,10,4,4,4,4,4,0],"Z":[5,31,16,8,4,2,1,31,0],"[":[3,7,1,1,1,1,1,7,0],"\\":[5,1,2,2,4,8,8,16,0],"]":[3,7,4,4,4,4,4,7,0],"^":[5,4,10,17,0,0,0,0,0],"_":[5,0,0,0,0,0,0,0,31],"`":[2,1,2,0,0,0,0,0,0],"a":[5,0,0,14,16,30,17,30,0],"b":[5,1,1,13,19,17,17,15,0],"c":[5,0,0,14,17,1,17,14,0],"d":[5,16,16,22,25,17,17,30,0],"e":[5,0,0,14,17,31,1,30,0],"f":[4,12,2,15,2,2,2,2,0],"g":[5,0,0,30,17,17,30,16,15],"h":[5,1,1,13,19,17,17,17,0],"i":[1,1,0,1,1,1,1,1,0],"j":[5,16,0,16,16,16,17,17,14],"k":[4,1,1,9,5,3,5,9,0],"l":[2,1,1,1,1,1,1,2,0],"m":[5,0,0,11,21,21,17,17,0],"n":[5,0,0,15,17,17,17,17,0],"o":[5,0,0,14,17,17,17,14,0],"p":[5,0,0,13,19,17,15,1,1],"q":[5,0,0,22,25,17,30,16,16],"r":[5,0,0,13,19,1,1,1,0],"s":[5,0,0,30,1,14,16,15,0],"t":[3,2,2,7,2,2,2,4,0],"u":[5,0,0,17,17,17,17,30,0],"v":[5,0,0,17,17,17,10,4,0],"w":[5,0,0,17,17,21,21,30,0],"x":[5,0,0,17,10,4,10,17,0],"y":[5,0,0,17,17,17,30,16,15],"z":[5,0,0,31,8,4,2,31,0],"{":[3,4,2,2,1,2,2,4,0],"|":[1,1,1,1,1,1,1,1,0],"}":[3,1,2,2,4,2,2,1,0],"~":[6,38,25,0,0,0,0,0,0]}, $=id=>document.getElementById(id);
const blank=(off=false)=>({skin:null,arm:'classic',name:'',tag:'',off});
const people=Array.from({length:10},()=>blank());
let now=null,sceneIndex=-1,hitmap,hot=-1,slotIndex=0,seq=0;
let layouts=null,partners=[0,1],paired=false;
const pairFields=[$('partnerA'),$('partnerB')];
function isPartner(i){return paired&&partners.includes(i)}
function applyLayout(){
 if(!layouts)return;
 const active=people.flatMap((p,i)=>p.off?[]:[i]);
 if(partners.some(i=>people[i].off)||active.length<2)$('couple').checked=false;
 $('couple').disabled=!layouts.couple||active.length<2;
 $('pairPanel').hidden=!layouts.couple;
 paired=!!layouts.couple&&$('couple').checked;
 $('pairChoices').hidden=!paired;$('pairHint').hidden=paired;
 $('pairHint').textContent=active.length<2?'Restore two players to enable this pose.':'Choose two players to pose together.';
 $('pairPanel').classList.toggle('active',paired);
 now=paired?layouts.couple:layouts.group;
 const order=people.map((p,i)=>i);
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
  const available=people.flatMap((p,i)=>p.off?[]:[i]);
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
const kit={"armor":["leather","chainmail","iron","copper","gold","diamond","netherite"],"pieces":["helmet","chestplate","leggings","boots"],"materials":["wooden","stone","copper","iron","golden","diamond","netherite"],"tools":["pickaxe","shovel","axe","hoe"],"extra":["shears","brush","fishing_rod","spyglass","compass_16","clock_00","lead","bucket","water_bucket","lava_bucket","milk_bucket","torch","lantern","book","apple","bread","cookie","melon_slice","poppy","firework_rocket"],"held":{"wooden_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"shears":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"brush":[[[0,4,0],[0,0,45],[0.9,0.9,0.9]],[[0,4,0],[0,0,-45],[0.9,0.9,0.9]]],"fishing_rod":[[[0,4,2.5],[0,90,55],[0.85,0.85,0.85]],[[0,4,2.5],[0,-90,-55],[0.85,0.85,0.85]]],"spyglass":[[[0,-2,0],[0,0,0],[1,1,1]],[[0,-2,0],[0,0,0],[1,1,1]]],"compass_16":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"clock_00":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lead":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"water_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lava_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"milk_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"torch":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lantern":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"book":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"apple":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bread":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"cookie":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"melon_slice":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"poppy":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"firework_rocket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]]},"scope":[{"lo":[7,8.5,7],"hi":[9,13.5,9],"faces":{"north":[0,2,2,7],"east":[0,2,2,7],"south":[0,2,2,7],"west":[0,2,2,7],"up":[0,0,2,2]}},{"lo":[6.9,2.4,6.9],"hi":[9.1,8.6,9.1],"faces":{"north":[0,7,2,13],"east":[0,7,2,13],"south":[0,7,2,13],"west":[0,7,2,13],"up":[0,5,2,7],"down":[0,13,2,15]}}],"offsets":{"humanoid_leather":[0,0],"humanoid_leggings_leather":[64,0],"humanoid_chainmail":[128,0],"humanoid_leggings_chainmail":[192,0],"humanoid_iron":[0,32],"humanoid_leggings_iron":[64,32],"humanoid_copper":[128,32],"humanoid_leggings_copper":[192,32],"humanoid_gold":[0,64],"humanoid_leggings_gold":[64,64],"humanoid_diamond":[128,64],"humanoid_leggings_diamond":[192,64],"humanoid_netherite":[0,96],"humanoid_leggings_netherite":[64,96],"humanoid_leather_overlay":[128,96],"humanoid_leggings_leather_overlay":[192,96],"humanoid_turtle_scute":[0,128],"humanoid_elytra":[64,128],"slot_helmet":[0,160],"slot_chestplate":[16,160],"slot_leggings":[32,160],"slot_boots":[48,160],"slot_pickaxe":[64,160],"leather_helmet":[80,160],"leather_chestplate":[96,160],"leather_leggings":[112,160],"leather_boots":[128,160],"chainmail_helmet":[144,160],"chainmail_chestplate":[160,160],"chainmail_leggings":[176,160],"chainmail_boots":[192,160],"iron_helmet":[208,160],"iron_chestplate":[224,160],"iron_leggings":[240,160],"iron_boots":[0,176],"copper_helmet":[16,176],"copper_chestplate":[32,176],"copper_leggings":[48,176],"copper_boots":[64,176],"gold_helmet":[80,176],"gold_chestplate":[96,176],"gold_leggings":[112,176],"gold_boots":[128,176],"diamond_helmet":[144,176],"diamond_chestplate":[160,176],"diamond_leggings":[176,176],"diamond_boots":[192,176],"netherite_helmet":[208,176],"netherite_chestplate":[224,176],"netherite_leggings":[240,176],"netherite_boots":[0,192],"turtle_helmet":[16,192],"wooden_pickaxe":[32,192],"stone_pickaxe":[48,192],"copper_pickaxe":[64,192],"iron_pickaxe":[80,192],"golden_pickaxe":[96,192],"diamond_pickaxe":[112,192],"netherite_pickaxe":[128,192],"wooden_shovel":[144,192],"stone_shovel":[160,192],"copper_shovel":[176,192],"iron_shovel":[192,192],"golden_shovel":[208,192],"diamond_shovel":[224,192],"netherite_shovel":[240,192],"wooden_axe":[0,208],"stone_axe":[16,208],"copper_axe":[32,208],"iron_axe":[48,208],"golden_axe":[64,208],"diamond_axe":[80,208],"netherite_axe":[96,208],"wooden_hoe":[112,208],"stone_hoe":[128,208],"copper_hoe":[144,208],"iron_hoe":[160,208],"golden_hoe":[176,208],"diamond_hoe":[192,208],"netherite_hoe":[208,208],"shears":[224,208],"brush":[240,208],"fishing_rod":[0,224],"spyglass":[16,224],"spyglass_model":[32,224],"compass_16":[48,224],"clock_00":[64,224],"lead":[80,224],"bucket":[96,224],"water_bucket":[112,224],"lava_bucket":[128,224],"milk_bucket":[144,224],"torch":[160,224],"lantern":[176,224],"book":[192,224],"apple":[208,224],"bread":[224,224],"cookie":[240,224],"melon_slice":[0,240],"poppy":[16,240],"firework_rocket":[32,240],"glint_armor":[0,256],"glint_item":[128,256]},"atlas":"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"};
const equipmentSlots=[...kit.pieces,'right','left'];
const emptyGear=()=>({helmet:'',chestplate:'',leggings:'',boots:'',right:'',left:'',rightGrip:{},leftGrip:{},dye:'#a06540',enchanted:false});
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
function armorTex(tier,legs,x,y,dye){
 const skin=legs?'humanoid_leggings_':'humanoid_';
 const base=kitPixel(skin+tier,x,y);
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
 const key=arm+JSON.stringify(outfit);
 if(player.gearCache?.key===key)return player.gearCache;
 const frames=now.rig.frames[player.spot],lens=now.rig.focal,verts=[],tris=[],colors=[],glint=[];
 const dye=outfit.dye.slice(1).match(/../g).map(h=>parseInt(h,16));
 const project=(ref,x,y,z)=>{
  const [o,a,b,c]=ref;
  const d=o[2]+a[2]*x+b[2]*y+c[2]*z,f=lens/d;
  return [1920+(o[0]+a[0]*x+b[0]*y+c[0]*z)*f,1080+(o[1]+a[1]*x+b[1]*y+c[1]*z)*f,(d-now.zMin)*now.zFactor]
 };
 function face(points,pixel,light,brightness,tx,ty,item=false){
  let at=verts.length/5;
  for(let j=0;j<4;j++){
   const v=points[j];
   let u=0,w=0;
   if(outfit.enchanted){
    const x=(tx+(j===1||j===2?1:0))*(item?4:.32),y=(ty+(j>=2?1:0))*(item?4:.64);
    u=x*.98480775-y*.17364818;w=x*.17364818+y*.98480775
   }
   verts.push(v[0],v[1],v[2],u,w)
  }
  tris.push(at,at+1,at+2,at,at+2,at+3);
  if(outfit.enchanted)glint.push(item?128:0,item?128:0);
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
    const tex=armorTex(tier,slot==='leggings',uv[0]+du+i,uv[1]+dv+j,dye);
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
 if(now.rig.wings){
  const light=shadeAt(player,22,23);
  for(const q of now.rig.wings){
   const [o,a,,b]=q;
   const width=Math.round(Math.hypot(a[3]-o[3],a[4]-o[4]));
   const height=Math.round(Math.hypot(b[3]-o[3],b[4]-o[4]));
   if(!width||!height)continue;
   const at=(i,j,k)=>o[k]+(a[k]-o[k])*i/width+(b[k]-o[k])*j/height;
   const point=(i,j)=>project(frames.Body,at(i,j,0),at(i,j,1),at(i,j,2));
   for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const u=Math.floor(at(x+.5,y+.5,3)),v=Math.floor(at(x+.5,y+.5,4));
    const px=kitPixel('humanoid_elytra',u,v);
    if(px)face([point(x,y),point(x+1,y),point(x+1,y+1),point(x,y+1)],px,light,width>4&&height>4?1.08:.74,u,v)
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
      face([at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)],kitPixel('spyglass_model',i,j),lit,key==='down'?.72:1,i,j,true)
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
   face(front,rgb,lit,1,x,y,true);face(back,rgb,lit,1,x,y,true);
   for(let j=0;j<4;j++){
    const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][j];
    if(!get(x+dx,y+dy)){
     const n=(j+1)%4;
     face([front[j],front[n],back[n],back[j]],rgb,lit,[.94,.77,.62,.79][j],x,y,true)
    }
   }
  }
 }
 const data={key,player,pos:new Float32Array(verts),tri:new Uint32Array(tris),paint:new Uint32Array(colors),glint:outfit.enchanted?new Uint8Array(glint):null,ranges:[[0,colors.length]]};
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
 const eq=draftGear[gearSlot];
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
 $('gearPlayer').value=String(gearSlot);
 for(const slot of equipmentSlots){
  $('gear-'+slot).value=eq[slot];
  const hand=slot==='left'||slot==='right';
  gearIcon($('icon-'+slot),hand?eq[slot]||'slot_pickaxe':armorIcon(eq[slot],slot));
  }
 refreshGrip();
 const same=kit.pieces.every(k=>eq[k]===eq.helmet);
 $('setName').textContent=same?(eq.helmet?gearName(eq.helmet)+' set':'No armor'):'Mixed armor';
 for(const b of $('gearSets').children)b.setAttribute('aria-pressed',String(same&&b.dataset.tier===eq.helmet));
 $('gearGlint').checked=eq.enchanted;
 $('dyeControl').hidden=!kit.pieces.some(k=>eq[k]==='leather');
 $('leatherColor').value=eq.dye;
 $('swapTools').disabled=!eq.right&&!eq.left;
 $('clearGear').disabled=!hasGear(eq)&&!eq.enchanted;
 $('gearHint').textContent=people[gearSlot].skin?'Gear stays with this player across scenes.':'Add a skin to include this player in your wallpaper.';
 requestGearPreview()
}
function openGear(i){
 if(!now||!kitPixels||i<0||people[i].off)return;
 if(!$('gearSets').children.length)buildGearControls();
 draftGear=structuredClone(gear);gearSlot=i;gripHand=null;
 const list=$('gearPlayer');list.replaceChildren();
 people.forEach((p,j)=>{if(!p.off)list.add(new Option('Player '+(j+1)+(p.skin&&p.tag?' · '+p.tag:''),String(j)))});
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
 const filled=people.findIndex(p=>p.skin&&!p.off);
 openGear(filled>=0?filled:people.findIndex(p=>!p.off))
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
 return {size,rgba,icon:skinIcon(surface)}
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
     p.arm=row.arm==='slim'||(!saved.armMapping&&slimPadding(p.skin))?'slim':'classic'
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
    if(s)store.put({id:i,size:s.size,rgba:s.rgba});
    else store.delete(i)
   });
   store.put({id:'players',remember,armMapping:2,rows:state});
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
 const opaque=(x,y)=>tex.rgba[4*(y*N+x)+3]>=100;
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
 for(const p of shown)if(now.rig.wings||hasGear(outfits[p.slot]))fields.push(gearMesh(p,outfits[p.slot],people[p.slot].arm));
 const {setDepth,zMin,zFactor}=now;
 let zbuf=new Float32Array(sw*bucket*scale),block=new Uint32Array(sw*bucket*scale);
 for(let start=0;start<H;start+=bucket){
  let hh=Math.min(bucket,H-start)*scale;zbuf.fill(65536);block.fill(0);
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
      block[pix]=glint?glintPixel(paint[t/3],w*pos[a+3]+u*pos[b+3]+v*pos[c+3],w*pos[a+4]+u*pos[b+4]+v*pos[c+4],glint[t/3]):paint[t/3];zbuf[pix]=z;
      if(!save)hitmap[pix]=p.slot+1;
      continue
     }
     let su=Math.max(0,Math.min(.9999999,w*pos[a+3]+u*pos[b+3]+v*pos[c+3])),sv=Math.max(0,Math.min(.9999999,w*pos[a+4]+u*pos[b+4]+v*pos[c+4]));
     let idx=4*((su*edge|0)+(sv*edge|0)*edge);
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
 $('target').disabled=$('username').disabled=$('find').disabled=false;
 $('find').textContent='Use skin'
}
function closePicker(){stopLookup();$('skinDialog').close()}
function choose(i){
 if(i<0)return chooseFile(i);
 if(!now)return;
 const sel=$('target');sel.replaceChildren();
 for(let j=0;j<people.length;j++){
  const label=now.players.find(p=>p.slot===j).role;
  sel.add(new Option(label+(people[j].skin?' — '+people[j].name:''),String(j)))
 }
 sel.value=String(i);$('username').value='';$('lookupMessage').textContent='';
 $('skinDialog').showModal();$('username').focus()
}
$('byName').onclick=()=>choose(Math.max(0,people.findIndex(u=>!u.skin&&!u.off)));
$('dismiss').onclick=closePicker;
$('skinDialog').oncancel=stopLookup;
$('skinDialog').onclick=e=>{if(e.target===e.currentTarget){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePicker()}};
$('png').onclick=()=>{const i=Number($('target').value);closePicker();chooseFile(i)};
$('username').oninput=()=>{$('lookupMessage').textContent=''};
$('searchForm').onsubmit=async e=>{
 e.preventDefault();
 if(lookupRequest)return;
 const name=$('username').value.trim(),slot=Number($('target').value),msg=$('lookupMessage');
 if(!/^[A-Za-z0-9_]{1,16}$/.test(name)){msg.textContent='Use up to 16 letters, numbers or underscores. Enter only the Java name.';return}
 const request=new AbortController();lookupRequest=request;
 const timer=setTimeout(()=>request.abort(),18000);
 const options={cache:'no-store',signal:request.signal,credentials:'omit',referrerPolicy:'no-referrer'};
 $('target').disabled=$('username').disabled=$('find').disabled=true;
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
   const details=JSON.parse(atob(texture.value)).textures.SKIN;
   if(details)result.arm=details.metadata?.model==='slim'?'slim':'classic'
  }catch{}
  if(lookupRequest!==request||request.signal.aborted)return;
  people[slot]=result;closePicker();refresh();alertText('Added '+result.name+' to player '+(slot+1)+'.')
 }catch(err){
  if(lookupRequest!==request)return;
  msg.textContent=request.signal.aborted?'The request timed out. Try again or choose a skin PNG.':err instanceof TypeError?'Could not connect. Check your internet or choose a skin PNG.':err.message
 }finally{clearTimeout(timer);if(lookupRequest===request){stopLookup();$('username').focus()}}
};
async function add(files,i){
 let list=Array.from(files),targets=i<0?people.flatMap((p,j)=>p.skin||p.off?[]:[j]):[i],issues=[];
 if(i<0&&list.length>targets.length)issues.push('Only empty slots were filled. Click a player to replace their skin.');
 for(let j=0;j<Math.min(list.length,targets.length);j++){
  try{people[targets[j]]=await readSkin(list[j])}catch(err){issues.push(list[j].name+' — '+err.message)}
 }
 alertText(issues.join(' '));refresh()
}
function highlight(i){
 if(i===hot)return;hot=i;
 const p=now?.players.find(p=>p.slot===i);
 $('hint').textContent=p?p.role+(people[p.slot].tag?' · '+people[p.slot].tag:''):'Click a player or drop a PNG onto them.';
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
 let count=people.filter(p=>p.skin&&!p.off).length;
 $('count').textContent=count+' / 10 filled';$('clear').disabled=!people.some(p=>p.skin||p.off)&&!gear.some(hasGear);$('many').disabled=!people.some(p=>!p.off&&!p.skin);
 $('restoreAll').hidden=!people.some(p=>p.off);
 $('openGear').disabled=people.every(p=>p.off);
 gearIcon($('openGear').querySelector('canvas'),'diamond_pickaxe');
 $('roster').replaceChildren();$('pins').replaceChildren();
 people.forEach((user,i)=>{
  let p=now.players.find(x=>x.slot===i),row=document.createElement('div');row.className='slot';row.dataset.slot=i;
  row.classList.toggle('together',isPartner(i));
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
   tag.value=user.tag;tag.maxLength=16;tag.className='tagname';tag.placeholder='No tag';tag.autocomplete='off';tag.spellcheck=false;
   tag.oninput=()=>{user.tag=tag.value;playerMemory.save();if(isPartner(i)){for(const field of pairFields){const opt=Array.from(field.options).find(o=>Number(o.value)===i);if(opt)opt.textContent=user.tag.trim()?(i+1)+' · '+user.tag.trim():p.role}}requestAnimationFrame(redraw)};
   tag.onkeydown=e=>{if(e.key==='Enter')tag.blur()};details.append(label,tag);row.append(details);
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
  if(!user.off&&!user.skin&&$('guides').checked){
   let pin=document.createElement('button');pin.className='pin';pin.dataset.slot=i;pin.textContent=i+1;
   pin.classList.toggle('together',isPartner(i));
   pin.style.left=p.pinX/38.4+'%';pin.style.top=p.pinY/21.6+'%';pin.title=p.role+(people[p.slot].tag?' · '+people[p.slot].tag:'');pin.setAttribute('aria-label','Choose a skin for '+p.role);$('pins').append(pin)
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
async function switchScene(i){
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
  layouts={group:result,couple};now=result;sceneIndex=i;
  if(pack[i].file&&(i||location.hash)){
    try{history.replaceState(history.state,'',sceneHash(pack[i]))}catch{}
  }
  document.querySelectorAll('.card').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)});
  alertText('');refresh();$('sceneName').textContent=pack[i].name;$('wait').hidden=true;$('save').disabled=false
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
$('restoreAll').onclick=()=>{people.forEach(p=>p.off=false);alertText('');refresh()};
function clearPlayers(slot=null){
 const old=people.slice(),oldGear=gear.slice();
 people.forEach((p,i)=>{
  if(slot===null||slot===i){people[i]=blank();gear[i]=emptyGear()}
 });
 refresh();alertText(slot===null?'All skins and gear cleared. ':'Player '+(slot+1)+' forgotten. ');
 const undo=document.createElement('button');undo.textContent='Undo';undo.className='smallbtn';
 undo.onclick=()=>{
  old.forEach((p,i)=>{if(slot===null||slot===i){gear[i]=oldGear[i];people[i]=p}});
  alertText('');refresh()
 };
 $('status').append(undo)
}
$('clear').onclick=()=>clearPlayers();
$('many').onclick=()=>{if(now)choose(-1)};
$('stage').onclick=e=>{if(!now)return;let i=findSlot(e);if(i>=0)choose(i)};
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
  c.width=1;alertText('Saved '+filename+' with '+people.filter(p=>p.skin&&!p.off).length+' of 10 players.')
 }catch(err){alertText(err.message)}
 finally{b.disabled=false;b.innerHTML=label}
};
pack.forEach((s,i)=>{
 let b=document.createElement('button');b.className='card';let image=document.createElement('img');image.alt='';image.src=s.cover||'data:image/webp;base64,'+s.thumb;
 let name=document.createElement('span');name.textContent=s.name;b.append(image,name);b.onclick=()=>switchScene(i);$('themes').append(b)
});
function sceneHash(scene){return '#'+scene.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}
function openLinkedScene(){
 const index=pack.findIndex(scene=>sceneHash(scene)===location.hash.toLowerCase());
 if(pack.length)switchScene(Math.max(0,index))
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
