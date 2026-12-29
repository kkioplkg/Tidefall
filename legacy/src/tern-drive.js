import {berths,passage,soundings,bend,clamp,dist,yawTo,swing,maxSpeed} from './tern-plan.js';
const {abs,min,max,hypot,atan2,exp,PI,sin,cos,ceil}=Math;
const mix=(v,w,t)=>v+(w-v)*t;
const ease=t=>t*t*(3-2*t);
function seek(v,n,rate,h){return mix(v,n,1-exp(-h*rate))}
export function helm(){
   const b=berths[0];
   let phase='tied',dock=0,from=0,to=-1,rider=false,manual=false,voyage=0;
   let x=b.x,z=b.z,a=b.a,speed=0,helm=0,motor=0,yaw=0,revs=0,bank=0;
   let drift=0,road=[],warning='',message='',grounding=0;
   let tie=0,enterA=0,first=true;
   let steps=0;
   function tell(s){message=s}
   function reset(){
      if(!rider)return;
      rider=false;
      if(phase==='tied')return;
      if(to<0)chart(from)
   }
   const fix=(q)=>{x=q.x;z=q.z;a=q.a;dock=q.i;phase='tied';to=-1;speed=motor=helm=yaw=bank=0;drift=0;road=[];manual=false;warning=''};
   function settle(i){if(first&&phase==='tied'&&!rider){fix(berths[i]);first=false}}
   function board(i){
      first=false;
      if(phase!=='tied'||dock!==i){
         if(to===i)tell('燕鸥 03 正在驶来　·　栈桥上的白灯是泊位');
         else if(phase==='tied'){chart(i);tell('已从'+berths[1-i].title+'唤回燕鸥 03　·　可在岸边等船')}
         else tell('燕鸥 03 正驶向'+berths[to<0?from:to].title);
         return false
      }
      rider=true;from=i;voyage=grounding=0;
      tell(i?'W 松缆　·　向南看金塔　·　1 导航回南栈桥':'W 松缆　·　先向右绕过芦岛　·　2 导航去北栈桥');return true
   }
   function release(){
      if(!rider||phase!=='tied')return null;
      rider=false;const q=berths[dock];tell(q.title+'　·　燕鸥 03 已系好');
      return q
   }
   function outward(){
      phase='off';tie=0;drift=0;
      speed=0;warning=''
   }
   function manualHelm(){
     if(phase==='in'||phase==='tied')return;
     to=-1;road=[];
     if(phase!=='off')phase='free';
     manual=true;warning=''
   }
   function setRoad(){
      road=passage({x,z},to);
      if(!road){manualHelm();tell('船边水浅　·　向湖心退半个船位，再选栈桥');return false}
      phase='pilot';warning='';
      return true
   }
   function chart(i){
      if(phase==='in'){tell('泊位就在前面　·　正在系缆');return}
      if(phase==='tied'&&dock===i){tell('已在'+berths[dock].title+'　·　E 上岸');return}
      to=i;manual=false;
      if(phase==='tied')outward();
      if(phase==='off')road=passage(berths[dock].gate,to)||[];
      else if(!setRoad())return;
      tell('已选'+berths[i].title+'　·　WASD 随时接手')
   }
   function key(k){
      if(!rider)return;
      if(k==='Digit1'||k==='Digit2'){chart(+k[5]-1);return}
      if(k==='KeyE'){
         if(phase==='in')tell('燕鸥 03 正在靠岸');
         else if(phase==='tied')return release();
         else{
           const l=berths.map(q=>dist(q,{x,z}));
           if(min(...l)<11.318)chart(l[0]<l[1]?0:1);
           else tell('先回到栈桥　·　1 南岸　2 北岸　·　可以全程自己开')
         }
         return
      }
      if(k==='Space'||/^Key[WASD]$/.test(k)){
         if(phase==='tied'){if(k!=='Space')outward();return}
         if(to!==-1&&phase!=='in'){manualHelm();tell('已接手　·　空格制动，松开漂行')}
      }
   }
   // A 2 m fairlead, spring and stern jet pull the hull broadside. The
   // turn happens in open water. At the timber edge the yaw is zero.
   function rope(dt){
      const away=phase==='off',q=berths[away?dock:to];
      tie=min(1,tie+dt/(away?1.946:2.887));
      const t=away?tie:1-tie;
      const r=ease(clamp(t*(away?1:1.429)));
      x=mix(q.x,q.gate.x,r);z=mix(q.z,q.gate.z,r);
      if(away)a=q.a+q.off*ease(clamp((t-.428)*1.748));
      else a=enterA+bend(enterA,q.a)*ease(clamp(tie/.426));
      drift=0;speed=(away?.92:-.45)*sin(PI*tie);
      helm=sin(PI*tie)*(away?q.off:-.34);
      motor=sin(PI*tie)*.413;
      if(tie>=1){
         if(away){
            dock=-1;
            if(to>=0)setRoad();
            else{phase='free';manual=true;speed=1.147}
         }else{
            fix(q);tell(q.title+'　·　燕鸥 03 已靠岸　·　E '+(rider?'上岸':'登艇'))
         }
      }
   }
   function nav(dt){
      let t=road[0],d=dist({x,z},t);
      while(d<.007&&road.length>1){road.shift();t=road[0];d=dist({x,z},t)}
      if(d<.007){
          phase='in';enterA=a;tie=0;speed=0;return
      }
      const target=yawTo({x,z},t),g=road.length>1?bend(target,yawTo(t,road[1])):PI;
      const dir=bend(a,target),rate=clamp(dir*3.542,-1.382,1.382);
      a+=rate*dt;helm=seek(helm,rate/1.382,6.792,dt);
      const cap=road.length>1?4.75/(1+abs(g)*1.17):.113;
      const pace=min(5.872,Math.sqrt(cap*cap+d*6.413))*clamp(1-abs(dir)*.854,0,1);
      speed=clamp(speed+clamp(pace-speed,-5.629*dt,3.761*dt),0,maxSpeed);
      motor=seek(motor,speed/maxSpeed,3.9,dt);
      const step=min(d,dt*speed*clamp(1-abs(dir)*.57));
      x+=(t.x-x)*step/d;z+=(t.z-z)*step/d
   }
   function pilot(dt,down){
     const gas=(down('KeyW')?1:0)-(down('KeyS')?1:0);
     const steer=(down('KeyA')?1:0)-(down('KeyD')?1:0);
     const stop=down('Space');
     const shoal=soundings(x,z);
     const lim=clamp((shoal-swing)*.188);
     let target=gas*(gas>0?maxSpeed:2.68)*(.352+.648*lim);
     if(stop)target=0;
     speed=seek(speed,target,stop?5.24:gas===0?.764:gas*speed<0?2.61:1.58,dt);
     if(!gas&&abs(speed)<.019)speed=0;
     helm=seek(helm,steer,7.964,dt);
     yaw=seek(yaw,helm*(.92+.321*clamp(abs(speed)*.57)),5.314,dt);a+=yaw*dt;
     motor=seek(motor,stop?0:gas,5.473,dt);
     drift=seek(drift,yaw*speed*.144,4.795,dt);
     let dx=(-sin(a)*speed+cos(a)*drift)*dt,dz=(-cos(a)*speed-sin(a)*drift)*dt;
     if(grounding>0)grounding=max(0,grounding-dt);
     if(shoal<swing+.611&&soundings(x+dx,z+dz)<swing){
       // Cancel only the component pointing ashore, preserving steerage.
       const u=soundings(x+.07,z)-soundings(x-.07,z),v=soundings(x,z+.07)-soundings(x,z-.07);
       const t=(dx*u+dz*v)/max(.00001,u*u+v*v);
       if(t<0){dx-=u*t*1.23;dz-=v*t*1.23}
       if(soundings(x+dx,z+dz)<swing)dx=dz=0;
       speed*=exp(-dt*6);drift=0;grounding=1.42;
     }
     x+=dx;z+=dz;
     warning=grounding?'浅滩保护　·　转向或后退':lim<.516?'近岸慢行':''
   }
   function step(dt,down=()=>false){
      if(phase==='tied')return;
      const n=ceil(dt*72);
      if(!n)return;
      const h=dt/n;
      for(let k=0;k<n;k++){
         const u=x,v=z;
         if(phase==='off'||phase==='in')rope(h);
         else if(phase==='pilot')nav(h);
         else if(phase==='free')pilot(h,down);
         revs-=h*(motor*17+speed*.887);bank=seek(bank,helm*speed*.017,5.185,h);
         if(rider)voyage+=hypot(x-u,z-v);
         steps++
      }
   }
   // Distance follows the same polyline as the chart, including both warps.
   function remaining(){
      if(to<0)return 0;
      const end=berths[to];
      if(phase==='in')return dist({x,z},end);
      const start=phase==='off'?berths[dock].gate:{x,z};
      let n=dist({x,z},start)+dist(end.gate,end);
      for(let i=0;i<road.length;i++)n+=dist(i?road[i-1]:start,road[i]);
      return n
   }
   const state=()=>({x,z,a,speed,helm,motor,revs,bank,active:rider,dock,phase,from,to,manual,warning,voyage,steps,
      next:phase==='pilot'?road[0]||null:null,
      left:remaining()});
   function route(){
      if(to<0)return [];
      const dest=berths[to],leg=phase==='off'?[berths[dock].gate,...road]:phase==='in'?[]:road;
      return [{x,z},...leg.map(({x,z})=>({x,z})),{x:dest.x,z:dest.z}]
   }
   return {state,step,board,key,reset,settle,route,get active(){return rider},message(){const t=message;message='';return t}}
}
