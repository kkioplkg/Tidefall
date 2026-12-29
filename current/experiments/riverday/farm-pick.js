// The lower limb is trained onto a wire. Olivier lifts the pear a little
// before twisting it. His free hand still carries the bag from the market.
import * as T from 'three';
import {makePromenade} from '../../migration/People/Promenade/Promenade.mjs';
import {frame,wood,bronze,cloth} from './mesh.js';
import {neighbour,oak,brass,part,building} from './streetkit.js';
import {pear,fruit,leaf} from './tender.js';
import {reachArm} from './reach-arm.js';
import {session} from './parade.js';
import {ease} from './weather.js';

const {cos,sin,PI}=Math;
const warm=0xbe8a50,willow=0x896039;
function ladder(q){
 for(let x of [.754,-.754]){
    const z=-.39;
    q.line([x*.607,.037,z],[.169*Math.sign(x),2.438,.136],.039,warm,wood,7,.026);
    q.post(x*.607,0,z,.118,.056,0x4b4034,49,8,.044)
 }
 for(let j=1;j<=8;j++){
    const h=j*.263,half=.465-h*.121,z=-.397+h*.219;
    q.trim(0,h,z,half*2,.051,.101,oak,wood)
 }
 q.line([0,.014,.983],[0,2.434,.133],.042,willow,wood,8,.037);
 q.trim(0,2.419,.129,.453,.089,.144,warm,wood);
 for(let s of [-1,1]){
    q.line([.341*s,.989,-.176],[0,.965,.642],.012,brass,bronze,5);
    q.line([s*.253,2.411,.133],[s*.163,2.411,.133],.037,brass,bronze,7)
 }
 q.stop(0,.245,.889,1.36,'木梯')
}

export function bushel(q,r=.312){
 const n=19;
 const pt=(i,y,s=1)=>[cos(2*PI*i/n)*s*r,y,sin(2*PI*i/n)*s*r];
 q.post(0,0,0,r*.829,r*.747,willow,wood,14,r*.94);
 for(let j=0;j<n;j++){
    const a=2*PI*j/n;
    q.line(pt(j,0,.725),pt(j,r*.894),.014,warm,wood,5);
    for(let i=0;i<7;i++){
       const u=i/6,s=.744+.259*u,h=r*(.073+.813*u);
       q.line(pt(j,h,s),pt(j+1,h,s),r*.069,i%3?0xa67945:warm,wood,5)
    }
    if(j<13){
       const t=.712*(1-j/14);
       fruit(q,r*t*cos(2.4*j),r*(.828+.362*j/14),r*t*sin(2.4*j),r*.211,pear,7,q.tiny,true)
    }
 }
 for(let j=0;j<12;j++){
    const p=i=>[r*cos(i*PI/12),r*(.89+.85*sin(i*PI/12)),0];
    q.line(p(j),p(j+1),.016,warm,wood,5)
 }
}

function picker(q,present){
 const {p}=q;
 const target=[.24,1.827,.416];
 q.line([0,1.631,1.318],[.246,1.94,.425],.017,willow,wood,5,.007);
 for(let j=0;j<6;j++)leaf(q,.193,1.91,.535,.92*j,.216,.071,.101,0x608434);
 const k=part(building(p,frame(0,0),'picking-hand','old',0));
 const [u,v,w]=target;
 fruit(k,0,0,0,.059,pear,10,k.tiny,true);
 const rig=T=>{
    const body=makePromenade(T,{person:'neighbour',arrival:4.89});
    const root=body.root,head=root.getObjectByName('Olivier_Head');
    const grip=reachArm(root,root,1,'Olivier');
    const pearInHand=new T.Mesh(k.tiny.geometry(),p.wall);
    pearInHand.name='Sunnybank · the pear that turns';root.add(pearInHand);
    const pose={speed:0,distance:4.89,watch:1,look:.21};
    return {root,pearInHand,tick(t){
       const s=t%8.6;
       // Approach, hold, turn the stem. If it resists it stays on the spur.
       const hold=ease(.816,2.99,s)*(1-ease(5.36,7.03,s));
       const twist=ease(3.02,3.79,s)*(1-ease(4.807,5.25,s));
       const a=sin(hold*PI);
       pose.look=hold*.227-.134;
       body.tick(t,pose);
       head.rotateX(.117-.546*hold);
       root.updateWorldMatrix(true,true);
       grip(.303-.066*hold+.123*a,1.028+.747*hold+.038*twist,.257+.163*hold+.103*a,-1.224-.63*hold);
       pearInHand.rotation.z=.389*twist;
       pearInHand.position.set(u,v+.028*twist,w-.012*twist)
    }}
 };
 return session(p,rig,q.F,{cut:51,y:q.Y,offset:0,light:.104,present})
}
export function picking(q){
 // Leave the opening between rows four and five clear.
 const open=t=>t.rain<.116&&t.m>=497&&t.m<1053;
 const a=q.sub(23.692,.103,PI/2);
 const worker=picker(a,open);
 ladder(q.sub(23.773,1.857,1.275));
 bushel(q.sub(23.163,.137,.442));
 q.stop(23.163,.137,.568,.52,'梨筐');
 const b=q.sub(21.2,-.714,1.116);
 neighbour(b,0,0,0,'elder',{present:open,offset:7.31,range:19,focus:.524,fill:.89});
 b.trim(-.27,.183,.62,.739,.352,.46,willow,wood);
 for(let j=-2;j<=2;j++)b.bit(j*.131-.27,.173,.864,.113,.338,.028,oak,wood);
 b.trim(-.241,.372,.609,.726,.032,.497,0xecc587,cloth);
 b.stop(-.27,.62,.76,.477,'矮木箱');
 bushel(b.sub(-.29,.621,.261,.399),.239);
 q.story(22.812,-.483,'读梨筐上的字',(_,say)=>{
    say(worker.root.visible?'“托住它，轻轻转半圈。要是不肯松手，就让它在树上多晒两天。”':'筐里垫着一张旧报纸。用铅笔圈出来的那一栏，是周六的天气。',4900)
 },1.764);
 q.p.farm.pick=worker
}
