import {S,tau,metal,light,wood,cloth,ceramic,lamp} from './nursery-base.js';
import {Air,night,blue,slate,black,steel,alum,lake,patina,tan,cider,peach,gold,brass,bone,pearl,azure,ice,guide} from './nadir-room.js';
import {Cabin,signs} from './nadir-print.js';
import {travelCase} from './supper-terminal.js';
import {steel as chrome,lacquer,vinyl,matte,emit} from './supper-craft.js';
const A=1.548,R=.912,L=A*4+tau*R,X=8.813,Z=-3.784;
export function carousel({add}){
 const m=new Air(),fixed=new Cabin(),h=new Air(),shadow=new Air(),cases=new Cabin();
 // The same dimensions drive the slat positions on both drums. Recessed
 // lighting stays still, the steel links and all baggage move in one draw.
 fixed.cushion(X,.229,Z,5.713,.453,2.617,1.307,.063,night,lacquer,13);
 fixed.cushion(X,.436,Z,5.896,.226,2.8,1.399,.067,slate,chrome,13);
 fixed.trim(X,.334,Z,5.843,2.75,1.374,.036,lamp(cider,1.71),emit+1,15);
 fixed.cushion(X,.786,Z,4.11,.591,1.014,.505,.048,blue,lacquer,12);
 fixed.cushion(X,1.075,Z,4.15,.093,1.054,.526,.026,steel,chrome,12);
 fixed.trim(X,.951,Z,4.131,1.035,.511,.037,lamp(ice,1.46),emit+1,12);
 fixed.trim(X,1.105,Z,4.105,1.007,.499,.031,brass,chrome,12);
 shadow.shadow(X,0,Z,8.742,4.47,.816);
 for(const s of S){
    m.cylinder(X+1.92*s,.541,Z,.236,.171,blue,metal,18);
    m.cylinder(X+1.529*s,1.699,Z,.084,1.306,slate,metal,14);
    m.cylinder(X+1.529*s,1.146,Z,.172,.199,brass,metal,14);
    m.cylinder(X+1.529*s,1.293,Z,.114,.096,lamp(ice,1.92),light,14);
    m.rail([X+s*1.73,2.969,Z],[X+s*1.73,5.58,Z],.027,steel,metal,7);
    for(let j=-3;j<=3;j++){
      m.box(X+j*.379,.692,Z+.517*s,.283,.136,.047,slate);
      m.box(X+j*.379,.707,Z+.545*s,.149,.04,.019,lamp(j===-2?peach:ice,1.04),light);
    }
    m.labelRect(signs.baggage,X,2.585,Z+s*.112,4.207,.722,1.45,s===1?0:Math.PI);
    m.labelRect(signs.orrery,X,1.554,Z+s*.141,1.916,.479,1.296,s===1?0:Math.PI);
 }
 m.box(X,2.585,Z,4.319,.836,.21,brass);
 m.box(X,1.554,Z,2.026,.529,.258,slate);
 m.box(X,1.199,Z,1.82,.177,.205,night);
 for(let i=0;i<72;i++){
   h.move=[i*L/72,1,31];
   const w=L/72-.009;
   h.box(0,.551,0,w,.057,.799,i%9?black:slate,ceramic);
   h.box(0,.582,.356,w,.017,.043,i%9?steel:gold);
   h.box(0,.581,-.365,w,.016,.023,slate);
   if(i%9===0)h.box(0,.586,.185,.076,.009,.174,lamp(cider,.841),light);
 }
 const palette=[0xdf6843,0x1d8889,0x936235,0xbda551,0xe0dfcc,0x475885,0x914565,0x407a9e,0xd79e53,0x884444];
 for(let i=0;i<10;i++){
    const a=L*(i+.172*Math.sin(i*2.476))/10;
    const tint=palette[i],side=(i%2?1:-1),dx=.051*Math.sin(22*i);
    cases.move=h.move=shadow.move=[a,0,31];
    shadow.shadow(0,.586,dx,.976,.674,.747);
    if(i===3||i===7||i===9){
      cases.at(0,.583,dx,.237*side,()=>{
       cases.cushion(0,.173,0,.677,.346,.414,.093,.043,tint,vinyl,4);
       cases.trim(0,.252,0,.681,.419,.093,.022,black,matte,4);
       for(const sign of S){
          const u=sign*.24;
          cases.box(u,.174,0,.042,.353,.423,tan,vinyl);
          cases.box(u,.284,.213,.058,.055,.027,gold,chrome);
          cases.box(u,.21,.214,.018,.089,.022,black,matte);
          cases.at(.184*sign,.39,0,0,()=>cases.box(0,0,0,.041,.141,.054,tan,vinyl),1,0,sign*.823);
       }
       cases.cylinder(0,.444,0,.028,.291,black,vinyl,8,'x');
       cases.box(.046,.149,.21,.136,.083,.024,bone,matte);
       cases.ticket=true;cases.label(.046,.149,.224,.125,.057,signs.ticket,.84);
      });
    }else{
      cases.ticket=true;
      const w=.432+.062*Math.sin(i*1.665),height=.624+.086*Math.cos(i*.741);
      travelCase(cases,0,.584,dx,.197*side,tint,w,height,true);
      if(i%2===0)cases.at(0,.584,dx,.197*side,()=>{
        cases.box(-.102,.061+height*.5,0,.041,height+.007,w*.608,night,vinyl);
        cases.box(-.102,.072+height*.28,w*.313,.061,.049,.019,brass,chrome);
      });
    }
 }
 add(fixed,'reclaim drums',113);add(m,'carousel number three',169);
 for(const [b,name,layer]of [[cases,'arriving baggage',0],[h,'linked steel belt',0],[shadow,'shadows on belt',2]]){
    const o=add(b,name,layer?51:96,layer,.1);
    // Positions are evaluated on the GPU. Keep the swept volume conservative
    // but local to the actual belt, even for a telephoto crop.
    const bounds=o.geometry.boundingSphere;
    bounds.center.set(X,1,Z);bounds.radius=3.9;
 }
}
