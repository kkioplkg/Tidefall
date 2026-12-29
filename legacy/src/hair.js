// Guide splines in head-local mm. Keep the root shell separate from the
// silhouette locks so a moving part still has continuous scalp coverage.
const {PI,sin,cos,max,min,pow,exp,abs,hypot,sqrt}=Math;
const clamp=x=>min(1,max(0,x));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,t)=>{const h=clamp((t-a)/(b-a));return h*h*(3-2*h)};
const dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=v=>{const d=hypot(...v)||1;return [v[0]/d,v[1]/d,v[2]/d]};
const add=(p,q,s=1)=>[p[0]+s*q[0],p[1]+s*q[1],p[2]+s*q[2]];
const shade=(c,t)=>c.map(n=>n*t);
function cubic([a,b,c,d],v){
 const t=1-v,A=t*t*t,B=3*t*t*v,C=3*t*v*v,D=v*v*v;
 return a.map((x,j)=>x*A+b[j]*B+c[j]*C+d[j]*D);
}
const shades=[
// Roots, tips, individual dyed locks
 [0x121522,0x233744,0x23707c],[0x1e1517,0x3a2821,0x87502e],
 [0x6e3f31,0xc68b58,0xe1b47c],[0x262328,0x5c5351,0xa6a19a],
 [0x1f1319,0x502531,0xb5474b],[0x483024,0x905433,0xc47e43],
 [0x411d25,0x8d3841,0xcb6460],[0x171319,0x362937,0x6c495d]
];
// Radial envelopes of the two families of CC0 heads, sampled around
// (0,114,9) at 15° azimuth and 10° elevation. Values at the ears extend
// the temporal bone under the pinna; the hairline loops around that area.
const skull=[[
 [103,103,103,103,103,103,103,103,103,103,103,103,103],
 [104,104,103,103,103,103,102,102,102,102,103,103,103],
 [105,105,105,104,102,102,101,101,102,103,104,103,104],
 [107,106,105,104,102,100,100,100,102,103,103,103,104],
 [106,105,105,102,99,96,95,96,98,102,104,102,103],
 [105,105,103,98,93,90,90,92,95,98,102,102,103],
 [105,103,99,93,88,85,85,87,91,95,98,99,101],
 [104,102,97,90,84,81,81,83,87,92,95,97,98],
 [103,103,97,88,81,79,79,81,85,91,93,94,95],
 [99,93,95,87,81,78,77,80,84,89,91,91,92],
 [105,92,93,91,83,80,79,81,83,86,88,88,90],
 [123,101,102,98,87,83,80,81,82,85,86,86,88],
 [127,115,108,102,91,88,83,81,79,81,82,82,84],
 [132,125,116,106,98,91,86,82,80,80,81,81,83],
 [132,125,116,114,105,95,89,87,86,87,88,89,91]
],[
 [103,103,103,103,103,103,103,103,103,103,103,103,103],
 [105,104,104,104,104,103,103,104,104,104,105,105,105],
 [107,106,106,105,104,104,103,104,105,107,107,107,107],
 [109,109,108,105,103,102,101,103,104,107,110,110,111],
 [112,111,109,105,100,96,95,96,100,106,110,110,111],
 [112,111,108,102,94,89,87,89,94,100,106,109,109],
 [110,110,106,97,86,81,80,82,86,93,100,104,107],
 [108,108,102,91,80,76,75,77,80,87,95,99,103],
 [105,105,100,87,76,73,72,74,77,83,91,95,98],
 [100,98,96,86,77,73,72,73,76,81,87,91,95],
 [112,97,97,90,78,74,73,74,75,79,84,88,92],
 [130,103,103,94,82,78,76,74,75,78,82,85,88],
 [126,114,108,98,87,84,80,75,76,77,79,83,85],
 [132,125,114,106,95,86,79,79,80,81,83,85,87],
 [132,125,119,115,104,94,89,90,91,92,95,99,99]
]];
export function cut({style:s,lod,vertex,patch,ball,rgb}){
 const [root,tip,streak]=shades[s].map(rgb);
 let seed=9471+s*791;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const dye=(a,b,w)=>[mix(a[0],b[0],w),mix(a[1],b[1],w),mix(a[2],b[2],w)];
 const man=s%2,bob=s===0||s===6,coils=s===1||s===7,part=s===3||s===5;
 const center=[0,114,9],radial=p=>unit(add(p,center,-1));
 const signed=()=>rand()*2-1;
 const enter=i=>{
  // Independent guide seeds keep the silhouette stable across LODs and
  // avoid a comb-like repetition of the same curl or fringe direction.
  let n=(9471+s*791+i*180308683)>>>0;
  n=Math.imul(n^(n>>>16),0x7feb352d);
  n=Math.imul(n^(n>>>15),0x846ca68b);
  seed=(n^(n>>>16))>>>0;
 };
 const turn=[1,1,-1,1,-1,-1,-1,-1][s];
 function hairline(a){
  const side=abs(a);
  const widows=s===2?.074:part?.115:.045;
  let p=[1.078,1.046,1.07,1.006,1.087,1.011,1.082,1.082][s];
  p+=widows*exp(-((a-.064*turn)**2)/.032)-.043*exp(-((side-.54)**2)/.027);
  p+=.022*sin(a*6+s)+.018*sin(a*13.1-s)+.009*sin(a*29.8+s);
  p+=.138*smooth(.48,.79,side)+.267*smooth(.71,.98,side);
  p+=.124*smooth(1.02,1.2,side)+.39*exp(-((side-1.225)**2)/.0064);
  p-=.172*smooth(1.29,1.52,side);
  p+=.152*smooth(1.55,1.85,side)+.626*smooth(1.845,2.143,side)+.189*smooth(2.18,2.95,side);
  return min(2.43,p);
 }
 function skullPoint(a,p,r){
  const q=clamp(p*18/PI/14)*14,i=min(13,Math.floor(q)),k=q-i;
  const w=clamp(abs(a)/PI)*12,j=min(11,Math.floor(w)),m=w-j;
  const t=skull[man][i],u=skull[man][i+1];
  const rad=r+mix(mix(t[j],t[j+1],m),mix(u[j],u[j+1],m),k);
  const b=sin(p)*rad;
  return [sin(a)*b,114+cos(p)*rad,9+cos(a)*b];
 }
 const scalp=(a,v,r=0)=>skullPoint(a,hairline(a)*(1-v),r);
 const depth=[6.7,4.6,5.4,4.1,5,4.9,6.7,5.2][s];
 // A rounded bevel meets the skin from below, avoiding a sharp shelf at
 // the temple. Stray baby hairs cross this edge on the close model.
 patch([94,52,18][lod],[19,12,6][lod],(u,v)=>{
  const a=(u*2-1)*PI,t=lod===2?v:v*v*.57+.43*v;
  const r=lod===2?6:mix(-16,depth,smooth(0,.097,t))+(man?1:3)*t;
  const col=dye(root,tip,.106+.13*t);
  const tangent=unit(add(scalp(a,t+.002,depth),scalp(a,t-.002,depth),-1));
  const crop=coils?1.-smooth(.12,.56,t):0;
  return vertex(...scalp(a,t,r),col,3,a*52,168*t,-crop,.55+.32*smooth(0,.21,t),tangent);
 });
 // Parallel-transport a section along the spine. Section zero points in,
 // keeping the split UV seam embedded even on the tightest outer curves.
 function lock(track,ref,width,thick,col,n=10,phase=rand(),taper=.73,wind=0,sway=0,flute=0){
  let axis;
  const fine=width<2.2,segments=lod===2?4:lod?max(4,n>>1):n;
  const edges=lod===2?3:lod?5:fine?3:width<4?4:6;
  const basis=[];
  for(let i=0;i<=segments;i++){
   const t=i/segments,p=track(t);
   const tan=unit(add(track(min(1,t+.002)),track(max(0,t-.002)),-1));
   const candidate=unit(cross(tan,typeof ref==='function'?ref(t,p):ref));
   if(!axis)axis=candidate;
   else{
    axis=unit(add(axis,tan,-dot(tan,axis)));
    const v=dot(axis,candidate)>0?1:-1;
    axis=unit(add(axis,candidate,v*.49));
   }
   const o=unit(cross(axis,tan)),w=.132*sin(5*t+7*phase)+wind*t;
   const side=add(axis.map(x=>x*cos(w)),o,sin(w)),up=cross(side,tan);
   const size=(.43+.57*smooth(0,.245,t))*pow(max(.00001,1-t**2.15),taper);
   const c=dye(root,col,min(1,.167+t*1.46));
   basis.push([p,side,up,size,c,tan]);
  }
  patch(edges,segments,(u,t,k,j)=>{
   const [p,side,up,size,c,tan]=basis[j],a=2*PI*(u-.5);
   const twist=flute?1+.143*cos(3*a+t*flute):1;
   const h=add(add(p,side,sin(a)*size*width*twist),up,cos(a)*size*thick*twist);
   return vertex(...h,c,3,phase*293+a*width*.66,t*156,sway*t*t,(.759+.22*cos(a))*(.78+.22*smooth(.02,.32,t)),tan);
  });
 }
 function wave(points,ref,...params){lock(t=>cubic(points,t),ref,...params)}
 const normal=(t,p)=>radial(p);
 if(lod<2){
  // Irregular groups, passing into a shared part or sweeping back above
  // the ears. These are scalp-level flyaways, not the silhouette.
  const arcs=coils?0:lod?16:45;
  for(let i=0;i<arcs;i++){
   enter(12+i);
   const a=(i+rand()*.73)*2*PI/arcs-PI;
   const fore=abs(a)<1.13,tuck=s===4?.19:man?.27:-.16;
   const col=dye(root,tip,.17+.51*rand()),wiggle=.14*signed(),swept=turn*tuck;
   const start=.034*rand()+.063;
   const track=t=>{
    const v=start+t*(.97-start),q=sin(PI*t);
    const b=s===2?a+Math.sign(a)*q*min(.41,abs(a)*.46)*(1-abs(a)/PI):a+swept*q*(1-abs(a)/PI)+wiggle*q*q;
    return skullPoint(b,hairline(a)*(1-v),depth-5.8*(1-smooth(0,.145,t))+q*(man?2.1:4.3));
   };
   lock(track,normal,(lod?14:6.1)*(fore?1.26:1),man?1.57:2.34,col,10,rand(),.68);
  }
  if(!lod)for(let i=0;i<47;i++){
   enter(71+i);
   const a=(i+rand()*.82)*2.86/47-1.43;
   const side=Math.sign(a),sweep=(s===2?side:turn)*(.04+rand()*.12),y=rand()*.057;
   const track=t=>scalp(a+sweep*t,y+.277*t,depth-2.4+(1.84+sin(i))*sin(PI*t)-14*exp(-t*11));
   lock(track,normal,rand()*.83+.41,.52,dye(root,tip,.39+rand()*.27),6);
  }
 }
 if(bob){

  const count=[18,10,5][lod],long=s===0;
  // A parted wedge cut with one side tucked behind the ear. The hem is
  // layered in depth, rather than one continuous ring around the jaw.
  for(const dir of [-1,1]){
   const tucked=dir!==turn;
   for(let j=0;j<count;j++){
    const f=j/(count-1);
    enter(130+Math.round(f*84)+dir*55);
    const a=dir*((tucked?1.19:1.04)+f*(tucked?1.99:2.15)+.014*signed()),x=sin(a),z=cos(a);
    const jitter=signed(),h=rand(),outer=rand()*11;
    const y=(long?7:35)+(long?34:24)*f+16*jitter+(tucked?17:0)+9*h;
    const accent=j===(lod?0:2)&&!tucked;
    const col=accent?streak:dye(root,tip,.32+.65*rand());
    const drift=signed()*5;
    const front=1-smooth(.047,.32,f);
    const tuft=[scalp(a+turn*.65,.876,-3),
     [x*(105+outer)+turn*8,243+13*h,12+z*141],
     [x*(108+drift),81+27*h,12+z*145-(tucked?27:7)*front],
     [x*(62+8*h)+drift+turn*4,y,10+z*(86+10*h)+(tucked?-41:long?-21:-13)*front+7*jitter]];
    const width=[14.41,19,33][lod];
    wave(tuft,[x,.08,z],width,7.75,col,14,h,.469,.89*jitter,2.6);
    if(!lod){
     const tips=[tuft[0],add(tuft[1],[x*3,0,z*3]),add(tuft[2],[x*11,4,z*12]),add(tuft[3],[z*11*jitter,-16*rand()-8,8*x*jitter])];
     wave(tips,[x,.16,z],4.13,1.49,shade(col,1.18),14,h,.76,.74*jitter,3.6);
     if(j%2===0)wave([tuft[0],add(tuft[1],[x*14,11,z*13]),add(tuft[2],[x*14,0,z*20]),add(tuft[3],[6*jitter,-17*rand(),13*jitter])],
      [x,.16,z],.83,.59,shade(col,1.17),13,h,.84,.4,5.2);
    }
   }
  }
  // Scissor-cut fringe. Several shorter layers fold over the swept bang,
  // with small gaps that keep a clear silhouette against the eyes.
  const countFront=[13,7,3][lod];
  for(const dir of [-1,1])for(let j=0;j<countFront;j++){
   const f=j/(countFront-1),swept=dir===turn;
   enter(271+dir*41+Math.round(f*28));
   const x=-turn*(33-14*f),h=signed(),r=rand();
   const from=[x,194+17*f,66-24*f],to=[dir*(70+16*f+6*h),81+61*f+8*h,54-29*f];
   const col=j===3&&swept?streak:dye(root,tip,.52+.47*rand());
   let tuft;
   if(swept)tuft=[from,[x+turn*(35+19*f),216+28*f,110-11*f],
    [turn*(63+28*f),145+36*f,132-57*f],to];
   else tuft=[from,[x+dir*32,224+6*f,101-19*f],
    [dir*(87+18*f),155+31*f,91-24*f],[dir*(76+4*f),98+37*f+11*h,1-18*f]];
   const ref=t=>unit([dir*t,.64*(1-t),.91]);
   wave(tuft,ref,lod?17:10,6.53,col,13,r,.69,.34*h,2.8);
   if(!lod&&j%2===0)wave([tuft[0],add(tuft[1],[3*h,9,9]),add(tuft[2],[3*dir,1,6]),add(tuft[3],[7*h,-18*rand(),6])],
     ref,1.44,.79,shade(col,1.12),12,r,.85,.25,3.6);
  }
  if(lod<2)for(let j=0;j<(lod?3:8);j++){
   const f=j/(lod?3:8);enter(352+j);
   const q=signed(),x=turn*(14+32*f);
   const tuft=[[-turn*29,182+12*f,74],[-turn*(26-f*26),211+11*f,111],
     [x,147+21*f,122-12*f],[x+turn*(16+8*q),137+15*f+8*q,101-22*f]];
   wave(tuft,[0,.36,1],(lod?7.1:3.67)*(.78+.83*f),2.71,j===5?streak:tip,12,rand(),.92,.24,1.6);
  }
  if(long&&lod<2){
   // The comb opens into a very shallow S at the part. Three loose
   // lengths cross the short roots before rejoining the temple locks.
   const front=[[-37,179,84],[-28,191,119],[11,155,118],[39,138,96]];
   const ref=[0,.26,1];
   wave(front,ref,4.05,2.1,dye(root,tip,.62),13,.24,.81,.49,1.6);
   if(!lod){
    wave([front[0],[-34,187,117],[6,157,123],[20,146,111]],
       ref,1.56,.76,shade(tip,.81),12,.27,.86,.19,1.9);
    wave([front[0],[-27,184,122],[5,161,118],[18,142,113]],
       ref,.66,.42,shade(tip,1.07),11,.39,.96,.25,2.12);
    wave([[-32,181,91],[-59,166,104],[-67,117,87],[-61,94,74]],
       [-.42,.13,1],1.58,.98,shade(tip,.83),14,.21,.85,-.56,2.27);
    wave([[-41,180,86],[-54,138,105],[-66,121,87],[-65,102,74]],
       [-.49,.17,1],.68,.5,tip,13,.371,.86,-.89,2.41);
   }
  }
 }else if(s===2){
  // Folded knot, held by an asymmetric metal pin. Wisps at either temple
  // return under the knot while two longer curls break the jawline.
  const count=[21,11,5][lod];
  ball(-5,210,-67,49,36,46,root,3,lod?10:16,lod?6:9);
  for(let j=0;j<count;j++){
   const f=j/count,a=f*2*PI,x=sin(a),z=cos(a);
   enter(379+Math.round(f*80));
   const col=dye(tip,streak,rand()*.74),h=rand();
   const tuft=[[21*x,160,-59+21*z],[91*x-11,190+21*h,-62+79*z],
    [81*sin(a+.68)-14,263+17*h,-68+77*cos(a+.68)],[-11,232,-65]];
   wave(tuft,[x,.2,z],[11,21,34][lod],8.3,col,12,h,.69,1.182);
   if(!lod&&j%2===1)wave([tuft[0],add(tuft[1],[x*11,4,z*8]),add(tuft[2],[x*13,14,z*12]),tuft[3]],
    [x,.2,z],1.46,.93,shade(col,1.29),12,h,.64,.41,1.);
  }
  if(!lod){
   ball(-14,211,-66,79,2.59,2.54,0xc0a06c,5,13,6,.234);
   ball(-86,194,-66,6.6,6.6,6.6,0x98704c,5,12,6);
   ball(-89,195,-64,4.23,4.23,4.23,0x53c6c4,6,10,5);
  }
  if(lod<2)for(const dir of [-1,1]){
   for(let i=0;i<(lod?2:6);i++){
    enter(480+dir*10+i);
    let x=dir*(63+i*2.15),q=signed(),f=i/5;
    wave([[dir*43,178,65],[x,161+13*q,88-14*f],[x*1.27,86+11*q,37],[x*.945,42+i*6+10*q,54+18*q-21*f]],
     [dir,.1,.61],i<3?4.32:1.28,i<3?2.63:.75,dye(tip,streak,rand()*.59),15,rand(),.87,1.12*q,4.8);
   }
   for(let i=0;i<(lod?4:11);i++){
    enter(517+dir*23+i);
    const f=i/(lod?4:11),t=rand();
    const track=u=>{
     const a=dir*(.48+1.81*f),b=dir*(.46+.437*t)*u;
     return skullPoint(a+b,min(1.477,hairline(a))*(.938-.522*u),1+(8+t*4)*sin(u*PI));
    };
    lock(track,normal,lod?12:6,2.57,dye(tip,root,.07+.78*rand()),11,t,.69);
   }
  }
 }else if(s===4){
  // Rope twists. The two strands take turns facing the light as the
  // plait turns, curling inwards above the shoulders.
  // The fringe is brushed over one temple. Short strands split away
  // just above the brow and tuck into the first two twists.
  const accents=[9,5,2][lod];
  for(let i=0;i<accents;i++){
    enter(2193+Math.round(i*29/accents));
    const f=i/(accents-1),q=signed(),light=dye(root,tip,.61+.28*rand());
    const fling=[[-44+9*q,190+14*f,48-22*f],[-38+9*f,212+20*f,136-18*f],
       [48+33*f,134+60*f+7*q,133-39*f],[63+18*f,126+14*f+8*q,53-23*f]];
    const ref=t=>unit([.76*t,.718*(1-t),.87]);
    wave(fling,ref,lod?13:6.14,4.73,light,17,f,.69,-.49+.16*q,1.8,13.1);
    if(!lod&&i%2===0){
      const fine=[fling[0],add(fling[1],[-2,7,5]),add(fling[2],[-6,-9,7]),add(fling[3],[-4,-16,11])];
      wave(fine,ref,1.28,.92,shade(light,1.24),18,f,.77,-.47,3.41)
    }
  }
  if(lod<2)for(let i=0;i<(lod?3:6);i++){
    const v=i/6;
    enter(2374+i);
    const q=signed(),curl=[[-40-8*v,179+4*i,69-24*v],[-54-21*v,170+8*v,111-41*v],
      [-64-16*v,107+14*q,87-10*i],[-69-11*v,85+8*q+4*i,52-4.9*i+(i===2?-11:0)]];
    wave(curl,[-1,.04,.62],i===0?1.23:i===1?3.59:1.76,i===1?2.18:.88,dye(root,tip,.57+.17*q),14,v,.84,-.79,3.41)
  }
  // Short twists under the visible plaits keep the weight low at the
  // nape. The cropped side exposes the earring, the other side falls
  // in front. Keep the crown asymmetric even in the middle LOD.
  const infill=[16,10,5][lod];
  for(const dir of [-1,1])for(let j=0;j<infill;j++){
    const f=(j+.31)/infill,short=dir<0;
    enter(1887+dir*52+Math.round(f*48));
    const q=signed(),rise=rand(),b=dir*(short?1.64+1.55*f:1.102+2.063*f);
    const x=sin(b),z=cos(b),a=b-dir*.23*(1-f),h=short?61:39;
    const col=dye(root,tip,.24+rise*.46);
    const row=[scalp(a,.551,-1),
       [x*101,191+22*rise,9+z*139],
       [x*(112+7*rise),95+15*q,9+z*(151+12*rise)],
       [x*(65+13*rise),h+17*q+4*cos(PI*f),8+z*(89+11*rise)]];
    wave(row,[x,.14,z],lod===2?32:lod?21:13.2,lod?12:8.3,shade(col,.78),11,rise,.52,.94+.77*q,1.1,19.23)
  }
  if(lod<2)for(const dir of [-1,1]){
    const count=lod?4:8;
    for(let i=0;i<count;i++){
      enter(991+dir*17+i);
      const f=i/count,short=dir<0,u=rand(),q=signed();
      const a=dir*(.724+.383*f);
      const b=dir*(1.07+.311*f+(short?.383:.074));
      const temple=[scalp(a,.447,-1),
         [dir*(80+21*f),190+22*u,91-29*f],
         [dir*(91+7*u),131+12*q,57-34*f],
         [dir*(short?81:84)+4*q,(short?109:64)+33*f+15*q,91*cos(b)+3]];
      wave(temple,[dir,.06,.57],lod?6.93:4.6,3.78,dye(root,tip,.41+.34*u),14,u,.8,-1.2,.92,17.4);
      if(!lod&&i%2===0)wave([temple[0],add(temple[1],[2*dir,-5,6]),add(temple[2],[0,-5,9]),add(temple[3],[3*dir,-18,9])],[dir,.03,.49],
        1.24,.59,dye(root,tip,.61),13,u,.71,-1.14,2.16)
    }
  }
  // Fine crescent over the hairline. One soft tendril escapes on either
  // side, curving back towards the jaw while leaving the eyes clear.
  if(lod<2){
   const strands=lod?3:7;
   for(let j=0;j<strands;j++){
    const h=j/(strands-1);enter(2901+j);
    const x=signed(),strand=[[-34+4*x,183+10*h,84],[-32+2*x,187+37*h,121+4*x],
      [1+48*h,149+13*h+4*x,121+3*h],[24+30*h,142+h*15+3*x,108-22*h]];
    wave(strand,[.17,.54,1],lod?4.7:j===0?.88:2.82,j===0?.71:2.02,dye(root,tip,.46+.34*h),14,h,.74,.32,1.47)
   }
   for(const s of [-1,1])for(let j=0;j<(lod?1:4);j++){
    const k=s<0?1:0;
    const swoop=[[37*s,172+3*j,71],[s*(83+2*j),149+11*j,87-5*j],
      [s*(86+2*j),101+7*k,15+j*4],[s*(66+3*j),38+12*k+8*j,64+2*j]];
    wave(swoop,[s,.13,.49],j?1.51:3.93,j?.84:1.76,dye(root,tip,.68+j*.083),17,.27*j,.81,.92+1.2*k,3.93);
   }
  }
  const each=[15,9,4][lod];
  for(const dir of [-1,1])for(let j=0;j<each;j++){
   const f=j/(each-1),a=dir*(.24+2.85*f);
   enter(590+dir*51+Math.round(47*f));
   const q=signed(),h=rand(),tuck=dir<0?.481:0;
   const b=dir*(.968+tuck+(2.21-tuck)*f+.048*q),x=sin(b),z=cos(b);
   const p=scalp(a,.27,1);
   const stops=[scalp(a,.81,-1),[p[0]*1.51,223+34*h,12+(p[2]-9)*1.71-46*tuck],
    [x*(112+18*h),86+14*q,12+z*154],[x*(75+16*h)+6*q,6+37*h+17*f+10*sin(6*f),9+z*(106+12*q)]];
   const col=dye(root,(j%6===4?streak:tip),.52+rand()*.46);
   const ref=[x,.04,z],w=8.24+2.13*h;
   if(lod)wave(stops,ref,lod===1?15:27,11,col,16,h,.36,1.75,2.);
   else{
    const strand=(t,side)=>{
     const point=cubic(stops,t),offset=side*2.89*(.24+.76*sin(PI*(.13+t*.78))),v=(23+4*h)*t+h*PI;
     const curl=9.6*t*t*t*sin(t*13+q);
     return [point[0]+offset*(x*cos(v)+z*sin(v))+z*curl,point[1]+offset*min(1,1-t+.17)*sin(v),point[2]+offset*(z*cos(v)-x*sin(v))-x*curl];
    };
    for(const side of [-1,1])lock(t=>strand(t,side),ref,w*.67,6.35,shade(col,side>0?1:.79),22,h,.41,1.89,2.63,29);
    if(j%2===0){
      // Loose fibres reconnect with their own guide half-way down the
      // twist. Their tips sway a fraction later than the body of the lock.
      const length=1.014+.038*q;
      for(const sign of [-1,1]){
        const fine=t=>{
           const f=t*length,center=strand(f,sign),arc=4.1*sin(t*8.24+2*h+sign);
           const s=6.6*sign+arc*.97,d=2.7+1.92*sin(t*11+sign);
           return [center[0]+z*s+x*d,center[1]-.92*arc,center[2]-x*s+z*d]
        };
        lock(fine,ref,.94,.82,shade(col,1.17),19,.622*h,.78,.41,3.71)
      }
    }
    if(j===2||j===8){
     const t=.708+.153*h;
     for(const k of [-1,0,1]){
      const p=strand(t+k*.015,0);
      ball(...p,8.1,k?1.22:5.19,8.1,k?0xd39f60:0x7b523b,5,9,4);
     }
    }
   }
  }
 }else if(coils){

  // Two curl patterns on a Fermat spiral. Each section rises from the
  // skull, turns away from its neighbour and finishes with an open hook.
  const loose=s===1,count=(loose?[102,32,10]:[141,39,10])[lod];
  for(let j=0;j<count;j++){
   const a=(j*2.39996323+PI)%(2*PI)-PI,rad=sqrt((j+.52)/count),x=sin(a),z=cos(a);
   enter(694+j);
   const outer=(loose?1.081:.97)+.019*max(0,z)-.07*abs(x);
   const at=1-rad*outer/hairline(a);
   const p=scalp(a,at,1),normal=radial(p);
   const h=rand(),phase=rand()*PI*2,q=signed();
   const width=(loose?8.29:5.44)*(.83+.28*h);
   const horizon=unit([cos(phase),0,sin(phase)]);
   const ortho=unit(cross(normal,horizon)),across=unit(cross(ortho,normal));
   const rise=(loose?18:12)+(loose?15:7)*h-rad*(loose?8:6);
   const wave=t=>{
    const phi=(loose?5.86:7.22)*t+q;
    const size=width*(.27+.73*sin(t*PI*.912));
    const height=t*6+rise*sin(t*PI*.943);
    let k=add(add(add(p,normal,height),across,size*sin(phi)),ortho,size*cos(phi));
    if(loose)k=add(k,[3,3,14],t*(.73+.5*h));
    k[0]=p[0]+(k[0]-p[0])*(loose?.51:.46);
    k[2]=p[2]+(k[2]-p[2])*(loose?.78:.65);
    return k;
   };
   const col=dye(root,j%17===6?streak:tip,.27+rand()*.61);
   const w=lod===2?21:lod?12:loose?8.1:6.92;
   lock(wave,normal,w,w*.94,col,lod?10:12,h,.61,q*1.69,.76);
   if(!lod&&j%3===0)lock(t=>add(wave(t),normal,6.79*t),normal,1.41,.81,shade(col,1.38),11,h,.82,q*1.48,1.16);
  }
  if(loose&&lod<2)for(let j=0;j<(lod?6:16);j++){
   enter(858+j);const f=j/(lod?5:15),x=-52+92*f,t=rand(),q=signed();
   const tuft=[[x,173,65],[x-23+32*q,223+22*t,117-16*q*q],[x+19+26*t,169+23*q,127-31*abs(f-.5)],
    [x+12*q,139+27*t+9*q,108-(x*x)*.007]];
   wave(tuft,[0,.16,1],lod?12:6.75,4.71,dye(root,tip,.47+.43*rand()),13,t,.81,1.46*q,2.07);
  }
 }else{
  const loose=s===5,count=[30,14,6][lod];
  // A defined part with the long side folding over itself. Style five
  // carries the weight further forward, with a shorter, broken fringe.
  for(let j=0;j<count;j++){
   const f=j/(count-1);
   enter(895+Math.round(83*f));
   const q=signed(),h=rand(),a=turn*(.57+f*2.49);
   const bang=f<.364,front=1-smooth(0,.52,f),sweep=turn*(51+27*h);
   const rootPoint=[-turn*(32-17*f),191+22*sin(PI*f),80-f*144];
   const tuft=[rootPoint,
    [sweep*.28,241+13*h,77-137*f+front*(loose?54:29)],
    [turn*(99-34*f),208+19*q,48-143*f+front*(loose?62:45)],
    add(scalp(a,.161+q*.051,4),[q*3,bang&&loose?-13*h:9*q,bang?13*h:-5])];
   const col=(j%9===3)?streak:dye(tip,root,.27+.65*rand());
   const ref=t=>unit([turn*t,.9*(1-t),.83-1.64*f]);
   wave(tuft,ref,[11.6,18,31][lod],6.71,col,13,h,.68,.41*q,1.47);
   if(!lod&&j%2===1)wave([tuft[0],add(tuft[1],[9*q,12,4]),add(tuft[2],[9*turn,9,q*7]),add(tuft[3],[1,-10,8*q])],
    ref,1.53,.91,shade(col,1.19),13,h,.82,.45*q,2.2);
  }
  if(lod<2){
   for(let j=0;j<(lod?6:13);j++){
    const f=j/(lod?5:12),a=-turn*(.71+1.93*f);
    enter(991+Math.round(81*f));const h=rand(),q=signed();
    wave([[-turn*31,190+14*sin(PI*f),69-122*f],
     [-turn*67,219+12*h,82-151*f],[-turn*84,180+15*q,52-139*f],scalp(a,.124,3)],
     [-turn,.58,.86-f*1.32],lod?14:9.21,5.26,dye(root,tip,.34+.58*rand()),12,h,.77);
   }
   for(let j=0;j<(lod?6:18);j++){
    const f=j/(lod?5:17),x=turn*(83*f-37);
    enter(1101+Math.round(f*67));
    const h=rand(),q=signed();
    const tuft=loose?
      [[-turn*(40-f*29),177+16*f,76],[-turn*(34-47*f),225+29*f,114+h*13],
       [x+turn*39,161+23*q,123-24*f],[x+turn*(21+8*q),143+24*h+12*f,104-.012*x*x-13*f]]:
      [[-turn*(41-25*f),169+18*f,71],[-turn*(22-f*49),228+9*q+12*f,121+9*h-38*f],
       [turn*(35+49*f),156+31*f+28*q,114-36*f],[turn*(43+32*f+6*q),144+36*h,94-36*f]];
    wave(tuft,[turn*.34,.39,1],lod?14:loose?5.86:9.34,loose?4.08:6.24,j===5?streak:dye(root,tip,.48+.5*h),14,h,.79,.82*q,1.42);
    if(!lod&&j%3===1)wave([tuft[0],add(tuft[1],[-turn*6,0,11]),add(tuft[2],[turn*2,-12,8]),
       add(tuft[3],[-turn*17,-14-4*q,1])],[turn*.24,.29,1],1.46,.82,shade(tip,1.09),16,f,.96,.69*q,2.23);
    if(!lod&&j%2===1)wave([tuft[0],add(tuft[1],[9*q,7*h,4]),add(tuft[2],[9*q,9*q,7]),add(tuft[3],[5*q,-13*h,6])],
      [turn*.34,.39,1],1.9,.96,dye(root,tip,.51+.39*h),14,h,.88,.71*q,2.33);
   }
  }
 }
}

