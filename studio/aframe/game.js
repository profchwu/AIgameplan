// A-Frame owns the scene, camera and animation loop. Geometry is generated locally.
const T=AFRAME.THREE
AFRAME.registerComponent('treasure-court',{
 init(){
 const scene=this.el.object3D,cam=this.el.querySelector('[camera]').object3D
 this.cam=cam;this.yaw=0;this.pitch=0
 const ink=0x233450,brick=0xc75343,roof=0x246370,ivory=0xffedbd,brass=0xffb933,glass=0x467797
 let seed=11
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const mat=new Map(),geo=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,0)
 function mesh(parent,g,color,x,y,z,w,h,d){
 if(!mat.has(color))mat.set(color,new T.MeshStandardMaterial({color,roughness:.76}))
 const m=new T.Mesh(g,mat.get(color));m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
 }
 const box=(...v)=>mesh(v.shift(),geo,...v),orb=(...v)=>mesh(v.shift(),ball,...v)
 function shade(p,x,y,z,w,d){
 const patch=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshBasicMaterial({color:0x332743,transparent:true,opacity:.26,depthWrite:false}))
 patch.rotation.x=-Math.PI/2;patch.position.set(x,y,z);patch.scale.set(w,d,1);p.add(patch)
 }
 function sign(p,x,y,z,w,h,label,bg,fg,font){
 const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w)
 const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)
 ctx.lineWidth=10;ctx.strokeStyle=fg;ctx.strokeRect(9,9,c.width-18,c.height-18)
 ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 '+font+'px system-ui';ctx.fillText(label,384,c.height*.5,690)
 const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace
 const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture}));panel.position.set(x,y,z);p.add(panel)
 return value=>{ctx.fillStyle=bg;ctx.fillRect(18,18,c.width-36,c.height-36);ctx.fillStyle=fg;ctx.fillText(value,384,c.height*.5,690);texture.needsUpdate=true}
 }
 scene.add(new T.HemisphereLight(0xfffaf3,0xf6c7ae,1.42))
 const sun=new T.DirectionalLight(0xffedc8,1.7);sun.position.set(9,15,7);scene.add(sun)
 box(scene,0x72b482,0,-.18,-6,100,.25,80)
 box(scene,0xb38a77,0,-.062,-5,18,.1,36)
 for(let i=-5;i<=5;i++)for(let j=-10;j<11;j++)box(scene,[0xe9c599,0xf1cd9f,0xf6d5ae][Math.floor(rand()*3)],i*1.48,-.052,j*1.22,1.46,.1,1.2)
 for(let j=-1;j<=1;j++){
 const p=new T.Group();scene.add(p);p.position.set(j*12,0,j?-8:-16);p.rotation.y=-j*Math.PI*.5
 box(p,0xf2b473,0,4,0,23,8,2)
 for(let r=0;r<3;r++){
 const y=r*2.55
 box(p,ivory,0,y+.42,1,23.5,.28,.8)
 for(let i=-6;i<=6;i++){
 box(p,ivory,i*1.7,y+1.56,1.06,1.41,1.83,.18)
 box(p,glass,i*1.7,y+1.56,1.17,1.19,1.59,.15)
 box(p,ink,i*1.7,y+1.56,1.26,.054,1.6,.04)
 box(p,ink,i*1.7,y+1.89,1.26,1.24,.057,.04)
 }}
 box(p,roof,0,8.2,0,24,.6,3.2);box(p,ivory,0,7.88,0,24,.16,3.15)
 }
 for(const s of [-1,1]){
 box(scene,brick,6.4*s,3,-9,1.17,6,2.2)
 for(const y of [.3,5.4])box(scene,ivory,6.4*s,y,-9,1.48,.58,2.52)
 box(scene,ivory,s*7.15,.29,-4,1.68,.58,17)
 for(let i=0;i<7;i++){
 const x=s*(7.3+rand()),z=4-i*2.85,h=3.8+rand()*1.7
 box(scene,0x714835,x,h*.5,z,.37,h,.4)
 for(let k=0;k<12;k++){
 const a=k*2.4
 const o=orb(scene,(i%3===1?[0xf5998a,0xffbfac,0xdb6a75]:[0x61a359,0x3a9568,0x9fc857])[k%3],x+Math.sin(a)*1.43,h+rand()*2,z+Math.cos(a)*1.4,1.5,1.57,1.41)
 o.rotation.y=a
 }
 for(let k=0;k<16;k++)orb(scene,[0x47935a,0x7eb157,0xed8e61][k%3],s*(6.6+rand()),.83+rand()*.51,z+rand()*2,.51,.57,.59)
 }
 for(const z of [-6,-1,4]){
 const x=s*5.92
 box(scene,ink,x,1.9,z,.13,3.8,.13)
 box(scene,brass,x,3.84,z,.39,.67,.39)
 box(scene,ink,x,4.23,z,.58,.14,.58)
 box(scene,ink,x,.3,z,.46,.6,.46)
 box(scene,brass,x-s*.47,3.31,z,1.05,.06,.08)
 sign(scene,x-s*.58,2.41,z,.73,1.7,'★','#a52346','#ffdc6e',483)
 }}
 box(scene,brick,0,5.85,-9,14.8,1.22,2.35)
 box(scene,roof,0,6.57,-9,15.3,.29,2.88)
 sign(scene,0,5.92,-7.76,6.9,1.08,'★  星 星 大 學  ★','#173846','#fff1af',78)
 for(let i=-13;i<=13;i++){
 const x=i*.46,y=4.29+x*x*.024
 box(scene,ink,x,y,-8,.48,.04,.048).rotation.z=.048*x
 if(i%2)orb(scene,0xffbe46,x,y-.13,-8,.15,.2,.15)
 }
 const boxes=this.boxes=[]
 for(let i=0;i<3;i++){
 const p=new T.Group();scene.add(p);p.position.set((i-1)*3.94,0,.2)
 shade(p,0,.019,0,1.85,1.12)
 box(p,ink,0,.2,0,2.64,.35,1.82)
 box(p,brass,0,.43,0,2.47,.11,1.71)
 const wood=[0xaf4434,0x18797c,0x4355a1][i]
 box(p,wood,0,.97,0,2.33,1.06,1.54)
 const lid=new T.Group();lid.position.set(0,1.55,-.81);p.add(lid)
 box(lid,wood,0,.29,.81,2.41,.53,1.64)
 for(let j=0;j<3;j++)box(lid,wood,0,.55+j*.085,.81,2.38,.15,1.36-.32*j)
 for(const x of [-.92,.92]){
 box(p,brass,x,1,0,.16,1.09,1.6)
 box(lid,brass,x,.27,.81,.17,.58,1.68)
 for(const y of [.75,1.28])orb(p,ivory,x,y,.826,.061,.061,.061)
 }
 box(lid,brass,0,.04,.81,2.48,.12,1.7)
 box(lid,brass,0,.19,1.66,.44,.47,.12);box(lid,ink,0,.19,1.73,.12,.17,.04)
 const write=sign(p,0,.96,.811,1.53,.66,'','#172d48','#fff4c8',216)
 const prize=new T.Group();p.add(prize)
 const shape=new T.Shape()
 for(let j=0;j<10;j++){const a=j*Math.PI/5,r=j%2?.26:.56;shape[j?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}
 const star=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.12,bevelSize:.035,bevelThickness:.035}),new T.MeshBasicMaterial({color:0xffdd39}))
 prize.add(star);prize.position.set(0,2.95,0)
 const area=new T.Mesh(new T.BoxGeometry(2.59,3.35,1.9),new T.MeshBasicMaterial({visible:false}))
 area.position.y=1.7;p.add(area)
 boxes.push({p,lid,write,area,prize,star})
 }
 const ray=new T.Raycaster(),canvas=this.el.canvas
 let start
 canvas.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY,this.yaw,this.pitch];canvas.setPointerCapture(e.pointerId)})
 canvas.addEventListener('pointermove',e=>{
 if(!start||quiz.busy)return
 this.yaw=T.MathUtils.clamp(start[2]+(e.clientX-start[0])*.0017,-.92,.92)
 this.pitch=T.MathUtils.clamp(start[3]+(e.clientY-start[1])*.0016,-.3,.28)
 })
 canvas.addEventListener('pointerup',e=>{
 if(!start)return
 const moved=Math.hypot(e.clientX-start[0],e.clientY-start[1]);start=null
 if(moved>9||quiz.busy)return
 const b=canvas.getBoundingClientRect()
 ray.setFromCamera(new T.Vector2((e.clientX-b.left)*2/b.width-1,1-(e.clientY-b.top)*2/b.height),this.el.camera)
 const hit=ray.intersectObjects(boxes.map(q=>q.area),false)[0]
 if(hit)quiz.choose(boxes.findIndex(q=>q.area===hit.object))
 })
 const sceneEl=this.el
 this.ready=()=>quiz.start({
 draw:opts=>{this.yaw=this.pitch=0;this.chosen=-1;boxes.forEach((o,i)=>{o.lid.rotation.x=0;o.write(opts[i]+' 元');o.star.material.color.setHex(0xffdf38)})},
 pick:(i,ok)=>{this.chosen=i;this.began=performance.now();this.yaw=0;boxes[i].star.material.color.setHex(ok?0xffdf38:0xff5045)}
 })
 if(sceneEl.hasLoaded)this.ready();else sceneEl.addEventListener('loaded',this.ready,{once:true})
 },
 tick(t){
 if(!this.boxes)return
 const aspect=innerWidth/innerHeight
 this.cam.position.set(0,4.55,Math.max(9.6,9.15/aspect+1.4))
 this.cam.rotation.set(-Math.atan(2.02/this.cam.position.z)+this.pitch,this.yaw,0,'YXZ')
 this.boxes.forEach((o,i)=>{
 const open=this.chosen===i?Math.min(1,(performance.now()-this.began)/480):0
 o.lid.rotation.x=-open*1.7;o.prize.position.y=2.92+Math.sin(t*.003+i)*.11+open*.85
 o.prize.rotation.y=.52*Math.sin(t*.003+i)+open*6.28
 })
 }
})
document.getElementById('world').innerHTML='<a-scene embedded light="defaultLightsEnabled:false" treasure-court background="color:#92d4f2" renderer="antialias:true; colorManagement:true" vr-mode-ui="enabled:false" xr-mode-ui="enabled:false" device-orientation-permission-ui="enabled:false" loading-screen="enabled:false"><a-entity camera="fov:66;near:0.1;far:110"></a-entity></a-scene>'
