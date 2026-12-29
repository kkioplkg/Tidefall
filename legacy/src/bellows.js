// West bridge. A single return rope balances two brass-topped receivers.
// The shop faces south-west. Only the stationary steel carries roof landings.
import {Press,lit,metal,light,grate,concrete,storeGlass,slate,ink,brass,copper,iron,tin,silver,ivory} from './north-engine.js';
import {blockMill} from './block-mill.js';
import {datum} from './north-plan.js';
import {bellSurvey} from './canal-survey.js';
import {bellHall,bellMotion,hauler} from './bell-plan.js';
import {sign} from './north-type.js';
const {cos,sin,max,min,hypot,abs,PI}=Math,rev=2*PI;
const sides=[-1,1];
const umber=0x401e27,pigment=0x863c30,vermilion=0xc45e35,coral=0xeb7750,brick=0x5b3540,
  oyster=0xf6d492,cream=0xffecd5,coal=0x152030,
  sea=0x4a8383,valve=0x245059,green=0x76bfab,lead=0x384157,orange=0xff944f;
const {opening,face,back,seat,pitch,mid,r,axle}=hauler;
const local=(m,p,draw)=>m.place(p.x,datum,p.z,p.yaw,()=>draw(m));
const revolved=(m,x,z,prof,color,n=24,kind=metal)=>m.turn(x,0,z,prof,color,kind,n,'y');
const on=(x,y,z,theta,d,h=0)=>[x+d*cos(theta),y+h,z+d*sin(theta)];
function animated(kit,label,p,u,height,v,draw){
 const g=new Press();draw(g);
 const obj=kit.add(g,'Bellows · '+label,Infinity,false,{moving:true});
 const [x,z]=p.point(u,v);
 obj.position.set(x,height+datum,z);obj.rotation.order='YXZ';obj.rotation.y=p.yaw;
 return obj
}
function surveyShell(kit,o,p){
 const {b,screens}=o;
 const {h,q}=o,foot=b.footprint,base=datum+seat-.05;
 kit.polygon(p.base,.485,'building 71');
 for(const s of sides){
    const x=pitch*s;
    kit.polygon([[x-3.821,face-.058],[x+3.821,face-.058],[x+3.821,face+1.127],[x-3.821,face+1.127]].map(a=>p.point(...a)),.369,'pump grille');
 }
 kit.polygon([[-opening,back],[opening,back],[opening,back+.789],[-opening,back+.789]].map(a=>p.point(...a)),.428,'pressure cabinet');
 const oct=blockMill({...o,base,top:datum+b.h,trim:copper,accent:orange});
 for(const level of [p.room,p.lodge]){
   const low=level===p.room?base:datum+p.room.cap;
   oct.tower(level.loop,low,datum+level.cap,level===p.room?brick:lead,
      {step:.141,mark:.779,plate:lead,strip:level===p.room?coral:oyster})
 }
 const room=p.lodge,top=datum+room.cap;
 const [X,Z]=room.loop.reduce(([x,z],[a,c])=>[x+a/8,z+c/8],[0,0]);
 oct.vent(X,top+.13,Z,4.13,3.23,brick);
 oct.lampPost(X+1.1,Z,top+1.286,3.156);
 // The recessed test bay shares its wall line with the walkable footprint.
 const a=p.base;
 for(let i=0;i<a.length;i++){
    const A=a[i],B=a[(i+1)%a.length];
    h.face(A,B,datum-.129,base,i>=5&&i<=9?brick:lead,i>=5&&i<=9?grate:concrete);
    if(i>=5&&i<=9)continue;
    const dx=B[0]-A[0],dz=B[1]-A[1],len=hypot(dx,dz),yaw=Math.atan2(-dz,dx);
    const n=max(1,Math.floor(len/3.326)),w=len/n;
    // Paint the back alleys as well. Oil-stained sills, bars, brick piers.
    for(let j=0;j<n;j++){
       const u=(j+.5)/n;
       h.place(A[0]+u*dx,datum,A[1]+u*dz,yaw+PI,()=>{
          h.box(0,2.06,.057,w*.96,3.982,.136,i%2?umber:pigment,grate);
          h.box(0,3.576,.13,w*.869,1.283,.086,j%3===1?0x926347:0x435573,storeGlass);
          h.box(0,2.918,.169,w*.91,.128,.182,copper);
          h.box(-.486*w,2.785,.105,.172,5.52,.395,iron);
          h.box(0,3.621,.173,.091,1.417,.142,iron);
          if(w>2.2&&j%4===2)h.lamp(0,4.63,.251,w*.492,.087,.111,orange,.951)
       })
    }
 }
 // The roof is a single slab. Its underside spans the public recess.
 h.podium(foot,base-.476,.55,iron,slate,metal,ink);
 h.rim(foot,base-.647,.19,.222,copper);
 h.rim(a,datum+.18,.326,.267,iron,concrete);
 screens(a,datum+.227,base-.51);
 kit.shadow(p.x,p.z,27.55,7.891,-p.yaw,.66);
 for(const s of sides){
    const [x,z]=p.point(s*9.19,face+1.461);
    kit.pool(x,z,s===1?oyster:orange,7.51,6.14,.49)
 }
}
// Rivets in the iron shoes, legs and thrust blocks. Long outside columns
// remain upright. All diagonal members are pin-ended braces.
function headgear(h,q){
 for(const s of sides){
    const u=s*pitch;
    const ox=u+s*4.162,ix=u-s*4.162;
    for(const X of [ox,ix])for(const z of [-1.994,1.994]){
       const cap=X===ox?24.61:29.963;
       h.box(X,(seat+cap)*.5,z,.476,cap-seat,.555,pigment);
       h.box(X,(seat+cap)*.5,z+.222,.676,cap-seat,.119,vermilion);
       h.box(X,seat+.57,z,1.123,1.213,1.014,iron,grate);
       h.box(X,seat+1.082,z,1.287,.154,1.114,copper);
       for(let i=0;i<4;i++){
         const y=seat+1.368+i*(cap-seat-1.69)/4;
         q.box(X,y,z,.651,.179,.69,iron);
         q.box(X,y,z+.312,.37,.37,.071,brass)
       }
       if(z>0)h.lamp(X,11.065,z+.31,.091,7.056,.086,oyster,.833)
    }
    // The two triangular cheeks support a shared axle. Their tips bracket
    // the pulley on its Z axis. No crossbeam is in the swept volume.
    const A=s*(pitch-r);
    for(const j of sides){
       const z=j*1.127;
       const P=[A,axle,z],foot=[ox,24.487,j*1.994];
       h.beam(foot,P,.679,.524,vermilion);
       h.beam([ix,24.487,j*1.994],P,.683,.621,pigment);
       h.beam([ix,27.204,j*1.794],[ix-s*1.451,axle+.165,z],.424,.415,iron);
       h.beam([ix-s*1.451,axle+.165,z],[A,axle+.165,z],.412,.413,copper);
       h.beam([ox+s*.053,24.631,j*1.992],[A,axle+.281,z],.153,.221,brass);
       h.beam([ix,29.879,j*1.994],[A,axle,z],.374,.542,vermilion);
       h.disk(A,axle,z,.751,.49,iron,metal,16);
       h.disk(A,axle,z+j*.238,.501,.202,brass,metal,16);
       h.disk(A,axle,z+j*.349,.253,.232,vermilion,metal,12)
    }
    h.box(ox,24.545,0,.89,.455,4.874,iron);
    h.box(ix,29.886,0,.888,.599,4.817,iron);
    for(const X of [ox,ix]){
       const H=X===ox?24.6:29.91;
       for(let j=0;j<4;j++){
         const lo=seat+(H-seat)*j/4;
         const hi=seat+(H-seat)*(j+1)/4;
         h.beam([X,lo,-1.974],[X,hi,1.974],.192,.226,brick);
         h.beam([X,lo,1.974],[X,hi,-1.974],.192,.226,copper);
         h.box(X,lo,0,.52,.419,4.562,iron)
       }
    }
    h.disk(A,axle,0,.328,2.487,lead,metal,14)
 }
 h.box(0,axle+r,0,(pitch-r)*2,.167,.184,coal,grate);
 h.box(0,axle+r+.053,0,(pitch-r)*2,.061,.121,tin);
 // Short service truss between the inside legs. A worker can reach
 // either axle from the rear boiler room by a separate ladder.
 const x=pitch-4.162;
 for(const j of sides){
    const z=j*2.014;
    for(const y of [26.61,28.46])h.box(0,y,z,x*2+.36,.345,.423,pigment);
    for(let i=0;i<6;i++){
       const a=i*x/3-x;
       h.beam([a,26.69,z],[a+x/6,28.44,z],.171,.277,copper);
       h.beam([a+x/6,28.44,z],[a+x/3,26.69,z],.171,.277,vermilion)
    }
    h.lamp(0,26.426,z*1.036,8.221,.065,.087,oyster,1.121)
 }
 h.box(0,26.599,0,10.243,.157,4.258,iron,grate);
 h.box(0,28.465,0,10.384,.198,4.427,lead,grate)
}

