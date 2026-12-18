import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const $ = id => document.getElementById(id);
const palette = ['#f4a9c8','#f7c9d9','#f6d98c','#b8dfd0','#b9d7f2','#cdb9e9','#ffffff','#e8a58c','#a9c6ad','#d9c0a7','#f2a4a4','#a9dfe1'];
const families=[
 ['pearl','Freshwater Pearl','pearl',['#fff1e8','#f7d9df','#e9e2d7','#f6e6ad','#d7e9e6','#e8dafa','#f5c9d7','#fffaf0','#c9d9e8','#e6c6b4']],
 ['pearl','Baroque Pearl','pearl',['#f5e5d8','#e9d4d1','#fff0dc','#d8e4df','#e9dff1','#f2d7b7','#f7e8e9','#d8c7b8','#f9f1df','#c8d8d7']],
 ['glass','Murano Swirl','glass',['#d85b72','#2d8c9b','#e5a84b','#6b79bd','#59a58a','#c66f9e','#8c5aa6','#e8d5ad','#4b7898','#d77e55']],
 ['glass','Iridescent Glass','glass',['#b7d9e8','#e8b9d0','#c7b9e8','#b8e0d0','#f2d8a5','#d9e5ed','#e7c5b7','#b9c8ef','#f1d4e2','#d2e6c6']],
 ['stone','Natural Agate','stone',['#a95d55','#6c8792','#c49a70','#657a66','#8d6b9e','#b7a18d','#596d82','#b46f83','#8b8872','#d1b28d']],
 ['stone','Marble Vein','stone',['#f4eee7','#d7dce3','#e8d9d4','#c9d7d4','#e9e0c8','#d9d1e8','#d8c2b8','#c7d2df','#eee2dc','#d2d0c8']],
 ['stone','Gemstone Cut','crystal',['#6c9acb','#9b6cbb','#4a9a83','#d65b69','#e2b54f','#5d78b8','#54a6a2','#b47a9a','#d78d54','#7c8d9d']],
 ['metal','Gold & Metallic','metal',['#c69a45','#d7b66c','#b9bdc6','#bd805b','#d5d0c2','#9dabb7','#b58b55','#d9c5a0','#9e9b94','#c7a1a9']],
 ['metal','Metallic Spacer','metal',['#c5a15c','#b9c1c8','#c28e78','#d7bd82','#8f9aa5','#b8a4a0','#d6d0c3','#aa8c60','#c4b7a7','#9ba6a9']],
 ['resin','Pressed Flower Resin','resin',['#f3c4d6','#e7d3ad','#c6dfcf','#c7d8ee','#e6c6a9','#d7c7eb','#f1d8dc','#b6d6d0','#e8d6bd','#d9b8c8']],
 ['resin','Confetti & Glitter','resin',['#e9a5c4','#8dc9d1','#d8b4e8','#e6c46f','#e68d75','#9cb9e5','#c3d8ad','#dcadc0','#9d94c9','#d7b9a0']],
 ['resin','Ceramic Artisan','resin',['#d9a08e','#b6c7b4','#e8d5b2','#a9b9d0','#c8a9b9','#e7c5a5','#9eb7b2','#d6c7df','#c4a77f','#d3d7c8']],
 ['pearl','Mother of Pearl Shell','pearl',['#f8eee2','#e9d9d2','#dce9e5','#e8dff0','#f4e3c8','#d8e8ef','#f1d7df','#e6d9c5','#d5e0dc','#fff7e9']],
 ['glass','Dichroic Foil Glass','glass',['#7c9dbd','#a77eb7','#4faaa2','#d18a9a','#d2ad62','#6e83b9','#b6a0cf','#5d9c9b','#d48b67','#8c9eb0']],
 ['stone','Tiger Eye Stone','stone',['#a66b37','#8d5734','#c18a48','#68452f','#b77b3e','#9c704b','#d09b56','#79533c','#ad7948','#8a6245']],
 ['stone','Terrazzo Speckle','stone',['#e9d9c8','#d5e0dc','#e6d6df','#d8d9e8','#e7dfc9','#c9d9d4','#e7cfc2','#d6dce4','#e4d6c8','#d1d9d3']],
 ['resin','Polymer Clay Confetti','resin',['#f2b7c9','#e6c9a8','#b9d7ce','#b8c9e7','#d7b8e5','#e7a58e','#d8d2b8','#a8d4d8','#e7c4d5','#c7b8a8']],
 ['resin','Opal Shimmer Resin','resin',['#b8d8e6','#e4bfd8','#c9c0eb','#b9e1d3','#f0d8a8','#d4e3e9','#e6c9b9','#b9c9e8','#f0d3e0','#d4e4c6']]
];
const beadCatalog=families.flatMap((f,fi)=>f[3].map((color,i)=>({id:fi*10+i,category:f[0],family:f[1],type:f[2],color,name:`${f[1]} ${String(i+1).padStart(2,'0')}`,finish:f[0]})));
const accessoryPalettes={
 spacer:['#c69a45','#d7b66c','#b9bdc6','#bd805b','#d5d0c2','#9dabb7','#f2d6b0','#b58b55','#d9c5a0','#9e9b94','#d8b8c8','#a8c8c2'],
 charm:['#f2c5d5','#e9d6b7','#c7d9d2','#c5d2eb','#d9c2e8','#e8b5a2','#f4e7d6','#b8d9e4','#d9b4bd','#c6b8a8','#f5d77b','#b7c6ae'],
 accessory:['#c69a45','#c5cbd1','#bd9c83','#e6d9c7','#b7a2a4','#d7bd82','#9ba6a9','#d8c4aa','#a8b8c4','#c7a1a9']
};
const accessoryDefs=[
 {category:'spacer',family:'Classic Metal Spacer',type:'spacer',finish:'metal'},
 {category:'spacer',family:'Rondelle Crystal Spacer',type:'crystal',finish:'glass'},
 {category:'spacer',family:'Disc Spacer',type:'disc',finish:'metal'},
 {category:'spacer',family:'Barrel Spacer',type:'barrel',finish:'metal'},
 {category:'charm',family:'Heart Charm',type:'heart',finish:'metal'},
 {category:'charm',family:'Star Charm',type:'star',finish:'metal'},
 {category:'charm',family:'Flower Charm',type:'flower',finish:'resin'},
 {category:'charm',family:'Crystal Drop Charm',type:'crystal',finish:'glass'},
 {category:'accessory',family:'Oval Bead',type:'oval',finish:'glass'},
 {category:'accessory',family:'Barrel Bead',type:'barrel',finish:'resin'},
 {category:'accessory',family:'Flat Disc Bead',type:'disc',finish:'pearl'},
 {category:'accessory',family:'Mini Cube Bead',type:'cube',finish:'resin'}
];
const accessoryCatalog=accessoryDefs.flatMap((d,di)=>(accessoryPalettes[d.category]||palette).map((color,i)=>({
 id:1000+di*20+i,...d,color,name:`${d.family} ${String(i+1).padStart(2,'0')}`
})));
beadCatalog.push(...accessoryCatalog);
const selnoviCatalog=[{"id":2000,"category":"stone","family":"Rose Red Dyed Quartz","type":"round","color":"#d94c78","name":"Rose Red Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":8,"price":"$0.79"},{"id":2001,"category":"stone","family":"Lake Blue Dyed Quartz","type":"round","color":"#4f9db6","name":"Lake Blue Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":12,"price":"$0.99"},{"id":2002,"category":"stone","family":"Deep Green Dyed Quartz","type":"round","color":"#315a3b","name":"Deep Green Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":8,"price":"$0.79"},{"id":2003,"category":"stone","family":"Soft Pink Dyed Quartz","type":"round","color":"#e9a0a2","name":"Soft Pink Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":12,"price":"$0.99"},{"id":2004,"category":"glass","family":"Indigo Purple Cat Eye Glass","type":"round","color":"#32105d","name":"Indigo Purple Cat Eye Glass","finish":"glass","selnovi":true,"sizeMm":12,"price":"$0.99"},{"id":2005,"category":"glass","family":"Black Cat Eye Glass","type":"round","color":"#242326","name":"Black Cat Eye Glass","finish":"glass","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2006,"category":"glass","family":"Pale Pink Cat Eye Glass","type":"round","color":"#e8c9d5","name":"Pale Pink Cat Eye Glass","finish":"glass","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2007,"category":"glass","family":"White Cat Eye Glass","type":"round","color":"#e5e7eb","name":"White Cat Eye Glass","finish":"glass","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2008,"category":"glass","family":"Cream Cat Eye Glass","type":"round","color":"#e6c98f","name":"Cream Cat Eye Glass","finish":"glass","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2009,"category":"stone","family":"Green Dyed Quartz","type":"round","color":"#91bf58","name":"Green Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":12,"price":"$0.99"},{"id":2010,"category":"stone","family":"Teal Dyed Quartz","type":"round","color":"#087eac","name":"Teal Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":12,"price":"$0.99"},{"id":2011,"category":"stone","family":"Deep Red Dyed Quartz","type":"round","color":"#8d1527","name":"Deep Red Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2012,"category":"stone","family":"Lilac Dyed Quartz","type":"round","color":"#c8a4ce","name":"Lilac Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2013,"category":"stone","family":"Icy Lavender Dyed Quartz","type":"round","color":"#c9a6e8","name":"Icy Lavender Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2014,"category":"stone","family":"Moss Green Dyed Quartz","type":"round","color":"#435c50","name":"Moss Green Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2015,"category":"stone","family":"Navy Blue Dyed Quartz","type":"round","color":"#172c87","name":"Navy Blue Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":12,"price":"$0.99"},{"id":2016,"category":"stone","family":"Plum Purple Dyed Quartz","type":"round","color":"#702044","name":"Plum Purple Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2017,"category":"stone","family":"Orange White Dyed Quartz","type":"round","color":"#e9a04e","name":"Orange White Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":10,"price":"$0.89"},{"id":2018,"category":"stone","family":"Natural White Quartz","type":"round","color":"#f0ece5","name":"Natural White Quartz","finish":"stone","selnovi":true,"sizeMm":10,"price":"$1.54"},{"id":2019,"category":"stone","family":"Natural Gold Sheen","type":"round","color":"#d2b36b","name":"Natural Gold Sheen","finish":"stone","selnovi":true,"sizeMm":10,"price":"$0.98"},{"id":2020,"category":"stone","family":"Natural Silver Sheen","type":"round","color":"#c8cbd0","name":"Natural Silver Sheen","finish":"stone","selnovi":true,"sizeMm":10,"price":"$0.98"},{"id":2021,"category":"stone","family":"Natural Kunzite Barrel","type":"round","color":"#c8a4ad","name":"Natural Kunzite Barrel","finish":"stone","selnovi":true,"sizeMm":8,"price":"$3.81"},{"id":2022,"category":"stone","family":"Moon White Natural","type":"round","color":"#f3f0e9","name":"Moon White Natural","finish":"stone","selnovi":true,"sizeMm":8,"price":"$0.79"},{"id":2023,"category":"stone","family":"Yellow Green Dyed Quartz","type":"round","color":"#7d9d68","name":"Yellow Green Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":12,"price":"$0.99"},{"id":2024,"category":"stone","family":"Pale Yellow Green Dyed Quartz","type":"round","color":"#b8c8a1","name":"Pale Yellow Green Dyed Quartz","finish":"stone","selnovi":true,"sizeMm":8,"price":"$0.80"},{"id":2025,"category":"stone","family":"Natural Rose Quartz","type":"round","color":"#efb9c8","name":"Natural Rose Quartz","finish":"stone","selnovi":true,"sizeMm":12,"price":"$1.75"},{"id":2026,"category":"stone","family":"Natural Pale Rose Quartz","type":"round","color":"#e9c5c8","name":"Natural Pale Rose Quartz","finish":"stone","selnovi":true,"sizeMm":8,"price":"$0.89"},{"id":2027,"category":"stone","family":"Natural Golden Rutilated Quartz","type":"round","color":"#d9b85d","name":"Natural Golden Rutilated Quartz","finish":"stone","selnovi":true,"sizeMm":7,"price":"$1.27"},{"id":2028,"category":"stone","family":"Natural Golden Rutilated Quartz","type":"round","color":"#d9b85d","name":"Natural Golden Rutilated Quartz","finish":"stone","selnovi":true,"sizeMm":8,"price":"$1.41"},{"id":2029,"category":"stone","family":"Natural Golden Rutilated Quartz","type":"round","color":"#d9b85d","name":"Natural Golden Rutilated Quartz","finish":"stone","selnovi":true,"sizeMm":10,"price":"$1.79"},{"id":2030,"category":"stone","family":"Natural Honey Citrine","type":"round","color":"#d8892f","name":"Natural Honey Citrine","finish":"stone","selnovi":true,"sizeMm":8,"price":"$1.39"},{"id":2031,"category":"stone","family":"Natural Honey Citrine","type":"round","color":"#d8892f","name":"Natural Honey Citrine","finish":"stone","selnovi":true,"sizeMm":9,"price":"$1.80"},{"id":2032,"category":"stone","family":"Natural Honey Citrine","type":"round","color":"#d8892f","name":"Natural Honey Citrine","finish":"stone","selnovi":true,"sizeMm":10,"price":"$2.52"},{"id":2033,"category":"crystal","family":"Natural Faceted Clear","type":"crystal","color":"#dce5e8","name":"Natural Faceted Clear","finish":"crystal","selnovi":true,"sizeMm":8,"price":"$0.78"},{"id":2034,"category":"crystal","family":"Natural Freeform Clear","type":"crystal","color":"#e4e7e9","name":"Natural Freeform Clear","finish":"crystal","selnovi":true,"sizeMm":8,"price":"$1.15"}];
beadCatalog.push(...selnoviCatalog);
const types = [['round','●','Bulat'],['pearl','◉','Mutiara'],['cube','▣','Kubus'],['heart','♥','Hati'],['star','★','Bintang'],['flower','✿','Bunga'],['spacer','⊙','Spacer'],['crystal','◇','Kristal']];
let selectedType='round', selectedColor=palette[0], selectedIndex=-1, selectedRoundSize=8, beads=[], undoStack=[], redoStack=[];
let importedBeadImages=[];
let braceletRadius=2.55, baseBraceletRadius=2.55, dragState=null, dragTemplate=null, dragMoved=false, dragPointerId=null, dragStart=null, dragCard=null;

const scene = new THREE.Scene(); scene.background = new THREE.Color('#fbf1f6');
const camera = new THREE.PerspectiveCamera(42,1,.1,100); camera.position.set(0,0,10.5);
const renderer = new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.domElement.style.touchAction='none'; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12; renderer.shadowMap.enabled=true; $('stage').appendChild(renderer.domElement);
// Soft studio reflections give polished beads realistic highlights and depth.
const pmrem=new THREE.PMREMGenerator(renderer); const studio=new RoomEnvironment(); scene.environment=pmrem.fromScene(studio).texture; studio.dispose(); pmrem.dispose();
scene.add(new THREE.HemisphereLight(0xffffff,0xd9b6c8,2));
const key = new THREE.DirectionalLight(0xffffff,2.2); key.position.set(4,7,5); key.castShadow=true; scene.add(key);
const fill = new THREE.PointLight(0xffffff,70); fill.position.set(-5,2,-4); scene.add(fill);
const cordGroup = new THREE.Group(); scene.add(cordGroup);
const group = new THREE.Group(); scene.add(group);
function drawCord(){
 while(cordGroup.children.length){const o=cordGroup.children.pop();o.geometry?.dispose();o.material?.dispose();}
 // Benang hanya digambar pada celah antar-man ik; bagian yang masuk ke dalam manik disembunyikan.
 const angles=beads.map(b=>Math.atan2(b.y??0,b.x??braceletRadius)).sort((a,b)=>a-b);
 if(!angles.length)return;
 const maxBeadRadius=Math.max(...beads.map(b=>.34*(b.scale||1)));
 const beadHalfAngle=Math.asin(Math.min(.98,maxBeadRadius/braceletRadius));
 const makeSegment=(a0,a1)=>{
  if(a1-a0<.012)return;
  const pts=[];const steps=Math.max(8,Math.ceil((a1-a0)*48));
  for(let i=0;i<=steps;i++){const a=a0+(a1-a0)*i/steps;pts.push(new THREE.Vector3(Math.cos(a)*braceletRadius,Math.sin(a)*braceletRadius,.345));}
  const curve=new THREE.CatmullRomCurve3(pts,false,'catmullrom',.35);
  const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,steps,.026,10,false),new THREE.MeshPhysicalMaterial({color:'#d8c9bd',roughness:.22,metalness:.12,transparent:true,opacity:.95,clearcoat:1}));
  tube.renderOrder=0;cordGroup.add(tube);
  const highlight=new THREE.Mesh(new THREE.TubeGeometry(curve,steps,.008,8,false),new THREE.MeshBasicMaterial({color:'#fff5e9',transparent:true,opacity:.9}));
  highlight.renderOrder=2;cordGroup.add(highlight);
 };
 // For every neighboring pair, draw only the exposed arc between their bead edges.
 for(let i=0;i<angles.length;i++){
  const a=angles[i],next=i===angles.length-1?angles[0]+Math.PI*2:angles[i+1];
  const from=a+beadHalfAngle,to=next-beadHalfAngle;
  if(to>from)makeSegment(from,to);
 }
}
const dragPlane = new THREE.Plane(new THREE.Vector3(0,0,1),0);
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function snapshot(){ undoStack.push(JSON.stringify(beads)); if(undoStack.length>40) undoStack.shift(); redoStack=[]; }
const textureCache=new Map();
function makeTexture(bead){
 if(bead.imageData){
  const imageKey='custom-'+bead.imageData.length+'-'+bead.imageData.slice(-48);
  if(textureCache.has(imageKey))return textureCache.get(imageKey);
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;
  const ctx=canvas.getContext('2d');ctx.fillStyle=bead.color||'#ffffff';ctx.fillRect(0,0,512,512);
  const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const img=new Image();img.onload=()=>{ctx.clearRect(0,0,512,512);ctx.drawImage(img,0,0,512,512);tex.needsUpdate=true;};img.src=bead.imageData;
  textureCache.set(imageKey,tex);return tex;
 }
 const key=`${bead.id??'basic'}-${bead.color||'#f4a9c8'}-${bead.finish||'basic'}-${bead.family||''}`;
 if(textureCache.has(key))return textureCache.get(key);
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;
 const ctx=canvas.getContext('2d'),base=bead.color||'#f4a9c8';
 ctx.fillStyle=base;ctx.fillRect(0,0,512,512);
 // Stable string seed: presets and the default bracelet both receive deterministic detail.
 let seed=0;for(const ch of key)seed=(seed*31+ch.charCodeAt(0))>>>0;
 const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const family=bead.family||'',finish=bead.finish||'basic';
 const grad=ctx.createLinearGradient(0,0,512,512);
 grad.addColorStop(0,'rgba(255,255,255,.34)');grad.addColorStop(.38,'rgba(255,255,255,0)');
 grad.addColorStop(.72,'rgba(0,0,0,.04)');grad.addColorStop(1,'rgba(0,0,0,.18)');
 ctx.fillStyle=grad;ctx.fillRect(0,0,512,512);
 if(finish==='pearl'||bead.type==='pearl'){
  // Layered nacre arcs and soft interference bands for a mother-of-pearl finish.
  for(let i=0;i<44;i++){
   const y=rand()*512,amp=5+rand()*25;
   ctx.beginPath();ctx.moveTo(0,y);
   ctx.bezierCurveTo(130,y-amp,350,y+amp,512,y-amp*.35);
   ctx.strokeStyle=['rgba(255,255,255,.20)','rgba(239,190,220,.16)','rgba(170,210,220,.13)'][i%3];
   ctx.lineWidth=2+rand()*7;ctx.stroke();
  }
  for(let i=0;i<500;i++){ctx.fillStyle=`rgba(255,255,255,${.025+rand()*.09})`;ctx.fillRect(rand()*512,rand()*512,1+rand()*2,1+rand()*2);}
 } else if(finish==='stone'){
  // Agate, tiger-eye chatoyance and terrazzo chips.
  if(family.includes('Terrazzo')){
   for(let i=0;i<150;i++){const x=rand()*512,y=rand()*512,r=2+rand()*13;ctx.save();ctx.translate(x,y);ctx.rotate(rand()*Math.PI);ctx.fillStyle=['rgba(255,255,255,.75)','rgba(70,90,100,.30)','rgba(190,125,105,.42)','rgba(120,105,145,.32)'][i%4];ctx.fillRect(-r/2,-r/2,r,1+rand()*5);ctx.restore();}
  } else if(family.includes('Tiger Eye')){
   for(let i=0;i<42;i++){const y=rand()*512,amp=8+rand()*28;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(130,y-amp,350,y+amp,512,y-amp*.3);ctx.strokeStyle=i%2?'rgba(255,207,125,.30)':'rgba(58,34,20,.22)';ctx.lineWidth=3+rand()*9;ctx.stroke();}
  }
  for(let i=0;i<26;i++){
   const y=rand()*512;ctx.beginPath();ctx.moveTo(-10,y);
   ctx.bezierCurveTo(120,y-90+rand()*180,360,y+90-rand()*180,522,y-50+rand()*100);
   ctx.strokeStyle=i%3===0?'rgba(255,255,255,.43)':'rgba(45,35,40,.13)';
   ctx.lineWidth=2+rand()*13;ctx.stroke();
  }
  for(let i=0;i<85;i++){
   const x=rand()*512,y=rand()*512;ctx.beginPath();ctx.moveTo(x,y);
   ctx.lineTo(x+(rand()-.5)*65,y+(rand()-.5)*65);
   ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=.7+rand()*1.5;ctx.stroke();
  }
 } else if(finish==='glass'){
  // Saturated Murano ribbons, suspended bubbles and reflective flecks.
  for(let i=0;i<30;i++){
   ctx.beginPath();const y=rand()*512;ctx.moveTo(0,y);
   ctx.bezierCurveTo(130,y-100+rand()*200,360,y+100-rand()*200,512,y-40+rand()*80);
   const swirl=['rgba(255,255,255,.62)','rgba(20,35,55,.25)','rgba(255,190,110,.48)','rgba(235,95,145,.42)','rgba(70,190,180,.42)'];
   ctx.strokeStyle=swirl[i%swirl.length];ctx.lineWidth=5+rand()*19;ctx.stroke();
  }
  if(family.includes('Dichroic'))for(let i=0;i<180;i++){ctx.save();ctx.translate(rand()*512,rand()*512);ctx.rotate(rand()*Math.PI);ctx.fillStyle=['rgba(255,255,255,.65)','rgba(255,190,225,.48)','rgba(125,225,225,.42)','rgba(255,215,130,.45)'][i%4];ctx.fillRect(0,0,2+rand()*8,2+rand()*18);ctx.restore();}
  for(let i=0;i<95;i++){
   const r=1+rand()*7,x=rand()*512,y=rand()*512;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
   ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1.5;ctx.stroke();
   ctx.beginPath();ctx.arc(x-r*.3,y-r*.3,Math.max(.6,r*.22),0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fill();
  }
 } else if(finish==='resin'){
  if(family.includes('Polymer Clay'))for(let i=0;i<28;i++){const y=rand()*512;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(130,y-80+rand()*160,360,y+80-rand()*160,512,y-30+rand()*60);ctx.strokeStyle=i%2?'rgba(255,255,255,.36)':'rgba(115,78,90,.16)';ctx.lineWidth=4+rand()*14;ctx.stroke();}
  if(family.includes('Opal'))for(let i=0;i<260;i++){const x=rand()*512,y=rand()*512;ctx.beginPath();ctx.ellipse(x,y,2+rand()*8,1+rand()*4,rand()*Math.PI,0,Math.PI*2);ctx.fillStyle=['rgba(255,255,255,.60)','rgba(170,225,230,.42)','rgba(235,175,215,.38)','rgba(220,205,255,.40)'][i%4];ctx.fill();}
  for(let i=0;i<24;i++){
   const x=rand()*512,y=rand()*512,r=8+rand()*24;
   if(family.includes('Flower')){
    for(let p=0;p<5;p++){const angle=p*Math.PI*2/5;ctx.beginPath();ctx.ellipse(x+Math.cos(angle)*r*.65,y+Math.sin(angle)*r*.65,r*.42,r*.22,angle,0,Math.PI*2);ctx.fillStyle='rgba(255,245,225,.52)';ctx.fill();}
    ctx.beginPath();ctx.arc(x,y,r*.16,0,Math.PI*2);ctx.fillStyle='rgba(221,174,93,.7)';ctx.fill();
   }else{
    ctx.beginPath();ctx.arc(x,y,1+rand()*4,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fill();
   }
  }
  if(family.includes('Glitter'))for(let i=0;i<650;i++){
   ctx.save();ctx.translate(rand()*512,rand()*512);ctx.rotate(rand()*Math.PI);
   ctx.fillStyle=`rgba(255,255,255,${.2+rand()*.65})`;ctx.fillRect(0,0,1+rand()*3,1+rand()*8);ctx.restore();
  }
 } else if(finish==='metal'){
  const metal=ctx.createLinearGradient(0,0,512,0);
  metal.addColorStop(0,'rgba(0,0,0,.28)');metal.addColorStop(.22,'rgba(255,255,255,.48)');
  metal.addColorStop(.48,'rgba(255,255,255,.04)');metal.addColorStop(.72,'rgba(255,255,255,.34)');
  metal.addColorStop(1,'rgba(0,0,0,.22)');ctx.fillStyle=metal;ctx.fillRect(0,0,512,512);
  for(let i=0;i<512;i+=3){ctx.fillStyle=`rgba(255,255,255,${.025+rand()*.09})`;ctx.fillRect(i,0,1+rand()*2,512);}
 }
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=4;textureCache.set(key,tex);return tex;
}
function material(bead){
 const metal=bead.finish==='metal',glass=bead.finish==='glass',pearl=bead.finish==='pearl'||bead.type==='pearl',resin=bead.finish==='resin';
 return new THREE.MeshPhysicalMaterial({
  color:'#ffffff',map:makeTexture(bead),bumpMap:makeTexture(bead),bumpScale:pearl?.012:glass?.008:metal?.006:resin?.022:.035,
  roughness:pearl?.19:metal?.24:glass?.12:resin?.23:.31,
  metalness:metal?.82:.015,clearcoat:1,clearcoatRoughness:pearl?.09:glass?.055:.14,
  iridescence:pearl?.72:glass?.42:0,iridescenceIOR:1.38,iridescenceThicknessRange:[280,620],
  transmission:glass?.34:0,thickness:glass?.9:0,
  transparent:glass,opacity:glass?.94:1,depthWrite:!glass
 });
}
function beadGeometry(type){
 if(type==='crystal')return new THREE.IcosahedronGeometry(.34,1);
 if(type==='oval'){const g=new THREE.SphereGeometry(.31,40,28);g.scale(1.18,.82,1);return g;}
 if(type==='barrel')return new THREE.CylinderGeometry(.28,.28,.42,32,1);
 if(type==='disc')return new THREE.CylinderGeometry(.34,.34,.17,40,1);
 if(type==='cube')return new THREE.BoxGeometry(.48,.48,.48,2,2,2);
 if(type==='spacer'){
  // Washer spacer: lubang tetap searah senar, dan profil torus dibuat simetris
  // agar yang terlihat dari kamera hanya sisi/ketebalannya, bukan muka yang berputar.
  return new THREE.TorusGeometry(.25,.065,12,48);
 }
 if(type==='barrel')return new THREE.CylinderGeometry(.27,.27,.42,32,1);
 if(type==='disc')return new THREE.CylinderGeometry(.34,.34,.18,40);
 // Round beads are full smooth spheres (no visible side profile or oversized bore).
 // The cord is rendered behind the spheres and appears only in the gaps.
 return new THREE.SphereGeometry(.34,56,40);
}
function shapeGeometry(type){
 if(type==='barrel'){
  // Bentuk barel tetap dipertahankan; sumbu lubangnya diarahkan searah senar.
  const g=new THREE.CylinderGeometry(.27,.27,.42,32,1);
  g.rotateX(Math.PI/2);
  return g;
 }
 if(type==='spacer'){
  const torus=new THREE.TorusGeometry(.22,.105,16,40);
  // Default torus bore axis is local Z; the group rotates it onto the cord tangent.
  return torus;
 }
 if(type==='crystal'){
  // Faceted lathe profile with a real central tunnel instead of a solid gemstone.
  const profile=[new THREE.Vector2(.085,-.25),new THREE.Vector2(.23,-.25),new THREE.Vector2(.34,-.08),new THREE.Vector2(.30,.12),new THREE.Vector2(.085,.25)];
  return new THREE.LatheGeometry(profile,8);
 }
 if(type==='cube'||['heart','star','flower'].includes(type)){
  const s=new THREE.Shape();
  if(type==='cube'){
   s.moveTo(-.22,-.22);s.lineTo(.22,-.22);s.lineTo(.22,.22);s.lineTo(-.22,.22);s.closePath();
  }else if(type==='heart'){
   s.moveTo(0,-.22);s.bezierCurveTo(-.65,.18,-.48,.65,0,.35);s.bezierCurveTo(.48,.65,.65,.18,0,-.22);s.closePath();
  }else if(type==='star'){
   for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.16:.36,x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y);}s.closePath();
  }else{
   for(let i=0;i<20;i++){const a=i*Math.PI/10,r=i%2?.19:.34,x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y);}s.closePath();
  }
  // A true through-hole keeps the nylon string visible at the center of shaped beads.
  const bore=new THREE.Path();bore.absellipse(0,0,.082,.082,0,Math.PI*2,true,0);s.holes.push(bore);
  return new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.025,bevelThickness:.025,curveSegments:24});
 }
 return new THREE.SphereGeometry(type==='pearl'?.34:.31,32,24);
}
function beadRoll(b){
 // Set once per bead, then keep the angle through redraw, drag, undo, and save/load.
 if(!Number.isFinite(b.roll))b.roll=Math.random()*Math.PI*2;
 return b.roll;
}
function makeMesh(b,i){
 // Samakan orientasi view spacer, tetapi pertahankan bentuk masing-masing.
 const isSpacerAccessory=/spacer/i.test(b.family||'')||b.type==='spacer';
 const isDiscSpacer=b.type==='disc'&&isSpacerAccessory;
 const geometryType=isDiscSpacer?'spacer':b.type;
 const special=['cube','heart','star','flower','crystal'].includes(b.type)||isSpacerAccessory;
 const g=new THREE.Group();
 if(b.imageData){
  // Gambar impor ditampilkan sebagai bidang 2D dengan alpha PNG, bukan dibungkus bola.
  const tex=makeTexture(b);
  const imageMaterial=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.015,side:THREE.DoubleSide,depthWrite:false,toneMapped:false});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.72,.72),imageMaterial);
  m.position.z=.12;g.add(m);
 }else{
  const m=new THREE.Mesh(special?shapeGeometry(geometryType):beadGeometry(b.type),material(b));
  m.castShadow=true;m.receiveShadow=true;g.add(m);
 }
 if(b.type==='pearl'||b.finish==='pearl'){const glint=new THREE.Mesh(new THREE.SphereGeometry(.045,12,12),new THREE.MeshBasicMaterial({color:'#fff'}));glint.position.set(-.12,.16,.25);g.add(glint);}
 g.position.set(b.x??0,b.y??0,b.z??0);
 const beadScale=b.scale??1;g.scale.setScalar(beadScale);
 // Aim each real bore along the bracelet tangent so the nylon cord passes through its center.
 const tangent=new THREE.Vector3(-(b.y??0),b.x??1,0).normalize();
 if(['cube','heart','star','flower','spacer','barrel','disc','oval'].includes(b.type)){
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),tangent);
 }else if(b.type==='round'||b.type==='pearl'||b.type==='crystal'){
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),tangent);
 }
 // Arah lubang/poros aksesori dikunci pada sumbu senar; tidak ada rotasi acak saat render.
 g.userData.index=i;g.userData.beadRef=b;
 if(i===selectedIndex){const ring=new THREE.Mesh(new THREE.TorusGeometry(.43,.025,8,32),new THREE.MeshBasicMaterial({color:'#df78a7'}));g.add(ring);}
 return g;
}
function scaleForCount(n){return 1;}
// Senar otomatis membesar mengikuti total diameter manik agar tidak saling bertumpuk.
function beadDiameter(b){return .68*(b.scale||1);}
function layoutBeads(anchorIndex=0,anchorAngle=-Math.PI/2){
 const n=beads.length;if(!n)return;
 // Jarak pusat dihitung dari ukuran dua benda yang berdampingan,
 // bukan memakai ukuran benda terbesar untuk seluruh gelang.
 const steps=beads.map((b,i)=>(beadDiameter(b)+beadDiameter(beads[(i+1)%n]))*.46);
 const circumference=steps.reduce((sum,v)=>sum+v,0);
 braceletRadius=Math.max(.2,circumference/(Math.PI*2));
 let offset=0;
 for(let k=0;k<n;k++){
  const i=(anchorIndex+k)%n,a=anchorAngle+offset/braceletRadius;
  beads[i].x=Math.cos(a)*braceletRadius;beads[i].y=Math.sin(a)*braceletRadius;beads[i].z=0;
  offset+=steps[i];
 }
}
function fitBraceletRadius(){
 const n=beads.length;
 if(!n){braceletRadius=baseBraceletRadius;return;}
 const anchorIndex=selectedIndex>=0&&selectedIndex<n?selectedIndex:0;
 const anchor=beads[anchorIndex];
 const anchorAngle=Math.atan2(anchor.y??-1,anchor.x??0);
 layoutBeads(anchorIndex,anchorAngle);
 const viewDistance=Math.max(3.8,braceletRadius*3.7);
 camera.position.set(0,0,viewDistance);camera.lookAt(0,0,0);
}
function isRoundBead(b){return ['round','pearl'].includes(b.type);}
function updateBeadScales(){beads.forEach(b=>{b.sizeMm=Number(b.sizeMm)||8;b.scale=b.sizeMm/8;});}
function renderBeads(){
 updateBeadScales();fitBraceletRadius();
 drawCord();
 while(group.children.length){const o=group.children.pop();o.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material){if(Array.isArray(n.material))n.material.forEach(m=>m.dispose());else n.material.dispose();}});}
 beads.forEach((b,i)=>group.add(makeMesh(b,i)));
 $('countLabel').textContent=beads.length; $('totalPrice').textContent='Rp '+(beads.length*(+$('price').value||0)).toLocaleString('id-ID');
}
function resize(){const w=$('stage').clientWidth,h=$('stage').clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
new ResizeObserver(resize).observe($('stage')); resize();
function animate(){requestAnimationFrame(animate);
 const now=performance.now();
 // Ease bead motion toward its drag target so touch movement feels fluid rather than jumpy.
 group.children.forEach(obj=>{
  const enter=obj.userData.enterAnimation;
  if(enter){
   const raw=Math.min(1,(now-enter.start)/enter.duration);
   const t=1-Math.pow(1-raw,3); // ease-out cubic
   obj.position.set(
    enter.from.x+(enter.to.x-enter.from.x)*t,
    enter.from.y+(enter.to.y-enter.from.y)*t,
    enter.from.z+(enter.to.z-enter.from.z)*t+Math.sin(raw*Math.PI)*.34
   );
   const scale=.22+.78*(1-Math.pow(1-raw,2));
   obj.scale.setScalar(scale);
   if(raw>=1){obj.position.copy(enter.to);obj.scale.setScalar(enter.finalScale);obj.userData.enterAnimation=null;}
  }
  const target=obj.userData.dragTarget;
  if(target){obj.position.lerp(target.position,.18);obj.quaternion.slerp(target.quaternion,.18);if(obj.position.distanceTo(target.position)<.0008){obj.position.copy(target.position);obj.quaternion.copy(target.quaternion);obj.userData.dragTarget=null;}}
 });
 renderer.render(scene,camera);} animate(); $('loading').style.display='none';
function placeOnBracelet(n){const scale=selectedRoundSize/8;return Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2-Math.PI/2;return {id:`basic-${i%palette.length}`,family:'Basic Pearl',finish:'pearl',type:'pearl',color:palette[i%palette.length],sizeMm:selectedRoundSize,scale,x:Math.cos(a)*braceletRadius,y:Math.sin(a)*braceletRadius,z:0};});}
drawCord(); beads=placeOnBracelet(24); renderBeads();
// Katalog memakai mesh, material, tekstur, dan bentuk yang sama persis dengan live view.
const catalogPreviewCache=new Map();
let catalogPreviewRenderer=null;
const catalogPreviewScene=new THREE.Scene();
catalogPreviewScene.background=new THREE.Color('#ffffff');
catalogPreviewScene.environment=scene.environment;
catalogPreviewScene.add(new THREE.HemisphereLight(0xffffff,0xd9b6c8,2.2));
const catalogPreviewKey=new THREE.DirectionalLight(0xffffff,2.5);catalogPreviewKey.position.set(3,4,5);catalogPreviewScene.add(catalogPreviewKey);
const catalogPreviewCamera=new THREE.PerspectiveCamera(34,1,.1,20);catalogPreviewCamera.position.set(0,0,2.8);
function catalogPreview(b){
 const key=[b.id,b.type,b.color,b.finish,b.family].join('|');
 if(catalogPreviewCache.has(key))return catalogPreviewCache.get(key);
 try{
  if(!catalogPreviewRenderer)catalogPreviewRenderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});
  catalogPreviewRenderer.setSize(88,88,false);catalogPreviewRenderer.setPixelRatio(1);
  catalogPreviewRenderer.outputColorSpace=THREE.SRGBColorSpace;catalogPreviewRenderer.toneMapping=THREE.ACESFilmicToneMapping;catalogPreviewRenderer.toneMappingExposure=1.12;
  const mesh=makeMesh({...b,x:0,y:0,z:0,scale:1},-1);
  catalogPreviewScene.add(mesh);catalogPreviewRenderer.render(catalogPreviewScene,catalogPreviewCamera);
  const url=catalogPreviewRenderer.domElement.toDataURL('image/png');
  catalogPreviewScene.remove(mesh);mesh.traverse(o=>{if(o.geometry)o.geometry.dispose();});
  catalogPreviewCache.set(key,url);return url;
 }catch(err){return '';}
}
function beadCardMarkup(b){
 const size=Number(b.sizeMm)||8;
 return '<div class="bead-card" data-bead-id="'+b.id+'"><button class="bead-card-add" data-add-bead type="button"><img class="bead-catalog-preview" src="'+catalogPreview(b)+'" alt="'+b.family+'"><b>'+b.family+'</b><small>'+(b.selnovi?'By SELNOVI · ':'')+(b.price||'')+'</small></button><label class="bead-size-label">Ukuran <select class="bead-size-select" data-size-mm aria-label="Ukuran '+b.family+'" onpointerdown="event.stopPropagation()">'+[4,5,6,7,8,9,10,11,12].map(mm=>'<option value="'+mm+'" '+(mm===size?'selected':'')+'>'+mm+' mm</option>').join('')+'</select></label></div>';
}
function renderLibrary(){
 const host=$('beadLibrary');if(!host)return;const q=($('beadSearch')?.value||'').toLowerCase(),f=$('beadFilter')?.value||'all';
 host.innerHTML=beadCatalog.filter(b=>!b.selnovi&&(f==='all'||b.category===f)&&(!q||(b.name+' '+b.family+' '+b.finish).toLowerCase().includes(q))).map(beadCardMarkup).join('');
}
function renderSelnoviLibrary(){
 const host=$('selnoviLibrary');if(!host)return;const q=($('selnoviSearch')?.value||'').toLowerCase();
 host.innerHTML=selnoviCatalog.filter(b=>(b.name+' '+b.family).toLowerCase().includes(q)).map(beadCardMarkup).join('');
}
renderLibrary();renderSelnoviLibrary();
$('beadSearch')?.addEventListener('input',renderLibrary);$('beadFilter')?.addEventListener('change',renderLibrary);$('selnoviSearch')?.addEventListener('input',renderSelnoviLibrary);
document.querySelectorAll('[data-catalog-tab]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-catalog-tab]').forEach(x=>x.classList.toggle('active',x===btn));$('hayloCatalogPanel').hidden=btn.dataset.catalogTab!=='haylo';$('selnoviCatalogPanel').hidden=btn.dataset.catalogTab!=='selnovi';}));
function renderImportedBeadLibrary(){
 const host=$('importedBeadLibrary');if(!host)return;
 $('importBeadStatus').textContent=importedBeadImages.length?importedBeadImages.length+' gambar siap dipilih':'Belum ada gambar';
 if(!importedBeadImages.length){host.innerHTML='<p class="muted">Gambar manik yang kamu impor akan muncul di sini.</p>';return;}
 host.innerHTML=importedBeadImages.map((b,i)=>`<button class="imported-bead-card" type="button" data-imported-bead-id="${i}"><img src="${b.imageData}" alt="Manik impor ${i+1}"><b>${b.name}</b><small>Ketuk untuk tambah</small><span class="remove-imported" data-remove-imported="${i}" aria-label="Hapus">×</span></button>`).join('');
}
try{importedBeadImages=JSON.parse(localStorage.getItem('hayloImportedBeads')||'[]');}catch{importedBeadImages=[];}
renderImportedBeadLibrary();
$('beadImageLibraryInput')?.addEventListener('change',e=>{
 const files=Array.from(e.target.files||[]).filter(f=>f.type.startsWith('image/'));
 if(!files.length)return;
 let done=0;
 files.forEach(file=>{
  const reader=new FileReader();
  reader.onload=()=>{
   const img=new Image();
   img.onload=()=>{
    // Simpan PNG dengan alpha asli; jangan beri latar putih atau paksa menjadi lingkaran.
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');canvas.width=256;canvas.height=256;
    const ratio=Math.min(256/img.width,256/img.height),w=img.width*ratio,h=img.height*ratio;
    ctx.clearRect(0,0,256,256);ctx.drawImage(img,(256-w)/2,(256-h)/2,w,h);
    importedBeadImages.push({name:file.name.replace(/\\.[^.]+$/,'').slice(0,28)||'Manik '+(importedBeadImages.length+1),imageData:canvas.toDataURL('image/png')});
    done++;if(done===files.length){try{localStorage.setItem('hayloImportedBeads',JSON.stringify(importedBeadImages));}catch(err){$('importBeadStatus').textContent='Penyimpanan penuh. Kurangi jumlah gambar.';}renderImportedBeadLibrary();}
   };
   img.onerror=()=>{done++;if(done===files.length)renderImportedBeadLibrary();};img.src=reader.result;
  };
  reader.readAsDataURL(file);
 });
 e.target.value='';
});
$('importedBeadLibrary')?.addEventListener('click',e=>{
 const remove=e.target.closest('[data-remove-imported]');
 if(remove){const i=Number(remove.dataset.removeImported);importedBeadImages.splice(i,1);try{localStorage.setItem('hayloImportedBeads',JSON.stringify(importedBeadImages));}catch{}renderImportedBeadLibrary();}
});

