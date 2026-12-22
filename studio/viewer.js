import * as T from '../vendor/three/three.module.min.js';
import {GLTFLoader} from '../vendor/three/GLTFLoader.js';
import {createResponder} from './responder.js';

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const grid=$('#deck'),canvas=$('#stage'),grey=$('#clay'),spin=$('#spin');
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65));
renderer.autoClear=false;
const loader=new GLTFLoader().setMeshoptDecoder(window.MeshoptDecoder);
const clay=new T.MeshStandardMaterial({color:0xced6dd,roughness:.78,side:T.DoubleSide});
let yaw=0,pitch=.065,zoom=1,focus='body',moving=false,visible=true,frame=0,last=0;
const size=new T.Vector2();
let surface='lit';
const light=$('#light');
const figures=[],camera=new T.OrthographicCamera(-1,1,1,-1,.01,10);
function draw(t){
 frame=0;
 if(!visible)return;
 if(moving)yaw+=Math.min(50,t-last)*.00052;
 last=t;
 const area=grid.getBoundingClientRect();
 renderer.getSize(size);
 if(size.x!==area.width||size.y!==area.height)renderer.setSize(area.width,area.height,false);
 renderer.setScissorTest(false);renderer.clear();renderer.setScissorTest(true);
 for(const item of figures){
  const {scene,panel,head}=item;
  if(!panel.offsetWidth)continue;
  const rect=panel.getBoundingClientRect(),w=rect.width,h=rect.height;
  const x=Math.round(rect.left-area.left),y=Math.round(area.bottom-rect.bottom);
  renderer.setViewport(x,y,w,h);renderer.setScissor(x,y,w,h);
  const ratio=w/h;
  const height=focus==='face'?.265:focus==='gear'?.58:focus==='shoes'?.53:1.11;
  const span=height*Math.max(1,(focus==='body'?.51:.93)/ratio)/zoom;
  camera.left=-span*ratio/2;camera.right=-camera.left;camera.top=span/2;camera.bottom=-camera.top;
  const target=focus==='face'?head:new T.Vector3(0,focus==='gear'?.65:focus==='shoes'?.17:.5,0);
  camera.position.setFromSphericalCoords(2.7,Math.PI/2-pitch,yaw).add(target);
  camera.lookAt(target);camera.updateProjectionMatrix();
  item.key.intensity=item.id==='blender'&&!grey.checked?3.2:2.12;
  scene.overrideMaterial=grey.checked?clay:null;
  if(item.id==='tripo'){
   const angle=grey.checked?-Math.atan(3/4):Number(light.value)*Math.PI/230;
   item.key.position.set(5*Math.sin(angle),4,5*Math.cos(angle));
   if(!grey.checked)scene.overrideMaterial=surface==='gray'?clay:surface==='flat'?item.flat:null;
  }
  renderer.render(scene,camera);
 }
 if(moving)render();
}
function render(){if(!frame&&visible)frame=requestAnimationFrame(draw)}
function add(id,obj){
 const panel=$('#'+id+' .viewport'),scene=new T.Scene();
 if(id==='tripo')obj.rotation.y=-Math.PI/2;
 obj.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(obj,true),center=bounds.getCenter(new T.Vector3()),height=bounds.max.y-bounds.min.y;
 const group=new T.Group();group.add(obj);group.scale.setScalar(1/height);
 group.position.set(-center.x/height,-bounds.min.y/height,-center.z/height);
 scene.add(group);
 const head=new T.Vector3(...({three:[-.047,.89,.01],blender:[-.016,.915,.045],tripo:[-.05,.93,-.054]})[id]);
 let n=0;
 obj.traverse(o=>{if(o.isMesh)n+=(o.geometry.index||o.geometry.attributes.position).count/3});
 const key=new T.DirectionalLight(0xfff0da,2.12),rim=new T.DirectionalLight(0xcde9ff,2.44);
 key.position.set(-3,4,4);rim.position.set(2,2,-3);
 scene.add(key,rim,new T.HemisphereLight(0xe7f3ff,0xffdfcf,1.52));
 const flat=id==='tripo'?new T.MeshBasicMaterial({map:obj.getObjectByProperty('isMesh',true).material.map,side:T.DoubleSide}):null;
 figures.push({id,scene,panel,head,key,flat});
 panel.textContent='';
 $('#'+id+' small').textContent=n.toLocaleString('en-US')+' 個三角面';
 $('#status').textContent=figures.length===3?'三個模型已載入，可同步旋轉':'已載入 '+figures.length+' / 3';
 render();
}
const failed=id=>{ $('#'+id+' .viewport').textContent='載入失敗，請重新整理'; };
try{add('three',createResponder())}catch(e){failed('three');console.error(e)}
for(const [id,name] of [['tripo','tripo25-color'],['blender','blender']]){
 loader.load('media/hero-'+name+'.glb',g=>add(id,g.scene),undefined,()=>failed(id));
}
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
function auto(on){moving=on;spin.setAttribute('aria-pressed',String(on));spin.textContent=on?'停止旋轉':'自動旋轉';render()}
spin.onclick=()=>auto(!moving);
function updateSurface(){
 updateMeshy();
 const mode=grey.checked?'gray':surface;
 for(const b of all('[data-surface]'))b.setAttribute('aria-pressed',String(b.dataset.surface===mode));
 $('#tripo footer').textContent={gray:'灰模 · 無貼圖',flat:'AI 底色 · 無光照',lit:'AI 貼圖 · PBR 光照'}[mode];
 light.disabled=grey.checked||mode==='flat';
 render();
}
let meshyColor=true;
function updateMeshy(){
 const color=meshyColor&&!grey.checked;
 const link=$('#meshy .preview'),img=link.querySelector('img');
 link.href=img.src=color?'media/hero-meshy75-color.png':'media/hero-meshy75.png';
 img.alt=color?'Meshy 7.5 彩色預覽，點開原圖':'Meshy 7.5 灰模預覽，點開原圖';
 $('#meshy footer').textContent=color?'Meshy · 2K 貼圖':'Meshy · 原始灰模';
 for(const b of all('[data-meshy]'))b.setAttribute('aria-pressed',String(b.dataset.meshy===(color?'color':'gray')));
}
for(const b of all('[data-meshy]'))b.onclick=()=>{
 meshyColor=b.dataset.meshy==='color';
 if(meshyColor)grey.checked=false;
 updateSurface();
};
grey.onchange=updateSurface;
updateSurface();
light.oninput=render;
for(const b of all('[data-surface]'))b.onclick=()=>{
 grey.checked=false;surface=b.dataset.surface;updateSurface();
};
for(const b of all('#orbit [data-angle]'))b.onclick=()=>{
 auto(false);yaw=Number(b.dataset.angle)*Math.PI/180;pitch=0;zoom=1;render();
};
for(const b of all('[data-focus]'))b.onclick=()=>{
 focus=b.dataset.focus;zoom=1;pitch=0;
 for(const item of all('[data-focus]'))item.setAttribute('aria-pressed',String(item===b));
 if(focus==='body'){yaw=0;auto(false)}
 render();
};
$('#closer').onclick=()=>{zoom=clamp(zoom*1.25,.65,6);render()};
$('#farther').onclick=()=>{zoom=clamp(zoom/1.25,.65,6);render()};
const pointers=new Map();
let distance=0;
function gap(){const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
for(const v of all('.viewport')){
 v.onpointerdown=e=>{
  auto(false);v.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2)distance=gap();
 };
 v.onpointermove=e=>{
  const old=pointers.get(e.pointerId);if(!old)return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2){const d=gap();zoom=clamp(zoom*d/Math.max(1,distance),.65,6);distance=d}
  else{yaw-=(e.clientX-old.x)*.012;pitch=clamp(pitch+(e.clientY-old.y)*.01,-1.34,1.34)}
  render();
 };
 v.onlostpointercapture=v.onpointerup=v.onpointercancel=e=>pointers.delete(e.pointerId);
 v.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.65,6);render()};
 v.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();auto(false);
  yaw+=e.key==='ArrowRight'?.15:e.key==='ArrowLeft'?-.15:0;
  pitch=clamp(pitch+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0),-1.34,1.34);render();
 };
}
new ResizeObserver(render).observe(grid);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;render()}).observe(grid);
canvas.addEventListener('webglcontextrestored',render);
