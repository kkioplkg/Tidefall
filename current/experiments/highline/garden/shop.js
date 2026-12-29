import {Draw,wood,bronze,glow,slate,porcelain,brick,leaded,pane,linear,rng} from '../kit.js';
import {dress} from './emporium.js';
import {sonnet} from './sonnet.js';
import {frame} from '../detail.js';
import {plaque,starMark} from '../letter.js';
import {X,Z,N,S,D,door,main,shop,ceil,posts} from './floor.js';
import {ground as y} from './plan.js';
import {rect,colours as C} from './base.js';
import {fill,disk,bow,curve,practical,irisMark,arc,rim,strand,petal} from './mould.js';
const {PI,sin,cos,abs,sqrt,min,max}=Math;
const ivory=0xf1deba,coal=0x1f2d30,gold=0xf6c87c,light=linear(0xffd092,1.977);
export const windowNames=[
 ['SEEDS',0x2f594a,0xdcc691,'seeds'],['TEMPO',0x463239,0xd4ad79,'time'],['MAREE',0x2b505c,0xa9c6b0,'atlas'],['SONNET',0x70342d,0xe5bf90,'books'],['SOLA',0x895130,0xdfb679,'tea'],
 ['AMBRE',0x623e33,0xd4a080,'sweets'],['CALLA',0x3e5758,0xf5d7c4,'seeds'],['PICA',0x9b513e,0xeac793,'books'],['ORBIT',0x273849,0x9eacae,'atlas'],['FABLE',0x6b3635,0xd7bb8d,'toys']
].map(([title,ink,plaster,type],id)=>{
 const sign=id<5?-1:1,z=posts[id%5]+3.82,at=X+sign*(main+.566);
 return {title,ink,plaster,type,id,z,sign,at}
});
export function front(g,d,glass,q){
 const {at,z,title,ink,plaster,type,sign,id}=q;
 const f=frame(at,z,-sign*PI/2);
 const w=3.213;
 // The lead frame and the glazing are made separately. Behind each window
 // is a room just over three metres deep with a continuous floor and soffit.
 const pack=(u,Y,v,w,h,t,c,k=0)=>f.box(g,u,y+Y,v,w,h,t,c,k);
 pack(0,1.712,-3.377,6.484,3.471,.114,plaster,brick);
 pack(0,.025,-1.671,6.494,.051,3.463,0x795136,wood);
 pack(0,3.322,-1.615,6.461,.071,3.529,plaster,wood);
 for(let s of [-1,1])pack(s*3.277,1.684,-1.261,.142,3.435,4.376,ink,wood);
 pack(0,.234,0,6.513,.474,.278,ink,wood);
 pack(0,.081,.091,6.518,.148,.163,coal,porcelain);
 pack(0,.477,.084,6.526,.052,.194,C.brass,bronze);
 pack(0,2.923,.046,6.544,.866,.344,ink,wood);
 pack(0,3.341,.077,6.546,.102,.398,coal,wood);
 for(let a of [2.503,3.187])pack(0,a,.208,6.466,.044,.083,gold,bronze);
 pack(0,2.297,.016,6.492,.039,.147,ink,bronze);
 pack(0,2.216,.054,6.422,.021,.136,C.brass,bronze);
 for(let j=-2;j<=2;j++){
    const u=j*1.246,b=j===-2?.063:j===2?-.063:0;
    f.box(d,u+b,y+.264,.143,1.071,.269,.043,coal,wood);
    f.box(d,u+b,y+.264,.168,.961,.189,.036,ink,wood);
    for(let k of [-1,1])if(j===2||k<0){
        pack(u+k*.623,1.428,.036,.081,2.086,.18,ink,wood);
        f.box(d,u+k*.623,y+1.388,.141,.021,2.013,.048,C.brass,bronze)
    }
    f.box(d,u,y+2.389,.026,1.16,.13,.09,j%2===0?0xb9874c:0x5e8074,bronze)
 }
 glass.face(f.at(3.211,0),f.at(-3.211,0),y+.505,y+2.449,0xf4d8b3,pane);
 identity(g,d,f,q);
 for(let u of [-1.974,0,1.974]){
    const v=.937+.122*cos(id);
    pack(u,3.035,-v,.047,.577,.041,gold,bronze);
    let [a,b]=f.at(u,-v);
    g.stick(a,y+2.796,b,.206,.205,ink,bronze,10,.055);
    g.stick(a,y+2.753,b,.041,.149,light,glow,8);
    practical(g,[a,y+2.66,b],u===0?1.744:1.646,.393)
 }
 return f
}
export function showWindows(add,context,B){
 const g=new Draw('Iris · fronts'),d=new Draw('Iris · brass'),glass=new Draw('Iris · glazing');
 const fronts=[];
 for(let q of windowNames)if(q.id===3)sonnet(g,d,glass,add,q);else fronts.push({f:front(g,d,glass,q),q});
 add(g);add(d,{cut:79});add(glass,{panel:true,cut:121});return dress(add,context,fronts)
}