function presetForCard(card){
 const preset=beadCatalog.find(b=>b.id===Number(card?.dataset.beadId));if(!preset)return null;
 const shape=preset.type||'round';
 const sizeMm=Number(card.querySelector('[data-size-mm]')?.value)||8;
 return {...preset,type:shape,sizeMm,scale:sizeMm/8};
}
function addPresetToBracelet(preset,angle,sourceCard){
 if(!preset)return;
 // Catat titik asal kartu katalog agar manik dapat terbang masuk ke live view.
 let entryStart=null;
 if(sourceCard){
  const cardRect=sourceCard.getBoundingClientRect(),canvasRect=renderer.domElement.getBoundingClientRect();
  const sx=cardRect.left+cardRect.width/2,sy=cardRect.top+cardRect.height/2;
  pointer.set((sx-canvasRect.left)/canvasRect.width*2-1,-((sy-canvasRect.top)/canvasRect.height)*2+1);
  raycaster.setFromCamera(pointer,camera);
  entryStart=raycaster.ray.intersectPlane(dragPlane,new THREE.Vector3());
 }
 snapshot();
 const a=Number.isFinite(angle)?angle:(-Math.PI/2+beads.length*.42);
 const sizeMm=Number(preset.sizeMm)||8;
 const spot={x:Math.cos(a)*braceletRadius,y:Math.sin(a)*braceletRadius,z:0,scale:sizeMm/8,sizeMm};
 const added={...preset,...spot};
 beads.push(added);
 selectedIndex=beads.length-1;fitBraceletRadius();
 reflowBracelet(selectedIndex,a);
 renderBeads();
 if(entryStart){
  const obj=group.children.find(o=>o.userData.beadRef===added);
  if(obj){
   const target=obj.position.clone();
   obj.position.copy(entryStart);
   obj.position.z=.55;
   obj.scale.setScalar(.22);
   obj.userData.enterAnimation={from:entryStart.clone(),to:target,start:performance.now(),duration:460,finalScale:added.scale||1};
  }
 }
}
function importedPreset(card){
 const b=importedBeadImages[Number(card?.dataset.importedBeadId)];if(!b)return null;
 return {id:'imported-'+Number(card.dataset.importedBeadId),family:'Imported Image',finish:'image',type:'image',color:'#ffffff',name:b.name,imageData:b.imageData};
}
document.querySelectorAll('#beadLibrary, #selnoviLibrary, #importedBeadLibrary').forEach(host=>host.addEventListener('pointerdown',e=>{
 if(e.target.closest('[data-remove-imported]')||e.target.closest('[data-size-mm]'))return;
 const imported=e.target.closest('[data-imported-bead-id]');
 const card=e.target.closest('[data-bead-id]');
 if(card&&!e.target.closest('[data-add-bead]'))return;
 const preset=imported?importedPreset(imported):presetForCard(card);
 if(!preset)return;
 dragTemplate=preset.type;window.dragBeadPreset=preset;dragCard=card||imported;
 dragCard.classList.add('dragging');dragMoved=false;dragPointerId=e.pointerId;dragStart={x:e.clientX,y:e.clientY}; // Jangan capture pointer pada kartu agar browser tetap bisa scroll vertikal.
}));

