// DAYBREAK   /   A room above the communal kitchen.
// The dining-room floor follows the same local axes as the roof and
// ground-level canteen. The two guests share the city skeleton and clock.
import {ovenBreath} from './daybreak-stack.js';
import {foundry} from './workshop.js';
import room from '../assets/workshop/refectory.model.json';
import {homeLayout,datum} from './north-plan.js';
import {supper} from './bank-yard-plan.js';
import {Press,lit,ink,iron,slate,tin,silver,copper,brass,ivory,clear,light,grate,metal,timber,concrete,either} from './north-engine.js';
const {sin,cos,PI,hypot}=Math;
const burgundy=0x712f35,brown=0x67412b,pine=0x225754,crust=0xae5836,
     linen=0xf0c792,honey=0xffad54,dew=0x98d0bb;
export function breakfastWall(h,loop,frame){
 const [l,r]=[supper.window[0][0],supper.window[1][0]];
 for(const [j,P] of loop.entries()){
   const Q=loop[(j+1)%8];
   if(j===4){
      h.face(P,[r,P[1]],4.734,10.576,frame);
      h.face([l,P[1]],Q,4.734,10.576,frame)
   }else h.face(P,Q,4.734,10.576,frame)
 }
}
function veranda(h,d,g){
 const {height:H,soffit:Y,window:loop,wall:v}=supper,span=Y-H;
 h.podium(loop,H-.163,.161,brown,0x503633,timber);
 h.podium(loop,Y+.013,.643,burgundy,slate,metal,0x522c27);
 h.podium(loop,Y+.639,.291,copper,0x40505a);
 h.rim(loop,Y+.453,.143,.188,brass);
 h.rim(loop,H+.146,.296,.216,crust);
 h.rim(loop,H-.183,.142,.184,tin);
 for(const s of either){
    const u=s*10.207;
    h.box(u,H+.5*span,9.98,.25,span,3.175,burgundy,timber);
    h.box(u,H+.5*span,11.503,.37,span,.388,copper);
    h.box(u,H+.5*span,11.706,.128,span-.53,.053,brass);
    h.box(u,H+.5*span,9.714,.245,span-.46,.147,iron);
    h.box(s*8.614,H+.5*span,13.57,.292,span,.311,copper);
    h.lamp(s*8.614,H+.5*span,13.788,.089,span-.421,.068,linen,1.349)
 }
 h.box(0,(Y+H)/2,v-.109,20.43,span+.251,.207,0x24484a,concrete);
 for(let i=0;i<=12;i++){
    const x=(i-6)*1.518;
    h.box(x,Y-.041,11.072,.132,.164,5.074,0x75493d,timber);
    d.box(x,(H+Y)*.5,v+.014,.091,span,.074,crust);
    if(i%3===0){
       h.box(x,Y-.189,10.684,.171,.223,3.342,crust,timber);
       h.lamp(x,Y-.321,10.622,.109,.062,2.769,linen,1.15)
    }
 }
 // The windows are chamfered at both ends. A continuous band returns
 // around the corners, switched off above the centre doors.
 for(let i=2;i<=4;i++){
    const P=loop[i],Q=loop[i+1];
    const low=H+.276,transom=Y-.937;
    const p=(q,y)=>[q[0],y,q[1]];
    g.q(p(P,low),p(P,Y),p(Q,Y),p(Q,low),0x8c6257,clear);
    for(let y of [transom,Y-.092])h.strip(P,Q,y,.112,.178,brass);
    h.strip(P,Q,H+.364,.129,.168,pine);
    h.strip(P,Q,H+.151,.078,.235,lit(honey,1.215),light);
    h.strip(P,Q,Y+.273,.094,.226,lit(linen,1.363),light)
 }
 for(const [i,x] of [-6.85,-4.593,-1.224,2.088,4.38,7.069].entries()){
    h.box(x,(H+Y)/2,13.637,.102,span,.174,pine);
    h.box(x,(H+Y)/2,13.731,.044,span,.036,brass);
    h.box(x,Y-.672,13.659,.225,1.266,.226,copper);
    const wide=i===2||i===3;
    if(!wide){
       h.trim([x,H-.147,13.481],[x,H-1.29,11.05],.227,pine);
       h.trim([x,H-.163,13.459],[x,H-.252,11.085],.148,copper)
    }
 }
 for(let i=-12;i<=12;i++){
    const x=.672*i;
    d.box(x,Y-.524,13.641,.047,.821,.076,brass);
    if(i%4===0){
       for(let s of either){
          d.trim([x,Y-.167,13.701],[x+s*.441,Y-.537,13.701],.041,linen);
          d.trim([x+s*.441,Y-.537,13.701],[x,Y-.921,13.701],.041,linen)
       }
    }
 }
 // The north sideboard and service lights are on the inside.
 for(const s of either){
    const a=s*9.418;
    h.box(a,H+.542,10.802,1.017,1.089,1.79,0x3b3737,timber);
    h.box(a,H+1.051,10.803,1.124,.123,1.86,0x9b754d,timber);
    h.cylinder(a,H+1.599,11.431,.237,.819,pine,metal,9);
    for(let i=0;i<4;i++){
       const x=a+.219*sin(i*4.24),v=11.438+.204*cos(i*4.24);
       d.trim([a,H+1.74,11.46],[x,H+2.314+i*.124,v],.053,0x4b963f);
       d.sphere(x,H+2.395+i*.124,v,.157,i%2?crust:linen,metal,7,1.339,.782)
    }
 }
}
function roomDiners(position,a){
 return supper.seats.map(([x,v,yaw,style],j)=>{
    const [u,z]=position(x,supper.front+v),y=datum+supper.height;
    const turn=a+yaw;
    return {name:'Daybreak '+(j+1),x:u,y,z,yaw:turn,chair:.465,style,private:true,diner:true,
        tableHeight:y+.825,noBlock:true,seatedStride:.908,
        sample(t){
            const f=.623*t+.39*j,b=cos(f);
            this.lookYaw=(j?1:-1)*(.112+.197*cos(.457*t+.518*j))+.141*sin(.612*t);
            this.lookPitch=.129+.098*sin(.82*t+PI*j);
            this.act=(j?b<-.523:b>.524)?'talk':'idle';
            this.yaw=turn+.042*cos(f*.536);
            return this
        }
    }
 })
}
export function supperWindow(kit,b){
 const f=homeLayout(b),{x,z,a,position}=f;
 const h=new Press(),d=new Press(),g=new Press();
 h.place(x,datum,z,a,()=>d.place(x,datum,z,a,()=>g.place(x,datum,z,a,()=>veranda(h,d,g))));
 kit.add(h,'Daybreak · chamfered gallery');
 kit.add(d,'Daybreak · copper diamonds',133);
 kit.add(g,'Daybreak · windows',237,true);
 const [U,V]=position(0,supper.front);
 const craft=foundry(room,{name:'Daybreak · refectory',origin:[U,datum+supper.height,V],yaw:a,
   key:[-2.537,3.618,.778],fill:[4.731,3.28,1.172],ambient:[.369,.31,.292],
   tungsten:[1.294,.836,.386],day:[.537,.731,.879],lampSize:4.336,strength:1.053});
 kit.group.add(craft.group);
 const stove=kit.api.local.find(q=>q.id==='kitchen');
 const guests=roomDiners(position,a);
 kit.api.refectory={craft,guests,plume:ovenBreath(kit,position,stove)};
 kit.pool(U-.521,V,honey,8.221,15.492,.793);
 kit.changes.push((t,p,camera)=>{
    const d=hypot(p.x-U,p.z-V,p.y-11.273)*(camera.userData.lodScale||1);
    craft.group.visible=d<215;
    if(!craft.group.visible)return;
    const active=stove.state().open;
    // Never change the heat or the bread by approaching the window.
    craft.uniforms.tungsten.value.set(1.294,active?.944:.836,active?.493:.386);
    craft.turn(t/12)
 })
}
