// Former sail loft. The hose from the lower roof and the paired drums
// are visible across the cut between the public drying court and the shop.
import {either,light,metal,storeGlass,grate,lit,ivory,brass,copper,silver,tin,ink,slate} from './north-engine.js';
import {bevel} from './north-plan.js';
import {foldBents as rails,foldPoles as poles,foldColumn as end,foldPoint,foldStoreys,foldTubs} from './bank-yard-plan.js';

const iron=0x293543,rust=0x964738,clay=0xaa6745,linen=61,pea=0x56e1ed,yolk=0xffbd63;
const dye=[0x457cb0,0xc3dcd6,0x3594a9];
function hang(h,i,j){
 // Separate selvedges and a reversed, double stripe at the two exposed
 // ends. Finer longitudinal folds fall away before they reach the pins.
 const n=18,m=17;
 for(let b=0;b<n;b++){
    const u=.037+b*.926/n,v=.037+(b+1)*.926/n;
    for(let a=0;a<m;a++){
       const s=a/m,t=(a+1)/m;
       const border=b===0||b===n-1,band=j?m-1-a:a;
       const c=border?0xffcb75:band===1||band===3?i===1?0x306785:0xe7f6d7:dye[i];
       h.plane(foldPoint(i,j,u,s),foldPoint(i,j,v,s),foldPoint(i,j,v,t),foldPoint(i,j,u,t),
         c,linen,[[u,s],[v,s],[v,t],[u,t]])
    }
 }
}
function uprights(h){
 for(let j=0;j<3;j++){
    const {v,base,heads}=rails[j];
    for(let i=0;i<4;i++){
       const x=poles[i],H=heads[i];
       const side=i===0||i===3;
       h.box(x,(base+H)*.5,v,side?.279:.177,H-base+.13,.282,side?rust:iron);
       if(side)h.lamp(x+(i>0?.148:-.148),.5*(base+H),v,.059,H-base-.626,.082,pea,1.354);
       h.box(x,base+.377,v,.612,.89,.628,iron);
       h.box(x,base+.805,v,.532,.226,.522,brass);
       h.box(x,H,v,.411,.549,.469,copper);
       h.disk(x,H,v+.228,.191,.121,brass,metal,8);
       h.disk(x,H,v+.307,.107,.037,lit(yolk,1.731),light,8);
       if(i<3){
          h.beam(end(i,j),end(i+1,j),.22,.215,iron);
          const aa=end(i,j),bb=end(i+1,j);
          if(j!==1){
             const p=(u,off)=>[x+u*(poles[i+1]-x),H*(1-u)+heads[i+1]*u+off,v+(j?.117:-.117)];
             h.trim(p(.047,.021),p(.938,.021),.094,lit(i===1?ivory:pea,1.191),light);
             for(const k of [.12,.5,.88])h.trim(p(k,-.173),p(k,.181),.108,brass)
          }
          const from=[x,base+.281,v],to=[poles[i+1],base+.281,v];
          if(j!==2||i!==1){
             const target=i===2?aa:bb;
             h.beam(i===2?to:from,[target[0],target[1]-.228,v],.191,.212,clay)
          }
       }
       if(j<2){
          h.beam([x,H-.06,v],end(i,j+1),side?.278:.14,.214,side?clay:iron);
          if(side){
            h.trim([x,H-.663,v],[x,rails[j+1].heads[i]-.663,rails[j+1].v],.111,brass);
            if(j!==0)h.trim([x,base+.675,v],[x,rails[j+1].heads[i]-.347,rails[j+1].v],.072,silver)
          }else if(j!==0)h.trim(end(i,j+1),[x,base+.358,v],.047,tin)
       }
    }
 }
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)hang(h,i,j)
}
function barrels(h){
 const top=foldStoreys[1].head+.119;
 for(const [u,v,r,H] of foldTubs){
    h.cylinder(u,top+.5*H,v,r,H,0x276476,grate,20);
    for(const k of [.044,.262,.91,1]){
       h.cylinder(u,top+k*H,v,r+.069,.119,k===.91?brass:iron,metal,20)
    }
    h.cylinder(u,top+H+.079,v,r*.869,.113,lit(0x7de9d6,.575),light,20);
    const q=top+H+1.092;
    h.trim([u,top+H+.137,v],[u,q,v],.237,copper);
    h.trim([u,q,v],[u,q,-2.319],.237,copper);
    h.box(u,q,v,.29,.285,.32,brass);
    for(const s of either)h.trim([u+r*s*.88,top+H+.058,v],[u,q-.068,v],.099,tin);
    h.trim([u,q,-2.319],[u,top,-2.319],.237,copper);
    h.box(u,q,-2.319,.29,.301,.317,brass)
 }
 // A copper manifold comes up just behind the landing.
 h.box(7.061,top+.402,-2.319,7.881,.321,.337,copper);
 for(const u of [4.071,7.294,10.027])h.box(u,top+.402,-2.319,.527,.478,.482,brass)
}
function rack(h){
 // Open clerestory with slats in front of a real service stair. Two
 // returning pipe legs carry the roof load to the old neighbourhood wash.
 for(let i=0;i<6;i++){
    const u=2.211+1.983*i,v=1.893;
    h.box(u,17.587,v,.171,5.679,.286,iron);
    h.box(u,19.973,v+.117,1.976,.194,.438,copper);
    h.lamp(u,19.799,v+.29,1.687,.107,.142,ivory,.986);
    h.box(u,15.051,v+.131,1.981,.696,.408,iron,grate);
    for(let j=0;j<3;j++)h.box(u+.276+.482*j,15.638,v+.324,.27,.624,.429,[brass,rust,tin][(i+j)%3])
 }
 for(const x of [1.686,12.19]){
    const row=[[x,20.617,1.78],[x,20.617,2.946],[x,14.61,2.946],[x,14.61,11.639],[x,10.659,11.639]];
    for(let i=1;i<5;i++){
       h.trim(row[i-1],row[i],.312,copper);
       h.box(...row[i],.361,.428,.41,brass)
    }
 }
 for(let y=0;y<10;y++){
   const p=14.514+y*.213;
   h.box(7.212,p,7.491-.39*y,3.312,.2,.433,rust);
   h.box(7.212,p+.096,7.611-.39*y,3.386,.059,.137,brass)
 }
 for(const s of either){
    const x=7.212+s*1.639;
    h.trim([x,14.339,7.629],[x,16.319,3.921],.189,iron);
    h.trim([x,15.664,7.629],[x,17.644,3.921],.101,silver);
    for(let i=0;i<=3;i++)h.box(x,14.941+i*.636,7.571-1.125*i,.099,1.327,.089,slate)
 }
 h.box(7.212,16.431,2.817,3.612,.215,2.215,iron);
 h.box(7.212,17.893,1.984,2.411,2.733,.128,ink);
 h.face([6.151,2.067],[8.272,2.067],16.608,19.142,0x58999b,storeGlass);
 h.box(7.212,17.897,2.139,.139,2.617,.128,brass);
 h.lamp(7.212,19.297,2.161,2.371,.094,.172,pea,.913)
}
export function washFold(h){
 for(const {u,v,w,d,r,base,head} of foldStoreys){
    const outline=bevel(u,v,w,d,r,.89);
    h.shell(outline,base,head,0x775241);
    h.podium(outline,head-.127,.236,iron,slate);
    h.rim(outline,head-.039,.218,.409,clay);
    h.rim(outline,head-.344,.098,.367,lit(pea,.933),light);
    for(const [x,z] of outline)h.box(x,(base+head)/2,z,.149,head-base,.147,copper)
 }
 rack(h);barrels(h);uprights(h)
}
