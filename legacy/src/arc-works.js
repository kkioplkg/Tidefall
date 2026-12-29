import {Press,lit,metal,timber,light,grate,concrete,paving,clear,storeGlass,ink,iron,slate,tin,silver,ivory,brass,copper,either,tau} from './north-engine.js';
import {arcDeck} from './north-plan.js';
import {oilers} from './arc-pumps.js';
import {orchard} from './arc-orchard.js';
import {thirdKettle} from './kettle.js';
import {teaRail} from './tea-rail.js';
import {division} from './division.js';
import {spliceBay} from './splice-bay.js';
import {lampCheck} from './arc-light.js';
import {sign} from './north-type.js';
const {min,max,abs,hypot,sin,cos,PI}=Math;
const {y:Y,west:W,east:E,front:F,back:B}=arcDeck;
const C=(E+W)*.5,S=(F+B)*.5,A=E-W,L=B-F;
const gilt=0xeac387,plate=0x273c51,oak=0x865445,night=0x121928,amber=0xffb85c,ice=0x8feaf5;
const rollers=[-226.929,-188.381];
const workbench=[-221.83,-215.66,-610.1,-606.73];
export const floorPlan={eye:Y+1.8,y:Y,title:'双环机廊',level:'arcWorks',allowed:(x,z)=>{
  if(x<W+.53||x>E-.54||z<F+.539||z>B-.579)return false;
  if(x> -175.87&&abs(z+611.81)>1.082)return false;
  if(x> -236.383&&x< -179.244&&z> -609.267)return false;
  if(x>workbench[0]-.392&&x<workbench[1]+.392&&z>workbench[2]-.462)return false;
  return true
}};
function deck(kit,depth){
 const h=new Press(),d=new Press(),g=new Press();
 h.box(C,Y-.517,S,A,1.017,L,plate,concrete);
 // Access from the east. A slotted runner passes below a long bank of turned posts.
 const n=21,w=A/n;
 for(let i=0;i<n;i++){
    const x=W+w*(i+.5);
    h.box(x,Y-.046,-611.775,w-.022,.092,3.744,i%5===0?0x596478:0x4b5769,paving);
    for(const [z,r] of [[-614.596,1.886],[-608.24,3.301]]){
       h.box(x,Y-.061,z,w-.028,.122,r,0x273b4f,grate);
       for(const a of either)for(const b of either)
         d.cylinder(x+a*(w*.5-.113),Y+.003,z+b*(r*.5-.125),.045,.022,brass,metal,6)
    }
    if(i%2)continue;
    const z=depth(x);
    for(const u of [F+.753,-611.112,B-.529]){
       h.box(x,Y-1.174,u,.49,.51,.701,iron)
    }
    h.box(x,Y-1.236,(z+F+.271)/2,.606,.658,z-F+.271,iron);
    h.box(x,Y-1.427,(z+F+.271)/2,.784,.098,z-F+.271,copper);
    h.trim([x,Y-5.731,z+.11],[x,Y-1.141,F+.513],.505,slate);
    h.trim([x,Y-5.731,z+.11],[x,Y-1.141,B-.641],.295,tin);
    h.box(x,Y-4.612,z-.129,.865,3.034,.791,brass);
    if(i>0){
       h.trim([x-w*2,Y-1.292,F+.333],[x,Y-.261,F+.333],.326,tin)
    }
 }
 for(const z of [-613.658,-609.884]){
    h.box(C,Y+.001,z,A,.022,.056,brass);
    for(let i=0;i<n;i++)h.lamp(W+(i+.5)*w,Y+.01,z,i%2?.412:.839,.017,.053,ivory,.919)
 }
 for(const z of [F+.063,B-.062]){
    h.box(C,Y-.467,z,A+.156,.948,.26,iron,grate);
    for(const m of [-.901,-.134]){
       h.box(C,Y+m,z,A+.243,.099,.402,brass)
    }
    if(z===F+.063)h.lamp(C,Y-.356,z-.143,A,.086,.057,amber,1.361)
 }
 function rail(x,z,u,v,pane=true){
    const m=Math.hypot(x-u,z-v),num=Math.ceil(m/2.02);
    h.strip([x,z],[u,v],Y+.164,.327,.157,slate);
    h.strip([x,z],[u,v],Y+1.121,.098,.153,brass);
    h.strip([x,z],[u,v],Y+1.026,.098,.097,ink);
    if(pane)g.face([x,z],[u,v],Y+.317,Y+1.04,0x243354,clear);
    for(const y of [.349,.675])h.strip([x,z],[u,v],Y+y,.04,.047,tin);
    for(let i=0;i<=num;i++){
       const a=x+(u-x)*i/num,b=z+(v-z)*i/num;
       h.box(a,Y+.532,b,.103,1.086,.113,i%3?iron:copper);
       d.box(a,Y+.258,b,.164,.231,.207,iron);
       d.box(a,Y+.952,b,.146,.108,.172,gilt);
       if(i%3===0)h.lamp(a,Y+.376,b,.151,.068,.151,ice,1.325)
    }
 }
 rail(W+.091,F+.114,E-.08,F+.114);
 rail(W+.111,F+.113,W+.111,B-.138);
 rail(E-.146,F+.089,E-.146,-613.393);rail(E-.146,-610.219,E-.146,B-.125);
 rail(W+.127,B-.107,-236.01,B-.107);
 rail(-179.597,B-.107,E-.149,B-.107);
 rail(-236.01,B-.136,-236.01,-608.831);
 rail(-179.597,B-.136,-179.597,-608.831);
 rail(-236.01,-608.831,workbench[0]-.046,-608.831,false);
 rail(workbench[1]+.046,-608.831,teaRail.west,-608.831,false);
 rail(teaRail.east,-608.831,-179.597,-608.831,false);
 for(const x of [-230.981,-222.883,-212.537,-202.638,-192.412,-184.341]){
    const z=depth(x);
    h.box(x,Y+1.773,B-.31,.322,3.558,.502,iron);
    h.box(x,Y+3.548,(z+B-2.274)/2,.415,.722,z-B+2.316,slate);
    h.trim([x,Y+2.203,B-.348],[x,Y+3.545,B-2.385],.201,copper);
    const zz=-608.804;
    h.box(x,Y+3.391,zz,1.517,.336,.673,ink);
    h.lamp(x,Y+3.174,zz,1.425,.126,.503,ivory,2.461);
    h.lamp(x,Y+3.413,zz-.359,.877,.124,.079,amber,1.43)
 }
 for(const [a,b] of [[-236.47,rollers[0]-3.74],[rollers[0]+3.74,rollers[1]-3.74],[rollers[1]+3.74,-179.229]]){
    const x=(a+b)*.5,w=b-a;
    h.box(x,Y+3.791,B-1.371,w,.687,3.411,plate);
    h.box(x,Y+3.896,B-3.076,w+.069,.16,.164,copper);
    h.lamp(x,Y+3.681,B-3.169,w-.23,.066,.044,amber,1.22);
    for(const e of [a,b])h.box(e,Y+3.747,B-1.387,.153,.848,3.471,tin)
 }
 sign(h,'arcworks',-204.67,Y-.315,F-.206,4.815,PI,2.104);
 sign(h,'worklamp',-218.531,Y+3.756,B-3.332,4.273,PI,1.681);
 kit.add(h,'Arc Works / visitor gallery',653);
 kit.add(g,'Arc Works / balustrade',191,true);
 kit.add(d,'Arc Works / gallery hardware',119)
}
export function arcWorks(kit,depth,X,H,Z){
 kit.scene.userData.observatory.halls.arcWorks=floorPlan;
 deck(kit,depth);
 spliceBay(kit);
 division(kit);
 thirdKettle(kit);
 orchard(kit);
 lampCheck(kit,depth);
 transmissions(kit,depth,X,H,Z);
}

