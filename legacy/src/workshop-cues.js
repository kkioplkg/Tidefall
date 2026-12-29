// A latch, a pan, a trolley. These are short, local impacts tied to
// the game clock. Opening M stops the motion, so a brake cannot land
// while the drive is frozen behind the map. No audio runs on a timer.
const {sin,cos,hypot,min,max}=Math;
export function workshopCues({rustle,note}){
 let job=null,serial=0,last=null,played=0;
 const stop=()=>{job=null};
 function start(type,t,near,far,period){
    const points=type==='points'?[
       [0,'grip',near],[.123,'roller',far],
       [period-.219,'pin',near],[period,'seat',far]
    ]:[
       [0,'tray',near],[.116,'beans',near],[.543,'runner',far],[period,'catch',far]
    ];
    job={when:t,points,next:0};serial++
 }
 function tick(p,t,at,zone){
    if(!job)return;
    const dt=t-job.when;
    if(zone!=='ground'||p.film||dt<0||dt>3){stop();return}
    // Scheduling on a cold audio device can yield the same currentTime
    // for several simulation frames. Preserve the gap between impacts.
    job.epoch??=max(0,at-dt);
    while(job.next<job.points.length){
       const [when,kind,[x,y,z]]=job.points[job.next];
       if(dt<when)break;
       job.next++;
       if(dt-when>.317)continue;
       const dx=x-p.x,dz=z-p.z;
       const dist=hypot(dx,dz,y-p.y);
       if(dist>28)continue;
       const f=1/(1+(dist/13.74)**2);
       const pan=max(-.82,min(.82,(dx*cos(p.a)-dz*sin(p.a))/max(dist,2)));
       const a=max(at,job.epoch+when)+.005+dist/343;
       const hit=(hz,amp,r,decay=.084,attack=.002,bias=0)=>rustle(hz,r,amp*f,decay,a+bias,pan,attack);
       const thud=(hz,end,amp,d)=>note(hz,amp*f,d,a,pan,end,.002);
       if(kind==='grip'){
          hit(734,.154,2.23);hit(2472,.131,2.663,.059,.003,.029)
       }else if(kind==='roller'){
          hit(169,.272,.97,.733,.108);hit(662,.159,1.267,.797,.212);hit(803,.146,2.27,.286,.049,.623)
       }else if(kind==='pin'){
          hit(2705,.226,1.451,.049);hit(1326,.179,3.271,.073);
          thud(802,429,.041,.076)
       }else if(kind==='seat'){
          hit(391,.324,.812,.271);hit(1218,.218,1.478,.173);
          thud(197,78,.113,.209);hit(1836,.162,2.188,.103,.003,.041)
       }else if(kind==='tray'){
          hit(2131,.162,3.139,.059);thud(1652,717,.037,.093)
       }else if(kind==='beans'){
          for(const [n,d]of [.001,.023,.057,.147,.173,.297].entries()){
             hit(723+(n*487)%1561,.147-.013*n,1.48,.064,.003,d)
          }
          hit(418,.172,3.676,.196,.007,.092)
       }else if(kind==='runner'){
          hit(1148,.267,.778,1.012,.161);hit(387,.236,1.87,.655,.205,.368)
       }else{
          hit(2126,.22,2.416,.193);thud(661,317,.083,.138)
       }
       last={kind,serial,t,due:when,age:dt,distance:dist,pan};played++
    }
    if(job.next===job.points.length)stop()
 }
 const state=()=>({serial,played,pending:job?job.points.length-job.next:0,last});
 return {start,tick,stop,state}
}
