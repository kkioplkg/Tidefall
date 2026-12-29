// The passenger drift is cut into the surveyed tower plinth. Real door
// apertures join two short gangways to the original island loop.
import {Press,ink,slate,iron,brass,tin,copper,ivory,metal,paving,light,clear,grate,concrete,lit,either} from './north-engine.js';
import {bevel} from './north-plan.js';
import {scales as A,docks,hallPath,ceiling,rainDoor} from './weigh-plan.js';
import {theatre,theatreSeat} from './weigh-theatre.js';
import {habitatFrame} from './weigh-cases.js';
import {seedWindow} from './weigh-bloom.js';
import {lanternRun} from './weigh-aquarium.js';
import {lineDial} from './weigh-dial.js';
import {certificates} from './weigh-arch.js';
import {weighScales} from './weigh-scales.js';
import {scalesElevation} from './scales-elevation.js';
import {latePress} from './late-press.js';
import {weighDoors} from './weigh-doors.js';
import {weighVaults} from './weigh-vaults.js';
import {opaque} from './north-visibility.js';
const {hypot,sin,cos,ceil,abs,min,max,PI,atan2}=Math;
const stone=0x4c4250,sill=0x382c32,cream=0xffd092,pine=0x204445;
const {slab,floor:f,roof,opening:r,x,z,w,d,north:N,south:S}=A;
const height=slab-f;
function curtain(kit,h,g,b){
   const a=b.side,heading=a*PI*.5;
   const obstacle=opaque(kit.scene);
   const local=(p,draw)=>p.place(b.x,f,b.z,heading,draw);
   for(const j of either){
      const start=b.z+r*j,end=j===-1?N:S;
      const mid=(start+end)/2,c=-(mid-b.z)*a,len=abs(start-end);
      const z0=mid-len*.5,z1=mid+len*.5;
      // Caps, jambs and a glazed transom. Keep the top 2.35 m clear
      // enough to see the street from the far end of the room.
      local(h,()=>{
         h.box(c,.564,-.074,len,1.128,.198,sill,grate);
         h.box(c,.141,.038,len,.252,.169,iron);
         h.box(c,1.116,-.081,len,.091,.393,brass);
         h.box(c,height-.652,-.077,len,1.304,.204,slate,grate);
         const count=ceil(len/1.95);
         for(let i=0;i<=count;i++){
            const u=c+len*(i/count-.5);
            h.box(u,height/2,-.044,.106,height,.233,iron);
            h.box(u,height/2,.098,.061,height,.094,brass);
            h.box(u,2.541,-.196,.11,2.813,.131,tin)
         }
         for(let i=0;i<2;i++){
            const u=c+(i?1:-1)*(len*.5-.097);
            h.box(u,height/2,.063,.19,height,.441,iron)
         }
         h.box(c,3.104,-.063,len,.079,.223,slate);
         h.lamp(c,3.772,-.033,len,.047,.362,ivory,.819);
         h.lamp(c,.926,.033,len,.041,.057,b.col,.818)
      });
      local(g,()=>g.box(c,2.459,-.016,len,2.682,.011,0x315673,clear));
      obstacle([b.x,z0],[b.x,z1],f,f+1.096)
   }
   local(h,()=>{
      h.box(0,4.465,-.077,r*2+.18,1.327,.346,slate,grate);
      h.box(0,3.822,.146,r*2+.47,.124,.762,brass);
      h.lamp(0,3.738,.081,r*2,.053,.36,ivory,1.524);
      for(const s of either){
         h.box((r+.086)*s,2.293,-.043,.383,4.58,.678,iron);
         h.box((r+.076)*s,1.794,.326,.234,3.588,.14,copper);
         h.lamp((r-.034)*s,1.856,.395,.038,3.688,.043,b.col,1.277);
         h.box((r+.024)*s,.344,.064,.39,.699,.99,slate,grate);
         h.box((r+.019)*s,.711,.064,.419,.083,.977,brass)
      }
   })
}
export function weighShell(kit){
   const h=new Press(),g=new Press();
   const outline=bevel(x,z,w,d,A.corner);
   // Only the northern and southern lands remain solid. The full width
   // of the gallery is open, with no hidden wall across either threshold.
   const top=[outline[7],outline[0],outline[1],outline[2],[A.east,N],[A.west,N]];
   const low=[[A.west,S],[A.east,S],outline[3],outline[4],outline[5],outline[6]];
   h.podium(outline,f-.719,.719,0x463946,stone,31);
   h.podium(top,f,height,0x413540,iron,grate);
   const screen=opaque(kit.scene);
   const l=rainDoor.x-rainDoor.r,r0=rainDoor.x+rainDoor.r,back=rainDoor.outer;
   const from=[l,S],to=[r0,S],outL=[l,back],outR=[r0,back];
   h.podium([low[0],from,outL,low[4],low[5]],f,.576,0x413540,iron,grate);
   h.podium([to,low[1],low[2],low[3],outR],f,.576,0x413540,iron,grate);
   for(const [a,b] of [[from,outL],[to,outR]]){
      h.face(a,b,f+.574,f+3.731,iron,grate);
      screen(a,b,f,f+3.73)
   }
   h.podium(low,f+3.72,height-3.72,0x413540,iron,grate);
   const halfStage=1.5*w/13;
   for(const i of either){
      const a=i<0?A.west:A.east,v=x+i*halfStage;
      const cut=x+i*3.5*ceiling.pitch;
      const margin=ceiling.pitch-.232;
      const wall=(u,t)=>h.box((u+t)*.5,f+2.145,S+.075,abs(u-t),3.177,.163,0x413540,grate);
      if(i<0){wall(a,l);wall(r0,cut+i*margin)}
      else wall(a,cut+i*margin);
      wall(cut-i*margin,v);
      habitatFrame(kit,cut,i<0);
      if(i<0)lanternRun(kit,cut);else seedWindow(kit,cut);
      const corner=i<0?4:2;
      h.face(low[corner],low[corner+1],f,f+3.734,slate,grate);
      h.face(low[i<0?5:1],low[i<0?0:2],f,f+3.734,slate,grate)
   }
   // The cut corners are asymmetric. Span the complete straight edge
   // without coplanar end caps or a slit to the stage behind the wall.
   const left=outline[5][0],right=outline[4][0];
   for(const [u,v] of [[left-.128,l],[r0,right+.128]]){
      h.box((u+v)/2,f+2.115,back-.092,v-u,3.214,.184,iron,grate);
      screen([u,back],[v,back],f,roof)
   }
   h.podium(outline,slab,roof-slab,slate,iron,metal,0x191f2a);
   h.rim(outline,roof-.077,.106,.243,lit(ivory,1.48),light);
   h.rim(outline,f+4.399,.556,.57,copper);
   screen([A.west,N],[A.east,N],f,roof);
   screen([A.west,S],[A.east,S],f+3.73,roof);
   for(const [u,v] of [[A.west,l],[r0,A.east]])screen([u,S],[v,S],f,f+.57);
   for(const b of docks)curtain(kit,h,g,b);
   kit.add(h,'Weigh House · hollow northern podium');
   kit.add(g,'Weigh House · end panes',294,true);
   weighVaults(kit);weighDoors(kit);
   kit.api.weigh={docks,centre:A.balance,path:hallPath};
   weighScales(kit);certificates(kit);lineDial(kit);theatre(kit);theatreSeat(kit);latePress(kit);scalesElevation(kit,outline)
}
