// Through the old booking office, up the stair around the planetarium.
import * as T from 'three';
import {flights,rise,plaza,storey,bay,ledge,local} from './aurora-plan.js';
import {M,P,auroraCraft} from './aurora-craft.js';
import {apertures} from './aurora-facade.js';
import {lodgings} from './aurora-upper.js';
import {square} from './aurora-square.js';

const {PI,sin,cos,abs}=Math,D=PI/2;
function child(parent,name){
  const g=new T.Group();g.name=name;parent.add(g);return g
}
function globe(b,x,y,z,w=1){
 b.cyl(x,y+.147*w,z,.099*w,.099*w,P.brass,M.brass,.96,.05*w,16);
 b.cyl(x,y-.135*w,z,.071*w,.068*w,P.oxide,M.brass,.78,.083*w,16);
 b.ball(x,y,z,[.118*w,.163*w,.118*w],P.opal,M.bulb,1.77,20);
 for(const h of [-.094,.102])b.cyl(x,y+h*w,z,.098*w,.014*w,P.bright,M.brass,1,.098*w,15)
}
function lamp(b,x,y,z,dx,dz){
 b.rod([x,y-.35,z],[x+.205*dx,y-.35,z+.205*dz],.022,P.oxide,M.brass);
 b.cyl(x+.189*dx,y-.255,z+.189*dz,.031,.199,P.brass,M.brass);
 b.cyl(x,y-.289,z,.08,.282,P.oxide,M.copper,.95,.082,12);
 globe(b,x+.189*dx,y,z+.189*dz,1.25)
}
function stairHall(parent,kit){
 const b=kit.batch(parent),{box,cyl,ball,rod,hoop}=b;
 const w=1.518;
 const rug=0x174144,red=0x997455;
 // The rise of each run changes with the available headroom. The deep
 // stringers close all of the risers, including those seen from below.
 for(const {x,z,dx,dz,n,length,start} of flights){
    const y=plaza+start*rise;
    const d=length/n,lift=n*rise;
    const tread=(u,v,h)=>[x+dx*u+dz*v,y+h,z+dz*u-dx*v];
    const step=(u,v,h,long,wide,H,col,m,k=1)=>box(...tread(u,v,h),dx?long:wide,H,dx?wide:long,col,m,k);
    for(let i=0;i<n;i++){
       const U=d*(i+.5),H=(i+1)*rise;
       step(U,0,H-.114,d+.003,2*w,.228,P.cream,M.stone,.912);
       step(U,0,H-.018,d+.022,2*w,.036,0xd6b997,M.stone);
       step(U-.5*d-.008,0,H-.046,.033,2*w,.036,P.walnut,M.oak);
       step(U,0,H+.003,d+.018,1.694,.012,rug,M.weave);
       step(U-d*.5-.008,0,H-rise*.5,.016,1.695,rise-.008,0x123032,M.weave);
       for(const a of [-1,1]){
          step(U,a*.797,H+.011,d+.018,.019,.005,red,M.weave);
          step(U,a*.745,H+.011,d+.018,.011,.005,P.bright,M.weave);
          step(U-d*.5-.019,a*.794,H-rise*.5,.006,.023,rise-.013,P.brass,M.weave);
       }
       // Brass stair rods and individual brackets hold the carpet down.
       rod(tread(U-.5*d-.021,-.899,H-rise+.024),tread(U-.5*d-.021,.899,H-rise+.024),.014,P.brass,M.brass);
       if(i%3===0){
          step(U,1.21,H+.014,.022,.205,.007,0xffc680,M.bulb,.63);
          step(U,-1.25,H+.014,.022,.184,.007,0xedb683,M.bulb,.425)
       }
    }
    const end=(h,v)=>tread(length,v,lift+h);
    for(const v of [1.371,-1.37]){
       const posts=n*2;
       for(let i=0;i<=posts;i++){
         if(v<0&&i%6)continue;
         const u=length*i/posts,h=u*lift/length;
         if(!(i%6)||i===posts){
            cyl(...tread(u,v,h+.506),.047,1.114,P.walnut,M.oak,1,.037,12);
            for(const dy of [.178,.914,1.021])cyl(...tread(u,v,h+dy),.055,.038,P.brass,M.brass);
            ball(...tread(u,v,h+1.133),.071,P.brass,M.brass,12)
         }else{
            cyl(...tread(u,v,h+.489),.016,1.062,P.deep,M.brass,1,.016,6);
            if(i%2===1)cyl(...tread(u,v,h+.589),.024,.125,P.brass,M.brass,1,.015,8);
         }
       }
       for(const [h,r,c,m] of [[-.048,.093,P.wood,M.oak],[.189,.02,P.brass,M.brass],[.79,.016,P.brass,M.brass],[.971,.025,P.brass,M.brass],[1.024,.047,P.wood,M.oak]])
         rod(tread(-.033,v,h),end(h,v),r,c,m,1,10);
       if(v>0)for(let j=0;j<n;j++){
          const u=(j+.492)*d,h=u*lift/length+.49;
          const pts=[[u,h+.301],[u+d*.453,h+.064],[u,h-.235],[u-d*.453,h-.063],[u,h+.301]];
          for(let l=0;l<4;l++)rod(tread(pts[l][0],v,pts[l][1]),tread(pts[l+1][0],v,pts[l+1][1]),.008,P.oxide,M.brass,1,5)
       }
    }
    // Deep soffit, moulding and small light sources sit perfectly parallel
    // to the stair pitch, not a set of floating points under the handrail.
    const ang=Math.atan2(lift,length),rot=dx?[0,0,-ang]:[-ang*dz,0,0];
    const diag=Math.hypot(length,lift);
    box(...tread(length/2,0,lift/2-.217),dx?diag:3.04,.266,dx?3.04:diag,0x573e32,M.oak,1,rot);
    box(...tread(length/2,1.51,lift/2-.208),dx?diag:.084,.079,dx?.084:diag,P.brass,M.brass,.88,rot);
    for(let i=0;i<4;i++){
      const u=length*i/3,h=i*lift/3;
      const [a,level,c]=tread(u,-1.48,h+2.099);
      lamp(b,a,level,c,dz,-dx);
      for(const v of [-.306,.306]){
         const [xx,yy,zz]=tread(u+v,-1.522,h+1.208);
         box(xx,yy,zz,dx?.037:.051,2.309,dx?.051:.037,0x8a7151,M.stone,.633)
      }
    }
    for(const [dy,r,c] of [[.17,.049,0x4a322a],[1.038,.051,P.walnut],[1.088,.014,P.brass],[1.161,.012,P.brass]])
      rod(tread(0,-1.494,dy),end(dy,-1.494),r,c,dy<1.08?M.oak:M.brass)
 }
 // Cast stone landings and carpet returns.
 for(const [x,y] of [[0,plaza+30*rise],[-13.07,plaza+60*rise]]){
   box(x,y-.176,-16.51,3.123,.352,3.123,P.cream,M.floor);
   box(x,y+.011,-16.51,1.735,.023,1.735,rug,M.weave);
   box(x,y+.009,-15.303,1.695,.016,.734,rug,M.weave);
   box(x+(x<0?1:-1)*1.211,y+.009,-16.51,.731,.016,1.695,rug,M.weave);
   hoop(x,y+.023,-16.51,.483,.008,P.bright,M.weave,1,[D,0,0]);
   hoop(x,y+.023,-16.51,.39,.012,0x937052,M.weave,1,[D,0,0]);
   for(let i=0;i<8;i++){
      const a=i*PI/4;
      box(x+cos(a)*.159,y+.025,-16.51+sin(a)*.159,i%2?.24:.46,.006,.034,P.bright,M.weave,1,[0,-a,0])
   }
   globe(b,x+(x<0?-.935:.935),y+1.385,-17.556,1.51);
   cyl(x+(x<0?-.935:.935),y+.608,-17.556,.068,1.212,P.brass,M.brass,1,.03)
 }
 b.end('Aurora · stair carpets, rails and tread lights')
}

