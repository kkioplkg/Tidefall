// Moving groups use the same paths and joint lengths as the other walkers.
// The carry prop and both hands live in one metre frame, independent of
// the camera, playback speed and the pitch of the paving.
import * as T from 'three';
import {Draw,frame,wood,cloth,bronze,linear} from './mesh.js';
import {road} from './layout.js';
import {footing} from './footing.js';
import {reachArm} from './reach-arm.js';
import {part} from './streetkit.js';
import {farBody} from './people-lod.js';
import {contact,walker,promenadePosition} from './visitors.js';
import {localBody,peopleBounds} from './parade.js';
import {thread} from './boulevard.js';
import {member,putAway} from './life-clock.js';
const {abs,sin,cos,PI}=Math;
const profiles={
 Olivier:[0x1c433f,0x96b593,0x15312e],Edda:[0x542f44,0xcc9b8f,0x3e2232],
 Silas:[0xa05831,0xefbc75,0x754124],Fina:[0x953c2d,0xf9ab69,0x6d2c21]
};
const stitched=new Map();
// Replace only the migrated bag or atlas when both hands are needed.
const lighter=new Map();
function freeHands(b){
 const src=b.geometry;
 if(!b.isSkinnedMesh||!/MarketBag|Atlas/.test(b.skeleton.bones[23]?.name))return;
 const {skinIndex}=src.attributes;
 if(!lighter.has(src)){
    const idx=src.index.array,remaining=[];
    for(let i=0;i<idx.length;i+=3){
       if(skinIndex.getX(idx[i])!==23&&skinIndex.getX(idx[i+1])!==23&&skinIndex.getX(idx[i+2])!==23)
          remaining.push(idx[i],idx[i+1],idx[i+2])
    }
    if(idx.length===remaining.length)lighter.set(src,src);
    else{
       const g=new T.BufferGeometry();
       for(let [k,v]of Object.entries(src.attributes))g.setAttribute(k,v);
       g.setIndex(remaining);g.morphAttributes=src.morphAttributes;
       g.morphTargetsRelative=src.morphTargetsRelative;lighter.set(src,g)
    }
 }
 b.geometry=lighter.get(src)
}
export function jacket(root,tint){
 if(!tint)return;
 const tag=root.name+':'+tint,mesh=root.getObjectByName(root.name+'_Fabric');
 const colours=profiles[root.name];
 if(!mesh||!colours)return;
 if(!stitched.has(tag)){
    const g=mesh.geometry,newCoat=new T.BufferGeometry();
    newCoat.setIndex(g.index);
    newCoat.morphAttributes=g.morphAttributes;newCoat.morphTargetsRelative=g.morphTargetsRelative;
    for(let [k,v]of Object.entries(g.attributes))newCoat.setAttribute(k,k==='color'?v.clone():v);
    const c=newCoat.attributes.color,tmp=new T.Color(),paint=new T.Color(tint);
    const finishes=[paint,paint.clone().lerp(new T.Color(0xffefd4),.392),paint.clone().multiplyScalar(.61)];
    for(let i=0;i<c.count;i++){
       const bone=newCoat.attributes.skinIndex.getX(i);
       if(bone===23||bone>10||bone===4)continue;
       const h=newCoat.attributes.position.getY(i);
       if(h<({Olivier:.878,Silas:.969,Edda:.749,Fina:.647})[root.name])continue;
       const j=colours.indexOf(tmp.fromBufferAttribute(c,i).getHex());
       const dye=root.name==='Olivier'?tmp.g>tmp.r*1.29&&tmp.g>tmp.b:
          root.name==='Edda'?tmp.r>tmp.g*1.62&&tmp.b>tmp.g:
          tmp.r>tmp.g*2.02&&tmp.g>tmp.b;
       if(j<0&&dye){
          const value=.564+Math.min(1.012,(tmp.g+tmp.r)*2.613);
          c.setXYZ(i,paint.r*value,paint.g*value,paint.b*value)
       }
       if(j>=0){const a=finishes[j];c.setXYZ(i,a.r,a.g,a.b)}
    }
    stitched.set(tag,newCoat)
 }
 mesh.geometry=stitched.get(tag)
}
// A single draw for each independent prop. A trolley wheel can use its
// own frame without picking up the rotations of the rider's wrist.
export function carry(p,parent,name,make){
 const g=new Draw(name),q=part({F:frame(0,0),Y:0,p,shell:g,detail:g,tiny:g,glass:g,tag:name});
 make(q);
 const obj=p.add(g,{role:'carried',layer:false,parent,cast:false});
 obj.name=name;
 return obj
}
// The shoulder cape rides on the ribs rather than the umbrella hand.
// A small waxed collar folds down behind the neck; arms swing outside
// the narrow side panels. Leave the back open for the school satchels.
export function slicker(p,root,paint=0xc88732){
 const ribs=root.getObjectByName(root.name+'_Ribs');
 const neck=root.getObjectByName(root.name+'_Neck');
 const shoulder=root.getObjectByName(root.name+'_L_Shoulder');
 const pack=!!root.getObjectByName('Elm · schoolbag');
 const u=neck.position.y,w=Math.abs(shoulder.position.x);
 const elm=root.name==='Fina',base=elm?-.111:-.165;
 const cape=carry(p,ribs,'Rain shell',q=>{
    const tint=linear(paint,.761),hem=linear(paint,.493);
    const panel=(t,x,z,h,angle=0)=>[w*x*sin(t),h,z*w*cos(t)+angle];
    const ring=[
       [.524,.572,u+.014],[.697,.646,u-.023],[1.349,.766,u-.087],
       [1.431,.87,u-.139],[1.248,.896,u-.18],[.997,.91,u-.216],
       [1.132,.917,u*.18],[1.172,.918,-.054],[1.251,.973,base+.017],[1.252,.973,base]
    ];
    const n=28,pt=(k,i)=>{
       const a=i*PI*2/n,[x,z,y]=ring[k];
       const v=panel(a,x,z*(pack&&cos(a)<0?.923:1),y);
       if(k>4)v[1]+=.018*cos(5*a)*Math.max(0,(k-5)/4);
       return v
    };
    for(let i=0;i<n;i++){
       for(let j=0;j<ring.length-1;j++){
          const l=j===0?hem:j===3?0xe2c999:j===4||j===8?tint:paint;
          q.detail.polygon([pt(j,i),pt(j+1,i),pt(j+1,i+1),pt(j,i+1)],l,cloth)
       }
       if(!pack&&i>=8&&i<20){
          const join=i=>panel(i*2*PI/n,1.137,1.087,u+.049*cos(i*2*PI/n)-.055);
          const fold=i=>panel(i*2*PI/n,1.142,1.036,u+.114*cos(i*2*PI/n)-.147);
          q.detail.polygon([pt(1,i),join(i),join(i+1),pt(1,i+1)],tint,cloth);
          q.detail.polygon([join(i),fold(i),fold(i+1),join(i+1)],paint,cloth)
       }
    }
    for(let i=1;i<9;i++)q.line(pt(i,0),pt(i+1,0),.007,tint,cloth,5);
    for(let i of [3,5,6,7]){
       const [x,y,z]=pt(i,0);
       q.line([x,y,z],[x,y,z+.011],.009,0x906642,bronze,6)
    }
 });
 return (t,c)=>{cape.visible=c.rain>.007||putAway(c)}
}
export function openUmbrella(p,root,side=1,colour=0xa44635,coat=true){
 const rain=coat&&slicker(p,root,({Olivier:0xd89637,Silas:0x375c6e,Edda:0x597566,Fina:0x37858a})[root.name]);
 const handle=carry(p,root,'A summer shower',a=>{
    a.post(0,-.115,0,.995,.011,0x513d30,bronze,6);
    a.post(0,-.117,0,.188,.024,0x7e5034,wood,8);
    for(let k=0;k<7;k++){
       const u=j=>[0,-.117-.046*sin(j*PI/7),.046*(1-cos(j*PI/7))];
       a.line(u(k),u(k+1),.013,0x936036,wood,6)
    }
    const P=(i,t,f=0)=>{const w=i*PI/5;return [.691*t*sin(w),.842-.207*t*t+f,.691*t*cos(w)]};
    for(let i=0;i<10;i++){
       const c=linear(colour,1.011-.121*(i%2));
       for(let j=0;j<4;j++){
          const t=j/4,v=(j+1)/4;
          const aa=P(i,t),bb=P(i+1,t),b=P(i+1,v),d=P(i,v),cc=P(i+.5,v,.022*v),A=P(i+.5,t,.022*t);
          if(j===0){
             a.detail.polygon([aa,d,cc],c,cloth);a.detail.polygon([aa,cc,b],c,cloth)
          }else{
             a.detail.polygon([aa,d,cc,A],c,cloth);a.detail.polygon([A,cc,b,bb],c,cloth)
          }
       }
       a.line(P(i,0,-.036),P(i,1,-.008),.006,0x52463a,bronze,4);
       for(let s of [-1,1])a.line(P(i+.5,1,.021),P(i+.5+s*.5,1),.0085,0xf1d5a1,cloth,5)
    }
    a.post(0,.831,0,.088,.024,0x51402c,bronze,7,.012)
 });
 (p.rainCaps??=[]).push({root,handle,r:.682});
 const grip=reachArm(root,root,side,root.name);
 const y0=root.name==='Edda'?1.176:1.302;
 return function(t,c,o){
    if(rain)rain(t,c);
    handle.visible=c.rain>.007||putAway(c);
    if(!handle.visible)return;
    const y=y0+.017*cos(t*3.54),x=side*.237,z=.289+.025*sin(t);
    handle.position.set(x,y,z);
    handle.rotation.set(-.17+.023*sin(t*.917),0,-side*.066+.021*sin(t*1.253));
    grip(x,y,z,-1.426)
 }
}

