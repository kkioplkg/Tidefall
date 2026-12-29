// The two boarding gates sit on surveyed quay faces. The vessel follows
// a metre-parametrised curve; its bow points to -Z in its own frame.
import {gauge,link,road} from './layout.js';
import {frame,chord} from './mesh.js';
import {thread} from './boulevard.js';
import {clamp,ease} from './weather.js';
const {sin,cos,PI,atan2,abs,hypot,min,max}=Math;
const station=(s,name,tag,id)=>{
 const j=gauge.findIndex(([t])=>t>s);
 const [a,,x]=gauge[j-1],[b,,X]=gauge[j];
 const Q=chord([x,-a],[X,-b]),F=frame(...Q.at(Q.len*.5),Q.a);
 const [u,v]=F.at(-.133,3.219);
 return {name,tag,id,F,s:(a+b)/2,centre:Q.len*.5,seg:a,at:F.at(0,-8.314),x:u,z:v};
};
export const piers=[station(132,'柳岸渡口','WILLOW','quay'),station(1006,'新城渡口','DUNE','ferry')];
export const mooring=(i=0)=>{
 const k=piers[i],{F}=k;
 return {x:k.x,z:k.z,y:road+1.67,a:F.a,b:-.173,fov:72,shift:.526}
};
const A=piers[0].F,B=piers[1].F,mid=link.len*.5;
export const voyage=thread([piers[0].at,A.at(12,-8.314),A.at(33,-10.642),
 [51,-195],[13,-272],[-18,-359],[-52,-449],link.at(mid,-64),link.at(mid,-27),
 link.at(mid,0),link.at(mid,24),link.at(mid,61),[-266,-675],[-356,-764],[-432,-859],
 B.at(-93,-33.352),B.at(-54,-13.24),B.at(-21,-8.593),B.at(-9.8,-8.314),piers[1].at],true);
// The pilot holds the centre of the large arch. Look ahead progressively
// on bends. Travel at 10.9 m/s after casting off, coasting into the quay.
const ramp=11.5,stretch=voyage.len/10.9+ramp;
export const cruiseTime=stretch+4.74;
export function navigation(seconds,out=true){
 const t=clamp(seconds-2.27,0,stretch),u=min(t,stretch-t);
 const b=min(u,ramp),i=b/ramp;
 const e=ramp*(i**3-.5*i**4)+max(0,u-ramp);
 const w=t>stretch*.5?voyage.len-10.9*e:10.9*e,dist=out?w:voyage.len-w;
 const r=voyage.at(dist),L=voyage.at(max(0,dist-5.3)),R=voyage.at(min(voyage.len,dist+5.3));
 const a=atan2(-(R.z-L.z),R.x-L.x)-PI*.5,fwd=out?1:-1;
 return {x:r.x,z:r.z,a,speed:ease(0,ramp,u),dist,fwd,
   wake:[-sin(a)*fwd,-cos(a)*fwd],roll:clamp(atan2(sin(L.a-R.a),cos(L.a-R.a))*.077,-.023,.023)};
}
export function deckMotion(o,t){
 const {a,x,z,speed,fwd,roll}=o;
 const bob=.036*sin(.948*t)+.018*cos(1.482*t)+speed*.051;
 return {a,x,y:bob,z,roll:roll+.009*sin(.713*t),pitch:fwd*(speed*.008+.0041*cos(.963*t))}
}
export function fromBow(o,t,look=0,nod=0){
 const {x,y,z,a,roll,pitch}=deckMotion(o,t);
 // Unobstructed forward well on either end of the boat.
 const displacement=-o.fwd*5.783,heading=a+(o.fwd<0?PI:0);
 const out=o.fwd>0,d=o.dist;
 const lower=ease(331.,441.,d)*(1-ease(484.,566.,d));
 const glance=out?ease(348.,671.,d)*(1-ease(849.,1046.,d)):0;
 const pitchUp=out?.156*ease(103.,361.,d)-.196*lower+.138*glance-.116*ease(787.,1046.,d):0;
 return {x:x+sin(a)*displacement,y:y+2.682-pitch*displacement,z:z+cos(a)*displacement,
    a:heading-.253*glance+look,b:clamp(.095+pitchUp+nod,-1.28,1.35),shift:.463,roll:.3*roll*o.fwd}
}
export function stopNear({x,z,level}){
 if(level!=='street')return -1;
 return piers.findIndex(p=>hypot(x-p.x,z-p.z)<3.051)
}

