// A travelling tide clock, rebuilt at passenger scale. Three sections
// are deep enough for the train, quay, reeds and tungsten skyline to have
// distinct parallax. They share the live ephemeris and the Line 12 ledger.
import * as T from 'three';
import {Press,ink,slate,tin,brass,copper,silver,ivory,metal,light,grate,timber,clear,lit,tau,iron,either as S} from './north-engine.js';
import {stream,bevel} from './north-plan.js';
import {scales as A,ceiling} from './weigh-plan.js';
const {cos,sin,sqrt,PI,hypot,min,max,abs,floor}=Math;
const {x:X,floor:F,south:Z}=A;
const warm=0xffb869,cold=0xa5ddff,pearl=0xffe1ac,mint=0x65f7c1,bronze=0x7b4630,oak=0x68342b,black=0x101322;
const size=ceiling.pitch*1.5,pond=0x164662;
function inside(kit,h,name,pane=false){
   const o=kit.add(h,'Oros · '+name,Infinity,pane,{moving:true});
   o.rotation.y=PI;o.position.set(X,F,Z);
   return o
}
function globe(kit){
   // The luminous limb is an arc of fixed curvature. Its visible part is
   // clipped at the actual artificial horizon of the stage. Only this small
   // mesh has to change shape when the user winds the planetary clock.
   const g=new Press(),slices=72,bands=18,r=7.62,pedestal=1.135;
   const glow=new T.Color(0x647dd3),dusk=new T.Color(0x162650);
   for(let j=0;j<=bands+2;j++)for(let i=0;i<=slices;i++){
      const h=j/bands,c=dusk.clone().lerp(glow,h*h).multiplyScalar(.947+.11*sin(j*.61));
      if(j===bands+1)c.set(0x9fecff).multiplyScalar(1.69);
      if(j===bands+2)c.set(0xf2bfa1).multiplyScalar(1.682);
      const id=g.point([0,0,0],c.toArray(),light);
      if(i&&j)g.f.push(id,id-slices-1,id-slices-2,id,id-slices-2,id-1)
   }
   const o=inside(kit,g,'wound limb'),v=o.geometry.getAttribute('position');
   o.geometry.boundingSphere=new T.Sphere(new T.Vector3(0,2.3,-3.323),7.11);
   o.geometry.boundingBox=new T.Box3(new T.Vector3(-7,.82,-4.1),new T.Vector3(7,3.93,-2.89));
   v.setUsage(T.DynamicDrawUsage);
   const star=new Press();
   star.sphere(0,0,0,.093,lit(pearl,2.142),light,14);
   star.ring(0,0,0,.138,.009,lit(cold,1.214),light,20,5);
   const sister=inside(kit,star,'sister moon');
   let last=NaN,phase=0,edge=0;
   function frame(s,seen){
      const rise=s.rim*PI/180,delta=3.993*rise;
      o.visible=seen&&delta>.005;sister.visible=seen;
      if(!seen||s.rendered===last)return;
      sister.position.set(X+2.04+.774*s.sat[0],F+2.031+1.633*s.sat[1],Z+3.047);
      last=s.rendered;edge=pedestal+delta;
      phase=(s.azimuth*PI/180-.409)*2.507;
      if(delta<=.005)return;
      const half=sqrt(max(.0,delta*(2*r-delta)));
      for(let i=0;i<=slices;i++){
         const x=half*(2*i/slices-1);
         const cap=delta+sqrt(r*r-x*x)-r;
         for(let j=0;j<=bands+2;j++){
            const b=min(j/bands,1);
            const y=pedestal+cap*b+(j>bands?(j-bands)*.019:.0);
            v.setXYZ(i+j*(slices+1),x+phase,y,-3.669+.234*(1.-b)*cap)
         }
      }
      v.needsUpdate=true
   }
   return {frame,state:()=>({edge,phase,up:o.visible,age:last})}
}
function skyline(g,r){
   // Fine pins in the back plate and milled, slightly offset silhouettes.
   g.box(0,2.147,-4.077,size*2,3.958,.173,0x0b1122,grate);
   for(let j=0;j<267;j++){
      const a=j%7===0;
      g.lamp((r()-.5)*(size*2-.2),1.41+r()*2.297,-3.97,a?.019:.008,a?.02:.009,.016,a?warm:cold,a?1.412:.714)
   }
   for(let i=0;i<48;i++){
      const x=(r()-.5)*19.68,w=.092+r()*.428,y=.21+r()*.594;
      g.box(x,1.1+y*.5,-3.026,w,y,.14,0x18253c,metal);
      g.lamp(x,1.072+y,-2.956,w*.93,.013,.02,cold,.697)
   }
   // The split crown, the open gallery and two ends of a delicate skywalk.
   for(let i=-10;i<=10;i++){
      const a=Math.pow(1-abs(i)/10,1.789),x=.228*i+r()*.064;
      const h=.231+.965*a+r()*.433,z=-2.538+r()*.357;
      const u=.179+r()*.098;
      g.podium(bevel(x,z,u,.39,.056),1.11,h,0x533849,brass,metal);
      for(let j=1;j<=Math.floor(h/.084);j++){
         g.lamp(x,1.132+.077*j,z+.196,u*.63,.018,.021,j%5?warm:cold,r()>.4?1.72:.56)
      }
      g.lamp(x+u*.422,1.11+h*.5,z+.16,.022,h,.062,ivory,.793)
   }
   for(const s of S){
      const u=s*.182,h=s===1?1.511:1.589;
      g.box(u,1.176+h*.5,-1.942,.288,h,.372,0x67402c,metal);
      g.trim([u,1.127,-1.733],[u,1.137+h,-1.733],.031,lit(warm,2.132),light);
      g.trim([u+s*.127,1.177+h,-1.88],[u,1.476+h,-1.88],.035,lit(ivory,1.961),light);
      g.trim([u,1.476+h,-1.88],[u-s*.111,1.192+h,-1.88],.033,brass);
      for(let i=-1;i<=1;i++)g.lamp(u+i*.087,2.219,-1.754,.017,.644,.023,warm,2.125)
   }
   g.ring(0,2.451,-1.932,.476,.021,lit(warm,1.678),light,36,5,'y');
   g.ring(0,2.498,-1.932,.476,.009,lit(pearl,1.11),light,36,4,'y');
   for(let i=0;i<15;i++)g.box(.474*cos(i*tau/15),2.473,-1.932+.474*sin(i*tau/15),.017,.056,.018,brass);
   g.box(0,2.472,-1.396,.197,.051,.394,tin,metal);
   g.lamp(0,2.533,-1.228,.184,.046,.05,cold,1.795)
}
function basin(g,r){
   for(let i=0;i<3;i++){
      const x=4.114+2.267*i,y=2.143+.452*(i%2),z=-2.214-.142*i;
      for(let a of S){
         const end=x+a*.601;
         g.trim([end,1.116,z],[x+a*.079,y+.121,z],.076,bronze);
         g.trim([x+a*.096,y+.062,z],[x+a*.108,y+.591,z],.073,copper);
         g.trim([x,y+.572,z],[x+a*.842,y+.209+a*.185,z],.026,lit(warm,.881),light)
      }
      g.box(x,y+.192,z,.51,.218,.366,0xd36130,metal);
      g.lamp(x,y+.259,z+.197,.401,.062,.044,pearl,1.64);
      g.trim([x+.71,y+.523,z],[x-1.478,y-.133,z],.126,bronze);
      g.trim([x+.71,y+.58,z],[x-1.478,y-.077,z],.034,lit(warm,1.334),light);
      g.trim([x-1.292,y-.082,z],[x-1.292,1.722,z],.018,tin);
      g.box(x-1.292,1.649,z,.266,.202,.301,brass);
      for(let l=0;l<6;l++){
         g.box(x+(l%3-1)*.636,1.202+floor(l/3)*.24,-1.388,.584,.201,.336,l%2?0x804330:slate);
         for(let u of S)g.lamp(x+(l%3-1)*.636+.192*u,1.197+floor(l/3)*.24,-1.214,.034,.142,.051,warm,1.012)
      }
   }
}

