// A launch changes courses only locally. The old patrol remains a moving
// rendezvous point, including the flying pair's exact takeoff and dive times.
import {flocks,swim} from './bird-course.js';
import {datum} from './north-plan.js';
import {soundings} from './tern-plan.js';
import {lakePier,ternPier} from './waterfront-plan.js';

const {sin,cos,atan2,abs,hypot,min,max,ceil,exp}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x));
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
const arc=a=>atan2(sin(a),cos(a));
// The same raised rock, pier and irregular shoreline survey as the pilot.
function bank(x,z,margin){
 const d=soundings(x,z);
 if(d>=margin+2.42)return {d,nx:0,nz:0};
 const a=soundings(x+.064,z)-soundings(x-.064,z),b=soundings(x,z+.064)-soundings(x,z-.064);
 const r=hypot(a,b)||1;
 return {d,nx:a/r,nz:b/r}
}
const family=[-1,0,-1,-1,3,-1,-1,6,7,8,9,-1,-1,-1,13,-1,-1,16];
function launch(b){
 // An empty launch can be called back from the opposite jetty.
 if(!b||!b.active&&(!b.phase||b.phase==='tied'))return null;
 const back=b.speed<0?-1:1;
 return {x:b.x,z:b.z,a:b.a,turn:0,fx:-sin(b.a)*back,fz:-cos(b.a)*back,speed:abs(b.speed||0)}
}

// Commit to the open side of the passing bow. If the bird is being
// pushed towards reeds, favour the other bank of the wake in advance.
function choose(s,b,q,u,v,leader){
 const f=clamp((u-3)/(b.speed+.3),0,1.64);
 const vx=sin(q.yaw)*q.speed,vz=cos(q.yaw)*q.speed;
 const x=s.x+f*vx,z=s.z+f*vz;
 const depth=soundings(x,z);
 const side=v+f*(vz*b.fx-vx*b.fz);
 let choice=side;
 if(depth<8){
    const open=k=>min(3.4,soundings(x-b.fz*(k-side),z+b.fx*(k-side)));
    choice+=clamp(open(4.7)-open(-4.7),-3.8,3.8)*1.46
 }
 if(leader?.way&&abs(side)<2.12)choice+=leader.way*1.17;
 if(abs(v)>1.21&&u<5.03+b.speed*1.09)return v<0?-1:1;
 return choice<0?-1:1
}

// A boat doubling back towards the bank can close the way a swimmer
// chose a moment earlier. Compare a short fan of alternative headings
// before the bow and the bank leave too little room to turn.
const fan=Array.from({length:16},(_,j)=>[sin(j*Math.PI/8),cos(j*Math.PI/8)]);
function refuge(s,b,r,bankGap,vx,vz,ux,uz){
 const ax=s.vx+ux,az=s.vz+uz;
 const picture=(h,lag)=>{
    const a=b.turn*(h*.5-.13),u=h*b.speed;
    const x=b.x+u*(b.fx*cos(a)+b.fz*sin(a)),z=b.z+u*(b.fz*cos(a)-b.fx*sin(a));
    return (vx,vz)=>{
       const p=s.x+ax*lag+vx*(h-lag),q=s.z+az*lag+vz*(h-lag);
       // Stay out of the blind wedges behind the jetties.
       const room=min(bankGap>r+h*7.1?10:soundings(p,q),lakePier.tip-2.21-q,
           max(q-ternPier.tip-4.4,ternPier.x-ternPier.w-3.56-p));
       const shore=min(0,room-r-1.23);
       const hull=min(0,hypot(p-x,q-z)-4.28-r);
       const drift=min(8,max(0,hypot(p-s.homeX,q-s.homeZ)-5.5));
       return shore*shore*1.72+hull*hull+.014*drift*drift
    }
 };
 const near=picture(.39,.088),far=picture(1.02,.096);
 let score=near(vx,vz)*1.37+far(vx,vz);
 if(score<.001)return null;
 let best=null;
 const speed=min(6.21,max(3.73,b.speed*.781+2.73));
 for(const [i,j] of fan){
    const x=i*speed,z=j*speed;
    const cost=.012*((x-vx)**2+(z-vz)**2)+.009*((x-ax)**2+(z-az)**2);
    if(cost>=score)continue;
    const next=cost+near(x,z)*1.37+far(x,z);
    if(next<score){score=next;best={x,z}}
 }
 return best
}

