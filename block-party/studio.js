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
  "size": 3556273,
  "version": "234db96a1689"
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
  "size": 3730349,
  "version": "29e41be0c836"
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
  "size": 2541566,
  "version": "7e8ca62af0d4"
 },
 {
  "name": "First Night",
  "file": "scenes/firstnight.bin",
  "cover": "scenes/firstnight.webp",
  "size": 2659450,
  "version": "54f0f7d935ac"
 },
 {
  "name": "Ice Boat Grand Prix",
  "file": "scenes/prix.bin",
  "cover": "scenes/prix.webp",
  "size": 2245254,
  "version": "7af1d7fb3e02"
 },
 {
  "name": "The Floor Is Lava",
  "file": "scenes/lava.bin",
  "cover": "scenes/lava.webp",
  "size": 2757556,
  "version": "f1ae05c311a3"
 },
 {
  "name": "Fireworks on the Roof",
  "file": "scenes/roof.bin",
  "cover": "scenes/roof.webp",
  "size": 3485321,
  "version": "9d8b3d8f8d88"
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
const kit={"armor":["leather","chainmail","iron","copper","gold","diamond","netherite"],"pieces":["helmet","chestplate","leggings","boots"],"materials":["wooden","stone","copper","iron","golden","diamond","netherite"],"tools":["pickaxe","shovel","axe","hoe"],"extra":["shears","brush","fishing_rod","spyglass","compass_16","clock_00","lead","bucket","water_bucket","lava_bucket","milk_bucket","torch","lantern","book","apple","bread","cookie","melon_slice","poppy","firework_rocket"],"offsets":{"humanoid_leather":[0,0],"humanoid_leggings_leather":[64,0],"humanoid_chainmail":[128,0],"humanoid_leggings_chainmail":[192,0],"humanoid_iron":[0,32],"humanoid_leggings_iron":[64,32],"humanoid_copper":[128,32],"humanoid_leggings_copper":[192,32],"humanoid_gold":[0,64],"humanoid_leggings_gold":[64,64],"humanoid_diamond":[128,64],"humanoid_leggings_diamond":[192,64],"humanoid_netherite":[0,96],"humanoid_leggings_netherite":[64,96],"humanoid_leather_overlay":[128,96],"humanoid_leggings_leather_overlay":[192,96],"humanoid_turtle_scute":[0,128],"slot_helmet":[0,160],"slot_chestplate":[16,160],"slot_leggings":[32,160],"slot_boots":[48,160],"slot_pickaxe":[64,160],"leather_helmet":[80,160],"leather_chestplate":[96,160],"leather_leggings":[112,160],"leather_boots":[128,160],"chainmail_helmet":[144,160],"chainmail_chestplate":[160,160],"chainmail_leggings":[176,160],"chainmail_boots":[192,160],"iron_helmet":[208,160],"iron_chestplate":[224,160],"iron_leggings":[240,160],"iron_boots":[0,176],"copper_helmet":[16,176],"copper_chestplate":[32,176],"copper_leggings":[48,176],"copper_boots":[64,176],"gold_helmet":[80,176],"gold_chestplate":[96,176],"gold_leggings":[112,176],"gold_boots":[128,176],"diamond_helmet":[144,176],"diamond_chestplate":[160,176],"diamond_leggings":[176,176],"diamond_boots":[192,176],"netherite_helmet":[208,176],"netherite_chestplate":[224,176],"netherite_leggings":[240,176],"netherite_boots":[0,192],"turtle_helmet":[16,192],"wooden_pickaxe":[32,192],"stone_pickaxe":[48,192],"copper_pickaxe":[64,192],"iron_pickaxe":[80,192],"golden_pickaxe":[96,192],"diamond_pickaxe":[112,192],"netherite_pickaxe":[128,192],"wooden_shovel":[144,192],"stone_shovel":[160,192],"copper_shovel":[176,192],"iron_shovel":[192,192],"golden_shovel":[208,192],"diamond_shovel":[224,192],"netherite_shovel":[240,192],"wooden_axe":[0,208],"stone_axe":[16,208],"copper_axe":[32,208],"iron_axe":[48,208],"golden_axe":[64,208],"diamond_axe":[80,208],"netherite_axe":[96,208],"wooden_hoe":[112,208],"stone_hoe":[128,208],"copper_hoe":[144,208],"iron_hoe":[160,208],"golden_hoe":[176,208],"diamond_hoe":[192,208],"netherite_hoe":[208,208],"shears":[224,208],"brush":[240,208],"fishing_rod":[0,224],"spyglass":[16,224],"compass_16":[32,224],"clock_00":[48,224],"lead":[64,224],"bucket":[80,224],"water_bucket":[96,224],"lava_bucket":[112,224],"milk_bucket":[128,224],"torch":[144,224],"lantern":[160,224],"book":[176,224],"apple":[192,224],"bread":[208,224],"cookie":[224,224],"melon_slice":[240,224],"poppy":[0,240],"firework_rocket":[16,240]},"atlas":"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"};
const equipmentSlots=[...kit.pieces,'right','left'];
const emptyGear=()=>({helmet:'',chestplate:'',leggings:'',boots:'',right:'',left:'',rightAngle:0,leftAngle:0,dye:'#a06540',enchanted:false});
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
function gearMesh(player,outfit,arm){
 const key=arm+JSON.stringify(outfit);
 if(player.gearCache?.key===key)return player.gearCache;
 const frames=now.rig.frames[player.spot],lens=now.rig.focal,verts=[],tris=[],colors=[];
 const dye=outfit.dye.slice(1).match(/../g).map(h=>parseInt(h,16));
 const project=(ref,x,y,z)=>{
  const [o,a,b,c]=ref;
  const d=o[2]+a[2]*x+b[2]*y+c[2]*z,f=lens/d;
  return [1920+(o[0]+a[0]*x+b[0]*y+c[0]*z)*f,1080+(o[1]+a[1]*x+b[1]*y+c[1]*z)*f,(d-now.zMin)*now.zFactor]
 };
 function face(points,pixel,light,brightness,shine){
  let at=verts.length/5;
  for(const v of points)verts.push(v[0],v[1],v[2],0,0);
  tris.push(at,at+1,at+2,at,at+2,at+3);
  const sheen=outfit.enchanted?Math.max(0,Math.sin(shine*1.42))**3:0;
  let rgba=0xff000000;
  for(let k=0;k<3;k++){
   const channel=tone[(pixel[k]<<8)+light[k]]*brightness+sheen*[44,16,78][k];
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
    face([at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)],tex,lit,1.035,du+i-(dv+j)*.62)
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
  // Use a grip inside the rigid hand. Extrude only edges next to air.
  const long=kit.tools.some(kind=>name.endsWith('_'+kind))||['fishing_rod','brush','spyglass'].includes(name);
  const s=left?1:-1,angle=outfit[hand+'Angle']*Math.PI/180;
  const size=long?.85:.62,handle=long?[4.3,11.6]:[7.8,10.2];
  const tilt=(long?12:33)*Math.PI/180+angle;
  function toolPoint(x,y,h){
   const u=(x-handle[0])*size,v=(handle[1]-y)*size;
   const forward=long?(u+v)*Math.SQRT1_2:v,across=long?(v-u)*Math.SQRT1_2:u;
   const span=across*.79+h*.613,up=across*.613-h*.79;
   return project(a,s*(span+.35),-(long?.45:2.7)-forward*Math.cos(tilt)+up*Math.sin(tilt),-4.14+forward*Math.sin(tilt)+up*Math.cos(tilt))
  }
  const get=(x,y)=>x<0||x>=16||y<0||y>=16?null:kitPixel(name,x,y);
  const lit=shadeAt(player,armUV[0]+5,armUV[1]+13),half=size*.5;
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){
   const rgb=get(x,y);if(!rgb)continue;
   const corners=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]],a=corners.map(q=>toolPoint(...q,-half)),b=corners.map(q=>toolPoint(...q,half));
   face(a,rgb,lit,1.08,x-y*.62);face(b,rgb,lit,1,x-y*.62);
   for(let j=0;j<4;j++){
    const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][j];
    if(!get(x+dx,y+dy)){
     const n=(j+1)%4;
     face([a[j],a[n],b[n],b[j]],rgb,lit,[.94,.77,.62,.79][j],x-y*.62)
    }
   }
  }
 }
 const data={key,player,pos:new Float32Array(verts),tri:new Uint32Array(tris),paint:new Uint32Array(colors),ranges:[[0,colors.length]]};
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
function buildGearControls(){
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
   const slider=document.createElement('input');slider.type='range';slider.id='angle-'+slot;slider.min=-135;slider.max=135;slider.step=5;
   slider.setAttribute('aria-label',gearName(slot)+' item angle');
   const angleLabel=document.createElement('label');angleLabel.className='angle';angleLabel.id='adjust-'+slot;
   angleLabel.htmlFor=slider.id;angleLabel.append('Tilt ',slider);
   const reset=document.createElement('button');reset.className='resetTilt';reset.title='Reset '+gearName(slot).toLowerCase()+' tilt';
   reset.id='reset-'+slot;reset.setAttribute('aria-label',reset.title);
   const tilt=document.createElement('div');tilt.className='tilt';tilt.id='tilt-'+slot;
   tilt.append(angleLabel,reset);field.append(tilt);
   reset.onclick=()=>{draftGear[gearSlot][slot+'Angle']=0;refreshGear()};
   slider.oninput=()=>{draftGear[gearSlot][slot+'Angle']=Number(slider.value);reset.textContent=slider.value+'°';requestGearPreview()}
  }else{
   for(const tier of kit.armor)select.add(new Option(gearName(tier),tier));
   if(slot==='helmet')select.add(new Option('Turtle shell','turtle_scute'))
  }
  select.onchange=()=>{
   const eq=draftGear[gearSlot];eq[slot]=select.value;
   if(hand)eq[slot+'Angle']=0;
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
  if(hand){
   $('tilt-'+slot).hidden=!eq[slot];$('angle-'+slot).value=eq[slot+'Angle'];
   $('reset-'+slot).textContent=eq[slot+'Angle']+'°'
  }
 }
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
 draftGear=gear.map(eq=>({...eq}));gearSlot=i;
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
 [g.left,g.right]=[g.right,g.left];[g.leftAngle,g.rightAngle]=[g.rightAngle,g.leftAngle];refreshGear()
};
$('clearGear').onclick=()=>{draftGear[gearSlot]=emptyGear();refreshGear()};
$('gearClose').onclick=$('cancelGear').onclick=()=>closeGear(false);
$('gearDialog').oncancel=e=>{e.preventDefault();closeGear(false)};
$('applyGear').onclick=()=>closeGear(true);
$('openGear').onclick=()=>{
 const filled=people.findIndex(p=>p.skin&&!p.off);
 openGear(filled>=0?filled:people.findIndex(p=>!p.off))
};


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
  for(let {player:p,tex,ranges,tri,pos,tones,paint} of fields){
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
      block[pix]=paint[t/3];zbuf[pix]=z;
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
 let icon=canvas(32,32),ic=icon.getContext('2d');ic.imageSmoothingEnabled=false;
 ic.drawImage(c,8*f,8*f,8*f,8*f,0,0,32,32);ic.drawImage(c,40*f,8*f,8*f,8*f,0,0,32,32);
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
 applyLayout();
 let count=people.filter(p=>p.skin&&!p.off).length;
 $('count').textContent=count+' / 10 filled';$('clear').disabled=!people.some(p=>p.skin);$('many').disabled=!people.some(p=>!p.off&&!p.skin);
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
   restore.onclick=()=>{user.off=false;alertText('');refresh()};row.append(restore)
  }else if(user.skin){
   row.classList.add('filled');
   pick.querySelector('.copy').hidden=true;
   const details=document.createElement('div'),label=document.createElement('label'),tag=document.createElement('input');
   details.className='details';label.textContent=(i+1)+' · Name tag';tag.id=label.htmlFor='tag-'+i;
   tag.value=user.tag;tag.maxLength=16;tag.className='tagname';tag.placeholder='No tag';tag.autocomplete='off';tag.spellcheck=false;
   tag.oninput=()=>{user.tag=tag.value;if(isPartner(i)){for(const field of pairFields){const opt=Array.from(field.options).find(o=>Number(o.value)===i);if(opt)opt.textContent=user.tag.trim()?(i+1)+' · '+user.tag.trim():p.role}}requestAnimationFrame(redraw)};
   tag.onkeydown=e=>{if(e.key==='Enter')tag.blur()};details.append(label,tag);row.append(details);
   let sel=document.createElement('select');sel.setAttribute('aria-label','Arm style for player '+(i+1));sel.innerHTML='<option value="classic">Classic</option><option value="slim">Slim</option>';sel.value=user.arm;
   sel.onchange=()=>{user.arm=sel.value;redraw()};row.append(sel)
  }else{
   const plus=document.createElement('button');plus.className='add key';plus.textContent='+';
   plus.title='Add skin to '+p.role;plus.setAttribute('aria-label',plus.title);plus.onclick=()=>choose(i);row.append(plus)
  }
  if(!user.off){
   row.append(gearButton(i));
   let a=document.createElement('button');a.className='add remove key';a.textContent='×';
   a.title='Remove '+p.role;a.setAttribute('aria-label',a.title);a.onclick=()=>{user.off=true;alertText('');refresh()};row.append(a);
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
  const [data]=await Promise.all([loadSceneData(pack[i]),kitReady]);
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
$('clear').onclick=()=>{const old=people.slice(),oldGear=gear;gear=people.map(emptyGear);people.forEach((p,i)=>people[i]=blank());refresh();alertText('All skins cleared. ');let undo=document.createElement('button');undo.textContent='Undo';undo.className='smallbtn';undo.onclick=()=>{gear=oldGear;old.forEach((p,i)=>people[i]=p);alertText('');refresh()};$('status').append(undo)};
$('many').onclick=()=>choose(-1);
$('stage').onclick=e=>{if(!now)return;let i=findSlot(e);if(i>=0)choose(i)};
$('stage').onpointermove=e=>{let i=findSlot(e);$('stage').style.cursor=i<0?'default':'pointer';highlight(i)};
$('stage').onpointerleave=()=>highlight(-1);
$('stage').ondragover=e=>{e.preventDefault();$('stage').classList.add('drag');highlight(findSlot(e))};
$('stage').ondragleave=()=>{$('stage').classList.remove('drag');highlight(-1)};
$('stage').ondrop=e=>{e.preventDefault();$('stage').classList.remove('drag');let i=findSlot(e);highlight(-1);add(e.dataTransfer.files,e.dataTransfer.files.length>1?-1:i)};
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
