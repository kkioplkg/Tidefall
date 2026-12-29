import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

import {homeLayout,lobbies} from './north-plan.js';
import {tree} from './lake-grove.js';
import {lamps,tableX,tableZ} from './rail-clearance.js';
import {bush} from './north-sunfold.js';
const ginger=0xc56437,pale=0xffe4b2,lime=0xabfdb9,deep=0x213949,rhodo=0x80414a,mahogany=0x733b36;
const calm=0x87d5ce,sand=0xb97c55,dusk=0x667897,night=0x1e2330;
const tones={36:lime,42:0x8ddfff,46:calm,52:0xff9753,56:0xffb073,62:pale,72:0xcd93ff};
const enamel={36:0x48735a,42:0x385a80,46:0x27706c,52:0x8d4932,56:0x7d4141,62:0x673041,72:0x45315f};
function arcade(kit,b){
 const h=new Press(),d=new Press(),g=new Press(),{id,key}=b;
 const {a,s,west,front,position,L}=homeLayout(b);
 const [X,Z]=position(0,front),tone=tones[id],face=enamel[id];
 const v=(u,w)=>position(u,w+front);
 const edge=west?4.362:3.91;
 const obstacle=(u,t,w,l,title)=>{
    const [x,z]=v(u,t);kit.solid(x,z,l,w,.376,title)
 };
 const local=(q,f)=>q.place(X,y,Z,a,f);
 const blade=lobbies[id][0],n=6;
 const sideBlade={42:'wash',52:'gear',62:'returnbook',72:'bench',36:'drip',46:'skylight',56:'kitchen'}[id];
 const half=L+.411,lip=edge+.423;
 const rafters=[-half+.216,-half*([42,46].includes(id)?.553:.655),-half*.343,half*.343,half*.655,half-.216];
 local(h,()=>{
   // Narrow canopy in individual leaves of tinted glass. Break before
   // each residential wing so the central vessel stays legible.
   h.box(0,.011,2.674,2*half,.021,5.643,west?0x794a51:0x43646c,paving);
   h.box(0,.025,5.392,2*half,.027,.231,brass);
   h.lamp(0,.032,5.491,2*half,.022,.032,tone,.871);
   for(let w of [.889,1.112,3.89])h.box(0,.028,w,half*2,.026,.044,tin);
   h.box(0,3.662,lip,2*half+.104,.283,.232,face,grate);
   h.lamp(0,3.592,lip+.124,2*half-.231,.048,.051,tone,1.14);
   h.box(0,3.774,lip+.041,2*half+.171,.071,.347,copper);
   h.box(0,4.036,.721,2*half+.252,.19,.212,slate);
   for(const u of rafters){
      const c=abs(u)>.83*half;
      h.box(u,1.79,edge,.191,3.687,.202,c?iron:copper);
      h.box(u,.413,edge,.313,.792,.308,slate,grate);
      h.box(u,.828,edge,.339,.082,.349,brass);
      h.trim([u,3.973,.681],[u,3.697,lip],.144,brass);
      h.trim([u,2.952,edge],[u,3.798,edge-1.035],.089,copper);
      h.box(u,3.576,edge,.348,.124,.323,copper);
      h.lamp(u,1.659,edge+.112,.047,1.501,.038,tone,1.321);
      obstacle(u,edge,.322,.328,'arcade post');
      const [x,z]=v(u,3.153);
      kit.pool(x,z,tone,4.96,4.368,.621)
   }
   for(let e of either){
     const u=e*half*.343;
     // Two-faced hanging enamel on the post nearest the entrance.
     h.box(u-e*.737,3.081,edge-.232,1.577,.087,.121,brass);
     h.trim([u,3.447,edge-.248],[u-e*.647,3.091,edge-.244],.068,copper);
     h.box(u,3.052,edge-.179,.128,.214,.584,brass);
     h.box(u-e*1.467,2.851,edge-.223,.102,.507,.103,iron);
     h.box(u-e*1.471,3.014,edge-.737,.103,.082,1.29,copper);
     for(let j=0;j<2;j++)h.box(u-e*1.471,2.816,edge-.352-.91*j,.041,.421,.04,silver);
     if(e>0){
       for(let f of either)sign(h,sideBlade,u-e*1.475+f*.077,2.532,edge-.887,1.927,f*PI/2,1.41,iron,brass)
     }else{
       for(let j=0;j<2;j++){
          const x=u-e*1.472,z=edge-.352-.91*j;
          h.cylinder(x,2.549,z,.192,.504,brass,metal,10);
          h.cylinder(x,2.557,z,.199,.388,lit(tone,1.32),light,10);
          h.cylinder(x,2.247,z,.081,.119,iron,metal,10)
       }
     }
     // The wider front name stays clear of the lintel.
     h.lamp(u-e*1.478,3.057,edge-.157,.12,.136,.117,tone,.935);
     for(let j=1;j<=n;j++){
       const U=e*j*half/n;
       h.trim([U,4.076,.611],[U,3.757,lip],.066,slate);
       h.box(U,3.581,lip+.116,.051,.26,.066,brass)
     }
   }
   sign(h,blade,0,3.893,lip+.244,4.813,0,1.73,face,brass);
   for(let side of either){
     h.box(side*2.041,3.884,lip+.067,.082,1.317,.221,iron);
     h.trim([side*2.04,4.507,lip],[side*2.04,3.828,lip-1.246],.083,brass)
   }
 });
 local(g,()=>{
    const K=half/n;
    for(let j=-n;j<n;j++){
       const u=j*K;
       g.q([u,4.062,.711],[u+K,4.062,.711],[u+K,3.733,lip],[u,3.733,lip],face,clear)
    }
 });
 local(d,()=>{
   for(let j=-n;j<=n;j++){
     const u=j*half/n;
     d.box(u,.034,2.623,.032,.018,5.154,iron);
     for(let k of either)d.box(u+k*.178,.047,4.94,.027,.019,.394,brass);
     if(j===0||abs(j)%3===0){
        d.box(u,3.683,2.712,.193,.134,2.071,ink);
        d.lamp(u,3.601,2.712,.137,.049,1.954,tone,1.472)
     }
   }
   for(let e of either){
     const k=half*.478*e;
     // The letter slots differ on the two banks. Delivered envelopes
     // and a few folded umbrellas make the sheltered edge readable.
     d.box(k,1.115,1.106,2.014,2.156,.768,face,grate);
     for(let i=0;i<4;i++)for(let j=0;j<5;j++){
       const u=k-.724+i*.486,q=.392+j*.387;
       d.box(u,q,1.523,.456,.348,.128,(i+j)%3?iron:face);
       d.box(u,q+.064,1.609,.311,.029,.037,brass);
       d.box(u-.068,q-.065,1.605,.187,.072,.022,tin);
       d.box(u+.103,q-.077,1.654,.063,.065,.082,silver);
       if((i*3+j+id)%5===1)d.profile(u,q+.052,1.653,.281,.027,.142,0xffd7b1,timber,.082)
     }
     d.box(k,2.263,1.241,2.314,.188,1.059,brass);
     d.lamp(k,2.163,1.589,1.996,.044,.144,tone,1.164);
     obstacle(k,1.207,2.115,.981,'letter slots');
     const u=e*.811*half;
     d.box(u,.299,edge-.053,3.033,.603,.691,face,timber);
     d.box(u,.625,edge-.03,3.131,.11,.737,brass);
     d.box(u,.689,edge-.033,2.961,.051,.601,ink);
     d.lamp(u,.334,edge+.307,2.758,.042,.044,tone,.822);
     for(let j=-3;j<=3;j++)bush(d,u+j*.421,.72,edge,.448+.219*cos(j+id),stamp(key,j,e),11,j%3===0);
     obstacle(u,edge-.047,3.164,.778,'arcade garden');
     for(let j=0;j<=3;j++){
        const U=(.74+j*.087)*half*e,H=2.876+.161*cos(j*1.461+key);
        d.box(U,(H+3.67)/2,edge-.483,.028,3.67-H,.021,copper);
        d.cylinder(U,H,edge-.483,.191,.319,brass,metal,10);
        d.cylinder(U,H-.067,edge-.483,.197,.236,lit(tone,1.15),light,10);
        d.cylinder(U,H-.215,edge-.483,.094,.061,copper,metal,8)
     }
   }
 });
 kit.add(h,'Bank arcade · '+id);kit.add(d,'Bank arcade · letters '+id,89);kit.add(g,'Bank arcade · tinted canopy '+id,126,true)
}
export function houseStreets(kit){
  for(const p of kit.api.lots)if(p.use==='housing')arcade(kit,p);
  west(kit);east(kit)
}

