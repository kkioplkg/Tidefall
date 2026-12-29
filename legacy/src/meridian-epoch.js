import {atelier,Casting,pi,tau,S,ink,night,bole,oak,rosewood,bronze,brass,gilt,steel,pewter,jade,opal,snow,ivory,carmine,metal,enamel,moon,velvet,wood,satin} from './meridian-brass.js';
import {escapement,carillon,hitTimes,chimeOrder,ease,screw} from './meridian-escapement.js';
import {workshop} from './meridian-workshop.js';

const Y=2.48,Z=-7.17;
function plate(h,id,x,y,z,w){
 const d=w*.21875;
 h.box(x,y,z-.027,w+.052,d+.044,.057,bronze);
 h.label(id,x,y,z+.005,w,d,1.36);
}
function casework(a){
 const h=new Casting();
 h.box(0,2.336,-8.404,7.58,4.593,1.186,rosewood,wood);
 h.box(0,2.368,-7.778,7.445,4.531,.097,ink,velvet);
 h.box(0,.214,-7.516,7.949,.391,2.679,night,enamel);
 h.box(0,.126,-7.46,7.945,.035,2.66,bronze);
 h.box(0,.379,-7.461,7.985,.079,2.691,brass);
 h.box(0,.429,-7.491,7.871,.046,2.593,rosewood,wood);
 h.box(0,.322,-6.163,7.922,.019,.046,gilt,10.83);
 for(let s of S){
   // Walnut reveals, projecting brass capitals, narrow ivory sight strips.
   for(const [u,z,w] of [[1.714,-7.224,.135],[3.661,-7.113,.248],[3.861,-7.332,.121]]){
     const x=u*s;
     h.box(x,2.358,z,w,4.033,.91,bole,wood);
     h.box(x,2.353,z+.468,w*.73,3.753,.052,bronze);
     h.box(x,2.354,z+.502,w*.31,3.697,.037,night,enamel);
     h.box(x,2.341,z+.529,.011,3.597,.031,u>3.8?gilt:snow,u===1.714?10.74:10.386);
     for(const y of [.531,4.19]){
       h.box(x,y,z,w+.072,.203,1.091,brass);
       h.box(x,y,z+.016,w+.093,.125,1.143,rosewood,wood);
       h.box(x,y,z+.602,w+.041,.027,.034,gilt);
     }
   }
   const x=s*2.683;
   h.box(x,2.307,-7.612,1.778,3.664,.195,night,enamel);
   for(let u of S){
     h.box(x+u*.786,2.203,-7.456,.037,3.44,.057,bronze);
     h.box(x+u*.801,2.204,-7.41,.009,3.37,.046,gilt,10.667);
   }
   h.box(x,3.978,-7.054,1.789,.356,.943,rosewood,wood);
   h.box(x,3.78,-7.023,1.754,.049,.949,bronze);
   h.lamp(6,0,()=>h.box(x,3.757,-6.761,1.618,.023,.095,snow,11.863));
   for(let t of S){
     h.lamp(7,t+s,()=>h.box(x+.819*t,2.101,-7.363,.018,3.12,.052,opal,11.925));
   }
   plate(h,s<0?4:5,x,3.971,-6.57,1.236);
   // Incised radial motifs extend the dial into its corner spandrels.
   for(let j=0;j<=9;j++){
     const u=1.62-j*.097,v=1.574-Math.sqrt(Math.max(.001,1.619**2-u**2));
     if(v<.08)continue;
     h.box(s*u,4.057-v*.5,-7.554,.027,v,.16,bronze);
     h.box(s*u,4.057-v*.5,-7.459,.009,v,.079,brass);
   }
   for(let j=0;j<7;j++){
     const d=.521+.249*Math.sin(j*.281);
     h.box(s*(1.183+j*.079),.441+d*.5,-7.369,.034,d,.412,bronze);
   }
 }
 h.box(0,4.252,-7.045,7.83,.211,1.55,bole,wood);
 h.box(0,4.151,-7.091,7.787,.041,1.43,bronze);
 h.box(0,4.112,-6.92,3.293,.039,1.023,night);
 for(let j=0;j<4;j++)h.box(0,4.086,-6.461-j*.218,3.319,.013,.029,bronze);
 for(let s of S)h.lamp(7,2.148*s,()=>h.box(s*.96,4.083,-6.689,.921,.024,.061,snow,11.863));
 h.box(0,4.345,-7.082,7.842,.05,1.621,bronze);
 h.box(0,4.393,-7.122,7.968,.091,1.713,oak,wood);
 for(let j=-13;j<=13;j++){
   const x=j*.285;
   h.box(x,4.25,-6.236,.038,.144,.073,bronze);
   if(j%3===0)h.box(x,4.25,-6.194,.017,.071,.015,snow,10.719);
 }
 // A knee-height railing holds the engraved plate and protects the moving scene.
 for(let u of [-3.768,-1.579,1.579,3.768]){
   h.cylinder(u,.606,-6.227,.026,.348,bronze);
   h.sphere(u,.792,-6.227,.049,brass,metal,12);
 }
 h.rail([-3.779,.734,-6.227],[3.779,.734,-6.227],.023,brass,metal,10);
 plate(h,3,0,.617,-6.159,1.557);
 a.batch(h,'EPOCH · The cabinet',73,.32);
}
function planetarium(a){
 const h=new Casting(),small=new Casting();
 const hour=a.pivot(0,Y),minute=a.pivot(0,Y),seconds=a.pivot(0,Y);
 const satellite=a.pivot(0,Y),ringed=a.pivot(0,Y),stars=a.pivot(0,Y),tide=a.pivot(0,Y);
 h.disk(0,Y,Z-.339,1.657,.69,ink,enamel,92);
 h.disk(0,Y,Z+.013,1.628,.04,0x173459,enamel,92);
 h.disk(0,Y,Z+.039,1.482,.018,0x121e36,enamel,92);
 h.disk(0,Y,Z+.055,1.106,.015,0x102948,enamel,82);
 h.band(0,Y,Z+.07,1.517,1.621,.126,bronze,metal,112);
 for(const [r,b,c] of [[1.61,.026,brass],[1.54,.018,gilt],[1.095,.012,brass],[.653,.009,brass],[.456,.005,bronze]]){
   h.ring(0,Y,Z+.126,r,b,c,metal,r>1?112:62);
 }
 h.ring(0,Y,Z+.14,1.579,.007,snow,11.187,112);
 h.label(0,0,Y,Z+.095,3.186,3.186,1.96);
 h.lamp(5,0,()=>h.ring(0,Y,Z+.084,1.046,.005,opal,11.77,96));
 for(let j=0;j<60;j++){
   const angle=pi*.5-tau*j/60;
   if(j%5===0){
     h.radial(0,Y,Z+.151,angle,1.352,1.498,.039,.027,brass,metal,.079);
     h.radial(0,Y,Z+.165,angle,1.37,1.487,.017,.009,snow,11.69,.048);
     screw(small,1.578*Math.cos(angle),Y+1.578*Math.sin(angle),Z+.151,.019,angle*.81);
   }
   h.lamp(2,j/60,()=>h.radial(0,Y,Z+.173,angle+.051,1.469,1.504,.019,.015,j%5===0?snow:opal,11.847));
 }
 small.part(stars.id,()=>{
   for(let j=0;j<106;j++){
     const u=.183+.849*Math.sqrt((j*.7497)%1),v=39.298*j;
     const x=u*Math.cos(v),y=Y+u*Math.sin(v);
     small.disk(x,y,Z+.078,j%9?.0048:.0095,.004,j%4?opal:snow,j%9?10.704:11.812,6);
     if(j%9===0)small.box(x,y,Z+.082,.003,.051,.003,snow,10.803);
   }
 });
 // Offset orbital tracks with counterweights; their radii differ from the
 // engraved chapter ring so that the numerals stay legible at every phase.
 h.ring(0,Y,Z+.155,.918,.006,gilt,metal,88);
 h.part(satellite.id,()=>{
   h.box(.459,Y,Z+.183,.921,.019,.022,bronze);
   h.radial(0,Y,Z+.184,pi,.132,.427,.037,.035,gilt,metal,.014);
   h.disk(-.425,Y,Z+.184,.054,.045,bronze);
   const x=.918;
   h.ring(x,Y,Z+.219,.141,.009,brass,metal,38);
   h.sphere(x,Y,Z+.235,.118,0xa8d6ef,moon,30);
   h.lamp(5,0,()=>h.arc(x,Y,Z+.23,.124,.006,1.73,4.56,opal,12.71,21));
   for(let j=0;j<6;j++)h.radial(x,Y,Z+.221,j*tau/6,.137,.161,.008,.012,brass);
 });
 h.part(ringed.id,()=>{
   const x=.653;
   h.box(.32,Y,Z+.184,.649,.014,.023,brass);
   h.sphere(x,Y,Z+.234,.076,0xc75c33,moon,26);
   h.lamp(5,0,()=>h.segment([x-.147,Y-.043],[x+.147,Y+.043],Z+.31,.012,.011,gilt,11.742));
 });
 h.part(tide.id,()=>{
   h.radial(0,Y,Z+.331,-pi*.5,.107,.461,.023,.017,bronze,metal,.039);
   h.radial(0,Y,Z+.331,-pi*.5,.459,.552,.068,.018,gilt,metal,.005);
   h.lamp(5,1,()=>h.radial(0,Y,Z+.346,-pi*.5,.441,.53,.029,.011,opal,12.32,.006));
 });
 const hand=(axis,length,z,width,col,light)=>{
   h.part(axis.id,()=>{
     h.radial(0,Y,z,pi*.5,-.17,.61*length,.042,.025,col,metal,width);
     h.radial(0,Y,z,pi*.5,.608*length,length,width,.024,col,metal,.008);
     h.radial(0,Y,z+.017,pi*.5,.182,.611*length,.013,.011,light,11.637,width*.546);
     h.radial(0,Y,z+.016,pi*.5,.609*length,length*.943,width*.546,.011,light,11.644,.006);
     h.disk(0,Y-.152,z,.045,.021,col);
   });
 };
 hand(hour,.941,Z+.381,.129,brass,snow);
 hand(minute,1.324,Z+.427,.087,gilt,opal);
 h.part(seconds.id,()=>{
   h.box(0,Y+.563,Z+.469,.013,1.757,.014,0xff6640,11.692);
   h.disk(0,Y-.296,Z+.476,.058,.024,carmine,enamel,18);
   h.ring(0,Y-.296,Z+.496,.053,.007,gilt,metal,15);
   h.radial(0,Y,Z+.471,pi*.5,1.354,1.472,.038,.015,0xff9451,11.829,.002);
 });
 h.disk(0,Y,Z+.306,.079,.352,steel);
 h.disk(0,Y,Z+.489,.115,.026,bronze,metal,26);
 h.ring(0,Y,Z+.513,.105,.011,gilt,metal,32);
 h.sphere(0,Y,Z+.522,.081,0xffac50,moon,24,1,.711);
 h.lamp(5,1,()=>h.ring(0,Y,Z+.518,.08,.008,snow,12.41,30));
 a.batch(h,'EPOCH · Moon, Saturn and chapter ring');
 a.batch(small,'EPOCH · Dial engraving',23);
 return (t,age)=>{
   const time=17580+t; // 04:53, shared with the central terminal clock and harbour dial
   const turn=ease((age-.287)/10.498);
   hour(-tau*(time%43200)/43200);
   minute(-tau*(time%3600)/3600);
   seconds(-tau*(time%60)/60);
   satellite(-.416-t*.023-tau*turn);
   ringed(pi+.405+t*.035+tau*2*turn);
   tide(.886*Math.sin(.084*t-.418+turn*tau));
   stars(-.005*t-tau*turn);
 };
}
function tidalModel(a){
 const h=new Casting();
 const tide=a.pivot(0,0),city=a.pivot(0,0),launch=a.pivot(0,0);
 // Miniature skyline in front of the dial. Each tower is a brass casting
 // with luminous apertures and a separate spire and setback crown.
 h.box(0,.557,-6.73,3.316,.206,.782,pewter);
 h.box(0,.681,-6.737,3.36,.094,.731,bronze);
 for(let j=-13;j<=13;j++){
   const x=j*.119,ys=.068+.273*(.5+.5*Math.sin(j*3.941+.93))**2;
   const d=-6.761-(j%3)*.049;
   if(Math.abs(j+4)<=1||Math.abs(j-4)<=1)continue;
   h.box(x,.712+ys*.5,d,.102,ys,.138,j%2?night:jade,enamel);
   h.box(x-.035,.719+ys*.5,d+.084,.013,ys,.013,brass);
   for(let k=1;k<=ys/.041;k++)if((j+k)%4!==0)h.lamp(4,k*.061,()=>h.box(x+.01,.704+k*.041,d+.077,.048,.011,.01,k%2?opal:snow,11.319));
 }
 h.part(city.id,()=>{
   for(let s of S){
     const x=s*.475,y=.747,d=-6.668,u=s<0?.67:.541,c=s<0?gilt:opal;
     h.box(x,y+u*.34,d,.173,u*.699,.159,s<0?bronze:steel);
     h.box(x,y+u*.719,d,.091,u*.294,.099,s<0?brass:jade);
     h.box(x,y+u*.944,d,.036,u*.232,.066,bronze);
     for(let k=-2;k<=2;k++){
       const f=.92-Math.abs(k)*.132;
       h.lamp(4,.512-.126*Math.abs(k),()=>h.box(x+k*.039,y+u*f*.5,d+.094,.009,u*f,.022,c,11.417));
     }
     for(let j=0;j<11;j++){
       const r=.019+j*.045;
       h.box(x,y+r*u*1.32,d+.107,.171,.003,.01,bronze);
     }
     for(let sign of S){
       h.box(x+.114*sign,y+u*.234,d,.053,u*.568,.111,pewter);
       h.segment([x+.137*sign,y+u*.497],[x+.033*sign,y+u*.711],d,.027,.117,brass);
     }
     h.lamp(8,0,()=>{
       h.sphere(x,y+u*1.054,d,.029,c,13.03,14);
       h.box(x,y+u*.882,d+.041,.009,.289,.01,c,12.17);
     });
   }
 });
 h.part(tide.id,()=>{
   for(let j=0;j<4;j++){
     const z=-6.574+j*.039,y=.802-j*.021;
     for(let k=0;k<37;k++){
       const l=k*.088-1.63,f=x=>y+.012*Math.sin(12*x+j*.89);
       h.lamp(1,l*3-j,()=>h.segment([l,f(l)],[l+.088,f(l+.088)],z,.01,.013,j%2?opal:0x378aff,11.12));
     }
   }
 });
 // The brass ferry traverses one full circuit of its concealed chain
 // during the chime. The side plate conceals the return beneath the water.
 h.part(launch.id,()=>{
   h.radial(0,.823,-6.427,pi*.5,-.016,.013,.127,.042,gilt,metal,.196);
   h.rail([.047,.849,-6.431],[.047,.909,-6.431],.004,brass);
   h.sphere(.047,.91,-6.431,.008,0xff4033,12.71,8);
   h.box(0,.849,-6.432,.107,.026,.043,night);
   h.lamp(5,0,()=>h.box(.005,.854,-6.404,.083,.007,.007,snow,12.14));
 });
 a.batch(h,'EPOCH · Meridian rising',30);
 return (t,age,strength)=>{
   const dy=.011*Math.sin(t*.852)+.062*strength;
   const wake=t*.196+tau*ease((age-.231)/10.876);
   tide(0,0,dy);
   launch(0,1.451*Math.sin(wake),dy-.27*Math.max(0,-Math.cos(wake)));
   city(0,0,.176*ease((age-5.8)/3.992)*(1-ease((age-10.8)/1.161)));
 };
}

