// Guide only. The walker uses exactly the same collision checks whether
// this is enabled or not. Construct a floor's graph on the first request,
// and keep a single reversed tree until the destination changes.
import {road,home as H,link,route,meridian as M} from './layout.js';
import {walkhouse} from './door.js';
import {stops} from './salon.js';
import {floorOf} from './walk.js';
import {reachStudy} from './wind/edition.js';
import {travelLines} from './reach/path.js';
import {paths as farmTracks} from './farm-plan.js';
import {lots} from './seam-plan.js';
import {shore,launch} from './slipway.js';
import {gardenEntries} from './garden-lift.js';
import {marks} from './resident.js';
import {bankGates,riverDeck,quayStairs} from './bank-plan.js';
const {abs,min,max,hypot,ceil,round,floor,sqrt,atan2}=Math;
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const pt=v=>[v.x,v.z];
const start=()=>({key:'',level:'',x:Infinity,z:Infinity});
const change={
    entrance:['先乘观光梯去 148 层','在门厅乘观光梯'],
    glass:['乘观光梯回一层','走到南窗，乘梯下楼'],
    garden112:['乘梯回 148 层','走到窗户对面的电梯口'],
    gardenChange:['乘梯去 112 层','去星台电梯右边的绿门'],
    inner:['乘电梯上露天星台','穿过星仪去露台电梯'],
    summit:['乘电梯回 148 层','回到环景厅']
};
function first(level,dest){
 if(level===dest.level)return null;
 if(level==='garden112')return 'garden112';
 if(level==='glass'&&dest.level==='garden112')return 'gardenChange';
 return level==='summit'?'summit':level==='street'?'entrance':dest.level==='street'?'glass':'inner'
}
// A direct line must be passable with a walking body all the way along it,
// including its ends (not just visible from the current eye).
export function clearLine(G,a,b,floor=a.level||'street',pad=.292){
 const d=dist(a,b),steps=max(1,ceil(d/.254));
 let h=a.h;
 for(let i=1;i<=steps;i++){
    const f=i/steps,x=a.x+(b.x-a.x)*f,z=a.z+(b.z-a.z)*f;
    const y=G.probe(x,z,floor,h,pad);
    if(y==null||abs(y-h)>.503)return false;
    h=y
 }
 return b.h==null||abs(b.h-h)<.36
}
function make(g,G,level){
 const street=level==='street',nodes=[],byID={},Y=floorOf(level);
 const spacing=street?12.91:3.96,bin=street?18.1:6.2,cells=new Map();
 const key=(i,j)=>j*8192+i;
 function neighbours(x,z,range=1){
    const here=[],u=floor(x/bin),v=floor(z/bin);
    for(let i=-range;i<=range;i++)for(let j=-range;j<=range;j++){
       const a=cells.get(key(u+i,v+j));
       if(a)here.push(...a)
    }
    return here
 }
 function insert(x,z,height=Y,fee=1,focus=false){
    const i=x-H.x,j=z-H.z;
    if(street&&j>=0&&j<14.13&&i>-7.3&&i<15){
       if(walkhouse.pass(i,j))height=walkhouse.top(i,j);
       else if(j>1&&j<11.3&&i<11)height=H.y
    }
    const h=G.probe(x,z,level,height);
    if(h==null)return null;
    const around=neighbours(x,z);
    let a={x,z,h,links:[],fee,level,n:nodes.length};
    // Merge nearby samples on the *same* side of any obstacle.
    for(let b of around){
       const d=dist(a,b);
       if(d<(focus?.045:.933)&&abs(a.h-b.h)<.42&&(d<.05||clearLine(G,a,b,level))){
          b.fee=min(fee,b.fee);return b
       }
    }
    for(let b of around){
       const d=dist(a,b);
       if(d>bin||!clearLine(G,a,b,level,focus?.263:.341))continue;
       const cost=d*(b.fee+fee)*.5;
       a.links.push([b.n,cost]);b.links.push([a.n,cost])
    }
    const k=key(floor(x/bin),floor(z/bin));
    if(!cells.has(k))cells.set(k,[]);
    nodes.push(a);cells.get(k).push(a);
    return a
 }
 function line(path,step=spacing,fee=1){
    for(let i=1;i<path.length;i++){
       const [x,z]=path[i-1],[X,Z]=path[i],n=max(1,ceil(hypot(X-x,Z-z)/step));
       for(let j=i===1?0:1;j<=n;j++)insert(x+(X-x)*j/n,z+(Z-z)*j/n,Y,fee)
    }
 }
 function ribbon(l,fee=1){
    const n=ceil(l.len/spacing);
    for(let j=0;j<=n;j++){
       const F=l.at(l.len*j/n);
       insert(F.x,F.z,Y,fee)
    }
 }
 if(street){
    line(route,spacing,.94);
    // Doorways, landings and the far side of furniture need their own
    // graph points. Use the real floor and keep close turns distinct.
    const corners=(h,points)=>{for(const [x,z] of points)insert(x,z,h,1,true)};
    // FOGLIGHT, the apartment terrace, bedroom and kitchen.
    corners(Y,[[75.13,11.44],[75.13,27.97],[72.66,28.2],[72.66,30.95],
      [74.02,30.95],[74.02,32.99],[71.66,32.99]]);
    corners(H.y,[[82.31,24.8],[85.3,24.8],[87.416,24.8],[85.3,27.37],
      [81.956,27.655],[81.705,28.174],[80.235,28.174],[80.235,31.662],
      [79.65,32.01],[79.65,34.22],[81.94,31.74],[81.94,35.156],[85.626,35.156]]);
    // Margot: the two stair runs overlap at the street entrance.
    if(g.inn?.F&&g.inn.levels){
      const {x:X,z:Z}=g.inn.F;
      const room=(level,points)=>corners(g.inn.levels[level],points.map(([x,z])=>[X+x,Z+z]));
      room(0,[[-1.5,-1.666],[1.13,-1.666],[1.13,-5.767],[7.953,-1.24],
        [5.961,-.06],[5.961,3.14],[2.944,-.06],[2.944,3.14]]);
      room(1,[[9.57,-5.767],[9.57,-4.146],[9.57,-1.23],[5.66,-.348],[5.66,3.06],
        [2.9,3.06],[2.9,-1.13],[1.46,-.38],[1.46,1.72],[7.99,-.3],[7.99,4.46]]);
      room(2,[[1.42,-4.146],[1.42,-2.81],[2.12,-2.81],[2.12,-.648],[3.87,-2.81]])
    }
    // Lake pier end, riverside terraces and Meridian's eastern colonnade.
    corners(Y,[[-392,-128.36],[100.76,-53.2],[100.84,-57.05],[99.97,-109.88],[99.52,-301.96]]);
    line([[62.4,9],[62.4,44.2]],7.2);
    // Continue round the northeast corner into the narrow lane behind Meridian.
    line([[-271,-1101],[-271,-1228.06],[-284,-1243.43],[-394,-1243.43]],10.68);
    for(const z of [-1138.04,-1150.43,-1162.92,-1175.3,-1187.78,-1212.62,-1225.04])
      corners(Y,[[-272.53,z],[-274.94,z]]);
    corners(Y,[[-274.27,-1229.04],[-275.85,-1229.04],[-275.85,-1225.04]]);
    line([[-102,9],[0,9],[67,9],[97.65,9]]);
    line([[97.65,9],[97.65,38.32],[88.56,38.32],[88.56,33.23],[85.301,33.05]],2.498);
    line([[85.301,33.05],[85.3,25.097]],1.12);
    line([[134.7,-133],[134.7,-148.77],[127.36,-148.77]],2.24);
    line([[134.7,-148.77],[134.7,-164.05],[138.14,-164.05]],2.41);
    line([[-61,-589],link.at(0),link.at(link.len),[-204.1,-502.3]]);
    line([[-393,-87],[-392,-97],[-392,-124.4]],6.23);
    line([[-311.21,-434.78],[-304,-409.48],[-293,-378]]);
    line([[-311.21,-434.78],[-314.931,-448.057],[-318.513,-460.473]],4.2);
    line([[-310,-982],[-350,-1021],[-350,-1109.18]]);
    line([[-79,-618],[-106.18,-646.21],[-145,-692]]);
    // Preserve the leisurely arc on the walk to the bookseller. Parallel
    // service roads remain useful for returning from side streets.
    for(let p of g.trails)ribbon(p,1.013);
    for(let p of farmTracks)line(p,5.684);
    for(let u of [-22.5,22.5])line([shore(u,-25.92),shore(u,.323)],5.241);
    line([shore(-30.83,.323),shore(26.8,.323)],5.416);
    line([shore(launch.u,.323),shore(launch.u,21.441)],2.701);
    ribbon(g.riverwalk,1.046);
    if(reachStudy){
       for(const path of travelLines)line(path,spacing,.973);
       if(g.seam)for(const path of g.seam.paths)line(path,6.311,.949)
    }
    for(let {F,name} of g.porticoes){
       const n=name==='Dune'?28:name==='Pale Quay'?18:26;
       const mid=[F.at(0,-.11),F.at(0,1.28)];
       for(let i=2;i<=n;i+=2.68)mid.push(F.at(0,i));
       line(mid,5.768)
    }
    for(let {path} of g.boulevard.links)ribbon(path,1.24);
    // The northern shopfronts open onto a shared lane that turns south to the ring road.
    line([[-491,-1408],[-408,-1403],[-392,-1269]]);
    for(let i=-7;i<=3;i++)for(let j=-4;j<=4;j++)insert(7.813+i*6.283,-622.74+j*6.116);
    line([[-27,-604],[-46,-598],[-66,-606]],5.264);
    line([[-40,-625],[-55,-627],[-72,-626]],4.218);
    // Reach the lower landings through the real gaps in the iron.
    // The first turn is close to the old bridge; give it a landside point.
    for(const {F,lo,hi,top,index} of bankGates){
      if(top){
        corners(Y,[F.at(0,-8.05)]);
        for(const u of [-riverDeck.at,riverDeck.at])
          corners(Y,[F.at(u,-2.65),F.at(u,-12.1)])
      }else{
        const mid=(lo+hi)*.5,v=-quayStairs.wide*.5;
        corners(Y,[F.at(mid,v),F.at(hi+quayStairs.run+1.14,v)]);
        if(index===0)corners(Y,[F.at(mid,1.38)])
      }
    }
    // A path through Willow Gardens links the lawn and the bandstand.
    line([[62.4,44.2],[75.4,61.8],[114.8,149.8],[119.5,163.3],[129,169]],10.21);
    line([[75.4,61.8],[90,135],[128,123]],11.19);
    corners(Y,[[96.96,162.13],[110.6,164.14],[96.48,159.25],[93.24,147.13],
      [129.24,180.67],[129.74,181.67],[124.4,172.48]]);
    // Landings at the shared front gate, and a way around the porch post.
    if(g.seam)for(const {F,d,front} of lots){
       const at=(u,v)=>F.at(u,d*.5+v);
       corners(Y,[at(0,front+1.4),at(0,2.1),at(-1.02,1.91),at(-2.48,2.33),
         at(-3.36,1.45),at(-3.23,2.14)])
    }
    // Edges of the seating bays, not the chairs themselves.
    if(g.inn?.levels)corners(g.inn.levels[1],[[105.92,-59.14],[106.21,-60.46]]);
    corners(Y,[[105.91,-60.06],[71.96,26.76],[104.05,-51.32],[101.13,-49.28],
      [103.15,-45.74],[102.54,-34.19],[101.58,-34.19],[101.1,-34.67],
      [101,-43.93],[99.41,-305.04],[12.33,-581.03],[3.79,-589.65],
      [-158.745,-727.197],[-154.47,-723.2],[-151.59,-723.14],[-152.07,-723.62],
      [-152.43,-724.4],[-153.03,-724.1],[-153.99,-723.14],[-277.82,-876.14],[-278.34,-873.44]]);
    corners(Y,[[-360.08,-1100.28],[-371.17,-1082.12],[-371.17,-1053.7],
      [-558.37,-1163.41],[-810.26,-1712.02],[-818.58,-1718.82],
      [-310.51,-1762.71],[-298.39,-1766.02],[-223.24,-2046.21]]);
    corners(Y,[[-336.19,-440.26],[-325.1,-442.5],[-293.67,-455.38],
      [-294.15,-455.86],[-304.08,-450.3]]);
    // Sonnet shelves, station bench, linen line, bicycle stand.
    corners(Y,[[124.19,-150.68],[-225.18,-2041.82],[-128.18,-1928.69],[-162.19,-728.87]]);
 }else if(level==='garden112'){
    // A small room with free circulation around both window benches.
    for(let u=3.24;u<21;u+=1.031)for(let v=31.112;v<38.25;v+=1.004)insert(M.x+u,M.z+v);
 }else{
    // Different footprints, stair cores and furniture on these two decks.
    const half=level==='glass'?29:30;
    for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++)insert(M.x+i*half/8,M.z+j*half/8);
    // Stand-up space behind the last chair at the northern table.
    if(level==='glass')insert(-349.08,-1204.1,Y,1,true);
    if(level==='glass')insert(-347.55,-1204.43,Y,1,true);
    if(level==='glass')line([[-350,-1152.767],[-350,-1177.28],[-352.18,-1177.28],[-352.18,-1182.913]],2.17);
    else line([[-352.18,-1182.913],[-344,-1162],[-339.74,-1149.26]])
 }
 for(let m of marks)if(m.level===level)byID[m.id]=insert(m.pose.x,m.pose.z,Y,1,true);
 for(const m of Object.values(gardenEntries))if(m.level===level)byID[m.id]=insert(m.pose.x,m.pose.z,Y,1,true);
 for(let k of (street?['entrance']:level==='glass'?['glass','inner','gardenChange']:[level])){
    const {x,z}=stops[k];byID[':'+k]=insert(x,z,Y,1,true)
 }
 let selected='',end,flag=new Uint8Array(nodes.length);
 function aim(id){
    if(selected===id)return end;
    end=byID[id];selected=id;
    if(!end)return null;
    for(let a of nodes){a.cost=Infinity;a.next=null;a.left=0}
    end.cost=0;flag.fill(0);
    const Q=[end];flag[end.n]=1;
    for(let i=0;i<Q.length;i++){
       const a=Q[i];flag[a.n]=0;
       for(let [j,w]of a.links){
          const b=nodes[j];
          if(a.cost+w>=b.cost-.00001)continue;
          b.cost=a.cost+w;b.next=a;b.left=a.left+dist(a,b);
          if(!flag[j]){Q.push(b);flag[j]=1}
       }
    }
    return end
 }
 function course(p,id){
    if(!aim(id))return null;
    const d=dist(p,end);
    // A quarter-metre stride can skip over a railing corner when the
    // walker starts flush against it. Check a short step with body padding.
    const open=(a,b)=>{
      const d=dist(a,b);
      if(d>.127&&G.probe(a.x+(b.x-a.x)*.047/d,a.z+(b.z-a.z)*.047/d,level,a.h,.263)==null)return false;
      return clearLine(G,a,b,level,.292)
    };
    let head;
    if(d<bin*2.7&&open(p,end))head=end;
    for(let r of [1,3,7,16]){
       if(head)break;
       let opts=neighbours(p.x,p.z,r).filter(a=>isFinite(a.cost)).map(a=>{
          const gap=dist(p,a);
          return {a,gap,score:a.cost+gap*(r===1?1.045:1.27)}
       });
       opts.sort((a,b)=>a.score-b.score);
       // Extra terrace nodes must not hide the only usable landing on
       // this floor. Keep the distance cap for the wider search rings.
       const checks=r===1?opts.filter(({a},i)=>i<45||abs(p.h-a.h)<.36):opts.slice(0,r<7?45:84);
       for(const {a} of checks){
          if(open(p,a)){head=a;break}
       }
    }
    if(!head)return null;
    let t=head;
    while(t.next&&dist(p,t.next)<(street?42:13)&&open(p,t.next))t=t.next;
    if(dist(p,t)<.28&&t.next&&clearLine(G,p,t.next,level,.264))t=t.next;
    return {target:t,distance:dist(p,t)+t.left,next:t.next}
 }
 return {nodes,byID,course}
}
// Point to the actual destination while airborne, independent of the last
// floor the player stood on. A direction alone is ambiguous above a stop.
export function airVector(p,dest){
 const a=dest.pose,d=dist(p,a),dy=a.y-p.y;
 const total=hypot(d,dy),vertical=d<1.5,level=abs(dy)<1.5;
 const height=level?'同高度':(dy>0?'上方 ':'下方 ')+round(abs(dy))+' m';
 const range=vertical?(level?'就在这里':'正'+height):'水平 '+round(d)+' m · '+height;
 const bearing=vertical?0:p.a-atan2(p.x-a.x,p.z-a.z);
 return {bearing,d,done:false,txt:dest.name+'　·　'+range,range,vertical,
   arrow:vertical?(level?'•':dy>0?'↑':'↓'):'↑',target:a,total,link:null,routed:false}
}
export function navigator(g,r){
 const graph={};let memory=start();
 function get(p,dest,fresh=false){
    if(!dest)return null;
    if(r.airborne)return airVector(p,dest);
    if(p.level==='garden112'&&r.mode==='sit')p={...r.save(),a:p.a};
    const k=first(p.level,dest),id=k?':'+k:dest.id;
    const end=k?stops[k]:dest.pose;
    let data=null;
    const level=p.level,net=graph[level]??=make(g,r.ground,level);
    const small=level!=='street'||p.place==='stairs'||p.place==='home'||p.place==='arcade'||dist(p,end)<12;
    if(fresh||memory.key!==id||memory.level!==level||dist(p,memory)>(small?.164:.934)||memory.data&&dist(p,memory.data.target)<1.637&&dist(p,memory)>.063){
       data=net.course(p,id);
       memory={key:id,level,x:p.x,z:p.z,data}
    }else data=memory.data;
    const a=data?.target||end,heading=p.a-atan2(p.x-a.x,p.z-a.z),near=dist(p,a);
    const total=data?near+a.left:dist(p,end);
    const done=!k&&abs(p.y-end.y)<2.32&&dist(p,end)<2.327&&(!data||total<3.627);
    const label=k?(total<4.1?change[k][0]:change[k][1]):dest.name;
    const txt=done?'已到达　'+dest.name:k&&r.action()?.code===k?'按 E　'+change[k][0]:
       label+'　·　'+(!data?'方位 ':total<3?'':'约 ')+(total<3?'就在旁边':round(total)+' m');
    return {bearing:heading,d:near,done,txt,target:a,total,link:k,routed:!!data}
 }
 // The map shows horizontal streets and bridges. A lift ride is a
 // connection between floors, never counted as walking six hundred metres.
 function itinerary(p,dest){
    const legs=[];let d=0,where=p,k=0;
    if(r.airborne)return null;
    for(let i=0;i<3;i++){
       const q=get(where,dest,true);if(!q?.routed)return null;
       const line=[pt(where)];let a=q.target;d+=q.total;
       while(a&&line.length<3000){line.push(pt(a));a=a.next}
       if(where.level==='street')legs.push(line);
       if(!q.link)break;
       k++;
       if(q.link==='gardenChange'||q.link==='garden112'){
          const {pose,level}=gardenEntries[q.link==='gardenChange'?'garden112':'garden-change'];
          where={...pose,level,h:floorOf(level)};continue
       }
       const id=({entrance:'glass',glass:'entrance',summit:'inner',inner:'summit'})[q.link];
       where={...stops[id],level:id==='entrance'?'street':id==='inner'?'glass':id};
       where.y=where.h+1.67
    }
    return {legs,d,k}
 }
 return {get,graph,itinerary}
}
