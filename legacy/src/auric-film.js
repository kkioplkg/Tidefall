// Six Crossings, told in a single simulation interval. A shot has a start
// time, name, door back into play, two [eye, subject, field] marks and optional
// lens instructions. Trams, people, ink, lifts and water never change clocks.
import {carAt,stops,deck,berth,railRide,round} from './crosstown.js';
import {cycle,passes} from './sixth-page.js';
const {atan2,hypot,sin,PI}=Math;
export const auricSeconds=100,offset=2.8;
export const crossings=passes.map(t=>t-offset);
export const auricChapters=[
 [0,'远岸','Across the reach'],
 [16.2,'蓝纸','Blue paper'],
 [31.8,'一个靠窗的位子','A window seat'],
 [48.6,'另一端','The far end'],
 [64.8,'金柳池','Under the willow'],
 [82.2,'第六班车','The sixth crossing']
];

// Never deposit the player on an inaccessible roof, in a shop or on the
// track. Each jump arrives at a pedestrian approach to the subject.
export const stopsInFilm={
 quay:['金塔广场',-151,-400,-151,45,-463],
 gate:['菱形门架',-151,-409.1,-151,11.21,-430],
 arch:['北街',-143.68,-449.75,-142.34,10.028,-471.16],
 axial:['北街尽头',-142.33,-482.812,-142.4,15,-521],
 clock:['日蚀仪',-142.41,-498.34,-142.41,16.48,-523],
 hand:['Ines 身旁',-161.912,-505.621,-163.195,5.646,-505.189],
 market:['新月夜市',-179.827,-483.52,-177.964,8.558,-462.41],
 pavel:['文具摊',-183.46,-463.53,-181.16,6.12,-462.125],
 hall:['音乐厅前',-202,-420,-232,12.62,-420],
 stairs:['西站阶下',-181.236,-490.44,-181.2,11.32,-512.92],
 amber:['西站站台',stops[0],berth,stops[0],13.955,-518.67],
 coach:['11 号线车内',stops[0],berth,stops[0],13.955,-518.67],
 halo:['东站站台',stops[1],berth,stops[1],13.955,-518.67],
 under:['东站桥下',-104.668,-515.433,-58.763,3.1,-519.41],
 library:['图书馆前',-72,-420,-42,12.62,-420],
 pad:['浮空车站',-91.76,-411.3,-87.982,6.31,-406.6],
 east:['东站阶下',-117.077,-492.761,-115.8,10.12,-504.67],
 pool:['金柳池',-163.7,-494.967,-168,7.78,-501.4],
 crown:['金塔电梯',-154.575,-443.72,-156.4,9.72,-452],
};

