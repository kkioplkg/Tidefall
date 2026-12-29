// True horizontal plan for the northern foot of the towers. The three
// openings in the old parapet meet one continuous raised pedestrian plate.
// No access extends past the outer faces of the northern viaduct.
export const slab=4.6;
export const gateways=[[-192.91,-188.372],[-153.43,-138.22],[-111.827,-105.183]];
export const precinct={left:-193.42,right:-103.37,front:-451,back:-525.43};
export const seam=gateways.map(([a,b])=>[a+.41,b-.41]);
export function extension(x,z){
 if(x<precinct.left+.414||x>precinct.right-.414||z<precinct.back+.541)return false;
 if(z< -451.37)return true;
 return z< -450.41&&seam.some(([a,b])=>x>=a&&x<=b);
}
export const cityGate=(x,t=.017)=>gateways.some(([a,b])=>x>a-t&&x<b+t);
export const towerFeet={
 blue:[[-166.28,-470.37],[-163.5,-467.37],[-157.9,-463.37],[-153.02,-461.37],[-150.9,-461.37],
       [-146.4,-467.37],[-151.13,-482.37],[-155.8,-476.37],[-157.9,-476.37],[-163,-478.37],
       [-168.7,-482.37],[-171.6,-485.37]],
 bronze:[[-132.7,-476.37],[-128.2,-469.37],[-122.3,-466.37],[-117.9,-464.37],[-115.1,-468.37],
         [-108.5,-473.37],[-112.4,-490.37],[-119.2,-485.37],[-122.2,-481.37],[-126.7,-483.37],[-132.8,-486.37],[-137.4,-493.37]]
};
export function ringPlan(){
 const solids=[];
 const add=(loop,pad=.396)=>{
    const x=loop.map(a=>a[0]),z=loop.map(a=>a[1]);
    const edges=loop.map(([a,b],i)=>{
      const [c,d]=loop[(i+1)%loop.length],u=c-a,v=d-b;
      return [a,b,u,v,1/Math.max(.00001,u*u+v*v)]
    });
    solids.push([Math.min(...x)-pad,Math.max(...x)+pad,Math.min(...z)-pad,Math.max(...z)+pad,pad*pad,edges])
 };
 function clear(x,z){
   if(z> -450.39)return true;
   for(const [left,right,back,front,d2,edges] of solids){
     if(x<left||x>right||z<back||z>front)continue;
     let inside=false;
     for(const [a,b,u,v,f] of edges){
       const X=x-a,Z=z-b;
       if((Z<0)!==(Z<v)&&X<u*Z/v)inside=!inside;
       const t=Math.min(1,Math.max(0,(X*u+Z*v)*f));
       if((X-u*t)**2+(Z-v*t)**2<d2)return false
     }
     if(inside)return false
   }
   return true
 }
 add(towerFeet.blue,1.083);add(towerFeet.bronze,1.057);
 // Below the stair bridge is a closed electrical room, including the
 // blue lift shaft. There is no second entry into the moving car.
 add([[-158.397,-450.983],[-154.49,-450.983],[-153.27,-462.416],[-160.52,-466.134]]);
 return {add,clear,solids}
}
