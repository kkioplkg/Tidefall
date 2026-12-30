// Migration, at the scale of Lark's two working models. Lofted ribs
// follow the profile in the old observatory-deck. The smaller ray crosses
// the same point on the circuit two seconds after the larger one.
import {Draw,linear,bronze,frame,glow,wood} from './mesh.js';
import {meridian as M} from './layout.js';
import {carry,pauseAt} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {ease} from './weather.js';

const {PI,sin,cos,min,max,hypot,atan2,abs,sqrt}=Math;
const L=M.lounge,stamp=0xd59b51,pearl=0xfee1a8,vermilion=0xc05d33,ink=0x24363a,teal=0x317170;
const thread=linear(0xffdf9d,.86);
const xc=M.x-12.26,zc=M.z+28.986;
const flying=c=>c.m>=557&&c.m<1224;
function course(t,small){
 const a=(t-(small?2:0))*.597+.072,d=sin(a),f=cos(a);
 const dy=.209*cos(2*a+.66);
 return {
    x:xc+1.642*d,z:zc+.797*f,y:L+2.347+.163*sin(2*a+.66)-(small?.216:0),
    yaw:atan2(1.642*f,-.797*d),pitch:-atan2(dy,hypot(1.642*f,.797*d)),
    bank:-.091-.181*d**4
 }
}
function sculpture(small){
 const g=new Draw(small?'Lark · two seconds later':'Lark · brass and silk');
 const line=(a,b,r,c,k=bronze,R=r)=>g.pin(a,b,r,c,k,6,R);
 const spine=(x,t)=>{
    const u=abs(x)/.534,f=sqrt(max(0,1-u));
    const lead=.197-.095*u-.17*u*u+.022*sin(4.3*u);
    const chord=(.415-.204*u)*f;
    const high=.112*sin(4.32*u-.194)+.092*u*u;
    const arch=(.033+.014*cos(u*2.16))*sin(PI*t);
    return [x,high+arch+.018*(1-t)*f,lead-t*chord]
 };
 for(let s of [-1,1]){
    for(let i=0;i<14;i++){
       const x=s*.534*i/14,X=s*.534*(i+1)/14;
       for(let j=0;j<5;j++){
          const a=spine(x,j/5),b=spine(X,j/5),c=spine(X,(j+1)/5),d=spine(x,(j+1)/5);
          const paint=j===4?teal:(i+j*2)%5===0?vermilion:i%2?small?0x9bb09c:0xb77237:stamp;
          g.polygon(s===1?[a,b,c,d]:[a,d,c,b],paint,bronze);
          if(j===0||j===4)line(j?d:a,j?c:b,j?.004:.005,thread,glow);
          if(i%2===1)line(a,d,.0033,i%4===1?ink:pearl)
       }
    }
    const prong=[[.056,-.002,.123],[.087,-.001,.203],[.077,.019,.254],[.062,.04,.278]];
    for(let j=1;j<prong.length;j++){
       const p=([x,y,z])=>[s*x,y,z];
       line(p(prong[j-1]),p(prong[j]),.014-j*.002,pearl,bronze,.012-j*.002)
    }
    line([s*.066,.008,.132],[s*.078,.006,.147],.021,ink);
    line([s*.078,.006,.147],[s*.081,.006,.151],.012,linear(0xffeaad,2.6),glow)
 }
 // A chased belly and narrowing spring tail.
 const start=g.p.length;
 const body=(z,Z,r,R,c)=>g.pin([0,0,z],[0,0,Z],r,c,bronze,14,R);
 body(-.297,-.166,.006,.042,teal);
 body(-.166,.032,.042,.078,small?teal:stamp);
 body(.032,.145,.078,.066,pearl);
 body(.145,.184,.066,.039,stamp);
 for(let j=0;j<4;j++)body(-.101+j*.023,-.096+j*.023,.06+j*.004,.06+j*.004,ink);
 for(let j=start+1;j<g.p.length;j+=3)g.p[j]*=.57;
 let last=[0,0,-.296];
 for(let i=1;i<=15;i++){
    const k=i/15,b=[-.069*k*sin(k*3.6),.104*k*k-.037*sin(3.7*k),-.296-.406*k];
    line(last,b,.009-k*.004,pearl,bronze,.009-k*.004);last=b
 }
 line(last,[last[0],last[1]+.014,last[2]-.031],.011,thread,glow,.003);
 return g
}

