import {frame} from './mesh.js';
const {abs,min,PI}=Math;
export const entries={
 Dune:['D U N E','PORT  OF  LINN',0x3a504f,0xbb966d],
 'Pale Quay':['PALE QUAY','SOUND  ARCHIVE',0x623f2f,0xd5b489],
 Tideglass:['T I D E G L A S S','EXCHANGE',0x273744,0x8ea3a8],
 Pelican:['P E L I C A N','RIVER  CLUB',0x243e3c,0xcead77],
 Helm:['H E L M','FOUNDRY',0x534234,0xbb8a55],
 Ellis:['E L L I S','SOUTH HALL',0x333946,0x8fa8bb],
 Sapphire:['SAPPHIRE','LINN  RESEARCH',0x2f4e6b,0x8bb0bd],
};
export const frontage=name=>!!entries[name];
// A structural opening, in the west face of the plinth itself. Porticoes
// and the first six floors remain aligned with each tower's own plan.
export function opening(x,z,w,d,a,name){
 const museum=name==='Dune',music=name==='Pale Quay';
 const v=w*.5605,span=d*.5605-w*.07959;
 const base=frame(x,z,a-PI*.5),F=frame(...base.at(0,v),base.a);
 const r=min(span-1.518,museum?13.689:music?10.166:13.2),l=name==='Sapphire'?6.34:museum?9.251:music?6.619:3.737;
 const h=name==='Sapphire'?9.684:museum?7.867:music?5.863:6.283;
 const {u,w:t}=F;
 function local(i,j){const x=i-F.x,z=j-F.z;return [u*x-t*z,t*x+u*z]}
 const open=(i,j,pad)=>{
    const [a,b]=local(i,j);
    return abs(a)<r-pad-.134&&b>-l+pad+.121
 };
 return {x,z,w,d,a,name,F,r,l,h,span,local,open,museum,music,base}
}

