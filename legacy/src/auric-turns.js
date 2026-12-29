import {S,PI,tau,lamp,iron,ink,night,slate,bronze,brass,pearl,rose,sky,mint,orange,peach,teak,copper,
 metal,timber,tile,glazing,grate,light,cream,glass,alloy,gold,leaf} from './auric-kit.js';
// At each street corner the shopfront turns into a shallower cabinet.
// The jambs are set out in the same local frame as the shop apron.
export function returns(A,id,profile,roof){
 const {w,D,h,d,spill,solid}=A;
 const tone=[peach,sky,orange,rose][id],U=D-.293;
 const tray=U*.745;
 for(const s of S){
    const depth=-D*.51,run=w*.5*s;
    const frame=(k,fn)=>k.place(run,0,depth,s*PI/2,fn);
    frame(h,k=>{
      k.box(0,.237,.082,U,.433,.278,slate,grate);
      k.box(0,.481,.094,U+.022,.083,.312,brass);
      k.box(0,1.66,.052,U,2.317,.113,iron,grate);
      k.box(0,1.738,.121,tray,2.132,.086,teak,timber);
      k.box(0,1.721,.171,tray-.122,1.98,.038,ink,glazing);
      k.box(0,3.041,.123,U+.099,.273,.356,bronze);
      k.led(0,2.881,.154,U-.049,.058,.219,pearl,.942);
      k.box(0,3.748,.075,U,1.135,.141,iron,grate);
      k.box(0,4.621,.102,U,.509,.276,copper);
      k.box(0,4.965,.07,U,.16,.293,ink);
      k.led(0,roof-.071,.167,U+.127,.047,.093,tone,1.167);
      for(const v of S){
        k.box((tray*.5+.059)*v,1.691,.198,.066,2.307,.097,brass);
        k.led((tray*.5+.122)*v,1.671,.163,.043,2.233,.038,tone,.742);
        k.box((U/2-.064)*v,3.834,.117,.111,1.701,.143,alloy)
      }
      k.labelRect([8,13,12,16][id],0,3.769,.176,U-.367,.813,1.321);
      if((s===-1)===(id%2===0)){
        // Paired cast planetary motifs on the street-facing cabinet.
        k.disk(0,1.714,.227,.682,.069,indigoBlue,grate,19);
        k.ring(0,1.714,.277,.662,.017,lamp(tone,.948),light,25,4);
        k.disk(-.131,1.736,.288,.293,.101,lamp(tone,.778),10,18);
        k.disk(-.031,1.78,.35,.244,.067,ink,glazing,18);
        k.disk(.316,1.653,.312,.092,.072,lamp(pearl,1.46),light,10)
      }else{
        for(let j=0;j<3;j++){
          const y=.788+.627*j;
          k.box(0,y,.218,tray-.086,.061,.22,bronze);
          k.led(0,y-.052,.277,tray-.147,.037,.042,tone,.789);
          for(let i=-1;i<=1;i++){
             const x=i*tray*.262,c=[teak,brass,cream,slate][(i+j+id+6)%4];
             if(id===0||id===2){
               k.turn(x,y+.031,.229,[[.083,0],[.123,.124],[.124,.166],[.042,.216+.041*j],[.053,.249+.041*j]],c,tile,7,'y')
             }else{
               k.disk(x,y+.218,.226,.162,.096,c,grate,10);
               k.disk(x,y+.218,.284,.065,.021,lamp(tone,.734),light,8)
             }
          }
        }
      }
    });
    frame(d,k=>{
      for(let i=-4;i<=4;i++){
         k.box(i*U*.098,4.617,.251,.063,.361,.043,iron);
         if(i%2===0)k.led(i*U*.098,4.616,.278,.022,.223,.024,tone,.952)
      }
      k.led(0,.241,.228,U*.841,.043,.034,tone,.71);
      for(let j=0;j<22;j++){
         k.radial(0,1.72,.213,.21+j*.282,.798,.852,.02,.026,j%4?alloy:brass)
      }
    });
    spill(run+s*.67,2.559,depth,tone,1.953,4.168,3.914,3.933);
    solid(run,depth,.477,U-.11,.287)
 }
}
const indigoBlue=0x1f2e4b;
