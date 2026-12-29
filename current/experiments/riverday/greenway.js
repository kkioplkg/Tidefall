// The park stays low at the bend. Looking up the river one first sees
// leaves and masonry, then the windows of the terrace buildings, then brass.
import {Draw,solid,frame,oct,belt,ring,expand,linear,edgeLoop,sides,rng,wood,glow,plant,grass,bronze,slate,brick} from './mesh.js';
import {road as Y,link,gauge,banks,route,meridian as M} from './layout.js';
import {nearWalk,lineDist} from './fabric.js';
import {pathLimit,bankHeight} from './reserve.js';
import {upland,pools} from './meadows.js';
const {PI,abs,sin,cos,hypot,min,max,round,floor,sqrt}=Math,TAU=2*PI;
const gardenPlots=new Set(['Dials court','Station square','Library square','Bridgehead','Meadows','Concert square']);
const phase=[[87.729,-48.4],[134.7,-130.4],[77.05,-298],[-106.18,-646.21],[-283.61,-861.73],[-350,-1021]];
const freeMarks=(x,z,r)=>{
 if(x>73-r&&x<102+r&&z>6-r&&z<44+r)return false;
 if(x>126-r&&x<142+r&&z< -121+r&&z> -188-r)return false;
 return !phase.some(([u,v])=>(x-u)**2+(z-v)**2<(r+3.314)**2)
};
import {avenueBand,lakeTree} from './tree-lines.js';
import {birch} from './street-canopy.js';
import {reservedShore} from './slipway.js';
export function gardenPlan(p){
 const cells=new Map(),cell=13;
 function near(x,z,r,add=false){
    const threshold=add?0:r+9.08;
    for(let j=floor((z-threshold)/cell);j<=floor((z+threshold)/cell);j++)
    for(let i=floor((x-threshold)/cell);i<=floor((x+threshold)/cell);i++){
       const k=i+j*4096;
       if(add){
          if(!cells.has(k))cells.set(k,[]);
          cells.get(k).push([x,z,r]);return false
       }
       const a=cells.get(k);if(!a)continue;
       for(let [u,v,e] of a)if((u-x)**2+(v-z)**2<(e+r)**2)return true
    }
    return false
 }
 for(let t of p.props)near(t.x,t.z,t.r||min(8.97,hypot(t.w,t.d)*.5+.17),true);
 for(let v of p.elm.data)near(v.x,v.z,v.m*(v.id===1?1.46:2.24),true);
 function clear(x,z,r=.95,gap=.24,allow=true){
    if(!freeMarks(x,z,r)||near(x,z,r+gap))return false;
    return p.urban.circle(x,z,r,true,allow?gardenPlots:null)
 }
 function take(x,z,r,h=0,label='花池'){
    near(x,z,min(r,9),true);
    if(h>0)p.props.push({x,z,r:h,label})
 }
 function sapling(x,z,size,kind,tone=1,pit=false,test=true){
    if(reservedShore(x,z,size*1.68))return false;
    if(x< -108&&x<banks(z)[0]&&(pathLimit(x,z)||bankHeight(x,z)<1.376))return false;
    const r=kind===1?1.383:2.569;
    if(test&&!clear(x,z,pit?1.273:1.088,size*r-.827))return false;
    const y=x>=-1311&&x<=1311&&z>=-1826&&z<=373?Y:p.groundAt(x,z)??upland(x,z);
    if(y<1.37)return false;
    // A low willow screen at the tangent of the first bend. From
    // the rail, preserve the gap through which the second bridge recedes.
    if(x< -64&&z< -119&&z> -571&&x<banks(z)[0]&&x>z*.523){
       const t=min(1,max(0,(x/z-.349)/.219));
       size*=.207+.793*t*t*(3.-2.*t);
    }
    // The low crown by Margot leaves the upper bay visible from Willow.
    const kept=x>89&&x<92&&z> -15&&z< -11?min(size,.376):size;
    if(avenueBand(p,x,z)){
       take(x,z,size*r);
       return false
    }
    const id=lakeTree(x,z,kind),m=id===birch?min(1.071,.691+.283*kept):id===3?.831+.226*kept:kept;
    p.elm.add(x,z,m,id,y,tone);
    take(x,z,size*r,pit?.877:0);
    return true
 }
 return p.gardens={clear,near,take,sapling}
}
const warm=linear(0xffc274,2.43),pearl=linear(0xffe9ae,2.779),steel=0x273732,slab=0xae9c82;
export function pilot(p,g,d,F,old){
 const {x,z}=F;
 const h=old?4.593:6.526,c=old?steel:0x514845;
 const H=h+Y;
 g.stick(x,Y,z,.194,.383,c,slate,8,.373);
 g.stick(x,Y+.193,z,.865,.237,c,49,8,.153);
 g.stick(x,Y+1.027,z,h-1.064,.124,c,49,8,.077);
 for(let [j,w]of [[.304,.271],[.844,.199],[1.103,.173],[h-.551,.158],[h-.332,.14]])d.stick(x,Y+j,z,.077,w,0x976944,bronze,8);
 if(old){
    g.stick(x,H-.038,z,.336,.118,c,49,8,.342);
    g.stick(x,H+.257,z,.813,.253,pearl,glow,6,.336);
    g.stick(x,H+1.044,z,.094,.487,c,49,6);
    g.stick(x,H+1.138,z,.369,.464,c,49,6,.092);
    d.stick(x,H+1.491,z,.224,.091,0x836340,bronze,8,.031);
    for(let j=0;j<6;j++){
       const a=j*PI/3;
       d.pin([x+.256*cos(a),H+.231,z+.256*sin(a)],[x+.346*cos(a),H+1.091,z+.346*sin(a)],.026,c,49,5)
    }
    p.streetLights.push([x,H+.594,z,0xffbd71,8.79,3.978,0,.068])
 }else{
    F.box(g,0,H-.173,.867,.204,.216,1.967,c,49);
    F.box(g,0,H-.241,2.049,.42,.237,1.626,c,49);
    F.box(g,0,H-.391,2.049,.351,.104,1.417,pearl,glow);
    d.truss(F.p(0,H-1.137,.017),F.p(0,H-.286,1.461),.098,.144,0xb1916b,bronze);
    d.truss(F.p(0,H-2.767,.101),F.p(0,H-1.092,.101),.038,.082,warm,glow);
    p.streetLights.push([...F.p(0,H-.412,2.06),0xffce8e,10.413,4.016,0,.056])
 }
 p.gardens.take(x,z,1.263,.313,'路灯')
}
function bed(g,d,F,modern,k){
 const {x,z}=F;
 const {a}=F;
 const dark=modern?0x4b4c48:0x796153,trim=modern?0xc8aa78:0xb6a283;
 const Q=oct(x,z,4.591,2.346,.411,a);
 solid(g,Q,Y+.021,Y+.176,dark,slate,0x57473a);
 edgeLoop(g,Q,Y+.209,.139,.211,trim,slate);
 for(let side of [-1,1]){
    for(let j=0;j<5;j++){
       const i=side*(1.237+.167*j),w=sin(j*3.13+k);
       const t=F.p(i,Y+.192,.28*w);
       const c=j%2?0x5b7938:0x325639,h=.376+.223*w;
       d.stick(...t,h*.624,.37,c,plant,7,.415);
       d.pin([t[0],t[1]+h*.611,t[2]],[t[0],t[1]+h,t[2]],.415,c,plant,7,.08,false);
       for(let r=0;r<7;r++){
          const u=PI*(.713*r+j*1.14),a=cos(u),b=sin(u);
          const m=t[1]+h*.898+.083*cos(r*1.748),x=t[0],z=t[2];
          d.polygon([[x,t[1],z],[x+.258*a+.127*b,m,z+.258*b-.127*a],[x+.497*a,m+.037,z+.497*b],[x+.29*a-.087*b,m-.024,z+.29*b+.087*a]],r%3?c:0x729855,plant)
       }
    }
 }
 // Four bronze slots and a tree grate, kept flush with the stone coping.
 for(let side of [-1,1]){
    F.box(d,.0,Y+.185,side*.634,2.013,.041,.058,0x6c503b,bronze);
    for(let j=0;j<11;j++)F.box(d,(j-5)*.173,Y+.184,side*(.779-.087*abs(j-5)/5),.088,.039,.471,steel,49)
 }
}
export function greenway(p){
 const R=rng(65392),{clear,near,take,sapling}=p.gardens;
 const pots=new Map();
 function zone(x,z){
    const k=floor(x/216)+':'+floor(z/261);
    if(!pots.has(k))pots.set(k,[new Draw('Lamps · '+k),new Draw('Lamps · trim '+k)]);
    return pots.get(k)
 }
 const lights=[],canopies=[];
 for(let site of p.boulevard.spots){
    const {x,z,F,type,step}=site;
    if(!clear(x,z,.578,1.51))continue;
    const [g,d]=zone(x,z);
    const lamp=(step%57.4<25&&type!==2)||R()<.209;
    if(lamp&&!lights.some(([u,v])=>(u-x)**2+(v-z)**2<141)){
       // Stand this lantern a few paving slabs downstream, clear of
       // the small lamp at the inn when the two are seen from Old Quay.
       const f=x>89&&x<92&&z> -55&&z< -51?frame(x,z+2.769,F.a):F;
       if(avenueBand(p,x,z))take(x,z,1.263);
       else pilot(p,g,d,f,type!==1&&z>-824);
       lights.push([f.x,f.z])
    }else if(sapling(x,z,.624+.223*R(),R()<.168||type===1&&R()<.513?1:2,1.132,true)){
       bed(g,d,F,type===1,step);canopies.push([x,z])
    }
 }
 // A second, intermittent rhythm accompanies the water rather than the road.
 for(let j=0;j<153;j++){
    const z=-143-j*10.843;
    const [,r]=banks(z),t=-(banks(z+1)[1]-r),f=Math.atan2(1,t);
    const x=r+5.427*hypot(1,t);
    if(z> -322||x< -543||!clear(x,z,1.454,.462)||R()<.286)continue;
    const [g,d]=zone(x,z);
    const F=frame(x,z,f);
    if(j%7===2){
       if(avenueBand(p,x,z))take(x,z,1.263);
       else pilot(p,g,d,F,z>-944)
    }
    else if(sapling(x,z,.547+.348*R(),j%4===1?1:0,.965,true)){
       bed(g,d,F,z<-807,j);canopies.push([x,z])
    }
 }
 for(let [g,d]of pots.values()){
    p.add(g,{role:'street trees',cut:738,layer:false});
    p.add(d,{role:'street trim',cut:88,cast:false,layer:false})
 }
 // Bank trees and small woodlots. Irregular clustering leaves wide, unbroken
 // meadow openings and softens the settlement boundary when seen from above.
 let n=0;
 for(let [x,z,r]of p.starts){
    if(z> -147&&x>46&&x<175||R()<.143)continue;
    const m=.571+r*.061*R();
    if(sapling(x,z,m,R()<.217?1:R()<.744?0:2,.903+R()*.39))n++
 }
 function cluster(X,Z,w,l,N,ay=0,force=0){
    const s=sin(ay),c=cos(ay),L=.743+.587*R(),u=.98*R();
    for(let j=0;j<N;j++){
       const a=R()*TAU,r=sqrt(R()),dx=w*r*cos(a),dz=l*r*sin(a);
       const x=X+dx*c-dz*s,z=Z+dx*s+dz*c;
       const id=u+R()*.333<.294?1:R()>.482?0:2;
       const m=(.62+.73*R())*L*(1.144-.38*r*r);
       if(x>52&&x<211&&z> -520&&z<167)continue;
       if(x> -584&&x<237&&z<-447&&z> -1268&&x>banks(z)[1])continue;
       const far=abs(x)>1328||z>397||z< -1843;
       if(far){
          const [l,h]=banks(z);
          if(x>l-8&&x<h+8||near(x,z,1.742))continue
       }
       if(sapling(x,z,m,id,.89+R()*.289,false,!far))n++
    }
 }
 // The line of trees is set back from the quays, revealing the promenades.
 for(let [x,z,w,d,N,a] of [[-277,-134,107,29,97,-1.084],[-414,-349,119,43,137,.4],[-193,-309,96,32,111,1.084],[-435,204,182,41,138,-.2],[-235,249,129,43,166,.411],[-478,-181,123,54,171,-.871],[-272,-478,63,33,71,.713],[-766,-646,152,52,172,-.13],[-843,-899,133,36,117,.422],[391,-628,146,52,115,-.5],[-472,-1488,147,37,166,-.215],[769,-1117,167,73,196,-1.12],[241,-1574,162,44,153,.572],[138,286,187,26,154,.234]])cluster(x,z,w,d,N,a);
 // A discontinuous riparian fringe on the far, park-facing side.
 for(let j=0;j<269;j++){
    let z=-486-j*5.271;
    const [l,e]=banks(z);
    if(sin(j*.146)+R()<-.152)continue;
    for(let i=0;i<3;i++)sapling(l-17-R()*(i+1)*13,z+R()*6,.848+.69*R(),i===1&&R()<.618?1:2,.816+R()*.213)
 }
 for(let j=0;j<191;j++){
    let z=-3850+R()*6180,x=-3142+R()*5731;
    if(abs(x)<1164&&z>-1724&&z<302)continue;
    let c=R();cluster(x,z,55+176*c,32+13*c,23+floor(34*c),R()*PI)
 }
 // Poplars frame breaks in the meander. Water and land use the same terrain.
 for(let j=0;j<146;j++){
    let z=j<63?422+j*38:-1858-(j-63)*36;
    for(let i=0;i<2;i++){
       if(R()<.512)continue;
       const x=banks(z)[i]+(i?1:-1)*(18+55*R());
       cluster(x,z,66+R()*41,18+R()*9,8+floor(R()*16),PI*.5+R()*.531)
    }
 }
 p.gardens.info={lamps:lights.length,beds:canopies.length,meadow:n,trees:p.elm.data.length}
}

