import {light,metal,wood,cloth,lamp,S,PI} from './nursery-base.js';
import {Air,loft,night,blue,black,lake,patina,slate,steel,alum,brass,cider,peach,bone,ice,tan,gold,pearl,green} from './nadir-room.js';
import {Cabin,signs} from './nadir-print.js';
import {travelCase} from './supper-terminal.js';
import {steel as chrome,wood as oak,wool,vinyl,lacquer,matte,emit,mul} from './supper-craft.js';
import {pot,clump} from './nursery-grove.js';
import {random} from './sky.js';

// Positive x is to the right as seen from the pad. Every row is a fixture:
// the walking tests and the occupants refer to these exact seat centres.
const pitch=.859,brick=0xa74132,plum=0x732733;
export const rows=[
 [-7.583,0,1.036,4,-1,lake],
 [-7.743,loft,1.126,4,-1,brick],
 [8.647,loft,2.246,5,1,lake],
 [8.647,loft,3.002,5,-1,lake],
 ...S.flatMap(s=>[
   [8.614*s,0,22.411,6,-1,0x1c415e],
   [8.094*s,0,21.637,5,1,patina],
   [8.964*s,loft,23.231,6,-1,brick]
 ])
];
export const plants=[
 [-12.25,0,5.367,.95],[-12.581,0,15.43,.91],[12.581,0,15.43,1.25],
 ...S.flatMap(s=>[[s*12.397,0,22.28,1.13],[s*6.065,loft,24.687,.9],[s*12.579,loft,1.176,1.069],[s*5.768,loft,5.844,.92]])
];
export const luggage=[
 [-9.598,0,1.318,-.274,brick],[-9.359,loft,1.844,.37,lake],[6.116,loft,1.552,-.117,0xb8753a],
 [11.309,loft,2.996,1.15,plum],[11.43,0,22.819,1.935,0xb0643d],[-11.566,0,22.611,-1.34,0xab8d48],
 [6.738,0,23.379,-.376,plum],[11.038,loft,24.186,2.73,patina],[-8.32,loft,24.108,2.34,0xd77c47]
];
export function fixture(x,s,high){
 const test=y=>high===(y>0);
 for(const [u,y,d,count] of rows){
   if(test(y)&&Math.abs(x-u)<count*pitch*.5+.272&&Math.abs(s-d)<.695)return true;
 }
 for(const [u,y,d,r]of plants)if(test(y)&&Math.hypot(x-u,s-d)<.36+.398*r)return true;
 for(const [u,y,d]of luggage)if(test(y)&&Math.hypot(x-u,s-d)<.628)return true;
 if(high&&x< -5.413&&x> -10.264&&s>3.561&&s<6.61)return true;
 return false
}
export const chair=(index,seat)=>{
 const [u,y,d,n,sign]=rows[index];
 return {x:-(u+(seat-(n-1)*.5)*pitch),z:130+d,y,chair:.443,yaw:sign<0?0:PI}
};
function seating(h,det,a,index){
 const [x,y,d,count,sign,fabric]=rows[index],z=-d;
 h.at(x,y,z,sign<0?PI:0,()=>{
    h.box(0,.292,-.026,pitch*count-.115,.122,.126,slate,chrome);
    for(const t of S){
      const u=t*(count-1)*pitch*.5;
      for(const v of S){
        h.rail([u,.283,0],[u,.055,.262*v],.055,steel,chrome,6);
      }
      h.box(u,.038,0,.154,.074,.691,night,matte);
      h.box(u,.112,.234,.105,.041,.049,cider,emit+1.145);
    }
    const width=pitch-.116;
    for(let i=0;i<count;i++){
       const u=(i-(count-1)*.5)*pitch;
       const c=i===count-2&&index%2===0?0xae4c31:fabric;
       h.cushion(u,.396,.009,width,.104,.564,.074,.022,c,vinyl,2);
       h.at(u,.729,-.237,0,()=>{
          h.cushion(0,0,0,width,.739,.146,.113,.022,c,vinyl,2,'z');
          h.cushion(0,.228,.075,width-.156,.174,.066,.061,.018,mul(c,1.42),vinyl,2,'z');
       },1,-.163);
       h.box(u,.349,.207,width-.154,.034,.167,slate,chrome);
       if(i===(index*3+1)%count)h.box(u,.357,.292,.126,.022,.02,green,emit+1.283);
    }
    for(let i=0;i<=count;i++){
       const u=(i-count*.5)*pitch;
       h.rail([u,.314,0],[u,.618,-.178],.029,steel,chrome,6);
       h.rail([u,.316,.047],[u,.618,.183],.027,steel,chrome,6);
       h.cushion(u,.638,.001,.081,.062,.46,.039,.01,tan,oak,2);
    }
 });
 a.shadow(x,y,z,pitch*count*1.291,1.795,.777);
 for(let j=0;j<count;j++){
    const u=x+(j-(count-1)*.5)*pitch;
    det.box(u,y+.735,z-sign*.318,.446,.221,.021,night,matte);
    det.box(u,y+.651,z-sign*.341,.491,.101,.027,slate,chrome);
    if((j+index*3)%3!==0){
      det.box(u-.039,y+.747,z-sign*.341,.261,.137,.019,bone,wool);
      det.box(u-.038,y+.796,z-sign*.354,.213,.024,.012,brick,vinyl);
      det.box(u-.062,y+.743,z-sign*.355,.138,.036,.013,patina,vinyl);
    }
 }
}
function posters(m,d){
 for(const s of S){
   const x=s*13.486;
   for(const [i,z]of [-4.318,-13.421,-21.612].entries()){
     if((s===-1&&i!==1)||(s===1&&i!==0))continue;
     const y=9.599,w=5.82,h=4.44;
     m.box(x,y,z,.158,h+.212,w+.189,brass);
     m.box(x-s*.089,y,z,.048,h+.043,w+.05,night);
     m.labelRect(signs['poster'+(s<0?0:1)],x-s*.121,y,z,w,h,.918,-s*PI*.5);
     for(const t of S){
       d.box(x-s*.309,y+h*.5+.117,z+t*1.449,.728,.156,.152,slate);
       d.cylinder(x-s*.658,y+h*.5-.029,z+t*1.449,.141,.29,night,metal,12);
       d.cylinder(x-s*.658,y+h*.5-.181,z+t*1.449,.119,.038,lamp(pearl,1.686),light,12);
       for(const j of S)d.cylinder(x-s*.156,y+j*(h*.5+.047),z+t*(w*.5+.045),.043,.097,steel,metal,8,'x');
     }
   }
   for(const [i,z] of [-6.81,-14.21,-20.643].entries()){
     const w=3.411,y=3.161,h=1.635;
     m.box(x,y,z,.17,h+.179,w+.183,lake);
     m.labelRect(signs['zone'+(i+(s<0?1:0))],x-s*.091,y,z,w,h,1.19,-s*PI*.5);
     for(let j=-3;j<=3;j++){
       d.box(x-s*.009,1.62,z+j*.459,.089,.929,.404,slate);
       d.box(x-s*.073,1.818,z+j*.459,.081,.094,.083,steel);
     }
   }
   const u=s*8.013;
   m.box(u,4.372,-7.401,3.932,.798,.211,night);
   m.labelRect(signs.steps,u,4.371,-7.291,3.798,.653,1.319);
   m.box(u,4.024,-7.381,3.927,.039,.176,lamp(pearl,1.777),light);
   for(const t of S)m.beam([u+1.771*t,4.483,-7.448],[u+1.771*t,5.94,-6.568],.064,.076,steel);
   // The lower approach lights guide the visitor to the clear central aisle.
   for(let i=0;i<9;i++){
      const dz=-8.706-i*1.69;
      m.box(3.728*s,.006,dz,.056,.012,.608,lamp(ice,.63),23);
      m.box(3.846*s,.006,dz,.026,.012,.608,brass);
   }
 }
}
export function lounge({add}){
 const m=new Air(),d=new Air(),plantsMesh=new Air(),h=new Cabin(),det=new Cabin(),a=new Air(),bags=new Cabin();
 const rand=random(8829);
 rows.forEach((_,i)=>seating(h,det,a,i));
 for(const [x,y,s,yaw,tint]of luggage){
   bags.ticket=true;
   travelCase(bags,x,y+.004,-s,yaw,tint,.489,.616,true);
   a.shadow(x,y,-s,1.126,.979,.629);
 }
 posters(m,d);
 for(const [i,[x,y,s,r]]of plants.entries()){
    pot(m,x,y,-s,.392*r,.732*r,i%2?patina:tan,true);
    clump(plantsMesh,[x,y+.655*r,-s],1.267*r,rand,i%3,20,.874,1.296);
    clump(plantsMesh,[x,y+.652*r,-s],.853*r,rand,(i+1)%3,13,1.312,.62);
    a.shadow(x,y,-s,1.621*r,1.621*r,.78)
 }
 add(m,'travel posters and signage',152);add(d,'gallery spotlights',65);
 add(h,'upholstered waiting seats',138);add(bags,'hand luggage',74);
 add(det,'seat pockets',33);add(plantsMesh,'potted palms',95);
 add(a,'soft contact shadows',69,2)
}
