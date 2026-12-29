import * as T from 'three';
import {S,PI,tau,lamp,light,metal,cloth} from './nursery-base.js';
import {Air,night,black,slate,lake,steel,brass,gold,ice,peach,pearl,green} from './nadir-room.js';
import {signs} from './nadir-print.js';

// The camera and both hands share a transform in the portrait rig's mm.
// When the camera goes to the eye the wrists follow the two grips, with
// independent forearm rotation and a bent elbow on either side.
export function carryCamera(scene,{add}){
 const group=new T.Group();group.name='Asha · field camera';group.userData.animated=true;
 group.matrixAutoUpdate=false;group.visible=false;scene.add(group);
 const h=new Air(),d=new Air();
 h.box(0,0,0,182,91,58,night);
 h.box(0,-2,3,181,67,56,lake,cloth);
 h.box(0,39,0,186,19,61,steel);
 h.box(0,-44,0,189,13,64,slate);
 h.box(-77,3,14,42,74,68,black,cloth);
 h.box(0,51,-3,48,19,55,slate);
 h.box(-8,55,-33,37,28,21,night);
 h.box(-8,55,-46,26,15,8,ice);
 h.box(0,-3,-31,104,61,11,slate);
 h.box(0,-3,-38,93,53,5,black);
 h.labelRect(signs.zone7,0,-3,-41,81,42,1.126,PI);
 h.disk(14,-1,32,49,13,steel,metal,23);
 h.disk(14,-1,67,45,68,night,cloth,24);
 h.disk(14,-1,106,48,19,slate,metal,24);
 h.disk(14,-1,117,38,3,0x153f58,metal,24);
 h.disk(14,-1,119,28,3,black,metal,23);
 h.disk(14,-1,120,13,3,lake,metal,17);
 h.ring(14,-1,121,32,1.8,brass,metal,23,5);
 h.disk(6,6,123,4,2,lamp(ice,1.18),light,9);
 h.disk(-49,16,32,4,6,lamp(peach,1.294),light,9);
 for(const z of [51,71,84,111])d.ring(14,-1,z,46,1.823,z===84?gold:steel,metal,22,5);
 for(let i=0;i<22;i++)d.radial(14,-1,61,tau*i/22,43,47,3.92,20,black);
 for(const s of S){
    h.cylinder(s*58,52,1,16,11,slate,metal,14);
    h.cylinder(s*58,58,1,12,4,s<0?peach:brass,metal,14);
    h.disk(88*s,21,27,5,14,brass,metal,10);
    for(let j=-1;j<=1;j++)d.disk(71*s,j*16,-32,4,12,steel,metal,9);
 }
 // Commercial camera strap folded alongside the thumb grip.
 d.pipe([[-91,22,30],[-133,-78,2],[-119,-201,-19],[-85,-136,-31],[-85,-24,17]],4.2,0xa04830,cloth,15,5);
 for(const [o,range]of [[h,74],[d,24]]){
   const mesh=add(o,'handheld body',range,0,0,group);
   // Object coordinates are mm. Frustum culling converts them with
   // matrixWorld, so its local bounding sphere remains unchanged.
   mesh.userData.animated=true;
 }
 const frame=group.matrix,grips=[new T.Matrix4(),new T.Matrix4()];
 const neck=new T.Vector3(),a=new T.Vector3(),axis=new T.Vector3();
 const tilt=new T.Matrix4(),roll=new T.Matrix4();
 const sides=[[-121,-28,-56,-1.817,.432,.117],[91,-102,18,-2.199,-1.072,.285]];
 function place(chest,head,s,amount){
    if(s<0){
      group.visible=true;
      // Target optical centre slightly to the left of the photographer's eye.
      neck.set(-22,53,164).applyMatrix4(head);
      a.set(12,221,339).applyMatrix4(chest).lerp(neck,amount);
      const breath=amount*(1-amount);
      axis.set(0,0,1).transformDirection(chest);
      a.addScaledVector(axis,.164*breath);
      frame.copy(chest);
      const r=head.elements;
      for(const j of [0,1,2,4,5,6,8,9,10])frame.elements[j]+=(r[j]-frame.elements[j])*amount;
      frame.multiply(tilt.makeRotationX(-.128*(1-amount))).setPosition(a);
      group.matrixWorldNeedsUpdate=true;
    }
    const j=+(s>0),[x,y,z,rx,ry,rz]=sides[j];
    const hand=grips[j].makeRotationY(ry).multiply(tilt.makeRotationX(rx)).multiply(roll.makeRotationZ(rz));
    hand.setPosition(x,y,z).premultiply(frame);
    return hand
 }
 return {place,hide(){group.visible=false},error:[0,0]}
}
