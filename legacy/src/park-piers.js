// New timber spur to the east of the two seats. Keep the older jetty's
// centreline open. Its park-service slot faces the rising side of the lake.
import {datum as y} from './north-plan.js';
import {ternPier} from './waterfront-plan.js';
import {ternBeacon} from './tern-beacon.js';
import {berths} from './tern-plan.js';
import {brass,metal,timber,grate,lit,ink,light,tin,iron,orange,copper,ivory,either,tau} from './north-engine.js';
import {sign} from './north-type.js';
const {PI,cos,sin}=Math;
const green=0x145455,sea=0x70f1d3,shell=0xffd594,wood=0x845039,mist=0x90dbff;
function bollard(h,d,x,z,lamp=true){
   h.cylinder(x,y+.356,z,.137,1.445,green,metal,10);
   h.cylinder(x,y+.142,z,.18,.172,copper,metal,10);
   h.cylinder(x,y+.944,z,.167,.07,brass,metal,10);
   if(lamp){
      h.cylinder(x,y+1.086,z,.135,.214,lit(mist,1.71),light,10);
      h.cylinder(x,y+1.228,z,.174,.074,ink,metal,10);
      d.cylinder(x,y+1.27,z,.142,.026,brass,metal,10)
   }
}
function northPier(kit,h,d){
 const {x,w,head:b,tip:a}=ternPier;
 const l=a-b,v=(a+b)/2;
 h.box(x,y-.165,v,2*w,.475,l,0x573638,timber);
 const n=99,t=l/n;
 for(let i=0;i<n;i++){
   const z=b+(i+.5)*t;
   d.box(x,y+.087,z,w*2-.071,.032,t-.012,[0x9a6749,0x7c4738,0x744638,wood,0x915e41][i%5],timber);
   for(let s of either)d.cylinder(x+s*1.724,y+.105,z,.022,.006,tin,metal,7)
 }
 for(let s of either){
   const u=x+s*(w-.08),p=a-19.7;
   h.box(u,y+.118,v,.154,.159,l,wood,timber);
   h.lamp(u,y+.213,v,.132,.037,l-.08,s>0?shell:sea,1.002);
   const edges=[p,p+3.221,p+6.374,p+9.559,p+12.806,berths[1].z-1.166,berths[1].z+1.166,a-.17];
   for(const [i,z] of edges.entries()){
       if(i===0&&s>0)ternBeacon(kit,h,d,u,z,1);
       else bollard(h,d,u,z,i%2===0||i>=5);
       if(i===0||s<0&&i===6)continue;
       const V=edges[i-1];
       for(let Y of [.426,.93])h.trim([u,y+Y,V],[u,y+Y,z],Y>.5?.065:.035,Y>.5?brass:green);
       d.box(u,y+.744,(z+V)/2,.039,.019,z-V-.14,tin)
   }
   for(let i=0;i<5;i++){
      const z=p+3.982*i;
      kit.pool(u,z,s>0?orange:sea,3.721,5.484,.621)
   }
   h.lamp(x+s*1.572,y+.1036,v,.037,.017,l-.188,shell,.735)
 }
 h.box(x,y+.204,a-.05,w*2,.222,.174,green);
 h.lamp(x,y+.337,a-.063,2*w-.19,.059,.127,shell,1.166);
 // A flush first board on the gravel. No obstacle crosses the footway.
 for(let i=0;i<9;i++)d.box(x+(i-4)*.423,y+.113,b+.116,.222,.016,.106,brass)
}
function landing(kit,h,d,q){
 const {side:s,lip,z}=q;
 const U=lip-.089*s,Z=z+2.625*s;
 if(!q.i){
    for(const j of either){
       bollard(h,d,U,z+j*1.196);
       for(let k of [.414,.831])h.box(U,y+k,z+j*1.871+.131,.058,.057,1.394,brass)
    }
 }
 h.place(U,y,z,q.a,()=>d.place(U,y,z,q.a,()=>{
    // Two cleats, their rubber fenders and the brass step between them.
    for(const a of either){
       h.box(.133,.207,a*1.517,.237,.516,.338,ink,grate);
       h.box(.249,.214,a*1.518,.067,.397,.259,tin);
       h.lamp(.28,.27,a*1.519,.032,.042,.254,sea,.874);
       for(let k of either)d.cylinder(-.212,.18,a*1.411+.113*k,.042,.144,brass,metal,10);
       d.box(-.212,.254,a*1.411,.089,.038,.428,brass)
    }
    h.box(-.004,.171,0,.414,.153,2.093,green);
    for(let i=0;i<12;i++)d.box(.012,.257,.172*(i-5.5),.363,.031,.146,wood,timber);
    d.box(-.314,.126,0,.327,.07,1.991,0x715044,timber);
    h.lamp(.172,.289,0,.052,.026,2.069,sea,1.287);
    for(let j=0;j<3;j++){
       const u=-.753-j*.323;
       for(let k of either)d.trim([u,.118,0],[u-.18,.118,.27*k],.049,lit(j===2?shell:sea,1.28),light)
    }
    const pine=0x1d4541;
    h.box(0,1.384,2.633,.132,2.592,.161,green);
    h.box(0,2.529,2.624,.185,.082,.193,copper);
    h.lamp(0,2.642,2.621,.138,.165,.15,shell,1.583);
    h.box(0,2.753,2.618,.195,.055,.214,green);
    h.place(-.09,0,2.638,-PI/2,()=>{
       sign(h,q.i?'ntern':'stern',0,2.107,.011,2.591,0,1.657,pine);
       sign(h,q.i?'ntern':'stern',0,2.107,-.16,2.591,PI,1.448,pine);
       h.lamp(0,1.684,.005,2.204,.049,.09,sea,.915);
       h.box(0,1.529,-.108,2.343,.067,.106,copper)
    });
    h.box(-.027,.862,2.633,.156,1.432,.877,green,grate);
    h.place(-.124,0,2.631,-PI/2,()=>{
       const gold=0xff8539;
       h.ring(0,.919,.051,.304,.075,gold,metal,36,7);
       h.ring(0,.919,.067,.419,.011,shell,metal,33,5);
       for(let j=0;j<4;j++){
         const a=tau*(j+.5)/4;
         for(let k=-2;k<=2;k++){
            const b=a+k*.063;
            h.trim([.236*cos(b),.919+.236*sin(b),.105],[.377*cos(b),.919+.377*sin(b),.105],.031,ivory)
         }
       }
    });
    // The brass call plunger is at waist height, on the lake side.
    h.box(-.033,1.026,-1.423,.211,.389,.319,copper);
    h.lamp(-.155,1.08,-1.424,.036,.193,.18,sea,1.543);
    d.box(-.174,1.064,-1.425,.036,.071,.059,green);
    h.box(-.029,.934,-1.417,.102,1.563,.116,green);
    h.lamp(-.028,1.755,-1.414,.126,.137,.129,shell,1.818)
 }));
 kit.solid(U,Z,.296,.832,.293,'Tern · call mast');
 kit.pool(U-.712*s,z+.243,sea,4.284,4.491,.738)
}
export function parkPiers(kit,h,d){
   northPier(kit,h,d);
   for(const q of berths)landing(kit,h,d,q)
}