// The long walk keeps two unbroken lines along its edge. Rain gardens
// divide it into smaller courts; clearings match the occupied addresses.
function west(kit){
 const h=new Press(),d=new Press();
 const u=-247.84;
 for(const x of [-249.088,-246.644]){
    h.box(x,y+.024,-830.5,.096,.051,173.51,copper);
    h.box(x+.122,y+.012,-830.5,.041,.033,173.51,tin);
    for(let j=0;j<66;j++){
       const z=-746.884-j*2.562;
       d.box(x,y+.031,z,.165,.033,.769,brass);
       if(j%4===2)d.lamp(x,y+.041,z,.153,.031,.368,ivory,.893)
    }
 }
 const label=['wash','gear','folds','echo'];
 for(const [i,z]of [-758.862,-779.21,-803.21,-824.187,-845.375,-866.43,-888.13,-910.694].entries()){
    const shape=bevel(u,z,2.071,9.611,.72,.784);
    h.podium(shape,y-.023,.67,mahogany,0x392226,concrete);
    h.rim(shape,y+.232,.271,.063,deep);
    h.rim(shape,y+.592,.056,.087,lit(i%4===1?pale:0xf4b476,.976),light);
    h.rim(shape,y+.697,.093,.151,brass);
    kit.polygon(shape,.426,'west rain garden');
    const side=i%2?1:-1,X=u,Z=z+2.162*side;
    for(let k=-6;k<=6;k++){
       const hue=k===2?7:10;
       bush(d,u+.421*sin(k+i),y+.681,z+k*.636,.676+.184*cos(31*k+i),stamp(470217,i,k),hue,k%2===1)
    }
    tree(kit,u,y+.724,z-1.357*side,5.476+.977*sin(i),stamp(4813,i),i%3===2,i%3===1);
    h.box(X,y+2.184,Z,.171,4.348,.172,iron);
    h.box(X,y+1.122,Z,.306,1.041,.323,brass);
    h.box(X,y+4.223,Z,1.964,.147,.281,copper);
    for(let e of either){
       h.trim([X,y+3.377,Z],[X+e*.786,y+4.196,Z],.067,brass);
       h.cylinder(X+e*.871,y+3.968,Z,.268,.391,ink,metal,12);
       h.cylinder(X+e*.871,y+3.738,Z,.234,.284,lit(pale,1.713),light,12);
       h.cylinder(X+e*.871,y+3.624,Z,.298,.062,brass,metal,12)
    }
    if(!(i%2)){
       for(let e of either)sign(h,label[i/2],X+.158*e,y+2.716,Z,2.104,e*PI/2,1.63,iron,brass)
    }else{
       h.lamp(X,y+2.6,Z,.187,1.155,.187,ivory,1.169)
    }
    kit.pool(u,z,warm(i),6.236,8.314,.936);
    kit.pool(X-2.211,Z,ivory,4.511,3.422,.764)
 }
 kit.add(h,'Bank houses · rain gardens');
 kit.add(d,'Bank houses · cornflowers',109);
}
const warm=i=>i%2?0xf2c08c:0xfb9654;
function east(kit){
 const X=lineX,h=new Press(),d=new Press(),g=new Press();
 for(let e of either){
   const u=X+e*2.587;
   h.box(u,y+.016,-745.918,.203,.031,123.037,copper);
   h.box(u-.203*e,y+.021,-745.918,.082,.043,123.092,tin);
   for(let j=0;j<49;j++){
     d.lamp(u,y+.041,-685.21-j*2.49,.102,.011,.826,0x9dcfea,.926)
   }
 }
 for(let j=0;j<6;j++){
   const z=lamps[j],tone=j%2?calm:0xfcb47f;
   kit.pool(X+.392,z,tone,5.712,9.328,.836);
   h.box(X+1.764,y+1.573,z,.284,3.136,.138,iron);
   h.box(X+1.624,y+.526,z,.681,1.073,.528,slate);
   h.lamp(X+1.759,y+1.828,z,.295,1.472,.168,tone,1.274);
   h.box(X+1.917,y+1.756,z,.049,1.807,.036,tin);
   h.box(X+1.991,y+2.767,z,.176,.211,2.794,brass);
   h.lamp(X+1.991,y+2.633,z,.189,.078,2.672,tone,1.17);
   const tag=['park','umbrella','sown','tram','skylight','kitchen'][j];
   if(tag==='umbrella'){
      const U=X+2.024;
      d.box(U,y+.334,z,.429,.659,2.284,deep,grate);
      for(let i=0;i<7;i++){
          const V=z+(i-3)*.28,c=[0xc86441,0x75436e,0xb58739,0x4964a8,0x548f8e,0x886744][(i+4)%6];
          d.turn(U,y+.368,V,[[.055,0],[.118,.56],[.121,.686],[.083,.593],[.044,.743]],c,timber,8,'y');
          d.cylinder(U,y+.882,V,.133,.057,brass,metal,8);
          d.cylinder(U,y+1.173,V,.018,.318,silver,metal,8);
          d.place(U,y+1.332,V,PI/2,()=>d.arc(.058,0,0,.058,.016,-.202,PI,brass,metal,9));
      }
      kit.solid(U,z,.452,2.282,.373,'umbrella rack')
   }
   sign(h,tag,X+2.082,y+2.455,z,2.344,PI/2,1.661);
   kit.solid(X+1.493,z,1.088,.56,.354,'pier lamp');
   for(let e of either){
     for(let k=0;k<3;k++){
       const bushZ=z+e*(1.112+k*.631);
       d.box(X,y+.34,bushZ,1.071,.661,.622,j%2?deep:mahogany,timber);
       d.box(X,y+.664,bushZ,1.124,.092,.638,brass);
       d.lamp(X+.571,y+.433,bushZ,.037,.061,.554,tone,.912);
       bush(d,X,y+.717,bushZ,.693,stamp(493,k,j+e),12,k!==1)
     }
     kit.solid(X,z+e*1.821,1.135,1.973,.379,'windowsill garden');
     for(let k=0;k<2;k++){
       d.box(X-.812+k*1.071,y+.342,z+e*1.412,.101,.672,.102,brass)
     }
     h.trim([X+1.694,y+2.072,z+e*.039],[X+1.992,y+2.791,z+e*.883],.075,slate)
   }
   // Solid wind-breaks leave two long open bays in every direction.
   const shade=0x354655;
   for(let e of either){
      const V=z+e*4.132,U=X-1.873;
      if((j===3&&e===1)||(j===4&&e===1))continue;
      h.box(U,y+.338,V,.201,.678,3.901,shade,grate);
      h.box(U,y+2.259,V,.141,.133,3.902,brass);
      h.lamp(U,y+2.144,V,.153,.064,3.725,tone,.921);
      g.face([U,V-1.946],[U,V+1.946],y+.667,y+2.211,0x4ba4b4,clear);
      for(let i=-1;i<=1;i++)d.box(U,y+1.423,V+1.877*i,.116,1.939,.092,brass);
      kit.solid(U,V,.23,3.909,.361,'rail wind-break')
   }
 }
 // Local geometry under the train at the table. Low roof, warm light,
 // blue sight-line to the water between the varnished steel arches.
 const x=tableX,z=tableZ;
 for(let j=0;j<9;j++){
    let dX=x-2.867+j*.531;
    h.box(dX,y+2.531,z,.213,.135,5.541,0x675049,timber)
 }
 for(let e of either){
   const V=z+e*1.862;
   h.box(x-2.461,y+1.242,V,.178,2.532,.173,iron);
   h.box(x-.693,y+2.424,V,4.459,.182,.194,brass);
   h.trim([x-2.461,y+1.797,V],[x-2.011,y+2.387,V],.109,copper);
   h.lamp(x-2.35,y+1.351,V,.041,1.771,.097,pale,1.38);
   h.box(x+.463,y+2.403,V,.061,.189,.069,iron);
   h.cylinder(x+.463,y+2.326,V,.268,.13,brass,metal,10);
   h.cylinder(x+.463,y+2.193,V,.209,.148,lit(0xffc576,1.85),light,10);
   kit.solid(x-2.461,V,.197,.197,.362,'table framing')
 }
 h.box(x+1.482,y+2.437,z,.138,.139,3.958,copper);
 sign(h,'match',x+1.67,y+2.581,z,2.276,PI/2,1.564);
 // From the lake, the original station-side lettering is hidden by the roof.
 // Mount the reverse face between existing columns, clear of the table.
 h.box(x-2.461,y+2.419,z,.186,.214,3.914,iron);
 for(const s of either)h.box(x-2.565,y+2.591,z+s*1.173,.187,.618,.083,brass);
 sign(h,'match',x-2.738,y+2.556,z,2.868,-PI/2,1.315);
 kit.pool(x+.613,z,pale,5.32,4.97,.922);
 kit.add(h,'North Line · 6 rain stops');kit.add(d,'North Line · light gardens',91);kit.add(g,'North Line · wind shields',110,true)
}
