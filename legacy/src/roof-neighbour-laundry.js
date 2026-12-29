import {lit,light,metal,timber,grate,ink,iron,slate,copper,brass,ivory,silver,either,tau} from './north-engine.js';
const {sin,cos}=Math;
const linen=0xffdfa2,saffron=0xda6039,indigo=0x4e6489,teal=0x478481;
const drainX=1.794,drainV=-1.776;
function stool(h){
 for(const d of either){
   const z=d*.211;
   for(const a of either){
     const x=a*.196;
     h.trim([x,.081,z],[x*.889,.492,z*.963],.032,silver);
     h.disk(x,.046,z,.045,.035,iron,metal,12);
     h.disk(x,.046,z+.022*d,.022,.011,brass,metal,9);
     h.box(x,.093,z,.058,.049,.041,iron)
   }
   h.trim([-.204,.129,z],[.204,.129,z],.021,iron);
   h.trim([-.184,.457,z],[.181,.457,z],.029,copper);
   h.pipe([[.164,.338,z],[.176,.496,z],[.214,.627,z],[.244,.966,z],[.309,1.111,z]],.019,silver,metal,11,6);
   h.cylinder(.312,1.129,z,.024,.051,brass,metal,10,'z')
 }
 for(let i=-3;i<=3;i++)h.box(i*.066,.486,0,.06,.039,.476,0xaf5733,timber);
 h.box(.213,.837,0,.037,.211,.464,saffron,timber);
 for(const d of either)h.box(.213,.837+.072*d,0,.046,.014,.454,linen);
 h.cylinder(.312,1.13,0,.021,.485,copper,metal,10,'z');
 for(const d of either)h.cylinder(.312,1.13,d*.146,.026,.148,0x744332,timber,12,'z')
}
function fabric(h,x,y,w,d,c,phase){
 const at=(i,j)=>[x+w*i/10,y-d*j/8-.011*sin(i*.732),.046*sin(i*1.52+phase)*(.37+j/13)+.031*j/8];
 for(let i=0;i<10;i++)for(let j=0;j<8;j++){
   h.q(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),j===6?linen:c,timber)
 }
 for(let u of [x+.041,x+w-.042]){
   h.box(u,y,.011,.021,.093,.038,brass,timber);
   h.disk(u,y-.008,-.011,.011,.021,iron,metal,8)
 }
}
function frames(h){
 // Put the linen behind the worker, leaving the stair side clear.
 for(const u of [1.309,3.727]){
   h.box(u,.057,-1.19,.271,.093,.296,iron);
   h.cylinder(u,1.084,-1.19,.032,2.16,slate,metal,9);
   for(const y of [.191,1.994,2.119])h.cylinder(u,y,-1.19,.046,.044,brass,metal,10);
   h.cylinder(u,2.154,-1.19,.051,.06,lit(linen,1.129),light,10)
 }
 h.pipe([[1.31,1.987,-1.19],[2.556,1.953,-1.202],[3.728,1.987,-1.19]],.009,brass,metal,16,5);
 h.pipe([[1.318,.092,-1.198],[1.327,1.887,-1.204],[1.332,2.097,-1.248],
   [1.449,2.106,-1.481],[1.757,2.105,-1.776]],.028,copper,metal,16,7);
 h.trim([1.312,1.621,-1.197],[1.495,2.104,-1.528],.021,iron);
 h.cylinder(drainX,2.112,drainV,.086,.048,brass,metal,12);
 h.turn(drainX,2.089,drainV,[[.142,.189],[.219,.182],[.222,.145],[.088,.038],[.065,.008]],teal,metal,18,'y');
 h.ring(drainX,2.266,drainV,.221,.012,brass,metal,18,6,'y');
 h.cylinder(drainX,2.123,drainV,.07,.047,ink,metal,12);
 h.trim([1.452,2.116,-1.487],[1.592,1.956,drainV],.031,copper);
 h.cylinder(1.592,1.952,drainV,.025,.178,brass,metal,10,'z');
 for(const z of [-1.987,-1.565])h.box(2.476,.003,z,.911,.006,.021,slate);
 h.cylinder(drainX,.012,drainV,.224,.024,iron,grate,20);
 h.ring(drainX,.028,drainV,.221,.011,brass,metal,22,6,'y');
 for(let j=-3;j<=3;j++){
   const q=.048*j;
   h.box(drainX+q,.025,drainV,.009,.009,2*Math.sqrt(.20**2-q*q),silver)
 }
}
function gate(h){
 h.box(.116,.003,0,.251,.025,.1,slate);
 h.cylinder(.208,.024,0,.089,.026,copper,metal,12);
 h.cylinder(-.054,0,0,.046,.082,indigo,metal,9,'z');
 h.disk(-.054,0,-.044,.036,.019,lit(linen,1.026),light,10)
}
export function laundry({build,stream}){
 build('yard',frames);
 const drying=build('pegs',h=>{
   fabric(h,1.413,-.007,.613,.78,indigo,.1);
   fabric(h,2.213,-.025,.391,.446,teal,1.26);
   fabric(h,3.167,-.014,.399,.664,saffron,-.91)
 });
 drying.position.set(0,1.984,-1.196);
 const valve=build('swing catch',gate);
 valve.position.set(1.592,1.956,drainV);
 const seat=build('rolling chair',stool);
 const spray=stream('runoff',4,11);
 const splash=build('ripple',h=>h.ring(0,0,0,.142,.006,lit(0x93cecb,.884),light,18,5,'y'));
 splash.position.set(drainX,.036,drainV);
 return (t,q,distance)=>{
   drying.rotation.x=.029+.093*sin(t*1.479)+.043*cos(t*.799);
   valve.rotation.z=-1.275*q.open;
   seat.position.set(q.seat,0,drainV);
   const rain=distance<44?q.flow:0;
   spray(t,rain,[drainX,2.084,drainV],[drainX,.049,drainV],.096);
   splash.visible=rain>.14;
   splash.scale.setScalar(.621+.286*sin(t*11.734))
 }
}
