// A brass route model behind the window. Its carriage takes its position
// from the real service, including the dwell at each terminus.
import {Press,light,lit,metal,timber,grate,ink,iron,tin,slate,ivory,silver,brass,copper,pearl,either,tau,shelf} from './north-engine.js';
import {sign} from './north-type.js';
import {datum as y,terminals} from './north-plan.js';
import {dwell} from './line-twelve.js';
import {foyer,place} from './dispatch-plan.js';
const amber=0xffac63,biscuit=0xf7cb94,rose=0xe15249,corn=0xd48736,blue=0x69dfff,
 lilac=0xc3b4ff,ardent=0xf57745,pine=0x216261,tide=0x79fad7,ochre=0xb86e41,
 stone=0x3e4b67,navy=0x192039,teak=0x884b36;
const {min,max,PI,hypot,sin,cos}=Math;
const yard=3.941,rail=1.684,length=4.393;
function car(h){
 for(let k=-1;k<=1;k++){
    const q=k*.567;
    h.box(q,.222,0,.527,.258,.321,0xb9c7e3,shelf);
    h.box(q,.101,0,.521,.086,.322,0x315d7b,shelf);
    h.box(q,.362,0,.48,.038,.29,silver,metal);
    h.box(q,.404,0,.204,.049,.186,navy,grate);
    for(const s of either){
       const x=q+s*.168;
       h.box(x,.035,0,.122,.067,.224,ink);
       h.disk(x,.047,-.126,.046,.062,tin,metal,8);
       h.box(q,.272,s*.162,.521,.121,.018,ink);
       h.lamp(q,.127,s*.167,.517,.021,.019,tide,1.637);
       for(let j=0;j<4;j++){
          const v=q+(j-1.5)*.128;
          h.lamp(v,.267,.18*s,.094,.078,.016,(k+j)%3?ivory:blue,1.173)
       }
    }
 }
 for(const s of either){
   h.box(s*.286,.174,0,.04,.164,.225,iron,grate);
   h.box(s*.847,.205,0,.083,.239,.286,stone);
   h.box(s*.894,.268,0,.021,.118,.246,ink);
   for(const p of either)h.lamp(s*.895,.148,p*.082,.026,.055,.077,s===1?ivory:rose,1.886)
 }
}
function rack(h,d){
 const z=yard,H=rail;
 h.box(0,.97,4.283,11.897,.942,1.757,teak,timber);
 h.box(0,1.367,4.286,11.918,.183,1.782,stone);
 h.box(0,1.418,4.316,11.911,.123,1.77,brass);
 h.lamp(0,1.285,3.391,11.646,.049,.097,biscuit,1.383);
 h.box(0,1.537,z,11.659,.133,.514,iron,grate);
 for(let i=-24;i<=24;i++){
    const u=i*.236;
    d.box(u,H-.061,z,.086,.088,.478,copper);
    if(i%4===0)d.box(u,1.114,3.374,.063,.266,.071,brass)
 }
 for(const s of either){
    h.box(0,H-.024,z+s*.11,11.49,.052,.048,silver);
    for(let j=0;j<9;j++){
       const u=s*(.332+j*.664),k=(j*7+13+(s>0?3:0))%9;
       const a=1.561+k*.097;
       d.box(u,(a+1.391)*.5,4.813,.452,a-1.391,.385,k%2?0x3b6984:0x334567,grate);
       d.box(u,a,4.81,.463,.054,.404,silver);
       if(k>3)d.lamp(u,a-.121,4.614,.324,.059,.048,s<0?amber:blue,1.163)
    }
    const u=s*length,b=s>0?lilac:amber;
    h.box(u,1.482,z+.379,2.183,.267,.644,steelBlue);
    for(let j of either){
        h.box(u+j*.911,2.13,z+.326,.067,1.21,.092,brass);
        h.beam([u+j*.911,2.377,z+.326],[u+j*.911,2.681,z-.286],.062,.089,copper)
    }
    h.box(u,2.686,z+.089,2.417,.109,1.063,steelBlue);
    h.lamp(u,2.623,z-.426,2.391,.06,.093,b,1.514);
    sign(h,s>0?'toSeam':'meridianEnd',u,3.071,z-.351,2.117,PI,1.678,iron,copper);
    // End buffers and the wire over the switch.
    d.box(s*5.568,1.746,z,.118,.176,.207,redBrown);
    d.lamp(s*5.567,1.864,z,.105,.069,.086,rose,1.67)
 }
 h.box(0,2.488,z+.217,6.819,.03,.033,tin);
 for(let i of [-1,0,1]){
    h.box(i*2.617,2.095,z+.278,.056,1.011,.053,brass);
    h.box(i*2.617,2.538,z+.106,.067,.082,.432,copper)
 }
}
const steelBlue=0x30527a,redBrown=0x9a4234;
function needle(h){
 h.lamp(0,.023,0,.402,.06,.057,tide,1.933);
 h.tri([-.121,.073,0],[.121,.073,0],[0,.15,0],lit(tide,2.29),light)
}
function workingLine(kit){
 const part=(id,fn)=>{
    const b=new Press();fn(b);
    return kit.add(b,'Signal House · '+id,Infinity,false,{moving:true})
 };
 const train=part('shuttle',car);
 train.rotation.y=foyer.a;
 const dots=either.map(s=>{
    const bulb=part('arrival '+s,needle),[x,z]=place(length*s,yard-.423);
    bulb.rotation.y=foyer.a;
    bulb.position.set(x,y+2.745,z);return bulb
 });
 const api=kit.api.switcher={train,dots,rail,length,yard,travel:0};
 kit.changes.push((t,eye,camera)=>{
    const q=kit.api.shift.peek();
    api.travel=length*((q.z-terminals[0])*2/(terminals[1]-terminals[0])-1);
    const [x,z]=place(api.travel,yard);
    train.visible=hypot(eye.x-foyer.x,eye.z-foyer.z,eye.y-(y+2))*(camera.userData.lodScale||1)<92;
    train.position.set(x,y+rail,z);
    for(let k=0;k<2;k++)dots[k].visible=train.visible&&q.terminal===k&&q.u<dwell
 })
}
function workshop(h,d,u,load){
 h.box(u,2.192,4.917,3.037,3.286,2.132,teak,timber);
 h.box(u,2.177,3.832,2.816,2.406,.127,navy,grate);
 for(const j of either)h.box(u+j*1.465,2.537,3.732,.159,3.34,.476,brass);
 h.box(u,1.238,3.663,2.916,.111,.656,silver);
 h.lamp(u,3.364,3.508,2.657,.086,.114,biscuit,1.667);
 if(load){
    // Porcelain clock, spare keys on tags and hand-sorted timetables.
    h.disk(u+.681,2.458,3.727,.609,.233,copper,metal,32);
    h.disk(u+.681,2.458,3.593,.541,.068,0xe0a967,shelf,32);
    for(let i=0;i<12;i++){
       const A=i*PI/6;
       d.box(u+.681+sin(A)*.438,2.458+cos(A)*.438,3.537,.055,.058,.069,ink)
    }
    d.trim([u+.681,2.458,3.532],[u+.48,2.113,3.532],.036,navy);
    d.trim([u+.681,2.458,3.486],[u+1.032,2.763,3.486],.031,navy);
    for(let i=0;i<3;i++)for(let k=0;k<5;k++){
       const a=u-1.094+.387*i,b=1.491+k*.398;
       h.box(a,b,3.721,.357,.35,.194,i%2?stone:steelBlue);
       d.box(a,b,3.593,.312,.269,.087,ink);
       for(let j=0;j<2;j++)d.box(a,b-.099+.071*j,3.524,.227-.023*j,.071,.219,(i+j+k)%3?biscuit:0x6d939c,timber)
    }
    for(let i=0;i<4;i++){
       const q=u+.348+i*.247;
       d.trim([q,1.631,3.644],[q,1.784,3.644],.046,brass);
       d.disk(q,1.531,3.613,.092,.078,copper,metal,8)
    }
 }else{
   for(const i of [-1,0,1]){
      const a=u+i*.893,H=2.39-.317*i;
      h.disk(a,H,3.666,.443,.293,0x483137,metal,20);
      d.disk(a,H,3.499,.383,.126,copper,metal,24);
      for(let j=0;j<6;j++){
         const f=j*PI/3+i*.588;
         d.disk(a+.258*sin(f),H+.258*cos(f),3.412,.076,.072,ink,grate,9)
      }
      d.disk(a,H,3.386,.107,.084,brass,metal,10);
      for(let j=0;j<3;j++)d.box(a,1.385+j*.185,3.559,.694,.142,.36,[0x854839,biscuit,teak][(i+j+1)%3],timber)
   }
   d.trim([u-1.013,2.956,3.473],[u+.892,2.496,3.473],.041,silver);
   d.trim([u-1.011,2.281,3.483],[u+.822,1.738,3.483],.036,silver)
 }
}
function schedule(h,d){
 // Split copper route plate and small illuminated relay caps.
 const z=5.835;
 h.box(0,2.778,z,11.987,2.746,.211,0x1b3854,metal);
 for(const s of either)h.box(5.921*s,2.768,z-.082,.192,2.777,.411,copper);
 for(let H of [2.284,3.602])h.box(0,H,z-.206,11.694,.043,.073,brass);
 for(let i=-12;i<=12;i++){
    const u=.468*i,k=i+12;
    h.box(u,3.051,z-.216,.421,.598,.119,k%4?steelBlue:stone,grate);
    for(let j=0;j<4;j++){
       const H=2.821+.121*j;
       d.box(u,H,z-.304,.282,.047,.061,(j+k)%5?tin:brass);
       if((j+k)%3===0)d.lamp(u-.094,H,z-.341,.107,.041,.018,j%2?blue:amber,1.371)
    }
    h.lamp(u,2.538,z-.248,.333,.072,.026,k%3===0?tide:amber,.864)
 }
}
export function switchRoom(kit,h,d){
 h.place(foyer.x,y,foyer.z,foyer.a,()=>d.place(foyer.x,y,foyer.z,foyer.a,()=>{
   schedule(h,d);rack(h,d);workshop(h,d,-7.582,false);workshop(h,d,7.582,true)
 }));
 workingLine(kit)
}