import {word} from './sign.js';
function identity(g,d,f,q){
 const {id,type,title,ink,plaster}=q;
 const back=(u,Y,v,w,h,t,c,k)=>f.box(g,u,y+Y,v,w,h,t,c,k);
 const line=(u,Y,v,w,h,t,c,k)=>f.box(d,u,y+Y,v,w,h,t,c,k);
 const small=(u,Y,t,h,add={})=>word(d,f,u,y+Y,.275,t,h,{edge:C.copper,face:linear(0xffda91,1.34),space:8,depth:.021,...add});
 const marks=()=>{
    for(let i of [-1,1]){
       disk(d,f,i*2.599,y+2.867,.231,.189,.19,.032,C.copper,bronze,14);
       disk(d,f,i*2.599,y+2.867,.257,.146,.147,.035,coal,bronze,14);
       irisMark(d,f,i*2.599,y+2.869,.279,.124,gold,bronze)
    }
 };
 if(type==='atlas'&&id!==8){
    for(let i of [-1,1]){
       for(let j=0;j<9;j++){
          line(i*(1.854+j*.12),2.864,.236,.024,j%4===0?.253:.143,.014,C.brass,bronze)
       }
    }
    word(d,f,0,y+2.714,.273,'MAREE',.274,{font:'mono',space:47,maxWidth:3.2});
    return
 }
 if(type==='toys'){
    for(let s of [-1,1])for(let i=0;i<6;i++){
       let u=s*(1.447+i*.237);
       starMark(d,...f.p(u,y+2.84+.106*cos(i*3.188),.263),f.a,i%2?.077:.119,gold,bronze)
    }
    small(0,2.691,'FABLE',.327,{font:'narrow',aspect:1.533,space:19,face:C.honey});
    for(let j=-4;j<=4;j++){
       const u=j*.672;
       disk(d,f,u,y+2.401,.11,.023,.021,.01,light,glow,7)
    }
    return
 }
 if(type==='sweets'||type==='seeds'&&id===6){
    const cola=type==='sweets';
    const tone=cola?linear(0xffbd7c,1.851):linear(0xc3f0d3,1.477);
    small(0,2.619,cola?'Ambre':'Calla',.408,{font:'brush',aspect:1.206,face:tone,space:0});
    for(let i of [-1,1]){
       for(let j=-1;j<=1;j++){
         const length=1.294-abs(j)*.314;
         line(i*2.214,2.834+j*.072,.236,length,.016,.026,j?C.brass:tone,j?bronze:glow)
       }
       if(!cola)irisMark(d,f,i*1.29,y+2.849,.252,.193,plaster,porcelain);
    }
    return
 }
 if(type==='time'){
    for(let s of [-1,1]){
       f.box(d,1.386*s,y+2.849,.231,.011,.43,.034,C.copper,bronze);
       for(let j=-2;j<=2;j++){
          const u=s*1.596,V=y+2.844;
          d.truss(f.p(u,V+j*.03,.246),f.p(u+s*(1.227-.071*abs(j)),V+j*.124,.246),.013,.016,C.brass,bronze)
       }
    }
    plaque(d,...f.p(0,y+2.681,.257),f.a,title,.309,{space:5.497,weight:.082,color:linear(0xffce84,1.744),mat:glow});
    return
 }
 if(type==='books'){
    small(0,2.678,'PICA',.326,{space:23,aspect:1.51});
    for(let [u,t]of [[-2.013,'PRINTS'],[2.013,'BINDERY']])
       plaque(d,...f.p(u,y+2.757,.264),f.a,t,.143,{space:3.711,color:ivory,mat:porcelain,weight:.084});
    return
 }
 if(type==='tea'){
    marks();
    small(0,2.673,'SOLA',.346,{font:'parallel',space:16,depth:.021,face:C.honey,aspect:1.106});
    return
 }
 if(id===8){
    for(let i of [-1,1]){
       for(let j=0;j<3;j++)line(i*2.187,2.861+j*.071,.238,1.216-.254*j,.021,.038,j?C.brass:light,j?bronze:glow)
    }
    small(0,2.719,'ORBIT',.312,{font:'arcade',space:13,aspect:1.031,face:linear(0xd8e5dc,1.541)});
    return
 }
 marks();
 plaque(d,...f.p(0,y+2.694,.257),f.a,title,.304,{space:4.87,weight:.074,color:linear(0xffce84,1.744),mat:glow})
}
