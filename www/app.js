import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const $=id=>document.getElementById(id);
const palette=['#f4a9c8','#f7c9d9','#f6d98c','#b8dfd0','#b9d7f2','#cdb9e9','#ffffff','#e8a58c','#a9c6ad','#d9c0a7','#f2a4a4','#a9dfe1'];
const types=[['round','●','Bulat'],['pearl','◉','Mutiara'],['cube','▣','Kubus'],['heart','♥','Hati'],['star','★','Bintang'],['flower','✿','Bunga'],['spacer','⊙','Spacer'],['crystal','◇','Kristal']];
let selectedType='round',selectedColor=palette[0],selectedIndex=-1,beads=[],undoStack=[],redoStack=[];
const scene=new THREE.Scene();scene.background=new THREE.Color('#fbf1f6');
const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,5.7,9.2);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;$('stage').appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.minDistance=5;controls.maxDistance=16;controls.target.set(0,0,0);
scene.add(new THREE.HemisphereLight(0xffffff,0xd9b6c8,2));
const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(4,7,5);key.castShadow=true;scene.add(key);
const fill=new THREE.PointLight(0xffffff,70);fill.position.set(-5,2,-4);scene.add(fill);
const group=new THREE.Group();scene.add(group);
let braceletRadius=2.55;
function snapshot(){undoStack.push(JSON.stringify(beads));if(undoStack.length>40)undoStack.shift();redoStack=[]}
function material(color){return new THREE.MeshPhysicalMaterial({color,roughness:.22,metalness:.04,clearcoat:.8,clearcoatRoughness:.12})}
function shapeGeometry(type){
 if(type==='cube')return new THREE.BoxGeometry(.48,.48,.48,1,1,1);
 if(type==='spacer')return new THREE.TorusGeometry(.22,.12,12,24);
 if(type==='crystal')return new THREE.OctahedronGeometry(.32,0);
 if(type==='heart'||type==='star'||type==='flower'){
  const s=new THREE.Shape();
  if(type==='heart'){s.moveTo(0,-.22);s.bezierCurveTo(-.65,.18,-.48,.65,0,.35);s.bezierCurveTo(.48,.65,.65,.18,0,-.22)}
  else if(type==='star'){for(let i=0;i<10;i++){let a=Math.PI/2+i*Math.PI/5,r=i%2?.16:.36,x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y)}s.closePath()}
  else {for(let i=0;i<20;i++){let a=i*Math.PI/10,r=i%2?.19:.34,x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y)}s.closePath()}
  return new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.035});
 }
 return new THREE.SphereGeometry(type==='pearl'?.34:.31,32,24);
}
function makeMesh(b,i){
 const g=new THREE.Group(),geo=shapeGeometry(b.type),m=new THREE.Mesh(geo,material(b.color));m.castShadow=true;m.receiveShadow=true;g.add(m);
 if(b.type==='pearl'){const glint=new THREE.Mesh(new THREE.SphereGeometry(.055,12,12),new THREE.MeshBasicMaterial({color:'#ffffff'}));glint.position.set(-.12,.16,.25);g.add(glint)}
 const angle=(i/Math.max(beads.length,1))*Math.PI*2-Math.PI/2;
 g.position.set(Math.cos(angle)*braceletRadius,Math.sin(angle)*braceletRadius,0);
 g.lookAt(0,0,0);g.rotateX(Math.PI/2);g.userData.index=i;return g;
}
function renderBeads(){while(group.children.length)group.remove(group.children[0]);beads.forEach((b,i)=>{let m=makeMesh(b,i);if(i===selectedIndex){const ring=new THREE.Mesh(new THREE.TorusGeometry(.42,.025,8,32),new THREE.MeshBasicMaterial({color:'#e17ba8'}));ring.position.copy(m.position);group.add(ring)}group.add(m)});$('countLabel').textContent=beads.length;$('totalPrice').textContent='Rp '+(beads.length*(+$('price').value||0)).toLocaleString('id-ID')}
function resize(){const w=$('stage').clientWidth,h=$('stage').clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}new ResizeObserver(resize).observe($('stage'));resize();
function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera)}animate();$('loading').style.display='none';
function initial(){beads=Array.from({length:24},(_,i)=>({type:'round',color:palette[i%palette.length]}));renderBeads()}initial();
function add(type=selectedType){snapshot();beads.push({type,color:selectedColor});selectedIndex=beads.length-1;renderBeads()}
function restore(json){beads=JSON.parse(json);selectedIndex=-1;renderBeads()}
$('types').innerHTML=types.map(([v,ico,n],i)=>`<button class="type ${i===0?'selected':''}" data-type="${v}"><i>${ico}</i><small>${n}</small></button>`).join('');
$('types').addEventListener('click',e=>{let b=e.target.closest('[data-type]');if(!b)return;selectedType=b.dataset.type;document.querySelectorAll('.type').forEach(x=>x.classList.toggle('selected',x===b))});
$('swatches').innerHTML=palette.map(c=>`<button class="swatch" data-color="${c}" style="background:${c}"></button>`).join('');
$('swatches').addEventListener('click',e=>{let b=e.target.closest('[data-color]');if(!b)return;selectedColor=b.dataset.color;document.querySelectorAll('.swatch').forEach(x=>x.classList.toggle('selected',x===b))});
$('applyColor').onclick=()=>{$('customColor').value=selectedColor=$('customColor').value;if(selectedIndex>=0){snapshot();beads[selectedIndex].color=selectedColor;renderBeads()}};
$('addBtn').onclick=()=>add();$('removeBtn').onclick=()=>{if(selectedIndex<0)return;snapshot();beads.splice(selectedIndex,1);selectedIndex=-1;renderBeads()};
document.querySelectorAll('[data-charm]').forEach(b=>b.onclick=()=>add(b.dataset.charm));
$('size').oninput=e=>{$('sizeLabel').textContent=e.target.value+' cm';braceletRadius=2.55*(+e.target.value/17);renderBeads()};
$('count').oninput=e=>$('countLabel').textContent=e.target.value;
$('arrangeBtn').onclick=()=>{snapshot();let n=+$('count').value;beads=Array.from({length:n},(_,i)=>({type:beads[i%Math.max(beads.length,1)]?.type||'round',color:beads[i%Math.max(beads.length,1)]?.color||palette[i%palette.length]}));selectedIndex=-1;renderBeads()};
$('price').oninput=renderBeads;
$('undoBtn').onclick=()=>{if(!undoStack.length)return;redoStack.push(JSON.stringify(beads));restore(undoStack.pop())};
$('redoBtn').onclick=()=>{if(!redoStack.length)return;undoStack.push(JSON.stringify(beads));restore(redoStack.pop())};
$('saveBtn').onclick=()=>{localStorage.setItem('beadcraft4',JSON.stringify({beads,size:$('size').value,count:$('count').value}));$('saveBtn').textContent='Tersimpan ✓';setTimeout(()=>$('saveBtn').textContent='Simpan',1300)};
$('loadBtn').onclick=()=>{let d=localStorage.getItem('beadcraft4');if(d){let x=JSON.parse(d);beads=x.beads;$('size').value=x.size;$('count').value=x.count;braceletRadius=2.55*(+x.size/17);renderBeads()}};
$('pngBtn').onclick=()=>{renderer.render(scene,camera);let a=document.createElement('a');a.download='beadcraft4-design.png';a.href=renderer.domElement.toDataURL('image/png');a.click()};
$('resetView').onclick=()=>{camera.position.set(0,5.7,9.2);controls.target.set(0,0,0);controls.update()};
$('imageInput').onchange=async e=>{let f=e.target.files[0];if(!f)return;let img=new Image();img.onload=()=>{let c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=64;c.height=64;ctx.drawImage(img,0,0,64,64);let data=ctx.getImageData(0,0,64,64).data;let n=+$('count').value,colors=[];for(let i=0;i<n;i++){let x=Math.floor((i/n)*63),y=32,p=(y*64+x)*4;colors.push('#'+[data[p],data[p+1],data[p+2]].map(v=>v.toString(16).padStart(2,'0')).join(''))}snapshot();beads=colors.map(color=>({type:'round',color}));renderBeads();URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(f)};
renderer.domElement.addEventListener('pointerdown',e=>{const rect=renderer.domElement.getBoundingClientRect(),mouse=new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-((e.clientY-rect.top)/rect.height)*2+1),ray=new THREE.Raycaster();ray.setFromCamera(mouse,camera);let hits=ray.intersectObjects(group.children,true);if(hits.length){let obj=hits[0].object;while(obj.parent&&obj.parent!==group)obj=obj.parent;if(obj.userData.index!==undefined){selectedIndex=obj.userData.index;selectedType=beads[selectedIndex].type;selectedColor=beads[selectedIndex].color;renderBeads()}}});
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).classList.add('active')});
