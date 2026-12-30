import * as T from 'three';
import {frame,bronze,wood} from './mesh.js';
import {part,building,ink,brass} from './streetkit.js';
import {parked,pushBike} from './town-bike.js';
import {session,localBody,peopleBounds} from './parade.js';
import {visitor} from './visiting.js';
import {bench} from './belongings.js';
import {promenadePosition,contact,walker} from './visitors.js';
import {footing} from './footing.js';
import {road} from './layout.js';
import {boulevard} from './paved-streets.js';
import {reachArm} from './reach-arm.js';
const {PI,cos,sin}=Math;
const tea=0x8d603c,dark=0x364741;

// A smaller lantern with a copper shield. The underside of the shade
// lights the cobbles. The far end of the fitting stays below the boughs.
export function underLamp(p,q){
 const {x,z}=q.F,H=4.738;
 q.post(0,-.049,0,.243,.253,ink,49,9,.232,q.shell);
 q.post(0,.188,0,.672,.17,dark,49,9,.128,q.shell);
 q.post(0,.831,0,H-.893,.098,ink,49,9,.053,q.shell);
 for(let h of [.244,.843,H-.58,H-.137])q.post(0,h,0,.052,h<1?.171:.094,brass,bronze);
 q.post(0,H-.087,0,.151,.097,brass,bronze,9,.218);
 q.post(0,H+.033,0,.069,.286,dark,49,10);
 q.bulb(0,H+.241,0,.348,.396,.348,[17.24,5.722],0xffb663,q.shell,.844);
 for(let j=0;j<4;j++){
    const a=j*PI/2+PI/4;
    q.post(.247*cos(a),H+.077,.247*sin(a),.397,.021,dark);
 }
 q.post(0,H+.435,0,.071,.393,dark,49,10,.354,q.shell);
 q.post(0,H+.502,0,.168,.369,tea,bronze,10,.082,q.shell);
 q.post(0,H+.664,0,.121,.067,brass,bronze,9,.021);
 q.light(0,H+.097,0,3.763,8.738,0xffbb72,[17.24,5.722],true);
 p.gardens.take(x,z,1.263,.313,'白榆下的灯')
}

function walkHome(p){
 const spirit=walker();
 const {root}=spirit,shade=localBody(p,root,.141);
 root.traverse(o=>{if(o.isMesh)o.castShadow=false});peopleBounds(root);
 const left=reachArm(root,root,1,'Olivier');
 const bike=pushBike(p);
 const {base}=bike;
 const dx=.483,dz=-.115;
 base.position.set(dx,0,dz);root.add(base);p.scene.add(root);
 const feet=footing(p,root),spot=contact(p);root.visible=spot.visible=false;
 // The early and late turns are completely within the bicycle lane.
 const pace=1.091,from=699.87,to=1104.3,wait=7.61;
 const offset=(to-from)/pace+1.5+wait+(to-827.22)/pace+.75-12;
 const job={route:p.boulevard.drive,a:from,b:to,
    v:boulevard.cycle+1.25,width:.226,pace,y:road+.064,wait,offset};
 const position=t=>promenadePosition(job,t);
 const handle=[dx-.224,1.066,dz+.337];
 const held=new T.Object3D();held.name='Left grip';held.position.set(.337,1.033,.224);
 base.add(held);
 const present=q=>q.m>422&&q.m<1239&&q.rain<.064;
 const tick=(q,t)=>{
    const o=position(t);
    root.position.set(o.x,o.y,o.z);
    const d=p.camera.position.distanceToSquared(root.position);
    root.visible=d<87**2&&present(q);
    spot.visible=feet.o.visible=false;
    if(!root.visible)return;
    root.rotation.y=o.yaw;
    spirit.tick(t+8.331,o);shade(q);
    root.updateWorldMatrix(true,true);
    left(...handle,-1.081);
    bike.roll(o.distance);
    feet.place(q,o.y);
    spot.visible=d<35**2;spot.position.set(o.x,o.y+.014,o.z);
 };
 p.pushing={root,bike,position,held,present,tick};
 p.ticks.push(tick)
}

export function resting(p){
 const set=building(p,frame(0,0),'elm-rest','city',road+.054);
 const place=(s,v,angle=0)=>{
    const f=p.boulevard.drive.at(s);
    return part(set,...f.at(0,v),f.a+angle)
 };
 const q=place(814,-4.51,PI);
 bench(q,{length:2.338,sit:'',c:tea});
 const present=t=>t.m>645&&t.m<1188&&t.rain<.041;
 for(let s of [-1,1]){
    const b=q.sub(s*.497,.014,-s*.186);
    session(p,visitor(p,s<0?5:6,s<0?'speaking':'listening'),b.F,{y:q.Y+.008,
       light:.17,present,offset:s<0?4.213:9.11,cut:45})
 }
 q.trim(0,.741,.631,1.717,.045,.318,tea,wood);
 for(let s of [-1,1])q.post(.697*s,-.005,.626,.72,.032,ink);
 q.stop(0,.624,1.76,.332,'长椅边的茶架');
 // The vacant seat is two trees further up.
 bench(place(846.773,-4.557,PI),{sit:'在白榆下看河',length:1.857,c:tea});
 const rack=place(823,4.667);
 for(let u of [-1.58,1.58]){
    for(let i of [-1,1])rack.post(u,.003,.304*i,.748,.028,dark);
    rack.line([u,.749,-.309],[u,.749,.309],.031,dark,49);
    rack.stop(u,0,.066,.679,'停放架')
 }
 rack.line([-1.57,.585,0],[1.57,.585,0],.019,ink,49);
 parked(rack.sub(-.56,.333,.083),0x32635e,true);
 parked(rack.sub(.509,-.306,PI+.094),0xb48239);
 rack.story(-1.167,-.269,'看看车架上的铜牌',(_,say)=>say('“每周三，桥那头有人帮你补车胎。”　下面还有一行，“没带伞的话，门边那把可以拿走。”',5400),1.331);
 rack.trim(-1.569,.616,0,.089,.201,.391,brass,bronze);
 set.finish(193);
 walkHome(p)
}
