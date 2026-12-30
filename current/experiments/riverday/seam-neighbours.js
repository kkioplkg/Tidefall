import * as T from 'three';
import {session} from './parade.js';
import {walker,contact} from './visitors.js';
import {visitor} from './visiting.js';
import {reachArm} from './reach-arm.js';
import {bushel} from './farm-pick.js';
import {wood,bronze,cloth} from './mesh.js';
import {oak,brass,ink,paper} from './streetkit.js';
import {washingOut} from './garden-house.js';
import {ease} from './weather.js';
const {PI,sin,cos,abs,max}=Math;

export function collector(door){
 const a=door.sub(-1.531,.557,.064,.048),p=door.p;
 // The existing seat is occupied at breakfast, and again before supper.
 const spot=p.sitting.find(s=>Math.hypot(s.x-a.F.x,s.z-a.F.z)<.143);
 const present=c=>(c.m>=409&&c.m<619||c.m>=999&&c.m<=1236)&&c.rain<.067;
 if(spot)spot.available=()=>!watcher.root.visible;
 const watcher=session(p,visitor(p,7,'thinking'),a.F,{y:a.Y,offset:3.173,present,cut:42,light:.164});
 const box=door.sub(-2.048,1.213,-.287,.055);
 box.stop(0,0,.668,.46,'木匣');
 box.trim(0,.186,0,.648,.373,.458,oak,wood);
 for(let i of [-1,1])box.trim(i*.209,.211,.24,.051,.371,.015,brass,bronze);
 box.trim(0,.386,0,.706,.061,.496,0xdb9f62,wood);
 for(let j=-1;j<=1;j++){
    const v=box.sub(.186*j,.024*cos(j*3),j*.418);
    v.post(0,.415,0,.039,.073,j?brass:ink,bronze,18);
    v.post(0,.448,0,.014,.059,paper,cloth,14);
    v.bit(.022,.458,.008,.054,.009,.006,ink,49,.627*j);
    v.bit(-.007,.461,.021,.007,.009,.036,ink,49,.26-j)
 }
 box.story(.263,.396,'看看 Byron 的表匣',(_,say)=>say(watcher.root.visible?
   'Byron 把旧表排成一列。“左边慢两分，右边快三分。中间的我让它停着，好记住有人第一次来敲门的时刻。”':
   '三只表排在木匣上，指针走得各有各的主意。最里面那只表壳上刻着花园路的老门牌。',5710),1.281);
 p.seam.byron=watcher
}

// Two clothespins and a moving hand constrain a little square of linen.
// Use world metres for the fingertips and the line. The high edge stays
// at the height of the sagging cord when Odel goes back indoors.
export function laundry(q){
 const {p}=q;
 const peg=-.116*5.263,top=2.127-.124*sin(PI*.384);
 const spot=q.sub(peg-.694,-.776);
 const present=c=>washingOut(c)&&(c.m>478&&c.m<819||c.m>1017&&c.m<1179||c.event&&c.event.start-c.t<=19.7&&c.event.start>c.t);
 const hand=new T.Vector3();
 const rig=()=>{
    const a=walker('elder'),root=a.root,grip=reachArm(root,root,1,'Edda');
    const finger=root.getObjectByName('Edda_L_Curl');
    const head=root.getObjectByName('Edda_Head');
    const state={speed:0,distance:4.89,watch:1,look:.177};
    return {root,finger,tick(t){
       const turn=.5+.5*sin(.719*t);
       state.look=.081+.328*turn;
       a.tick(t,state);
       head.rotateX(.268-.343*turn);
       root.updateWorldMatrix(true,true);
       grip(.241+.067*turn,1.21+.318*turn,.342+.09*cos(.719*t),-1.286);
       finger.getWorldPosition(hand)
    }}
 };
 const odel=session(p,rig,spot.F,{y:q.Y-.048,light:.105,present,cut:46,offset:8.141});
 const pad=contact(p);
 pad.position.set(...spot.pt(0,-.038,.042));
 pad.scale.set(.892,.761,1);
 p.ticks.push(()=>{pad.visible=odel.root.visible});
 const n=14,m=18,xyz=new Float32Array((n+1)*(m+1)*3),index=[];
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const k=j*(n+1)+i;
    index.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)
 }
 const g=new T.BufferGeometry();
 const pos=new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage);
 g.setAttribute('position',pos);g.setIndex(index);
 const material=new T.MeshStandardMaterial({color:0xffefce,roughness:.961,side:T.DoubleSide});
 const sheet=new T.Mesh(g,material);
 sheet.name='Odel · a little white whale';
 sheet.position.set(...q.pt(peg,top,-.342));
 sheet.rotation.y=q.F.a;
 sheet.castShadow=true;sheet.receiveShadow=true;
 sheet.frustumCulled=false;p.scene.add(sheet);
 let prev=-500;
 const gripLocal=new T.Vector3(),delta=new T.Vector3();
 function flutter(c,t){
    const d=p.camera.position.distanceToSquared(sheet.position);
    sheet.visible=d<78**2&&washingOut(c);
    if(!sheet.visible||abs(t-prev)<(d>625?.1:.013))return;
    prev=t;
    delta.set(0,0,0);
    if(odel.root.visible){
       sheet.worldToLocal(gripLocal.copy(hand));
       delta.set(gripLocal.x+.47,gripLocal.y+.664,gripLocal.z)
    }
    const strength=(.049+.061*c.breeze)*(.67+.267*sin(t*.878));
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
       const u=i/n,v=j/m;
       const w=max(0,1-1.581*u)*ease(.045,.476,v)*(1-.481*ease(.5,1,v));
       const ripple=sin(8*PI*u+.537*sin(v*5.61+t))*.029+strength*sin(3.775*u+v*2.378+1.406*t);
       const x=.94*(u-.5)+delta.x*w,y=-1.328*v+delta.y*w+.097*v*v*sin(t*.616+8*u)*(1-w);
       const z=ripple*v*(1-w)+delta.z*w;
       pos.setXYZ(j*(n+1)+i,x,y,z)
    }
    pos.needsUpdate=true;g.computeVertexNormals();
    material.emissive.setHex(0x292520).multiplyScalar(.136+c.light*.186)
 }
 p.ticks.push(flutter);
 for(let s of [-1,1])q.bit(peg+s*.388,top+.006,-.342,.035,.139,.085,0xc59251,wood);
 const basket=q.sub(peg-1.415,-.958,.407);
 bushel(basket,.351,false);basket.stop(0,0,.617,.585,'洗衣篮');
 for(let i=0;i<4;i++)basket.trim(-.021,.279+i*.051,.013,.382,.05,.254,
    [0xe7c59c,0xebdaba,0xa25a42,0x7492a5][i],cloth,.117*i);
 basket.story(-.377,.049,'看看 Odel 的洗衣篮',(_,say)=>say(odel.root.visible?
    '“等风再大一点，你就会看到一只白鲸。”　Odel 捏着被单的一角，把另一只夹子递过来。':
    '篮子里的被单叠好了。Odel 留了半截空绳，等隔壁的邻居下班。',5120),1.692);
 p.seam.laundry={odel,sheet,flutter,pos,contact:(m/2)*(n+1),hand}
}