function bookingHall(parent,kit){
 const b=kit.batch(parent),{box,cyl,rod,hoop,ball}=b;
 const y=plaza;
 // The existing masonry adjoins the new vestibule at z=1.34.
 box(0,y-.103,-1.773,6.97,.212,6.452,0xd6cbb3,M.floor);
 box(0,2.311,-1.836,7.203,.152,6.812,P.cream);
 box(0,2.011,.795,3.52,.385,1.241,P.base,M.oak);
 box(0,y+.018,-1.949,1.685,.038,6.129,0x163637,M.weave);
 for(const a of [-1,1]){
   for(const dx of [.741,.783])box(a*dx,y+.041,-1.96,.016,.013,6.138,P.brass,M.weave);
   box(a*2.522,.391,.487,1.813,3.456,.252,P.cream);
   box(a*1.595,.33,.843,.11,3.186,1.133,P.wood,M.oak);
   box(a*3.407,.465,-2.235,.16,3.454,5.667,P.cream,M.lime);
   box(a*3.272,-.674,-2.252,.141,1.182,5.688,P.olive);
   box(a*3.16,1.972,-2.253,.394,.274,5.69,P.walnut,M.oak);
   for(const h of [-1.16,-.119,.015,1.914,2.13]){
     box(a*3.158,h,-2.253,.142,.037,5.69,P.brass,M.brass);
   }
   box(a*2.451,.357,-5.038,1.835,3.34,.108,0xd2b185);
   for(let j=0;j<6;j++)box(a*3.171,-.621,-j*.879,.104,1.087,.04,P.wood,M.oak);
   for(const z of [-4.284,-.572]){
     cyl(a*2.959,.436,z,.126,3.475,0x876349,M.oak,1,.113,18);
     for(const h of [-1.077,-.914,1.744,1.864,1.994])cyl(a*2.959,h,z,.159,.097,P.brass,M.brass);
   }
   lamp(b,a*2.281,1.539,-4.824,0,1)
 }
 // Marble registration desk with curved end cheeks and fluted veneer.
 box(2.586,-.773,-2.177,1.324,.943,2.573,P.walnut,M.oak);
 box(2.554,-.267,-2.177,1.47,.082,2.746,P.cream,M.stone);
 for(let i=0;i<27;i++)cyl(1.918,-.766,-3.38+i*.092,.039,.813,P.wood,M.oak,1,.039,9);
 for(const h of [-1.091,-.398])box(1.879,h,-2.179,.071,.044,2.536,P.brass,M.brass);
 for(let i=0;i<3;i++)box(2.16,-.201+i*.039,-1.716,.339,.045,.276,[P.base,P.olive,P.cream][i],i<2?M.oak:0,1,[0,.08*i,0]);
 cyl(2.051,-.213,-2.51,.106,.033,P.wood,M.oak);
 ball(2.051,-.162,-2.51,[.091,.062,.091],P.brass,M.brass);
 cyl(2.051,-.097,-2.51,.016,.047,P.brass,M.brass);ball(2.051,-.068,-2.51,.024,P.deep,M.copper);
 box(3.167,.692,-2.328,.308,1.489,2.089,P.dark,M.oak);
 for(let i=0;i<8;i++)box(2.978,.692,-3.319+.284*i,.21,1.523,.034,P.wood,M.oak);
 for(let j=0;j<6;j++){
   const q=.016+j*.262;
   box(2.988,q,-2.329,.213,.036,2.003,P.wood,M.oak);
   for(let i=0;i<7;i++){
      const z=-3.162+.281*i;
      if((i*3+j*2)%4!==0){
        box(2.978,q+.099,z,.109,.153,.212,0xecd4a5,M.weave,.84,[.061*(i%3-1),0,0]);
        box(2.917,q+.115,z,.018,.045,.106,P.brass,M.brass);
      }else{
        hoop(2.991,q+.153,z,.037,.007,P.brass,M.brass,1,[0,D,0],2*PI,12);
        box(2.988,q+.091,z,.016,.116,.022,P.brass,M.brass);
      }
   }
 }
 for(const h of [-.195,.112]){
    cyl(2.368,h,-3.103,.102,.039,P.brass,M.brass);
 }
 cyl(2.368,-.034,-3.103,.022,.346,P.oxide,M.brass);
 cyl(2.368,.199,-3.103,.171,.231,P.opal,M.bulb,1.177,.112,22);
 // Small reading bench against the left wall. One paper bag of groceries.
 box(-2.801,-.981,-2.31,.835,.465,2.649,P.wood,M.oak);
 box(-2.777,-.721,-2.31,.891,.153,2.729,0x7f4237,M.weave);
 box(-3.131,-.356,-2.319,.139,.84,2.713,0x712e23,M.weave);
 for(let k=0;k<6;k++)box(-3.047,-.366,-3.411+k*.436,.087,.663,.419,P.red,M.weave,.739);
 box(-2.774,-.422,-2.934,.313,.45,.363,0xbc8a53,M.weave);
 for(const off of [-1,1]){
   hoop(-2.774+off*.091,-.218,-2.934,.082,.008,P.cream,M.oak,1,[0,D,0],PI,16);
   ball(-2.744,-.148,-2.943+off*.084,[.069,.194,.052],0xd9964e,M.lime)
 }
 for(const z of [-.64,-2.366,-4.18]){
    cyl(0,2.137,z,.196,.118,P.brass,M.brass);
    cyl(0,1.931,z,.022,.462,P.brass,M.brass);
    globe(b,0,1.63,z,1.638);
    hoop(0,1.622,z,.327,.012,P.brass,M.brass,1,[D,0,0])
 }
 b.end('AURORA · the old booking office');
 kit.sign(parent,'Brass desk plaque',1.831,-.686,-2.167,.973,.294,[['C O N C I E R G E',.222,.517]],-D);
 kit.sign(parent,'Letters',2.988,1.592,-2.235,1.936,.251,[['P O S T   &   K E Y S',.47,.522]],-D);
 kit.sign(parent,'Stair sign',-2.292,.426,-4.832,1.147,.846,[['↑',.37,.287],['DINING ROOM',.147,.627],['U P S T A I R S',.081,.817]]);
 kit.sign(parent,'Poster',-3.264,.771,-2.34,1.268,1.217,[['04',.387,.338],['STARLING',.12,.646],['THE   RIVER   LINE',.067,.809]],D,'#edc295','#173945');
}