// Sleeve, spring link, cap and copper bands on the moving receiver.
function bell(g,s){
 const body=s<0?pigment:valve,red=s<0?vermilion:sea;
 revolved(g,0,0,[[3.303,-7.213],[3.303,-1],[3.228,-.561],[3.076,-.225],[2.816,.037],[2.262,.28],[1.095,.548],[.616,.58]],body,32);
 g.cylinder(0,.58,0,1.102,.262,copper,metal,20);
 for(const [y,w,H,c] of [[-7.113,3.542,.386,iron],[-6.791,3.384,.163,brass],[-6.165,3.355,.141,copper],[-4.506,3.355,.291,red],[-2.584,3.436,.311,iron],[-1.215,3.46,.43,red],[-.754,3.485,.246,brass],[-.186,3.191,.231,red]]){
    revolved(g,0,0,[[w-.377,y-H*.47],[w,y-H*.47],[w,y+H*.514],[w-.377,y+H*.514]],c,28)
 }
 for(let i=0;i<20;i++){
    const a=i*rev/20;
    const v=(r,h)=>on(0,0,0,a,r,h);
    g.trim(v(3.322,-6.728),v(3.322,-1.074),.079,i%5?red:brass);
    if(i%2===0){
      g.beam(v(3.238,-.411),v(2.467,.253),.106,.177,copper);
      g.beam(v(2.467,.253),v(.841,.63),.091,.143,brass);
      g.disk(...v(3.452,-.716),.083,.147,brass,metal,6)
    }
 }
 // Brilliant edge lies just inside the guard. White is the stroke index.
 for(const [y,c,power] of [[-1.534,oyster,1.275],[-6.478,s<0?coral:green,.853]]){
    revolved(g,0,0,[[3.333,y-.091],[3.333,y+.091]],lit(c,power),32,light)
 }
 g.cylinder(0,.818,0,.654,.412,iron,metal,16);
 for(const j of sides)g.box(j*.316,1.193,0,.154,.771,.411,copper);
 g.disk(0,1.432,0,.234,.878,iron,metal,14);
 g.disk(0,1.432,0,.143,.924,brass,metal,12);
 g.band(0,1.784,0,.229,.396,.26,coal,metal,14)
}
function sheave(g,s){
 const A=s<0?vermilion:sea;
 g.band(0,0,0,r-.423,r+.069,.786,pigment,metal,42);
 for(const j of sides){
    g.band(0,0,j*.369,r-.39,r+.113,.156,copper,metal,42);
    g.band(0,0,j*.457,r-.304,r-.156,.051,lit(oyster,1.024),light,42)
 }
 for(let i=0;i<10;i++){
   const a=rev*i/10,point=(a,r,z=0)=>[r*cos(a),r*sin(a),z];
   g.beam(point(a,.651),point(a+.221,r-.327),.226,.34,A);
   g.beam(point(a+.221,r-.327),point(a+.422,.762),.117,.242,brass);
   g.disk(...point(a+.221,r-.294,.411),.086,.137,iron,metal,7)
 }
 g.disk(0,0,0,.845,.913,lead,metal,18);
 g.band(0,0,0,.771,.949,.876,brass,metal,20);
 g.band(0,0,0,1.488,1.622,.369,A,metal,32);
 g.beam([0,r-.611,.485],[0,r+.051,.485],.248,.043,lit(cream,1.443),light)
}
function fixedBell(h,q,u,s){
   const body=s<0?pigment:valve;
   h.cylinder(u,6.053,0,4.001,1.239,coal,metal,32);
   h.cylinder(u,6.752,0,3.915,.381,body,metal,32);
   h.cylinder(u,7.279,0,3.442,.827,copper,metal,24);
   h.cylinder(u,7.639,0,3.714,.33,iron,metal,24);
   h.cylinder(u,7.928,0,3.521,.28,brass,metal,24);
   h.cylinder(u,12.064,0,3.059,8.543,lead,grate,28);
   for(let i=0;i<6;i++){
      const y=8.781+1.252*i;
      h.cylinder(u,y,0,3.117,.16,iron,metal,24);
      q.cylinder(u,y+.057,0,3.127,.046,silver,metal,24);
      if(i===0)for(let j=0;j<10;j++){
        const z=rev*j/10;
        q.box(...on(u,6.81,0,z,3.974),.194,.313,.233,copper)
      }
   }
   for(let j=0;j<16;j++){
      const a=rev*j/16;
      q.trim(on(u,8.089,0,a,3.089),on(u,16.317,0,a,3.089),.107,iron);
      q.trim(on(u,5.785,0,a,4.019),on(u,6.681,0,a,4.019),.11,copper)
   }
   // The two copper standpipes reach the rear casing below its terrace.
   for(const j of sides){
     const v=u+j*2.851;
     q.pipe([[v,7.21,-.957],[v,7.21,-3.928],[v,7.566,-4.371],[v,10.276,-4.413],[v,10.628,-4.73],[v,10.628,-5.504]],.411,j===-1?pigment:copper,metal,13,8);
     for(const y of [8.076,9.257,10.029])q.cylinder(v,y,-4.41,.487,.201,iron,metal,12)
   }
   // Index bars cross level as the roof of a bell passes the keeper's mark.
   for(const X of [u-4.162,u+4.162]){
      for(let j=-4;j<=4;j++){
        const y=mid+j*.826;
        q.box(X,y,2.341,.414,.103,.078,j?copper:ivory);
        if(j===0)h.lamp(X,y,2.367,.754,.212,.1,cream,1.31)
      }
   }
}
function balances(kit,p,h,q){
 const state=bellMotion();
 const rig=p.axes.map(({s,u},i)=>{
    fixedBell(h,q,u,s);
    const cover=animated(kit,'receiver '+i,p,u,mid,0,g=>bell(g,s));
    const wheel=animated(kit,'sheave '+i,p,s*(pitch-r),axle,0,g=>sheave(g,s));
    const rope=animated(kit,'suspension '+i,p,u,axle,0,g=>{
       g.box(0,-.5,0,.17,1,.178,coal,grate);
       g.box(0,-.5,.067,.059,1,.066,tin);
       const t=s>0?0:PI*.5;
       for(let j=0;j<12;j++){
          const a=t+j*PI/24,b=t+(j+1)*PI/24;
          const pt=a=>[-s*r+r*cos(a),r*sin(a),0];
          h.trim(pt(a).map((v,k)=>v+[u,axle,0][k]),pt(b).map((v,k)=>v+[u,axle,0][k]),.166,coal,grate)
       }
    });
    return {cover,wheel,rope}
 });
 return {state,rig,update(q){
    for(const [i,{cover,wheel,rope}]of rig.entries()){
       const y=i===0?q.left:q.right;
       wheel.rotation.z=-q.turn;
       cover.position.y=y+datum;
       rope.scale.y=axle-y-2.034
    }
 }}
}

