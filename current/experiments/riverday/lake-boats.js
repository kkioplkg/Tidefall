// Six boats, one mould. The two wet hulls inherit the lake motion.
// The dry boats are stamped straight into a single shed mesh.
import * as T from 'three';
import {Draw,frame,sides,wood,bronze,cloth} from './mesh.js';
import {word} from '../highline/garden/sign.js';
import {makeRowan} from '../../migration/People/Rowan/Rowan.mjs';
import {localBody} from './parade.js';
import {launch,moored,shore} from './slipway.js';
import {clamp} from './weather.js';
const {PI,abs,cos,sin,sqrt,min,max,hypot}=Math;
const slat=0xc18955,ash=0x885838,rim=0xffe0ad,brass=0xbc935b,tar=0x51372b;
const coats=[0x376a61,0x9c4532,0x496b83,0xb0673a,0x335f56,0x944031];
export const names=['MINNOW','LARK','TWO TEAS','NORA','FRIDAY','WREN'];
const half=[[0,-2.41],[.141,-2.153],[.324,-1.844],[.508,-1.467],[.634,-1.034],[.729,-.487],[.756,-.074],[.748,.422],[.681,1.023],[.56,1.639],[.421,2.126]];
const chine=[...half,...half.slice(1).reverse().map(([x,z])=>[-x,z])];
function hull(g,F,h,i){
 const paint=coats[i],p=(x,y,z)=>F.p(x,y+h,z);
 const pt=([x,z],m,y)=>p(x*m,y+.024*z*z,z*(1+(m-1)*.193));
 const B=(x,y,z,w,t,d,c,k=wood)=>F.box(g,x,y+h,z,w,t,d,c,k);
 const line=(a,b,r,c,m=wood,n=6)=>g.pin(a,b,r,c,m,n);
 const strakes=[[.49,-.283,tar],[.72,-.114,paint],[.863,.074,paint],[.938,.201,rim],[.952,.235,paint],[1,.444,paint]];
 for(const [u,v,k] of sides(chine)){
    for(let j=1;j<strakes.length;j++){
       const [w,y]=strakes[j-1],[W,Y,c]=strakes[j];
       g.polygon([pt(u,w,y),pt(v,w,y),pt(v,W,Y),pt(u,W,Y)],c,wood);
       if(j>=3)line(pt(u,w,y),pt(v,w,y),.009,c===rim?rim:tar)
    }
    line(pt(u,1,.444),pt(v,1,.444),.043,rim,wood,7);
    line(pt(u,.961,.461),pt(v,.961,.461),.019,ash);
    line(pt(u,.855,.091),pt(u,.96,.437),.024,slat);
    if(!(k%2))line(pt(u,.94,.436),pt(u,1.052,.438),.016,brass,bronze);
    // A true timber lining keeps water from showing through the floor.
    g.polygon([pt(u,.98,.421),pt(v,.98,.421),pt(v,.841,.096),pt(u,.841,.096)],ash,wood)
 }
 g.cap(chine.map(([x,z])=>F.at(x*.865,z*.969)),h+.114,tar,wood);
 g.cap(chine.map(([x,z])=>F.at(x*.491,z*.904)),h-.283,tar,wood,0,true);
 for(let j=-3;j<=3;j++)B(j*.132,.129,-.036,.121,.032,3.642-abs(j)*.357,slat);
 for(let z of [-1.364,-.071,1.411]){
    const w=abs(z)<1?1.426:1.031;
    for(let j=-1;j<=1;j++)B(0,.485,z+.103*j,w,.057,.099,slat);
    for(let s of [-1,1]){
       B(s*w*.416,.31,z,.067,.338,.259,ash);
       B(s*w*.431,.519,z,.031,.011,.032,brass,bronze)
    }
 }
 for(let s of [-1,1]){
    B(s*.712,.573,.195,.081,.269,.124,brass,bronze);
    B(s*.712,.684,.195,.128,.067,.092,tar)
 }
 // The stern carries the enamel name board and a loop of painter.
 B(0,.412,2.128,.736,.249,.062,paint);
 word(g,F,0,h+.357,2.177,names[i],.114,{face:rim,mat:wood,maxWidth:.683});
 for(let j=0;j<14;j++){
    const point=t=>p(.092*cos(t),.542+.092*sin(t),-2.199);
    line(point(j*PI/7),point((j+1)*PI/7),.014,brass,bronze,5)
 }
 if(i>0){
    for(let s of [-1,1]){
       const x=.413*s;
       line(p(x,.559,1.291),p(x,.559,-1.26),.027,ash);
       B(x,.551,-1.268,.161,.046,.524,slat);
       B(x,.579,-1.376,.174,.021,.068,paint)
    }
 }
}

