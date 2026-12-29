import * as T from 'three';
import {axis,FORUM as Y} from './observatory-layout.js';
import {STEEL,BRASS,WOOD,MARBLE,LINEN,GRILLE,PRINT,navy,ink,bronze,brass,black,alloy,indigo,carbon,honey,pearl,ice,jade,wood,ruby,sides,point,TAU,workshop} from './observatory-material.js';
import {bench,cup,fern} from './observatory-objects.js';
import {label} from './civic-room.js';
import {jacketAtlas} from './after-midnight.js';
const teal=0x255159,biscuit=0xddad73,purple=0x6a3951,cocoa=0x512f2a;
const {sin,cos,PI}=Math;
const room=(f,o)=>({
 p:(u,h,s)=>point(f.at(u,s),Y+h),
 b:(u,h,s,w,d,t,c,m=STEEL,l=0)=>o.box(...point(f.at(u,s),Y+h),w,d,t,c,l,m,f.angle),
 face:(u,h,s,r,to,c,m=STEEL,l=0,sides=22,end=r)=>o.post(point(f.at(u,s),Y+h),point(f.at(u,s+to),Y+h),r,c,l,m,end,sides)
});
function boxes(o,f,x){
 const {b,face}=room(f,o);
 b(x,1.284,.437,1.172,2.427,.719,cocoa,WOOD);
 b(x,1.299,.824,1.08,2.286,.062,navy,GRILLE);
 b(x,1.291,.863,.992,2.17,.022,ink,LINEN);
 for(const y of [.674,1.747,2.296]){
   const r=y===.674?.449:y===1.747?.351:.139;
   face(x,y,.859,r,.068,bronze,BRASS,.096,32);face(x,y,.924,r*.931,.029,black,STEEL,0,32);
   face(x,y,.95,r*.84,.016,indigo,LINEN,0,32,r*.776);
   face(x,y,.956,r*.781,.068,carbon,STEEL,0,32,r*.299);
   face(x,y,1.02,r*.299,.041,brass,BRASS,.082,22,r*.259);
   face(x,y,1.06,r*.263,.009,ink,STEEL,.036);
   if(y<2)o.detail(()=>{for(let j=0;j<10;j++)face(x+.88*r*cos(j*TAU*.1),y+.88*r*sin(j*TAU*.1),.953,.01,.01,alloy,BRASS,.023,6)});
 }
 for(let s of sides)b(x+s*.551,1.284,.836,.04,2.41,.055,brass,BRASS,.019);
 b(x,2.575,.441,1.233,.085,.789,brass,BRASS,.013)
}
function consoleTable(o,f){
 const {b,p,face}=room(f,o);
 b(0,.457,.626,3.46,.889,.897,wood,WOOD);
 b(0,.171,1.075,3.431,.058,.052,bronze,BRASS);
 b(0,.709,1.078,3.364,.329,.054,teal,STEEL);
 for(let j=-4;j<=4;j++){
    const x=j*.368;
    b(x,.361,1.078,.338,.278,.093,cocoa,WOOD);b(x,.456,1.134,.18,.024,.04,brass,BRASS);
    b(x,.694,1.107,.264,.182,.026,carbon,GRILLE);
    for(let i=0;i<3;i++)b(x-.072+i*.073,.769,1.128,.038,.053,.027,[ice,brass,alloy,ruby][(16+i+j)%4],BRASS,i===2?.409:.071)
 }
 b(0,.955,.628,3.487,.11,.998,ink,MARBLE);
 b(0,.901,1.119,3.321,.019,.047,honey,BRASS,.913);
 b(0,1.513,.364,3.376,1.023,.508,indigo,STEEL);
 b(0,1.609,.612,3.212,.713,.082,black,GRILLE);
 for(let j=0;j<20;j++){
   const x=(j-9.5)*.118;
   b(x,1.596,.655,.094,.517,.018,0x122d3b);
   for(let k=0;k<10;k++)b(x,1.365+.052*k,.669,.091,.017,.011,0x385264,STEEL,.069)
 }
 for(let s of sides){
   b(1.386*s,1.619,.662,.243,.563,.024,cocoa,WOOD);
   for(let j=0;j<3;j++){
     face(1.386*s,1.432+.183*j,.674,.071,.03,brass,BRASS,.074);
     face(1.386*s,1.432+.183*j,.702,.058,.034,carbon);
     b(1.386*s+.013,1.46+.183*j,.74,.011,.042,.01,alloy,BRASS,.25)
   }
 }
 b(0,1.181,.765,3.286,.277,.411,teal,GRILLE);
 for(let j=0;j<26;j++){
   const x=(j-12.5)*.113;
   b(x,1.159,.985,.071,.128,.128,[navy,brass,alloy,black,ink][j%5],STEEL,.032);
   b(x,1.188,1.051,.029,.026,.009,j%7?ice:honey,BRASS,j%3?.118:.75)
 }
 for(let s of sides){
   b(s*1.631,1.519,.541,.108,1.009,.537,cocoa,WOOD);
   b(s*1.635,1.532,.826,.026,1.004,.055,brass,BRASS,.117)
 }
 label(o,f,'light',Y+3.975,3.968,.917,.366,.986);
 b(0,4.572,.389,5.631,.136,.612,bronze,BRASS);
 b(0,4.481,.443,4.943,.03,.176,pearl,STEEL,1.31);
 for(let j=-13;j<=13;j++){
   const x=j*.21,hh=.297+.446*(.5+.5*sin(j*.561));
   b(x,4.671+hh/2,.383,.055,hh,.113,j%3?bronze:brass,BRASS,.078)
 }
 for(let s of sides)o.post(p(s*2.551,4.572,.414),p(s*2.551,7.364,.414),.016,brass,.058,BRASS,.019,6)
}
function shelf(o,printed,f){
 const {b,p}=room(f,o);
 for(let i=0;i<4;i++){
   const x=(i-1.5)*.833;
   b(x,2.752,.264,.824,.829,.321,teal,GRILLE);
   b(x,2.752,.447,.813,.821,.064,bronze,BRASS);
   printed.sign(f.at(x-.394,.484),f.at(x+.394,.484),Y+2.752,.788,'record'+i,.509,PRINT);
   b(x,2.222,.394,.713,.068,.096,black,STEEL);
   b(x,2.225,.452,.624,.041,.032,indigo,STEEL);
   b(x,2.318,.36,.861,.024,.389,bronze,BRASS);
   o.post(p(x,3.301,.193),p(x,3.424,.937),.017,brass,.058,BRASS);
   o.post(p(x,3.424,.937),p(x,3.289,.854),.063,brass,.058,BRASS,.117,11);
   o.post(p(x,3.281,.848),p(x,3.25,.828),.099,pearl,1.31,STEEL,.093,11)
 }
 b(0,3.23,.16,3.616,.093,.482,wood,WOOD);
 b(0,3.175,.419,3.643,.022,.071,honey,BRASS,.912)
}
function glint(o,f){
 // Twenty calibrated columns, four LP lights, tape transport and three new ward lamps.
 // Instances use local coordinates, independent from the orientation of the wall.
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({vertexColors:false,toneMapped:false}),28);
 const colour=new T.Color(),matrix=new T.Matrix4();
 mesh.name='Night Watch · 20 audio bands';mesh.frustumCulled=false;
 mesh.rotation.y=f.angle;mesh.position.set(f.x,Y,f.z);
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 for(let k=0;k<28;k++)mesh.setColorAt(k,colour.set(k>=25?[0xff7649,0x88ffd6,0xcda2ff][k-25]:k===24?0x70f4d8:k>=20?0xffe5ac:k<6?0x68ecf5:k<14?0xa2feda:0xffac67).multiplyScalar(1.481));
 o.group.add(mesh);
 return mix=>{
   const data=mix?.levels;
   mesh.visible=mix?.dial>=0;
   if(!mesh.visible)return;
   for(let i=0;i<20;i++){
      const h=.003+data[i]*.518;
      mesh.setMatrixAt(i,matrix.makeScale(.087,h,.017).setPosition((i-9.5)*.118,1.341+h*.5,.685))
   }
   for(let j=0;j<4;j++)mesh.setMatrixAt(20+j,matrix.makeScale(mix.dial===j?.597:0,.038,.043).setPosition((j-1.5)*.833,2.227,.486));
   mesh.setMatrixAt(24,matrix.makeScale(mix.dial===4?2.264:0,.023,.025).setPosition(0,1.304,.689));
   for(let j=0;j<3;j++)mesh.setMatrixAt(25+j,matrix.makeScale(mix.dial===5+j?.651:0,.034,.026).setPosition((j-1)*.784,1.304,.689));
   mesh.instanceMatrix.needsUpdate=true;
   mesh.userData.peak=Math.max(...data);mesh.userData.dial=mix.dial
 }
}
function lounge(o,hall,f){
 const {b,p}=room(f,o);
 const [x,z]=f.at(.298,1.064);
 bench(o,x,Y,z,4.127,f.angle,0x873e34);hall.rect(f,.298,1.064,4.216,.936);
 b(.211,2.501,.303,4.584,2.776,.138,teal,WOOD);
 // Line relief of the station waveform, made from individual copper pipes.
 for(let i=-29;i<=29;i++){
   const u=.211+.074*i,h=.087+(1-.607*Math.abs(i/29))*(.37+.87*Math.abs(sin(i*1.768))+.821*cos(i*.39)**2);
   b(u,2.539,.417,.046,h,.106,i%8?bronze:alloy,BRASS,.095);
   b(u,2.539+.5*h,.422,.048,.052,.108,i%3?ice:pearl,BRASS,.642)
 }
 for(let s of sides)b(.211,2.509+s*1.413,.32,4.84,.058,.253,brass,BRASS,.212);
 for(let j=-1;j<=1;j++)o.shade(...f.at(.21+j*1.436,1.141),1.026,1.044);
 const [u,v]=f.at(.562,2.713);
 o.drum(u,Y+.094,v,.367,.156,black,0,STEEL,24,.299);
 o.drum(u,Y+.37,v,.107,.477,brass,.085,BRASS,16);
 o.drum(u,Y+.619,v,.649,.11,cocoa,0,WOOD,28,.702);
 o.drum(u,Y+.671,v,.672,.033,teal,0,MARBLE,28);
 hall.item(u,v,1.338,1.337);o.shade(u,v,.81,.828);
 cup(o,u-.316,Y+.696,v-.17);
 for(let i=0;i<2;i++){
   o.drum(u+.241,Y+.746,v+.198*i,.081,.113,navy,0,GRILLE,21);
   o.drum(u+.241,Y+.804,v+.198*i,.076,.018,brass,.095,BRASS,18)
 }
 o.wire([[u+.214,Y+.746,v],[u+.153,Y+.737,v-.11],[u-.071,Y+.738,v-.026],[u-.104,Y+.73,v+.219],[u+.033,Y+.742,v+.348],[u+.183,Y+.752,v+.307],[u+.244,Y+.77,v+.25]],.017,carbon,0,STEEL,14);
 o.wire([[u+.279,Y+.762,v],[u+.47,Y+.709,v+.06],[u+.477,Y+.706,v-.106],[u+.32,Y+.706,v-.24],[u+.237,Y+.71,v-.219]],.006,carbon,0,STEEL,10);
 b(.13,.015,2.22,5.294,.022,3.923,0x604033,LINEN);
 for(let j=0;j<3;j++)for(let s of sides)b(.13,.028,2.22+s*(1.746+.052*j),5.261,.014,.034,j%2?biscuit:teal,LINEN)
}
export function listeningCorner(parent,work,plan,clock,scene){
 const hall=plan.forum,{loop}=hall;
 const f=axis(loop[19],loop[18]),back=axis(loop[18],loop[17]);
 const o=work.craft('7B · Night Watch / music lounge',Y,74);
 const covers=workshop(parent,clock,jacketAtlas());
 const printed=covers.craft('7B · Local editions',Y,67);
 const lamp=(u,h,s,c,n,r)=>o.lamp(...point(f.at(u,s),Y+h),c,n,r);
 lamp(0,2.132,1.321,0x97cddf,1.933,1.917);
 for(let s of sides){
   lamp(2.362*s,3.162,1.061,honey,1.685,1.367);
   lamp(1.266*s,1.825,1.237,0xc19669,.842,.937)
 }
 o.lamp(...point(back.at(-.167,2.21),Y+2.765),honey,2.498,2.984);
 o.lamp(...point(back.at(1.264,1.465),Y+3.036),ice,2.081,1.731);
 o.lamp(...point(f.at(-1.382,2.641),Y+3.741),0xff8747,1.932,2.384);
 hall.rect(f,0,.641,5.92,1.051);
 const [x,z]=f.at(0,.784);plan.api.receiver={x,z,pose:f.at(0,2.912),angle:f.angle};
 consoleTable(o,f);shelf(o,printed,f);lounge(o,hall,back);
 for(const s of sides){boxes(o,f,2.351*s);o.shade(...f.at(s*2.342,.638),.931,1.134)}
 o.shade(...f.at(0,.951),2.137,.967);
 const gain=glint(o,f);printed.finish();o.finish();const cull=covers.finish();
 return p=>{
   cull(p);if(!o.group.visible)return;
   const near=Math.hypot(p.x-x,p.z-z)<31&&Math.abs(p.y-Y)<7.5;
   gain(near&&scene.userData.receiver?scene.userData.receiver():null)
 }
}