function restore(json){beads=JSON.parse(json);selectedIndex=-1;renderBeads();}
function screenRay(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);raycaster.setFromCamera(pointer,camera);}
function pointOnWorkPlane(e){screenRay(e);const p=new THREE.Vector3();return raycaster.ray.intersectPlane(dragPlane,p)?p:null;}
// Keep every newly placed or moved bead exactly on the bracelet's circular string path.
function angleDistance(a,b){return Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));}
function reflowBracelet(movingIndex,wantedAngle){
 const n=beads.length;if(!n||!beads[movingIndex])return;
 const moving=beads[movingIndex];
 moving.x=Math.cos(wantedAngle)*braceletRadius;
 moving.y=Math.sin(wantedAngle)*braceletRadius;moving.z=0;
 beads.sort((a,b)=>Math.atan2(a.y,a.x)-Math.atan2(b.y,b.x));
 // Kunci gelang pada sudut bead pertama setelah pengurutan.
 // Jangan jadikan bead yang sedang diseret sebagai poros, karena itu membuat
 // seluruh gelang tampak berputar mengikuti jari.
 const anchorAngle=Math.atan2(beads[0].y,beads[0].x);
 layoutBeads(0,anchorAngle);
 beads.forEach(b=>{
  const obj=group.children.find(o=>o.userData.beadRef===b);
  if(obj){
   const target=new THREE.Object3D();orientBeadObject(target,b);
   if(b===moving){
    // Manik yang sedang dipegang mengikuti jari secara langsung, tanpa easing tertinggal.
    obj.position.set(b.x,b.y,b.z);
    obj.quaternion.copy(target.quaternion);
    obj.userData.dragTarget=null;
   }else{
    obj.userData.dragTarget={position:new THREE.Vector3(b.x,b.y,b.z),quaternion:target.quaternion.clone()};
   }
  }
 });
 group.children.forEach(obj=>{const idx=beads.indexOf(obj.userData.beadRef);if(idx>=0)obj.userData.index=idx;});
 selectedIndex=beads.indexOf(moving);
}

