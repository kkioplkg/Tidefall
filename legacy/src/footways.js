// Sweep a small set of pavement tracks, from the kerb to the shopfront.
// Minimise sideways movement and deviation from the crossing centre.
// Every chord still has to pass the full walking-capsule test. If an
// arcade is closed, turn the walker round, never bridge the missing path.
import {channels,stamp,stream} from './north-plan.js';
const {abs,hypot,max,min,ceil,round}=Math;
const offsets=[.146,.402,.792,1.167,1.589,2.037,2.475,2.896];
function fit(way,side,l,r,can,segment){
   const count=ceil((r-l)/1.625);
   if(count<12)return [];
   const step=(r-l)/count,span=offsets.map(o=>side*(way.r+o));
   const spans=way.stops.filter(s=>s[2]!=='cut'&&s[2]!=='walk');
   const intervals=[],point=(t,u)=>way.pos(t,u);
   let last=[];
   function select(){
      if(!last.length)return;
      let node=last.reduce((a,b)=>a.cost<b.cost?a:b);
      const track=[];
      while(node){track.push(node.point);node=node.prev}
      last=[];
      if(track.length<13)return;
      // Remove redundant collinear vertices. Keep an extra point near
      // each tangent so the walker starts looking along the new street.
      track.reverse();
      const fit=[track[0]];
      for(let i=1;i+1<track.length;i++){
         const a=track[i-1],b=track[i],c=track[i+1];
         if(abs(a[0]+c[0]-2*b[0])+abs(a[1]+c[1]-2*b[1])>.003)fit.push(b)
      }
      fit.push(track.at(-1));intervals.push(fit)
   }
   for(let i=0;i<=count;i++){
      const t=l+step*i;
      const cross=spans.some(([a,b])=>t>a-.44&&t<b+.44);
      const bridge=way.bridge&&t>way.bridge[0]-1.523&&t<way.bridge[1]+1.523;
      const opts=[];
      for(let n=0;n<span.length;n++){
         const u=span[n],v=offsets[n];
         if(bridge&&abs(u)>4.05)continue;
         const p=point(t,u);
         if(!can(...p))continue;
         const laneCost=bridge?.089*(abs(u)-3.75)**2:(v-2.037)**2*(cross?3.841:.262);
         opts.push({n,point:p,cost:laneCost,penalty:laneCost,prev:null})
      }
      let ok=[];
      if(last.length)for(let node of opts){
          const candidates=[];
          for(const p of last){
             const dm=offsets[p.n]-offsets[node.n];
             if(abs(dm)>step*.798)continue;
             const turn=dm-(p.prev?offsets[p.prev.n]-offsets[p.n]:0);
             const cost=node.penalty+p.cost+dm*dm*1.189+turn*turn*.653;
             candidates.push({cost,p})
          }
          candidates.sort((a,b)=>a.cost-b.cost);
          for(const choice of candidates){
             if(!segment(choice.p.point,node.point))continue;
             node.prev=choice.p;node.cost=choice.cost;ok.push(node);break
          }
      }
      if(!ok.length){select();ok=opts}
      last=ok
   }
   select();
   return intervals
}
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
const length=points=>points.reduce((r,p,i)=>i?r+dist(p,points[i-1]):0,0);
// Prefer one long outing on each side of a street before short errands.
// Routes from the canal with no footbridge are separate on either bank.
export function fitPavements(city,can,segment,make){
   const selected=[],more=[];
   const network=city.streets.ways;
   for(const [j,e] of network.entries()){
      const c=channels[e.bank];
      const spans=!c||e.bridge?[[e.a+2.619,e.b-2.619]]:
        [[e.a+2.619,c.x-c.w*.5-2.074],[c.x+c.w*.5+2.074,e.b-2.619]];
      for(const k of [-1,1]){
        for(const [i,span] of spans.entries()){
          const tours=fit(e,k,...span,can,segment);
          tours.sort((a,b)=>length(b)-length(a));
          for(let [b,points] of tours.entries()){
             if(length(points)<20.17)continue;
             const id=4400000+4096*j+512*(k+1)+i*256+b;
             if((id+j+i+b)%2)points.reverse();
             const line={id,way:e.id,points,key:stamp(city.seed,id),side:k};
             if(!b)selected.push(line);else more.push(line);
          }
        }
      }
   }
   more.sort((a,b)=>length(b.points)-length(a.points));
   const trails=[];
   for(let line of [...selected,...more]){
      if(trails.length===50)break;
      const {points,key,id,way,side}=line;
      const speed=1.057+stream(key)()*.439;
      if(make(id,'avenue','ground',points,length(points)>203?2:1,speed,{loop:false,width:.141})){
          trails.push({id,way,side,bends:points.length-2,length:length(points)})
      }
   }
   city.streets.trails=trails;
   return trails
}
export function motorway(points,ways){
   const [x,z]=points[0],[u,v]=points.at(-1),vertical=abs(x-u)<abs(z-v);
   return ways.some(e=>e.vertical===vertical&&abs(e.c-(vertical?x:z))<e.r+.441&&
      max(e.a,vertical?min(z,v):min(x,u))+21<min(e.b,vertical?max(z,v):max(x,u)))
}
