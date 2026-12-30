// Two side landings on a separate shuttle. Neither is a street-map pin.
import {meridian as M,eye} from './layout.js';
import {aim} from './lens.js';
import {frame,glow,linear,wood} from './mesh.js';
import {word} from '../highline/garden/sign.js';
import {gardenFloor,gardenX as X,gardenZ as Z,benchX,benchZ} from './meridian-grid.js';
export {gardenFloor};
const U=M.x+4.79,V=M.z-5.332;
export const gardenStops={
 gardenChange:{x:U,z:M.z-1.96,h:M.lounge,level:'glass'},
 garden112:{x:X,z:Z+.81,h:gardenFloor,level:'garden112'}
};
const upper=aim(U+.793,M.lounge+eye,V+3.948,U+.09,M.lounge+1.786,V,64,.71);
const lower=aim(X,gardenFloor+eye,Z+1.53,0,145,1.291,68,.41);
export const gardenEntries={
 'garden-change':{id:'garden-change',name:'环景厅 · 花园换乘梯',caption:'148 层',level:'glass',pose:upper},
 garden112:{id:'garden112',name:'金塔 · 空中花园',caption:'112 层',level:'garden112',pose:lower}
};
export function gardenGate(p){
 if(p.level==='garden112'){
    // The lit call button is to the right of the sliding leaves.
    const x=p.x-X,z=p.z-Z;
    return (Math.abs(x)<1.42&&z<1.27)||Math.hypot(x-1.849,z-.286)<1.57?'garden112':null
 }
 return p.level==='glass'&&p.x>U-1.62&&p.x<U+2.14&&p.z>V&&p.z<V+4.16?'gardenChange':null
}
export function gardenLift(p,d){
 // The frame, leaves and call button stay in the 148F core's solid margin.
 const F=frame(U,V),L=M.lounge;
 const box=(x,y,z,w,h,b,c,k=49)=>F.box(d,x,L+y,z,w,h,b,c,k);
 const ink=0x1d3336,stile=0x236350,ash=0xb8a080;
 const opal=linear(0xc4ffdf,.834),paper=linear(0xffe3b1,.453);
 box(0,1.721,.153,3.94,3.442,.242,ink);
 box(0,1.442,.265,2.979,2.884,.044,0x172326);
 for(const s of [-1,1]){
    box(s*.694,1.357,.312,1.363,2.714,.074,stile,0);
    box(s*.064,1.357,.352,.029,2.676,.014,ash,48);
    box(s*1.475,1.396,.323,.068,2.792,.138,ash,48);
    box(s*1.419,1.388,.334,.016,2.738,.035,paper,glow);
    // A split frond on the two door leaves, relief inlaid flush with the seam.
    const rib=(u,y)=>F.p(s*u,L+y,.357);
    for(let j=0;j<6;j++){
       const y=1.015+j*.143,w=.17+.335*Math.sin((j+.8)*Math.PI/7);
       d.polygon([rib(.131,y),rib(w,y+.136),rib(w+.082,y+.238),rib(.214,y+.081)],j%2?0x93b5a3:0xbad3b1,49)
    }
    for(let j=0;j<3;j++)box(s*(1.604+.127*j),1.369,.284,.052,2.74,.054,0x755341,wood)
 }
 box(0,2.761,.342,2.872,.024,.068,paper,glow);
 box(0,3.404,.312,3.982,.044,.132,ash,48);
 word(d,F,0,L+2.978,.305,'112   /   GARDEN',.239,{space:13,face:paper,maxWidth:3.37});
 box(1.742,1.354,.362,.326,.64,.082,ink);
 word(d,F,1.742,L+1.502,.412,'112',.072,{space:8,face:paper});
 box(1.742,1.288,.411,.222,.216,.049,ash,48);
 box(1.742,1.288,.437,.189,.183,.023,stile);
 for(const s of [-1,1])d.truss(F.p(1.742+s*.065,L+1.315,.46),F.p(1.742,L+1.255,.46),.021,.018,opal,glow);
 for(const [id,u,x,y,z,fov] of [['lake',-benchX,-546,16,-130,51],['quay',benchX,189,4,-96,46]]){
    const v=aim(X+u,gardenFloor+1.254,Z+benchZ,x,y,z,fov,id==='lake'?.53:.39);
    p.sitting.push({...v,zone:'garden112',id:'garden112.'+id,label:id==='lake'?'坐下看镜湖':'坐下看旧港'})
 }
}
