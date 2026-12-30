// Meridian · east colonnade. Positive s follows the walk to the north.
// Along the straight elevation s = -v. Both chamfers keep 12 m of frontage.
import {meridian as M} from './layout.js';
export const bayWidth=(61.635-11.926)*2/16;
export const northing=i=>(i-7.5)*bayWidth;
export const face=76.30;
export const lining=3.59;
// sign, use, opening hours, enamel, entry. Closed display doors retain a
// real threshold. Open rooms have space for a visitor on the near side of
// a counter or noticeboard, including when the shop staff have gone home.
// The public notices, clinic, mail and wayfinding keep their night light.
// Independent cafes and the newsstand run beyond the ordinary workday.
export const eastHours=[7,20];
const plan=[
 ['MORNING','bread',[6,15],0x913e2e],
 ['Opal','coffee',[7,23],0x285651,true],
 ['BREAKFAST CLUB','booth',[7,23],0x285651],
 ['VALE','florist',[8,19],0x3f594f,true],
 ['STEMS','herbs',[8,19],0x596445],
 ['COBALT','repair',[9,19.5],0x314a67,true],
 ['FOLD','fabric',[10,19],0x803e46],
 ['TIDE','press',[7,22],0x28435c,true],
 ['LANTERN','books',[10,23],0x804830],
 ['TIDAL COUNCIL','notices',[0,24],0x334f50,true],
 ['LINN','clinic',[0,24],0x34605e],
 ['KITE','nursery',[7,17.5],0x995d36],
 ['FONT','arts',[9,18],0x855143],
 ['AEROMAIL','mail',[0,24],0x2c4666,true],
 ['OVERTONE','music',[11,19],0x52435f],
 ['NORTH   01','north',[7,22],0x284d4c,true]
];
export const eastBays=plan.map(([name,use,hours,paint,open=false],i)=>
 ({name,use,hours,paint,open,i,s:northing(i)}));
export const endShops=[
 {name:'SOUTH   03',use:'arrival',hours:[0,24],paint:0x405449},
 {name:'DAYBREAK',use:'lamps',hours:[9,19],paint:0x77472e},
 {name:'STEREO',use:'record',hours:[10,23],paint:0x5f3d4c},
 {name:'AUREOLE',use:'garden',hours:[8,19],paint:0x435646}
];
// Only the occupied 3.6 m strip of the east wall is cut from the tower
// collision polygon. The shell, thresholds and furniture have their own
// colliders. Keep this test in the same coordinates as the floor.
export function inSuite(u,v,r=0){
 if(u<face-lining+r||Math.abs(v)>8*bayWidth-r)return false;
 const i=Math.floor((8*bayWidth-v)/bayWidth);
 return !!eastBays[i]?.open&&Math.abs(v+northing(i))<bayWidth*.5-.06-r
}
export const eastThreshold={open:(x,z,r)=>inSuite(x-M.x,z-M.z,r)};
export function inArcade(u,v){
 if(u<26.83||u>81.58||v>74.386||v< -65.38)return false;
 if(u<61.404&&v>69.553&&v<74.386)return true;
 const d=Math.abs(v);
 if(d<=50.11&&u>=face-.32)return true;
 if(u>=61.238&&d>=49.26&&u+d>=125.38&&u+d<133.33)return true;
 return u>=56.995&&v>57.93&&u+v>127.77&&u+v<134.97
}
