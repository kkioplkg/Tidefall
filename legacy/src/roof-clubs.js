// The seven front doors on the two banks have matching roof uses. Seen
// from the glass bridge these are useful landmarks on the way back home.
// Each wing has its own roof height and its own entrance to the stairs.
import {growBeds} from './roof-herbs.js';
import {clothesline} from './roof-linen.js';
import {lit,metal,timber,grate,foliage,light} from './north-engine.js';
import {bevel,stream,stamp} from './north-plan.js';
import {bush} from './north-sunfold.js';
const {min,max,sin,cos,PI}=Math;
const tau=2*PI,both=[-1,1],pewter=0x526482,iron=0x192336,pitch=0x0d1623,rope=0xf3c785,
  brick=0xa2564c,cream=0xf7e3bc,oat=0xd7a47b,jade=0x30796d,sage=0x81c1ac,pale=0x93f5de,
  river=0x3675ab,bark=0x724735,sea=0x294256,copper=0xad723f,sky=0x94daff,loam=0x363740,rose=0xd35970;
const deckUse={
  42:['dry','tubs'],52:['clock','bench'],62:['oven','trellis'],72:['reels','air'],
  36:['buds','trellis'],46:['trellis','ponds'],56:['lunch','oven']
};
function pot(h,x,z,w,d,col,id,flowers,edible=false){
   const a=max(2,Math.round(w*.821));
   h.box(x,.309,z,w,.591,d,col,timber);
   h.box(x,.639,z,w-.161,.117,d-.146,loam);
   if(edible){growBeds(h,x,z,w,d,id,flowers);return}
   for(let i=0;i<a;i++)bush(h,x+(i+.5-a*.5)*w/a,.682,z,min(.79,d*.681),stamp(id,i,127),6,flowers&&i%3===1)
}
function stairs(h,v,W,trim,kind,seed){
   const s=seed>0?1:-1,x=.262*W*s,z=v+2.227;
   const w=3.416;
   h.box(x,1.3,z,w,2.69,3.073,kind,grate);
   h.box(x,2.697,z,w+.222,.166,3.293,trim);
   h.box(x-s*.464,1.07,z+1.57,1.327,2.118,.179,iron);
   h.lamp(x-s*.464,1.449,z+1.691,.83,.66,.093,cream,.402);
   h.box(x+s*.903,1.08,z+1.62,.61,2.07,.314,pewter,grate);
   h.lamp(x,2.338,z+1.695,2.732,.099,.112,cream,1.488);
   h.box(x+.512*s,2.952,z-.31,.945,.463,1.392,sea,grate);
   for(let i=0;i<3;i++)h.box(x+.512*s,3.19,z-.831+i*.376,.832,.069,.143,pewter);
   h.box(-s*.318*W,.137,z,2.947,.272,2.07,bark,timber);
   h.box(-s*.318*W,.574,z,2.516,.655,1.631,kind,grate);
   h.box(-s*.318*W,.936,z,2.744,.173,1.939,trim)
}
function tea(h,x,z,c,shade){
   h.cylinder(x,.364,z,.176,.751,iron,metal,6);
   h.cylinder(x,.774,z,.973,.117,c,timber,10);
   for(let j=0;j<4;j++){
      const a=tau*(j+.42)/4,X=x+1.383*sin(a),Z=z+1.383*cos(a);
      h.profile(X,.22,Z,.487,.402,.451,iron,grate,-a);
      h.profile(X,.51,Z,.677,.176,.67,j===3?cream:c,timber,-a)
   }
   if(!shade)return;
   h.cylinder(x,1.55,z,.086,3.12,pewter,metal,6);
   const tip=[x,3.13,z];
   const edge=i=>[x+1.729*sin(i*tau/8),2.342,z+1.729*cos(i*tau/8)];
   for(let j=0;j<8;j++){
      const a=edge(j),b=edge(j+1);
      h.tri(tip,a,b,j%2?c:oat,foliage);
      h.trim(a,b,.087,copper)
   }
   h.lamp(x,1.969,z,.221,.467,.22,rope,1.747)
}
function trellis(h,z,w,trim,pale,id,edible=false){
   // A rack of angled daylight collectors above a stepped herb garden.
   const span=w*.729;
   for(const s of both){
      const x=s*span/2;
      for(const r of both)h.box(x,1.821,z+3.771*r,.173,3.66,.212,trim);
      h.trim([x,3.579,z-4],[x,3.579,z+4],.231,trim);
      pot(h,x*.56,z+s*2.39,span*.44,1.444,copper,89+id*s,true,edible);
      h.lamp(x,3.11,z,.109,.109,7.24,pale,.612)
   }
   for(let i=0;i<9;i++){
      const u=z-3.81+i*.937;
      h.trim([-span*.5-.223,3.627,u],[span*.5+.223,3.627,u],.182,trim);
      if(i%3!==2)h.q([-span*.463,3.68,u],[span*.463,3.68,u],[span*.463,3.972,u+.709],[-span*.463,3.972,u+.709],i%2?jade:sage,metal)
   }
   pot(h,0,z,w*.68,1.623,jade,id,false,edible)
}
function glasshouse(h,x,z,w,r,seed){
   // Recess the light between actual ribs to keep the canopy legible
   // against the lake from the 80th floor.
   const foot=bevel(x,z,w,r,.377);
   h.podium(foot,.051,.548,jade,jade);
   h.box(x,1.274,z,w-.053,1.384,r-.207,sea,grate);
   h.lamp(x,1.71,z,w+.046,.321,r-.151,pale,.417);
   const ridge=(i,s)=>[x+w*.49*s,1.967+.88*(1-Math.abs(s)),z+(i/6-.5)*r];
   for(let i=0;i<=6;i++){
      for(const s of both){
         const a=ridge(i,s),b=ridge(i,0);
         h.trim(a,b,.119,sage);
         if(i===6||i===0)h.trim(a,[a[0],.44,a[2]],.158,jade);
         if(i<6)h.q(a,b,ridge(i+1,0),ridge(i+1,s),((i+seed)%4===0)?sage:0x325f67)
      }
   }
   for(const s of [-1,0,1])h.trim(ridge(0,s),ridge(6,s),.122,lit(pale,s?.37:.62),light)
}
function bells(h,z,c){
   const r=3.46;
   h.cylinder(0,.25,z,r+.233,.429,copper,metal,28);
   h.cylinder(0,.51,z,r,.147,pitch,grate,28);
   h.ring(0,.608,z,r-.067,.084,lit(rope,.824),light,28,5,'y');
   const p=(j,r,y)=>[r*sin(j*PI/12),y,z+r*cos(j*PI/12)];
   for(let i=0;i<24;i++){
      h.trim(p(i,i%6===0?2.311:2.74,.62),p(i,3.13,.62),i%3?.117:.191,i%6?c:lit(cream,.973),i%6?metal:light)
   }
   h.tri(p(5,2.21,.608),p(18,1.03,.608),[0,2.678,z],copper,metal);
   h.trim(p(5,2.24,.652),[0,2.678,z],.121,lit(rope,1.72),light);
   h.box(0,.351,z+4.47,6.377,.681,.681,bark,timber)
}
function barrel(h,x,z,r,c,h0,lightColor){
  h.cylinder(x,h0*.5,z,r,h0,c,grate,12);
  for(const a of [.17,.85])h.cylinder(x,h0*a,z,r+.092,.249,pewter,metal,12);
  h.cylinder(x,h0+.08,z,r-.076,.163,iron,metal,12);
  h.cylinder(x,h0+.23,z,r*.74,.177,lit(lightColor,.547),light,12)
}
function tapes(h,z,t){
   const centre=z-.73;
   for(const s of both){
     const x=2.313*s,r=s<0?2.39:1.72;
     h.cylinder(x,.623,centre,r,1.21,iron,grate,18);
     h.cylinder(x,1.32,centre,r*.91,.226,sea,metal,18);
     h.cylinder(x,1.543,centre,r*.709,.339,t,metal,18);
     h.ring(x,1.834,centre,r-.087,.122,lit(rope,.702),light,18,5,'y');
     h.cylinder(x,1.804,centre,r*.243,.426,pewter,metal,8);
     for(let j=0;j<5;j++){
       const a=j*tau/5+.532*s;
       h.trim([x,1.82,centre],[x+r*sin(a),1.82,centre+r*cos(a)],.31,t)
     }
   }
   for(const s of both)h.trim([-2.313,1.566,centre+s*2.2],[2.313,1.566,centre+s*1.55],.217,t)
}
export function roofUse(h,b,j,u,y,v,W,D,t,frame,paint){
   const label=deckUse[b.id][j===1?1:0],west=b.i===2,seed=stamp(b.key,11,j),tint=west?rope:pale;
   h.place(u,y+.278,v,0,()=>{
     const ring=bevel(0,0,W-.59,D-.59,2.184,1);
     h.podium(ring,-.132,.19,iron,j===1?0x424357:0x373346);
     const finish=paint(h,ring,j===1?0x565562:0x4b4651);
     h.rim(ring,.229,.367,.287,frame);
     h.rim(ring,1.081,.09,.121,t);
     for(const [x,z] of ring)h.box(x,.715,z,.089,.796,.091,pewter);
     stairs(h,-D*.5+.531,W,t,frame,j);
     const z=1.16,U=W*.233;
     switch(label){
       case 'dry':clothesline(h,W,seed);break;
       case 'clock':bells(h,z,t);break;
       case 'reels':tapes(h,z,t);break;
       case 'tubs':case 'oven':
         for(const s of both){
           const r=label==='oven'?(s===1?1.51:1.19):1.834;
           const v=z+.66*s;
           barrel(h,U*s,v,r,label==='oven'?brick:sea,label==='oven'?3.213+s*.67:2.43,label==='oven'?rope:sky);
           h.box(U*s,.482,v-r,.683,.653,3.544,pewter,grate)
         }
         if(label==='oven')tea(h,0,z+4.278,brick,false);
         break;
       case 'lunch':for(const s of both)tea(h,s*U*.832,z+s*1.971,s===1?brick:jade,true);break;
       case 'trellis':trellis(h,z,W,t,tint,seed,b.id===46&&j<0);break;
       case 'buds':for(const s of both)glasshouse(h,s*U,z,3.903,8.91,b.id+s);break;
       case 'ponds':for(const s of both){
         barrel(h,s*U,z-s*1.493,1.66,jade,.621,pale);
         pot(h,-s*U,z-2.889*s,4.053,1.938,sea,seed+s,true)
       } break;
       case 'bench':
         tea(h,-1,z-1.687,sea,true);
         for(const s of both)h.box(2.231*s,.336,z+2.683,2.674,.651,1.152,bark,timber);
         break;
       case 'air':{
         const x=.11*W;
         h.box(x,2.996,z,.32,6.216,.39,t);
         for(let i=0;i<4;i++)h.box(x,5.464-i*.586,z,2.176+.791*i,.098,.165,pewter);
         h.lamp(x,6.217,z,.223,.293,.23,rose,2.11);
         for(const s of both)h.trim([x+s*3.349,.31,z+s*.981],[x,3.71,z],.127,t)
       }
     }
     if(label!=='oven')pot(h,0,D*.5-1.342,W*.564,1.149,frame,seed,false);
     h.lamp(0,.334,D*.5-.142,W*.44,.094,.059,tint,.62);
     finish()
   })
}
