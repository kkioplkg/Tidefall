// Small positive-displacement oilers below each sheave. The crank runs off the
// shaft, not a second animation clock. Rod length is fixed all the way around.
import {Press,lit,metal,light,grate,ink,iron,slate,silver,tin,brass,copper,ivory,either,tau} from './north-engine.js';
import {arcDeck} from './north-plan.js';
const {sin,cos,sqrt,hypot,PI}=Math;
const Y=arcDeck.y,Z=-607.955,H=Y+1.705,bronze=0xa96136,oxide=0x904032,
     green=0x24585c,lacquer=0x193846,amber=0xffa046,ice=0x82e2ee;
const crank=.223,len=1.194;
function bench(h,d,x,s){
 const hue=s>0?amber:ice,paint=s>0?oxide:green;
 // Vibration isolators, removable pump cover and a sideways return channel.
 h.box(x,Y+.22,Z+.167,3.146,.392,.678,iron);
 h.box(x,Y+.784,Z+.154,2.949,1.073,.646,paint,grate);
 h.box(x,Y+1.156,Z+.163,3.162,.161,.854,slate);
 h.box(x,Y+1.252,Z+.136,3.217,.058,.882,brass);
 h.box(x,Y+1.384,Z+.477,3.329,1.843,.292,lacquer);
 h.box(x,Y+2.283,Z+.416,3.349,.113,.429,iron);
 for(let k=-1;k<=1;k++){
    const l=x+k*.922;
    h.box(l,Y+.754,Z-.201,.841,.667,.087,ink);
    for(let j=0;j<7;j++)d.box(l,Y+.531+j*.073,Z-.253,.732,.034,.061,paint)
 }
 for(let j=0;j<=10;j++){
    h.box(x+(j-5)*.312,Y+1.75,Z+.294,.083,.962,.087,paint);
    d.disk(x+(j-5)*.281,Y+1.176,Z-.277,.021,.026,tin,metal,6)
 }
 // Supply and return lines disappear behind the already supported sign.
 for(const a of either){
    const u=x+a*1.443,p=.226;
    h.cylinder(u,Y+1.667,Z+p,.099,1.075,copper,metal,16);
    for(let i=0;i<3;i++)d.cylinder(u,Y+1.499+i*.204,Z+p,.124,.074,brass,metal,12);
    h.pipe([[u,Y+2.113,Z+p],[u,Y+2.354,Z+p+.181],[u-a*.211,Y+2.469,Z+.841],[x+a*.794,Y+3.171,Z+1.3],[x+a*.697,Y+4.248,Z+1.597]],.057,brass,metal,12,9);
    h.box(u,Y+1.237,Z-.074,.338,.163,.334,paint);
    d.disk(u,Y+1.243,Z-.251,.05,.031,brass,metal,8)
 }
 // Insulated return pipes from a side tank. Leave a negative space under the cables.
 for(let j=0;j<2;j++){
    const p=x+s*(2.237+j*.462);
    h.cylinder(p,Y+.834,Z+.022,.152,1.428,paint,metal,16);
    for(const k of [.173,1.207,1.412])h.cylinder(p,Y+k,Z+.022,.182,.113,brass,metal,16);
    d.cylinder(p,Y+1.622,Z+.022,.136,.183,copper,metal,16);
    for(let k=0;k<4;k++)
       d.cylinder(p,Y+1.591+.06*k,Z+.022,.169,.028,ivory,metal,14);
    h.pipe([[p,Y+1.697,Z+.022],[p,Y+1.912+j*.24,Z+.037],[x+s*2.002,Y+1.95+j*.24,Z+.101],[x+s*1.786,Y+2.083+j*.17,Z+.293]],.046,tin,metal,8,8);
    h.lamp(p,Y+.926,Z-.133,.042,.42,.033,hue,1.135)
 }
 const u=x+s*.808;
 h.disk(u,H,Z+.087,.492,.427,iron,metal,36);
 h.band(u,H,Z-.127,.392,.507,.072,copper,metal,44);
 h.band(u,H,Z-.177,.411,.455,.073,paint,metal,44);
 h.band(u,H,Z-.187,.49,.52,.037,brass,metal,44);
 for(let i=0;i<16;i++){
    const a=tau*i/16;
    d.disk(u+.482*cos(a),H+.482*sin(a),Z-.19,.018,.034,tin,metal,6)
 }
 // The piston shaft enters an annular packing gland; the face has its own stroke scale.
 const f=x-s*1.176;
 h.box(f,H,Z+.112,.583,.749,.189,iron);
 h.box(f,H,Z-.069,.529,.416,.327,paint);
 h.turn(f,H,Z-.354,[[.054,-.246],[.164,-.246],[.164,.247],[.054,.247],[.054,-.246]],paint,metal,20,'x');
 for(const a of either)h.turn(f+a*.222,H,Z-.354,[[.046,-.05],[.207,-.05],[.209,.05],[.046,.05],[.046,-.05]],brass,metal,20,'x');
 for(let j=0;j<7;j++)d.box(f+(j-3)*.048,H,Z-.514,.024,.286,.042,copper);
 h.box(x-s*.359,H+.227,Z-.132,.87,.174,.202,ink);
 for(let i=-5;i<=5;i++)d.box(x-s*.359+.07*i,H+.214,Z-.249,.016,i%5?.063:.132,.024,lit(i===0?hue:ivory,.814),light);
 h.lamp(x-s*.372,H+.346,Z-.129,.923,.038,.063,hue,1.319)
}
function machine(kit,x,s){
 const wheel=new Press(),rod=new Press(),slug=new Press();
 const n=s>0?7:5;
 wheel.band(0,0,0,.301,.383,.112,bronze,metal,48);
 wheel.band(0,0,-.055,.348,.375,.042,brass,metal,48);
 wheel.band(0,0,.022,.263,.317,.118,s>0?oxide:green,metal,44);
 wheel.disk(0,0,.025,.109,.227,tin,metal,18);
 wheel.disk(0,0,-.076,.075,.072,copper,metal,6);
 for(let j=0;j<n;j++){
    const a=tau*j/n,r=j?.034:.068;
    wheel.trim([0,0,-.017],[.332*cos(a),.332*sin(a),-.017],r,brass);
    wheel.disk(.31*cos(a),.31*sin(a),-.061,.021,.027,tin,metal,7)
 }
 wheel.disk(crank,0,-.106,.054,.18,iron,metal,14);
 wheel.disk(crank,0,-.226,.039,.051,brass,metal,8);
 rod.box(len*.5,0,0,len,.094,.055,s>0?oxide:green);
 rod.box(len*.5,0,-.032,len-.207,.039,.021,silver);
 for(const a of [0,len]){
    rod.band(a,0,0,.048,.084,.087,copper,metal,14);
    rod.band(a,0,-.048,.045,.065,.026,brass,metal,14)
 }
 slug.cylinder(-s*.424,0,0,.041,.881,silver,metal,14,'x');
 slug.disk(0,0,-.033,.048,.169,iron,metal,12);
 slug.disk(0,0,-.129,.036,.04,brass,metal,6);
 const views=[wheel,rod,slug].map((k,i)=>kit.add(k,'Lubricator / '+(s>0?'crown':'take-up')+' / '+['crank','link','gland'][i],Infinity,false,{moving:true}));
 const [disc,bar,shaft]=views;
 const centre=x+s*.808;
 disc.position.set(centre,H,Z-.192);
 function set(a,p,scale){
    const on=hypot(p.x-x,p.y-H,p.z-Z)*scale<84;
    for(const m of views)m.visible=on;
    if(!on)return;
    const theta=a+(s>0?.379:2.311);
    disc.rotation.z=theta;
    const dy=crank*sin(theta),dx=-s*sqrt(len*len-dy*dy);
    const end=centre+crank*cos(theta);
    bar.position.set(end,H+dy,Z-.354);bar.rotation.z=Math.atan2(-dy,dx);
    shaft.position.set(end+dx,H,Z-.354)
 }
 return {views,set,centre,s}
}
export function oilers(kit,pairs){
 const h=new Press(),d=new Press();
 const list=pairs.map(({x,side})=>{bench(h,d,x,side);return machine(kit,x,side)});
 kit.add(h,'Machine gallery / lubricant heads',146);
 kit.add(d,'Machine gallery / pressure scale',71);
 kit.changes.push((t,p,camera)=>{
   const scale=camera.userData.lodScale||1;
   for(const [i,m] of list.entries())m.set(pairs[i].drums[0].rotation.z,p,scale)
 });
 kit.api.oilers=list
}
