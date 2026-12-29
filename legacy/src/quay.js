import * as T from 'three';
import {castings} from './port-castings.js';
import {random} from './sky.js';
import {observatories} from './observatories.js';

export function quay(s,block,ferryGate=false){
 const unit=new T.BoxGeometry(), col=new T.CylinderGeometry(1,1,1,12);
 let chunk='';
 const steel=new T.MeshStandardMaterial({color:0xffffff,metalness:.35,roughness:.49});
 const lit=new T.MeshBasicMaterial(), batch=new Map();
 function add(g,mat,color,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0){
  let k=g.uuid+mat.uuid+chunk;if(!batch.has(k))batch.set(k,{g,mat,a:[],chunk});
  let o=new T.Object3D();o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz);o.updateMatrix();
  batch.get(k).a.push([o.matrix,typeof color==='number'?new T.Color(color):color]);
 }
 function box(x,y,z,w,h,d,c,mat=steel,...r){add(unit,mat,c,x,y,z,w,h,d,...r)}
 function rod(x,y,z,r,h,c,mat=steel){add(col,mat,c,x,y,z,r,h,r)}
 const dark=0x1c1b26,copper=0xb3734e,gun=0x34303d,brass=0x815843;
 const gold=new T.Color(3.8,1.59,.48),white=new T.Color(3.4,2.81,1.59),cyan=new T.Color(.12,1.35,2.34);
 const forge=castings();
 const shape=new T.Shape();
 shape.moveTo(0,.45);
 shape.bezierCurveTo(-.027,.394,-.108,.326,-.029,.207);
 shape.bezierCurveTo(-.103,.345,-.244,.229,-.152,.134);
 shape.bezierCurveTo(-.153,.23,-.073,.242,-.026,.124);
 shape.lineTo(-.023,.002);shape.lineTo(.023,.002);shape.lineTo(.026,.124);
 shape.bezierCurveTo(.073,.242,.153,.23,.152,.134);
 shape.bezierCurveTo(.244,.229,.103,.345,.029,.207);
 shape.bezierCurveTo(.108,.326,.027,.394,0,.45);
 const fleur=new T.ExtrudeGeometry(shape,{depth:.047,bevelEnabled:true,bevelSize:.009,bevelThickness:.012,bevelSegments:3,curveSegments:9});fleur.translate(0,0,-.0235);
 const spike=new T.LatheGeometry([new T.Vector2(.021,0),new T.Vector2(.039,.135),new T.Vector2(.0001,.264)],10);
 // Preserve the spade-shaped silhouette when the ornate tips would
 // otherwise disappear from the centre of the embankment.
 const crest=new T.ShapeGeometry(shape,2);
 const faded=new T.MeshStandardMaterial({color:0xffffff,metalness:.3,roughness:.52,side:T.DoubleSide});
 const r=random(173);
 for(let i=-220;i<=220;i++){
  const paired=Math.abs(i)<=14,second=paired&&Math.abs(i%2)===1;
  const x=.7*i+.035+(second?.142:0);
  if(Math.abs(x+90)<4.12||Math.abs(x-96)<5.7)continue;
  // Retain full-height newels at the ferry gate and the hotel walk.
  if(ferryGate&&((i>66&&i<70)||(i>108&&i<114)))continue;
  let near=Math.abs(x)<12;
  chunk='rail '+Math.floor((x+12)/24);
  rod(x,.697,.08,paired?.046:.035,1.31,dark);
  if(near){
    if(paired)add(forge.lily,forge.material,dark,x,1.303,.08,.982,.991,1);
    else add(fleur,steel,dark,x,1.304,.08,.976,1.04,1);
    add(crest,faded,dark,x,1.304,.08,.976,1.04,1)
  }
  else add(spike,steel,dark,x,1.323,.08,1.25,1.66,1.25);
  if(!paired)for(let dy of [1.359,1.41])rod(x,dy,.08,.058,.022,gun);
  if(ferryGate&&(i===66||i===108)||second)continue;
  if(paired&&i<14){
    rod(x+.421,.603,.08,.028,1.098,dark);
    add(forge.spear,forge.material,dark,x+.421,1.134,.08,1,1.062,1);
    continue
  }
  rod(x+.35,.636,.08,.018,1.144,dark);
  add(spike,steel,dark,x+.35,1.19,.08,.81,1.04,.81);
 }
 chunk='quay';
 const centre=ferryGate?[[-86,46.235],[49.035,75.635],[79.835,90.5]]:[[-86,90.5]];
 for(const [a,b] of [[-156,-94],...centre,[101.5,156]]){
  for(let y of [.29,1.087])box((a+b)*.5,y,.08,b-a,.061,.08,dark);
  box((a+b)*.5,.078,.08,b-a,.156,.28,0x433740);
 }
 box(0,-3,128,400,5.96,256,0x302733);box(0,-.28,-.01,342,.54,.15,0x675158);box(0,-.66,-.04,333,.067,.19,gold,lit);
 chunk='pier';
 // Western tidal observatory, slender open deck and a moving orrery
 box(-90,-.404,-30,8,.8,60,0x5c4750);
 for(let i=0;i<175;i++)box(-90,.009,-.17-i*.342,7.74,.028,.332,new T.Color(0x6e5450).multiplyScalar(.58+.33*r()));
 for(let side of [-1,1]){
   let x=-90+side*3.89;
   for(let z=-1;z>-61;z-=3){
    rod(x,.52,z,.051,1.04,dark);rod(x,1.02,z,.066,.089,white,lit);
    if(z%2){rod(x,-2.89,z,.242,5.13,gun);rod(x,-.72,z,.26,.095,gold,lit)}
   }
   for(let y of [.32,.687,1.035])box(x,y,-30,.054,.044,60,gun);
   box(x-side*.235,.03,-30,.037,.016,60,gold,lit);
 }
 for(let y of [.32,.687,1.035])for(let side of [-1,1])box(-90+side*2.97,y,-59.87,1.94,.055,.061,gun);
 chunk='terrace';
 // Eastern raised gallery and steps, 10 m wide
 for(let i=0;i<36;i++){
  let h=(i+1)/6,z=-.25-i*.5;
  box(96,h/2-.49,z,10,h+.98,.502,0x565266);box(96,h,z+.224,10,.014,.042,0x948484);
  for(let x of [91.41,100.59])box(x,h+.01,z,.35,.024,.056,cyan,lit);
 }
 box(96,5.58,-28.5,10,.84,21,0x454051);
 // Anodised inlay and recessed lighting along the terrace
 for(let i=0;i<28;i++){
  const z=-18.375-i*.75;
  for(let j=0;j<6;j++){
    box(91.855+1.658*j,6.003,z,1.646,.023,.738,new T.Color(0x383748).multiplyScalar(.65+.3*r()));
  }
  for(const side of [-1,1]){
   box(96+side*4.16,6.017,z,.026,.013,.748,0x948577);
   box(96+side*4.11,6.018,z,.031,.012,.71,cyan,lit);
   box(96+side*1.6,6.018,z,i%4===0?.43:.136,.012,.035,i%4?0x6d716f:0x9c9387);
   if(i%4===0)box(96+side*4.39,6.018,z,.21,.012,.05,white,lit);
  }
 }
 for(let x of [91.12,100.88]){
  for(let i=0;i<=13;i++){
   let z=i*-3,y=Math.min(-z/3,6);
   box(x,y*.5-1.85,z,.32,y+4,.39,gun);
   rod(x,y+.54,z,.043,1.08,gun);
   rod(x,y+1.09,z,.055,.074,cyan,lit);
  }
  for(let y of [.51,1.06]){
   box(x,y+3,-9,.067,.07,18.97,brass,steel,.32175);
   box(x,y+6,-28.5,.067,.07,21,brass);
  }
  box(x,5.54,-28.5,.27,.074,21,cyan,lit);
 }
 for(let y of [6.51,7.06])for(let side of [-1,1])box(96+side*3.45,y,-38.9,2.9,.07,.075,brass);
 const partitions=[],posture=observatories(s,block);
 for(let {g,mat,a,chunk} of batch.values()){
  let o=new T.InstancedMesh(g,mat,a.length);o.name=chunk+' · '+g.type;
  a.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c)});s.add(o);
  if(chunk.startsWith('rail ')){
    o.computeBoundingSphere();partitions.push([o,g===fleur||g===forge.lily?70:132,g===crest])
  }
 }
 return (t,camera,playing)=>{
  posture?.(t,camera,playing);
  const scale=camera.userData?.lodScale||1;
  for(let [o,limit,proxy] of partitions){
    const dist=o.boundingSphere.center.distanceTo(camera.position)*scale-o.boundingSphere.radius;
    o.visible=dist<limit&&(!proxy||dist>=70)
  }
 }
}
