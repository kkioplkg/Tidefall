// Upper rain garden. From the north lookout the pools form a deep V
// under the curve of the planet. The trees break the ties between levels.
import {levels,slateBack,spans,bow,intakes} from './upper-water-plan.js';
import {upperWater} from './upper-water.js';
import {Press,light,lit,grate,metal,concrete,foliage,slate,iron,ink,copper,brass} from './north-engine.js';
import {stamp,stream} from './north-plan.js';
const {PI,cos,sin,max,min,abs}=Math;
const green=0x204845,jade=0x52806c,waterwheel=0x296068,
 mint=0xa5f6de,field=0x21454c,hearth=0xffbb79,amber=0xbd7348,
 vermilion=0x9e5340,oak=0x5b4144,brine=0x344052,
 shell=0xffdf9a,basalt=0x212b38,velvet=0x13212f;
const sides=[-1,1];
const by=(a,z,y)=>[a[0],a[1]+y,a[2]+z];
const blocks=[basalt,brine,0x403b4d,0x2b3343,0x223345,0x314456];
function liner(h,q,A,B,rng){
 const {u,v,i,y,at}=A;
 const step=i===0?-6.637:B.y-.137;
 const endA=at(u),endB=at(v);
 const backX=z=>[z,y,slateBack];
 const low=([x,h,z])=>[x,step,z];
 // Dark foundations run to the escarpment. There is no open back when
 // the camera rises past the lip.
 const edge=(a,b)=>h.q(low(a),a,b,low(b),basalt,concrete);
 edge(endA,backX(u));edge(backX(u),backX(v));edge(backX(v),endB);
 for(const x of [u,v]){
    const pts=at(x);
    h.beam(pts,backX(x),.49,.63,green);
    h.beam(by(pts,0,.279),by(backX(x),0,.279),.095,.231,copper)
 }
 const m=96;
 for(let j=0;j<m;j++){
   const x=u+(v-u)*j/m,X=u+(v-u)*(j+1)/m;
   const a=at(x),b=at(X);
   h.q(a,b,low(b),low(a),blocks[(i*3+Math.floor(j/3))%blocks.length],concrete);
   // The stone beneath the wetted interval and the long, dry terraces.
   const g=[x,y-.172,slateBack],G=[X,y-.172,slateBack];
   h.q(g,G,by(b,-.021,-.172),by(a,-.021,-.172),field,concrete);
   if(i===0)continue;
   const wet=X>A.left&&x<A.right;
   const brick=blocks[Math.floor(rng()*blocks.length)];
   if(wet){
      h.beam(by(a,.107,-.121),by(b,.107,-.121),.251,.39,waterwheel);
      continue
   }
   h.beam(by(a,0,-.223),by(b,0,-.223),.56,.714,oak);
   h.beam(by(a,.263,.012),by(b,.263,.012),.162,.184,brass);
   h.beam(by(a,.312,-.438),by(b,.312,-.438),.192,.222,basalt);
   const dist=abs((x+X)*.5-A.channel);
   h.beam(by(a,-.017,.311),by(b,-.017,.311),.726,1.529,green,grate);
   if(j%11!==0&&dist<A.width*1.769)h.beam(by(a,.418,-.483),by(b,.418,-.483),.056,.087,lit(i%3?hearth:mint,.86),light);
   if(j%4===0){
     const c=at(x,.284,-.223),d=low(c);
     h.beam(d,c,.288,.682,brick);
     q.beam(by(c,.349,-.262),by(d,.322,.174),.103,.124,copper)
   }
   if(j%3)continue;
   // Individual deep cut rooms below the moss, overlooking a lower pool.
   const p=at(x,.166,-1.237);
   if((j*3+i*5)%7<4&&j>1&&j<92){
      const a=y-step,R=min(.583,a*.274);
      h.box(p[0],p[1],p[2],1.594,R+.431,.791,brine);
      h.box(p[0],p[1],p[2]+.431,1.37,R+.124,.152,ink,grate);
      q.lamp(p[0],p[1],p[2]+.504,1.297,R,.116,j%7?hearth:mint,.31+rng()*.473);
      h.box(p[0],p[1]+.588,p[2]+.227,1.992,.173,1.173,oak);
      q.box(p[0],p[1],p[2]+.594,.103,R+.211,.118,iron)
   }
 }
 for(const x of [A.left,A.right]){
    const z=A.edge(x),low=i?B.y:1.317;
    if(!i)continue;
    const s=x<A.channel?-1:1;
    // Tapering cheeks feed the crest without interrupting the flow.
    const side=x+s*.572,H=y+.737;
    h.box(side,(H+low)*.5,z+.43,1.088,H-low,1.76,slate);
    h.box(side,H,z+.423,1.243,.33,1.967,copper);
    h.lamp(side,H+.157,z+1.193,.73,.103,.372,s<0?mint:shell,.893);
    h.box(side,(H+low)*.5,z+1.353,.673,H-low-.281,.224,iron,grate);
    q.box(side,(H+low)*.5,z+1.449,.176,H-low-.413,.151,brass)
 }
}
// Copper and stone margins for the six stretches of open water.
function channel(h,q,A,next){
 const B=next;
 for(const s of sides){
    const x=s<0?A.left:A.right;
    const X=s<0?B.left:B.right;
    const ramp=f=>[x+(X-x)*f+s*(.631+.866*sin(f*PI)),
       A.y+.142,A.edge(x)+(B.edge(X)-A.edge(x))*f];
    const rim=f=>{const [x,y,z]=ramp(f);return [x+s*.886,y+.21,z]};
    const recess=f=>{const [x,y,z]=ramp(f);return [x+s*1.193,y+.539,z]};
    for(let j=0;j<11;j++){
       const a=j/11,b=(j+1)/11;
       h.beam(ramp(a),ramp(b),.421,.416,brine);
       h.beam(rim(a),rim(b),1.864,.658,green);
       h.beam(recess(a),recess(b),.191,.144,brass);
       if(j===5||j===9){
          const [x,y,z]=rim(a);
          h.box(x,y+.683,z,.522,1.245,.504,oak);
          h.lamp(x,y+1.337,z,.369,.254,.374,A.i%2?shell:mint,1.241);
          q.box(x,y+1.554,z,.787,.171,.79,copper)
       }
    }
    const start=s===-1?A.u:x+1.723,end=s===-1?x-1.744:A.v;
    const steps=32;
    for(let j=0;j<steps;j++){
        const p=start+j*(end-start)/steps,u=p+(end-start)/steps;
        const f=x=>A.edge(x)-1.63;
        const row=(x,z,g)=>[x,A.y+g,z];
        const rear=x=>min(f(x)-.861,B.edge(x)+.041);
        const a=row(p,f(p),.689),b=row(u,f(u),.689),c=row(u,rear(u),.793),d=row(p,rear(p),.793);
        h.q(a,b,c,d,j%5?field:green,grate);
        h.q(a,b,by(b,0,-.791),by(a,0,-.791),basalt,concrete);
        if(j===0||j===steps-1){
            const x=j?b:a,y=j?c:d;
            h.q(x,y,by(y,0,-1.191),by(x,0,-1.191),field)
        }
    }
 }
}
function coping(h,q){
 for(const bridge of spans){
    const pt=t=>bow(bridge,t);
    for(let j=-12;j<12;j++){
       const P=pt(j/12),R=pt((j+1)/12);
       h.beam(P,R,.536,2.613,j%3?oak:vermilion,metal);
       for(const s of sides){
          const side=p=>by(p,s*1.227,.977);
          h.beam(side(P),side(R),.123,.156,copper);
          h.beam(by(P,s*1.338,-.217),by(R,s*1.338,-.217),.177,.13,brass);
          if(j%2===0)q.trim(side(P),by(P,s*1.227,.194),.083,amber);
          if(j===6||j===-6){
             q.box(...by(P,s*1.227,1.19),.188,.634,.188,copper);
             h.lamp(...by(P,s*1.227,1.573),.18,.489,.189,shell,1.025)
          }
       }
    }
    for(const s of sides){
       for(const f of [.789,.993]){
          const [u,v,w]=pt(f*s);
          h.box(u,v-1.495,w,.927,3.917,2.811,basalt,grate);
          h.box(u,v-.293,w,1.114,.444,3.016,brass)
       }
    }
 }
}
// The top pool has its own upstream wall. The three screened feeds
// sit below the sight line from the deck to the lowest part of the ring.
function headworks(h,q){
 const A=levels.at(-1),{channel:x,y,u,v}=A,z=slateBack;
 const bed={...A,edge:()=>slateBack,left:x-4.487,right:x+4.487};
 channel(h,q,A,bed);
 h.box((u+v)*.5,y+.512,z-.054,v-u,1.971,1.266,basalt,grate);
 h.box((u+v)*.5,y+1.397,z-.073,v-u+.139,.226,1.731,green);
 h.box(x,y+.616,z+.398,11.833,2.097,1.521,ink,grate);
 for(let i=-1;i<=1;i++){
    const X=x+3.485*i;
    h.box(X,y+.601,z+1.143,2.962,1.398,.246,velvet,grate);
    h.lamp(X,y+.512,z+1.258,2.663,.781,.099,mint,.389);
    for(let j=-5;j<=5;j++)q.box(X+.22*j,y+.601,z+1.322,.111,1.322,.186,green);
    for(const s of sides){
       const U=X+s*1.532;
       h.box(U,y+.763,z+1.417,.407,1.772,.994,brine);
       q.box(U,y+1.561,z+1.896,.259,.183,.131,brass)
    }
 }
 h.box(x,y+1.679,z+.766,11.941,.27,2.228,oak);
 h.box(x,y+1.759,z+.526,12.372,.192,2.643,copper);
 for(const dir of sides){
    const span=17.685;
    for(const m of [0,1]){
       const Y=y+.681+.484*m,Z=z+.857;
       const w=x+dir*5.612,t=w+dir*span;
       q.pipe([[w,Y,Z],[t-dir*2.6,Y,Z],[t,Y,Z],[t+.717*dir,Y+.24,Z-.541],[t+.74*dir,Y+.795,Z-1.019]],.156,m?copper:jade,metal,17,7)
    }
    for(let k=0;k<6;k++){
       const X=x+dir*(6.68+k*2.587);
       q.box(X,y+.735,z+.803,.287,1.513,.826,iron);
       h.lamp(X,y+1.318,z+1.222,.189,.267,.081,shell,.756)
    }
 }
 // Ceramic covers above the two service shafts. A shallow rib and a
 // continuous slit of amber give the rain pass an address from the air.
 for(const {x,b,angle,crown} of intakes){
    const row=(t,v=0)=>[x+t*cos(angle)+v*sin(angle),z+2.492-t*sin(angle)+v*cos(angle)];
    const pt=(t,h,v)=>{const [x,z]=row(t,v);return [x,y+h,z]};
    const roof=(t,v,d=0)=>pt(t*b,crown+d-.584*t*t-.284*v*v,v*1.735);
    h.profile(x,y+.97,z+2.492,b*1.864,2.168,3.011,green,grate,angle);
    for(let j=-7;j<7;j++){
       const t=j/7,r=(j+1)/7;
       for(const dir of sides){
          const a=roof(t,dir),c=roof(r,dir);
          const bottom=u=>pt(b*u,1.44,1.496*dir);
          h.q(roof(t,0),a,c,roof(r,0),j%3?green:jade,metal);
          h.q(bottom(t),a,c,bottom(r),lit(hearth,.242),light);
          h.trim(a,c,.156,copper);
          q.trim(bottom(t),a,.176,brine);
          if(j%2===0)q.trim(roof(t,0,.071),roof(t,dir,.071),.119,amber)
       }
    }
    for(const s of sides){
       h.q(roof(s,-1),roof(s,1),pt(b*s,.133,1.572),pt(b*s,.133,-1.572),basalt,metal);
       q.trim(pt(.981*b*s,.398,1.498),roof(s,1),.147,brass)
    }
 }
}
export function upperGarden(kit){
 const h=new Press(),q=new Press();
 const work=upperWater(kit);
 for(const A of levels){
    const rng=stream(stamp(687312,124,A.i));
    liner(h,q,A,levels[A.i-1],rng);
    if(A.i<levels.length-1)channel(h,q,A,levels[A.i+1])
 }
 coping(h,q);
 headworks(h,q);
 work.trees=groves(kit,h,q);
 kit.add(h,'Upper garden · six contour lines');
 kit.add(q,'Upper garden · copper galleries',401);
 kit.api.rain.falls=work
}

