import {Draw,rng,frame,slate,wood,bronze,linear,glow} from '../mesh.js';
import {bench} from '../commons.js';
import {shellBanks} from './strand.js';
import {daysailer} from './skiff.js';
import {grasses} from './seedheads.js';
const {sin,cos,abs,max,min,hypot,floor,PI,sqrt}=Math;
// A few islands of trees shelter the bank from the prevailing breeze.
// They follow the actual high-water line rather than a fixed plane.
import {reachStudy} from './edition.js';
import {pennants} from '../../../migration/WindTransfer/Pennants.mjs';
import {verge} from '../reach/path.js';
function thickets(p,C){
 const R=rng(5385167),busy=new Set(),trunks=[];
 const plot=(u,v,size,kind=2,breadth=1,lum=.936)=>{
    const x=C.x+u,z=C.z-v;
    const y=p.groundAt(x,z);
    if(y==null||y<.821)return;
    if(reachStudy&&verge(x,z)<1.28+size*1.25)return;
    const cell=floor(u/1.62)*5143+floor(v/1.62);
    if(busy.has(cell))return;
    if(abs(p.groundAt(x+.722,z)-y)>.59||abs(p.groundAt(x,z+.71)-y)>.72)return;
    busy.add(cell);
    p.elm.add(x,z,size,kind,y-.116,lum,breadth);
    if(size>.26)trunks.push({x,z,r:.061+.281*size,
       crown:size*(kind===1?3.17:5.113)*breadth,top:y+size*(kind===1?15.164:12.77)})
 };
 const cluster=(a,b,w,d,az,m,n,tall=false)=>{
    for(let j=0;j<n;j++){
       const k=sqrt(R()),theta=R()*2*PI;
       const l=w*k*cos(theta),s=d*k*sin(theta)+d*.176*cos(.47*l);
       const u=a+l*cos(az)-s*sin(az),v=b+s*cos(az)+l*sin(az);
       const shape=.278+.844*(1-k*k)+.139*sin(theta+.827*u);
       const scale=max(.131,shape*m*(.623+.718*R()));
       plot(u,v,scale,tall&&R()>.454?1:R()<.528?0:2,.834+R()*.509,.531+.576*R())
    }
 };
 cluster(181,156,39,14,.371,.84,107);
 cluster(140,147,17,7,.211,.477,25,true);
 cluster(215,166,22,7,.459,.63,23);
 cluster(117,133,9,4,.232,.33,9);
 cluster(-174,275,47,26,-.389,1.168,201);
 cluster(-124,255,22,11,-.218,.913,45,true);
 cluster(-104,249,12,8,-.26,.365,15);
 cluster(-247,289,54,17,-.193,.644,131);
 cluster(-349,111,56,22,-.099,.949,124);
 cluster(423,435,42,6,.196,.513,42);
 cluster(161,33,41,11,.249,1.44,55);
 cluster(116,39,35,9,-.29,.99,44,true);
 cluster(-64,4,33,18,.314,.933,171);
 cluster(-91,-46,18,13,.61,1.69,54);
 cluster(-148,-2,50,19,1.07,1.534,99);
 cluster(188,-62,59,14,-.1,1.432,121);
 cluster(11,-102,54,23,.219,.942,138);
 cluster(123,-43,27,8,-.338,1.28,48,true);
 cluster(-91,-155,87,17,.233,1.517,123,true);
 cluster(-221,-62,38,81,.476,1.42,261);
 cluster(33,31,6.7,4.2,.046,.444,11);
 plot(43,45,.952,0,1.144,1.067);
 plot(47,47,.563,1);plot(51,44,.693);
 plot(-23,19,1.131,2);plot(-18,14,.786,0);
 plot(-28,-22,1.633,0,1.276);plot(38,-12,1.27,2);
 plot(-6,-43,1.04,1);plot(-16,-48,.706);
 plot(63,-3,.702,1);plot(66,-5,1.01,1);
 return trunks
}
function rests(p,C){
 const deck=new Draw('Linn · elm seats'),iron=new Draw('Linn · joinery');
 for(const [u,v,angle,name,label,fov,b] of [
    [-9,-4.5,-.39,'sound-shore','坐下等一阵风',50,-.018],
    [2.16,-31.42,-2.405,'sound-city','坐下看远处的金塔',36,.072]
 ]){
    const x=C.x+u,z=C.z-v,f=frame(x,z,angle);
    const hi=p.groundAt(x,z);
    const h=hi+.114;
    bench(p,deck,iron,f,h,name,label,angle,b,fov);
    const seat=p.props.pop();p.cape.benches.push(seat);
    for(let dir of [-1,1]){
       const [X,Z]=f.at(.874*dir,0);
       const y=p.groundAt(X,Z);
       f.box(deck,.874*dir,.5*(h+y)-.193,0,.241,.389+h-y,.633,0x716960,slate)
    }
 }
 p.add(deck,{role:'seat',cut:520,layer:false});p.add(iron,{role:'seat detail',cut:68,layer:false})
}
export function meadow(p,C){
 const trunks=thickets(p,C);
 const tiles=new Map(),sky=new Map();
 const pole=(x,z)=>floor(x/32)*1000+floor(z/32);
 for(let tree of trunks){
    for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
       const id=pole(tree.x+x*32,tree.z+z*32);
       if(!sky.has(id))sky.set(id,[]);
       sky.get(id).push(tree)
    }
 }
 const key=(x,z)=>floor(x/4)*10000+floor(z/4);
 for(let t of trunks)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const k=key(t.x+i*4,t.z+j*4);
    if(!tiles.has(k))tiles.set(k,[]);
    tiles.get(k).push(t)
 }
 p.cape={rocks:[],trunks,benches:[],
 clearance(x,z){
   // Ease the flying camera over the trees and the sail without changing
   // the standing or sitting height on land.
   let top=0;
   const here=sky.get(pole(x,z));
   if(here)for(const t of here){
      const d=hypot(x-t.x,z-t.z);
      top=max(top,t.top-max(0,d-t.crown*.69)*1.246)
   }
   const boat=this.sail?.position;
   if(boat)top=max(top,9.659-max(0,hypot(x-boat.x,z-boat.z)-1.48)*1.439);
   return top
 },
 land(x,z,r=.243){
   const u=x-C.x,v=C.z-z;
   if(!reachStudy&&(abs(u)>226||v< -174||v>209))return null;
   const h=p.groundAt(x,z);
   if(h==null||h<.223)return null;
   const block=tiles.get(key(x,z));
   if(block&&block.some(t=>(t.x-x)**2+(t.z-z)**2<(t.r+r)**2))return null;
   return h
 }};
 rests(p,C);grasses(p,C);daysailer(p,C);shellBanks(p,C);
 if(reachStudy)pennants(p,C)
}
