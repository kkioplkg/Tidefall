import {Part,iron,ink,night,slate,alloy,silver,bronze,copper,brass,stone,enamel,
   gold,peach,pearl,sky,mint,ice,metal,concrete,glazing,light,grate,lamp,tau,S} from './auric-kit.js';
import {rail,deck,lip,stops,street} from './crosstown.js';
const {sin,cos,PI}=Math;

// The guideway, its landing beacons and the crown are visible from the
// two lifts. The span between the stations opens onto the light garden.
export function viaduct({add,bulb,block}){
 const h=new Part(),q=new Part();
 const [w,e]=stops,c=(w+e)/2,L=e-w+23.648,Y=deck-1.226;
 // Two real kerbs remain, with the new island promenade between them.
 block(-193.464,-150.86,-525.5,-524.84);
 block(-193.464,-150.86,-517.748,lip+.1);
 block(-146.19,-103.27,-525.5,lip+.1);
 // The avenue runs beneath this continuous load-spreading slab.
 h.box(c,street-.095,rail+.677,L,.188,4.283,iron,concrete);
 h.box(c,Y-.514,rail,L,1.011,3.872,iron);
 h.box(c,Y-.042,rail,L,.083,3.97,slate,grate);
 h.box(c,Y-1.057,rail,L,.25,3.409,alloy);
 const P=lamp(pearl,.972),B=lamp(sky,1.647),G=lamp(peach,1.824);
 for(const s of S){
   const z=rail+1.961*s;
   h.box(c,Y-.786,z,L,.307,.168,night);
   h.box(c,Y-.185,z,L,.178,.096,bronze);
   h.led(c,Y-.441,z,L,.054,.089,s===1?peach:sky,1.563);
   for(const dz of [-.44,.44]){
      h.box(c,Y+.026,rail+s*.92+dz*.542,L,.095,.085,ink)
   }
   for(const [y,wd,ht,col] of [[.117,.206,.061,alloy],[.197,.068,.113,bronze],[.275,.164,.064,silver]]){
      h.box(c,Y+y,rail+s*.913,L,ht,wd,col)
   }
   for(let j=-32;j<=32;j++){
      const x=c+j*1.367;
      if(s===1)q.box(x,Y+.046,rail,.153,.082,3.77,iron);
      q.box(x,Y-.511,z+s*.051,.119,.99,.113,slate);
      if(j%3===0){
         q.box(x,Y+.12,z,.095,.545,.088,bronze);
         q.led(x,Y+.387,z,.118,.082,.117,sky,1.537)
      }
   }
   // Buffer racks, with recessed contact strips and clearance for the nose.
   const a=c+s*(L/2-.561);
   for(const dz of S){
      h.box(a,Y+.829,rail+dz*.914,.68,1.786,.526,iron);
      h.box(a-s*.459,Y+1.298,rail+dz*.914,.467,.579,.547,bronze);
      h.box(a-s*.701,Y+1.298,rail+dz*.914,.093,.483,.541,night);
      h.led(a-s*.049,Y+1.737,rail+dz*.914,.491,.085,.426,0xff4a49,2.4)
   }
 }
 // Paired triangular bents separate three shallow brass vaults.
 const A=w+9.528,J=e-9.528,H=(J-A)/3,front=rail+1.821;
 for(const s of S){
    const w=(J-A)/2-2.315,mid=c+s*(2.315+w/2);
    h.box(mid,street+.291,front,w,.582,.268,ink,concrete);
    h.box(mid,street+1.167,front,w,.063,.086,brass);
 }
 for(let j=0;j<=19;j++){
    const a=A+(J-A)*j/19;if(Math.abs(a-c)<2.35)continue;
    h.box(a,street+.863,front,.074,.655,.092,bronze)
 }
 for(let j=0;j<=3;j++){
    const x=A+H*j;
    h.box(x,street+2.201,rail,1.267,4.426,3.56,slate,concrete);
    h.box(x,street+.159,rail,1.754,.433,3.934,brass);
    h.box(x,street+.836,rail,1.564,1.064,3.826,iron,concrete);
    for(const s of S){
       if(j===0&&s<0||j===3&&s>0)continue;
       h.beam([x+s*.128,street+1.292,rail],[x+s*4.187,Y-1.087,rail],.827,3.286,iron);
       for(const t of S){
          const z=rail+1.744*t;
          h.beam([x+s*.132,street+1.156,z],[x+s*4.517,Y-1.031,z],.214,.247,bronze);
          h.beam([x+s*.263,street+1.033,z+t*.124],[x+s*4.776,Y-1.036,z+t*.124],.048,.047,s===1?B:G,light)
       }
    }
    h.box(x,Y-1.497,rail,8.184,.704,3.77,iron);
    h.led(x,street+2.478,front+.016,.145,3.012,.137,j%2?peach:sky,2.166);
    bulb(x,7.31,front+.7,j%2?peach:sky,.838,4.896,3.736,4.978)
 }
 // Each vault has a separate duct, cable rack and a slender front fascia.
 for(let j=0;j<3;j++){
   const x=A+H*(.5+j);
   for(let i=0;i<5;i++){
      const X=x+(i-2)*.624;
      q.box(X,Y-1.154,front-.213,.327,.144,.329,bronze);
      q.led(X,Y-1.239,front-.213,.243,.063,.304,pearl,1.762)
   }
   for(const z of [rail-1.14,rail+.237,rail+1.151]){
      q.rail([x-H*.5,Y-1.272,z],[x+H*.5,Y-1.272,z],.134,bronze,metal,8);
      for(let i=-2;i<=2;i++)q.box(x+i*2.329,Y-1.271,z,.144,.334,.322,iron)
   }
   for(let s of S){
     const z=rail+s*1.966;
     h.box(x,Y-1.135,z,H-.197,.244,.23,slate);
     for(let i=-5;i<=5;i++){
       q.box(x+i*.652,Y-.796,z+s*.141,.443,.184,.117,i%2?brass:alloy)
     }
   }
   bulb(x,9.417,front,pearl,.48,5.4,6.8,6.4)
 }
 add(h,'11 · aqueduct and buffers',238);
 add(q,'11 · copper chord',102)
}
