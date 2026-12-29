import {porch} from './yard-shelter.js';
import {sampleRills} from './yard-water.js';
import {vernier} from './parallax-gauge.js';
import parallax from '../assets/workshop/parallax.model.json';
import {foundry} from './workshop.js';
import {datum as y,bevel} from './north-plan.js';
import {Press,lit,metal,light,concrete,paving,grate,water,timber,brass,ink,iron,tin,ivory,copper,slate,either} from './north-engine.js';
import {station,glass,atGlass,mirrorBay,bearing,axisLine,siteCurve} from './parallax-plan.js';
import {sign} from './north-type.js';
const {cos,sin,PI,hypot}=Math,tau=PI*2;
const sea=0x264551,mint=0x8fe8cf,baton=0xffc788,coal=0x30303b,cap=0x86614a,plate=0x465461;
const shine=v=>lit(v,1.174);
const pt=([x,z],v)=>[x,y+v,z];
function pinPlate(h,q,kit){
 const {x,z}=station;
 const floor=.016;
 // A pin driven through the floor, surrounded by a divided circle.
 h.cylinder(x,y+floor-.022,z,1.51,.047,iron,metal,72);
 h.cylinder(x,y+floor+.002,z,1.403,.024,brass,metal,72);
 h.cylinder(x,y+floor+.01,z,1.327,.026,sea,metal,72);
 h.cylinder(x,y+floor+.018,z,.917,.023,coal,grate,56);
 h.ring(x,y+.048,z,1.413,.028,shine(ivory),light,64,4,'y');
 q.ring(x,y+.048,z,.917,.026,brass,metal,56,5,'y');
 for(let i=0;i<48;i++){
    const a=i*tau/48,mark=i%6===0;
    const point=r=>axisLine(cos(a)*r,sin(a)*r);
    q.beam(pt(point(mark?.956:1.161),.056),pt(point(1.289),.056),mark?.068:.034,.025,mark?shine(baton):brass,mark?light:metal)
 }
 // Two inlaid boot soles, one slightly forward. Walk straight onto them.
 const dot=(d,u,s)=>q.tri(pt(axisLine(d+.063,u),.073),pt(axisLine(d-.069,u+.055*s),.073),pt(axisLine(d-.064,u-.055*s),.073),shine(baton),light);
 for(let s of either){
    const X=.148*s;
    for(const part of [[[-.247,-.055],[-.193,-.078],[-.114,-.077],[-.114,.073],[-.192,.076],[-.247,.048]],
                        [[-.079,-.071],[.116,-.116],[.218,-.073],[.264,.027],[.187,.094],[-.079,.061]]]){
       const layout=part.map(([d,u])=>axisLine(d+.073*s,X+s*(u+d*.129)));
       h.podium(layout,y+.049,.018,brass,shine(ivory),light)
    }
    const [u,v]=axisLine(.584,X*.58);
    q.trim([u,y+.057,v],pt(axisLine(.744),.057),.053,shine(mint),light);
    for(let j=0;j<3;j++)dot(.01+j*.29,s*.558,.779)
 }
 for(const k of either)for(let i=0;i<5;i++){
    const r=2.446+i*4.175,A=axisLine(r,k*.426),B=axisLine(r+3.841,k*.426);
    h.strip(A,B,y+.021,.039,.082,brass);
    q.strip(A,axisLine(r+.737,k*.426),y+.047,.025,.069,shine(ivory),light)
 }
 kit.pool(x,z,baton,3.174,3.47,.8)
}
function trace(h,q){
 for(let i=1;i<siteCurve.length;i++){
    const a=siteCurve[i-1],b=siteCurve[i],dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz);
    const v=i===siteCurve.length-1?l-1.482:l;
    const p=(d,u=0)=>[a[0]+(dx*d-dz*u)/l,a[1]+(dz*d+dx*u)/l];
    h.strip(a,p(v),y+.014,.035,.179,cap);
    h.strip(a,p(v),y+.033,.027,.078,shine(baton),light);
    h.cylinder(...pt(a,.029),.254,.067,brass,metal,10);
    h.cylinder(...pt(a,.072),.156,.025,ink,metal,10);
    for(let j=1.381;j<v-.277;j+=2.415){
       for(let s of either){
         const p1=pt(p(j-.386,s*.338),.039);
         q.trim(p1,pt(p(j+.021,s*.126),.039),.047,shine(baton),light)
       }
    }
 }
}
function transit(kit,h,q){
 const [x,z]=[glass.x,glass.z];
 h.podium(mirrorBay,y-.047,.433,plate,sea,concrete);
 kit.polygon(mirrorBay,.446,'Parallax · gauge basin');
 h.rim(mirrorBay,y+.411,.111,.157,copper);
 h.rim(mirrorBay,y+.477,.039,.059,shine(baton),light);
 h.rim(mirrorBay,y+.253,.134,.061,iron);
 h.place(x,y,z,glass.axis,()=>{
    h.box(.005,.414,0,6.568,.058,3.646,0x235262,water);
    for(let s of either){
       h.box(0,.569,s*1.913,6.668,.275,.127,plate);
       h.lamp(.012,.623,s*1.992,5.929,.059,.087,mint,1.249);
       h.box(s*3.33,.596,0,.153,.383,3.88,plate);
       h.box(s*1.237,.586,s*1.512,1.588,.296,.154,brass);
    }
 });
 kit.shadow(x,z,9.638,5.21,-glass.axis,.974);
 kit.pool(x-2.24,z+1.112,mint,6.899,5.961,.869);
 kit.pool(x-2.91,z-5.845,baton,7.14,9.123,.736);
 const device=foundry(parallax,{name:'Parallax · east still',origin:[x,y,z],yaw:glass.axis,
    key:[-1.58,16.04,8.68],fill:[-4.58,3.94,5.06],ambient:[.29,.318,.437],
    day:[.231,.677,.984],tungsten:[1.169,.698,.414],strength:.946,lampSize:5.698});
 device.group.userData.solidRoof=true;
 kit.group.add(device.group);
 const gauge=vernier();
 kit.api.local.push(gauge);
 kit.api.parallax={survey:glass,plate:station,device,gauge};
 kit.changes.push(t=>{
   device.turn(gauge.cycle(t));
   device.links.FirstLight.rotation.x=gauge.dial(t)
 })
}
export function parallaxYard(kit){
 const h=new Press(),q=new Press();
 transit(kit,h,q);
 pinPlate(h,q,kit);
 trace(h,q);
 sampleRills(kit,h,q);
 porch(kit,h,q);
 kit.add(h,'Parallax · apron');
 kit.add(q,'Parallax · witness pin',134)
}
