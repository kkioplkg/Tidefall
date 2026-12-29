// East window. A warm test bed for the same climbing fruit grown in Sunfold.
// The hanging copper tubes, seed pockets and lamps have physical depth.
import * as T from 'three';
import {Press,lit,metal,timber,grate,light,slate,tin,ink,iron,brass,copper,either as S,tau} from './north-engine.js';
import {stream} from './north-plan.js';
import {scales} from './weigh-plan.js';
const {south:Z,floor:F}=scales;
const {sin,cos,PI,max,min,abs,hypot,floor}=Math;
const green=34,petal=36;
const mint=0x7ef8bf,pale=0xffdf96,teal=0x509895,rose=0xfe886e,pine=0x1c4a42;
const foliage=[0x4fad65,0x409472,0x89a853,0x417253,0x4f938a,0x25896d,0x73b884];
const cluster=[0xe54f36,0xed9635,0xeab768,0xd95345];
// The centre vein is raised. A slight change in curvature and a rolled
// tip keep both the waxy upper face and the cool underside visible.
function leaf(g,x,y,z,a,r,l,h,w,col){
   const u=cos(a),v=sin(a),f=cos(r),b=sin(r);
   const p=(t,j)=>{
      const shape=w*(.019+sin(PI*t)),L=l*(.63*t+.37*t*t);
      return [x+L*u+v*j*shape,y+h*t+sin(t*2.8)*l*.35+shape*(j*b-.283*abs(j)),z+L*v-u*j*shape*f]
   };
   let A=[p(0,-1),p(0,0),p(0,1)];
   for(let i=1;i<=4;i++){
      const t=i/4,B=[p(t,-1),p(t,0),p(t,1)];
      g.q(A[0],A[1],B[1],B[0],col,green);
      g.q(A[1],A[2],B[2],B[1],col,green);
      A=B
   }
}
function fruit(h,d,x,y,z,size,k){
  const color=cluster[k%cluster.length];
  // Each fruit has a pinched stem, a shallow longitudinal seam and
  // a cooler lower half. The wax sheen comes from the viewing direction.
  const t=new T.Color(color),sun=new T.Color(k%3===0?0xfca584:0xffcd6e);
  const bands=[[-1.273,.12],[-1.097,.566],[-.66,.871],[.015,1.036],[.691,.922],[1.121,.582],[1.033,.028]];
  const rows=Array.from({length:13},(_,i)=>bands.map(([q,w],j)=>{
     const a=i*PI/6,v=w*(1-.108*cos(4*a+.393*k))*(.951+.093*sin(a+k));
     const colour=t.clone().lerp(sun,.314*(.5+.334*q)*(.627+.372*cos(a+k)));
     colour.multiplyScalar((.647+.281*q)*(.981+.078*cos(4*a+.393*k)));
     const b=h.point([x+(v*cos(a)+.139*q)*size,y+q*size,z+v*sin(a)*size*.881],colour.toArray(),petal);
     return b
  }));
  for(let i=0;i<12;i++)for(let j=0;j<6;j++){
     const m=rows[i],p=rows[i+1];
     h.f.push(m[j],m[j+1],p[j],m[j+1],p[j],p[j+1])
  }
  for(let i=0;i<5;i++){
     const a=tau*i/5;
     d.tri([x,y+size*1.247,z],
       [x+size*.761*cos(a-.601),y+size*.966,z+size*.761*sin(a-.601)],
       [x+size*1.181*cos(a),y+size*.541,z+size*1.181*sin(a)],0x75ac52,green)
  }
  d.sphere(x+.31*size,y+.148*size,z+.794*size,.079*size,lit(pale,.851),light,6,1.781,.956)
}
function blossom(h,d,x,y,z,a,r){
   for(let i=0;i<6;i++){
      const t=i*PI/3+a;
      const point=(s,u,v)=>[x+u*r*cos(t+s),y+u*r*sin(t+s),z+v*r];
      d.q([x,y,z],point(-.336,.571,.279),point(0,1.163,.092),point(.336,.571,.279),i%2?0xffc09e:0xf59383,petal)
   }
   h.sphere(x,y,z+.012,r*.29,lit(pale,1.424),light,6)
}
function climber(h,d,x,z,j,r){
   const H=1.231+.513*r()+.297*(j%2);
   const base=1.221;
   const P=t=>[x+.132*sin(9*t+j),base+t*H,z+.138*sin(t*5)];
   const points=Array.from({length:9},(_,i)=>P(i/8));
   h.pipe(points,.034,pine,green,14,5,.015);
   for(let i=0;i<18;i++){
      const a=i*2.399+j,U=(i+1)/19,[l,y,v]=P(U);
      const len=(.249+.29*r())*(1.176-.46*U);
      leaf(h,l,y,v,a,r()-.5,len,.321*r()-.16,.115+.076*r(),foliage[floor(r()*7)]);
      if(i%5===1&&i>3&&!(j%4===1&&i===11)){
         const q=sin(i*4+j),px=l+.278*q,pz=v+.26;
         h.trim([l,y,v],[px,y+.016,pz],.023,0x599357,green);
         fruit(h,d,px,y-.123,pz,.118+.065*r(),i+j);
         if(j%3===0||i===11)fruit(h,d,px-.151*Math.sign(q||1),y+.006,pz-.083,.082,i+j+1)
      }else if(i>1&&(i+j)%6===0){
         const p=[l+len*.764*cos(a),y+.113,v+.191];
         h.trim([l,y,v],p,.016,teal,green);
         blossom(h,d,...p,a,.08+.041*r())
      }
   }
   if(j%4!==1)blossom(h,d,...P(1),j*.77,.097+.044*r())
}
function hothouse(h,d,r){
   h.box(0,2.108,-2.619,13.338,3.167,.158,pine,grate);
   h.box(0,.741,-1.52,13.107,.146,2.375,iron,grate);
   for(let j=-8;j<=8;j++){
      const x=j*.747;
      h.box(x,2.04,-2.514,.064,2.872,.173,teal);
      for(let s of S)h.trim([x,1.04,-2.47],[x+s*.759,2.964,-2.433],.039,copper)
   }
   for(let s of S){
      h.box(s*3.118,1.041,-1.467,6.119,.463,1.372,0x864830,timber);
      h.box(s*3.118,1.187,-1.465,6.211,.091,1.481,brass);
      h.box(s*3.118,1.231,-1.441,6.01,.087,1.262,0x342628);
      for(let i=0;i<78;i++){
         const u=(i*.7317%1)*5.844,t=(i*.8181%1)*.997;
         d.sphere(s*(u+.212),1.281,-.914-t,.039+.025*sin(i*2.337),i%5?0x885646:0x957254,grate,6,.591,.82)
      }
      for(let j=0;j<3;j++)h.box(s*3.131,.89+j*.094,-.764,5.997,.041,.057,copper);
      for(let j=-3;j<=3;j++)d.box(s*3.131+j*.762,1.082,-.693,.079,.393,.067,brass)
   }
   for(let k=-3;k<=3;k++){
      const x=k*1.917;
      h.box(x,3.466,-1.459,1.639,.123,1.979,iron,grate);
      h.lamp(x,3.367,-1.482,1.533,.083,1.823,k%2?pale:mint,1.175);
      for(let j of S){
         const u=x+.695*j;
         h.cylinder(u,2.218,-1.891,.029,2.243,brass,metal,7);
         d.cylinder(u,2.939,-1.891,.053,.237,tin,metal,9);
         d.lamp(u,2.858,-1.832,.069,.062,.071,pale,.925)
      }
      h.cylinder(x,2.016,-2.071,.067,2.921,pine,metal,10);
      h.arc(x,2.349,-2.044,.861,.068,0,PI,brass,metal,19);
      h.arc(x,2.353,-1.991,.783,.026,0,PI,lit(mint,.721),light,17)
   }
   h.cylinder(0,3.188,-.612,.052,13.124,copper,metal,9,'x');
   for(let j=0;j<14;j++){
      const x=(j-6.5)*.869;
      climber(h,d,x,-1.71+(j%3)*.211,j,r);
      const u=x+.211;
      for(let k=0;k<4;k++)leaf(h,u+.087*k,1.181,-.881,k*2.679+j,j*.076-.227,.288,-.141+.334*r(),.094,foliage[(j+k)%7]);
      if(j%2===0)continue;
      const y=2.562+.496*r();
      h.cylinder(x,(y+3.18)*.5,-.614,.066,3.221-y,brass,metal,9);
      h.turn(x,y,-.614,[[.055,.108],[.191,.011],[.241,-.069]],pine,metal,12,'y');
      h.cylinder(x,y-.073,-.614,.226,.029,lit(pale,1.229),light,12);
      h.ring(x,y-.069,-.614,.239,.023,copper,metal,13,4,'y')
   }
   for(let i=0;i<49;i++){
      const x=(r()-.5)*12.622;
      h.sphere(x,.842,-.389-r()*.159,.128+r()*.159,i%3?0x755744:0x3a5061,metal,8,.713,.796);
      if(i%2)continue;
      for(let j=0;j<6;j++)leaf(d,x,.893,-.548,j*2.181+i,.424*cos(j),.317,.101+.235*r(),.063,foliage[(i+j)%7])
   }
}

