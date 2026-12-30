// An east-bank excursion. Follow the existing gridded street from the
// tower, pass the last school gate and take the unkerbed bend north.
import {collector} from './seam-neighbours.js';
import {gardens} from './seam-allotments.js';
import {platform} from './seam-station.js';
import {townLane} from './seam-road.js';
import {schoolStreet} from './seam-school.js';
import {lawns} from './seam-lawn.js';
import {frame,Draw,grass} from './mesh.js';
import {thread,strip} from './boulevard.js';
import {seamY,lots,lanePoints,laneFrame,kitchen,northAt,hall} from './seam-plan.js';
import {building,part} from './streetkit.js';
import {streetLamp} from './belongings.js';
import {road} from './layout.js';
import {cottage} from './garden-house.js';
import {backyard,plotEdge} from './seam-gardens.js';
import {jamHouse,insideEight} from './seam-kitchen.js';

function roadbed(p){
 const path=thread(lanePoints,false),g=new Draw('North Seam · cinder lane');
 // Faint wheel tracks and grass-filled runoff gently break down the edges.
 strip(g,path,-1.974,1.974,road+.053,0x9d9079,62);
 for(let s of [-1,1]){
    strip(g,path,s*1.928,s*2.063,road+.062,0x9c926e,62);
    strip(g,path,s*.63,s*1.49,road+.059,0xa0957d,62);
    strip(g,path,s*2.06,s*3.382,road+.038,0x768a49,grass,6);
    strip(g,path,s*2.214,s*2.527,road+.043,0x617740,grass,6);
    for(let i=0;i<7;i++){
       const {F,d,front}=lots[2*i+(s===1?1:0)];
       F.box(g,0,road+.042,d/2+front+1.397,1.821,.035,1.662,0xafa184,4)
    }
 }
 const set=building(p,frame(0,0),'lane','old',seamY);
 for(let i=0;i<7;i++){
    const f=laneFrame(20.923+i*19.817);
    streetLamp(part(set,...f.at(0,i%2?4.231:-4.231),f.a),3.343,0x404945)
 }
 set.finish(891);
 p.add(g,{role:'north-lane',cast:false,layer:false});
 p.seam.path=path
}
function homes(p){
 for(let j=0;j<7;j++){
    const set=building(p,frame(0,0),'seam-'+j,'old',seamY);
    for(let lot of lots.slice(j*2,j*2+2)){
       const base={...set,F:lot.F},q=part(base),open=lot===kitchen;
       const {c}=cottage(q,{...lot,open});
       plotEdge(base,lot,c);
       backyard(q,lot);
       if(lot.num==='07')collector(q.sub(0,lot.d/2));
       if(open)jamHouse(q,lot)
    }
    set.finish(1230)
 }
}
function surface(x,z){
 const area=northAt(x,z);
 if(!area)return null;
 if(area==='halt'&&Math.abs(x-hall[0])<20&&Math.abs(z-hall[1])<3.36)return ['halt',seamY+.034];
 if(area==='northseam'&&insideEight(x,z))return ['jam',seamY+.069];
 return [area,seamY]
}
export function northSeam(p){
 p.seam={lots,surface};
 roadbed(p);p.seam.lawn=lawns(p);schoolStreet(p);homes(p);townLane(p);platform(p);gardens(p)
}
