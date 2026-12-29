import {Part,PI,tau,S,lamp,lerp,footprint,metal,light,lampGlass,glass,glazing,facade,grate,tile,concrete,timber,leaf,water,
  night,ink,iron,slate,alloy,bronze,copper,brass,stone,sandstone,silver,cream,indigo,enamel,teak,
  orange,peach,rose,lavender,gold,pearl,sky,mint,ice} from './auric-kit.js';
import {carriageway} from './auric-road.js';
const {axis:z,half:r}=carriageway;
const {sin,cos,abs,min,max}=Math;
// The two gatehouses are different in plan as well as silhouette. A
// bronze clock case and a stack of shifting glazed decks face along Union.
function tower({h,q,d,bulb},west){
 const x=west?-232.168:-35.976,a=west?1:-1;
 const tint=west?peach:mint,cap=west?bronze:alloy,skin=west?stone:indigo;
 const base=5.31;
 h.podium(footprint(x,z,10.253,16.43,.811),4.834,.927,skin,cap);
 for(let s of S){
   const Z=z+s*6.314;
   h.podium(footprint(x,Z,9.697,3.619,.649),2.117,2.891,iron,skin,concrete);
   h.box(x+a*4.797,3.766,Z,.173,1.925,2.358,cap,grate);
   h.led(x+a*4.911,4.599,Z,.056,.141,1.958,pearl,1.722)
 }
 const flank=(level,cx,cz,w,b,H,count,tone,n)=>{
    const shape=footprint(cx,cz,w,b,.92);
    h.podium(shape,level-.191,.282,cap,skin);
    h.podium(shape,level+H-.364,.383,skin,cap);
    for(let j=0;j<shape.length;j++){
       const A=shape[j],B=shape[(j+1)%shape.length],L=Math.hypot(A[0]-B[0],A[1]-B[1]);
       const v=([u,t],y)=>[u,y,t],u=Math.round(L/1.377),i=n*6+j;
       h.plane(v(A,level),v(B,level),v(B,level+H),v(A,level+H),lamp(tone,.545),facade,[[i,0],[i+u,0],[i+u,count],[i,count]]);
       for(let s=0;s<u;s++){
         const [X,Z]=lerp(A,B,s/u);
         q.box(X,level+H*.5,Z,.187,H,.146,cap);
       }
       for(let r=1;r<count;r++)h.strip(A,B,level+H*r/count,.186,.251,slate);
       if(j%2===0)h.strip(A,B,level+H-.229,.08,.326,lamp(tone,1.18),light)
    }
 };
 if(!west){
   let y=5.686;
   for(const [i,s] of [1,-1,1,0].entries()){
      let W=8.766-i*.641,D=14.441-i*1.812,X=x+s*.827,Z=z-s*1.091;
      flank(y,X,Z,W,D,6.126,2,i===2?rose:ice,i);
      const w=W+1.266,g=X+a*w*.5;
      h.podium(footprint(X,Z,w,D+.934,.826),y+5.851,.389,alloy,slate);
      h.led(g+.048*a,y+5.937,Z,.132,.117,D-.536,i%2?mint:ice,1.361);
      for(let k of S){
        h.beam([g, y+6.007,Z+k*(D*.5-.519)],[X-a*.692,y+6.036,Z+k*(D*.5+.479)],.261,.177,slate);
        h.box(g-a*.136,y+5.266,Z+k*(D*.5-.463),.237,1.481,.377,bronze)
      }
      y+=6.293
   }
   h.box(x,y+.417,z,4.372,.898,6.184,iron,grate);
   for(let i of S){
      h.box(x+1.484*i,y+1.174,z+.77*i,.267,2.46,.203,brass);
      h.led(x+1.484*i,y+2.48,z+.77*i,.229,.18,.203,rose,1.762)
   }
   for(let i=0;i<=6;i++)h.box(x,y+.927,z+(i-3)*.847,3.824,.142,.341,brass)
 }else{
   flank(5.671,x,z,8.647,14.579,6.411,2,peach,3);
   flank(12.105,x,z,7.814,11.132,9.337,3,gold,5);
   const X=x+a*4.645,Y=11.926;
   // The pendulum house has a fully machined rosette with open petals.
   h.box(X-.128,Y,z,1.416,10.582,8.337,iron,grate);
   for(let s of S){
     h.box(X+.697,Y,z+s*4.027,.547,11.262,.57,bronze);
     h.led(X+.995,Y,z+s*4.027,.076,11.054,.154,gold,1.71)
   }
   function dial(R,T){return [X+1.189,Y+R*cos(T),z+R*sin(T)]}
   for(let j=0;j<40;j++){
      const t=tau*j/40;
      h.trim(dial(3.686,t),dial(3.686,t+tau/40),.122,brass);
      h.trim(dial(1.91,t),dial(1.91,t+tau/40),.091,lamp(pearl,2.017),light);
      q.trim(dial(j%5?3.288:2.871,t),dial(3.571,t),.12,lamp(peach,1.681),light);
      if(j%5===0){
         h.beam(dial(.326,t),dial(1.786,t+.266),.128,.223,copper);
         h.trim(dial(.913,t),dial(1.786,t+.266),.086,lamp(orange,1.912),light)
      }
   }
   h.sphere(X+1.26,Y,z,.517,lamp(gold,2.25),light,12);
   for(let i=0;i<4;i++){
      let H=21.47+i*1.284;
      h.podium(footprint(x,H*.024+z,8.71-i*1.475,10.941-i*1.214,.671),H,1.277,bronze,iron);
      h.led(x+4.391-i*.7375,H+.951,z+.58,.079,.119,8.081-i*1.214,peach,1.936)
   }
   h.cylinder(x,28.173,z,.104,4.314,alloy,metal,8);
   h.sphere(x,30.43,z,.187,lamp(rose,2.017),light,7)
 }
 bulb(x+a*6.742,7.274,z,tint,3.97,8.43,11.15,9.111)
}
function arch({h,q,d,g,bulb,agave},west){
 const parts=[h,q,d,g].map(m=>[m,m.v.length]),rise=west?5.773:0;
 const x=west?-215.36:-68.763;
 const c=west?bronze:enamel,o=west?peach:mint,T=lamp(o,1.733);
 // Twin lattice bents straddle all four road strips. The glazed gangway
 // jogs at the roof so the underside can be seen from across the junction.
 const v=(b,k,u,y)=>[x+b*k,y,z+u];
 for(let s of S){
    const u=z+s*5.958;
    h.podium(footprint(x,u,4.943,1.784,.376),2.526,.485,slate,c);
    for(let a of S){
       const X=x+a*1.882;
       h.box(X,5.351,u,.498,4.923,.791,c);
       h.led(X+a*.266,5.131,u,.073,3.261,.219,pearl,1.637);
       const P=(y,w)=>[X,y,z+w*s];
       const U=P(5.253,5.958),V=P(8.498,2.862);
       h.beam(U,V,.417,.339,c);
       q.trim(P(5.796,5.956),P(8.573,3.355),.082,T,light);
       h.box(X,8.301,z+s*3.397,.471,.466,7.073,slate);
       q.led(X+a*.251,8.367,z+s*3.397,.074,.063,6.574,o,1.156)
    }
    bulb(x,6.209,u-s*1.467,o,2.747,6.83,7.297,6.477)
 }
 h.box(x,8.615,z,4.394,.231,14.349,c);
 h.box(x,8.904,z,4.031,.42,14.043,iron);
 h.podium(footprint(x,z,4.818,14.839,.48),11.915,.296,c,alloy);
 h.box(x,11.814,z,4.101,.167,13.988,slate,grate);
 // A garden runs through the centre, leaving an aisle next to the glass.
 for(let j=-3;j<=3;j++){
    const Z=z+j*1.873;
    h.box(x,9.351,Z,1.31,.447,1.794,west?teak:enamel,timber);
    q.box(x,9.579,Z,1.43,.069,1.846,brass);
    for(let k=-1;k<=1;k++)agave(d,x+k*.317,9.607,Z+k*.597,.918+.146*cos(j+k),j*9+k);
    h.box(x,11.623,Z,1.464,.162,.34,bronze);
    h.led(x,11.52,Z,1.34,.069,.278,pearl,2.017);
    if(j%2===0){
       h.box(x,10.663,Z,.093,2.196,.106,brass);
       for(let s of S){
         q.box(x+s*1.463,9.297,Z,.466,.261,.876,indigo);
         d.box(x+s*1.463,9.472,Z,.488,.106,.947,teak,timber)
       }
    }
 }
 for(let s of S)bulb(x,10.45+rise,z+3.84*s,o,2.984,5.149,4.872,8.149);
 for(let a of S){
    const X=x+a*2.017;
    for(let k=-3;k<=3;k++){
       h.box(X,10.468,z+k*2.216,.166,2.836,.159,c);
       q.box(x,11.593,z+k*2.214,4.029,.231,.079,bronze);
       if(k<3){
         const v=z+(k+.5)*2.218;
         g.plane([X,9.095,v-1.107],[X,9.095,v+1.107],[X,11.791,v+1.107],[X,11.791,v-1.107],ice,glass);
         q.box(X,9.301,v,.136,.382,2.067,indigo,grate);
         d.box(X,11.013,v,.078,.044,2.199,brass);
         q.led(X+.104*a,11.322,v,.054,.117,1.927,pearl,1.98);
         q.beam([X+.189*a,9.088,z+k*2.218],[X+.189*a,11.798,z+(k+1)*2.218],.143,.161,alloy)
       }
    }
    h.box(X,9.711,z,.283,.253,13.926,slate);
    h.led(X+a*.391,12.041,z,.072,.062,13.467,o,1.523);
    for(let s of S){
       h.trim(v(a,1.944,s*6.79,12.236),v(a,1.944,s*5.021,14.166),.193,c);
       h.trim(v(a,1.944,s*5.021,14.166),v(a,1.944,0,12.214),.193,c);
       d.trim(v(a,1.944,s*5.021,14.166),v(a,1.944,s*5.021,12.208),.124,bronze)
    }
 }
 for(let a of S){
    const J=a===-1?7.834:west?11.969:11.354;
    h.box(x,10.368,z+a*6.982,4.076,2.896,.297,c);
    h.box(x,10.412,z+a*6.978,2.896,2.692,.32,slate,glazing);
    for(let i of S){
       const X=x+i*1.816;
       q.box(X,10.427,z+a*(6.982+J)*.5,.212,2.942,J-6.741,indigo,glazing);
       q.led(X+i*.089,11.364,z+a*(6.982+J)*.5,.124,.107,J-6.743,pearl,1.608)
    }
    h.box(x,8.938,z+a*(6.982+J)*.5,3.912,.374,J-6.744,iron);
    h.box(x,11.874,z+a*(6.982+J)*.5,3.973,.221,J-6.745,slate);
    h.led(x+a*.388,7.962,z,1.079,.11,3.311,pearl,1.153)
 }
 // Raise the western span above the line of sight to the clock. Lengthen
 // each support at the same pair of end vertices, without bending the truss.
 if(rise)for(let [m,first]of parts){
    for(let k=first+1;k<m.v.length;k+=3)if(m.v[k]>4.419)m.v[k]+=rise
 }
}
export function beacons(work,west){
 const parts=[work.h,work.q,work.d,work.g].map(m=>[m,m.v.length]);
 tower(work,west);
 // The Meridian walkway now runs below the west clock. Stretch the pier
 // tops only. Both original feet remain seated on the canal abutments.
 if(west)for(const [o,i] of parts)for(let j=i+1;j<o.v.length;j+=3)if(o.v[j]>4.704)o.v[j]+=5.235;
 arch(work,west)
}