function snapToBracelet(p,targetCount=beads.length+1){
 const a=Math.atan2(p.y,p.x),round=['round','pearl'].includes(selectedType),scale=round?selectedRoundSize/8:1;
 return {x:Math.cos(a)*braceletRadius,y:Math.sin(a)*braceletRadius,z:0,scale,...(round?{sizeMm:selectedRoundSize}:{})};
}
function orientBeadObject(obj,b){
 const tangent=new THREE.Vector3(-b.y,b.x,0).normalize();
 if(['cube','heart','star','flower','spacer','barrel','disc','oval'].includes(b.type))obj.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),tangent);
 else if(b.type==='round'||b.type==='pearl'||b.type==='crystal')obj.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),tangent);
 // Semua aksesori mempertahankan orientasi lubang yang sama saat drag dan reflow.
}
function hitBead(e){screenRay(e);const hits=raycaster.intersectObjects(group.children,true);if(!hits.length)return -1;let o=hits[0].object;while(o.parent&&o.parent!==group)o=o.parent;return Number.isInteger(o.userData.index)?o.userData.index:-1;}

// Drag a bead shape from the palette onto the canvas to create it.
$('types').innerHTML=types.map(([v,ico,n],i)=>`<button class="type ${i===0?'selected':''}" data-type="${v}" draggable="false"><i>${ico}</i><small>${n}</small></button>`).join('');
$('types').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-type]');if(!b)return;dragTemplate=b.dataset.type;window.dragBeadPreset=null;dragMoved=false;dragPointerId=e.pointerId;dragStart={x:e.clientX,y:e.clientY};try{b.setPointerCapture(e.pointerId);}catch{}selectedType=dragTemplate;document.querySelectorAll('.type').forEach(x=>x.classList.toggle('selected',x===b));});
window.addEventListener('pointermove',e=>{if(dragTemplate&&e.pointerId===dragPointerId&&dragStart){const dx=e.clientX-dragStart.x,dy=e.clientY-dragStart.y;if(Math.hypot(dx,dy)>8)dragMoved=true;}});
function finishPaletteDrag(e){
 if(!dragTemplate||e.pointerId!==dragPointerId)return;
 const stageRect=$('stage').getBoundingClientRect();
 const inside=e.type!=='pointercancel'&&e.clientX>=stageRect.left&&e.clientX<=stageRect.right&&e.clientY>=stageRect.top&&e.clientY<=stageRect.bottom;
 if(e.type==='pointerup'&&!dragMoved&&dragCard){
  // Tap adds the bead and animates it from its catalog card into the live bracelet.
  addPresetToBracelet(window.dragBeadPreset,undefined,dragCard);
 }else if(inside&&dragMoved){
  const p=pointOnWorkPlane(e);
  if(p){const preset=window.dragBeadPreset,spot=snapToBracelet(p,beads.length+1);snapshot();beads.push({...preset,type:preset?.type||dragTemplate,color:preset?.color||selectedColor,...spot});selectedIndex=beads.length-1;fitBraceletRadius();reflowBracelet(selectedIndex,Math.atan2(p.y,p.x));renderBeads();}
 }
 document.querySelectorAll('.bead-card.dragging').forEach(x=>x.classList.remove('dragging'));
 window.dragBeadPreset=null;dragTemplate=null;dragMoved=false;dragPointerId=null;dragStart=null;dragCard=null;
}
window.addEventListener('pointerup',finishPaletteDrag);
window.addEventListener('pointercancel',finishPaletteDrag);