export function racks(q){
 for(const [j,x] of [-16,16].entries()){
    const f=q.sub(x,-1.278,PI/2);
    for(const t of [-1,1]){
       for(let k of [-1,1]){
          f.box(k*.807,1.009,t*1.51,.128,2.018,.153,ash,wood);
          f.trim(k*.807,1.986,t*1.51,.154,.109,.169,brass,bronze)
       }
       for(let y of [.192,1.261]){
          f.box(0,y,t*1.51,1.69,.108,.153,tar,wood);
          for(let k of [-1,1])f.line([k*.491,y+.053,t*1.51],[k*.609,y+.255,t*1.51],.079,slat,wood)
       }
    }
    for(let l of [0,1])hull(q.detail,f.F,q.Y+.487+1.069*l,2+2*j+l);
    f.stop(0,0,1.691,4.698,'船架')
 }
}

function oar(){
 const g=new Draw('Minnow · ash sweep');
 g.pin([-.686,0,0],[1.414,0,0],.026,slat,wood,8,.036);
 g.pin([-.683,0,0],[-.518,0,0],.032,0x634431,cloth,7);
 for(let x of [-.079,.086,.971])g.pin([x,0,0],[x+.042,0,0],.039,brass,bronze,7);
 g.box(1.409,0,0,.561,.173,.049,rim,wood);
 g.box(1.638,0,0,.113,.176,.052,coats[0],wood);
 g.box(1.493,0,0,.043,.175,.053,coats[0],wood);
 return g
}
// The character faces aft. Solve the arms against the moving oarlocks
// after applying the seated pose. All targets are measured in hull space.
const V=T.Vector3,Q=T.Quaternion;
function arm(root,boat,side){
 const id='Rowan_'+(side<0?'R_':'L_');
 const joint=name=>root.getObjectByName(id+name);
 const upper=joint('Shoulder'),elbow=joint('Elbow'),wrist=joint('Wrist');
 const A=new V(),B=new V(),C=new V(),goal=new V(),pole=new V(),fwd=new V(),arm=new V(),hand=new V();
 const a=new Q(),b=new Q(),prev=new Q(),next=new Q(),r=new Q();
 function point(bone,src,before,after){
    bone.parent.getWorldQuaternion(a).invert();
    bone.getWorldQuaternion(b);
    prev.setFromUnitVectors(arm.subVectors(before,src).normalize(),hand.subVectors(after,src).normalize());
    bone.quaternion.copy(a).multiply(prev).multiply(b);
    bone.updateWorldMatrix(false,true)
 }
 return (x,y,z)=>{
    upper.getWorldPosition(A);elbow.getWorldPosition(B);wrist.getWorldPosition(C);
    const l=A.distanceTo(B),m=B.distanceTo(C);
    boat.getWorldQuaternion(r);
    boat.localToWorld(goal.set(x,y+.017,z-.066));
    fwd.subVectors(goal,A);
    const d=clamp(fwd.length(),abs(l-m)+.016,l+m-.002);
    fwd.normalize();goal.copy(A).addScaledVector(fwd,d);
    const b=(l*l+d*d-m*m)/(2*d);
    pole.set(side*.821,-1,-.355).applyQuaternion(r);
    pole.addScaledVector(fwd,-pole.dot(fwd)).normalize();
    pole.multiplyScalar(sqrt(max(0,l*l-b*b))).addScaledVector(fwd,b).add(A);
    point(upper,A,B,pole);
    wrist.getWorldPosition(C);
    point(elbow,pole,C,goal);
    // The centre line of the fingers points along the handle.
    wrist.parent.getWorldQuaternion(next).invert();
    wrist.quaternion.copy(next).multiply(r);
    wrist.rotateX(-1.05);
    wrist.updateWorldMatrix(false,true)
 }
}
function rower(g,boat){
 const a=makeRowan(T),root=a.root;
 boat.add(root);
 const shade=localBody(g,root,.157);
 const shoulders=root.getObjectByName('Rowan_Ribs'),neck=root.getObjectByName('Rowan_Neck');
 const arms=[arm(root,boat,-1),arm(root,boat,1)];
 const body={id:255,hero:true,chair:.397,x:0,y:.119,z:-.08,yaw:0,ground:0};
 return {root,arms,pose(t,q,s){
    a.tick(t,body,false);
    const lean=.274*sin(s.cycle)*s.pull;
    shoulders.rotateX(lean+.064);
    neck.rotateX(.081-lean*.81);
    root.updateWorldMatrix(true,true);shade(q)
 }}
}
function blades(g,boat){
 const oars=[-1,1].map(()=>g.add(oar(),{parent:boat,role:'paddles',layer:false}));
 const axis=new V(1,0,0),dir=new V();
 let person;
 return (q,t,s)=>{
    const on=s&&!s.bow;
    if(on)person??=rower(g,boat);
    if(person)person.root.visible=!!on;
    if(on)person.pose(t,q,s);
    for(let k=0;k<2;k++){
       const o=oars[k],side=2*k-1;
       const u=s?.spread??0,pull=s?.pull??0;
       const angle=s?.cycle??0;
       // Catch, drive and feather. The blade dips on the pull and
       // flattens for the return before it re-enters the water.
       const stroke=angle-side*.139*(s?.rate??0);
       const drive=clamp(-cos(stroke)*1.671+.526);
       const sweep=-1.534+u*(1.461-.445*sin(stroke)*pull);
       const dip=.035+u*(.189+.242*drive*pull);
       dir.set(side*cos(sweep)*cos(dip),-sin(dip),sin(sweep)*cos(dip));
       o.position.set(side*.712,.684,.195);
       o.quaternion.setFromUnitVectors(axis,dir);
       o.rotateX((1.-drive*pull)*1.413);
       if(on)person.arms[k](side*.712-dir.x*.599,.684-dir.y*.599,.195-dir.z*.599)
    }
 }
}

