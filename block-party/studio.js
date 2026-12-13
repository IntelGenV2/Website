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
  "size": 3107239,
  "version": "4e6ef4e2c832"
 },
 {
  "name": "Pillow Fort",
  "file": "scenes/slumber.bin",
  "cover": "scenes/slumber.webp",
  "size": 3393332,
  "version": "2c4a796bfff1"
 },
 {
  "name": "Free Fall",
  "file": "scenes/drop.bin",
  "cover": "scenes/drop.webp",
  "size": 3083531,
  "version": "a099f59cc742"
 },
 {
  "name": "Splash Tag",
  "file": "scenes/splash.bin",
  "cover": "scenes/splash.webp",
  "size": 3567473,
  "version": "d1cbc483c5a5"
 },
 {
  "name": "Redstone Rapids",
  "file": "scenes/workshop.bin",
  "cover": "scenes/workshop.webp",
  "size": 3831247,
  "version": "7df1e48d3a01"
 },
 {
  "name": "Midnight Matinee",
  "file": "scenes/theater.bin",
  "cover": "scenes/theater.webp",
  "size": 3246117,
  "version": "1e4ec6c8dfed"
 },
 {
  "name": "Lantern Crossing",
  "file": "scenes/festival.bin",
  "cover": "scenes/festival.webp",
  "size": 3063695,
  "version": "fd850ade6df2"
 },
 {
  "name": "Amethyst Express",
  "file": "scenes/mine.bin",
  "cover": "scenes/mine.webp",
  "size": 3796770,
  "version": "06d1a90cc1dc"
 },
 {
  "name": "Snowfall Lodge",
  "file": "scenes/snow.bin",
  "cover": "scenes/snow.webp",
  "size": 3054154,
  "version": "d52046ff53e0"
 },
 {
  "name": "Portal Run",
  "file": "scenes/nether.bin",
  "cover": "scenes/nether.webp",
  "size": 3237479,
  "version": "ca236838e14a"
 },
 {
  "name": "Last Train Out",
  "file": "scenes/train.bin",
  "cover": "scenes/train.webp",
  "size": 2330062,
  "version": "0c9e3145cf50"
 },
 {
  "name": "First Night",
  "file": "scenes/firstnight.bin",
  "cover": "scenes/firstnight.webp",
  "size": 2458601,
  "version": "f1d8fbbf4dc3"
 },
 {
  "name": "Ice Boat Grand Prix",
  "file": "scenes/prix.bin",
  "cover": "scenes/prix.webp",
  "size": 2007211,
  "version": "4934d15e48f7"
 },
 {
  "name": "The Floor Is Lava",
  "file": "scenes/lava.bin",
  "cover": "scenes/lava.webp",
  "size": 2544605,
  "version": "9e43b8cda7ac"
 },
 {
  "name": "Fireworks on the Roof",
  "file": "scenes/roof.bin",
  "cover": "scenes/roof.webp",
  "size": 3303680,
  "version": "a4a973f5c61d"
 },
 {
  "name": "The Gang",
  "file": "scenes/gang.bin",
  "cover": "scenes/gang.webp",
  "size": 2422436,
  "version": "0b0cc9a1f616"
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
  return {bg,tri,pos,players,mapping,name:scene.name,pair:scene.pair}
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
 const shown=players.filter(p=>!people[p.slot].off&&(people[p.slot].skin||(!save&&$('guides').checked)));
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
 let zbuf=new Float32Array(sw*bucket*scale),block=new Uint32Array(sw*bucket*scale);
 for(let start=0;start<H;start+=bucket){
  let hh=Math.min(bucket,H-start)*scale;zbuf.fill(65536);block.fill(0);
  for(let {player:p,tex,ranges,tri,pos,tones} of fields){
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
  const data=await loadSceneData(pack[i]);
  if(n!==seq)return;
  const result=await openScene(i,false,null,data);
  const couple=data.couple?await openScene(i,true,result.bg,data):null;
  if(n!==seq)return;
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
$('clear').onclick=()=>{const old=people.slice();people.forEach((p,i)=>people[i]=blank());refresh();alertText('All skins cleared. ');let undo=document.createElement('button');undo.textContent='Undo';undo.className='smallbtn';undo.onclick=()=>{old.forEach((p,i)=>people[i]=p);alertText('');refresh()};$('status').append(undo)};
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
