// Distinctive outfits for four of the original walking routes. Each cut
// has one featured resident. Share the stage flag with the musician on
// cut zero, keeping the existing bit field, material and instance lists.
const {cos,sin,PI,abs,min,max}=Math;
const cloth=0,leather=1,alloy=2,led=4,rib=8,suede=9;
const shell=0,shirt=1,contrast=3,signal=4;
const ink=0x131521,coal=0x252335,brass=0xc18c53,bright=0xefcb84,steel=0x727788;
const nickel=0xb7babd,linen=0xf2e1c8,mint=0x6ee2c5,lagoon=0x224957,ochre=0xc08438;
const sides=[-1,1];
// Use eight shared corners for the small controls. Reserve bevels for
// prominent silhouettes such as the camera body.
function fitting(g,c,m,x,y,z,w,h,d,rot=null,k=.35,n=10){
 if(g.fine&&min(w,h,d)>=14&&max(w,h,d)>=54){
  g.box(c,m,x,y,z,w,h,d,rot,k,n);
  return;
 }
 const [a,b,f]=rot||[0,0,0],ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cf=cos(f),sf=sin(f);
 g.grid(4,2,true,(i,j)=>{
  const X=(i===0||i===3?-.5:.5)*w,Y=(i<2?-.5:.5)*h,Z=(j-.5)*d;
  const u=X*cf-Y*sf,v=X*sf+Y*cf,z2=sa*v+ca*Z;
  g.point(x+u*cb+sb*z2,y+ca*v-sa*Z,z-u*sb+cb*z2,c,m,i<2?.81:1);
 },true);
}
function ribbon(g,path,width,col,material=leather,edge=null){
 const side=(p,k)=>[p[0]+k*width*.5,p[1],p[2]];
 for(let j=1;j<path.length;j++){
  const a=path[j-1],b=path[j];
  g.quad(col,material,[side(a,-1),side(a,1),side(b,1),side(b,-1)],.91+.075*sin(j));
 }
 if(edge&&g.fine){
  for(let j=1;j<path.length;j++){
   const a=path[j-1],b=path[j];
   const trim=(p,s)=>[p[0]+.41*width+s,p[1]+(p[1]>456?1:0),p[2]+Math.sign(p[2])];
   g.quad(edge,material,[trim(a,-.9),trim(a,.9),trim(b,.9),trim(b,-.9)]);
  }
 }
}
function button(g,x,y,z,r,c=brass,kind=alloy){
 disk(g,x,y,z-2,r,r,3,c,kind,g.fine?7:5,true);
}
function disk(g,x,y,z,r0,r1,l,c,m=alloy,n=g.fine?15:8,cap=false,side=0){
 if(!g.fine)n=min(n,g.near?8:6);
 const start=g.p.length/3,shallow=cap&&l<r1*.14;
 g.grid(n,shallow?1:2,true,(j,k)=>{
  const a=2*PI*j/n,r=(shallow||k)?r1:r0,v=(shallow||k)?l:0;
  const u=r*cos(a);
  g.point(x+(side?side*v:u),y+r*sin(a),z+(side?-side*u:v),c,m,k||shallow?1:.87);
 });
 if(cap){
  const end=start+(shallow?0:n);
  for(let i=1;i<n-1;i++)g.indices.push(end,end+i,end+i+1);
 }
}
function binding(g,points,width,c,m=leather){
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],top=p=>[p[0],p[1]+width,p[2]];
  g.quad(c,m,[a,b,top(b),top(a)]);
 }
}
function curve(g,points,c,m,r){
 const path=[points[0]];
 for(let i=1;i<points.length;i++){
  const a=points[max(0,i-2)],b=points[i-1],d=points[i],e=points[min(points.length-1,i+1)];
  if(g.fine)path.push(a.map((v,j)=>(9*b[j]+9*d[j]-v-e[j])*.0625));
  path.push(d);
 }
 g.cord(c,m,path,r,4);
}
function tess(g){
 const {fine,near,front,back}=g;
 const lining=0x512a38,y=317;
 const lapel=[[264,-16,16,6],[329,-29,29,8],[397,-47,47,8],[434,-57,57,8],[458,-52,52,8],[479,-43,43,10],[493,-34,34,10]];
 g.panel(shirt,rib,near?lapel:[lapel[0],lapel[3],lapel[6]],front,near?6:3);
 // Storm flap crossing above the camera, two-tone binding and sewn eyelets.
 for(const s of sides){
  const facing=[[259,3,11],[322,9,37],[363,24,61],[395,33,69],[409,42,58],[416,39,85],[441,48,92],[465,41,77],[482,42,62]]
   .map(([y,x,b])=>[y,s*x,s*b,12]);
  if(near){
   g.panel(0x935a3a,suede,facing,front,fine?4:2,1.07);
   const flap=[[369,124,133],[374,97,141],[391,96,148],[395,96,143]];
   g.panel(0xb6895f,suede,flap.map(([v,a,b])=>[v,a*s,b*s,6]),front,fine?3:2);
   const corner=[[33,103,118,28],[48,106,128,24],[76,121,139,23],[97,131,147,17]];
   g.panel(0xb2855d,suede,corner.map(([v,a,b,d])=>[v,a*s,b*s,d]),front,2);
  }
  const path=[[67*s,y+21,152],[77*s,y+45,141],front(86*s,392,25),front(90*s,436,19),
   [88*s,469,81],[85*s,490,48],[82*s,495,2],[79*s,491,-45],[71*s,469,-81],[62*s,443,-109]];
  ribbon(g,near?path:[path[0],path[2],path[4],path[6],path[9]],19,contrast,leather,brass);
  if(fine){
   const buckle=front(85*s,390,30);
   fitting(g,brass,alloy,...buckle,25,14,4,[.22,.21*s,0]);
   fitting(g,contrast,leather,buckle[0],buckle[1],buckle[2]+2,15,7,4);
   g.rod(brass,alloy,path[0],[66*s,y+14,154],3,3,6);
   g.cord(lining,leather,facing.map(([y,x,,k])=>front(x,y,k+1)),1.69);
   fitting(g,ink,leather,66*s,y+16,152,14,19,12);
   const top=front(121*s,383,9);
   button(g,...top,5.1);
   g.cord(contrast,leather,[back(122*s,298,22),back(119*s,372,20),back(105*s,426,20)],1.76);
  }
 }
 if(near){
  binding(g,[[-70,442,-109],[-33,436,-116],[0,434,-118],[33,436,-116],[70,442,-109]],17,contrast);
  fitting(g,brass,alloy,0,443,-116,39,22,5);
  fitting(g,lining,leather,0,443,-119,32,16,4);
  g.shape(lining,leather,[[453,89,73,-6],[472,88,73,-6],[492,77,68,-8],[505,65,60,-5],[507,59,56,-3,0,.6]],fine?18:11,.87,{
    warp:(p,a)=>{p.y-=max(0,cos(a))**2*47;}
  });
  binding(g,[-117,-77,-29,0,29,77,117].map(x=>back(x,292,21)),13,contrast);
 }
 // Mechanical rangefinder. The rings step in and out around a curved
 // glass element. A cyan return mark on the iris aligns the lens at dusk.
 fitting(g,coal,leather,0,y,155,139,72,49,null,.34,near?12:6);
 fitting(g,nickel,alloy,0,y+29,155,141,16,51,null,.28,near?12:6);
 disk(g,7,y-3,179,33,31,51,ink,alloy,fine?19:9,true);
 if(!near)return;
 fitting(g,ink,leather,-54,y-3,181,31,61,24);
 fitting(g,steel,alloy,0,y-34,155,137,5,51);
 fitting(g,ink,leather,42,y+26,180,32,18,4);
 fitting(g,lagoon,alloy,41,y+26,183,20,11,2);
 disk(g,7,y-3,179,35,34,9,nickel);
 disk(g,7,y-3,189,32,32,18,coal,leather);
 disk(g,7,y-3,206,32.4,32.4,4,brass);
 disk(g,7,y-3,227,32,32,4,steel);
 disk(g,7,y-3,231,30,25,1,ink,alloy,18,true);
 disk(g,7,y-3,232.2,21,16,1.85,lagoon,alloy,16,true);
 if(!fine)return;
 disk(g,7,y-3,234.2,15,9,1.18,0x1b2648,alloy,15,true);
 disk(g,7,y-3,235.5,8.5,7,1,0x0c1221,alloy,13,true);
 for(let j=0;j<18;j++){
  const a=j*PI/9,x=7+32.25*sin(a),v=y-3+32.25*cos(a);
  g.rod(j%3?steel:nickel,alloy,[x,v,194],[x,v,203],.919,.919,3);
 }
 for(const [x,v,c,r] of [[1,7,0x6eafba,2.92],[-3,4,0x7297a3,1.1],[11,-13,0x616cb4,1.9]]){
  button(g,7+x,y-3+v,236,r,c,led);
 }
 for(const [x,r] of [[-49,9],[-23,10],[25,12]]){
  g.rod(steel,alloy,[x,y+34,154],[x,y+44,154],r,r,9,true);
  g.rod(nickel,alloy,[x,y+42,154],[x,y+45,154],r*.78,r*.78,9,true);
 }
 for(const x of [-62,61])button(g,x,y+28,181,1.66,ink);
 for(let i=-2;i<=2;i++)fitting(g,steel,alloy,-55,y+i*8-3,193,22,1.7,3);
 fitting(g,nickel,alloy,8,y+31,181,32,8,3);
 fitting(g,0xe17539,led,-16,y+28,183,5,4,2);
 for(let i=0;i<3;i++)fitting(g,ink,cloth,-1+6*i,y+31,184,3,5,1);
 fitting(g,ink,alloy,55,y-13,181,12,25,5);
 for(let j=0;j<4;j++)fitting(g,j===3?mint:0x667584,led,55,y-j*4.8-5,184,6,1.78,2);
 // A folded print peeking from a right hip pocket.
 const x=89,d=front(x,192,21)[2];
 fitting(g,ink,leather,x,192,d,56,70,6,[0,.244,-.121]);
 fitting(g,linen,cloth,x,198,d+4,48,62,3,[0,.244,-.121]);
 fitting(g,lagoon,cloth,x,208,d+6,41,34,2,[0,.244,-.121]);
 for(let i=-1;i<=1;i++)fitting(g,bright,alloy,x+7*i+3,211,d+10-1.6*i,4,15-6*abs(i),2,[0,.244,-.121]);
 fitting(g,contrast,leather,x,169,d+9,66,59,6,[0,.244,-.12]);
 button(g,x,185,d+18,4.21);
 const caseZ=front(-88,166,22)[2];
 fitting(g,lining,leather,-87,164,caseZ,65,72,31,[0,-.31,0]);
 for(const i of [-1,1]){
  const x=-87+13*i,z=caseZ+5*i;
  g.rod(ink,alloy,[x,197,z],[x,218,z],11,11,8,true);
  g.rod(brass,alloy,[x,206,z],[x,214,z],11.4,11.4,8);
 }
}

