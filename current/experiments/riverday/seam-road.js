import {Draw,frame,street,slate,bronze,wood} from './mesh.js';
import {road} from './layout.js';
import {building,part,ink,brass} from './streetkit.js';
import {thread,strip} from './boulevard.js';
import {streetLamp} from './belongings.js';
import {seamY,schoolWay,schoolPath,cutThrough,kitchen,nursery} from './seam-plan.js';
const {PI}=Math;

function arrow(q,title,second){
 const f=q.sub(0,0,-.166);
 f.post(0,-.037,0,2.796,.048,ink,49);
 f.post(0,2.686,0,.137,.089,brass,bronze,7,.043);
 f.stop(0,0,.171,.171,'指路牌');
 for(let i=0;i<2;i++){
    const sign=f.sub(0,0,i*PI);
    for(let [j,text] of [title,second].entries()){
       const y=2.422-j*.428;
       sign.trim(0,y,.053,1.947,.391,.057,0x2d5550,wood);
       const s=(i===0?1:-1)*(j===1?-1:1);
       sign.type(-.117*s,y-.083,.088,text,.151,1.412,{color:0xf3e4bf,font:'narrow'});
       for(let k of [-1,1])sign.line([.874*s,y,.107],[.734*s,y-.086*k,.107],.013,0xffda9e,bronze)
    }
 }
}
export function townLane(p){
 const g=new Draw('Old school road · between the gardens');
 const path=thread(cutThrough);
 strip(g,path,-2.272,2.272,road+.107,0xb3a394,street);
 for(let s of [-1,1]){
    strip(g,path,s*2.261,s*2.482,road+.118,0x877d71,slate);
    strip(g,path,s*1.921,s*1.982,road+.113,0xd6c5a4,4);
 }
 const set=building(p,frame(0,0),'school-road','old',seamY);
 for(let j=0;j<6;j++){
    const s=12+j*22.834,f=path.at(s);
    streetLamp(part(set,...f.at(0,j%2?-2.128:2.128),f.a),3.689)
 }
 for(let j=0;j<schoolWay.length-1;j++){
    const a=schoolWay[j],b=schoolWay[j+1];
    // Keep the corners of the old parcels; use short, nearly flush
    // aprons instead of widening this narrow residential alignment.
    g.beam(a,b,road+.074,.024,6.491,0x918477,street);
    const l=thread([a,b],false);
    for(let s of [-1,1]){
       strip(g,l,2.77*s,2.856*s,road+.097,0xcdbca6,4);
       strip(g,l,s*3.261,s*3.684,road+.076,0x79776e,slate)
    }
 }
 const branch=thread(nursery);
 strip(g,branch,-2.023,2.023,road+.046,0x988869,62);
 for(let s of [-1,1])strip(g,branch,s*.614,s*1.298,road+.057,0xaf9976,62);
 p.seam.lawn.path(branch.pts,4.21);
 p.seam.branch=branch;
 p.seam.shortcut=path;
 arrow(part(set,-214.983,-1833.057,1.372),'GARDEN LANE','SCHOOL');
 const walk=kitchen.F;
 p.seam.paths=[
    path.pts,schoolWay,schoolPath,p.seam.path.pts,branch.pts,
    [[-221,-1832.93],[-317.52,-1832.93]],
    [[-257.418,-1832.93],[-257.194,-1752.681]],
    [[-179.34,-2030],[-197.58,-2036.923],[-215.6,-2037.764]],
    [walk.at(0,15.326),walk.at(0,10.235),walk.at(0,6.235),walk.at(0,-.33),
       walk.at(1.314,-.586),walk.at(1.314,-7.691)]
 ];
 p.add(g,{role:'north-road',cast:false,layer:false});
 set.finish(526)
}