// Drag existing beads: use pointer capture on the canvas and listen on window
// so touch/mouse movement continues even when the pointer leaves the bead itself.
renderer.domElement.addEventListener('pointerdown',e=>{
 if(dragTemplate || !beads.length)return;
 // Gunakan posisi visual terdekat sebagai hit-test utama. Pada layar sentuh,
 // raycast sering memilih sisi/bagian dalam mesh sehingga drag gagal dimulai.
 const rect=renderer.domElement.getBoundingClientRect();
 let nearest=Infinity,i=-1;
 group.children.forEach((obj,index)=>{
  const v=obj.position.clone().project(camera);
  const sx=rect.left+(v.x+1)*rect.width/2;
  const sy=rect.top+(1-v.y)*rect.height/2;
  const d=Math.hypot(e.clientX-sx,e.clientY-sy);
  const hitRadius=Math.max(30,Math.min(64,34*(obj.scale.x||1)));
  if(d<=hitRadius&&d<nearest){nearest=d;i=index;}
 });
 if(i<0)return;
 const p=pointOnWorkPlane(e); if(!p)return;
 selectedIndex=i; selectedType=beads[i].type; selectedColor=beads[i].color;
 dragState={index:i,bead:beads[i],offsetX:beads[i].x-p.x,offsetY:beads[i].y-p.y,pointerId:e.pointerId,moved:false};
 renderer.domElement.style.cursor='grabbing';
 try{renderer.domElement.setPointerCapture(e.pointerId);}catch{}
 e.preventDefault();
});
window.addEventListener('pointermove',e=>{
 if(!dragState||e.pointerId!==dragState.pointerId)return;
 const p=pointOnWorkPlane(e); if(!p)return;
 const currentIndex=beads.indexOf(dragState.bead);if(currentIndex<0)return;
 if(!dragState.moved){snapshot();dragState.moved=true;}
 reflowBracelet(currentIndex,Math.atan2(p.y+dragState.offsetY,p.x+dragState.offsetX));
 const trash=$('trashDrop');if(trash){const r=trash.getBoundingClientRect();trash.classList.toggle('ready',e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom);}
});
function finishBeadDrag(e){
 if(!dragState||e.pointerId!==dragState.pointerId)return;
 const movedBead=dragState.bead;
 const trash=$('trashDrop');let remove=false;
 if(trash){const r=trash.getBoundingClientRect();remove=e.type==='pointerup'&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;trash.classList.remove('ready');}
 if(remove){const idx=beads.indexOf(movedBead);if(idx>=0)beads.splice(idx,1);selectedIndex=-1;}
 else selectedIndex=beads.indexOf(movedBead);
 dragState=null;renderer.domElement.style.cursor='grab';renderBeads();
}
window.addEventListener('pointerup',finishBeadDrag);
window.addEventListener('pointercancel',finishBeadDrag);

