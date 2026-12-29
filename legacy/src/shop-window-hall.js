// A brass workshop at the bridge and a working paper stage off the
// transverse street. The small tide dial has the same rate as roof 06.
import {metal,timber,light,grate,concrete,lit,brass,copper,ivory,ink,iron,tin,silver,tau,either} from './north-engine.js';
import {datum} from './north-plan.js';
import {lamp,bench,mechanism,rim,stool,maple,bronze,teal,indigo,cream,papaya} from './shop-window-fittings.js';
const {sin,cos,PI}=Math;
const gold=0xf1b350,shine=0xffce77,bark=0x593131,red=0x952f36,rose=0xdd5361;
function horn(s,d,x,y,z,r){
   s.turn(x,y,z,[[.123*r,-.42],[.174*r,-.202],[.34*r,.032],[r*.681,.282],[r,.399],
      [r,.428],[r*.698,.353],[r*.354,.122],[r*.124,-.053]],0xd9813d,metal,22);
   s.band(x,y,z+.412,r*.931,r*1.01,.055,shine,metal,22);
   s.disk(x,y,z-.057,r*.124,.013,ink,metal,12);
   d.band(x,y,z+.264,r*.524,r*.553,.076,0x9a491b,metal,18)
}
function instrument(room){
   const {s,d}=room;
   const brassPipe=(points,r=.057,n=14)=>s.pipe(points,r,0xe6993f,metal,n,7);
   s.box(0,.671,-1.784,3.272,.192,1.45,ink,grate);
   s.box(0,.812,-1.751,3.319,.092,1.481,copper);
   for(const e of either){
      s.box(e*.669,.946,-1.716,.221,.213,.427,bark);
      s.trim([e*.668,1.045,-1.716],[e*.792,1.278,-1.716],.094,bronze)
   }
   const pts=[];
   for(let k=0;k<=10;k++){
      const a=-.167-.499*k;
      pts.push([-.403+.925*cos(a),1.971+.903*sin(a),-1.737])
   }
   pts.push([.312,2.825,-1.819],[.716,2.747,-1.781],[.726,2.595,-1.623]);
   brassPipe(pts,.118,36);
   horn(s,d,.726,2.595,-1.249,.669);
   brassPipe([[.486,1.786,-1.743],[.496,1.227,-1.656],[.887,1.127,-1.627],
      [1.17,1.327,-1.584],[1.149,1.759,-1.557],[.758,1.849,-1.516],[-.764,1.636,-1.492]],.086,22);
   for(let i=0;i<3;i++){
      const x=-.718+i*.212,y=1.665+i*.027;
      brassPipe([[x-.065,y+.14,-1.526],[x-.061,y-.266,-1.522],[x+.033,y-.316,-1.495],
         [x+.083,y-.193,-1.489],[x+.079,y+.152,-1.49]],.033,11);
      s.cylinder(x,y+.246,-1.471,.073,.333,shine,metal,10);
      d.cylinder(x,y+.44,-1.471,.025,.106,silver,metal,8);
      d.cylinder(x,y+.503,-1.471,.067,.027,ivory,metal,10);
      for(const v of either)d.cylinder(x,y+.241+v*.116,-1.471,.084,.031,copper,metal,9)
   }
   brassPipe([[-.739,1.688,-1.495],[-1.039,1.633,-1.481],[-1.038,2.174,-1.451],[-.796,2.437,-1.444],[-.417,2.476,-1.441]],.036);
   s.box(-.382,2.477,-1.435,.18,.059,.077,silver);
   d.cylinder(-.269,2.477,-1.44,.052,.065,ivory,metal,8,'x');
   for(const a of [-.445,1.61,2.823,4.628]){
      const x=-.404+.926*cos(a),y=1.969+.903*sin(a);
      d.segment([x-.121*cos(a),y-.117*sin(a)],[x+.121*cos(a),y+.117*sin(a)],-1.628,.043,.073,shine)
   }
}

