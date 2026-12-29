import * as T from 'three';
import {P,M} from './aurora-craft.js';
import {random} from './sky.js';
const {PI,sin,cos}=Math,tau=2*PI;
import {patioZ as zTable,diningHeight as Y} from './aurora-porch-plan.js';
function parasol(b,x,z,red){
 const linen=red?0xb4563c:0x256769,cream=red?0xffd398:0xf5e9bf;
 const edge=1.78,pole=1.666,half=PI/6;
 b.cyl(x,(Y+pole)/2,z,.024,pole-Y,P.oxide,M.brass);
 b.ball(x,pole+.084,z,.064,P.brass,M.brass);
 const fabric=new T.BufferGeometry(),p=[],ix=[];
 for(let j=0;j<=8;j++){
    const r=j*edge/8;
    for(let k=0;k<=8;k++){
      const a=k*half/8,v=sin(k*PI/8),w=r*(1.+.014*v);
      p.push(w*sin(a),-.47*r/edge-.064*sin(j/8*PI)-.049*v*r/edge,w*cos(a));
      if(!j||!k)continue;
      const n=j*9+k;
      ix.push(n,n-9,n-1,n-10,n-1,n-9)
    }
 }
 for(let k=0;k<=8;k++){
    const [x,y,z]=p.slice((8*9+k)*3,(8*9+k+1)*3);
    p.push(x,y-.088-.088*sin(k*PI/8),z);
    if(k){
       const n=81+k;ix.push(n,n-9,n-1,n-10,n-1,n-9)
    }
 }
 fabric.setAttribute('position',new T.Float32BufferAttribute(p,3));fabric.setIndex(ix);fabric.computeVertexNormals();
 for(let i=0;i<12;i++){
    const a=i*half;
    const at=(r,y)=>[x+sin(a)*r,y,z+cos(a)*r];
    b.add(fabric,x,pole,z,1,1,1,i%3?linen:cream,M.weave,i%3?1.67:1.14,[0,a,0]);
    b.rod(at(.021,pole-.059),at(edge,pole-.488),.013,P.brass,M.copper);
    b.rod(at(.021,pole-.537),at(.672,pole-.214),.014,P.oxide,M.brass);
    b.ball(...at(edge,pole-.584),.026,P.brass,M.brass,1,9);
 }
 b.cyl(x,.971,z,.114,.138,P.oxide,M.brass);
 b.cyl(x,.829,z,.172,.184,0xffdd9f,M.local,1.608,.131,14);
 b.cyl(x,.731,z,.184,.026,P.brass,M.brass,1,.199,16)
}
function seats(b,x,z,hue,sign){
 const at=(u,y,d)=>[x+u,y,z+d*sign];
 const C=-.768;
 b.cyl(x,C-.047,z,.308,.067,P.base,M.oak,.9,.309,24);
 b.cyl(x,C-.015,z,.298,.034,hue,M.weave,1.274,.294,26);
 b.hoop(x,C-.044,z,.31,.012,P.brass,M.brass,.87,[PI/2,0,0],tau,26);
 for(const side of [-1,1]){
    const X=.197*side;
    b.rod(at(X*1.092,-1.237,-.226),at(X,C-.021,-.166),.024,P.wood,M.oak);
    b.rod(at(X*1.164,-1.237,.237),at(X,C-.046,.17),.025,P.wood,M.oak);
    b.rod(at(X*1.164,-1.133,-.186),at(X*1.16,-1.119,.198),.013,P.oxide,M.brass);
    for(const dir of [-1,1])b.rod(at(X*1.132,-1.23,.229*dir),at(X*1.127,-1.179,.225*dir),.027,P.brass,M.brass)
 }
 b.rod(at(-.205,-1.124,.032),at(.204,-1.124,.032),.018,P.base,M.oak);
 const arc=(k,upper)=>{
    const a=(k-6)/6;
    return at(a*(upper?.246:.212),upper?C+.443+.064*(1.-a*a):C+.015,upper?.323-.108*a*a:.271-.085*a*a)
 };
 for(let i=0;i<=12;i++){
    if(i%2===0)b.rod(arc(i,false),arc(i,true),i===0||i===12?.028:.012,P.wood,M.oak);
    if(i>0){
      b.rod(arc(i-1,true),arc(i,true),.048,P.wood,M.oak,1.2,9);
      b.rod(arc(i-1,false),arc(i,false),.022,P.oxide,M.brass);
    }
 }
}
function service(b,g,x,z,i,r){
 const t=Y;
 // Leave the two occupied settings to the hands of the residents.
 const napkin=(a,d,c,theta)=>b.box(x+a,t+.009,z+d,.241,.013,.213,c,M.weave,1.56,[0,theta,0]);
 const cup=(a,d,rot,col)=>{
   const u=x+a,w=z+d;
   b.cyl(u,t+.016,w,.129,.016,P.cream,M.lime,1,.118,22);
   b.cyl(u,t+.066,w,.063,.092,col,M.lime,1.246,.078,18);
   b.cyl(u,t+.116,w,.069,.003,0x3c1f18,M.copper,1,.069,20);
   b.hoop(u,t+.111,w,.076,.005,P.bright,M.brass,.95,[PI/2,0,0],tau,21);
   b.hoop(u+.075*cos(rot),t+.071,w-.075*sin(rot),.04,.009,col,M.lime,1.1,[0,rot,0],tau,16)
 };
 if(i%2===0){
    cup(-.333,-.144,-.621,0x2e5151);
    napkin(.079,.281,0xcdba93,-.379);
    for(let k=0;k<3;k++)b.cyl(x+.148-.031*k,t+.047+.027*k,z+.274,.069,.031,0xcc9355,M.lime,1.029,.064,10)
 }else{
    cup(.292,.194,.221,0xf6d9a9);
    const a=x-.241,d=z-.151;
    if(i!==1)for(const side of [-1,1]){
      const rot=[0,.384,-side*.169];
      b.box(a+.111*side,t+.036,d-.045*side,.243,.034,.294,0xcebb8e,M.weave,1.38,rot);
      for(let k=-4;k<=4;k++){
         const Z=k*.023,p=.112*side;
         b.box(a+p+.38*Z,t+.055,d-.0443*side+.93*Z,.133+r()*.043,.002,.003,0x3c3932,M.weave,1,rot)
      }
    }
 }
 const X=x+.28,Z=z-.277;
 g.cyl(X,t+.112,Z,.057,.193,0x483c3d,M.door,1,.09,18);
 b.cyl(X,t+.029,Z,.056,.014,P.oxide,M.brass,1,.059,16);
 b.hoop(X,t+.201,Z,.089,.006,P.brass,M.brass,1,[PI/2,0,0],tau,21);
 b.cyl(X,t+.081,Z,.055,.119,0xffbb77,M.local,1.613,.046,13)
}
export function terrace(parent,kit){
 const b=kit.batch(parent),g=kit.batch(parent),r=random(1751);
 for(const sign of [-1,1])for(let j=0;j<3;j++){
    const x=sign*(14.241+j*5.452),z=zTable,id=j+(sign===1?3:0);
    b.cyl(x,Y-.064,z,.638,.112,P.wood,M.oak,1.095,.638,40);
    b.cyl(x,Y-.007,z,.626,.014,0xcfbc99,M.stone,1.031,.625,40);
    b.hoop(x,Y-.019,z,.635,.015,P.brass,M.brass,1,[PI/2,0,0],tau,49);
    b.hoop(x,Y+.001,z,.561,.004,P.oxide,M.brass,1,[PI/2,0,0],tau,47);
    b.cyl(x,-.912,z,.079,.712,P.deep,M.copper,1,.052);
    b.cyl(x,-1.206,z,.334,.089,P.deep,M.copper,1,.201,18);
    for(const y of [-1.154,-.939,-.68])b.cyl(x,y,z,.094,.031,P.brass,M.brass);
    for(const side of [-1,1])seats(b,x,z+side*.943,id%2?0x924a37:0x396961,side);
    if(j===1)parasol(b,x,z,sign<0);
    if(id!==0&&id!==4)service(b,g,x,z,id,r)
 }
 b.end('Supper under the awnings');g.end('Votive glasses',kit.clear)
}
