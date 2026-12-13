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
const kit={"armor":["leather","chainmail","iron","copper","gold","diamond","netherite"],"pieces":["helmet","chestplate","leggings","boots"],"materials":["wooden","stone","copper","iron","golden","diamond","netherite"],"tools":["pickaxe","shovel","axe","hoe"],"extra":["shears","brush","fishing_rod","spyglass","compass_16","clock_00","lead","bucket","water_bucket","lava_bucket","milk_bucket","torch","lantern","book","apple","bread","cookie","melon_slice","poppy","firework_rocket"],"held":{"wooden_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"shears":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"brush":[[[0,4,0],[0,0,45],[0.9,0.9,0.9]],[[0,4,0],[0,0,-45],[0.9,0.9,0.9]]],"fishing_rod":[[[0,4,2.5],[0,90,55],[0.85,0.85,0.85]],[[0,4,2.5],[0,-90,-55],[0.85,0.85,0.85]]],"spyglass":[[[0,-2,0],[0,0,0],[1,1,1]],[[0,-2,0],[0,0,0],[1,1,1]]],"compass_16":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"clock_00":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lead":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"water_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lava_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"milk_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"torch":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lantern":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"book":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"apple":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bread":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"cookie":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"melon_slice":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"poppy":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"firework_rocket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]]},"scope":[{"lo":[7,8.5,7],"hi":[9,13.5,9],"faces":{"north":[0,2,2,7],"east":[0,2,2,7],"south":[0,2,2,7],"west":[0,2,2,7],"up":[0,0,2,2]}},{"lo":[6.9,2.4,6.9],"hi":[9.1,8.6,9.1],"faces":{"north":[0,7,2,13],"east":[0,7,2,13],"south":[0,7,2,13],"west":[0,7,2,13],"up":[0,5,2,7],"down":[0,13,2,15]}}],"offsets":{"humanoid_leather":[0,0],"humanoid_leggings_leather":[64,0],"humanoid_chainmail":[128,0],"humanoid_leggings_chainmail":[192,0],"humanoid_iron":[0,32],"humanoid_leggings_iron":[64,32],"humanoid_copper":[128,32],"humanoid_leggings_copper":[192,32],"humanoid_gold":[0,64],"humanoid_leggings_gold":[64,64],"humanoid_diamond":[128,64],"humanoid_leggings_diamond":[192,64],"humanoid_netherite":[0,96],"humanoid_leggings_netherite":[64,96],"humanoid_leather_overlay":[128,96],"humanoid_leggings_leather_overlay":[192,96],"humanoid_turtle_scute":[0,128],"slot_helmet":[0,160],"slot_chestplate":[16,160],"slot_leggings":[32,160],"slot_boots":[48,160],"slot_pickaxe":[64,160],"leather_helmet":[80,160],"leather_chestplate":[96,160],"leather_leggings":[112,160],"leather_boots":[128,160],"chainmail_helmet":[144,160],"chainmail_chestplate":[160,160],"chainmail_leggings":[176,160],"chainmail_boots":[192,160],"iron_helmet":[208,160],"iron_chestplate":[224,160],"iron_leggings":[240,160],"iron_boots":[0,176],"copper_helmet":[16,176],"copper_chestplate":[32,176],"copper_leggings":[48,176],"copper_boots":[64,176],"gold_helmet":[80,176],"gold_chestplate":[96,176],"gold_leggings":[112,176],"gold_boots":[128,176],"diamond_helmet":[144,176],"diamond_chestplate":[160,176],"diamond_leggings":[176,176],"diamond_boots":[192,176],"netherite_helmet":[208,176],"netherite_chestplate":[224,176],"netherite_leggings":[240,176],"netherite_boots":[0,192],"turtle_helmet":[16,192],"wooden_pickaxe":[32,192],"stone_pickaxe":[48,192],"copper_pickaxe":[64,192],"iron_pickaxe":[80,192],"golden_pickaxe":[96,192],"diamond_pickaxe":[112,192],"netherite_pickaxe":[128,192],"wooden_shovel":[144,192],"stone_shovel":[160,192],"copper_shovel":[176,192],"iron_shovel":[192,192],"golden_shovel":[208,192],"diamond_shovel":[224,192],"netherite_shovel":[240,192],"wooden_axe":[0,208],"stone_axe":[16,208],"copper_axe":[32,208],"iron_axe":[48,208],"golden_axe":[64,208],"diamond_axe":[80,208],"netherite_axe":[96,208],"wooden_hoe":[112,208],"stone_hoe":[128,208],"copper_hoe":[144,208],"iron_hoe":[160,208],"golden_hoe":[176,208],"diamond_hoe":[192,208],"netherite_hoe":[208,208],"shears":[224,208],"brush":[240,208],"fishing_rod":[0,224],"spyglass":[16,224],"spyglass_model":[32,224],"compass_16":[48,224],"clock_00":[64,224],"lead":[80,224],"bucket":[96,224],"water_bucket":[112,224],"lava_bucket":[128,224],"milk_bucket":[144,224],"torch":[160,224],"lantern":[176,224],"book":[192,224],"apple":[208,224],"bread":[224,224],"cookie":[240,224],"melon_slice":[0,240],"poppy":[16,240],"firework_rocket":[32,240],"glint_armor":[0,256],"glint_item":[128,256]},"atlas":"iVBORw0KGgoAAAANSUhEUgAAAQAAAAGACAYAAABCwry+AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42uy9CZRdV3nnWzHYWIqEJSRkIVmWXaJsGUu2sLGFRxkPMp5nG2M84AkMNjaeJCBgsMFgzGQwkyHthAChScjA5JAO8CAhQ4eXiSHQnbHTeZ10XtJZK8l6nU7T553ft89/n+/uOufcc2+pSiXV3mvtdacz3/3/72/eExND2s/8zM8UH/3oR63zXl3fTeS2V7evfvWrRddrbnt5A+zf/+53B/rv/d7vWee3/IQyCeS2AAjgc5/7XPFrv/ZrsWcCWHjgT3t+OgugIeZDAIAeElDncyaAhUMCTeDPJLAACUDiPz3bALIEkNsCIADAnhIApJAlgCwB5KezAGwAAr10fxkDswSQDYC5LQAC6HIF5ieUSSC3vRDgKdiHEUHX713b5n9g97ZPfuqTJtI3vdK1jV6bvmvbv89r/gfmkZ/fG/hk5ZcRUN+pYw8QmKUaePuAbARpHIHfNtsQ5gcBdL0+/tjjrf8Rv4kUxu35H5iYf24+3kvHb5vR/W9d+4sAPHHImJgJYM8ggZnuP9Pj5zbLBOCB2STKd+2bEoQnAU8QPobA/57/gQz+3OaRDWBXEEqq5zfFEGQ3YiaBTAILhGBEAql9IEsA8xv8Xfp/Bn9uI0sG2fo/P5uA3vY60/1nevzccsttjsA/22SSwb+HtdS6P19sFrMlSXz2s58t6E8++aS95hEw/9oXv/jFwr/u6mMr3Hk2jr/HNZ8HMF8IwNsRZoMA/vLP/7z44z/+YyOBDLeFA/6JhryHBf/AfYDQfCAA71acDQIA9ID/S1/6UiaABUgCmQA63ITzwW3nYw9mQwUA9L5nuC0sCSCrALsol6BLdx91+65cg64chj4EIZ1fer90f28HaPstE0SdH6AOaJoMfHzHb6NuP9M+0cNoOU4IM/tlQ6bTyRXaq88e1Kop4H9PP6fATUOJm3ILhn3uSwCI+9/61rciwHnf9Fng531WEdrjAAR0v43AuCu2n9jFcQbaNpUu2l5zLENLLoEHr88l8IBPt29KRtLvaS6BTz7yBKE8Ax3Pf+4j8osABHBsAHTN9PqsWZ/32j7LgCUQfroZ1OlMHH8fd/sxX3Mg0yxLAAKcB6yMhh7YKWBTgvDGRp+X0AbwpuONSgDpDA/AuyQATwiZABpA1waYNpB+asz9dgH4Mwns4opBqYgv12H6e9P2aaqxlxh8EdKuz54A+noJ/IzvAY9U4EV+AT4lhDwFTA/uaQNj3+2G7bcrg40y+HdhNqEAmZYQ84BPt/eEkHZv1BuWmjyuEdCrACIAPnsVoIkQ9DmD//FiPr9mCWCM7L0uQDV9lxYQEYCbJICm7dPZfy7ThVNAp3EAXgLwBCHCmNgLXWujvs4HEM9WJuReLwGkVnRvxGuyqjd9bqoQ5BcQEeCbtveE4asOzVXBkCYrPwD3hJAaCVMbQZebMHUp+lf/e9Nvc0EwMwXAngz+XSHF7PGxAhLBvZEtBWzTDO+3T6UCzeB+NSEv8qfbp7P/XC480uTvHxYbkG6j0GH/WV32hfR3L1H47f0+c6VizNTQtjeQwO4k0d0qZciIllrpvU7vZ2S/fRtAtY0ngi5xvkn92FNShr3KIIIAxJISJE14iaHv9nNBADmVdwGD30sAqcif6uz+d33uAulsh+zOl9YUSCSAezB7N6IHuDcyptvPlY0hk8DMnp0iA2fjdc4LdTRZ3bss8Qt9AKQ2g2E2hSYbQ9f2Gfy57db2zW9+s3jqqaes815d3+UntHe3X732lOLTl261znt1fZef0AIgALW//uu/tv7DH/7QOr/lJ7T3E8C//fqXrf/vjz5o/b/9xJXW+S0/oQVCAF/72teKP/zDP4w9E8DCIoDfv/m04vt3vDj2TAALpCHmM+sDekhAnc+ZAPb+hpjPrA/oIQF1PmcCWIAEIPGfnm0AC48AJP7Tsw1ggRAAYE8JAFLIEsDCIADAnhIApJAlgAViAxDopfvLGJglgIVhAxDopfvLGJglgAVCAF2uwPyE9n4C6HIF5ie0lwI8BfswIuj6vWvb/A/MT4CnYB9GBF2/d22b/4F54ubz/n2J+wIpTd+pYw8QmKUaePsATUD3cQR+22xDmD9uPu/fl7gvkPK7vlPHHiAwSzXw9gH2EdB9HIHfNtsQJuanm4/30vEFchkDPfD1e9f+IgBPHDImZgKYmJduPt5LxxfIZQz0wNfvXfuLADxxyJiYCWCeEIAHZpMor20VEOT3TUV+TwKeIHwMgf89/wO7nwA8MJtEeW2rgCC/byryexLwBOFjCPzv+R+YZzaArm0F3mGEkur5IhivQmQ34vy0AXRtK/AOI5RUzxfBeBUiuxEXWDJR6kLMRsCFlUyUuhCzEXABqhrZ+r+wVY1s/c8tt9xy25Naat2fLzaL2ZIk0niFhf7/p9b9+WKzmC1JIo1XWPAE4PMA5gsBKKZgNgCq4+dkp9B8HsB8IQDFFMwGQHX8nOxUNR8gNB8IwLsVZ4MAFO+QKx6F5gOE5gMBeLfibBBAGu8wka3480sk9rEHswHQ2T7+xB7sJpwPIrGPPZgNgM728RdMLkGX7j7q9l25Bl05DH0A3HVNfc6bCaI5B6BLdx91+65cg64chj4A7rqmPufNBOB0ZoEj1c8lVvvcgHT7FFw0H0qsY2r7NNcgDT3um67s4xR8bkPTZ53PRzlmAqh1ZoEj1c8lVvvcgHT7FFxs40OJdUxtn+YapKHHfdOVFb2oyETlNjR91vl8LsRE9u/XuQAevD6XwAM+3b4pGUm/C4DpZ/R/D/gmwPa1Eega/fX4ZCWRl7cL+GSpiezfj7kAHrw+l8ADPt2+KRlJvwuA6WfA5wHfBNi+NgL28SXOfP0DnwMho6AvkJK9BNUMmgJQgBeYPYDS7T1BeGOjACxweoJJP/sahf73vhJA2/GbJABPCJkAwgyaAlCAF5g9gNLtPUF4Y6MArChCTzDpZw9g/3tfCaDt+E0SgCeETABJxSAvovu4f19FuM/2PlswzTxsW58g1dv7iuj+ejzg/THT6/eEkAlgcMb0M3ZTFeE+2/tswTTzsG19glRv76uj++tpkiB8urP/nCWAhmzCdIZMe5oclBJC0/Zz5VXwoPc2i/S3lCCyCrB12oztZ3Pf0+SglBCatp+L609tACkBNRHCbLkhd5tbra8lvOm7tIBIWjzEz6BN26ez/1ymC6eATuMAvATgt9lb0plHtao3fZcWEEmLh/gZtGn7dPafy3ThFNBNdQ90/Z4g9pp05tTK7o14fazs3uiW6sxep28y0nmjWrrtXEkATVb+tBBKaiRM72cU92R63CZ351zGIaRWdm/E62NlT63iXkT2On2Tkc4b1dJt50oCaLLy+9oITUbC9H5GcU+mKkqTu3NO4xAkgqdWcD/A22b4Nl99mvufivzp9unsP5cLj7RJOX2B3eTW9CXQUpUmDTX226f7zMX9SwRPreB+gLfN8G2++jT3PxWh0+3T2X8uFx5pk3L6ArvJrelLoKUqTRpq7LdP95kTFUNW9NQIllrhvQg/rKSXt8z72X6UYKI9Rbz2KkPq5vSejpRQ+2w/FwSgGa7NCOZz+f2M2DVA/azZx2feBK49Rbz2KkPq5mxSaUSofbafEwLQgEwDbVKd3f+uz10gXSghtU2GQm9DaHJbeoD7fdPt50oF8At9yCqf6uz+d33uAulCCaltCiQSwD2Yh7ktm7afk+fWJt6mAG5zxWUvyFPTnlUT4Lt62/ZzJQG0zcCp663JFZe9IFsjcPVsmgDvf++7/bx4vn/x+S3Fdz50jHXeq+u7idz26rblD75WbP6Nz1vnvbq+y09oL2+AnfZ/iq8WPyrut17840ut81t+Qns/AZhxsvhfxRd/9A/WX/1Pf2Wd3/ITWgAEAPj/5VcOKoofnFL3TAALhgAA/6a/+EFx7t//MPZMAAukIebbrF+CHhJQ53MmgL2/IeYz6wN6SECdz5kAFiABSPynZxvAwiMAif/0bANYIARggE8IAFLIEsDCIADAnhLAT//b32QJYMEYATXrV7q/jIFZAlgYNgCBXro/4EcqyBLAAiGALldgfkJ7PwF0uQLzE9pLAZ6CfRgRdP3etW3+B+YnwFOwDyOCrt+7ts3/wDxx83n/vsR9gdSaVICqYw8QmKUaePsAxxTQeR/P4bbNNoT54+bz/n2J+wIpTd+pYw8QmKUaqHMsjimg817n8NtmG8LE/HTz8V46vkAuY6AHvn7v2l8E4IlDxsRMABPz0s3He/R8P5vLGOiBr9/ZNt1fNgIRgCcOGRMzAcwXK78DZpMor20VEOT3TUV+TwKeIHwMgf89/wO7nwA8MJtEeW2rgCC/byryexLQb5CBjyHwv+d/YJ7ZALq2FXiHEUqq50cXolMhshtxftoAurYVeIcRSqrnN8UQZDfiAiIYkYB3IWYj4MJKJkpdiNkIuABVjWz9X9iqRrb+55ZbbrntSS217s8Xm8VsSRJpvEIW4Qd99/PFZjFbkkQar5AJwOcBzBMCoM2WETG6LXOy0zQvwXwQ3VWfQHaE2YqLyMlOVRsIEJoHBODdirNBAGm8Q5YAvjavAne8W3E2rieNd5jIVvz5JRL72IPZAOhsH39PdhPOFwLwfU87/oLJJejS3UfdvivXoCuHoQ+Au66pz3kzQTTnAHTp7qNu35Vr0JXD0AfAXdfU57yZAJzOLHCk+rnEap8bkG6fgottYq6B0/m1PU2f9Xu6fV8C8JGJMbeh4XM8n8uFyARQ68wCR6qfS6z2uQHp9im42MaHEuuY2p7mj+d/1+e+BOAjE5Xb0PRZx59PNpGJ+ZRL4JOHfC6Bkon0u9++KRlJvwuA6WfANwD4BsD2tRGwjy9x5usf+BwIGQV9gZTsJRjMJfDJQwKgTybS7377pmQk/S4App8B3xP/8x87AdvXRsA+vsRZavMQecko6AukZC+BrPIpAJU9KDA7AKXba7ZPMxEF4BhF6Akm+ewB7H/vKwG0Hb9JAvCEkAkgzKApAAV4gdkDKN1es32aiSgAywvhCYb3w66rL0DTGd6fr0kC8ISQCSCpGDQgovsKwq6KcJ/tfbZgmnnYtj5Bqrf31dH99TRJED7deeBzlgAavQR+xm6qItxne58tmGYe9jVGjmIDaCIonxiVXr8nhKwCuGSfdIZMe5oclBJC0/Zzcf2pDSAloCZCmC035J4cJ5DOkGlPk4NSQmjafi6uP7UBpATURAiz5YbcbW61vpbwpu+mFRBJiof4GbRx+2T2n8t04RTQTXUPdP0DBLGXpDOPalVv+i4tIJIWD/EzaNP26ew/l+nCKaCb6h7o+j1B7DXpzN4IlxrxUiOdL/CRGuGmAcZXCWox0g0Y1ZJt50oCaLLy+9oIjUbC5H5GcU+mKkqTu3Mu4xBSK7o34jVZ1Zs+N1UI8pV/2ox03qiWbjtXEkCTld/XRmgyEqb3M4p7MlVpmtydcxqHEEXw1AruAdsyw7f56qetIpSI0On26ew/lwuPtEk5fYHd5Nb0S6mlKk0aauxLpqX7zMX9SwRPreB+gLfN8G2++nQVoVSETrdPZ/+5XHikTcrpC+wmt6ZaWmYt3d4Tqi+bNqdGxjjDtRjBfC7/wIzYMUD9rNnHZ94Erj1FvPYqQ+rmbFJpRKh9tp8LAtAM12YE87n8fkbsGqB+1uzjM28C154iXnuVIXVzNqk0ItQ+288JAWhATgu0SXR2/7s+d4F0oYTUNgYSVQD3YB7mtmzafq5UALnrvFU+1dn97/rcBdKFElLbFEgkgHswewnKAzwtyea3n5Pn1ibepgBuc8VlL8gxEbjRptEAeP973+3nSgJom4FT11tTDcCF/v9v+uYv1eDlfdk94Jt+95/TOAf/+7x4vsccfnhB37blpOL+V91fXHLmhfZe30/ktmDauZtWF/T8JBZQE/jPOWFbce2V11rnvUggP6GF0176wkMKen4SC6g9d/0hAxIABCDw81t+QpkAclsABEAXAehzJoCF1W48+ZCCnp/EAmoS/3kF/LIB6Lv8hBZOe9VpRxT0/CQWIAHQJQHocyaATAC5LQAVALAz84sAeM93WQXIBJDbxN7vBQDwdHkB9Dl7AbINILe9SMTXe+n56gK/JABvC/Db+GPoPVKCuo7jv8v/wMIhgEtfcEhBz09yHjU/s6sDdA92/13Xb+lxvMHQb+vViPwPTCwYN2CWIOZxoI/Amor6PhBIQPeBQOn2/lg+irBpu2xEnNjjIgFnQgDZhjCPCUCA9S6+NNpPs3fTvp4U/L7pNm3Hzm1hqBCZACbmn5W/SSf3wNV3cgF6+0EK5PR4KQmk5JD/gYkF5UXIKsAe1DRjj/u7JwQB3kcRZiNgNiLmNjG/PQTS3dPfvC4/E0kjt4lsRMxtfrbFixdHt+BEg/eA39gmP6nccltgNoLd1eRJUG7Crj7+cZs3F75PZMt/4XtGxAIkgOXLl1ufDwTgXZGZAOaGADDeIbpnAsgEUMwHw6TUj0wAc+f7x3iXCSCrAFkFyCpAbrk1z8iK/W/yDOg3v70yCtsiBflN4cNpyLIIICUo/1sfgmAfgH5gKeHQ2YfPz33Oc+xz+rudp/yN72aDgHLLbWJPzCVISaAJaB7o6fZproHf3uv8achxSgBpSHOfGX/rcVsD6B3h6HP6uySDNCoyt9yyBJBkBaYZh/ot3d5nG/pkIf+b/8y+ykNoIgB+a3Nfpu2Ccy6w4wvkvHoSSH/ns66R7/IImMjxChM5nXhaOrEHbTrjp9vrdz/D+8pDHvi+IGmbCuALmQ67fkAskPN69qnbIgHwOf2dzyIAts0jYO8D/z0vPiJ6PvITmRg9magtfbgpWWjY9k3pxp4smgjAb9OXAARuQC0S4HP6uyQEbZdHwN5HAMpazAQwhgrgZ3UP3FRC6Lu9ZnOfU5B+15R30NdrIbE/JQB9Tn+XGpAJIKsAe+Vs7sXnPhl76Yw+TKRv2r6t5JgSjbw4r+vpuq5RsgzbDH19P2e45LbXlP325b3SYiD+96bP6XfpjD5s+yZdfy4KhuDak2UfcI/6Wfc40RKx2Pf3tp5H6PxuKnOmTqxE+l3bb13bzln5tCarfFrOKzXgpQa5dEZPwe1BP+r2c0EAUhcGfP09P8tA2GTDkO2g63eIRCqH73yXJYw9gwBkMxBo9dl3Iin97+nnpj4nBODFfbnRvB6e/p5+bpMo2nT6tu29m6/JlThfm0AstUB2hCZA63dt7+0Kfh+BP7sZJ/aoUOkU4GnX77xXboVyLdq2n5jLpb/0Xrq4/y41xHUtDeZtAZ5IukgoVQH2lGpBKaibSKAJ/PrMM/Tf+99z3YQ9SwUQoIeJ9WmX0THtc0YAbWW8mn7rmxuQivqjuhMn9rBciTZ1oY8a0fZs+S1DLLfd2o544znFtk+eXvD6wnefaN1/l59Qbrntxc0D/uyvn2vdE0J+Qrnlthc3gV3gVxcp5CeUW257cfOA913f5yeUW24LxAbAq3+fbQC55bZAVIAmG0BWAXLLLdsAcsstt73ZBiAS8F0SQX5CueW2h+v4uPO8fi9/v0DepgLofRofoO+ajp1uk/+B3HKbBwTgAeu/23L3tgHwexLgt659BfiUHPx3+R/ILbfd2ACxgMp7dQ9effbAFvi79uX91M3HRhLxkoV+y/9AbrntxgYI0+7BLED3+a7pWG3H1Pf5H8gtt93Y1l7z/AhG3l+35Vljg5J90+P53vR9/gdyy20etTu2HVrsjn1zyy23TAC55Zbb7mwzVQHyE8wtt9xyyy233HLLLbfccsstt9xyyy233HLLLbfccsstt9xyyy233HLLLbfccsstt9xyyy233HLLLbfccsstt9xyyy233HLLLbfccsstt9xyyy233HLLLbfccsstt93arrjiiqKrz/b+s3kfs3Wuyy67rEj7ONu0bad+3HHHzcuSbZs3by7SPs42bdupP+c5z8n3PxMQ99mn77Hbfuuzf99r7/punHP0PU4K0C7A6vff//3ft/6FL3yhlQBG2cZ3tqffc889Q0mgiWCGkU7fQdi1Pe0HP/hB8aEPfagVAH224Xc13tN/8zd/0/Z59atfPRQETdfb5x521f1zrcPuv2ubtvun97n/ToDNBLh99pkpAaSgH/Z+FBLsew2AhMGWft8FPgFXQGX/FIB857fpQxJp5xhdBOD399u1fd82mDmPgKrXrsGngct2AmsKQH+sYQDwoE9fuwDgQea3a/u+6/4Fuj7g03Vr26771zZ97j/tw+5/bADujQTQ99hN4Aco6W9830YC7OeByv4iAR0zBXMXAXjA+31nSgAco2t/P1D9bD2MBDxo/PaaOZuA3AWANvDzOowABKCUAHTcYfun9+/B13X/Hqht9+97n/tX32MJYNTZd7YIQPsMO46A3EYAbQBkP8hBYBUI01lfIGbbYQSgc9HZfhQCSIHuCWoYAQhAKfj12gYAwKHB6sXXJkCzbRcAPNjovO8rATRdpwDaZ38BOAW/+rj3nxJJHwIY9f5nNAOPAqw+xxgHwLNBACn4m8igCSgeoAJhGwA9UL3u3jTzS4poIxJ/zGHvu65/XAIQ2FPjE4OwTYT2AzUd+Klq4IHdJUn433nfVwJo2q7t+66ZvOn+2wDYdf9tqsQwSSK9/5EIoM2IttAIoGvm7yKAptkZ4AybgfnN6/BeKugDwF3hjWiSFEaVADTo0z5sAGqgtoG/LwBnOoPPdP+Z3H8X+Gf7/nepDj7XOnyXqjCKGjEM6DMhgGFWeH6TCiAgjmLEm2nTebp+bzJwpjNlGwCGWaEFgNTgN4oRb9wZ3IOka/+uaxhGAH3u3xPgqEa8GRPATAG+uwhg2Hej2i26QD6MALrE/L4E4MX9UY14M1EBdoU/W2L+uADw+qp/1ffjAGCYCJyCP73OVEfvOo7XvcclgLbelwCb7r/LBrHXEcC42wwDeF83YJee3/VspCZ4wKcW/WEE0ORt0HH7xAHsChLo0nO79tVAFdibXvsAIN3OH7fLCNemY3sA93FpzvT+28DflwBGvf85cdHNNgH0CdIZtl0f8M9m88ZCAdZbkPtIEGzTRABN38+3loKs6bWPBNEEgKbvU9AOA2k6o8/m/Tf1vhLUqPc/FlhmW4LY1X78cXX+3UkCKRn0kSB8H/b9nkYCfWbQJoDONnDnggT6gHfe3P+uygOYKRmNc83zYRCkgN0TgLurQdDU8/3nlltuueWWW2655ZZbbrnt+e36TQcVaR9nm7bt1E8/aPm81KMevHZVkfZxtmnbTn3bUc+cl/f/zG3HF2kfZ5u27dT3nzpkXt7/c9cfUqR9nG3atlM/cHmP8b8r8qHbANi1/Y+++7vF//7og8X373hxKwH02Ybf2U7banv6m084dCgJNF1vn3voA8Ku7Wk/Ku4v/vs/XNVKAH224Xc13mt7+p98aMVQEmi63j730AeEXdvTfvrf/qY49+9/2EoAfbbhdzXea3v6ms/+7FASaLrePvfQB4Rd219wzgXF2aduK7Yet7WVAPiNbdi2bZtrr7y2uP9V91vnPZ3t6ceV+O0kgV2RDw1IPn7h8yPo+oBPwNW27J8CkO/8Nl0E4LfznWN0EYAnGb9d2/dtAPrbX352BF0f8Am42pb9UwDynd+miwD8dr5zjC4C8CTjt2v7vg1Ah3zrSxF0fcAn4Gpb9k8ByHd+my4C8Nv5zjG6CMCTjN+u7fs2MAukvneBT/sAcIH78IPWxW15L5IQCXQRgAe97+w3lABmkg/tgepna4GvjQTYzwOV/UQCbYTSRQD+nH7fPgQgAkkJQMft2t8D1c/WAl8bCbCfByr7iQTaCKWLAPw5/b59CEAEkhKAjtu1vweqn60FvjYSYD8PVPYTCbQRShcB+HP6ffsQgAgkJQAdt2t/D37NwB58bSSg2Z3f/QwP8D34dYwuKSE9pyej3gTQlAzRJxtJQE5nYQGxDYDsBzkIrF58T2dzEckwAtC56Gw/CgGkQPcENYwABOAmILYBkP0gB4HVi+/pbC4iGUYAOhed7UchgBTonqCGEYAA3ATENgCyH+QgsHrxPZ3NRSTDCEDnorP9KASQAt0T1DACaJt51dsIQKI74NZ7qQ4iE37T+2EEoHPRIY3eBNAE9FEJQDO0N74J4E0A8kBtA36qSgyTJPzvvO9LAE37j0oAmqG98U0AbwKQB2ob8FNVYpgk4X/nfV8CaNp/VALQDO2NbwJ4E4A8UNuAn6oSwyQJ/zvv+xJA0/6jEoCAKzDqcxcBCKgS8VNdXiqCpIi244h0/O+8H4kA2tIJ+xKAQJ/2YQDkty7wDwOgzp+ep+37UffvSwACfdqHAZDfusA/DIA6f3qetu9H3b8vAQj0aR8GQH7rAv8wAOr86Xnavh91/1EIQKATGLsIwANV4Gc/r8+LBLr296qC367t+9bZv4kA+uRDDyOAYVZ4zdQzMeKNSwAe5E37Sz3pOsYwAhhmhddMPRMj3rgE4EHetL/Uk65jDCOAYVZ4zdQzMeKNSwAe5E37Sz3pOoafgUUC6n2s8PzGLO/VAC/+02eFAFLwj5sPLaA0gX8UAmjrfQigydYg6aPLBtFlrExtFG3HEVCawD8KAbT1PgTQZGuQ9NFlg+gyVqY2irbjCChN4B+FANp6HwJosjVI+uiyQXQZK1MbRdtxvBEwJYAuI2AqAUjc973LhpCeP93OH7eVANKso6Zsoj6ZSW0BN216e7pNk8XfGxL7EEAKYB23ywuh4zfZGLwK03UcgaVLz++6fwG1Dfx9CSAFsI7b5YXQ8ZtsDF6F6TqOwNKl53fdv4DaBv6+BJACWMft8kLo+E02Bq/CdB3H6/NN4B4WiCMJoMsG0IcAUqIZSkDzJR/aGwubeh8Jgm2aCKDp+5S0hpFUKtHs6vv3xsKm3keCYJsmAmj6PiWtYSSVSjS7+v69sbCp95Eg2KaJAJq+T0lrGEmlEs2uvn8ZAuUOlBzCiWcAACAASURBVA1A4O0jQTRt1/b9vGxtJNAniq8NoLMN3LkggT5RfG0AnW3gzgUJ9IniawPobAN3V5OA9wgMs/w37Ztu2/b9vCaBpj6xQFqbDWGh3H+bDWGh3H8K2D0GuLnllltuueWWW2655ZZbbmO2rUcsK9I+yv7nnHNOkfaJXVyjoKudeeaZRdondnGNgIkZ5th3tXOPOK1I+676Tw9ZvXisY+l/XL16dTGTuhPj2pP0P457/pnWZZhpXYOh/+XzN24cmrfMNnMB/nfcelhx30sOLV518cHWec/35xz/bPs8bKA88cQTxSOPPFI88MAD1nlvA6jc/5UXHjw0pZloxL968PYYh8B7vu+zP4NE6dPf+MY3rPOe7/vsnyb1KDaA7/vszyA59u9+tzjyt36+OPzzT1jnPd/32Z8B8vAbHo79rlfcZe4oDZ6jD50sxvlPH77lMOuvvmT9yCSg/5TO/zkqCNNU8VFJQP8pjf9z1PP7TMth8Rxd/ymd/3NUEkj/0w3LnlU0AlxZSG2/9bFGrr3m+UVTH3XAMEjURQQQw8aDf7zoM2D4k9QjEbzi8F77p7EBIoK++2umUBcR9N0/9c2LCPrun/q2RQR992fAMEjULzr5VCOBe846o3nw9AA/JA74eT8KAaSEzvtRAJgSep+6Dl2EThvl/Cmh96mr0EXovB+FAAR+xRVA6K0E0JVqmGYZtYF/2ydPL87++rkDne8WP3/12NIDM5ckgnFESPbXABpHhGN/DaBxREj21wAa9/x9woG79tcAGkeEZNYXCYxCACn4eR2FAFLw8zoKAaTg53UUAkjBz+soBJCCX7keff/DFPy8jkIAgF8SnP6/oQTQlEygGOcuAhD4t9y9bYAE/HfjkIDEfmYuqQMjzSCV2Mv+GkSjgNDvr0E0Cgn4/TWIxj2/BtEoJOD31yAahQQA/w0vOGZAEhiFBDj/OOD3+48Dfr//OOD3+48Dfr//OOD3+48D/ibybgV/Vz5x2/dNBCDQA/im96MSADfvxX6pA71nkOMHxWapA33/xHR/qQN9B1HT+UeRAtL9+6QVd+0vdaDvIGLweLGf185B1HH+ccGv/ccFv/YfF/zaf1zwa/9xwa/9xwW//r+h/9uuIgBmeq/7A3pJBKMQgJ/59d0oBOBnPn03CgE07T8KAbSdvy8BNO0/CgE07T8KAfiZX9/xvtWINIR8ZgJ+PbuZ7D8T8O+K888E/PrvxgW//rte4O9SAbpSEgE7s71An3Z+60sA6czvCaCPCpA+PA/APipA2/4Moj4qQNf5+6gAbfsrZXjYYGrbn0HURwVIB8+oBNBEPqMO/rz/+Ps3kXdv8KdZQ/zuCxa2kYBsAE3glxTQhwCaZn5PABBDFwF0PTyAN0yU7NpfVYu6CGDY+YeJkl37q2pQFwF07Q/wh4mSDJ6TTjipcfD0IYA28hl35sv7jw7+tv9vaCGBpswjX9RgWGEDzf7p9yKBcWf+lARm8vCGgW/Y/sPAP9vnHwb+YfsPA/8Zp3W7+oaBP8/cu3fmHwn8vojBsKyj2c5O6pr5858/TwePO/dMZq68/8z257/rQ97ztvWZ+bPYN7ti4zhBPvn57R3/325v3Pi4N5/3n/n+ivjL/+HC/g9zyy233HLLLbfcJgbTOMfW78dIx51oSOMcd/9x0nEnGtI4J2a4/PW4+4+bjjtuKnVTSvVMl32fyf827n83bir1uKsCT//fTi3Udyd+3/6aawr1iZmkcY4zkHwa5zgDyadxjjOQfBrnOAPJp3GOM5B8Guc4A8mncY5CAvxXj7wiJOEolXqc/42gKaVSj/O/ETSlVOpx/jctVjtOPYVhqyn3TcJRKvWo4Pfpt+OSwJ3HHVl85jOfKb73ve9Z5/2o4P+HX3+i+M+ffqz4+gcfKEYiA4FfiRzjDiKfjz/OIPL5+OMMIp+PP84g8vn44wwin48/DvhJ5KCPKgUoldr/f33qAUy4eAWFTo9ST2EiKe46aj2F9Pyj1lOYaFjPYJR6ChNJcdJR6ymorV357IJODD7/4zGHH14oQq8v+O+6665p4O9LAgK/CMC/H0oAHvzqo9y8B7/6KPunS33TR9nfg199lP09+NVH2d+DX32U/ZXGKfArm6vv4EmJQP8hUsGoMflpPYVRY+LHqaeQnt/XUxj1/OPUU0iJYNR6CikRKBMPVx2f+4D/0TOOj7O/Bz+f+4BfoPfgp/ea/RkkPo/76jOeY699b14ht8rjvv322+217/4KuVUet1YMGuX8Po+bFY147bu/Qm79clm89t1fIbfK4z74nTvste/+yt7y4Od1Jn56/Ze5nsLuqaeg/3AYAQD+T1+0rRX8fQkAsCP2ewLQ53uuv7DoLUIqn1sk0HcASYRTPrdIoO8fKBFS+dwigb4DyJ/fk0Df80uEVD531xLfXSKk8rlFAn0HkPy6GjiIkOOQgCQP/Z8TY0YY6nlOzCBCcVzw74rzj7u+gr/+ccGP5CaVoA/4X7Z5vYn/TeDvowJIAgDwKfh7E0B68xIjZ1KMY9QZJC3GMeoMkhbjGHUGSYtxjDqDpMU4Rp1B0mIcoxJAiDA7bPxCnFWE2riFMHdVhNzuPv9MI/T6iP0pAeg7LwlACv63YeDX7D82+NN87lHBn+ZTjwq+NJ97VPDvyvOPOoM05XOPCv40n3tU8Gvmn5hBbsFMwLcrcht29/lnmpI7E/DTJAnw+zDw0z51zmEFXSTwqYfujMAfa+bPiTXzPJ87z/x7/MzvDX8e5Hyn3hf82M7+7de/bCQA+EcCfgbf/AD/TLK68sw/P/6/UcAvUV8zvTqEkJJC13VjuL/jBYcW33jp8fY6EvBzVtUeWMwhz/zz8v8bB/xe5PfAHwX8GOrx9gD+PPPmmT/P/HvAzC/Q6/3pp5/eG/ge/Ar4Guv/zzP33pCPn2f+PUnnTxvAp49z7YrZGff/z7nYe3gu97g+/okkZmJ33f/uPv9M9+/j45+Y5YI6M/n/c8stt9zmvn3oS98vvv7dv5t3zPX5m5cXvud/KrfcqnbzzTePnFn3Z+8/sfjqqzZa998D/v/yP35UzDfg/+hfrrf+v75/rvW5JILjjjuuaOoLZf9d2U4987IZnff5hz69UB/3GPdt3GdG13DLeQcWvu928KNvjKIvAf6Db7m1OPZ97yte+dWvDpDAsQc+q7jiiKliPgAIgNvqrSXweT3xsp+3zntIgNdhJPC27WuLX7jnvIH+6VecUvB93+u+++67LW9BXf7hYfeh33fu3Gn9Ix/5yEDvu/9fvWtb8eQDO4svv+sN1r+9faP12T7/bID/nItvKWYC/EuPWmagu/zUFWORwJu2PrO4/LmLipkA/123Hlx84nXPtc77YSTwlXuOK5r6jB+oz8fuSwA/deXy4p//4qYIfpongZ+6ZHkBQexK4AswDz74YHHdddfF164B6MEv4H/72xPW9XkYCQj8vNKvO3pZ7MNIQMCnX3/99bHrO5ECr033IOBtuOjbxVEv+U5x5p1/W7zg+v9knc90fmObtv0BPUD/r3/0MusQAV3v+Q1C6Dr/z3/7e8Wf/tO/FL7xmc5vbeefFcNYCf5RJYAU+GkflQTGnf0F/F975PCBLhJoCkkX0B8978jivI0HFj986NSBPiMiEPjlKumjAgB+wA0BeAmALtBDBLuCAFYfeGAEOwPs6KOPHuh8x+90tm0iAA/+opgY6Oe88geRBNr+VIAuAhjlNwEIwF9++eWxpwQgcmgDIAAH+C998J+siwR4zyuf2aZtfwDuAe+JwJNA2/4AfFhjm7kigFHA3wb8M6cWj0wCH192YEFnnDD78zoKEXAOD/aUCJoIAGAD8r/5yMXTuv+e9xDEjMCv7/qCPyUBXgX6XaECCPxNwC9WrmwkAk8CAr/EfsDeRAB0qQNNfyggB+DM9qMShFdVPAF4EuhSZ/xvgFyAFwkI+F37IzU9cOqmASLwEgHvkUKGnV9SgJcEBPy5UgMk/g+TAjzwEfObZv2UBNrUAUD/xRUHF8WHftJeAT/f/emBU/a5DxEI/E2zfpsEAPgF8KuOXhPfSxLQe08GvUmgCfyyBXTqPttOMNDTPAnovbYD/DteeMyMCaAJ/E0EIBJoIgDN/gJ7Cv6+UkAbCeh7tmkCEAUvvK6fdqkBbQDcVftDAr6LEGbz/E2t+EH5/N87MdbYePTSLcVbTttgnfddBJCCv2nWT7/jsyeBCP6DjiyK624zEoidz+X3w0igCfyeBDT7s50nAEAN8AVuifx8JwLwv9N7qQJt4B9GAID/M9e/ZADw8gBcduTgcQD/bBHARRdcYATAtQ4jAECdEsC//X9PRWLoSwAiAen9vstG0EUAvsuWId2/DwBna39IgP0F8F19/kYCKD5sE8hMZv9hUsAoor++p19zzWBZrQECaOhIAZ4E2nT+NrFf4Kef/8Ll0wjAi/zpbJ++5/ehBDDM4HfvvfcWXeCn874L/PIQQBIzJQANzCYSSMGPnaCJAHhdvWpV7HID+u+0bR+dzhsBAf+XPvNk8emPfWAoAaiUWROA+gBwT9y/qT35wMXFHVeNXkmZWf/Xb5os/vGxc6zznu+6COCpp55qNfx54H/0ox+1bXltIgAB3b+q6/Pli55ZDJv9vdjvwZ/O/p4A9KpZ34M/3aaTAPpY+9skAER6gZ/3dPT8JvDvSgIA1GpNqgCdbeiQgicAwCywM+tr5pfV38cEdNkAhpEB4L/7hstbjYCAYyYAnM39+0gAMzl/U/vgfduLK846qhhH/Af4//o7t1rnfZsasGrZvgb873//+5EEUnXAA1/ghzT43o8hCEAkIL1fnyUdNBFAl8V/GPjtfssZPQW4jH2eDGQf4LeznreiGDsrqg38gBzjnwx7Av+wGIFdRQB+BqJpQNLlCgT8TQRAvT8f+KPuqwIL/Gw7KgF0if/eDTgMQF0i/J68f5sEcPpxk2MRAMAviu8VP/rRo/a+yw7QRALDgM8+9CYC8N0TgVSAJgIQ2NvE/jbw0wCzSMAbAds8AmzbSgAC/xe/8AXrTX9WkwcA8EvUFwkMA/+udgN6wAv0GoRyAabgbyIBTwQe+OOCvw8BNOnRKYCGgWdP37+JAMaVAAA94IcEhhFAEwn0BX46hpqA7z+3if8K9BkV/CkJyB3ou2ICFCPQCX5F+fFnNRFAG/gR+QX+NnG/qclQuCtcPwDbE0FKAPq97c9DvwfgnghEBnyncOA2Amiz/CsasAv8qRgtACkasC8A9+T9d5UKgL6fqgBtNoBhJCBJoAv4fgzJFtCkDvBbEwFc9aKV06L9RgG/JwFPBL4L+L3A7/26tUU2WGObrLLM9BAAvc+sPzHLyUACetr7RG15EvCgHwZ+7+bzIcCa9YeBvwlE48yee/r+vmEAPGXLuln1ArSRwCjA9w2AiwQUENQFfhGA7ADjgr+JCNI+MZN8aP7ALpdMX5E/bfMtGUh+WhGBB/4w0f/Ru64fCP8dBfg5GahZBTjpqLVzPjYE+lGAn5KAxotFA5af28CvhmvPex1SV19uu4kIRg3jzG3XNSSArc87cME8e4F+3AVMcsstt9xyyy233HZxe+sjhxRX37pmzsWSrxxxRBaFcsttd7avP39D8Zvv31n8zMfmlgQ+WoL/+897XnHHgQdmEsgtt90FfvW5JAHAz+zPKwSQSSC33HYD+H9x1Y8Xr1/9TCOA73/5YyMTwN9v2VR8bHJ0wviKIwD6W9euzQSQW25zCf5vnLy5EAnQIYC+tgCA//WpIwz8ej/qNXz+239Y0DP4c8ttN4n9V68+IJKACODMi7p9lAL8vRueZq/jSgH//M//HKWA/K/kltsciv3qngxGIQDfxwG/VwOQAvI/k1tucwT+dOan/8fXXtubAOxY5cx/yPbDisNeOn69P8CPFJAJILfc5kjsx+DnZ369lwGwD/h9O/e9G8cGL+CnZxUgt9wmZjfIBxefF/fVNfPL+j/XBJBtALnlNssNUANwSACwp12W/1HBP1MCaLIBbF65qKDnfy233GaBBNQBvQf+KOD3uv+Rdz3PXvk8qj0A8AN2EUAGfm65zTIJNPVxjgUJ6FXvx2151s8ttz2wSRKYKQHklltus9Se/vQ1xY/92L7FPvuw4OU+5eui4mlPW1Xsu+9k2dfZ66JnbCqWPGNzsWrRScWBi04uppZcUKxYtLVYt/iM4vAlFxVHLr2yOGPtPcX1Wz5cXLThLcVZB91fnL767mLr8puL45fdXBxzwHXF+h8/x/ZdsegEO96++24o9ttvY3Weyeq79cUB+2+x83D8NYtPL1+Pt305J+c49oAbik3PvKo4YsllxaHl9+y3zz6Ly76kvMajy2MeVuy/3xHlPayw+9jfzrGuePrT19p3++yzrPw8ZduVt2/3HF4HO8f8sR97mvWw39LqOGvsWXAcntnTn77azrOyvC/udcOS84s1i061e+BeDtj/GNueZ8xxwzGfYftyDVw/+7If98N9Hbn0cnu1e1xybnFUeb88wwsm31Kcuup2O8+WA6613zkH18p98BzDfa+Ydh+88j3PgWtatv+xdk/nbXhDcepBtxZnHXJ3cdKam4oXrXt1ce7kzuLiwx4qLnzuA8XFUw8WVz3v3cXVz3tfcePR/664acuTxWuO/6Xi+qM+WrzimE8Vd279fHHPCb9SvO2M7xZPXPQvxXtf/F+Kd5z5g/Lzd4o3nvpbxU+c+pvFzpP/r+K2Y/99ceOWf1fu94Qd79LD31ZcvvGR4qKpt1i/8oh3la9vLq7Z9IHi5Ud/3I5/y/N/prhu80eK217w7+2cD5/xveJ1J3+zuPfEXy1e+8IvFq96wc/ZfqcffEdxxvrXFFcf+Vhx2cZ3lNWoHy1efOj95X28rriiPMeFUw8U5z/3jfbdWetfW1x2+NvLc7+jOObZlxcnr72pOGLZ9mLr6muKI5efY9+duObl5XO4vfzt5uKUtbfYfmeuv6u44LlvsufFs+A428tndt6G1xfnlM/rhqM+Vt7rt4o7jvuF4ubn/3R5Dz9p93LNpseLlzzvPeUzfkVx/IEvtWOetu62ct977RquOuLdtu8dx/1ieT+fLe/rS8XdL3zK7o/3r37Bzxf3nfgfyvv+RvGeF/9l8ZYX/Z490x0nfd1+5xynH3y73cfFhz1o13r2offafRz77Cvs2XBOXvntgvI5cE3Xbv5Q+czuLCYYvGGgLLVByiBhIAmcDFIGC33N4tMMlEc982obsAxUAMmAPHvdzkgAL1p9V3HSitvKQXttseWZ15QkcYkBmuMBoACo5RX4pwwEHJ/PgIX3S0swsw+/rS3PyfnOOujeSAAcE8AsNjAut85+kAADXKDnmJADxKYu0mkjgADQZfYawLPcABSOt86OL4IJJLneQH/CiluMELleCIBrD89xKp5HZMv52YZ74F4gUd5PloCH8A7+8bPsPc8boPMcLzj0geKkla+2Z6Dtw7HDdQcCWGWkpO/Cs15Svq60Z58SAGBnwDPAtx30ShskDCTAeUlJAgzSl236oPVbnv8JA+V9J/5accfxv2gD9fWnfNMG5CNn/TASwFtP/07x5tPKlYjLQXr/SV8t7tr6BQM0pHL+hp+wcwCASw57q4EREDAg+Qy4eP/SEszsA1nceswn7XxvP/P75fl+3QiAY0IAV5Xggry2H3KP7Xf1ke+zAS7Qc0zI4bR1r7IOwXEdfP/8lZcOEMCmZ51nIN120G3lMV9rQIUAOD4AAjyQAMfnHgA+JAlxAfo3bfttI8Rby2cEiUFOPMfLDn/YzhOO/UojDkgPkuAeuJe7T3jKCOD24z5nZPmKYz5t73nekAHP8d1n/0X5XP9vewaQLttfWh77hauvLa//Zfa/cU3nlqR0wnPKFa2ec4NdJ/d/zuQOI68GAlhpg1LA5JVZEyAxgAEYszZgFOgDuK8z4DPoeWV2vuaox4pz1r/BfmeQAgZmbgZxkDSeUQFgsQ1SwM556EvLmYxtGNDM4Lwyu3ENgGGqPJYnAEABQCAKATFIGMfb4Oa7APjlEehh9t13KAEEwlhm24fPyyoJIOzHObj+AP4pk2aQhk5c+Uq7Z4DN/fB9+H3KzhukiZXFovL+IAzuAfDTebYAk30lQXDf3BPHRAo4b/0bTari/k3SKAm5vo+J6lzrKtIT2a2zZ5ASAJ3/48WH7jAJgMHBzHH+c3+inDXfabMpAxiAMWsDRoH+gdN+12Z1Zrw3loMeAkAC+MgF/1i8c/uf2O8MUsDAzM0g5vgACwAAJgbpS573XjsP/aVHvt/ODSEwgzOwmd2uKq8BMLzm+F8OBOAkAAACUTDTA8wbS+kEiYHBzXeAfbtJNi8vTi6lG8DMvQI+TwDPW/5iI8FjyhnzpDU3Fmcc/BojALbne95DkOwHeXAOZn7AD7iRZpCGHtj2H4s7y+u8sQQ293PJYW+z3+lIAEGa2FE+10eNMJjBAT8dCeBlJTDZVxIE943UxHNECnh0+5+ZVHXvCb9q/wWEzDVBAACeZxcI6S2R7PgMOaYEQIfgJsJgWR5nZwaRZmEB8+Af326zEqBnACLiA3o6gOT7bQfeVQ6cR030RzyFKBjIgIXjSAQGSOE8GyLAIRw6wAvAmrTfwzVsNnBBJCIAJBBmQIAhyYLr5nxBDdjozrfYgXufaQRQi+b7OgJYZNfiVYAgGQUwA06vunA+Zn2eB89pud3z5qjmsE0A4FojU4Atcf/QSjVaXV47zwBgck88N0kSgJ1tIdkgUV1k+4kARGzhnFN2Tp5zUHdSAgjEy3nYhsGiGYnZGeABzDCbBmC+8tjP2KwE6BmAiPiAHgJAAuD7t57+R8UHzvvvJvojnkIUDGTAwqwMAF64+jqbdRiIl5bguObID9jsD+HQAR7AApyAimtAfAZcEIkkgPtLCYQZE2BATEGSeNjOxzUz60I0L3zOdUY2xx94jb2HBDwBICazHUSwrbw+pAAIAPBwLV4FePGh90UwA05JEZrlkVJ4Jjynazd/2CQZCIDfkGIAIOCDTF9x7Kdt5ocAeEWtumnLT5XE904DJvfEc+OYSBKAnW1RgXac9DW771eX+0EAXAfXyH3wrIJ684gR1pmlmpISAM+Xa+M8JgEwYGpdedJmpzAIT7BBySDbVIKNgXdKKX4igkIAgB4Rn1fAiCRw0YaH7BWwrjYwbrbBuF8F7gDwNQO2hUA8a60HsK2KQIMA2CYQwEWReDgn18N5OY9mPqkRiOS1OL9vIwHIBsA1pdt5FQAyEHAkEUE07F9LK5Omx3NdgBsCWFqRG9cUJJOt9gqo2V+d/aRicd0iX1O5yt8hSfYB8NtW3WmSABID0g/nCsS5OKpAnDPYRZYPEEAggRV2H/y/nJf3DGjERgCICMnsFAbhEzYoGWT3nvAVG3hvKcVPRFAIANDvPPnr9oo4+qZtv1OK///VxGDAyr4MSAYjHUAFgL8hzlKABxCdb6L1G20gM3MHoL3d1A4IIhDAL0fi4ZyIxJyX87AtEgDbc7wLS5GcGfEFq64yYBx34NUDBBBUnHeUgL/WxGN+hwCOXXWlzaZeBWAWFXAkEUE07C9phXtBj0dPf+WxP2sEAHGyPdeEZAKomc0B9c3lNXOMm7f8tO0H0dFRJXhm+szvSEHsA1E8+KI/MEkAiQHpByLBxgHJQeKcy66xfGaA3hPA2aXKBZFxH/y/N5T/L1LYRJg1JiuwHmavgD7opheZuCljnggAHT8A8HLrzFB8ZoZipmKgBxF4Ks42DDbNROoMzvB+RVQRJB14CQAJhEF/9rrXm3ohyYNrg6g4BkAOhBIMdU0EEPT5RdH4FoyeS+JvXgXQMb3ov9TsCwGQtbi9zkgLgMvYyaytDhlCVDJocr1Sffi8tFK1+AwJ8l6S0QHVM5Q6EAjganvmkgKWmAq0srqGIHl4AuBZhPtYXj3bQFZrjDjX2WzPAOaVQc3sAOjRL5lpELdlzBMBoONDCMzyd7/wyzZDAUjUAERzZjQAAEAY0Aw4Bh4DERFYncHJzHR2Obsi/gO885EOytmfzoBmfyQQBv07z/rPpl5wLUgeXBtExTEAMuoCxwSwgBoj2AABlDM6gMZQCFAgBPYLxsCbB1QAro9XZlIIg466YYAsVRoTt0s7Q7iHnQZwCAAJAAlBHTKEqGTQ5HqvNtXnffaZYwJYPkOCXJckI87FeZACIJaHTv+DIP2UzxxVA1JgP+4fW851R33EnpcnAKQ67hEC4LkgMdxw9MeMgLj2iWAwC/o2A4iBBojDDH9dFPsB3dbltxTHLbvRQLix3AbgM+DDftttu/B5a5wFw6A/3kCuGTXow/vaoPXGtGCLWB115xXVMRjogB0jGCBAykDNAFzBCBiOCbA1W08ngH0q0X5ZnCUl7qeqgMAiYMlrYMbJyksRrP8rq+1qL4ABs5ydAzleWakqMoJuiDYDuoG1lCCCzWWz874ED4ykMs7Hc4V4+T94Fhw/eGOOr+55TUIAS6P0Eu5nrZ0TiQWC5n/mWgDnZZW+zYBkoAFiZlkGtMR+QPfGU3+7eMMp3zIQ3rX1i2bxZsCH/T5j2/EZMGgWvK58pTP7aEZFHaADnGCtD8Y0vmNWAvwM/ACQ99tAR+/FCMYsiJSBmgG4mJE5JkCHwBjkHMMTACoAYEe0x3oPyOiQAvt6FUBGOo4TgPU6uxZIIxgn3296OoQGSQAw7wUw8fy4nw/kWKopgF9GUN2XCA7SReJC+gK4nAuvi0kx5fMwqaz8DJHwXCFe/g+IDxLg/nm2XAPX6wkA4uLe+A0yCAbRt5nEAkFjX+BaJhg0gBWQGdDKASvLvicBZnheEUEhAYm6kiAAAPsFy/VpNsgATHCDHR2B5oEpF5r0Yxkj5cpbacbHEwxAAB4PAxLIMZULjOvd3/T9p1VusKlpBCAbgMBPD8ffOKAC1NstjjOlrP5BspiKr8uN0FZFKQbRHTUF2BLsDgAAIABJREFUgEJOPB+uV0bQg8rfwrWtjmDVceUlAJzyOIRj12oZs7W8IByb+0cSCMQySAA6Zm0DkDs32CP4L2SDYNtgNPuwzfjolfeU4j56NoAXAfDKjM97RNA3nPIbNoDYj0Fss0oJAGblYLn+hA0yAAPBMEsBvmNLkdxm41LMRhQ/d/L1Bn6AxgCFAJAALq9cecxUzJgACMC/p/QwIIHsNBfYF+2aEYFRHTDmMaA9AaACIB5jBOT8zIgQgB2/BJdXAdgOgx+vmim5JoAIoCBJvXLfgbx2RC8AagoAhZx4PlyvjKC3lr+Fa3t9BCv7eS8B4DxlbXDHQgTBhflOIwNUhttLssUGAgFz/3hieC4pAeiYsgGwP+qR3K78F/x3PDskpgn5nwE2nYErAjjKZporjRTkqmJ7BvWiSveVyA3gsYIjGQAGZi3NcAy+JlebZlEBKVit10fxF+DIWs614Go00b8yAGoWm04AaxwBLK9m9UWVrrw4UQGWx+1CDIR3g66P9opaMpk0ApAXAKKC6CBIbCD46aMRtNL3JTEE1WJFlByCHWHdgO8++OtXxXgDSCDEW1xi988zliHUEwD7eBuAjiE7C/8D4GcbuRu5LgYWgwFg0xm4IgA+M4NhA2Cw8Z5Zn0HNzMXsJJEbwL+ptIIjGQAGxFbNcAxuQHbks84tX19i+jnSAAQAiCAAjmNW6xJMEn8BDoMfAxjX8shZ/ym4AcvrQQRGWrnUXGw3DxAAnXPQmc2Z1SEA/OUA3KsAiMZsB/A4PxIJKlGIUXizgQcyOK+STAAUBCAvAEQF0aECYQN58EW/H42giP3Bov9x2x6VAk+LEV4JWoiIYwQj4/2mgryovEbAz+88P0iA58nz5/55xsRCpAQAkXobQDjGG+wz18//gIGUa5W7keuaYLBuqgJNRAAMZlmbRRAMQmZ2GbU0e8sCDxhRDdhntRmvjnGzz7oGAqglAM24IThmow3qlZW1XL5yjIDYGILRMdgdUgIQoACuLPiBAJ4W9X+pAMEz8Qw7v2wPXk+WcTR4LVZXJLXBeQGCkRLRnGthZkZFUSzA+lIlChLM8ZXFfXl0S4a+NB4/ENTS6CUR6SgegvuHfHGxpgQQXJ61DQDirI2hk8EY6cCPKsLz4zly3QxWREpmeREAg1nW5kAQP2eDkJmdAQTYGdAMMvnyASO+f4CJYQ6XFnEE6MmAiNl484oLTMwGcCbuVxKAZlxEVYDHoMZIxTEZpJwfIyBWcKQQ2R2YyTwBCFAAF6mADgEEa/6tBnCpAEEquc3OzyvXAAlgi9A9Mcszk4Zgnx2VCB+8ADJSIppzLczMqCiKBbitVImQipCwkIIgGlNBLGbhbjsuzw9LPATFZwiAz4F0HrTjYyN4lUlmv1K6Af9kGgGwjbcBQJx8F+wWD1XGyBr8qCI8P54j1z3BwN1Uzf4+Co2ZnBlM0Xv72yDaXOnmW6vZcSrO8hjGsAEwWBloALm2+K9rkQDWxmAdGfCCcSxYxldWBjMFAsn4eEQDAQAizXYSpwUor/8z09ZusGUV8SyNUXSSIGrj2eJKdA9eAAClc/MqkpQRFGDyDCBBtrVuKtCySETe3Sh7iCSRIIFssJlfBBLiLwYJgP8MSYznJNJabW7XE2w/yJD/YHnlhmU7PUekO5NUymtm4EIAgD9EoX3ZxGtmcmawm8yC/YTNdMxIAIBBBMiCy/A9NsCwVGMDYLAy0AAyMxODGRJAD4cAkAQkAWD0QsyWR4Btr7YAoCfsGKgAHJ9jQ0Rvq4yPr00IQG4wZj7AG8TpWywQBkCdVOn/iMTMtHKDYenn3PLxByv5G2zm5JUZO6gEr49eAACFFMS5eQXsMoJCUACTGRYSZNvQHzPiCarKzWZ7QA2S7UJ2B1QSrgGiYebn/iEQ7j0lAP4zJDHAznPm+jknz479IEP+A3NJlmTHdgqoQroLksrXggQA2DdVkWWHVu4lOgNHgAIAEp2RBPavjFdygzErMqusie6/w+JMlhJAmI2X1JGA5nrcYp/3r/zmMkzymWOaG+zA6QRQu8GWuOudbFABlkY3mMhFBr4QB7E+qgjSwwe9AFPRJw9p8lobQU8wMAKqI4w4T4vkpYCq5oAjRScGKSO4KNfF0GsFNnkCQMI4ppLakAA4j/R7BQ7JBYuBlN/5DglOMz+xGoopYMYH7IjV2AAIPWVw0wEjMwkDEgBIdEYSuKIyXl1hIv5bbVZkVkHklUdB7j4I4AWrXhIlAEAAuOS/D67HD5hKgU4fdO2323ecAzUAYiHWYIAAohvs9hgKzDE5J3q/VwHOLIlAbjDAcIN5D3ba+ZmdUT1eVKkI7MNv3gvAdoRCA3p0fM4vIyigA4yACvLk+dzgrP3EASChoALxDIg4PHbVFUYAdEgKuwVSkWwOPMObqsAmTwAEXu2spDYkAMAu/Z7/TDEFZgwsO1JIMPp9Ks78xGoopmCCQXBoJcbKdcXsyCAMeuvSapZeH8XLdZVRS2ADWPyGFLGmmvn2NwlgbaMEID1XA722XC9zpDEZJY7VCQF4N1gdCrwkGiS9ClADeXmUNlZUoJDL0UcM6r28AIovCAC60s4tI2gI2NlaGda22+ysGAiFMctd2JxvsDy6RoMksqy676NNahgkgMvNBgABIAFIdYNs9Bx5HszydHkr5M5FMuG6mf0hAMiK+2HmYsZiQCNuhxj2xw3ogCXEwL/RAIJ7CvC8ojJqAQzNnPyGFAEBMOsB3AsqI5okgOc/+zIDpkUCluIvwGCgBiniXTYjIwUAYo59tUkcb7cB7QmgdoN9NoYCQwAcJ+QW1CqAAblyg3E9iMUhxuHJEJBUgkei+YmVsdB7Abh+3TMgRLeXERRJiA7x4AVhdlYMxHXl99wTxME9bX5WGblZ/ieHH3CGEQCS0PYqhJnzQH7cv4VDWwDWYwMEwD1jA4AAkABMdSs9I5ANxjwIg+eBi5KZnv8ghBoHdy7uQ647RG1+x8iK+5lgFgG0q2Nwy/po2JPIvF8VqSc3GNvWyTUBfHwPOBmQisYT4AZn5CXRdhBm7Kl4TkXdiTRSAvBuMIUCBwJYbMD1KoBm1zrEeW0MABLRaaavVYXaC6AIPiU/eXGfV8Uo6BrXmAp0SyRSvpdxrg5HnhgISpJXQOqUog09AchoBwFYmHXpBZE7lucNES2tko4kFXF9XA/XLS8OpBE8CNcZ+InpYPs7y1kE0DJobdauDF9BJw4iM7MLgJYbjG0BEwYtgMVMyfeQCQNS0XgXVOI9oANcFglYbmvuLgBezo7Bn/5mA5qi7ow0yv6SaQRQucFOqEOBIQAIhZnUqwB8BszKPTi/Aj/3CNExmweL+06TFJiFvReA6wfASn6K4n71apGS5fXpGlGXcJPyO8BDzZCLkPMc9szTi4MXH1eGHZ9tAUeoJdhA2Ib75xhcJ6+eAILR7ueMAJAA8IIEd+xvGBliJ+HZQ9oQBZ8hR66H68a2Q8dDwz48PxKKiOkwGwCzhRJ/gutocbSED0bsTcXIPiWSSFyGKBiAzDIKx90/ZvptqMTsxQMWboX8KhZArrsgjg8SgNxgygbkPDEbsFQf0mxAerg+H+I8GaP35J5U8pP3Asj6DpAQ7zHmyQi6trKJ6LwKu5Wrjtk1qE6b3fNc3kgAXHPt8w+qjyeAJZX4LmAjXZENiBSEpAEJ8Cxkc0FSgBi9QRdVAbuMCEAGXq5TUgyzRUj8eauBIGSN3RdEd2UDVu6vq020f8RmxDNt29ttBoMoGIDMMgrHhTBCyG3wfRtIy+0BhFmtS+kCEgCABALxGd0YsJjdwBGA3GCIrQoFrrMBHx1QAYLu+w6TXLg2izQsz6foP44n96SSn7wXACMg52WGJwsRY56MoDwrQMmsemWVr6Bnx30TBwAAg2v0QbsGjgtJknA09czTLOiI8/E82CYQ1lvteXkC4BiI9y+rgI10RTbgQ6f/oeUcQAJIAq+ubC5ICqgF3qCLqoBdRgSA1ABpIAVIipmo02mXR6u53EY1CUzFGZTXkA67JOrVvC41FeBqkwCUAivfOb+FyLqlEWiywNcW8RWNBLB/FWevUOCubECpLgqq8b702mUZYuG5JgUjcS3axsTmUrIIyTYB8CudUVJZkXIJSoJB5Of+g4dggz0nhd9KyvC6fxD7pxoIYDK68jg3x1NgFm5GSJAZHI+LbBG4S3lFPYAc+F2h2hDAURUxIEVsrDILEf85h9JpGajBan5vDAlmxgw+5IerQJLgG2dwSj+GLHg1CaAEJhKAUmDZDzGf3xBzBYgwO99mZBAi1u6ywY8RzBPA1ZUbDOApFFjZgHdaNmCtAgCyl1WqC9dX+9IfiapKkGxCEhLXBAHICxAklRB0gx0kJNsEI2gA4gftFbBxj6gOPB+IEZUDVYD7R7rgN6Qfu65SSuI6UH/Q/zFMBnfjjsr/P0gAvIdweW6cm+NBdoAYNyMkiPhOMBYGXCQO3KWQBOHYkAO/WwxHRQCQgYKHsPdAAoj/FgcQBuc+cSauM9ymomusdoetqWbIo6ugmiURwICPGYaZUhl5sj4HiWHZNBFY+zYTwGQkEvRrZQOmKkAglxUxGk85+HIHMusH8qnBOOgF2BAt6ABbBlA6x1pckcX+laGSewr5B5NOVVpqYOKauPdwzHXRq+BtADL6pQQQpKTaBsAz4xogIcAK2BnMkCBSACAX0BUoxfMhUlLfWw6HC0jiOSoICImFZwIAgji60wYr+rpi8RGFg46606QDZlL61ZVVGxKAMAAwoGeGYaZURp6sz3S2xwBIxwLOOTk2xz2jMtCJAEzyMDfY4zEUWNmADGyvAgBkRRNieFMOvoXplsBk1gdsEASSBvcCAcgLIN++8h6YwWUEtWzE8vxm08BQWdo5uCe2Vb2EEGp7p4EJLwr3zjE5v6keJuI/YLM+9w74A+ENEgDPm+vhuHLZcQ2Q0D0nBLvD+8/9GyNBbCGI8QK6AqV4PkRK6vuQw1EHJPEcFQSExMKznlCySJ1LXrvuVGgigHSJm5mPjt/JDsDAN5GUSEBXEEN6frMRbNk0AqjVj6kY2rqumuHOWDuYDSg3mAjDpwPrvgJAF0d7hrwAXJ+kC3kZZBsQadU1ETZWobtHGyGwTSDFxTHCEaIJBHBCJXVMORvIVNyumQBqGwBEgjSh8F8Ay4zN7E62JYZAbAHqAB5yoIsAkAL0fI6o3LncowUKVYFLgQAX2ayIMYpByEylKDW+t0ITJVAZsICd7+SqM+BazPx9Bi5894iZhMH6ghjS8zECYgW3QhVV0g0D3hMAKoBmQYUCKxuQGfnhM+psQEAhNxjXxAzu04H5jusCgCbhlAQEAcgLgA1A0gXXCyhkBFUyDuI9KlAQ899WWfTfY9tAJLI9nFDO6hANBGAu0/K4l5rx743xXrBHkGeQEkDwktQ2ACQYpAmuBRUEQsK2gvHv8TLbEkMgKdePbv9T6w+VgEcSoIsAMEYyw/N8uCYFJHFPV1aBSxAg1zKxn4meKys32NIYQir/ea0f+4o4Rw9UxFEkoC+IEWIFphrdgE0EENxgT3MRcnU2oFcBQojytVEKCG6wOh1YxjnFwtdAlRdgymZCACJfvoyg5oIsASIRXPer+5CRMa3wwyv7ckyeg1x/cnEGO8UgAdQFUbzHI3haOIbsHhAqszki/7VHPW5SQOiP2isqgUKPkQyCm/C6eF+1O3cqqkBLq0Qk3jO4zdpdDsIQPnqXgYVXZmkG7VlV4Aqg8hKAKuJAGjdaJGBdEOM6i31/OIreiMBTz3yRicGQgCcAC4opj0OwjkKBFWgDILwKYNmAlRuMwY1Y7tOBg3HufXZMQAepAVR5AULQ0mcMIKHoxi9EIyjABSDKFdAMz7GDWvSuWLSEUGaMmqhNEAD7huzEJ+35IMZfWrk46SkBSNVSanLwYISKSDxLrgnSQx3BcIfI/9EL/6n4QCkFIAmQes17VALAz0yPfeBN5iX4RrwvCATiurTyRvB/YWAkaMiyAYPFfMlAGSn5zVXEQpZ+SQCDFXEmBwpiMPAYXPtXgUCyhHe7wVZUXgCfDTioAqC7pm6wwXTgDUYGIRb+sDg7ywug42lGVequjKABgOuq2VixD2viPSpfQYE6/lkpFx/J5KBKBeJckVAcAdRhycujEVGhz1w3+zJjB2t+KBQC+JndX7H1p6zqEkRw9ab3GgEw46vykpKkIEdIZHHlXq1VoFV2f4oN4H4RV0OI6n1V+OwNlhgDMBnkqojjJYBQEee+GAnoC2KgkzILAwipDGyHG2zD0lMHCEBuMFn+fTYgx/UqALqr3GBIAQx4nw7MPvi8Qyz8Owz03gsA0LhuQK+8Bt7LCIpaILVBsQ9cizwWyufnOfEbzwoCwI6A/x5SQDK5tVKBuPaaUGoCYPtQqOReI5bLq7gHy/wrrxtgMmNzbVYopCQBwP9wObv/1KX/x6ouQQQfOv8fjACQAFR5CRuA3IMQ0VVVYpBUIKQWSAbS5Hf+ywnFzacRanVFnH2cBKCKOFsjUJR8woACVABKBkCFqDYTwD7xN6kdMsp5FUDZgBiwqIiDG8ynA2sgs59A570AAiGz4WRl3JMRTLYAqRCDZb4mK+AsrsjwaVFaEQH475A8lA4s670ngMFsw6XR26BrEHkp9ZfjbKmSfiA+BvntJ5ZW6GM/XkkCj8bcgxAXcUmswhTSlSedCrQ05jLwbGRc5H6ZvSknxezLLM3AtpDZqiIOUoAkABnKEFEBii+IwYBi5gFQgIkZJ8T577TuCaB2g70uhgLHbMDys1cBlA0Y3GB/Zm4wnw7Medk3xMIHCcl7Aa4wd16owIPNAEDJCCZbgGIPZLCDCNDFAT1EwrF4FqYKlcQIAQBmfUdH8lA6MESUEsCpLtuQ7RXrr3Rp9gGsZBoyayP+W1h2SSrvKMutvf/c/1b87BVF8ZMX/2uQBEoJAKMgtgCLiyjJAq+ASWDlf8D1SwVSOHMoUPIOkzBQgSCzCWXBTSeApdMq4lgkYAUmiemyHQQ3YACkPAgCVBMBKBS4zgZcM6ACLKqyAQFWdIO5dGDAhgoQYuFXVMFItRcAECs6bn2V6eiNYKGe3mQVSbi8shksjYY7GUd92TBPKqoapPvjWhHFD00IQNl+dYWiOt9AtgaITqHDPNuNFpJ9pYEbsf6SqbeZkQkCQALQ7I8NQIVIFearCES5ab07V8Zd2Ul43gzwLSsvscFMtJ4q4uDmUzBNKDR5XxUJ+OhAQQzZDhjEWJsBZPAgPBjr5okA5AZD11cocMwGLAeqVwGurLIBARag5dg+HRiwoQKgJiiZxnsBADHEZGAqQQmJyAiG6wydP1jfHzFJBBKQNyIEAQXjKMlLvJ5QXrO8GADbIviqmAY6AMZQx3k8AYRsv7cbAUidCrkPIdbfXHjlrK/QYZ4t0g42DsCNWP++c/66+OB5/68RABLAh8//H6YGYAPA9Xi7eQJCuHSIQAwqkLkaSxuGcgsurYy7nI/z8t86Ati3QQJQRZwQ0TdYEGN99BwoCg+rs4xrXQSgyrghyWZFVAF8NuCSqvIOx/PpwIBC+QsYuQ5IvAACk3LeVZNQ5ckUE7/GgplWR399mCkXDcTn++uVgTJ4EY5OpIV1dp2eAFQQZb9KCpDXRIE/SnemWx3A6pogNdVcYOZH9IcA+ONuO+ET0Q5ATAC/8cy5J+UOhBJrR0RSlS1D0puKjnBN3BO+eWZkVcQJcfqvihVxeK+IPl8QA1EypMTeZ0Bg0JFKjPFK1YVEAHKDbSpJQKHAygaEWKQCACqOKxBTEYfj+XRgLNwATbHwXI/3AiA1ACaICPCrJqHKkzHwb60+n2uz4kOxTJmCh7ZV9Qq2lHUCjl55cSUJvTxWGkbHD1l9O6PBFMOgJwDArDgByExeE5N2ynu0dGfi9stt2VfXCKlxHBKrUHkQ/SEAJIBPXl7Y7A/43332X5rRD0s/98SYkAoUqiLviNmAkKGqL/NfImlwTfwXE+0VcVbEGVEFMZjVQpHQ46sBvTjaChhUR04jgJXT3GAeVIMqQJ2Uo5BjpQMj4iK2owJIz53uBZgaqGK0vnJ1KVJOwTWSLCQCh5p6z4iRgE1dxUwFpGBAW+syB2sCUIEUBUOpSrEqIikgaUkV6afAIhUOYUZn1qeLAJB8IAFsAEgCofR6qA0QYhLWxXRguRAF9lAkZXW0A4RnPBXrIagiDoM8iOaqiHN/jJ9XQQxmefRKgMSAxkugasJcF2L1IAHsiAlBCgVWNqDKf0kFAIgci1kZd5sBtUoHJvwWsf1dFMWsioHIyi0vAPp0rGJU6sDM+jKCAcYQXPOeKFlwnbINQEaQANfHs0ASwhZCdh6f+Z17lLeB+7dEpioJxxOACqQoGEpVihHBEckvmgoBSXx/o8XtPxlUnHLGh+hQb5j1cfWJAJB8Hjvn/zEbAJIARKjaALgupQKpjqOyAYnZCEVSQjZjyEK8sypl9k67x2kSQF22en2c+etgmqkYoKOZUq+eABQlVwNkckg24LqYfhvcYCEdWGsJhLJaIRaewJYtzgug1GNmdV8xWNZ4suFqdSVU4sGGwfHlGmwG/j7TjJWa0UM9vUECqGsCKg1460BFpLrAyFRl9DvGLPyqs8B9cf3M/CIABf1w35Cfyq7zG+CvVaAgiSgbUKTo6yzUxsclMeGKewPEoThm0FGZ+bbbQH1zLIjBYFFCDIOd2TlU9rk1VvjxBKAoOQEEfVTZgKQFexVA0gWDEkJgxlI6MGBSKG6MhS8DW3Y4L4BSjxGB/ZoBwRr/PsuGAwSXVkU30N+xYXB8hTpTEYh7x0ZBnH5QhUIZb0Unnu2Mdsy0KQHUNQGrNODyHHVFpI/E2dfKoJdBPlwzLlPVWQgRe98sZ/7fjQSgoB9sAJDfx2LZ9T8yspEKpKrIygaUG1S5DEGqeWUsdhpsE6Ei0oSviOMjAVUQQzO0xGQDaWXUUo69CGBTdINtnhaBNz0bcOlAEIz0dqUD28IglVtPFXS9FwCwmSpQFSmRcU+FQnwkosR0nU85Df0WBnlGLKctnX6QAFQT8IQYmecrImkxFe9KVJIO18s+eE9Oqer9QwB0RfQpdZcEHgx/An+IhrzIzqtsQD2vpbZYiLIglzliX+IqIh0RJQBVxAmRgPcMFMRQbIAMVwGkj0YPwSABfCUAr1QHFAqsbECkC68CMOPq98uqtGKfDgxI5dbTghneCwDYTBUoz4nuS8cSjgSAnq9IRKUZSwyGjEKe/fst8IgsvUOXnGizPwRw9IqLbGbUwiCqFQAZSqf3BBBm39fZNVuWYHkdviKS5R2U70Py1EN2PVoPgOtlH/z2xOaLABD/8ahoERBeSeAhDkDgD9GQn7fzKhtQz4t743/kf0FSQ33hvZU7V0Wk8j+sCGB5tMgPFsSYTKzfi6LOv39VdtsTgNxgCgXuzgZcFFfGkY6sdOBgFd/iYuEHvQAyjCECKzKQeH0ZwVRK25c5F4BldAwSwWSnyC8VyEtDgwSwesAGAPhUEeng6npU4x/9XrO+rpNnJaCLAJSxp6QdVT9SQo9UIJVoUzbg/lWgkpKQ6iIpE+4/XBRVNl8RiYHCbKekFRXEuNhE8jujpZvZ45wqbh8geAJgdpEbTKHAygaU67DOBrwxusGUs+7TgUOu/gdCLHwJNN5DAPICMCMyQyICKzKQeH3luqPfY+EOi5C8wchFAOZ6LAW4PC/3yEpAeEAgACQTPjPrA/qzLcT5Tns+F1bSkCcArQgkG0BYGCRURHpldT0vr2r8o99bsc9KUrH6AeWzwr3HPiIAZezRQxLPN43gVJZNKpCqIisbEP0fEuB8oTT4w7HugDwYqogE8V7uKiJNyPrtl5VSgk9t/V404A2oCWDf6AZTKHCdDXhYowrgi276dOAQ0rtqIBbeewEY8NwoIjAdC7iMYPK7S/xWkYzah7+islksinUH24KTailonVvBqCYAWdHrTL6pWBFJKbaH2uo+2w38B1VrGgTf/vZgz6jKrimeX2m6qAOK2deiIcrqCypQqIqsRCAII0gXgexEoqEs+j6uHsLT4oIsdUWkzTES0BfE0Ko9iMcQgwpnem+ACIAu15hCgZUNCMggE826zEK+6Cazp08HZtZSXIHKWqlkNrM7NoAPnPu3JgKjA2MBlxEsVMJ5vBK/n4hFMs6pXIpaEkxqi8JzATz2CBJ1yAQkRx9PxHYLGnqTGfpSAgBcWhhEQUKqiMRMjTiPaA8pAf5bqzUNIAGuDyKzsmsluEM8/29UabrfMnUgxOw/VRVl+ULM6mM/qiIjIZAIhBsUwkDS4BlDcteUzxBVjetVEJcqIiEBQACxIlJJtBYJqIIY3u2lwTJoBKsJQIEtyhxUIg4DUsUo0mxAH1Tk04HrnPmpSES+IAYd8CMC33TME5EEAD+gCaWxw/lWVyLwARWZ+HRf30VM3vYRAnX2iRmL0wlgdbxOH30Yc/FL0COZ8AwArBKKALHKmEEO/C7/vuIZeK9KQqr3L+nBVKDyu03KBqxCfXXMYJANS5fV6dCTLRJAsHn4SEAVxFBOQAhWeYWJwMyOuMG0RJYIgBmbwaPMQfZXNiB6qFcBVAlXK+Oo6KXSgVX8g27FN6YejF6AmyojWSg5/p3SB/4/LfhFRjDEY1x6oXbeI5U94INmROQcgJdXyAcikwEy6O4PVtWAX2mSCffD/YdaBTunEYAVRKkWBoGYIDWpGBAYEXtIJlQEArCWUFSu9gOIVcYMcuAZyb8P6FXeS5WEiFUIpdB+Mor0EArEQDYgbtAHrCrQN4wosDHw/Llu1DCeH89WFZF4pkGVUUWk+0Ik4OYYCbhuoDx2cz39Z8RlrZRMo1DgmA1YDqqmbEBFuslr4K3+9eKg66oc/qWRGLQUGTO8LOIQAOCHDLQ8mc/Mq/MPNhdN7k2/hl69MMjyhspBngCWxvRlSGZxtW6CxOicc62aAAAgAElEQVSwzNaWuHipwL2pSsdFZEcyUP4CoOWe+F0BSYr4U16/7oH7gWxsbUDnBg0FW8P6jOHZBjKuC6JMJhKAv686EpB7YqCrEAZAQAQ+sdIZee8JQGWy/eKYdTbgY43ZgFoZx2Zglw5c2xlC2jEGOnkBrq7WBURUZoaXRRwCQAKADLQ8mTLz8CIg+kt9ABCAHoAT54ANQiv/hHO/w37fXhUCOStWDrprgABCEE1YGARSwwvCObWwZ1hm6wMGetZF2FFV7EU8J0KPmAUkg5C/8CsVEXzFAK3FTbQ0mPL6dQ+QABIN0oB3g0Ictj5jKRkBeqssVD5b9lFFJMR7CEAVkZDSTGVxkYBGADICNhXtTEtX+cUx27IB05VxtLyY0oFrd9TygaKhSoYJC5OEBTFVmlxGMG6WfAD0ZRnC/DJdK2MizvpWy74WBgnx/CoKum+1bkENFBk+Aymtj+7JA6ql0nRfWsYLEGtdRLqKbihrT1WMtJ6CEnWUhFRb8ydjdKBlA1axAVoclNmf9xsHVkdemlREmnRBXCunRQKG1ZePt/vHCAhAAAEW8JCvfsMAAcg/7hfHlF87VOO502UDfnpgZRxmeZ8OjGuQWTV4Gt4Si38oGSYsTBIWxFRp8toI9neWD4C+HAyAv2qRc4qpv+GoJ6rVgN9shk2Cj8Kaf5fZ55Or1Y8BL2BRUVDUAiQbTwDB8BnyFBQejGQBOBHldV9axgsQo5ZATHQV3bBXReuV+Qy2nkJJbErUwRioBCSpQIoO5FmqKjIq0LvP/nOzF4QFV79Y1SV4V5VQFSoi6VnUFZF2VPdURwJimERtsrUBm2bI6QSw1FntlQ24eEAFYED5lXFUKkuRbgFgT6tUgWckXoDJSBiTthx2EIllBOOVmRRfONIAOrCWJAvi+LqYSafY/zSIpy5FtiIuv6XZfZAAFrva/Csqo2GoiLS8ck8ikrM/nxW6G9J1H61sE2F5dBFASJK6JK6xKGDbCkoxUWcqRhkqG9AvDsq9DpZFv8Suo66I5CWADVEqmB4JuD6WYOOZMOhZHNMvjy0CQAWQIUl2AlnqmWG9CoAo6lfGuc5KZYV0YC0MouKdDDwdT8kwgIkZFRGY2ZIuIxivGL/whSMNoANrSTJmM66J419lZczCIqeQGhZ9xF/Az2yIDsxvWoFYAUCeAEJNwBASrNDguiJScE8ikoeMwQ/HRTzxyROeCwloeXQRAFIABKE1FqlliHh/o62g9FhUgRS6rGxAVAFmai3BjjvQQqCrMu2oGaqIdLpJAO8ZqIjE9/rPFAmIZ4f7hzgsEKjLDaYVdSUK19mAmweyAf3KOMpC06wmdcBnzwUCWB51aNW9k7tPRjCbIY0QQpUbdGCJwFuqxUEOMJfX4mpdgMmBGvv+PgT+dHlsEYC8IfJ2pBWRJJIrLgGQhnr9AZyI//LTiwC0opKIURWWg66+walAyjRcX63QVLlBq+XE1ltZ9AtcRaSr6opIsaBLXRFJkYB1QZR1Meoy1ByYiiqQXx5bBMCsiQ3gpGpF3RAUdFcsFeZVAFnDtTLOHVUWmmY1qQOSKORaUzIMoGc2QgSWu09GMN4zyAkDhlzQgeUa22GLg3zJZmRLWy7vQ9GHocb+5bYyECA4udLt+T5dHlsEcJatIhwkBCQA5ftbRaRSheGeUTEUlwBISYASOBH/tTy6CEArKkFWAJ+1AXHbcTy57kSCAFLZgHKDajkx9uWcxAUEm8F/cBWRQkEXVUS6rHLxIWmpIAoGz7CSUTCGhgVE32HPqJEA/OKYdTbg4gEVQAtcKIMO0Pt0YAsIcivfDBoYl9bVdyx6LwTDsN+kWdDDLBlWGTp9QAQ+qfKXH1lVMfa1BuqaBvXKQApVTpfHFgH4moCSBHxFJC0JpkpAXI/0b4hKi6gwO4sAqF0YbBTXVrEJl8RVjFVkpVaBpuIiohL/tR6ACovKdTisIpIiAZXgpHoEQVVb5JYMrz0zngBQAcIa9vXimDLcMci8ChCAVq+ME9xgdTpwCAiqV77hPOHYr4yzv/zhzGZEwoV49s+FWdJSdT8X1QHEXiLiSAYiDgDQQRjMamQWIq2ErL2dptsqs5HrBBzp8tgiAMAO4Smike1VEemSqoagipqg+3M9pn9XS6UzIwPyR8rZ+YkYqPMd8+UrS09LgwXX5E9EFUhJT5Ag1yM3aPDlBzsIZCHX4dvP/ONYEekuq4j0c7EiEsdUJKAKolgdxPKY3D8qnJYMVykyjKATzeWql7hswDpvXwPHr4yjCDulA0MAADvEwm+I4q0kAICohCK5uhTIw8CV9TsVgZn18IMzqwIABdx4F2O9YOekG+zp8thrK0PbMQM2gDpteF2sy6fVgDUjC/QyQAJ8SE8EcM1Rj0U7gDLz5AJUspPUDJUmCyHKwZ4gt+L+VSSlFgkNOQ0XxeXRByoiWV5CMFr6gihB91/k6hHuE8+fEgAqQNCV68UxlQ0YDGSvddmADw2sjAO4fTowei56OSJ9qAcYLOdKhoE0lFDEDB5Wuv0FkwCIjruxsn5DIJAAsyakwqxHHACzKrp/KNn1CbsmCADAW4HRqhS5Bnu6PLYIgO5tAFIdQkWkUJdPqwFrRhboZYBE4kE1EQF85IJ/tGId/A5QVYkH0uD4UoHM01CVJuM8WoYdt6lWHFZZdNQanoMqIr3eRTuGikiPxUhAFUQJCVI7qniLu80LcnIlzfnl0Y0AfAjwoNFvybRsQIHZG940yzNLAQRm73rNwA0x0Ecz64pqxR+J+4dWorEKcoSlyYNhTZIEwGNbKgIp2s/KWlUEMLgwyFS1Nt7g8tg1Aax2JcGWxrRZHzikWVjARHfnGrRQqgqTyI3H99gmsAEg+selwaoEJK8CSe3g2Qjg+1c2hjpZaHJgdeR1VSyBCEAehToScDJWT1ZF5pq8Fzcujy4CMDeYWxxT2YCQQFhR55Zqtr8vgvnlZnh7aCAdmFkKIDB722IU5UwWjE4h0Edx94AJHZjZS0Yw1bIn5DgsTR4MayGY5uMGPLalIpBWLML9BwFwHVyn5SM8792VePvItOWxRQAQlxYGUTSiKiIxO4fFTt4bZ1OAie6OaqOFUlWYBAJAAuB7bBPYABD9tTSYEpCkAllV5ErtuLR8NloF2NZXKDvP/HzLiwg1FrgGVUSCSIwAXEUkRQKqIIq5YKuKzPxv2G8gm+Mpw+aWRx8ggDoZaN9GFUBFNbQyzuIqS0/x9VoYpI6Fr70AAnSYmbba69qq2IVFyJVdgTtBBF4fwWcit8X5h+xDWxfAlscOIbDyl9cLgyyPgPHLY4sA5LLkPpR/L98+96e4hRCVeIwBS3UCFY2n5dEhABXdlDESSYD8fF61NoDIcb8K3HVJ9HUDaoZUKyVIiWhVESkQgK+IVEcChoIoG+L6BWno9aCRtyYA2QAQD302ILOpVwGYRQQczYg+HZjZKljgFQv/s9ELwKAGaDfa6kIftdkcUMsIRrafgn3oqBIMeH3m97BG4CeNKPCBIwmEJcs+ZzNjWBgkLOah5cT98tgiAAyVWhgk5N8/YbOwIgWVwBSiEh+v1g4IdQIVjafl0SEAPu88+evRGEkxDvLzUYO0NoDIkQ646YoeDHp/WFRFORdKkFJwEffDvQQCcBWRXCQg5wlFSN9k22tlYSQiohsHlkd3BMD/NyQbcGVi/Z9M0oGnogsvxMJvHSiIofp6IYrtyoFlxiT6WsGPStTms1JVNTMeUKXUSh0IBHC1rQwkKSCk5tZr46UEUC/xVYc51xVxJqPlXKsZLan8/D6zUMa8U6wm/81xibIQ3HP5wNJgSCq1CjQVpY26Ks9KtyDqelcWfU1SEamWAJBAwuKgg5GAXNsKW+Fopd2jL2PWRgBBLZqKXgBlAzKLehUAEVJusLDO3IMD6cChnn9w4TGoAbgviKH6eoABgCAGywimFXNCwY9QPovPiOcWMlvNjFYlpzyPLOIQQCgJroVBfs7282vjpQQQinaGhUG0BqH84ACB2V6vlqVnbshP1JmFpbgtY95brCb/b5mOHxYoeSquUxiClb5rorlUIK5dLr2QjXePPVf1Cy3XIoRXI/77ikh0EVqoiPQFiwR8wEUCQgDX2wpHO+wer6rKmHGffnl0TwAQOtfFc66yARc1ZgNqZRzNSEoH1oozSjFVyK0KYhgwy9lZkW8KdAlGsA0DWXlKz92/KslVW98nB7IQVSATMVtVgTm+XxtPy2PXBLA0Si91PcDgB1eacNCzj4n6tpXjqmwTfml01dbXghyAUP58pf8CUqlA3KukIEkzwc34jIF6A97VqIpI9SrEriJSEgloKdEl4XD/i11mpsKvvRG0JoB9BhZHFQEwILwKEEJ1740r44QZqU4HZmAzwINVeUcMuVVBDICJm8zAUYqpCnS53moEvi2W76Jr9WBmXwa6RQhOPRhnMZuVp0KpbogFMdsWBqlKXPu18bQ8tggA4rI6/5XRLZQ1D35wpA+kh6BnP24zLmQDISF1AGLF30vsD6+/be4+QGj+/GppMPYDpFKBuFdJQTIgIn1Iojq1qjcQ6imEWgaxIlK1CrGviGSRgCfUkYBIGRAO949EpnyMkPpbL4/uCeDkan1EhQI3ZgP6lXG8aKoYeOnYy82vv8p5AdaZVKCilCpSKSPYQdVSYoqfVyy+9xJoQc/aB78qhrbaykAlCJQD79fG0/LYIgAdU8VNfaThflV+vmwQckFyP6oSpLgDidpaaEN1BFFBtKhGbesIUgX7Bc9FyAZUifIQN7GoYXXkNa4i0tr4nVx5IZ5iMBJQ3gXZT/aP+r5fHn114gati7zU2YAbp2UD+pVxLq7WAFA6sFx2vDK4w+DdEZNhENNVlDKsWlOXo761WkpM8fMqAea9BFrQU6HCSg1WyW5AoBx4vzaelscWAeiYIXYhLLUV1jYI9ggkBpXGvspSjz9i98PnV9sqvF+Jy6Nbae1qoQ3VEUQF0aIa7CcJAgJkVg6ei5ANqBLlYSXiV5lIbrNxqWbJ8BgrIpXPGgJQRSRUK4jv+iQSkFyAneYCDYFAV1T6vl8e3RMA/+dJVaQnzyNmA5bkSjbkhA+FDT7wFQ1hupNuZqq9AEF3Dpl8AEQ16qIRrKpyEySGNbHQiCQHLSDqfff1arxrolge/O2XmKU9XR5bBKCCGMp1VzSfSMQvka2YexkY+XxUtUKyEnVCuO1VJsEo8ObIKvUYUgv6+7oocgN4ZQPKeCkJxxcRHayHsNqpA3VFJGVE+khAiGgwEOiiacuj1wSwpmFx1EUxYMhnAyIa+5VxZKyzktjVwiC8nlfNTABKXgCAd0WVyceMhA4cVp0NRjBVuUGE12q7oZJOkBy0gKiqAqGCENKqY0ssRwcG7IQDp8tjiwBCTcAPGllBVBCIKuKENNx6iWzF3HNdYfnzzxqwtTy6CIDPSDAKvOE9sz6kxvGkAnFvN1lV5JANKDeoJByeG4CkLDqRlSH0OlRECnUTd8SKSBdWdhCeqY8EhIi4f3MDlteDpIUtxS+PLgKgW9HSKtRZtQBOrxY/1SKv7DOhlXFqUbnOcKsXBFldDdINLhkmGKnWVwuLMivip1cswPpYGOP4yuK+PLql6tWAVkX/e70239KBhUGwEahijl8eWwQglxc9nGuLM4atDxGGDvyI51ol99Cq8KZfTkvLZ8nbIIKAhJjZleNfpwNPxmxAuUFVpMSHOjdFWuoYdUUkRQKGiEOOaZGHFgh0kdkYlASULo8OmOsVmevFUQezARe5bMCj7X/XyjhhLcC7K1dUMEIxy6ugJIM0iKYhGUZGKkRedGBmZvz0igW4TYUxNodMPYhGi3Bur4qMAlKs4ooNgAD4rMi1l5nK8Zjp+uny2CIAroFrA0ghK/ADsSIORsUQklyDH/Fcq+RyXBUX0XJaOyrfvbwNgSDC0mDM7BxDKpBCd5UNKDeoipQQRwBJcD/M/kevuDgmJIUCqK+PYceQlCIBVRCFY/LK+TECEgikxCK/PLoIQIR6oVsc1WcDWrFXZQOWz8NCgX0pLhmj1IPxTDNySIYBUBp8WihTxS0YoMpqszDXclvr1ToCGpTe3VinFS93C4NsiDXu0uWxRQB1TcBjIoBUEQeQq9bA8qo8l2oBciwV2VBBDhGAj0LcWC2oIcPl/tV6AUE33xoX89Asv9YWB705rtWnsugis+6KSJPRgKeCKFqKjOPrumV8PKKBAGo36PRsQK//Q5R+ZSRme58ObLnz1SzCjB1UgtfHZBgAxSzI4NNCmcyggIYBqqy2myzM9f1VD+sIBFE15KkjBkt3VYowIinXgIuMc2GsS5fHFgHUNQEfj8lFqogDyFVrwFySVUiyAmqY3YOk8jUjLhFAiEL8cpWK+8W4NJgt9lGSiFQgjg+5XFoVMoFgODa2gldVa/WpLLrKiKkiEpJAqLsYKiKdXy2gqsIlKojCMbh/jq+CnzI+vjYhAMUXXFWpTGk24ElO/4co5QbF0xPTgcPCIIsHYuG1/p8G++pqsQpVvgmLZ55jAxYwAqqwEs1pcfAqoKY54GhRrEAcFgbZN9oGpi+PHQggFMSobQArXUUcBQ4pJXlxVVSkrrsXZn589Za5VxEAYN9URRYeWrkX6wU1JqMKJNE5FOE4ovLfHxENlcpOlOpSx+B3VUSaGiiIUi9KEgyT+1eVfvzy6J4AfIXi4dmA9cpIK817sCqmAzNrvKgSEQGjLQdWrf8XVq4JfmZAb5VvygHI7B+MXk8YGAEV4GGmvMFZ+/HPM0NREQgQEHFI7r1lsVFdl4i8kmDQi5nBAFq6PLYIwApiOBsAIJF+DyAUU2DGwLIjhcS6e9XMj68eshIBAHbEamwAhB5raTDAGDwgQQWS6GxFOCrj5RWVKw99XdmJUl3k7kMKoMwY9+4rIkl68AVRVAtBgUCcA8OkXx7dEwASQ3iGrxnIBgyVjK+PKkBd8TisjHSDeQ92amGQRS4tdpHzAqyI/mVEYKWzyggWAna2Voa17TY7yweuMFa5C9tXBlpeqReTMU7dL49dE8Dl0xYGUUWcmJNfgoTZki5vBdcTIgmvjoU3IAAV7wBQh1ZqDMcKKcXHRDtCIKe1MU6fvq4yagpsKkmOCrGmKu/dXRFpcYyrkNdCKdO+iEq6PLonAElei2MJcE8A610Q1yrnBl0bg7FCOvAaA49Ec6UFb69KV6Ovy7+MCBzSWZ+KRjBmwust6ecxs4IzO8sHTjIQg1l1BMnMW1M+l8MPOMMIgJmQGUiuMQY/n9PlsUUAsSbgtrAqrhbAAHBXVfUDkDzQv5kxkTzkhkRKUbUdZn8IALKy/PxScmE/RRaGJc1CeXGpQFa3kDj9KhvwFZVRk2uW5KSy6Ng8FAOheocQQF0R6eUxElAFUUKV3nfZ/Z9fqQNWL2Ha8ug1AQQ3aFgcdSAbcCqoPnU24M7oBr2gWiI9xDg8af/xhI+FrzPmVkWrv5JfNAtL7JePOi7hbSLwLfa7DGAyzjUtj60yZCqTrXTglABktIMALMzWfPEVCZRgUNVfLaMdVtS5KFbSkSuP7VVqS6m6KtihpcHCrL3eqUDLqvUQNsacgKXV0l1aJUi5BksrQ2hdEWmjWxtwciDGQiCvl+xa7wKBVkxbHt0TgBb9VKKUzwasVYANLoV7TUyCUgCQYjS0OCgzBYNIXgC+k69YyS93VLOwxP6wBNd74xLeiMu4yfgdECFmykUIuRz2zNONAJ63/GyLO9DCIKE6T702XkoAwWinhUH+xAJx5AcHDKr6e021jDafAYcq6YTSWmF5bAjAAnqqVF1Az4IaWhrMZm2q/1QqkIqGmqei/E319sKqOm80glRZdFsduSQTVURinwsq8R7Q8WwtErAqDa6CKCGe4s0xEEgl0v3y6J4AzA1aSitIWj4bEOkNIvHZgHKD2iKlFfiVDkxiky0O6lfllRsqBJ+cVYn42w1IzHprK53YXGhVvLq8BYCI2bUuyDnplgNf3pht6NOB6+Wxp2IJ72kLg1R+cB8MI50bSUEx8jLoaXns8PnqaODjOiXF1EFNkwMpzt6AJzdoEO03xtWOpS7xXhWR1lThuL4i0n4xWnFJJD2tSVAHAq1uXB7dq16N2YBWnSkce2mVDVi7QX2I8+RAhGHIhdjXBoe8AIiKDE4GHjM8q9PcZivz/pLNesysQZz+bKz8GxbOfKuBiNBYAMj+DHAtpEEn4YiimyHd+PqwaIVbG0/LY4sArCbg0XVJMGZX+cFJtIEEkAReXencSAqqFCyDnpbH5rMq8UAaSAGSYrgnrdIrFQhQ+1oFcoNebaL9I3Y+lUVHgoEoVBGJ56CS4OHegnpiGXtVJKB5LUoJgPtXIBCfVYFYy6N7AuAZoLbgBRjMBny0qvX3GiNN2T60MpJCnP3CIMrS5P+eUDKMil5Yhl5VzkpGsJXOKKWsOLkENYMh8h8VC3RssBnHL8ndVBTUi9E1AQyWBON48oNTD0ClslVPj+skzgAVBPVA1XR9qC7XpeChjVVmIdKM4vB1PU1VkZUcpBmU15AOvSTq1VYRqZzdmioiqWqQj6wMxs9nROmoeXn0dbHUmV8cdXg24OYYVOXTgevlzOskJP53JcOo6AWzt5WzMpE4GMEAoumNFSBVhYcZ5bIqxxxVgIHJ7BJCU98YymlXC2gg/qIDn2gVd+u18bQ8tgiA98xkKgnG8eQHZ4EMlcoO9fRC+jFxBkEF+R2zxGt5bAhAZKDgIfR9LQ2G6oAOLRUoWM3Dop2qihxiCB6uAolC2C7XJvtIXRHp/dMqIqkEuCIBVT8xFFi5zZ5LiFi8a2B5dE8AWsFYocDKBrzTsgGDCrC9KluuyEH2UyyF0oFVF+A8l4RkBCAgK+5dBjA6+u7iqmCn/P0MnBB/Phl94ApDDctjHx/1fh/lli47Nrg8tpbQXhZFYwaz+cHLwQ9YQ8GNRwwEiMKqtCO3GASh5bH1PaKyD0hS/sCh1aIhvhaiZmJfPEOu0doWEFSDUHa7uSLSOlscdGtUFxQJOL3yUr3mYjMBTMbSYAebFHZRrIIsSUdlxBRXoSrKPh0YiaAOQ16ReAGWGlhlQWfwMoPLCGbZaFXBTvP3HxmW+2Zb5ctbqO3BIQyV2ZeZWGHCWkmH98z6GMDS5bFFAOzDTMpx5bLjGiAhEl+YsVkRBxAgCiPGC+gqtKnlsfU9orIPSFL+AMBhpg5BRzsrdWRnzAbU9SANqa4gwNVipzwPVUSCMLifuiLSp6pIwA8NRAKyLfdPxwPCObdX1ZS0PLonAKtAZKXBQiiwsgHDfSkb8BditSWuFcOego+UDoxEoMVBQ7zFjrgmIued0DJZKk2lQh50iff7VWWnAebiqjBGvex2iHBjoIUilSdEkbnWgaemLY89SAC1DSBE522N4b9azZfZnWw7DIHYAtQBvCrrigCQArRyEEDRKkGWXFMSmURgny7s3aCagetiIksHVkcOkX1L3QpKoSJSjASsgp8EYF+zoG15dBFArX5MxdBmSCWoAPdG28f0lZEmB9KBdV+BxBZP8wKwLf8TswtgABSK31cyTggGerAS899WWfTfY9swe5nuWQKamHIGGkA0l1k5a/lZEzCly2OLAIKV/M3VYqL3m91BFXFQQSAkdGuMf9TFxxBIyi2Vd+isjoskQBcBYIzUykGQklYJ4p4QmSUCcy2ATdmAcoMqutEKjZRAtZm7BLB8+hCUAddyJuqKSIoEVEEUAZj7xwhIIJAVKqmSrrQ8uggAFUBSkEKBlQ2IREY2pGUDVrUE/cpIPEelA2thEC0OqgVOIQB5AZCu+J8mtKCk0nEXVf5un1jiF7WQddpX+OGVfY+MC4PU1X7T5bFFAHVBjPXO4h0s7aoJYEE4JaCY9RD5tS5e6I/aKyqBCEChyGyvykS1O28qisC+Ku5+cXHQ9U5EXxb953WUpK+IdPRARSRFAvqCKMujJDQ5xAuy1LlBn+YiJOtsQK8ChBDlemUkX6FYJFcvDrrIEfXyuDJRKE9+pT2bsKDkx0I6blzNNsSKa4YHqCFTLviZMfChNmDUQmyGANg3LNf9ZKz2G6rmDi6PLQKQqK1VhhnoqogD+AERgx51BMMXIr+tiltKAUgCpN7yHpVABKBQZGbJ26vKRBAI13Np5Y0AAFYV96hQFRdykxtUpc+Y3eU/D6W1740VkXgeV1dxDaqIVEcC1gVRiD+4tCI49kMFYnFUvzy6CMCCosrj8CwVClxnA75rQAWwbEC3MhJqmdKBRXJaHFRrOUAA8gKEoKXP2H+FNGQSwH5VMs7gCjobktr6K6Pl24e2KpBHC4McZCLw8dOWx/ZJR94GoKrBYdbaEBJyqpRhFQvRQpmsjUfVHYhAK+SG6Lhro5SgUmEAcnHlYqtF4Loq7hpTY1SNeElSR3DfGKFYV0SqJYC6ItKq+KxUEIXr5R4UCFSvNNxEAHWacvACDGYDypYAYDcmKyNpfcSgjoVcCi0OGpZHXzzgBVBkpSQqSJJ9GVyAQCvqhqWxHzTV4HyLVX9dVWlnR2X5vs9+s1DT1aHqLlFmWhgEfTwUpRhcHlsEwPbeBmBVg6uKOBwXYCL2MzitWm5JAoCfmZ+18ai6AxF86Px/iASgyjvYAHZUcfIA8qrKxSYRGDBcVFXFBSzKEQghyvfZPaksOsDU4idW+LTcRouchIpI98VIQF8QBZsE969AIK2m5JdHFwFsryr5cG7Idno24OMuG/CLAysjaX1EiFsJVlocFALBoMkzlxcAIlKhUeU1sO+E9EW/mm/9eWVcTKJeIWhpJAD/HQBWeK1fHlsEMJhtuDR6G1TCSoNXqb/rqzBdjsnA5yZZHvumYz9eSQKPxtyDUHH3khi+Gyz7k04ErqviYsuQcVEif/vqyE8b0NVlr6gjASejpAOh+ECgoNKsbF0evbY7rBrIBvThxQpt9isj4QZVIZJN1XLsSsnmOcplKSkrpiUbPAkAACAASURBVDiX1zdZGXc3VVmafM+gYFAzkFUEM5DAQwZ6Zg9VB5IRi8EGUPQdacMAmJk3XR5bBHCqyzbUMmMyRoX8/I8ZWAmztSW9S/F/R2XEoxgmq+OyPPZPXvyvQRIoJQByD2LF3ZIstDQYpMb1SwRWODNqDLYMRGXcYEEkfoOVEwP0zNKQgIXMVveMFHBWFbosl54iAVUQhbH5/zf2drGaleeZZskIqCrVbmqrSqVSlXf2eNdsB5ufQkQThPG03SQUsY2NwWUwbfAP2Ng4OEAZKAz+IdAxYGMDsWnSTkeOkthjGXkOup124oO0bLXVrRyNlB71wYwSRT0HM4k06dPRSJNZ1/O81/s+a33fBh98qqpde3/fWmu/z/9z3zcOhWt1EYjoz/Or8ujVAajG9O726mjAsl4ca9SXfbOMQf86xqBkAQEHfttPwtEpDsozT/6BZ/sUIBmQk8OB8kSqdZwH17lvf0+Bt0qdeKJRZV0w08/zUNXtMw/wUh5bByDabzDiDFy+vQYlvWlocVAvjZXc27oMGN1/UiEcABmA0Z8egESkrsu6gZjXOmfFNbW2Tk4Hto4P4UAX1KiMSLEJCJ1Z0wUwxdf4rmwGKdHHXvLoYxW4ogFPzEoAVYxnY9AJayEc2NVlocYuIzlBcaNSZ/qm6Kec6U3Q5FPcied4pjWexrbYE3E4k1H3Q22r7CN9rIdhJ+vsb/Vu81IeWweQaL9nOiXYDW3JKHf9X84R3pUp6U1Di4NKtKPxh3GT1tP9RxUXB0AG8MpN/xBlAD0ARo/3xyTgT1o58+2eAseocVqMsalmam2djIFLi87fUxT07oace6Av0yiIkpuAX+u6ALe2Jib37yIQBsn3VHn06gCM/uIvBhrwC6FKZAmgijHXidHy3mAthAO7uizUGOd9Z1tgMpvj7+FMpx4IvxcyCTIARqf0fLj2jgXISHlgtp+/VMr1QCcJx5GZNt7SAUiIISWYXXMj3P52wCUPETlIY0vMvfLYOAB+cfdd+0e9D8BOgNJg7t6bRciKW5l+xkrvyV4aVLjs+gzg4oUewlWFEGWQebiFd/mKPPrrOYDjhW5tqzms7W7ENhMjuynCIOIXeFY5BTjSORmyhEo4ss/TZ6vjs/HL5wNYkaZK/v93NLz6VRNPwOmj72+18Md7V5+a2vGeDbOlA8CY3RPgMNs1f1cw7j4VkRhjTfKQP+jIQRpbvA+zfuWxcQBkAH9y9h8j+mP8X7/xb7s0WO7eP9dTYFlxbwqmn+f6voEKvbfH/n7SYpMqV0ak3NP/TGdEUg+B+3QTkBqfDCAh0bkIhNMBSjyXRx8OgOyCJiCfWdGAIiEDDThdC+/rGJQVYN6PUqgKgygOyrPiOcspwPPEuQlH9nn6bHV897Z/N2Wgnc7T/1pimXbMMwWu2ng7MwcgQYbrsKb4A/a609LS0136S/YdDjoRXXlsHAB/EvlwAvQAyASUBuPzcidhq8OBHSHWMZhoxpHK73Y8/N6MSEdWNgGNsCnHdbh315fy6NUB7KVD6JruHA14uI//uAf6KVUYRHFQ6//5FGC3P8c6+XBT0uUqMwtLoCTQvC+cAIeUCEUkpLEHOo9/D0PIbnPVxrPJpQOQIMN1WJyFc3BeSHIF88709bub9BdOg9Sdg056qzw2DoC/E/nQBKAHQCagNBiNPw67KbA8fkTFOgYTzZgz9wcaldlX4x5lRCLS4wAGI9KjK5uArghzfy4CySZc5dGrAxAQ5CqwaEDpv0QD4oj5PKIyjiYMdeorVGEQxUGt/+sUgH6KLEb0QJx8uCmZy1Xf6JkF18n17avNr2WNumxWVW28IY+dDkBOQCnBqJM3GstO7gbs9C60yzF0+DF6mods7CmYidHzp0s/OAIOv9JgSmSPFDgzEdGAGkXF2Y/m46HOGbAuAxjU4NuLTcDtPkk4VFh4qjz63AHsrhVHrU51UHdvt0WoY93BCAd2FVsshJoILgNZOhHV5Qm0CYrRM40Y5cqp1mi9Jt4fh8MhIAXmYJKiJjX4hyPqQ+MNoeQNbdGkauMpj60DkBNQSjCwABw8xmMYjNHX5RjSVUg+MHoQhLmxl/LYGD0ZgEs/9AA4/EqDKZFtCiwrrmhAx2AVZy8mHuPO3sTzjTTz/nAAMiKR+eQm4JOzTUABUbwv0Vmh0bk8+nAAMQY9NcRRRQMCC+ZzEw34pY4z4GckQalwYFexxUKoiSAYytKJEih4AhtjsNMYphGjXMnmIj0MfkeBBtxLGERNAGvVVXnskz26JR/ftX0zzxRU7Hw2qsYoUT0A0XjKY+sAlM1WBASDB8BD40/jv7yRgx4paEDHYLmoIwrucGk+HiqMOG+ZZQA4gnWbgEZxy6Qw0tbUrPLo3NflfQx6xaL0eC004E5fM65w4BAGURx0elbLKYDYhssbPkNeQolC6ibifLqz05+RtODIYxOd2NdHTYfI+I6mCWCtupTH1gFk9P18GF6gBKc63BQUQ4y98+nvAZ4JYo7nux4AB5afUR5bB4Dx01FXBASDT2mwv+vGn9twyYorGtAxGAZBtMfoidTXNa3DoDuXEWeKhBhiZUTKTcDPzTYB7YnYuEwj/dpMHn04gD+P+3aDz7KDbITsAjQkTiZ7Dw/00uQDDVZc4cAYqfdDZF9OAcQ2UALR++BlE5Q6X21GyonYLGzbgGQaOE2eEb2IfXsZvyuuS3ns4QAks8j6mMMqI4479s7zqUGN+sHw2+S/NHQdgIg9QTuy3wjoMQWurLhZAmR0E4Q0SDKW6riZsldGHBWBXMutUXv8rDP1owt59OEAcgx6e18F3hsN+IY+BnVvv8KBZQMSC7GcAtAExAlSArkZCF7DJqjPvdKc68BzjHusZQSZldABxwEQmVAGIupj9DfGiusDK/LYOgAVgRQLSWGQZMRxx16FW2rQIPucoj5fZ7bPyJDxHj+jAxCxxytBPD/rjLz82xS4suLibByD8Xku3sg7gOGmI/tM25l/oDXZno8lH+7PTUAJUYTU2ggcM/XzM3l0HQCOhh4AjTpXgUUDOjokA7D77xjUvf0KB06sfoqD8pxzCvCDPgWgCUiGRAnkZiB4DbkOqO+ZcKQIyROd9fimuJYvxu+Mz+Ue+X3vW1ebOhWYy2Of7KntkcYJWNmDMHoMOhR7Qt3nTBj/Gxunfc72z/S1XaM9xi9Ml5TWnX1FQ0T1ZQo8WHH5GRyG7L5ci0aU4qAVD39B0f073JtsYxNwYyYrJsBnvMeB2TRgOIAL+0ZgrALP0IBvXlsCVNJVr+NQW7e2QeoiVp0C8N5Ko/OKLcjJEeAg3bv4pcbCJFHq2OE40nsWAr50StSjAHVoTIHRpxN95r97eEUeWwfAgQpp6Ybkkz2IdJXITRpMas+hxPjvbZz2OAG60K7tInChA0iY7s8jpc2d/R83Uo5/21F9/BysuE82Vlx+JuXIvxOGwyHHcIJQdLrescQzGHFwAJ0RZzI0NwErIQov7p/0mPfAifB9dRqgA+DllmCAgWZowGfDmRh1uZZBunounp1w4A+1dWtHgC5iSZmOYdMD+Oa7/68ogeiBMAEhG8JBJhPSt+L5UjpIlIqxu+GoOjPXnAjML6cDGOO5A33tdS6PrQM4PusB1NQ1sPiT0XMgMUoMVkDRZS2CyxIsKk/ePem9eCkNhjMxe4gUuLLiTp+B05CPPxtym4UWe5URZ2QA2dRzE1DYswY5ly87uEYefTgAMwqNa44GvGKGBnQMWklPxTwMzoTd7ojqFAAHx/OiBKIHghMgEyD68/ySGj0/73h7Xpc0Z1KxDtXJ65i6MMiU/nPIr2trr1UeWwfwnsahbw+ACCMjDi+iOpGJeh6DDUDRpPaDQ5DGKvD3DZWHA8Dopfd6JJaIUhoMZ2L2gAEEK+7bkhWXz/hysAL9NFiHqZfpT0iLjTNYMuKkHmGSYmIMbgK+K2DPX+mU4TqNdwR91v2RHVV59OoAcgx6f/QLVtCAk3OxBJDhFwdUSU+FA0v+wUtH5CiPKQAOjudFCUQPhOUnMiGiP+URI70sOZ5rVGQvR9bAZ4hjeHtzZDYgszfxlMIgg4prriO/1csA4ascsoONN1+KLPXsFa/ksGIIlzc4Lik7tbxqNjgCohb/7067G3/i+k2BcQJHF6y4jsHU55MWe66OuxcjzrGGXJQQ43iPhEuV5KVQynAAx4o46uujAd10NALXrv+SeFUHcEmTHQ9dgun5OBFRexBnoDxZRWZW/MG68WbVUFQY5EwjAlnKY+sAconmiU4JxghNRpzk7k89e4weXnwOK8ZMes6GHjNravlUs/mz5gj+PAzanfbY+Juchbh+U2CcwMcKK+4Lv/Ff2xjs56nPN9W90mL/s1DHHYw4HHocgIw4pP5uAkqIwRiM++T+XQSiBMIJVHn06gAwKD7HdeHXQgM6BiXSG4GFA0u8KuyY6+Z9nALQAwhdgulZORH5/aY9iDNQnkxkJlkGqb/Pjp5G9HKme6fJSw9C5SeFQYIWXDjw0gHY+BqUYDt9Dk6qqWyWMl4Ysbp4vCTdELV3WWOxkU9foI4gpNHN3+loNVlxo2xo4qBE/2DFmanjbqxQYo0lnqOzTUAJMbhmFZBeTx69KiRhrK+FBkympF/tcuc+J69jjCM3Z5wDkrDy/awVc3/KjvH8MHoiHHgAnquN0CrTdrQDsXb2nOxwH24HSgpa5bF1ANn4eqBTggU6rc3BSTWJXhx6ZbwwYtJSDiYvSTfiT7f1pn324NOfUlqBOjQDBSCZAiumISsuJUGMwW78mygZkhXnR42X4Pk5I05rrA1GnPPtnh7vugA0JskAMGwMEwPBCTABqfLo1QG4VovDmKMBPxefP9CA3+tj0CTffLEj9gRBKQ7qBCU1Fp9pOxYvxVox90d2RKbD88sm6N8HHoDnmg3An8TmpPf8sSszQ+TvNDZZPuK+uD+1AXCWKYDyQpKCKo89HMDBGSVYNo1yDu74iJQcg2XE5OouB5UuPU5AeWwOKhlAgmRuCcchws/0dqMDdXYLK+41szGYEtxzWuxbVhhxhgM41bOCGmHlLrBs2StCri4GbRS2YtGAgzyEF0bvGDQdzDV9J2EIg1zQSoGLV6YARu6dJqpCNuG98ifPkF0IsgF6IJZAWY5tdSSlv7fa0xnGn9er/BrXoDy2DiA5AR/ulGAcSufgOT76dqTkiRh8JYyXQ080Yj0XJ6A8NgeVDIAXDgLHEcq/TRrs7iAOfamnwLLi+jmOwZTgRoBTWmzerzLiXB8ZwDdmjDh8XSOTEIMMgBSd77UmRxy1yqNXB2AjMR3hQAPmZyZ5CM+JUsQxKM/kI0GV9uJMGETyTgzv15suoVMAHCvXRQmEwyObsAnKnzQ/2YUgG6AHoiQZM32uifcn0+D35mgXB5DbnHc0ifT74/esAnHAgXUAdsMHJdjOjJjClNy5NAecSJUqQLdF+m+KigMgaimppWHIsJt176mSArtTvz0fg009AQxrO2ix37ueEScygIMtAzjdR3yO7yTEcOtugJDevLLvsGQsUlHXNH+gAa+YoQFdhXYtucKBLQeqQk86gM3eQ5H38GSTQrcJKu3XlY21mB6Io1HFQS6JbORg0wXYmWkszMebh/rUpsqj6wBuCBXZezolmHh/XhwYXqSYzqUxUiIVzoCDSPqvPHZEqSlqKanFYcUwlAbjoDq60wiIlmGcZQxGA5BoCi6Az2QvIHsGlRHn+WTbmTIAfvYDbcSXSzhPdEKMVDJ6NJxMCog+2yTRhjx6dQD0AK5rirr8nGhAnhfPItGAn+v04Bg9PY3PNhSicGDLAR1KMvTe18FQ/B/ZCCUQPZBkJs4mKH/HyXG/OBd6II5GUxzkT+MzuH/uw4Zfaiyc7cIgQULatjCX8ugzTsCxBDOEK+XCkwkIo7T+5qDazKs1KvTVKthY5yeAZqeTbIwUeLegAXd6dMpG3TUdDsvn/WKMOPNNwKytDxUG4gOLzvwb1kZ/V4EHGvBgWQleogG3w+grHBgHUJWPlkhDU3YJSXlGNkHNklJl6Pq+CUgJ5L7EZY3FuL63uISqDFRLjyqPrgPA2EkT3Wjj8CiSeUvjkDOKUW9ilFF/N6ls5tHKY+sAoK9mIiBKDweBQedo6gs9BRb0IhrQMVjO8l+Kn8FZOOJ65tf/S2fEeTAYcV6NDOCGhqrLTcAXZ5uAvCfOQblwXtyf6rhLB4CR0g9wFdjGHYbkWC/RgI+2nsJvh+PKMeiAA1NmVOUjau987093vUU5/4P0dGpo2gSNLGnKqlJl6I/DGfAc2Ygkq+IZ8Ez5WbKaJFu5M+4pAEaTU+Jr9EBS4/HBFXn04gCOFpmqI70etUN9MCJURmSN3gYUhs+h1wF8+MqXeh/AQ+oIULCLZUalpnIM5lhxf+MbVCQUY5ARRweAUWAgG4FLyKZlJcTIg3+g8BG+oX/+6zkAF4bGJOHwAg34q72B6A6CcGAcwBAHPbUyBXCRyBVfG6C8MEynH5ZWlkBkAXT/yaq4fxeuar0/BFt3irNbyqOfbI3Wq8PBcUCUqZIRR14+1YCNyBq9DSgiHqmpDuD33vvfgqyD/+eQcqgdAfL+psCy4ooGdAyWoiSpOHxrS4vpe2AMMuI83jQBkhHnh+Eo3ASshBjcV87bz8UiEClwjgPn8tg4AEoAnGCy9uYqsGhAvs7fw2h3kyLcVeis3b8ygwPT51Ac1M07vscpAAaKc8VhEMFxZDgAMgC2I+9u0w9LK7ImnApZAHsAZFXcvyzG3AvGziuYmBoVuQ5vKY+uA+BVhEE2e/QwLTWabrSmHwdOoUyJKXQAfJ3alB4AtX+XBmsAlJoCO1WQYUhevv1NQluyzKqOu9V2CXQAThTGJuAgxMBpXNT18vbNxnlVHlvDqSvAe6MBj3bCUtWKa+lyUePtUxx0aAae6lMAM6sjrbdh5FdERUKWlCbPxqqZBN+Hs+D+3fYLWrPmAHRsdfKwlEcfDuB4d7jcI4dFRhwMKUd7L/S9eg4ytTuprUKZElPoAPg6tSk9AGp/pcEEoJgCBytuAx7dKsPQFP2DX396JWPu4x1jzzXIiIMjCQcAI86UgeBc3ASshBg4jbNNLy9XfT8b68xLeWx+JleAs0vuKrBoQK4Th5ElwPlGWJpj0I9H4+3pPrPn84jeioOqGSghKFmMmHyulx4I0Rsj5k+1DFg5TmnybKzmMtW/ju/DWQCMUrGI8R8OgOvgOrkPl6DOBsJzLo+uA+D5kmXxe40M4KK2g273OLfSro6DyqFkocdtPNJP8OiVmcZmFI5AaTC1ATSOi5pxD0rsrRnDkKm1EbKy1/I96QAqI85HemkxCDF2ZpJge8lj6wDsAQww0LLrLxrwYDccM6ITnUJ8twuDiIVQNHSjS5xf3RzhNWHoIvF8ubiT177dnW+UXM2hsUwVtOAhj54r0O5L7O+Mw4MUtMqj6wAqQWv+fjOL4bAQlQSw5Fbat9qo7A9jocdtPNJP8OhDp/7f92YUZBxKg6kNoHHwwrilxDZKyTAk2k6AjMtFyYjz9eYACiNO2wSshBi8H9/vIhARke3GpTy2DoDSBoOnPFiiASHmsASgF6DhmBHhaIQWk60oDkqdrmioUwCeJd+PURPNg4Jtuma+xpzfZR9eNzddQP/N/wf6cLp/HAVbgGQCKVn2wy4Mko3bz3VS0CqPrgNg18ExJtckI9I+O+eq2Rxqc375/0k3beb9j8HJ/4kuUZXLPWdn0mBEqpEC7/aRHofNSCQ5pTgCG3ZLRhwP9GDEyU3ASoiRCjdHyyLQ1kwcc+kAMi3eLWCgvdCAR0v3P6P9RiAbrypU4lsFCzGfAvA63uC4OCobmkeKYlKMC1sWxL9xhOk0hvMw48DY0wHcMRMGSWj20TXy6JtdaGQIg5xYYURS3VY1G6IDkSU58/9NpJs28347OPn/Y5eoCgnwabynNBiNQFJzU2AMxJEeBqQISDaqzncUH51p0v9VRpyXZ4w4bgJ2QoxpDEYXnOjmIpBinUt5bB0AabGaB0s0IOhHS4Ac2z3Q63Ve/zzISxIOLPEpn4cDJWLXKQCRG+eEM8RR2dD8aFFMynHhS2Gw/BtHGE7jsm/G1+4M6fJn4r2YiOAAyH6GMMirkaUZ3as8ug4gSFu3f6vzMFRGJK59n4fskobcszZ1/960P//8ZMfqO88X/ouRmgIT7YyCEn7kGOziwjdwcTf+yogzVIh3+zx9tgnYCDFwOBhXRea5flubYLX77jbg66EBxxj0aM9IhAOrOCTE2JVbjCrXmW/uvZLLGvNOqhhf0+9LByc8d3+jZKsUYwOFuNMJUrswSFuXzmnMXB59OICNtrtwvE8rKiOSuoIfjkOW9TYHkqiDEbt/b9qff/6nWMKhxo95/lQWCP/FSE2BkxX3lc6Ky4gMo8fABc9Iiy2WvTPiNBViiTt4j9gEvPYnXReALAOHg3G50ouhJ/R3Lo+tA3h70ceraECWc+gFvKMwFjkGxbAyI3mmw4G5HsVBcWKSpxDJKYlwmp8NJaMfR5niohPPxPvSwakezPVguLEhOPUZKI8ChUhWtvtUEqROz7ULgzSKc+5/KY+uA8Bx8Vx0vJURiZKD7IFr2ceh2Wz1JhHFubOptsKZ8siRgiqqMWrdTIE7K26T2JJ9N+fmB9ao41ZGnJP9a47ycp4+3wR0umDmsb/X+1Ue+/hinLevQ4EHGvDSFTSgY1A39SxNxEC4trsZDm3IehNVKVPIjMTrVzryNzYpMTkULIPqlADj1PnMOf13ujCIHAhVG3HpAHxP73WMc0817sfTvQfB92bT7JUG0nk1tvSUxw4K6iacKY8cKaiiGta6psCy4iqxJfsu0Q3jIyWXFtvG42DE+WI4ABlxOKi8x0fLJiA78GQAj0WPITOPD7Z6v8pjVwdAenxdkzyboQEn44KGm+hIdz6/754mhpryXDe10kRhEMVB7wqHdr5nMURVyhQyoy81vH6lI7+3SYnJoWAZVKcEGKfj2MHp/9UoaRQGkQOhaiMuHYDvyX2RAciI5NiV34XU6GRM+4jcHAYMW3lsN9CujEhzW1+8URqMQ51jwq2echNV7ILbvDLCVRLRVUacozPcvnVwbhze0DMSDjyTBiGwwl6rPPZ6B7BZuAByeWcVDbivy5fbrJsLg+yUzGQnHIBTAFN2x3ShOmwTtNX7mTGc6EQjOjwFRC2Lqm6g+wY4AZwLz7/CgZVH1wFIiLK/Nx2PdcCRvR1HpPy+cdRcF5Gbw4BhK4+NA9DYiWAu3igNxqEmcpkCD1bcv5yNwYxwHD4MEkYcNusqIw5GVHH772t1cGrwfa8TYnDgWYcVAksKTDOtymNXBxCkpVOEdxVYNCAGrsgnP0NtnJ3+c/H5NuuqMIjioIqh4ACcAmSd/80+pkvV4WyCysTDs1BtOZmUzneyEt7DsggHSUaioxBWjHPh+VdtROXRdQDJCfhyOCscVYK1nojrSxj2kEjn942j5rr2SS6hwSufZbdZg+cQEtnF+LsAYwceY9QBHI/m1dWzZaJ1s/YBKT7RSTwvWmwCOiunCQgvvsCipTy2DsCIbAd/oAEHIMia256Df87hwLtFEOR4Z0MWDIXxUg7It4djsgnKM9huyDyRejoYG3KuXJuqD23Gje503Ieo2ojKo+sAHHnykkS0NkOjGVmMn2ebm4Y5SpRcQgWd8212b7f5/mbwHEIiOwfIFLgSWFKjOgZLUMq3Yo/A7TkO9+kj7++AlCTAfLyvHXNIk8RyvgnorJwmILz4AouqPHZ1ACnGOcQxRQOCcgyyT9GAkZUk14F/Vjgw76U4qEtEjvTIdjBeyoHk2/tBRGaboDy3+wKZl/LmZEE4GoVXzzSSUQVHEqj0YDwj/u3mYuL2X5ppIyqPrgPge3AoOJFEBX4zvpbrwU+2ZuQwfp4t78Xvmme4z51ySSbdQru00Uq5vSf4J2vzazpDjnp5J0Mc9BNdq++iRovtYV6fAZzsyzo28NwElCmY93cRyObjW9Y4AEk5rKErGrDW/67CplEenoFwbEYOcdBDJSIf79Hez7ZRWpugGCb/lqknXlECDUdUx42VJn0Ig5zqHIdLeXQdgJyA2WA90UsFdzbkGsgy7XTnAuR3SnkXmcp0zRxcHUBuof27BsX9UWzgEdlD7KOBfzAAWXFFAzoGo1fwmabVx9fcnSeiyohDJpC8e/clqUgT0MQoKyFGMAVPzSreX8JPm48PLRyA+wW3t6kC6bRoQAzqulL/Y8iJuf9WdPoT9z/gwIGdb+KgROycAjzepwAYGFkQn61Qqk1QNhUxTP4tU0++XurSYzijpFS/a8ZUhFOgJNHREPm5/6U8ug5ATkDuQ3CRjEj8fuQaIFtxOYrnyO+U8i4zlb9IB4CxX942y97UxktDUGOnp8CmzqIB6xiMrCDQaQ0Oa3q7NyPOobEJWAgxhihJNib3N6afpTy2RlgZiuv1ztGAF68o4+T0YMCBUxjkYB+pOVnQOXA/1uIyH6V46rvC6DBGjArnyfM5Wrr9lhvr1o2N/ikMcmEvK1bl0dMB5N7FXb0sO1oYkRRvPd5+BwcbqQhfyzLi5vgdsasRyM3mADB20mp6AKyeKg2GMWYHPFNgU2fRgI7BMDrqdaIzKa8TBcd9ZAHwDOIAyABcTTXSVkKMGLU1iCxfwxA+sUYeOxzAr+QYDENyFVg0YDIZfzRLgNi9l/E4lXHILCocmKxBcVB+JiYLTf+PZ8C9Y2AYfTAfTZ9P9M+m57fDGDEqnCfP52Ol288eABkKu/k8A0BHcC+orISTomwhK+KZcf9LeXQdQOxdhDR6lmU4Cet7xVu5zmgGTq8UfflOZHA4K35H7GrgrMIBcAhcSnF8JfnlSIFPdtUejGerNbU0NoxFWuwTLfLtzYgz6txKiOF+fSXRWCeP7fjRyHuwU4BXNOB2WeI5VsZgJ/syTsKBTxTgfoHxPwAAIABJREFU0ObaKQDXjhFyz8KZB+rvmg76oZdCdHYHwjVmy5K9lYE2O1lqZiRzefThAJITUO7EyojkFIHngRPg5bTC361sS0R/HQCOlMhFxOJAKw0m+aUpsLx1jKcwnk+1ppYoNNJPabFxABKCOt/HAUiKeZ0S5NOBr4QYH4qV3oci+mLEgZd/64sr8tg5fnQMluKYMzTgbqa+WQLcG/fA/6mMk7z+CQd+Txs5Kg6asOBPN8WfJ5oYypfCCLnnhDP/uKP+iLQfDdDPS02c9C/7DgRgoNQM+Eo8A4wfefRfvuTXwgGQCXG/Lulwv/x7KY+uA5ATUO7EyoiUU4QX4nnQf8ER8DtI6rUfJF1YY1si+usAcKT7jCLH+3LLdkmBByvu/iaLzcE6HpTSJwuDzqH4+pwR59KiDbgzQ9ZVQozabBN4s04e+011DDYZokCZigasJcBSGcdrEQ7MaxBmzKcBriSrUIxRm+77Z1XijS3EKIE+2R0pX5eCa508OhnBYFbeXpFH1wHYtON+XbOujEiy/uKAzYq4vhONes1RrhyCwovZ6eD7EdRQGiyiNuw/LQWurLgcMvn2+N5UCXq402IHHn7GiPNcfI+kmBi+m4CVEONsgHWe7ItAQZHdmotVHlsHEGOwKfoRaSsakOhN5OxowOnfRFeVcW5qxi8cGGCT4qBkCtzD25pzek9QaT3TFYoxatN9/0wJrhf6NdLwY0zK/2N4OK+bGgUXnwPfIg7grZs3dmoweiDJzvPkijy6DiCbdq9GeUYGsGREkvUXB4yh82+cI9fD+DSp1X7aOQRjoatBtaMHMJZadmYQ19rAM5JZ7yeQ5HBPl1cZcU7PGHHGWGoQYhjpxyLQ8bXy2DqAFMf8xdCA+XlDf7A29twwzF34C2eqvDqMjTaByBQ/pyRkAKbY8bmtBBLRyH0TXWvp5DWscwCjBFrKo+92fIQCK6HmUxiRdAI8C3suZApiJHDEVzZCFnc4ZGLi/7hOnIHSYKr0mgInK+5vdzSgtX+m9s9FFiAtNhFshRFnOrwy4rgOG/V0I8TIOjs1610EsnO/lMfWAXC4iVpMKFbRgPf3EsDaV2WckPRun3Vr2zB0PEm0x4n5uTk3fyIMighPvXxfTElejQzAFDt5CL7WCT/4DO6bPQC1CPk8hVR4AThSGITPQ1RFUFKVR9cBBCfg6RRY4d4rIxJAK5wAmcBvtp4LmYJ6gWRJPCNKhcwYftqZmPg/sgCcQUiDjRp6cw0r7pghj2guLfahX4gRx422ulk36LSOlY74kbUOYH+rbV0Ffj00oGXFfJa+VeTMBwhJKa6k6N7pxKI2+E40g3dd1z8rC48cA6T83H/iBPJ5eV9LYZCqjbjqAEYfxM92MQspNKnScQL2ItgzcBFLNuWM/Hf16Y7LQ/Z7KGf4DGpoU+Dsmj/cWXGJmM6QU+n36U6LbX38Wow4UoCrC6C0mAw+OIPcWHtwRR5bB4BhKI5Z0YAPBBrwBx0NSIqPY5JOa8zSn+uMuIqDCkLCAeCAaEhK3yUIJ8E2fxwGn4b4clfqkYWH5/OBxjFAKcD9k13wf2Q/qcj7cBcGof5/W0CNhzbi0gHwdxwuzy0+u+1BYMRIoUmVzjIW/ZvPhirSd/siFpMY5dEfa9JqOAOXh+z3UM7EHoCccXUl14PtaGz0Ak70CLkXI85WiINe08sF99pNsedruZsr8tjDAex0koyKBnQ56S1tE1G2HbfxxOBXYZAhDpoz+PkUYLd30DV+X7zXwQac2d8alTiOxB/s9M/g+lMX4GzTQNjtJB1LYZDBunR05gCyGXm4l0adEWlyQhgrxs5hxgmSBci05DiQZ688en799jD0upBUpcHIWHgmGICsuBzWOgYjGsorh+EqdjlnxEnasMGI8922Cfgv+yYgL77XESAd8OuCkffcTB67OoBgIGry2hUNGMtJ14oG/J87247KOGLwqzCI4qCpwnM+HIBTAI2QaOjKrU3QQCM2pCLNTnogRHe+95bGl5CG/kAYEwZGJHZNWGEQ/p6Q3aGNqDy6DoCf4XpwKuolcg04IWTSiNgoIoGHoBQijcfQH23jQJ698uh8PYx+MvS6kKQ0GI6TjIVnvU+wyFLJRqkqiUKrOm5u9m0UBZ3NOPiRkpZNQA24Ytb3ksfWAYzyY7evtuJUsgR4uDfAhBqnwaXDqHBg7yud2MHZFADjUquA7MJdA3sDOi2zoPzzVE/NU1XnWOcZ4LpxNOkAri3CICf7vVTy1VUHsN32Do40YZBr+vqvar50/0Fb0gikF+CfciTywgFIs+7zyanE9Z1gldLFEohrwdgwxDoGU+6L1PrtjSgUA66MOGG4oaDzSBgXCynUmdSdbgJqwBxulnLgxQ+iigl0U+WxqwMwCroKLBqQiMweQKABAwj0474K66ixwoGD07CJg1LWZDR+JDIAjOueplVAdkEPBKOwCSoY52yTFcs0P9GLXA/fE04xxoS/GfgBHA0OIEamTRjkvZE1/YuZNqLy6DqAnJLkSJV7J4PBgcb671SC4JC4X7r/6CLQCARyjVgK7Es4AuXRcQBfbjTrKgdREriQxD1RulgCcS37LurioNslRT/c5+ejPq6MOKdnjDjrNgE3eyTceZ0u+EYZgw1xzIoGrCWAKMQAxUyH++gCDmxzbnD5Hys0Z5kRYFQiCRUUFY57oO07VGBRFTXREQzsQM71+dnLujDIYPtdyqPrAAYhynaZeOSkRU6AgAu3Rh4pP7qI0IJ9MJpyz3V5dIyfSE9mIDxbZqLRk9jtJZCsyKIBHYNJfSXh5aDWfrgz4mBQOIBkxDnXZuRPhPHVTUDmz7e2A87PkQLv/pN3zuSxqwOgB0AJ4iqwaEAMwhKgowEb8SiHm7S8woGzOfdi4fJ/LByAUwDemygokjAFRbMJOtSMk5YbRyj1uaImpPfcP2u7pPOpIHx3/Gy+53fi/0njuf+lPLoOwFLrfU1lGMdCKYHTxPi5F5wejU4ad6T86CKmTuL/GS/l0TF+Ij39AYVD72/MRPYkbm2qRvy+ZEVu2oCneiRfpqmVyrpmAKuMOIMQgxVTDtf+tgjkmup6BzBgqq4CDzTgTu8lDDTgWIVVH2/AgU91cdCUx55PAXw/IypGws/iXC5qYzS3CL0n14oHV8JWX9Spz2oIg9wR9bjbf1UeXQdQF38qa3BmLaeauOf1rZufZCEYP9H9E7/yB8G6hCNQIdl5vlnCVY0qDEekCOoogY7N0IDcHwc6V1QfacQSHwtgDEap+AWpIt+jyEUy4jzSNwErIQYrpkRhDMKSge9bymPjAM40Jh8+21Vg0YC8752tlyAasCrjqI8nHJifURwUI6fHIJGnLEem1eIa+FmcC05QRV0JUKPv0daK+fe7OlPyI/F/Mu6Q0hPdcTqPBrX5d+P+l/LoOgC+P+XHz4VjCb6AxojE+2KYRGyuM9iSJyeA8cMF8J1b/t9gXcIR/Mub/u/uAMgQeAHJPh9UYSkNdnsDBlkCyYosGhDHvU/o7Ko89uG+YjsyABlxrumGIviEAyVNtWm/tfl6B/CGhTjmVm/K1RJgqYwDH0GFA2cqv9Vx7hKYGmU7xHm6vp2mVWATzF6AJcRc8XinLANtFoWgje4A6tc2Gxx4KY+uA6gZgxmPzUgiss7LPgTpvxTrGD+HHHn0e37lX3cHIE167kXc0te3c7KzU0qgjRka0FKH++UQYIzMzInSHOw8oA+16HZPHFa35TAGNwErIQYHishD+o8xEXFSEHQuj40DSBHOe5K+qk0FOhqwrBfHGm0o47zalXHgI+hw4KmxxUEXVozRJf/As30KwN8/1DD8OCcMyiaYvQAMm8+UBBVHkPRa5xs70LmuEIRjxFAxZr/G665GCrqUR9cB/NOGNuQ5xxpwaUYSkfkZjJU165D0ntL/WMuenArGjzoy8uh/8P7/pzsAwFGdcXlyFkqD4dTIWCyBXGcWDegYNMRB1+Phl4w4R9o+QNsELIQY7sy7CIRByif4+vLYFQ14YlYCLJVxeG927YUDu7os4y4vF5iM5tKJua9fm2DJp7fTNgk3u0JQhfhWRt3BDrw52z70/pby6DoA0X51Ndks55ICl3Z1mGd7aaxk39aFUkn7aTLpAIz+9AASgj2kwdxAzGs9OJvk+PuyT4JTYnwGIw6HmW09GXGUxaqCGG4CVkIMopgkEzSeMEgO/FIeWwdg9Hf/fqABvxDGYQkQyjinhzIO751gm/+lp7mKg+b1PRxG5xQAo+bvYUyxr/9qb4IxOqPmz+77c5GJqBAktp574t4BL+VW4Uf6WE9hEJyD04alPLoOINF+z/RSoTIike7HCG+K+q4O82zJduhxfLkJpZL2o4qsA3jlpn+IEoAeAKNHpcGynPl2L4EofSoa0DEon8fn4pT2rROQGBmAfPi5CSghhlRUTg7cwrt8jTz2azuA4914BxpwrozD+9nlrsIg7sLnFOBInwJwsI83yvGcHry3N8E8+LLymN5rlJU4dEkkYoNS7v55CbS14gAkRLEPMGdE2o5IzPcp1e01cr3W/JQ8RH8dwH3X/lFEfw6tOwE8c1GAZhHJinx0hgYcK90nO2cA90SqvGTEybHgQ0UWPDcBJcSQiirx/LkIxKEDSryUx9YBkF2ABiQKztGAyWJrCUCWQSRUGYf3s8tNxEthkP/Qd+ExGjkFPtaUgTEmHBHGLyeh9GQhu93+/e6Iik/3CYekodwzxnHVxBNw+uj7Wy/k451Rh6iNQ5QUtMqj6wC4Lg0OhzhjRGLxB5nu6Xr5Xn7Wa+R6cW7M+il5iP46gD85+48R/TH+r9/4t10ajHv6YNNsxOklK/L5ggZ8qrMv87tMmfDn43exb29GnCOzTUAJMZSvlinXXsGqPPbO2jFYrZ3nJcBOH4MZGamnhQOT3ioOav2Psdjxx9AwPlLgtzQgk02wjTa+E56s0dkbECuwXkxjCINYGmQDbS6PrgOQIMVlqCUjktuIh9qmn4tFbhmqhqwaEH+S+eAEPnXNH4YjUBqMz0tnvNXhwJUVGUeTJCnHiyDJ4Y7h4N4qI06m5ne37v6js01ACTFSvvr3Ir1mSiCb8FIeWwcgIIhV4Dka8N4WPbMEwBD5PJVxwlCnelo4cAiDNHFQ63+MhQyA9ycTIaqTAlMDE/VtgmGMko9ijGQWXKfQ33c2rAD3z7MgE6IXggPg38MR5rSB+1/Ko+sAJEhxGaoyIt0YYiBPJfPS1Ji7O/b2vxNOI7YMp0yH8oaorxoQfyfzQRPgD2/9/8IRKA1G8w9nbAkkj6OsyDiaJEl5PIVN0TzcfqhjOLjHfesYcdIwtnvTb39f1x3CGhXJtt4B7K4Vx1yPBtzupYQOpgqDDHHQx8JAhDBj6KbORHX3422CYQzU5qNcOdUabQk3Tgd3dE8VnWWzsmojLh3A4ARMGLCMSEkD9quFYGQsR1X9RHf8Tfv506Uf7hujl3ZdifRRAmXf4njJcuQZMLMar40ZIxJGnOSYWaMS+XIT8Mm+CQjGnMPk0gvROZl97l3IYw8HQPTTQCoaEMgrI0HRgGYXKuOkg3llJgyiOCgGgYEIYcYxmDqTAsd+fGMMzm78i1GbYwS3NtINUuGEG/9+c3Dn4/65d9Z12dPPUuieLgziolHVRlw6ADkBP91gwDIicS84BKOvy1GUCIxMBfq44/9kS/vJAFz6YeSH0f9+p11PiXRLIFmRA4NQxqCVZwEHJtlpZUTaV3fgVzcBt3sUHwCZY72pVeWxdQBpeFUccy804FwZx7p9JgyiOOgUIZdTAF+kwNuNtdgmWI6+rigsPltlG3CnLym9njBI9kAunmkjDnn0kz27SU7Aa/tmHlHZPX7FVOooka+R3XC93IPy6DIxqZqsCIjSYOwBaPyXN3LQIw0NWMeguai1WQRfnD5URqSRAQBMoV7MTcDP9dk3xu5uAF+3o59NrSGPXR0AhucGn8ZPNCK6sgeQjbBPxkE0NVUgo8KBMVLHekT2OgXAUGgCqpxDDRyAl9YEo85Xm49yIjYL2zYgmUbi7H83eQInlN5/P/UmKFFwAKeP3NyFQVJW/L6ZNqLy6DqAjL6fj2sOlOB0HURl9/ij4dZ2Dhwlki2Q3XC93IPy6J9/e2osYPxMVBQBGdJgf9eNP7chkxVZngKfF/fG70tgE+ULv6MZI9L0O2wOYHOPTcCdoqx7uM3Ujy7ksYcDyDHY7X0V+LXRgPle7u1XOLBsQGMX/qoZIYabbrH11sBBtQkmG9HAAOx2PnzBOZkR7OyZ8ssMVLURlUcfDuB4V9rh/jA+jBZHhQPyOoL9d/q7UV+abwxYQ+dFBiBiT9CODk5AjyWQFG2iAc1uBCEtm46DDCVLtsqIxEGxI183ARMn/0AbAz7UZurnZ/LY1QHQA6BR5yqwaEBHh2QACYK5uzHvnO97+xUOnFj9FLjE0HIK8INOiOGmGykwxpBEnN/v4iHU93S4U4TkiTAM+fB5pdTZs3GPV4RDujMcAJmJwiDc642x4jy0EZVH1wFkWv1Yv8cUBvnLcFQ4oKT0To5/6nsZgunyxyRiMmDl0XmRAYjY45Ugnp91Rmb+bQkkK7JoQMegfJ6LV9Kic/3pyD7TMBMP9CYrS1777H4PHfnNXiuO7veBFXls599uBLoKPNCAb15bAlS4bYUDbzRJ67oLX6cAHPgQPpxSYAwhnEFrgjl3N/3mZ8xWMIxxXwc77+Bey0kjC1rKo5/spY3S4mNJKBmRMOhQ7Al1nzNh/G9smgY53jvT4cSm+xi/MF2ane7sKxpyIpagLIEen6EBxxg0nZ1ONGnRKx/CBUX38XB/7mQ3dr/dBGRBhRdGf12TlcZgl/LYOABebgm6CiwakJ4BzsSoSxQapJvnInpWODBRyxGgizhSZmMw9ABofpECYwh0wG2CJRPOt1r6/e2I8Lw/Bkran/2Mc2EAXLPruTgA+hEAdWhMkqUwiTgTS0NzeXQdAA6FNDspt77QKcwpV4jcZEGk9jgljP/epmnw8RjvfT8cmfLoOoCE6f48mp25s//jRsryb8N5WALJiiwa0DEojhMnh+OUFn0scZ1rgiifivvvjEhvfVFhkN1ukB4aD8t6eewjfbFF5CA/P0cDXjFDA1ZlnLGQstPpr4c46MbKFIADjvGTAlMD4wRsgmE0SY2dn3e8pcCXhMrQYMOtDc5U0NlaEQbJRZ03rJFH1wEcny0c1dKF68XocUg8AwzW+t75vCzBovJM96X34qU0GM7E7CFKoMqKXLb9LmvOL6/z4Kzjvz4DGIxIOjEJMThAHhr6AaTARMelPDYOgIid4pv391XgGRpwOlyWADLhqowj6aVqw5J/8NIROcpjCsABT8rxv4oamOUXm2Ckx4z0suR4rlGRvRzvW9lwMQAcmQ3IbOY91diAPx2ZSa703rMij64DCEKUpgKEYyLDkBGJ62Vjj9qdDUUMln+j9vNgm8+nLPqfdVTe45Hu/7zTez0SS0QpDYYzMXvAAQYrckEDOgaFdZgeA9dJCUcZlupFT3VGJO6H+8/R7kPx++L3gxPDQe5bGsJe8thDIedYEcd8fTSgm27Ch2vXf444HNRclzTZcZd2bITZBMMZKE9WkXkVf7BO8KNq6A1hkEHFVeXRhwPY6NmEzTMZkVTy4TMVL3V55/IgWb0jjFXQjg6Ae+L/xTQoDSau33vgfuZowCEOqj5jPtsDC3XkJSPShf13lcjFQYiCwSURxqeiDk4By7tX5LGV2sZ4MTjXhfdGA77Q4bJEer5fBKDNM8VBqaOJXLyPUwClyIjw1MDU/zbBcAbKk4nMI8sg9bd8oLfhph57DkR3lX8UBknS0M/F/S/l0XUAuUTzRBdPqYxI/Dtltr4ZRo8uwvm2pkx6zp8YK9fPs9EBMC7FoBU3URpMXL/3gBOoaEDHoDgO9RkxetGVqUaU5RvpPfcvKap4i/cFcnEQouxbRent20Mp50BPnV8LDZhMOUMZR3mxKlI5Fwfd6mM8nYuCmLIT2wTjZsED0DAzBa4yXUc7EGdnz84+9+F24CAFvXDFAbhBlyvQ2zNGJPfrN5qj4n6J9BJ2aPRc5xy1d3PXU5BkRBDS6Obv9NHhQAOe7azDlAxBi7aWD+GKWQag066SaxKi8Ky4fxeBMAI64Et5bB2Aa7UYxhwN+Lk4XAMN+L3O5y/5pog9QTCKg9pBT429nAKkMMkft0P/szj4own296k8PDXMkh34J1FT20z8WHAXZuZBY5MUn/vi/tQGwFhSAOWF3uCr8ug6AL7+6w3wFIQlM0ak7/X7UsaLSE9ZgmP6YjN6rjP+bA4Aoo7QU5gMN0hGmjSYACRLIEeHogGThegvpnHg30TJkLRoP2q8BEMdORiR2rNwiUvRFHYuKiEKzypKgHURcnUxaKOw1YoGPDQrAZbKOFJliaxLA7ugi4IspwA6jJ2QGz8bBmMTjD8xKmbhpMDUwKbA6QC2OszX3f9a0w/jP9hTYNVxVx3AwcLNf2TGiOT4kJScn2fU5+ou1xNMspMTwEnhsHQAyRR8S/QA3E+wvNnoQJ3dvmVY0YCKg3KvZEE+kzkfwsFFBnBqpoQ8J0TZni0CcejfOjW/lvLYOgAbSdkMK2jAyTAkDxENWJVxPhJUWS92ODDRR/JO5+5OCUitMSbKAVJgDjwGYxOMPzEqZuHU/dTASpJxmLmmhPl+o4ucYvQ4ANJfjZ+S5caWAquOu3QAyQmYK8HJeDQYkWQrJiVPxOArnT+A62FdFyeAk8Jh6QDIAnAQ9ABiP6FJgzEdYLnKEgjH+MHGiqwYCJGabj/3igBr8CE0PkDVkbnm6yMD+MZgRGpLTTzfSogSEuzT/fdFoNcag6mou4oGvGKGBqzKOKLQTMctB6pCTzqAsacv793JFvltgkn7dWVjLaYGNgW+uoFeEtZ6sNGC73SjXY7zNH7hwEsH4DREBGEtTexJONJLGPI1AYDi+ojqpP+WKDgArlNJNR2j0mCiCi8qo9L82nY4TR2ocmLbnRb9F2dEclNRQhS3LgcIKUugpTy2DoAeADWxJCGiATEYDlBFA2IsKuN8tqHQhANLDqJDSYbe++I93dOniUcKTA2czMTZBOPv1NJMFzIF/ts+GnssQC9/Gu+PAXAfLh9huAE7bsIgOIF0Vo92OPDSAdwQ47LMEN7dNvzITKipKWG4Z0oM9xIwUgBQOAOiOum/8uiRpUzXqaQazsEFIdJv3k8iT50gBhnGOTkEjJ/3V04MXEDSov+v0TtYZUT6bGdE+kCbrLi1KCGK1OY4mRQQfTae0VoHkAZxeIEGPNhHXnM0YG6cYfRy4jsCq8o3yymAKbuklUQ4m2Di4FNl6Pq+CUgK7LxcFuP63q4nV2EQV5VtdCqPrQMYnIAbs2sTz4ChdLHOqfbneshOtmN775bezLNHQQYAfbkKRrmboDTYTt+pGCXQbqcbN/1XDyCzqEGL/oswIkkmIllJ9lYOFQbiA7PJzNIBpIb9p2IKUNGAHDJHXokGzDVflXFyDPafZsIgVfmG2jvfO6cAGKuc/0F6OTW0bIJhLETVVBnKckDhDaKqUZCfJaol2cadDcDzWKcXowbmOiUFrfLYOgCMnTLBjUZhurcF23GmzGYx1P5cD/U3RkkUZh9BeXQcQE4n/iomAo81jQWlwXI0+YVeAgl6IvOpY9Cc5b8UPyMtOuVCZUSqGcANDVXJNZJ1VUIU3pP7v76hI3FwUpHRBN23nq76UEEDDtz+QAP+apnx787gwDiAIQ56ajYFSIPMObx4dyGvvJyTnyjsPKbAGB3df6Lq5U3U4kRDvQ0HsFsaigd632Iuj32yNdqubvqER4tM2ZF+T2L6D0aGcm1vSnItGLfcejg9/iQ6f/jKl3ofAEOViYfrFOxkmVHRgI5BHStKue6UpDIi6QBwijjIjSYOynVXQpSs/Q+UbOgN/fPXOQCMIFl7724IuEQDpmpONvyyw/x0X4XN2v0rMzgwda7ioG7e8T0SYmCgGJV4dw6yTbA725zcDAIngKIuTgWjAw1IVMUApOwieiaM+aNdGCTXez/TSUGrPLYOgBeZCKWDMmVkDhiOvHyqAbuYFIKp0/1R5ye3XsqjJ9Puf/7H33vvfwuyDv4fQ5WJh+vk/S2BZEUWDegYlLGpa7rSotP3qoxIjzdNgGRE+mE4CtmLKyEK98X9U9owgqUEynHgkEcPB1BXgOdgoEOzRpKElUT02ngzyhOlFAcdmoGn+qKPclhHGhbdyP+mVudKyJHS1dlYM5Pg+zjwGIARNWitmgPwYNfJw1IeeziA493gdGqDEelYH+0ZTZMgNGt3hVIlJnGMx9fpTbCpR+3fpcHaam4tgSoaUCezv/UYBlhoZ6aOvNV2CXQAThQsRSohCk7joq6XuG82zq3y6DoAu+SuAosGxAmkos4nm3TVIx2//vFovD09gwMTpRQHVTNQQlCiaR7SL4YxyfNvE0wuexp4KU2ejTWXafg+0n0MAMPDaTD+w7C4Dq6T+3AJ5mwg/Oby2DoAUmGiLAZHBoAxkJFwL6TMtzbyU/fq+T5rd4VSJSbBAZAB8HV6E9+cNvWo/ZUGE4BkCSQrsmjA0AyYoj/9BV48c2nRcZxcg4xIOJJwADAiTc7wXGNE4llVQhScxtmml0j/BmfDEtZSHp2fiRJg3bgsa/TDs+6/PP4H23xegU2FQcYu/A19D97tt4xMw6htgvFycSf317e78UXK3STGotaGFjzksTP9dV6ehnOwpMBzeWwdwOAEPNZVh1Ls5NKZEGduJV4djup4bPG9s4/hKD/gI6jMRDYjyQSUBlMbQOc4WJEPzRiRndu7paiOQWUv5nvSAcwZkRwhDkKUnZkk2F7y6DoAewCuAosGBKqLiq9oQJlyVca5vWHrFdgkWikOSp2uaKhTgNh+C3WhYdQ2wZjzu+zD6+amC+i/+f87oxv+3XCUd/O/AAAgAElEQVQUbAFS/2bW8MP4LGpcxTyUE6/y2DoASgDr4lAdmhwRURhjccRn6p9O6NvhlEj7cT5Bpz2VH/ARdGait//73oyEjENpMLUBdI6yIosGdAx6W1MycksRo0014q90RiTuJR3AnBHJEaKEKLwf3+8iEBkR241LeXQcQK56PxsUbK+BBjxauv8ZMYQDD2GQrbILP58C+MIY3GizCWbqG+PCFgX5N0ZgPTxYcnZ7OZAO4I4QtFAY5FBLgVflsTe70EjtAVRGnEE9vtPVjHIM+c6eoZBu28zTAShRlss9Z2fSYDiLUQLtLtCAG13HL9P27Z5dVY1CSycdGhmI4qCUF5UQJRWOctRXaczWj3Mv6GNQV4ErGvDqqWlmCZBjuwe6Mg4v4cAKg8jfjwFh3HUKIL8exuBGm00wFXNyXJj0WfwbIwinwYJQAGZejs+RrBMH8GhQgSkM8mpEaaN7lcfWAWBs3OMNTeyjMuLIPIzxqGaUY8g/SrGURsdtM08HoERZSIA3leJcVvrPkZpbAqW2wEADOgbtysLTtbheTfqP45URiZcOLRmRUhyU8qISonAvjvpubzRm3OdSHj1xD58Ih/6Bugq8Dg1YlXGMSMKBVZwRYuqSjFOAMMw2ynN8NZpgp2aoPOG5wmYrxdhAIe70kVgXBmnrspKCVnns4QA2WvYyNgJlxJErIOvsq3u9HXRcgcm/ue/fm/Zzb67gYoRqJ9rdl5Y7/33NDA04xqAXd+xE9h+OzZqpCqb6nNynCNn2BSEKZQb3f7AgM12/rk3QOn2p4qiVDyA34j5VVnUf7so4GZGe6XBgDrbioBxil2ScAmCYdMYxDsdXNsHcCvSAqx6ssk1uCD4d/xcoRKLy1HdwJNaFQdq6rKSgVR5bB4CxZfYyNgJlxEmprO+1OvtbEXFxbDgksg6irfv3pv0YXa7g/jyMMLQTmzQYPyctd0qF/asZGtAxqBmVo9DkU0gug86I1FSIZUTiPXB07DxUQhTKDO6fjMz3TOjvXB6dr1MCuAPhKjCvBgc+NBv7DWWcnd7ocwfetd3NWCMdst5EMlJ711RDgKLQUb+xZQwSiLpQZP1ryqvzmXP673TyTtd/JQWt8tg6ANNuG5mVESe5/053ViChx5utNOHr7h04vvMlj6AKypY6ZhA4QH5up7EiiwbMMejpzgm4Th3Z/ojNSNF6KQ567YwQhQzEESj3sL/X+3vJox+cGT8vew5LNOB1MSv/bFfrvak1+qjNP9CQdfzJ4e5RrE0BSO1dU00BikFHfW/LGJS9lgIsyCvafv2trVHoqnCOsL7aKbtpFOb67887KWiVx9YBmHZzX2QAlRGHr5NpSI19e+M24H64frIMtvSoszFmHQB/yiOogrKljhkEDpConJOLgQbEwaQS8WdiqQonS5mVfAiPF0akL8b9y4j0wcZbQMZUCVHIQB5rvH/cwwej3r93RR6d3yklgL9XV4FxAFm6fdUSYHOmjCNJRpXsUhzUldvNxiirEV/SZMGIUKE6axOs1fuZMZzoRCMeeKXITIM9sG7iueOfwpaZAi/lsXUAEmK4rrtkxKkS2RgOhipAB2O+MlZ3b+97+ho7GYyLN1UuPceEWz3lrqzIXK/IvPy+U6/BiHR0htvnefhMKyEKGQD3HxuQcT03r5VHX3UAm4WINPcFaglAbZyd/nMNpfdoWdN9snH0pzioZJ0cfP6tERM9HdOl6mw2wWS5IYKrtptCGec7Z79pMJ9LCUJGItBGWDElhynwUh5bB5CcgC/HwZYIczDiPD2TyE69vB+20uL7ITKKYWvcOACNnQzGxRulwXBqvJ8lEPd2T2FF5np5bzMcnhtRGEYkDHPOiHR+htvneTgWrIQoZD3cf25A/nlkWjispTy6DsDJiKvAHQ04/Q5mJYDKOBXzb1d5CIIc72y41uQcItJT+fY4mDbBOJzbDZknUk8HM9CGm70ulqjCLrlOx3l4hQMvHYAjL15HihS2zbBoRhbjJz3PTcPbs3Zv5CJdQQcxjcayq8ErDUZkF+Nv9PZZ1THo8da83IsPYZkBVEaki2ITcBCiuCvxy20RKJuOq/LoOgAzMic4czTggYIGPB2/d5VxUgvw3EwYRHFQl0gc6VHbY7ykp8m394NIjW2CYQT3NWKMIPacoiCORhnsM00uCwOgK57R6cFwAPxbYZDE7b9USEH/9xUHwPekAzkfGYCMOLkS+2RrRg7jJz3nvTBu3ldyERV0yABwZkR87oPMQ2kwIjvvYQlUCUzrGDRBSd+KPQLXnSEZmTMifapnAGZcNF5xvJUQxV0JroVFIBzTuYU8enUAZmSuAlc0YC0BMiu5L8FAFQ5sOj2aZwdb6n68jemu6hLi2+1g1iYYhsm/ZeqJV6TAm/1Qzrf0Lpyp8+po5LgTDqw8tg5ATsBssJ3opYIzezfiNotTIM3nmm3occ1iCtyucwvx0iaokROMayMltwQarMi7szEovQK1+qRFr8jD12JEsoEnIYqTCv7tIpDNx7escQCSsthDqWjAWgLMV6EPN9z/gzNhEMVBU/ji/sb9/3gDv3wzavzQzpuMn4NpE4wDimHyb5l68vVSZ9YlXVUdiPTU6MRBVRgER8NnSQpa5bF1AHIC4lzsqvOZzuzlGiBbcSWZNJ8FHht6GDmOi/fK7bo/DeNKKO6PujRYiH1MTsQSSFbk5P0fY1B6BZ9pWn3SoksjJiMSGUDyLiYj0k2NEYn3qYQoMamY7p9rl/DT5uNDaxxA0rINcdSKBrQEuGE7Kd5cNsLhdDhwCoMcLLvwR7v+n9xyzuSJmvw5mmDXhjGS/qcSzTs7O62z7iUkVwdg9E/Y7oW9rFCZd8hjpwNIKOxdPS0/2hhxNEJ3Cvj5g41UhK+lvPfZDi3ufPrTe6mXF2zBzblVkU9LoM6K3NCAY2knG5WVFj3Lm63XYEQ6NDYBCyGKDbqLmrPd3yjXqzx6dQBjDHqoCIAs0YAXF2Wkk13nsMKBOYSKg2KMUmJLiEHayCosKTBRkwNoE4wDizGS/mM8RMqPlW4/HX0OJAbA68oj75tGjrmmG+y6TRiEKKUYqcq8ymPrAIIQg6jd0nKMxPpe8U4cQTQDp1eKfnwnInRi8f+iy2Pzd+5FvTx2C1g9VhoMY8wJSJZAps6iAV3awejIikQnOlFwKYlSgQyAeycDwGB/rYmDfqCJh7gJGKPW6f65H76GI/nEQh69O4BfcQw6xFEVY0km41YCBPbigZg24HRC53D6/TQ48KlZBF5OATi8HJisw2/uhBaJ+rumg36opYnOzsD5+sD6v5Yy0Gb7nJ1OWFnlsYcDSE5AufNM3dMYc4qAkeAEeDmtMH2WbYforwO4rKX7jvwcXUp+OkqgkzM0YFVUVj9AWvQTLfN5fUakYzNCFPEVlURlnTy640czr7EKfLiAgbbLEtex1lc52leDhQNzXRiP4qAJC/502/F/om+YJQLuuxHtE5mWTTAi4UcD9PNS1NJEZ2fgfJ3D7LgQYA7y2L98ya+FAyASEoFc0uHwp1bfXB5bByAnoNx5kbo3RhynCGQerCHjCMg8MEqJQmXbya29dAABz50ylxj5TQbl6FLyU0sgeQtFA/IZSfH1VMuczndadHoeoSXYGJGCV3G6fzKA3LT8eMMbfH5GiPKhWOl9qC8ChXz6Gnn0HD86Bh3iqET3QAPuPlVKgHu7MpKLWDgz4cD8bveNXfgxDXAlVYVaDcSamD+dUXtIT0QK/MluSM71VQBeB811KpA02XN5bB2ATTsyi1iznVJ3x3EYtay/yminos7NcT3KakmvpQMQqusqstJgNiVHCXR4hgZ0DHo8KMVPFqahQ/F1jHMwIl1atAF3FjsWx7oIaG22SrqyTh6dZ0AJUMVRaWRWNGAtAZbKSF4L98hz5XekOCiRgoiEA3AKkHTWz3fWWiK/TTD+TAmuF7qEN+kyYzJWejEijJgDxwHkgMK390sH/4cJeXhjowa7J2rgZOd5ckUeWweQTbtXIz0nA6ALLiMORi3r74ebjDb/xji4HkqVpNb6aXTodQBCdWO1lyyiSYPZlLQEqqzIYv/5LL6Xe7uxISF5dsGHMDkTGZH4Gb4nxVSejmdL9FdLIAx8yo7OBlgnCVglXZGM9UMrDuCvcgx67VgFFg1I9mYJgFNfKiPd1Iyfe2Qxi2wuxEGrKq8HRkXeE1Ezn+lNMFPsGKG1FFhEG5EP4yITMHVWSGOdAxgp8FIee7fvxyuw4UKOjDjJoZfkoNbcZAoaBoaYCMK7ImPQAVzVNui4TpyB0mBGcw1pCJRu9WtzqYf7FUhkuYSjmDMinV5hRBrvfWy2DTi4GI+vlUd3xbeKo6qLuB4N6Obh0B8cBCxv7uCmxEJcGF15HIBTAA4+B08sOs08m2Cm2IlD/1on/ODQEfkY0ZEJmDorpMELvIHCIHze9S0FXspj6wCCE/B0Cmzc3xZyZMT5cnDoJTnob7aam0xBpmCiJNGYUiEzhnQAOZ78i3ACOAOlwVTptQRKVuSBBnQMekek9s/F55FSk3qTweAoZoxIjRI8V25zpq+RSogiRDdVmR/pnfulPDo/+4k2Bu3iqLEMVdGAowRw81BlJO7Lz8q+yLN9PEm216cASn25dSfYRo1660ZRcY4ExZiTVnIwEydwqstmu+iyjhS0ptHDAYw62M8ejDhPd6pslnFk4WVc5iKObLoZ+e9qZJu39+Uh633Sf/cQLIEqK7JoQMFBI5pvdcahoZ+wNyMSn1EJUXS0LgIJtV6VR9/qY9AqjioceC80oGXFcpdiyJkPLAQOwCmAmniCcATbhEZ9GOLLvSknCw8RJddQk2WGg0kazf+lbPaDbeyXwiDUwG9rKfBSHlsHwN+JZKTH8dmFEeeF3/g/OlU2yzg08MhIGJe5iINz4P9jht8cQEhlx/LQv+v1Pun/7bGH8FwvgYQ+uxLM/eUOwVciguba7peScait9u7NiNRYiaf7qIQoOloXgXJj8cEVeXQcwB1tDFrFUXEArkPXEoBMRDFVl6qEA7vJqTgo/881hQPQkI8XBJ4vat6D7bDsb40qokzun+90yCkHmIOHoSYH/qlOqbUk4Fwvj73TouThnhpXRhwMFmPnZjACsoA5004uygRTcGMN7iO9spBUpcGIqi4dVVbkgXDcLUjCYx3EM1dHXmVE2mrioFWkIzOGQ2vYiTZX5NGHA5iLo1YHMEMDNufiNqYcDFUYZIiDHumsSzmaPRzGagfdlVubYIFGa0g1ml3UwKStfC8jrpQRT0PHmIi+ROLY5JvqXoVB+DsdaVLgpTy2DgBHQiTF6O6IlePBiIPBErEhBcUIqIVJ4zH0R9s4kOjOopCswWH008/VhSSlwTAcInWOIh9r5chjBQ34lT5Tx0AxJK7ZyK06cjIiJVfCYET6bkfkVUIUvpf7dxGIz5RNqcqjc02RecQYdIijJhrwvzSSlIoG/N22sZnKSHIwVGEQxUFVM1ITMaYARBdnzTbBPLSm9/nnqZ6ap6rOsWYAueHGQUsHcG0RBjnZjbuSb646AIVBjqww4qjmS/cftB2NQHoB/BnKOZPBS6WNA5BmW7TcW9o4T4JNIrspsGo/FQ04RndbhUxkY6aOnA5go2QAgxGJvkMlRDETeD15dB3AKD92+2ozTmVZAqwqI+30pmmOKbf6MpRswJYa/Azfy7MmulADYxQ2wQTjnG3RI9P8RK9xIPkejCLHhL8ZK6UcNBxAjMyaMMh7W9SUFLTKY+sAskueIzWMYMaIM43scEjU1nT/4cWnEQjkFrGMUM6ZDJ5MgBcO4MuNZlvlIK7JhSTuichuCsy1EBVpenId3JNbinyd1LqLggY1WGFEanRhS0Yk+g6VEEWEIrv4LAIFUUkDXVV5dB2AWZCrwKIBychqCfC5hgZUGYnrFw7M85MlCYdF+YHDwgGQAfAzZFf8nvYpKCkc90Cbd1dgSRW10BFUtVv+5GeHMMjpPgEQDqyj0AEMQoztGSPOJa17b91rI4+UH108aME+GE2Z57o8NsZP9K2MuTITjXHebk+BNxoQSabfMQbdaK/DC1r0JSPS6RVGJO67EqJsRia0u+ci0NIByF7sKnBFA9YSoK5C49wqQzGObgiDbPRpg70Kty95JiIJU1Aym2BDzTZ3xTEEqa8VtSC6YwCsshLVFb3kZxUGuaMBfOwRVHlsHYCp9vuKyjClBEaD8csXwFiOxhcpP7p46OSRCfBSHhvjJ/pWxtz7GzMRDgTHlQ4pU2AajCwNvbsx/ToGlfoMY5EWPam1ByNSzQAqI9LdsQk4CFHYP7i1PTd+jhJo95+8cyaPXh0A11LFUQca8PlZCSAa8JHoA/xplGXCgT8Zn5vCIFwvz5xrwwHcGFTnuX1JFiSSMDKAi9oYzbTR5pVrpQMrv9UbdXWjbQiD3BH1uCCWKo+tA6iLP5U1OCPZqQTktL18yUIwfqI72ng4AeWxcQBkAMJjxSEoDXawAYNGCnxshgYUeWckn7MWbSwYkUYGMGdE2pkRopCWi0mwZFgvj75vBlMeq8BbHSxVSwCVkVyEUh9Rxy1dee4QvHllCmBpJd4BJ8nPcrgwUtJC08bkj/udOIwcTP79rs6U+0gcThl3qCMVBnk0qK2/20EsVR5bB8D3p/z4uc4vgLPg4PKZGCYHmUNKao8TwPgRyUQbDyegPDYOgAxAeCyQ3PNtTx5HdHsDBpkCp5jnQAO+pyHvckX5kbgnadExysqIxPcocpKMSI803YF/MSNEIS3n/nFolgwYYZVH1wGcaUw+VRx1KPn+zqwEUBmJ7IYsQH3EdNzPdbryXEx6dmUKkFOHl+K5KjYSDmDUizsLmq+dsgy0ueAG3J1JfPHCgCMFXshj6wBqxmA97aIQEdnDax9iu63p4lQ4+Bw65bFTIfdr0RSk3s+5+C19ffdkIwpxn8EIKxrQUscexd7qyBfMavXKiFQzl4vask5dBMqS5uie6sij7zBWgRVMrSXARldGui0YkRiDVj0B5/nyHCynAP4OMhs606nWeT+uk8PMoeMgUwNzWHEESa91vrEDnetrpRgGvwsMxfSYFwZM5F3KY+sA/mlDGxLlrKdlxCEi8zMY690hoPE/RfrPIcepkO5DuKk8Ng4A8g2agvQCYi7e+PcjAk9OjciL0fM5rjOLBgy5rmkM5uZjciAkLTpOIB3UQy27uSfu321JDAkDr5kLTgyHwv27CJQlzfkVeXQcQIqw3jMTR+W9cz3487MSINGAP2iLUH8dY1DhwDwbHJ3ioDzz5RTggy0Dy2zo+51qnffjOvftb+w5KgRViG9l1K0Ra3TOD/VDvJTH1gHICThWUzd75HWxhoPu6jAH9dJYyb2tC2Uqj60DMPrTC0gI7pAGcwPRMV1FA9rcs0lXBVDmK8oHuqBGFURxa+9E3xnY7ZgJF4EwSCcIry+PfrIvXEkZliXApSvKSFcWODBZAM5miIPm9dUpgBuVNlLfFP2U0QRNPsWdeI5nWueZQyO2noOIAYBgy62yj/Qdfgw7NvjaTJvXUh5bB5CcgM/0UkFcPow4pPsxwpuivqvDHFSiHTXul5tQpvLYOoBXbvqHKAHg32P0qDRYljPfjmyEeyH1rWhA5br5PD6XCM/3wIjE9aUo6N0Nm/BA36dXEMWtPQlRks33K51khMYjBpkThLk8Og6AEiCifxFHdeEKDMYoAZ5bUUbivYUDfznWoX/axUElQq1TAJw4f8eZklHxe7EJyugUp4Kj6ViAjJRDRXbJJGODKrvIpxcp8NaKA5AQQ6OpjDi5+JNwV6W6bdTR2LLmJ/KT+usA7rv2j1r0f67vBBDN3L03i9jfKchOFHHQnQ5xPthQepUya30GsNBDaIQoZhhODuTkv3yNPPo6B1BFR4dz2eoOqyoj8X4VDmzTUyxETgGO9ClAllAJR/Z5+mx1fLIykRXRzSeqEymlksYAiEbIY58++v5WC3+8M+oQte0oL+WxdQAYswaHQVRGnFj8Ae46GSvfy8/aqKOxxeGGVJOUl9RfB/AnZ/8xoj/G//Ub/7ZLg+Xu/XM9Bea9KxpQYVAVem9vMuExlZhSZSKyjEi5p/+ZzojE320MSohyb6MiSzz/I3FfOB2AREt59CApnZ4Z2YXiqKnUkwAsvqeXANO1cI2uQsNNwPs55XjhN/5rOABlwXhWPGc5BXieZA3CkX2ePlunE/e2f1Pe7cvU8+KOxluvEXBxqU8HKWiVx9YBSJDhMsycEWezL6Qcapt+Lha5ZUhEx7B56QCIfDgBegA4AqXB+LzcSdjqcOCKBrTpJex20ITtdjz83oxIR4qaziBEOdhozFU6slewKo++053QXmjAZQngGNTMSDiw69eKg1r/z6cAu9Ew5Tm+pZGV2ATdaONb4ck6Xe4tCTSTpx8DIEIRCens4wD4t4YQKL3dpzopaJXH1gFIkOEyTGXEuTHEQHIhhcbc3bG3/52OdiPSkd4S9TFuHQCRD00AegA4AqXBaP5x2E2B5fETDSjkOIU8sw9A8y53+L8a91gZkTI1v7t19x+NLMDlJAlRcB7cH+/DlEA24aU8ejqA8x0Q5CowDuBtodZ776wEIBrjdFRGCkNtcGDXrxUHtf6vUwAyESYQPEd6IKE/0JqgOAnJR29rPANcJ/e2j0O6l4pObVZVUtC5PHY6gMEJmDDgyoiTNbMEI7udK1D9PA6zO/6m/bxc+sERcPjl3Vcie6TA2beoaEDHYEbWkd1UPPxqBjCowbcXhCjbfZJwqLDwLOXRgw69bUmuE0fdCw1oKSFJCc9QYZAhDppYCHEQ3L/QY6K6isE2QTF6fg+jXDnVGq0pcILD4ZBiABxMalTUgTIVvqcLg8SiyZRi2rSr8tg6ADkBP91gwJURB4Mx+gYNdtB9fSsOrEAfd/yfbGk/DsClH3oAHH6lwZTINgXGkLiGigbk3x1n3xpikp2qjpukmffH/cuIROaTqkVPzghRAhDVJglE51RFvndFHj3p0L/Wloe+0FeBcQDAgSmpagkgzkBlpNuCpCThwAqDKA4qFkIIM/cv9JgSKBSDG2NwTmNejN8D93tr7FxkczEFTn4/9wBeSxikpqqr8tgne3RLTsBrwyiXjDiKadRRIl8junFY+RlqWvn+yQBUzVUERGkwGn8af3Lj3xyfa30/H4NtdgGSYdiHGuY+GXeWGAgbfpUQxUbhAEgd603NKo+uA0jDu2KxgbezBg04V0aybp8JgygO2rAQOAAyAJ6T2AbKju3W3LMJmqPPKwqL09asDPIZSQv+pkNvi+iEAzh95OYuDJKy0pmqLuWxdQAZfT8fhodRLhlxouE2/T3BMzlKJFsgurHQws/Q2WY3//NvT4590n/qXEVAhjTY33Xj56AT7fhceQrqGIwG2DtCgORclC8YaTQ0tx/qjDsY4pIRiZ+rhCg2Cvm6Hf1sas7l0XUAYXhFHNUX7Dy1BKDsEkz0gSYy6o6BwiDuLlCvY+zhAKYMgCmA2AZKIHogOFKboNT5fRNxKidis7CVQZR8ybPwu9H83Lfe+A/0FFg48KoDkMziZOekx2hp4HEApfQO9t/p70b9QOiF2s8d3dBzt/8THbHHy/19R1a8TIGl6MIJDFbcU52FZ950rOq4mbJXRpzBQ3BsQYiyU8RCNvr68lwefTgAx6CuAr8eGlBlJPcklsIgAwtxVSdE4f7pAeAEY+uxcSTWJqjPfWAAdrsDF5yVGUE6JQQ1cAAcUIVBiJQ3xorrAx0OvHQAmVY/1sVCZMShgccBlNKbQ4xhdobg6WvM9ulgK4/9pdjt/48dsccrQTw/6yMr/m0KzL8j2l37k86KixPg81y8kRab609H1hhxpns6WxhxFAcVtCQhSvIkPND1Avl5CTyVR68OwDGoq8CiAR0dkgEkCCp3IVRGck9CaW/eJ8lAX4jnzNdxAEmI8tfRAyBDogTCGSYR6/e7eAj1PROOFCF5IpyLegiCs/hcPovf977V1PSCEu2OzNJhN/yUlh5LQrth9Bg0UfBNoe5zJoz/jY3TXvotHIS0W+7zi9Kj2eXOPhFPNuGRAj8ePyMQ6PLWdfewa0RJi13x8BcU3b/DvcmWGIitGSFKZSwa73FgNg2YO4CN2SrwQAO+eW0JoPHboOyj0C4MMrAQdQrAe9PoogTCETABsQkq65LlFz9jtoJjzPs63AlYal+CppfCINTAdKIlBa3y2DoADhQpvbRdrs1SaxK5iYKk9hxKjP/exmn/8Rjv5Txbeezc5/8PDaX382h2SfiZpBzJJmwK/NUb/rcoEQACyYqL46EvwfVqRFzvWOIZjDg4gM6I89YXWxr+pRkhCvfOi34B74ETwWDrNKA6gNgSLOKoAw34bC8BiLrXNTRgGv+5eHbCgdUf4GuOFoncdQrAe9P8pATCEaYCUTZBmWrw+Vl+fTscCO+Vewq/E9etOjPX7Xp2OIC6ojsENKs8tg7geI+0dftMFl6MngNJFMRgre8xYqIUfyqP7Xy/zrN5KQ2GMzF7iBR4+lpFA5oFXNYOv534AYfd2SMDGIw4OjE3AXMf4A0zZ7Eqj54OwMWmKo7KdQ404BVr0IAHunN1eiL9+RAH3ViZAvCSxIQeCE7AJijPL6nR8/OOt+d1STiT4zOsQ3XyOhqFQYhMHExJQas8tg7gPW1rzoWTZO/9SmssPR9RncjEhhoGy7+BBmPERGz+VB7b+T5GL73XI7FElNJgOBOzBwwAh1LRgG77IY5Bvcx1Soud6kVPzRhxsuuepJi/0cRBcWIYiJuAOBC1EN8R9Fn3R3ZU5dF1AERsnlcVR+U6OxqwlACWJ3y+S0XCgYP+PFiGUhxUR+QojykATcCkHP+r6IGw/GQTlPKIkV5yJz7X+gEvx/vKhsxn6cikI8vezVOpDFSpuKo89nAAGz2acMgONt78/Y3OWz17jD5YdppxX97guEplu0PNoN0AAAPGSURBVL8e/wfRJgScTdxCaTBx/e7QK2M90IBDHJT34WekxZ6r4y4ZcS4sHf3tTohRDWGpkrwUShkKScdm4qgChdajAU/11WojcF20GuKgWytTAO7bpR0boTZBcQapPfiRGTKz4g/WjTerhqLCIGcaEchSHlsHkEs0T3TxDLrgMuKIkSfyYvTw4p9va6qk52zofalJZef++p+1P/88DFpxC6XBxPXnDv0L4QQqGhBWXJqCOA4+g8goLfY/C3XcF3r6TnqPA5AU03379zXkIpmDCzhJhJKLQJRAb2s9gyqPrtS2EuauAksasg4NSPTFWRDpjcBDT/G3uzgo/15OAbhvl3Z4ftT/NkFxBmRPMhAlWevTkfr77HBOGLvKT2R3Kj/lZz+bPYBVeeyNnt4PEMz2jBHH/frs8qfiDxFeXTyNXnnsgdq7OUoAmXUl3BSANIgyrpihAas4KP0C/n7pDA+/0WfxNQPQaHP/4Hg/+DqWbBIe+gXk0dUZHOKoA8k3RwMulZF8TmMd+ehCHHSrj/HcsWCtmHuWndgmKBEOPADP1UZolWk72oFY23tOdhQGsQRaymPrAPj6rzfASxBWFEacpMtKeS0Vf4jwpKUczC82o1ceWwcAUQclAAcbh6E0mAAkt+AcHYoGFOP/9Rv/JvoFKQ/2o8ZL8Hzbp/+tZMRpjTWXeBTNgHxEQgyabBgYhs3/YSAYPROQpTw6DsDdiCqOKoxXRN9AA86VkXxOXEeu/Z7v4qBOUFJj8Zm+Y8FacTq9n4XjG03Qv0/l4em5ZgPwJ9FT8Z4/FtyFX43mJY1Nlo+4L+5PiXTuJVWZX0hS0FUHcLBw8x+ZMeJstvEUKTkGy79d3eWgBpPs5AQ4pBxYHUCCZG7pGnumtkThjQ7U2e1bhqIBqzgomQJR0MZg4OEXjDjDAZyaKeFWpmMdjGPAdRFy1QFUcdStNmU4NCsBlspIUqW56ZgipBd0UZDlFMDIvdNEVXCY3it/8gzZhaAEogdiCZQOIEee4g/muIYLivHn73aQgm6sOIDkBMyVYDKAyohzVxtPkZInYvCVzh9ANGJdFyfAIeXA6gDIAnAQauwpDcZ0gOUaU2BXV0UDUgoQqRUYQYE3av/GB0iZISPO9ZEBfKOTYrrUhGFIiCE4hwiOcSqE8tapFl7Ko+fq8p1tDPpQT88x2NAV/KXfmpUAS2WkjwRVWjb0KFNwAIqDvrNx9DkhUJiE66IEogeCw7QJyp84VXYhqPvpgShJxnMS+Uc5Ye8Go8cBUP5045+eEdcqKSiO6/8HbGGeDwtIGSIAAAAASUVORK5CYII="};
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
     p.arm=row.arm==='slim'?'slim':'classic'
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
   store.put({id:'players',remember,rows:state});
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
 for(const p of shown)if(hasGear(outfits[p.slot]))fields.push(gearMesh(p,outfits[p.slot],people[p.slot].arm));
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
     let li=4*((su*A|0)+(sv*A|0)*A);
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
 return {skin:{rgba:g.getImageData(0,0,n,n).data,size:n,icon},name:file.name,tag,off:false,arm:h===n&&slim>9*f?'slim':'classic'}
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
