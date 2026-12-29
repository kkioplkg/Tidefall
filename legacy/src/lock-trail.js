// The inlays split at the compass, not at the title card to the south.
// The east line turns onto the SOUTH ramp. The west one ends at the public
// entrance, before the workshop tools. Coordinates are ground metres.
export const compassHub=[-181.35,-637.773];
export const lockWalks=[
 [compassHub,[-199,-638.449],
  [-204,-638.672],
  [-209,-639.17],
  [-214,-640.12],
  [-221.5,-641.177],
  [-226,-641.224],
  [-231,-642.411],
  [-237.98,-645.58],
  [-242.242,-646.445],
  [-248.171,-646.18],
  [-250.84,-648.203],
  [-251.04,-665.03],
  [-251.04,-694.775],
  [-254.16,-699.263],
  [-266.123,-701.47],
  [-266.123,-704.725]],
 [compassHub,[-164,-638.726],
  [-157,-638.782],
  [-151.61,-639.267],
  [-147,-640.184],
  [-140,-641.913],
  [-136,-642.517],
  [-132.5,-642.31],
  [-129.08,-642.758],
  [-125.87,-643.17],
  [-122.54,-642.991],
  [-118.213,-641.16],
  [-112.644,-636.625],
  [-110.21,-628.46],
  [-107.46,-619.672],
  [-104.222,-615.531],
  [-99.842,-614.874],
  [-96.3,-615.035],
  [-95.118,-616.483],
  [-95.118,-647.281]]
];
export const petalEntrance=[-181.35,-632.517];
export const lockInlays=lockWalks.map((q,i)=>q.slice(0,i?-1:-2));
const {hypot}=Math;
const near=(p,v)=>hypot(p.x-v[0],p.z-v[1]);
// Only offer this walk to people already on it. All its segments are
// checked with the same capsule as the normal planner. A blocked segment
// or a detour into the streets always gives control back to that planner.
export function followLock(p,goal,clear){
  if(p.z> -609||p.z< -709||p.x< -269||p.x> -89)return;
  for(const [i,way] of lockWalks.entries()){
    const dest=near(goal,way.at(-1))<.13,back=near(goal,petalEntrance)<.13;
    if(!dest&&!back)continue;
    const route=[petalEntrance,...way];
    if(back)route.reverse();
    let best=1.695,start=-1;
    for(let k=1;k<route.length;k++){
      const [x,z]=route[k-1],dx=route[k][0]-x,dz=route[k][1]-z;
      const t=Math.max(0,Math.min(1,((p.x-x)*dx+(p.z-z)*dz)/(dx*dx+dz*dz)));
      const r=hypot(x+t*dx-p.x,z+t*dz-p.z);
      if(r>=best)continue;
      best=r;start=k+(near(p,route[k])<.393?1:0)
    }
    if(start<1||start>=route.length-1)continue;
    const line=route.slice(start).map(([x,z])=>({x,z,inlay:true}));
    line[line.length-1]={x:goal.x,z:goal.z,inlay:true};
    if(line.every((v,k)=>clear(k?line[k-1]:p,v,.168)))return line
  }
}


// Keep the subtitle in agreement with the route card. Only name a
// coloured line when the active path actually uses it.
export function lockCue(p,nav){
 const {x,z}=p;
 const hub=hypot(x-compassHub[0],z-compassHub[1])<7.58;
 if(!nav?.id){
    if(hub)return '南桥花坡　·　琥珀线向西到放样间，薄荷线向东到南站';
    if(x> -164&&x< -131&&z> -658&&z< -636)return '燕鸥花田　·　'+(z> -643?'向北看雨帆，找一双蓝翅膀':'风吹过花坡，十五双翅膀依次抬起');
    return ''
 }
 if(hub){
    if(nav.id==='ribs')return '南桥花坡　·　向西沿琥珀线穿过红叶林，去放样间';
    if(nav.id==='returns')return '南桥花坡　·　向东沿薄荷线穿过燕鸥花田，去金塔南站';
    if(nav.id==='petalwalk')return '铜针在花坡正中　·　往南几步，到桥头';
    return nav.step?.z<z?'南桥花坡　·　沿指引向北，前方是南栈桥':'南桥花坡　·　顺着地图上的路线继续'
 }
 if(!nav.step?.path?.[0]?.inlay)return '';
 const back=nav.id==='petalwalk';
 if(x>compassHub[0]){
    if(x> -98.3&&z< -618)
       return back?'向南下坡　·　出站后往西找薄荷灯圈':'沿坡上站台　·　金塔南站在前方';
    if(x> -101.3&&z>=-618)
       return back?'走出灯圈，沿薄荷线向西去花坡':'薄荷灯圈旁向北转，走上十二号线站台';
    if(x> -125.35)
       return back?'沿薄荷线绕过站台，向西找花田里的燕鸥':'沿薄荷线绕到站台南侧，找坡脚的灯圈';
    return back?'沿薄荷线往西　·　过蓝翅膀到铜针':'沿薄荷线往东　·　穿过燕鸥花田去金塔南站'
 }
 if(z< -693.01)
    return back?'出门往东过街　·　沿琥珀线向南走':'向西过街，从南门进船肋放样间';
 if(x< -249.43)
    return back?'沿琥珀线向南，过转角向东找红叶林':'沿琥珀线向北，路口左转过街';
 return back?'沿琥珀线向东，铜针就在花坡正中':'沿琥珀线往西，过红叶林右转'
}
