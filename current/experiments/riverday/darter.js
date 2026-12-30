// Warm clear hours at a pair of cattails on the south shore.
// Local millimetres keep the widely separated scales (veins and skyline)
// out of the same float buffer. Both perches are actual tips in wetland.js.
import * as T from 'three';
import {Draw,cloth,wood} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {ease} from './weather.js';

const {PI,sin,cos,min,max}=Math;
const ink=0x152e34,blue=0x23c7d9,deeper=0x17899f;

function darter(){
 const g=new Draw('Mirror lake · blue darter');
 // Head points along +Z. Nine tapering, ringed abdominal segments.
 let prev=[0,0,-5];
 for(let j=0;j<9;j++){
    const z=-5-5.8*j,point=t=>[0,(j+t)*.76+.65*sin((j+t)*.71),z-5.8*t];
    const r=2.43-.102*j;
    g.pin(prev,point(.71),r,j===6||j===8?ink:j<5?blue:deeper,cloth,8,r*.89);
    g.pin(point(.71),point(1),r*.9,ink,cloth,7,r-.09);
    prev=point(1)
 }
 for(const z of [-4,.5,4])ellipsoid(g,0,0,z,4.53,4.39,z<0?ink:deeper,cloth,10,5);
 ellipsoid(g,0,1.04,10.12,4.39,4.42,ink,cloth,11,7);
 for(const sign of [-1,1]){
    ellipsoid(g,sign*2.9,2.46,10.9,3.45,3.59,0x10636c,wood,11,7);
    ellipsoid(g,sign*4.39,4.97,12,1,.8,0xa3ebe0,cloth,7,4);
    g.pin([sign*3.71,1,3],[sign*2.69,2.2,-7],.81,blue,cloth,5,.56);
    for(let j=-1;j<=1;j++){
       const a=[sign*2.01,-2,j*3.1],b=[sign*(4.86+.76*j),-5,5.83*j];
       g.pin(a,b,.46,ink,wood,4,.36);
       g.pin(b,[sign*1.19,-9.71,j*1.23],.38,ink,wood,4,.21)
    }
 }
 return g
}

function vanes(back){
 const wing=new Draw('Mirror lake · vein and membrane');
 for(const sign of [-1,1]){
    const web=(t,u)=>{
       const w=(back?7.3:5.12)*Math.pow(max(0,sin(t*PI)),.593);
       return [sign*(t*(back?43:49)+2),2.33+1.97*sin(PI*t),t*(back?-17:7.3)+u*w]
    };
    for(let i=0;i<12;i++){
       const a=i/12,b=(i+1)/12;
       const strip=[web(a,-1),web(b,-1),web(b,1),web(a,1)];
       if(!i)strip.shift();if(i===11)strip.splice(2,1);
       wing.polygon(strip,back?0xb2dddf:0xd9eee2);
       wing.pin(web(a,1),web(b,1),i===9?.74:.246,i===9?0x824315:ink,cloth,3,.17,false);
       wing.pin(web(a,-1),web(b,-1),.12,ink,cloth,3,.11,false);
       if(i>0)wing.pin(web(a,-1),web(b,.95),.184,0x366663,cloth,3,.094,false);
       wing.pin(web(a,.43),web(b,.43),.19,deeper,cloth,3,.116,false)
    }
 }
 const geo=wing.geometry();geo.setAttribute('color',geo.getAttribute('tint'));
 return geo
}

// Two short flights between pauses. Ease into both perches without
// discontinuities at the loop boundary. Let the wings lead each departure.
export function flight(t){
 const cycle=12,f=(t%cycle+cycle)%cycle;
 const out=f>=6,local=out?f-6:f;
 const u=ease(2.53,5.26,local),s=sin(PI*u);
 const move=ease(2.34,2.828,local)*(1-ease(5.17,5.82,local));
 const tilt=.031*sin(t*3.21);
 return {along:out?1-u:u,rise:s*(.179+.063*sin(4*PI*u)),depth:s*(out?.23:-.38),
    yaw:1.259+PI*(out?1+u:u)+.364*s*sin(2*PI*u),roll:s*.234*sin(PI*u*2),
    front:.118+tilt+move*(.182+.528*sin(t*48.6925)),back:.077+tilt+move*(.252+.523*sin(t*48.6925+1.435))}
}

export function summerVisitor(p,perches){
 const [a,b]=perches;
 if(!a||!b)return;
 const group=p.group('Mirror lake · between two stems');
 group.scale.setScalar(.001);group.visible=false;
 p.add(darter(),{role:'darter',cast:false,parent:group,layer:false});
 const material=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.474,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
 const vanesAt=[false,true].map(hind=>{
    const wing=new T.Mesh(vanes(hind),material);group.add(wing);
    wing.position.z=hind?-4.6:3;
    const pos=wing.geometry.attributes.position,start=pos.array.slice();
    pos.setUsage(T.DynamicDrawUsage);
    return phi=>{
       const c=cos(phi),s=sin(phi);
       for(let i=0;i<pos.count;i++){
          const x=start[i*3],y=start[i*3+1],d=x>0?s:-s;
          pos.setX(i,x*c-y*d);pos.setY(i,y*c+x*d)
       }
       pos.needsUpdate=true
    }
 });
 p.ticks.push((q,t)=>{
    const c=p.camera.position;
    group.visible=q.rain<.04&&q.m>=481&&q.m<1104&&
       (a[0]-c.x)**2+(a[2]-c.z)**2+(a[1]-c.y)**2<14**2;
    if(!group.visible)return;
    const h=flight(t),at=i=>a[i]+h.along*(b[i]-a[i]);
    group.position.set(at(0),at(1)+h.rise+.0094,at(2)+h.depth);
    group.rotation.set(.033*sin(t*1.52),h.yaw,h.roll,'YXZ');
    material.color.setScalar(min(1,.279+.848*q.light));
    vanesAt[0](h.front);vanesAt[1](h.back)
 })
}