function well(parent,kit){
 const b=kit.batch(parent),{box,rod,hoop,ball,cyl}=b;
 const X=-6.544,Z=-10.758;
 // A cut through three former storeys. The historic stair surrounds
 // the light shaft. One complete model can be seen from every flight.
 box(X,7.504,-18.206,16.536,18.058,.251,0xc1a080,M.lime);
 box(-14.745,7.475,-12.411,.19,18.018,11.374,0xb59a7e);
 box(1.608,7.475,-11.579,.19,18.018,13.134,0xb59a7e);
 box(-4.987,9.224,-4.863,13.28,14.123,.224,0xc5a17d);
 box(-13.091,7.744,-4.949,3.123,11.38,.176,P.olive);
 box(-8.116,.45,-4.931,13.15,3.665,.144,0x976748,M.oak);

 box(X,-1.445,-11.581,16.349,.273,13.18,P.base,M.floor);
 box(X,16.679,-11.502,16.405,.137,13.522,0x605348);
 for(let i=0;i<4;i++){
   const h=2.184+i*3.627;
   for(const s of [-14.592,1.447]){
     box(s,h,-11.671,.131,.091,9.768,P.wood,M.oak);
     box(s,h+.062,-11.671,.164,.023,9.768,P.brass,M.brass)
   }
   box(X,h,-18.049,16.145,.087,.135,P.wood,M.oak);
   if(i>0)box(-4.872,h,-5.062,13.016,.135,.132,P.walnut,M.oak);
 }
 for(let i=0;i<7;i++){
   const x=-14.373+i*2.602;
   box(x,7.636,-17.982,.174,17.412,.141,P.walnut,M.oak);
   box(x,7.636,-17.862,.036,17.412,.046,P.brass,M.copper);
   if(i>1&&i<6){
     box(x,9.378,-5.089,.329,13.997,.215,P.walnut,M.oak);
     box(x,9.367,-5.202,.074,13.904,.052,P.brass,M.copper)
   }
 }
 // Raked north windows and their vertical brass mullions.
 for(let i=0;i<6;i++){
    const x=-13.075+i*2.602;
    const base=11.083-.64*i;
    const h=15.241-base;
    box(x,base+h*.5,-18.035,1.912,h+.209,.104,P.hart,M.oak);
    for(let q=0;q<3;q++)for(let j=0;j<6;j++){
       const lamp=(i===1&&j<2)||(i===4&&j===2&&q===2);
       box(x+(q-1)*.595,base+h*(j+.5)/6,-17.958,.552,h/6-.05,.057,lamp?0xe2b781:0x7892a3,M.bulb,lamp?.487:.208+.031*j)
    }
    for(const dx of [-1,1])box(x+dx*.981,base+h*.5,-17.964,.061,h+.22,.163,P.brass,M.brass);
    for(const s of [base,base+h])box(x,s,-17.872,2.113,.116,.27,P.wood,M.oak)
 }
 // The underside of the rounded lantern is suspended beneath the old roof.
 for(let j=-4;j<=4;j++){
   const l=2*Math.sqrt(Math.max(.04,1-(j/5)**2))*3.945;
   box(X+j*.782,16.526,Z,.741,.081,l,0x95c4d7,M.bulb,.26);
   box(X+j*.782,16.371,Z,.034,.071,l,P.bright,M.brass)
 }
 for(let i=0;i<4;i++){
   const r=4.365-.254*i;
   hoop(X,16.233-i*.112,Z,r,.079,i===2?P.bright:P.wood,M.oak,1,[D,0,0],PI*2,96)
 }
 for(let i=0;i<12;i++){
   const a=PI*i/6;
   rod([X,16.272,Z],[X+cos(a)*4.023,16.208,Z+sin(a)*4.023],.036,P.brass,M.brass)
 }
 for(const v of [-.27,0,.27])cyl(X+v,13.511,Z,.02,5.679,P.brass,M.brass);
 // Ground-level mosaic and a central shaft of reflected window light.
 for(let i=0;i<5;i++)cyl(X,-1.25+.073*i,Z,3.847-.219*i,.073,i%2?P.brass:P.hart,i%2?M.brass:M.stone,1,3.707-.219*i,48);
 cyl(X,-.936,Z,2.987,.019,0x1c4550,M.water,.482,2.987,56);
 for(let i=0;i<24;i++){
   const a=PI*i/12;
   ball(X+2.788*cos(a),-.847,Z+2.788*sin(a),.057,P.opal,M.bulb,1,9)
 }
 b.end('Galleries · joinery, windows and pool');
 const planet=child(parent,'Oros · brass equatorium');planet.position.set(X,8.128,Z);
 const orb=kit.batch(planet);
 orb.ball(0,0,0,2.062,0x1c4a56,M.brass,1.33,58);
 for(let i=-11;i<=11;i++){
    const y=i*.176;
    const r=Math.sqrt(2.078**2-y*y);
    orb.hoop(0,y,0,r,i%4?.013:.026,i%4?P.oxide:P.bright,M.brass,1,[D,0,0],PI*2,82);
 }
 for(let i=0;i<10;i++){
    const a=i*PI*.1;
    orb.hoop(0,0,0,2.087,.014,i%3?P.brass:P.bright,M.brass,.788,[0,a,0],PI*2,64)
 }
 for(let i=0;i<130;i++){
    const a=i*2.399963+sin(i*17)*.412;
    const lat=sin(i*113.36)*.914;
    const r=2.11*cos(lat);
    orb.ball(r*cos(a),2.11*sin(lat),r*sin(a),i%8?.019:.041,i%7?P.bright:P.opal,i%7?M.brass:M.bulb,1.366,6)
 }
 orb.hoop(0,0,0,2.252,.088,P.brass,M.brass,1.225,[.26,.105,.034],PI*2,88);
 for(let j=0;j<4;j++){
   orb.hoop(0,0,0,2.741+j*.328,j===2?.043:.023,j===3?P.opal:P.bright,j===3?M.bulb:M.brass,j===3?.632:1.3,[1.269+j*.117,.55+j*.475,.15],2*PI,82)
 }
 for(const [y,r] of [[2.147,.442],[2.376,.312],[-2.128,.452],[-2.309,.251]]){
   orb.cyl(0,y,0,r,.211,P.brass,M.brass,1,r*.79,24)
 }
 orb.end('Oros · inlaid meridians');
 const moon=child(parent,'Marea');moon.position.copy(planet.position);
 const m=kit.batch(moon);
 m.ball(2.981,.566,0,.383,P.opal,M.bulb,1.431,32);
 m.hoop(2.981,.566,0,.493,.022,P.oxide,M.brass,1.423,[1.215,-.631,-.827]);
 m.rod([0,.0,0],[2.981,.566,0],.014,P.brass,M.brass);m.end('Marea · opal bulb');
 return t=>{planet.rotation.y=t*.023;moon.rotation.y=-t*.083;moon.rotation.z=Math.sin(t*.065)*.24}
}

