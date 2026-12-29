// A waiting shed folded from alternating copper and green metal fins.
// The porch faces the garden. The last bench faces the outer dial.
import {datum as Y,bevel} from './north-plan.js';
import {Press,lit,metal,light,grate,timber,concrete,ink,ivory,brass,tin,copper,iron,either} from './north-engine.js';
import {sign} from './north-type.js';
import {wardFrame,bower as site,bowerUnits as cuts,ribs} from './parallax-plan.js';
const {sin,cos,PI,abs,hypot}=Math;
const sea=0x16343d,roof=0x406e6e,stone=0x566372,cream=0xdfc69f,
      rust=0xb9643e,mint=0x91e7d3,wood=0x95533a,bamboo=0xac704c,honey=0xffc682;
const hot=lit(honey,1.059),cool=lit(mint,1.228);
function seam(kit,h,q){
 const x=61.473,z=-608.122,a=-2.174,s=wardFrame(x,z,a);
 h.place(x,Y,z,a,()=>{
   const w=3.936;
   for(const k of either){
      const X=k*1.642;
      h.box(X,.183,0,.639,.366,.665,iron,grate);
      h.box(X,.389,0,.646,.087,.692,brass);
      h.box(X,1.443,0,.236,2.145,.377,sea);
      h.box(X,1.532,.18,.119,2.143,.061,copper);
      h.lamp(X,1.456,.206,.041,1.789,.042,honey,1.349);
      h.beam([X,1.314,0],[k*.76,2.453,0],.167,.215,copper);
      const [u,v]=s.at(X,0);
      kit.solid(u,v,.591,.587,.344,'Parallax · milepost')
   }
   h.box(0,2.346,0,w+.24,.227,.436,sea);
   h.box(0,3.689,0,w+.396,.164,.727,iron);
   h.lamp(0,3.615,.26,w+.172,.044,.209,honey,.912);
   sign(h,'gauge09',0,3.047,.213,w,0,1.16,ink,brass);
   sign(h,'gauge09',0,3.047,-.213,w,PI,1.089,ink,brass);
   const loop=bevel(0,0,3.16,.515,.141);
   h.podium(loop,-.045,.322,sea,stone,grate);
   // A rotor-shaped upper transom, visible above the first bridge lamp.
   for(let j=0;j<4;j++){
      const r=.396+j*.137;
      h.ring(0,3.706,0,r,.039,j===1?cool:j===3?hot:brass,j===1||j===3?light:metal,36,4,'z')
   }
 });
 kit.polygon(bevel(0,0,3.836,.634,.143).map(p=>s.at(...p)),.394,'Parallax · foot of sign');
 q.place(x,Y,z,a,()=>{
    for(let n=-3;n<=3;n++)q.box(n*.317,.173,.259,.139,.141,.046,copper);
    for(let j=-4;j<=4;j++){
      const v=PI*.5+j*.294;
      q.trim([.633*cos(v),3.702+.633*sin(v),.074],[.93*cos(v),3.702+.93*sin(v),.074],.035,j%2?brass:hot,j%2?metal:light)
    }
 });
 kit.shadow(x,z,4.69,1.818,-a,.67);
 kit.pool(x-.631,z-.831,honey,5.778,4.849,.713)
}
function shelter(h,q,kit){
   const around=bevel(-.177,1.133,18.919,5.061,1.159,.686);
   h.podium(around,-.036,.064,sea,sea,concrete);
   h.rim(around,.034,.033,.049,brass);
   for(let i=0;i<46;i++){
      const u=-8.599+i*.371;
      q.box(u,.041,1.081,.36,.023,4.774,i%4?0x6f5042:0x815949,timber)
   }
   for(let v of [-1.232,2.575,3.351]){
      q.box(-.288,.049,v,17.468,.028,.055,copper);
      for(let j=0;j<4;j++)q.lamp(-7.86+j*4.713,.056,v,1.096,.026,.074,mint,.914)
   }
   for(let i=0;i<cuts.length;i++){
      const u=cuts[i];
      if(i%2===1){
        const [x,z]=site.at(u,-.648),T=ribs(i,1,0)[1];
        kit.solid(x,z,.49,.618,.415,'Parallax · pin of roof');
        h.box(u,T*.49,-.639,.296,T,.406,sea);
        h.box(u,.308,-.634,.493,.558,.583,iron,grate);
        h.box(u,.613,-.634,.522,.092,.61,brass);
        q.lamp(u,T*.49,-.416,.067,T-.716,.058,honey,1.183);
        const B=[u,2.185,-.636],A=[u,2.297,-.674];
        for(const s of either){
           h.beam(s>0?A:B,ribs(i,s,s>0?.518:.903,-.179),.182,.223,copper);
           if(i+s>=0&&i+s<cuts.length)h.beam(B,ribs(i+s,1,0,-.128),.141,.169,stone)
        }
        kit.pool(x-1.031,z+.511,honey,5.589,4.791,.997)
      }
      if(i>0){
         h.beam(ribs(i-1,1,0,-.193),ribs(i,1,0,-.193),.224,.173,iron);
         q.beam(ribs(i-1,1,0,-.306),ribs(i,1,0,-.306),.144,.068,hot,light);
      }
      for(const s of either){
         const p=(j,t,d)=>ribs(j,s,t,d);
         h.beam(p(i,0,-.064),p(i,1,-.064),.211,.179,copper);
         h.beam(p(i,0,-.193),p(i,1,-.193),.113,.085,cream);
         if(!i)continue;
         // Short battens follow the changing pitch of the eaves. The
         // underside uses warm slats. No crossed diagonals through them.
         const left=i-1;
         for(let k=0;k<(s>0?7:2);k++){
            const n=s>0?7:2,a=k/n,b=(k+1)/n;
            h.q(p(left,a,0),p(i,a,0),p(i,b,0),p(left,b,0),i%2?roof:sea,metal);
            h.q(p(left,b,-.119),p(i,b,-.119),p(i,a,-.119),p(left,a,-.119),k%3?wood:bamboo,timber);
            q.beam(p(left,a,-.121),p(i,a,-.121),.04,.054,ink);
            if(k===n-2&&s>0)q.beam(p(left,a,-.177),p(i,a,-.177),.112,.068,hot,light)
         }
         h.beam(p(left,1,-.058),p(i,1,-.058),.237,.189,copper);
         h.beam(p(left,1.007,.024),p(i,1.007,.024),.084,.069,s>0?hot:cool,light);
         h.beam(p(left,1.009,-.186),p(i,1.009,-.186),.088,.062,cream);
      }
   }
   for(const i of [1,5,7]){
      const u=cuts[i],L=i===7?9.432:i===5?7.861:6.335;
      h.cylinder(u,(3.211+L)*.5,-.643,.097,L-3.211,sea,metal,10);
      h.cylinder(u,L-.739,-.643,.064,1.439,hot,light,9);
      h.cylinder(u,L-.016,-.643,.144,.17,brass,metal,9);
      for(let j=0;j<3;j++)q.cylinder(u,L-1.51-.111*j,-.643,.139,.065,j%2?brass:cool,j%2?metal:light,9);
      const anchor=ribs(i,1,.713,.017);
      h.trim([u,L-.331,-.641],anchor,.038,tin);
      q.beam(ribs(i,1,.003,.031),anchor,.096,.079,brass)
   }
   for(let i of [1,3,5]){
      const n=cuts[i+2]-cuts[i],u=(cuts[i]+cuts[i+2])/2;
      h.box(u,.513,-.707,n-.15,.751,.162,sea,grate);
      h.box(u,.924,-.706,n-.243,.101,.241,copper);
      q.lamp(u,.749,-.816,n-.539,.046,.067,mint,1.284);
   }
}
function seat(kit,h,q,u,v,a,idx){
   const [x,z]=site.at(u,v);
   const row=wardFrame(x,z,a),guest=idx===0;
   const [X,Z]=row.at(guest?.66:0,.047);
   const label=['坐看第一道水','坐在檐下看旧港的灯','坐下看早船信号表'][idx];
   const bench={x:X,z:Z,a:a+PI+[-.227,.128,-.179][idx],yaw:a,y:Y+1.334,b:[.07,.163,.427][idx],chair:.492,
     fov:idx===2?61:62,floor:Y+.055,place:'合环庭 · 望潮棚',yard:true,label};
   const pillars=[1,3,5,7].map(i=>site.at(cuts[i],-.639));
   // Keep a rotating shoulder camera on this side of a post or patron.
   // In a very narrow gap the seated first-person view stays available.
   if(guest)pillars.push(row.at(-.57,.05));
   bench.lens=(dx,dz)=>{
       let t=1;
       const d=dx*dx+dz*dz;
       for(const [u,v] of pillars){
          const h=(u-X)*dx+(v-Z)*dz,k=(u-X)*dz-(v-Z)*dx;
          const r=.441*.441*d-k*k;
          if(h>0&&r>0)t=Math.min(t,(h-Math.sqrt(r))/d)
       }
       return t
   };
   kit.api.parallax.benches.push(bench);
   if(guest)kit.api.parallax.neighbour=row;
   kit.polygon(bevel(0,0,3.121,.793,.113).map(p=>row.at(...p)),.331,'Parallax · settle');
   h.place(x,Y,z,a,()=>{
      for(const s of either){
         h.box(s*1.243,.263,.021,.148,.428,.639,iron,grate);
         h.beam([s*1.238,.165,-.145],[s*1.238,1.053,-.463],.111,.118,copper);
         h.box(s*1.393,.594,-.024,.076,.238,.533,brass);
         h.box(s*1.393,.746,-.005,.128,.077,.667,wood,timber)
      }
      h.box(0,.384,.027,2.923,.132,.574,sea);
      for(let j=-1;j<=1;j++){
         h.box(0,.498,j*.217+.016,3.144,.097,.198,j?wood:bamboo,timber);
         h.box(0,.816+j*.156,-.347-j*.051,3.123,.136,.089,j?bamboo:wood,timber);
      }
      h.lamp(0,.407,.327,2.294,.04,.052,honey,.871)
   });
   q.place(x,Y,z,a,()=>{
      for(const s of either)for(let j=-1;j<=1;j++)q.cylinder(s*1.235,.543,j*.217+.018,.027,.018,copper,metal,8)
   });
   kit.shadow(x,z,2.732,1.269,-a,.836);
   kit.pool(x,z,honey,3.445,2.463,.538)
}
export function porch(kit,h,q){
   seam(kit,h,q);
   h.place(site.x,Y,site.z,site.a,()=>q.place(site.x,Y,site.z,site.a,()=>shelter(h,q,kit)));
   const seats=kit.api.parallax.benches=[];
   seat(kit,h,q,-4.771,.246,site.a,0);
   seat(kit,h,q,.944,.249,site.a-.017,1);
   seat(kit,h,q,6.784,1.428,.018,2);
   kit.api.parallax.seatAt=p=>{
       if(p.x<80||p.x>94||p.z< -610||p.z> -586)return;
       for(const seat of seats){
          const {x,z,yaw}=seat,dx=p.x-x,dz=p.z-z;
          const u=dx*cos(yaw)-dz*sin(yaw),v=dx*sin(yaw)+dz*cos(yaw);
          if(v>.425&&v<2.219&&abs(u)<(seat===seats[0]?.621:1.148))return seat
       }
   }
}