export const auricShots=[
 [0,'Ironwork','quay',[-.38,1.47,2.89,1.29,80,-482,55],[.12,1.864,2.42,-4.96,86,-484,52],{u:1}],
 [3.4,'Downtown','gate',[-151,7.91,-397.74,-151,15.84,-431,63],[-151,6.32,-414.15,-151,11.73,-430,62],{'u':1}],
 [6.4,'One','axial',[-142.39,6.1,-474.78,-142.41,12.41,-514,55],[-142.45,6.542,-485.121,-142.41,15.42,-522,50],{'u':1}],
 [9.5,'Ines','hand',[-161.92,5.72,-505.47,-163.203,5.782,-505.252,28],[-161.937,5.85,-505.272,-163.136,5.535,-505.248,31],{'ap':0.014}],
 [12.6,'Turquoise','hand',[-163.188,5.668,-505.423,-163.121,5.326,-505.478,39],[-163.1285,5.689,-505.393,-163.057,5.329,-505.452,37],{'ap':0.006}],
 [16.2,'The Crescent','market',[-180.21,6.19,-487.59,-175.85,9.062,-466,59],[-178.42,6.51,-481.899,-176.09,8.872,-463,58],{u:1}],
 [19.6,'Pavel','pavel',[-181.393,6.231,-465.39,-181.115,6.158,-462.362,43],[-180.642,6.143,-463.763,-181.113,6.145,-462.151,36],{'u':1,'ap':0.012}],
 [22.8,'Two','clock',[-128.67,17.969,-505.693,-144.191,15.688,-521.421,55],[-134.91,16.157,-506.775,-152.191,14.11,-519,53],{u:1}],
 [26.2,'Nocturne','hall',[-196.7,7,-420.08,-230,13.291,-420,55],[-204.22,6.508,-420.19,-230,14.18,-420,56],{u:1}],
 [29,'AMBER','stairs',[-181.238,6.18,-488.35,-181.211,12.632,-512.34,59],[-181.24,7.522,-494.28,-181.21,13.258,-514.76,61],{'u':1}],
 [31.8,'Doors','amber',[-183.93,14.26,-511.61,-181.601,13.861,-518.637,52],[-181.686,14.214,-514.385,-181.252,13.9,-518.64,58],{u:1}],
 [34.7,'Boarding','coach',[-2.241,14.033,-518.583,1.65,13.892,-518.631,64],[-1.105,14.132,-518.55,1.87,13.994,-518.618,65],{car:1,ap:.005}],
 [38.1,'Garden side','coach',[1.641,14.271,-518.19,1.51,10.88,-496.29,66],[1.64,14.131,-518.181,1.512,10.124,-493.61,66],{'car':1}],
 [41.3,'Three','coach',[0.504,14.187,-517.544,4.71,10.758,-491.34,60],[0.576,14.166,-517.563,-2.685,9.82,-493.37,58],{'car':1}],
 [44.4,'HALO','halo',[-134.81,15.365,-509.99,-121.84,13.773,-518.7,53],[-130.686,15.846,-509.732,-117.064,14.473,-518.46,52],{'u':1}],
 [48.6,'The lower road','under',[-104.225,6.856,-518.47,-66.436,4.205,-519.12,49],[-101.44,5.382,-518.491,-67.52,4.058,-519.46,48],{'u':1}],
 [51.6,'Lantern','library',[-81.3,6.821,-420.095,-42,13.612,-420,52],[-72.79,7.95,-420.099,-42,14.951,-420,54],{u:1}],
 [54.2,'Gate N','pad',[-93.197,6.841,-402.841,-88.241,6.076,-407.364,58],[-88.318,6.998,-400.195,-87.099,6.264,-407.29,57],{u:1}],
 [56.6,'Four','east',[-133.22,6.03,-507.76,-138.4,15.9,-521,64],[-134.53,6.626,-507.093,-146.32,16.678,-520.9,68],{'u':1}],
 [59.9,'The workshop','crown',[-186.721,166.981,-518.19,-179.61,167.448,-529.46,52],[-182.87,166.652,-514.524,-180.698,167.262,-529.904,47],{u:1}],
 [62.7,'Orbit','crown',[-160.641,105.217,-457.903,-153.052,104.566,-475.657,51],[-162.081,104.3,-458.853,-153.378,104.69,-475.62,51],{u:1}],
 [64.8,'A tree indoors','crown',[-181.715,84.488,-514.255,-180.19,85.132,-528.72,48],[-179.951,84.39,-518.879,-181.412,85.176,-529.267,54],{u:1}],
 [67.7,'A tree outside','pool',[-171.496,6.419,-492.271,-168,9.754,-501.382,62],[-165.29,6.185,-492.548,-167.522,8.75,-501.933,62],{u:1}],
 [71.4,'Fountain','hand',[-161.71,5.689,-505.392,-163.205,5.652,-505.267,31],[-162.25,5.914,-505.102,-163.239,5.836,-505.235,30],{ap:.018}],
 [74.1,'Five','hand',[-163.689,5.773,-504.342,-144.22,13.04,-522.23,50],[-163.481,5.998,-504.466,-143.29,14.331,-523,47],{ap:.003}],
 [77.9,'A fifth mark','hand',[-163.035,5.71,-505.227,-163.021,5.329,-505.412,39],[-163.063,5.705,-505.278,-163.027,5.33,-505.411,38],{'ap':0.006}],
 [82.2,'Meridian','quay',[-173.33,161,-423.284,-172.912,176.188,-438.269,63],[-158.284,180.996,-427.58,-161.943,195.672,-442.622,61],{u:1}],
 [85.8,'After hours','arch',[-141.475,6.191,-461.691,-143.18,10.412,-488.24,59],[-142.421,6.62,-470.99,-143.423,10.923,-491.399,58],{u:1}],
 [89.2,'Six','clock',[-142.41,12.354,-492.48,-142.414,15.661,-522.612,48],[-142.41,15.735,-499.55,-142.414,16.246,-522.998,52],{u:1}],
 [93.4,'The sixth line','hand',[-163.032,5.648,-505.298,-162.971,5.34,-505.343,39],[-163.098,5.722,-505.364,-163.034,5.33,-505.417,39],{'ap':0.004}],
];

function view(x,y,z,X,Y,Z,fov,upright){
 const dx=x-X,dz=z-Z;
 return {x,y,z,a:atan2(dx,dz),b:atan2(Y-y,hypot(dx,dz)),fov,upright:!!upright};
}
export function auric(time){
 const t=Math.max(0,Math.min(time,auricSeconds)),sim=t+offset;
 let i=0;
 while(i+1<auricShots.length&&auricShots[i+1][0]<=t)i++;
 const [start,name,door,from,to,lens={}]=auricShots[i],end=auricShots[i+1]?.[0]??auricSeconds;
 const u=(t-start)/(end-start),blend=u*(.63+.37*u*(3-2*u));
 let [x,y,z,X,Y,Z,fov]=from.map((n,k)=>n+(to[k]-n)*blend);
 if(lens.car){
   const car=carAt(sim);x+=car.x;X+=car.x
 }
 const focus=hypot(x-X,y-Y,z-Z);
 const p=view(x,y,z,X,Y,Z,fov,lens.u);
 const vessel={x:-88,y:5.15+.049*sin(sim*2.67),z:-407,a:PI,b:0,roll:0,turn:0,rise:0,phase:'park',speed:0,mode:'out'};
 return {...p,shot:i,name,door,start,end,sim,vessel,film:true,reel:3,rack:[focus,lens.ap||0,lens.ev||1]};
}

export function doorstep(t,model,cityTime){
 const take=auric(t),key=take.door;
 const [place,x,z,X,Y,Z]=stopsInFilm[key];
 // Advancing to the same pass keeps other people's clocks monotone.
 const now=take.sim+cycle*Math.max(0,Math.ceil((cityTime-take.sim)/cycle));
 const player=view(x,model.ground(x,z)+1.8,z,X,Y,Z,57,true);
 if(key==='coach'){
    // This chapter boards at AMBER. Resume the open portion of the
    // same run, without waiting for another car or changing its heading.
    const elapsed=take.sim-round;
    const ride=railRide({x:stops[0],z:berth,y:deck+1.8,a:0,b:0},now-elapsed);
    const {x,y,z,a,b,fov}=take;
    return {place,now,player:{x,y,z,a,b,fov,upright:false},ride,elapsed};
 }
 return {place,now,player};
}
