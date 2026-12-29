import {Mill,teal,dark,iron,glaze,copper,brass,patina,walnut,lime,clay,burgundy,rose,pale,ivory,pearl,ice,cyan,mint,
 flat,metal,wood,ceramic,cloth,tile,glass,light,porcelain,grill,bright,S,tau,PI,nudge,lerp} from './nursery-base.js';
const {cos,sin,abs,ceil,sqrt}=Math;
const mintGlass=0x35c6b4,plaster=0x775441,plum=0x492f3e;
const star=(o,x,h,z,r,c,k=metal,n=4)=>{
 for(let i=0;i<n;i++){
  const a=tau*i/n;
  o.radial(x,h,z,a,0,r,.263*r,.038,c,k,.018*r);
 }
};
export function downlamp(o,x,y,z,w,c=ivory,chain=.57){
 o.cylinder(x,y+chain*.5,z,.014,chain,iron,metal,7);
 o.cylinder(x,y+.095,z,.048,.141,brass,metal,12);
 o.turn(x,y,z,[[.064,.09],[w*.52,.054],[w,.013],[w,-.013],[w*.85,-.019],[.04,.037]],patina,metal,18,'y');
 o.cylinder(x,y-.016,z,w*.91,.029,bright(c,2.37),light,19);
 o.ring(x,y,z,w,.009,brass,metal,22,5,'y');
 o.sphere(x,y-.045,z,.052,bright(c,2.53),light,9,1.48)
}
function socket(o,x,y,z,h,r,c){
 const f=h/2;
 o.cylinder(x,y,z,r,h,bright(c,1.78),light,12);
 for(const s of S){
    o.cylinder(x,y+s*f,z,r*1.24,.094,copper,metal);
    o.cylinder(x,y+s*(f+.052),z,r*1.01,.039,iron);
    o.box(x,y+s*(f+.061),z-.056,.145,.085,.21,iron)
 }
 for(const d of S)o.box(x+d*r*1.03,y,z,.014,h,.021,brass);
}
// One bay shares two roof pitches and a continuous stone apron with the old
// district. Nothing here changes the walkable edge along the waterfront.
function house(core,fine,panes,deco,h,i){
 const x=i?-5.1:5.1,w=5.055,y=h.t-4.6,peak=y+h.rise;
 const frame=i?teal:plum,base=i?dark:0x322229,lip=i?patina:copper,night=i?cyan:pale;
 const glassTone=i?mintGlass:0x7d686a;
 const postY=y-.24;
 core.box(x,-1.462,-2.726,10.106,2.89,7.188,base,flat);
 core.box(x,.009,-2.819,10.1,.052,7.358,0x53515a,tile);
 core.box(x,.26,.453,10.104,.513,.908,base,ceramic);
 core.box(x,.557,.479,10.102,.099,.92,lip);
 core.box(x,.094,.917,10.093,.041,.024,bright(night,.61),light);
 core.box(x,.279,.924,10.083,.081,.066,iron,metal);
 core.box(x,.416,.937,10.09,.016,.051,brass,metal);
 for(let j=-10;j<=10;j++){
   core.box(x+j*.474,.178,.939,.387,.051,.03,lip);
   core.box(x+j*.474,.44,.927,.012,.214,.031,lip);
 }
 // Clad the back and side walls; shadows and bounced light are local to each room.
 core.box(x,y*.5,-6.241,9.95,y,.123,base,wood);
 core.tri([x-w,y,-6.156],[x+w,y,-6.156],[x,peak,-6.156],base,wood);
 for(let j=-6;j<=6;j++){
    const xx=x+j*.786,h=peak-hSlope(j*.786);
    core.box(xx,h*.5,-6.162,.082,h,.116,lip);
    for(const sign of S)core.box(xx+sign*.258,h*.5,-6.163,.019,h,.018,brass);
 }
 function hSlope(offset){return h.rise*Math.abs(offset)/w}
 core.box(x,.494,-6.093,9.91,.988,.109,frame,wood);
 for(let j=0;j<3;j++){
    const z=-.088-j*2.923;
    core.box(x,y-.109,z,10.01,.163,.147,base);
    for(const s of S){
      const a=[x,y+h.rise-.074,z],b=[x+s*w,y-.098,z];
      core.beam(a,b,.172,.194,lip);
      fine.beam(nudge(a,0,-.18,.09),nudge(b,0,-.18,.09),.031,.037,brass);
      const knot=[x+s*w*.495,y+.017,z];
      core.beam(lerp(a,b,.5),knot,.066,.101,lip);
      core.beam(knot,lerp(a,b,.073),.073,.097,lip);
    }
 }
 for(const s of S){
   const edge=x+s*w;
   core.box(edge-s*.167,y*.5,-3.161,.104,y,6.31,frame,wood);
   core.box(edge-s*.331,y*.5,-3.301,.047,y-.18,5.92,base,flat);
   for(let j=0;j<=4;j++){
     const z=-j*1.484-.135;
     core.box(edge-s*.412,y*.5,z,.18,y,.14,lip);
     fine.box(edge-s*.523,y*.5,z,.026,y-.071,.078,brass)
   }
   const a=[x,peak+.092,.428],b=[edge+s*.187,y-.018,.428];
   core.beam(a,b,.289,.401,base);
   core.beam(nudge(a,0,.11,.197),nudge(b,0,.11,.197),.095,.085,lip);
   core.beam(nudge(a,0,-.021,.219),nudge(b,0,-.021,.219),.034,.043,bright(night,1.18),light);
   core.beam(nudge(a,0,-.236,.002),nudge(b,0,-.236,.002),.086,.092,brass);
   // Standing seams and clerestory slots project slightly from the existing roof.
   const zFar=-(h.d-.021);
   for(let j=0;j<=9;j++){
     const t=.1*j+.045;
     const A=lerp(a,b,t),u=A[0],H=A[1];
     core.box(u,H+.069,(zFar+.347)/2,.057,.094,-zFar+.347,lip,metal);
     if(j===3||j===4||j===5||j===6){
       const p=lerp(a,b,t+.043),q=lerp(a,b,t-.043);
       for(let k=0;k<4;k++){
        const z=-.344-k*1.336;
        const E=(p,d)=>[p[0],p[1]+.058,z+d];
        core.q(E(p,0),E(q,0),E(q,-1.208),E(p,-1.208),i?glaze:0x754739,ceramic);
        core.beam(E(p,-1.207),E(q,-1.207),.089,.063,lip);
       }
     }
   }
   if(s===1)core.box(x,peak+.137,zFar*.5,.238,.188,-zFar+.9,lip);
   // Folded side pilasters and their column heads
   const u=x+s*4.824;
   core.box(u,postY/2+.23,.267,.457,postY+.342,.729,base);
   core.box(u,postY/2+.118,.658,.276,postY-.183,.138,frame,ceramic);
   for(const d of S){
     core.box(u+d*.159,postY/2+.226,.681,.045,postY,.103,brass);
     fine.box(u+d*.062,postY/2+.2,.733,.039,postY,.046,lip);
   }
   for(const level of [.682,y-.42]){
     core.box(u,level,.451,.542,.221,.87,lip);
     core.box(u,level-.098,.487,.491,.057,.846,brass)
   }
   core.box(u,1.704,.785,.416,.81,.105,base);
   fine.sign(7+(i?0:1),u,1.696,.842,.358,.442,1.08);
   socket(fine,u,3.087,.803,.981,.091,pale);
   for(let j=1;j<=7;j++){
     const t=j*.111,A=lerp(a,b,t),B=[A[0],y+.051,.232];
     const C=nudge(A,0,-.112,-.194);
     core.beam(C,B,.056,.093,lip);
     const u=A[0];
     const E=[u+s*.578,y+.035,.239],F=[u+s*.578,C[1]-.345,.239];
     panes.q(C,F,E,B,glassTone,glass);
   }
   // Needle point at the ridge and a gutter return on each face.
   core.box(edge,y,-h.d*.5,.188,.228,h.d+.78,patina);
   fine.pipe([[edge,y-.04,.36],[edge+s*.049,y-.186,.58],[edge,y-.594,.58],[edge,.26,.64]],.052,lip,metal,7,7);
 }
 core.box(x,y-.059,.303,10.347,.246,.581,base);
 core.box(x,y+.048,.618,10.389,.058,.087,brass);
 core.box(x,y-.159,.628,10.267,.034,.051,lip);
 for(let j=-11;j<=11;j++)fine.box(x+j*.433,y-.042,.607,.051,.157,.063,brass);
 core.cylinder(x,peak+.392,.354,.045,.702,copper);
 core.sphere(x,peak+.35,.354,.113,brass,metal,12);
 core.sphere(x,peak+.727,.354,.044,bright(night,1.85),light,9);
 // The copper fan is mounted ahead of a deep glazed attic.
 const center=y+.837;
 core.disk(x,center,.495,.927,.201,base,metal,36);
 for(const [k,r] of [.942,.852,.701].entries())core.ring(x,center,.616,r,k===1?.014:.034,k===0?brass:k===1?bright(night,1.72):lip,k===1?light:metal,42,6);
 for(let j=0;j<18;j++){
    const a=tau*j/18;
    fine.radial(x,center,.621,a,.712,.818,.019,.026,brass)
 }
 if(i){
   for(let k=0;k<6;k++){
     const a=tau*k/6+PI/6;
     const p=(u,v,t=.68)=>[x+cos(a)*u-sin(a)*v,center+sin(a)*u+cos(a)*v,t];
     for(const s of S)core.pipe([p(.13,0),p(.27,.122*s),p(.51,.093*s),p(.637,0)],.017,bright(ice,2),light,9,5);
   }
   core.disk(x,center,.717,.106,.073,bright(ivory,2.36),light);
 }else{
   for(let j=0;j<3;j++){
     const a=PI/2+j*tau/3;
     const p=(u,v)=>[x+cos(a)*u-sin(a)*v,center+sin(a)*u+cos(a)*v,.677];
     core.pipe([p(.05,0),p(.39,.25),p(.621,0),p(.325,-.173),p(.113,-.055)],.032,bright(pale,1.738),light,12,6)
   }
 }
 for(const s of S){
   for(let j=0;j<7;j++)fine.box(x+s*(1.084+j*.33),y+.136,.553,.147,.103,.067,bright(night,.533),light);
   core.beam([x+s*1.14,y+.116,.374],[x+s*1.92,y+h.rise*.576,.374],.073,.09,lip)
 }
 // Long sill facing the pavement. No parts below head height reach z=1.12.
 core.box(x,.72,.36,9.653,.4,.863,frame,wood);
 core.box(x,.982,.348,9.643,.118,1.071,walnut,wood);
 core.box(x,1.057,.488,9.624,.043,.862,lip);
 core.box(x,.94,.875,9.65,.033,.059,bright(night,.736),light);
 for(let j=-7;j<=7;j++){
   const u=x+j*.613;
   fine.box(u,.759,.805,.51,.238,.034,base,ceramic);
   fine.box(u,.755,.836,.465,.157,.039,lip,metal)
 }
 // The public face is partitioned by slender mullions, never a flat luminous rectangle.
 const low=i?4.472:3.343;
 for(let j=-3;j<=3;j++){
   const u=x+j*1.518;
   if(i&&j===0)continue;
   if(!i&&Math.abs(j)<2)continue;
   core.box(u,(low+1)*.5,.245,.113,low-1,.218,lip);
   core.box(u,(low+1)*.5,.366,.029,low-1,.039,brass);
   for(let f of [1.175,low-.107]){
      fine.box(u,f,.318,.187,.165,.221,base);
      fine.disk(u,f,.449,.031,.024,brass)
   }
 }
 for(let j=-3;j<3;j++){
    const u=x+(j+.5)*1.518;
    if(!i&&abs(j+.5)<2)continue;
    if(i&&(j===-1||j===0)){
      if(j===0)panes.panel(x,(low+1.063)*.5,.29,3.036,low-1.063,1,glassTone,glass);
      continue;
    }
    panes.panel(u,(low+1.063)*.5,.29,1.498,low-1.063,1,glassTone,glass);
    for(let s of S)fine.box(u+s*.733,(low+1.072)*.5,.338,.032,low-1.069,.044,lip);
 }
 if(i){
   // Arched conservatory. A fanned transom, a hanging hand-lettered name,
   // split light boxes and low vents share the 6.8 m high facade.
   for(const [j,d] of [[0,.0],[1,.113],[2,.176]]){
     core.fan(x,low,.4,4.51+d,1.862+d,j?.039:.13,j===1?.089:.239,j===1?bright(mint,1.52):j?brass:teal,j===1?light:metal);
   }
   const p=(a,r,z=.282)=>[x+4.584*r*cos(a),low+1.941*r*sin(a),z];
   for(let j=0;j<18;j++){
     const a=PI*j/18,b=PI*(j+1)/18;
     panes.tri(p(0,0),p(a,1),p(b,1),mintGlass,glass);
     core.beam(p(a,.071,.357),p(a,1,.357),.033,.073,lip)
   }
   for(const s of S){
     const u=x+s*3.051;
     core.box(u,3.749,.31,3.017,.069,.171,lip);
     core.box(u,low,.293,3.09,.164,.233,teal);
     for(let j=0;j<5;j++)fine.box(x+(2.03+j*.503)*s,4.121,.395,.035,.703,.041,brass)
   }
   core.box(x,low-.018,.391,9.638,.124,.281,dark);
   for(let j=0;j<2;j++){
      const u=x+(j-.5)*3.842;
      core.box(u,5.643,.627,.031,1.96,.049,brass);
      fine.ring(u,4.88,.627,.064,.014,brass,metal,12)
   }
   core.box(x,4.444,.628,5.024,1.114,.14,dark);
   core.box(x,4.396,.706,4.893,.961,.073,teal);
   core.box(x,4.414,.751,4.792,.906,.033,0x082834);
   core.sign(0,x,4.432,.791,4.547,1.498,1.624,0,true);
   core.box(x,3.666,.793,3.002,.333,.126,dark);
   core.sign(2,x,3.672,.861,2.879,.315,1.326,0,true);
   for(const s of S){
      star(core,x+s*2.121,4.445,.81,.193,bright(pale,1.82),light);
      core.box(x+s*2.516,4.436,.667,.072,1.171,.119,brass);
      core.box(x,4.436+s*.574,.651,5.057,.033,.156,brass);
   }
 }else{
   // Operable hatch. Canopy ribs and stripe widths follow the timber framing.
   for(let j=-4;j<=4;j++){
     const xx=x+j*1.023;
     core.box(xx,4.502,.174,.954,1.746,.134,glaze,ceramic);
     core.box(xx,4.601,.106,.046,1.648,.481,copper);
     for(let i=0;i<3;i++)core.box(xx,i*.383+4.101,.237,.951,.051,.066,brass)
   }
   core.box(x,4.555,.527,6.419,1.658,.482,base);
   for(const s of S){
     core.box(x,4.554+s*.804,.761,6.486,.053,.085,copper);
     core.box(x+s*3.207,4.55,.755,.071,1.634,.113,copper);
     for(let j=0;j<4;j++)fine.box(x+s*(2.648+j*.126),4.552,.791,.047,1.195-.144*j,.098,brass)
   }
   core.sign(1,x,4.554,.787,4.818,1.679,1.934,0,true);
   const z=1.986;
   for(let j=-11;j<=11;j++){
      const u=x+j*.407,r=j%2===0;
      const a=u-.204,b=u+.204;
      const clothC=r?0x79332c:0xb3713f;
      core.q([a,3.647,.31],[b,3.647,.31],[b,3.136,z],[a,3.136,z],clothC,cloth);
      core.box(u,3.014,z,.407,.247,.037,clothC,cloth);
      core.box(u,2.911,z+.023,.407,.036,.032,pale,cloth);
      fine.rail([a,3.647,.31],[a,3.136,z+.028],.014,brass,metal,5);
   }
   core.box(x,3.172,z,9.474,.057,.068,copper);
   core.box(x,3.106,z-.092,9.213,.041,.098,bright(ivory,.841),light);
   for(const s of S){
     for(const dx of [2.783,4.588]){
       const u=x+s*dx;
       core.beam([u,3.339,.181],[u,3.06,z],.098,.071,base);
       core.beam([u,2.387,.21],[u,3.087,z],.057,.069,brass);
     }
     core.box(x+s*3.851,2.214,.418,1.497,.087,.405,copper);
     fine.box(x+s*3.851,2.161,.491,1.397,.029,.066,bright(pale,1.99),light)
   }
   core.box(x,2.827,-.171,4.171,.447,.164,0x2f1b25);
   core.sign(3,x,2.827,-.082,4.113,.431,1.13,0,true)
 }
 for(const s of S){
   for(const j of [0,1,2])downlamp(fine,x+s*3.331,j===0?2.886:3.121,.018-j*2.231,.204,j?ivory:night,y-(j===0?2.886:3.121)+.076);

 }
}
export function buildHouses(stage,houses){
 const core=new Mill(),fine=new Mill(),panes=new Mill(),deco=new Mill();
 for(let i=0;i<houses.length;i++)house(core,fine,panes,deco,houses[i],i);
 stage.add(core,'rafters & fanlights',336);
 stage.add(fine,'brightwork',57);
 stage.add(panes,'glazing',120,true);
}