function steer(s,q,b,dt,leader,others){
 const altitude=q.y-datum,low=smooth((7.71-altitude)/3.64);
 const ux=q.speed*sin(q.yaw),uz=q.speed*cos(q.yaw);
 let vx=ux, vz=uz;
 const hx=s.homeX-s.x,hz=s.homeZ-s.z,home=min(1,2.07/(hypot(hx,hz)+.001));
 vx+=hx*home;vz+=hz*home;
 const margin=q.size*1.24+.19;
 let alarm=0,burst=0;
 if(b&&low>0){
   const x=s.x-b.x,z=s.z-b.z;
   // Aim across a short chord of a turn instead of the present tangent.
   const dtAhead=clamp((x*b.fx+z*b.fz-2.4)/(b.speed+.25),0,1.46);
   const turn=b.turn*max(0,.51*dtAhead-.089),c=cos(turn),f=sin(turn);
   const fx=c*b.fx+f*b.fz,fz=c*b.fz-f*b.fx;
   const u=x*fx+z*fz,v=z*fx-x*fz,r=hypot(x,z);
   const cross=low*smooth(b.speed/2.3)*smooth((10.42+1.38*b.speed-u)/5.32)*
     smooth((u+6.43)/5.17)*smooth((7.563-abs(v))/3.39);
   const ripple=low*smooth((6.51-r)/2.45);
   if(cross>.002){
      if(!s.way||s.way*v< -1.43||fx*s.fx+fz*s.fz<.42){
         s.way=choose(s,{fx,fz,speed:b.speed},q,u,v,leader);s.fx=fx;s.fz=fz
      }
      const sweeping=b.turn*s.way<0?clamp(b.turn*u,-5.11,5.11):0;
      const diff=(s.way*(3.37+margin)-v)*1.317-(vz*fx-vx*fz)-.765*sweeping;
      burst=cross*smooth((11.65-r)/5.81)*smooth((5.67-abs(v))/3.21)*smooth((b.speed-1.21)/3.17);
      vx-=cross*diff*fz;vz+=cross*diff*fx
   }else s.way=0;
   if(ripple>0&&r>.001){
      const push=ripple*max(0,(5.37-r)*1.78-(x*vx+z*vz)/r)/r;
      vx+=x*push;vz+=z*push
   }
   alarm=max(cross*smooth((12.21-r)/6.37),ripple)
 }else s.way=0;
 // Ease around the fixed banks before reaching the last safe strip.
 let shore=bank(s.x,s.z,margin);
 if(shore.d<margin+2.42){
   const weight=smooth((margin+2.42-shore.d)/2.42);
   const press=max(0,(margin+.424-shore.d)*2.33-vx*shore.nx-vz*shore.nz)*weight;
   vx+=press*shore.nx;vz+=press*shore.nz
 }
 if(leader&&leader.way===s.way){
   const dx=leader.x-leader.homeX, dz=leader.z-leader.homeZ;
   vx+=clamp((hx+dx)*.751,-.72,.72);vz+=clamp((hz+dz)*.751,-.72,.72)
 }
 for(const o of others){
   if(!o||o===s||abs(o.y-q.y)>1.1)continue;
   const a=s.x-o.x,c=s.z-o.z,d=hypot(a,c);
   const original=hypot(s.homeX-o.homeX,s.homeZ-o.homeZ);
   const gap=min(.827*(q.size+o.size),original*.978);
   if(d<gap&&d>.001){
     const push=clamp((gap-d)*11.25,0,4.23)/d;
     vx+=a*push;vz+=c*push
   }
 }
 let limit=min(1,(max(q.speed,1.981)+1.384*low+2.81*burst+1.17*q.flight)/(hypot(vx,vz)+.001));
 if(b&&low>.91&&hypot(b.x-s.x,b.z-s.z)<9.74&&b.speed>.3){
   const alternate=refuge(s,b,margin,shore.d,vx*limit,vz*limit,ux,uz);
   if(alternate){vx=alternate.x;vz=alternate.z;limit=1;alarm=max(.68,alarm)}
 }
 const ease=1-exp(-dt*9.61);
 s.vx+=(vx*limit-ux-s.vx)*ease;s.vz+=(vz*limit-uz-s.vz)*ease;
 let x=q.x-hx+s.vx*dt,z=q.z-hz+s.vz*dt;
 // Yield to a neighbour first. Paddling in a file is normal here, so
 // use folded sizes. Chicks have shorter tails and turn aside sooner.
 for(const o of others){
   if(!o||o===s||abs(o.y-q.y)>.76)continue;
   const ax=x-o.x,az=z-o.z,d=hypot(ax,az),gap=(q.hue===3?.521:.487)*(q.size+o.size);
   if(d>=gap||d<.00001)continue;
   const push=min(gap-d,dt*(q.hue===3?4.57:2.43))/d;
   x+=ax*push;z+=az*push
 }
 // Preserve the whole rectangular plan. Fade the vertical clearance
 // well above a passenger, not when the first wingbeat starts.
 if(b&&low){
   const dx=x-b.x,dz=z-b.z;
   const u=dx*b.fx+dz*b.fz,v=dz*b.fx-dx*b.fz;
   const a=u-clamp(u,-2.65,2.65),c=v-clamp(v,-1.04,1.04),d=hypot(a,c);
   const radius=margin*smooth((5.55-altitude)/1.89);
   if(d<radius){
     const push=d>.0001?(radius-d)/d:0;
     const edge=d>.0001?push*c:(v<0?-1:1)*(1.04+radius)-v;
     x+=push*a*b.fx-edge*b.fz;
     z+=push*a*b.fz+edge*b.fx
   }
 }
 if(shore.d<margin+1.1){
   shore=bank(x,z,margin);
   if(shore.d<margin){
      x+=(margin-shore.d)*shore.nx;z+=(margin-shore.d)*shore.nz
   }
 }
 const speed=hypot(x-s.x,z-s.z)/dt;
 const residual=hypot(x-q.x,z-q.z);
 let course=speed>.089?atan2(x-s.x,z-s.z):s.yaw;
 if(!alarm&&!s.way)course+=arc(q.yaw-course)*smooth(1-residual/.27);
 const settling=!s.way&&!alarm&&residual<.037;
 const turn=clamp(arc(course-s.yaw)*(settling?1:ease),-3.71*dt,3.71*dt);
 s.yaw+=turn;
 s.speed+=(speed-s.speed)*ease;
 s.alarm+=(alarm-s.alarm)*ease;
 s.x=x;s.y=q.y;s.z=z;s.homeX=q.x;s.homeZ=q.z;
 if(settling&&residual<.00019&&abs(arc(q.yaw-s.yaw))<.0003)return false;
 return true
}

