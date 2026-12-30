// The children's basket is at the opposite end from the playable ball.
// Both use the existing court frame and the measured rim height.
import {move} from './streetkit.js';
import {crossing,carry} from './street-acts.js';
import {seamY} from './seam-plan.js';
import {ease} from './weather.js';
import {rim,schoolBall} from './school-ball.js';
import {cloth} from './mesh.js';
import {reachArm} from './reach-arm.js';

const {PI,sin,cos,sqrt,hypot,atan2,floor,acos,min,max}=Math;
const yardY=seamY+.064,gravity=9.81;
const mix=(a,b,t)=>a+(b-a)*t;
const mod=(v,m)=>v-m*floor(v/m);

const step=.663,flying=.431,rest=step-flying;
const crossingTime=8*step,oneWay=crossingTime+1.065;
export const hopPeriod=2*oneWay;
const square=i=>[i%3===2?0:i%3===1?.364:-.364,3.578-.688*i];
export function skipping(t){
 const clock=mod(t+3.093,hopPeriod),back=clock>=oneWay,s=back?clock-oneWay:clock;
 const j=min(7,floor(s/step)),phase=min(step,s-j*step);
 const turn=ease(crossingTime+.133,oneWay-.153,s);
 const i=back?8-j:j,sign=back?-1:1;
 const flight=max(0,phase-rest),u=min(1,flight/flying);
 const [x,z]=square(i),[X,Z]=square(i+sign);
 const balance=ease(.145,.88,u),switchFoot=(j%2?1:-1)*(1-2*balance);
 const land=sin(PI*min(1,phase/rest));
 return {x:mix(x,X,u),z:mix(z,Z,u),yaw:PI*((back?2:1)+turn),
    height:.5*gravity*flight*(flying-flight),land,switchFoot,turn}
}
function followSquares(p,F,visible){
 const pose=t=>{
    const a=skipping(t),[x,z]=F.at(a.x,a.z);
    return {x,z,y:seamY+.056,yaw:F.a+a.yaw,speed:0,distance:0,look:.05,watch:0,step:a}
 };
 crossing(p,{area:'school',name:'Ada',act:'跳过第九个格子',group:'school yard'},
    [F.at(...square(0)),F.at(...square(8))],{
       person:'child',jacket:0xd97032,scale:.946,pose,visible,range:21,limit:68,
       carryItem:(p,root)=>{
          const joint=name=>root.getObjectByName(root.name+'_'+name);
          const hips=joint('Pelvis'),ribs=joint('Ribs'),head=joint('Head');
          const sides=[-1,1].map(s=>{
             const leg=n=>joint((s<0?'R_':'L_')+n);
             return {s,arm:reachArm(root,root,s,root.name),wrist:leg('Wrist'),hip:leg('Hip'),knee:leg('Knee'),foot:leg('Foot')}
          });
          return (t,c,o)=>{
             const {height,land,switchFoot:f}=o.step;
             const lift=height/root.scale.x,hipY=.679-.069*land;
             hips.position.set(.023*f,hipY+lift,.008);
             hips.rotation.set(0,0,.033*f);
             ribs.rotation.set(.109+.182*land,0,-.119*f);
             head.rotation.x=.264+.073*sin(t*3);
             for(let {s,hip,knee,foot}of sides){
                const fold=.5+.5*f*s,k=acos((hipY-.079)/.625);
                const bend=mix(k,.878,fold)+.899*height;
                hip.rotation.set(-bend,0,.076*s*fold);
                knee.rotation.set(2*bend+.172*fold,0,0);
                foot.rotation.set(-bend+.245*fold,0,0)
             }
             hips.updateWorldMatrix(true,true);
             for(let {arm,wrist,s}of sides){
                arm(.479*s,1.008+lift+.142*f*s,.143-.068*f*s,-.564,[s,-1,-.846]);
                wrist.rotateZ(1.057*s)
             }
          }
       }
    })
}

