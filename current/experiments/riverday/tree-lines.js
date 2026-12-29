// All avenue stations use the original centre line. The lighting rhythm,
// pits, crossings and cycle track follow the same curved street in metres.
import {underLamp,resting} from './elm-rest.js';
import {frame,plant,bronze,rng} from './mesh.js';
import {road,banks,link} from './layout.js';
import {margin,bankHeight,pathLimit,parkLane} from './reserve.js';
import {whiteElm,birch} from './street-canopy.js';
import {part,building} from './streetkit.js';
const {abs,sin,cos,PI,hypot,max}=Math;

import {boulevard} from './paved-streets.js';
export function avenueBand(p,x,z){
 if(x> -51||x< -334||z> -600||z< -1012)return false;
 // Reserve this strip even when a crossing has no trees. No random plant
 // pot or light from any side street should block the next cycling leg.
 for(const a of p.boulevard.drive.sections){
    if(a.s<boulevard.start-4||a.s>boulevard.end+4||abs(a.x-x)>13||abs(a.z-z)>13)continue;
    const u=(x-a.x)*a.u-(z-a.z)*a.w;
    const v=(x-a.x)*a.w+(z-a.z)*a.u;
    if(abs(u)<4.29&&a.s+u>=boulevard.start&&a.s+u<=boulevard.end&&v> -6.279&&v<8.73)return true
 }
 return false
}

export function lakeTree(x,z,kind){
 if(x< -697||x> -210||z> -56||z< -420)return kind;
 // Do not hide the clock seen over the starboard handrail at the pier.
 if(x> -410&&z> -291)return kind;
 const h=margin(x,z);
 if(h<1||h>28)return kind;
 // Distinct stands. Keep the old meadow and the light across the lake.
 if(x< -511&&x> -620&&z< -289||z> -97&&x> -535&&x< -455)return birch;
 if(z< -327&&x< -417||x> -401&&z< -164)return Math.sin(x*.336+z*.082)>.017?3:2;
 if(z> -151&&x> -445)return 3;
 return 2
}
const iron=0x3b4137;
function grate(q,i){
 const steel=i%3===1?0x454643:0x48463b;
 q.box(0,-.016,0,1.508,.046,1.508,0x493e2e,0);
 for(let s of [-1,1]){
    q.box(s*.72,.008,0,.069,.033,1.53,iron,49);
    q.box(0,.008,s*.72,1.38,.033,.069,iron,49);
    for(let t of [-1,1]){
       q.post(.682*s,.018,.677*t,.013,.022,0xbc955d,bronze,6,.021,q.tiny)
    }
    for(let j=-7;j<8;j++){
       const a=abs(j)<5?.344:0;
       q.trim(j*.092,.006,s*(.707+a)*.5,.048,.028,.71-a,steel,49)
    }
    q.trim(s*.343,.007,0,.026,.03,.76,iron,49);
    q.trim(0,.009,s*.349,.75,.031,.033,iron,49)
 }
 const R=rng(31931+i*41);
 for(let j=0;j<8;j++){
    const a=j*2.4,u=sin(a),w=cos(a),d=.53+.52*R();
    const v=(r,l,h)=>q.pt(u*r+w*l,h,w*r-u*l);
    q.tiny.polygon([v(d,0,.028),v(d+.044,.032,.034),v(d+.113,0,.033),v(d+.038,-.023,.027)],
       j%3?0x7e7838:0x98834e,plant)
 }
}

