import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
import {promenade,piers,ringHub,passages,inHall} from './waterfront-plan.js';
import {scales,docks} from './weigh-plan.js';
import {rainLink} from './rain-plan.js';
const landings=[...docks,rainLink];
const hub=ringHub;
const axis=(a,b)=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz);
 return [dx/l,dz/l]
};
const loop=promenade;
const n=loop.length;
const joint=(i,t)=>{
 const u=loop[(i+n-1)%n],v=loop[i%n],w=loop[(i+1)%n];
 const [a,b]=axis(u,v),[c,d]=axis(v,w),k=t/(1+a*c+b*d);
 return [v[0]+k*(b+d),v[1]-k*(a+c)]
};
const pad=(p,h)=>[p[0],h,p[1]];
const deck=(h,a,b,c,d,H,col,mat)=>h.q(pad(a,H),pad(b,H),pad(c,H),pad(d,H),col,mat);
const mix=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
function openAt(x,z){
 if(inHall(x,z,-.09))return true;
 for(const [a,b,w,d]of passages)if(abs(x-a)<w+.18&&abs(z-b)<d+.21)return true;
 return false
}
function length(h,d,u,v,fixed=true){
 const D=hypot(u[0]-v[0],u[1]-v[1]),K=Math.ceil(D/2.239);
 for(let j=0;j<K;j++){
    const a=mix(u,v,j/K),b=mix(u,v,(j+1)/K);
    if(fixed&&openAt(...mix(a,b,.5)))continue;
    h.strip(a,b,y+.195,.397,.152,slate,grate);
    h.strip(a,b,y+.991,.089,.127,brass);
    h.strip(a,b,y+.878,.045,.104,lit(ivory,.913),light);
    d.box(a[0],y+.684,a[1],.111,.717,.109,tin);
    if(j+1===K)d.box(b[0],y+.684,b[1],.116,.766,.111,tin)
 }
}
export function meridianIsle(kit){
 const h=new Press(),d=new Press();
 const [l,r,t,b]=piers;
 const band=0xd58b45;
 // The island is held in a second ring of tide gates. The vehicle duct and
 // the little line-11 station survive between ground and pedestrian level.
 h.box(-209,1.252,-570,160,2.83,115.44,0x203043,grate);
 h.box(-209,y-.472,-570,160,.031,115.42,0x176584,water);
 for(let j=0;j<n;j++){
   const A=loop[j],B=loop[(j+1)%n];
   const face=(s,a)=>joint(j+s,loop[(j+s)%n][2]*a);
   const a=face(0,1),b=face(1,1),c=face(1,-1),e=face(0,-1);
   deck(h,a,b,c,e,y-.01,0x574855,paving);
   h.face(a,b,2.169,y-.012,slate,grate);
   h.face(e,c,2.149,y-.012,iron,grate);
   h.tri([hub[0],y-.232,hub[1]],pad(a,y-.232),pad(b,y-.232),0x383240,concrete);
   h.strip(c,e,y-.193,.136,.133,lit(orange,1.13),light);
   const x=(A[0]+B[0])*.5,z=(A[1]+B[1])*.5,D=hypot(B[0]-A[0],B[1]-A[1]);
   for(const s of either){
     const u=face(0,s),v=face(1,s);
     if(j>1){
        const portal=s>0&&landings.find(b=>b.segments.includes(j));
        if(portal){
           const breaks=[0,1];
           for(const q of either){
              const t=(portal.z+q*scales.opening-u[1])/(v[1]-u[1]);
              if(t>0&&t<1)breaks.push(t)
           }
           breaks.sort((a,b)=>a-b);
           for(let l=1;l<breaks.length;l++){
              const first=breaks[l-1],last=breaks[l];
              if(abs(mix(u,v,(first+last)*.5)[1]-portal.z)>scales.opening)
                 length(h,d,mix(u,v,first),mix(u,v,last))
           }
        }else length(h,d,u,v)
     }
     h.strip(face(0,s*.838),face(1,s*.838),y+.009,.025,.049,lit(j%5?ivory:blue,.9),light);
     if(s<0)continue;
     const k=Math.ceil(D/2.416);
     for(let i=0;i<k;i++){
       const U=mix(A,B,(i+.315)/k),V=mix(A,B,(i+.578)/k);
       d.strip(U,V,y+.009,.028,.079,band,metal);
     }
   }
   if(j>2&&j<26){
     const [u,v]=face(0,-.953);
     if(!openAt(u,v)&&!(abs(u+171.55)<3&&abs(v+613.737)<5)){
        const H=j%2===0?3.814:2.747;
        h.box(u,y+H*.5,v,.149,H,.157,ink);
        h.box(u,y+H,v,.42,.542,.34,copper);
        h.lamp(u,y+H-.18,v,.354,.516,.377,j%3?ivory:pearl,1.566);
        kit.pool(u,v,ivory,6.721,7.377,1)
     }
   }
   kit.pool(x,z,j%3?ivory:orange,6.2,5.6,.554)
 }
 // Cut the opening on the exact inner edge, even where a gate straddles
 // two different chords. Continue the handrail to the jamb, not the centre.
 for(const b of landings){
    const points=[],{z,x}=b;
    for(const j of b.segments){
       const u=joint(j,loop[j][2]),v=joint(j+1,loop[j+1][2]);
       for(const q of either){
          const z0=z+q*scales.opening,t=(z0-u[1])/(v[1]-u[1]);
          if(t>=0&&t<=1){
             const p=mix(u,v,t);points.push(p);
             length(h,d,[x,z0],p,false);
             h.strip([x,z0],p,y+.035,.095,.132,lit(b.col,1.124),light)
          }
       }
       if(abs(v[1]-z)<scales.opening)points.push(v)
    }
    points.sort((a,b)=>a[1]-b[1]);
    if(points.length<2)throw Error('Missing Weigh House threshold');
    for(let l=1;l<points.length;l++){
       const a=points[l-1],v=points[l],c=[x,a[1]],e=[x,v[1]];
       deck(h,a,c,e,v,y-.011,0x514952,paving);
       if(l===1)h.face(a,c,y-1.07,y-.011,iron,concrete);
       if(l===points.length-1)h.face(v,e,y-1.07,y-.011,iron,concrete)
    }
    kit.pool((x+points[0][0])*.5,z,b.col,8.613,4.51,.75)
 }
 for(const [x,z,w,l,mode] of passages){
   if(mode==='clock')continue;
   h.box(x,y-.427,z,2*w,.841,2*l,0x474758,paving);
   for(const a of either){
     // Stop the handrails where they meet the outside face of the ring.
     const u=mode==='lake'?x+a*w:x+(mode==='west'?-w:1.86),
           v=mode==='lake'?z-l*.699:z+a*l;
     const u1=mode==='lake'?u:x+(mode==='west'?5.694:w),
           v1=mode==='lake'?z+3.898:v;
     length(h,d,[u,v],[u1,v1],false);
     h.strip([u,v],[u1,v1],y+.03,.059,.129,lit(blue,1.117),light)
   }
   kit.pool(x,z,pearl,5.7,6.143,.83)
 }
 // The garden edge is deliberately separate from the two slip roads.
 for(const [u,v] of [
   [[l,t],[-185.145,t]],[[-177.565,t],[r,t]],
   [[l,t],[l,-594.97]],[[l,-588.708],[l,b]],[[r,t],[r,-589.439]],[[r,-582.021],[r,b]]
 ])length(h,d,u,v,false);
 // Two enamel faces share one frame. The southern sign sits just outside
 // the clock case. All three throats clear a full boost from the walkway.
 for(const [u,v,id,angle,L] of [[-149.047,-573.28,'pass',0,5.489],[-181.35,-626.528,'park',0,7.428],[-223.421,-519.486,'mid',PI/2,4.282]]){
    const lake=id==='park',reach=L*.5+.092,lip=L*.138+.026,H=5.535+lip;
    const depth=.115+L*.034;
    h.place(u,y,v,angle,()=>{
       sign(h,id,0,H,depth,L,0,lake?1.672:1.72);
       sign(h,lake?'northisle':'exit',0,H,-depth,L,PI,1.719);
       h.box(0,H,0,L+.064,L*.25,.096,iron,grate);
       h.box(0,H+lip+.041,0,L+.409,.095,2*depth+.094,copper);
       h.box(0,5.517,0,L+.365,.098,2*depth+.098,slate);
       h.lamp(0,5.453,0,L*.605,.039,.187,lake?0x96e5dc:ivory,1.189);
       if(lake){
          h.box(0,H+lip+.112,0,L-.147,.079,.492,slate);
          h.box(0,H+lip+.186,0,L*.683,.082,.278,brass);
          h.box(0,H+lip+.264,0,L*.356,.092,.241,copper)
       }
       // Brass knee plates terminate under the case. Jambs are pinned to
       // the handrails, outside the west turn around the north gate.
       for(const s of either){
          const X=s*reach;
          h.box(X,H*.5,0,.191,H+.48,.214,brass);
          h.box(X,.591,0,.242,1.276,.373,iron,grate);
          h.box(X,1.219,0,.284,.099,.401,copper);
          h.lamp(X,2.069,0,.216,1.31,.231,ivory,.942);
          h.box(X,3.867,0,.242,2.218,.277,iron,grate);
          h.box(X,4.978,0,.293,.132,.384,brass);
          h.box(X,5.436,0,.342,.157,.463,slate);
          h.box(X,H+.32,0,.261,lip*1.31,.306,copper);
          h.trim([X,5.309,0],[X-s*.493,5.591,0],.082,brass);
          for(const f of either){
             h.box(X,3.869,f*.151,.077,1.84,.042,copper);
             if(lake){
                // Match the folded rushes on the lake sign and the brass
                // M on the reverse. The two emblems share the same shoes.
                h.box(X,3.671,f*.191,.321,.568,.112,slate);
                for(const k of either)h.box(X,3.671+k*.284,f*.184,.363,.057,.138,brass);
                const stem=(x1,y1,x2,y2)=>h.segment([X+x1,3.671+y1],[X+x2,3.671+y2],f*.264,.026,.026,lit(f>0?0x98f1d3:ivory,1.306),light);
                for(const k of either){
                   if(f>0)for(let j=0;j<3;j++)stem(.121*k,.202-j*.123,0,.041-j*.123);
                   else {stem(.113*k,-.14,.113*k,.14);stem(.113*k,.14,0,.012)}
                }
             }else for(let i=0;i<3;i++)h.lamp(X,3.174+i*.222,f*.185,.167,.051,.029,ivory,1.071)
          }
       }
    });
    kit.pool(u,v,ivory,7,9,.747)
 }
 kit.add(h,'Tide gate and outer ring');kit.add(d,'Meridian · low bronze markers',190);
 kit.api.ring=promenade
}
