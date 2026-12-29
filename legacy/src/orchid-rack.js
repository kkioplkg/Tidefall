// The cut corner below Sunfold's roof nursery. Boxes of cuttings come
// down the two brass rails. Older vines trail over the fixed upper beds.
import {sign} from './north-type.js';
import {stream} from './north-plan.js';
import {lit,metal,light,clear,foliage,timber,grate,iron,tin,ivory,brass,ink,either} from './north-engine.js';
const {sin,cos}=Math;
const pine=0x124737,leaf=0x37794e,pea=0x93cc63,dewdrop=0xb2ffde,
      patina=0x386f68,silk=0xd1c8a1,peach=0xffab6d,melon=0xfe8862,stem=0x587d48;
const hand=[0x348750,0x67ab5b,0x80bf5f,0x287454,0x559448,0x649e48];
export function spray(h,x,y,z,r,rng,n=9){
 for(let i=0;i<n;i++){
   const a=i*2.399+1.4*rng(),c=cos(a),s=sin(a),d=r*(.51+.49*rng()),w=r*(.091+.149*rng());
   const H=r*(.416+.65*rng()),u=x+d*c*.52,v=z+d*s*.52;
   const A=[x,y,z],B=[u-w*s,y+H*.738,v+w*c],C=[x+d*c,y+.41*H+r*.156,z+d*s];
   const D=[u+w*s,y+H*.711,v-w*c],E=[u,y+.886*H,v];
   const col=hand[Math.floor(hand.length*rng())];
   h.tri(A,B,E,col,foliage);h.tri(E,B,C,col,foliage);h.tri(A,E,D,col,foliage);h.tri(D,E,C,col,foliage)
 }
}
function tendril(h,d,x,y,z,l,rng){
 let p=[x,y,z];
 for(let j=0;j<7;j++){
    const t=(j+1)/7;
    const q=[x+.082*sin(j+2),y-l*t,z-.113+.196*(1-t)+.083*cos(j*1.5)];
    const s=j%2?-1:1,r=(1.31-t*.726)*(.094+rng()*.17);
    const A=[q[0]+s*r*.82,q[1]-.61*r,q[2]+.119];
    const B=[q[0]-s*r*.14,q[1]-r*.861,q[2]+.105];
    const C=[q[0]+s*r*1.176,q[1]-1.741*r,q[2]+.148];
    h.tri(q,A,B,pea,foliage);h.tri(A,B,C,j%3?leaf:pea,foliage);
    d.trim(p,q,.021,stem,foliage);
    if(j===3||j===6){
      const U=q[0]+r*s*.71,V=q[1]-.11;
      for(let i=0;i<4;i++){
        const a=i*1.571+.147,m=sin(a),n=cos(a);
        d.tri([U,V,q[2]+.105],[U+.158*m-.076*n,V+.15*n+.074*m,q[2]+.171],[U+.142*m+.083*n,V+.141*n-.073*m,q[2]+.139],lit(i%2?melon:peach,.977),light)
      }
    }
    p=q
 }
}
export function orchidRack({h,q,d,g,room,w,b}){
 const rng=stream(b.key+571),half=w*.5;
 // Seeds at eye level. The blind and lamps sit behind a glazed reveal.
 for(const s of either){
    room.box(s*(half-.56),1.9,-2.336,.106,2.702,2.573,patina,grate);
    for(let i=0;i<4;i++){
       const y=.641+i*.646;
       room.box(s*(half-.648),y,-2.286,.766,.14,2.719,silk,timber);
       room.lamp(s*(half-.772),y+.445,-2.286,.067,.067,2.418,ivory,.729);
       for(let k=0;k<4;k++)spray(d,s*(half-.72),y+.105,-1.37-k*.591,.39,rng,8)
    }
    room.cylinder(s*.947,1.894,-3.459,.075,2.821,brass,metal,8)
 }
 for(let j=0;j<4;j++){
   const y=.743+j*.685;
   room.box(0,y,-3.667,3.966,.144,.733,patina,grate);
   room.lamp(0,y+.071,-3.986,3.793,.407,.123,j%2?0x9cfee5:peach,.524);
   for(let k=-3;k<=3;k++)spray(room,k*.518,y+.08,-3.532,.391,rng,7)
 }
 room.box(-.214,.78,-.718,3.462,.46,.707,0x773f2b,timber);
 room.box(-.214,1.014,-.703,3.631,.067,.832,silk);
 for(let i=0;i<9;i++){
   const x=.386*(i-4)-.231;
   room.cylinder(x,1.146,-.675,.139,.235,i%3?patina:0xb96339,metal,8);
   spray(room,x,1.254,-.675,.32+rng()*.31,rng,9);
   d.box(x+.085,1.319,-.502,.102,.071,.015,ivory)
 }
 // Two lifting posts. Cross heads and the canopy drain into the rear wall.
 const high=14.73,R=half-.194;
 sign(q,'graftRack',0,4.313,.214,3.825,0,1.066,pine,patina);
 for(const s of either){
   const X=s*R;
   h.box(X,9.422,-.131,.451,11.658,.721,patina);
   h.box(X,14.908,-.122,.653,.477,.916,silk);
   q.box(X,14.713,-.146,.701,.115,.984,brass);
   h.box(X,9.144,.247,.269,11.109,.14,silk);
   q.box(X+s*.256,9.124,.115,.091,10.946,.176,iron);
   q.lamp(X-s*.17,9.287,.237,.064,10.298,.075,dewdrop,.981);
   h.box(X,4.083,-.064,.754,.916,.835,iron,grate);
   h.box(X,4.512,-.039,.807,.144,.886,brass);
   h.beam([X,4.59,-.024],[s*3.659,5.869,1.721],.187,.317,silk);
   for(const v of [-.18,-3.702]){
     h.beam([X,10.987,-.076],[s*5.85,high-.96,v],.391,.427,pine);
     h.beam([X,high-.522,-4.713],[s*5.733,high-.986,v],.255,.262,tin);
   }
   h.box(s*4.542,high-.144,-1.648,.156,1.303,7.801,patina);
   for(let j=0;j<3;j++){
     const z=1.766-j*3.44;
     h.beam([0,high-.171,z],[s*6.429,high+.767,z],.193,.216,patina);
     h.beam([s*2.576,14.213,-.12],[s*5.851,high-.021,z],.251,.266,patina)
   }
   h.box(s*4.542,high-.788,-1.646,.414,.117,7.893,silk);
   q.lamp(s*4.542,high-.855,.187,.083,.041,3.798,ivory,.979);
   for(let y of [6.134,9.665,12.437]){
      h.box(X,y,-2.691,.193,.341,5.377,patina);
      q.box(X,y-.148,-2.691,.31,.082,5.471,brass)
   }
 }
 // Eight planes of safety glass make a folded rain roof, with a solid spine.
 const N=8,cap=i=>[-6.34+12.68*i/N,high+.938*Math.abs(i-N*.5)/(N*.5)];
 for(let i=0;i<=N;i++){
   const [x,y]=cap(i);
   h.box(x,y,-1.793,.185,.203,7.936,patina);
   q.box(x,y+.116,-1.813,.112,.127,7.976,silk);
   if(i===N)continue;
   const [X,Y]=cap(i+1);
   h.beam([x,y,2.175],[X,Y,2.175],.164,.19,silk);
   q.beam([x,y-.074,2.287],[X,Y-.074,2.287],.062,.08,lit(dewdrop,1.351),light);
   g.q([x,y,-5.171],[X,Y,-5.171],[X,Y,2.194],[x,y,2.194],0x89c3a3,clear)
 }
 // Hanging troughs. Each pair of rails terminates at a crosshead. Different
 // depths leave two open slots through which the water circuit can be seen.
 function trough(u,y,z,L,depth,level){
   const x=L*.44,front=z+depth*.5;
   h.box(u,y-.146,z,L,.583,depth,pine,grate);
   h.box(u,y-.484,z,L+.134,.114,depth+.071,silk);
   h.box(u,y+.128,z,L+.173,.131,depth+.123,patina);
   h.lamp(u,y-.427,front+.063,L-.125,.072,.077,level===2?dewdrop:peach,1.229);
   q.lamp(u,y-.564,z+.186,L-.474,.053,.448,ivory,.959);
   const n=Math.floor(L/.58);
   for(let j=0;j<n;j++){
      const X=u+((j+.5)/n-.5)*(L-.23);
      q.box(X,y-.152,front+.027,.056,.41,.079,patina);
      const R=(.59+rng()*.42)*(level===0?.978:1.144);
      spray(h,X,y+.124,front-.172,R,rng,13);
      spray(q,X,y+.086,z-.44,R*1.367,rng);
      if(j%2===0) spray(q,X+.053,y+.321,front-.598,R*1.387,rng,14);
      if(level>0||j%2===1)tendril(q,d,X,y+.221,front+.147,.656+rng()*(level===0?.775:1.763),rng);
      if(j%3===2){
        const U=X+.19,H=y+R*.946;
        q.sphere(U,H,front-.014,.119,lit(peach,.881),light,6,1.691);
        d.trim([U,H,front],[X,y,front-.17],.018,stem,foliage)
      }
   }
   for(const s of either){
      const X=u+s*x;
      const stop=high-.138+.147*Math.abs(X);
      for(const a of either){
        const Z=z+a*depth*.438;
        h.cylinder(X,(y+stop)/2,Z,.049,stop-y,silk,metal,6);
        q.cylinder(X,y+.478,Z,.085,.688,brass,metal,7);
        q.box(X,y-.161,Z,.184,.734,.273,iron);
        q.box(X,y-.163,Z+a*.102,.13,.446,.237,brass)
      }
      h.box(X,stop,z,.24,.384,depth+.573,iron);
      h.box(X,stop+.153,-1.674,.179,.217,7.651,patina);
      h.box(X,stop-.063,front+.139,.26,.251,.36,silk);
      q.disk(X,stop-.172,front+.171,.23,.174,patina,metal,11);
      q.disk(X,stop-.172,front+.261,.087,.065,ivory,metal,9)
   }
 }
 trough(0,6.113,1.143,8.475,1.672,0);
 trough(-2.305,9.113,-.867,6.478,1.918,1);
 trough(2.595,11.964,-2.539,6.924,2.57,2);
 // Irrigation manifolds and a rear lighting strip visible from the road.
 for(const s of either){
    h.cylinder(s*5.927,10.124,-4.698,.238,9.245,patina,metal,10);
    for(let j=0;j<4;j++){
       const y=6.776+2.123*j;
       q.cylinder(s*5.927,y,-4.698,.301,.178,silk,metal,10);
       q.box(s*4.789,y,-4.672,2.248,.261,.217,patina);
       q.lamp(s*4.777,y-.147,-4.636,2.142,.091,.17,dewdrop,1.028)
    }
 }
}
