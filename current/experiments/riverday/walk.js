import {lookout,pierWalk as pier,plankLevel} from './coast.js';
import {strandY,strandZone} from './strand.js';
import {bankHeight,margin,pavilion} from './reserve.js';
import {road,eye,bandstand as B,home as H,iris as I,meridian as M,link,banks,originWidth,route} from './layout.js';
import {inFarm,packing,market,yard} from './farm-plan.js';
import {bankFloor} from './bank-plan.js';
import {access} from './slipway.js';
import {inSuite,inArcade} from './east-plan.js';
import {crownHouse,deck,rooftop} from './meridian.js';
import {gardenFloor} from './garden-lift.js';
import {walkhouse} from './door.js';
import {oct} from './mesh.js';
import {clamp,lerp,ease} from './weather.js';
const {abs,sin,cos,min,max,PI,floor,hypot,round,atan2}=Math;
const pad=.263,cell=36;
export const dist=(p,x,z)=>hypot(p.x-x,p.z-z);
const address=(i,j)=>i+4096*j;
function shape(P){
 // Distance to each supporting half-plane. Winding doesn't matter.
 const u=P.reduce((s,v)=>s+v[0],0)/P.length,w=P.reduce((s,v)=>s+v[1],0)/P.length;
 const bars=P.map(([x,z],i)=>{
    const [X,Z]=P[(i+1)%P.length],a=Z-z,b=x-X;
    const d=(a*(u-x)+b*(w-z)>0?1:-1)/max(.0001,hypot(a,b));
    return [a*d,b*d,-(x*a+z*b)*d]
 });
 return (x,z,r=0)=>{
    for(let i=0;i<bars.length;i++){let [a,b,c]=bars[i];if(a*x+b*z+c<r)return false}
    return true
 }
}
const gallery=shape(deck),terrace=shape(rooftop),core=shape(oct(...crownHouse));
export const onUpper=l=>l==='glass'||l==='summit'||l==='garden112';
export const floorOf=l=>l==='cape'?lookout.floor:l==='summit'?M.roof:l==='glass'?M.lounge:l==='garden112'?gardenFloor:road;
function test(t){
 if(t.r!=null)return (x,z,pad)=>((x-t.x)**2+(z-t.z)**2<(t.r+pad)**2);
 const u=cos(t.a||0),w=sin(t.a||0),a=abs(t.w)*.5,b=abs(t.d)*.5;
 return (x,z,pad)=>{
    const i=x-t.x,j=z-t.z;
    const s=abs(i*u-j*w)-a,f=abs(i*w+j*u)-b;
    return s<pad&&f<pad&&max(0,s)**2+max(0,f)**2<pad*pad
 }
}
import {reachStudy} from './wind/edition.js';
import {riverBridge,deckHeight,width,northSide,countryLabel} from './reach/path.js';
import {onDeck,landing,greenhouse} from './reserve.js';
export function street(g){
 let reason='',kind='';
 const beds=(g.garden112||[]).map(test);
 const benches=(g.cape?.benches||[]).map(test);
 const grid=new Map(),upper=g.upperProps.map(t=>[t.level,test(t)]);
 function add(name,u,a,w,b,F){
    for(let i=floor((u-1)/cell);i<=floor((a+1)/cell);i++)for(let j=floor((w-1)/cell);j<=floor((b+1)/cell);j++){
       const k=address(i,j);
       if(!grid.has(k))grid.set(k,[]);
       grid.get(k).push([name,F]);
    }
 }
 for(let t of g.blocks.concat(g.props,g.podiumEdges||[])){
    if(t.floor>road+.546)continue;
    const r=t.r||hypot(t.w,t.d)/2;
    const hit=test(t);
    add(t.label||(t.r?'树池':'街具'),t.x-r,t.x+r,t.z-r,t.z+r,'away' in t?(x,z,pad)=>!t.away&&hit(x,z,pad):hit)
 }
 for(let t of g.solids){
    if(t.low>road+1.631)continue;
    const f=shape(t.P),a=t.P.map(v=>v[0]),b=t.P.map(v=>v[1]);
    add(t.id,min(...a),max(...a),min(...b),max(...b),(x,z,r)=>f(x,z,-r)&&!t.opening?.open(x,z,r)&&!t.admit?.(x,z,r))
 }
 function barrier(n){reason=n;return null}
 function probe(x,z,level='street',height=road,r=pad){
    reason='';kind='';
    if(level==='cape'){
       if(g.cape?.land){
          for(const f of benches)if(f(x,z,r))return barrier('长椅');
          const top=g.cape.land(x,z,r);
          if(top==null)return barrier('水边');
          kind='coast';return top
       }
       const u=abs(x-lookout.x),s=z-lookout.z;
       if(hypot(u,s)<lookout.r-.127-r){kind='coast';return lookout.floor}
       if(s>7.07&&s<=pier.end-r-.093&&(u<=pier.neck-.113-r||u<=pier.half-.111-r&&s>=pier.landing+.118+r)){
          for(const f of benches)if(f(x,z,r))return barrier('长椅');
          kind='walkway';return plankLevel(s)
       }
       return barrier('观海台扶栏')
    }
    if(level==='garden112'){
       const u=x-M.x,v=z-M.z;
       if(u<2.84+r||u>21.29-r||v<30.72+r||v>38.53-r)return barrier('花园窗墙');
       // The door and its call panel stand 32 cm proud of the rear wall.
       if(abs(u-12.08)<2.245+r&&v<31.04+r)return barrier('花园电梯门');
       for(const hit of beds)if(hit(x,z,r))return barrier('花池与长椅');
       kind=level;return gardenFloor
    }
    if(onUpper(level)){
       const high=level==='summit',D=floorOf(level);
       if(!(high?terrace:gallery)(x,z,r+(high?.137:.257)))return barrier('观景窗');
       if(core(x,z,-.714-r)||abs(x-(M.x-2.18))<2.362&&z<M.z-4.205&&z>M.z-5.651)return barrier('升降机');
       if(high){
          const u=x-M.x+24.28;
          if(u>-.78&&u<46.941){
             const b=clamp(sin(PI*u/46.16));
             if(abs(z-M.z+17.871+b*4.183)<2.057+2.079*b)return barrier('塔冠')
          }
       }else if(abs(x-M.x)<3.021&&z>M.z+29.452)return barrier('观光梯');
       for(let [h,f] of upper)if(h===D&&f(x,z,r))return barrier('休息区');
       kind=level;return D
    }
    if(reachStudy&&z< -1827){
       if(!northSide(x,z))return barrier('边界');
       const uv=riverBridge(x,z);
       if(uv){
          const [s,f]=uv,l=abs(f),edge=width(s);
          if(l<edge-.161-r){kind='crossing';return deckHeight(s)}
          if(l<edge+.163+r)return barrier('桥栏')
       }
       for(const f of benches)if(f(x,z,r))return barrier('长椅');
       const here=g.cape.land(x,z,r);
       if(here==null)return barrier('水边');
       const list=grid.get(address(floor(x/cell),floor(z/cell)));
       if(list)for(let [name,F] of list)if(F(x,z,r))return barrier(name);
       const seam=g.seam?.surface(x,z);
       if(seam){kind=seam[0];return seam[1]}
       kind=z< -3550?'coast':'field';return here
    }
    if(x< -1177||x>482||z< (reachStudy?-1827:-1726)||z>341)return barrier('边界');
    if(x>102&&x<121&&z> -72&&z< -55&&g.inn){
       const inside=g.inn.probe(x,z,height,r);
       if(inside!==undefined){
          if(!inside)return barrier('旅店墙柱');
          kind=inside[0];return inside[1]
       }
    }
    const u=x-H.x,v=z-H.z;
    if(u>-7.4&&u<15.2&&v>-2.69&&v<14.1){
       if(walkhouse.pass(u,v)||abs(u-4.78)<.432&&v>=10.59&&v<=11.319){
          let h=walkhouse.top(u,v);
          kind='stairs';return abs(h-height)<.68?h:barrier('门厅')
       }
       if(abs(height-H.y)<.6){
          kind='home';
          // The little void behind the reading chair is sealed on all
          // sides by the desk and the wall. Never resume inside it.
          if(u>5.19&&u<5.87&&v>1.24&&v<1.63)return barrier('书桌');
          if(g.willow.allowed(u,v,.276))return H.y;
          return barrier('家具')
       }
    }
    if(height>H.y-1.96&&u> -7.6&&u<15.221&&v> -2.89&&v<14.32)return barrier('扶手');
    if(!g.iris.legal(x,z))return barrier('拱廊');
    if(g.iris.exposed(x,z))kind='arcade';
    let y=x<-210&&x>-772&&z<36&&z> -467?bankHeight(x,z):road;
    const dock=access(x,z);
    if(dock)[kind,y]=dock;
    else if(inFarm(x,z)){
       if(packing(x,z)){kind='packing';y=yard+.023}
       else if(market(x,z)){kind='stall';y=yard}
       else kind='sunnybank'
    }
    else if(onDeck(x,z)){kind='landing';y=landing.y}
    else if(greenhouse(x,z)){kind='winter';y=road+.078}
    else if(abs(x-B.x)<B.border&&abs(z-B.z)<B.border){
       const r=hypot(x-B.x,z-B.z);
       if(r<B.border)y=road+(r<B.deck?B.rise:B.rim)
    }
    if(y<.82)return barrier('湖岸');
    const [w,e]=banks(z);
    if(x<=w&&strandZone(-z)&&w-x<12.39){
       y=strandY(-z,w-x);if(y<.704)return barrier('水边')
    }
    const bank=bankFloor(x,z,r);
    if(bank)[kind,y]=bank;
    else if(x>w-.854&&x<e+.854){
       if(z>.119+r+.062&&z<originWidth-.181-r-.062){
          kind='rail'
       }else{
          const [s,f]=link.uv(x,z);
          // A bank curves while a bridge end is straight. Overlap the
           // walk planes into each abutment so no sliver of rail blocks it.
           if(s>-2.8&&s<link.len+2.8&&abs(f)<link.half-.349-r){
             kind='bridge';y=link.level(s)
          }else{
             const l=x<w?(w-x):x>e?(x-e):0;
             const [W,E]=banks(z+.2);
             const safe=(r+.198)*hypot(1,x<w?(W-w)*5:(E-e)*5);
             if(l<safe)return barrier('河栏');
          }
       }
    }
    const list=grid.get(address(floor(x/cell),floor(z/cell)));
    if(list)for(let [name,F] of list)if(F(x,z,r))return barrier(name);
    if(!kind&&Math.abs(x-M.x)<27.2&&z>M.z+63.127&&z<M.z+92.723){
       const u=x-M.x,v=z-M.z;
       if(abs(u)<12.07&&v>69.22&&v<87.255)kind='meridian';
       else if(u>=12.07&&v>64.036&&v<74.092)kind='mailhall';
       else if(abs(u)<=27.12&&v>79.86&&v<90.916)kind='portico';
       y=road+.074
    }
    if(!kind&&x>M.x+26&&x<M.x+82&&z>M.z-66&&z<M.z+75){
       const u=x-M.x,v=z-M.z;
       if(inSuite(u,v)&&u<76.39)kind='eastshop';
       else if(inArcade(u,v))kind='eastwalk';
       if(kind)y=road+.074
    }
    if(!kind&&z< -1659){
       const seam=g.seam?.surface(x,z);
       if(seam)[kind,y]=seam
    }
    if(!kind&&g.cycleShop?.inside(x,z)){kind='portside';y=road+.062}
    if(!kind&&g.bookshop?.inside(x,z)){kind='books';y=road+.061}
    if(!kind&&x< -184&&z< -768)for(let hall of g.porticoes){
       if(abs(x-hall.F.x)+abs(z-hall.F.z)>38)continue;
       const [u,v]=hall.local(x,z);
       if(abs(u)<hall.r&&v> -hall.l&&v<2.213){kind=hall.museum?'liner':hall.music?'echo':'portico';y=road+.052;break}
    }
    if(!kind)kind='street';return y
 }
 function move(p,x,z){
    const h=probe(x,z,p.level,p.h);
    if(h==null||abs(p.h-h)>.53)return false;
    p.h=h;p.x=x;p.z=z;p.place=kind;return true
 }
 function step(p,u,v){
    const n=max(1,Math.ceil(hypot(u,v)/.127));
    u/=n;v/=n;let framed='';
    for(let i=0;i<n;i++){
       const x=p.x,z=p.z;
       if(move(p,x+u,z+v))continue;
       framed=reason;
       // Try the larger component, then the other. When walking along a
       // staircase or a skew quay this slides naturally against the rail.
       if(abs(u)>abs(v)){
          if(abs(u)>.00001&&move(p,x+u,z))continue;
          if(abs(v)>.00001)move(p,x,z+v)
       }else{
          if(abs(v)>.00001&&move(p,x,z+v))continue;
          if(abs(u)>.00001)move(p,x+u,z)
       }
    }
    return framed
 }
 return {probe,step,get kind(){return kind},get reason(){return reason}}
}
// A short route description and compass, never an invisible rail.
export function along(p,list=route){
 let distance=0,at=0,side=1e10,segment=0;
 for(let i=1;i<list.length;i++){
    const [x,z]=list[i-1],[X,Z]=list[i],dx=X-x,dz=Z-z,D=hypot(dx,dz);
    const k=clamp(((p.x-x)*dx+(p.z-z)*dz)/(D*D));
    const d=dist(p,x+dx*k,z+dz*k);
    if(d<side){side=d;at=distance+D*k;segment=i-1}
    distance+=D
 }
 return {distance,at,side,segment}
}
import {bankName,bankLabel} from './wind/edition.js';
export function neighbourhood(p){
 const {x,z,place,lvl}=p;
 if(place==='northseam')return ['北缝 · 花园路','NORTH SEAM   /   GARDEN LANE'];
 if(place==='jam')return ['花园路 8 号 · 邻居的厨房','GARDEN LANE   /   08'];
 if(place==='croft'||(z>=-1728&&z< -1658&&x> -260&&x< -227))return ['北缝 · 学校街','SCHOOL STREET'];
 if(place==='orchard')return ['北缝 · 大家的果园','NORTH SEAM   /   ALLOTMENTS'];
 if(place==='halt')return ['北缝小站','NORTH SEAM   /   HALT'];
 if(reachStudy&&z< -1827)return countryLabel(p);
 if(p.level==='cape')return [bankName,bankLabel];
 if(p.level==='garden112')return ['金塔 · 空中花园','MERIDIAN   /   112'];
 if(p.level==='glass')return ['金塔 · 环景厅','MERIDIAN   /   148'];
 if(p.level==='summit')return ['金塔 · 露天星台','MERIDIAN   /   ROOF'];
 if(place==='stall')return ['晴棚 · 路边自取摊','SUNNYBANK   /   STALL'];
 if(place==='packing')return ['晴棚 · 一号温室','SUNNYBANK   /   01'];
 if(place==='sunnybank')return ['晴棚农场','SUNNYBANK'];
 if(place==='portside')return ['白榆大道 · 街坊车铺','PORTSIDE   /   CYCLES'];
 if(place==='oldsteps')return ['旧港石阶','LINN   /   WATER STAIRS'];
 if(place==='quaywalk')return z< -980?['新城渡口 · 眺台','DUNE   /   UPPER']:['柳岸码头','WILLOW   /   QUAY'];
 if(place==='lowbank')return ['新城渡口 · 水边','DUNE   /   BY THE RIVER'];
 if(place==='margot')return ['玛戈餐馆','MARGOT   /   G'];
 if(place==='innstairs')return ['旅店 · 木楼梯','AURORA   /   INN'];
 if(place==='aurora')return ['河畔旅店 · 茶室','AURORA   /   II'];
 if(place==='guestriver')return ['河畔旅店 · 03 室','AURORA   /   III'];
 if(place==='books')return ['柳岸 · 借阅处','FOGLIGHT   /   WILLOW'];
 if(place==='home')return ['柳岸公寓','WILLOW   /   2F'];
 if(place==='meridian')return ['金塔 · 滨河门厅','MERIDIAN   /   G'];
 if(place==='boatshed')return ['镜湖 · 船木长廊','THE BOAT SHED'];
 if(place==='slip')return ['镜湖 · 借艇栈台','WEST LANDING'];
 if(place==='eastshop')return ['金塔 · 东廊店内','MERIDIAN   /   EAST'];
 if(place==='eastwalk')return ['金塔 · 东廊','EAST   WALK'];
 if(place==='mailhall')return ['金塔 · 住户信箱厅','MERIDIAN   /   EAST'];
 if(place==='stairs')return ['柳岸公寓 · 楼梯间','WILLOW   /   27'];
 if(place==='arcade')return x<I.x-5?['十四行诗旧书店','SONNET   /   BOOKS']:['鸢尾拱廊','IRIS   /   PASSAGE'];
 if(place==='liner')return ['星航展厅','DUNE   /   PORT OF LINN'];
 if(place==='echo')return ['潮汐档案室','PALE QUAY'];
 if(place==='rail')return ['旧港桥','OLD QUAY'];
 if(place==='bridge')return ['白榆长桥','ELM CROSSING'];
 if(z>87&&z<233&&x>=banks(z)[1]&&x<232)return ['柳岸花园','WILLOW GARDENS'];
 if(dist(p,pavilion.x,pavilion.z)<34)return ['西岸花房','THE ORANGERY'];
 if(x<-209&&abs(margin(x,z))<56)return ['镜湖','MIRROR LAKE'];
 if(x<banks(z)[0])return ['西岸林地','THE MEADOWS'];
 if(dist(p,M.x,M.door)<43)return z<M.door?['金塔 · 滨河门厅','MERIDIAN   /   G']:['金塔前庭','MERIDIAN   /   PLAZA'];
 // The southern approach includes the arrival mark, well beyond
 // the circle around the doors. Leave both side streets to Downtown.
 if(z>=M.door&&z<M.z+167&&abs(x-M.x)<29)return ['金塔前庭','MERIDIAN   /   PLAZA'];
 if(z< -916)return ['金塔区','DOWNTOWN'];
 if(dist(p,8.247,-614.514)<33.413)return ['钟园','THE DIALS'];
 if(z< -681)return ['新城大道','THE AVENUE'];
 if(z< -465)return ['长桥广场','THE FORUM'];
 if(z< -246)return ['河湾','THE REACH'];
 if(z< -31)return ['旧岸长街','RIVERSIDE'];
 return ['柳岸','WILLOW QUAY']
}
