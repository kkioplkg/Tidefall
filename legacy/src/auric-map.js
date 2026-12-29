import {precinct,gateways,towerFeet} from './auric-plan.js';
import {stops,head,lip,foot,rail} from './crosstown.js';
import {pool} from './auric-pool.js';
const {min,max,PI,sin,cos,abs}=Math;

// A metre in the alleys has exactly the same scale as one on the boulevard.
// The seawall, beds, tower outlines and stairs are read from the walking map.
export function northPlan({c,player,step,nav,data,model,box,type,dot,path,hits,close,select,menu}){
 const gold='#ffcc86',aqua='#76e6d9',paper='#f6eee2',grey='#a4bbca',blue='#92caff',
 warm='#ce9365',deep='#081422',line='#415d74',navy='#102035',base='#162c3c';
 const k=4.635,X=x=>45+(x+223)*k,Y=z=>116+(z+525.43)*k,P=(x,z)=>[X(x),Y(z)];
 const point=p=>P(p.x,p.z);
 const rect=(l,r,a,b,col)=>box(X(l),Y(a),(r-l)*k,(b-a)*k,col);
 const route=(a,col,w,fill)=>path(a.map(e=>P(...e)),col,w,fill);
 const hit=(x,y,w,h,doIt)=>hits.push({x,y,w,h,do:doIt});
 box(0,0,888,830,deep);
 const gradient=c.createLinearGradient(0,79,650,705);
 gradient.addColorStop(0,'#142738');gradient.addColorStop(1,'#0c1e2e');
 box(24,94,841,654,gradient);
 for(let z=-530;z<-391;z+=5)path([[25,Y(z)],[864,Y(z)]],'#99bfc611',1);
 for(let x=-225;x<-47;x+=5)path([[X(x),94],[X(x),748]],'#99bfc611',1);
 type('D O W N T O W N',42,61,gold,31);
 type('金塔主城',334,60,paper,26);
 type('北岸步行图',468,59,grey,21);
 type('北',791,57,paper,19);
 path([[827,64],[827,27],[820,41],[834,41],[827,27]],aqua,1.8);

 const {left:L,right:R,back:B,front:F}=precinct;
 route([[L,B],[R,B],[R,F],[-51,F],[-51,-396],[-223,-396],[-223,F],[L,F]],line,1.9,'#264354');
 rect(-223,-51,-423.642,-416.318,'#182f42');
 for(const z of [-424.379,-415.521])path([[X(-223),Y(z)],[X(-51),Y(z)]],'#a58970',1.24);
 rect(-153.43,-138.22,-451,-396,'#315468');
 rect(-144.76,-140.479,-497.77,-451,'#315468');
 rect(-185.45,-105.667,-498.2,-493,'#315468');
 for(const [x,u,z,v] of model.walls){
   if(z< -451||v> -395||x< -224||u> -50||u-x<2.1||v-z<1.6)continue;
   rect(x,u,z,v,'#122335');
   if(v-z>4&&u-x>4)rect(x+.55,u-.55,z+.63,v-.63,'#1c3142')
 }
 for(const box of data.auric.solids){
    if(box[1]-box[0]<1.12||box[3]-box[2]<1.12)continue;
    route(box[5].map(q=>q.slice(0,2)),'#4b5b65',.77,'#112336')
 }
 route(towerFeet.blue,'#6ba2c6',1.51,'#1c374e');
 route(towerFeet.bronze,'#b38c69',1.51,'#403b39');
 for(const [sides,text] of [[[ -156.66,-471.278],'08'],[[-122.297,-476.115],'FOLD']]){
    const [x,z]=sides;
    type(text,X(x),Y(z)+6,text==='08'?blue:gold,18,true)
 }
 let a=-223;
 for(const [l,r] of [...gateways,[-51,-51]]){
    path([P(a,-451),P(l,-451)],'#8f7964',2.28);
    const m=.5*(l+r);
    if(m<-53){
       path([P(m-1.66,-449),P(m,-451),P(m+1.66,-449)],aqua,2.04);
       for(let j of [l,r])dot(X(j),Y(-451),2.66,gold)
    }
    a=r
 }
 const stairs=data.observatory?.stairs;
 if(stairs){
   route(stairs.loop,blue,1.48,'#2e6681');
   rect(-157.9,-154.97,-450.27,-444.55,'#224066');
   for(let i=0;i<=7;i++)path([P(-157.9,-444.55-i*.81),P(-154.97,-444.55-i*.81)],blue,1);
 }
 // Water, willow, district trees, and the planet mechanism.
 for(const [x,z,r,i]of data.auric.beds){
    dot(X(x),Y(z),r*k+2,'#0e2834');dot(X(x),Y(z),r*k,i===1?'#518a72':'#b67c70');
    dot(X(x)+.9,Y(z)-1,r*2.93,i===1?'#77ae8d':'#eb9681')
 }
 const [px,pz,pr]=pool;
 for(const [r,b]of [[pr+.19,'#162a30'],[pr-.11,'#c38b52'],[pr-.56,'#225e68'],[3.58,'#866143'],[2.81,gold]])
    dot(X(px),Y(pz),k*r,b);
 for(let j=0;j<12;j++){
    const t=j*PI/6;
    dot(X(px+4.59*cos(t)),Y(pz+4.59*sin(t)),1.19,paper)
 }
 const [cx,cy]=P(-142.414,-523.19);
 dot(cx,cy,22,'#172634');dot(cx,cy,19,gold);dot(cx,cy,17,'#84553b');
 dot(cx,cy,13,gold);dot(cx+4,cy-4,9,'#143c51');dot(cx+4,cy-4,7,blue);
 for(const x of stops){
    rect(x-9.722,x+9.722,lip,head,'#0e2d3b');
    rect(x-9.516,x+9.516,lip+.785,head-.473,'#38546a');
    rect(x-1.876,x+1.876,head,foot,'#687683');
    for(let i=0;i<=12;i++)path([P(x-1.8,head+i),P(x+1.8,head+i)],'#bfc7bf',1.2);
 }
 path(stops.map(x=>P(x,rail)),'#0b1a28',11);path(stops.map(x=>P(x,rail)),aqua,2.63);
 for(const x of stops){dot(X(x),Y(rail),6,paper);dot(X(x),Y(rail),3,deep)}
 const car=data.auric.car;
 if(car!=null){
    const x=X(car),y=Y(rail);
    box(x-17,y-6,34,12,deep);box(x-15,y-4,30,8,aqua);
    for(let j=-2;j<3;j++)box(x-2+j*5,y-2,3,4,deep)
 }
 // Two very different blocks and a single uncompressed north arrow.
 for(const [label,x,z,tint]of [
   ['AMBER',-210,-511.5,gold],['HALO',-87,-511.5,blue],
   ['AUREOLE',-210,-499.5,gold],['CRESCENT',-210,-466.93,paper],
   ['AURIC',-132.434,-453.583,paper],['VECTOR',-179.01,-437.996,grey],['ZENITH',-125.047,-438.197,grey],
   ['EPOCH',-209,-400.488,grey],['SOL',-177.12,-403.876,grey],['VESPER',-149.208,-392.931,aqua],
   ['AIR TAXI',-70.099,-404.975,gold]
 ]){
    const u=X(x),v=Y(z);
    if(label==='AURIC'){path([P(-142.113,-455.6),[u-19,v]],grey,1.34);box(u-26,v-9,52,19,deep)}
    type(label,u,v+5.56,tint,label==='AURIC'?13:17,true)
 }
 const [ax,az]=P(-88,-407);
 dot(ax,az,25.44,'#bb905f');dot(ax,az,23.28,'#162b3e');

 path([P(-198,-510.7),P(-195,-510.7),P(-187,-514.09)],warm,1.28);
 path([P(-100,-510.7),P(-102,-510.7),P(-111,-514.778)],warm,1.28);
 path([P(-198,-499.12),P(-191.62,-499.12),P(-175.06,-502.31)],warm,1.34);
 path([P(-198,-466.59),P(-185.41,-466.59)],warm,1.26);
 // The short itinerary is clipped at the edges of this district.
 if(step?.path?.length){
    const points=[player,...step.path].map(point);
    c.save();c.beginPath();c.rect(31,97,830,648);c.clip();
    path(points,'#0d1a26',10);path(points,aqua,4);
    for(const q of points.slice(1)){dot(...q,5.16,deep);dot(...q,2.931,paper)}
    c.restore()
 }
 const rows=[
   ['rail','西站','AMBER',stops[0]-6,-514],
   ['halo','东站','HALO',stops[1]+6,-514],
   ['pond','金柳池','AUREOLE',-160.613,-501.17],
   ['arcade','新月夜市','CRESCENT',-184.816,-467.371],
   ['north','北街','AURIC',-142.38,-464.63],
   ['deck','观景厅','MERIDIAN 62',-156.512,-449.371],
   ['clock','行星钟','EPOCH',-208.42,-409.133],
   ['garden','夜间温室','VESPER',-158.252,-397.923],
   ['loft','河景公寓','HALO 03',-115.672,-400.7],
   ['nocturne','音乐厅外','NOCTURNE',-218.61,-420.17,'W'],
   ['lantern','图书馆外','LANTERN',-55.136,-420.18,'E'],
   ['taxi','浮空车站','GATE N',-88,-407,'N'],
   ['steps','蓝塔台阶','08',-156.19,-439.86,'S'],
   ['narrows','钟下通道','PARK',-148.525,-513.61,'↑']
 ];
 // A real button per symbol. The same function opens a destination
 // whether selected by pointing at the map or tabbing down the list.
 const controls=document.createDocumentFragment();
 const toggle=document.createElement('button');
 toggle.type='button';toggle.className='wardWorld';toggle.onclick=close;
 toggle.textContent='全城地图　↗';controls.append(toggle);
 const heading=document.createElement('div');
 heading.className='wardHead';heading.textContent=step?'正在指路　'+Math.round(step.d)+' m':'金塔步行地点';
 controls.append(heading);
 rows.forEach(([id,title,sub,x,z,key],i)=>{
    const a=X(x),v=Y(z),on=nav?.id===id,n=key||String(i+1),tint=on?aqua:gold;
    const r=key?15.9:13.64;
    if(on){dot(a,v,r+6,aqua);dot(a,v,r+4,deep)}
    dot(a,v,r+2,deep);dot(a,v,r,tint);type(n,a,v+6.8,deep,19,true);
    const b=document.createElement('button'),num=document.createElement('b'),text=document.createElement('span'),name=document.createElement('small');
    b.type='button';b.dataset.ward=id;
    num.textContent=n;text.textContent=title;name.textContent=sub;
    b.setAttribute('aria-pressed',String(on));
    b.setAttribute('aria-label',n+' '+title+' '+sub);
    b.append(num,text,name);controls.append(b);
    const f=()=>select(id);b.onclick=f;hit(a-21,v-21,42,42,f)
 });
 menu.replaceChildren(controls);
 const [u,v]=point(player);
 c.save();c.translate(u,v);c.rotate(-player.a);
 path([[0,-21],[12,13],[0,6],[-12,13],[0,-21]],deep,3,paper);c.restore();
 box(42,774,93,3,grey);box(42,769,2,8,grey);box(133,769,2,8,grey);
 type('20 m',146,781,grey,17);
 type('11 号线   AMBER     ↔     HALO',227,782,aqua,20);
 type('三个入口分别通往夜市、北街和东廊',527,782,grey,18)
}
