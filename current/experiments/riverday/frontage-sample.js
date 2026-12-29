// An isolated measurement deck outside the walking district. Only included
// in the --sample build. Both facades use exactly the same constructor.
import {frame,slate,brick} from './mesh.js';
import {building,part,neighbour,size,scale} from './streetkit.js';
import {frontage} from './frontage.js';
import {windowThings} from './belongings.js';

export function testStreet(p){
 for(const old of [true,false]){
    const x=old?705:765;
    const set=building(p,frame(x,254),old?'quay-test':'new-test',old?'old':'city',25.53);
    const q=part(set),{K}=q,H=size(old?'oldFloor':'newFloor');
    const data=old?[
       [3.4,'LARK','left','shelves',0x305446,'fabric'],
       [3.8,'EDEN','right','flowers',0x664637,'none'],
       [3.7,'POST','none','press',0x485265,'fabric'],
       [3.5,'CLOVER','right','shelves',0x305346,'none'],
       [4,'COFFEE','left','cafe',0x942f27,'fabric'],
       [3.7,'PIER  FOUR','none','closed',0x34585a,'none'],
       [3,'Linn','right','flowers',0x334656,'none'],
       [3.8,'WEST','left','shelves',0x65534b,'fabric'],
       [3.5,'PAPER','none','press',0x223536,'none'],
       [4.1,'ROWAN','right','cafe',0x7f3933,'fabric'],
       [3.5,'BAY','left','shelves',0x416a6c,'none']
    ]:[
       [4.4,'FIELD','left','shelves',0x28474a,'glass'],
       [3.6,'IO','none','closed',0x324155,'none'],
       [4.2,'VERDE','right','flowers',0x45605a,'glass'],
       [3.8,'AIRE','none','cafe',0x866042,'none'],
       [4.1,'LIGHTWELL','left','press',0x2d5364,'glass'],
       [4.3,'ORBIT','right','cafe',0x30494e,'glass'],
       [3.6,'MILE','none','closed',0x594845,'none'],
       [4.1,'DECK','left','shelves',0x64554a,'glass'],
       [4.1,'HUELLE','none','flowers',0x43634d,'none'],
       [3.8,'EAST','right','cafe',0x2a4559,'glass']
    ];
    const bays=data.map(([w,name,door,display,color,cover],i)=>({
       name,w,door,color,display,cover,double:!old&&i%3!==0,number:door==='none'?null:32+2*i,
       hours:display==='closed'?[7,11]:[7,22],font:name==='Linn'?'brush':'narrow',paint:old&&i%3===2,
       blade:i%4===1?'E':null,items:i%4===0?[['stand',.766,.894,-.13]]:i%4===1?[['planter',-.693,.691]]:[]
    }));
    const {doors,centres}=frontage(set,[-20,0],[20,0],bays,{lane:old?3.84:5.33,edge:['lamp','bench','bike','papers','lamp','bin','rack','lamp']});
    if(doors.length<4||doors.some(o=>o.h<scale.singleH[0]||o.h>scale.pairH[1]))throw Error('Sample scale');
    for(const [i,door] of doors.entries()){
       neighbour(q,door.x-20,.778+.196*(i%2),.336+.714*i,['elder','neighbour','reader'][i%3],{hours:[0,24],shelter:true,offset:i*1.917})
    }
    q.box(0,-.227,4,57,.433,61,0xaba494,slate);
    q.box(0,H+.166,-1.857,40,.319,4.674,K.sill,slate);
    // One storey over each test shop sets the vertical scale.
    for(const [j,c] of centres.entries()){
       const w=data[j][0],x=c-20;
       q.box(x,H+1.96,-2.08,w-.011,3.5,3.987,old&&j%2?0xad684d:K.masonry,old&&j%2?brick:slate);
       for(const pos of [-w*.222,w*.222]){
          const a=x+pos,b=H+1.21;
          q.trim(a,b+.814,-.049,1.093,1.626,.145,0x354754,1);
          q.trim(a,b,.095,1.284,.082,.287,K.sill,slate);
          if(j%2===0)windowThings(q.sub(a,.157,0,b+.047),'plant')
       }
       q.box(x,H+3.753,-1.88,w,.228,4.291,K.sill,slate)
    }
    set.finish()
 }
}