const line=2.684,low=23.148,high=59.244,shaft=-606.089;
const mid=(low+high)*.5,span=high-low;
function flywheel(){
 const k=new Press();
 // The twin grooves are cut into the heel rather than painted onto a disc.
 k.turn(0,0,0,[[2.332,-.467],[2.842,-.467],[2.842,-.309],[2.633,-.276],[2.633,.27],[2.842,.319],[2.842,.467],[2.332,.467],[2.332,-.467]],iron,metal,64);
 k.band(0,0,-.474,2.571,2.847,.173,brass,metal,64);
 k.band(0,0,-.574,2.58,2.699,.053,gilt,metal,64);
 k.band(0,0,-.315,2.172,2.401,.457,copper,metal,60);
 for(let j=0;j<10;j++){
    const a=j*tau/10;
    const point=(r,z,b=a)=>[r*cos(b),r*sin(b),z];
    k.beam(point(.338,-.142,a+.233),point(2.247,-.142),.267,.621,brass);
    k.beam(point(.776,-.463,a+.091),point(2.184,-.463),.104,.123,gilt);
    k.disk(...point(2.321,-.574),.138,.172,tin,metal,8);
    k.disk(...point(2.321,-.673),.088,.047,ink,metal,6);
    k.disk(...point(1.984,-.546,a+.019),.066,.072,lit(j?ivory:ice,1.629),light,8);
    if(j%2===0)k.beam(point(1.05,-.127,a+.063),point(2.281,-.127,a+.628),.115,.317,tin)
 }
 k.disk(0,0,0,.815,1.421,plate,metal,28);
 k.band(0,0,-.681,.621,.824,.227,brass,metal,28);
 k.disk(0,0,-.789,.532,.231,copper,metal,12);
 k.disk(0,0,-.956,.343,.112,tin,metal,8);
 k.band(0,0,-1.014,.172,.241,.054,lit(ice,.929),light,18);
 k.box(.032,1.258,-.611,.379,1.162,.192,iron);
 k.lamp(.032,1.28,-.736,.169,.943,.06,ivory,1.339);
 return k
}
function plummet(h,c){
 h.cylinder(0,0,0,.79,5.817,ink,metal,12);
 for(const s of either){
    h.cylinder(0,s*3.089,0,.494,.649,brass,metal,12);
    h.cylinder(0,s*3.441,0,.164,.349,tin,metal,12);
    h.cylinder(0,s*2.878,0,.947,.293,copper,metal,12);
    h.cylinder(0,s*2.66,0,.977,.144,lit(c,1.188),light,12);
    h.box(s*.834,0,0,.113,4.91,.241,brass)
 }
 for(let i=-4;i<=4;i++){
    h.cylinder(0,i*.548,0,.862,.437,i%3?slate:copper,metal,12);
    h.cylinder(0,i*.548+.161,0,.891,.066,gilt,metal,12)
 }
 h.box(0,0,-.855,.732,4.82,.317,plate);
 h.lamp(0,0,-1.029,.311,3.895,.093,c,1.572);
 for(const s of either)h.lamp(0,2.261*s,-1.029,.311,.184,.093,c,1.674)
}
function transmissions(kit,depth,X,H,Z){
 const mount=new Press(),struts=new Press(),pairs=[];
 const wheel=flywheel();
 for(const [i,x] of rollers.entries()){
   const side=i?1:-1,col=i?amber:ice;
   const drums=[],weights=[];
   const z=shaft,z0=depth(x)+.277;
   for(const y of [low,high]){
     const k=kit.add(wheel,'Machine gallery / upper and lower sheaves',Infinity,false,{moving:true});
     k.position.set(x,y,z);
     drums.push(k);
     mount.disk(x,y,(z+z0)*.5+.406,1.198,z0-z-.764,iron,metal,16);
     mount.disk(x,y,z+1.366,1.642,.465,copper,metal,24);
     mount.disk(x,y,z+.821,.662,.661,tin,metal,16);
     mount.band(x,y,z+1.709,2.904,3.244,.543,plate,metal,36);
     for(let u=0;u<12;u++){
        const a=u*PI/6;
        mount.trim([x+1.061*cos(a),y+1.061*sin(a),z+1.836],[x+3.096*cos(a),y+3.096*sin(a),z+1.836],.403,slate)
     }
   }
   for(const s of either){
     const u=x+line*s;
     const k=new Press();plummet(k,s*side>0?col:gilt);
     const mesh=kit.add(k,'Machine gallery / sliding counterweight',Infinity,false,{moving:true});
     mesh.position.set(u,mid,z);weights.push({mesh,sign:s*side});
     for(const t of either){
       mount.cylinder(u,mid,z+t*.142,.087,span,slate,metal,8);
       mount.cylinder(u+.988*t,mid,z+.763,.072,span+.981,tin,metal,6)
     }
     const post=x+s*4.068,wall=depth(post);
     mount.box(post,mid,z+.812,.973,span+6.287,.988,plate);
     mount.box(post,mid,z+.286,.573,span+5.847,.241,brass);
     mount.lamp(post,mid,z+.088,.173,span+4.87,.135,col,.688);
     for(let j=0;j<=8;j++){
        const y=low+span*j/8;
        mount.box(post,y,z+.893,1.191,.271,1.872,slate);
        mount.box(post,y,z-.187,.862,.237,.297,brass);
        mount.lamp(post,y,z-.344,.634,.137,.081,ivory,1.345);
        for(let k=1;k<5&&j<8;k++)struts.box(post+s*.912,y+span*k/40,z+.789,.874,.084,.389,gilt);
        if(j%2===0){
           mount.box(post,y,(wall+z+1.224)/2,.762,.512,wall-z-.933,iron);
           struts.trim([post,y-2.541,wall+.191],[post,y,z+1.117],.347,tin)
        }
     }
     for(const y of [low,high]){
        mount.beam([post,y+1.316,z+1.811],[x+s*1.074,y,z+1.811],.638,.773,copper);
        mount.beam([post,y-2.07,z+2.176],[x+s*1.237,y,z+2.176],.386,.446,brass)
     }
     const escape=[X+s*3.62,H-29.73,Z+1.213];
     const crown=[post,high+2.537,z+.958];
     if(side*s<0){
       mount.beam(crown,escape,1.324,.869,slate);
       mount.beam([post,high+2.537,z+.46],[escape[0],escape[1],escape[2]-.564],.583,.382,brass)
     }else{
       mount.beam(crown,[X+side*30.47,H-40.713,Z+.803],1.251,.85,brass)
     }
   }
   for(let a=-1;a<=1;a++){
      mount.cylinder(x+1.7*a,mid,z+2.632,.498,span-3.745,a?iron:copper,metal,12);
      for(let j=1;j<=7;j++)struts.cylinder(x+1.7*a,low+span*j/8,z+2.632,.56,.239,a?tin:brass,metal,10)
   }
   // Between the two V-frames the pulley is visible to passengers arriving from the lift.
   sign(mount,i?'camshaft':'recoil',x,Y+2.981,-607.873,4.41,PI,1.931);
   for(const s of either){
      struts.box(x+1.802*s,Y+1.442,-607.506,.241,3.531,.402,copper);
      struts.trim([x+1.802*s,Y+1.847,-607.589],[x+1.802*s,Y+3.628,-606.673],.138,brass)
   }
   pairs.push({side,drums,weights,x})
 }
 kit.add(mount,'Take-up / bearings and trusses',725);
 kit.add(struts,'Take-up / calibration sticks',338);
 kit.changes.push((t,p,camera)=>{
    const u=sin(kit.scene.userData.orbit.phase);
    for(const {side,drums,weights,x} of pairs){
       const on=p.z<shaft+13.41&&hypot(p.x-x,p.y-mid,p.z-shaft)*(camera.userData.lodScale||1)<487;
       for(const mesh of drums){mesh.visible=on;mesh.rotation.z=side*u*10.241/line}
       for(const {mesh,sign} of weights){mesh.visible=on;mesh.position.y=mid+sign*u*10.241}
    }
 });
 oilers(kit,pairs);
 kit.api.counterweights=pairs
}