function portal(parent,kit){
 const roots=[-1,1].map(s=>{
   const p=child(parent,'Aurora · sliding oak door');
   const b=kit.batch(p);
   for(const a of [-.768,.768])b.box(a,.266,0,.084,3.07,.119,P.wood,M.oak);
   for(const y of [-1.147,-.706,.064,1.558,1.78]){
     b.box(0,y,0,1.549,.097,.127,P.walnut,M.oak);b.box(0,y+.053,.064,1.494,.017,.062,P.bright,M.brass)
   }
   b.box(0,-.941,0,1.505,.387,.087,P.hart,M.oak);
   b.box(0,-.927,.037,1.372,.262,.043,P.olive,M.lime);
   for(const q of [-1,0,1])b.box(q*.375,.536,.028,.021,2.056,.052,P.brass,M.brass);
   for(const z of [-.146,.146]){
     b.cyl(-s*.581,.011,z,.032,.73,P.bright,M.brass);
     for(const y of [-.312,.31])b.rod([-.581*s,y,0],[-.581*s,y,z],.024,P.brass,M.brass)
   }
   b.end('Polished ribs');
   b.box(0,.468,0,1.485,2.385,.01,P.teal,M.door);
   b.end('Smoked glass',kit.clear);
   return {p,s}
 });
 const t=kit.batch(parent);
 for(const s of [-1,1]){
    t.box(1.66*s,.332,1.511,.092,3.217,.143,P.wood,M.oak);
    for(const y of [-1.02,1.819])t.box(1.66*s,y,1.511,.203,.142,.247,P.brass,M.brass);
 }
 t.box(0,1.904,1.568,3.34,.219,.144,P.wood,M.oak);
 t.box(0,-1.235,1.607,3.305,.047,.132,P.brass,M.brass);
 t.end('Street threshold');
 kit.sign(parent,'Old landing',0,1.919,1.652,2.76,.182,[['A U R O R A    /    R I V E R   H O T E L',.59]],0,'#f1d099','#192f32',false);
 let opened=0;
 return (p,y,t)=>{
    const d=Math.hypot(p.x*.791,p.z-1.6);
    const want=y<2.12&&d<4.37?1:0;
    opened+=(want-opened)*(1-Math.exp(-t*(want?6.799:2.2)));
    const gap=Math.max(opened,1-T.MathUtils.smoothstep(d,1.46,3.749));
    for(const {p:o,s}of roots)o.position.set(s*(.801+gap*1.36),0,1.425+s*.037);
    return gap
 }
}

