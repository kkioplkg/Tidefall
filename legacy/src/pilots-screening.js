// Last Row. These two seated viewers follow the actual canvas, not the camera.
// All cues are in the projector's time, including the negative rollout time.
// Stopping, advancing a photograph and asking a question never alter its clock.
import * as T from 'three';

const {sin,cos,exp,min,max,abs,atan2,hypot}=Math;
const clamp=x=>min(1,max(0,x));
const mix=(a,b,t)=>a+(b-a)*t;
function fade(x){x=clamp(x);return x*x*(3-2*x)}
const rise=(age,a,b)=>fade((age-a)/(b-a));
const beat=(t,a,b,inTime=.32,outTime=.36)=>rise(t,a,a+inTime)*rise(t,b,b-outTime);
const pulse=(t,c,width)=>fade(1-abs(t-c)/width);
const move=(a,b,dt,step,k)=>a+max(-step*dt,min(step*dt,(b-a)*(1-exp(-dt*k))));
const arc=(a,b)=>atan2(sin(b-a),cos(b-a));

// Approximate centres of interest, in 1200 x 720 canvas coordinates. A cut
// has a short visual lag; a moving letter leads the eyes across the cloth.
const marks=[
 [-2.38,640,  9],[-1.67,601, 88],[-.11,600,344],
 [2.56,600,318],[3.16,420,395],[4.36,590,410],[5.61,872,349],[6.26,718,310],
 [6.62,224,405],[7.98,599,386],[9.05,599,283],[9.86,631,145],[10.92,1110,156],
 [11.47,1033,231],[11.95,142,275],[13.31,559,266],[15.19,565,398],[16.91,1067,231],
 [17.41,983,212],[18.03,191,519],[18.95,289,453],[20.22,578,325],[21.14,791,362],
 [22.28,998,541],[23.02,1046,301],[23.67,762,435],[24.81,720,392],
 [25.38,359,347],[26.68,446,553],[27.34,626,439],[28.87,721,414],[29.67,600,338]
];
function focusOnFrame(v,cloth,age){
 let i=0;
 while(i<marks.length-2&&marks[i+1][0]<age)i++;
 const a=marks[i],b=marks[i+1],k=rise(age,a[0],b[0]);
 v.set(cloth.x+cloth.w*(.5-mix(a[1],b[1],k)/1200),
       cloth.y+cloth.h*(.5-mix(a[2],b[2],k)/720),cloth.z);
}
const ray=new T.Vector3(),friend=new T.Vector3();
const busy=(a,t,eye)=>a.act==='talk'&&a.until>t&&hypot(eye.x-a.x,eye.z-a.z)<5.6;
function pair(p,actors){
 const emi=p.name==='Emi';
 const other=actors?.find(a=>a.name===(emi?'Lev':'Emi')&&a.chair&&abs(a.y-p.y)<.2);
 if(!other||hypot(other.x-p.x,other.z-p.z)>1.08)return null;
 return {emi,other,weight:0,hands:0,smile:0,touch:0,show:0,turn:0,nod:0,bank:0,
   sight:new T.Vector3(),screen:new T.Vector3(),roll:0,lean:0,early:true,
   sleeve:new T.Matrix4(),stamp:-100,contact:0};
}
export function screening(state,p,t,dt,continuous,eye,dist,actors,projector){
 if(!continuous||!eye||!projector?.cloth||!p.chair||dist>=12.5){
   state.viewer=null;return null
 }
 const frame=projector.frame(t);
 let c=state.viewer;
 if(!frame.active&&!c)return null;
 if(!c)c=state.viewer=pair(p,actors);
 if(!c)return null;
 const talking=busy(p,t,eye),interrupted=talking||busy(c.other,t,eye);
 const {emi,other}=c;
 const age=frame.age;
 // Emi hears the roller motor first. Lev looks up after her.
 const joining=emi?rise(age,-2.27,-1.78):rise(age,-1.57,-.82);
 const visible=frame.active&&!talking?joining*fade((12.32-dist)/2.81):0;
 const quick=1-exp(-dt*16.8),soft=1-exp(-dt*8.31);
 c.weight=mix(c.weight,visible,talking?1-exp(-dt*27.6):soft);
 c.quiet=talking?0:c.weight;
 c.hands=move(c.hands,visible,dt,c.touch>.42||c.show>.42?1.24:4.28,10.23);
 if(!frame.active&&max(c.weight,c.hands)<.0004){state.viewer=null;return null}
 const s=age-(emi?.047:.148);
 // Watch the postage stamp arrive, then turn to see the other's reaction.
 // A visitor can interrupt either seat. Do not reach into an ongoing chat.
 const glance=emi?beat(s,8.13,9.32,.47,.35):beat(s,8.57,9.80,.38,.49);
 const end=emi?beat(s,27.78,29.61,.5,.55):beat(s,27.13,29.23,.53,.51);
 const off=interrupted||!frame.active;
 // On interruption the other sleeve turns before this hand can sample
 // its new pose. Draw the fingertips back for the first beat of the turn.
 c.clearance=interrupted?1:(c.clearance||0)*(1-quick);
 c.turn=mix(c.turn,off?0:max(glance,end),quick);
 c.touch=move(c.touch,off||!emi?0:beat(s,7.97,9.62,.731,.596),dt,3.44,16.8);
 c.show=move(c.show,off||!emi?0:beat(s,11.48,13.71,.81,.78),dt,3.44,16.8);
 const rayLift=pulse(s,20.24,.94),stamp=beat(s,26.59,30.47,.62,.7);
 const grin=.091+.157*glance+rayLift*(emi?.43:.255)+stamp*(emi?.66:.54);
 c.smile=mix(c.smile,grin,soft);
 c.nod=mix(c.nod,emi?.065*pulse(s,28.72,.245)-.027*pulse(s,28.97,.26):
   .079*pulse(s,9.135,.26)+.08*pulse(s,28.37,.24)-.036*pulse(s,28.63,.26),quick);
 c.bank=mix(c.bank,(emi?1:-1)*(.041*c.turn+.061*rayLift-.038*stamp),soft);
 c.roll=mix(c.roll,(emi?-1:1)*(.039*c.turn+.08*c.touch),soft);
 c.lean=mix(c.lean,-.13+.075*c.turn+.061*c.touch+.032*rayLift,soft);
 focusOnFrame(c.screen,projector.cloth,s);
 // Blend unit directions. A linear blend of locations would make the
 // near neighbour invisible to the gaze until the last tenth of a turn.
 const y=p.y+p.chair+(emi?.767:.83);
 ray.set(c.screen.x-p.x,c.screen.y-y,c.screen.z-p.z).normalize();
 friend.set(other.x-p.x,other.y+other.chair+(emi?.83:.767)-y,.061).normalize();
 ray.lerp(friend,c.turn).normalize().multiplyScalar(14);
 ray.x+=p.x;ray.y+=y;ray.z+=p.z;
 c.sight.lerp(ray,c.early?1:quick);c.early=false;
 const focus=atan2(c.sight.x-p.x,c.sight.z-p.z);
 c.yaw=max(-.452,min(.452,arc(p.yaw,focus)*.446));
 return c;
}