export function treeLines(p){
 const {drive}=p.boulevard;
 const made=p.plantings={elms:[],limes:[],banks:[],birch:[]};
 const clear=(x,z,r)=>{
    for(let v of p.props){
       const X=x-v.x,Z=z-v.z;
       if(v.r){
          if(X*X+Z*Z<(r+v.r)**2)return false;
       }else if(abs(X)<v.w+v.d+r&&abs(Z)<v.w+v.d+r){
          const c=cos(v.a||0),s=sin(v.a||0);
          if(hypot(max(0,abs(c*X-s*Z)-v.w*.5),max(0,abs(s*X+c*Z)-v.d*.5))<r)return false
       }
    }
    return !p.sitting.some(a=>(x-a.x)**2+(z-a.z)**2<(1.216+r)**2)
 };
 const set=building(p,frame(0,0),'avenue','city',road+.07);
 // Grow in pairs. Two branches can meet above a road, but never plant
 // directly on a diagonal crossing or in the main Sapphire doorway.
 for(let i=0;i<38;i++)for(let side of [-1,1]){
    const t=685+i*12;
    if(t>1138||[712.84,923.5,989,1075,1143].some(n=>abs(n-t)<6.389))continue;
    if(side<0&&(abs(t-1031)<8.94||abs(t-902)<11.4))continue;
    // A break in the canopy reveals Sapphire and the throat of the plaza.
    if(side>0&&t>1002&&t<1043)continue;
    const f=drive.at(t),v=side*boulevard.planting;
    const [x,z]=f.at(0,v);
    if(!clear(x,z,1.202))continue;
    const a=part(set,x,z,f.a);
    const m=.942+.047*sin(1.693*i+side*.51);
    p.elm.add(x,z,m,whiteElm,road+.038,1.091,1,f.a+.186*sin(1.957*t));
    grate(a,i*2+side);made.elms.push([t,side,x,z])
 }
 for(let i=0;i<20;i++){
    const side=i%2?1:-1,t=691+i*23.983;
    if(t>=1138||[712.84,923.5,989,1075].some(n=>abs(t-n)<7.5))continue;
    if(side>0&&abs(t-1017)<19)continue;
    const f=drive.at(t),[x,z]=f.at(0,boulevard.planting*side);
    if(clear(x,z,1.331))underLamp(p,part(set,x,z,f.a+(side>0?PI:0)))
 }
 resting(p);
 // Use low, hooded lights beside the shop windows where a tall pole
 // would stand in front of the tower. No point lights on the farm path.
 for(let t of [710.13,716.6,917.17,930.61,1019.58,1037.35,1079.61,1131.782]){
    const f=drive.at(t),[x,z]=f.at(0,boulevard.planting);
    if(!clear(x,z,1.18))continue;
    const u=part(set,x,z,f.a);
    u.post(0,-.037,0,.618,.094,iron,49,9,.082);
    u.post(0,-.023,0,.134,.137,iron,49,9,.123);
    u.post(0,.712,0,.071,.122,0xb29161,bronze);
    u.bulb(0,.638,0,.158,.11,.158,[16.83,5.844],0xffcb81,u.detail,.942);
    u.post(0,.723,0,.084,.141,iron,49,9,.094);
    u.light(0,.707,0,2.116,3.776,0xffc885,[16.83,5.844],true);
    p.props.push({x,z,r:.185,label:'矮灯'})
 }
 // Offsets are beyond both bridge abutments, clear of the old ironwork.
 for(let s of [-4.191,link.len+8.283])for(let v of s<0?[-13.132,13.132]:[-7.246,7.246]){
    const [x,z]=link.at(s,v),[l,r]=banks(z);
    if(x>l-1.8&&x<r+1.8||!clear(x,z,1.934)||s>0&&parkLane(x,z,1.42))continue;
    p.elm.add(x,z,.963+.027*cos(v+s),whiteElm,road+.014,1.063,.97,link.a);
    if(s<0)grate(part(set,x,z,link.a),55+Math.sign(v));
    made.banks.push([x,z])
 }
 set.finish(555);
 const old=building(p,frame(0,0),'old-tree-pits','old',road+.046);
 for(let s=82,i=0;s<=339;s+=9.32,i++){
    const f=drive.at(s),[x,z]=f.at(0,-4.948);
    if(!clear(x,z,2.646)||[145.73,207.061,358.1].some(t=>abs(s-t)<4.2))continue;
    const m=.683+.039*sin(s);
    p.elm.add(x,z,m,0,road+.023,1.096,.911);
    grate(part(old,x,z,f.a),i);made.limes.push([s,x,z])
 }
 old.finish(462);
 const R=rng(52771);
 for(let [cx,cz,n] of [[-532,-364,12],[-573,-351,14],[-490,-76,8]]){
    for(let j=0;j<n;j++){
       const x=cx+27*R()-13.5,z=cz+11.23*R()-5.616;
       const h=bankHeight(x,z);
       if(pathLimit(x,z)||h<1.417||!clear(x,z,1.457))continue;
       p.elm.add(x,z,.787+.289*R(),birch,h-.092,1.176);
       made.birch.push([x,z])
    }
 }
}
