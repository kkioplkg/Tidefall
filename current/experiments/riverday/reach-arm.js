// Two-link arm solve in local metres. Project the elbow pole into the
// shoulder/goal plane, keeping both bone lengths under moving targets.
import * as T from 'three';
import {clamp} from './weather.js';
const {abs,sqrt,max}=Math;
const V=T.Vector3,Q=T.Quaternion;
export function reachArm(root,base,side,person){
 const id=person+'_'+(side<0?'R_':'L_');
 const cafe=person==='CafeGuest';
 const suffix=side<0?'_R':'_L';
 const joint=name=>root.getObjectByName(cafe?({Shoulder:'UpperArm',Elbow:'Forearm',Wrist:'Hand'})[name]+suffix:id+name);
 const upper=joint('Shoulder'),elbow=joint('Elbow'),wrist=joint('Wrist');
 const A=new V(),B=new V(),C=new V(),goal=new V(),pole=new V(),fwd=new V(),arm=new V(),hand=new V();
 const a=new Q(),b=new Q(),prev=new Q(),next=new Q(),r=new Q();
 function point(bone,src,before,after){
    bone.parent.getWorldQuaternion(a).invert();
    bone.getWorldQuaternion(b);
    prev.setFromUnitVectors(arm.subVectors(before,src).normalize(),hand.subVectors(after,src).normalize());
    bone.quaternion.copy(a).multiply(prev).multiply(b);
    bone.updateWorldMatrix(false,true)
 }
 return (x,y,z,pitch=-1.05,bend)=>{
    upper.getWorldPosition(A);elbow.getWorldPosition(B);wrist.getWorldPosition(C);
    const l=A.distanceTo(B),m=B.distanceTo(C);
    base.getWorldQuaternion(r);
    base.localToWorld(goal.set(x,y+.017,z-.066));
    fwd.subVectors(goal,A);
    const d=clamp(fwd.length(),abs(l-m)+.016,l+m-.002);
    fwd.normalize();goal.copy(A).addScaledVector(fwd,d);
    const b=(l*l+d*d-m*m)/(2*d);
    if(bend)pole.fromArray(bend);else pole.set(side*.821,-1,-.355);
    pole.applyQuaternion(r);
    pole.addScaledVector(fwd,-pole.dot(fwd)).normalize();
    pole.multiplyScalar(sqrt(max(0,l*l-b*b))).addScaledVector(fwd,b).add(A);
    point(upper,A,B,pole);
    wrist.getWorldPosition(C);
    point(elbow,pole,C,goal);
    // Match the hand's reference pose to the contact plane.
    wrist.parent.getWorldQuaternion(next).invert();
    wrist.quaternion.copy(next).multiply(r);
    wrist.rotateX(pitch);
    if(cafe)wrist.rotateY(-side*1.31);
    wrist.updateWorldMatrix(false,true)
 }
}