// Access from the machine room to the high bearings. The bottom ladder
// lands on the forward lip of the 17 m terrace, clear of the windows.
function gantry(h,q){
 for(const z of [-2.063,2.063]){
   for(let j=-4;j<=4;j++){
      const X=j*1.19;
      h.box(X,29.03,z,.102,1.16,.096,lead);
      q.box(X,29.548,z,.139,.072,.132,brass)
   }
   for(const y of [29.021,29.553])h.box(0,y,z,9.78,.088,.091,copper)
 }
 for(const X of [-4.04,-2.48]){
    q.box(X,22.5,-6.493,.13,12.29,.137,copper);
    q.box(X,18.06,-6.39,.104,1.016,.176,iron);
    h.box(X,28.443,-4.166,.13,.231,4.479,lead);
    q.box(X,29.539,-4.186,.133,.123,4.347,copper);
    for(const z of [-2.13,-4.381,-6.412])q.box(X,28.962,z,.107,1.181,.127,pigment)
 }
 for(let j=0;j<17;j++)q.box(-3.26,18.173+j*.62,-6.473,1.577,.129,.112,tin);
 // Caged manway and a rest landing bolted to the side of the ladder.
 for(let j=0;j<5;j++){
    const y=19.312+j*1.93;
    const arc=a=>[-3.26+.78*cos(a),y,-6.479-.987*sin(a)];
    for(let i=0;i<6;i++)q.trim(arc(i*PI/6),arc((i+1)*PI/6),.094,pigment)
 }
 q.box(-3.26,23.374,-7.474,.088,8.31,.083,copper);
 h.box(-3.26,28.403,-4.146,1.559,.159,4.561,ink,grate);
 h.box(-3.26,17.53,-7.061,2.82,.314,3.992,lead,grate);
 for(const k of sides){
    const X=-3.26+k*1.24;
    h.beam([X,17.519,-5.194],[X,14.673,-8.362],.189,.274,copper);
    h.box(X,18.091,-5.29,.133,1.167,.174,pigment)
 }
 h.box(-3.26,18.635,-5.344,2.567,.135,.164,copper);
 
 for(const s of sides){
   const X=s*3.741;
   h.cylinder(X,19.645,-5.447,.381,14.494,brick,grate,12);
   for(let j=0;j<5;j++)q.cylinder(X,13.913+j*2.858,-5.447,.45,.166,copper,metal,10);
   h.box(X,26.365,-3.82,.404,.463,3.985,iron,grate);
   q.pipe([[X,24.248,-5.431],[X,25.329,-5.457],[X,25.783,-5.022],[X,25.773,-2.729],[X,26.314,-2.191]],.252,vermilion,metal,9,8);
   const stage=3.981*s;
   h.box(stage,13.13,-4.948,1.279,.145,.731,copper);
   q.lamp(stage,12.972,-4.683,.961,.101,.145,oyster,.838)
 }
 // A long upright and the chequered taper mark the transfer joint.
 for(let k=0;k<4;k++){
    const z=-8.98-1.069*k;
    q.box(1.276,17.945,z,2.432,.381,.571,tin,grate);
    q.box(1.276,18.111,z,2.46,.118,.732,copper)
 }
}
// Test bench. Only the upper edge of each telltale is clamped. E changes
// flow. The cloth is integrated along its length, so it cannot stretch.
const plateY=1.941,needleZ=back+.718,needleX=1.492,cordV=back+1.001;
function cloth(kit,p){
 const rows=[{width:.219,len:.912,x:-.551,tint:coral},{width:.245,len:1.248,x:0,tint:cream},{width:.174,len:.744,x:.514,tint:green}];
 const strips=14,clampY=4.093,barV=back+.886;
 const cloth=animated(kit,'three test tapes',p,0,clampY,barV,g=>{
   for(const row of rows){
      row.start=g.v.length/3;
      for(let i=0;i<=strips;i++){
         const z=i/strips,c=i<3?oyster:row.tint;
         const j=g.v.length/3;
         for(const k of [-1,0,1])g.point([row.x+k*row.width*.5,-z*row.len,0],c,i===strips-2?light:metal,.5+.5*k,z);
         if(i>0)for(let q=0;q<2;q++)g.f.push(j-3+q,j-2+q,j+q,j+q,j-2+q,j+1+q)
      }
   }
 });
 const geo=cloth.geometry,att=geo.attributes.position;
 geo.boundingSphere.center.set(0,-.43,.5);geo.boundingSphere.radius=1.934;
 function animate(t,flow,on){
   cloth.visible=on;
   if(!on)return;
   let i=0;
   for(const {start,x,width,len}of rows){
      let X=x,Y=0,Z=0;
      const d=len/strips;
      for(let j=0;j<=strips;j++){
         const f=j/strips,a0=t*(15.5+i*.54)-f*9.98+i*2.68;
         const a=.021+.137*f+.036*f*sin(t*2.11+f*3.29+i*4.846)
            +flow*(1.535-.265*f+f*(.347*sin(a0)+.281*cos(a0*1.61)));
         const side=.035*f*sin(i*4.12+1.67*t)+flow*.195*f*sin(a0*.728);
         const dx=sin(side),dy=-cos(a)*cos(side),dz=sin(a)*cos(side);
         if(j>0){X+=dx*d;Y+=dy*d;Z+=dz*d}
         const twist=f*(.107*sin(2.489*t+i*3.861+f*2.622)+flow*.824*cos(a0*1.051));
         const wy=.5*width*sin(twist);
         for(let k=-1;k<=1;k++){
            const v=k===0&&j===strips?-.067:0;
            att.setXYZ(start+j*3+1+k,X+k*width*.5*cos(twist),Y+k*wy*sin(a)+v*dy,Z+k*wy*cos(a)+v*dz)
         }
      }
      i++
   }
   att.needsUpdate=true
 }
 return {cloth,animate}
}
function gaugeCabinet(h,q){
 const z=back;
 // Four-kilogram face, leather cable and two index arms.
 h.box(0,.424,z+.292,6.729,.825,.568,lead,grate);
 h.box(0,.905,z+.339,6.662,.124,.676,copper);
 for(const s of sides){
    const x=s*needleX;
    h.box(x,2.064,z+.311,2.292,2.237,.282,s===-1?pigment:valve,metal);
    h.disk(x,plateY,z+.41,.824,.317,coal,metal,36);
    h.band(x,plateY,z+.554,.688,.8,.188,brass,metal,40);
    h.disk(x,plateY,z+.589,.704,.101,lit(cream,.712),light,38);
    q.band(x,plateY,z+.65,.669,.688,.019,iron,metal,43);
    q.band(x,plateY,z+.657,.446,.458,.017,copper,metal,39);
    q.arc(x,plateY,z+.659,.481,.024,PI*.124,PI*.586,s===-1?pigment:valve,metal,18);
    for(let i=-14;i<=14;i++){
       const a=i*.156;
       const v=r=>[x+r*sin(a),plateY+r*cos(a),z+.677];
       q.trim(v(i%4?.564:.515),v(.631),i%4?.014:.028,i===0?pigment:coal);
       if(i%4===0)q.disk(...v(.489),.021,.009,coal,metal,7)
    }
    for(let j=-1;j<=1;j++){
       const u=x+j*.248;
       q.disk(u,plateY-.296,z+.652,.071,.031,j===s?vermilion:tin,metal,12);
       q.disk(u,plateY-.296,z+.669,.049,.019,j===s?coral:coal,metal,9)
    }
    for(const k of sides){
       for(const j of sides)q.disk(x+.991*k,2.072+.938*j,z+.478,.057,.089,copper,metal,8);
       h.box(s*3.14+k*.124,2.32,z+.431,.146,4.46,.188,k===1?copper:pigment);
       q.cylinder(s*3.14+k*.124,3.118,z+.431,.146,.188,brass,metal,8);
       q.cylinder(s*3.14+k*.124,1.218,z+.431,.146,.188,iron,metal,8)
    }
    h.box(x,3.111,z+.533,2.164,.179,.629,iron);
    h.lamp(x,3.026,z+.764,1.376,.067,.136,oyster,1.441);
    q.box(x,1.016,z+.483,1.752,.133,.236,brass);
    q.pipe([[x,3.173,z+.519],[x,3.479,z+.547],[s*1.322,3.719,z+.516],[s*.825,3.716,z+.396]],.071,brass,metal,11,7);
    for(let i=0;i<4;i++){
       q.box(x+(.59-i*.398),.553,z+.582,.218,.337,.026,coal,grate);
       for(let k=0;k<3;k++)q.box(x+(.59-i*.398),.462+k*.101,z+.604,.183,.032,.026,tin)
    }
    for(let j=0;j<4;j++){
       const V=back+1.219+j*1.64;
       h.box(s*(opening-.094),1.969,V,.139,3.788,1.414,j%2?brick:lead,grate);
       h.box(s*(opening-.167),2.677,V+.684,.231,4.793,.209,pigment);
       q.box(s*(opening-.254),1.931,V+.684,.186,1.294,.246,iron);
       q.lamp(s*(opening-.352),1.933,V+.684,.076,.951,.138,j%2?oyster:orange,1.244)
    }
    for(let j=0;j<3;j++){
       const X=s*(opening-.491-j*.286);
       h.cylinder(X,4.312,1.257,.117,6.975,j%2?vermilion:copper,metal,10,'z');
       for(let k=0;k<3;k++)q.disk(X,4.312,.141+1.49*k,.162,.078,iron,metal,10)
    }
    h.box(s*2.221,2.921,z+.559,.143,.121,.112,brass)
 }
 h.box(0,3.657,z+.342,1.791,1.41,.335,coal,grate);
 h.box(0,3.678,z+.51,1.688,.638,.078,iron);
 for(let i=-4;i<=4;i++)q.box(i*.18,3.638,z+.546,.102,.673,.088,copper);
 h.box(0,4.111,z+.632,1.988,.134,.624,brass);
 h.lamp(0,4.228,z+.788,1.733,.068,.144,cream,1.268);
 h.box(0,4.292,z+.613,2.072,.073,.602,iron);
 h.disk(0,2.592,cordV-.213,.271,.437,copper,metal,21);
 q.band(0,2.592,cordV+.012,.167,.224,.052,brass,metal,20);
 q.disk(0,2.592,cordV+.051,.102,.053,iron,metal,16);
 h.box(0,1.69,z+.351,.282,1.571,.211,pigment);
 for(const s of sides){
    h.box(s*.225,2.469,cordV-.057,.071,.284,.189,copper);
    h.box(s*.226,2.412,cordV+.064,.089,.089,.068,brass)
 }
}
function bench(kit,p,drive){
 const frame=new Press(),small=new Press();
 local(frame,p,h=>local(small,p,q=>{
   gaugeCabinet(h,q);
   // Burnished inset, hose channels and wear on the inner side of the gate.
   h.box(0,.011,1.207,7.407,.021,7.173,lead,grate);
   for(const s of sides){
      const x=s*2.186;
      h.box(x,.025,1.487,.152,.032,7.347,copper);
      for(let j=0;j<13;j++){
         const v=-1.67+j*.523;
         q.box(x-.276*s,.036,v,.479,.034,.089,iron,grate);
         if(j%4===1)q.box(x-.302*s,.046,v,.249,.026,.046,brass)
      }
      for(let j=0;j<6;j++){
         const v=5.489+.741*j;
         h.profile(s*1.986,.035,v,.066,.031,.652,copper,metal,-s*j*.135)
      }
      for(let j=0;j<4;j++){
         const v=3.962+j*1.369;
         h.profile(s*.303,.041,v,.698,.022,.098,j%2===0?brass:lit(oyster,.984),j%2===0?metal:light,-s*.491)
      }
   }
   h.ring(0,.059,.361,.763,.04,brass,metal,36,6,'y');
   h.ring(0,.052,.361,.61,.017,lit(orange,.891),light,31,5,'y')
 }));
 kit.add(frame,'Bellows · bench',167);
 kit.add(small,'Bellows · calibrated faces',76);
 const needles=sides.map((s,i)=>animated(kit,'index '+i,p,s*needleX,plateY,needleZ,g=>{
    g.trim([0,-.179,0],[0,.572,0],.036,coal);
    g.trim([0,.355,.022],[0,.602,.022],.034,vermilion);
    g.disk(0,-.14,0,.061,.047,ink,metal,10);
    g.disk(0,0,0,.114,.082,iron,metal,16);
    g.disk(0,0,.053,.079,.051,brass,metal,12);
    g.disk(0,0,.08,.04,.044,pigment,metal,8)
 }));
 const knob=animated(kit,'lanyard',p,0,1.653,cordV,g=>{
    g.box(0,.233,0,.119,.149,.11,brass);
    g.band(0,0,0,.143,.214,.078,vermilion,metal,24);
    g.band(0,0,.044,.155,.184,.037,lit(orange,.843),light,24);
    g.box(0,-.179,0,.418,.082,.118,umber);
    for(const s of sides)g.box(s*.212,-.18,0,.072,.086,.141,copper)
 });
 const chain=animated(kit,'test line',p,0,2.517,cordV,g=>{
    g.box(0,-.5,0,.044,1,.042,brass);
    for(let i=0;i<10;i++)g.box(0,-.052-.096*i,0,.067,.03,.057,coal)
 });
 const tapes=cloth(kit,p);
 const {state}=drive;
 const [x,z]=p.point(0,1.97);
 kit.pool(x,z,orange,8.649,12.246,.769);
 const prop={id:'bellows',at:p.point(0,1.806),
    near(player){
       const [u,v]=p.local(player.x,player.z);
       return player.y<datum+3.29&&abs(u)<3.216&&v>back+.464&&v<5.426
    },
    prompt:t=>state.read(t).busy?'看两块表和上方的布带':'拉试风绳　·　双钟泵房',
    state:state.read,use(t,audio){
       const [story,click]=state.pull(t);
       if(click!=null)audio?.touch?.('pressure');
       return [story]
    }};
 kit.api.local.push(prop);
 return {knob,tapes:tapes.cloth,needles,update(t,d,q){
    chain.visible=knob.visible=d<72;
    for(let j=0;j<2;j++){
       needles[j].visible=d<72;
       needles[j].rotation.z=(j===0?1:-1)*q.travel*.574
    }
    chain.scale.y=.614+q.lever*.445;
    knob.position.y=datum+1.653-q.lever*.445;
    tapes.animate(t,q.air,d<72)
 }}
}