export function epoch(scene,block,map){
 const a=atelier(scene,map);
 const solid=(l,r,b,f)=>block(-208-r,-208-l,-411.5-f,-411.5-b);
 workshop(a,solid);
 casework(a);
 const dial=planetarium(a),left=escapement(a),right=carillon(a),river=tidalModel(a);
 a.seal();
 let began=-Infinity;
 const duration=12;
 const running=t=>t>=began&&t<began+duration;
 // Use the actual strike times. The sixth and seventh intervals are longer.
 // The little city in the window goes down first, the crown stays lit.
 function skyline(t,wave) {
   const age=t-began;
   if(scene.userData.film||age<0||age>=19)return wave.set(0,0,0,0);
   let steps=0,attack=0;
   for(let j=0;j<hitTimes.length;j++){
     const d=age-hitTimes[j];
     if(d<0)break;
     steps+=ease(d/(j<6?1.16:1.46));
     attack+=ease(d/.16)*Math.exp(-d*1.62)
   }
   const gain=ease((age-.4)/.66)*(1-ease((age-13.15)/5.85));
   const final=ease((age-hitTimes[7])/.65)*(1-ease((age-10.9)/3.61));
   return wave.set(-8+steps*43,gain,attack*gain,final)
 }
 const people=[
   {x:-201.43,y:4.635,z:-405.51,yaw:pi,style:3,chair:.474},
   {x:-213.43,y:4.635,z:-408.45,yaw:0,style:6}
 ];
 scene.userData.epoch={
   near:p=>p.x>=-211.65&&p.x<=-204.35&&p.z>=-410.7&&p.z<=-405.2&&p.y>=4.45&&p.y<=8.32,
   start:t=>{if(Number.isFinite(t)&&!running(t))began=t},
   reset:()=>{began=-Infinity},running,hitTimes,chimeOrder,duration,people,skyline,
   age:t=>t-began
 };
 return (t,camera)=>{
   const age=scene.userData.film?scene.userData.montage?.age??-20:running(t)?t-began:-20;
   if(!a.visible(camera,age))return;
   const glow=ease(age/.61)*(1-ease((age-11.139)/.86));
   const gold=ease((age-6.1)/4.08)*(1-ease((age-11.22)/.76));
   left(t);right(age);river(t,age,glow);dial(t,age);
   const b=a.notes;
   a.eventLight.set(glow,age,gold,Math.max(b.x,b.y,b.z,b.w));
 };
}

