// The meadow is made of opaque, bent stems and individual flowers. A small
// set of seed cells follows the walker. Each cell has a fixed deterministic
// distribution, so walking away and back cannot change a patch of flowers.
import * as T from 'three';
import {Draw,linear,rng} from '../mesh.js';
import {atmosphere} from '../light.js';
import {ease} from '../weather.js';
const {sin,cos,sqrt,floor,ceil,hypot,abs,max,min,PI,exp}=Math,tau=2*PI;
const blade=`
#include <common>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
attribute vec3 tint;
attribute vec4 clump,habit;
attribute vec2 style;
uniform float wind,wavePhase,storm;
uniform vec2 limits;
varying vec3 leaf,ln,foot;
varying vec2 detail;
void main(){
 vec2 r=clump.xz;
 vec3 V=cameraPosition-clump.xyz;
 float d=length(V);
 float keep=1.-smoothstep(limits.x,limits.y,d);
 vec2 orient=habit.xy;
 mat2 rot=mat2(orient,vec2(-orient.y,orient.x));
 vec3 q=position;
 float lift=max(0.,q.y);
 float t=wavePhase*(1.+.17*storm);
 float b=.471*sin(dot(r,vec2(.78,.343))-t*1.613)+.264*sin(dot(r,vec2(-.319,.522))-t*.814)
         +.121*sin(dot(r,vec2(2.32,.853))-t*2.26);
 float flutter=sin(dot(r,vec2(3.73,2.91))-t*3.381+habit.x+lift*.721);
 float fr=min(2.71,wind*.46);
 float waveWind=sin(dot(r,vec2(.456,.218))-wavePhase*1.349+1.08);
 float sway=(.091+.179*b+.049*flutter+.043*waveWind)*fr;
 float push=sway*lift*lift;
 q.xz=rot*q.xz+vec2(push,.316*push-.029*fr*flutter*lift);
 q.y-=push*sway*.329;
 q.xz*=.953+.433*smoothstep(5.,36.,d);
 q*=clump.w*keep;
 vec3 P=clump.xyz+q;
 vec3 N=normal;
 N.xz=rot*N.xz;
 N.y+=.36-.62*sway*lift;
 ln=normalize(N);
 vec4 worldPosition=vec4(P,1.);
 vec3 transformedNormal=normalize(mat3(viewMatrix)*ln);
 float flower=style.x;
 float seed=habit.z;
 vec3 pigment=mix(vec3(.464,.797,.753),vec3(1.394,1.084,.682),seed);
 leaf=tint*mix(pigment,vec3(1.),min(1.,flower))*habit.w;
 leaf*=.832+.123*b+.084*waveWind+.152*min(1.,lift);
 foot=P;detail=vec2(lift,flower);
 gl_Position=projectionMatrix*viewMatrix*worldPosition;
 #include <shadowmap_vertex>
 #include <logdepthbuf_vertex>
}
`;
const frag=atmosphere+`
#include <common>
#include <packing>
#include <shadowmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
uniform bool receiveShadow;
#include <shadowmask_pars_fragment>
varying vec3 leaf,ln,foot;
varying vec2 detail;
void main(){
 #include <logdepthbuf_fragment>
 vec3 rayIn=normalize(foot-cameraPosition);
 float d=distance(cameraPosition,foot);
 float sh=1.;
 #ifdef USE_SHADOWMAP
 if(d<69.)sh=mix(getShadowMask(),1.,s01(52.,69.,d));
 #endif
 vec3 N=normalize(ln);
 float tall=s01(.0,1.,detail.x);
 float head=detail.y;
 float light=abs(dot(N,ray));
 float translucent=(.179+.783*light)*(.71+.29*max(ray.y,.0));
 float rim=pow(sat(dot(rayIn,ray)),3.63);
 float sheen=pow(1.-abs(dot(N,rayIn)),3.);
 float lobe=.148+.209*translucent+.276*rim+.052*sheen;
 float under=.257+.847*tall;
 under=mix(under,1.117,min(1.,head));
 vec3 back=ambient*(.179+.119*N.y+.078*head);
 #ifdef LINN_REACH
 sh*=skyShade(foot.xz);
 #endif
 vec3 scattering=sunlight*sh*lobe;
 vec3 lit=leaf*under*(back+scattering+airFlash);
 lit+=.041*sheen*tall*min(1.,head)*sunlight;
 lit+=leaf*under*vec3(.016,.014,.016);
 gl_FragColor=vec4(aerial(lit,rayIn,d,foot.y),1.);
}
`;

