import {Draw,cloth,wood} from './mesh.js';
import {ink,paper} from './streetkit.js';
import {ellipsoid} from '../highline/detail.js';
const {sin,cos,PI,abs,min,max,sqrt}=Math;
const orange=0xc76128,blue=0x3a635d,red=0x994139;
export const rim=12.421,mark=8.164;
const line=0xeae1c3;
function loop(q,x,z,r,a=0,b=PI*2){
 const n=72,pt=t=>q.pt(x+cos(t)*r,.064,z+sin(t)*r);
 for(let j=0;j<n;j++)q.detail.truss(pt(a+(b-a)*j/n),pt(a+(b-a)*(j+1)/n),.069,.006,line,4)
}
function basket(q){
 q.post(0,-.013,2.012,3.912,.108,ink,49,8);
 q.post(0,0,2.012,1.677,.18,blue,cloth,8);
 q.stop(0,2.012,.358,.351,'篮球架');
 for(let s of [-1,1])q.line([0,2.916,2.012],[s*.527,3.441,.482],.064,ink,49);
 q.trim(0,3.495,.432,1.832,1.092,.109,paper,wood);
 for(let s of [-1,1]){
    q.trim(s*.331,3.298,.369,.048,.496,.014,red,wood);
    q.trim(0,3.298+s*.231,.369,.69,.039,.014,red,wood);
    q.trim(s*.884,3.495,.37,.037,1.072,.014,blue,wood)
 }
 q.trim(0,3.032,.291,.182,.066,.162,red,49);
 const p=(i,r,y)=>[r*sin(i*PI/8),y,r*cos(i*PI/8)];
 for(let j=0;j<16;j++){
    q.line(p(j,.238,3.05),p(j+1,.238,3.05),.014,red,49);
    for(let s of [-1,1])q.line(p(j,.226,3.043),p(j+s*2,.147,2.666),.005,paper,cloth,4)
 }
}
// Ballistic flight with a short lift, a net that slows the entry and
// five diminishing rebounds. Time skips do not fast-forward the shot.
const lift=.437,flight=1.159,release=1.88,g=9.81,rad=.121;
const vy=(3.05-release)/flight+g*flight*.5;
export function shot(t){
 if(t<lift){
    const u=min(1,max(0,t/lift));
    return [rad+(release-rad)*u*u*(3-2*u),-mark]
 }
 t-=lift;
 if(t<flight)return [release+t*(vy-g*t*.5),-mark-(rim-mark)*t/flight];
 t-=flight;
 // Smoothly damp horizontal speed in the net before the first bounce.
 const z=-rim-.064*t-.579*(1-Math.exp(-6.33*t));
 const netTime=t;
 let y=3.05,v=(vy-g*flight)*.669;
 for(let i=0;i<6;i++){
    const fall=sqrt(v*v+2*g*(y-rad)),span=(v+fall)/g;
    if(t<span)return [y+t*(v-g*t*.5),z];
    t-=span;y=rad;v=fall*.565
 }
 const elapsed=netTime-t;
 return [rad,-rim-.064*elapsed-.579*(1-Math.exp(-6.33*elapsed))]
}
export function schoolBall(p,c=orange,role='school-ball'){
 const G=new Draw('School Street · an old ball');
 ellipsoid(G,0,0,0,rad,rad,c,cloth,18,11);
 for(let u of [0,1,2]){
    const pt=i=>{
       const a=i*PI/18,s=rad*sin(a),c=rad*cos(a);
       return u===2?[s,c,0]:u?[0,s,c]:[s,0,c]
    };
    for(let j=0;j<36;j++)G.pin(pt(j),pt(j+1),.0028,ink,cloth,4)
 }
 return p.add(G,{role,layer:false})
}
function pickup(q){
 const {p}=q,mesh=schoolBall(p);
 let start=null,now=0,finished=false;
 const base=q.sub(0,0,0,.064);
 const item=base.story(.218,-mark+.298,()=>finished?'把球捡回罚球线':'试着投一个篮',(_,say)=>{
    if(finished){
       start=null;finished=false;say('把它放在白线边，等下一个人来。',2800)
    }else start=now;
    position(now)
 },2.157);
 function position(t){
    now=t;
    const elapsed=start===null?0:t-start;
    const [y,z]=shot(elapsed);
    if(elapsed>4.16)finished=true;
    const [x,h,v]=base.pt(0,y,z);
    mesh.visible=abs(p.camera.position.z-v)<87&&abs(p.camera.position.x-x)<87;
    mesh.position.set(x,h,v);
    mesh.rotation.set(min(13.31,max(0,elapsed-lift)*5.312),q.F.a,.286,'YXZ');
    item.r=finished?1.956:start===null?2.157:0;
    [item.x,item.z]=base.F.at(.218,z+.298)
 }
 position(0);
 p.ticks.push((c,t)=>{if(mesh.visible||abs(p.camera.position.z-q.F.z)<99)position(t)});
 p.seam.ball={mesh,item,position,base}
}
export function basketball(q){
 q.box(0,.004,0,19.123,.078,32.79,0x9d654e,4);
 q.box(0,.039,0,15.22,.015,28,0x467c74,4);
 for(let s of [-1,1]){
    q.trim(s*7.516,.051,0,.062,.014,28.08,line,4);
    q.trim(0,.051,s*14,15.1,.014,.062,line,4);
    q.trim(0,.05,s*(mark+14)/2,4.921,.008,14-mark,0xb06f54,4);
    for(let j of [-1,1])q.trim(2.467*j,.057,s*(mark+14)/2,.068,.009,14-mark,line,4);
    q.trim(0,.06,s*mark,4.984,.008,.059,line,4);
    loop(q,0,s*mark,1.861);
    loop(q,0,s*rim,6.731,s>0?PI:0,s>0?2*PI:PI);
    basket(q.sub(0,s*rim,s>0?0:PI,.064))
 }
 q.trim(0,.053,0,15.069,.013,.063,line,4);
 loop(q,0,0,1.864);pickup(q)
}
