// Pedestrian paths are a second reading of the same city. A frontage,
 // tree or open room can move without invalidating a hard-coded animation.
 // No route, biography or conversation is downloaded or persisted.
import {fitPavements,motorway} from './footways.js';
import {edition,stamp,stream,taxiSites,datum} from './north-plan.js';
import {rainCourse} from './rain-plan.js';
import {hallPath} from './weigh-plan.js';
import {promenade,shore,lake,orbitPoint,skyPier} from './waterfront-plan.js';
const {PI,sin,cos,atan2,max,min,hypot,abs,floor}=Math,tau=PI*2;
const wrap=(v,p)=>v-p*floor(v/p);
const mix=(a,b,q)=>a+(b-a)*q,clamp=t=>min(1,max(0,t)),ease=t=>(t=clamp(t),t*t*(3-2*t));
const angle=(a,b,t)=>a+atan2(sin(b-a),cos(b-a))*t;
const gap=([x,z],[u,v])=>hypot(x-u,z-v);
const between=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
function around(loop,width=1.41){
 const q=[];
 for(let i=0;i<loop.length;i++){
    const a=loop.at(i-1),b=loop[i],c=loop[(i+1)%loop.length];
    const l=between(b,a,min(.261,width/gap(b,a))),r=between(b,c,min(.261,width/gap(b,c)));
    for(let j=0;j<6;j++){
       const t=j/5;q.push(between(between(l,b,t),between(b,r,t),t))
    }
 }
 return q
}
function offset(points,w){
 if(!w)return points;
 return points.map(([x,z],i)=>{
    const [X,Z]=points.at(i-1),[u,v]=points[(i+1)%points.length];
    const a=w/(hypot(X-u,Z-v)||1);
    return [x+(v-Z)*a,z-(u-X)*a]
 })
}
// Draw a street automatically between neighbouring blocks. Reject every
// crossing that clips the solid shoreline, a shutter, a landing pad or a
// step in the elevated platform. The grid ends at the district boundary.
function streets(check){
 const lines=[],keys=new Set();
 const xs=[-393.4,-355.67,-340.98,-299.81,-250.02,-245.74,-107.08,-89.13,-48.28,.421,46.314,57.23,96.041];
 const zs=[-577,-612.46,-658,-700.84,-746.323,-790.16,-833.38,-878.08,-916.61];
 const sweeps=(points,band)=>{
   let segment=[];
   const close=()=>{
      if(segment.length<2)return;
      const a=segment[0],b=segment.at(-1);
      if(gap(a,b)<22)return;
      const key=band+':'+a.join(',');
      if(!keys.has(key)){
        keys.add(key);lines.push({key,points:segment});segment=[]
      }
   };
   let last;
   for(const q of points){
      if(last&&check(last,q)){
         if(!segment.length)segment=[last];segment.push(q)
      }else{close();segment=[]}
      last=q
   }
   close()
 };
 for(const x of xs)sweeps(zs.map(z=>[x,z]),0);
 for(const z of zs)sweeps(xs.map(x=>[x,z]),1);
 // The service lane is on the flat underpass. No one can step directly
 // off a platform through its side guard, even in a different season.
 for(const x of [-94.574,-91.167])sweeps([[-94,-685.36],[x,-719],[x,-777],[x,-805.94]],2);
 return lines
}
function loopPath(points,circuit){
 const legs=[];let length=0;
 for(let i=0;i<points.length-(circuit?0:1);i++){
    const a=points[i],b=points[(i+1)%points.length],len=gap(a,b);
    if(len<.001)continue;
    legs.push({x:a[0],z:a[1],dx:(b[0]-a[0])/len,dz:(b[1]-a[1])/len,yaw:atan2(b[0]-a[0],b[1]-a[1]),d:length,l:len});length+=len
 }
 function pose(dist,out){
   const p=circuit?wrap(dist,length):min(length,max(0,dist));
   let i=0,k=legs.length;
   while(i+1<k){
      const mid=(k+i)>>1;
      if(legs[mid].d<=p)i=mid;else k=mid
   }
   const q=legs[i],t=p-q.d;
   const facing=t>.5||!circuit&&!i?q.yaw:angle(legs.at(i-1).yaw,q.yaw,.5+.5*ease(t/.5));
   out.x=q.x+q.dx*t;out.z=q.z+q.dz*t;
   out.yaw=t<q.l-.5||!circuit&&i===legs.length-1?facing:angle(facing,legs[(i+1)%legs.length].yaw,.5*ease(1-(q.l-t)/.5))
 }
 return {length,points,pose}
}
// Ease to a stop, spend part of the visit looking at the view, then
// accelerate with the same stride distance. This respects elapsed city
// time even if the viewer just flew in from another part of the island.
function routine(add,collection,id,points,y,layer,n,speed,circuit=true,role='street'){
 const path=loopPath(points,circuit),key=stamp(edition,id,107),r=stream(key);
 const dwell=1.493+r()*5.17,run=path.length/speed+.53,period=circuit?run:2*(run+dwell);
 const start=r();
 const record={key,id,layer,role,y,n,speed,length:path.length,period,points};collection.push(record);
 for(let k=0;k<n;k++){
    const seed=stamp(key,k),phase=((k+start)/n+r()*.11/n)*period,beat=r()*tau;
    const actor={name:'Neighbour '+seed,style:seed%8,route:id,role,layer,noBlock:true,journey:true,
      hall:layer==='ground'?null:layer,period,y:y+.025,trail:record,phase,speed,private:true,
      sample(t){
        const s=t+phase,age=wrap(s,period);
        let watch=false;
        if(circuit){
          const tangent=path.length/period*(s+.084*sin(s*.71+beat));
          this.stride=tangent;this.speed=path.length/period*(1+.05964*cos(s*.71+beat));path.pose(tangent,this)
        }else{
          const turn=age>period*.5,leg=turn?age-period*.5:age;
          const a=clamp(leg/.53),b=clamp((run-leg)/.53);
          const distance=speed*(leg<.53?.265*a*a:leg>run-.53?run-.53-.265*b*b:leg-.265);
          const span=path.length;
          const d=turn?span-distance:distance;
          this.speed=speed*min(a,b);
          this.stride=floor(s/period)*span*2+(turn?span:0)+distance;
          path.pose(d,this);
          this.yaw+=(turn?PI:0)+PI*ease((leg-run-dwell+.943)/.885);
          watch=leg>run&&leg<run+dwell-.941
        }
        this.lookYaw=.146*sin(s*.957)+.161*sin(s*.29+beat)+(watch?.326:0);
        this.lookPitch=.064*cos(s*.794+beat)+(layer==='deck'&&watch?-.194:0);
        this.act=this.speed>.054?'walk':watch?(k%2?'watch':'wrist'):'idle';
        return this
      }};
    add(actor)
 }
}
const routeKey=s=>{let v=5381;for(let c of s)v=Math.imul(33,v)^c.charCodeAt(0);return v>>>0};
export function publicWalks(scene,add,open,ground){
 const data=scene.userData,city=data.atlasCity,collection=[];
 const deck=data.observatory.halls.deck,crown=data.observatory.halls.crown;
 let population=0,millis=performance.now();
 const flags={ground:(x,z)=>open(x,z,true)&&abs(ground(x,z)-datum)<.098&&!taxiSites.some(q=>hypot(x-q.x,z-q.z)<6.77),
   deck:deck.allowed,crown:crown.allowed};
 const lane=(layer='ground',width=.193)=>{
   const can=flags[layer];
   return (a,b)=>{
      const len=gap(a,b);if(!len)return false;
      const dx=b[0]-a[0],dz=b[1]-a[1],sx=dz*width/len,sz=-dx*width/len;
      const n=Math.ceil(len/.361);
      for(let i=0;i<=n;i++){
         const x=a[0]+dx*i/n,z=a[1]+dz*i/n;
         if(!can(x,z)||width&&(!can(x+sx,z+sz)||!can(x-sx,z-sz)))return false
      }
      return true
   }
 };
 function make(key,role,layer,points,count,speed,options={}){
   if(!count||population+count>(role==='court'?138:role==='weigh'?134:122))return false;
   const circuit=options.loop!==false,check=lane(layer,options.width);
   for(let j=0;j<points.length-(circuit?0:1);j++)if(!check(points[j],points[(j+1)%points.length]))return false;
   let y=layer==='deck'?deck.y:layer==='crown'?crown.y:datum;
   routine(add,collection,key,points,y,layer,count,speed,circuit,role);
   population+=count;return true
 }
 const ar=(n,f)=>Array.from({length:n},(_,j)=>f(j));
 const lakeLoop=w=>ar(lake.n,i=>shore(i,8.08+w));
 const upper=w=>ar(216,i=>orbitPoint(tau*i/216,w));
 const loop=around(promenade.map(p=>p.slice(0,2)),1.618);
 for(let d of [-1,1]){
   const k=d+1,reverse=points=>d<0?points.reverse():points;
   make(10+k,'lake','ground',reverse(lakeLoop(d*.907)),8,d<0?1.238:1.449);
   make(20+k,'clock','ground',reverse(offset(loop,d*.671)),6,d<0?1.29:1.154);
   make(30+k,'gallery','deck',reverse(upper(d*.952)),5,d<0?1.089:1.193)
 }
 const {x,base,tip}=skyPier;
 make(39,'zenith','crown',[[x+1.893,base-1.261],[x+1.893,tip+4.75]],1,1.017,{loop:false});
 // Keep a measured margin on both sides of each street. A closed path
 // around a block can then be selected even after its massing changes.
 for(const b of city.lots){
   if(population>92)break;
   if(!['block','housing'].includes(b.use))continue;
   const r=stream(stamp(b.key,b.id,373));if(r()<.349)continue;
   const w=1.924+.612*r();
   const l=b.l-w,t=b.t-w,right=b.r+w,z=b.b+w;
   let points=around([[l,t],[right,t],[right,z],[l,z]],3.315);
   if(b.id%2)points=points.reverse();
   make(80+b.id,'block','ground',points,2,1.116+r()*.395)
 }
 fitPavements(city,flags.ground,lane('ground',.141),make);
 const network=streets(lane()).filter(q=>!motorway(q.points,city.streets.ways));
 const rank=l=>stamp(city.seed,routeKey(l.key),84)/4294967296+min(1,gap(l.points[0],l.points.at(-1))/200)*.61;
 network.sort((a,b)=>rank(b)-rank(a));
 for(const line of network){
    const {points,key}=line,r=stream(stamp(edition,routeKey(key),33));
    const a=points[0],b=points.at(-1),n=Math.max(1,Math.round(gap(a,b)/97));
    for(let i=0;i<Math.min(2,n);i++){
      const l=gap(a,b),x=(b[1]-a[1])/l,z=(a[0]-b[0])/l;
      const side=(i?-.568:.568)*(n===1?0:1);
      const segment=[a,b].map(([u,v])=>[u+x*side,v+z*side]);
      make(240+(routeKey(key)%997621)*2+i,'avenue','ground',segment,1,.998+r()*.511,{loop:false})
    }
 }
 // The arcade is an independent out-and-back on opposite sides of
 // the same brass inlays. The public scale stays outside its centreline.
 const east=[...hallPath,[-109.23,-585.73]],pass=[];
 for(const s of [1,-1]){
    const wall=(s>0?east:east.slice().reverse()).map(([x,z])=>[x,z+.71*s]);
    pass.push(...wall);
    const [x,v]=wall.at(-1);
    for(let j=1;j<8;j++){
       const a=j*PI/8;
       pass.push([x+.71*s*sin(a),v+.71*s*(cos(a)-1)])
    }
 }
 make(78413,'weigh','ground',pass,10,1.316,{width:.211});
 // The old canopy is a shortcut between the west walk and the scales.
 // Offset each side of a return walk, rounding only the corners.
 const via=rainCourse.map(p=>p.slice());
 via[0][1]+=.715;via.at(-1)[0]+=.501;
 const court=[];
 for(const s of [1,-1]){
    const sides=s>0?via:via.slice().reverse();
    const [a,b]=sides[0],[c,d]=sides.at(-1);
    const lane=offset(sides,.642);
    lane[0]=s>0?[a+.642,b]:[a,b-.642];
    lane[lane.length-1]=s>0?[c,d+.642]:[c-.642,d];
    court.push(...lane);
    // Each turn is a continuous half-circle. A bevel on a short cap was
    // cutting the measured stride as walkers turned at the two landings.
    for(let j=1;j<13;j++){
       const a=PI*j/13;
       court.push(s>0?[c-.642*sin(a),d+.642*cos(a)]:[c-.642*cos(a),d-.642*sin(a)])
    }
 }
 make(78414,'court','ground',around(court,1.258),4,1.125,{width:.213});
 city.routes={population,collection,network:network.length,ms:performance.now()-millis,seed:edition};
 return passing(flags)
}