function upstairs(parent,kit){
 const b=kit.batch(parent),{box,cyl,rod,hoop,ball}=b;
 const Y=storey;
 // Short west turn into the room, with a direct view of its open window.
 box(-16.68,Y-.124,-5.348,10.269,.24,2.643,0x9d7960,M.floor);
 box(-16.518,Y+.013,-5.297,9.312,.025,1.404,0x174445,M.weave);
 for(const dz of [-1,1])for(const t of [.57,.649])box(-16.518,Y+.03,-5.297+dz*t,9.231,.009,.018,P.brass,M.weave);
 box(-16.618,Y+3.08,-5.339,10.453,.17,2.667,P.cream,M.lime);
 box(-18.217,Y+1.492,-6.719,7.246,3.088,.135,0xd5bf98);
 box(-21.785,Y+1.491,-5.355,.132,3.073,2.856,P.cream);
 box(-13.06,Y+1.404,-4.103,3.235,3.205,.186,P.hart);
 box(-11.634,14.993,-4.576,.237,3.154,1.19,P.hart);
 box(-11.484,Y+1.407,-5.205,.23,3.037,2.539,P.cream);
 box(-18.21,Y+.435,-6.615,7.117,.861,.091,P.hart);
 for(const h of [.19,.824,.897,2.723]){
   box(-18.23,Y+h,-6.537,7.093,.044,.077,P.brass,M.brass)
 }
 // Opening and the two faces of the old pocket door.
 for(const a of [-1,1]){
    const x=bay+a*2.257;
    box(x,Y+1.511,-4.046,2.722,3.035,.132,0xd7bf98);
    box(x,Y+.379,-3.936,2.691,.79,.092,P.hart);
    box(x,Y+.369,-4.161,2.744,.77,.076,P.olive);
    for(let k=0;k<7;k++)box(x+(k-3)*.384,Y+.376,-3.865,.046,.729,.048,P.wood,M.oak);
    for(const h of [.133,.728,.802]){
        box(x,Y+h,-3.859,2.734,.025,.046,P.brass,M.brass);
        box(x,Y+h,-4.209,2.713,.036,.041,P.brass,M.brass)
    }
    box(bay+a*.916,Y+1.202,-4.046,.143,2.427,.361,P.wood,M.oak);
    for(const z of [-3.846,-4.238])box(bay+a*.975,Y+1.189,z,.032,2.388,.045,P.brass,M.brass);
    lamp(b,bay+a*1.276,Y+1.935,-4.196,0,-1);
    lamp(b,bay+a*1.253,Y+1.86,-3.941,0,1);
    for(const h of [Y+.116,Y+2.269,Y+2.387])box(bay+a*.902,h,-4.047,.186,.099,.464,P.brass,M.brass);
 }
 box(bay,Y+2.735,-4.054,2.159,.726,.182,P.cream,M.lime);
 box(bay,Y+2.387,-4.046,2.255,.171,.422,P.walnut,M.oak);
 kit.sign(parent,'Dining room plaque',bay,Y+2.654,-4.158,2.323,.341,[['T H E    R I V E R    T A B L E',.345]],PI);
 kit.sign(parent,'Right turn',-13.102,Y+1.539,-4.229,2.369,.829,[['A U R O R A',.137,.26],['Dining Room   →',.253,.635]],PI);
 for(const x of [-12.935,-16.66,-19.66]){
    cyl(x,Y+2.828,-5.283,.061,.346,P.oxide,M.brass);
    globe(b,x,Y+2.501,-5.283,1.315);
    hoop(x,Y+2.445,-5.283,.313,.018,P.brass,M.brass,1,[D,0,0]);
 }
 // A small lending shelf, strip of panoramas and the frames on the two side walls.
 box(-21.567,Y+1.125,-5.38,.313,2.235,1.922,P.base,M.oak);
 for(let i=0;i<=5;i++){
    const h=Y+.237+.359*i;
    box(-21.408,h,-5.379,.265,.041,1.851,P.walnut,M.oak);
    for(let j=0;j<21;j++){
       const x=-21.313,z=-6.186+j*.0797,H=.194+.106*sin(i*j*.751)**2;
       box(x,h+.022+H*.5,z,.169,H,.065,[P.red,P.hart,P.wood,0x536167,0x9b7d46,0x354a3a][(j*17+i*7)%6],M.weave);
       box(x+.085,h+.154,z,.009,.013,.064,P.brass,M.brass)
    }
 }
 for(let i=0;i<5;i++){
   const x=-20.612+i*1.21;
   box(x,Y+1.707,-6.629,.949,1.097,.081,P.walnut,M.oak);
   box(x,Y+1.707,-6.568,.883,1.024,.052,P.bright,M.brass);
   box(x,Y+1.707,-6.531,.839,.974,.031,0xf7dfb2,M.weave);
   box(x,Y+1.742,-6.504,.709,.749,.034,i%2?0x256061:0x283c4f,M.weave);
   const r=.21+.033*sin(i*4.);
   const z=-6.478;
   cyl(x,Y+1.781,z,r,.014,i%2?0xd26f49:0xddbd84,M.weave,1,r,48,[D,0,0]);
   hoop(x,Y+1.781,z+.011,r+.06,.005,P.cream,M.brass,1,[0,0,i*.51],PI*1.39);
   for(let j=0;j<9;j++)box(x-.301+j*.074,Y+1.456,z+.022,.059,.071+.237*sin(j*11.812+i*1.934)**2,.018,j%2?P.deep:P.olive,M.weave)
 }
 for(const s of [-1,1]){
    const x=bay+s*3.485;
    box(x,Y+.33,-1.694,.117,.716,4.616,P.olive);
    for(const y of [.106,.598,.711,2.797])box(x-.061*s,Y+y,-1.698,.066,.049,4.62,P.brass,M.brass);
    for(const dz of [-1,1])lamp(b,x,Y+1.825,-1.765+dz*1.283,-s,0);
    box(x,Y+1.708,-1.737,.117,1.329,1.698,P.wood,M.oak);
    box(x-.072*s,Y+1.708,-1.737,.055,1.261,1.637,P.brass,M.brass);
    box(x-.101*s,Y+1.708,-1.737,.039,1.187,1.581,P.cream);
    box(x-.125*s,Y+1.708,-1.737,.023,.94,1.372,0x193444,M.weave);
    const a=x-.161*s;
    for(let j=0;j<8;j++){
       const h=j*.119,y=Y+1.347+h;
       rod([a,y,-2.36],[a,y+.021,-1.11],.003,P.oxide,M.brass,1,5)
    }
    for(let i=0;i<6;i++){
       const r=.167+i*.069;
       hoop(a-.011*s,Y+1.647,-1.801,r,.005,P.bright,M.brass,1,[0,D,0],PI*1.163,42);
       ball(a-.021*s,Y+1.647+r*sin(i),-1.801-r*cos(i),i===4?.076:.032,i===4?P.bright:P.cream,M.stone,1,13)
    }
    kit.sign(parent,'Landing almanac',a-.032*s,Y+1.113,-1.767,1.405,.097,[[s<0?'T H E   V O Y A G E S    /    N E A R':'T H E   V O Y A G E S    /    F A R',.562]],-D*s,'#493426',null,false)
 }
 b.end('Upper gallery, lending shelves and the river chart')
}

