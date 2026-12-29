// Jetty datum is shared by walking, collision, the loan desk and the
// boat. Local v increases towards the open, north-eastern side of the lake.
import {road} from './layout.js';
import {bankHeight,landing} from './reserve.js';
const {PI,cos,sin,abs,hypot,min,max}=Math;
export const timber={x:-617.237,z:-101.264,a:PI-.644,h:road+.09};
export const launch={u:10.5,half:1.369,end:22.686,level:.923,yaw:-.644};
export const moored=[{u:7.993,v:20.881},{u:13.061,v:19.778}];
const C=cos(timber.a),S=sin(timber.a);
export const shore=(u,v)=>[timber.x+C*u+S*v,timber.z-S*u+C*v];
export function localPier(x,z){
 const a=x-timber.x,b=z-timber.z;
 return [a*C-b*S,a*S+b*C]
}
export function deckLevel(v){
 const t=min(1,max(0,(v-2.6)/14.4));
 return timber.h+(launch.level-timber.h)*t
}
export function access(x,z){
 if(x< -659||x> -567||z< -146||z> -67)return;
 const [u,v]=localPier(x,z);
 if(v>2.616){
    if(v<=launch.end+.051&&abs(u-launch.u)<launch.half+.05)
       return ['slip',deckLevel(v)];
    return
 }
 if(v>=-2.557&&u>=-33.054&&u<=30.122)return ['boatshed',timber.h];
 if(v>=-9.522&&abs(abs(u)-22.5)<1.423)return ['boardwalk',timber.h]
}
export function reservedShore(x,z,r=0){
 if(x< -663||x> -568||z< -151||z> -60)return false;
 const [u,v]=localPier(x,z);
 return (u>=-33.51-r&&u<=30.412+r&&abs(v)<3.231+r)||
    (abs(abs(u)-22.5)<2.191+r&&v> -27.237-r&&v<0)||
    (abs(u-launch.u)<4.292+r&&v>0&&v<23.419+r)
}
// A conservative disc keeps any heading clear of the island, reeds,
// piers and moored boats. The short, scripted cast-off owns the berth.
export function openLake(x,z,pad=0){
 if(x< -682+pad||x> -244-pad||z< -453+pad||z> -61-pad||bankHeight(x,z)>-.802-pad*.72)return false;
 if(abs(z-landing.z)<landing.d/2+3.3+pad&&abs(x-landing.x)<10.979+pad)return false;
 if(x< -551&&z> -163){
    const [u,v]=localPier(x,z);
    if(abs(u-launch.u)<3.857+pad&&v<launch.end+2.39+pad)return false;
    for(const t of moored)if(abs(t.u-u)<3.236+pad&&abs(t.v-v)<4.842+pad)return false
 }
 return true
}
export const startAt=shore(moored[0].u,moored[0].v);
export const clearAt=shore(moored[0].u,26.662);
export function atPontoon(p){
 return p.place==='slip'&&hypot(p.x-startAt[0],p.z-startAt[1])<3.893
}
