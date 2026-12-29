// Walking guidance is optional. Only solve a path for the current floor and
// keep the next turn visible. Walls use the same expanded boxes as walking.
// Static seating counts as occupied, moving pedestrians and traffic can pass.
import {followLock} from './lock-trail.js';
import {onPlanks} from './lofting-plan.js';
import {summit,lake,shore,onLakePier} from './waterfront-plan.js';
import {glassLift} from './north-plan.js';
import {platform} from './travel.js';
import {pads,northDock,gatePad} from './docks.js';
import {inBerth,personalSpace} from './berth.js';
const {min,max,abs,round,hypot}=Math;
export const gap=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const blocks=[
 [-151,-75,151,129,2],[-401,-924,104,-395,2],[-137,-443,-109,-396,4],
 [-63,-11,-32,16,4],[67,54,123,63,4],[-273,-635,-107,-436,3],[-15,129,15,157,4]
];
// A park shortcut should not send a player into reeds and rocks.
 // Customary paths are preferred, but the actual lawn remains traversable.
const footway=Array.from({length:lake.n},(_,i)=>{
 const [x,z]=shore(i,8.068),[X,Z]=shore(i+1,8.068);
 const a=X-x,b=Z-z;
 return {x,z,a,b,inv:1/(a*a+b*b)}
});
export function parkDistance(x,z){
 if(x< -258||x> -99||z< -873||z> -621)return 100;
 const u=(x-lake.x)/lake.rx,v=(z-lake.z)/lake.rz;
 const j=Math.floor((1+Math.atan2(v,u)/(2*Math.PI))*lake.n);
 let d=1e4;
 for(let n=j-5;n<j+6;n++){
   const q=footway[n%lake.n],X=x-q.x,Z=z-q.z;
   const t=min(1,max(0,(X*q.a+Z*q.b)*q.inv));
   const dx=X-q.a*t,dz=Z-q.b*t;
   d=min(d,dx*dx+dz*dz)
 }
 return Math.sqrt(d)
}
function lawn(x,z){
 if(x< -258||x> -99||z< -873||z> -621||onLakePier(x,z)||abs(x+181.35)<2.011&&z> -654)return 0;
 if(x< -242&&z< -711&&z> -723&&onPlanks(x,z,1.51))return 0;
 const dist=parkDistance(x,z);
 return dist>1.86&&dist<8.85?dist<3.69?1:2:0
}
function grid(model,level,north,berth){
 const ship=pads[berth];
 const d=model.scene.userData;
 const court=d.atlasCity?.roofCourt?.list.find(c=>c.level===level);
 const [X,Z,R,B,scale]=court?[Math.floor(court.x-15),Math.floor(court.z-15),Math.ceil(court.x+15),Math.ceil(court.z+15),7]:blocks[level==='ground'?+north:level==='loft'?2:level==='roof'?3:level==='platform'?4:level==='terminal'||level==='gallery'?6:5];
 const allowed=level==='ground'?(x,z)=>model.allowed(x,z,true):
  level==='loft'?d.mezzanine.allowed:level==='roof'?d.skyport.allowed:
  level==='platform'?platform:level==='terminal'?d.terminal.allowed:level==='gallery'?d.terminal.upper:d.observatory?.halls[level]?.allowed;
 if(!allowed)return;
 const width=(R-X)*scale+1,count=width*((B-Z)*scale+1);
 const actors=model.people.actors.filter(a=>{
  // Stationary people in the alleys also need personal space. This
  // includes the patrons at the outdoor tables and on the platforms.
  if(a.auric)return level==='ground'&&north&&a.street&&!a.legs;
  return !a.private&&!a.train&&a.chair&&(
  level==='ground'?!a.hall&&!a.loft&&a.y<8:level==='loft'?a.loft:a.hall===level
 )});
 const open=(x,z)=>allowed(x,z)&&(!ship||!inBerth(ship,x,z,personalSpace+.126))&&!actors.some(a=>abs(a.x-x)<.71&&abs(a.z-z)<.71&&(x-a.x)**2+(z-a.z)**2<.49);
 const cells=new Int8Array(count);
 const park=north&&level==='ground'?new Uint8Array(count):null;
 const index=(x,z)=>round((z-Z)*scale)*width+round((x-X)*scale);
 const xy=i=>({x:X+(i%width)/scale,z:Z+Math.floor(i/width)/scale});
 function vacant(i){
   if(i<0||i>=count)return false;
   if(!cells[i]){const p=xy(i);cells[i]=open(p.x,p.z)?1:-1;if(park&&cells[i]===1)park[i]=lawn(p.x,p.z)}
   return cells[i]===1
 }
 // A straight chord between free grid vertices can still clip a corner by
 // less than the step length. Intersect the closed part of a north block
 // before accepting a shortcut. This protects both sides of each opening.
 const lots=north&&level==='ground'?model.walls.filter(w=>w[2]<-389):null;
 function clipsLot(p,q,dx,dz){
   // Elevated bridge clears the service block. clear() still samples the
   // walkable footprint along the whole ray, including both railings.
   if(!lots||d.observatory?.stairs.contains(p.x,p.z)||d.observatory?.stairs.contains(q.x,q.z))return false;
   const l=min(p.x,q.x),r=max(p.x,q.x),b=min(p.z,q.z),t=max(p.z,q.z);
   for(let i=0;i<lots.length;i++){
      const [x,X,z,Z]=lots[i];
      if(l>=X||r<=x||b>=Z||t<=z)continue;
      const a=dx?(x-p.x)/dx:-1,c=dx?(X-p.x)/dx:2;
      const v=dz?(z-p.z)/dz:-1,w=dz?(Z-p.z)/dz:2;
      if(max(0,min(a,c),min(v,w))<min(1,max(a,c),max(v,w)))return true
   }
   return false
 }
 function clear(p,q,margin=0){
   const dx=q.x-p.x,dz=q.z-p.z,res=lots?.089:.17,n=max(1,Math.ceil(hypot(dx,dz)/res));
   if(lots&&clipsLot(p,q,dx,dz))return false;
   const sx=margin*dz/(n*res),sz=-margin*dx/(n*res);
   for(let i=1;i<=n;i++){
    const x=p.x+dx*i/n,z=p.z+dz*i/n;
    if(!open(x,z))return false;
    if(margin&&i>(lots?1:2)&&i<(lots?n:n-1)&&(!open(x+sx,z+sz)||!open(x-sx,z-sz)))return false
   }
   return true
 }
 // Only string-pull between points connected by open paving. Permit
 // the last few steps onto the lawn if that is the chosen destination.
 function paved(p,q){
    if(!park||min(p.z,q.z)> -621||max(p.z,q.z)< -873||min(p.x,q.x)> -99||max(p.x,q.x)< -258)return true;
    const m=gap(p,q);if(m<4.65)return true;
    const dx=(q.x-p.x)/m,dz=(q.z-p.z)/m;
    for(let d=1.844;d<m-1.826;d+=1.254){
       if(lawn(p.x+d*dx,p.z+d*dz))return false
    }
    return true
 }
 function anchor(p,reach){
  const center=index(p.x,p.z);
  if(vacant(center)&&clear(p,xy(center)))return center;
  let best=-1,dist=reach;
  const lim=Math.ceil(scale*reach);
  for(let j=-lim;j<=lim;j++)for(let i=-lim;i<=lim;i++){
     const h=center+j*width+i;
     if(!vacant(h))continue;
     const q=xy(h),d=gap(p,q);
     if(d<dist&&(!open(p.x,p.z)||clear(p,q))){dist=d;best=h}
  }
  return best
 }
 const delta=[-width,1,width,-1];
 const cost=new Float32Array(count),prev=new Int32Array(count),stamp=new Int32Array(count);
 let roundId=0;
 function solve(p,target){
   const painted=park&&followLock(p,target,clear);
   if(painted)return painted;
   if(paved(p,target)&&clear(p,target,.15))return [{x:target.x,z:target.z}];
   const from=anchor(p,.94),end=anchor(target,target.reach||.91);
   if(from<0||end<0)return [];
   const dest=xy(end);
   roundId++;
   // Min heap with a weighted octile estimate. Ties prefer the centre of a
   // corridor to shaving a few centimetres by walking right on its edge.
   const heap=[];
   const offer=(i,f)=>{
     let k=heap.length;
     while(k){
       const parent=(k-1)>>1;if(heap[parent].f<=f)break;
       heap[k]=heap[parent];k=parent
     }
     heap[k]={i,f}
   };
   function pop(){
    const q=heap[0].i,last=heap.pop();
    if(heap.length){
      let k=0;
      while(k*2+1<heap.length){
       let c=k*2+1;if(c+1<heap.length&&heap[c+1].f<heap[c].f)c++;
       if(last.f<=heap[c].f)break;
       heap[k]=heap[c];k=c
      }
      heap[k]=last
    }
    return q
   }
   offer(from,0);cost[from]=0;prev[from]=-1;stamp[from]=roundId;
   while(heap.length){
    const i=pop();
    if(i===end){
     const points=[];
     for(let a=i;a>=0;a=prev[a])points.push(xy(a));
     points.reverse();
     if(clear(dest,target))points.push({x:target.x,z:target.z});
     // Pull straight segments taut, leaving room for players taking corners
     // by hand. Never take a shortcut through a door frame.
     let here=p,trail=[],k=0;
     while(k<points.length){
       let far=k;
       if(paved(here,points.at(-1))&&clear(here,points.at(-1),.13))far=points.length-1;
       else{
         let limit=points.length-1;
         while(limit-far>1){
           const r=(far+limit)>>1;
           if(paved(here,points[r])&&clear(here,points[r],.13))far=r;else limit=r
         }
       }
       if(far===k&&k===0&&points.length>1&&clear(here,points[1]))far=1;
       if(far===points.length-2&&gap(points[far],points[far+1])<.24&&clear(here,points[far+1]))far++;
       trail.push(here=points[far]);k=far+1
     }
     return trail
    }
    if(stamp[i]===-roundId)continue;
    stamp[i]=-roundId;
    const adjacent=delta.map(o=>vacant(i+o));
    for(let k=0;k<8;k++){
      const a=k%4,b=(k+1)%4;
      if(!adjacent[a]||(k>=4&&!adjacent[b]))continue;
      const j=i+delta[a]+(k<4?0:delta[b]);
      if(stamp[j]===-roundId||!vacant(j))continue;
      let g=cost[i]+(k<4?1:1.414214);
      if(delta.some(d=>!vacant(j+d)))g+=1.24;
      if(park&&park[j])g+=park[j]*1.675;
      if(stamp[j]===roundId&&cost[j]<=g+.0001)continue;
      stamp[j]=roundId;cost[j]=g;prev[j]=i;
      const dx=abs(j%width-end%width),dz=abs(Math.floor(j/width)-Math.floor(end/width));
      offer(j,g+1.092*(max(dx,dz)+.414214*min(dx,dz)))
    }
   }
   return []
 }
 return {clear,solve,open,paved}
}
const elevators={
 terminal:{op:'terminal',ground:{x:11.46,z:126.64},top:{x:11.46,z:131.977},entry:'南环候机厅电梯',return:'回到南环起降坪'},
 loft:{op:'loft',entry:'HALO 东侧电梯',return:'HALO 下楼'},
 platform:{op:'transit',ground:{x:99.13,z:54.65},top:{x:101.68,z:60.1},entry:'潮汐站电梯',return:'乘梯回到街面'},
 roof:{op:'aerie',entry:'AERIE 升降梯',return:'从花园下楼'}
};
const apron=i=>({x:pads[i].x,z:pads[i].z+(i===0||i===2?-5.06:5.06),label:pads[i].name+' · 登机',op:'flight',dock:i});
export const southDock=p=>{
 const chosen=gatePad(p.id);
 if(chosen===0||chosen===1||chosen===3)return chosen;
 const home=i=>{
   const dx=abs(p.x-pads[i].x),dz=abs(p.z-pads[i].z);
   const back=i&&p.z<0&&dx>12?-p.z*2:0;
   return max(dx,dz)+.63*min(dx,dz)+back
 };
 return [0,1,3].sort((i,j)=>home(i)-home(j))[0]
};
export function streetStage(model,p,level,dest){
 const d=model.scene.userData;
 if(level==='gallery'&&dest.level!=='gallery')return {x:p.x<0?-8.012:8.012,z:148.75,label:'沿楼梯下楼',stairs:true};
 if(level===dest.level&&(level!=='ground'||(p.z< -280)===(dest.z< -280)))return {...dest,final:true};
 const courts=d.atlasCity?.roofCourt?.list||[];
 const leaving=courts.find(f=>f.level===level),arriving=courts.find(f=>f.level===dest.level);
 if(leaving)return {...leaving.landing,op:'houseStairs',label:'沿楼梯下到'+(leaving.west?'洗衣间':'插枝房')+'门口'};
 if(arriving){
   if(level==='ground'&&p.z< -280)return {...arriving.door,op:'houseStairs',label:'上楼 · '+arriving.title};
   dest={...arriving.door,level:'ground'}
 }
 if(level==='ground'&&(p.z< -280)!==(dest.z< -280))return apron(p.z< -280?northDock(p):southDock(p));
 const spec=elevators[level==='ground'?dest.level:level];
 if(spec){
  const up=level==='ground';
  const info=(up?dest.level:level)==='roof'?d.skyport:d.mezzanine;
  return {...(up?spec.ground||info.ground:spec.top||info.entry),op:spec.op,label:up?spec.entry:spec.return}
 }
 if(level==='crown')return {x:summit.door,z:summit.z,op:'zenith',label:'塔顶 · 乘梯回到 62 层'};
 if(dest.level==='crown'&&level==='deck')return {x:summit.entry,z:summit.z,op:'zenith',label:'北廊 · 乘梯到 80 层'};
 if(level==='ground'&&p.z< -481&&(dest.level==='deck'||dest.level==='crown'))return {x:glassLift.exit,z:glassLift.z,op:'northLift',label:'北侧直梯 · 62 层'};
 if(level==='deck'&&dest.level==='ground'&&dest.z< -514)return {x:glassLift.exit,z:glassLift.z,op:'northLift',label:'北侧直梯 · 回到环岛'};
 const rides=d.observatory?.rides;
 if(!rides)return;
 if(level==='ground'){
   const stair=d.observatory.stairs;
   if(p.z< -444.55&&stair.contains(p.x,p.z))return {x:stair.dock[0],z:stair.dock[1],op:'blue',label:'蓝塔 · 八层电梯'};
   return {...rides[0].bottom,op:'blue',label:'蓝塔 · 八层电梯'}
 }
 if(level==='forum')return {...d.observatory.civic.top,op:'local',hotkey:(dest.level==='deck'||dest.level==='crown')?'E':'G',label:(dest.level==='deck'||dest.level==='crown')?'到金塔 62 层':'金塔 · 下至连桥'};
 if(level==='deck'&&dest.level==='forum')return {...rides[1].top,op:'gold',hotkey:'G',label:'到金塔 60 层'};
 if(level==='bridge'&&dest.level==='forum')return {...rides[1].bottom,op:'gold',hotkey:'G',label:'到金塔 60 层'};
 if(level==='deck')return {...rides[1].top,op:'gold',label:'金塔 · 下至连桥'};
 if(level==='bridge')return (dest.level==='deck'||dest.level==='crown')?{...rides[1].bottom,op:'gold',label:'金塔 · 换乘'}:{...rides[0].top,op:'blue',label:'蓝塔 · 返回广场'}
}
export function paths(model){
 const grids=new Map();
 let moored=-1;
 const floor=(level,p)=>{
   const north=p.z< -280,key=level+(north?'N':'S');
   const berth=model.shuttle.parkedAt;
   if(berth!==moored){
      // A car that flew away leaves a clear pad. The new one must be
      // avoided even if we have already visited that side of the river.
      grids.delete('groundS');grids.delete('groundN');moored=berth;reset()
   }
   if(!grids.has(key))grids.set(key,grid(model,level,north,level==='ground'?berth:-1));
   return grids.get(key)
 };
 let last=null,failed=null;
 function reset(){last=null;failed=null}
 function next(level,p,goal){
    const map=floor(level,p);if(!map||!goal)return;
    const key=[level,goal.x,goal.z].join(',');
    if(failed&&failed.key===key&&gap(p,failed)<.75)return;
    const deviated=()=>{
      const q=last.path[0],m=gap(last,q)||.01;
      const dx=q.x-last.x,dz=q.z-last.z,s=min(1,max(0,((p.x-last.x)*dx+(p.z-last.z)*dz)/(m*m)));
      return hypot(last.x+s*dx-p.x,last.z+s*dz-p.z)>3
    };
    if(!last||last.key!==key||!last.path.length||deviated()||!map.clear(p,last.path[0])){
      const path=map.solve(p,goal);
      if(!path.length){failed={key,x:p.x,z:p.z};last=null;return}
      failed=null;last={key,path,x:p.x,z:p.z}
    }
    const path=last.path;
    while(path.length>1&&(!path[0].inlay&&map.paved(p,path[1])&&map.clear(p,path[1],.13)||gap(p,path[0])<.36&&map.clear(p,path[1]))){
      path.shift();last.x=p.x;last.z=p.z
    }
    let distance=gap(p,path[0]);for(let i=1;i<path.length;i++)distance+=gap(path[i-1],path[i]);
    return {distance,turn:path[0],path}
 }
 return {reset,floor,next}
}
