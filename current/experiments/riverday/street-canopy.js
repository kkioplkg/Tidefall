// One plant per habit at three resolutions. They all share the ordinary
// wind, shadow and water-reflection passes in elm.js, including the leaves.
import {linear,rng,plant,oct,solid} from './mesh.js';
const {PI,sin,cos}=Math;
export const whiteElm=4,pleached=5,birch=6,bark=70;
export const names=['Linden','Lombardy','Alder','Willow','White elm','Pleached lime','Silver birch'];
export const heart=[0,0,0,0,14.46,4.88,8.59];

export function grow(id,tree,green,card,cheap,far){
 const R=rng(id*3269+17),r=rng(id*4001+73);
 const limb=(P,B,w,d,c,m=bark)=>tree.pin(P,B,w,c,m,cheap?5:8,d);
 const step=(a,b,t)=>a.map((k,i)=>k+(b[i]-k)*t);
 const size=far?2:cheap?1:0;
 const spray=(P,tint,amount,diameter,depth,slope=.85)=>{
    for(let i=0;i<amount[size];i++){
       const a=2*PI*r(),v=diameter*.447*r();
       const t=diameter*(.917+.262*r());
       const p=[P[0]+v*cos(a),P[1]+v*(r()-.483)*1.7,P[2]+v*sin(a)];
       card(p,a+.655*r(),(r()-.5)*2.7*slope,t,linear(tint,(.689+.522*r())*(.798+.277*depth)),depth)
    }
 };
 if(id===whiteElm){
    // Leave the first five metres clear. The long lower forks lean over
    // the street, with fine fans up above the arches, not a conical cap.
    const fork=[.089,5.32,-.128];
    if(!far){
       const base=[.038,.827,.034],neck=[-.057,3.472,.011];
       if(cheap)limb([0,-.126,0],fork,.341,.201,0x655847);
       else{
          limb([0,-.126,0],base,.354,.26,0x776857);
          limb(base,neck,.26,.211,0x716250);
          limb(neck,fork,.213,.197,0x675948)
       }
       if(!cheap)for(let j=0;j<6;j++){
          const a=PI*j/3,dir=[cos(a),0,sin(a)];
          limb([.369*dir[0],.012,.369*dir[2]],[.148*dir[0],.689+.13*cos(j),.148*dir[2]],.061,.094,0x62513d);
          const b=[.032+.221*cos(a),.796,.034+.221*sin(a)];
          limb(b,[-.048+.21*cos(a+.103),3.313,.01+.21*sin(a+.103)],.036,.016,j%2?0x51473c:0x847562)
       }
    }
    const split=[0,1.454,3.083,4.637].map((a,i)=>{
       const v=[.609*cos(a),6.479+.207*i,.709*sin(a)];
       if(!far)limb(fork,v,.135,.105,0x584637);
       return v
    });
    for(let j=0;j<16;j++){
       const a=2.39996*j+.191*R(),u=j/15;
       const len=6.311-4.643*u+.476*R(),y=11.87+6.352*u+.972*R();
       const radial=(t,h,v=0)=>[cos(a+v)*len*t,h,sin(a+v)*len*t];
       const base=radial(.231,7.938+3.42*u,.158),mid=radial(.649,y-1.286,-.061);
       const tip=radial(1,y);
       if(!far&&(!cheap||j%3===0)){
          const first=split[Math.round(a*2/PI)%4];
          limb(first,base,.079,.071,0x51483d);
          limb(base,mid,.076,.047,0x605546);
          if(!cheap)limb(mid,tip,.048,.021,0x574631);
       }
       for(let k=0;k<6;k++){
          const b=a+(k%2?1:-1)*(.796+.927*R()),d=.477+.713*R();
          const start=step(mid,tip,.156*k);
          const q=[start[0]+cos(b)*d,start[1]+.767+R()*1.019,start[2]+sin(b)*d];
          if(far&&k%3!==1||cheap&&!far&&k%2===0)continue;
          if(!cheap)limb(start,q,.04,.016,0x736148);
          spray(q,j%4?0x54763a:0x63803a,[7,3,1],[2.751,4.252,6.438][size],.407+.447*u+.103*(k/5))
       }
    }
 }else if(id===pleached){
    // A clipped box above a single clean stem. An inset dense core
    // preserves the four flat faces beyond leaf distance.
    if(!far){
       limb([0,0,0],[0,3.78,0],.166,.092,0x72533d);
       for(let i=0;!cheap&&i<5;i++)limb([0,2.778,0],[cos(1.2566*i),4.73,sin(1.2566*i)],.071,.019,0x655741)
    }
    solid(tree,oct(0,0,3.349,3.349,.193),2.883,5.474,0x34502a,plant,0x4a6937);
    for(let i=0;i<4;i++){
       let a=i*PI*.5;
       for(let j=0;j<7;j++)for(let k=0;k<6;k++){
          if(cheap&&j%2||far&&k%2)continue;
          const w=(j-3)*.518,v=1.57+.099*R(),t=k/5;
          const p=[cos(a)*w+v*sin(a),3.098+t*2.446,-sin(a)*w+v*cos(a)];
          spray(p,k>3?0x5e782f:0x3f5f28,[3,1,1],[.937,1.613,2.031][size],.337+.526*t,.91)
       }
    }
    if(!far)for(let j=-2;j<3;j++)for(let k=-2;k<3;k++)spray([.637*j,5.457,.631*k],0x6f8a38,[3,1,1],1.286,.951)
 }else if(id===birch){
    const A=[[0,-.217,0],[.091,2.476,-.061],[.131,5.827,.083],[.639,9.462,.118],[.857,12.484,-.312]];
    for(let i=0;i<4;i++){
       // Thin pale bark and interrupted lenticels which taper up the stem.
       const w=.201-i*.043;
       if(!far)limb(A[i],A[i+1],w,w-.043,i===0?0xc8bba3:0xebdec4);
       for(let j=0;!cheap&&j<10;j++){
          const t=.064+.093*j,a=4.241*j+i,b=w-.043*t;
          const [x,y,z]=step(A[i],A[i+1],t);
          const p=s=>[x+.981*b*cos(a+s),y+s*.011,z+.981*b*sin(a+s)];
          tree.pin(p(-.689),p(.092),.028-.004*i,0x665849,0,4,.016);
          tree.pin(p(.092),p(.569),.017,0x4b4539,0,4,.005)
       }
    }
    for(let j=0;j<19;j++){
       const t=j/18,a=2.4*j+.338*R();
       const range=1.395*(.69+.537*R())*(1-.84*t*t);
       const at=(u,h,b)=>[.119+.644*t+cos(a+b)*u,h,sin(a+b)*u-.189*t];
       const tip=at(range,4.14+8.223*t+.59*R(),.13);
       if(!cheap)limb(at(0,2.898+8.855*t,0),tip,.043,.013,0x918470);
       for(let k=0;k<5;k++){
          const d=k*.269-.49,h=tip[1]+R()*.92-.312;
          const P=at(range+.541*cos(4.1*d),h,d);
          if(far&&k!==2||cheap&&!far&&k%2!==0)continue;
          if(!cheap)limb(tip,[P[0],h-.744,P[2]],.014,.006,0x726147);
          spray(P,j%3?0x71933d:0x66813e,[3,1,1],[1.426,2.262,3.778][size],.36+.421*t,.49)
       }
    }
 }
 return {tree:tree.n.length?tree.geometry():null,green:green.geometry()}
}
