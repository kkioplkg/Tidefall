// All dimensions here are in the same metres as the survey of the island.
// A single public room crosses the northern support of the tower. Neither
// walking in, nor leaving through its other doors changes the game clock.
export const scales={
   x:-204.13,z:-590.81,w:89.74,d:28.37,corner:3.85,
   west:-249,east:-159.26,north:-600.612,south:-580.994,
   floor:4.59,slab:9.707,roof:10.09,
   balance:[-204.13,-595.727],opening:3.04
};
export const seal={x:-246.492,z:scales.south};
export const pressDesk={x:-166.753,z:scales.south-3.716};
export const docks=[
   {name:'basin',x:scales.west,z:-591.83,side:-1,quay:-267.51,gate:-286.5,col:0xff9961,segments:[15,16]},
   {name:'seeds',x:scales.east,z:-585.73,side:1,quay:-151.21,gate:-133.43,col:0x70efc6,segments:[3,4]}
];
export const hallPath=[
  [docks[0].gate,docks[0].z],[-238.67,docks[0].z],[-227.13,-591.83],
  [-213.55,-588.96],[-196.77,-588.96],[-177.39,-585.73],[docks[1].gate,docks[1].z]
];
export function inScales(x,z,pad=0){
   return x>=scales.west+pad&&x<=scales.east-pad&&z>=scales.north+pad&&z<=scales.south-pad
}
export function onScales(x,z,pad=.453){
   if(z<scales.north||z>scales.south||x<docks[0].quay||x>docks[1].quay)return false;
   if(inScales(x,z,pad))return true;
   for(const b of docks){
      if((x-b.x)*b.side>=-pad-.001&&Math.abs(z-b.z)<scales.opening-pad)return true
   }
   return false
}
export const rainDoor={x:-241.18,r:2.734,inner:scales.south,outer:scales.z+scales.d*.5};
export const underRainDoor=(x,z)=>Math.abs(x-rainDoor.x)<rainDoor.r+.37&&z>=rainDoor.inner-.34&&z<rainDoor.outer+.59;
export const belowArch=(x,z)=>underRainDoor(x,z)||inScales(x,z,-.15)||docks.some(q=>Math.abs(x-q.x)<1.94&&Math.abs(z-q.z)<scales.opening+.25);

// A row of brass pendants marks each roof vault. Also used for the
// corresponding pools and blurred highlights in the terrazzo below.
export const ceiling={pitch:scales.w/13,mid:(scales.north+scales.south)/2,rack:6.153,roofLamp:4.031,wallLamp:3.882};

const {min,max,exp,sin}=Math;
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
// A compensating suspension keeps the two pans level. The ratchet
// releases one weight per tooth. Settling oscillations decay in place.
export function weightFrame(elapsed,reverse){
   const t=max(0,elapsed),u=reverse?1:-1;
   let angle=0,count=0;
   const values=[];
   for(let i=0;i<6;i++){
      const hi=reverse?5-i:i,dt=t-.2-.19*hi;
      const bit=min(1,max(0,dt/.19));
      const stage=reverse?1-smooth(bit):bit*bit;
      values.push(stage);
      count+=stage>.998?1:0;
      angle+=stage
   }
   const after=max(0,t-1.34),over=-u*sin(after*9.12)*exp(-after*2.585)*(1-smooth((after-.997)/.222));
   const rate=angle/6;
   return {count,values,arm:(rate-.5)*.164+.017*over,
     dial:(.5-rate)*2.292-.196*over,key:u*(.856-1.712*smooth((t-.027)/.376))};
}
