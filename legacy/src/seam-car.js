import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

import {shiftLedger,slot,rowPitch,consignment,produce,crew,half,seconds,rideZ} from './line-twelve.js';
import {bush} from './north-sunfold.js';
const Y=platformTop,indigo=0x323e76,veil=0x7577be,lavender=0xc6bfff,red=0xff4c39;
const bone=0xbcab9d,canvas=0xa45134,china=0x87b8bf,mint=0x9eebbb,teal=0x256763;
const ease=q=>(q=min(1,max(0,q)),q*q*(3-2*q));
const moving=(kit,form,title,parent,glass=false)=>kit.add(form,'Twelve · '+title,Infinity,glass,{parent,moving:true});
// Exterior car and cabin are the same scene. The bench pivots on its
// inboard trunnions. Six people or six carts replace one another.
function vehicle(kit,shift){
 const parent=new T.Group();parent.name='Transit · Twelve / returning service';
 parent.position.set(lineX,Y,0);parent.userData.animated=true;kit.group.add(parent);
 const h=new Press(),d=new Press(),g=new Press(),b=new Press(),panel=new Press(),panes=new Press(),leafDoors=[],doors=[];
 const hw=1.893,r=9.342;
 const marker=new Press();
 // Double-ended fleet. The steady pinlights sit between the rain channels,
 // with a separate pair of head and tail lamps that changes at each stop.
 for(const a of either){
    for(const u of either){
       marker.lamp(u*.755,.521,a*(r+.104),.391,.149,.054,a>0?pearl:red,2.446);
       marker.lamp(u*.774,3.257,a*8.392,.576,.122,.827,a>0?blue:red,a>0?2.201:1.341)
    }
 }
 const running=moving(kit,marker,'reversible roof lamps',parent);
 const car=bevel(0,0,hw*2,r*2,.813,.94);
 h.podium(car,-.273,.283,slate,0x4c4b58,timber);
 h.podium(car,2.877,.183,indigo,tin);
 h.podium(car,3.053,.111,bone,china);
 h.rim(car,2.845,.268,.084,indigo);
 h.rim(car,-.087,.139,.118,iron);
 h.rim(car,2.757,.066,.102,lit(lavender,1.293),light);
 h.box(0,3.214,0,1.154,.113,16.172,indigo);
 for(const a of either){
    h.lamp(a*1.678,3.211,0,.123,.074,16.494,lavender,1.092);
    for(let k=0;k<4;k++){
       const z=a*(1.917+1.595*k);
       h.trim([-.341,3.283,z-a*.408],[.0,3.283,z],.122,lit(pearl,.753),light);
       h.trim([.0,3.283,z],[.341,3.283,z-a*.408],.122,lit(pearl,.753),light)
    }
 }
 h.lamp(0,3.261,0,.648,.103,1.718,lavender,1.239);
 for(let a of either){
   h.box(a*1.558,-.379,0,.296,.311,16.909,iron);
   h.lamp(a*1.729,-.326,0,.053,.081,16.87,blue,2.116);
   for(let u of [-6.312,-2.118,2.118,6.312]){
      h.box(a*1.159,3.284,u,.765,.29,3.216,slate,grate);
      d.box(a*1.159,3.456,u,.568,.095,2.148,iron,grate);
      for(let j=-3;j<=3;j++)d.box(a*1.159,3.527,u+j*.281,.553,.049,.066,silver);
      h.box(a*.667,2.706,u,.276,.242,3.777,brass);
      h.lamp(a*.667,2.577,u,.185,.051,3.701,ivory,1.441);
      d.box(a*1.322,2.637,u,.382,.174,3.882,steel,grate)
   }
   for(let n of [-1,1]){
      h.box(a*.894,-.552,n*5.629,.636,.666,3.462,iron);
      for(let j of either){
        h.cylinder(a*.976,-.494,n*5.629+j*1.093,.453,.227,ink,grate,14,'x');
        h.cylinder(a*1.133,-.494,n*5.629+j*1.093,.29,.113,brass,metal,12,'x')
      }
   }
   // Dibond nose, inset windscreens, running lights and a rubber fender.
   for(let j=0;j<8;j++){
     const A=car[j],B=car[(j+1)%8];
     if(abs(A[1])<8.407||abs(B[1])<8.407||A[1]*B[1]<0||A[1]*a<0)continue;
     const t=[[.032,.812,indigo],[.812,.966,ivory],[2.43,2.89,slate]];
     for(const [lo,hi,c] of t)h.face(A,B,lo,hi,c,metal);
     h.strip(A,B,.796,.058,.092,lit(warm,1.32),light);
     g.face(A,B,.961,2.43,0x6291a7,clear);
     h.box(A[0],1.733,A[1],.126,1.67,.134,brass)
   }
   sign(h,'tram',0,2.164,a*(r+.026),1.635,a<0?PI:0,1.982,ink,silver);
   h.box(0,.078,a*(r+.096),2.313,.216,.264,ink,grate);
   for(let j of either){
     h.box(j*.749,.514,a*r,.572,.29,.165,slate);
     h.box(j*.749,.521,a*(r+.095),.433,.199,.039,ink)
   }
   h.box(0,1.122,a*(r-.744),2.749,.121,.742,iron);
   h.box(0,2.157,a*(r-1.008),2.791,.119,.092,bone);
   for(let j of either)h.box(1.27*j,1.4,a*(r-1.012),.082,2.69,.084,brass)
 }
 function wall(side,l,r,n){
    const x=side*hw,mid=(l+r)/2,len=r-l;
    h.box(x,.467,mid,.13,.928,len,bone);
    h.box(x,2.617,mid,.142,.432,len,indigo);
    h.box(x,.318,mid,.173,.407,len,indigo);
    h.lamp(x+side*.083,.754,mid,.044,.052,len,lavender,1.391);
    for(let j=0;j<n;j++){
       const f=l+len*j/n,t=l+len*(j+1)/n;
       g.face([x,f],[x,t],.925,2.416,0x314555,clear);
       h.box(x,1.711,f,.154,1.657,.123,brass);
       d.box(x-side*.123,1.004,(t+f)/2,.159,.091,t-f,iron);
       d.box(x-side*.211,2.383,(t+f)/2,.067,.068,t-f,brass)
    }
    h.box(x,1.71,r,.156,1.661,.117,brass)
 }
 wall(-1,-8.576,8.565,9);
 wall(1,-8.59,-7.964,1);
 wall(1,-1.156,.645,1);
 wall(1,2.907,8.568,3);
 for(let s of either){
    const Z=rideZ+s*.58,h=new Press(),v=new Press();
    h.box(0,.347,0,.143,.694,1.156,indigo);
    h.box(0,2.286,0,.143,.536,1.156,indigo);
    v.face([0,-.533],[0,.533],.641,2.082,0x7399b4,clear);
    for(let j of either)h.box(0,1.274,j*.541,.138,2.542,.087,tin);
    h.lamp(.083,1.21,-s*.486,.047,2.383,.046,pearl,1.011);
    for(let q=0;q<3;q++)d.box(1.034+q*.218,.033,rideZ,.071,.046,2.133,s?ivory:copper);
    for(let [o,glass]of [[h,false],[v,true]]){
       const m=moving(kit,o,'vestibule door',parent,glass);m.position.set(1.986,0,Z);doors.push({s,Z,m})
    }
    const x=hw-.344;
    hPillar(d,x,s<0?.413:3.227,s);
 }
 h.box(hw,2.723,rideZ,.141,.391,2.276,indigo);
 h.box(hw,2.564,-4.56,.143,.732,6.94,indigo);
 h.lamp(hw+.079,2.624,-4.578,.036,.076,6.318,mint,1.657);
 for(let j=0;j<6;j++){
   const z=slot(j),q=j%2;
   panel.box(0,.286,z,.116,.572,rowPitch-.017,indigo);
   panel.box(0,2.132,z,.121,.206,rowPitch-.017,iron);
   panel.lamp(.079,.434,z,.043,.052,.854,q?ivory:blue,1.316);
   for(const s of either)panel.box(0,1.31,z+s*.529,.123,1.742,.041,tin);
   panes.face([0,z-.508],[0,z+.508],.527,2.097,0x387ca4,clear);
   // Pivot is x=0 at the hinge line. Rest height is 0.44 m.
   b.box(.335,-.026,z,.625,.138,.809,q?teal:canvas,timber);
   b.box(.582,-.081,z,.132,.179,.823,q?teal:canvas);
   b.box(.344,-.119,z,.532,.099,.858,silver);
   for(const a of either){
     b.box(.362,-.106,z+a*.392,.659,.088,.083,brass);
     h.box(-1.693,.673,z+a*.432,.125,.512,.075,tin)
   }
   h.box(-1.684,.777,z,.155,.691,.817,q?teal:canvas,timber);
   d.box(-1.602,1.01,z,.074,.083,.655,q?china:brass);
   d.box(-1.721,1.145,z,.089,.11,.746,brass);
   d.box(-.793,.018,z,.134,.018,.92,tin);
   d.box(-.85,.025,z,.042,.024,.35,ivory)
 }
 // Storage bay opposite a large standing window, on the open part of the car.
 for(let j=0;j<3;j++){
   const z=4.145+1.31*j;
   h.box(1.492,.33,z,.682,.642,1.25,iron);
   h.box(1.453,.702,z,.694,.092,1.22,bone);
   h.box(1.69,1.517,z,.234,1.624,1.238,slate,grate);
   d.lamp(1.514,1.72,z,.033,.117,.974,lavender,1.134)
 }
 for(let j=-7;j<=7;j++){
    for(let a of either)d.box(a*.543,.015,1.069*j,.067,.018,.776,brass)
 }
 h.box(-1.434,2.316,3.633,.05,.062,8.623,brass);
 for(let j=0;j<6;j++){
    const z=7.414-1.474*j;
    d.box(-1.434,2.134,z,.036,.317,.078,copper);
    d.band(-1.434,1.928,z,.111,.139,.048,brass,metal,10)
 }
 d.box(-1.75,.73,2.839,.081,.12,8.835,brass);
 h.box(.172,2.433,7.737,2.24,.658,.177,ink);
 sign(h,'night',.172,2.408,7.604,2.113,PI,1.331);
 moving(kit,h,'Marea 412',parent);moving(kit,g,'structural glass',parent,true);
 const near=moving(kit,d,'cabin fixtures',parent),seat=moving(kit,b,'six folding seats',parent);
 seat.position.set(-1.636,.405,0);
 for(let [m,glass]of [[panel,false],[panes,true]]){
    const obj=moving(kit,m,'loading screens',parent,glass);
    obj.position.set(1.893,.002,0);leafDoors.push(obj)
 }
 const line=slot(2)+.551;
 const signs=['vacant','seats','crates','full'].map(id=>{
    const h=new Press();
    sign(h,id,hw+.108,2.387,line,2.716,PI/2,1.46,slate,silver);
    sign(h,id,-hw-.083,2.317,line,2.676,-PI/2,1.69,slate,silver);
    // Readable from the aisle, even when facing away from the lake.
    sign(h,id,.061,2.167,-8.111,2.184,0,1.33,ink,tin);
    return moving(kit,h,id,parent)
 });
 return {parent,seat,doors,signs,run(q,p,first,signed){
   running.rotation.y=q.north?0:PI;
   parent.position.z=q.z;near.visible=hypot(p.x-lineX,p.z-q.z,p.y-Y)<87;
   for(const {m,s,Z}of doors)m.position.z=Z+q.door*s*1.17;
   for(const obj of leafDoors){
      obj.scale.y=max(.037,1-.961*q.door);obj.position.y=2.192*(1-obj.scale.y)+.002
   }
   // Close the fold before unloading a cart. Clear the hinges before loading.
   const down=q.load===crew?(q.north?ease((q.u-.2)/1.33):1-ease((q.u-7.42)/1.02)):0;
   seat.rotation.z=PI*.5*(1-down);
   const label=q.load&&(q.north||q.u<6.781)?q.load===crew?1:2:signed?3:0;
   for(let i=0;i<4;i++)signs[i].visible=label===i
 }}
}
function hPillar(d,x,z,s){
 d.box(x,1.432,z,.064,2.736,.065,brass);
 d.box(x+.113,.974,z,.304,.468,.149,iron);
 d.lamp(x-.06,1.041,z,.039,.171,.084,blue,1.285);
 d.lamp(x-.052,.915,z,.049,.032,.085,ivory,1.111)
}
const warm=0xffbb79,steel=0x3c5063;

