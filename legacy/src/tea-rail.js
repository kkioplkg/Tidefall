// A short piece of the old inspection rail. The cup, tray and seat all have
// independent positions. Clocks use the visitor's time, never the wall clock.
import {arcDeck} from './north-plan.js';
const {PI,max,min,hypot,sin,cos,exp}=Math;
const mix=(a,b,t)=>a+(b-a)*t;
const hold=x=>max(0,min(1,x));
const smooth=t=>t*t*(3-2*t);
const rise=(t,a,b)=>smooth(hold((t-a)/(b-a)));
const X=-207.655, Y=arcDeck.y, Z=-607.973;
export const teaRail={x:X,y:Y,z:Z,end:-200.332,track:Z-.86,west:-210.085,east:-198.346};
const seat={x:-199.932,y:Y+1.347,z:-608.434,yaw:PI,a:.041,b:.046,fov:55,floor:Y+.012,
    chair:.513,tea:true,place:'三号茶炉 · 望湖席',label:'坐下看湖　·　三号茶炉'};
const distance=teaRail.end-X;
const {track}=teaRail;
export function kettleMotion(){
 let start=-Infinity,route='home',full=false,from=0,to=0,raisedAt=-1,span=1;
 function hand(t){return mix(from,to,rise(t,raisedAt,raisedAt+span))}
 function put(t,warm,quick=false){
    from=hand(t);to=warm?1:0;
    raisedAt=t;span=(quick?.486:1.711)*max(.24,Math.abs(from-to))
 }
 function status(t){
    const elapsed=max(0,t-start),out=route==='out',ret=route==='in';
    const poured=full?1:out?rise(elapsed,.937,3.476):0;
    const stop=out?(full?1.35:4.34):0;
    const travel=rise(elapsed,stop,stop+5.917);
    const along=ret?1-travel:out?travel:0;
    const rolled=travel===1;
    const home=route==='home'||(ret&&rolled);
    const served=out&&rolled,ready=home||served;
    const speed=ready?0:6*distance/5.917*hold((elapsed-stop)/5.917)*(1-hold((elapsed-stop)/5.917));
    const steaming=out?(full?rise(elapsed,.1,1.15):rise(elapsed,1.1,3.612)):ret?1-rise(elapsed,4,5.86):0;
    const valve=out&&!full?rise(elapsed,.172,.872)*(1-rise(elapsed,3.062,3.624)):0;
    const flow=out&&!full?rise(elapsed,.749,.975)*(1-rise(elapsed,3.228,3.623)):0;
    const lift=served?hand(t):0;
    const arms=rise(lift,0,.416);
    const pickup=rise(lift,.423,1);
    const carrier=X+along*distance;
    // Both palms meet the cup before it leaves the saucer. In the held
    // position only a very small breathing motion remains.
    const slide=rise(pickup,.098,.762);
    const x=mix(carrier,seat.x+.027+.0028*sin(1.47*t),slide);
    const y=Y+1.1275+.087*rise(pickup,0,.292)-(.191+.0031*sin(1.741*t))*rise(pickup,.643,1);
    const z=mix(track,seat.z-.361+.003*cos(1.741*t),slide);
    return {home,served,ready,returning:ret&&!rolled,full:poured===1,flow,valve,travel,speed,steam:steaming,fill:poured,
      carrier,arms,pickup,lift,holding:!!to&&served,x,y,z,
      needle:.833-1.337*steaming+.033*sin(t*6)*valve,
      line:Z-.86}
 }
 function feed(t){
    const q=status(t);
    if(!q.ready||q.lift>0)return '';
    route=q.home?'out':'in';full=q.full;start=t;
    return q.home?'顺着铜轨往东看，杯子会停在长椅旁。':'小车送回炉边，慢慢温着。'
 }
 function warm(t){
    const q=status(t);
    if(q.home){feed(t);return '茶炉应了一声。杯子从座位左侧送过来。'}
    if(!q.served)return q.returning?'小车正往炉边回。':'杯子还在路上。';
    put(t,!to);
    return to?'这只杯子歪得刚好，拇指有地方搁了。':''
 }
 function plate(t){
    const q=status(t);
    if(q.served)return q.holding?'放回杯托':'捧杯暖手';
    if(q.home)return '请茶炉送一杯';
    return ''
 }
 return {seat,status,feed,warm,plate,release(t){if(to||hand(t)>0)put(t,false,true)},
    byRail(p){return p.x>X-1.693&&p.x<seat.x+1.411&&p.z>track-3.34&&p.z<track},
    near(p){
       const dx=X-p.x,dz=track-p.z,d=hypot(dx,dz);
       return d<3.026&&dz>.218&&-(dx*sin(p.a)+dz*cos(p.a))>.622*d
    },
    seatAt(p){return p.x>seat.x-1.03&&p.x<seat.x+1.376&&p.z< -609.153&&p.z> -610.947?seat:null},
    prompt(t){
       const q=status(t);
       if(q.home)return q.full?'三号茶炉　·　温好再送去窗边':'三号茶炉　·　接一杯灯花茶';
       return q.served?'收回窗边的茶杯':''
    }}
}
