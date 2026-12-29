// A Kestrel coasts sideways over the river while the pilot looks back
// at Meridian. These are flight positions. The camera is still the regular
// collision-tested chase boom or the actual eye inside the cockpit.
// Seconds from levelling off, east, altitude, south, heading, gaze (degrees).
const marks=[
 [0,-88,36,-407,-180,0],
 [3.5,-86,39,-373,-174,-1],
 [7,-62,57,-313,-146,-2],
 [10,-35,83,-256,-142,0],
 [13.5,-26,108,-200,-83,4],
 [16.5,-42,128,-167,-16,9],
 [19.7,-86,138,-174,-6,13.5],
 [25,-129,146,-258,-3,17],
 [29,-150,132,-334,-3,13],
 [32.5,-158,114,-390,-3,-1.5],
 [35.5,-169,106,-417,-11,4],
 [38.25,-184,97,-439,-32,1.5],
 [41.2,-186,79,-463,-29,-8],
 [44.3,-184,64,-484,-37.5,-20],
 [47.6,-177,57,-499,-50,-26],
 [50.5,-159,51,-503,-47,-28],
 [53.5,-139,43,-505,-12,-33],
 [56.5,-119,34,-507,38,-30],
 [59.5,-110,30,-509,61,-24],
 [62,-106,31,-511,68,-18.5],
 [65.5,-95.3,48,-505,96,-11],
 [69,-95.1,53,-476,145,-2.5],
 [72.5,-94.5,54,-446,162,-3],
 [75.5,-95,45,-424,163,-6],
 [79,-88,36,-407,180,0]
];
export const orbitLength=marks.at(-1)[0],liftTime=3.14;
export const flightOpening=20.37,flightSeconds=86.2;
// Chapter boundaries use whole video frames. The trip itself has no cuts.
export const flightChapters=[
 [0,'北岸起飞','GATE N','X 可以切到前排，拖动鼠标就能转头。'],
 [9.2,'飞向江心','RIVER','回望出发的地方，拱廊把江面围成了半圆。'],
 [18.2,'金塔全景','MERIDIAN','看金塔右边。弧线上方的黑点，是行星的一颗卫星。'],
 [32.6,'蓝塔天文台','SAPPHIRE','天文仪正在转动。按 I 定格，P 保存照片。'],
 [43.2,'两塔之间','THE PASS','左边是空中花园，右边的工坊里吊着一条铜鳐。'],
 [49.2,'八层连桥','LEVEL EIGHT','从桥顶掠过去，前方是金柳池。'],
 [55.2,'金柳池','GOLDEN WILLOW','一列绿车正沿北墙开过日蚀仪下方。'],
 [61.2,'日蚀仪','AUREOLE','按 B 可以自己驾驶，按 1 随时返航。'],
 [68.2,'织坊的灯','HALO','在右侧的玻璃窗里，挂着一排染好的布。'],
 [75.2,'归航','HOME','落地后沿着灯带进城，往南可以去码头。']
];
const captions=[
 [0,'临水拱廊'],[6,'江面'],[15,'金塔全景'],[29.4,'蓝塔天文台'],
 [40,'两塔之间'],[46,'八层连桥'],[52,'金柳池'],[58,'日蚀仪'],[65,'HALO 东站'],[72,'北岸起降坪']
];
export function flightLabel(t){
 let k=0;
 while(k+1<captions.length&&t>=captions[k+1][0])k++;
 return captions[k][1]
}
// Use one physical timebase for all five curves. Nonuniform Hermite
// tangents are shape preserving at extrema and zero at the two handoffs.
const rad=Math.PI/180;
const slopes=marks.map((m,i)=>m.map((v,n)=>{
 const l=marks[i-1],r=marks[i+1];if(!l||!r)return 0;
 const d=m[0]-l[0],e=r[0]-m[0],a=(v-l[n])/d,b=(r[n]-v)/e;
 return a*b>0?3*(d+e)/((d+e*2)/a+(d*2+e)/b):0
}));
export function orbitAt(time){
 let i=0;
 while(i+2<marks.length&&time>marks[i+1][0])i++;
 const a=marks[i],b=marks[i+1],len=b[0]-a[0],t=Math.max(0,Math.min(1,(time-a[0])/len));
 const val=n=>{
   const d=b[n]-a[n],m=len*slopes[i][n],p=len*slopes[i+1][n];
   const l=3*d-2*m-p,r=m+p-2*d;
   return [a[n]+t*(m+t*(l+t*r)),(m+t*(2*l+t*3*r))/len]
 };
 const [x,vx]=val(1),[y,rise]=val(2),[z,vz]=val(3),[yaw,turn]=val(4);
 return {x,y,z,a:yaw*rad,tilt:val(5)[0]*rad,speed:Math.hypot(vx,vz),turn:turn*rad,rise}
}
