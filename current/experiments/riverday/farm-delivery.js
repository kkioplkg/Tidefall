// A bidirectional float with no turnaround circle. Its first delivery
// follows the same splines as the public walk. No pathfinding on tick.
import * as T from 'three';
import {road} from './layout.js';
import {contact} from './visitors.js';
import {Draw,frame,wood,solid,belt,bronze,porcelain} from './mesh.js';
import {thread} from './boulevard.js';
import {ink,part,building,paper,brass} from './streetkit.js';
import {pearMark,pear,crate,frameGreen as green,linen} from './tender.js';
const {sin,cos,abs,PI,min,max}=Math;
export const times={leave:318,reach:356,back:376,home:414};
const fade=(a,b,u)=>{
 const v=max(0,min(1,(u-a)/(b-a)));
 return v*v*(3-2*v)
};
export function deliveryRoad(trails){
 const P=[[-991.76,-141.98],[-991.76,-148.42],[-989.84,-152.77],[-985.38,-155.11],[-967,-155],[-939,-156],[-907,-155],[-889.87,-155],[-885.46,-152.87]];
 function returning(path,t,stop){
    for(;t>stop;t-=7.28){
       const {x,z}=path.at(t);P.push([x,z])
    }
 }
 returning(trails[10],553,4);
 P.push([-460.43,11.775]);
 returning(trails[8],329,14);
 P.push([-134,5.1],[-124,5.34],[-108,8.93],[-91,9],[64,9],[82.3,8.96],[90.72,6.14],[93.854,.34],[94.081,-25],[93.021,-48],[93.05,-61.37]);
 return thread(P)
}
// Linear cruise between two short acceleration ramps. Time skips and
// arriving from a bookmark select the same position as a continuous trip.
export function distanceFraction(minute){
 const {leave,reach,back,home}=times;
 const m=(minute%1440+1440)%1440;
 if(m<leave||m>=home)return 0;
 if(m>=reach&&m<back)return 1;
 const k=m<reach?(m-leave)/(reach-leave):(home-m)/(home-back);
 const r=.043;
 if(k<r)return k*k/(2*r*(1-r));
 if(k>1-r)return 1-(1-k)**2/(2*r*(1-r));
 return (k-r*.5)/(1-r)
}
// Extrude the float from rounded horizontal sections. The glazing
// and the outer shell share the same radiused corners and slope.
function hull(x,w,d,r){
 const loop=[];
 for(let k=0;k<4;k++){
    const u=x+(w*.5-r)*(k===0||k===3?1:-1),v=(d*.5-r)*(k<2?1:-1);
    for(let i=0;i<=5;i++){
       const a=(k+i/5)*PI/2;
       loop.push([u+r*cos(a),v+r*sin(a)])
    }
 }
 return loop
}
export function van(p){
 const path=deliveryRoad(p.trails);
 const o=p.group('Sunnybank · early milk float');
 const shell=building(p,frame(0,0),'milk-float','old',0);
 const q=part(shell),paint=0x3a6b63,dark=0x263d3a;
 const shellTrim=(x,w,d,r,y,h,c,m=49)=>solid(q.shell,hull(x,w,d,r),y,y+h,c,m);
 shellTrim(0,2.68,1.312,.246,.071,.149,dark);
 shellTrim(0,2.93,1.484,.34,.212,.071,ink);
 shellTrim(0,2.956,1.507,.345,.276,.083,linen,porcelain);
 shellTrim(0,2.941,1.457,.345,.357,.119,paint);
 shellTrim(0,2.914,1.486,.34,.461,.034,brass,bronze);
 q.box(0,.473,0,1.441,.066,1.256,0x8c6a47,wood);
 const lamps=[new Draw('Sunnybank · inbound'),new Draw('Sunnybank · outbound')];
 for(let s of [-1,1]){
    const a=q.sub(s*1.022,0,s*PI/2);
    const nose=(x,y,w,d,r)=>({ring:hull(x*s,w,d,r),y});
    const K=[nose(1.074,.48,.783,1.416,.324),nose(1.082,.88,.806,1.42,.327),
       nose(1.064,1.029,.753,1.37,.304),nose(.955,1.412,.59,1.271,.254)];
    for(let j=1;j<K.length;j++)belt(q.shell,K[j-1].ring,K[j].ring,K[j-1].y,K[j].y,
       [paint,paint,linen,0x384b48][j],[0,49,porcelain,1][j]);
    shellTrim(s*.959,.603,1.278,.241,1.405,.031,brass,bronze);
    for(let y of [.587,.617,.647,.677])a.trim(0,y,.467,.36,.012,.009,ink,49);
    a.line([0,.83,.443],[0,.83,.494],.157,brass,bronze,24);
    a.line([0,.83,.495],[0,.83,.501],.131,linen,porcelain,22);
    pearMark(a,0,.817,.503,.177,green);
    a.line([0,1.237,.323],[0,1.237,.386],.068,ink,49,14);
    a.line([0,1.237,.386],[0,1.237,.393],.038,0x668780,1,12);
    for(let side of [-1,1]){
       const l=side*.423;
       a.post(l,-.019,0,.162,.214,ink,49,12,.236);
       a.post(l,.004,0,.042,.228,0xa88350,bronze,12);
       a.line([l,.737,.408],[l,.737,.476],.125,dark,49,16);
       a.line([l,.737,.474],[l,.737,.485],.1,brass,bronze,16);
       for(let j=0;j<2;j++){
          const c=(j?1:-1)===s?0xffebbc:0xed553a;
          a.line([l,.737,.485],[l,.737,.496],.081,c,2,16,.08,lamps[j]);
          a.bulb(l,.391,.425,.174,.046,.021,[0,24],c,lamps[j],.631)
       }
    }
    const b=q.sub(0,s*.655,s>0?0:PI);
    b.box(0,.591,0,1.428,.278,.081,linen,porcelain);
    b.trim(0,.73,0,1.538,.041,.096,brass,bronze);
    b.type(0,.527,.046,'SUNNYBANK',.117,1.316,{color:green,font:'narrow'});
    b.box(0,1.432,0,1.731,.083,.087,paint,49);
    b.trim(0,1.281,.031,1.429,.054,.062,green,49);
    for(let i of [-1,1]){
       b.trim(i*.697,.991,0,.063,1.109,.068,linen,49);
       b.trim(i*1.048,.709,.057,.327,.329,.031,paint,49);
       pearMark(b,i*1.048,.698,.084,.221,paper)
    }
 }
 shellTrim(0,2.607,1.409,.29,1.43,.07,linen,porcelain);
 shellTrim(0,2.477,1.364,.293,1.492,.066,paint);
 for(let i=-4;i<=4;i++)q.trim(0,1.572,i*.141,1.528,.019,.121,0x2c4446,1);
 // Identical cartons, including the pear-shaped linocut on the side.
 const load=building(p,frame(0,0),'milk-float-load','old',0);
 for(let i of [-1,1])for(let j of [-1,1]){
    const b=part(load,i*.348,j*.362,j<0?PI:0,.517);
    crate(b,'');
    crate(b.sub(0,.007,0,.265),'BRIO',pear);
    b.trim(0,.598,0,.636,.058,.446,0xb7814b,wood)
 }
 function mesh(d,cast=false){
    return p.add(d,{parent:o,role:'milk-float',layer:false,cast})
 }
 const body=mesh(shell.shell,true),decals=mesh(shell.detail);
 const cartons=[mesh(load.detail),mesh(load.tiny)],lit=lamps.map(d=>mesh(d));
 const pad=contact(p),berths=[0,path.len].map(d=>{
    const {x,z,a}=path.at(d);
    const pr={x,z,a,w:2.987,d:1.531,label:'送货车',away:true};
    p.props.push(pr);return pr
 });
 const state=p.farm.van={o,path,body,cartons,lit,berths};
 p.ticks.push((clock,t)=>{
    const m=clock.m,s=distanceFraction(m),outbound=m<times.reach||m>=times.home;
    const f=path.at(path.len*s),x=f.x,z=f.z;
    const moving=s>0&&s<1;
    const person=p.farm.walker;
    let lift=0;
    // Only the player in the lane can prompt a yield. The camera,
    // including a low fly-by, never pushes the delivery off its route.
    const parked=berths[s===1?1:0];
    if((moving||parked.away)&&person&&person.h<6){
       const dx=person.x-x,dz=person.z-z;
       const a=abs(dx*f.u-dz*f.w),l=abs(dx*f.w+dz*f.u);
       if(moving||a<2.014&&l<1.269)lift=2.503*(1-fade(2.4,11.9,a))*(1-fade(1.33,2.16,l))
    }
    const rise=fade(317,318,m)*(1-fade(414,415,m));
    o.position.set(x,road+.112+rise*(.296+.023*sin(t*2.409))+lift,z);
    o.rotation.y=f.a;
    const d=o.position.distanceTo(p.camera.position);
    berths[0].away=s>0||lift>.1;berths[1].away=s<1||lift>.1;
    pad.visible=d<146;
    pad.position.set(x,road+.118,z);
    pad.rotation.set(-PI/2,f.a,0,'YXZ');
    pad.scale.set(5.488+lift*.512,2.937+lift*.44,1);
    o.visible=d<425;
    decals.visible=d<155;
    for(let a of cartons)a.visible=m>=301&&m<360&&d<138;
    lit[0].visible=!outbound&&m<times.home;
    lit[1].visible=outbound&&m>=304&&m<times.reach;
    Object.assign(state,{m,loaded:m>=301&&m<360,moving,outbound,s,lift})
 })
}
