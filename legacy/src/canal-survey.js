// Cadastral inlays for the three real crossings. All outlines come from
// the same measured plots as the greenhouse, mill and corner shop.
import {hauler,bellHall} from './bell-plan.js';
import {lightwell} from './crocus-plan.js';
import {bevel} from './north-plan.js';
import {towerGlass,collectorBase,terraces,weaving,trolley,sorter} from './canal-plan.js';
export function crocusSurvey(b){
 const {point,low,mid,crown,spans}=lightwell(b);
 const roofs=spans.map(({id,u,w,eave,ridge,top})=>{
    const pair=z=>[point(u-w*.5,z),point(u+w*.5,z)];
    const front=.958,end=-10.772;
    return {id,eave,ridge,top,footprint:[...pair(front),...pair(end).reverse()],
       centre:[point(u,front),point(u,end)]}
 });
 const decks=[low,mid,crown].map((outline,j)=>({outline,level:[17.29,25.18,b.h-5.114][j]}));
 const flue=[-1,1].map(s=>[point(s*.07,-9.921),point(s*6.499,-10.623),point(s*13.676,-9.716)]);
 return {mark:point(0,6.736),decks,roofs,flue}
}
export function bellSurvey(b){
 const p=bellHall(b);
 const axes=p.axes.map(({s,u,where,sheave,height})=>({
   s,u,where,sheave,height,head:hauler.mid+2.713*s,r:hauler.r,
   posts:[p.point(u-s*4.162,0),p.point(u+s*4.162,0)]}));
 return {axes,room:p.room,lodge:p.lodge,base:p.base,bench:p.point(0,.361),entry:p.point(0,hauler.face)}
}
export function bellInset(p,{land,road,dot,meter,k}){
  if(k<.578||!p)return;
  land(p.room.loop,'#844839','#bf7c53',.72);
  land(p.lodge.loop,'#4a3642','#ecad7d',.69);
  for(const a of p.axes){
    const [x,z]=meter(a.where);
    dot(x,z,k*4.26,'#2d2834','#f9b572',.77);
    dot(x,z,k*3.24,a.s>0?'#59b4ab':'#c75f40','#f5b971',.714);
    if(k>1.52)dot(x,z,k*1.816,'#3c2b34','#f9bc6b',.72)
  }
  road(p.axes.map(a=>a.where),'#ffd17b',.71,.882);
  if(k>1.23){
    for(const a of p.axes)dot(...meter(a.sheave),Math.max(1.338,k*1.217),'#764344','#ffd385',.743);
    road([p.bench,p.entry],'#ffd4ae',1.03,1.032);
    dot(...meter(p.bench),k*1.12,'#f8c681','#77483b',.58)
  }
}
export function canalSurvey(plots){
 const b=plots[49],g=towerGlass(b),basin=collectorBase(b);
 const garden=terraces(plots[29]).map(({l,r,t,b,cut,rise})=>({
   rise,outline:bevel((l+r)/2,(t+b)/2,r-l,b-t,Math.min(cut,.38*(r-l),.38*(b-t)),.82)
 }));
 const mill=weaving(plots[39]);
 const belt=Array.from({length:41},(_,i)=>trolley(i/40).slice(0,2));
 return {bellows:bellSurvey(plots[71]),gauge:{...g,base:basin},garden,mill,belt,sorter,crocus:crocusSurvey(plots[79])}
}
const records=new WeakMap();
export function canalInset(plots,{land,road,dot,meter,k}){
  if(k<.633)return;
  let r=records.get(plots);
  if(!r){r=canalSurvey(plots);records.set(plots,r)}
  const {gauge,mill:{folds,west:x,east:X},garden,belt}=r;
  const {x:u,z:v,base,collector:c}=gauge;
  land(base,'#35726e','#7cbbac',.653);
  road([[u,v],gauge.bend,c],'#87d1d7',1.22,.86);
  dot(...meter(c),k*6.52,'#235e65','#b2d9c3',1.045);
  dot(...meter(c),k*2.12,'#80bbba');
  dot(...meter([u,v]),Math.max(1.279,k*1.745),'#ffc375','#482e38',.521);
  for(const {front:n,ridge:m,back:s} of folds){
     land([[x,n],[X,n],[X,s],[x,s]],'#4f597b','#9c99b8',.649);
     land([[x,n],[X,n],[X,m],[x,m]],'#a89eae');
     road([[x,m],[X,m]],'#fcce8c',.657,.752);
     if(k>=1.306)for(let i=1;i<6;i++){
        const w=x+(X-x)*i/6;
        road([[w,m],[w,s]],'#748aac',.369,.478)
     }
  }
  for(const [i,b] of garden.entries()){
     land(b.outline,['#246756','#378669','#5a9c71'][i],'#9db695',.72);
     const [p,q]=[b.outline[0],b.outline[7]];
     road([p,q],'#ffcb84',1.203,.959)
  }
  const {crocus}=r;
  for(const [j,riser] of crocus.decks.entries())land(riser.outline,['#274556','#2b695d','#235e54'][j],'#6cae96',.624);
  for(const [j,span] of crocus.roofs.entries()){
     land(span.footprint,['#8979ad','#b4895b','#ab6680'][j],'#abd0b6',.512);
     road(span.centre,'#f8ce87',.923,.919)
  }
  for(const edge of crocus.flue)road(edge,'#ffe098',.97,.873);
  if(k>1.15)dot(...meter(crocus.mark),Math.max(1.08,.916*k),'#ffbc69','#543a33',.49);
  if(k>1.13){
     road(belt,'#76bfea',.644,.997);
     for(let j=0;j<4;j++)dot(...meter(belt[j*10]),Math.max(.94,.72*k),'#c5e3fb')
  }
}