// Stems taper to a point. Blade tint varies with height instead of
// carrying a billboard image on a pair of intersecting rectangles.
function tuft(name){
 const g=new Draw('Estuary · '+name);
 const R=rng(512031+name.length*174),pick=a=>a[floor(R()*a.length)];
 function stalk(a,h,w,len,n,col,ox=0,oz=0,lean=0,tip=true){
    const u=cos(a),v=sin(a),dx=u*len,dz=v*len;
    const line=(s,f=0,t=0)=>{
       const r=s*s*(.68+.32*s),flick=s*len*.116+lean*r;
       return [ox+dx*r+f*u-v*(flick+t),h*s,oz+dz*r+v*f+u*(flick+t)]
    };
    for(let i=0;i<n;i++){
       const s=i/n,t=(i+1)/n,w0=w*(1.-s*.668),w1=w*(1.-t*.668);
       const end=i===n-1&&tip;
       const A=line(s,0,-w0),B=line(s,0,w0),D=line(t,0,-w1);
       g.polygon(end?[A,B,line(t)]:[A,B,line(t,0,w1),D],linear(col,.834+.286*s))
    }
    return line;
 }
 if(name==='fine'||name==='drift'){
    const fine=name==='fine';
    for(let j=0;j<(fine?9:8);j++){
       const a=j*2.39+.391*R();
       const k=R();
       const c=pick([0x739335,0x698928,0x789721,0x95a435,0xb3b336,0xa6ac44,0x769a3d,0xb3b852]);
       const w=fine?.014+.017*R():.024+.05*R();
       const f=R()*.284;
       stalk(a,1.046-.43*k,w,.181+.49*k,fine?3:2,c,f*cos(a),f*sin(a),.161*(R()-.5));
    }
 }else if(name==='oats'){
    for(let j=0;j<3;j++){
       const a=tau*j/3+.713*R(),h=.67+R()*.294;
       const s=stalk(a,h,.0077,.136+.19*R(),3,0x9c992e,cos(a)*.041,sin(a)*.045,.04*R(),false);
       const ear=pick([0xf8e5ac,0xe8d7a3,0xead18f,0xffe6ac]);
       // Two rows of kernels bend with the top of the stem.
       for(let i=0;i<5;i++){
          const v=.908+i*.043;
          const sign=i%2?1:-1;
          const x=.024*sign,z=.023*(R()-.5);
          const tip=s(v+.081,x,z);
          g.polygon([s(v),s(v+.032,x+.006,z-.012),tip,s(v+.031,x-.006,z+.011)],linear(ear,.81+R()*.33),1)
       }
       g.polygon([s(1.04),s(1.104,0,.012),s(1.186,.003,.007),s(1.092,0,-.012)],ear,1)
    }
 }else{
    const iris=name==='irises';
    for(let i=0;i<(iris?3:2);i++){
       const a=i*2.34+R()*.286;
       const h=.661+.333*R();
       const s=stalk(a,h,.008,.08+R()*.123,3,0x4b7a30,cos(a)*.073,sin(a)*.081,.03*R(),false);
       const bud=s(1.);
       const col=iris?pick([0x8a83fe,0x6869ee,0x717afb]):pick([0xfff4c9,0xfffbed,0xffebbd]);
       const k=iris?.113:.083;
       const at=(q,r,u)=>[bud[0]+cos(q)*r*k,bud[1]+k*(u-.317*sin(q)*r+.218*r*cos(q)),bud[2]+sin(q)*r*k];
       const count=iris?5:7;
       for(let j=0;j<count;j++){
          const u=tau*j/count+.081*R()+a,t=iris?.49:.323;
          const lift=iris?.861+.22*R():.255+.219*R();
          const lum=.925+.289*R();
          const left=at(u-t,.604,lift*.439),right=at(u+t,.592,lift*.461);
          const rim=at(u-.071,1.04,lift);
          g.polygon([bud,left,right],linear(col,.661*lum),1.11);
          g.polygon([left,at(u-t*.71,.922,lift*.809),rim,at(u+t*.681,.943,lift*.917),right],linear(col,1.114*lum),1.11)
       }
       const core=Array.from({length:6},(_,j)=>at(j*tau/6,.247,iris?.241:.195));
       g.polygon(core,iris?0xf3d373:0xffb523,1.);
       for(let j=0;j<2;j++){
          const side=j?1:-1;
          g.polygon([s(.24),s(.47,.181*side,.047),s(.605,.324*side,.013),s(.474,.152*side,-.036)],0x54782b)
       }
    }
 }
 return g.geometry()
}

