// Local x follows the row south along the quay. Positive z looks out
// across the river. Each stair has only one grade, even near a landing.
import {road} from './layout.js';
const {abs,cos,sin,max,min}=Math;
export const levels=[road+.105,road+4.189,road+4.189+3.647];
export const rooms=['margot','aurora','guestriver'];
export const indoors=k=>rooms.includes(k)||k==='innstairs';
export const flights=[
 {x:-5.767,start:-1.888,end:-8.902,n:24,floor:0},
 {x:-4.146,start:-8.902,end:-2.462,n:22,floor:1}
];
export const margin=-3.352,depth=-10.584;
export const streetDoor=-1.66525;
export const lampBay=1.66525;
export const third={x:lampBay,z:.559};
export function flightsHeight(t,z){
 const k=min(1,max(0,(z-t.start)/(t.end-t.start)));
 return levels[t.floor]*(1-k)+levels[t.floor+1]*k
}

function obstacle(o){
 const c=cos(o.a),s=sin(o.a),w=o.w/2,d=o.d/2;
 return (x,z,r)=>{
    const X=x-o.x,Z=z-o.z;
    const u=max(0,abs(X*c-Z*s)-w),v=max(0,abs(X*s+Z*c)-d);
    return u*u+v*v<r*r
 }
}

export function floorplan(F,w,d){
 const items=[[],[],[]];
 function add(layer,list){
    for(const o of list)items[layer].push(obstacle(o))
 }
 const local=(x,z)=>[z-F.z,F.x-x];
 function probe(x,z,h,r){
    const [u,v]=local(x,z);
    // The room has one projecting bay on the middle floor only.
    const oriel=abs(h-levels[1])<.6&&abs(u-lampBay)<1.242-r;
    if(oriel&&v>1.428-r)return null;
    if(v< -d-.04-r||abs(u)>w/2+.02+r||!oriel&&v>.309+r)return;
    if(v<=depth+r||abs(u)>=w/2-.19-r)return null;
    // The only way off the public pavement is the double door.
    if(v>-.271-r&&!oriel){
       if(abs(u-streetDoor)>.942-r||h>levels[0]+.4)return null;
       return ['margot',levels[0]]
    }
    let n=h>levels[2]-.63?2:h>levels[1]-.63?1:0;
    const a=flights[0],b=flights[1];
    if(u<margin){
       const left=u< -4.956;
       const side=abs(u+4.956);
       // The first step and the top of the return flight are stacked.
       // Keep the visitor on the floor they entered from.
       if(v<=a.end)n=1;
       else if(!(v>a.start&&n===0||v>=b.end&&n===2)){
          if(side<r+.042||u>=margin-.066-r||u<=-6.482+r)return null;
          const y=flightsHeight(left?a:b,v);
          if(!left&&v>b.end||left&&v>a.start||abs(y-h)>.42)return null;
          return ['innstairs',y]
       }
    }
    if(abs(h-levels[n])>.54)return null;
    // The stair hall has separate doorways at its foot, the far
    // landing and the guest landing. The solid wall never moves.
    if(abs(u-margin)<r+.083){
       const [lo,hi]=n===0?[-1.93,-.252]:n===1?[-10.427,-8.787]:[-2.334,-.386];
       if(v<=lo+r||v>=hi-r)return null
    }
    if(n===2 && (u>=-.078-r||v< -4.827+r))return null;
    if(n>0&&v>-.343-r&&!oriel)return null;
    for(const hit of items[n])if(hit(x,z,r))return null;
    return [rooms[n],levels[n]]
 }
 return {F,local,add,probe}
}
