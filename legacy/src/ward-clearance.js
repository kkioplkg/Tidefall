// Shared ceiling envelope for the walker and both shoulder cameras.
// Return absolute height of the lowest usable headspace at this position.
import {siding} from './turnout-plan.js';
import {flickCeiling} from './last-show-plan.js';
import {leafCeiling} from './salt-leaf-plan.js';
import {cornerCeiling} from './dispatch-plan.js';
import {loftPlan} from './lofting-plan.js';
import {canalFace,towerGlass,sorterClearance} from './canal-plan.js';
import {loftLot,datum,lots} from './north-plan.js';
import {bower,bowerUnits as cuts,ribs} from './parallax-plan.js';
const {abs,max,min}=Math;
const hall=loftPlan(loftLot);
const parcels=lots();
const platforms=siding(parcels);
const film=flickCeiling(parcels),bake=leafCeiling(parcels[67]);
const eaves=canalFace(parcels[29]),column=towerGlass(parcels[49]);
function plantCover(x,z){
 const dx=x-eaves.x,dz=z-eaves.z,a=eaves.angle;
 const u=dx*Math.cos(a)-dz*Math.sin(a),v=dx*Math.sin(a)+dz*Math.cos(a);
 if(v>-.61&&v<2.814&&Math.abs(u)<eaves.w*.5+1.38){
    const leaf=Math.abs(Math.abs(u)-2.255)<1.209&&v>.47;
    return datum+(leaf?3.338:4.816)
 }
 if(Math.hypot(x-column.x,z-column.z)<2.443)return datum+5.126;
 return Infinity
}
const folds=cuts.map((u,j)=>({
  u,base:ribs(j,1,0)[1],head:ribs(j,1,1),rear:ribs(j,-1,1)
}));
function clearance(x,z){
    const [u,v]=bower.offset(x,z);
    if(u< -10.47||u>10.049||v< -2.616||v>6.415)return Infinity;
    const right=folds.findIndex(e=>e.u>u);
    const a=folds[right<0?6:max(0,right-1)],b=folds[right<0?7:max(1,right)];
    const f=max(0,min(1,(u-a.u)/(b.u-a.u)));
    const lead=v>=-.638?'head':'rear';
    const proj=(a,b)=>a+(b-a)*f;
    const head=proj(a[lead][1],b[lead][1]),base=proj(a.base,b.base),end=proj(a[lead][2],b[lead][2]);
    if(v>end+.525&&lead==='head')return Infinity;
    const fraction=min(1,max(0,(v+.638)/(end+.638)));
    const height=base+(head-base)*fraction;
    let cap=height-.48;
    if(abs(v+.638)<.553)cap=min(cap,2.247);
    for(let i=1;i<folds.length;i+=2){
       if(abs(u-folds[i].u)<.509)cap=min(cap,2.108+.177*abs(v+.638));
       if(abs(u-folds[i].u)<2.284&&abs(v+.638)<.494)cap=min(cap,2.053)
    }
    return datum+cap
}
export function wardHeadroom(x,z){
   if(z> -902&&z< -860&&x> -97&&x<1){
      const clearance=x< -53?film(x,z):bake(x,z);
      if(clearance!==Infinity)return datum+clearance
   }
   if(z< -912.886&&z> -916.59&&x> -108.431&&x< -88.532)return datum+(Math.abs(x+98.5)<4.235?4.83:Math.abs(x+98.5)>6?4.373:6.017);
   if(z< -887&&z> -912&&x>=-112&&x< -85)for(const b of platforms){
      const v=(b.x-x)*b.s;
      if(z<b.lo-.421||z>b.hi+.421||v<-.38||v>b.width+1.318)continue;
      return datum+(v>b.width-1.732?3.347:4.289)
   }
   if(x> -141&&x< -116&&z> -869&&z< -841)return datum+cornerCeiling(x,z);
   if(x>27&&x<38&&z> -700&&z< -695)return datum+sorterClearance(x,z);
   if(x>52&&x<72&&z< -674&&z> -790)return plantCover(x,z);
   if(x< -249&&z< -701&&z> -730)return datum+hall.ceiling(x,z);
   if(x>75&&x<99&&z> -611&&z< -586)return clearance(x,z);
   return Infinity
}