export function floatBoats(p){
 for(const [i,tie] of moored.entries()){
    const [X,Z]=shore(tie.u,tie.v);
    const R=p.group('Mirror Lake · '+names[i]);
    const g=new Draw('Clinker hull · '+names[i]);
    hull(g,frame(0,0),0,i);
    p.add(g,{parent:R,role:'rowing-boats',layer:false});
    const paddle=i===0?blades(p,R):null;
    R.position.set(X,0,Z);R.rotation.y=launch.yaw;
    const rope=new Draw('Lines · '+names[i]);
    for(let z of [-1.661,1.409]){
       const [x,v]=shore(tie.u+(.562*(1-2*i)),tie.v-z),[a,b]=shore(launch.u+(i===0?-1.292:1.292),tie.v-z);
       rope.pin([x,.511,v],[a,launch.level+.119,b],.019,0x916335,wood,5)
    }
    const painter=p.add(rope,{role:'skiff-ties',cast:false,layer:false});
    p.ticks.push((q,t)=>{
       const s=i===0?p.skiff:null;
       const x=s?s.x:X,z=s?s.z:Z;
       R.visible=(p.camera.position.x-x)**2+(p.camera.position.z-z)**2<428**2;
       painter.visible=R.visible&&!s&&hypot(p.camera.position.x-x,p.camera.position.z-z)<113;
       if(i===0){
          const u=p.water.surface.material.uniforms;
          u.skiffJet.value.w=s?1:0;
          if(s){
             u.skiffJet.value.set(s.x,s.z,s.a,1);
             for(let k=0;k<12;k++){
                const e=s.rings[k],v=u.skiffRings.value[k];
                if(e&&s.age-e[2]<3.26)v.set(e[0],e[1],s.age-e[2],e[3]);
                else v.w=0
             }
          }
       }
       if(!R.visible)return;
       const swell=.595+.347*q.breeze;
       R.position.set(x,.028*sin(t*1.574+i*2.37)*swell,z);
       const sea=.029*sin(t*1.361+i)*swell;
       R.rotation.set(.017*sin(t*1.692+i*.327)+(s?.pull??0)*.014*sin(s?.cycle??0),
          s?s.a:launch.yaw+.042*sin(t*.567+i*2.873),sea+.029*(s?.rate??0),'YXZ');
       if(paddle)paddle(q,t,s)
    })
 }
}