function orrin(g){
 const {fine,near,front,back}=g;
 g.bone=2;
 // Padded bridge and spring sliders straddle the curls. The ear cups
 // carry two concentric grooves, a paper centre and a dropout notch.
 const arch=(u,r)=>[cos(u)*(101+r),116+sin(u)*(130+r),10+5*sin(u)];
 const n=fine?16:near?10:6;
 g.grid(4,n+1,true,(j,i)=>{
  const [x,y,z]=arch(PI*i/n,j<2?5:-4);
  g.point(x,y,z+((j===0||j===3)?-15:15),j<2?ink:coal,leather);
 });
 for(const s of sides){
  const cup=(x,k,r,c,m=alloy,n=fine?18:near?10:6,end=false)=>{
   disk(g,x*s,97,9,r,r,k,c,m,n,end,s);
  };
  if(!near){
   cup(69,43,42,ink,leather,6);
   cup(112,2,39,contrast,alloy,6,true);
   continue;
  }
  cup(69,29,42,ink,leather,15);
  cup(95,17,39,contrast,alloy,16,true);
  cup(112,5,34,coal,leather,15,true);
  if(fine)cup(117,2,23,ink,alloy,15,true);
  cup(119,2,15,signal,alloy,15,true);
  if(fine)cup(121,2,5,ink,alloy,10,true);
  fitting(g,brass,alloy,103*s,146,7,14,26,23,[0,0,.066*s]);
  if(!fine)continue;
  for(const r of [27,33]){
   const X=117.8*s;
   g.grid(11,2,false,(j,k)=>{
    const a=j*.47-.08,b=r+(k-.5)*(r===33?2.58:1.44);
    g.point(X,97+b*cos(a),9+b*sin(a),r===33?0xe58a5e:steel,r===33?led:alloy);
   });
  }
  fitting(g,nickel,alloy,109*s,141,8,5,6,20);
  for(let j=0;j<3;j++)fitting(g,coal,alloy,108*s,146+j*4,8,6,1.7,17);
 }
 if(fine)for(const s of sides){
  g.grid(17,2,false,(i,k)=>{
   const [x,y,z]=arch(PI*i/16,5.8);g.point(x,y,z+s*9+(k-.5)*2,brass,alloy);
  });
 }
 g.bone=1;
 // Broken chevrons wrap around the chest. A thick cord runs from the
 // collar receiver to the belt player, both on the same torso joint.
 for(const s of sides){
  const strip=[[273,0,44],[289,0,88],[310,45,129],[329,95,166],[344,134,166],[351,153,169]];
  const stripe=offset=>strip.map(([y,a,b])=>[y+offset,(a+6)*s,(b+6)*s,13]);
  g.panel(contrast,cloth,stripe(0),front,fine?4:2);
  if(near)g.panel(contrast,cloth,stripe(43).map(([y,a,b,d])=>[y,a,a+(b-a)*.26,d+1]),front,2);
 }
 // Clip near the centre seam so sleeves clear the player during a watch check.
 const cx=19;
 fitting(g,ink,leather,cx,145,148,82,119,37,[0,-.11,-.07],.23,near?12:6);
 if(!near)return;
 // A stitched LP patch follows the back, including its double groove.
 const band=(ra,rb,h,c)=>{
  const n=fine?22:10;
  g.grid(n,2,true,(j,k)=>{
   const a=j*PI*2/n,r=k?rb:ra;
   const p=back(r*cos(a),327+r*sin(a),h);
   g.point(...p,c,cloth);
  });
 };
 band(2,24,6,signal);band(24,78,6,ink);band(78,84,6,contrast);
 if(fine){
  band(34,36,8,0x795f6d);band(65,67,8,0x795f6d);band(8,15,8,coal);
  for(const x of [-1,1])for(const j of [-1,1]){
   const line=Array.from({length:5},(_,i)=>{
    const a=.315+.103*i+.066*j,r=52+6*j;
    return back(x*r*cos(a),327+x*r*sin(a),9);
   });
   g.cord(contrast,cloth,line,1.62);
  }
 }
 const [,rx,rz,dz]=g.profile(-5);
 g.band(contrast,rib,-5,rx+8,rz+7,19,dz,0,.82,24);
 if(fine)g.band(shell,cloth,-5,rx+9,rz+8,6,dz,0,.82,24);
 const sleeve=[[111,cx-85,cx+74,14],[137,cx-95,cx+75,15],[176,cx-75,cx+69,15]];
 g.panel(0x58273f,suede,sleeve,front,fine?8:3);
 fitting(g,0x352434,leather,cx,146,129,103,108,35,[0,-.11,-.07],.3,near?12:6);
 fitting(g,brass,alloy,cx+1,116,137,123,21,17,[0,-.11,-.07]);
 fitting(g,nickel,alloy,cx-2,145,164,73,107,11,[0,-.11,-.07]);
 fitting(g,signal,alloy,cx-3,133,170,65,58,5,[0,-.11,-.07]);
 fitting(g,coal,alloy,cx-3,137,175,56,25,4,[0,-.11,-.07]);
 fitting(g,ink,alloy,cx-2,180,173,64,19,4,[0,-.11,-.07]);
 const receiver=front(-69,414,26);
 const lead=[[cx-14,199,148],[cx-15,221,150],[-29,232,145],front(-86,258,29),front(-91,322,24),
   front(-89,366,22),receiver];
 curve(g,lead,ink,leather,2.57);
 fitting(g,coal,leather,...receiver,36,33,13,[.14,-.22,.09]);
 button(g,receiver[0],receiver[1],receiver[2]+8,8.63,brass);
 button(g,receiver[0],receiver[1],receiver[2]+11,4.93,mint,led);
 if(!fine)return;
 for(const x of [cx-17,cx+10]){
  button(g,x,137,178,8.3,nickel);
  button(g,x,137,180,5.2,ink);
 }
 for(let i=0;i<8;i++){
  const a=3.7+8*abs(sin(i*1.75-.43));
  fitting(g,i===6?0xe88e57:mint,led,cx-24+6.4*i,176+.49*a,176+i*.67,2.54,a,2);
 }
 for(let i=0;i<4;i++)fitting(g,i===1?0xbf4626:steel,alloy,cx-19+12.4*i,98,171+i*1.23,9,8,3);
 g.rod(brass,alloy,lead[0],[cx-14,211,148],4.9,4.9,9,true);
 for(let i=0;i<3;i++)fitting(g,contrast,leather,19,401+i*11,front(19,401+i*11,14)[2],21,5,4,[.2,.02,.22]);
}

