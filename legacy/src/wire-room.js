import {frame,axis,FORUM as Y} from './observatory-layout.js';
import {BRASS,STEEL,LINEN,GRILLE,WOOD,MARBLE,FOIL,black,navy,carbon,indigo,brass,bronze,ice,honey,pearl,jade,steel,alloy,wood,sides,TAU,point} from './observatory-material.js';
import {label} from './civic-room.js';
import {bench,fern,cup} from './observatory-objects.js';

const {sin,cos,PI}=Math;
const teal=0x214558,white=0xcbc6b1,green=0x5b816d,red=0xce6146,umber=0x6e3328;
function lamps(o){
 o.lamp(-169.281,Y+2.867,-540.05,0xffc784,1.951,1.716);
 o.lamp(-167.427,Y+1.673,-542.47,ice,1.652,1.387);
 o.lamp(-168.219,Y+2.382,-544.214,0xff7a44,1.349,1.723);
 o.lamp(-170.429,Y+2.346,-537.439,ice,1.947,2.603);
 o.lamp(-167.627,Y+2.073,-537.998,0xffbf74,1.148,2.228);
 o.lamp(-166.917,Y+3.548,-541.44,0x3478ff,1.419,2.215)
}
const x=-167.392,z=-541.37;
const room=frame([x,z],[0,1]);
const p=(u,h,s)=>point(room.at(u,s),Y+h);
const ink=0x141b2a;
function fittings(o){
 const b=(u,h,s,w,H,d,c,k=STEEL,g=0)=>o.box(...p(u,h,s),w,H,d,c,g,k,room.angle);
 const post=(u,h,s,U,H,S,r,c,pw=0,k=BRASS,n=6)=>o.post(p(u,h,s),p(U,H,S),r,c,pw,k,r,n);
 const disc=(u,h,s,r,D,c,k=STEEL,g=0,n=24)=>post(u,h,s-D/2,u,h,s+D/2,r,c,g,k,n);
 const torus=(u,h,s,r,d,c,k=BRASS,g=0,n=28)=>o.hoop(...p(u,h,s),r,d,c,g,k,[0,-PI/2,0],n);
 return {b,post,disc,torus}
}
function turn(work,i){
 const reel=work.craft('Wire room · reel '+i,0,53);
 const r=.389;
 const {hoop,box,drum,post}=reel;
 reel.lamp(.691,1.17,1.337,pearl,1.772,1.357);
 reel.lamp(-.454,-.211,1.15,ice,1.418,1.044);
 post([0,0,-.04],[0,0,.01],.318,i>0?0x985240:0x632e26,.129,LINEN,.318,40);
 for(let [v,c,t,g] of [[r,brass,.018,.112],[r-.033,steel,.009,.283],[.101,alloy,.01,.041],[.076,bronze,.011,.133],[.31,red,.009,.084]]){
   hoop(0,0,.026,v,t,c,g,BRASS,[0,0,0],42)
 }
 for(let k=0;k<3;k++){
   const a=k*TAU/3,at=(d,h)=>[d*sin(a),d*cos(a),h];
   post(at(.074,.031),at(.37,.031),.039,alloy,.078,BRASS,.027,4);
   post(at(.307,.054),at(.334,.054),.009,ice,.95,STEEL,.009,4);
   post(at(.219,.041),at(.219,.063),.016,black,0,BRASS,.014,8)
 }
 post([0,0,.003],[0,0,.098],.061,bronze,.129,GRILLE,.062,10);
 post([0,0,.079],[0,0,.103],.043,pearl,.64,STEEL,.042,10);
 reel.group.position.set(...p(.471*i,1.879,0));
 reel.finish();return reel.group
}
function deck(o){
 const {b,post,disc,torus}=fittings(o);
 b(0,.544,.162,3.692,1.047,1.373,0x634034,WOOD);
 b(0,.106,.262,3.719,.124,1.347,black,GRILLE);
 b(0,1.057,.166,3.827,.105,1.413,bronze,BRASS);
 b(0,.982,.876,3.725,.027,.09,ice,STEEL,.972);
 for(let j=-9;j<=9;j++){
    b(j*.177,.578,.856,.073,.691,.084,wood,WOOD);
    b(j*.177,.219,.877,.061,.013,.092,j%3?brass:ice,BRASS,j%3?.074:.521)
 }
 b(0,1.834,-.257,2.057,1.417,.268,black);
 b(0,1.83,-.12,1.934,1.354,.042,0x3c4a57);
 b(0,2.562,-.21,2.239,.073,.393,brass,BRASS);
 b(0,2.799,-.291,1.799,.423,.226,black,GRILLE);
 b(0,2.986,-.291,1.831,.033,.381,brass,BRASS);
 b(0,2.607,-.211,2.141,.02,.381,jade,STEEL,1.02);
 for(const i of sides){
    b(i*1.041,1.844,-.21,.111,1.339,.361,wood,WOOD);
    disc(i*.471,1.879,-.064,.424,.027,carbon,GRILLE,0,42);
    for(let j=0;j<3;j++){
      const d=i*(.161+j*.264);
      disc(d,1.344,-.018,.067,.152,steel,BRASS,.131,16);
      disc(d,1.344,.061,.033,.018,black,BRASS,.0,12)
    }
    post(.73*i,1.661,.018,.689*i,1.32,.018,.009,0x693423,.161,LINEN);
    post(.689*i,1.32,.018,.36*i,1.397,.018,.009,0x693423,.161,LINEN);
    b(i*1.463,1.729,-.242,.617,1.226,.718,navy,GRILLE);
    b(i*1.463,1.804,.128,.584,1.083,.043,ink,GRILLE);
    for(let j=0;j<2;j++){
      const h=1.551+.513*j,r=j?.129:.222;
      disc(i*1.463,h,.161,r,.062,black,GRILLE);
      torus(i*1.463,h,.212,r,.016,bronze,BRASS,.119);
      torus(i*1.463,h,.201,r*.668,.011,steel,BRASS,.083);
      disc(i*1.463,h,.21,r*.381,.037,indigo,BRASS,.018,18)
    }
 }
 post(-.36,1.397,.018,.36,1.397,.018,.009,0x693423,.186,LINEN);
 b(0,1.361,.022,.303,.158,.123,black);
 b(0,1.346,.088,.227,.023,.036,red,STEEL,.941);
 b(0,1.179,.386,2.129,.137,.783,ink);
 b(0,1.256,.388,2.143,.023,.769,0x23303f);
 for(let i=0;i<16;i++){
   const u=(i-7.5)*.127;
   b(u,1.273,.437,.024,.009,.361,black);
   b(u,1.299,.471+.142*sin(i*4.97),.077,.048,.102,i%3?alloy:red,BRASS,.061);
   b(u,1.282,.684,.061,.029,.067,i%4?ice:honey,BRASS,i%3?.729:.129);
   for(let j=0;j<2;j++)o.drum(...p(u,1.305,.118+j*.087),.031,.071,steel,.071,GRILLE,8)
 }
 for(let j=0;j<5;j++){
    b(1.455,1.128+j*.048,.519,.366,.047,.271,j%2?umber:indigo,LINEN);
    b(1.455,1.134+j*.048,.658,.263,.017,.011,pearl,LINEN,.154)
 }
 cup(o,...p(-1.311,1.114,.584));
 o.wire([p(-1.424,1.13,.419),p(-1.653,1.111,.765),p(-1.669,1.021,.949),p(-1.493,.721,.966),p(-1.261,1.14,.811)],.012,black);
 for(let s of sides){
    o.orb(...p(-1.631+s*.091,1.268,.396),.057,.107,.087,indigo,.041,LINEN,[0,0,s*.091]);
    torus(-1.629+s*.128,1.268,.414,.069,.011,alloy,BRASS,.153,12)
 }
 o.wire([p(-1.733,1.272,.408),p(-1.786,1.491,.372),p(-1.642,1.611,.372),p(-1.477,1.491,.372),p(-1.532,1.272,.408)],.021,0x583d38);
}
function shelves(o){
 const {b,post,disc,torus}=fittings(o);
 for(let i of sides){
   const u=i*2.771;
   b(u,1.493,-.683,1.622,2.886,.766,0x4f322b,WOOD);
   b(u,1.491,-.246,1.533,2.788,.178,ink,GRILLE);
   for(let j=0;j<6;j++){
     const h=.197+j*.452;
     b(u,h,-.031,1.59,.047,.573,wood,WOOD);
     b(u,h+.027,.251,1.557,.026,.038,brass,BRASS,.164);
     if(j%2){
       for(let k=0;k<4;k++){
         const m=u-.549+k*.371;
         disc(m,h+.213,-.024,.171,.217,carbon,LINEN,.056,14);
         torus(m,h+.213,.107,.154,.013,brass,BRASS,.179,16);
         torus(m,h+.213,.106,.062,.009,steel,BRASS,.169,12);
         for(let s=0;s<4;s++){
           const a=s*PI/2+j;post(m+.061*cos(a),h+.213+.061*sin(a),.112,m+.154*cos(a),h+.213+.154*sin(a),.112,.012,alloy,.16)
         }
       }
     }else{
       for(let k=0;k<19;k++){
         const m=u-.667+k*.074,H=.283+.073*sin(j+1.691*k);
         const c=[indigo,teal,wood,white,umber,green][(k+3*j)%6];
         b(m,h+.027+H/2,.039,.071,H,.302,c,LINEN);
         b(m,h+.174,.197,.044,.107,.009,white,LINEN,.264);
         b(m,h+.189,.203,.037,.021,.007,black)
       }
     }
   }
 }
}
export function archive(work,plan,clock){
 const o=work.craft('Meridian · Wire Room / public listening desk',Y,62);
 const {b,post}=fittings(o),{forum}=plan;
 lamps(o);
 b(0,2.128,-1.106,8.222,4.246,.219,0x223245,GRILLE);
 for(let i=-17;i<=17;i++){
   b(i*.238,2.071,-.86,.078,4.112,.407,wood,WOOD);
   b(i*.238,3.866,-.64,.041,.291,.049,i%2?brass:ice,BRASS,i%3?.403:1.064)
 }
 b(0,3.683,.769,8.382,.183,3.262,black,GRILLE);
 for(const s of sides){
   b(s*4.091,1.839,.184,.207,3.587,2.831,indigo,GRILLE);
   b(s*4.091,1.766,1.631,.164,3.499,.085,brass,BRASS);
   b(s*4.091,1.896,1.679,.041,3.151,.037,ice,STEEL,.917);
   post(s*3.631,3.524,1.887,s*3.631,7.32,1.887,.044,bronze);
   forum.rect(room,s*4.091,.267,.251,2.953);
   forum.rect(room,s*2.821,-.297,1.721,1.215);
   o.shade(...room.at(s*2.821,-.181),.557,1.237);
 }
 // A radial acoustic absorber. Its depth varies with each slat.
 for(let j=-14;j<=14;j++){
   const d=.163+.181*(.5+.5*cos(j*1.346));
   b(j*.263,3.591-d/2,.485,.137,d,2.614,j%3?0x743d31:0x4d3334,WOOD);
   if(j%5===0)b(j*.263,3.574-d,.472,.082,.029,2.073,honey,BRASS,1.077)
 }
 b(0,3.718,2.407,8.282,.069,.078,brass,BRASS);
 label(o,axis(room.at(-2,2.186),room.at(2,2.186)),'voices',Y+3.301,3.618,.931,.152,1.029);
 const [cx,cz]=room.at(0,1.811);
 o.box(cx,Y+.014,cz,2.716,.024,5.119,0x244255,0,LINEN);
 for(let y of [-2.352,2.352])o.box(cx,Y+.03,cz+y,2.695,.009,.057,bronze,.133,LINEN);
 deck(o);shelves(o);
 forum.rect(room,0,.071,3.847,1.857);
 o.shade(...room.at(0,.692),.922,2.186);
 o.finish();
 const wheels=[turn(work,-1),turn(work,1)];
 const meter=work.craft('Wire room · VU bars',Y,49);
 lamps(meter);const m=fittings(meter);
 for(let i=0;i<24;i++){
   const u=(i-11.5)*.061;
   meter.push(i+1,()=>m.b(u,2.795,-.116,.036,.061,.044,i<4||i>19?honey:jade,STEEL,1.177))
 }
 // All strips read the PCM envelope of the actual tape.
 const row=meter.uniforms.peaks={value:new Float32Array(24)};
 meter.finish(`
   uniform float peaks[24],deck;
   attribute vec3 ink,tag;
   varying vec3 wp,loc,normalV,dye;
   varying vec2 st,meta;
   void main(){
     vec3 q=position;
     q.y=(q.y-deck-2.795)*(1.+peaks[int(tag.z)-1]*4.57)+deck+2.795;
     vec4 world=modelMatrix*vec4(q,1.);
     normalV=mat3(modelMatrix)*normal;
     wp=world.xyz;loc=q;dye=ink;st=uv;meta=tag.xy;
     gl_Position=projectionMatrix*viewMatrix*world;
   }`);
 return (t,tape)=>{
   const time=tape?.elapsed||0;
   for(let [i,g] of wheels.entries())g.rotation.set(0,-PI/2,.731*i-time*(i?2.213:2.727),'YXZ');
   if(tape?.running)row.value.set(tape.bars);else row.value.fill(0)
 }
}