// One short tap, then an open palm following the letter over the water.
// The reach is expressed relative to the other sleeve. The saved transform
// belongs to the same rig and may come from the previous animation step.
const inverse=new T.Matrix4(),local=new T.Matrix4(),basis=new T.Matrix4();
const upper=new T.Vector3(168,446,1),down=new T.Vector3(0,-1,0);
const guide=new T.Vector3(),bend=new T.Vector3(),pole=new T.Vector3(),wrist=new T.Vector3();
const toward=new T.Vector3(),axis=new T.Vector3(),goal=new T.Vector3(),from=new T.Vector3();
const xAxis=new T.Vector3(),yAxis=new T.Vector3(),zAxis=new T.Vector3();
const rot=new T.Quaternion(),delta=new T.Quaternion(),target=new T.Quaternion();
const rest=new T.Vector3(),restRotation=new T.Quaternion();
// X points away from the cuff. The curled finger pads skim across its face.
const tip=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
 new T.Vector3(-.41,0,.9121).normalize(),new T.Vector3(-.9121,0,-.41).normalize(),new T.Vector3(0,-1,0)
)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.665));
function link(chest,m,a,b){
 local.multiplyMatrices(inverse,m);
 rot.setFromRotationMatrix(local);
 from.copy(down).applyQuaternion(rot);
 delta.setFromUnitVectors(from,toward.subVectors(b,a).normalize());
 m.makeRotationFromQuaternion(rot.premultiply(delta)).setPosition(a).premultiply(chest);
}
export function paperPlane(c,other,t,dt,s,thigh,chest,arm,fore,palm){
 const k=c.hands;
 if(k<.0001)return;
 const inside=c.emi?s>0:s<0;
 let gesture=0;
 if(inside&&c.emi){
   const paired=other&&t-other.stamp>=0&&t-other.stamp<.19;
   if(paired)c.sleeve.copy(other.sleeve);
   c.contact=mix(c.contact,paired?1:0,1-exp(-dt*12));
   gesture=max(c.touch*c.contact,c.show);
 }
 const tap=c.touch>c.show;
 inverse.copy(chest).invert();
 upper.setFromMatrixPosition(arm).applyMatrix4(inverse);
 // Keep resting hands on the legs. The knees stay put when the viewer
 // twists to answer the other seat, leaving the elbows free to pivot.
 local.multiplyMatrices(inverse,thigh);
 rest.set(s*(inside?13:23),inside?-253:-286,c.emi?126:138).applyMatrix4(local);
 xAxis.set(.18,0,s);yAxis.set(s*(inside?.3:.165),1,-.016).normalize();
 zAxis.crossVectors(xAxis,yAxis).normalize();
 xAxis.crossVectors(yAxis,zAxis).normalize();
 restRotation.setFromRotationMatrix(local);
 delta.setFromRotationMatrix(basis.makeBasis(xAxis,yAxis,zAxis));
 restRotation.multiply(delta);
 if(gesture>.0001&&tap){
   local.multiplyMatrices(inverse,c.sleeve);
   goal.set(-137.8-17*c.clearance,-248,55.65+21*c.clearance).applyMatrix4(local);
   basis.extractRotation(local);
   target.setFromRotationMatrix(basis).normalize().multiply(tip);
 }else if(gesture>.0001){
   toward.copy(c.screen).applyMatrix4(inverse).sub(upper).normalize();
   goal.copy(upper);goal.x+=14+toward.x*394;goal.y+=toward.y*263-96;goal.z+=toward.z*496;
   yAxis.copy(toward).negate();
   xAxis.set(.411,-.89,0);
   zAxis.crossVectors(xAxis,yAxis).normalize();
   xAxis.crossVectors(yAxis,zAxis).normalize();
   target.setFromRotationMatrix(basis.makeBasis(xAxis,yAxis,zAxis));
 }
 if(gesture>.0001){
   rest.lerp(goal,gesture);
   restRotation.slerp(target,gesture);
   const sweep=4*gesture*(1-gesture);
   rest.z+=sweep*(tap?95:37);
   rest.y+=sweep*(tap?51:28);
 }
 local.multiplyMatrices(inverse,palm);
 rot.setFromRotationMatrix(local).slerp(restRotation,k);
 wrist.setFromMatrixPosition(local).lerp(rest,k);
 axis.subVectors(wrist,upper);
 const d=max(52,min(571.99,axis.length()));
 axis.normalize();
 wrist.copy(upper).addScaledVector(axis,d);
 palm.makeRotationFromQuaternion(rot).setPosition(wrist).premultiply(chest);
 const a=(310*310-262*262+d*d)/(2*d);
 guide.setFromMatrixPosition(fore).applyMatrix4(inverse).sub(upper);
 guide.addScaledVector(axis,-guide.dot(axis)).normalize();
 pole.set(s*mix(.53,.33,gesture),-1,mix(-.64,tap?.74:-.26,gesture));
 pole.addScaledVector(axis,-pole.dot(axis)).normalize();
 guide.lerp(pole,fade(k)).normalize();
 bend.copy(upper).addScaledVector(axis,a).addScaledVector(guide,Math.sqrt(max(0,310*310-a*a)));
 link(chest,arm,upper,bend);
 link(chest,fore,bend,wrist);
}