function glassFarms(g,v,r){
   for(let j=0;j<3;j++){
      const x=-4.06-j*2.304,k=j%2?1.384:.866,z=-2.34;
      for(let i=0;i<5;i++){
         const p=x-.888+i*.444;
         const arch=a=>[p,1.085+k*sin(a),z+.871*cos(a)];
         for(let n=0;n<9;n++){
            const a=n*PI/9,b=(n+1)*PI/9;
            const A=arch(a),B=arch(b);
            g.trim(A,B,.046,n===3&&i%2?brass:lit(mint,.927),n===3&&i%2?metal:light);
            if(i<4)v.q(A,B,[p+.444,B[1],B[2]],[p+.444,A[1],A[2]],0x57baac,clear)
         }
      }
      for(let n=0;n<4;n++){
         const y=1.125+k*sin(n*PI/4),v=z+.867*cos(n*PI/4);
         g.trim([x-.97,y,v],[x+.97,y,v],.033,lit(cold,1.446),light)
      }
      for(let u=0;u<6;u++){
         const d=x-.811+u*.324;
         g.cylinder(d,1.171,-1.419,.109,.186,brass,metal,7);
         for(let i=-1;i<=1;i++)g.trim([d,1.217,-1.419],[d+i*.081,1.318+r()*.223,-1.34],.049,lit(i?mint:ivory,.774),light)
      }
      g.lamp(x,1.081,-1.271,2.002,.072,.056,mint,1.272)
   }
}
function rail(kit,g){
   const pass=new Press(),stock=new Press();
   g.box(0,.827,-.538,2*size,.127,.469,iron);
   for(let i=-47;i<=47;i++)g.box(i*.217,.902,-.543,.044,.039,.444,copper);
   for(let k of S)g.box(0,.936,-.543+k*.141,size*2,.043,.059,brass);
   for(let s of S){
      pass.box(.709*s,1.117,-.539,.177,.229,.304,ink);
      pass.lamp(.827*s,1.178,-.457,.044,.054,.127,s>0?ivory:warm,1.527);
      pass.box(.64*s,1.275,-.543,.297,.122,.34,brass);
      pass.lamp(.67*s,1.269,-.367,.221,.063,.021,pearl,1.461);
      for(let k of S){
         pass.disk(.586*s,1.023,-.54+k*.127,.064,.057,ink,metal,10);
         pass.disk(.586*s,1.023,-.541+k*.154,.042,.013,tin,metal,10)
      }
   }
   pass.box(0,1.09,-.541,1.283,.096,.274,tin);
   pass.box(0,1.341,-.568,1.531,.063,.353,iron);
   pass.lamp(0,1.359,-.379,1.402,.032,.026,cold,1.548);
   for(let j=0;j<6;j++){
      const x=(j-2.5)*.183;
      pass.box(x-.093,1.221,-.39,.017,.196,.02,copper);
      stock.box(x,1.192,-.507,.146,.136,.188,0x1951ae);
      stock.lamp(x,1.194,-.406,.092,.067,.016,cold,1.017)
   }
   const train=inside(kit,pass,'route clock'),load=inside(kit,stock,'first crop');
   const cabin=new Press();
   for(let j=0;j<6;j++){
      const x=(j-2.5)*.183;
      cabin.box(x,1.187,-.521,.103,.13,.116,0xc55c30);
      cabin.sphere(x,1.272,-.521,.051,lit(0xffc07e,.93),light,8)
   }
   const crew=inside(kit,cabin,'dawn shift');
   return (e,visible)=>{
      const Xrail=(e.z+746)/96*9.248;
      for(let m of [train,load,crew])m.position.x=X-Xrail;
      train.visible=visible;load.visible=visible&&e.load==='produce'&&e.loaded>.47;
      crew.visible=visible&&e.load==='crew'&&e.loaded>.47;
      return Xrail
   }
}
function tidepond(g,r){
   g.box(0,.912,-2.143,2*size,.347,2.414,pond,metal);
   g.box(0,1.131,-3.02,2*size,.049,.086,iron);
   g.lamp(0,1.146,-2.945,2*size,.035,.037,cold,.84);
   for(let i=0;i<284;i++){
      const x=(r()-.5)*(2*size-.684);
      g.lamp(x,1.094+r()*.006,-1.035-r()*1.94,.057+.244*r(),.009,.023,abs(x)<.91?warm:cold,.33+r()*.487)
   }
   for(let i=0;i<48;i++){
      const x=(i-23.5)*.414;
      const n=1+floor(r()*4);
      if(abs(x)<.91)continue;
      for(let j=0;j<n;j++){
         const u=x+.267*(r()-.5),v=-1.301-.133*r(),H=.14+.418*r();
         g.cylinder(u,1.11+H*.5,v,.026,H,0xa36941,metal,6);
         g.sphere(u,1.087+H,v,.092+r()*.098,i%3?0x438775:0xd46b32,metal,7,1.47)
      }
   }
}
function frame(h,q){
   for(let s of S){
      const x=s*(size-.157);
      h.box(x,2.325,-1.928,.251,4.312,4.284,iron,grate);
      h.box(x,2.146,.084,.221,3.435,.306,oak,timber);
      h.lamp(x-s*.146,2.297,-.026,.051,3.187,.146,pearl,1.151);
      h.box(s*6.854,2.233,-3.823,.132,3.22,.249,brass,metal);
      for(let i=0;i<3;i++)h.box(x,.693+1.484*i,.234,.386,.127,.391,brass);
      for(let i=0;i<7;i++)q.disk(x,.793+i*.452,.309,.036,.174,slate,metal,8)
   }
   for(let v of [.63,3.673]){
      h.box(0,v,.024,2*size,.21,.258,oak,timber);
      h.box(0,v,.168,2*size,.076,.173,bronze);
      h.lamp(0,v+.036,.263,2*size,.035,.022,pearl,1.114);
      for(let i=-34;i<=34;i++)q.box(i*.291,v,.267,.076,.145,.028,brass)
   }
   for(let i=-8;i<=8;i++){
      const x=i*1.192;
      q.box(x,3.76,-.19,.086,.24,.444,copper);
      q.lamp(x,3.671,-.384,.051,.026,.082,cold,.816)
   }
}
export function theatre(kit){
   const h=new Press(),v=new Press(),d=new Press(),r=stream(71245);
   skyline(h,r);basin(h,r);glassFarms(h,v,r);tidepond(h,r);frame(h,d);
   const orbit=globe(kit),train=rail(kit,h);
   const fixed=inside(kit,h,'diorama'),detail=inside(kit,d,'rivets'),pane=inside(kit,v,'glass gardens',true);
   let shiftX=0;
   kit.api.weigh.theatre=()=>({x:X,z:Z,shiftX,...orbit.state()});
   kit.changes.push((t,p,camera)=>{
      const d=hypot(p.x-X,p.y-F,p.z-Z)*(camera.userData.lodScale||1);
      const visible=d<82&&p.y<11.612&&p.z<=Z+4.4;
      fixed.visible=visible;detail.visible=visible&&d<31;pane.visible=visible&&d<45;
      orbit.frame(kit.scene.userData.orbit.status(),visible);
      shiftX=train(kit.api.shift.peek(),visible)
   })
}

