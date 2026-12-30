import * as T from 'three';
import {banks,road,bandstand as B} from './layout.js';
import {atmosphere} from './light.js';
import {bankHeight,greenhouse,onDeck,landing} from './reserve.js';
import {plots} from './farm-plan.js';
import {reservedShore} from './slipway.js';
import {rng} from './mesh.js';
const {floor,min,max,round,ceil,abs,hypot,sin,cos}=Math;
// A local two-channel seed bed, red for elevation and green for meadow.
// Each seed bed is allocated on first visit. Both parks use the same
// instanced mesh and one shader, far enough apart to swap while hidden.
const X=-922,Z=-866,dim=1024,step=1;
function soil(p,X=-922,Z=-866,dim=1024){
 const raw=new Uint8Array(dim*dim*2);
 for(let j=0;j<dim;j++){
    const z=Z+j*step,[l]=banks(z),end=min(-94,l-12.87);
    for(let i=0;i<(end-X)/step;i++){
       const x=X+i*step,h=bankHeight(x,z),a=(j*dim+i)*2;
       if(h<.01)continue;
       raw[a]=round(h*255/road);
       if(z> -.41&&z<21&&x>-245||greenhouse(x,z,.112)||onDeck(x,z)||reservedShore(x,z,.383))continue;
       if(x>-269&&z>14&&z<56)continue;
       const border=min(i,dim-i,j,dim-j);
       const verge=h<1?1+.391*sin(x*1.462+z*.782)+.281*cos(z*1.179-.937*x):1;
       raw[a+1]=round(255*min(1,h*2.93*verge,border/21))
    }
 }
 function leave(x,z,r,rail=false){
    const X0=(x-X)/step,Z0=(z-Z)/step,R=r/step;
    for(let j=max(0,floor(Z0-R));j<=min(dim-1,ceil(Z0+R));j++)
    for(let i=max(0,floor(X0-R));i<=min(dim-1,ceil(X0+R));i++){
       const n=(i-X0)**2+(j-Z0)**2;
       // The long rail's former clearance circle shaved an entire grassy
       // slope. Leave a short strip beside the planks on this side only.
       if(rail&&X+i*step<landing.x-landing.w*.5-1.338&&Z+j*step>landing.z+1)continue;
       if(n<R*R)raw[2*(j*dim+i)+1]=0
    }
 }
 for(let [j,path] of p.trails.entries()){
    for(let t=0;t<path.len;t+=.783)leave(...path.at(t).at(0,0),j===0?4.117:j===1?3.18:j===9?3.524:2.586)
 }
 // Only the footprints of the two worn patches at the west landing.
 if(X===-922)for(const rug of p.lakeRugs??[])leave(...rug);
 if(X< -922){
    function mow(x,z,w,d,a=0){
       const r=ceil(hypot(w,d)*.5)+1,u=cos(a),v=sin(a);
       for(let j=max(0,floor(z-Z-r));j<min(dim,z-Z+r);j++){
          for(let i=max(0,floor(x-X-r));i<min(dim,x-X+r);i++){
             const dx=X+i-x,dz=Z+j-z;
             if(abs(dx*u-dz*v)<w*.5+.46&&abs(dz*u+dx*v)<d*.5+.46)raw[(j*dim+i)*2+1]=0
          }
       }
    }
    for(let [j,path] of p.farm.paths.entries()){
       for(let t=0;t<path.len;t+=.543)leave(...path.at(t).at(0,0),j===0?3.068:j===4?2.017:1.37)
    }
    for(let plot of plots)mow(...plot);
    for(let r of [...p.blocks,...p.props])if(r.x< -884&&r.z> -325&&r.z< -24&&r.w)mow(r.x,r.z,r.w,r.d,r.a);
    mow(-947,-141,17.5,20.11);mow(-916.44,-162.9,6,4.5);
    mow(-991,-142,14.3,11.1);
 }
 for(let pr of p.props)if(pr.x< -120&&pr.x>=-884&&pr.z> -907&&pr.z<172&&(!pr.r||pr.r>1))leave(pr.x,pr.z,pr.r||hypot(pr.w,pr.d)*.57,
    pr.label==='码头围栏'&&abs(pr.x-landing.x)<5.1&&pr.w>30);
 leave(-366.854,-72.937,1.17);
 const tx=new T.DataTexture(raw,dim,dim,T.RGFormat);
 tx.minFilter=tx.magFilter=T.LinearFilter;tx.needsUpdate=true;return tx
}
const east={x:28,z:72,n:256};
function willowGrass(p){
 const {x:X,z:Z,n}=east;
 const data=new Uint8Array(n*n*2);
 for(let j=1;j<n-1;j++){
    const z=j+Z;
    if(z<98||z>228)continue;
    const row=p.willowPaving.find(([lo,hi])=>z>=lo&&z<=hi);
    if(!row)continue;
    const [lo,hi,a,b]=row,l=a+(b-a)*(z-lo)/(hi-lo);
    for(let i=1;i<n-1;i++){
       const x=i+X,idx=2*(j*n+i);
       data[idx]=255;
       const d=min(x-l-1.11,232-x,z-99,228-z,hypot(x-B.x,z-B.z)-B.border-.133);
       if(d>0)data[idx+1]=round(255*min(1,d*.625,(232-x)*.062,(z-99)*.154,(228-z)*.118))
    }
 }
 function clear(x,z,r){
    const h=x-X,k=z-Z;
    for(let j=max(0,floor(k-r));j<=min(n-1,k+r);j++)
    for(let i=max(0,floor(h-r));i<=min(n-1,h+r);i++)
       if((h-i)**2+(k-j)**2<r*r)data[2*(j*n+i)+1]=0
 }
 for(let [x,z,w] of p.willowGarden.clearance)clear(x,z,w+.827);
 for(let o of p.props)if(o.z>83&&o.z<241&&o.x<249&&o.x>28)clear(o.x,o.z,(o.r||hypot(o.w,o.d)*.5)+.386);
 const tx=new T.DataTexture(data,n,n,T.RGFormat);
 tx.minFilter=tx.magFilter=T.LinearFilter;tx.needsUpdate=true;return tx
}
// Close to a person's feet, the same four blades curve and the pale
// seed triangle resolves into an oxeye head on a stem. At the boundary
// all midpoints lie on the coarse triangles. Both grids use the same
// world-space cells, breeze, heights and clearances.
function tuftGeometry(){
 const v=[],bud=[];
 function vertex(a,b,c,x=0,y=0,z=0){v.push(a,b,c);bud.push(x,y,z)}
 for(const a of [0,.294,.645,.859]){
    const l=[-1,0,a],r=[1,0,a],m=[-.511,.46,a],n=[.569,.46,a],t=[.063,1,a];
    for(const p of [l,r,m,m,r,n,m,n,t])vertex(...p)
 }
 for(const [x,y] of [[-1.4,.827],[1.4,.827],[.13,1.011]])vertex(x,y,1.859);
 for(const [x,y] of [[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])vertex(0,y,2.1,x*.0036,0,0);
 const floret=(a,r,h)=>[r*cos(a),h,r*sin(a)];
 for(let j=0;j<6;j++){
    const a=j*Math.PI/3;
    const b=floret(a-.411,.017,.003),c=floret(a+.411,.017,.003);
    const tip=floret(a,.026,.007);
    for(const p of [[0,0,0],c,tip,[0,0,0],tip,b])vertex(0,1,2.2,...p);
    if(j%2===0)for(const p of [[0,.006,0],floret(a+2.094,.01,.003),floret(a,.01,.003)])
       vertex(0,1,2.3,...p)
 }
 const geo=new T.InstancedBufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
 geo.setAttribute('bud',new T.Float32BufferAttribute(bud,3));
 return geo
}
const vertex=atmosphere+`
#include <common>
#include <logdepthbuf_pars_vertex>
uniform sampler2D lawn;
uniform vec4 bed;
uniform vec4 patchInfo;
#ifdef FOOTPATH
attribute vec3 bud;
#endif
varying vec3 colour;
float pick(vec2 p){return h1(p);}
void main(){
 #ifdef FOOTPATH
 int cols=int(patchInfo.z);
 #else
 int cols=int(patchInfo.x);
 #endif
 ivec2 slot=ivec2(gl_InstanceID%cols,gl_InstanceID/cols)-ivec2(cols/2);
 #ifndef FOOTPATH
 if(max(abs(slot.x),abs(slot.y))<int(patchInfo.z+1.)/2){
    gl_Position=vec4(2.,2.,1.,1.);colour=vec3(0.);return;
 }
 #endif
 ivec2 key=slot+ivec2(floor(cameraPosition.xz/patchInfo.y));
 vec2 id=vec2(key);
 vec2 centre=(id+vec2(pick(id),pick(id+17.61)))*patchInfo.y;
 float dist=length(centre-cameraPosition.xz);
 vec2 uv=(centre-bed.xy+.5)*bed.z;
 vec2 elev=texture2D(lawn,uv).rg;
 float grow=s01(.18,.91,elev.g)*s01(patchInfo.x*.5*patchInfo.y,patchInfo.x*.302*patchInfo.y,dist);
 float unit=pick(id.yx+3.63);
 float windField=.5+.5*sin(centre.x*.37+centre.y*.41-.771*wavePhase);
 float breeze=(sin(centre.x*.236+centre.y*.343-wavePhase*1.628)*.7+.3*sin(centre.x*.654+centre.y*.546-wavePhase*2.8+.2))*wind;
 float height=(.136+.193*unit+.139*windField*unit)*grow*bed.w;
 float a=unit*13.21+position.z*6.28318;
 vec2 bend=vec2(cos(a),sin(a));
 vec2 offset=vec2(-bend.y,bend.x)*(.0231+.483*height*.092)*position.x+bend*(.024+.051*position.z+.063*position.y);
 offset+=position.y*vec2(.0171,.005)*breeze;
 float h=elev.x*3.24+position.y*height-.047;
 vec3 P=vec3(centre.x+offset.x,h,centre.y+offset.y);
 vec3 s=mix(vec3(.073,.168,.044),vec3(.257,.341,.074),.651*unit+.349*windField)*(.489+.756*position.y);
 if(position.z>1.)s=mix(vec3(.81,.462,.189),vec3(.768,.659,.453),unit);
 #ifdef FOOTPATH
 float fine=s01(patchInfo.z*.479*patchInfo.y,patchInfo.z*.29*patchInfo.y,dist)*patchInfo.w;
 if(position.z<1.){
    float lane=position.z;
    float rate=fract(17.31*lane+3.142*unit);
    float phase=lane*12.+unit*38.;
    float b=position.y;
    vec2 normal=vec2(-bend.y,bend.x);
    vec2 base=bend*(.024+.051*lane);
    vec2 curl=bend*(.019*b+.119*b*b*rate);
    curl+=normal*(.011*sin(phase)*b+.017*position.x*(1.+1.14*b));
    vec2 point=centre+base+curl+b*b*vec2(.021,.008)*breeze;
    P.xz=mix(P.xz,point,fine);
    P.y-=fine*b*height*(.32*rate-.175*cos(phase)-.056);
    s*=1.+fine*(.27*sin(phase)+.134*b);
 }else{
    float a0=unit*13.21+1.859*6.28318;
    vec2 dir=vec2(cos(a0),sin(a0)),side=vec2(-dir.y,dir.x);
    vec2 root=centre+dir*.119;
    vec2 lean=dir*.067+vec2(.0171,.005)*breeze;
    vec3 centreHead=vec3(root+lean,elev.x*3.24+height-.047).xzy;
    if(position.z<2.){
       P=mix(P,centreHead,fine);
    }else if(position.z<2.15){
       P=vec3(root+position.y*lean+side*bud.x*fine,elev.x*3.24-.046+position.y*height).xzy;
       s=vec3(.165,.241,.055)*(.7+.5*position.y);
    }else{
       float turn=pick(id+4.8)*6.28318;
       vec2 axis=vec2(cos(turn),sin(turn));
       vec2 shift=axis*bud.x+vec2(-axis.y,axis.x)*bud.z;
       P=centreHead+fine*vec3(shift,bud.y+.36*bud.x-.26*bud.z).xzy;
       s=position.z>2.25?vec3(.93,.46,.038):mix(vec3(.993,.712,.193),vec3(1.,.975,.87),s01(.948,.973,unit));
    }
 }
 #endif
 vec3 light=ambient*.274+sunlight*(.082+.214*max(0.,ray.y))+.37*airFlash;
 colour=s*light;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 if(grow<.058||position.z>1.&&unit<.953)gl_Position=vec4(2.,2.,1.,1.);
 #include <logdepthbuf_vertex>
}`;
const frag=`
 #include <logdepthbuf_pars_fragment>
 varying vec3 colour;
 void main(){
   #include <logdepthbuf_fragment>
   gl_FragColor=vec4(colour,1.);
 }`;
export function pasture(p){
 const g=new T.InstancedBufferGeometry(),v=[];
 for(let i of [0,.294,.645,.859]){
    v.push(-1,0,i,1,0,i,.063,1,i);
 }
 v.push(-1.4,.827,1.859,1.4,.827,1.859,.13,1.011,1.859);
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));
 const patchInfo={value:new T.Vector4(256,.227,0,0)},lawn={value:null},bed={value:new T.Vector4()};
 let garden,meadow,orchard;
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...p.io,lawn,patchInfo,bed},vertexShader:vertex,fragmentShader:frag});
 const o=new T.Mesh(g,m);o.frustumCulled=false;o.name='Meadow and garden · bentgrass';p.scene.add(o);
 const tufts=tuftGeometry();
 const near=new T.Mesh(tufts,new T.ShaderMaterial({defines:{FOOTPATH:1},side:T.DoubleSide,uniforms:m.uniforms,vertexShader:vertex,fragmentShader:frag}));
 near.frustumCulled=false;near.name='Mirror lake · oxeyes';p.scene.add(near);
 p.ticks.push((q,t,quality)=>{
    const {x,z,y}=p.camera.position;
    const willow=x>17&&x<277&&z>61&&z<264;
    const sunny=x< -857&&x> -1182&&z> -390&&z< 11;
    o.visible=y<36.8&&(willow||sunny||x< -57&&x> -962&&z<169&&z> -901&&x<banks(z)[0]+23.9);
    near.visible=o.visible&&!willow&&!sunny&&x< -205&&x> -749&&z> -462&&z<20&&y<12;
    if(!o.visible)return;
    const k=near.visible?(quality>1?61:quality?53:41):0;
    patchInfo.value.z=k;patchInfo.value.w=min(1,(12-y)*.29);tufts.instanceCount=k*k;
    if(willow){
       lawn.value=garden??=willowGrass(p);
       bed.value.set(east.x,east.z,1/east.n,.523)
    }else if(sunny){
       lawn.value=orchard??=soil(p,-1234,-437,512);
       bed.value.set(-1234,-437,1/512,.876)
    }else{
       lawn.value=meadow??=soil(p);
       bed.value.set(X,Z,1/dim,1)
    }
    const n=quality>1?357:quality?313:237;
    patchInfo.value.x=n;g.instanceCount=n*n
 })
}
