// Coordinates are the luminous glass centres. The clock, steelwork and
// sighting glass share these values, including the interval between flashes.
export const beacons=[
 {id:'lock',name:'西堤',short:'交班',x:-320.4,y:50.534,z:-697.869,yaw:1.109,colour:0xff763a,t:.145},
 {id:'seed',name:'晴棚',short:'出棚',x:26.5,y:23.798,z:-695.278,yaw:-1.172,colour:0x53ffb1,t:.145},
 {id:'north',name:'北缝',short:'发车',x:-113.163,y:41.858,z:-833.928,yaw:-.26,colour:0xb9b1ff,t:2.035},
 {id:'return',name:'南站',short:'回电',x:-99.05,y:23.586,z:-649.96,yaw:-1.372,colour:0xffcc76,t:3.077}
];
export function pulse(i,t,s){
 const u=((t-beacons[i].t)%6+6)%6;
 if(i===0)return s.west||u<.47;
 if(i===1)return s.east||u<.334;
 if(i===2)return s.first?u<.277||u>.47&&u<1.253:u<.234;
 return s.signed&&(u<.277||u>.48&&u<1.426)
}