function glider(p,small){
 const obj=p.add(sculpture(small),{role:'migration',cast:false,layer:false});
 obj.visible=false;
 obj.scale.setScalar(small?.641:1);
 const geo=obj.geometry,pos=geo.attributes.position;
 const rest=pos.array.slice(),sx=new Float32Array(pos.count),cx=new Float32Array(pos.count);
 for(let i=0;i<pos.count;i++){
    const x=abs(rest[i*3]),z=rest[i*3+2];
    const w=max(0,x-.086)/.448;
    const tail=max(0,-z-.224)/.47;
    const weight=w**1.4*.146+.058*tail**2;
    const lag=w*1.823+tail*3.125-z*1.812;
    sx[i]=weight*cos(lag);cx[i]=weight*sin(lag)
 }
 geo.computeBoundingSphere();geo.boundingSphere.radius+=.27;
 let previous=-11;
 p.ticks.push((c,t)=>{
    const eye=p.camera.position;
    obj.visible=flying(c)&&abs(eye.y-L)<11.08&&hypot(eye.x-xc,eye.z-zc)<69;
    if(!obj.visible)return;
    const k=course(t,small);
    obj.position.set(k.x,k.y,k.z);obj.rotation.set(k.pitch,k.yaw,k.bank,'YXZ');
    if(abs(previous-t)<(obj.position.distanceToSquared(eye)<22**2?.023:.094))return;
    previous=t;
    // Flex the foil, its trim, and the spines together. No gaps between
    // the leading and trailing edges as a wave travels toward each tip.
    const beat=(small?3.31:2.921)*t,s=sin(beat),b=cos(beat);
    for(let i=0;i<pos.count;i++){
       pos.array[i*3+1]=rest[i*3+1]+sx[i]*s-cx[i]*b
    }
    pos.needsUpdate=true;geo.computeVertexNormals()
 })
}

