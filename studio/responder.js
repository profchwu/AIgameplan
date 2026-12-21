// Three.js procedural study. Front = +Z, height units in cm.
import * as T from '../vendor/three/three.module.min.js';
import {RoundedBoxGeometry} from '../vendor/three/RoundedBoxGeometry.js';
import {mergeGeometries} from '../vendor/three/BufferGeometryUtils.js';

export function createResponder(){
 const V=(...v)=>new T.Vector3(...v), tau=Math.PI*2;
 const skin=0xc78057,light=0xe09c70,lid=0x98533d,hair=0x231d20,streak=0x483431,
 coat=0x17474b,edge=0x386663,shadow=0x122d33,brass=0xd6a756,
 leather=0x633b22,canvas=0xb36a24,pant=0x353440,flap=0x464653,boot=0x252431;
 const batches=new Map(),root=new T.Group();
 function add(c,g,p=[0,0,0],rot=[0,0,0]){
  g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)));
  g.translate(...p);
  if(!batches.has(c))batches.set(c,[]);
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
  for(const key of Object.keys(g.attributes))if(!['position','normal'].includes(key))g.deleteAttribute(key);
  batches.get(c).push(g);
 }
 const ball=(c,p,size,r)=>add(c,new T.SphereGeometry(1,20,14).scale(...size),p,r);
 const box=(c,p,s,b=.35,r)=>add(c,new RoundedBoxGeometry(...s,2,b),p,r);
 const path=(c,pts,r=.25)=>add(c,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),Math.max(10,pts.length*4),r,8,false));
 // Each horizontal section sets height, half-width, depth and centre.
 function loft(c,rows,detail=40,sculpt=null){
  const coords=[],ids=[];
  rows.forEach(([y,w,d,x=0,z=0],i)=>{
   for(let j=0;j<detail;j++){
    const a=tau*j/detail,u=w*Math.sin(a),v=d*Math.cos(a);
    coords.push(x+u,y,z+v+(sculpt?sculpt(u,y,a):0));
    if(i){const k=i*detail+j,l=i*detail+(j+1)%detail;
     ids.push(k-detail,l-detail,k,k,l-detail,l)}
   }
  });
  const n=(rows.length-1)*detail;
  for(let i=1;i<detail-1;i++)ids.push(0,i+1,i,n,n+i,n+i+1);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setIndex(ids);g.computeVertexNormals();add(c,g);
 }
 function limb(c,a,b,r,s=r){
  const dir=V(...b).sub(V(...a)),mid=V(...a).lerp(V(...b),.5);
  const g=new T.CylinderGeometry(s,r,dir.length(),24);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize()));add(c,g,mid.toArray());
 }
 for(const side of [-1,1]){
  const x=side*15,z=side*4;
  // Shoe, welt, contrast heel and cross laces.
  box(boot,[x,7,z+4],[13,11,26],4);
  box(0xd28c31,[x,2,z+4],[13.5,3.2,26.4],1.4);
  box(0x201e23,[x,3.8,z+4],[13.7,2,26.6],.9);
  box(0x544239,[x,11,z],[12,9,15],3);
  for(let i=0;i<4;i++)path(0x917253,[[x-4,13-i*.36,z+4+i*2],[x,14-i*.46,z+5+i*2],[x+4,13-i*.36,z+4+i*2]],.44);
  path(canvas,[[x+side*6.3,9,z-5],[x+side*6.45,6,z+1],[x+side*6.35,7,z+10]],.48);
  const leg=[[10,6,6],[13,8,8],[15,7,7],[17,8.4,7.5],[21,7.6,7],[31,8.3,8.6],[39,7.4,7.3],[41,8.6,8.8],[43,8,8.2],[46,9.1,9],[53,9.3,10],[68,10,11],[80,10.7,11.8],[89,10,11]];
  loft(pant,leg.map(([y,w,d])=>[y,w,d,side*(15-.068*y),z*(1-y/90)]),32,(u,y,a)=>.3*Math.cos(a*6+y*.4));
  box(flap,[side*19,62,z*.29],[4,17,13],1.3,[0,0,side*.08]);
  box(pant,[side*21,68,z*.29],[2,5,13.7],.8);
  box(canvas,[side*22,67,z*.29+2],[.7,3,2],.3);
  for(const h of [17,42,46])path(flap,[[side*14-6,h+1,z*.65+4],[side*14,h,z*.65+8],[side*14+5,h-1,z*.65+5]],.33);
 }
 loft(pant,[[77,17,10],[85,19,12],[95,16,10]]);
 loft(coat,[[86,20,12],[88,21,13],[93,19,12],[99,18.7,12.8],[104,18,12],[118,19,12],[129,23,13],[136,23,11],[140,18,10],[144,8,7]]);
 loft(skin,[[137,7,6],[155,6.3,6.4]]);
 box(0xe9d9b6,[0,113,12.1],[13,43,2],1);
 for(const [y,c] of [[104,0xb83731],[111,0x1d8588],[118,0x263e52]])box(c,[0,y,13.1],[16,5,.45],.2,[0,0,-.49]);
 for(const side of [-1,1]){
  const x=side*8;
  path(shadow,[[x,87,12],[x*.8,111,13.5],[side*7,130,13],[side*10,140,8]],1.8);
  path(edge,[[x,87,13.5],[x*.8,111,15],[side*7,130,14.7],[side*10,140,10]],.52);
  box(coat,[side*10,138,7],[9,16,6],1.3,[-.16,side*.24,side*-.51]);
  path(edge,[[side*7,129,14],[side*13,143,9],[side*9,146,2],[side*5,144,-6]],.72);
  for(let h=92;h<130;h+=8)ball(brass,[side*7.5,h,14],[.57,.57,.46]);
  // Rolled sleeves, elbow and forearm taper.
  const shoulder=[side*21,132,0],elbow=[side*30,109,8],wrist=side<0?[-24,133,25]:[42,91,12];
  ball(coat,shoulder,[8.3,8.5,9]);limb(coat,shoulder,elbow,8.8,7.3);
  ball(coat,elbow,[7.3,7.5,7.4]);
  for(const k of [.54,.69,.82,.92])ball(k===.92?edge:coat,V(...shoulder).lerp(V(...elbow),k).toArray(),[8.8,3.6,8.7],[.18,0,side*(.2+k*.32)]);
  limb(skin,elbow,wrist,5.45,3.6);ball(skin,wrist,[3.8,3.6,3.8]);
 }
 ball(skin,[44,88,12],[5.3,5,2.9],[0,0,.64]);
 for(let i=0;i<4;i++){
  const a=[42+i*2.1,86,13],b=[43+i*3.3,80+i*.9,14],c=[43+i*3.5,78+i,13];
  path(light,[a,b,c],.97);ball(light,c,[.97,1,.98]);
 }
 path(skin,[[41,89,13],[39,86,15],[38,84,15]],1.45);
 limb(boot,[40,94,11],[42,91,12],4.2,4.2);box(boot,[41,93,15],[6,5,2],.6,[0,0,.5]);
 box(0x849b92,[41,93,16.1],[4,3,.5]);
 ball(skin,[-24,135,25],[4.9,6,3.6]);
 box(boot,[-23,138,27],[7,16,4.7],1,[0,0,.12]);
 limb(boot,[-26,145,27],[-28,157,27],.63,.42);
 for(let i=0;i<4;i++)path(light,[[-27,139-i*2,26],[-26,139-i*2,29],[-21+i*.3,138-i*2,29.5]],1.02);
 for(let i=0;i<3;i++)box(0x677077,[-23.6,144-i*1.2,29.4],[4,.45,.3]);
 path(leather,[[-14,141,-4],[-14,141,8],[-7,130,16],[3,116,16],[16,101,14],[20,96,4],[8,111,-13],[-12,134,-10],[-14,141,-4]],2.3);
 path(brass,[[-15,142,8],[-8,131,17],[2,117,18],[16,100,15]],.34);
 box(brass,[-3,125,18],[6,6,1],.45,[0,0,.64]);box(leather,[-3,125,18.6],[4.4,3,.4],.2,[0,0,.64]);
 box(canvas,[18,96,13],[17,17,10],2,[0,.24,-.12]);
 box(leather,[19,96,17],[15,12,4],1.4,[0,.24,-.12]);
 box(0xce8327,[19,100,19],[16,7,2],.7,[0,.24,-.12]);
 for(const x of [15,23]){box(leather,[x,97,20-(x-19)*.25],[2,11,1],.4);box(brass,[x,95,20.8-(x-19)*.25],[2.5,2,.7])}

 // Cheek, jaw, brow and nasal bridge share one continuous face surface.
 const profile=[[146,3.5,4,3],[148,6.7,7,2],[152,9.4,9.1,1],[158,11.5,10.8,0],[164,11.8,11.6,0],[170,11.5,11.4,-.35],[175,9.8,10,-.6],[180,4,5,-.7]];
 const steps=[];
 for(let i=1;i<profile.length;i++){
  const a=profile[i-1],b=profile[i];
  for(let j=0;j<7;j++){const [y,w,d,z]=a.map((v,k)=>v+(b[k]-v)*j/7);steps.push([y,w,d,0,z])}
 }
 loft(skin,steps,72,(x,y,a)=>{
  const peak=(u,v,w,d)=>Math.exp(-(((Math.abs(x)-u)/w)**2+((y-v)/d)**2));
  return Math.max(0,Math.cos(a))*(2.65*peak(0,158,1.85,2.6)+1.2*peak(0,161,1.4,4)+.86*peak(6,158,3,2)-.65*peak(5,162,3,2)+.6*peak(0,150,3,2));
 });
 for(const s of [-1,1]){
  ball(skin,[s*11.3,159,-.2],[2.1,3.55,1.7]);ball(lid,[s*12,159,1],[1.2,2.3,.9]);
  ball(0xefe0c9,[s*4.6,162,10.08],[2.58,1.09,1.01],[0,s*.34,s*.06]);
  ball(0x412e23,[s*4.45,162,11.07],[1,1,.42]);
  ball(hair,[s*4.47,162,11.42],[.56,.7,.22]);
  ball(0xfff6e3,[s*4.47-.27,162.29,11.65],[.2,.21,.15]);
  path(hair,[[s*2.3,162.35,11.24],[s*4.5,163,11.14],[s*6.4,162.8,10.04],[s*7.2,162.45,9.29]],.22);
  path(hair,[[s*1.95,164.5,11.68],[s*4.5,165.26,11.1],[s*6.2,165.42,10],[s*8,164.7,8.47]],.57);
  ball(lid,[s*1.27,157.5,12.65],[.73,.35,.45]);
  path(streak,[[s*.3,155.27,11.81],[s*1.6,155.41,11.52],[s*3.84,154.34,10.65]],.39);
 }
 path(0x562c29,[[-3.72,153.3,10.52],[-1.1,153.65,11.26],[1.1,153.56,11.26],[3.7,153.63,10.51]],.28);
 path(0xbb6856,[[-2,153,11.05],[0,152.76,11.35],[2,153.1,11.04]],.33);
 // A close cap plus swept, tapered locks instead of a single sphere.
 ball(hair,[2,175,5.7],[7,5.7,5.8]);
 ball(hair,[0,168.5,-3.5],[12.52,13.14,11.5]);
 function lock(points,r,c){
  const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)));
  const frames=curve.computeFrenetFrames(16,false),xyz=[],idx=[];
  for(let i=0;i<=16;i++){
   const t=i/16,R=r*(.55+.66*Math.sin(Math.PI*t))*(1-t**3)+.04;
   for(let j=0;j<10;j++){
    const a=tau*j/10;
    xyz.push(...curve.getPointAt(t).addScaledVector(frames.normals[i],R*Math.cos(a)).addScaledVector(frames.binormals[i],R*Math.sin(a)*.7).toArray());
    const k=i*10+j,l=i*10+(j+1)%10;
    if(i)idx.push(k-10,l-10,k,k,l-10,l);
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals();add(c,g);
 }
 for(let i=0;i<11;i++){
  const t=i/10;
  lock([[5,172,6-t*6],[3-t*5,175+6*t,10-9*t],[-5-t*4,172+7*t,12-7*t],[-10-t*3,169+6*t,9-7*t],[-11-3*t,162+9*t,5-4*t]],2.45,i%3===1?0x38292a:hair);
  lock([[4,174,8-9*t],[8,174+4*t,8-8*t],[11,170+2*t,6-8*t],[12.5,159+3*t,2-6*t]],2.25,i%3?hair:streak);
 }
 for(let j=0;j<14;j++){
  const a=(j/13-.5)*Math.PI;
  lock([[7*Math.sin(a),175,-7*Math.cos(a)],[12*Math.sin(a),166,-12*Math.cos(a)-2],[11*Math.sin(a),159,-11*Math.cos(a)-2],[10*Math.sin(a),153+Math.abs(Math.sin(a))*5,-9*Math.cos(a)]],2.4,j%4?hair:0x302527);
 }
 for(const [color,parts] of batches){
  const merged=mergeGeometries(parts);
  const mat=new T.MeshStandardMaterial({color,roughness:.77,metalness:color===brass?.42:0,side:T.DoubleSide});
  root.add(new T.Mesh(merged,mat));
  parts.forEach(g=>g.dispose());
 }
 return root;
}
