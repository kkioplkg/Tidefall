import {Craft,pi,tau,S,cs,sn,path,steel,glaze,lacquer,matte,stone,emit,tube,chrome,gunmetal,
 mirror,ivory,teal,ice,mint,sun,coral,ink,slate} from './supper-craft.js';
import {signs} from './supper-print.js';
import {travelCase} from './supper-terminal.js';

const navy=0x0e2638,oxide=0x32506a,pool=0x148d9b,shell=0xe8dcc8,saffron=0xff862b,marine=0x0e435e;

// Thin sections lofted along the fuselage. The windows are a separate
// canopy on three hoops. All lengths refer to a 6.2 m exhibition model.
function glider(h,d){
 const loft=(body,profile,colour,k=glaze,start=0,span=tau)=>{
   body.skin(profile.map(([x,y,r,b])=>path(18,a=>[x,y+sn(a*span+start)*r,cs(a*span+start)*b])),colour,k);
 };
 const belly=[[-3.128,-.139,.001,.001],[-2.923,-.104,.087,.134],[-2.231,-.049,.184,.341],
 [-1.116,.017,.307,.513],[.314,.023,.352,.574],[1.538,.046,.278,.46],[2.531,.063,.162,.294],[2.877,.088,.097,.147],[2.936,.099,.018,.022]];
 loft(h,belly,shell,lacquer,0,pi);
 loft(h,belly,0x40516b,steel,pi,pi);
 const cabin=[[-2.325,.079,.008,.067],[-2.061,.123,.095,.201],[-1.451,.202,.298,.328],
   [-.852,.251,.362,.394],[-.323,.262,.336,.411],[.392,.287,.214,.342],[.891,.294,.038,.198],[.986,.291,.012,.156]];
 loft(h,cabin,0x084465,lacquer,0,pi);
 for(const i of [2,4,5]){
   const [x,y,r,b]=cabin[i];
   h.tube(path(12,t=>[x,y+sn(t*pi)*r,cs(t*pi)*b]),i===4?.022:.016,i===4?chrome:oxide);
 }
 const side=(a,s)=>a.map(([x,y,z])=>[x,y,s*z]);
 for(const s of S){
   const glow=s>0?coral:mint;
   const edge=belly.map(([x,y,r,b])=>[x,y,(b+.008)*s]);
   h.tube(edge,.029,saffron,lacquer);
   d.tube(edge.slice(1,-1).map(([x,y,z])=>[x,y+.056,z]),.009,navy);
   d.tube(side([[-1.916,.231,.189],[-1.443,.415,.256],[-.852,.495,.299]],s),.011,ice,emit+.72);
   // The structural wing is swept back. Each tip has a folded, raked
   // winglet; navigation lamps are set into the wing's actual thickness.
   const stations=[[-.955,1.723,.45,-.063,.107],[.124,2.105,1.611,-.023,.073],
     [1.834,2.453,3.608,.112,.037],[2.069,2.487,3.821,.191,.032],[2.595,2.777,3.976,.769,.023]];
   const foil=([a,b,z,y,r])=>[[a,y,s*z],[a*.73+b*.27,y+r,s*z],[b,y,s*z],[a*.74+b*.26,y-.71*r,s*z],[a,y,s*z]];
   h.skin(stations.map(foil),shell,lacquer);h.lid(foil(stations.at(-1)),navy,steel);
   h.tube(stations.map(([a,b,z,y])=>[a,y,s*z]),.027,chrome,steel);
   h.tube(stations.map(([a,b,z,y])=>[b,y,s*z]),.03,navy,steel);
   for(const [n,v,c] of [[.178,.225,navy],[.255,.374,saffron]]){
     h.skin(stations.map(([a,b,z,y,r])=>[n,v].map(u=>[a*(1-u)+b*u,y+r*Math.min(1,u/.27)+.011,s*z])),c,lacquer);
   }
   h.rail([2.479,.667,3.946*s],[2.691,.772,3.98*s],.041,glow,emit+2.54,8);
   h.rail([-1.818,-.168,.287*s],[-.911,-.232,.355*s],.023,ice,emit+1.54,7);
   // Twin desaturated aluminium ducts with inlet guide vanes visible
   // through the glazed wrap-around corner.
   const z=s*1.264,y=.072;
   h.turn(0,y,z,[[.254,-.473],[.351,-.44],[.413,-.259],[.442,.218],[.399,1.263],[.331,1.89],[.235,2.184]],shell,lacquer,18,'x');
   h.turn(0,y,z,[[.381,-.416],[.298,-.485],[.261,-.478],[.208,-.311]],gunmetal,steel,18,'x');
   h.cylinder(-.291,y,z,.264,.067,ink,matte,16,'x');
   h.cylinder(-.391,y,z,.026,.137,chrome,steel,12,'x',.116);
   h.ring(-.475,y,z,.289,.017,mint,emit+1.519,20,5,'x');
   h.turn(0,y,z,[[.441,-.098],[.452,.306],[.428,.627]],saffron,lacquer,18,'x');
   h.turn(0,y,z,[[.341,1.823],[.283,2.131],[.233,2.348],[.206,2.341],[.171,2.148]],oxide,steel,18,'x');
   h.ring(2.289,y,z,.246,.019,ice,emit+1.874,20,5,'x');
   h.cylinder(2.185,y,z,.215,.083,pool,emit+1.132,16,'x');
   for(let j=0;j<14;j++){
     const a=j*tau/14;
     d.rib([z+.064*cs(a),y+.064*sn(a),-.365],[z+.242*cs(a+.26),y+.242*sn(a+.26),-.365],.014,.018,chrome,steel,.039,'x');
   }
   const tail=[[1.488,.147,.162*s],[2.542,1.038,.612*s],[2.894,1.036,.613*s],[2.628,.123,.207*s]];
   h.q(...tail,navy,glaze);
   h.rail(tail[1],tail[2],.026,saffron,emit+1.18,6);
   h.rail(tail[1],tail[0],.019,chrome,steel,6);
 }
}
function suspend(h,d){
 const x=-4.931,z=-4.697;
 h.at(x,1.997,z,.502,()=>glider(h,d),1,.226,-.102);
 h.cushion(x,.438,z,6.947,.838,4.278,1.971,.071,navy,lacquer,9);
 h.trim(x,.782,z,6.961,4.291,1.977,.047,mint,emit+1.14,9);
 h.cushion(x,.932,z,5.948,.152,3.437,1.391,.041,gunmetal,steel,9);
 h.cushion(x,1.026,z,5.738,.063,3.211,1.381,.023,marine,glaze,8);
 for(const s of S){
   const u=x+s*1.251,t=z-.706*s;
   h.rail([u,1.012,t],[u,2.031-.171*s,t],.061,chrome,steel,9);
   h.cylinder(u,1.098,t,.14,.091,gunmetal);
   h.rail([u,2.113-.13*s,t],[u,4.747,t],.008,chrome,steel,5);
 }
 h.box(x,.711,-2.47,1.213,.394,.213,oxide);
 h.box(x,.825,-2.337,1.057,.041,.074,ivory,emit+1.677);
 h.label(x,.559,-2.351,.513,.511,signs.air,1.54);
 // A three-axis wind-tunnel frame behind the model.
 h.ring(x,2.221,z-1.844,2.111,.114,marine,steel,48,6,'z');
 h.ring(x,2.221,z-1.732,2.133,.033,ice,emit+1.616,53,6,'z');
 h.ring(x,2.221,z-2.779,1.826,.039,ivory,emit+1.09,47,6,'z',.977,5.535);
 for(let i=0;i<36;i++){
   const t=tau*i/36;
   d.flash(2,i/36,()=>d.rib([x+2.283*cs(t),2.221+2.283*sn(t),z-1.861],[x+2.427*cs(t),2.221+2.427*sn(t),z-1.861],.086,.051,mint,emit+1.813),.118);
 }
}
function helmet(h,x,y,z,yaw,colour){
 h.at(x,y,z,yaw,()=>{
   h.cylinder(0,.023,0,.125,.046,gunmetal,steel,12);
   h.cylinder(0,.111,0,.055,.147,slate,steel,9);
   h.orb(0,.239,0,.187,colour,lacquer,12,1.075,1.134);
   h.orb(0,.229,.089,.182,0x083549,lacquer,12,.714,.927);
   h.turn(0,.164,0,[[.126,-.105],[.174,-.093],[.205,-.036]],colour,lacquer,13,'y',-.234,3.639);
   for(const s of S){
     h.cylinder(.179*s,.247,.012,.081,.042,navy,glaze,10,'x');
     h.cylinder(.198*s,.247,.012,.064,.021,chrome,steel,9,'x');
     h.cylinder(.211*s,.247,.012,.044,.012,mint,emit+.93,9,'x');
   }
   h.tube(path(8,u=>[.18*cs(pi*u),.307+.032*sn(pi*u),.071+.135*sn(pi*u)]),.011,chrome,steel,5);
   h.ring(0,.079,0,.157,.012,gunmetal,steel,15,5);
 });
}
function outfit(h,d){
 h.box(5.557,.212,-3.723,6.639,.411,1.376,navy);
 h.box(5.569,.441,-3.69,6.727,.062,1.42,chrome);
 for(let i=0;i<5;i++){
   const x=2.273+i*1.649;
   h.box(x,1.796,-3.953,.099,3.241,.173,gunmetal);
   h.box(x,1.865,-3.794,.044,3.132,.031,ice,emit+.737);
 }
 for(let j=0;j<3;j++){
   const y=.518+j*.907;
   h.box(5.581,y,-3.676,6.717,.099,1.258,oxide);
   h.box(5.581,y-.034,-3.046,6.712,.027,.039,ivory,emit+1.143);
   for(let i=0;i<4;i++){
     const x=3.059+i*1.652;
     if((i+j)%3===1)travelCase(d,x,y+.056,-3.611,-.183,[0xce7236,pool,slate][j],.431,.582,false);
     else {
       const c=[shell,oxide,saffron,teal,gunmetal][(i+2*j)%5];
       for(let k=0;k<3;k++){
         d.box(x-.341+k*.342,y+.168,-3.622,.309,.237,.369,c,glaze);
         d.box(x-.341+k*.342,y+.169,-3.427,.169,.031,.02,k?chrome:sun);
       }
       if(j===2)d.box(x,y+.373,-3.63,.524,.137,.353,gunmetal,steel);
     }
   }
 }
 for(let j=0;j<3;j++){
   const u=1.769+1.168*j,y=j===1?1.221:.996;
   h.cylinder(u,y*.5,-1.211,.472,y,navy,glaze,11);
   h.cylinder(u,y,-1.211,.493,.062,shell,lacquer,13);
   h.cylinder(u,y-.066,-1.211,.478,.029,mint,emit+1.52,13);
   h.cylinder(u,.182,-1.211,.476,.194,gunmetal,steel,12);
   helmet(d,u,y+.031,-1.211,.18*(j-1),[saffron,shell,marine][j]);
 }
 for(let j=0;j<4;j++){
   const x=5.244+j*.913,y=.59+(j%3)*.234;
   h.box(x,y*.5,-1.234,.806,y,.918,oxide,glaze);
   h.box(x,y,-1.234,.829,.051,.947,chrome,steel);
   h.box(x,y-.063,-.769,.681,.018,.037,ivory,emit+.916);
   travelCase(h,x,y+.026,-1.234,.45-.274*j,[saffron,ice,oxide,shell][j],.537,.762,false);
 }
 for(let j=0;j<2;j++){
   h.box(4.966,2.907+j*.433,-3.887,7.913,.064,.221,gunmetal);
   h.box(4.966,2.899+j*.433,-3.769,7.708,.027,.036,mint,emit+1.14);
 }
 for(let j=0;j<8;j++){
   const u=1.279+j*1.027;
   h.box(u,3.681,-1.608,.046,1.872,.046,gunmetal);
   h.cylinder(u,2.697,-1.608,.099,.182,gunmetal,steel,9);
   h.cylinder(u,2.598,-1.608,.083,.019,ivory,emit+1.74,9);
 }
}
function storefront(h,g,left,right,front){
 const x=(left+right)*.5,w=right-left;
 h.box(x,.252,.074,w,.498,.333,navy,lacquer);
 h.box(x,.459,.224,w,.112,.147,gunmetal,steel);
 h.box(x,.289,.262,w,.024,.027,ice,emit+1.022);
 h.box(x,4.053,.029,w,1.762,.647,marine,lacquer);
 h.box(x,4.046,.382,w,1.552,.153,navy,lacquer);
 h.box(x,4.688,.49,w,.039,.076,gunmetal,steel);
 h.box(x,4.672,.539,w-.134,.028,.038,ice,emit+.672);
 h.box(x,3.242,.347,w,.148,1.024,gunmetal,steel);
 h.box(x,3.181,.851,w,.031,.039,mint,emit+1.331);
 h.box(x,3.144,.624,w-.241,.032,.134,ivory,emit+1.388);
 h.box(x,2.922,.086,w,.064,.114,slate,steel);
 g.q([left,.487,.073],[right,.487,.073],[right,3.239,.073],[left,3.239,.073],mirror);
 const cols=front?6:4;
 for(let i=0;i<=cols;i++){
   const u=left+w*i/cols;
   const primary=i===0||i===cols||(front&&i===3);
   if(primary){
     h.box(u,2.457,.166,.254,4.86,.441,oxide);
     h.box(u,2.37,.381,.196,4.66,.233,navy,lacquer);
     h.box(u,1.957,.507,.041,2.582,.028,mint,emit+.871);
     h.box(u,.258,.361,.379,.506,.368,gunmetal);
     h.box(u,3.914,.533,.174,.667,.069,gunmetal);
   }else{
     h.box(u,1.831,.087,.061,2.738,.156,gunmetal);
     h.box(u,1.827,.173,.016,2.683,.03,chrome);
   }
   if(i<cols){
     const a=u+w*.5/cols;
     h.box(a,2.939,-.651,.806,.039,.716,chrome);
     h.box(a,2.913,-.657,.719,.036,.616,ivory,emit+1.412);
   }
 }
 const badge=front?4.82:0;
 h.cushion(badge,4.016,.487,4.492,1.21,.213,.239,.036,navy,glaze,4,'z');
 h.label(badge,4.016,.601,4.183,1.167,signs.strata,1.646);
 for(let s of S){
   h.box(badge+s*3.491,4.043,.499,2.143,.041,.051,mint,emit+.766);
   h.box(badge+s*3.103,3.916,.494,1.381,.027,.052,gunmetal);
 }
 if(!front)return;
 // Echelon cut-outs echoing the equipment insignia.
 for(let i=0;i<8;i++){
   const u=-8.729+i*1.065;
   const col=i===3||i===4?saffron:ice;
   h.flash(2,i/10,()=>{
     for(let j=0;j<3;j++){
       const y=3.684+j*.197;
       h.rib([u-.353+j*.091,y,.53],[u+.342+j*.091,y+.192,.53],.152,.061,col,emit+1.86,.039);
     }
   },.182);
 }
}
export function strata(env,scene,light){
 const a=env.workshop(scene,'STRATA',-9,104.95,pi*.5,2);
 const h=new Craft(),d=new Craft(),g=new Craft();
 h.box(0,.179,-5.51,19.292,.337,10.958,oxide,stone);
 h.box(0,4.76,-5.51,19.292,.334,10.958,oxide);
 h.box(0,2.421,-10.914,19.289,4.794,.127,marine,lacquer);
 h.box(9.567,2.419,-5.486,.133,4.781,10.963,oxide);
 h.box(0,2.424,-5.501,.276,4.764,10.791,marine,lacquer);
 h.box(4.827,2.381,-4.09,9.511,4.67,.159,navy);
 h.label(-5.073,2.361,-10.838,7.483,3.541,signs.poster,.9);
 h.box(-2.241,2.569,-10.756,.082,4.121,.264,chrome);
 for(let j=0;j<8;j++){
   const u=-.811-j*1.079;
   h.box(u,4.276,-4.953,.091,.194,10.76,gunmetal);
   h.box(u,4.127,-4.934,.041,.066,9.788,ice,emit+.887);
 }
 storefront(h,g,-9.61,9.617,true);
 const transform=[-9.612,0,-5.494,-pi*.5];
 h.at(...transform,()=>g.at(...transform,()=>storefront(h,g,-5.483,5.543,false)));
 suspend(h,d);outfit(h,d);
 for(const z of [96.9,100.78,104.5,108.31,112.07])light(-8.304,z,4.511,'#6cbbf6',.46);
 for(const x of [-10.49,-14.47,-18.26])light(x,115.282,4.703,'#5498e3',.39);
 a.batch(h,'Showroom and aeroplane',88,a.finish,.421);
 a.batch(d,'Instruments and flight gear',31);
 a.batch(g,'Glazing',64,a.pane,1.229);
 return a.tick;
}
