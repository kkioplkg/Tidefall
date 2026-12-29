// The promenade neighbours can stop on a bench. Keep the ankles above
// the paving and rotate each thigh around the hip, independently of the
// shoulders. All lengths come from the actual skin; Edda is shorter.
import {reachArm} from './reach-arm.js';
import {pauseAt} from './street-acts.js';
import {road} from './layout.js';
const {sin,cos,acos,max,min}=Math;
export function benchMate(p,role,F,options={}){
 const {y=road+.046,seat=.451,activity}=options;
 return pauseAt(p,{...role,rest:true},F,{...options,h:y,carryItem:(game,root)=>{
    const node=n=>root.getObjectByName(root.name+'_'+n);
    const pelvis=node('Pelvis'),torso=node('Ribs'),head=node('Head');
    const legs=[-1,1].map(s=>{
       const prefix=s<0?'R_':'L_';
       const hip=node(prefix+'Hip'),knee=node(prefix+'Knee'),foot=node(prefix+'Foot');
       const a=knee.position.length(),b=foot.position.length();
       const lean=s<0?-.239:.208,sole=b*.223;
       // Holding the toe on the ground determines thigh pitch.
       const pitch=-acos(min(1,max(-1,(seat+.097-sole-b*cos(lean))/a)));
       return {hip,knee,foot,s,pitch,lean}
    });
    const R=reachArm(root,root,-1,root.name),L=reachArm(root,root,1,root.name);
    const play=activity?.(p,root,R,L);
    return (t,c,o)=>{
       pelvis.position.set(0,seat+.097,-.061);
       pelvis.rotation.set(0,0,0);
       for(const {hip,knee,foot,s,pitch,lean} of legs){
          hip.rotation.set(pitch,s*.131,0,'YXZ');
          knee.rotation.set(lean-pitch,0,0);
          foot.rotation.set(-lean,s*.087,0)
       }
       torso.rotation.set(.183+.027*sin(1.281*t),.071*cos(.823*t),.017*sin(t));
       head.rotation.set(.031,.29*sin(.593*t),-.059);
       pelvis.updateWorldMatrix(true,true);
       if(play)play(t,c,o,head,torso);
       else{
          R(-.171,seat+.235,.292,-1.283);
          L(.167,seat+.261,.278,-1.091)
       }
    }
 }})
}
