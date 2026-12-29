// East return. The old trestle was built of twelve salvaged larch braces.
// Their fan survives in the stone. Brass leads to the pier, violet to chess.
import {light,lit,timber,metal,concrete,brass,iron,copper,tau,foliage} from './north-engine.js';
import {datum,stream} from './north-plan.js';
import {mosaic} from './north-type.js';
import {hinge,fold,lace,toTable,promenadePoint as shore} from './east-fan-plan.js';
const {hypot,min,max,sin,cos,PI}=Math;
const opal=0xffdb93,ice=0x9fe9f1,iris=0xd7b9ff;
const larch=[0x855550,0x704344,0x865446,0x94634c,0x734743,0x654140];
const teal=0x337278,slab=0x1a3342;
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t];
const v=([x,z],h)=>[x,datum+h,z];
const strip=(h,a,b,w,c,y,material=metal)=>h.strip(a,b,datum+y,.009,w,c,material);
const tile=(h,a,b,c,d,y,col,kind=metal)=>h.plane(v(a,y),v(b,y),v(c,y),v(d,y),col,kind);
function disk(h,origin,small,large,y,tone,kind,n=48){
 for(let j=0;j<n;j++){
    const a=tau*j/n,b=tau*(j+1)/n;
    tile(h,lace(origin,small,a),lace(origin,small,b),lace(origin,large,b),lace(origin,large,a),y,tone,kind)
 }
}
function arrow(h,p,q,c,breadth=.32,depth=.48){
 const dx=q[0]-p[0],dz=q[1]-p[1],l=hypot(dx,dz);
 const mark=(d,u)=>[p[0]+(d*dx-u*dz)/l,p[1]+(d*dz+u*dx)/l];
 for(const s of [-1,1]){
    const a=mark(0,0),b=mark(-depth,breadth*s);
    strip(h,a,b,.091,iron,.095);strip(h,a,b,.058,lit(c,1.357),.104,c===ice?45:c===opal?46:47)
 }
}
function dial(h,d){
 const q=(i,r)=>lace(hinge,r,i*tau/96);
 disk(h,hinge,.001,1.303,.078,slab,concrete);
 disk(h,hinge,1.303,1.392,.079,brass,metal);
 disk(d,hinge,1.201,1.228,.083,teal,metal);
 disk(d,hinge,.646,.712,.084,copper,metal);
 for(let j=0;j<48;j++){
    const a=j*2,r=j%4?.92:.816;
    tile(d,q(a-.11,r),q(a-.13,1.134),q(a+.14,1.134),q(a+.11,r),.09,
       j%4?brass:lit(j%12===0?opal:ice,1.32),j%4?metal:light);
    if(j%4===0)tile(h,q(a-1.5,.765),q(a,.584),q(a+1.5,.765),q(a,.808),.093,brass)
 }
 for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)h.box(hinge[0]+x*.251,datum+.088,hinge[1]+z*.251,.224,.009,.224,(x+z)%2?teal:lit(iris,.762),(x+z)%2?metal:light);
}
export function eastFan(kit,h,d){
 // Open east in twelve wide blades. Narrow inlaid strings separate them
 // even in a moving camera. No prop projects into a running lane.
 for(let i=0;i<12;i++){
    for(let j=0;j<4;j++){
       const t=(4*i+j)/48,u=t+1/48;
       tile(h,fold(t,0),fold(t),fold(u),fold(u,0),.039,iron);
       tile(h,fold(t,.935),fold(t,1.018),fold(u,1.018),fold(u,.935),.046,brass);
       strip(d,fold(t,.975),fold(u,.975),.055,lit(i%2?opal:ice,1.2),.053,light);
       const a=t+(j===0?.0022:0),b=u-(j===3?.0022:0);
       for(let k=0;k<6;k++){
          const start=k*.151+.013,end=start+.146;
          tile(h,fold(a,start),fold(a,end),fold(b,end),fold(b,start),.045,larch[(i*7+k*11)%6],timber)
       }
       if(!j){
          const start=fold(t,.056),end=fold(t,.925);
          strip(h,start,end,.065,brass,.052);
          for(let n=1;n<=3;n++)strip(d,mix(start,end,.22*n),mix(start,end,.22*n+.056),.033,lit(opal,1.531),.061,light)
       }
    }
 }
 // The lilac strip narrows as it reaches the steel of line 12.
 for(let i=0;i<42;i++){
    const a=i/42,b=a+1/42;
    const cross=(t,s)=>toTable(t,s*(1-.394*t));
    tile(h,cross(a,-1),cross(b,-1),cross(b,1),cross(a,1),.061,slab,concrete);
    for(const s of [-1,1]){
       strip(h,cross(a,s*.982),cross(b,s*.982),.062,brass,.067);
       strip(h,cross(a,s*.796),cross(b,s*.796),.052,lit(iris,.93),.071,light);
       if(i%3===2)strip(d,cross(a,s*.927),cross(b,s*.927),.074,lit(iris,1.41),.077,light)
    }
    if(i%3===2)strip(d,cross(a,.762),cross(a,-.762),.019,teal,.068)
 }
 dial(h,d);
 for(const dir of [-1,1]){
    const glow=dir===1?opal:ice;
    for(let i=0;i<46;i++){
       const a=dir*(.32+i*.096),b=a+.096*dir;
       const f=t=>.95+.69*min(1,max(0,(Math.abs(t)-.6)*.56));
       for(const s of [-1,1]){
          const left=shore(a,s*f(a)),right=shore(b,s*f(b));
          strip(h,left,right,.123,i<32?slab:iron,.058);
          strip(h,left,right,.066,brass,.066);
          if(i<21||i%3===0)strip(d,left,right,.039,lit(glow,1.28),.074,light)
       }
    }
    for(const j of [.68,.808,1.898])arrow(h,shore(dir*j),shore(dir*(j+.18)),glow,.238,.322);
    mosaic(h,dir===1?'fanS':'fanN',datum+.084,shore(dir*1.242),shore(1.5*dir),2.32,1.178,1.287)
 }
 mosaic(h,'fanE',datum+.089,toTable(.501),toTable(.567),1.183,.863,1.663);
 for(const j of [.216,.281,.842])arrow(h,toTable(j),toTable(j+.032),iris,.263,.321);
 ribbon(d,1);ribbon(d,-1);
 kit.pool(hinge[0],hinge[1],0xffc175,5.044,5.917,.344)
}

