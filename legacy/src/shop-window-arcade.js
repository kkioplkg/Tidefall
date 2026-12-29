// The six shopkeepers below Clock Pass use the same materials and motifs
// as the structures overhead. Dimensions here are metres from the shop face.
import {lit,metal,timber,concrete,grate,light,iron,ink,ivory,brass,copper,tin,either} from './north-engine.js';
const {sin,cos,PI}=Math;
export const streetShops={
 0:{0:'sway'},1:{0:'folio'},6:{3:'brio'},7:{0:'iris'},8:{0:'kite'},26:{3:'gale'}
};
const fronts={
 sway:[0x392937,0xa3563e,0xffbe6d,0x82e4e5,0,1.12,.044],
 folio:[0x19363b,0x734234,0xffe7bd,0x89ceb6,0,.827,.028],
 brio:[0x47252d,0xb96d43,0xffab64,0xffdc93,.217,1.183,.057],
 iris:[0x391d36,0x941f3b,0xffebc5,0xff7051,0,.919,.043],
 kite:[0x17333d,0x2e6967,0x79f1e2,0xff9076,.169,1.121,.036],
 gale:[0x272345,0x485c91,0xbeedff,0xb895ff,0,1.086,.032]
};

// Bent luminous stock fixed to enamel. Each path is set out by hand, with
// its own bearing and room for the rivets at the ends of the support.
const tubing={
 a:[.86,[0,0,.409,1,.451,1,.86,0],[.152,.367,.703,.367]],
 b:[.764,[0,0,0,1,.469,1,.658,.892,.658,.662,.517,.551,.016,.551],
         [.517,.551,.764,.419,.764,.153,.549,0,0,0]],
 e:[.682,[.682,0,0,0,0,1,.682,1],[0,.492,.546,.492]],
 f:[.653,[0,0,0,1,.653,1],[0,.513,.463,.513]],
 g:[.896,[.886,.815,.727,1,.246,1,0,.761,0,.244,.198,0,.683,0,.896,.218,.896,.447,.533,.447]],
 i:[.31,[.155,0,.155,1],[0,0,.31,0],[0,1,.31,1]],
 k:[.799,[0,0,0,1],[.772,1,0,.347],[.363,.654,.799,0]],
 l:[.633,[0,1,0,0,.633,0]],
 o:[.842,[.248,0,0,.212,0,.782,.227,1,.621,1,.842,.782,.842,.212,.62,0,.248,0]],
 r:[.789,[0,0,0,1,.504,1,.703,.864,.703,.613,.502,.472,0,.472],[.393,.47,.789,0]],
 s:[.769,[.724,.867,.59,1,.131,1,0,.838,0,.662,.16,.542,.617,.46,.769,.342,.769,.158,.607,0,.17,0,0,.146]],
 t:[.886,[0,1,.886,1],[.443,1,.443,0]],
 w:[1.168,[0,1,.32,0,.589,.654,.865,0,1.168,1]],
 y:[.911,[0,1,.453,.474,.911,1],[.453,.474,.453,0]]
};
function word(q,id,x,y,c,slant,scale,gauge){
 const tight=id==='folio'||id==='iris'?.422:.281;
 const width=Array.from(id).reduce((n,k)=>n+tubing[k][0]+tight,-tight);
 let i=-width*.5;
 const tone=lit(c,1.59);
 for(const key of id){
   const [w,...strokes]=tubing[key];
   for(const path of strokes){
     const pt=j=>[x+.466*scale*(i+path[j]+slant*(path[j+1]-.5)),y+.472*(path[j+1]-.5)];
     for(let j=2;j<path.length;j+=2)q.segment(pt(j-2),pt(j),.363,gauge,.043,tone,light,gauge*(id==='folio'?.61:.87))
   }
   i+=w+tight
 }
}
function title(room,colors){
 const {q,id}=room,[dark,paint,neon,edge,slant,scale,gauge]=colors;
 const wall=id==='gale'?1.88:id==='brio'?-1.295:id==='folio'?-1.056:0,y=4.314;
 const theater=id==='iris',len=theater?4.629:id==='folio'?3.729:id==='sway'?3.466:3.278;
 q.box(wall,y,.163,len,.887,.323,paint);
 q.box(wall,y,.291,len-.072,.812,.081,dark,grate);
 for(const s of either){
   q.box(wall,y+s*.418,.353,len,.041,.026,brass);
   q.box(wall+s*len*.466,y,.162,.138,1.154,.246,copper);
   if(theater){
      for(let j=-8;j<=8;j++)q.disk(wall+j*.242,y+s*.377,.357,.031,.071,lit(j%2?edge:neon,1.37),light,7)
   }else if(id==='sway'||id==='brio'){
      const U=wall+s*len*.473;
      q.disk(U,y,.273,.269,.136,ink,metal,12);
      q.band(U,y,.346,.176,.222,.021,lit(edge,1.104),light,16);
      q.disk(U,y,.361,.074,.052,brass,metal,9);
      for(let i=-1;i<=1;i++){
         const w=i===0?1.419:.896;
         q.box(U+s*(.272+w*.5),y+.097*i,.173,w,.071,.173,paint);
         q.lamp(U+s*(.269+w*.5),y+.097*i,.266,w,.022,.019,edge,.887)
      }
   }else{
      for(let j=0;j<3;j++){
         const U=wall+s*(len*.442-j*.072);
         q.lamp(U,y,.361,.022,.466-j*.14,.039,edge,.983)
      }
   }
 }
 word(q,id,wall,y,neon,slant,scale,gauge)
}

