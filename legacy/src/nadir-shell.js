import {lamp,light,metal,wood,glass,tile,grill,S} from './nursery-base.js';
import {Air,level,loft,gateX,top,night,blue,slate,black,steel,alum,lake,patina,tan,cider,peach,gold,brass,bone,pearl,azure,ice,guide} from './nadir-room.js';

export function hall({add}){
 const m=new Air(),clear=new Air(),close=new Air();
 m.box(0,-.096,-13,27.962,.192,26.04,slate,tile);
 m.box(0,15.009,-13,27.955,.15,26.02,night,grill);
 for(const s of S){
   // Only two side walls are closed. The sheltered passage continues
   // under the departure bridge, framing a view down the runway centre.
   m.box(13.901*s,7.5,-13,.178,15,26.03,blue,grill);
   for(let i=0;i<6;i++){
     const z=-i*4.96-.63;
     for(let j=0;j<3;j++){
       m.box(13.731*s,2.48+j*4.94,z,.143,4.814,.55,slate);
       close.box(13.648*s,2.48+j*4.94,z,.033,4.274,.17,brass);
     }
     m.box(13.622*s,8.46,z,.14,8.355,.046,lamp(cider,1.74),light);
   }
   for(const y of [.21,1.37,5.34,6.44,12.525]){
     m.box(13.693*s,y,-13,.26,.151,26.02,y===6.44?tan:steel);
     m.box(13.537*s,y+.053,-13,.063,.032,26.02,lamp(ice,.73),light);
   }
   for(let i=0;i<9;i++){
     const x=s*(.59+1.499*i);
     m.box(x,14.851,-13,.18,.212,26.01,slate);
     if(i%3===0)m.box(x,14.711,-13,.072,.079,25.91,lamp(i===0?ice:pearl,1.26),light);
   }
 }
 for(let j=0;j<6;j++){
   const z=-.62-j*4.952;
   m.box(0,14.59,z,27.73,.44,.37,blue);
   m.box(0,14.324,z,27.74,.096,.523,brass);
   m.box(0,13.36,z,27.74,.192,.249,slate);
   m.box(0,13.214,z,27.74,.047,.093,lamp(pearl,j===0?1.93:1.31),light);
   for(let i=-7;i<7;i++){
      m.beam([1.94*i,13.36+(i%2?1.05:0),z],[1.94*i+1.94,13.36+(i%2?0:1.05),z],.151,.19,steel);
   }
   for(const s of S){
     m.beam([13.67*s,11.17,z],[10.32*s,13.4,z],.32,.377,steel);
     m.beam([13.67*s,11.01,z],[10.05*s,13.35,z],.05,.407,brass);
   }
 }
 // Keep the two original steel piers at the edges of the centre bay.
 for(let j=-6;j<=6;j++){
   const x=j*7/3,pier=j%4===2||j%4===-2;
   if(j!==-5&&j!==0){
     m.box(x,7.44,.052,pier?.43:.095,14.88,pier?.57:.196,pier?slate:night);
     close.box(x,7.44,-.073,pier?.12:.034,14.88,.042,steel);
   }else if(j===-5)m.box(x,9.24,.052,.092,11.28,.176,night);
   const rear=j%3===0;
   // The centre of the rear opening stays free of mullions.
   if(j!==0){
     m.box(x,7.44,-25.881,rear?.268:.104,14.88,rear?.585:.205,blue);
     close.box(x,7.44,-25.753,.035,14.88,.119,brass);
   }
   if(Math.abs(j)===6)continue;
   if(j%2===0){
     const a=x+7/3;
     m.box(a,5.96,.066,4.665,.125,.15,slate);
     m.box(a,11.31,.066,4.665,.098,.159,slate);
   }
 }
 for(const y of [.13,3.641,5.98,11.31,14.812]){
   m.box(0,y,-25.891,27.98,.144,.237,slate);
   if(y<.2||y>10)m.box(0,y+.082,-25.73,27.97,.027,.117,lamp(ice,.92),light);
 }
 // No sheet of glass crosses the door at the top of the lift.
 clear.window(0,9.252,.017,27.83,11.38);
 clear.window(2.06,1.78,.017,23.693,3.56);
 clear.window(-13.526,1.78,.017,.773,3.56);
 clear.window(0,7.49,-25.924,27.85,14.77);
 m.box(0,5.96,.073,27.94,.176,.32,slate);
 m.box(2.014,.11,-.032,23.922,.172,.276,night);
 m.box(1.954,.671,-.133,23.84,.084,.068,brass);
 for(const s of S){
   m.box(9.342*s,3.56,.072,9.26,.089,.152,slate);
   m.box(9.342*s,6.023,.209,9.26,.178,.311,brass);
   m.box(9.342*s,5.819,.249,9.26,.036,.197,lamp(cider,2.3),light);
 }
 // Cover the edge of the lower slab with ventilated copper spandrels.
 m.box(0,-1.55,.035,27.98,3.06,.21,blue);
 m.box(0,-1.476,.164,27.85,2.39,.061,night,grill);
 for(let i=-29;i<=29;i++){
   const x=i*.463;
   m.box(x,-1.442,.219,.063,2.508,.124,i%4===0?brass:slate);
 }
 for(const y of [-.142,-2.873]){
   m.box(0,y,.241,27.73,.194,.404,brass);
   m.box(0,y+.027,.466,27.73,.063,.055,lamp(cider,1.49),light);
 }
 add(m,'roof, facings and load paths',292);add(close,'window channels',76);add(clear,'north and south glass',162,7);
}
