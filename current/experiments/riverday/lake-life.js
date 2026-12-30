// Mirror Lake, by the west rail. These are portable things, not another
// building on the bank. The lake, pier, gravel path and skyline don't move.
import {Draw,frame,cloth,wood,bronze} from './mesh.js';
import {road} from './layout.js';
import {part} from './streetkit.js';
import {bankHeight} from './reserve.js';
import {pauseAt,crossing,openUmbrella} from './street-acts.js';
import {promenadePosition} from './visitors.js';
import {putAway} from './life-clock.js';
import {lakeBirds} from './lake-birds.js';
import {picnic} from './lake-picnic.js';
import {atelier} from './lake-atelier.js';

const {sin,cos}=Math;
const oak=0x986339,brass=0xce9957,ink=0x253d38;

function camp(p,F,id,Y=bankHeight(F.x,F.z)){
 const g=new Draw(id),near=new Draw(id+' · nearby');
 const q=part({F,p,Y,shell:g,detail:g,tiny:near,tag:id});
 const root=p.group(id),solid=[],notes=[];
 const role=(name,act,rest=true)=>({area:'lake',name,act,rest,group:id,cover:id==='Lake painters'});
 function block(u,v,r,label){
    const [x,z]=F.at(u,v);
    const item={x,z,r,label,away:true};
    p.props.push(item);solid.push(item);
    (p.lakeRugs??=[]).push([x,z,r+.758])
 }
 function story(u,v,r,label,visit){
    const item=q.story(u,v,label,visit,0);
    notes.push({item,r})
 }
 function finish(active,update){
    p.add(g,{parent:root,layer:false,role:'shore outing'});
    const fine=p.add(near,{parent:root,layer:false,role:'shore detail',cast:false});
    root.visible=false;
    p.ticks.push((c,t)=>{
       const on=active(c);
       const e=p.camera.position,d=(e.x-F.x)**2+(e.y-Y)**2+(e.z-F.z)**2;
       root.visible=on&&d<102**2;
       if(fine)fine.visible=d<38**2;
       for(const thing of solid)thing.away=!on;
       for(const {item,r}of notes)item.r=on?r:0;
       if(root.visible)update?.(c,t)
    })
 }
 return {p,q,F,role,block,story,finish,root,Y,id}
}

// Scissor stools have canvas seats, crossed legs, and independent feet.
// Each foot goes down to the grass, including on the sloping picnic spot.
function stool(q,top=.419,w=.423,c=0x9e4637){
 const l=w*.435;
 for(const s of [-1,1]){
    const x=s*l;
    for(const k of [-1,1]){
       const u=x+k*.014,start=bankHeight(...q.F.at(u,k*l))-q.Y;
       q.line([u,start+.009,k*l],[u,top-.025,-k*l],.0178,oak,wood,6);
       q.post(u,start,k*l,.033,.021,ink,49,6);
       q.bit(s*w*.393,top+.004,k*w*.383,.016,.003,.031,0xeadbb3,cloth)
    }
    q.line([x-.044,top*.5,0],[x+.044,top*.5,0],.026,brass,bronze,9);
    q.line([-.52*w,top-.025,l*s],[.52*w,top-.025,l*s],.021,oak,wood,7)
 }
 q.trim(0,top-.014,0,w*.952,.025,w*.919,c,cloth)
}

// Ground the ankles when folding the standing rigs at the hip. Choose
// the thigh pitch from the actual leg lengths, leaving the shin angled.
function seated(root,top,F){
 const get=n=>root.getObjectByName(root.name+'_'+n);
 const hips=get('Pelvis'),ribs=get('Ribs'),head=get('Head');
 const seatY=top+(root.name==='Fina'?.071:.093);
 const legs=['R_','L_'].map((prefix,i)=>{
    const femur=get(prefix+'Hip'),knee=get(prefix+'Knee'),foot=get(prefix+'Foot');
    const turn=i?.118:-.091,shin=i?.178:-.094,s=sin(turn),c=cos(turn);
    const sole=-get(prefix+'Toe').position.y+(root.name==='Fina'?.018:.022);
    let hip=0,pitch=0,roll=0;
    // Re-evaluate the seat-to-ankle displacement at the foot, not at
    // the stool. That difference reaches 7 cm on the lake-side chair.
    for(let j=0;j<4;j++){
       const r=knee.position.y*sin(hip)+foot.position.y*sin(shin);
       let ground=0;
       if(F){
          const y=(a,b)=>bankHeight(...F.at(femur.position.x+s*(r+b)+c*a,c*(r+b)-s*a));
          ground=y(0,0)-bankHeight(F.x,F.z)+.007;
          pitch=-Math.atan((y(0,.12)-y(0,-.12))/.24);
          roll=Math.atan((y(.06,0)-y(-.06,0))/.12)
       }
       hip=-Math.acos((seatY-sole-ground+foot.position.y*cos(shin))/-knee.position.y)
    }
    return {femur,knee,foot,shin,hip,turn,pitch,roll}
 });
 return (t,tilt=.132)=>{
    hips.position.set(0,seatY,0);hips.rotation.set(0,0,0);
    for(const {femur,knee,foot,shin,hip,turn,pitch,roll}of legs){
       femur.rotation.set(hip,turn,0,'YXZ');
       knee.rotation.set(shin-hip,0,0);
       foot.rotation.set(pitch-shin,0,roll)
    }
    ribs.rotation.x=tilt+.014*sin(t*1.391);
    hips.updateWorldMatrix(true,true);
    return head
 }
}

function walkers(p){
 const path=p.trails[1];
 const a=258,b=309;
 const line=[path.at(a),path.at(b)].map(f=>[f.x,f.z]);
 function along(name,person,v,offset,tint,umbrella){
    const job={route:path,a,b,v,y:road+.069,width:.034,pace:1.095,offset,wait:4.275};
    const role={area:'lake',name,act:umbrella?'沿环路散步':'听同伴讲今早的见闻',cover:umbrella,group:'Gravel path'};
    crossing(p,role,line,{...job,person,h:job.y,jacket:tint,range:14,
       visible:c=>c.m>=421&&c.m<1198&&(umbrella||!putAway(c)),
       pose:t=>promenadePosition(job,t),
       carryItem:umbrella?(p,root)=>openUmbrella(p,root,1,0xc95033):null
    })
 }
 // Two friends leave a lane on the right for the through walker. His
 // outward leg stays on its old line. He keeps right on the way back.
 along('Leonie','elder',-.906,1.508,0xa64226,true);
 along('Denis','neighbour',-.078,.994,0x355f74,false);
 p.lakeWalker=job=>{
    const west=job.a<path.len/2;
    const route=west?{...job,v:.965,width:.222}:job;
    const points=[route.a,route.b].map(s=>{const f=path.at(s);return [f.x,f.z]});
    const role={area:'lake',name:west?'Olivier':'Emrys',act:'绕湖走一段',cover:true};
    // One rig holds the same spot in clear weather and under its umbrella.
    // A pooled actor may instead be needed indoors during a downpour.
    const person=crossing(p,role,points,{
       ...route,limit:131,range:21,turn:route.width,h:route.y,lit:.179,
       visible:c=>c.m>292&&c.m<1419,pose:t=>promenadePosition(route,t),
       keepItem:true,carryItem:(p,root)=>openUmbrella(p,root,1,west?0x337775:0x945a3d,false)
    });
    person.job=route
 }
}

export function makeLakeLife(p){
 const tools={camp,stool,seated,pauseAt};
 atelier(p,tools);picnic(p,tools);
 walkers(p);lakeBirds(p)
}