export function brio(room){
 const {s,d}=room;
 s.disk(0,2.062,-3.593,1.416,.178,0x251a34,metal,36);
 rim(s,0,2.062,-3.458,1.421,.074,brass,metal,36);
 for(let j=0;j<24;j++)s.radial(0,2.062,-3.417,tau*j/24,j%2?1.223:1.041,1.303,.059,.061,lit(j%2?papaya:ivory,.884),light);
 const shared=room.kit.scene.userData;
 mechanism(room,'tide hand',0,2.062,-3.274,h=>{
    h.box(0,.402,0,.089,1.524,.048,brass);
    h.lamp(0,.66,.037,.049,.983,.022,ivory,1.419);
    h.disk(0,-.264,.024,.088,.059,copper,metal,8)
 },(m,t)=>m.rotation.z=2.289+(shared.orbit?.phase??t*.012)*2);
 instrument(room);
 for(const e of either){
    const U=e*3.856;
    lamp(room,U,3.328,-1.329,.238);
    // The sounding board folds around the far dial. Leave enough depth
    // for the cue to stay visible even when crossing the bridge laterally.
    for(let j=0;j<6;j++){
       const u=e*(1.606+.198*j),height=1.394+.186*j;
       s.box(u,.667+height*.5,-3.219,.169,height,.264,j%2?bark:0x804329,timber);
       d.box(u,.721+height*.5,-3.08,.072,height-.311,.038,j%2?bronze:brass);
       d.box(u,.696+height,-3.211,.186,.063,.289,shine)
    }
    s.box(e*2.088,.643,-3.216,1.268,.145,.379,ink);
    const row=7;
    s.box(U,1.011,-3.206,2.119,.885,.623,bark,timber);
    s.box(U,1.462,-3.21,2.149,.117,.711,brass);
    s.box(U,2.226,-3.567,2.103,1.993,.116,0x35263d,grate);
    for(let j=0;j<row;j++){
       const x=U+.269*(j-3),H=1.867+(e<0?j:6-j)*.21;
       s.cylinder(x,(H+1.492)/2,-3.159,.097,H-1.492,j%3?bronze:brass,metal,9);
       s.cylinder(x,H,-3.159,.113,.084,shine,metal,10);
       d.box(x,1.653,-3.065,.124,.051,.025,ink);
       d.box(x,1.592,-3.042,.149,.04,.058,silver)
    }
    for(let j=0;j<10;j++)d.box(U+(j-4.5)*.179,1.26,-2.783,.149,.189,.276,j%3?cream:ink)
 }
 // A score on its own stand and the open, velvet-lined travelling case.
 stool(s,d,-2.638,-2.041,red);
 for(let j=0;j<3;j++){
    const a=tau*j/3;
    s.trim([-3.81,1.096,-1.227],[-3.81+.349*cos(a),.579,-1.228+.343*sin(a)],.044,tin)
 }
 s.box(-3.81,1.431,-1.227,.061,1.21,.061,ink);
 s.box(-3.81,1.961,-1.227,.981,.709,.098,iron);
 for(const e of either){
    const x=-3.81+.228*e;
    s.box(x,1.97,-1.161,.419,.601,.042,cream,concrete);
    for(let j=0;j<10;j++)d.box(x,2.203-j*.047,-1.133,.346,.009,.014,tin);
    for(let j=0;j<4;j++)d.disk(x+(j-1.5)*.087,1.894+.106*sin(j*3.687+e),-1.119,.023,.016,ink,metal,7)
 }
 bench(room,3.75,1.144,-1.277,1.834,.846,bark);
 s.box(3.726,1.225,-1.271,1.521,.149,.663,iron);
 s.box(3.726,1.305,-1.268,1.414,.046,.584,red);
 s.box(3.726,1.519,-1.574,1.506,.702,.093,ink);
 s.box(3.726,1.533,-1.517,1.388,.599,.059,0x772d3e);
 for(const e of either){
    const x=3.726+e*.497;
    d.box(x,1.264,-.931,.091,.146,.027,brass);
    d.box(x,1.245,-.91,.042,.076,.019,ink);
    d.box(x,1.865,-1.501,.088,.046,.087,shine);
    d.box(x,1.79,-1.483,.079,.113,.046,brass);
    d.box(3.726+e*.173,1.224,-.895,.028,.043,.138,brass)
 }
 d.box(3.726,1.224,-.836,.364,.048,.046,bark);
 for(const e of either){
    const x=e*1.276;
    d.box(x,.721,-1.049,.477,.096,.063,bark);
    for(const k of either)d.box(x+.171*k,.721,-1.013,.041,.044,.021,brass)
 }
 d.lamp(0,.756,-1.012,1.782,.021,.044,papaya,.69);
 for(let j=0;j<2;j++){
    const z=-1.141-j*.161;
    d.cylinder(3.717,1.371,z,.046,.923,shine,metal,9,'x');
    d.cylinder(3.277,1.375,z,.066,.138,brass,metal,8,'x')
 }
}

