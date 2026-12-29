// Tidefall portrait rig. All dimensions local to the head joint in mm.
// Adult head topology and expressions compiled from CC0 MPFB assets by tools/portrait.py.
import * as T from 'three';
import profiles from './heads.json';
import {cut} from './hair.js';
import {spectacles} from './spectacles.js';
import {complexion} from './complexion.js';
export {complexion};

const {sin,cos,pow,PI,abs,min,max,exp,hypot}=Math;
const unpack=(str,Type=Uint8Array)=>new Type(Uint8Array.from(atob(str),x=>x.charCodeAt(0)).buffer);
const quads=unpack(profiles.topology,Uint16Array), pigments=unpack(profiles.pigment);
const tones=[0xe4b398,0xc98a69,0xf0bca3,0x925b45,0xb97558,0xe4ae87,0xda9d7c,0xa6694c];
const eyes=[0x365f6a,0x704124,0x5d5e40,0x3c291c,0x885127,0x455865,0x583525,0x372215];
const brows=[0x34222a,0x241a24,0x603e32,0x372523,0x291a21,0x593530,0x3c2527,0x311d1c];
const cache=new Map();
function rgb(s){
 if(typeof s!=='number')return s;
 if(!cache.has(s))cache.set(s,new T.Color(s).toArray());
 return cache.get(s);
}
function expand(n,[i,d]){
 const dest=new Float32Array(n),ids=unpack(i,Uint16Array),q=unpack(d,Int8Array);
 for(let k=0;k<ids.length;k++)for(let j=0;j<3;j++)dest[ids[k]*3+j]=q[k*3+j]/7;
 return dest;
}
export function portrait(style,lod=0,{split=false,hair=style}={}){
 const P=profiles.people[style],rest=Float32Array.from(unpack(P.pos,Int16Array),n=>n/24);
 const shut=expand(rest.length,P.blink),speak=expand(rest.length,P.talk),ao=unpack(P.ao);
 const pos=[],index=[],tone=[],masks=[],blink=[],talk=[];
 const skin=rgb(tones[style]),iris=rgb(eyes[style]),brow=rgb(brows[style]);
 const fem=!(style%2),[ex,ey,ez]=P.eye;
 const aperture=(rest[3613*3+1]+rest[3627*3+1])*.5-ey+.35;
 const none=[0,0,0];
 const vertex=(x,y,z,color,layer=0,a=0,b=0,c=0,d=1,v=none,w=none)=>{
  const id=pos.length/3;
  pos.push(x,y,z);tone.push(...rgb(color),layer);masks.push(a,b,c,d);
  blink.push(...v);talk.push(...w);return id;
 };
 function face(a,b,c){if(a!==b&&b!==c&&a!==c)index.push(a,b,c)}
 // Collapse far surface patches only. Near-field lip seams and lids keep
 // their authored, separate loops, including interior mouth faces.
 const cluster=new Map(),mapping=new Uint16Array(ao.length);
 if(lod<2)for(let i=0;i<ao.length;i++){
  let k=i*3,x=rest[k],y=rest[k+1],z=rest[k+2];
  if(y<72){
   // The source mesh includes the top of the trapezius. Move its width
   // into the garment and continue the nape smoothly into the collar.
   const back=min(1,max(0,(41-z)/41));
   const reach=back*69;
   let w=min(1,max(0,(reach-y)/(reach*.68+24)));
   w*=w*(3-2*w);
   const base=max(0,min(1,(-y-13)/36)),neck=(fem?40.5:46)+4*base*base;
   const r=neck/max(1,hypot(x,z));
   x*=1-w+r*w;
   z=z*(1-w+r*w)-w*(2.1+1.1*base);
  }
  if(lod){
   const q=pigments[k]+pigments[k+1]>0?2.4:5.9;
   const key=q*1e7+Math.round(x/q)*1e4+Math.round(y/q)*100+Math.round(z/q);
   if(cluster.has(key)){mapping[i]=cluster.get(key);continue}
   cluster.set(key,pos.length/3);
  }
  const lid=pigments[k+1]/255;
  const liner=lid*max(0,min(1,(-shut[k+1]-3)/6))*max(0,min(1,(ey+6.7-y)/2.8));
  // Reserve the negative part of the lip stream for facial hair. Its
  // contour is drawn per pixel, not quantised at the coarser jaw vertices.
  const stubble=[0,.27,0,.73,0,.13,0,.59][style];
  const lip=pigments[k]?pigments[k]/255*(fem?.87:.51):-stubble;
  mapping[i]=vertex(x,y,z,skin,0,lip,lid*(fem?.98:.74),max(pigments[k+2]/255,liner),ao[i]/255,shut.subarray(k,k+3),speak.subarray(k,k+3));
 }
 if(lod<2)for(let i=0;i<quads.length;i+=4){
  let a=mapping[quads[i]],b=mapping[quads[i+1]],c=mapping[quads[i+2]],d=mapping[quads[i+3]];
  face(a,b,c);face(a,c,d);
 }
 // Surface contact for brows and individual brow hairs.
 const front=[];
 for(let k=0;k<index.length;k+=3){
  const a=index[k]*3,b=index[k+1]*3,c=index[k+2]*3;
  if(pos[a+2]<18||pos[b+2]<18||pos[c+2]<18||pos[a+1]<50||pos[a+1]>164)continue;
  const ax=pos[a],ay=pos[a+1],az=pos[a+2],bx=pos[b]-ax,by=pos[b+1]-ay,cx=pos[c]-ax,cy=pos[c+1]-ay;
  const div=bx*cy-cx*by;
  if(div<=.0001)continue;
  front.push([ax,ay,az,bx/div,by/div,pos[b+2]-az,cx/div,cy/div,pos[c+2]-az]);
 }
 function surface(x,y){
  let best=0;
  for(let i=0;i<front.length;i++){
   const p=front[i],dx=x-p[0],dy=y-p[1],u=dx*p[7]-dy*p[6],v=dy*p[3]-dx*p[4];
   if(u>=0&&v>=0&&u+v<=1)best=max(best,p[2]+p[5]*u+p[8]*v);
  }
  return best;
 }
 // Grid u goes from left to right and v from bottom to top.
 function patch(cols,rows,f,flip=false){
  let last;
  for(let j=0;j<=rows;j++){
   const row=[];
   for(let i=0;i<=cols;i++){
    const b=row[i]=f(i/cols,j/rows,i,j);
    if(i&&j){
     const a=row[i-1],c=last[i],d=last[i-1];
     if(flip){face(a,b,c);face(a,c,d)}
     else{face(d,c,b);face(d,b,a)}
    }
   }
   last=row;
  }
 }
 function ball(x,y,z,rx,ry,rz,col,kind=2,n=12,m=8,rot=0){
  patch(n,m,(u,v)=>{
   const a=u*2*PI,b=(v-.5)*PI,dx=rx*sin(a)*cos(b),dy=ry*sin(b);
   return vertex(x+dx*cos(rot)-dy*sin(rot),y+dy*cos(rot)+dx*sin(rot),z+rz*cos(a)*cos(b),col,kind,dx,dy,cos(a)*cos(b),kind===1?aperture:1);
  });
 }
 if(lod===2){
  // At 15m, the mouth is only a few pixels across. Keep the jaw and
  // silhouette, avoiding extremely small open triangles along the lip seam.
  const rows=[[-58,41,41,-3],[-2,45,46,1],[3,32,60,32],[21,43,77,24],[59,62,88,19],[97,70,94,8],[128,72,94,13],[170,61,87,12],[205,36,51,11],[216,2,3,10]];
  patch(12,rows.length-1,(u,v,i,j)=>{
   const [y,w,r,z]=rows[j],a=u*PI*2;
   return vertex(w*sin(a),y,z+r*cos(a),skin,0,0,0,0,.87+.13*v);
  });
  for(const sign of [-1,1])ball(sign*ex,ey,99,13,4,4,brow,4,6,3);
 }else{
  for(const sign of [-1,1]){
   const R=P.eyeR+.48;
   ball(sign*ex,ey-.35,ez+.19,R,R,R,iris,1,lod?12:32,lod?9:20);
   if(!lod){
    // Follow the original upper lash line during the closure morph.
    const loops=[3638,3633,3632,3631,3613,3614,3615,3616,3617,3618,3619];
    const eyelid=(u,v,extra=0)=>{
     const t=u*(loops.length-1),j=min(loops.length-2,Math.floor(t)),a=loops[j]*3,b=loops[j+1]*3;
     const w=t-j,pt=[],motion=[];
     for(let q=0;q<3;q++){
      pt.push(rest[a+q]*(1-w)+rest[b+q]*w);
      motion.push(shut[a+q]*(1-w)+shut[b+q]*w);
     }
     const weight=(.46+.62*sin(u*PI))*(fem?1.21:.89);
     pt[0]=sign*(pt[0]+v*u*.75+extra*u*.7);motion[0]*=sign;
     pt[1]+=(v-.39)*weight+extra*.64;pt[2]+=.42+v*1.17+extra;
     motion[1]-=v*.66+extra*.93;
     return vertex(...pt,brow,4,u,v,0,1,motion);
    };
    patch(23,1,(u,v)=>eyelid(u,v),sign<0);
    for(let i=0;i<27;i++){
     const f=.15+i*.031;
     const a=eyelid(f,.2),b=eyelid(f+.014,.38),c=eyelid(f,.6,(fem?3.04:1.66)*(.74+.21*sin(5*i)+f*.36));
     if(sign>0)face(a,b,c);else face(a,c,b);
    }
    // Tear film follows the lower lid. The inner corner is coloured by
    // its distance along the loop, independent of the cornea material.
    const water=[3635,3636,3637,3630,3629,3628,3627,3626,3625,3624,3623,3622,3621];
    const rim=(u,v,lash=0)=>{
     const q=u*(water.length-1),j=min(water.length-2,Math.floor(q)),a=water[j]*3,b=water[j+1]*3;
     const at=i=>rest[a+i]+(rest[b+i]-rest[a+i])*(q-j);
     return vertex(sign*(at(0)+lash*.58),at(1)+v*.57-lash,at(2)+.34+.52*v+lash*.76,
      lash?brow:skin,4,u,v,lash?0:-1);
    };
    patch(27,1,(u,v)=>rim(u,v),sign<0);
    for(let i=0;i<16;i++){
     const u=.423+i*.032;
     const a=rim(u,.16,.004),b=rim(u+.009,.2,.004),c=rim(u+.008,.08,(fem?1.45:.99)*(.89+.29*sin(5*i)));
     if(sign>0)face(a,c,b);else face(a,b,c);
    }
   }
   const arch=(u,v)=>{
    const archH=[4.8,3.4,4.2,2.4,5.3,4.1,4.1,3.7][style];
    const x=sign*(ex-17.79+41*u),y=ey+12.37+(fem?2.48:0)+archH*sin(PI*pow(u,1.24))+1.9*u-2.3*u*u+(style===1?u*2:0)+.54*sin(style+sign);
    const thick=(fem?4.21:6.19)*min(1,.19+u*5)*pow(1-pow(u,1.58),.69);
    const h=y+thick*(v-.5);
    return [x,h,surface(x,h)+.8+sin(PI*v)*.59];
   };
   patch(lod?10:25,lod?2:4,(u,v)=>vertex(...arch(u,v),brow,4,u,v,1),sign<0);
   if(!lod)for(let q=0;q<43;q++){
    let u=q/45;
    const [x,y,z]=arch(u,.087+.214*sin(7*q)),[X,Y,Z]=arch(min(1,u+.026+.075*u),1.13+.18*sin(2*q));
    if(min(z,Z)<40)continue;
    const i=vertex(x,y,z+.5,brow,4,u,.08,1);
    vertex(x+sign*.49,y,z+.58,brow,4,u,.1,1);
    vertex(X,Y,Z+.35,brow,4,u+.07,.86,1);
    if(sign>0)face(i,i+1,i+2);else face(i,i+2,i+1);
   }
   // Short drops, small studs and one hinged brass loop. Leave the
   // cheek clear so a change of expression is legible from the side.
   if(!lod&&(fem||style===1&&sign>0)){
    const x=sign*(style===4?72:73),y=58+(style%3)*2;
    ball(x,y,9,3.2,3.1,4.6,0xaf8557,5,10,6);
    if(fem)ball(x,y,12,2.47,2.58,2.1,style%3===1?0xe88a5a:0xefe2c4,5,10,6);
    if(style===0||style===4){
       ball(x,y-9,10,1.54,9.7,1.54,0xf5b368,5);
       if(sign<0){
         // A tiny hinged brass loop, pitched away from the ear.
         const gold=rgb(0xc58752);
         patch(21,6,(u,v)=>{
           const a=2*PI*u,b=2*PI*v,h=5.98+.83*cos(b);
           return vertex(x+sign*(1.4+.91*h*sin(a)),y-11.4+h*cos(a),11+2.22*sin(a)+.86*sin(b),gold,5)
         });
         ball(x+1.3*sign,y-18.52,10.94,1.64,2.9,1.7,0x4e9a9d,5)
       }
    }
   }
  }
  const [,ly,lz]=P.lip;
  // A recessed oral cavity leaves room for the lower lip to retract on
  // the jaw arc. Rounded rectangular crowns follow an upper dental arch.
  ball(0,ly-4,lz-25,27,13,10.1,0x3a101c,2,16,10);
  if(!lod)for(const side of [-1,1])for(let j=0;j<3;j++){
   const x0=[3.42,9.91,15.89][j],w=[3.55,3.18,2.96][j];
   const y0=ly+2.68+[0,.37,.76][j];
   patch(12,6,(u,v)=>{
    const root=n=>Math.sign(n)*pow(abs(n),.4);
    const d=root(cos((v-.5)*PI)),x=x0+root(sin(2*PI*u))*w*d;
    const y=y0+root(sin((v-.5)*PI))*4.57;
    const z=lz-6.12-.0156*x*x+1.48*root(cos(2*PI*u))*d;
    const enamel=rgb(0xd8c0a5).map(f=>f*(1.-v*.49-j*.044));
    return vertex(side*x,y,z,enamel,2);
   },side<0);
  }
 }
 spectacles({ex,ey,ez,lod,vertex,patch});
 const start=pos.length/3,at=index.length;
 cut({style:hair,lod,vertex,patch,ball,rgb,ex,ey,ez,surface});
 function surfaceMesh(low=0,high=pos.length/3,first=0,last=index.length){
   const g=new T.InstancedBufferGeometry();
   for(const [name,a,s] of [['position',pos,3],['tint',tone,4],['traits',masks,4],['closing',blink,3],['phoneme',talk,3]]){
     g.setAttribute(name,new T.Float32BufferAttribute(a.slice(low*s,high*s),s));
   }
   const indices=index.slice(first,last);
   if(low)for(let k=0;k<indices.length;k++)indices[k]-=low;
   g.setIndex(indices);g.computeVertexNormals();
   return g;
 }
 return split?[surfaceMesh(0,start,0,at),surfaceMesh(start,pos.length/3,at)]:surfaceMesh();
}