function apron(h,q){
 // Plate over the service recess, three ribs per jamb and a cast-in sill.
 for(const s of sides){
    const x=s*opening;
    h.box(x+s*.397,2.472,face-.11,.981,4.816,.543,iron,grate);
    h.box(x+s*.397,4.113,face+.11,1.193,.32,.311,copper);
    h.box(x+s*.397,.424,face+.153,1.243,.733,.519,copper);
    for(let i=-1;i<=1;i++)q.box(x+s*.397+i*.233,2.363,face+.167,.107,3.173,.138,vermilion);
    h.lamp(x+s*.39,2.364,face+.271,.099,2.217,.075,oyster,1.767);
    // At eye level the foundation follows the curved drum above it.
    const X=pitch*s;
    h.box(X,2.604,face+.016,7.586,4.658,.577,pigment,grate);
    h.box(X,2.405,face+.357,7.451,3.489,.134,coal,metal);
    for(let j=-3;j<=3;j++){
       h.box(X+j,2.594,face+.453,.884,2.823,.101,j%4?lead:brick,grate);
       q.box(X+j,2.574,face+.543,.427,2.573,.293,(s<0?pigment:valve),grate);
       q.box(X+j,3.358,face+.725,.461,.18,.17,brass);
       q.box(X+j,1.592,face+.704,.465,.226,.2,iron);
       for(let i=0;i<4;i++)q.box(X+j,1.94+i*.317,face+.683,.748,.062,.081,tin);
       q.lamp(X+j,3.697,face+.73,.33,.084,.091,s>0?green:orange,j===-s?1.667:.745)
    }
    for(const yy of [.842,3.967]){
       h.box(X,yy,face+.876,7.076,.358,.48,copper);
       h.lamp(X,yy-.182,face+.908,6.829,.059,.115,oyster,.736)
    }
    h.box(X,4.782,face+.169,8.519,.494,.821,iron,grate);
    for(const i of [-1,1])h.box(X+i*3.631,2.583,face+.61,.338,3.558,.477,lead,grate);
    const v=face-.046;
    h.beam([s*3.773,2.586,v],[s*2.126,4.686,v],.407,.661,copper);
    h.beam([s*3.812,2.753,v+.4],[s*2.175,4.852,v+.4],.111,.072,brass);
    h.box(s*2.134,.026,2,.102,.049,8.43,copper);
    if(s>0)for(let j=0;j<3;j++){
       const z=.176+j*2.166;
       h.box(0,4.989,z,7.557,.337,.273,brick);
       h.lamp(0,4.801,z,3.677,.099,.266,cream,1.317)
    }
 }
 sign(h,'bellows',0,5.275,face+.773,6.547,0,1.394,coal,copper);
 h.box(0,2.461,back+.023,7.494,4.997,.154,iron,grate);
 h.box(0,2.461,back+.121,5.537,4.374,.144,valve,metal)
}
export function bellWorks(kit,o){
 const p=bellHall(o.b);
 surveyShell(kit,o,p);
 let drive;
 local(o.h,p,h=>local(o.q,p,q=>{
    headgear(h,q);gantry(h,q);
    drive=balances(kit,p,h,q);
    apron(h,q)
 }));
 const {state,rig}=drive;
 const bay=bench(kit,p,drive);
 kit.api.bellows={plan:p,inlay:bellSurvey(o.b),rig,read:state.read,bay};
 kit.changes.push((t,camera,view)=>{
    const q=state.read(t);
    drive.update(q);
    const d=hypot(camera.x-p.x,camera.z-p.z,camera.y-datum)*(view.userData.lodScale||1);
    bay.update(t,d,q)
 })
}
