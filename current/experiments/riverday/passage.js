import * as T from 'three';
import {irisArcade} from '../highline/garden/iris.js';
import {galleryFloor,X,Z,posts,N,S} from '../highline/garden/floor.js';
import {windowNames} from '../highline/garden/shop.js';
import {ground} from '../highline/garden/plan.js';
import {word} from '../highline/garden/sign.js';
import {irisMark,arc,disk} from '../highline/garden/mould.js';
import {Draw,frame,linear,oct,solid,slate,lime,brick,bronze,glass,glow,wood,shop,loft,street} from './mesh.js';
import {iris,road} from './layout.js';
import {place} from './row.js';
const {abs,sin,cos,min,max,hypot,PI}=Math;
const green=0x23463f,gilt=0xcf9e62,ivory=0xe7d1b0,umber=0x8a513b,ink=0x233438,corn=0xc0a885,lantern=linear(0xffd690,1.39);
const dx=iris.x-X,dz=iris.z-Z,dy=road-ground;
export const homeBook=[iris.x-9.625,iris.z+7.64];
const local=P=>({...P,x:P.x-dx,y:P.y-dy,z:P.z-dz});
const global=P=>({...P,x:P.x+dx,y:P.y+dy,z:P.z+dz});
export function passage(p){
 const root=p.group('Iris · restored arcade');
 root.position.set(dx,dy,dz);root.updateMatrixWorld();
 const steps=[],context={root,steps};
 const court=galleryFloor();
 const draw=(g,o={})=>{
    if(o.material&&!o.material.userData.logged){
       let m=o.material;
       m.vertexShader='#include <common>\n#include <logdepthbuf_pars_vertex>\n'+m.vertexShader.replace('gl_Position=projectionMatrix*eye;','gl_Position=projectionMatrix*eye;\n#include <logdepthbuf_vertex>\n');
       m.fragmentShader='#include <logdepthbuf_pars_fragment>\n'+m.fragmentShader.replace('void main(){','void main(){\n#include <logdepthbuf_fragment>\n');
       m.userData.logged=true
    }
    const obj=p.add(g,{...o,cut:o.kinetic?Infinity:(o.cut||123),role:'iris',cast:!o.kinetic,layer:false});
    return obj
 };
 const {parent,book,clockwork}=irisArcade(draw,context,{arcade:court});
 context.scene={userData:{solar:{hours:14.346}}};
 const camera={position:new T.Vector3};
 const exposed=(x,z)=>x>iris.x-17.01&&x<iris.x+8.821&&z>iris.end-.561&&z<iris.entry+.561;
 const legal=(x,z)=>{
    if(x<=iris.x-17.84||x>=iris.x+10.334||z<iris.end-1.092||z>iris.entry+1.092)return true;
    return court.allowed(x-dx,z-dz)
 };
 p.ticks.push((q,t)=>{
    const c=p.camera.position;
    root.visible=hypot(c.x-iris.x,c.z-iris.z)<142&&c.y<47;
    if(!root.visible)return;
    camera.position.copy(c).sub(root.position);
    context.scene.userData.solar.hours=q.m/60;
    for(let fn of steps)fn(t,camera)
 });
 p.iris={root,parent,book,clockwork,court,exposed,legal,
    prompt:P=>book.prompt(local(P)),
    use:(P,t,op)=>book.use(local(P),t,op),
    view:(P,c,t,oo)=>global(book.view(local(P),local(c),t,oo))
 };
 // Historic façades are part of the same block as the passage. All
 // ornamental skins face outwards, leaving the original doors unobstructed.
 let g=new Draw('Iris · tiled elevations'),d=new Draw('Iris · lettering');
 const l=iris.x-17.481,r=iris.x+9.413;
 for(let s of [-1,1]){
    const F=frame(iris.x,iris.z+s*19.1,s>0?0:PI);
    const side=s>0?-1:1;
    F.box(g,0,road+8.452,0,18.98,4.671,.429,umber,brick);
    for(let j of [-1,1]){
       F.box(g,j*6.412,road+3.594,.03,5.96,7.187,.686,0x96614b,brick);
       for(let k of [-1,1]){
          const u=j*6.521+k*2.442;
          F.box(g,u,road+5.636,.187,.426,11.29,.777,corn,lime);
          F.box(g,u,road+1.143,.227,.72,2.265,.874,corn,slate);
          F.box(d,u,road+4.019,.662,.251,1.424,.246,lantern,2)
       }
       for(let u of [2.87,7.767]){
          F.box(g,j*6.608,road+u,.399,3.366,3.167,.062,0x7a7370,shop);
          arc(g,F,j*6.608,road+u+1.34,.422,1.671,.717,.236,.189,ivory,0,13);
          for(let k of [-1,0,1])F.box(g,j*6.608+k*1.567,road+u,.478,.099,3.231,.111,gilt,bronze)
       }
    }
    F.box(g,0,road+6.714,.45,8.412,1.584,.73,green);
    for(let j of [-1,1]){
       irisMark(d,F,j*3.574,road+6.692,.872,.332,lantern,glow);
       F.box(g,0,road+6.71+j*.77,.736,8.655,.066,.269,gilt,bronze)
    }
    F.box(g,0,road+10.619,.094,19.67,.491,1.124,ivory);
    F.box(g,0,road+11.108,.183,19.61,.316,1.039,ink);
    word(d,F,0,road+6.417,.821,'I R I S',.578,{font:'narrow',space:18,depth:.028,maxWidth:5.974});
    disk(g,F,0,road+8.998,.271,1.154,1.154,.142,green,0,28);
    irisMark(g,F,0,road+8.998,.445,.821,gilt,bronze);
    F.box(g,side*13.472,road+6.206,-.544,8.122,12.383,1.122,0xae8065,loft);
    F.box(g,side*13.452,road+12.446,-.643,8.614,.361,1.632,corn,slate);
    p.streetLights.push([...F.p(0,road+4.769,1.228),0xffc777,6.531,4.266,1,.034]);
    for(let j of [-1,1])p.streetLights.push([...F.p(j*6.419,road+4.641,.993),0xffcd91,5.031,3.877,1,.031])
 }
 for(let [x,b]of [[l,-1],[r,1]]){
    const F=frame(x,iris.z,b*Math.PI/2);
    F.box(g,0,road+5.32,0,38.31,10.651,.289,0x926451,47);
    F.box(g,0,road+.489,0,38.66,.974,.618,corn,slate);
    for(let j=-2;j<=2;j++){
       const u=j*7.621;
       F.box(g,u,road+4.984,.268,6.477,.207,.721,ivory);
       for(let s of [-1,1])F.box(g,u+s*3.381,road+5.218,.106,.531,10.439,.64,corn,lime)
    }
    F.box(g,0,road+10.326,-(b<0?5.756:2.302),38.311,.524,b<0?11.993:4.76,0x535956,slate);
    F.box(g,0,road+10.713,.077,38.581,.479,.628,ivory)
 }
 for(let j=0;j<5;j++){
    const z=iris.z+(j-2)*7.64;
    let light=(x,z,y,s,pow,k=.049)=>p.streetLights.push([x,road+y,z,0xffca89,s,pow,1,k]);
    light(iris.x,z,4.68,6.146,2.234,0);
    for(let k of [-1,1]){
       light(iris.x+k*4.043,z,2.671,4.146,1.128,.037);
       light(iris.x+k*6.114,z,2.36,3.77,1.329,0)
    }
 }
 for(let j of [-1,0,1])p.streetLights.push([iris.x-12.468,road+2.496,iris.z+7.638+j*2.017,0xffbb75,3.721,1.58,1,0]);
 p.add(g,{role:'iris-street'});p.add(d,{role:'iris-name',cut:129})
}