function shell(s,d,x,y,z,r,tint,dark){
 const at=(k,h,v=0)=>{
    const a=-1.295+k*2.59/12,u=r*h;
    return [x+u*sin(a),y+u*cos(a),z+v]
 };
 for(let i=0;i<12;i++){
   const v=i%2?.117:0,V=i%2?0:.117;
   s.q(at(i,.14,v*.328),at(i,1,v),at(i+1,1,V),at(i+1,.14,V*.328),i%2?tint:dark,concrete);
   s.trim(at(i,.088,v*.328),at(i,1,v),.024,brass);
   d.trim(at(i,1,v),at(i+1,1,V),.038,lit(0xffc085,1.051),light)
 }
 s.disk(x,y,z+.168,.238,.126,ink,metal,14);
 d.band(x,y,z+.248,.133,.188,.041,gold,metal,14)
}
export function iris(room){
 const {s,d,pt}=room;
 s.box(0,.997,-2.207,9.083,.861,2.11,bark,timber);
 s.box(0,1.44,-2.172,9.231,.074,2.159,brass);
 s.box(0,2.363,-3.684,9.166,2.293,.087,0x241638,grate);
 s.disk(.042,2.55,-3.541,.729,.112,lit(0xff8568,.688),light,32);
 for(let i=0;i<4;i++)s.box(.06,2.46-i*.133,-3.479,1.492,.034+i*.012,.039,0x412444);
 for(const e of either){
    shell(s,d,e*2.002,1.553,e<0?-3.24:-3.017,e<0?1.647:1.363,e<0?0x5076a3:0xad4939,e<0?0x345475:0x763040);
    for(let i=0;i<6;i++){
       const u=e*(3.447+i*.234);
       s.cylinder(u,2.493,-2.116,.168,1.992,i%2?0x7f213a:0x9e3241,timber,9);
       d.cylinder(u,2.133,-2.116,.18,.091,gold,metal,9)
    }
    s.box(4.522*e,2.48,-1.443,.296,2.144,.417,woodRed);
    d.lamp(4.548*e,2.546,-1.212,.043,1.642,.036,papaya,1.103)
 }
 s.box(0,3.421,-1.571,9.246,.262,.491,red);
 for(let j=-6;j<=6;j++){
   const x=.669*j;
   s.disk(x,3.388,-1.591,.206,.182,bark,metal,10);
   d.lamp(x,3.312,-1.429,.179,.054,.2,ivory,1.123)
 }
 // Small pieces of coloured scrim sit between the rail and footlights.
 // They are cut at slightly different crests to give the boat a wake.
 s.box(0,1.509,-2.132,6.887,.066,.051,iron);
 for(let row=0;row<2;row++){
    const z=-1.877+row*.267;
    for(let j=-6;j<=6;j++){
       const x=j*.488,u=x+.195*(row?1:-1),y=1.566+.057*sin(j*1.31+row*3.2)+.09*(1-row);
       s.tri([x-.32,1.479,z],[u,y,z],[x+.32,1.479,z],row?0x31637a:0x283761,concrete);
       if(y>1.558)d.trim([x-.127,1.492+(y-1.47)*.36,z+.019],[u,y,z+.019],.014,lit(row?0x8ae1df:0xffb097,.872),light)
    }
 }
 for(const e of either){
    s.box(e*4.444,2.435,-1.204,.117,1.742,.054,brass);
    for(let j=0;j<5;j++)d.disk(e*4.43,1.743+j*.344,-1.162,.045,.059,lit(0xffac5e,1.489),light,8);
    (room.lights??=[]).push([e*2.151,3.257,-2.646])
 }
 const [X,Z]=pt(0,-2.132);
 mechanism(room,'paper boat',0,1.543,-2.132,h=>{
    h.q([-.617,.206,0],[.626,.206,0],[.298,.032,0],[-.394,.032,0],papaya,concrete);
    h.q([-.617,.206,0],[.626,.206,0],[.179,.295,-.177],[-.268,.295,-.177],cream,concrete);
    h.tri([.028,.256,0],[.519,.342,0],[.023,.824,0],ivory,concrete);
    h.tri([-.012,.946,0],[-.043,.304,0],[-.471,.376,0],0x84ded6,concrete);
    h.trim([0,.011,-.012],[0,.965,-.012],.021,brass);
    h.disk(.054,.162,.023,.054,.039,lit(ivory,1.442),light,8)
 },(m,t,yaw)=>{
    const u=2.458*sin(t*.269+.163);
    m.position.set(X+u*cos(yaw),datum+1.542,Z-u*sin(yaw));
    m.rotation.z=.041*cos(t*1.473)
 });
 for(let j=-6;j<=6;j++){
    const x=.632*j;
    d.disk(x,1.326,-1.113,.041,.123,lit(j%2?ivory:gold,.979),light,8);
    s.box(x,.646,-.724,.439,.136,.411,ink);
    s.box(x,.844,-.736,.146,.356,.148,bark);
    d.box(x,.714,-.727,.188,.047,.211,brass);
    s.box(x,1.073,-.731,.526,.124,.463,j%3?woodRed:rose);
    s.box(x,1.189,-.526,.537,.443,.131,j%3?red:0x7e2c46);
    d.box(x,1.373,-.459,.489,.028,.021,gold);
    if(j%3===0)d.box(x,1.271,-.451,.104,.069,.029,brass);
    for(const e of either){
       d.box(x+e*.278,1.077,-.697,.057,.139,.426,bark);
       d.box(x+e*.278,1.156,-.697,.073,.044,.453,woodRed);
       d.disk(x+.198*e,1.17,-.458,.019,.022,brass,metal,6)
    }
 }
}
const woodRed=0x6a2836;
