const {sin,cos,PI,min,max,atan2,hypot}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x));
const ease=x=>x*x*(3-2*x);
const seated=new Set(['talk','listen','read','rest']);

// The promenade is across the existing railing. The city's shared rig
// handles bodies, faces, clothing, contact shadows and all three LODs.
// Route tuples are endpoint, pace, pause at the view, and local start time.
const promenade=[
 // A conversation through the old customs-house windows.
 [2,-95.713,4.136,-391.484,2.912,'listen'],
 [3,-94.183,4.136,-391.484,-2.834,'talk'],
 [5,-79.801,4.136,-391.498,3.094,'read'],
 [7,-84.814,4.126,-392.304,-.198,'rest'],
 [4,-91.48,4.126,-389.774,0,'stroll',[-83.895,-389.774,1.081,6.87,11.31]],
 // Picking flowers, comparing fruit and waiting for an order.
 [1,-144.614,1.864,-368.216,-2.822,'shop'],
 [6,-133.932,1.864,-368.313,3.094,'shop'],
 [5,-133.348,1.864,-370.671,-.175,'chat'],
 [0,-126.666,1.864,-368.069,2.967,'shop'],
 [7,-112.152,1.864,-370.293,-3.069,'shop'],
 // Independent trips along the two edges of the waterside walk.
 [3,-151.687,1.688,-361.209,0,'stroll',[-38.377,-361.209,1.103,8.761,41.728]],
 [0,-149.564,1.688,-359.964,0,'stroll',[-36.061,-359.964,1.392,9.718,102.173]],
 [4,-105.043,1.688,-380.371,0,'stroll',[-69.348,-380.371,1.246,4.662,24.387]],
 [1,-49.881,1.911,-367.842,2.566,'look'],
 // Two friends under the orchard and one walker near the sunken fountain.
 [2,-183.787,-1.694,-388.582,-.277,'talk'],
 [6,-184.464,-1.694,-388.591,.287,'listen'],
 [5,-172.8,-1.566,-375.715,0,'stroll',[-172.8,-357.797,.963,7.831,13.121]]
];

// Integrate the speed ramps analytically so feet, stride and location
// describe the same walk. At each end turn while standing still.
function promenadeActor([style,x,y,z,yaw,role,line],i){
 const chair=seated.has(role)?.526:0,phase=i*3.041;
 const dx=line?line[0]-x:0,dz=line?line[1]-z:0;
 const length=hypot(dx,dz),heading=atan2(dx,dz);
 const [,,pace=0,dwell=0,start=0]=line||[];
 const ramp=.847,run=pace?length/pace+ramp:0,leg=run+dwell;
 const period=pace?2*leg:31;
 return {
   name:'Portico '+(i+1),job:'local',style,chair,x,y,z,yaw,
   private:true,fixed:true,approach:true,itinerary:[x,z,dx,dz,y],speed:0,stride:0,offset:0,until:0,period,
   sample(t){
      const tick=((t+start)%period+period)%period;
      const chat=cos(t*.637+phase),turn=sin(t*.543+phase+cos(t*.326-phase));
      this.act='idle';
      this.lookYaw=.146*turn;
      this.lookPitch=.038*sin(.813*t+phase);
      if(line){
         const back=tick>=leg;
         const u=back?tick-leg:tick,v=clamp(run-u,0,ramp);
         const travel=u<ramp?.5*pace*u*u/ramp:u>run-ramp?length-.5*pace*v*v/ramp:pace*(u-.5*ramp);
         const pos=back?1-travel/length:travel/length;
         this.x=x+dx*pos;this.z=z+dz*pos;
         this.yaw=heading+(Number(back)+ease(clamp((u-run-.371*dwell)/1.627)))*PI;
         this.speed=pace*min(1,u/ramp,v/ramp);
         this.stride=back?length+travel:travel;
         this.act=this.speed>.005?'walk':chat>.34?'watch':'idle';
      }else if(role==='listen'||role==='talk'){
         this.lookYaw+=(role==='listen'?-.46:.492)*(i<4?1:-1);
         const speaking=cos(t*.873+i*.065);
         if(role==='talk'?speaking>.128:speaking<-.36)this.act='talk';
         else this.lookPitch+=.058*sin(2.71*t+phase)
      }else if(role==='read'){
         this.lookPitch+=.31+.096*chat;
         this.lookYaw-=.077
      }else if(role==='rest'){
         if(chat>.51)this.act='wrist'
      }else if(role==='shop'){
         this.lookPitch+=.226;
         if(chat>.208)this.act='wrist';
         else if(chat<-.764)this.act='talk'
      }else if(role==='chat'){
         if(chat<.143)this.act='talk';
         this.lookYaw-=.127
      }else if(role==='look'){
         this.act='watch';this.lookPitch-=.164
      }
      return this
   }
 }.sample(0)
}
export function approachCast(){
 return promenade.map(promenadeActor)
}
