const canvas=document.getElementById('bracelet'),ctx=canvas.getContext('2d');
const materials=[
{id:'pink',name:'Pink Pearl',group:'pearl',color:'#e6a8bb',price:1800,size:8,kind:'sphere'},
{id:'white',name:'Ivory Pearl',group:'pearl',color:'#f1e9df',price:1800,size:8,kind:'sphere'},
{id:'blackpearl',name:'Black Pearl',group:'pearl',color:'#55505d',price:2200,size:8,kind:'sphere'},
{id:'rose',name:'Rose Quartz',group:'gem',color:'#d995a7',price:2500,size:8,kind:'gem'},
{id:'amethyst',name:'Amethyst',group:'gem',color:'#9d82bc',price:2800,size:8,kind:'gem'},
{id:'aqua',name:'Aquamarine',group:'gem',color:'#83c4ce',price:2600,size:8,kind:'gem'},
{id:'jade',name:'Jade Green',group:'gem',color:'#83aa91',price:2400,size:8,kind:'gem'},
{id:'clear',name:'Clear Crystal',group:'glass',color:'#dce8ed',price:1400,size:8,kind:'crystal'},
{id:'amber',name:'Honey Glass',group:'glass',color:'#d9a45f',price:1300,size:8,kind:'glass'},
{id:'blueglass',name:'Ocean Glass',group:'glass',color:'#6f9fbd',price:1300,size:8,kind:'glass'},
{id:'gold',name:'Gold Spacer',group:'spacer',color:'#c8a45d',price:900,size:4,kind:'metal'},
{id:'silver',name:'Silver Spacer',group:'spacer',color:'#b9bec8',price:900,size:4,kind:'metal'},
{id:'heart',name:'Heart Charm',group:'charm',color:'#d8a4b6',price:6500,size:11,kind:'heart'},
{id:'star',name:'Star Charm',group:'charm',color:'#d4b66f',price:5500,size:10,kind:'star'},
{id:'flower',name:'Flower Charm',group:'charm',color:'#c69ab8',price:6000,size:10,kind:'flower'}
];
let beads=[],selected='pink',selectedBead=-1,zoom=1,rotation=0,wrist=16,beadScale=8,history=[],future=[],dragging=false,lastX=0,changed=false;
const $=id=>document.getElementById(id);
function material(id){return materials.find(m=>m.id===id)||materials[0]}
function snapshot(){history.push(JSON.stringify({beads,rotation,wrist,beadScale}));if(history.length>40)history.shift();future=[];updateUndo()}
function restore(s){const d=JSON.parse(s);beads=d.beads;rotation=d.rotation;wrist=d.wrist;beadScale=d.beadScale;$('rotation').value=rotation;$('rotationValue').textContent=rotation;$('wristSize').value=wrist;$('wristValue').textContent=Number(wrist).toFixed(1);$('beadScale').value=beadScale;$('beadScaleValue').textContent=beadScale;selectedBead=-1;draw();updateUndo()}
function updateUndo(){$('undoBtn').disabled=!history.length;$('redoBtn').disabled=!future.length;$('undoBtn').style.opacity=history.length?1:.45;$('redoBtn').style.opacity=future.length?1:.45}
function markChanged(){changed=true;$('savedState').textContent='Ada perubahan';}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),1900)}
function fitCanvas(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
function hexShade(hex,amount){let n=parseInt(hex.slice(1),16),r=Math.max(0,Math.min(255,(n>>16&255)+amount)),g=Math.max(0,Math.min(255,(n>>8&255)+amount)),b=Math.max(0,Math.min(255,(n&255)+amount));return `rgb(${r},${g},${b})`}
function pathStar(c,x,y,r,points=5){c.beginPath();for(let i=0;i<points*2;i++){let a=-Math.PI/2+i*Math.PI/points,rr=i%2?r*.45:r;if(!i)c.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);else c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath()}
function drawBead(x,y,r,m,depth,selectedNow){
 const light=ctx.createRadialGradient(x-r*.34,y-r*.4,r*.04,x,y,r*1.2);light.addColorStop(0,'#ffffff');light.addColorStop(.18,hexShade(m.color,32));light.addColorStop(.68,m.color);light.addColorStop(1,hexShade(m.color,-65));
 ctx.save();ctx.shadowColor='rgba(54,38,55,.22)';ctx.shadowBlur=7;ctx.shadowOffsetY=3;ctx.fillStyle=light;
 if(m.kind==='heart'){ctx.beginPath();ctx.moveTo(x,y+r*.8);ctx.bezierCurveTo(x-r*1.45,y-r*.1,x-r*.8,y-r*1.3,x,y-r*.48);ctx.bezierCurveTo(x+r*.8,y-r*1.3,x+r*1.45,y-r*.1,x,y+r*.8);ctx.fill()}
 else if(m.kind==='star'){pathStar(ctx,x,y,r*1.1);ctx.fill()}
 else if(m.kind==='flower'){for(let i=0;i<5;i++){let a=i*Math.PI*2/5;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*r*.4,y+Math.sin(a)*r*.4,r*.43,r*.6,a,0,Math.PI*2);ctx.fill()}ctx.beginPath();ctx.arc(x,y,r*.3,0,Math.PI*2);ctx.fill()}
 else {ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
 ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 if(m.kind==='metal'){ctx.strokeStyle='#fff9';ctx.lineWidth=Math.max(1,r*.17);ctx.beginPath();ctx.arc(x,y,r*.65,0,Math.PI*2);ctx.stroke()}
 if(m.kind==='gem'||m.kind==='crystal'){ctx.strokeStyle='#ffffff9c';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-r*.55,y-r*.15);ctx.lineTo(x,y-r*.7);ctx.lineTo(x+r*.55,y-r*.15);ctx.lineTo(x,y+r*.55);ctx.closePath();ctx.stroke()}
 if(selectedNow){ctx.strokeStyle='#76546f';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+4,0,Math.PI*2);ctx.stroke()}
 ctx.restore();
}
function positions(){const w=canvas.clientWidth,h=canvas.clientHeight,cx=w/2,cy=h*.49,base=Math.min(w,h)*.34*zoom,rx=base,ry=base*.68,rot=rotation*Math.PI/180;return beads.map((b,i)=>{let a=-Math.PI/2+i*Math.PI*2/Math.max(beads.length,1)+rot;let x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;return{x,y,depth:Math.sin(a),m:material(b.id),index:i,a}})}
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;ctx.clearRect(0,0,w,h);
 const cx=w/2,cy=h*.49,base=Math.min(w,h)*.34*zoom,rx=base,ry=base*.68,rot=rotation*Math.PI/180;
 // soft floating shadow and thread
 ctx.save();ctx.fillStyle='#8e788e12';ctx.beginPath();ctx.ellipse(cx,cy+ry*.48,rx*.9,ry*.43,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#d6cbd8';ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.stroke();ctx.restore();
 const ps=positions().sort((a,b)=>a.depth-b.depth);
 ps.forEach(p=>{let r=Math.max(5,Math.min(23,(p.m.size||beadScale)*.82*(.83+p.depth*.13)));drawBead(p.x,p.y,r,p.m,p.depth,p.index===selectedBead)});
 if(!beads.length){ctx.fillStyle='#a79ba9';ctx.textAlign='center';ctx.font='12px system-ui';ctx.fillText('Pilih manik, lalu ketuk lingkaran gelang',cx,cy+4)}
 updateMetrics();
}
function updateMetrics(){
 const circumference=beads.reduce((s,b)=>s+(material(b.id).size||beadScale),0)/10;
 const estimated=Math.max(circumference,0),gap=estimated-wrist;
 $('beadCount').textContent=beads.length;$('braceletLength').textContent=estimated.toFixed(1)+' cm';
 $('materialCost').textContent='Rp '+beads.reduce((s,b)=>s+material(b.id).price,0).toLocaleString('id-ID');
 $('fitNote').textContent=!beads.length?'Tambahkan manik untuk menghitung ukuran.':gap<-.8?'Gelang lebih kecil dari pergelangan. Tambahkan manik.':gap>2?'Gelang cukup longgar.': 'Perkiraan selisih ukuran: '+(gap>=0?'+':'')+gap.toFixed(1)+' cm.';
}
function renderCatalog(){
 const filter=document.querySelector('.filter.active').dataset.filter,q=$('searchInput').value.trim().toLowerCase();
 const list=materials.filter(m=>(filter==='all'||m.group===filter)&&m.name.toLowerCase().includes(q));
 $('catalog').innerHTML=list.map(m=>`<button class="material-card ${selected===m.id?'selected':''}" data-id="${m.id}"><span class="swatch" style="background:${m.color}"></span><strong>${m.name}</strong><small>${m.size} mm · <span class="price">Rp ${m.price.toLocaleString('id-ID')}</span></small></button>`).join('');
 document.querySelectorAll('.material-card').forEach(el=>el.addEventListener('click',()=>{selected=el.dataset.id;renderCatalog();const m=material(selected);$('selectedMaterial').innerHTML=`<span class="selected-dot" style="background:${m.color}"></span><span>Dipilih: <b>${m.name}</b></span><small>Ketuk gelang untuk menambahkan</small>`;toast(m.name+' dipilih')}));
}
function addAt(x,y){const w=canvas.clientWidth,h=canvas.clientHeight,cx=w/2,cy=h*.49,base=Math.min(w,h)*.34*zoom,rx=base,ry=base*.68;let dx=(x-cx)/rx,dy=(y-cy)/ry,dist=Math.abs(Math.sqrt(dx*dx+dy*dy)-1);if(dist>.34)return false;let a=Math.atan2(dy,dx)-rotation*Math.PI/180+Math.PI/2;if(a<0)a+=Math.PI*2;let idx=Math.round(a/(Math.PI*2)*Math.max(beads.length,1));snapshot();beads.splice(Math.min(idx,beads.length),0,{id:selected});selectedBead=Math.min(idx,beads.length-1);markChanged();draw();toast(material(selected).name+' ditambahkan');return true}
function nearest(x,y){const ps=positions();let best=-1,d=1e9;ps.forEach(p=>{let dd=Math.hypot(p.x-x,p.y-y);if(dd<d){d=dd;best=p.index}});return d<Math.min(34,canvas.clientWidth*.09)?best:-1}
function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;let dx=e.clientX-lastX;if(Math.abs(dx)>1){rotation=Math.max(-180,Math.min(180,rotation+dx*.65));$('rotation').value=rotation;$('rotationValue').textContent=Math.round(rotation);lastX=e.clientX;draw()}});
canvas.addEventListener('pointerup',e=>{if(!dragging)return;dragging=false;let p=point(e);if(Math.abs(e.clientX-lastX)<4){let i=nearest(p.x,p.y);if(i>=0){selectedBead=i;draw();showDeleteHint()}else addAt(p.x,p.y)}});
function showDeleteHint(){if(selectedBead<0)return;toast('Manik dipilih · tekan Hapus manik di bawah');$('canvasHint').textContent='Manik dipilih · gunakan tombol Hapus manik';}
function removeSelected(){if(selectedBead<0){toast('Pilih manik pada gelang dahulu');return}snapshot();beads.splice(selectedBead,1);selectedBead=-1;markChanged();$('canvasHint').textContent='Geser untuk memutar · Ketuk gelang untuk memilih atau menambah manik';draw();toast('Manik dihapus')}
function setRange(){wrist=+$('wristSize').value;$('wristValue').textContent=wrist.toFixed(1);markChanged();draw()}
$('wristSize').addEventListener('input',setRange);
$('beadScale').addEventListener('input',e=>{beadScale=+e.target.value;$('beadScaleValue').textContent=beadScale;markChanged();draw()});
$('rotation').addEventListener('input',e=>{rotation=+e.target.value;$('rotationValue').textContent=rotation;draw()});
$('zoomIn').onclick=()=>{zoom=Math.min(1.45,zoom+.1);$('zoomValue').textContent=Math.round(zoom*100)+'%';draw()};
$('zoomOut').onclick=()=>{zoom=Math.max(.65,zoom-.1);$('zoomValue').textContent=Math.round(zoom*100)+'%';draw()};
$('resetView').onclick=()=>{zoom=1;rotation=0;$('zoomValue').textContent='100%';$('rotation').value=0;$('rotationValue').textContent='0';draw()};
$('undoBtn').onclick=()=>{if(!history.length)return;future.push(JSON.stringify({beads,rotation,wrist,beadScale}));restore(history.pop());markChanged()};
$('redoBtn').onclick=()=>{if(!future.length)return;history.push(JSON.stringify({beads,rotation,wrist,beadScale}));restore(future.pop());markChanged()};
$('clearBtn').onclick=()=>{if(!beads.length)return;snapshot();beads=[];selectedBead=-1;markChanged();draw();toast('Desain dikosongkan')};
$('filters').addEventListener('click',e=>{let b=e.target.closest('.filter');if(!b)return;document.querySelector('.filter.active').classList.remove('active');b.classList.add('active');renderCatalog()});
$('searchInput').addEventListener('input',renderCatalog);
$('saveBtn').onclick=()=>{localStorage.setItem('beadcraft-design-v2',JSON.stringify({beads,rotation,wrist,beadScale}));$('savedState').textContent='Tersimpan di perangkat';changed=false;toast('Desain tersimpan di perangkat')};
$('loadBtn').onclick=()=>{let s=localStorage.getItem('beadcraft-design-v2');if(!s){toast('Belum ada desain tersimpan');return}snapshot();restore(s);toast('Desain dimuat')};
$('exportBtn').onclick=()=>{const a=document.createElement('a');a.download='BeadCraft3D-Design.png';a.href=canvas.toDataURL('image/png');a.click();toast('PNG berhasil diekspor')};
$('helpBtn').onclick=()=>$('helpModal').hidden=false;$('closeHelp').onclick=()=>$('helpModal').hidden=true;$('gotIt').onclick=()=>$('helpModal').hidden=true;$('helpModal').addEventListener('click',e=>{if(e.target===$('helpModal'))$('helpModal').hidden=true});
window.addEventListener('resize',fitCanvas);
beads=Array.from({length:20},(_,i)=>({id:['pink','white','pink','clear','pink'][i%5]}));
renderCatalog();updateUndo();fitCanvas();