// Late-flowering specimens in shallow sweeps, kept below the parapet of
// the track. The inner edges stop outside the width of both public paths.
function ribbon(d,side){
 const cold=side===-1;
 const rand=stream(cold?27771:27772);
 const point=(t,s)=>{
   const f=sin(t*PI),w=(.123+f**.86)*s;
   const [x,z]=cold?[-109.76-2.311*t+.452*f,-751.314-8.116*t]:[-107.06-.752*t+.356*f,-741.34+11.104*t];
   return [x+w*(cold?1.592:1.165),z+(cold?-.78*t*w:1.137*w*(1-t))]
 };
 const hues=cold?[0x714580,0x583755,0x605383,0x386456]:[0x33635c,0x1f493c,0x40745b,0x487878];
 const petals=cold?[0xe7c6fe,0xcba3e6,0xe6cdc6]:[0xffcb8c,0xff9d7b,0xfee29c];
 for(let i=0;i<24;i++){
   const a=i/24,b=(i+1)/24;
   tile(d,point(a,-1),point(b,-1),point(b,1),point(a,1),.031,cold?0x432d45:0x1b3d37,concrete);
   for(const s of [-1,1])strip(d,point(a,s),point(b,s),.035,copper,.048);
   for(let j=0;j<4;j++){
      const t=(i+rand())/24,s=rand()*1.64-.82;
      const [x,z]=point(t,s),hi=.143+(.321+rand()*.334)*sin(t*PI)**.641;
      for(let k=0;k<5;k++){
         const a=k*2.399+rand(),r=hi*(.237+.51*rand()),w=.042+hi*.065;
         const o=[x,datum+.021,z],y=datum+hi*(.441+rand()*.41);
         const p=[x+r*cos(a),y,z+r*sin(a)];
         d.tri(o,[x+cos(a)*.6*r+sin(a)*w,y-.057,z+sin(a)*.6*r-cos(a)*w],p,hues[k%4],foliage);
         d.tri(o,[x+cos(a)*.62*r-sin(a)*w,y-.01,z+sin(a)*.62*r+cos(a)*w],p,hues[(k+1)%4],foliage)
      }
      if(j===1||i%4===2&&j===3){
         const o=[x,datum+hi,z],tint=petals[i%3];
         d.beam([x+.05,datum+.043,z+.06],o,.019,.014,0x6f8c56,foliage);
         for(let k=0;k<4;k++){
            const a=k*PI*.5+t*9,tip=[x+.149*cos(a),o[1]+.114,z+.149*sin(a)];
            const dot=u=>[x+.085*cos(a+u),o[1]+.082,z+.085*sin(a+u)];
            d.tri(o,tip,dot(.65),lit(tint,.66),light);
            d.tri(o,tip,dot(-.65),lit(tint,.32),light)
         }
      }
   }
 }
}
