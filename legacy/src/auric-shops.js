import {tenant,shell,canopy} from './auric-elevation.js';
import {returns} from './auric-turns.js';
import {counters} from './auric-trades.js';
import {Part,PI,tau,S,lerp,lamp,nudge,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,
 sandstone,stone,cream,enamel,teak,indigo,orange,peach,gold,pearl,sky,mint,ice,rose,lavender,
 metal,timber,concrete,tile,glazing,light,grate,glass,lampGlass} from './auric-kit.js';
import {slab as Y,towerFeet} from './auric-plan.js';
const {cos,sin,hypot}=Math;
function rim(work,a,b,col,h0=9.54){
 const A=tenant(work,a,b,.78,.261);
 const {h,d,w}=A;
 const n=Math.ceil(w/2.43);
 h.box(0,.516,-.529,w,.988,1.084,slate,concrete);
 h.box(0,1.049,-.439,w,.156,1.031,brass);
 h.led(0,.817,.019,w-.044,.093,.052,col,.982);
 h.box(0,h0,-.285,w+.704,.457,1.18,iron,grate);
 h.led(0,h0-.107,.311,w+.628,.086,.045,col,1.124);
 h.box(0,h0+.161,-.279,w+.786,.102,1.279,bronze);
 for(let j=0;j<=n;j++){
   const x=(j/n-.5)*w;
   h.box(x,h0*.512,-.397,.199,h0-.31,.632,slate,metal);
   h.box(x,h0*.427,-.12,.134,h0*.831,.279,alloy);
   d.led(x,h0*.57,.037,.038,h0*.683,.037,col,1.046);
   h.box(x,h0-.782,-.127,.326,1.244,.577,bronze);
   if(j===0||j===n)continue;
   d.trim([x,h0-2.573,-.127],[x,h0-.183,.76],.109,bronze);
 }
 A.solid(0,-.44,w,.972);
 A.finish('Tower skirt',74)
}
// The glass faces already exist. Attach stone podiums and independent
// short returns instead of rebuilding the window wall in front of them.
function sapphire(work){
 const p=towerFeet.blue,q=towerFeet.bronze;
 const stall=(a,b,D,L,id,j,index,caption)=>{
   const A=tenant(work,a,b,D,L);
   const {top}=shell(A,id,j);
   returns(A,index,j,top);
   counters[index](A);
   A.finish(caption,77);
   const {w}=A,u=-w*.343;
   const f=new Part();
   f.box(0,7.316,-.744,w+.23,1.211,1.31,iron,grate);
   f.box(0,7.859,-.698,w+.397,.382,1.634,slate,metal);
   f.led(0,7.466,-.048,w+.136,.132,.046,index%2?sky:gold,1.112);
   f.box(0,6.267,-.561,w-.247,1.09,.288,slate,grate);
   for(let j=0;j<Math.floor(w/.281);j++){
      const X=.272*(j-.5*(Math.floor(w/.281)-1));
      f.box(X,6.252,-.397,.059,.873,.097,bronze)
   }
   for(let s of S){
     f.box(s*w*.39,6.37,-1.132,.494,1.671,.522,alloy);
     f.box(s*w*.39,7.926,-1.165,.607,.233,.659,copper)
   }
   // Recessed luminous shop emblem on a double-sided projecting blade.
   const v=1.307;
   f.box(u,5.467,v,.293,3.471,1.203,slate,grate);
   for(let t of [4.154,6.98])f.box(u,t,.547,.23,.111,2.175,copper);
   for(let s of S){
     const x=u+s*.157,c=index%2?sky:peach;
     f.place(x,5.539,v,s*PI/2,k=>{
       k.box(0,0,.028,1.194,3.138,.037,ink);
       for(let j of S){
         k.led(j*.537,0,.066,.031,2.861,.027,c,1.692);
         k.led(0,j*1.421,.066,1.082,.031,.023,c,1.134);
       }
       const color=lamp(c,1.828),cx=lamp(pearl,1.347);
       if(index===0){
         for(let j of [-1,0,1]){
           k.ring(0,j*.551,.071,.365,.023,j?color:cx,light,22,4)
         }
       }else if(index===1){
         for(let j of [-1,0,1])k.disk(0,j*.766,.087,j?.146:.337,.044,j?color:cx,light,15);
         k.ring(0,0,.105,.423,.032,color,light,18,5)
       }else if(index===2){
         for(let j=-1;j<=1;j++)for(let t of S){
            k.segment([-.389,j*.63],[.371,j*.63+t*.418],.083,.062,.042,t===1?color:cx,light)
         }
       }else{
         for(let j=-3;j<=3;j++)k.led(j*.114,0,.069,.054,1.284+.836*sin(j*2.944+1),.043,c,1.372)
       }
     })
   }
   A.add(f,caption+' · blade',113)
 };
 // No structures enter the footprint of either travelling car.
 stall(lerp(p[5],p[6],.077),lerp(p[5],p[6],.908),3.082,.482,8,0,0,'Opal');
 stall(lerp(q[0],q[1],.017),lerp(q[0],q[1],.979),2.474,.553,13,1,1,'Cobalt optics');
 stall(lerp(q[11],q[0],.112),lerp(q[11],q[0],.869),3.04,.551,12,2,2,'Fold');
 stall(lerp(p[10],p[11],.017),lerp(p[10],p[11],.976),2.704,.415,16,4,3,'Overtone');
 for(let i of [0,1,3,4,6,7,8,9,11]){
    const a=p[i],b=p[(i+1)%p.length];
    if(i!==1&&i!==3)rim(work,a,b,sky,8.874);
 }
 for(let i of [1,2,3,4,5,6,7,8,9,10])rim(work,q[i],q[(i+1)%q.length],peach,8.872);
 // Split colonnades lead from the west and east approaches into the light
 // garden. Leave the long diagonal points of the bronze tower visible.
 canopy(work,[-192.707,-455.941],[-192.707,-479.257],1.18,peach,4.231);
 canopy(work,[-104.183,-490.471],[-104.183,-478.402],.91,mint,1.875);
}
export function firstFloor(work){
 sapphire(work)
}
