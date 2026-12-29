// The landing and the walk use the same local cross section. U increases
// upriver; V is positive on land. Only four measured gaps in Willow iron.
import {gauge,road,chord} from './layout.js';
import {frame} from './mesh.js';
const {abs,min,max,round}=Math;
export const quayStairs={wide:3.16,count:17,run:5.236,water:.486};
export const riverDeck={half:10.518,upper:4.332,steps:16,pitch:.312,
 at:7.1,width:3.368,edge:13.86,water:.6};
function cut(station,index){
 const j=gauge.findIndex(([s])=>s>station);
 const [seg,,x]=gauge[j-1],[s,,X]=gauge[j];
 const L=chord([x,-seg],[X,-s]),top=index===3;
 const F=frame(...L.at(L.len/2),L.a);
 // Remove exactly one bay for each old flight. On the new side only
 // the two outer bays remain. Their lamps stay on the original joints.
 const pitch=L.len/round(L.len/3.26),from=pitch,to=top?L.len-pitch:2*pitch;
 return {F,seg,index,top,from,to,lo:from-L.len/2,hi:to-L.len/2,
    local:(i,k)=>L.uv(i,k).map((n,t)=>t?n:n-L.len/2)}
}
export const bankGates=[8,26,44,1024].map(cut);
const old=quayStairs,deck=riverDeck;
export function bankFloor(x,z,pad){
 if(!(z<1&&z> -55&&x>54&&x<77||z< -1006&&z> -1042&&x< -470&&x> -507))return;
 for(const k of bankGates){
    const {F,top,hi,lo}=k,dx=x-F.x,dz=z-F.z;
    const u=dx*F.u-dz*F.w,v=-(dx*F.w+dz*F.u);
    const r=pad+.096;
    if(v<-.84||v>14.02||abs(u)>11.2)continue;
    if(v<r+.16){
       // On the landward approach other parts of the railing and the
       // bridge keep their usual clearance. No jump through the wall.
       if(u<lo+r||u>hi-r)continue;
       return ['quaywalk',road]
    }
    if(!top){
       const t=(u-hi)/old.run;
       if(u<lo+r||u>hi+old.run+2.566-r||v>old.wide-r)continue;
       if(t>0&&v<r+.236)continue;
       if(t<=0&&v<r+.214&&(u<=lo+r+.09||u>=hi-r-.06))continue;
       return ['oldsteps',road+(old.water-road)*min(1,max(0,t))]
    }
    const a=abs(u),{upper,edge,width,steps,pitch}=deck;
    if(a>deck.half-r||v>edge-r)continue;
    const foot=upper+steps*pitch,near=abs(a-deck.at);
    if(v<upper-r||a<deck.at-width*.5-r&&v<foot-r)return ['quaywalk',road];
    if(v>foot+r+(a<deck.at-width*.5?.232:0))return ['lowbank',deck.water];
    if(near>width*.5-r)continue;
    const t=min(1,max(0,(v-upper)/(foot-upper)));
    return [t>=1?'lowbank':'quaywalk',road+(deck.water-road)*t]
 }
}
