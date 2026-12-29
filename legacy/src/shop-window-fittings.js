// One local frame per shop. Positive Z faces the passer-by. Everything
// behind the window is drawn inside its original closed footprint.
import {Press,lit,metal,timber,concrete,foliage,grate,light,tin,iron,ivory,copper,ink,brass,either} from './north-engine.js';
import {datum} from './north-plan.js';
const {sin,cos,PI,floor}=Math;
export {maple,ash,terracotta,papaya,ecume,bronze,sable,lobelia,pine,indigo,vermilion,cream,teal,
   clay,tones,mechanism,rim,lightWell,lamp,bench,crate,doorTags,stool,clock,leaflet,herb,shelves,
   rig,joinery,teapot,glassware};

const maple=0xb1764e,ash=0x332a34,terracotta=0xb14f47,papaya=0xf98858,ecume=0x8fded7,
  bronze=0xd48555,sable=0x452834,lobelia=0x445d92,pine=0x204745,indigo=0x313952,
  vermilion=0xc84f38,cream=0xefd3a4,teal=0x398d86,clay=0xbd6547;
const tones=[vermilion,teal,lobelia,bronze,cream,pine];
function mechanism(room,label,x,y,z,build,update){
   const {kit,pt,yaw,id}=room;
   const part=new Press();build(part);
   const mesh=kit.add(part,'Counter · '+id+' · '+label,Infinity,false,{moving:true});
   const [X,Z]=pt(x,z);
   mesh.position.set(X,datum+y,Z);
   mesh.rotation.set(0,yaw,0,'YXZ');
   kit.changes.push((t,p,camera)=>{
      const distance=mesh.position.distanceTo(p)*(camera.userData.lodScale||1);
      mesh.visible=distance<58;
      if(mesh.visible)update(mesh,t,yaw)
   })
}
// Coloured enamel rings have a solid chamfer on the front and a dark
// reverse. Apart from these rings, each machine uses the common metal shader.
function rim(h,x,y,z,r,w,c,k=metal,n=24){
   h.turn(x,y,z,[[r,-.047],[r,.019],[r-w,.042],[r-w,-.017]],c,k,n)
}

function lightWell(h,x,y,z,w,H,c,gain=.56){
   for(let k=0;k<4;k++){
      const d=1-k*.169;
      h.panel(x,y,z+.004*k,w*d,H*d,1,lit(c,gain*(.069+.08*k)),light)
   }
}

function lamp(room,x,H,z,r=.23,c=ivory){
   (room.lights??=[]).push([x,H-.221,z]);
   const {s,d,theme}=room;
   s.box(x,(H+3.59)*.5,z,.028,3.59-H,.028,iron);
   s.cylinder(x,H,z,.081,.193,theme.rail,metal,8);
   s.turn(x,H-.08,z,[[.067,.061],[r,-.109],[r,-.159],[r*.924,-.149],[.073,.032]],theme.paint,metal,12,'y');
   s.cylinder(x,H-.228,z,r*.742,.081,lit(c,1.315),light,10);
   d.cylinder(x,H-.242,z,r*.939,.037,brass,metal,12)
}

function bench(room,x,y,z,w,L=.811,c=maple){
   const {s,d}=room;
   s.box(x,y-.053,z,w,.106,L,c,timber);
   s.box(x,y-.154,z,w-.166,.097,L-.131,ink);
   for(const sign of either){
      const u=x+sign*(w*.5-.204);
      s.box(u,(y+.371)*.5,z,.153,y-.763,L*.713,iron,grate);
      d.box(u,(y+.364)*.5,z+L*.366,.063,y-.912,.031,copper)
   }
   d.box(x,y-.088,z+L*.5,w-.03,.021,.033,bronze)
}

function crate(p,x,y,z,w,d,h,c=teal,label=0){
   p.box(x,y+h*.493,z,w,h*.986,d,c,grate);
   p.box(x,y+h-.037,z,w+.039,.075,d+.028,tin,metal);
   if(label===0)return;
   p.box(x-w*.167,y+h*.468,z+d*.5+.007,w*.394,h*.407,.016,cream,concrete);
   for(const v of either)p.box(x+w*.372*v,y+.5*h,z,.036,h+.021,d+.043,ash,metal)
}

function doorTags(p,x,y,z,w,col){
   p.panel(x,y,z,w,.131,1,cream,concrete);
   p.panel(x-w*.15,y+.024,z+.003,w*.473,.029,1,col);
   p.panel(x-w*.206,y-.001,z+.004,w*.367,.012,1,col)
}

function stool(s,d,x,z,tint){
   s.cylinder(x,.599,z,.268,.068,iron,metal,10);
   s.cylinder(x,.839,z,.062,.458,brass,metal,8);
   s.turn(x,1.112,z,[[.041,-.058],[.201,-.058],[.235,-.026],[.235,.031],[.201,.063],[0,.064]],tint,timber,12,'y');
   d.cylinder(x,1.064,z,.203,.028,copper,metal,10);
   d.ring(x,.791,z,.173,.021,brass,metal,10,4,'y');
   for(let i of either)d.box(x+i*.108,.791,z,.119,.033,.043,copper)
}

function clock(p,x,y,z,r,col){
   p.disk(x,y,z,r,.124,brass,metal,20);
   p.disk(x,y,z+.076,r*.933,.048,ink,metal,20);
   for(let i=0;i<12;i++)p.radial(x,y,z+.114,i*PI/6,r*(i%3?.762:.654),r*.875,.026,.014,lit(col,.84),light);
   // Set the shop samples to the 04:53 departure. These are display
   // pieces, independent of the running track clock.
   const hour=PI/2-(4+53/60)*PI/6,minute=PI/2-53*PI/30;
   for(const [a,L] of [[hour,.559],[minute,.786]])p.radial(x,y,z+.136,a,0,L*r,.036,.018,lit(ivory,1.056),light,.018);
   p.disk(x,y,z+.147,.056,.04,bronze,metal,8)
}