export function crossing(p,role,points,options={}){
 const {person='neighbour',h=road+.069,offset=2.377,pace=1.087,wait=5.251,turn=.196,
    visible=()=>true,carryItem=null,lit=.123,limit=95,range=16,jacket:tint=0,scale=1}=options;
 const path=thread(points,false);
 const job={route:path,a:0,b:path.len,v:0,width:turn,pace,y:h,wait,offset};
 const pose=options.pose||(t=>promenadePosition(job,t));
 const rig=walker(person),root=rig.root;
 root.scale.setScalar(scale);jacket(root,tint);
 const empty=carryItem&&!options.keepItem;
 const bodies=[];root.traverse(o=>{if(o.isMesh){
    if(empty)freeHands(o);
    bodies.push(o)
 }});
 const distant=farBody(root,person+'-'+tint+(empty?'-free':''),bodies);
 peopleBounds(root);const shade=localBody(p,root,lit);
 for(const mesh of [...bodies,distant])mesh.castShadow=false;
 p.scene.add(root);const blob=contact(p),shadow=footing(p,root);
 const thing=carryItem?.(p,root),info=member(p,root,role);
 root.visible=blob.visible=false;
 let then=-1e6,near,minute=-1e5;
 const draw=(c,t)=>{
    root.visible=blob.visible=shadow.o.visible=false;
    if(!visible(c))return;
    const o=pose(t);
    const d=p.camera.position.distanceToSquared(root.position.set(o.x,o.y,o.z));
    if(d>limit*limit)return;
    const close=d<range*range;
    if(near!==close){
       for(let b of bodies)b.visible=close;
       distant.visible=!close;near=close;then=-1e6
    }
    root.visible=true;root.rotation.y=o.yaw;
    if(d<42**2){blob.visible=true;blob.position.set(o.x,o.y+.008,o.z)}
    if(abs(c.t-minute)>.51||abs(t-then)>(close?.005:d>61**2?.084:.039)){
       shade(c);o.distance/=scale;
       rig.tick(t+offset,o);then=t;minute=c.t;
       if(thing){
          root.updateWorldMatrix(true,true);
          thing(t+offset,c,o)
       }
    }
    shadow.place(c,o.y)
 };
 p.ticks.push(draw);
 Object.assign(info,{job,pose,draw,visible});
 return info
}

// A stationary pose still has breathing, weight shifts, and head turns.
// Keep its ground anchor with the other footpaths, not a second actor pool.
export function pauseAt(p,role,F,options={}){
 const {h=road+.051,look=()=>0}=options;
 return crossing(p,role,[[F.x,F.z],F.at(0,.501)],{
    ...options,
    pose:t=>({x:F.x,z:F.z,y:h,yaw:F.a,distance:0,speed:0,
       watch:0,look:typeof look==='function'?look(t):look})
 })
}
