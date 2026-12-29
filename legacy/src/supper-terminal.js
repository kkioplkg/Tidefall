import {Craft,pi,S,sn,mul,steel,glaze,lacquer,matte,vinyl,stone,wool,emit,tube,chrome,mirror,
 gunmetal,almond,ivory,teal,blue,mint,ice,coral,sun,amber,dark,ink,slate} from './supper-craft.js';
import {signs} from './supper-print.js';

const steelTone=0x65778a;

const navy=0x112338,cobalt=0x233d55,azure=0x398aa8,melon=0xff933c,pearl=0xffefc8;
function pane(g,left,right,y,z,height,colour=mirror){
 g.q([left,y,z],[right,y,z],[right,y+height,z],[left,y+height,z],colour);
}
export function travelCase(h,x,y,z,yaw,colour,w=.469,height=.643,full=true){
 const d=w*.577;
 h.at(x,y,z,yaw,()=>{
   h.cushion(0,height*.5+.057,0,w,height,d,.063,.022,colour,lacquer,4,'z');
   h.cushion(0,height*.5+.057,.021,w+.008,height+.009,.018,.064,.003,ink,matte,3,'z');
   const u=w/6;
   for(let j=-2;j<=2;j++){
     h.cushion(j*u,height*.513+.053,d*.5+.006,.034,height*.682,.019,.014,.004,mul(colour,1.443),glaze,2,'z');
   }
   const y=height+.057;
   h.box(0,y+.012,0,.194,.032,.031,dark);
   h.box(0,y+.059,0,.162,.021,.026,chrome);
   for(let s of S){
     h.box(s*.069,y+.031,0,.021,.058,.022,gunmetal);
     h.cylinder(w*.314*s,.038,d*.371,.039,.029,dark,wool,8,'x');
     if(full)h.cylinder(w*.314*s,.038,-d*.351,.039,.026,dark,wool,8,'x');
   }
   if(full){
     h.box(w*.483,y*.571,.039,.031,.102,.051,gunmetal);
     h.rail([.015,y+.034,.011],[.096,y-.057,d*.553],.005,amber,matte,5);
     h.at(.091,y-.093,d*.589,0,()=>{
       h.box(0,0,0,.071,.159,.016,almond,wool);
       h.label(0,0,.011,.153,.068,signs.ticket,.961,0);
     },1,.049,1.441);
   }
 });
}
function apron(h,d,g){
 // Original terminal footprint: 28 x 26 m. The glazed waiting room uses
 // the front 7.5 m only. All opaque returns close at the former base slab.
 h.box(0,2.471,-16.764,27.978,4.94,18.475,dark);
 h.box(0,.021,-3.754,27.958,.044,7.516,0x384153,stone);
 h.box(0,4.752,-3.712,27.985,.391,7.654,gunmetal,steel);
 h.box(0,2.37,-7.469,27.947,4.71,.16,blue,glaze);
 for(const s of S){
   h.box(s*13.845,2.434,-3.719,.261,4.887,7.599,slate);
   h.box(s*13.773,2.354,.221,.431,4.789,.681,navy,lacquer);
   h.box(s*13.738,2.345,.561,.081,4.069,.044,melon,emit+.977);
   h.box(s*4.657,2.244,.171,.714,4.483,.618,cobalt,steel);
   h.box(s*4.657,2.204,.479,.623,4.297,.163,gunmetal,steel);
   h.box(s*4.657,2.187,.579,.452,4.109,.109,navy,lacquer);
   h.box(s*4.657,.32,.639,.759,.618,.354,dark);
   h.box(s*4.657,.653,.638,.739,.074,.367,chrome);
   h.box(s*4.657,1.299,.642,.056,.788,.041,s<0?sun:ice,emit+1.74);
   h.label(s*4.657,2.119,.641,.401,.401,s<0?signs.gate1:signs.gate2,1.298);
   for(let j=0;j<4;j++)h.box(s*4.657,2.785+j*.126,.64,.271,.053,.031,chrome);
   // Stepped walls between landside, waiting lounge and luggage room.
   h.box(s*4.668,2.291,-3.698,.481,4.571,7.54,cobalt,lacquer);
   for(let z of [-1.681,-4.697,-6.654]){
     h.box(s*4.664,1.928,z,.582,3.52,.159,slate);
     h.box(s*4.664,2.026,z+.114,.594,3.388,.039,s<0?ivory:ice,emit+.876);
   }
   const u=s*9.289;
   h.box(u,.276,.079,8.646,.518,.351,navy);
   h.box(u,.516,.194,8.672,.054,.127,chrome);
   h.box(u,.292,.251,8.49,.029,.039,s<0?amber:ice,emit+1.454);
   h.box(u,3.909,.086,8.681,1.986,.447,cobalt,lacquer);
   h.box(u,3.732,.367,8.672,1.472,.212,navy,lacquer);
   h.box(u,3.033,.393,8.604,.086,.316,gunmetal);
   for(let j=0;j<4;j++){
     const q=u+(j-1.5)*2.154;
     pane(g,q-1.077,q+1.077,.543,.086,2.51,ice);
     h.box(q,2.768,.149,2.111,.045,.077,gunmetal);
     for(let i=0;i<6;i++)d.box(q-.599+i*.24,.728,.094,.125,.015,.009,ivory,glaze);
   }
   for(let j=-2;j<=2;j++){
     const x=u+j*2.155;
     h.box(x,1.83,.089,.069,2.799,.169,gunmetal);
     h.box(x,1.853,.19,.023,2.639,.029,chrome);
   }
   for(let j=-3;j<=3;j++){
     const x=u+j*1.111;
     h.box(x,4.284,.479,.027,.597,.041,steelTone,steel);
     if(Math.abs(j)%2===1)h.box(x,4.422,.511,.027,.134,.026,s<0?melon:ice,emit+1.716);
   }
   // Folded illuminated wayfinding panels on the canopy soffit.
   h.cushion(u,3.765,.539,3.569,.966,.155,.216,.036,navy,lacquer,4,'z');
   h.label(u,3.758,.619,3.267,.928,s<0?signs.gate:signs.pods,1.517);
   for(let t of S){
     h.box(u+t*2.817,3.734,.511,1.758,.041,.058,s<0?melon:ice,emit+.715);
     for(let j=0;j<3;j++){
       const x=u+t*(3.594+.127*j);
       d.rib([x-.063*t,3.62,.57],[x,3.734,.57],.031,.031,s<0?melon:ice,emit+.873);
       d.rib([x-.063*t,3.85,.57],[x,3.734,.57],.031,.031,s<0?melon:ice,emit+.873);
     }
   }
 }
 h.box(0,4.76,.123,28.176,.336,1.129,dark);
 // Leave the first 4 m open for the glass street lift.
 h.box(2.146,4.624,.468,23.851,.056,.941,gunmetal);
 h.box(2.146,4.591,.913,23.806,.024,.063,amber,emit+.91);
 h.cushion(2.145,3.166,.537,23.49,.219,1.578,.387,.049,navy,lacquer,5);
 h.trim(2.145,3.148,.537,23.539,1.586,.387,.051,chrome);
 h.trim(2.145,3.103,.537,23.541,1.588,.387,.029,ivory,emit+1.123);
 for(let j=-8;j<=11;j++){
   const x=j*1.161;
   h.box(x,3.028,.752,.071,.079,.966,slate,steel);
   if(j%2!==0)h.box(x,2.984,.781,.614,.024,.172,ivory,emit+2.011);
 }
 for(let j=-6;j<=6;j++){
   const x=j*2.075;
   h.box(x,3.311,-3.841,.248,.296,7.096,navy,steel);
   h.box(x,3.162,-3.841,.121,.029,6.706,j%2===0?ice:pearl,emit+1.102);
   h.box(x,3.652,-.164,.053,1.778,.173,chrome);
 }
 // Central bank of closed airside doors behind the check-in totems.
 h.box(0,3.885,.041,8.781,1.681,.688,cobalt);
 h.cushion(0,4.009,.488,8.597,1.009,.313,.317,.047,dark,lacquer,6,'z');
 h.label(0,4.01,.651,6.69,.973,signs.inc,1.614);
 h.box(0,.061,.079,8.622,.092,.469,chrome);
 h.box(0,.124,.292,8.467,.049,.067,amber,emit+1.151);
 for(let j=-2;j<=2;j++){
   h.box(j*2.103,1.612,.117,j?.109:.079,2.982,.267,j?gunmetal:chrome);
 }
 for(const s of S){
   const x=s*1.038;
   pane(g,x-1.043,x+1.043,.111,.117,2.932,ice);
   pane(g,s*3.157-1.049,s*3.157+1.049,.097,.098,2.96,mirror);
   h.box(x,1.14,.144,1.979,.268,.071,cobalt,lacquer);
   h.box(x,1.291,.145,1.984,.024,.078,sun,emit+.966);
   h.box(x,.992,.159,1.931,.024,.051,chrome);
   h.box(x,.274,.131,2.016,.274,.071,navy);
   for(let j=0;j<6;j++){
     const u=s*(.283+j*.252);
     d.flash(2,j/6,()=>{
       d.rib([u,1.077,.196],[u+s*.094,1.143,.196],.025,.017,ivory,emit+1.211);
       d.rib([u,1.204,.196],[u+s*.094,1.143,.196],.025,.017,ivory,emit+1.211);
     },.461);
   }
   for(let j=0;j<10;j++)h.box(s*3.117,.238+j*.056,.139,1.943,.032,.047,navy);
   h.box(s*3.112,1.077,.128,1.978,.171,.121,gunmetal);
   for(let z of [-2.041,-4.213,-6.241]){
     h.box(s*3.808,1.712,z,.274,3.356,.294,slate,steel);
     h.box(s*3.694,1.704,z+.177,.039,2.987,.027,ice,emit+1.187);
     h.rib([s*3.83,2.217,z],[s*2.648,3.309,z],.253,.317,gunmetal);
   }
 }
 h.box(0,1.812,-7.362,7.134,3.429,.132,slate);
 h.label(0,1.855,-7.282,6.924,3.186,signs.poster,1.203);
 h.cushion(0,2.45,-1.799,4.403,.681,.191,.091,.024,dark,lacquer,4,'z');
 h.label(0,2.447,-1.695,4.209,.589,signs.route,1.431);
 for(let s of S)h.box(s*1.979,2.933,-1.801,.039,.526,.097,chrome);
}
function kiosk(h,d,x,z){
 h.cushion(x,.134,z,.749,.246,.577,.117,.023,dark,lacquer,4);
 h.cushion(x,.792,z,.612,1.282,.476,.083,.016,chrome,steel,3);
 h.cushion(x,.813,z+.189,.567,1.19,.187,.069,.014,navy,lacquer,4);
 h.trim(x,.266,z,.676,.531,.095,.046,amber,emit+1.913);
 h.at(x,1.443,z+.033,0,()=>{
   h.cushion(0,0,0,.679,.638,.215,.063,.029,gunmetal,steel,4,'z');
   h.label(0,.034,.114,.492,.471,signs.desk,1.851);
   h.box(0,-.239,.116,.397,.022,.017,mint,emit+1.386);
 },1,-.284);
 h.box(x,.931,z+.319,.511,.089,.179,gunmetal,steel);
 d.box(x,.951,z+.409,.36,.017,.012,ink);
 d.box(x,.931,z+.421,.289,.009,.013,mint,emit+1.244);
 h.box(x,.591,z+.285,.353,.114,.031,blue,lacquer);
 d.box(x,.592,z+.304,.269,.03,.018,dark);
 d.label(x,.517,z+.349,.159,.073,signs.ticket,1.052,0,-.17);
}
function chairs(h,d,x,z,n){
 h.box(x,.339,z,n*.646,.094,.11,chrome,steel);
 for(let s of S){
   const u=x+s*(n*.5-.414)*.646;
   h.rail([u,.084,z],[u,.363,z],.039,gunmetal,steel,6);
   h.box(u,.076,z,.071,.059,.518,gunmetal);
 }
 for(let i=0;i<n;i++){
   const u=x+(i-.5*(n-1))*.646;
   h.cushion(u,.443,z,.571,.114,.483,.062,.021,i===1?0x9f5025:azure,vinyl,3);
   h.at(u,.751,z-.28,0,()=>{
     h.cushion(0,0,0,.559,.631,.086,.091,.023,i===1?0xb4602c:blue,vinyl,3,'z');
     h.cushion(0,.174,.044,.451,.192,.041,.053,.013,slate,vinyl,3,'z');
   },1,-.168);
   d.tube([[u+.302,.424,z-.159],[u+.302,.685,z-.188],[u+.302,.681,z+.115],
    [u+.302,.64,z+.142],[u+.302,.432,z+.136]],.014,chrome,steel,6);
 }
}
function lounge(h,d){
 h.label(-9.182,1.99,-7.341,6.813,2.794,signs.mural,.841);
 h.box(-9.184,1.333,-6.918,7.625,.743,.781,navy);
 for(let j=0;j<3;j++){
   const u=-11.811+2.668*j;
   h.box(u,.641,-6.866,2.509,1.181,.846,teal,lacquer);
   h.box(u,1.198,-6.834,2.561,.104,.922,chrome);
   h.box(u,1.436,-6.627,.423,.415,.109,gunmetal);
   h.label(u,1.434,-6.55,.314,.319,signs.desk,1.29);
 }
 chairs(h,d,-7.419,-1.417,4);
 chairs(h,d,-11.412,-2.416,5);
 chairs(h,d,-8.511,-4.157,5);
 h.cushion(-10.872,2.153,-1.862,3.492,1.669,.161,.13,.023,gunmetal,steel,5,'z');
 h.label(-10.872,2.151,-1.768,3.27,1.519,signs.flights,1.819);
 for(let s of S)h.rail([-10.872+s*1.265,2.914,-1.864],[-10.872+s*1.265,3.411,-1.864],.023,steelTone,steel,6);
 travelCase(d,-5.819,.054,-1.247,.41,0xa86d31,.41,.571);
 travelCase(d,-8.471,.054,-2.18,-.278,0x84373a,.527,.669);
 travelCase(d,-9.286,.054,-2.237,.309,0x40718d,.473,.512);
}
function baggage(h,d){
 const x=8.801,z=-2.471;
 h.cushion(x,.324,z,8.564,.556,1.519,.196,.039,gunmetal,steel,4);
 h.box(x,.625,z,8.242,.091,1.214,ink);
 for(let sign of S){
   const u=x+3.664*sign;
   h.box(u,.437,z+.741,1.264,.747,.183,navy);
   // Fully shrouded return so looping luggage cannot be seen jumping.
   h.cushion(u,1.389,z+.583,1.383,2.036,.587,.169,.031,cobalt,lacquer,4);
   h.box(u,1.379,z+.917,1.273,1.841,.117,dark);
   h.label(u,1.586,z+.991,.89,.896,signs.air,1.38);
   h.box(u,.91,z+.991,.875,.037,.028,mint,emit+1.138);
   h.box(u,2.264,z,1.373,.309,1.816,gunmetal);
   h.box(u,1.373,z-.636,1.313,1.907,.222,cobalt);
 }
 for(let j=0;j<45;j++){
   const u=x-3.148+.143*j;
   h.box(u,.672,z,.119,.037,1.166,steelTone);
   if(j%2===1)d.flash(2,j/45,()=>d.box(u,.541,z+.779,.1,.031,.016,ice,emit+1.711),.231);
 }
 for(let i=0;i<4;i++){
   const c=[0xb65c29,0x36798f,0xc4b293,0x923846][i];
   d.flash(9,i*1.87,()=>travelCase(d,x,.69,z,.078*sn(i*3.827),c,.47+.047*(i%2),.544+.07*i));
 }
 h.box(x,2.851,-4.031,7.581,.733,.251,navy);
 h.label(x,2.846,-3.894,5.123,.673,signs.route,1.468);
 for(let j=0;j<16;j++){
   const u=5.417+j*.469;
   h.box(u,1.254,-6.872,.421,2.438,.833,cobalt,lacquer);
   for(let k=0;k<4;k++){
     h.box(u,.377+k*.574,-6.421,.412,.529,.069,gunmetal);
     d.box(u+.115,.377+k*.574,-6.373,.061,.078,.018,ink);
     d.box(u+.115,.446+k*.574,-6.369,.059,.021,.019,k===2?coral:mint,emit+.891);
   }
 }
}
// The old base slab occupied this entire ground floor. Keep the profile
// closed along the long sight line from the quay when baggage, gates and
// lounge chairs drop outside their near detail ranges.
function distantConcourse(){
 const h=new Craft();
 h.box(0,2.47,-12.98,27.99,4.94,25.94,navy,matte);
 h.box(0,3.145,.301,27.851,.132,1.022,chrome);
 h.box(0,3.083,.818,27.824,.044,.051,ivory,emit+1.16);
 h.label(0,4.01,.652,6.69,.973,signs.inc,1.614);
 for(let s of S){
   h.box(s*4.67,2.413,.198,.759,4.811,.666,cobalt);
   h.box(s*4.67,1.486,.542,.067,1.371,.069,s>0?ice:sun,emit+1.37);
   const u=s*9.289;
   h.label(u,3.758,.619,3.267,.928,s<0?signs.gate:signs.pods,1.517);
   h.box(u,.534,.188,8.597,.046,.272,s>0?ice:sun,emit+.931);
   for(let i=-1;i<=1;i++)h.box(u+i*2.159,1.761,.081,.081,2.528,.171,gunmetal);
   for(let t of S)h.box(u+t*2.817,3.734,.511,1.758,.041,.058,s<0?melon:ice,emit+.715);
 }
 h.label(-9.08,1.837,.023,6.629,2.477,signs.mural,.788);
 h.label(-10.699,2.131,.041,3.27,1.519,signs.flights,1.49);
 h.label(.015,1.656,.024,5.881,2.627,signs.poster,1.008);
 h.label(.06,2.448,.057,4.209,.589,signs.route,1.224);
 h.box(0,1.126,.161,4.236,.178,.151,slate);
 for(let s of S){
   h.box(s*3.117,.896,.457,.664,1.633,.52,gunmetal);
   h.box(s*3.117,1.436,.802,.534,.452,.254,ice,emit+.714);
 }
 h.box(9.273,1.528,.022,7.567,1.896,.054,0x182a3e);
 for(let j=0;j<5;j++)h.box(6.114+1.527*j,1.554,.066,.747,.911,.049,j%2?oxideCase:azure,glaze);
 return h;
}
const oxideCase=0x904326;
export function terminal(env,scene,light){
 const a=env.workshop(scene,'NADIR · South concourse',0,130,pi,1);
 const h=new Craft(),d=new Craft(),g=new Craft();
 apron(h,d,g);lounge(h,d);baggage(h,d);
 for(const s of S){
   kiosk(h,d,s*3.133,.793);
   kiosk(h,d,s*2.736,-3.874);
 }
 for(let j=-4;j<=4;j++)light(j*2.927,128.76,5.51,j>1?'#62c7f1':j===0?'#ffaf59':'#86b1ff',.42);
 const shell=a.batch(h,'Glazed hall and gates',91,a.finish,.318);
 a.batch(distantConcourse(),'Gate elevations',332,a.finish,0,shell);
 a.batch(d,'Flight cases, screens and readers',36);
 a.batch(g,'Check-in airside glazing',59,a.pane,1.024);
 return a.tick;
}
