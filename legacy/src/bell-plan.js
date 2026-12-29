// No. 71. A and B are water-sealed pressure bells. One cable lies across
// the two sheaves. The linkages are independent of the sky and train clocks.
const {SQRT1_2:C,PI,abs,min,max,sin,cos}=Math;
export const hauler={inset:12.93,face:4.765,opening:3.711,back:-2.334,
 pitch:9.212,r:2.914,axle:31.246,seat:5.688,mid:19.978,stroke:3.347,body:7.21};
export const airCut=2*hauler.inset-hauler.face/C;
export function bellHall(b){
 const {inset,face,back,opening,pitch,r,axle}=hauler;
 const x=b.l+inset,z=b.b-inset,yaw=-PI*.25;
 const point=(u,v)=>[x+C*(u-v),z+C*(u+v)];
 const local=(X,Z)=>[(X-x+Z-z)*C,(x-X+Z-z)*C];
 const joints=[point(opening,face),point(opening,back),point(-opening,back),point(-opening,face)];
 const base=[...b.footprint.slice(0,6),...joints,...b.footprint.slice(6)];
 const axes=[-1,1].map(s=>({s,u:s*pitch,where:point(s*pitch,0),sheave:point(s*(pitch-r),0),height:axle}));
 // Flat-ended control room. Its south and west faces sit behind the drums.
 const shop=(v,L,T,R,B,cap)=>{
    const l=b.l+L,t=b.t+T,h=b.b-B,w=b.r-R;
    const u=2*inset-v/C;
    const notch=min(1.27,(w-l)*.11,(h-t)*.12,(w-b.l-u+B)*.43,(b.b-t-u+L)*.43);
    const loop=[[l+notch,t],[w-notch,t],[w,t+notch],[w,h-notch],[w-notch,h],[b.l+u-B,h],[l,b.b-u+L],[l,t+notch]];
    return {loop,cap}
 };
 // A smaller storm lantern tops the long diagonal roof at the back.
 const room=shop(-5.128,7.08,1.414,1.386,7.09,12.431);
 const lodge=shop(-8.115,11.581,2.516,2.309,12.704,17.575);
 return {x,z,yaw,point,local,base,axes,room,lodge,mark:point(0,8.245),valve:point(0,back+.21),side:airCut*C}
}
export const windPeriod=21.62;
export function bellMotion(){
  const {stroke,mid,r}=hauler;
  let when=-Infinity,count=0;
  function read(t){
    if(t<when){when=-Infinity;count=0}
    const age=t-when,busy=age<6.62;
    const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
    // Finish one revolution of the cycle and rejoin the continuous slow stroke.
    // A second pull cannot start until both the main loop and the vane settle.
    const phase=(t/windPeriod+.145+smooth((age-.271)/5.849))*2*PI;
    const travel=sin(phase)*stroke;
    const lever=smooth(age/.438)*(1-smooth((age-1.19)/1.217));
    const air=smooth((age-.234)/.791)*(1-smooth((age-4.821)/1.535));
    const wave=sin(t*4.13)+sin(t*7.83+1.671)*.32;
    return {age,busy,count,travel,lever,air,wave,turn:travel/r,left:mid+travel,right:mid-travel}
  }
  const stories=[
   '钟罩一高一低，拉着它们的是同一根缆。以前孩子们在桥上猜，哪一边先越过白线。',
   '旧码头上，工匠靠三条布带试风。最短的那条来自一面退役的船旗。',
   '从前赶不上末班车，老师傅就留我在泵房过夜。他说，睡着的城市也得呼吸。'
  ];
  function pull(t){
    const q=read(t);
    if(!q.busy){when=t;count++}
    return [stories[(count-1)%stories.length],q.busy?null:2]
  }
  return {read,pull}
}
