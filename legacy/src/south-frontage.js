import {blueRoom,brewhouse,lanternInn,sundialShop,bunkroom,hydroponics} from './south-suites.js';
import {clothHouse} from './south-studios.js';

// The four 9.65 m shop grids under each tower are shared by the wall builder,
// signage, and occupied floors. Angles are relative to the flight axis.
const suites=[
 [-1,0,12.733,18.794,8.719,4.747,sundialShop,'Under the hour','lens'],
 [-1,2,12.721,18.586,8.777,5.283,blueRoom,'Quartet','cloth'],
 [-1,3,9.61,12.268,8.478,4.12,bunkroom,'Crew rooms','rack'],
 [-1,3,15.663,19.29,8.611,4.675,lanternInn,'Cabin 08','leaf'],
 [1,0,12.776,18.578,8.796,5.376,lanternInn,'Orange line','brick'],
 [1,0,22.64,28.668,8.796,5.467,clothHouse,'Pattern bench','cloth'],
 [1,2,12.771,18.823,8.864,5.391,brewhouse,'Night roast','brick'],
 [1,2,22.623,28.623,8.794,4.927,hydroponics,'Tidal vines','flora'],
 [1,3,9.476,12.35,8.643,4.383,hydroponics,'Sprout floor','rack'],
 [1,3,15.692,21.513,8.797,4.768,lanternInn,'Last table','leaf'],
 [1,3,25.148,28.83,8.657,4.379,bunkroom,'Crew rooms 02','rack']
];
export const onFlightLane=(x,z)=>Math.abs(Math.abs(x)-9)<.011&&Math.abs(z-95.3)<.011;
export const hasCabin=(s,j)=>suites.some(a=>s===a[0]&&j===a[1]);
export function cutBase({x,z,w,d,h},paint,box,list){
 const s=Math.sign(x),wall=x-s*w/2;
 if(!onFlightLane(wall,z)){
   box(x,4.94+h*.5,z,w,h,d,paint);return
 }
 const back=5.93,bottom=4.94,top=bottom+h;
 box(x+s*back*.5,bottom+h*.5,z,w-back,h,d,paint);
 for(let j=0;j<4;j++){
   const span=d/4,mid=z+s*(j-1.5)*span;
   const row=suites.filter(a=>a[0]===s&&a[1]===j);
   let y=bottom;
   const fill=(a,b,center=mid,len=span)=>{
      if(b>a&&len>.005)box(wall+s*back*.5,(a+b)*.5,center,back,b-a,len,paint)
   };
   for(const [,,floor,ceiling,width,depth,furnish,title,style]of row){
     if(floor<y||width>span||ceiling>top||depth>back)throw Error('Podium span exceeded at '+title);
     fill(y,floor);
     for(let dir of [-1,1])fill(floor,ceiling,mid+dir*.25*(span+width),(span-width)*.5);
     list.push({name:'Lane · '+title,center:[wall,floor,mid],yaw:-s*Math.PI/2,width,
       height:ceiling-floor,depth,furnish,style,bank:true,wall:501+s*11+j,side:s>0?6:2,podium:true});
     y=ceiling
   }
   fill(y,top);
 }
}
