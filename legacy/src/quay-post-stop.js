import * as T from 'three';
import {M,P} from './aurora-craft.js';
import {westStop,mailPosts,mailRail,bench} from './quay-mail-plan.js';
import {worldPoint,angle} from './aurora-plan.js';
import {panel} from './quay-postcraft.js';
import {random} from './sky.js';
const {sin,cos,PI,hypot,atan2}=Math,tau=2*PI;
const bottle=0x154644,night=0x1f3138,dark=0x242631,rare=0x94714e,tiles=0x7b7470;
const edge=-235.614;
function pavers(b){
 const y=-1.252;
 const vertex=[worldPoint(-29.67,21.399),worldPoint(29.67,21.399),{x:140.44,z:edge},{x:79.31,z:edge}];
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertex.flatMap(v=>[v.x,y,v.z]),3));
 g.setIndex([2,1,0,0,3,2]);g.computeVertexNormals();b.add(g,0,0,0,1,1,1,tiles,M.court,.694);
 b.box(117.562,-1.464,-236.074,43.269,.423,.978,0x897665,M.stone);
 b.box(117.562,-1.243,-235.674,43.269,.018,.164,P.oxide,M.copper);
 b.box(117.562,-1.24,-236.329,43.269,.024,.163,0xb39959,M.lime);
 b.box(117.562,-1.238,-236.459,43.269,.016,.034,P.oxide,M.brass);
 b.box(117.562,-1.238,-236.79,43.269,.011,.06,P.oxide,M.brass);
 for(let i=0;i<261;i++){
   const x=96.13+i*.164;
   b.box(x,-1.221,-236.378,.038,.015,.342,P.oxide,M.brass,.727)
 }
 for(let i=0;i<7;i++){
   const z=-241.19+.188*i;
   const a=101.98-(239.79+z)*1.384;
   b.box((140+a)*.5,-1.248,z,140-a,.007,.098,i%3===0?dark:rare,M.stone,.581);
 }
 for(let i=0;i<126;i++){
    const x=96.42+i*.34;
    for(const z of [-235.744,-235.987])
      b.cyl(x,-1.238,z,.017,.021,P.bright,M.brass,1,.019,8)
 }
 // Cast threshold joints and two narrow angled inlays lead back to the
 // pedestrian ramp. They continue the diagonal crosswalk at the hotel.
 for(let side of [-1,1]){
   const a=new T.Vector3(91.61+side*1.293,-1.232,-236.714+side*1.654);
   const end=new T.Vector3(109.61+side*1.232,-1.232,-248.018+side*1.482);
   b.rod(a.toArray(),end.toArray(),.019,P.oxide,M.copper)
 }
 for(const i of [-1,1]){
    const start=worldPoint(i*29.12,.997),end=worldPoint(i*29.12,i>0?28.629:35.124);
    const x=(start.x+end.x)*.5,z=(start.z+end.z)*.5;
    b.box(x,-.998,z,.812,.538,hypot(start.x-end.x,start.z-end.z),P.shale,M.stone,1,[0,-angle,0])
 }
}
function filigree(b){
 for(const [l,r] of [[79.31,87.629],[92.382,115.42-1.456],[115.42+1.456,140.44]]){
    const count=Math.ceil((r-l)/2.641),w=(r-l)/count,cz=-235.605;
    b.box((l+r)*.5,-1.237,cz,r-l,.066,.235,dark,M.copper);
    for(const y of [-.264,-1.095,-.593]){
       b.rod([l,y,cz],[r,y,cz],y===-.264?.034:.018,y===-.264?rare:P.oxide,M.brass,.91)
    }
    for(let i=0;i<=count;i++){
      const x=l+i*w;
      b.cyl(x,-.751,cz,.061,1.066,bottle,M.copper);
      for(const y of [-1.16,-.287])b.cyl(x,y,cz,.095,.063,P.bright,M.brass,1,.072,14);
      b.cyl(x,-.209,cz,.072,.123,bottle,M.brass);
      b.ball(x,-.152,cz,.063,P.brass,M.brass,1,8);
      if(i===count)continue;
      for(const X of [x+w*.25,x+w*.75]){
         b.rod([X,-1.095,cz],[X,-.26,cz],.015,bottle,M.brass);
         b.hoop(X,-.428,cz,.151,.012,P.oxide,M.copper,1,undefined,tau,20);
         for(let j of [-1,1])b.rod([X,-.592,cz],[X+j*w*.25,-1.096,cz],.013,bottle,M.brass)
      }
    }
 }
}
function vault(b,g,kit,parent){
 const unit=8.339,cx=113.535,z=-239.177;
 // Two rolled copper eaves, arched glass and a ventilated lantern roof.
 for(let side of [-1,1]){
   const v=z+side*2.348;
   b.box(cx,2.047,v,27.09,.296,.217,bottle,M.copper);
   for(let k of [-1,1])b.box(cx,2.047+k*.131,v,27.133,.046,.271,P.brass,M.brass);
   for(let i=0;i<3;i++){
     const x=105.188+unit*i;
     b.box(x,2.061,v,4.225,.494,.289,bottle,M.copper);
     kit.sign(parent,'Name enamel',x,2.064,v+side*.152,4.181,.445,[[(i===1?'0 8   /   R I V E R   P O S T':i===0?'N O R T H    Q U A Y':'L E T T E R S    &    P A R C E L S'),.519]],side===1?0:PI,'#f9d49d','#173632');
     const wood=0x81512f;
     b.cyl(x,1.987,z+side*.379,.021,.97,P.brass,M.brass);
     b.rod([x,1.708,z],[x,1.708,z+side*.415],.024,wood,M.brass)
   }
 }
 for(let i=0;i<3;i++){
   const x=105.188+unit*i;
   b.cyl(x,1.721,z,.337,.206,bottle,M.copper,1,.146,26);
   b.cyl(x,1.624,z,.367,.042,P.bright,M.brass,1,.31,30);
   b.ball(x,1.562,z,[.298,.135,.298],0xffdc97,M.bulb,2.057,20);
   for(let k=-1;k<=1;k+=2){
      const u=x+3.037*k;
      b.cyl(u,2.065,z,.022,.96,rare,M.brass);
      b.ball(u,1.728,z,[.128,.168,.128],0xffd392,M.local,1.591,14)
   }
 }
 const curve=a=>[2.039+.769*cos(a),z+2.423*sin(a)];
 for(let j=-10;j<10;j++){
    const [a,u]=curve(PI*.05*j),[h,v]=curve(PI*.05*(j+1)),w=hypot(a-h,u-v);
    const glass=j>=-4&&j<4;
    (glass?g:b).box(cx,(a+h)*.5,(u+v)*.5,27.08,glass?.031:.094,w+.011,glass?0x57848a:bottle,glass?M.door:M.copper,1,[atan2(a-h,v-u),0,0]);
    if(j%2===0)b.box(cx,a+.042,u,27.122,.073,.051,P.oxide,M.brass);
    if(!glass)b.box(cx,(a+h)*.5-.06,(u+v)*.5,27.073,.027,w,0x7a4b33,M.oak,.76,[atan2(a-h,v-u),0,0])
 }
 for(let i=-8;i<=8;i++){
   const x=cx+i*1.673;
   for(let j=-10;j<10;j++){
     const [a,u]=curve(PI*.05*j),[h,v]=curve(PI*.05*(j+1));
     b.rod([x,a,u],[x,h,v],i%4===0?.062:.031,i%4===0?P.brass:P.oxide,M.brass)
   }
   if(i%4===0){
     b.box(x,2.09,z,.095,.052,4.82,rare,M.brass);
     for(let s=-4;s<=4;s++){
       const [a,u]=curve(PI*.1*s);
       b.rod([x,2.098,z],[x,a,u],.018,rare,M.brass)
     }
   }
 }
 for(const x of mailPosts){
   const p=-241.142;
   b.cyl(x,.51,p,.099,3.514,bottle,M.copper,1,.081,18);
   for(let k=0;k<9;k++){
     const a=k*tau/9;
     b.rod([x+.091*cos(a),-.802,p+.091*sin(a)],[x+.08*cos(a),1.31,p+.08*sin(a)],.008,0x6b7359,M.copper,.61,5)
   }
   b.cyl(x,-1.083,p,.168,.316,night,M.copper,1,.143,12);
   for(const h of [-.932,-.85,.84,1.391,1.416,2.018])
     b.cyl(x,h,p,.129,.042,P.brass,M.brass,1,.126,15);
   b.rod([x,1.043,p],[x,2.124,z+2.26],.052,bottle,M.copper);
   b.rod([x,1.256,p],[x,2.292,z+.04],.047,P.oxide,M.brass);
   for(const sign of [-1,1])b.rod([x,1.317,p],[x+sign*1.03,1.998,p-.122],.037,P.brass,M.copper);
   for(let i=0;i<7;i++){
     const d=.504+i*.573;
     b.rod([x,1.043+d*.26,p+d],[x,2.111,p+d],.011,P.oxide,M.brass)
   }
   b.rod([x,1.889,p],[x,1.889,p+.542],.022,P.oxide,M.brass);
   b.cyl(x,1.718,p+.48,.133,.312,0xffe3ab,M.bulb,1.952,.122,12);
   for(let h of [1.551,1.891])b.cyl(x,h,p+.48,.166,.054,P.brass,M.brass,1,.137,18)
 }
}
function furniture(b,glass,kit,parent){
 const {x,z}=bench;
 for(let i=0;i<7;i++){
   b.box(x,-.817,z+(i-3)*.087,3.778,.053,.08,0x905b3f,M.oak);
   if(i<5)b.box(x,-.662+i*.101,z-.286-.021*i,3.79,.087,.056,0x834b2e,M.oak,1,[-.218,0,0])
 }
 for(let i of [-1,0,1]){
   const u=x+i*1.748;
   for(let s of [-1,1]){
      b.rod([u,-1.24,z+.232*s],[u,-.836,z+.133*s],.042,bottle,M.copper)
   }
   b.box(u,-.856,z,.079,.073,.628,P.oxide,M.copper);
   b.rod([u,-.864,z-.249],[u,-.223,z-.405],.041,bottle,M.copper);
   if(i){
     b.rod([u,-.845,z+.213],[u,-.565,z+.267],.031,night,M.brass);
     b.rod([u,-.565,z+.267],[u,-.561,z-.297],.031,P.brass,M.brass)
   }
 }
 panel(b,124.381,-.949,-239.667,2.806,.553,1.091,.224,P.oxide,M.copper);
 panel(b,124.381,-.71,-239.667,2.906,.084,1.191,.232,P.brass,M.brass);
 panel(b,124.381,-.644,-239.667,2.766,.101,1.098,.209,0x31261f,M.stone);
 const r=random(70618);
 for(let i=0;i<128;i++){
   const x=123.19+r()*2.43,z=-240.042+r()*.744,a=r()*tau,h=.088+r()*.503;
   b.rod([x,-.661,z],[x+.094*sin(a),-.534+h,z+.094*cos(a)],.012,0x316240,M.leaf,1,5);
   b.ball(x+.094*sin(a),-.534+h,z+.094*cos(a),[.084,.072,.082],i%9===0?0xd6b46c:i%11===0?0xb85448:i%3?0x406745:0x6e843c,M.leaf,1.24,7)
 }
 // A small wall letter box facing the platform, mounted on the receiving lift.
 const x0=westStop,z0=-237.119;
 // Open well for the basket lift. The brass bands follow the rim but
 // leave the full 1.88 by 1.22 m shaft clear, including the guide rails.
 panel(b,x0,-1.198,z0,2.403,.104,1.806,.166,bottle,M.copper);
 function well(h,d,w,r,color,mat){
    for(const s of [-1,1]){
       panel(b,x0+s*1.072,h,z0,.254+w,d,1.795+w,r,color,mat);
       b.box(x0,h,z0+s*.764,1.918,d,.274+w,color,mat)
    }
 }
 well(-.607,1.157,0,.102,bottle,M.copper);
 for(const h of [-1.158,-1.086,-.41,-.108])well(h,.039,.047,.119,P.brass,M.brass);
 for(const s of [-1,1]){
    b.box(x0+s*.93,-.608,z0,.018,1.131,1.264,P.oxide,M.copper);
    for(const k of [-1,1])b.cyl(x0+s*.915,-.621,z0+k*.395,.0166,1.149,P.brass,M.brass)
 }
 for(const s of [-1,1]){
    b.box(x0+s*1.013,-.02,z0,.194,.124,1.704,P.base,M.oak);
    b.box(x0+s*1.201,-.619,z0,.071,.768,1.354,night,M.copper);
    // Two folded leaves and a winged letter, echoed on both sides of the lift.
    for(let h of [-.925,-.329]){
       b.box(x0+s*1.243,h,z0,.028,.019,1.225,P.brass,M.brass);
       for(let k of [-1,1]){
          b.ball(x0+s*1.263,h,z0+k*.572,.019,P.bright,M.brass,1.39,9)
       }
    }
    for(let k of [-1,1]){
       for(let i=-1;i<=1;i++){
         b.box(x0+s*1.244,-.614+i*.064,z0+k*(.357+.03*i),.019,.026,.316+.064*i,P.brass,M.brass,1.169);
       }
    }
    b.cyl(x0+s*1.267,-.615,z0,.211,.032,P.brass,M.brass,1,.211,32,[0,0,PI/2]);
    b.cyl(x0+s*1.288,-.615,z0,.183,.034,0x692d24,M.oak,1,.179,32,[0,0,PI/2]);
    b.box(x0+s*1.309,-.62,z0,.026,.159,.248,P.bright,M.brass);
    for(const k of [-1,1]){
       b.rod([x0+s*1.321,-.562,z0+k*.113],[x0+s*1.321,-.633,z0],.009,P.oxide,M.brass)
    }
 }
 b.box(x0,-.067,z0-.764,1.872,.062,.305,P.base,M.oak);
 b.box(x0,.05,z0-.76,1.871,.052,.082,P.brass,M.brass);
 b.box(x0,-1.123,z0,1.817,.038,1.244,night,M.copper);
 b.box(x0,-.498,z0-.955,1.872,.476,.104,0x183132,M.copper);
 kit.sign(parent,'Sorting box',x0,-.512,z0-1.012,1.801,.421,[['R I V E R    P O S T',.422,.339],['Q U A Y    /    0 8',.214,.758,'Arial']],PI,'#ffdfa4','#18403d');
 for(const s of [-1,1]){
    const u=x0+s*1.084;
    glass.box(u,.311,z0+.14,.058,.601,1.419,0x3c7d82,M.door);
    for(const h of [.057,.141,.489,.612])
       b.box(u,h,z0+.14,.067,.029,1.408,h>.56?P.bright:P.oxide,M.brass);
    for(const a of [-.561,.84])
        b.cyl(u,.327,z0+a,.046,.609,night,M.copper);
    b.box(u,.628,z0+.157,.124,.039,1.47,P.bright,M.brass);
    b.rod([u,.584,z0+.71],[u,1.348,z0+.716],.031,P.oxide,M.brass);
    b.ball(u,1.383,z0+.716,.073,0xffb252,M.local,2.377,12)
 }
}
export function platform(kit){
 const parent=kit.part(kit.stage,'River Post · shelter'),b=kit.batch(parent),g=kit.batch(parent,true);
 pavers(b);filigree(b);vault(b,g,kit,parent);furniture(b,g,kit,parent);
 b.end('Limestone, green copper and the quay benches');g.end('Eight skylights');
 return parent
}