function pollinators(kit,X){
   // Each pair of forewings and hindwings folds about the insect's body.
   const g=new Press(),wings=[],r=stream(680442);
   for(let j=0;j<8;j++){
      const a=g.v.length,col=j%3===0?0x9beaff:0xffd67d;
      g.sphere(0,0,0,.021,ink,metal,6,2.848,.817);
      for(let s of S){
         const P=(x,y,z=0)=>[s*x,y,z];
         g.q(P(.0,.021),P(.099,.082),P(.157,.062),P(.119,-.014),lit(col,1.302),light);
         g.q(P(.0,.016),P(.113,-.014),P(.117,-.061),P(.061,-.088),j%3?rose:mint,petal);
         g.tri(P(.017,.016,.001),P(.136,.059,.001),P(.102,.007,.001),j%3?0xde5522:0x204b62,petal);
         g.tri(P(0,.036),P(.039,.088),P(.025,.041),copper,metal)
      }
      wings.push({a,b:g.v.length,x:(j-3.5)*1.483,h:1.643+.697*r(),u:tau*r(),v:.69+.451*r()})
   }
   const mesh=kit.add(g,'Seed lamps · moths',Infinity,false,{moving:true}),geo=mesh.geometry;
   mesh.position.set(X,F,Z);mesh.rotation.y=PI;
   geo.boundingSphere=new T.Sphere(new T.Vector3(0,2,-.613),6.491);
   geo.boundingBox=new T.Box3(new T.Vector3(-6.1,1.07,-.89),new T.Vector3(6.1,3.21,-.104));
   const v=geo.getAttribute('position');v.setUsage(T.DynamicDrawUsage);
   const V=g.v,Q=v.array;
   let last=-1;
   kit.changes.push((t,p,c)=>{
      mesh.visible=p.z<=Z+.03&&p.y<F+5.367&&hypot(p.x-X,p.y-F,p.z-Z)*(c.userData.lodScale||1)<41.16;
      if(!mesh.visible||t===last)return;
      last=t;
      for(const w of wings){
         const a=t*w.v+w.u,s=.931*sin(a*27.539),drift=.17*cos(a*2.434);
         const x=w.x+.531*sin(a*.721),y=w.h+.313*cos(a)+.075*sin(a*4.667),z=-.49+drift;
         const bank=.423*sin(a*.721)-.419*cos(a),u=sin(bank),d=cos(bank);
         for(let k=w.a;k<w.b;k+=3){
           const l=V[k]*cos(s),h=V[k+1];
           Q[k]=x+l*d-u*h;Q[k+1]=y+l*u+h*d;Q[k+2]=z+V[k+2]+abs(V[k])*sin(s)
         }
      }
      v.needsUpdate=true
   })
}
export function seedWindow(kit,X){
   const g=new Press(),d=new Press();
   g.place(X,F,Z,PI,()=>d.place(X,F,Z,PI,()=>hothouse(g,d,stream(63611))));
   kit.add(g,'East · climbing lantern fruit',96);
   kit.add(d,'East · mist nozzles and blossoms',49);
   pollinators(kit,X)
}
