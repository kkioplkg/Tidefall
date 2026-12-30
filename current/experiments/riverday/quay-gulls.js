// The original stone stairs and the Willow ferry share a colony. No
// extra rail, collision volume or boarding trigger is needed for a bird.
import {Draw,cloth,wood} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {road} from './layout.js';
import {bankGates,quayStairs} from './bank-plan.js';
import {piers} from './channelrun.js';
import {ease} from './weather.js';

const {sin,cos,PI,hypot,atan2}=Math;
const white=0xfff8e8,grey=0x9caebe,ink=0x24303c,feet=0xe08233,bill=0xffb925;

// Loft elliptical sections along +Z. Smooth across the rings on the
// breast, keep separate normals and colours at feather boundaries.
function plume(g,rows,c,n=14){
 const rings=rows.map(([x,y,z,w,h])=>Array.from({length:n},(_,i)=>{
    const a=2*PI*i/n;return [x+w*cos(a),y+h*sin(a),z]
 }));
 const normals=rings.map((r,j)=>r.map((_,i)=>{
    const lo=rings[j-1]||r,hi=rings[j+1]||r;
    const a=r[(i+n-1)%n],b=r[(i+1)%n];
    const x=b[0]-a[0],y=b[1]-a[1],u=hi[i][0]-lo[i][0],v=hi[i][1]-lo[i][1],w=hi[i][2]-lo[i][2];
    const X=y*w,Y=-x*w,Z=x*v-y*u,l=hypot(X,Y,Z);
    return [X/l,Y/l,Z/l]
 }));
 for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){
    const k=(i+1)%n,index=[[j-1,i],[j-1,k],[j,k],[j,i]],p=g.n.length;
    g.polygon(index.map(([a,b])=>rings[a][b]),c,cloth);
    if(g.n.length>p)g.n.splice(p,12,...index.flatMap(([a,b])=>normals[a][b]))
 }
}
function body(g,rest){
 plume(g,[[0,.264,-.321,.022,.011],[0,.234,-.222,.064,.043],[0,.219,-.125,.095,.071],
    [0,.215,-.046,.108,.091],[0,.218,.037,.104,.105],[0,.236,.112,.088,.099],
    [0,.275,.155,.063,.069],[0,.291,.178,.008,.007]],white);
 for(let s of [-1,1]){
    // Long square tail under the charcoal primary feathers.
    plume(g,[[s*.035,.279,-.368,.033,.004],[s*.036,.273,-.328,.035,.011],
       [s*.023,.248,-.17,.045,.019]],white,8);
    if(!rest)continue;
    plume(g,[[s*.027,.291,-.303,.008,.004],[s*.072,.262,-.185,.026,.035],
       [s*.091,.253,-.087,.03,.058],[s*.096,.253,-.018,.026,.068],
       [s*.083,.251,.044,.026,.061],[s*.067,.238,.091,.013,.013]],grey);
    for(let j=0;j<4;j++){
       const x=s*(.049+.015*j),y=.302-.023*j,z=-.357+.044*j;
       plume(g,[[x*.55,y,z,.009,.004],[x*.97,y-.008,z+.097,.018,.017],
          [s*.104,y-.022,-.066,.009,.012]],j<2?ink:0x697a8d,8);
       g.pin([x*.56,y,z-.005],[x*.79,y-.003,z+.044],.009,white,cloth,8,.006)
    }
 }
}
function head(g){
 plume(g,[[0,.051,-.076,.007,.01],[0,.059,-.056,.047,.056],[0,.065,-.017,.066,.077],
    [0,.067,.026,.071,.076],[0,.064,.065,.055,.06],[0,.056,.094,.018,.019]],white,18);
 ellipsoid(g,0,.011,0,.064,.086,white,cloth,12,8);
 for(let s of [-1,1]){
    const x=s*.057;
    ellipsoid(g,x,.079,.048,.014,.014,0xca6934,cloth,10,7);
    ellipsoid(g,x+s*.002,.079,.05,.012,.011,0xffd069,cloth,10,7);
    ellipsoid(g,x+s*.006,.079,.054,.008,.008,ink,cloth,10,7);
    ellipsoid(g,x+s*.011,.083,.055,.003,.003,white,cloth,7,5)
 }
 plume(g,[[0,.058,.061,.027,.022],[0,.061,.101,.019,.017],[0,.059,.141,.013,.014],
    [0,.051,.16,.008,.009],[0,.04,.163,.002,.003]],bill,10);
 g.pin([0,.044,.072],[0,.039,.151],.012,feet,wood,8,.005);
 ellipsoid(g,0,.039,.136,.008,.009,0xcb4126,cloth,7,6)
}
function stance(g,rail){
 for(let s of [-1,1]){
    const x=s*.046;
    g.pin([x,.144,.012],[x,.092,-.016],.016,white,cloth,8,.01);
    g.pin([x,.096,-.016],[x,.007,-.006],.008,feet,wood,8,.006);
    for(let i=-1;i<=1;i++){
       const t=[x+.019*i,rail?-.008:.007,.029];
       const end=[x+.026*i,rail?-.029:.005,rail?.039:.062];
       g.pin([x,.007,-.006],t,.006,feet,wood,6,.005);
       g.pin(t,end,.005,feet,wood,6,.002)
    }
 }
}
function perch(p,position,angle,rail,offset){
 const base=p.group('Willow · sentinel');
 const torso=new Draw('Gull · folded wings'),face=new Draw('Gull · ochre bill');
 body(torso,true);stance(torso,rail);head(face);
 const add=g=>p.add(g,{role:'quay gull',layer:false,parent:base,cast:false});
 add(torso);
 const neck=add(face);
 base.position.set(...position);base.rotation.y=angle;
 p.ticks.push((c,t)=>{
    base.visible=c.m>307&&c.m<1242&&p.camera.position.distanceToSquared(base.position)<45**2;
    if(!base.visible)return;
    const d=t+offset,turn=ease(.46,.94,cos(.719*d)),preen=ease(.805,.98,cos(.375*d));
    neck.position.set(0,.292+.007*sin(2.2*d)-.025*preen,.105-.047*preen);
    neck.rotation.set(.061+.069*cos(1.456*d)+.844*preen,.273*cos(1.23*d)-1.235*turn+2.11*preen,
       .157*sin(d*1.38),'YXZ')
 })
}