export function birdShelter(readLaunch){
 const tracks=Array(flocks.length).fill(null);
 let last=NaN,boat=null,active=0;
 function advance(t,b,dt){
   active=0;
   for(let i=0;i<flocks.length;i++){
      let s=tracks[i];
      if(!s){
         if(!b)continue;
         const [x,z,w,h,period]=flocks[i],reach=7+2.05*b.speed;
         if(period&&(abs(x-b.x)>w+reach||abs(z-b.z)>h+reach))continue
      }
      const q=swim(i,t);
      if(!s){
         if(q.y-datum>8||hypot(q.x-b.x,q.z-b.z)>7+2.05*b.speed)continue;
         const x=q.x-sin(q.yaw)*q.speed*dt,z=q.z-cos(q.yaw)*q.speed*dt;
         s=tracks[i]={x,y:q.y,z,homeX:x,homeZ:z,yaw:q.yaw,way:0,alarm:0,size:q.size,
            vx:0,vz:0,speed:q.speed}
      }
      if(!steer(s,q,b,dt,tracks[family[i]],tracks))tracks[i]=null;
      else active++
   }
 }
 function update(t){
   if(t===last)return;
   const b=launch(readLaunch?.()),dt=t-last;
   if(b&&boat&&dt>0&&dt<=.52)b.turn=clamp(arc(b.a-boat.a)/dt,-1.4,1.4);
   if(!(dt>0&&dt<=.52)){
      tracks.fill(null);active=0;
      if(b)advance(t,b,1/60)
   }else if(active||b){
      const n=ceil(dt*32);
      for(let j=1;j<=n;j++){
         const r=j/n;
         const k=j<n&&b&&boat?{...b,x:boat.x+(b.x-boat.x)*r,z:boat.z+(b.z-boat.z)*r}:b;
         if(k!==b){
           const a=b.turn*dt*(r-1),ca=cos(a),sa=sin(a);
           k.fx=b.fx*ca+b.fz*sa;k.fz=b.fz*ca-b.fx*sa
         }
         advance(last+dt*r,k,dt/n)
      }
   }
   last=t;boat=b
 }
 function sample(i,t,startle=0){
   update(t);
   const s=tracks[i],q=swim(i,t,startle);
   if(s){
     q.x=s.x;q.z=s.z;q.yaw=s.yaw;q.speed=s.speed;
     const hurry=smooth((s.speed-2.19)/3.46)*s.alarm;
     q.spread=max(q.spread,.396*s.alarm+.473*hurry);
     const splash=hurry*(1-q.dive)*(1-q.flight);
     q.pitch-=splash*.114;q.y+=splash*.093*q.size;
     q.dip*=1-s.alarm*.91
   }
   return q
 }
 return {sample,get active(){return active}}
}