function stand(p,name,count,start,end){
 const g=new T.InstancedBufferGeometry();
 const model=tuft(name);
 for(let [k,v]of Object.entries(model.attributes))g.setAttribute(k,v);
 g.setIndex(model.index);g.name=model.name;g.instanceCount=0;
 const a=new T.InstancedBufferAttribute(new Float32Array(4*count),4),
       b=new T.InstancedBufferAttribute(new Float32Array(4*count),4);
 for(const set of [a,b])set.setUsage(T.DynamicDrawUsage);
 g.setAttribute('clump',a);g.setAttribute('habit',b);
 const m=new T.ShaderMaterial({
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.lights),...p.io,limits:{value:new T.Vector2(start,end)}},
    vertexShader:blade,fragmentShader:frag,lights:true,side:T.DoubleSide
 });
 // Instances are already filtered by distance; the local blade bounds
 // have nothing to do with their world-space positions.
 const mesh=p.add(g,{role:'wild grass',material:m,cast:false,layer:false});
 mesh.frustumCulled=false;mesh.visible=false;
 let n=0;
 return {limit:end+2,name,
    reset(){n=0},
    add(arr,eye,planes){
       // Leaves cannot contribute from behind the camera: this material
       // never casts shadows or feeds the mirror. Keep a conservative margin
       // for the distance travelled before the next refresh, wind and lens.
       const r2=(end+1.14)**2;
       next:for(let off=0;off<arr.length;off+=8){
          const x=arr[off],y=arr[off+1],z=arr[off+2];
          const d2=(x-eye.x)**2+(y-eye.y)**2+(z-eye.z)**2;
          if(d2>r2)continue;
          const margin=1.24+1.64*arr[off+3]+.04*sqrt(d2);
          for(let k=0;k<4;k++){
             const f=planes[k],v=f.normal;
             if(v.x*x+v.y*y+v.z*z+f.constant< -margin)continue next
          }
          if(n===count)throw Error('meadow capacity: '+name);
          a.setXYZW(n,arr[off],arr[off+1],arr[off+2],arr[off+3]);
          b.setXYZW(n++,arr[off+4],arr[off+5],arr[off+6],arr[off+7])
       }
    },
    apply(){
       g.instanceCount=n;mesh.visible=n>0;
       if(!n)return;
       for(let set of [a,b]){set.clearUpdateRanges();set.addUpdateRange(0,n*4);set.needsUpdate=true}
    }
 };
}