// A dark, graduated shoulder on each side holds the bright opening to
// the northern planet. Shade plants pool under the bridge landings.
function groves(kit,h,q){
 const green=[0x264947,0x285460,0x164c44,0x345251,0x29505d,0x295250],
       flame=[0x823640,0x9a5343,0xa56943,0x80577d,0x733649,0x9b5963];
 const forms=[0,4,1,3,0,4,2,3,3,1];
 const records=[];
 const put=(x,y,z,height,key,species,tint)=>{
    const H=min(32.81-y,height);
    kit.api.groves.push({x,z,H:y,size:H,species,key,tint});
    records.push([x,y,z,H,species,tint])
 };
 const wild=(x,y,z,r,key,petal=false)=>{
    const rnd=stream(key);
    for(let j=0;j<5;j++){
       const a=j*2.399+key%23,p=.375+rnd()*.83;
       const ink=petal&&j%2===0?flame[Math.floor(flame.length*rnd())]:green[Math.floor(green.length*rnd())];
       const X=x+r*.64*cos(a),Z=z+r*.5*sin(a);
       const t=r*p;
       const p0=[X,y,Z];
       const p2=[X+r*.263*cos(a),y+t,Z+r*.257*sin(a)];
       const point=i=>[X+cos(a+i)*r*.448,y+t*(.473+.127*cos(2.59*i)),Z+sin(a+i)*r*.519];
       for(let k=0;k<4;k++){
          const P=point(PI*.5*k),T=point(PI*.5*(k+1));
          q.q(p0,P,p2,T,ink,foliage)
       }
    }
 };
 for(const A of levels){
   const {i,y,edge,channel,width}=A;
   const B=levels[i+1];
   const rnd=stream(stamp(51609,49,A.i));
   for(const side of sides){
      const outer=(side===-1?A.u:A.v)-side*2.03;
      const inner=channel+side*(width*.5+3.617);
      const bed=(x,k)=>edge(x)-2.421-k*(edge(x)-(B?.edge(x)??slateBack)-3.591);
      for(let j=0;j<6;j++){
         let f=(j+.226+rnd()*.611)/6;
         if(A.i===0&&j===0)f+=.111;
         const X=inner*(1.-f)+outer*f,Z=bed(X,.286+.456*rnd());
         let species=forms[(i*19+j*17+(side>0?2:0))%forms.length];
         if(j===0&&i%2===1)species=3;
         if(j===0&&i===5)species=1;
         if(i===6&&j===0)continue;
         if(i===0&&j===0)continue;
         let H=(4.14+f*4.15+rnd()*4.61)*(i===0?.92:i===6?.811:1);
         if(i===4&&j===2)H*=1.341;
         if(i%2===1&&j===0)H=4.373+f*4.1;
         const colors=species===3?flame:green;
         const tint=colors[Math.floor(rnd()*colors.length)];
         const seed=stamp(15841,1941+i*23+j,378+side);
         put(X,y+.54,Z,H,seed,species,tint);
         if(j>1&&j<5&&i%2===0){
            put(X-side*2.187,y+.452,Z+1.077,H*.473,stamp(seed,193,63),2,green[j%6])
         }
      }
      for(let j=0;j<29;j++){
         const x=inner+(outer-inner)*(j+rnd())/29;
         const z=bed(x,.055+.734*rnd());
         const r=.317+rnd()*(1.33+.532*abs(cos(i+j*.733)));
         wild(x,y+.449,z,r,stamp(62*i,809+j,239+side),j%7===2||i%3===2&&j%9===4)
      }
      // Lichen clings to the underside of the stone coping.
      for(let j=0;j<33;j++){
         const x=(inner-1.144*side)+(outer-inner+1.144*side)*(j+.763*rnd())/33;
         const z=edge(x);
         const r=.354+rnd()*.861;
         wild(x,y+.386,z-.164,r,stamp(i*113,497+j,807+side),j%13===3||i%3===0&&j%7===4);
         if(i===0||j%3===0)continue;
         const reach=.355+.743*r*rnd();
         for(let t=-1;t<=1;t++){
            const a=x+t*.221,m=reach*(.622+rnd()*.417);
            q.q([a-.343,y+.731,z+.288],[a+.162,y+.52,z+.393],[a+.154,y-m*.683,z+.48],[a-.09,y-m,z+.532],green[(i*3+j)%6],foliage)
         }
      }
   }
 }
 return records
}
