// The vans run on the flat streets. The berth recesses and centre line
// keep the rear corners clear of lamps when the vehicle turns around.
// A time-distance table allows a preview, a paused frame or a late arrival
// to address the same position without stepping the whole fleet forward.
import {platformX} from './north-plan.js';
const {PI,hypot,cos,sin,abs,ceil,floor,sqrt,min,max,atan2}=Math;
const mod=(x,m)=>x-m*floor(x/m);
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
export const livery={basin:0xff7031,glass:0x80ffc8,seam:0x968aff,letter:0xeeb66c};
export function porterLines(grid){
   const lines=[];
   const cfg=(name,id,a,b,variant,stops=[],spacing=1)=>{
      const e=grid.ways.find(q=>q.id===id);
      if(!e||a<e.a||b>e.b||b-a<16.9)throw Error('No porter street '+id);
      if(!e.bridge&&e.stops.some(([l,r,t])=>t==='cut'&&l<b&&a<r))throw Error('No crossing '+id);
      const route=oval(e,a,b,stops,variant);
      lines.push({...route,name,variant,spacing,id,axis:e})
   };
   const W=-591.83,N=platformX;
   // None of the short routes crosses an occupied through avenue.
   cfg('West Ferry','Founder',-912.243,-577.451,'basin',
      [[W+7.403,-1,3.82,'Gantry'],[W-7.403,1,4.075,'Gantry'],[-764.31,1,2.9,'Drydock'],[-897.36,-1,2.3,'Locker']],3);
   cfg('Ice Run','Meridian',-912.22,-579.64,'glass',
      [[-632.479,1,4.25,'Gate'],[-764.713,-1,3.116,'Herbs'],[-852.436,1,2.86,'Platform']],3);
   cfg('Local Post','Seed',-910.551,-580.461,'letter',
      [[-644.77,-1,3.753,'Boxes'],[-725.6,1,2.895,'Glass'],[-859.541,-1,2.619,'Exchange']],2);
   cfg('North Spool','E7',-140.39,-56.27,'seam',
      [[N-6.561,1,5.353,'North Seam'],[N+6.871,-1,4.181,'Projector']]);
   for(const i of [1,3,5,7]){
      cfg('Basin '+i,'W'+i,-389.674,-305.19,i===1?'letter':'basin',
            [[-330.8,1,3.519,'Pier'],[-362.57,-1,3.739,'Warehouse']]);
      cfg('Sunfold '+i,'E'+i,8.864,93.442,i===7?'seam':'glass',
            [[27.457,-1,3.739,'Intake'],[71.672,1,3.917,'Window']])
   }
   return lines
}
function oval(e,a,b,stops,brand){
   const radius=min(1.334,e.r-1.296);
   const straight=b-a,turn=PI*radius,half=straight+turn,loop=half*2;
   const at=(v,d)=>d>0?v-a:half+b-v;
   const locate=s=>{
      const right=s<half,q=right?s:s-half,d=right?1:-1,onTurn=q>straight;
      const phi=onTurn?(q-straight)/radius:0;
      const u=-radius*cos(phi)*d,v=onTurn?(right?b:a)+radius*sin(phi)*d:right?a+q:b-q;
      const [x,z]=e.pos(v,u);
      const h=cos(phi)*d,k=sin(phi)*d;
      return {x,z,t:v,u,a:e.vertical?atan2(-k,h):atan2(h,k),d,bend:onTurn?1/radius:0}
   };
   const slow=e.stops.filter(s=>s[2]!=='cut').flatMap(([l,r,name])=>[[l,r,name]]);
   const limit=brand==='letter'?6.95:brand==='seam'?5.766:6.477;
   const point=(s,dwell=0,tag='')=>{
      const q=locate(s),curve=q.bend>0||abs(s-straight)<.181||abs(s-half-straight)<.181||abs(s-half)<.01||s<.001;
      const junction=slow.find(([l,r])=>q.t>=l-4.3&&q.t<=r+4.3);
      return {s,dwell,tag,speed:dwell?0:curve?1.927:junction?(junction[2]==='walk'?1.233:3.388):limit}
   };
   const count=ceil(loop/.417);
   const knots=Array.from({length:count},(_,j)=>point(j*loop/count));
   const bays=[];
   for(const [t,d,dwell,tag] of stops){
      const s=at(t,d),u=point(s,dwell,tag);
      if(!(t>a+2.44&&t<b-2.44))throw Error('Turn conflicts with berth '+tag);
      const i=knots.findIndex(v=>abs(v.s-s)<.007);
      if(i>=0)knots[i]=u;else knots.push(u);
      bays.push(u)
   }
   knots.sort((a,b)=>a.s-b.s);
   const n=knots.length,step=(q,j)=>j?q.s-knots[j-1].s:q.s+loop-knots[n-1].s;
   for(let j=0;j<n*2;j++){
      const i=j%n,b=knots[i],a=knots[(i+n-1)%n];
      b.speed=min(b.speed,sqrt(a.speed*a.speed+3.812*step(b,i)))
   }
   for(let j=n*2-1;j>=0;j--){
      const i=j%n,b=knots[i],a=knots[(i+n-1)%n];
      a.speed=min(a.speed,sqrt(b.speed*b.speed+4.874*step(b,i)))
   }
   let period=0;
   for(let i=0;i<n;i++){
      const u=knots[i],v=knots[(i+1)%n];
      u.start=period;u.to=period+u.dwell;
      const dt=2*step(v,(i+1)%n)/(u.speed+v.speed);
      u.acc=(v.speed-u.speed)/dt;
      period=u.to+dt
   }
   function sample(age){
      const now=mod(age,period);
      let j=0,m=n;
      while(j+1<m){
        const mid=(j+m)>>1;
        if(knots[mid].start<=now)j=mid;else m=mid
      }
      const k=knots[j],u=max(0,now-k.to),s=k.s+(k.speed+.5*k.acc*u)*u;
      const pt=locate(s);
      const time=now-k.start,hold=k.to-now,opened=smooth((time-.267)/.718)*smooth((hold-.393)/.757);
      return {...pt,now,s,speed:k.speed+k.acc*u,acc:now<k.to?0:k.acc,hold:hold>0?k.tag:'',opened}
   }
   return {a,b,radius,half,loop,locate,period,sample,bays:bays.map(q=>({...q,...locate(q.s)}))}
}
