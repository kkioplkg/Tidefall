// The east drum and the visitor's gauge share one survey. Both circles
// project to the same ellipse at the witness plate, over 750 m apart.
// Reference height is measured from the north quay (+4.60 m).
export const still={x:834,y:145,z:-634,yaw:-1.219};
export const station={x:66,z:-573.8,eye:6.4};
export const ratio=.033;
const {atan2,hypot,cos,sin}=Math;
const mx=station.x+ratio*(still.x-station.x),mz=station.z+ratio*(still.z-station.z);
const C=cos(still.yaw),S=sin(still.yaw);
export const glass={x:mx,z:mz,axis:still.yaw,centre:station.eye+ratio*(still.y-station.eye)};
export const atGlass=(u,v)=>[mx+C*u+S*v,mz-S*u+C*v];
export const bearing=atan2(station.x-still.x,station.z-still.z);
export const angle=atan2(still.y-station.eye,hypot(still.x-station.x,still.z-station.z));
export const axisLine=(d,u=0)=>[station.x-sin(bearing)*d+cos(bearing)*u,station.z-cos(bearing)*d-sin(bearing)*u];
export const siteCurve=[[57.936,-608.461],[61.1,-602.3],[61.1,-595.12],[66,-586.113],[66,-573.8]];
export const mirrorBay=[[-8.546,-1.59],[-8.034,-2.238],[2.786,-2.238],[5.003,-1.055],[5.003,.983],[3.847,2.069],[-7.634,2.069],[-8.546,1.497]].map(p=>atGlass(...p));
export const yardStops=[
 {id:'parallax',title:'合环庭',label:'PARALLAX',x:station.x,z:station.z,a:bearing,b:angle+.058,ward:'core',fov:65,
  story:'城外的滤水环离这里七百多米。夜班校准员站上铜印，把青色的厂灯嵌入四道金刻线，就知道码头有没有下沉。',
  walk:'沿晴棚的灯渠向南走到底。过最后一座桥，顺黄铜线走到靠南栏杆的铜印，再向东看。',
  use:'走到铜印上按 E 举尺。A 和 D 微调，让城外的青环落进四道金刻线。再次按 E 收尺。'},
 {id:'sundrop',title:'露滴育苗室',label:'SUNDROP',x:5.285,z:-785.159,a:atan2(5.285+8.16,-785.159+798.81),b:.334,ward:'bloom',fov:67,
  story:'从前每次开门，热气都往外跑。园丁把幼苗吊在二层，让汤铺的人隔着街就能看见明天的菜。',
  walk:'从晴棚停机坪向西南，沿苗床下的街道到十字路口，站在东南侧看斜对面。',
  use:'抬头看三层吊篮。往西走，过十二号线就能到湖边。'},
 {id:'hoist',title:'七号坞检修架',label:'HOIST 07',x:-346.35,z:-790.241,a:atan2(15.96,-10.493),b:.444,ward:'rivet',fov:73,
  story:'悬舟拆下来的升力扇正在过检。每停一次，夜班工就在册子里勾掉一片叶。',
  walk:'从铆湾停机坪向南，走上横跨船坞的桥。朝西南看，红色梁架下面吊着一架升力扇。',
  use:'等一等，看扇叶怎样挪过一个刻度。回身找吊船的桥架，再向东去湖边。'}
].map(o=>({...o,travel:true,anchor:9,level:'ground'}));

// Local U runs with the falls, +V faces the walker arriving from the west.
export function wardFrame(x,z,a){
 const C=cos(a),S=sin(a);
 const at=(u,v)=>[x+C*u+S*v,z-S*u+C*v];
 const offset=(X,Z)=>[(X-x)*C-(Z-z)*S,(X-x)*S+(Z-z)*C];
 return {x,z,a,at,offset}
}
export const runnel=wardFrame(73.12,-593.027,-1.1045);
export const bower=wardFrame(87.64,-599.06,runnel.a);
export const levels=[
   // U limits, centre and width in V, water height, chamfer
   [-11.416,-3.553,.138,5.482,1.015,1.213],
   [-3.543,3.023,-.546,4.487,.712,.681],
   [3.033,10.949,.147,5.974,.418,1.764]
];
export const yardBeds=[
 [54.741,-591.123,6.464,2.687,-1.571,6.36,1],
 [56.615,-579.931,7.348,3.343,-.791,7.742,0],
 [97.553,-603.783,7.456,3.023,-1.291,8.55,1],
 [98.247,-591.884,6.375,3.271,-1.649,6.539,0],
 [72.223,-606.541,5.477,2.648,.064,5.629,0]
];
export const bowerUnits=[-9.736,-7.65,-4.72,-1.76,.84,3.748,6.708,8.692];

// Splash positions on the same arcs built by sampleRills. The runoff
// and the sea share acoustic channels, far outside one another's reach.
const falls=[
  [...runnel.at(-10.46+1.073+.95,.055),levels[0][4],1.00],
  [...runnel.at(levels[0][1]+.291+.519,-.109),levels[1][4],.73],
  [...runnel.at(levels[1][1]+.291+.519,-.109),levels[2][4],.81]
];
export function rillSound(x,y,z,t,pan){
   if(x<44||x>101||z< -628||z> -566||y>28)return;
   let volume=0,side=0,weight=0;
   for(let j=0;j<falls.length;j++){
      const [X,Z,h,q]=falls[j];
      const dx=X-x,dz=Z-z,dy=4.6+h-y;
      const d=dx*dx+dz*dz+dy*dy;
      if(d>=400)continue;
      const flow=(1-d/400)**2*q/(1+.046*d),phase=t*2.501+j*3.417;
      volume+=flow*(.87+.068*sin(phase)+.054*sin(phase*2.411));
      side+=pan(dx,dz)*flow;weight+=flow
   }
   if(!weight)return;
   return {pan:side/weight,volume:Math.min(1,volume)}
}

const tail=[-.21,.26,-.24,.19,-.29,.35,-.22,.12];
const fan=[4.184,3.682,3.079,2.873,3.455,4.113,5.225,5.894];
const mast=[5.24,5.652,4.733,4.847,4.462,5.792,5.994,7.676];
export function ribs(i,s,t,offset=0){
  // Two roof slopes meet on a continuous drain over the spine.
  const rear=3.83+tail[i],head=mast[i],base=3.126+tail[i]*.845;
  const side=s<0?-1:1,v=side<0?-2.183:fan[i];
  const x=bowerUnits[i]+t*(i===7?.94:i===0?-.362:0);
  return [x,base+t*((side<0?rear:head)-base)+offset,-.638+(v+.638)*t]
}
