// A step-through commuter, facing local +X. Both the parked bikes and
// the one wheeled along the path share the frame, chain, rack and rims.
import * as T from 'three';
import {frame,bronze,wood,cloth} from './mesh.js';
import {part,building,ink,brass,paper} from './streetkit.js';
const {PI,sin,cos}=Math;
const leather=0x8a5035,silver=0xcccbbe,rubber=0x242426;
const radius=.338,hub=.544,axle=radius+.021;
function rim(q,x,y,r,depth,w,c,from=0,to=2*PI,n=32){
 const pt=i=>[x+r*cos(i),y+r*sin(i),depth];
 for(let i=0;i<n;i++){
    const a=from+(to-from)*i/n;
    q.line(pt(a),pt(a+(to-from)/n),w,c,c===rubber?49:bronze,6)
 }
}
export function wheel(q){
 rim(q,0,0,radius,0,.021,rubber);
 rim(q,0,0,.312,0,.008,silver);
 for(let j=0;j<22;j++){
    const a=j*PI/11;
    q.line([0,0,j%2?.034:-.034],[.313*cos(a),.313*sin(a),0],.0033,silver,49,3);
    if(j===5||j===16)q.line([.164*cos(a),.164*sin(a),0],[.217*cos(a),.217*sin(a),0],.016,0xf1ad51,cloth,5)
 }
 q.line([0,0,-.048],[0,0,.048],.034,ink,49,8);
 q.line([0,0,-.067],[0,0,.067],.019,brass,bronze,8)
}
function frameSet(q,c,carrier){
 const pedal=[-.068,.299,0],saddle=[-.196,.917,0];
 const fork=[.413,.843,0],cross=[.368,1.023,0],steer=[.409,1.052,0];
 const line=(a,b,w=.017,hue=c,mat=49)=>q.line(a,b,w,hue,mat);
 for(let s of [-1,1]){
    const rear=[-hub,axle,.046*s],front=[hub,axle,.047*s];
    line(rear,[-.148,.706,.018*s],.012);line(rear,pedal,.014);
    line(front,[.484,.464,.044*s],.016);
    line([.484,.464,.044*s],[.442,.715,.008*s],.017);
    // Painted guards and their slender stays.
    rim(q,hub*s,axle,.394,0,.025,c,s<0?.617:1.324,s<0?3.09:2.734,14);
    line([hub*s,axle,.052*s],[hub*s-.354,.542,0],.006,ink);
    line(steer,[.349,1.044,.147*s],.014,silver);
    line([.349,1.044,.147*s],[.332,1.025,.281*s],.017,leather);
    line([.364,1.021,.119*s],[.352,.989,.233*s],.007,silver);
    q.trim(-.068+s*.129,.299+s*.086,.137*s,.099,.028,.103,ink);
    line([-.068,.299,.137*s],[-.068+s*.129,.299+s*.086,.137*s],.013,silver);
    line([.409,.855,.028*s],[.377,.985,.019*s],.012,brass,bronze);
    // Brake cable. Its loop clears the tyre and the shopping bag.
    const node=i=>[.358+.138*sin(PI*i),.986-.241*i,.142*s*(1.-.789*i)];
    for(let j=0;j<6;j++)line(node(j/6),node((j+1)/6),.004,ink)
 }
 line(pedal,saddle,.023);line(fork,[.454,.667,0],.024);
 for(let d of [0,.132]){
    line([-.089,.39+d,0],[.289,.501+d,0],.018);
    line([.289,.501+d,0],[.443,.697+d,0],.019)
 }
 line([.449,.63,0],cross,.014,silver);
 line(cross,steer,.013,brass);
 line([-.147,.735,0],saddle,.016,silver);
 // Seat cover, bell and sprung leather grips.
 q.trim(-.215,.941,0,.191,.051,.165,leather,cloth);
 q.trim(-.114,.94,0,.123,.048,.072,leather,cloth);
 q.post(.376,1.061,-.104,.039,.039,brass,bronze,9,.023);
 q.line([.397,.863,0],[.521,.863,0],.028,ink,49,12,.061);
 q.line([.519,.863,0],[.539,.863,0],.062,brass,bronze,12);
 q.line([.536,.863,0],[.558,.863,0],.053,paper,49,12,.031);
 q.trim(-.906,.526,0,.042,.053,.043,0xa42e1e);
 // Chain and the hub sprocket sit on one side of the wheel.
 rim(q,-.068,.299,.094,-.071,.012,ink,0,2*PI,18);
 rim(q,-hub,axle,.049,-.071,.011,brass,0,2*PI,14);
 line([-.068,.394,-.074],[-hub,axle+.046,-.074],.006,ink);
 line([-.068,.205,-.074],[-hub,axle-.046,-.074],.006,ink);
 line([-.068,.299,-.131],[-.068,.299,.131],.018,rubber);
 for(let s of [-1,1]){
    line([-hub,axle,.061*s],[-.78,.796,.08*s],.009,silver);
    line([-.318,.796,.08*s],[-.79,.796,.08*s],.011,ink)
 }
 q.trim(-.558,.796,0,.411,.024,.162,ink);
 if(carrier){
    q.trim(-.553,.897,.089,.32,.228,.254,0x966541,wood);
    for(let i=0;i<4;i++)q.trim(-.553,.823+i*.061,.089,.335,.021,.276,0xd19864,wood);
    for(let s of [-1,1]){
       q.trim(-.554+s*.105,.956,.089,.023,.266,.295,leather,cloth);
       for(let v of [-.144,.144])q.trim(-.554+s*.105,.919,.089+v,.031,.034,.009,brass,bronze)
    }
    for(let j=0;j<3;j++)q.post(-.621+.082*j,1.003,.087,.082+.009*j,.058,j===1?0xf6be53:0x9ca951,cloth,10,.036)
 }
}
export function parked(q,c,crate=false){
 frameSet(q,c,crate);
 for(let s of [-1,1])wheel(q.sub(s*hub,0,0,axle));
 q.line([-.28,.295,-.031],[-.356,0,-.227],.012,ink);
 q.stop(0,0,1.841,.513,'停着的自行车')
}
// The dynamic parts are only three meshes. Roll the two wheels around
// their own axles; the chain stays still because this is a freewheel.
export function pushBike(p,paint=0xa95233,basket=true){
 const kit=()=>part(building(p,frame(0,0),'town-bike','city',0));
 const a=kit(),b=kit();
 frameSet(a,paint,basket);wheel(b);
 const base=new T.Group(),block=new T.Mesh(a.detail.geometry(),p.wall);
 base.name='ELM · step-through';base.add(block);
 const rimGeo=b.detail.geometry(),wheels=[];
 for(let s of [-1,1]){
    const w=new T.Mesh(rimGeo,p.wall);
    w.position.set(hub*s,axle,0);wheels.push(w);base.add(w)
 }
 base.rotation.y=-PI/2;
 return {base,wheels,radius:axle,roll(distance){for(let w of wheels)w.rotation.z=-distance/axle}}
}
