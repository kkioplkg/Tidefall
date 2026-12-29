// One table, two scales. This is an optical inspection, never fast travel.
// The visitor retains their pose, audio point and access to the civic pages.
import {CX,CZ} from './civic-room.js';
import {surface} from './civic-cast.js';
import {lineX} from './north-plan.js';
import {local,reduction} from './plate-plan.js';
import {sites} from './landmark-sites.js';
// The props sit 8.4 relief metres above sea level. Blend out the extra
// clearance beyond the cantilevers to keep the near-rail shot available.
const cranes=Object.values(sites).map(({id,x,z,roof})=>{
 const [u,y,v]=local(x,z,roof+8.4);
 return {u,v,floor:y+.04,radius:({keel:47,sail:47,orchard:38})[id]/reduction}
});
import {crew,consignment} from './line-twelve.js';
import {packetPose,mooring,berth,period} from './river-life-route.js';
const {min,max,hypot,sin,cos,atan2,atan,tan,PI,ceil}=Math;
const clamp=(x,l,h)=>min(h,max(l,x));
const delta=(a,b)=>atan2(sin(b-a),cos(b-a));
const ease=v=>{const x=clamp(v,0,1);return x*x*(3-2*x)};
const D=PI/180;
export function facingAtlas(p,op){
 if(op?.[0]!=='city'||op[2]!=='orbits')return false;
 const x=p.x-CX,z=p.z-CZ,d=hypot(x,z);
 return d<3.715&&x*sin(p.a)+z*cos(p.a)>.405*d
}
// angle, radius, camera height, angle of view, horizontal aim and relief height
const views=[
 [-1.28,2.071,.892,58,-124,-397,49],
 [ .483,.968,.642,55,-190,-554,141],
 [ 1.076,.604,.784,46,-182,-754,45],
 [-.681,.573,.48,51,-326,-767,48],
 [ .945,.558,.456,48,23,-756,46],
 // From the east, clear of the dial and the two western pylons.
 [ 1.389,.164,.351,24.2,lineX,-842,19],
 [ 2.827,.756,.562,45,0,55,47],
 [ -.76,.196,.199,32,46,-16,6],
 [ 0,.336,.625,43,256,-373,15]
];
const names=['两岸铸图','金塔环岛','星见湖','铆湾','晴棚','十二号线','旧港','渡船','议案 24'];
const logbook=[
 '天快亮了。船票和蓝塔的热餐，哪一样能替下班的人省三铢？',
 '塔冠下面一圈是六十二层。铜圈的北端，贴着一段朝湖里伸出去的挑台。',
 '每到花季，大伙从南桥绕湖跑一圈。跑到北岸，抬头看雨帆中间悬着的那滴水。',
 '龙骨门吊着的船已经过了一个冬天。七号坞还在等晴棚送来最后一批滤芯。',
 '层花庭顶上那道亮光是育苗灯。首筐从北缝发车，经金塔南站送到蓝塔。',
 '',
 '穿过港口的是十一号线。沿码头找亮着水蓝灯的票亭，再往下就是栈桥。',
 '',
 ''
];
export function tableLens(model,p,startTime=0){
 const {atlasCity,ballot}=model.scene.userData;
 const lens={x:p.x,y:p.y,z:p.z,a:p.a,b:p.b,fov:p.fov,scope:true,civic:true,
    listener:{x:p.x,y:p.y,z:p.z,a:p.a,b:p.b}};
 let index=0,spin=false,motion=null,zf=1,aim=views[0].slice(),time=startTime;
 const boat={};let carriage;
 function update(){
    if(index===5)aim[5]=atlasCity.shift.peek().z;
    if(index===7){packetPose(time,boat);aim[4]=boat.x;aim[5]=boat.z}
 }
 function pose(){
    // Hold altitude during lateral transfers. All possible visitor poses fit
    // under the 0.956 m counterweight, even crossing the middle of the map.
    const q=motion;
    let [a,r,h,f,x,z,y]=aim,k=1;
    if(q){
      const u=q.u;k=ease((u-.132)/.731);
      a=q.from[0]+delta(q.from[0],a)*k;
      const mix=(old,v)=>old+(v-old)*k;
      r=mix(q.from[1],r);
      h=mix(q.from[2],h)+(q.ceiling-mix(q.from[2],h))*min(ease(u/.235),ease((1-u)/.235));
      x=mix(q.from[4],x);z=mix(q.from[5],z);y=mix(q.from[6],y)
    }
    const [u,v,w]=local(x,z,y);
    const dx=sin(a)*r,dz=cos(a)*r,ex=u+dx,ez=w+dz;
    // The diagonal copper spires overhang their feet. Lift clear on a slow
    // approach, with a separate lower envelope over the port and lake.
    const reach=hypot(max(0,Math.abs(ex+.19)-.239),max(0,Math.abs(ez+.42)-.172));
    h=max(h,.736*(1-ease((reach-.039)/.13)),.272*ease((ez-.82)/.137));
    for(const c of cranes){
       const gap=hypot(c.u-ex,c.v-ez)-c.radius;
       if(gap<.096)h=max(h,c.floor*(1-ease(gap/.096)))
    }
    lens.x=CX+ex;lens.z=CZ+ez;lens.y=surface+h;
    lens.a+=delta(lens.a,a);lens.b=atan2(v-h,r);
    // Project only the *destination*. The stored source is the final field
    // of view on that exact frame, already compensated for a narrow display.
    const narrow=clamp((index===0?1.42:index===8?1.29:1.07)/max(.1,model.camera.aspect),1,3.23);
    const end=clamp(2*atan(tan(f*D/2)*narrow*zf)/D,7.1,119);
    lens.fov=q?min(119,q.from[3]+(end-q.from[3])*k+sin(PI*k)*6.64):end;
    carriage=[a,r,h,lens.fov,x,z,y];
    lens.listener.a=lens.a;lens.listener.b=lens.b
 }
 function preset(i){
    if(!views[i])return;
    // Retain the true rail pitch and focus when the user taps again mid-lift.
    motion={u:0,from:carriage,ceiling:max(.789,carriage[2],views[i][2])};
    index=i;spin=false;zf=1;aim=views[i].slice();update()
 }
 function move(x,y){
    if(!x&&!y)return;
    spin=false;
    aim[0]+=x*min(1.5,zf*1.16);
    const minH=[.542,.277,.304,.296,.254,.125,.262,.132,.225][index];
    aim[2]=clamp(aim[2]-y*(index===0?1.45:.64)*min(1,zf),minH,.892);
    pose()
 }
 function wheel(d){
    zf=clamp(zf*Math.exp(clamp(d,-202,202)*.00172),.184,1.57);
    pose()
 }
 function tick(dt,down,clock){
    time=clock;update();
    if(motion){motion.u+=dt/1.064;if(motion.u>=1)motion=null}
    if(spin)aim[0]+=dt*.235;
    pose()
 }
 function note(){
    if(index===5){
       const {event,first,arrivals}=atlasCity.shift.read();
       const a=event.north?'北缝':'金塔南站',b=event.north?'金塔南站':'北缝';
       const route=event.leave>0?a+' · '+ceil(event.leave)+' 秒后发车':'开往'+b;
       let load='试排单还在北缝的值班桌上。';
       if(first){
         // 'load' is the scheduled consignment, not evidence that anyone
         // is still on board. Read the actual six platform positions.
         const type=event.load;
         if(!type)load='两班都到了，列车照常往返。';
         else{
           const crewNow=type===crew;
           const trail=Array.from({length:6},(_,i)=>consignment(event,first,type,i).where);
           const aboard=trail.filter(v=>v==='car').length,off=trail.filter(v=>v==='south').length;
           if(event.north)load=crewNow?(aboard?'西堤工班，已有 '+aboard+' 人上车。':'西堤工班正在等车。'):(aboard?'晴棚蔬菜，已装 '+aboard+' 筐。':'蓝筐在北缝候车。');
           else if(off<6)load=crewNow?(off?'已有 '+off+' 人下车。':'西堤工班准备下车。'):(off?'已卸下 '+off+' 筐菜。':'准备卸下六筐菜。');
           else load=event.leave>0?(crewNow?'六人已下车。':'六筐菜已卸下。'):arrivals>=2?'两班都到了，空车折返。':'空车折返，去接下一班。'
         }
       }
       return route+'　'+load
    }
    if(index===7){
       const s=mooring(time),dt=berth.ready-s.phase;
       const stamp=s.ready?'旧港正在登船':'距开放登船 '+ceil(dt<0?period+dt:dt)+' 秒';
       return 'STARLING 04　'+stamp+'。票亭现收 '+ballot.state().fare+' 铢。'
    }
    if(index===8){
       const v=ballot.state();
       const memo=!v.result?'三铢给哪边，听十二号席的。':v.result===1?'三铢拨给了船票。':'三铢拨给了热餐。';
       return '旧港船票 '+v.fare+' 铢　·　蓝塔热餐 '+v.bowl+' 铢。'+memo
    }
    return logbook[index]
 }
 pose();
 return {lens,civic:true,floor:60,labels:['金塔','星见湖','铆湾','晴棚','跟车','旧港','跟船','票价'],
   get index(){return index},get spin(){return spin},get title(){return names[index]},get note(){return note()},
   get motion(){return !!motion||spin},preset,move,wheel,tick,moving(){spin=!spin}}
}