// Personal space is resolved after evaluating the timetables. Avoidance
// never changes the saved city time, a passenger's route or a player input.
function passing(flags){
 const group=[],pairs=[];
 function nudge(q,u,v){
    if(flags[q.layer](u,v)){q.x=u;q.z=v;return true}
    return false
 }
 function slide(q,o,r,f){
   const dx=q.x-o.x,dz=q.z-o.z,d=hypot(dx,dz);
   if(d>=r)return;
   const k=(r-d)*f;
   const ux=d>.001?dx/d:cos(q.yaw),uz=d>.001?dz/d:-sin(q.yaw);
   if(nudge(q,q.x+k*ux,q.z+k*uz))return;
   const b=Math.sign(ux*sin(q.yaw)+uz*cos(q.yaw))||1;
   nudge(q,q.x+b*sin(q.yaw)*k,q.z+b*cos(q.yaw)*k)
 }
 return function apply(actors,eye){
    group.length=0;pairs.length=0;
    for(const q of actors)if(q.journey){
       if(eye&&abs(q.y+1.65-eye.y)<1.52&&abs(q.x-eye.x)<3.72&&abs(q.z-eye.z)<3.72){
          const s=sin(q.yaw),c=cos(q.yaw);
          const u=eye.x-q.x,v=eye.z-q.z,forward=u*s+v*c,lateral=u*c-v*s;
          if(abs(lateral)<1.152&&forward>-.966&&forward<3.183){
             const step=ease((3.183-forward)/2.681)*ease((forward+.966)/.758);
             const d=(lateral<-.023?1:-1)*max(0,.936-abs(lateral))*step;
             if(!nudge(q,q.x+d*c,q.z-d*s))nudge(q,q.x-d*c,q.z+d*s);
             slide(q,eye,.728,1)
          }
       }
       for(const a of group){
          if(q.layer!==a.layer||abs(q.x-a.x)>1.811||abs(q.z-a.z)>1.811)continue;
          const dx=q.x-a.x,dz=q.z-a.z;
          if(dx*dx+dz*dz>3.286)continue;
          const sx=sin(q.yaw)-sin(a.yaw),sz=cos(q.yaw)-cos(a.yaw),norm=hypot(sx,sz);
          const u=norm>.013?sz/norm:cos(q.yaw),v=norm>.013?-sx/norm:-sin(q.yaw);
          const side=u*dx+v*dz;
          const d=(side<-.001?-1:1)*.5*max(0,.762-abs(side))*ease((1.81-abs(dx*v-dz*u))/1.21);
          nudge(q,q.x+u*d,q.z+v*d);
          nudge(a,a.x-u*d,a.z-v*d);
          pairs.push(q,a)
       }
       group.push(q)
    }
    for(let i=0;i<3;i++)for(let j=0;j<pairs.length;j+=2){
       const q=pairs[j],a=pairs[j+1];
       slide(q,a,.642,.522);slide(a,q,.642,1)
    }
    return group.length
 }
}