function leaflet(p,x,y,z,r,a,b,c){
   const X=r*sin(a),Z=r*cos(a),W=.241*Z,U=-.241*X;
   const tip=[x+X,y+b,z+Z],base=[x,y,z],s=[x+.535*X,y+.628*b+.227*r,z+.535*Z];
   for(const e of either){
      const v=[s[0]+e*W,s[1]-.093*r,s[2]+e*U];
      p.tri(base,s,v,c,foliage);
      p.tri(s,tip,v,c,foliage)
   }
}

function herb(room,x,y,z,r,theme,flower=false){
   const {s,d,rng}=room;
   const tint=[0x338567,0x82b356,0x52b48e,0x28765a],cap=y+r*1.31;
   s.turn(x,y,z,[[r*.681,0],[r,r*1.183],[r*1.02,r*1.318],[r*.883,r*1.325]],theme,metal,8,'y');
   d.cylinder(x,cap-.056,z,r*1.024,.03,brass,metal,8);
   s.cylinder(x,cap-.046,z,r*.896,.072,ash,concrete,8);
   for(let i=0;i<9;i++){
      const a=i*2.399,top=cap-r*.147;
      const t=tint[floor(rng()*4)];
      leaflet(i<5?s:d,x,top,z,r*(1.01+rng()),a,r*(.38+rng()*2.37),t)
   }
   if(flower){
      for(let j=0;j<3;j++){
         const X=x+sin(j*2.096)*r*.68,Z=z+cos(j*2.096)*r*.68,h=cap+r*(2.21+j*.34);
         d.trim([x,cap,z],[X,h,Z],.012,pine);
         const tint=j%2?lit(papaya,.92):lit(ivory,.832);
         for(let k=0;k<5;k++){
            const a=k*1.257+.184*j,dx=r*.462*cos(a),dy=r*.462*sin(a);
            d.q([X,h,Z],[X+dx*.54+dy*.32,h+dy*.54-dx*.32,Z+r*.17],
               [X+dx,h+dy,Z+r*.117],[X+dx*.54-dy*.32,h+dy*.54+dx*.32,Z+r*.17],tint,light)
         }
         d.disk(X,h,Z+r*.092,r*.172,r*.175,bronze,metal,6)
      }
   }
}

function shelves(room,x,z,len,rows,color,display){
   const {s,d}=room;
   s.box(x,1.794,z-.224,len,2.313,.095,color,timber);
   for(const sign of either)s.box(x+sign*len*.5,1.713,z,.101,2.333,.591,color,timber);
   for(let j=0;j<rows;j++){
      const y=.659+j*2.151/rows;
      s.box(x,y-.056,z,len,.099,.592,maple,timber);
      d.box(x,y-.078,z+.307,len,.028,.036,brass);
      display?.(j,y)
   }
   s.box(x,2.947,z,len,.123,.611,color,timber);
   s.lamp(x,2.884,z+.12,len*.926,.061,.201,ivory,.462)
}

function rig(room){
   const {s,d,theme}=room;
   const {rail,paint,shade,bulb}=theme;
   for(const x of [-4.536,4.536]){
      s.box(x,2.056,-3.308,.189,2.96,.293,rail,metal);
      for(let j=0;j<4;j++){
         d.box(x,.683+j*.808,-3.116,.231,.197,.117,paint,metal)
      }
      s.box(x,3.315,-1.862,.191,.242,3.382,rail,metal);
      d.trim([x,2.655,-3.18],[x,3.213,-2.418],.109,brass)
   }
   s.box(0,3.263,-3.314,9.482,.308,.293,shade,grate);
   s.lamp(.053,3.13,-3.187,8.912,.072,.089,bulb,.783)
}

function joinery(room){
   const {s,d,theme}=room;
   for(let k=-5;k<=5;k++){
      s.box(k*.918,2.071,-3.703,.057,2.952,.071,theme.rail,timber)
   }
   for(const k of [-1,1]){
      d.box(k*4.886,2.091,-1.856,.076,3.034,.137,theme.rail);
      d.box(k*4.886,3.434,-1.967,.098,.161,3.134,theme.paint)
   }
   s.box(0,3.211,-3.589,10.1,.106,.194,theme.body,timber);
   s.box(0,.768,-3.547,10.2,.282,.196,ash,timber)
}

function teapot(p,x,y,z,c){
   p.turn(x,y,z,[[.127,0],[.212,.073],[.239,.188],[.187,.292],[.126,.301],[.088,.346],[.019,.357]],c,metal,16,'y');
   p.cylinder(x,y+.306,z,.139,.033,brass,metal,12);
   p.cylinder(x,y+.361,z,.036,.056,tin,metal,8);
   p.segment([x+.107,y+.117],[x+.346,y+.251],z,.112,.112,c,metal,.078);
   p.segment([x+.334,y+.244],[x+.381,y+.313],z,.085,.079,ivory,metal,.057);
   p.arc(x-.179,y+.177,z,.117,.024,1.318,5.114,brass,metal,9);
   p.cylinder(x,y+.166,z,.239,.019,bronze,metal,16)
}

function glassware(p,x,y,z,r,c,kind=metal){
   p.turn(x,y,z,[[.646*r,0],[r,.786*r],[r,1.169*r],[.843*r,1.169*r],[.566*r,.242*r]],c,kind,9,'y');
   p.cylinder(x,y+.975*r,z,.829*r,.012,copper,metal,9);
   p.cylinder(x,y+.014,z,1.311*r,.029,cream,metal,10)
}
