import {Part,PI,tau,S,lerp,lamp,nudge,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,
 sandstone,stone,cream,enamel,teak,indigo,orange,peach,gold,pearl,sky,mint,ice,rose,lavender,
 metal,timber,concrete,tile,glazing,light,grate,glass,lampGlass,facade,leaf} from './auric-kit.js';
const {cos,sin,hypot,max,min,abs}=Math;
const cherry=0x632942,walnut=0x532a31,flame=0xff825f,fuchsia=0xf9698a,champagne=0xffdd9a;
const R=7.621,L=8.368;
// An organ screen spans the entire fly tower. Each register has a
// tapered foot, labium, mouth and a rolled brass rim. A row of moving
// reflected highlights is keyed to the raised slits behind the case.
function organ({h,q,d,g,bulb}){
 const well=-5.36;
 h.box(0,12.577,well,16.619,12.59,.71,cherry,timber);
 h.box(0,L-.313,-2.1,16.881,.756,6.411,bronze);
 h.led(0,L-.142,1.154,16.53,.102,.148,champagne,1.138);
 h.box(0,L+.242,-1.469,15.76,.574,3.877,walnut,timber);
 h.led(0,L+.381,.498,14.63,.054,.04,flame,1.57);
 for(let j=-13;j<=13;j++){
    const u=j*.526,v=-1.788-.627*(1+cos(j*.58));
    const rise=8.391-abs(j)*.363+.737*cos(.821*j);
    const y=L+.536+.18*cos(.72*j),b=y+1.21,a=y+rise;
    const r=.181+.023*cos(.64*j);
    const c=Math.abs(j)%5===0?copper:brass;
    q.turn(u,b,v,[[r*.183,-1.516],[r,-.18],[r,.0],[r*.833,.063],[r,.32],[r,a-b],[r*.837,a-b],[r*.836,a-b-.28]],c,metal,10,'y');
    d.cylinder(u,a-.07,v,r+.051,.134,bronze,metal,10);
    q.box(u,b+.159,v+r-.016,.225,.291,.04,ink);
    q.led(u,b+.052,v+r+.006,.236,.028,.03,champagne,.872);
    h.led(u,(a+b)*.5,v-.41,.134,a-b+.21,.17,j%4?flame:fuchsia,.741);
    const bi=a-.376;
    const uv=[[j-1,0],[j-.51,0],[j-.51,1],[j-1,1]];
    q.plane([u-.059,b+.542,v+r+.001],[u+.017,b+.542,v+r+.001],[u+.017,bi,v+r+.001],[u-.059,bi,v+r+.001],lamp(champagne,1.131),16,uv);
    if(j%3===0)bulb(u,y+2.2,v+.48,j%2?peach:flame,2.238,2.74,6.71,2.526);
    if(j%3===1||j%3===-1)bulb(u,a-.488,v+.719,pearl,1.423,1.986,4.17,2.938)
 }
 h.box(0,12.194,-5.732,16.256,12.631,.593,iron);
 // Solid ribs crown the opening, with clear glazing between them.
 for(let i=0;i<3;i++){
   const u=R+.522*i,y=L+.03,z=.297-i*.409;
   h.fan(0,y,z,u,u+.838,.379,1.481,bronze,metal,0,PI,40);
   h.fan(0,y,z+.776,u+.13,u+.968,.104,.09,lamp(!i?champagne:i===1?flame:fuchsia,i===1?2.457:1.343),light,0,PI,40);
 }
 const arc=(v,a,z)=>[v*cos(a),L+(v+.838)*sin(a),z];
 for(let j=0;j<30;j++){
    const a=PI*j/30,b=a+PI/30;
    const v=arc(R,a,.181),w=arc(R,b,.181);
    g.tri([0,L,.181],v,w,0x9a647f,glass);
    if(j%2===1){
      const k=arc(1.189,a,.239),r=arc(R+.087,a,.239);
      q.trim(k,r,.099,bronze);
      q.trim(arc(R-.681,a,.36),arc(R+.04,a,.36),.087,lamp(gold,1.891),light)
    }
    const p=arc(R+1.651,a,.543);
    d.disk(...p,.107,.133,lamp(peach,1.83),lampGlass,8)
 }
 h.fan(0,L,.387,1.363,1.792,.147,.424,brass,metal,0,PI,21);
 h.fan(0,L,.652,1.273,1.702,.077,.127,lamp(pearl,2.2),light,0,PI,21);
 for(const a of S){
   for(let i=0;i<4;i++){
     const x=(7.945+.897*i)*a,top=24.733-i*2.46;
     const h0=2.236+i*.314;
     h.box(x,(top+h0)*.5,-1.399-i*.142,.912,top-h0,3.641-i*.281,i%2?bronze:slate);
     h.box(x,top-.204,.238-i*.282,.933,.732,.785,brass);
     h.led(x,top-.29,.671-i*.282,.714,.24,.131,gold,1.56);
     h.led(x,(top+4.42)*.5,.489-i*.282,.091,top-6.472,.137,i%2?peach:rose,i%2?1.96:1.295);
     q.box(x,(top+3.81)*.5,.413-i*.282,.496,top-5.417,.125,night,grate);
     for(let j=0;j<4;j++)q.box(x,h0+j*.292,.398-i*.282,.914,.126,.43,brass)
   }
 }
}
function lobby({h,q,d,g,bulb}){
 h.box(0,4.957,-5.447,17.247,5.767,.74,walnut,timber);
 h.podium(footprint(0,-1.571,16.317,5.467,.664),2.384,.064,bronze,sandstone,tile);
 for(let s of S){
   h.box(s*6.649,4.726,-3.707,3.142,4.8,3.172,walnut,timber);
   for(let i=0;i<4;i++){
     const u=s*(1.126+i*1.191);
     q.box(u,4.076,-4.893,1.132,3.22,.232,0x8b3537,timber);
     q.box(u,5.969,-4.882,1.097,.412,.296,lamp(orange,.541+i*.043),lampGlass);
     q.box(u-.44,3.761,-4.716,.034,.531,.029,brass)
   }
   for(const Y of [2.744,5.786,6.261])h.box(s*5.2,Y,-2.209,5.978,.14,.323,bronze);
   q.box(s*5.431,2.918,-1.622,3.944,.917,1.117,cherry,timber);
   q.box(s*5.431,3.439,-1.644,4.102,.132,1.227,brass);
   q.led(s*5.431,3.211,-1.047,3.97,.093,.052,flame,1.17);
   for(let j=0;j<3;j++){
     const u=s*(4.099+1.342*j);
     q.box(u-.261,3.675,-1.646,.447,.402,.162,ink);
     d.box(u-.261,3.747,-1.551,.319,.219,.033,lamp(mint,.535),light);
     h.cylinder(u,6.41,-.934,.175,1.55,lamp(pearl,1.624),lampGlass,9);
     h.cylinder(u,7.334,-.934,.232,.611,bronze,metal,9);
     bulb(u,5.47,-.78,peach,1.616,3.32,4.3,3.722)
   }
   for(let j=0;j<3;j++){
     const X=s*(.764+1.519*j);
     if(j===2)continue;
     for(const a of S)q.box(X+a*.699,4.114,.247,.076,3.217,.094,bronze);
     q.box(X,2.634,.312,1.345,.315,.091,alloy);
     d.box(X+s*.466,3.971,.435,.046,.718,.09,brass)
   }
   // Split the vestibule with short brass queue posts and theatre ropes.
   for(let i=0;i<3;i++){
      const X=s*(2.068+i*1.869);
      d.cylinder(X,2.512,-.568,.188,.107,bronze,metal,10);
      d.cylinder(X,2.98,-.568,.038,.826,brass,metal,8);
      d.sphere(X,3.418,-.568,.096,brass,metal,8);
      if(i<2)d.pipe([[X,3.369,-.568],[X+s*.931,3.104,-.554],[X+s*1.869,3.369,-.568]],.041,0xb83449,timber,9,6);
   }
   q.box(s*5.944,6.442,.125,3.64,.428,.251,iron);
   q.led(s*5.944,6.417,.268,3.39,.057,.098,gold,1.147);
   for(const u of [3.117,4.624,7.327]){
     const x=s*u;
     h.box(x,4.978,.249,.199,5.094,.339,bronze);
     q.led(x,4.597,.427,.054,4.097,.046,gold,1.55)
   }
   for(const y of [2.557,5.88,7.24])h.box(s*3.817,y,.194,7.631,.166,.381,bronze)
 }
 g.box(0,4.817,.111,15.681,4.72,.058,silver,glass);
 h.podium(footprint(0,1.29,16.231,4.297,1.168),6.273,.439,iron,cherry);
 h.podium(footprint(0,1.261,16.518,4.511,1.147),6.648,.098,brass);
 for(const s of S){
    const v=s*4.947;
    q.trim([v,8.013,.411],[v,6.734,3.33],.108,bronze);
    h.led(s*4.928,6.485,3.464,4.071,.097,.081,peach,1.974)
 }
 for(let j=-18;j<=18;j++){
    const u=j*.36;
    d.cylinder(u,6.247,2.883,.07,.099,lamp(pearl,2.67),lampGlass,6)
 }
 h.box(0,7.884,3.037,6.957,2.256,.593,iron);
 h.labelRect(39,0,7.884,3.342,6.737,2.146,1.807);
 for(let s of S)h.led(0,7.884+s*1.126,3.212,6.941,.037,.31,peach,2.23);
 bulb(0,6.757,3.231,peach,2.356,6.331,4.486,6.578);
 bulb(0,3.377,-3.747,flame,2.81,5.176,5.897,3.102)
}
export function nocturne(stage){
 const {h,q,g,d,bulb,masonry}=stage;
 masonry(23.43,15.014,17.76,5.6,peach,slate,bronze);
 // A separate, stepped fly tower with a narrow finial. In silhouette
 // the exterior rises in a series of four octaves above the proscenium.
 h.box(0,18.282,-3.162,16.676,3.038,5.084,0x3f2631,timber);
 for(let j=0;j<4;j++){
   const w=17.86-3.14*j,D=10.776-2.26*j,y=17.549+j*2.266;
   const z=-5.52+.469*j;
   h.podium(footprint(0,z,w,D,.663),y,2.274,j%2?slate:iron,bronze);
   h.podium(footprint(0,z,w+.245,D+.261,.701),y+2.171,.157,brass);
   h.led(0,y+1.761,z+D*.5+.028,w-1.31,.049,.114,flame,1.38);
   for(let k of S){
      const u=k*(w*.5-.837);
      h.box(u,y+1.248,z+D*.5,.361,2.892,.791,bronze);
      h.led(u,y+1.496,z+D*.5+.426,.113,2.098,.107,gold,1.323)
   }
 }
 for(let j=-5;j<=5;j++){
    const top=31.612-abs(j)*1.418;
    const y=18.459+.412*abs(j),v=.343-abs(j)*.524;
    h.box(j*.618,(top+y)*.5,v-1.391,.612,top-y,2.8,bronze);
    h.box(j*.618,(top+y)*.5,v+.031,.387,top-y-.29,.287,iron);
    h.led(j*.618,(top+y)*.5,v+.204,.09,top-y-.794,.094,j%2?peach:champagne,j===0?2.617:1.714);
    q.led(j*.618,top-.307,v+.242,.287,.394,.106,flame,1.38)
 }
 h.led(0,31.779,-.147,.347,.267,.249,rose,1.75);
 organ(stage);lobby(stage)
}