// Standing companions look at the moving object, not the camera. The
// rewind spool and the two palms are all expressed in Lark's wrist frame.
function controls(p,root){
 return carry(p,root,'Lark · winding drum',q=>{
    q.box(0,0,0,.172,.049,.117,0x60361f,wood);
    q.box(0,.028,0,.147,.011,.106,ink,49);
    for(let s of [-1,1]){
       q.line([s*.081,.029,0],[s*.109,-.027,0],.017,stamp);
       q.line([s*.111,-.024,-.037],[s*.111,-.024,.041],.013,0x713928,wood);
       q.line([s*.055,.064,0],[s*.058,.064,0],.041,stamp,bronze,16);
       q.line([s*.05,.014,0],[s*.05,.069,0],.008,teal,bronze,8)
    }
    for(let j=0;j<10;j++)q.line([-.05+j*.01,.064,0],[-.042+j*.01,.064,0],.025,j%3?stamp:pearl,bronze,12);
    q.line([-.031,.04,-.043],[.031,.04,-.043],.006,thread,glow)
 })
}
// The reel-maker and her father share their promenade rigs with other
// residents. Keep both palettes local, including the far-view mesh.
function hair(root,maker){
 const tint=linear(maker?0x5a2e23:0xaaa598);
 root.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const full=o.name===root.name+'_Strand';
    if(!full&&!o.name.endsWith('across the street'))return;
    const data=o.geometry=o.geometry.clone();
    const {color:c,position,skinIndex}=data.attributes;
    for(let i=0;i<c.count;i++){
       if(skinIndex.getX(i)!==4)continue;
       const y=position.getY(i),r=c.getX(i),g=c.getY(i);
       if(!full&&(maker?(g<.22||g<.69*r||y<1.431):(r>.044||y<1.645)))continue;
       const dye=maker?.16+1.92*g:.128+min(.95,54*g)+.197*ease(1.71,1.808,y);
       c.setXYZ(i,tint[0]*dye,tint[1]*dye,tint[2]*dye)
    }
 })
}
function glasses(p,root){
 carry(p,root.getObjectByName(root.name+'_Head'),'Arun · fine spectacles',q=>{
    for(let s of [-1,1]){
       const on=a=>[s*(.032+.025*cos(a)),.114+.018*sin(a),.113-.004*cos(a)];
       for(let i=0;i<18;i++)q.line(on(i*PI/9),on((i+1)*PI/9),.00162,i<9?ink:stamp);
       q.line(on(0),[.072*s,.116,.054],.0022,ink);
       q.line([.072*s,.116,.054],[.079*s,.112,-.007],.002,ink)
    }
    q.line([-.009,.119,.117],[.009,.119,.117],.0017,stamp)
 })
}
function guide(p,root,maker){
 hair(root,maker);
 if(!maker)glasses(p,root);
 const get=s=>root.getObjectByName(root.name+'_'+s);
 const rib=get('Ribs'),head=get('Head');
 const left=reachArm(root,root,1,root.name),right=reachArm(root,root,-1,root.name);
 const box=maker?controls(p,root):null;
 return t=>{
    const d=course(t,!maker);
    const turn=atan2(d.x-root.position.x,d.z-root.position.z)-root.rotation.y;
    const side=max(-.842,min(.842,turn)),nod=maker?ease(.647,.943,sin(t*.831)):0;
    const lift=maker?0:ease(.308,.798,cos(t*.597+.122));
    rib.rotation.set(-.087+.199*nod,.237*side,0);
    head.rotation.set((maker?-.301:-.234)+.762*nod-.045*sin(1.1*t),(.655-.35*nod)*side,.021*sin(t*.618));
    rib.updateWorldMatrix(true,true);
    if(maker){
       const x=.041*side,y=1.09-.071*nod+.013*cos(1.1*t),z=.326+.015*nod;
       box.position.set(x,y,z);box.rotation.x=.044+.153*nod;
       right(x-.107,y-.031,z,-1.356);
       left(x+.107,y-.029,z,-1.387)
    }else{
       // The father raises a hand as the smaller ray catches up.
       right(-.199+.075*side,1.032+.57*lift,.277+.391*lift,-1.235-.54*lift);
       left(.149,.984,.232,-1.03)
    }
 }
}
function horizon(p,root,child){
 const rib=root.getObjectByName(root.name+'_Ribs'),head=root.getObjectByName(root.name+'_Head');
 const hand=reachArm(root,root,1,root.name);
 return t=>{
    const f=ease(.217,.814,sin(.553*t));
    rib.rotation.x=.059+.084*f;
    head.rotation.x=(child?-.197:.186)+.182*f;head.rotation.y=(child?.62:-.631)*(1-f);
    rib.updateWorldMatrix(true,true);
    if(!child)hand(.191+.113*f,1.021+.325*f,.302+.367*f,-.988-.628*f)
 }
}
export function galleryRays(p){
 glider(p,false);glider(p,true);
 function stand(name,act,group,x,z,yaw,person,jacket,t0,hours,extra={}){
    const spot={name,area:'glass',act,cover:true,group};
    pauseAt(p,spot,frame(M.x+x,M.z+z,yaw),{
       h:L+.046,person,jacket,offset:t0,limit:76,range:17,lit:.204,
       visible:c=>abs(p.camera.position.y-L)<11.08&&hours(c),...extra
    })
 }
 stand('Lark','控制两条金属鳐','洄游',-13.167,27.102,.424,'elder',0xa6552e,2.136,flying,
    {carryItem:(p,r)=>{const turn=guide(p,r,true);return t=>turn(t-2.136)}});
 stand('Arun','看跟在后面的那条小鳐','洄游',-11.795,26.857,-.289,'reader',0x25464a,1.321,flying,
    {carryItem:(p,r)=>{const turn=guide(p,r,false);return t=>turn(t-1.321)}});
 const west=c=>c.m>=528&&c.m<1279,dusk=c=>c.m>=1062&&c.m<1234;
 stand('Nell','指给孩子看西岸的河船','西窗',-28.916,3.827,-1.318,'neighbour',0x6c4d36,2.994,west,
    {carryItem:(p,r)=>horizon(p,r,false)});
 stand('Liv','找水面上的小船','西窗',-29.291,4.659,-1.837,'child',0xb77230,3.423,west,
    {carryItem:(p,r)=>horizon(p,r,true)});
 stand('Sol','看晚霞','晚霞',-29.226,-9.721,-1.949,'elder',0x526b78,7.504,dusk,{look:t=>.282*sin(t*.531)});
 stand('Eli','同伴在指远处的晚霞','晚霞',-28.811,-10.837,-1.094,'neighbour',0x814236,6.213,dusk,{look:t=>-.297*cos(t*.426)})
}
