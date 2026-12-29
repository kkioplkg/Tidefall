import {S,tau,PI,lamp,light,metal,ceramic,wood,cloth,glass} from './nursery-base.js';
import {Air,loft,night,black,blue,steel,slate,lake,patina,tan,brass,gold,bone,pearl,peach,cider,ice,green} from './nadir-room.js';
import {signs,Cabin} from './nadir-print.js';
import {steel as chrome,wood as oak,lacquer,vinyl} from './supper-craft.js';
import {random} from './sky.js';
const walnut=0x6d3424,cerise=0xa62f35,teak=0xa76739;
export function coffee(c,x,y,z,h=.146,r=.067,tint=bone,tea=false){
 const ring=[[r*.696,0],[.717*r,h*.043],[r,h*.936],[r*.986,h],[r*.87,h],[r*.87,h*.897]];
 c.turn(x,y,z,ring,tint,ceramic,13,'y');
 c.cylinder(x,y+h*.92,z,r*.863,.005,tea?0x944d19:0x321709,ceramic,13);
 c.cylinder(x,y+h*.326,z,r*.846,.016,patina,ceramic,13);
 c.pipe([[x+r*.851,y+h*.782,z],[x+r*1.46,y+h*.765,z],[x+r*1.43,y+h*.416,z],[x+r*.769,y+h*.218,z]],.008,bone,ceramic,6,5);
 c.cylinder(x,y+.008,z,r*1.532,.017,steel,metal,15);
}
export function blueHour({add}){
 const h=new Air(),k=new Cabin(),fine=new Air(),soft=new Air(),clear=new Air();
 const X=-7.97,Y=loft,Z=-4.193,R=-6.206,rng=random(1794);
 // Near wall of the shop is open. The back of the illuminated cabinet
 // makes a real return to the gallery railing and carries the neon header.
 h.box(X,Y+1.653,R,4.02,3.306,.187,night);
 h.box(X,Y+1.626,R-.147,3.968,3.052,.119,walnut,wood);
 for(let i=-9;i<=9;i++)h.box(X+i*.205,Y+1.606,R-.236,.042,2.931,.064,teak,wood);
 for(let j=0;j<4;j++){
   const y=Y+.995+j*.529;
   h.box(X,y,R+.214,3.948,.074,.441,teak,wood);
   h.box(X,y-.018,R+.443,3.91,.061,.036,brass);
   h.box(X,y+.027,R+.147,3.89,.037,.046,lamp(cider,2.142),light);
   if(j===0)continue;
   for(let i=-10;i<=10;i++){
      if(rng()<.12||i%5===0)continue;
      const x=X+i*.181,H=.227+.159*rng(),z=R+.274+.046*rng(),r=.046+rng()*.026;
      const tint=[0x428c68,0xc37c32,0x91252b,0x2c777c,0xea8536,0x5e4c88][Math.floor(6*rng())];
      fine.turn(x,y+.038,z,[[.92*r,0],[r,.026],[r,H*.616],[.41*r,H*.766],[.35*r,H]],tint,ceramic,9,'y');
      fine.cylinder(x,y+.035+H,z,r*.432,.033,gold,metal,8);
      fine.cylinder(x,y+.039+H*.375,z,r*1.023,H*.254,i%2?bone:patina,cloth,9);
      fine.cylinder(x,y+.043+H*.391,z,r*1.036,.016,cerise,cloth,9);
   }
 }
 for(const s of S){
   h.box(X+1.932*s,Y+1.664,R+.226,.129,3.271,.431,tan,wood);
   h.box(X+1.932*s,Y+1.568,R+.464,.076,2.744,.051,brass);
   h.box(X+.936*s,Y+1.966,R+.228,.054,2.071,.345,lake);
   h.box(X+.936*s,Y+1.959,R+.398,.034,2.071,.054,lamp(cider,1.172),light);
   h.box(X+2.004*s,Y+.494,Z-.953,.083,.995,1.886,walnut,wood);
 }
 h.box(X,Y+3.198,-5.164,4.274,.223,2.378,lake);
 h.box(X,Y+3.287,-5.164,4.277,.064,2.379,brass);
 h.box(X,Y+3.079,-5.164,4.151,.04,2.268,tan,wood);
 for(let i=-9;i<=9;i++)h.box(X+i*.213,Y+3.045,-5.173,.061,.048,2.278,walnut,wood);
 for(let i=-1;i<=1;i++){
   const x=X+1.462*i,z=Z-.205;
   h.cylinder(x,Y+2.678,z,.019,.81,brass,metal,8);
   h.turn(x,Y+2.362,z,[[.053,.171],[.105,.161],[.127,.04],[.211,-.068],[.211,-.101]],brass,metal,20,'y');
   h.sphere(x,Y+2.283,z,.156,lamp(pearl,2.61),light,19,.747);
   h.ring(x,Y+2.268,z,.211,.017,lamp(cider,1.53),light,26,5,'y');
 }
 const labelY=Y+3.489;
 k.cushion(X,labelY,Z+.409,4.701,1.149,.296,.191,.036,night,lacquer,5,'z');
 h.labelRect(signs.house,X,labelY,Z+.56,4.551,.985,1.837);
 for(const s of S){
    h.rail([X+2.253*s,labelY-.407,Z+.508],[X+2.253*s,labelY+.403,Z+.508],.033,lamp(peach,1.62),light,9);
    h.rail([X+1.788*s,labelY+.38,Z+.415],[X+1.788*s,14.81,Z+.415],.022,brass,metal,7);
 }
 k.cushion(X,Y+.553,Z,4.2,1.102,.763,.167,.058,lake,lacquer,4);
 k.cushion(X,Y+1.086,Z,4.414,.136,.991,.191,.029,teak,oak,5);
 k.trim(X,Y+1.113,Z,4.419,.994,.187,.043,brass,chrome,6);
 soft.shadow(X,Y,Z,5.406,1.756,.714);
 for(let i=-12;i<=12;i++){
   h.box(X+i*.149,Y+.569,Z+.39,.033,.842,.022,i%4?walnut:brass,wood);
 }
 for(const y of [.147,.963])h.box(X,Y+y,Z+.416,3.912,.048,.037,lamp(cider,1.351),light);
 for(const s of S){
    h.box(X+1.878*s,Y+.228,Z+.487,.047,.049,.256,steel);
    h.cylinder(X+1.878*s,Y+1.981,Z-.529,.046,2.174,brass,metal,9);
 }
 h.rail([X-1.937,Y+.257,Z+.565],[X+1.937,Y+.257,Z+.565],.043,brass,metal,10);
 // Twin modern siphons, hot plates, milk pitcher, sugar and the cups
 // people waiting at the rail really drink from.
 const counter=Y+1.158;
 for(const s of S){
   const x=X-.995+s*.178,z=Z+.009;
   fine.cylinder(x,counter+.061,z,.146,.113,steel,metal,15);
   fine.cylinder(x,counter+.128,z,.099,.028,lamp(peach,1.273),light,16);
   fine.sphere(x,counter+.257,z,.124,0x61312b,ceramic,18,.907);
   fine.ring(x,counter+.266,z,.128,.019,brass,metal,18,6,'y');
   fine.cylinder(x,counter+.401,z,.047,.117,slate,metal,11);
   clear.turn(x,counter,z,[[.054,.398],[.123,.456],[.121,.685],[.116,.691]],lake,glass,15,'y');
   fine.cylinder(x,counter+.521,z,.106,.141,0x8f3822,ceramic,14);
   fine.cylinder(x,counter+.696,z,.128,.046,brass,metal,16);
   fine.sphere(x,counter+.741,z,.04,night,metal,11);
   fine.rail([x,counter+.043,z-.131],[x,counter+.711,z-.131],.011,brass,metal,7);
 }
 h.box(X+1.01,counter+.062,Z-.068,.713,.119,.403,slate);
 for(let i=0;i<3;i++)for(let j=0;j<3+(i%2);j++){
    const x=X+.804+i*.193;
    fine.turn(x,counter+.125+.064*j,Z-.054,[[.067,0],[.08,.09],[.083,.109],[.071,.107],[.061,.03]],i===1?patina:bone,ceramic,11,'y');
 }
 for(const i of [0,1])coffee(fine,X-.22+.39*i,counter,Z+.237,.137,.073,i?patina:bone,!!i);
 add(h,'Blue Hour · open counter',155);add(k,'walnut joinery',146);
 add(fine,'siphons and amber glass',49);add(soft,'coffee shop occlusion',52,2);add(clear,'siphon glass',42,5)
}
