// Two rooflines for the inhabited waterfront. Coordinates are local to
// homeLayout. u spans the street front, v increases towards the lake. The
// flats share the older masonry storeys, stairs, window mats and shops.
import {lit,light,grate,storeGlass,metal,timber,facade,ink,ivory,brass,copper,iron,pearl,silver,tin,slate,either,tau} from './north-engine.js';
import {bevel,stamp} from './north-plan.js';
import {bush} from './north-sunfold.js';
import {supperSteps,pendulum,regulatorSteps,gables,clockPlinth,clockShelf} from './bank-yard-plan.js';
import {heatCowl} from './daybreak-stack.js';
import {roofUse} from './roof-clubs.js';
const {sin,cos,PI,min,max}=Math;
const steel=0x303b4a,brindle=0x654037,honey=0xffb671,sea=0x7deabf,pine=0x255750;

function floor(h,U,V,w,d,foot,head,c,t,cornice,bevelSize=2){
  const loop=bevel(U,V,w,d,bevelSize,.88);
  h.shell(loop,foot,head,c);
  h.podium(loop,head-.043,.264,cornice,slate);
  h.rim(loop,head-.18,.207,.307,t);
  h.rim(loop,head-.563,.083,.277,lit(cornice===pine?sea:honey,1.018),light)
}
// The parts store on the lake side is lit by three north-facing ridges.
// A low ridge behind the old floor keeps a clear slice of sky above the
// sheltered passage at the front of no. 52.
function saw(h,spec){
 for(const {step,x,peak,u,a:A,b:B,h:H} of gables(spec)){
    const Z=B+.013;
    const left=(p,y)=>[x,y,p],right=(p,y)=>[x+step,y,p],high=p=>[u,peak,p];
    for(let v of [A,B]){
       h.tri(left(v,H),right(v,H),high(v),brindle,metal);
       for(const end of [left(v,H),right(v,H)])h.beam(end,high(v),.166,.214,copper)
    }
    // A solid roof, raised clerestory, battens and clear load paths.
    h.q(left(A,H),left(B,H),high(B),high(A),0x8d4837,metal);
    h.q(high(A),high(B),right(B,H),right(A,H),0x34596a,storeGlass);
    h.beam(high(A-.271),high(B+.144),.417,.31,steel);
    h.trim([u,peak+.151,A-.119],[u,peak+.151,B+.151],.093,lit(honey,.954),light);
    for(let i=0;i<=5;i++){
       const v=A+(B-A)*i/5;
       h.trim(left(v,H+.072),[u,peak+.061,v],.117,copper);
       h.trim(right(v,H),high(v),.163,steel)
    }
    h.trim([u,peak-.09,Z+.119],[x+.143,H+.065,Z+.119],.108,lit(honey,.983),light);
    const cx=x+.56*step;
    h.disk(cx,H+1.295,B+.108,.671,.132,iron,metal,12);
    h.ring(cx,H+1.295,B+.232,.627,.069,brass,metal,16);
    for(let i=0;i<4;i++)h.box(cx,H+.913+.249*i,B+.219,.921,.106,.146,tin)
 }
}
function daylight(h,L,t,base,roof,V){
 h.box(0,(base+roof)/2,V-.114,2*L-.072,roof-base,.178,steel);
 const W=L*.25;
 for(let j=0;j<8;j++){
    const p=-L+j*W,q=p+W;
    h.face([p+.162,V],[q-.152,V],base+.32,roof-.298,0x8d6358,storeGlass,j*2.31);
    h.box(p+.021,(base+roof)/2,V+.067,.174,roof-base+.13,.418,brindle);
    h.box(p+.512*W,(base+roof)/2,V+.061,.083,roof-base,.131,brass);
    if(j%3!==2)h.lamp(p+.53*W,roof-.76,V+.147,W*.81,.071,.132,honey,.923)
 }
 h.box(0,base+.313,V+.09,L*2+.39,.366,.698,t);
 h.box(0,roof,V+.096,L*2+.151,.281,.536,steel)
}
function stable(h){
 // A recessed masonry bay faces the diagonal between the two residential
 // terraces. A continuous lip takes the load of the clock and its props.
 const deck=clockShelf,level=clockPlinth;
 h.shell(deck,18.201,level,0x864634,metal);
 h.podium(deck,level-.438,.514,steel,brindle);
 for(const [height,w,c,m] of [[-.163,.33,copper,metal],[-.406,.096,lit(honey,1.032),light],[-1.191,.151,brindle,metal],[-4.352,.38,steel,metal]]){
    h.rim(deck,level+height,w,.364,c,m)
 }
 for(const [x,z] of deck){
    h.box(x,21.553,z,.253,5.864,.297,steel);
    h.box(x,22.189,z,.326,2.451,.375,brass)
 }
 for(const [a,b]of [[2,3],[4,5],[5,6]]){
    const [x,z]=deck[a],[u,v]=deck[b],j=Math.atan2(z-v,u-x);
    const W=Math.hypot(x-u,z-v),N=Math.max(2,Math.round(W/1.643));
    h.place((x+u)*.5,0,(v+z)*.5,j,()=>{
        h.box(0,21.604,-.107,W-.312,3.83,.21,iron);
        for(let k=0;k<N;k++){
           const A=((k+.5)/N-.5)*W,w=W/N;
           const B=A-w*.394,C=A+w*.394;
           h.face([C,-.239],[B,-.239],20.492,23.166,0x966451,storeGlass,1.162*k);
           h.box(B,21.86,-.312,.119,2.727,.212,brindle);
           h.box(A,21.86,-.292,.068,2.724,.202,copper);
           h.lamp(A,22.928,-.345,w*.561,.097,.118,ivory,1.13)
        }
        for(const H of [20.421,21.179,23.138])h.box(0,H,-.32,W-.232,.169,.367,brindle)
    })
 }
 const {u,y,v,yaw}=pendulum;
 h.place(u,y,v,yaw,()=>{
    const H=level-y;
    for(const s of either){
       const x=s*2.52;
       h.box(x,(1.727+H)*.5,-.858,.507,1.727-H,.549,steel);
       h.box(x,(1.658+H)*.5,-.544,.325,1.658-H,.12,copper);
       h.box(x,H+.324,-.793,.885,.767,.993,brindle);
       h.box(x,H+.758,-.792,.858,.202,.931,brass);
       h.box(x,1.524,-.786,.602,.417,.611,brass);
       h.beam([x,-.087,-.931],[x,H+.172,-3.222],.421,.326,brindle);
       h.beam([x,-2.152,-.915],[x,H+.163,-2.316],.293,.314,copper);
       h.box(x,H+.218,-3.189,.586,.504,.497,iron);
       h.lamp(x,H+1.74,-.46,.113,1.763,.113,honey,1.451);
       h.disk(x,-2.858,-.442,.167,.17,brass,metal,10);
       h.trim([x,1.451,-1.13],[-x,H+.414,-1.13],.127,copper)
    }
    h.box(0,H+.558,-.883,5.163,.294,.427,steel);
    h.lamp(0,H+.716,-.672,3.362,.072,.133,honey,1.487)
 })
}
export function regulator(h,b,L,D,trim,frame,paint){
   const {steps,saw:teeth}=regulatorSteps(L,D),V=steps[1].v,W=steps[0].w;
   // A recessed wing, a retained public roof, and a low gallery climbing
   // towards the clock. The occupied terrace addresses do not change.
   for(const j of either){
      const {u,w,head:K,d:l}=steps[j<0?1:2];
      floor(h,u,V,w,l,10.678,K,0x714b48,trim,frame,1.717);
      roofUse(h,b,j,u,K,V,w,l,trim,frame,paint);
      const front=V+l*.5;
      for(let r=0;r<(j<0?3:2);r++){
         const H=12.15+3.638*r;
         h.box(u,H,front+.055,w-.533,.215,1.242,copper);
         h.box(u,H+.566,front+.651,w-.873,.763,.089,steel,grate);
         h.lamp(u,H+1,front+.706,w-.871,.058,.067,ivory,.684)
      }
   }
   floor(h,0,6.353,W,9.254,10.683,14.523,0x874d41,trim,frame,1.02);
   daylight(h,W*.491,brass,11,14.591,11.013);
   saw(h,teeth);
   stable(h);
   h.box(0,14.862,V,L*.382,1.934,6.122,iron);
   h.lamp(0,15.38,V+3.082,L*.287,.357,.114,honey,1.38)
}
function edging(h,id,H,U,V,R,W,D){
   const lip=bevel(U,V,W,D,2.191,.71);
   h.podium(lip,H-.271,.318,pine,steel);
   h.rim(lip,H+.124,.273,.273,0x63978b);
   h.rim(lip,H+.97,.081,.128,0xd3c5a1);
   h.rim(lip,H-.188,.092,.389,lit(sea,1.167),light);
   for(const [u,v] of lip)h.box(u,H+.528,v,.116,.926,.127,silver);
   const n=Math.floor(W/1.65);
   for(let i=0;i<n;i++){
      const u=U-W*.372+i*W*.744/(n-1),v=V+D*.325-.316;
      const key=stamp(id,i,14),A=1.014+(key&15)*.063;
      h.box(u,H+.537,v,1.628,.874,1.193,0x31554d,grate);
      bush(h,u,H+.891,v,A,key,8,i%2===1);
      if(i%3===1){
         h.box(u,H+1.354,v,.12,2.652,.147,brass);
         h.lamp(u,H+2.582,v,.324,.237,.296,ivory,1.4)
      }
   }
   for(let t of either){
      h.beam([U+t*W*.32,H-3.76,R],[U+t*W*.32,H-.286,V+D*.389],.312,.37,0x457777)
   }
}
export function communalGarden(h,b,L,D,trim,frame,paint){
   // A lower wing spills west. The higher wing receives late light over
   // the track. The planting bands can be read through gaps in the train.
   const u=-.44*L,v=.42*L;
   const storeys=supperSteps(L,D);
   const build=({x,z,w,d,y,h:top,c})=>floor(h,x,z,w,d,y,top,c,trim,pine);
   storeys.slice(0,2).forEach(build);
   roofUse(h,b,-1,u,22.476,-4.524,L*.83,12.21,trim,frame,paint);
   edging(h,14,16.881,u,6.441,7.062,L*.992,7.15);
   storeys.slice(2).forEach(build);
   roofUse(h,b,1,v,33.147,-3.881,L*.805,13.194,trim,frame,paint);
   edging(h,33,18.062,v,8.919,7.31,L*.984,5.589);
   edging(h,35,25.015,v,5.838,5.433,L*.954,5.649);
   for(const [X,H,Y,Z] of [[u,22.474,17.221,1.646],[v,33.148,25.123,2.761]]){
      const R=L*.387;
      for(let i=-2;i<=2;i++){
        const a=X+i*R*.371;
        h.box(a,(H+Y)*.5,Z,.268,H-Y,.497,0x537c80);
        h.lamp(a,(H+Y)*.5,Z+.284,.063,H-Y-.776,.064,sea,.853)
      }
   }
   heatCowl(h,L)
}