// The passenger is appended after the rest of the seated cast. Neither
// the reading nor the conversation writes to the residents' notebook.
export function waitForDawn(kit){
   const {neighbour:b,gauge}=kit.api.parallax;
   const [x,z]=b.at(-.57,.05),yaw=b.a+.088;
   const line=()=>gauge.cleared?
     '信号拨到青色了。第一班船会靠岸，我弟能赶上热的。你要不要分一个？':
     '包子快凉了。我弟坐的那班船要等东堤报平安。沿着铜线走到头，有一双空靴印，站上去就能试尺。';
   kit.api.seated.push({
      name:'Suna',role:'带了两份早饭的姐姐',style:6,x,z,y:Y+.048,yaw,chair:.497,
      table:true,private:false,within:p=>hypot(p.x-x,p.z-z)<2.519,voice:line,
      sample(t){
         const check=.5+.5*sin(t*.739+.351),look=s=>s*s*(3-2*s);
         this.lookYaw=(gauge.cleared?.708:.217)*look(check)+.113*sin(t*.507);
         this.lookPitch=.248*cos(.886*t+.17)+.056;
         this.act=check<.2?'wrist':check<.55?'idle':'watch';
         return this
      }
   });
   const h=new Press();
   h.place(b.x,Y,b.z,b.a,()=>{
     for(let i=0;i<2;i++){
        const y=.619+i*.141;
        h.cylinder(-1.109,y,.092,.182,.139,bamboo,metal,14);
        h.cylinder(-1.109,y+.054,.092,.185,.031,cream,metal,14);
        h.cylinder(-1.109,y+.019,.092,.184,.011,wood,metal,14)
     }
     h.cylinder(-1.109,.844,.092,.192,.052,sea,metal,14);
     h.cylinder(-1.109,.877,.092,.061,.037,brass,metal,10);
     h.pipe([[-1.109,.591,-.096],[-1.109,.958,-.093],[-1.109,.958,.281],[-1.109,.591,.281]],.015,rust,metal,6);
     h.box(-1.176,.78,.284,.093,.109,.021,cream,concrete);
     h.box(-1.177,.801,.301,.066,.012,.014,ink);
     h.box(-1.184,.774,.301,.054,.009,.014,copper)
   });
   kit.add(h,'Parallax · breakfast for two',72)
}
