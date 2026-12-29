import * as T from 'three';

// The artist slips her arm under her father's, as he bends his elbow to
// offer it. The focal point is a place on the fabric of his actual sleeve.
// Dimensions in the two joint frames are millimetres.
const inv=new T.Matrix4(),local=new T.Matrix4(),basis=new T.Matrix4();
const shoulder=new T.Vector3(),axis=new T.Vector3(),wrist=new T.Vector3(),goal=new T.Vector3();
const elbow=new T.Vector3(),guide=new T.Vector3(),pole=new T.Vector3(),dir=new T.Vector3();
const untwist=new T.Matrix4().makeRotationY(.369);
const normal=new T.Vector3(),left=new T.Vector3(),thumb=new T.Vector3();
const down=new T.Vector3(0,-1,0),from=new T.Vector3();
const rotation=new T.Quaternion(),next=new T.Quaternion(),delta=new T.Quaternion();
const {min,max,sin}=Math;
const mix=(a,b,k)=>a+(b-a)*k;

export function windowGesture(m,p,s){
 const outside=m.daughter?s<0:s>0;
 const w=outside?m.wave:0,k=m.amount;
 if(outside){
   if(w){
     p.ux=mix(p.ux,-.916,w);p.uy=mix(p.uy,-.178,w);
     p.uz=mix(p.uz,-.314,w);p.ex=mix(p.ex,-2.07,w);
     p.ey=mix(p.ey,-.115,w);p.ez=mix(p.ez,-.065-.137*sin(m.time*8.8),w);
     p.spin=mix(p.spin,1.064,w);p.px=mix(p.px,-.062+.174*sin(m.time*8.8),w);
     p.py=mix(p.py,.047,w);p.pz=mix(p.pz,-.208,w)
   }else if(!m.daughter){
      p.ux=mix(p.ux,.259,k);p.uz=mix(p.uz,.127,k);p.ex=mix(p.ex,-.688,k)
   }
 }else if(!m.daughter){
    p.ux=mix(p.ux,.027,k);p.uy=mix(p.uy,-.026,k);p.uz=mix(p.uz,-.119,k);
    p.ex=mix(p.ex,-1.68,k);p.ey=mix(p.ey,.189,k);p.ez=mix(p.ez,.096,k);
    p.spin=mix(p.spin,-.369,k);p.px=mix(p.px,.135,k);p.py=mix(p.py,.302,k);p.pz=mix(p.pz,.047,k)
 }else{
    p.ux=mix(p.ux,-.249,k);p.uy=mix(p.uy,-.155,k);p.uz=mix(p.uz,.187,k);
    p.ex=mix(p.ex,-.816,k);p.ey=mix(p.ey,.341,k);p.ez=mix(p.ez,.043,k)
 }
}

function aim(chest,bone,a,b){
 local.multiplyMatrices(inv,bone);
 rotation.setFromRotationMatrix(local).normalize();
 from.copy(down).applyQuaternion(rotation);
 delta.setFromUnitVectors(from,dir.subVectors(b,a).normalize());
 bone.makeRotationFromQuaternion(rotation.premultiply(delta)).setPosition(a).premultiply(chest)
}
export function joinElbows(m,t,s,chest,arm,fore,palm){
 if(!m.daughter&&s<0){
   m.fore.copy(fore);m.arm.copy(arm);m.stamp=t;return
 }
 if(!m.daughter||s<0||m.hold<.0001)return;
 const k=m.hold,other=m.sleeve;
 if(Math.abs(other.stamp-t)>.133)return;
 inv.copy(chest).invert();
 shoulder.setFromMatrixPosition(arm).applyMatrix4(inv);
 // Set out a local basis on the outside of the raised forearm. The thumb
 // is toward the cuff. The pads of the fingers curl over the far seam.
 local.multiplyMatrices(inv,other.fore).multiply(untwist);
 goal.set(-105,-48,93.244).applyMatrix4(local);
 normal.set(0,0,1).transformDirection(local);
 left.set(-.781,.621,.025).transformDirection(local);
 thumb.crossVectors(normal,left).normalize();
 left.crossVectors(thumb,normal).normalize();
 next.setFromRotationMatrix(basis.makeBasis(normal,left,thumb));
 local.multiplyMatrices(inv,palm);
 rotation.setFromRotationMatrix(local).normalize().slerp(next,k);
 wrist.setFromMatrixPosition(local).lerp(goal,k);
 const sweep=4*k*(1-k);
 wrist.x-=49*sweep;wrist.z+=2*sweep;wrist.y+=108*sweep;
 axis.subVectors(wrist,shoulder);
 const d=max(52,min(571.95,axis.length()));
 axis.normalize();wrist.copy(shoulder).addScaledVector(axis,d);
 const side=(310*310-262*262+d*d)/(2*d);
 guide.setFromMatrixPosition(fore).applyMatrix4(inv).sub(shoulder);
 guide.addScaledVector(axis,-guide.dot(axis)).normalize();
 pole.set(.12,-1,-.575);pole.addScaledVector(axis,-pole.dot(axis)).normalize();
 guide.lerp(pole,k).normalize();
 elbow.copy(shoulder).addScaledVector(axis,side).addScaledVector(guide,Math.sqrt(max(0,310*310-side*side)));
 // Limit wrist extension during the sweep into and away from the pose.
 dir.subVectors(wrist,elbow).normalize();from.copy(down).applyQuaternion(rotation);
 const a=from.angleTo(dir);
 if(a>1.038){
    delta.setFromUnitVectors(from,dir);
    next.identity().slerp(delta,1-1.038/a);
    rotation.premultiply(next)
 }
 palm.makeRotationFromQuaternion(rotation).setPosition(wrist).premultiply(chest);
 aim(chest,arm,shoulder,elbow);aim(chest,fore,elbow,wrist)
}
