import {Part,footprint,PI,tau,S,lamp,lerp,nudge,iron,ink,night,slate,alloy,silver,bronze,copper,brass,
  sandstone,stone,cream,enamel,teak,indigo,orange,peach,gold,pearl,sky,mint,ice,rose,lavender,
  metal,timber,concrete,tile,glazing,light,grate,facade} from './auric-kit.js';
const {cos,sin,hypot,max,min}=Math;
// Each block has a fixed address, stepped floors and a specific roof.
// Heights stop at the underside of the main tower system, preserving
// the sight line to the gold lifts and the river from the eighth deck.
import {setback,civicRoofs,conservatoryWalls} from './auric-roofs.js';
import {opaque} from './north-visibility.js';
export function crossedStreets({add,bulb,scene}){
 const barrier=opaque(scene);
 const land=new Part(),mark=new Part();
 // Separate bases beneath the mall, canal viaduct and exchange.
 land.box(-139,.317,-488.34,206,3.583,83.917,slate,concrete);
 for(const [x,z,w,d]of [[-138.17,-489.34,202.54,81.09],[-236,-428.92,25,58],[-39,-452,22,96]]){
    land.box(x,1.712,z,w,.71,d,slate,tile);
    land.box(x,2.052,z,w+.21,.155,d+.18,iron,concrete)
 }
 // The north bank of the interurban right of way, behind the towers.
 land.box(-139.77,1.523,-544.14,229.2,2.46,30.79,iron,tile);
 for(let [x,w] of [[-211.24,34.936],[-70.224,63.346]])land.box(x,2.271,-529.642,w,.853,7.63,stone,concrete);
 for(const k of [-1,1]){
    const u=k<0?-225.08:-48.689;
    for(const [a,b,c,d] of [[u,-432.5,4.23,52.3]]){
      land.box(a,2.166,b,c,.054,d,night);
      for(let s of S){
        land.box(a+s*(c*.5+.174),2.294,b,.336,.304,d,alloy);
        for(let j=0;j<d/3;j++){
           mark.led(a+s*(c*.5+.18),2.452,b-d*.5+j*3+.917,.143,.021,1.321,j%5?gold:sky,j%5?.39:.933)
        }
      }
    }
 }
 for(const s of S){
    const x=s<0?-231.15:-42.674;
    for(let j=0;j<7;j++){
      const Z=-443.62+j*6.943;
      land.box(x-s*3.937,2.957,Z,.352,1.739,2.276,bronze);
      land.box(x-s*3.561,3.843,Z,.936,.199,2.36,slate);
      land.led(x-s*3.246,3.951,Z,.222,.03,1.553,s<0?peach:mint,.65)
    }
 }
 add(land,'principal service roads',Infinity);add(mark,'kerb markers',125);
 function quarter(name,yard){
   let h=new Part(),d=new Part(),r=new Part(),g=new Part();
   function lintel(a,b,y,H,D,c,k=metal){h.strip(a,b,y,H,D,c,k)}
   function building(x,z,width,depth,stages,key,theme=0,base=2.148){
     const hues=[peach,mint,sky,pearl,lavender,gold,rose],tone=hues[theme%hues.length];
     const cap=[indigo,enamel,slate,bronze,iron,stone,indigo][theme%7];
     const frame=theme%3===0?bronze:theme%3===1?alloy:slate;
     let y=base,loop,H,top;
     function wing(cx,cz,w,D,floors,step,shape){
       const size=floors*3.317;
       const a=min(2.478+step*.21,w*.177,D*.177);
       let poly;
       if(shape===1)poly=Array.from({length:10},(_,j)=>{
           const t=-tau*(j+.5)/10;
           return [cx+cos(t)*w*.5,cz+sin(t)*D*.5]
       });
       else if(shape===2){
          poly=[[.0,.5],[.5,.24],[.5,-.39],[.23,-.5],[-.5,-.277],[-.5,.232]].map(([u,v])=>[cx+w*u,cz+D*v])
       }else poly=footprint(cx,cz,w,D,a);
       const out=(P,m)=>[P[0]+(P[0]-cx)*m/w,P[1]+(P[1]-cz)*m/D];
       const rise=y+size;
       h.podium(poly.map(p=>out(p,.541)),y-.112,.46,frame,iron);
       h.podium(poly.map(p=>out(p,.62)),rise-.363,.396,cap,slate,metal);
       for(let j=0;j<poly.length;j++){
          const p=poly[j],q=poly[(j+1)%poly.length];
          if(step===0||cz> -451)barrier(p,q,y,rise);
          const w=hypot(q[0]-p[0],q[1]-p[1]);
          const v=(P,e)=>[P[0],e,P[1]],A=m=>out(p,m),B=m=>out(q,m);
          const n=max(1,Math.round(w/(1.447+.126*(key%4))));
          const salt=(key*3+j*2+step*19)%137;
          const tint=lamp(tone,.417+.033*(j%5));
          h.plane(v(p,y),v(q,y),v(q,rise),v(p,rise),tint,facade,
            [[salt,0],[salt+n,0],[salt+n,floors],[salt,floors]]);
          const [u,U]=A(.171);
          h.box(u,y+size*.5,U,.319,size,.327,frame);
          if((j+key)%4===1)h.box(...v(A(.523),y+size*.548),.07,size*.767,.066,lamp(tone,1.105),light);
          if((j+key)%3||shape!==0)lintel(A(.528),B(.528),rise-.293,.073,.197,lamp(tone,.69),light);
          for(let k=1;k<floors;k++){
             const b=y+k*3.317;
             if(k%3===0)lintel(A(.137),B(.137),b,.236,.341,frame);
             else d.strip(A(.12),B(.12),b,.177,.196,iron);
             if(!step&&k===1){
               lintel(A(.31),B(.31),b-.119,.321,.739,frame);
               lintel(A(.941),B(.941),b-.168,.059,.131,lamp(tone,.988),light)
             }
          }
          // Outside brackets and a second row of vertical sun fins.
          if(w>4.676){
            const count=Math.max(2,Math.round(w/3.451));
            for(let i=1;i<count;i++){
              const p=lerp(A(.172),B(.172),i/count);
              d.box(p[0],y+size*.5,p[1],.128,size,.187,frame);
              if(key%3===2){
                const q=lerp(A(.483),B(.483),i/count);
                d.strip(p,q,y+size*.5,size-.831,.132,bronze)
              }
            }
          }
          if(j%3===0){
            const t=lerp(A(1.3),B(1.3),.61);
            bulb(t[0],y+2.31,t[1],tone,.761,w*.47+1.195,5.22,5.012)
          }
       }
       if(z< -535&&(!step||step===stages.length-1&&x> -132))setback(h,r,poly,cx,cz,rise,!step&&x< -98);
       if(z< -540&&x< -100&&key===3&&step>0)conservatoryWalls(h,r,g,poly,cx,cz,step,y,floors);
       loop=poly;H=rise;top=[cx,cz,w,D];
       y=rise
     }
     for(let [j,[n,u=0,v=0,w=1,D=1,type=0]] of stages.entries())wing(x+u,z+v,width*w,depth*D,n,j,type);
     const [X,Z,W,D]=top;
     if(z< -540&&x< -100){
        civicRoofs({h,d:r,g,poly:loop,X,Z,Y:H+.034,key});return
     }
     const a=min(W,D)*.26;
     // Secondary roofs are read from in flight, the bridge, and the deck.
     // The drum, saw-tooth, relay and herb terraces break up the roof line.
     switch(key%4){
       case 0:{
          h.cylinder(X,H+.714,Z,a,1.423,iron,grate,14);
          h.cylinder(X,H+1.547,Z,a+.147,.267,alloy,metal,14);
          h.cylinder(X,H+1.712,Z,a*.772,.16,enamel,glazing,14);
          h.ring(X,H+1.531,Z,a+.186,.07,lamp(tone,1.17),light,14,4,'y');
          for(let j=-2;j<=2;j++)r.box(X+j*a*.239,H+1.816,Z,.112,.117,(1.33-j*j*.088)*a,alloy);
          break
       }
       case 1:{
          for(let j=-1;j<=1;j++){
            const u=X+j*W*.238,b=H+1.418;
            h.box(u,H+.771,Z,W*.206,1.54,D*.585,cap,grate);
            const p=(s,k)=>[u+k*W*.11,b+(k+1)*.416,Z+s*D*.31];
            h.q(p(-1,-1),p(-1,1),p(1,1),p(1,-1),enamel,glazing);
            for(let s of S)h.tri(p(s,-1),p(s,1),[u+W*.11,b,Z+s*D*.31],iron);
            h.box(u+W*.108,b+.39,Z,.092,.82,D*.623,alloy);
            r.led(u+W*.114,b+.813,Z,.102,.08,D*.574,tone,.71)
          }
          break
       }
       case 2:{
          h.box(X,H+.738,Z,W*.633,1.47,D*.418,slate,grate);
          for(let s of S){
             const u=X+s*W*.176;
             h.box(u,H+2.284,Z,1.31,1.589,1.34,iron);
             h.box(u,H+4.116,Z,.153,5.027,.164,alloy);
             h.led(u,H+6.613,Z,.277,.245,.266,rose,1.797);
             for(let i=0;i<3;i++)r.box(u,H+3.135+i*.78,Z,1.163-i*.193,.117,.117,brass);
          }break
       }
       default:{
          h.box(X,H+.121,Z,W*.755,.242,D*.574,bronze);
          for(let k of S){
             h.box(X,H+.613,Z+k*D*.201,W*.677,.796,.718,enamel,concrete);
             h.led(X,H+.858,Z+k*D*.201+k*.394,W*.644,.109,.038,peach,.514);
             for(let j=-3;j<=3;j++)r.sphere(X+j*W*.088,H+1.323,Z+k*D*.205,.577,j%2?0x578168:0x395461,9,6,1.21,.94);
          }
       }
     }
   }
   yard(building,h,d,r);
   add(h,name,Infinity);add(d,name+' · fins',112);add(r,name+' · roof lights',g.f.length?214:157);
   if(g.f.length)add(g,name+' · conservatory',202,{glass:true})
 }
 quarter('Arc light · west',B=>{
   B(-236.3,-405.426,14.36,6.387,[[2],[1,-1.24,.18,.791,.721,1]],1,3);
   B(-236.52,-440.623,15.38,15.596,[[4],[3,.72,.76,.881,.671,2]],2,0);
   B(-233.47,-461.76,18.54,18.62,[[4],[3,.62,-.3,.836,.851],[1,-.473,-.18,.593,.543]],6,4);
   B(-233.47,-484.4,14.02,16.814,[[3],[2,0,.995,.794,.679,1]],7,2);
   B(-233.75,-499.875,11.09,9.751,[[3]],4,3);
   B(-210.13,-466.18,19.27,24.354,[[2],[3,.761,-.199,.81,.91,1],[2,1,-2.78,.647,.644,1]],3,0)
 });
 quarter('Library row · east',B=>{
   B(-38.33,-405.054,13.93,5.328,[[2],[1,-.37,-.143,.897,.723]],4,2);
   B(-37.63,-442.278,13.43,16.406,[[4],[2,.132,-.81,.89,.767,1]],3,1);
   B(-39.63,-468.44,14.17,24.62,[[3],[2,0,1,.874,.815]],6,1);
   B(-37.861,-497.38,14.18,23.671,[[3],[2,-.61,2.568,.818,.58,2]],1,3);
   B(-63.577,-468.46,18.464,24.989,[[2],[3,.71,.73,.89,.81],[2,.991,2.129,.71,.618,2]],7,2);
   B(-61.836,-497.641,20.268,23.161,[[3],[4,-.341,.49,.89,.82,1],[2,0,.59,.707,.64,1]],4,4);
   B(-87.3,-464.35,19.27,17.523,[[2],[2,-.367,-.756,.874,.813,2]],2,0);
   B(-87.971,-493.483,19.946,27.141,[[4],[3,.76,-2.863,.838,.776],[2,2.174,-4.929,.638,.58]],5,3)
 });
 quarter('Union · North Gallery',B=>{
   // The northern face of the two sunken avenues is the support for each
   // transfer gallery. The setback leaves a clear channel for the gold lift.
   B(-216.399,-529.795,18.254,7.473,[[6],[2,-1.213,.354,.779,.826,2],[1,-1.649,.539,.584,.621,1]],7,0,2.638);
   B(-202.117,-529.067,8.828,5.834,[[3],[1,.692,.368,.651,.747]],1,3,2.714);
   B(-90.717,-533.194,15.381,12.694,[[2],[2,-.794,-.452,.858,.783,1]],4,3,2.721);
   B(-71.174,-529.192,19.437,6.633,[[5],[2,1.236,.566,.692,.713,2]],1,1,2.517);
   B(-49.213,-529.746,12.452,6.126,[[4],[2,-.939,-.276,.878,.681]],0,6,2.672)
 });
 quarter('Northern rim',B=>{
   B(-132.61,-544.68,14.16,26.73,[[3],[4,0,.16,.867,.724,2],[2,.93,1.22,.64,.573,2]],3,2,2.863);
   B(-110.36,-544.57,20.51,27.74,[[5],[4,1.68,-2.91,.767,.711,1]],1,4,2.863);
   B(-88.766,-550.13,17.8,18.72,[[4],[2,-.914,1.39,.75,.736,2]],2,0,2.863);
   B(-64.528,-547.7,19.721,28.219,[[3],[3,.693,.22,.883,.896]],4,1,2.863);
   B(-38.32,-547,19.362,21.517,[[3],[1,-.22,.83,.807,.679]],7,6,2.863)
 })
}