$('swatches').innerHTML=palette.map(c=>`<button class="swatch" data-color="${c}" style="background:${c}"></button>`).join('');
$('swatches').addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(!b)return;selectedColor=b.dataset.color;document.querySelectorAll('.swatch').forEach(x=>x.classList.toggle('selected',x===b));});
$('applyColor').onclick=()=>{selectedColor=$('customColor').value;if(selectedIndex>=0){snapshot();beads[selectedIndex].color=selectedColor;delete beads[selectedIndex].imageData;renderBeads();}};
$('size').oninput=e=>{$('sizeLabel').textContent=e.target.value+' cm';const oldRadius=braceletRadius;baseBraceletRadius=2.55*(+e.target.value/17);braceletRadius=baseBraceletRadius;beads.forEach(b=>{const a=Math.atan2(b.y,b.x);b.x=Math.cos(a)*braceletRadius;b.y=Math.sin(a)*braceletRadius;});drawCord();renderBeads();};
$('count').oninput=e=>$('countLabel').textContent=e.target.value;
$('arrangeBtn').onclick=()=>{snapshot();const n=+$('count').value;beads=placeOnBracelet(n);selectedIndex=-1;renderBeads();};
$('clearBeadsBtn')?.addEventListener('click',()=>{if(!beads.length)return;if(!confirm('Hapus semua manik dari gelang?'))return;snapshot();beads=[];selectedIndex=-1;renderBeads();});
$('price').oninput=renderBeads;

