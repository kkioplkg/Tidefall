// Custom crowns for three adjoining blocks. Glazing is always set in a
// vertical extrusion. Sloped members are exposed trusses or roof panels.
const {sin,cos,PI}=Math;
const S=[-1,1],TAU=2*PI;
const mix=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t);
const off=([x,y,z],u,v,w)=>[x+u,y+v,z+w];
export function spires({towers,colours,solid,face,beam,link,floors,section,cap,flange}){
 const {iron,cobalt,alloy,dark,glass,silver,zinc,copper,ruby,brass,teal,cyan,pink,ice}=colours;
 const ember=0xff8845,pearl=0xffddab,lagoon=0x1a5070,aqua=0x65eace;
 const plate=1,vent=2,light=3,opal=5,lounge=6;
 // Laminated box girder with a darker web and raised light strip on one
 // face. The flange direction is fixed along the whole edge of each fold.
 function edge(a,b,normal,w,trim,tint,power=1.22){
    link(a,b,w,iron);
    const f=(p,r)=>p.map((v,j)=>v+normal[j]*r*w);
    for(const s of S)link(f(a,s*.495),f(b,s*.495),w*.463,trim);
    if(tint)link(f(a,.751),f(b,.751),Math.max(.044,w*.172),tint,power);
 }
 function antenna(x,y,z,h,tint){
   solid(x,y+h*.281,z,.419,h*.563,.43,slate);
   solid(x,y+h*.737,z,.143,h*.53,.165,alloy);
   for(const t of [.186,.363,.553,.791,.983]){
     solid(x,y+h*t,z,.477,.164,.456,copper);
     solid(x,y+h*t+.103,z,.484,.043,.469,tint,3,1.35);
   }
   solid(x,y+h+.146,z,.246,.311,.249,ruby,4,2.96)
 }
 const slate=0x354661;
 // A narrow lift core carries the eastern weather station. Its occupied
 // room projects over the central void, leaving the terrace below open.
 {
   const {x,z}=towers[15],Y=84.535,Z=z-2.55;
   const U=(u,h,v)=>[x+u,Y+h,Z+v];
   const X=x+6.56;
   floors(661,X,Z+.094,1.678,5.647,Y,Y+21.733,ice,
     {style:vent,cut:.063,trim:alloy,lit:true,ledges:false});
   const y=Y+15.082,tx=x+2.223;
   floors(662,tx,Z,9.4,6.71,y,y+4.676,aqua,
     {style:lounge,cut:.192,trim:zinc,lit:true,ledges:false});
   const loop=section([y,tx,Z,9.374,6.702,.193]);
   cap(loop,tx,y,Z,dark);flange(loop,tx,Z,.39,.447,alloy,ice,.9);
   const floor=y+4.687;
   solid(tx+.541,floor+.292,Z,5.447,.57,3.724,slate,1);
   solid(tx+.515,floor+.69,Z,4.361,.224,2.882,iron);
   for(let i=0;i<5;i++)solid(tx-.812+i*.673,floor+.907,Z,.26,.228,2.217,alloy,1);
   // A seven-sided break in the skyline, read from the pad and from
   // either side of the air lane. All three vanes have visible thickness.
   for(const s of S){
     const P=(u,h,v=3.961)=>U(u,h,s*v);
     const A=P(-7.026,0,3.147),B=P(-7.026,10.168),C=P(4.61,28.69),D=P(6.943,27.392),E=P(6.943,.026,3.15);
     const n=[0,0,s];
     edge(A,B,n,.52,zinc,aqua,.846);
     edge(B,C,n,.52,alloy,aqua,1.42);
     edge(C,D,n,.581,zinc,ice,1.38);
     edge(D,E,n,.531,alloy,ice,.848);
     const J=P(-5.55,9.663),K=P(4.611,25.886),L=P(5.552,25.061);
     edge(J,K,n,.326,zinc,null);
     edge(K,L,n,.343,zinc,pearl,.65);
     edge(L,P(5.55,.018,3.186),n,.326,zinc,null);
     link(A,P(-5.55,.166,3.146),.521,slate);
     link(P(-5.55,.159,3.146),J,.274,copper);
     link(B,J,.274,copper);
     // Perforated web of fine tie rods in the two parallel diagonals.
     for(let i=0;i<10;i++){
       const a=mix(B,C,i/10),b=mix(B,C,(i+1)/10);
       const c=mix(J,K,i/10),d=mix(J,K,(i+1)/10);
       link(i%2?a:b,i%2?d:c,.112,alloy);
       if(i%2)face(a,b,d,c,lagoon,opal,126+i,1.144);
       if(i%3===0)solid(...off(c,0,.06,s*.237),.179,.36,.133,pearl,3,1.37);
     }
     for(let j=0;j<6;j++){
       const a=mix(E,D,j/6),b=mix(E,D,(j+1)/6);
       const c=mix(P(5.55,.018,3.186),L,j/6);
       link(a,c,.17,alloy);
       link(b,c,.101,zinc);
     }
     link(P(-7.023,8.265),P(-2.112,15.11),.267,0x849aab);
     link(P(6.436,9.41),P(.946,15.11),.27,zinc);
     for(const [u,h]of [[-7.023,.439],[6.936,.366],[-7.026,10.168],[4.61,28.69]]){
       solid(...P(u,h,h<1?3.147:3.961),.82,h<1?.943:.714,.846,iron);
       solid(...P(u,h+.049,(h<1?3.147:3.961)+.447),.648,.143,.088,aqua,3,1.023);
     }
   }
   for(const [u,h]of [[-7.026,10.168],[4.61,28.69],[6.943,27.392]]){
     edge(U(u,h,-3.961),U(u,h,3.961),[-1,0,0],.425,zinc,aqua,1.13)
   }
   // Two crossheads carry the underslung room back to the trusses.
   for(const u of [-2.112,.946]){
     const P=v=>U(u,14.98,v);
     link(P(-3.961),P(3.961),.314,zinc);
     for(const s of S){
       solid(...P(s*3.961),.486,.423,.694,slate);
       solid(...P(s*4.315),.255,.126,.074,pearl,3,.836);
     }
   }
   // Parallel vertical glass fins leave the roof open toward the river.
   for(let i=0;i<5;i++){
     const x=4.92+i*.418;
     const y=28.54-.231*i;
     link(U(x,y,-3.734),U(x,y,3.734),.158,alloy);
     face(U(x,y,-3.561),U(x,y,3.561),U(x,y-.633,3.561),U(x,y-.633,-3.561),lagoon,opal,i,.961)
   }
   antenna(...U(4.86,28.28,2.156),5.543,aqua);
   antenna(...U(5.64,27.919,-1.733),2.76,ice);
 }
 // A sheltered rooftop garden, seen low on the west side. The ridge
 // alternates between amber louvers and open triangles of night sky.
 {
   const {x,z}=towers[14],Y=48.789;
   const U=(u,h,v)=>[x+u,Y+h,z+v];
   const ribs=[[-7.577,5.749],[-4.448,9.427],[-1.117,6.847],[2.741,10.793],[4.131,10.793],[7.678,5.624]];
   for(const s of S){
     const A=(u,h,v=5.983)=>U(u,h,v*s),n=[0,0,s];
     for(const u of [-7.577,7.678]){
        link(A(u,.03),A(u,5.664),.413,slate);
        solid(...A(u,.416),.666,.86,.679,copper);
        solid(...A(u,4.366),.668,.42,.684,zinc);
        link(A(u,.887,6.215),A(u,5.536,6.215),.072,pearl,1.11);
     }
     edge(A(-7.588,4.564),A(7.652,4.564),n,.37,copper,ember,.91);
     ribs.forEach(([u,h],j)=>{
       if(j>0){
         const [r,t]=ribs[j-1],a=A(r,t),b=A(u,h),c=A(r,t-.571),d=A(u,h-.571);
         edge(a,b,n,.245,copper,pearl,1.541);link(c,d,.128,alloy);
         link(A(r,4.614),d,.145,zinc);
         if(j===3||j===1)face(c,d,A(u,4.77),A(r,4.77),0x583b3e,opal,287+j,.53);
       }
       link(A(u,4.54),A(u,h),.145,alloy);
       if(j===1||j===3)solid(...A(u,h+.133),.335,.234,.362,ember,3,1.932);
     })
   }
   for(let i=0;i<ribs.length;i++){
     const [u,h]=ribs[i];
     edge(U(u,h,-5.991),U(u,h,5.991),[0,1,0],.242,copper,ember,.934);
     if(!i)continue;
     const [a,b]=ribs[i-1];
     for(let j=-4;j<=4;j++){
       const p=U(a,b,1.277*j),q=U(u,h,1.277*j);
       link(p,q,.139,alloy);
       if(i===1||i===3||i===4){
         const nd=off(p,0,0,.827),ne=off(q,0,0,.827);
         face(p,q,ne,nd,i===4?brass:0x48333d,i===4?plate:opal,j+i*7,.62);
         link(off(p,0,-.121,.673),off(q,0,-.121,.673),.052,ember,.93);
       }
     }
   }
 }
 // West communications roof. A faceted, rather low control lantern on
 // a full circular gantry provides a round counterpoint to the two folds.
 {
   const {x,z}=towers[13],y=104.042;
   const Z=z-2.887;
   const cols=14;
   floors(664,x,Z,8.694,8.694,y,y+4.667,pearl,{sides:cols,style:lounge,trim:copper,lit:true,
     rails:[0,2,4,6,8,10,12],beacon:[1,7,11],ledges:false});
   for(let j=0;j<cols;j++){
      const a=j*TAU/cols,b=a+TAU/cols;
      const P=(t,r,H)=>[x+r*cos(t),y+H,Z+r*sin(t)];
      const outer=6.19+.286*Math.cos(a*3);
      const next=6.19+.286*Math.cos(b*3);
      face(P(a,4.18,4.734),P(b,4.18,4.734),P(b,next,5.136),P(a,outer,5.136),slate);
      face(P(a,outer,5.136),P(b,next,5.136),P(b,next,5.626),P(a,outer,5.626),copper,vent,j);
      link(P(a,outer,5.176),P(b,next,5.176),.087,ember,1.463);
      link(P(a,4.189,.421),P(a,outer,5.204),.162,alloy);
      link(P(a,outer,5.62),P(b,next,5.62),.145,zinc);
      if(j%3===1)link(P(a,4.249,1.06),P(a,outer,4.837),.058,brass,1.09);
   }
   for(const h of [5.79,6.938]){
     const loop=section([y+h,x,Z,6.273,6.273],cols);
     cap(loop,x,y+h,Z,slate);flange(loop,x,Z,.177,.91,alloy,brass,.81)
   }
   antenna(x,y+6.862,Z,7.611,ember);
 }
}
