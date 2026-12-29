// The old indicator is carried on three pads on the front crossbeam.
// The bridge itself sits beyond all three buffer stops. The park and
// waterfront remain visible through the open grid behind the glass.
import {metal,brass,copper,ink,iron,silver,tin,slate,light,lit,grate,concrete,timber,either,ivory} from './north-engine.js';
import {datum as y} from './north-plan.js';
import {sign} from './north-type.js';
import {turnX,signal,yoke,reaches} from './turnout-plan.js';
import {foundry} from './workshop.js';
import file from '../assets/workshop/semaphore.model.json';
const {cos,sin,hypot,PI}=Math;
const green=0x24606b,old=0x70403c,ironBlue=0x4d5285,indigo=0x323151,patina=0x30687b,rail=0x3b3e66,
      red=0xff6252,amber=0xffc878,lavender=0xbecbff,lightBlue=0x82dfff,plum=0x594660;
function foot(kit,h,d,x,z,s){
 const colour=s<0?lightBlue:red,body=s<0?patina:old;
 h.place(x,y,z,0,()=>d.place(x,y,z,0,()=>{
   h.box(0,.216,0,1.816,.522,1.951,iron,concrete);
   h.box(0,.473,0,1.687,.173,1.838,copper);
   h.box(0,1.133,0,1.529,1.222,1.732,indigo,grate);
   h.box(0,1.826,0,1.596,.213,1.799,brass);
   for(let k of either){
      h.box(0,1.148,k*.885,1.218,.687,.081,ink);
      for(let j=-2;j<=2;j++)d.box(j*.216,1.153,k*.944,.091,.539,.041,tin);
      h.lamp(k*.78,1.383,0,.04,.163,1.412,colour,.973)
   }
   for(let a of either)for(let b of either){
       const X=a*.494,Z=b*.616;
       h.box(X,6.604,Z,.327,9.624,.314,body);
       h.box(X,6.563,Z+.168*b,.113,9.691,.081,brass);
       h.lamp(X+.166*a,5.169,Z,.072,5.862,.082,colour,1.301);
       for(let k=0;k<4;k++){
          const H=1.899+k*2.279;
          h.trim([X,H,Z],[X,H+2.279,-Z],.124,ironBlue);
          if(b>0)d.trim([X,H,Z],[-X,H+2.279,Z],.124,copper);
          d.disk(X,H+1.482,Z+.244*b,.075,.066,silver,metal,8)
       }
   }
   for(let j=0;j<=4;j++){
      const H=1.899+j*2.279;
      h.box(0,H,0,1.51,.232,1.723,slate);
      h.box(0,H+.164,0,1.45,.121,1.68,brass)
   }
   for(let k of either){
       h.trim([.414*s,4.657,.653*k],[-3.169*s,7.71,.653*k],.298,rail);
       h.trim([-.446*s,5.057,.677*k],[-3.627*s,7.764,.677*k],.228,brass)
   }
   h.box(0,11.441,0,1.433,.519,1.567,body);
   h.box(0,11.773,0,1.498,.177,1.616,brass);
   h.cylinder(0,12.522,0,.311,1.428,lit(colour,1.596),light,8);
   for(let v of [11.996,12.456,12.922])h.cylinder(0,v,0,.365,.082,brass,metal,8);
   h.cylinder(0,13.277,0,.391,.21,ink,metal,8);
   h.cylinder(0,13.796,0,.069,1.013,brass,metal,8);
   h.cylinder(0,14.327,0,.149,.187,lit(red,2.106),light,8)
 }));
 kit.solid(x,z,1.767,1.921,.419,'Semaphore · foundation');
 kit.pool(x,z,colour,6.399,7.106,.805);
 kit.shadow(x,z,2.48,2.43,0,.729)
}
function headers(h,d){
 const [X,H,Z]=signal;
 h.place(X,y,Z,0,()=>d.place(X,y,Z,0,()=>{
   // A pair of deep I beams and an open Warren truss.
   for(let Y of [7.418,H]){
      h.box(0,Y,-1.471,18.929,.461,.61,rail);
      for(let t of either){
        h.box(0,Y+t*.257,-1.472,19.13,.149,.813,slate);
        h.lamp(0,Y+t*.264,-1.059,18.641,.046,.063,t===1?ivory:lavender,1.161)
      }
   }
   for(let j=0;j<18;j++){
      const x=j-8.5;
      h.beam([x-.516,8.188+(j%2?.58:-.58),-1.424],
             [x+.516,8.188+(j%2?-.58:.58),-1.424],.162,.218,brass);
      d.disk(x,7.412,-1.123,.087,.139,copper,metal,10);
      h.box(x,7.058,-.688,.158,.223,1.996,ironBlue);
      for(let k of either)d.box(x,7.277,-.622+k*.833,.102,.485,.095,silver)
   }
   for(let j of [-1,0,1]){
      const x=j*3.34;
      h.box(x,H,-1.144,j?1.023:1.592,j?.984:1.239,.288,copper);
      for(let s of either)h.trim([x+s*1.354,7.631,-1.459],[x,H,-1.178],.216,ironBlue)
   }
   h.box(0,7.155,-.664,18.18,.156,2.097,iron,grate);
   h.trim([-9.112,7.19,.379],[9.112,7.19,.379],.127,brass);
   h.trim([-9.112,7.039,.322],[9.112,7.039,.322],.076,lit(lavender,1.261),light);
   for(let j=0;j<3;j++){
      const x=5.482*(j-1),c=j===0?amber:j===1?lavender:red;
      h.lamp(x,6.881,-.576,3.976,.119,.318,c,1.759);
      if(j!==1){
         h.box(x,6.484,-.338,2.296,.677,.814,iron);
         for(let i=-2;i<=2;i++)h.lamp(x+i*.371,6.466,.078,.158,.421,.104,c,i===0?1.694:.862)
      }
   }
   for(let s of either){
      h.box(s*3.116,6.812,-.323,.239,.798,.364,copper);
      h.box(s*3.117,6.599,-.024,.213,.832,.276,tin)
   }
   sign(h,'weave',0,5.939,-.013,7.318,0,1.653,indigo,brass);
   sign(h,'weave',0,5.938,-.811,7.317,PI,1.528,indigo,brass)
 }))
}
export function signalBow(kit,h,d,api){
 for(const [x,z] of yoke)foot(kit,h,d,x,z,x>turnX?1:-1);
 headers(h,d);
 const [x,H,z]=signal;
 const craft=foundry(file,{name:'Night Weave · signal arc',origin:[x,y+H,z],
   key:[-4.973,7.22,6.719],fill:[4.922,-1.692,4.531],lampSize:7.431,
   strength:1.067,ambient:[.269,.309,.389],tungsten:[1.61,1.101,.584],day:[.434,.713,1.149]});
 craft.links.Frame.userData.solidRoof=true;
 kit.group.add(craft.group);
 api.arrow=craft.links.Blade;api.craft=craft;
 kit.pool(x,z,lavender,12.871,8.277,.719);
 kit.changes.push((t,p,camera)=>{
    craft.group.visible=hypot(p.x-x,p.y-(y+H),p.z-z)*(camera.userData.lodScale||1)<326
 })
}
