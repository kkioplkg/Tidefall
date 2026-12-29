// Two summer grebes and their chick. The reeds sit on the true water
// line; this narrow loop follows the 45 cm contour out of rowing water.
import * as T from 'three';
import {Draw,cloth,wood} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {ease} from './weather.js';

const {PI,sin,cos,hypot,floor,atan2}=Math;
const ivory=0xfff4da,umber=0x6c4835,ink=0x1c2c31;

function course(){
 const count=180,marks=[];
 let length=0;
 for(let j=0;j<=count;j++){
    const a=j*(2*PI/count),d=5.423*cos(a);
    const x=-413.8+d,z=-112.916-.275*d+.0021*d*d+.647*sin(a);
    const prev=marks[j-1];
    if(prev)length+=hypot(x-prev.x,z-prev.z);
    marks.push({s:length,x,z})
 }
 // Parameterise by distance. A fixed angular lag would make the birds
 // collapse into one another where they turn back along the far side.
 const at=s=>{
    s-=floor(s/length)*length;
    let i=0,k=count;
    while(k-i>1){
       const m=(k+i)>>1;
       if(marks[m].s<=s)i=m;else k=m
    }
    const a=marks[i],b=marks[k],u=(s-a.s)/(b.s-a.s);
    return [a.x+(b.x-a.x)*u,a.z+(b.z-a.z)*u]
 };
 return {length,at}
}
const loop=course();
export function swimming(t,i){
 const s=2.087+.309*t+.124*sin(.471*t)-[0,1.548,2.871][i];
 const [x,z]=loop.at(s),[u,v]=loop.at(s+.218),[a,b]=loop.at(s-.219);
 return {x,z,yaw:atan2(u-a,v-b)}
}

// Sections across a tapered feather or a small hull.
function feathers(g,rows,tint,n=13){
 let last;
 for(const [x,y,z,w,h] of rows){
    const ring=Array.from({length:n},(_,i)=>{
       const a=2*PI*i/n;return [x+w*cos(a),y+h*sin(a),z]
    });
    if(last)for(let i=0;i<n;i++){
       const j=(i+1)%n;
       g.polygon([last[i],last[j],ring[j],ring[i]],tint,cloth)
    }
    last=ring
 }
}

function bird(p,group,i){
 const young=i===2;
 const plumage=young?0x9b8873:i===0?ivory:0xd6b692;
 const wings=young?0x605754:i===0?0x827a67:0x795841;
 const red=young?0xc78459:i===0?0xa04b2b:0xc37249;
 const g=new Draw('Grebe · plumage'),h=new Draw('Grebe · crest');
 feathers(g,[[0,.17,-.536,.006,.004],[0,.088,-.354,.119,.088],
    [0,.065,-.144,.181,.157],[0,.082,.079,.182,.193],[0,.112,.222,.143,.166],
    [0,.151,.329,.081,.114],[0,.181,.359,.004,.006]],plumage);
 for(const s of [-1,1]){
    feathers(g,[[.031*s,.186,-.461,.004,.003],[.089*s,.163,-.272,.092,.063],
       [.116*s,.158,-.116,.094,.097],[.144*s,.151,.072,.041,.067],
       [.137*s,.152,.155,.004,.006]],wings,10);
    for(let j=0;j<4;j++){
       const x=s*(.127+.012*j),a=[x,.197-j*.018,-.14];
       g.pin(a,[s*(.044+.021*j),.201-j*.016,-.391+j*.037],.021,
          j===1?ivory:j===3?ink:umber,cloth,6,.002)
    }
 }
 const k=young?.58:1;
 const throat=[[0,0,0],[0,.096*k,.016],[0,.193*k,-.022],
    [0,.271*k,-.009],[0,.289*k,.031]];
 for(let j=0;j<throat.length-1;j++){
    h.pin(throat[j],throat[j+1],.073-j*.007,plumage,cloth,10,.069-j*.007);
    ellipsoid(h,...throat[j+1],.069-j*.007,.061-j*.006,plumage,cloth,10,5)
 }
 const y=.321*k;
 ellipsoid(h,0,y,.051,.103,.093,ivory,cloth,12,7);
 ellipsoid(h,0,y+.044,.037,.107,.067,ink,cloth,13,6);
 for(let s of [-1,1]){
    ellipsoid(h,s*.079,y-.007,.015,.046,.051,red,cloth,9,6);
    h.pin([s*.063,y+.061,.028],[s*.085,y+.129,-.066],.046,ink,cloth,7,.002);
    ellipsoid(h,s*.084,y+.012,.106,.013,.013,0xe6b15e,cloth,7,5);
    ellipsoid(h,s*.089,y+.013,.11,.009,.01,ink,cloth,7,5)
 }
 h.pin([0,y,.117],[0,y-.013,.289],.028,0xcd6a36,wood,9,.002);
 const base=p.group('Mirror lake · grebe '+i,group);
 p.add(g,{parent:base,role:'waterbird',cast:false});
 const neck=p.add(h,{parent:base,role:'waterbird',cast:false});
 neck.position.set(0,.215,.224);
 const size=[1.13,1.034,.569][i];base.scale.setScalar(size);
 return t=>{
    const a=swimming(t,i),u=t+6.45*i;
    const dip=ease(.946,.999,cos(u*.392));
    base.position.set(a.x,.012*sin(2.66*u)-.022*dip,a.z);
    base.rotation.set(.026*sin(u*2.78)+.162*dip,a.yaw,.026*cos(1.761*u),'YXZ');
    neck.rotation.set(.071+.077*cos(1.485*u)+1.432*dip,.243*cos(.894*u),.094*sin(1.275*u),'YXZ');
    return a
 }
}