// Recess grooves and a sheltered return at both jambs. A strip of brass
// is left bare at the floor wherever someone might push a stock trolley.
function reveals(room,colors){
 const {s,d,q,id}=room,[dark,paint,neon,edge]=colors;
 const cold=id==='kite'||id==='gale',velvet=id==='iris'||id==='brio';
 const trim=cold?tin:brass;
 for(const sign of either){
   const x=5.061*sign;
   s.box(x,2.034,-1.803,.066,2.508,3.218,dark,velvet?timber:grate);
   for(let j=0;j<4;j++){
      const v=-.393-j*.786;
      d.box(x-.045*sign,2.156,v,.066,2.264,.069,paint);
      if(!cold){
         d.box(x-.079*sign,2.241,v,.024,1.653,.022,trim);
         if(j<3)d.trim([x-.074*sign,1.573,v],[x-.074*sign,2.449,v-.786],.028,trim)
      }else{
         for(let k=0;k<3;k++)d.box(x-.039*sign,1.568+k*.432,v-.246,.049,.098,.481,trim)
      }
   }
   for(const y of [1.178,3.283])s.box(x-.056*sign,y,-1.826,.113,.097,3.271,paint);
   for(let j=0;j<2;j++){
      const y=1.229+j*2.11;
      d.box(x-.109*sign,y,-1.834,.039,.028,3.35,trim)
   }
   s.box(3.912*sign,3.52,-1.876,.099,.121,3.132,paint);
   q.box(4.772*sign,.459,.082,.647,.176,.208,dark);
   for(let j=0;j<3;j++)q.box((4.613+j*.152)*sign,.446,.196,.028,.105,.029,trim);
   d.box(sign*5.013,.659,-1.759,.136,.137,3.402,paint)
 }
 // Floor inlays stop before the side trims. No street geometry is added.
 d.box(0,.578,-.251,9.842,.009,.019,trim);
 const step=cold?.62:.387;
 for(let j=-12;j<=12;j++){
    if(Math.abs(j*step)>4.974)continue;
    d.box(j*step,.575,-1.903,.01,.004,3.373,ink)
 }
}
export function arcadeFront(room){
 const {id,q,d}=room,colors=fronts[id];
 const [dark,paint,neon,edge]=colors;
 // Recessed fixture runs stop between the transoms to cut down on glare.
 const lights=id==='iris'?7:id==='brio'||id==='sway'?5:3;
 for(let k=0;k<lights;k++){
    const w=9.428/lights,x=(k-lights*.5+.5)*w;
    q.box(x,3.522,-.563,w-.132,.144,.251,dark,grate);
    q.lamp(x,3.448,-.563,w*(lights===7?.22:.742),.037,.185,id==='iris'?edge:neon,id==='brio'?.821:.627)
 }
 title(room,colors);
 reveals(room,colors);
 // The backs of the upper beam and side jambs remain outside the glass.
 for(const s of either){
   q.box(s*5.177,2.024,.124,.336,3.156,.17,paint);
   q.box(s*5.172,2.021,.212,.274,2.863,.023,dark);
   q.lamp(s*5.18,1.987,.241,.033,2.183,.029,edge,1.161);
   for(const y of [.683,3.266]){
      q.box(s*5.18,y,.171,.417,.176,.207,brass);
      d.disk(s*5.18,y,.279,.053,.016,ink,metal,8)
   }
   if(id==='sway'||id==='folio'||id==='kite'){
      const V=id==='folio'?.909:id==='kite'?1.193:.67;
      q.segment([s*5.063,3.441-V*.613],[s*(5.063-V),3.441],.142,.089,.122,brass,metal,.046);
      q.segment([s*5.063,3.441-V*.406],[s*(5.063-V*.723),3.441],.163,.041,.079,lit(neon,1.087),light)
   }else{
      for(let j=0;j<4;j++)q.box(s*(4.777-j*.208),3.333+j*.046,.129,.148,.49-j*.111,.191,j%2?paint:brass)
   }
 }
 if(id==='iris'){
   for(const s of either)for(let i=0;i<6;i++){
      const a=i*.241;
      const p=[s*3.812,3.799],Q=[p[0]+s*cos(a)*1.043,p[1]+.947*sin(a)];
      q.segment(p,Q,.183,.072,.193,paint);
      q.segment(p,Q,.288,.029,.022,lit(edge,1.154),light)
   }
 }
}