import {reachStudy} from './edition.js';
import {verge} from '../reach/path.js';
const scale=5.4;
const band=(u,v)=>.473*sin(.326*u-.247*v+sin(.408*u))+.342*sin(.369*v+.417*u)+.185*sin(.873*u+v*.929);
function field(p,C,bandId,a,b){
 const out=[];
 const R=rng(Math.imul(20971,a)+Math.imul(12879,b)+114569+bandId*55742111);
 const density=[17.9,1.91,2.891,2.44,2.58][bandId];
 const flower=bandId>2;
 for(let i=0;i<density*scale*scale;i++){
    const u=(a+R())*scale,v=(b+R())*scale;
    const x=C.x+u,z=C.z-v;
    const airy=band(u,v);
    const streak=sin(.356*u-.271*v+1.56*sin(.241*u)+.276*sin(.743*v));
    const fine=.63*sin(u*2.571-v*.78+.82*sin(v*2.39))+.37*cos(v*3.65+u*1.78);
    const clover=band(u+.817*fine+3,v-9)+.23*fine;
    if(bandId===2&&airy+.411*streak+.329*fine<.216)continue;
    if(bandId===3&&clover+.114*streak<.644)continue;
    if(bandId===4&&clover+.317*streak>-.618)continue;
    const y=p.groundAt(x,z);
    if(y==null||y<.77+.174*fine)continue;
    const size=.38+.11*airy+.21*streak+.084*fine+.064*cos(v*.621);
    if(reachStudy&&z> -1827)continue;
    const path=abs(u-2.73*sin(.123*v)-3.143*sin(.163*v+.601)-.13*v+3.411);
    let grazed=.143+.857*ease(.471,1.874,path+.278*fine+.33*airy);
    if(reachStudy){
       if(abs(v)>120||abs(u)>164)grazed=1;
       if(p.seam&&z> -2170&&x> -414){
          grazed*=p.seam.lawn.trim(x,z);
          if(grazed===0)continue
       }
       const w=verge(x,z);
       if(w<5.7){
          const narrow=ease(-2316,-2490,z)*ease(-3620,-3436,z);
          grazed*=ease(.86-.564*narrow,2.72-1.67*narrow,
             w+(.21*fine+.16*airy)*(1-.728*narrow)+.39*ease(-3346,-3791,z)*(1-narrow))
       }
       if(x< -3030){
          const i=x+3992,j=z+4352;
          if(i*i+j*j<73)grazed*=ease(29,61,i*i+j*j);
          // A stem should not grow out of the side of a basalt face.
          if(z< -3715&&y<53.76){
             const dx=((p.groundAt(x+.684,z)??-5)-y)*1.46;
             const dz=((p.groundAt(x,z+.684)??-5)-y)*1.46;
             if(dx*dx+dz*dz>.611)continue
          }
       }
       if(x> -1580&&z< -2246&&x<106&&y<1.04)continue;
    }
    if(flower&&grazed<.517)continue;
    for(const t of p.cape.benches){
       const d=(x-t.x)**2+(z-t.z)**2;
       if(d<4.718)grazed*=ease(.53,4.72,d)
    }
    let tall=max(.168,size)*(.67+.693*R())*grazed;
    if(bandId===1)tall*=1.3;
    if(bandId===2)tall*=1.17+.24*R();
    if(flower)tall=max(tall,.28)*1.387;
    if(tall<.058)continue;
    const t=tau*R(),hue=min(1,max(0,.46+.231*streak+.219*airy+.18*fine+.413*(R()-.5)));
    const lit=.941+.617*(R()-.5)+.109*streak;
    out.push(x,y-.049,z,tall,cos(t),sin(t),hue,lit)
 }
 return new Float32Array(out)
}
export function grasses(p,C){
 const stock=[stand(p,'fine',42800,8.4,15.4),stand(p,'drift',31400,35.1,52.),
    stand(p,'oats',28300,24.,38.7),stand(p,'daisies',17400,17.13,29.),stand(p,'irises',18800,18.,29.)];
 const cache=new Map(),focus=new T.Vector3(1e5,1e5,1e5);
 const plane=new T.Frustum(),pv=new T.Matrix4(),look=new T.Quaternion();
 let current=0,fov=0,aspect=0,lensShift=0;
 p.cape.grass=stock;
 p.ticks.push(()=>{
    const {camera}=p,v=camera.position,lens=camera.projectionMatrix.elements[9];
    if(focus.distanceToSquared(v)<.856&&abs(look.dot(camera.quaternion))>.99991&&
       fov===camera.fov&&aspect===camera.aspect&&abs(lens-lensShift)<.012)return;
    focus.copy(v);look.copy(camera.quaternion);fov=camera.fov;aspect=camera.aspect;lensShift=lens;
    plane.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),
                                  camera.coordinateSystem,camera.reversedDepth);
    current++;
    const X=v.x-C.x,Z=C.z-v.z;
    const far=reachStudy?v.y>151||v.z> -1768||v.z< -4913||v.x>377||v.x< -4867:abs(X)>355||abs(Z)>311||v.y>115;
    const ux=floor(X/scale),vz=floor(Z/scale);
    for(let [index,set]of stock.entries()){
       set.reset();
       if(!far){
          const limit=set.limit;
          const n=ceil((limit+scale)/scale);
          for(let a=ux-n;a<=ux+n;a++)for(let b=vz-n;b<=vz+n;b++){
             const u=(a+.5)*scale,w=(b+.5)*scale;
             if(!reachStudy&&(u< -302||u>341||w< -252||w>284))continue;
             if((X-u)**2+(Z-w)**2>(limit+scale*.74)**2)continue;
             const h=p.groundAt(C.x+u,C.z-w);
             if(h==null||abs(v.y-h)>limit+6.3||h< -2.513)continue;
             const key=(a*4096+b)*8+index;
             let cell=cache.get(key);
             if(!cell){cell={arr:field(p,C,index,a,b)};cache.set(key,cell)}
             cell.seen=current;
             set.add(cell.arr,v,plane.planes)
          }
       }
       set.apply()
    }
    if(far)cache.clear();
    else if(current%7===1)for(let [k,v]of cache)if(v.seen<current-6)cache.delete(k)
 });
}
