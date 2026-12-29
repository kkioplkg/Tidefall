const {atan2,sin,cos,hypot}=Math;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
// Start the machine at VECTOR. A gentle turn brings the canvas into view.
// Walking, looking or zooming cancels the assist; the film keeps playing.
export function screening(screen,collection,audio,say){
  let pan=null;
  function near(p){
    return p.z> -428.25&&hypot(p.x+171.46,p.z+427.41)<3.37&&Math.abs(p.y-6.4)<.41
  }
  function operation(p,t){
    if(!near(p))return null;
    return ['outdoor',screen.frame(t).active?'收起银幕':'放映《夜航来信》']
  }
  function use(p,t){
    const begin=screen.start(t,collection());
    audio.projector(begin);pan=null;
    if(!begin){say('LAST ROW　 /　 散场',1520);return}
    const {x,y,z}=screen.cloth;
    const dx=p.x-x,dz=p.z-z;
    const a=atan2(dx,dz)-p.a;
    const k=clamp(innerHeight/innerWidth,.57,1.91);
    const fov=clamp(72*k,42,77);
    pan={start:t,pose:{...p},turn:atan2(sin(a),cos(a)),tilt:atan2(y-p.y,hypot(dx,dz))-.021,fov};
    say(screen.frame(t).count?'AIR MAIL　 /　 片尾有你的照片':'AIR MAIL　 /　 Lux 的露天电影',2470)
  }
  function advance(p,t){
    if(screen.slides(t))say('正在放映你的照片',1450)
  }
 function follow(p,t,view){
   const diff=view.angle-p.a;
   pan={start:t,pose:{...p},turn:atan2(sin(diff),cos(diff)),tilt:view.tilt,fov:view.fov,duration:view.seconds}
 }
  function look(p,t){
    if(!pan)return;
    const u=clamp((t-pan.start)/(pan.duration??1.81),0,1),k=u*u*(3-2*u);
    p.a=pan.pose.a+pan.turn*k;
    p.b=pan.pose.b+(pan.tilt-pan.pose.b)*k;
    p.fov=pan.pose.fov+(pan.fov-pan.pose.fov)*k;
    if(u===1)pan=null
  }
  function stop(){pan=null;screen.stop()}
  return {operation,use,advance,stop,look,follow,cancel:()=>pan=null}
}