$('undoBtn').onclick=()=>{if(!undoStack.length)return;redoStack.push(JSON.stringify(beads));restore(undoStack.pop());};
$('redoBtn').onclick=()=>{if(!redoStack.length)return;undoStack.push(JSON.stringify(beads));restore(redoStack.pop());};
$('saveBtn').onclick=()=>{try{localStorage.setItem('beadcraft4',JSON.stringify({beads,size:$('size').value,count:$('count').value}));$('saveBtn').textContent='Tersimpan ✓';}catch(err){$('saveBtn').textContent='Penyimpanan penuh';}setTimeout(()=>$('saveBtn').textContent='Simpan',1800);};
$('loadBtn').onclick=()=>{const d=localStorage.getItem('beadcraft4');if(d){const x=JSON.parse(d);beads=x.beads;$('size').value=x.size;$('sizeLabel').textContent=x.size+' cm';$('count').value=x.count;$('countLabel').textContent=x.count;baseBraceletRadius=2.55*(+x.size/17);braceletRadius=baseBraceletRadius;beads.forEach(b=>{const a=Math.atan2(b.y,b.x);b.x=Math.cos(a)*braceletRadius;b.y=Math.sin(a)*braceletRadius;});drawCord();selectedIndex=-1;renderBeads();}};
$('pngBtn').onclick=()=>{renderer.render(scene,camera);const a=document.createElement('a');a.download='beadcraft4-design.png';a.href=renderer.domElement.toDataURL('image/png');a.click();};
$('zoomIn').onclick=()=>{camera.position.z=Math.max(7,camera.position.z*.88);};
$('zoomOut').onclick=()=>{camera.position.z=Math.min(15,camera.position.z/0.88);};
$('resetView').onclick=()=>{camera.position.set(0,0,10.5);camera.lookAt(0,0,0);};
$('beadTextureInput')?.addEventListener('change',e=>{const file=e.target.files?.[0];if(!file)return;if(selectedIndex<0){$('beadTextureInput').value='';return;}const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=256;c.height=256;ctx.drawImage(img,0,0,256,256);snapshot();beads[selectedIndex].imageData=c.toDataURL('image/jpeg',.76);renderBeads();$('beadTextureInput').value='';};img.src=reader.result;};reader.readAsDataURL(file);});
function getImageCellColor(pixels,canvasWidth,x0,y0,x1,y1){
 const w=x1-x0,h=y1-y0,samples=18,rs=[],gs=[],bs=[];
 for(let sy=0;sy<samples;sy++)for(let sx=0;sx<samples;sx++){
  const x=Math.min(x1-1,Math.floor(x0+(sx+.5)*w/samples));
  const y=Math.min(y1-1,Math.floor(y0+(sy+.5)*h/samples));
  const p=(y*canvasWidth+x)*4;
  rs.push(pixels[p]);gs.push(pixels[p+1]);bs.push(pixels[p+2]);
 }
 const median=a=>{a.sort((u,v)=>u-v);return a[Math.floor(a.length/2)];};
 return [median(rs),median(gs),median(bs)];
}
function imageToBeadColors(img,count){
 // Gunakan seluruh gambar, bukan hanya satu baris piksel di tengah.
 // Gambar dipotong proporsional ke kisi yang jumlah selnya sama dengan jumlah manik.
 const cols=Math.ceil(Math.sqrt(count*(img.width/img.height)));
 const rows=Math.ceil(count/cols),aspect=cols/rows;
 let sx=0,sy=0,sw=img.width,sh=img.height;
 if(sw/sh>aspect){sw=sh*aspect;sx=(img.width-sw)/2;}
 else{sh=sw/aspect;sy=(img.height-sh)/2;}
 const cell=48,canvas=document.createElement('canvas');
 canvas.width=cols*cell;canvas.height=rows*cell;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,sx,sy,sw,sh,0,0,canvas.width,canvas.height);
 const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
 const colors=[];
 for(let i=0;i<count;i++){
  const row=Math.floor(i/cols),col=i%cols;
  const [r,g,b]=getImageCellColor(pixels,canvas.width,col*cell,row*cell,(col+1)*cell,(row+1)*cell);
  colors.push('#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''));
 }
 return colors;
}
$('imageInput').onchange=e=>{
 const file=e.target.files?.[0];if(!file)return;
 const imageUrl=URL.createObjectURL(file),img=new Image();
 img.onload=()=>{
  try{
   const n=Math.max(8,Math.min(64,+$('count').value||24));
   const colors=imageToBeadColors(img,n);
   snapshot();
   beads=placeOnBracelet(n).map((b,i)=>({...b,id:'image-pattern-'+i,color:colors[i],finish:'pearl',family:'Imported Pattern'}));
   selectedIndex=-1;renderBeads();
  }catch(err){alert('Gambar tidak bisa diolah. Coba gunakan gambar lain.');}
  finally{URL.revokeObjectURL(imageUrl);e.target.value='';}
 };
 img.onerror=()=>{URL.revokeObjectURL(imageUrl);e.target.value='';alert('File gambar tidak dapat dibuka.');};
 img.src=imageUrl;
};
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).classList.add('active');});