function june(g){
 const {near,fine,front}=g;
 // June's apron and seedling basket share a pair of cotton straps.
 const panels=[[25,-146,146,8],[63,-146,146,11],[141,-128,128,12],[238,-123,123,13],
  [304,-112,112,14],[376,-98,98,16],[395,-88,88,16]];
 g.panel(contrast,cloth,near?panels:[panels[0],panels[3],panels[6]],front,fine?12:5);
 for(const s of sides){
  const path=[front(71*s,369,25),front(77*s,409,16),front(87*s,455,21),[89*s,482,70],
   [89*s,497,0],[88*s,479,-72],[82*s,445,-112],[80*s,368,-143]];
  ribbon(g,near?path:[path[0],path[3],path[5],path[7]],28,contrast,cloth,ochre);
  if(!near)continue;
  const [x,y,z]=front(74*s,389,22);
  fitting(g,brass,alloy,x,y,z,31,17,7,[.19,.22*s,0]);
  fitting(g,ink,leather,x,y,z+4,17,9,3,[.19,.22*s,0]);
  const pocket=[[101,8,91,24],[116,7,118,25],[182,7,115,23],[199,9,114,24]];
  g.panel(0x22505a,cloth,pocket.map(([h,a,b,d])=>[h,s*a,s*b,d]),front,fine?7:3);
  if(fine)g.cord(ochre,cloth,[9,41,81,110].map(u=>front(s*u,198,26)),1.56);
 }
 if(near){
  const sprig=[[-42,251,19],[-8,283,19],[29,316,19],[46,329,19]].map(([x,y,z])=>front(x,y,z));
  g.cord(0xcde998,cloth,sprig,2.59);
  for(let i=0;i<6;i++){
   const s=i%2?1:-1,x=-29+11*i,y=263+10*i;
   const X=s>0?-6:34,Y=s>0?33:-7;
   g.quad(signal,suede,[front(x,y,20),front(x+X*.39-6*s,y+Y*.39-5*s,21),
    front(x+X,y+Y,21),front(x+X*.61+4*s,y+Y*.61+6*s,21)]);
  }
  if(fine){
   for(let i=0;i<3;i++){
    const [x,y,z]=front(35+19*i,192,15);
    g.rod(0x74ac9b,alloy,[x,y,z],[x+5,y+41-i*4,z+5],7,7,7,true);
    g.rod(brass,alloy,[x+5,y+41-i*4,z+5],[x+5,y+47-i*4,z+5],7.4,7.4,7,true);
   }
   fitting(g,brass,alloy,...front(-71,145,28),41,12,6,[0,-.29,0]);
   for(let j=0;j<3;j++)fitting(g,ink,cloth,...front(-81+9*j,145,31),4,5,3,[0,-.29,0]);
  }
 }
 // An open oval creel with a tarred bottom. The osier weave changes
 // sides on successive courses. The soil and pot rims sit under the fern.
 const cane=0xb47747,wrap=0x594032;
 const ring=(y,r=0)=>[y,97+(y-158)*.142+r,54+(y-158)*.067+r,-170];
 const warp=g.fine?28:16;
 const wicker=(a,y,r=0)=>{
   const [,w,d,z]=ring(y,r);
   return [w*sin(a),y,z+d*cos(a)]
 };
 g.shape(wrap,suede,[ring(157,-7),ring(163),ring(181),ring(375),ring(395),ring(410,-1)],warp,.99,{cap:true});
 if(near){
   const rows=fine?12:5;
   for(let j=0;j<rows;j++){
     const lo=181+208*j/rows,hi=lo+208/rows;
     g.grid(warp,3,true,(i,k)=>{
       const a=i*2*PI/warp,y=k===0?lo:k===1?(hi+lo)/2:hi-.98;
       const weave=(i+j)%2===0?4.11:1;
       const light=(k===0?.71:k===1?1:.89)*(.94+.097*sin(i*.763+j*.951));
       g.point(...wicker(a,y,(k===1?4:2.6)+weave),cane,suede,light)
     });
   }
   for(const y of [176,391,405])g.shape(y===391?0x92482f:0x995930,suede,
      [ring(y-7,5),ring(y,9),ring(y+7,6)],warp,.988);
   for(const s of sides){
     const path=(h,r)=>wicker(PI+s*.804,h,r);
     g.grid(2,6,false,(i,j)=>{
       const h=169+47.4*j;
       g.point(...wicker(PI+s*.804+(i-.5)*.146,h,11),contrast,cloth)
     });
     for(const y of [184,386])button(g,...path(y,13),5.6);
   }
   const soil=0x40282b;
   for(const s of sides){
     const x=s*53;
     g.band(0xbe6234,suede,414,49,44,18,-173,x,.93,12);
     g.shape(soil,cloth,[[415,48,43,-173,x],[421,47,43,-173,x]],12,1,{cap:true});
   }
   // One kraft seed packet tied under the darker top binding.
   fitting(g,linen,cloth,-7,351,-249,57,69,4,[.055,0,.136]);
   if(fine){
     fitting(g,contrast,suede,-4,369,-252,44,6,3,[.055,0,.136]);
     for(let j=0;j<3;j++)fitting(g,ochre,cloth,-7,353-7*j,-252,36-7*j,2.2,3,[.055,0,.136]);
     g.rod(wrap,cloth,[-4,380,-254],[1,408,-241],2.5,2,5);
   }
 }
 // Individually curved fronds with alternating pinnae. Beyond the near
 // LOD each leaf collapses into a continuous folded blade.
 const count=fine?10:near?7:5;
 for(let j=0;j<count;j++){
  const a=j*2.39996,x=cos(a),z=sin(a),s=j%2?1:-1;
  const h=202+83*sin(j*7.32)+31*s;
  const line=u=>[
   x*(45+146*u*u)+s*16*u,404+h*u-98*u*u*u,-163+z*(19+49*u*u)-11*u];
  const c=j%3===2?0x9cd073:j%3?0x56b873:0x429563;
  if(fine){
   g.grid(3,6,true,(i,k)=>{
    const [X,Y,Z]=line(k/5),a=i*PI*2/3;
    g.point(X+2.35*cos(a),Y,Z+2.35*sin(a),0x91b96b,suede);
   });
   for(let k=0;k<8;k++){
    const t=.19+k*.099,[X,y,Z]=line(t),u=1.-t*t*.73;
    for(const side of sides){
     const A=side*u*(34+8*sin(j+3*k)),v=cos(j*.73),w=sin(j*.73);
     g.quad(k>6&&j%2?0xa0d65d:c,suede,[[X,y,Z],[X+A*v*.61,y+11*u-7,Z+w*A*.66],
      [X+A*v+7*x,y+23*u,Z+w*A],[X+A*v*.43,y+14*u+8,Z+w*A*.51]]);
    }
   }
  }else{
   const points=(t,s)=>{const [X,y,Z]=line(t);return [X+s*20*(1-t*t*.84),y,Z+s*12*cos(a)]};
   const steps=near?4:2;
   for(let i=0;i<steps;i++){
    const a=i/steps,b=(i+1)/steps;
    g.quad(c,suede,[points(a,-1),points(a,1),points(b,1),points(b,-1)]);
   }
  }
 }
}