// Thin, broken arcs close to the surface. One transparent batch for
// all the wakes. At dusk the foam dims with the water around it.
function wakes(p,parent){
 const vertices=[],indices=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    for(let k=0;k<=18;k++){
       const a=-2.044+4.088*k/18;
       const n=vertices.length/3;
       for(let s of [0,1])vertices.push(0,.009,0);
       if(k)indices.push(n-2,n-1,n,n,n-1,n+1)
    }
 }
 const g=new T.BufferGeometry();
 const pos=new T.Float32BufferAttribute(vertices,3).setUsage(T.DynamicDrawUsage);
 g.setAttribute('position',pos);g.setIndex(indices);
 g.boundingSphere=new T.Sphere(new T.Vector3(-413.8,0,-112.91),10);
 const m=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.36});
 const mesh=new T.Mesh(g,m);mesh.renderOrder=17;mesh.name='Little wakes';parent.add(mesh);
 return (q,t,i,{x,z,yaw})=>{
    const c=cos(yaw),v=sin(yaw),size=i===2?.575:1;
    let index=i*114;
    for(let j=0;j<3;j++){
       const w=.026*cos(t*3.247+i+j);
       for(let k=0;k<=18;k++){
          const a=-2.044+4.088*k/18;
          for(let s=0;s<2;s++){
             const r=size*(.253+j*.117+w+s*.019*sin(k*PI/18));
             const u=sin(a)*r,b=cos(a)*r*1.423-size*(.059+j*.236);
             pos.setXYZ(index++,x+u*c+b*v,.012,z-u*v+b*c)
          }
       }
    }
    if(i===2){
       m.color.setRGB(.84,.94,.98).multiplyScalar(.084+.763*q.light);
       pos.needsUpdate=true
    }
 }
}
export function lakeBirds(p){
 const flock=p.group('Mirror lake · the third bird');
 const swim=[0,1,2].map(i=>bird(p,flock,i)),wake=wakes(p,flock);
 p.ticks.push((q,t)=>{
    const {x,y,z}=p.camera.position;
    const d=(x+413.8)**2+y*y+(z+112.91)**2;
    flock.visible=d<109**2&&q.m>=322&&q.m<1242;
    if(!flock.visible)return;
    for(let j=0;j<3;j++)wake(q,t,j,swim[j](t))
 })
}
