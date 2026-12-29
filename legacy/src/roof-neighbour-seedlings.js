import {metal,timber,concrete,grate,light,lit,ink,iron,slate,brass,copper,ivory,leaf,either,tau} from './north-engine.js';
const {sin,cos}=Math;
const reed=0x72a76c,lime=0xb9cb76,cream=0xffefa5,terracotta=0xbd5936;
const enamel=0x329392,oat=0xce9967;
const barrelV=-1.413,tap=[2.176,1.866,-2.063],rose=[.476,.099,-.046];
function barrel(h){
 const x=1.53,z=barrelV;
 h.box(x,.071,z,.667,.139,.646,slate);
 h.cylinder(x,.54,z,.302,.833,enamel,metal,18);
 for(const y of [.198,.257,.755,.921])h.cylinder(x,y,z,.309,.032,copper,metal,18);
 h.turn(x,.959,z,[[.315,-.025],[.301,.015],[.183,.061],[0,.063]],iron,metal,18,'y');
 h.cylinder(x,1.073,z,.049,.178,brass,metal,12);
 h.pipe([[x,1.034,z],[x,1.756,z],[x+.023,1.977,z-.051],[x+.192,2.007,z-.263],
   [2.104,1.996,-2.028],[2.166,1.982,-2.06],tap],.032,copper,metal,20,7);
 h.cylinder(tap[0],1.885,tap[2],.052,.079,brass,metal,12);
 h.cylinder(tap[0],1.852,tap[2],.043,.012,ink,metal,12);
 h.disk(x,.581,z-.291,.084,.05,brass,metal,14);
 h.disk(x,.581,z-.317,.063,.018,lit(cream,.927),light,12);
 h.trim([x,.581,z-.331],[x-.031,.619,z-.331],.009,ink);
 h.trim([x,1.307,z],[x,1.307,z-.102],.056,brass);
 h.pipe([[x-.127,.268,z],[1.202,.267,-1.635],[1.205,.093,-1.831],[1.241,.047,-2.054]],.033,copper,metal,14,6);
}
function pedestal(h){
 const x=2.179,z=-1.975;
 h.box(x,.056,z-.066,.497,.106,.339,slate);
 for(const a of either)for(const b of either){
   h.trim([x+a*.192,.089,z-.066+b*.137],[x+a*.192,.736,z+b*.178],.039,copper)
 }
 h.box(x,.361,z-.035,.431,.032,.357,oak);
 h.box(x,.754,z,.517,.049,.492,oat,timber);
 h.cylinder(x,.782,z,.182,.008,iron,grate,16);
 h.cylinder(x,.786,z,.171,.006,brass,metal,16)
}
const oak=0x7f4d34;
function herb(h,x,y,z,r,seed,flower){
 // Folded leaf blades share a midrib. Keep the centre of the bed clear
 // enough to see the water pass the new shoots.
 for(let i=0;i<9;i++){
   const a=i*2.39+seed,r0=r*(.64+.255*cos(3*a));
   const stem=[x,y,z],mid=[x+cos(a)*r0*.55,y+r*(.583+.134*sin(a)),z+sin(a)*r0*.55];
   const tip=[x+cos(a)*r0,y+r*(.417+.211*sin(2*a)),z+sin(a)*r0];
   const wing=d=>[mid[0]+d*r*.152*sin(a),mid[1]-.032,mid[2]-d*r*.152*cos(a)];
   h.tri(stem,wing(-1),mid,i%3?leaf:reed,metal);
   h.tri(wing(-1),tip,mid,i%3?leaf:reed,metal);
   h.tri(stem,mid,wing(1),i%3?reed:lime,metal);
   h.tri(mid,tip,wing(1),i%3?reed:lime,metal)
 }
 if(!flower)return;
 const a=seed*.329,b=r*(.941+.192*sin(a)),u=x+.031*sin(a);
 h.trim([x,y,z],[u,y+b,z],.012,leaf);
 h.sphere(u,y+b,z,.039,0xeb872a,concrete,7,.69);
 for(let i=0;i<6;i++){
   const q=a+tau*i/6;
   h.sphere(u+.047*sin(q),y+b-.005,z+.047*cos(q),.026,i%2?cream:0xf1b15e,concrete,5,.467,1.134)
 }
}
function planters(h){
 const x=3.334,z=-2.039;
 for(const d of either){
   h.box(x+.357*d,.19,z,.089,.369,.529,iron);
   h.box(x+.357*d,.058,z,.117,.063,.538,copper)
 }
 h.box(x,.383,z,.92,.265,.586,oak,timber);
 for(const a of either){
   h.box(x,.514,z+a*.282,.951,.06,.052,oat,timber);
   h.box(x+a*.448,.514,z,.056,.06,.552,oat,timber);
   h.box(x,.335,z+a*.297,.908,.027,.016,copper)
 }
 h.box(x,.511,z,.872,.02,.507,0x35282a,concrete);
 for(let j=0;j<6;j++){
   const u=x+(j%3-1)*.291,v=z+(j<3?-.114:.119);
   herb(h,u,.521,v,j<3?.184:.212,j*77+4,j===0||j===4||j===5)
 }
 h.cylinder(3.571,.192,-1.414,.172,.356,terracotta,metal,13);
 h.cylinder(3.571,.386,-1.414,.198,.058,oat,metal,13);
 herb(h,3.571,.416,-1.414,.291,32,true)
}
function can(h){
 h.turn(0,0,0,[[0,-.148],[.143,-.148],[.178,-.103],[.183,.093],[.171,.136],[.158,.136],[.167,.087],[.144,-.087],[0,-.109]],enamel,metal,20,'y');
 h.ring(0,.135,0,.168,.012,cream,metal,20,6,'y');
 h.cylinder(0,-.112,0,.172,.028,copper,metal,18);
 h.cylinder(0,.041,0,.186,.033,0x397070,metal,18);
 h.pipe([[-.162,.088,.057],[-.191,.174,.057],[-.147,.239,.059],[0,.244,.059],[.147,.239,.059],[.191,.175,.057],[.17,.078,.05]],.018,brass,metal,18,7);
 for(const side of either)h.cylinder(.118*side,.243,.059,.022,.088,oak,timber,10,'x');
 h.pipe([[.141,-.078,-.011],[.233,-.039,-.026],[.376,.071,-.042],rose],.043,enamel,metal,12,8,.026);
 h.cylinder(rose[0],rose[1],rose[2],.062,.058,brass,metal,13,'x');
 h.cylinder(rose[0]+.032,rose[1],rose[2],.051,.012,iron,grate,12,'x');
 for(let i=-1;i<=1;i++){
    h.disk(-.04+i*.046,.041,-.181,.012,.009,ivory,metal,6)
 }
}
export function seedlings({build,stream}){
 build('raised bed',h=>{barrel(h);pedestal(h);planters(h)});
 const jug=build('can',can);
 const water=build('surface',h=>h.cylinder(0,0,0,.145,.006,0x467d87,metal,18));
 const wheel=build('tap',h=>{
   h.ring(0,0,0,.083,.012,terracotta,metal,14,6);
   for(let j=0;j<4;j++){
     const a=j*tau/4;
     h.trim([0,0,0],[.079*sin(a),.079*cos(a),0],.012,copper)
   }
   h.disk(0,0,0,.023,.031,brass,metal,9)
 });
 wheel.position.set(1.53,1.307,barrelV-.101);
 const catchWater=stream('supply',3,8),mist=stream('spray',5,9);
 return (t,q,distance)=>{
   jug.position.set(...q.can);jug.rotation.z=q.angle;
   // Intersect the tilted can with a horizontal water plane. Its section
   // stretches along X and shifts toward the lower rim while pouring.
   const height=(-.062+.157*q.filled)*(1-q.tip)+.004*q.tip;
   water.position.set(q.can[0]-Math.tan(q.angle)*height,q.can[1]+height,q.can[2]);
   water.scale.x=1/cos(q.angle);
   wheel.rotation.z=q.open*2.266-.637*q.turn;
   const cap=distance<44?1:0;
   catchWater(t,q.fill*cap,tap,[2.175,1.055,-2.063],.026);
   const tip=q.point(rose[0]+.038,rose[1],rose[2]);
   mist(t,q.pour*cap,tip,[3.294,.549,-2.084],.101)
 }
}