// An asymmetric bank over the first two landings. Even with the wings
// at full stretch, the nearest turn stays well out from the rail.
export function glide(t){
 const a=t*.298+1.457;
 const dx=-6.19*sin(a)+2.67*cos(a),dz=14.2*cos(a);
 return {x:48.607+6.19*cos(a)+2.67*sin(a),z:-26.411+14.2*sin(a),
    y:4.3+1.72*sin(a*2+.21)+.517*cos(a),yaw:atan2(dx,dz),
    bank:-.674*(1-.866*cos(a)**2),beat:ease(-.366,.361,cos(2*a+.643))}
}
function fly(p){
 const root=p.group('Willow · updraft');
 const add=(g,parent)=>p.add(g,{parent,layer:false,role:'quay gull',cast:false});
 const g=new Draw('Gull · tail');
 body(g,false);
 const neck=g.p.length;
 head(g);
 for(let i=neck;i<g.p.length;i+=3){g.p[i+1]+=.229;g.p[i+2]+=.152}
 add(g,root);
 const wings=[-1,1].map(s=>{
    const base=new Draw('Gull · wing'),tip=new Draw('Gull · flight feathers');
    // Separate arm and wrist. The wrist trails its elbow during a stroke.
    plume(base,[[s*.174,-.017,-.156,.071,.005],[s*.189,.012,-.066,.194,.024],
       [s*.187,.026,.082,.178,.027],[s*.236,.037,.121,.066,.007]],grey);
    for(let j=0;j<7;j++){
       const x=.407-j*.038,z=-.178+j*.012;
       const end=[x*s,-.097+.007*j,z];
       tip.pin([0,.007,.063-.025*j],end,.042,j<3?ink:0x7d91a4,cloth,7,.009);
       tip.pin(end,[(x+.027)*s,end[1]-.006,z-.012],.009,white,cloth,6,.004)
    }
    const arm=add(base,root),wrist=add(tip,arm);
    arm.position.set(0,.252,0);wrist.position.set(.281*s,.012,.006);
    return {s,arm,wrist}
 });
 const center=root.position.clone().set(49,4,-27);
 p.ticks.push((c,t)=>{
    root.visible=c.m>335&&c.m<1200&&p.camera.position.distanceToSquared(center)<46**2;
    if(!root.visible)return;
    const {x,y,z,yaw,bank,beat}=glide(t);
    root.position.set(x,y-.219,z);
    root.rotation.set(-.141*cos(.596*t+.214),yaw,bank,'YXZ');
    for(let {s,arm,wrist}of wings){
       arm.rotation.z=s*(.117+.675*beat*sin(12.3*t));
       wrist.rotation.z=s*(-.123+.458*beat*sin(12.3*t-.732))
    }
 })
}
export function makeQuayGulls(p){
 const [first,second]=bankGates,{run,water,wide}=quayStairs;
 perch(p,first.F.p(first.lo+1.16,road+1.072,-wide+.057),first.F.a+PI,true,14.224);
 perch(p,second.F.p(second.hi+run+2.299,water+.394,-.461),second.F.a-2.674,false,7.081);
 const {F}=piers[0];
 perch(p,F.p(-5.841,2.052,-3.437),F.a+PI,true,7.711);
 fly(p)
}