// Twin dials over the letter chute. The long hand follows the town clock
// and the parcel hand makes a circuit between successive collections.
export function postClock(kit,parent){
 const root=kit.part(parent,'08 / enamel clock');root.position.set(109.36,1.511,-238.804);
 const dials=[];
 for(const side of [1,-1]){
   const face=kit.part(root,'North Quay · double clock');face.rotation.y=-side*PI/2;
   const b=kit.batch(face);
   b.cyl(0,0,.086,.551,.128,night,M.copper,1,.528,48,[PI/2,0,0]);
   b.cyl(0,0,.153,.507,.029,0x143a38,M.oak,1,.517,48,[PI/2,0,0]);
   for(const r of [.533,.501,.344]){
      b.hoop(0,0,.164,r,r>.52?.027:.009,P.brass,M.brass,1,undefined,tau,64);
   }
   for(let j=0;j<60;j++){
      const a=j*tau/60,major=j%5===0;
      const u=.451-(major?.029:0),w=major?.025:.009;
      b.box(u*sin(a),u*cos(a),.181,w,major?.103:.048,.017,major?0xfbd495:0xf5b884,M.local,major?1.293:.541,[0,0,-a])
   }
   b.box(0,.609,.048,.074,.152,.067,P.brass,M.brass);
   b.box(0,.731,.021,.371,.098,.194,night,M.copper);
   if(side===1)b.rod([0,-.632,0],[0,-.512,0],.047,P.brass,M.brass);
   b.ball(0,0,.234,.047,P.bright,M.brass,1.863,14);
   b.ball(0,0,.27,.024,0xffac4f,M.local,1.386,12);
   b.end('Collection clock · minutes');
   for(let i=0;i<3;i++){
      const q=kit.batch(face),r=[.217,.316,.397][i],z=.198+i*.019;
      q.box(0,r*.423,z,[.034,.021,.01][i],r*1.143,.016,i===2?0xf56631:0xffd09e,M.local,i===2?1.828:1.296);
      if(i===2){
        q.box(0,.378,z,.084,.047,.017,0xf29048,M.local,1.726);
        for(const j of [-1,1])q.rod([j*.039,.4,z+.01],[0,.367,z+.01],.003,bottle,M.brass,.93,5)
      }
      dials.push(q.end('Mail clock hand'))
   }
 }
 root.traverse(o=>{o.userData.animated=true});
 return (time,phase)=>{
    for(let i=0;i<6;i++){
       const v=i%3===0?time/12:i%3===1?time%1:phase;
       dials[i].rotation.z=-v*tau
    }
 }
}