function rook(g){
 const {near,fine,front,back}=g;
 const red=0xce6534,cool=0xd3b98e;
 // Rook's launch jacket. A single route stripe on the working arm
 // leaves the other sleeve clear. The brass gauge clips to a patch
 // pocket, low enough to keep both the collar and shoulder line open.
 g.bone=7;
 g.band(red,cloth,-146,60,68,30,-2,0,.93,fine?16:8);
 if(near){
   g.band(cool,rib,-126,60,68,5,-2);
   g.band(contrast,rib,-166,60,67,6,-2);
   if(fine){
    fitting(g,ink,suede,-59,-146,-5,4,46,50);
    g.stamp(9,-62,-145,-4,35,37,-PI*.5);
   }
 }
 g.bone=1;
 for(const s of sides){
   const notch=[[231,68,88],[247,57,125],[298,56,126],[315,55,125],[332,56,119]];
   const patch=notch.map(([h,a,b])=>[h,s*a,s*b,17]);
   g.panel(shell,cloth,patch,front,near?4:2,.889);
   if(!near)continue;
   g.panel(contrast,suede,[[291,84,92],[304,54,128],[333,54,125],[338,58,124]].map(([h,a,b])=>[h,s*a,s*b,21]),front,4);
   if(fine){
     g.cord(contrast,rib,[front(s*56,319,19),front(s*57,248,19),front(s*77,233,19),front(s*123,249,19),front(s*126,315,19)],1.54,4);
     if(s===1)button(g,...front(88,310,23),5.2);
   }
   const lower=[[32,66,143],[48,66,145],[58,64,147]].map(([h,a,b])=>[h,s*a,s*b,11]);
   g.panel(contrast,suede,lower,front,5);
   g.cord(shell,cloth,[front(69*s,51,13),front(104*s,51,13),front(144*s,51,13)],1.59);
 }
 if(!near)return;
 const start=g.p.length;
 const [x,y,d]=front(-92,286,29);
 fitting(g,0x77513c,suede,x,y+24,d-5,21,53,7);
 disk(g,x,y,d-7,28,27,9,brass,alloy,fine?19:9,true);
 disk(g,x,y,d+2,24,22,3,ink,alloy,fine?19:9,true);
 disk(g,x,y,d+5,20,20,2,lagoon,alloy,fine?19:9,true);
 fitting(g,bright,led,x,y+2,d+9,1.97,28,3,[0,0,.69]);
 if(fine){
   for(let j=0;j<11;j++){
    const a=(j-5)*.477;
    fitting(g,j===9?red:linen,alloy,x+18.5*sin(a),y+18.5*cos(a),d+8,1.51,j%2?3:4.3,2,[0,0,-a]);
   }
   button(g,x,y,d+10,3.4,brass);
 }
 // Follow the curve of the ribcage instead of floating ahead of it.
 for(let k=start;k<g.p.length;k+=3)g.p[k+2]+=(g.p[k]-x)*.311;
 if(!fine)return;
 // Sew the insignia to the curved rear panel, following its shoulder slope.
 g.grid(5,5,false,(i,j)=>{
  const u=i/4,v=j/4;
  g.point(...back(111*(.5-u),379+111*(v-.5),5),linen,6,1,(1.018+u*.964)/4,(2.982-v*.964)/4);
 });
 for(let i=-1;i<=1;i++)fitting(g,i?cool:red,cloth,0,282+11*i,back(0,282+11*i,4)[2],57,6,3,null,.3,6);
}
function dahlia(g){
 if(!g.near)return;
 // Seed library pin with a trefoil of copper and jade enamel.
 const [x,y,z]=g.front(0,325,51);
 g.box(lagoon,cloth,x,y,z,134,76,8,[.008,0,.008],.56);
 for(let k=0;k<3;k++){
   const a=k*PI*2/3;
   g.rod(bright,alloy,[x,y,z+5],[x+22*sin(a),y+22*cos(a),z+5],4.8,8,9,true)
 }
 for(const side of [-1,1]){
   g.rod(brass,alloy,[x+side*43,y,z+4],[x+side*57,y,z+4],2.3,2.3,6);
   g.rod(bright,alloy,[x+side*40,y+2,z+4],[x+side*46,y+8,z+5],1.8,1.8,6);
 }
 g.bone=2;
 for(const side of [-1,1]){
    const a=[side*81,70,6],b=[side*86,46,8],d=[side*88,33,9];
    g.rod(brass,alloy,a,b,1.83,1.83,6,true);
    g.rod(0x80ebb8,suede,b,d,4.9,7.76,8);
    g.rod(0x4bc4aa,alloy,d,[side*88,24,9],7.76,2.4,8)
 }
 // Brass nib and collar, in the same palm frame as the fingertip solve.
 g.bone=9;
 const at=t=>[72-147*t,-144+74*t,55+4*t];
 for(const [a,b,c,r,s] of [[0,.08,ink,.71,4.41],[.08,.21,bright,5.2,5.73],[.21,.791,0x8d3536,6.24,6.41],[.791,.86,brass,6.8,6.8],[.86,.99,lagoon,6.98,6.871],[.99,1,bright,6.93,6.93]]){
    g.rod(c,alloy,at(a),at(b),r,s,g.fine?10:7,true)
 }
}
export function storyOutfits(g){
 g.bone=1;
 if(g.style===2)tess(g);
 if(g.style===7)orrin(g);
 if(g.style===4)june(g);
 if(g.style===3)rook(g);
 if(g.style===6)dahlia(g);
}
