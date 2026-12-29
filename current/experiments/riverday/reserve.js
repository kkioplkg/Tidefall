// A former oxbow behind the inhabited embankment. Metres, same datum as
// the river. The slopes and the walk test use the very same height field.
import {banks,road as Y,chord,link} from './layout.js';
import {ease} from './weather.js';
const {PI,cos,sin,min,max,hypot,atan2,abs,round,floor}=Math,T=PI*2;
export const pond={x:-461,z:-228,w:181,d:142};
const {x:X,z:Z,w,d}=pond;
const E=a=>1+.097*sin(3*a+.42)-.127*cos(2*a-1.528)+.051*sin(5*a+.311)+.019*sin(7*a-.174)+.022*cos(11*a+.871);
export const pondEdge=(a,extra=0)=>[X+(w*E(a)+extra)*cos(a),Z+(d*E(a)+extra)*sin(a)];
export const margin=(x,z)=>{
 const u=(x-X)/w,v=(z-Z)/d;
 return 156*(hypot(u,v)-E(atan2(v,u)))
};
export function bankHeight(x,z){
 if(x<-742||x> -226||z< -455||z>18)return Y;
 const r=margin(x,z);
 if(r>25.)return Y;
 const h=Y-6.493*ease(20,-20,r);
 if(x< -467&&z< -192){
    const u=(x+535)/32,v=(z+254)/24;
    return max(h,-3.25+5.431*ease(1.253,.202,hypot(u,v)+.071*sin(u*6.63)))
 }
 return h
}
export const lakeBoundary=Array.from({length:108},(_,i)=>pondEdge(T*i/108));
export const isPark=(x,z)=>x<banks(z)[0]-.521;
export const pavilion={x:-314.931,z:-448.057,a:.281};
// A level timber landing. Its closed edges are physical rails in commons.
export const landing={x:-392,z:-111.5,w:10,d:37,y:Y+.089};
export function onDeck(x,z){
 return abs(x-landing.x)<landing.w/2+.19&&abs(z-landing.z)<landing.d/2+.17
}
export function greenhouse(x,z,r=0){
 const a=x-pavilion.x,b=z-pavilion.z,v=a*sin(pavilion.a)+b*cos(pavilion.a),u=a*cos(pavilion.a)-b*sin(pavilion.a);
 return abs(u)<23.5+r&&abs(v)<(abs(u)<8?11:8.5)+r
}
export const westWay=[
 [-102,9],[-126,5],[-147,-41],[-147,-97],[-157,-183],[-145,-238],[-149,-319],
 [-164,-371],[-190,-431],[-218,-470],[-247,-483],[-262,-466],[-276,-449],[-292,-437],[-311.21,-434.78]
];
const cycle=Array.from({length:85},(_,j)=>pondEdge(j*T/84,32.761+6.721*sin(3.74*T*j/84)*sin(PI*j/84)));
const ford=Array.from({length:32},(_,i)=>{
 const z=-555-34.989*i;return [banks(z)[0]-26.73-6.739*sin(.456*i),z]
});
export const trails=[westWay,cycle,
 [[-204.1,-502.3],[-219,-490],[-247,-483],[-292,-492],[-335,-499],[-356,-483],[-357,-452],[-340,-425],[-311.21,-434.78]],
 [[-311.21,-434.78],[-304.24,-409],[-293,-378],cycle[74]],
 [[-321,-428],[-377,-434],[-403,-432],cycle[65]],
 [[-247,-483],[-264,-512],...ford],
 [[-149,-318],[-182,-304],[-221,-282],cycle[81]],
 [[-147,-97],[-183,-106],[-225,-91],cycle[7]],
 [[-126,5],[-192,6],[-311,21],[-382,20],[-485,0],cycle[24]],
 [[-356,-483],[-418,-486],[-535,-555],[-610,-697],[-681,-841],[-733,-992],[-846,-1078],[-899,-1137]],
 [[-460,12],[-607,67],[-789,33],[-884,-155],[-806,-351],[-713,-446],[-571,-480],[-417,-487]]
];
const buckets=new Map();
for(let [j,line]of trails.entries()){
 for(let i=1;i<line.length;i++){
    const h=chord(line[i-1],line[i]),r=11;
    for(let y=floor((min(h.z,h.Z)-r)/32);y<=floor((max(h.z,h.Z)+r)/32);y++)
    for(let k=floor((min(h.x,h.X)-r)/32);k<=floor((max(h.x,h.X)+r)/32);k++){
       const f=y*4096+k;
       if(!buckets.has(f))buckets.set(f,[]);
       buckets.get(f).push([h,j===0?3.96:j<3?2.517:2.24]);
    }
 }
}
export function parkLane(x,z,r=1.31){
 const a=buckets.get(4096*floor(z/32)+floor(x/32));
 if(!a)return false;
 for(let [h,v]of a){
    const [u,b]=h.uv(x,z);
    if(u> -r-v&&u<h.len+r+v&&abs(b)<r+v)return true
 }
 return false
}
export const pathLimit=(x,z)=>parkLane(x,z,1.93)||greenhouse(x,z,4.16)||hypot(x+373,z+77)<14.87||abs(x-landing.x)<10&&abs(z-landing.z)<26||
    x<-187&&x>-264&&z> -515&&z< -465;