export function innShell(group,city,lamp){
 const kit=auroraCraft(group,city,lamp);
 const windows=apertures(group,kit,lamp);
 const chambres=lodgings(group,kit,city);
 const foot=child(group,'Arrival hall');
 const vestibule=child(group,'Lobby doors');
 const stairs=child(group,'Stair hall');
 const gallery=child(group,'Dining room threshold');
 const entry=portal(vestibule,kit);
 bookingHall(foot,kit);stairHall(stairs,kit);
 const orbit=well(stairs,kit);
 upstairs(gallery,kit);
 const squareTick=square(group,kit,city);
 let w=0,prev;
 return {
   tick(t,p,y,d,camera,playing,apparent=d){
     kit.tick(t,p,y);
     const r=Math.hypot(p.x,p.z-1.3,y-.35);
     const dt=prev==null?.02:Math.min(.233,Math.abs(t-prev));prev=t;
     const close=r<40&&p.z<5.51;
     foot.visible=r<37;stairs.visible=close||r<15;gallery.visible=apparent<41;
     const ear=playing&&city.listener;
     w=entry(ear?local(ear.x,ear.z):p,ear?ear.y:y,dt);windows(apparent,p.z);chambres(camera,p,y,t);orbit(t);squareTick(t,p,y);
   },get door(){return w}
 }
}