export function theatreSeat(kit){
   const h=new Press(),X0=X,Z0=Z-4.18;
   h.place(X0,F,Z0,0,()=>{
      for(let k of S){
         const x=k*1.082;
         h.box(x,.237,.0,.148,.484,.607,ink);
         h.box(x,.087,.008,.371,.124,.811,brass);
         h.trim([x,.129,-.119],[x,.926,-.379],.126,bronze);
         h.lamp(x,.23,.309,.059,.161,.031,warm,.981);
         h.trim([x,.428,.156],[x,.699,.201],.059,tin);
         h.box(x,.699,0,.149,.073,.531,brass)
      }
      h.box(0,.394,.0,2.71,.124,.582,iron);
      for(let j=-2;j<=2;j++)h.box(0,.469,j*.124,2.619,.059,.111,oak,timber);
      for(let j=0;j<3;j++)h.box(0,.671+.119*j,-.316-.037*j,2.604,.109,.079,oak,timber);
      h.box(0,.919,-.428,2.298,.086,.033,0x36576e,metal);
      h.lamp(0,.92,-.451,1.227,.019,.024,pearl,.885);
      for(let j=-5;j<=5;j++)h.box(j*.183,.919,-.456,.011,.069,.01,copper)
   });
   kit.solid(X0,Z0,2.72,.869,.377,'Theatre · brass seat');
   kit.pool(X0,Z0,cold,3.413,2.62,.263);
   kit.shadow(X0,Z0,1.913,.824,0,.963);
   kit.add(h,'Paper moon · front row',142);
   const point={x:X0,y:F+1.334,z:Z0+.04,yaw:0,a:PI,b:.088,fov:49,floor:F+.012,
      chair:.516,theatre:true,indoor:true,place:'旧过磅厅 · 铜月剧场',label:'坐看铜月剧场　·　列车和行星与城外同步'};
   kit.api.weigh.seat=point;
   kit.api.weigh.seatAt=p=>abs(p.x-X0)<1.079&&p.z-Z0>.523&&p.z-Z0<2.507?point:null
}