export function bin(h,x,z,y,seed,cart=true){
 // A sealed, ventilated blue produce basket. Every beam and plant
 // travels with its own bogie, including on the turnaround.
 const lapis=0x254ab1,blue=0x3d88f3;
 const rng=stream(stamp(1336,seed,99));
 if(cart){
    for(let a of either)for(let s of either)h.disk(x+a*.31,y+.113,z+s*.316,.097,.086,ink,grate,10);
    h.box(x,y+.218,z,.958,.101,.866,silver);y+=.232
 }
 h.box(x,y+.104,z,.921,.203,.841,lapis);
 h.box(x,y+.33,z,.862,.373,.776,0x193447,grate);
 for(let a of either){
   h.box(x+a*.426,y+.37,z,.081,.614,.839,lapis);
   h.box(x,y+.393,z+a*.405,.933,.71,.052,lapis);
   for(let i=0;i<6;i++){
     h.box(x+a*.473,y+.432,z+(i-2.5)*.131,.026,.334,.059,ink,grate);
     h.box(x+(i-2.5)*.148,y+.382,z+a*.433,.066,.274,.026,ink,grate)
   }
 }
 h.box(x,y+.661,z,.988,.087,.927,blue);
 h.box(x,y+.71,z,.817,.049,.717,0x39453c);
 for(let i=0;i<4;i++)bush(h,x+(i%2-.5)*.389,y+.735,z+((i>>1)-.5)*.357,.267+rng()*.109,~~(rng()*8214),5,false);
 for(let a of either){
   h.box(x+a*.494,y+.496,z,.031,.192,.254,ivory);
   h.lamp(x+a*.504,y+.726,z,.029,.066,.788,mint,.982);
   h.box(x+a*.516,y+.487,z,.029,.044,.142,indigo)
 }
}
function seats(kit){
 const h=new Press(),d=new Press(),heat=new Press();
 for(let [i,Z]of terminals.entries()){
   const post=platformX+2.739;
   kit.solid(post-.692,Z-7.724,2.597,13.059,.334,'Seam · reserved loading track');
   for(let k=0;k<6;k++){
     const z=slot(k)+Z;
     h.box(post,.224+Y,z,.375,.437,.649,slate);
     h.box(post-.111,Y+.41,z,.613,.085,.838,canvas,timber);
     h.box(post+.189,Y+.778,z,.125,.786,.832,teal,timber);
     h.box(post+.116,Y+1.151,z,.063,.062,.831,brass);
     d.box(post+.116,Y+.931,z,.066,.183,.238,ivory);
     for(let s of either)d.box(post-.062,Y+.287,z+.351*s,.661,.046,.058,tin)
   }
   for(let a of either){
      const x=platformX+.929+a*.327;
      h.box(x,Y+.019,Z-7.93,.089,.051,13.471,slate,grate);
      d.box(x,Y+.052,Z-7.93,.021,.023,13.371,brass)
   }
   for(let k=0;k<6;k++)for(let s of either){
      const z=slot(k)+Z+s*.432;
      d.box(platformX-.474,Y+.024,z,4.964,.023,.034,gold);
      if(s>0)d.lamp(platformX-2.677,Y+.039,z-.446,.139,.041,.71,ivory,1.127)
   }
   // Two pairs of foot marks and an actual chevron point west to the vestibule.
   for(let j=0;j<4;j++){
     const x=platformX-2.881+.484*j,z=Z+rideZ;
     for(let a of either){
       h.trim([x,Y+.023,z],[x+.323,Y+.023,z+.345*a],.047,lit(mint,1.116),light);
       d.box(x+.173,Y+.023,z+.912*a,.336,.026,.116,brass)
     }
   }
   for(let a of either){
     const q=platformX-3.294,z=Z+rideZ+a*1.044;
     h.box(q,Y+.682,z,.159,1.354,.183,iron);
     h.lamp(q,Y+1.291,z,.19,.084,.222,ivory,1.23)
   }
   for(let a of [-1,1]){
     const x=platformX+2.811,z=Z-5.611+a*3.116;
     h.box(x,Y+1.5,z,.107,2.814,.134,copper);
     h.box(x-.175,Y+2.243,z,.384,.123,.551,ink);
     d.lamp(x-.178,Y+2.174,z,.369,.046,.507,pearl,1.145)
   }
   if(i){
     h.box(post-.157,Y+.921,Z-9.356,.658,1.86,.681,iron,grate);
     for(let k=0;k<12;k++){
        heat.lamp(post-.494,Y+.726+k*.072,Z-9.356,.061,.044,.611,orange,1.512);
        h.box(post-.489,Y+.575+k*.079,Z-9.356,.064,.018,.636,brass)
     }
     h.box(post-.157,Y+1.868,Z-9.356,.736,.085,.798,silver);
     for(let k=0;k<6;k++){
       const x=post-.158+(k%2-.5)*.265,z=Z-9.356+((k>>1)-1)*.237;
       h.cylinder(x,Y+2.032,z,.077,.235,bone,metal,10);d.cylinder(x,Y+2.16,z,.085,.034,brass,metal,10)
     }
   }
 }
 kit.add(h,'Waiting room · fold-down seats and loading rail',196);kit.add(d,'Waiting room · trim',74);
 return moving(kit,heat,'heat exchanger',kit.group)
}
const gold=0xd5ad65;
export function railService(kit){
 const shift=shiftLedger({getItem:key=>localStorage.getItem(key),setItem:(key,s)=>localStorage.setItem(key,s)});
 const car=vehicle(kit,shift),heater=seats(kit);
 const carts=Array.from({length:6},(_,i)=>{
   const h=new Press();bin(h,0,0,0,7*i);
   return moving(kit,h,'blue crate '+(1+i),kit.group)
 });
 kit.api.shift=shift;
 kit.api.rail={car,carts,heater};
 kit.changes.push((t,p)=>{
    const q=shift.peek(),first=shift.priority;
    car.run(q,p,first,shift.names);
    heater.visible=first===produce&&q.time<seconds+7.291;
    for(let i=0;i<6;i++){
      const c=consignment(q,first,produce,i);
      carts[i].position.set(c.x,c.y,c.z);carts[i].userData.site=c.where
    }
    kit.uniforms.priority.value=first===crew?1:first===produce?2:0;
    kit.uniforms.report.value=shift.names?1:0
 })
}
