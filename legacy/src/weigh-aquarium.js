// Juvenile lantern skates shelter in the old intake channel. They are
// shallow diamond-bodied swimmers with flexible tails, not billboard sprites.
import * as T from 'three';
import {Press,lit,tau,light,metal,tin,ink,brass,copper,iron,slate,either as S} from './north-engine.js';
import {stream} from './north-plan.js';
import {scales} from './weigh-plan.js';
const {sin,cos,hypot,PI,min,max,abs}=Math;
const body=32,water=33,stone=0x35516a,leaf=0x389d96,kelp=0x1c656a;
const white=0xc1fff7,blue=0x71edff,gold=0xffba61;
const {floor:F,south:Z}=scales;
function reed(h,x,z,b,height,w,angle,c,seed){
   let left,right;
   for(let i=0;i<=6;i++){
      const t=i/6,a=angle+t*.816,v=.073*t+.061*t*t+.081*t*sin(t*4.11+seed);
      const d=w*(.236+sin(PI*t))*(1-t*.517);
      const tip=s=>[x+cos(a)*d*s+sin(angle)*v,b+height*t,z-sin(a)*d*s+cos(angle)*v];
      const p=tip(-1),q=tip(1);
      if(i)h.q(left,p,q,right,c,body);
      left=p;right=q
   }
}
function bed(h,d,r){
   h.box(0,2.16,-2.431,13.401,3.254,.122,0x144663,water);
   h.box(0,.614,-1.21,13.461,.168,2.463,0x71909b,body);
   for(let i=0;i<32;i++){
      const a=(i-15.5)*.413;
      const alt=1.017+.3*cos(i*.359)+.661*r(),w=.148+r()*.136;
      h.cylinder(a,.74+alt*.47,-2.212,w,alt,stone,body,7);
      h.cylinder(a,.758+alt*.47,-2.198,w*.737,alt*1.107,0x266074,body,6)
   }
   for(let i=0;i<132;i++){
      const x=(r()-.5)*12.868,z=-.277-r()*1.786;
      const dy=.103+.197*r(),y=.706+.027*r();
      h.sphere(x,y,z,dy,i%4?stone:0x718594,body,7,.411+r()*.583,.877);
      if(i%3===0){
         for(let n=0;n<5;n++){
            const tall=(.119+.294*r())*(abs(x)>5.9?2.3:1);
            reed(d,x+.148*(r()-.5),z+.174*(r()-.5),.768,tall,.022+.047*r(),r()*tau,n%3?leaf:kelp,x*5+r()*1.24)
         }
      }
   }
   // A submerged armature, ceramic cable rings and weathered markings.
   for(let s of S){
      const x=s*4.414;
      h.disk(x,1.336,-2.103,.696,.339,ink,body,24);
      h.ring(x,1.336,-1.897,.597,.073,copper,body,26,5);
      for(let i=0;i<8;i++){
         const a=tau*i/8;
         h.radial(x,1.336,-1.932,a,.147,.571,.08,.058,stone,body);
         d.disk(x+.604*cos(a),1.336+.604*sin(a),-1.827,.027,.072,brass,body,6)
      }
      h.disk(x,1.336,-1.848,.192,.16,tin,body,12);
      h.cylinder(6.423*s,2.134,-1.727,.13,3.176,iron,body,10);
      for(let j=0;j<7;j++)d.cylinder(6.423*s,.772+j*.435,-1.727,.162,.089,brass,body,12);
      for(let i=0;i<47;i++)reed(h,s*(5.99+.367*r()),-.417-r()*1.479,.817,.41+r()*2.013,.014+.043*r(),r()*tau,i%4?kelp:0x8ddfba,r()*12)
   }
   for(let i=0;i<5;i++){
      const x=(i-2)*2.511;
      h.box(x,3.511,-1.232,1.767,.199,1.847,iron);
      h.lamp(x,3.389,-1.211,1.671,.053,1.528,white,1.157)
   }
}
export const school=[11,7,9];
export const sizeOf=(j,lane)=>(lane===1?.868:.726)*(.865+.153*cos(j*1.641));
export function swim(t,j,n,lane){
   // Arc length, not the angle on an ellipse, spaces the school. The
   // leading pair do not slow to a crawl or bunch up at a curved end.
   const k=lane===1?-1:1,half=4.884-.108*lane,r=.444;
   const period=33.64+3.015*lane,bend=PI*r,lap=4*half+2*bend;
   const phase=k*t/period+(j+.161*sin(5.32*j+.832*lane))/n+.083*lane;
   let d=lap*(phase-Math.floor(phase)),x,z,c,s;
   if(d<2*half){
      x=d-half;z=r;c=1;s=0
   }else if((d-=2*half)<bend){
      const a=d/r;x=half+r*sin(a);z=r*cos(a);c=cos(a);s=-sin(a)
   }else if((d-=bend)<2*half){
      x=half-d;z=-r;c=-1;s=0
   }else{
      const a=(d-2*half)/r;x=-half-r*sin(a);z=-r*cos(a);c=-cos(a);s=sin(a)
   }
   const bank=.048*sin(phase*4*PI+.324*j);
   x+=s*bank;z-=c*bank;
   const y=1.626+.621*lane+.123*sin(tau*phase*2+.714*j)+.058*cos(t*.994+j*.715);
   return {x,y,z:z-.836,c:c*k,s:s*k,phase:6.361*t+1.309*j+.47*lane}
}
function skate(g,lane,v){
   const top=lane===2?0x729fe1:lane===1?0xa35331:0x156e93;
   const line=lane===2?0xd0f5ff:lane===1?gold:blue;
   const outline=[[-.357,.029],[-.195,.114],[-.022,.136],[.137,.1],[.263,.028]];
   const profile=outline.map(([x,w])=>Array.from({length:9},(_,i)=>[v*x,w*v*sin(i*PI/4),w*.633*v*cos(i*PI/4)]));
   for(let i=0;i<4;i++)for(let a=0;a<8;a++){
      const A=profile[i],B=profile[i+1];
      g.q(A[a],A[a+1],B[a+1],B[a],a<4?top:0xb1beba,body)
   }
   for(let s of S){
      for(let a=0;a<8;a++){
         const k=s<0?0:4;g.tri([v*(s<0?-.387:.292),0,0],profile[k][a],profile[k][a+1],top,body)
      }
      g.tri([-.351*v,.031*v*s,0],[-.538*v,.143*v*s,0],[-.461*v,0,0],top,body);
      g.tri([-.352*v,.031*v*s,0],[-.452*v,.112*v*s,0],[-.538*v,.143*v*s,0],lit(line,.794),light);
      g.tri([.131*v,.036*v,.061*v*s],[-.236*v,-.053*v,.379*v*s],[-.29*v,0,.048*v*s],top,body);
      g.tri([.132*v,.038*v,.062*v*s],[-.237*v,-.052*v,.382*v*s],[.068*v,.043*v,.064*v*s],lit(line,.947),light);
      for(let i=0;i<3;i++){
         const a=profile[i],b=profile[i+1],z=s>0?0:4;
         const glow=p=>[p[0],p[1]+.027*v,p[2]+s*.006*v],base=p=>[p[0],p[1]+.006*v,p[2]+s*.006*v];
         g.q(base(a[z]),glow(a[z]),glow(b[z]),base(b[z]),lit(line,1.45),light)
      }
      const eye=[.164*v,.042*v,.057*v*s];
      g.tri(eye,[eye[0]+.033*v,eye[1]-.021*v,eye[2]],[eye[0]-.011*v,eye[1]-.039*v,eye[2]],lit(white,2.039),light)
   }
}
function shoal(kit,X){
   const g=new Press(),banks=[];
   for(let lane=0;lane<3;lane++){
      const n=school[lane];
      for(let j=0;j<n;j++){
         const a=g.v.length,size=sizeOf(j,lane);
         skate(g,lane,size);
         banks.push({a,b:g.v.length,lane,n,j})
      }
   }
   const bubbles=[],r=stream(39535);
   for(let j=0;j<91;j++){
      const x=(j%2?1:-1)*(3.491+.39*r()),y=r()*2.508,z=-1.649-.079*r();
      const v=.012+.026*r(),a=g.v.length;
      g.tri([-v,0,0],[.87*v,-.56*v,0],[0,v,.015],lit(blue,.647),light);
      bubbles.push({a,x,y,z,speed:.476+r()*.271})
   }
   const mesh=kit.add(g,'Intake · lantern skates',Infinity,false,{moving:true}),geo=mesh.geometry;
   geo.boundingSphere=new T.Sphere(new T.Vector3(0,2,-1.32),6.61);
   geo.boundingBox=new T.Box3(new T.Vector3(-6.44,.794,-2.37),new T.Vector3(6.44,3.494,-.092));
   const buf=geo.getAttribute('position');buf.setUsage(T.DynamicDrawUsage);
   const Q=buf.array,V=g.v;
   mesh.position.set(X,F,Z);mesh.rotation.y=PI;
   let last=-1;
   kit.changes.push((t,p,c)=>{
      const dist=hypot(p.x-X,p.y-F,p.z-Z)*(c.userData.lodScale||1);
      mesh.visible=p.y<F+5.362&&p.z<=Z+.036&&dist<58;
      if(!mesh.visible||last===t)return;
      last=t;
      for(const {a,b,lane,j,n} of banks){
         const u=swim(t,j,n,lane),beat=.116*sin(u.phase*.783);
         for(let i=a;i<b;i+=3){
            const x=V[i],y=V[i+1],z=V[i+2],bend=max(0,-x);
            const w=z+sin(u.phase+4.219*x)*bend*bend*.512;
            Q[i]=u.x+x*u.c-w*u.s;
            Q[i+1]=u.y+y+abs(z)*beat;
            Q[i+2]=u.z+x*u.s+w*u.c
         }
      }
      for(const {a,x,y,z,speed} of bubbles){
         const dy=(y+t*speed)%2.508,dx=.102*sin(3.967*dy+12.904*x);
         const scale=min(1,dy*4,(2.508-dy)*4);
         for(let i=a;i<a+9;i+=3){
            Q[i]=x+dx+V[i]*scale;Q[i+1]=.891+dy+V[i+1]*scale;Q[i+2]=z+V[i+2]*scale
         }
      }
      buf.needsUpdate=true
   })
}
export function lanternRun(kit,X){
   const h=new Press(),d=new Press();
   h.place(X,F,Z,PI,()=>d.place(X,F,Z,PI,()=>bed(h,d,stream(671118))));
   kit.add(h,'Intake · filter gardens',121);
   kit.add(d,'Intake · reed tips',51);
   shoal(kit,X)
}
