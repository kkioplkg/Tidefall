// School Street. One pair on foot, a rider, and two short games behind
// the school. These use the existing walk, shed and chalk markings.
import {Draw,chord,frame,wood,bronze,cloth} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {road} from './layout.js';
import {thread} from './boulevard.js';
import {part,brass,ink,paper} from './streetkit.js';
import {seamY,schoolWay,court} from './seam-plan.js';
import {pushBike} from './town-bike.js';
import {carry,crossing,openUmbrella} from './street-acts.js';
import {promenadePosition} from './visitors.js';
import {reachArm} from './reach-arm.js';
import {putAway} from './life-clock.js';
import {schoolGames} from './school-play.js';

const {PI,sin,cos}=Math;
const rust=0xb54126,gold=0xe9a536,navy=0x244866,teal=0x277360;
const strap=0x533e33,cream=0xf1e4bf,walkHeight=road+.087;
export const schoolHours=c=>c.m>=490&&c.m<510||c.m>=930&&c.m<990;

function satchel(q,c,trim,worn=false){
 // Front flap, webbing straps, bottle and sewn-on reflector.
 q.trim(0,.002,0,.282,.298,.139,c,cloth);
 q.trim(0,-.054,.073,.244,.138,.058,trim,cloth);
 q.trim(0,-.041,.102,.178,.017,.007,paper,cloth);
 q.trim(0,.102,.043,.29,.098,.092,c,cloth,-.032);
 q.trim(0,.059,.084,.277,.016,.014,trim,cloth);
 q.post(.157,-.126,-.014,.162,.034,navy,49,8);
 q.post(.157,.034,-.014,.029,.029,gold,49,8);
 for(let s of [-1,1]){
    const x=s*.081;
    q.bit(x,.069,.094,.025,.108,.017,strap,wood);
    q.bit(x,.029,.107,.032,.028,.014,brass,bronze);
    q.line([x,.127,0],[s*.044,.207,0],.009,strap,cloth);
    if(!worn)continue;
    q.line([x,.121,-.047],[s*.096,.189,-.158],.024,c,cloth);
    q.line([s*.096,.189,-.158],[s*.097,.146,-.25],.021,c,cloth);
    q.line([s*.097,.146,-.25],[s*.103,-.057,-.242],.02,c,cloth);
    q.line([s*.103,-.057,-.242],[s*.128,-.099,-.047],.018,trim,cloth)
 }
 q.line([-.044,.207,0],[.044,.207,0],.01,strap,cloth)
}
function jacket(q,c){
 // The sweatshirt hangs by its loop. The hem curls away from the mesh.
 const seam=(x,y)=>[x,y,.098+.024*sin(41*x+y*2.77)-.085*y];
 ellipsoid(q.detail,...q.pt(0,-.069,.079),.126,.102,c,cloth,13,9);
 ellipsoid(q.detail,...q.pt(0,-.031,.114),.106,.073,navy,cloth,12,8);
 const pt=(x,y)=>q.pt(...seam(x,y));
 for(let i=0;i<17;i++){
    const a=-.5+i/17,b=a+1/17;
    const corner=(s,t)=>pt(s*(.396-.038*t),-.58*t-.148*s*s);
    for(let j=0;j<5;j++){
       const u=j/5,v=(j+1)/5;
       q.detail.polygon([corner(a,u),corner(a,v),corner(b,v),corner(b,u)],j===4?navy:c,cloth)
    }
 }
 q.line(seam(0,.001),seam(0,-.552),.009,brass,bronze);
 q.line([-.042,0,.096],[0,.074,.026],.014,c,cloth);
 q.line([.042,0,.096],[0,.074,.026],.014,c,cloth);
 for(let s of [-1,1]){
    const elbow=[.259*s,-.261,.124],cuff=[.26*s,-.476,.168];
    ellipsoid(q.detail,...q.pt(...elbow),.074,.076,c,cloth,10,6);
    ellipsoid(q.detail,...q.pt(s*.141,-.089,.097),.086,.092,c,cloth,10,7);
    q.line([.108*s,-.058,.081],elbow,.094,c,cloth,10,.073);
    q.line(elbow,cuff,.073,c,cloth,10,.056);
    q.line(cuff,[.253*s,-.543,.181],.056,navy,cloth,10,.05);
    q.line([.103*s,-.091,.098],[.171*s,-.112,.137],.022,paper,cloth);
    q.line([.05*s,-.076,.111],[.084*s,-.077,.172],.023,cream,cloth);
    q.line([.167*s,-.083,.177],[.258*s,-.237,.196],.012,cream,cloth)
 }
}
function leftBehind(p,F){
 const g=new Draw('Elm · after practice');
 const q=part({F,p,Y:seamY,shell:g,detail:g,tiny:g});
 for(let s of [-1,1]){
    const fence=q.sub(0,16.4*s,s>0?PI:0);
    for(let i=0;i<3;i++){
       const x=i===2?5.512:-5.497+i*.767;
       const hook=fence.sub(s*x,0,0,1.736);
       hook.line([0,.117,.025],[0,-.059,.09],.012,ink,49);
       hook.line([0,-.059,.09],[0,.021,.107],.012,brass,bronze);
       if(i===0)jacket(hook.sub(0,.019,0,-.099),s>0?teal:rust);
       else satchel(hook.sub(0,.131,-.062*s,-.226),i===1?gold:teal,navy)
    }
 }
 p.add(g,{cut:48,cast:false,layer:false,role:'school belongings'})
}
function bag(p,root,c,trim){
 const ribs=root.getObjectByName(root.name+'_Ribs');
 const pack=carry(p,ribs,'Elm · schoolbag',q=>satchel(q,c,trim,true));
 const small=root.name==='Fina';
 pack.position.set(0,small?.158:.233,small?-.152:-.182);
 pack.scale.setScalar(small?1:1.164);pack.rotation.y=PI
}
function friends(p,F,state){
 // The first morning crossing and the afternoon return share a path.
 // The player can turn back time without desynchronising the pair.
 function pupil(name,s,person,jacket,scale,colour,offset){
    const points=[31.28,75.657].map(x=>F.at(x,-5.352+s*.719));
    const route=thread(points,false),pace=1.116,wait=3.913;
    const job={route,a:0,b:route.len,v:0,y:walkHeight,pace,wait,offset};
    const after={...job,offset:60.462+.172*s};
    crossing(p,{area:'school',name,act:'结伴走过树荫',group:'school walk',cover:true},points,{
       person,scale,jacket,offset,pace,wait,range:22,limit:64,visible:schoolHours,
       pose:t=>promenadePosition(state.home?after:job,t),
       carryItem:(p,root)=>{
          bag(p,root,colour,navy);
          return openUmbrella(p,root,1,colour)
       }
    })
 }
 pupil('Ira',-1,'child',0x4e8198,1,gold,2.184);
 pupil('Luca',1,'reader',0xbc4938,.906,teal,1.837)
}
function rider(p,F,state){
 // The bicycle clears the uprights even while the walker turns. As the
 // shower approaches, both stay just within the lip of the covered rack.
 const points=[[53.597,9.633],[53.597,8.937],[53.921,7.417],[55.773,5.588],
    [64.917,5.443],[79.533,5.402]].map(([x,z])=>F.at(x,z));
 const route=thread(points,false),pace=1.079,wait=4.27;
 const job={route,a:0,b:route.len,v:0,y:walkHeight,pace,wait,offset:2.146};
 const [x,z]=F.at(53.597,10.897);
 const covered={...promenadePosition(job,-job.offset),x,z};
 const morning={...job,offset:34.112};
 crossing(p,{area:'school',name:'Sol',act:'从车棚推车出来',group:'cycle shed',cover:true},points,{
    person:'neighbour',scale:.908,jacket:0x526e47,pace,wait,offset:job.offset,visible:schoolHours,
    range:22,limit:65,
    pose:t=>state.shelter?{...covered,look:.239*cos(t)}:promenadePosition(state.home?job:morning,t),
    carryItem:(p,root)=>{
       bag(p,root,navy,gold);
       const bike=pushBike(p,rust,false),hold=reachArm(root,root,1,root.name);
       bike.base.position.set(.484,0,-.129);
       root.add(bike.base);
       return (t,c,o)=>{
          bike.roll(o.distance);hold(.26,1.047,.208,-1.081)
       }
    }
 });
 for(let x of [52.1,55.341,58.588,61.735]){
    const [u,v]=F.at(x,12.258);
    (p.rainCaps??=[]).push({x:u,z:v,y:road+2.824,r:2.241})
 }
}
export function makeSchoolLife(p){
 if(!p.seam?.ball)return;
 const yard=frame(...court,.037),avenue=chord(schoolWay[3],schoolWay[4]);
 const state={home:false,shelter:false};
 p.ticks.push(c=>{state.home=c.m>=930;state.shelter=putAway(c)});
 const F=frame(avenue.x,avenue.z,avenue.a);
 leftBehind(p,yard);
 friends(p,F,state);rider(p,F,state);
 schoolGames(p,yard,c=>schoolHours(c)&&!putAway(c))
}
