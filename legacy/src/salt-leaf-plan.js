// Salt Leaf at 67. Local u points west and v out onto the north street.
// A long shallow canopy hangs above the pavement. The trays, chains and
// back wall are inside the original plinth, even for the narrowest lot.
const {PI,sin,cos,min,max,hypot}=Math;
export function bakeryPlan(b){
 const [west,east,turn]=b.footprint;
 const width=east[0]-west[0];
 const x=(west[0]+east[0])*.5,z=b.t,w=width*.5;
 const corner=hypot(turn[0]-east[0],turn[1]-east[1]);
 const inset=2.274;
 const half=min(w-1.25,10.85);
 const step=half*.4;
 const bays=Array.from({length:5},(_,i)=>({i,x:(i-2)*step,w:step}));
 const blades=[0,1,2].map(i=>{
    const end=w-.187;
    const left=-end+2*end*i/3,right=-end+2*end*(i+1)/3;
    return {left:left-(i?.455:0),right:right+(i===2?0:.454),top:[4.575,4.107,3.721][i],span:[2.238,1.936,1.637][i]}
 });
 const spur=min(1.846,.471*corner);
 const pt=(u,v)=>[x-u,z-v];
 return {x,z,w,bays,step,half,blades,inset,corner,spur,pt}
}
export const radius=.942,arms=6,period=36,centerY=2.03;
export function ovenPhase(t){
 // One carrier reaches the loading shelf every six seconds.
 const u=t/6;
 const tick=Math.floor(u),f=min(1,max(0,(u-tick-.354)/.646));
 return (tick+f*f*(3-2*f))*2*PI/arms
}
export function spindle(phase,j){
 const a=phase+j*2*PI/arms;
 return [radius*cos(a),radius*sin(a)]
}

// The return includes the two louvred corners. The clearance plane
// below each soffit is shared by a head in a boost and both camera arms.
export function leafCeiling(b){
 const {x,z,w,blades}=bakeryPlan(b),corner=b.footprint[7][1],outside=b.footprint[2][1];
 const chamfer=(X,Z,east)=>{
    const h=east?outside:corner,sign=east?1:-1;
    const u=sign*(X-x)-w,v=Z-z;
    const f=(u-v)*Math.SQRT1_2,d=(u+v)*.5;
    return d>-.42&&d<h-z+.42&&f>-.42&&f<1.484
 };
 return (X,Z)=>{
    if(X<b.l-1.54||X>b.r+1.54||Z<z-3.633||Z>max(corner,outside)+.53)return Infinity;
    const u=x-X,v=z-Z;
    let low=Infinity;
    if(v>=-.276){
       for(const sheet of blades)if(u>sheet.left-.421&&u<sheet.right+.421&&v<=sheet.span+.517)
          low=min(low,sheet.top-.553);
       if(v<1.16&&u>w-2.613&&u<w-.673)low=min(low,3.12);
       if(v<2.52&&Math.abs(u-.473)<2.211)low=min(low,3.507);
       if(v<3.6&&Math.abs(u+w+.59)<.697)low=min(low,4.668)
    }
    if(chamfer(X,Z,false))low=min(low,3.506);
    if(chamfer(X,Z,true))low=min(low,3.668);
    return low
 }
}