// One clean arc, a damped bounce through the net, then four dribbles
// back to the mark. The player catches the descending rebound in stride.
const x0=1.197,z0=8.035,angle=atan2(-x0,rim-z0),dx=sin(angle),dz=cos(angle);
const length=hypot(x0,rim-z0),reach=.315,release=1.486,flight=1.195,rad=.121;
const vy=(3.05-release)/flight+gravity*flight*.5;
const netSpeed=.777*(vy-gravity*flight);
const fall=sqrt(netSpeed*netSpeed+2*gravity*(3.05-rad));
const floorTime=(netSpeed+fall)/gravity,up=.627*fall,catchY=1.175;
const catchTime=flight+floorTime+(up+sqrt(up*up-2*gravity*(catchY-rad)))/gravity;
const carryZ=t=>length+.549*(1-Math.exp(-5.256*t))+.051*t;
const gather=carryZ(catchTime-flight)-reach;
const go=catchTime+1.028,reset=go+2.979;
export const shotPeriod=reset+2.416;
export function practice(t){
 const u=mod(t,shotPeriod),turn=ease(catchTime+.156,go-.086,u),home=ease(reset+.161,reset+.959,u);
 const yaw=angle+(turn+home)*PI;
 const out=ease(.286,catchTime,u),back=ease(go,reset,u);
 // Position and speed share the same cubic easing.
 const velocity=(a,b)=>{
    const i=(u-a)/(b-a);
    return i>0&&i<1?gather*6*i*(1-i)/(b-a):0
 };
 const s=gather*(out-back),x=x0+s*dx,z=z0+s*dz;
 const speed=velocity(.286,catchTime)+velocity(go,reset);
 const distance=gather*(out+back+2*floor(t/shotPeriod));
 let bx=0,y=catchY,bz=reach;
 if(u<flight){
    bz=mix(reach,length,u/flight);
    y=release+u*(vy-.5*gravity*u)
 }else if(u<catchTime){
    const f=u-flight,b=f-floorTime;
    bz=carryZ(f);
    y=b<0?3.05+f*(netSpeed-.5*gravity*f):rad+b*(up-.5*gravity*b)
 }else{
    const spin=ease(catchTime+.272,go,u)*(1-ease(reset,reset+.563,u));
    const f=mod(.5+4*max(0,min(1,(u-go)/(reset-go))),1);
    const dribble=rad+4*.837*f*(1-f);
    bx=-.315*spin;
    bz=reach-.117*spin;
    y=mix(mix(catchY,dribble,spin),release,ease(shotPeriod-.49,shotPeriod,u))
 }
 const ball=u<catchTime?[x0+bz*dx,y,z0+bz*dz]:
    [x+sin(yaw)*bz+cos(yaw)*bx,y,z+cos(yaw)*bz-sin(yaw)*bx];
 return {u,x,z,yaw,distance,speed,ball,bx,y,bz}
}
function halfCourt(p,F,visible){
 const ball=schoolBall(p,0xdf6729,'practice ball');
 const pose=t=>{
    const a=practice(t+6.174),[x,z]=F.at(a.x,a.z);
    return {x,z,y:yardY,yaw:F.a+a.yaw,speed:a.speed,distance:a.distance,watch:0,look:0,play:a}
 };
 const now=crossing(p,{area:'school',name:'Remi',act:'投篮，接反弹，再运回白线',group:'school yard'},
    [F.at(x0,z0),F.at(0,rim+.47)],{
       person:'child',jacket:0x387a67,scale:1.074,pose,visible,range:24,limit:71,
       carryItem:(p,root)=>{
          const band=root.getObjectByName(root.name+'_Head');
          carry(p,band,'Court · striped band',q=>{
             q.post(0,.123,-.015,.033,.119,0xbc432b,cloth,22);
             q.post(0,.132,-.015,.007,.12,0xf5dfaa,cloth,22)
          });
          const left=reachArm(root,root,1,root.name),right=reachArm(root,root,-1,root.name);
          return (t,c,o)=>{
             const {u,bx,y,bz,ball:b}=o.play;
             ball.position.set(...F.p(b[0],yardY+b[1],b[2]));
             ball.rotation.set(-24*PI*u/shotPeriod,F.a+angle,.262,'YXZ');
             if(u<catchTime){
                band.rotation.x=-.569*ease(.99,2.612,y);
                const high=1.404-.788*ease(.351,.63,u);
                if(u<.63||u>catchTime-.396){
                   const h=u<.63?high:.769+.303*ease(catchTime-.396,catchTime,u);
                   left(.118,h,.306,-1.876);right(-.118,h,.306,-1.876)
                }
             }else{
                const s=root.scale.x;
                if(bx>-.144)left((bx+.118)/s,(y-.047)/s,bz/s,-1.452);
                right((bx-.118*(1+bx/.315))/s,max(.706,(y-.039-bx*.578)/s),bz/s,-1.292)
             }
          }
       }
    });
 p.ticks.push(()=>{ball.visible=now.root.visible})
}
export function schoolGames(p,yard,visible){
 followSquares(p,move(yard,15.116,1.8,.077),visible);
 halfCourt(p,yard,visible)
}