// Customer-mode bridge. Keeps the existing Three.js editor as the single source of truth.
window.HayloDesigner = {
  getState() {
    return {
      beads: JSON.parse(JSON.stringify(beads)),
      size: Number($('size')?.value || 17),
      count: Number($('count')?.value || beads.length || 24)
    };
  },
  loadState(state) {
    if (!state || !Array.isArray(state.beads)) throw new Error('Data desain tidak valid.');
    beads = JSON.parse(JSON.stringify(state.beads));
    const size = Math.min(23, Math.max(14, Number(state.size) || 17));
    if ($('size')) $('size').value = String(size);
    if ($('sizeLabel')) $('sizeLabel').textContent = size + ' cm';
    if ($('count')) $('count').value = String(state.count || beads.length || 24);
    if ($('countLabel')) $('countLabel').textContent = String(state.count || beads.length || 24);
    baseBraceletRadius = 2.55 * (size / 17);
    braceletRadius = baseBraceletRadius;
    beads.forEach(b => {
      const a = Math.atan2(b.y || 0, b.x || 0);
      b.x = Math.cos(a) * braceletRadius;
      b.y = Math.sin(a) * braceletRadius;
      b.z = 0;
    });
    selectedIndex = -1;
    drawCord();
    renderBeads();
  }
};
