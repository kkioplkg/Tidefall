import {P,M} from './aurora-craft.js';
import * as T from 'three';

// Shopkeeping is a function of local solar time. Scrubbing backwards,
// re-entering the square or travelling to the quay restores the same window.
const ramp=(v,a,b)=>{const u=Math.max(0,Math.min(1,(v-a)/(b-a)));return u*u*(3-2*u)};
export function shopHours(h){
 const open=(from,to,lag=.36)=>ramp(h,from-lag,from)*(1-ramp(h,to,to+lag));
 const oven=open(4.69,15.591,1.904),bake=open(5.94,19.23,.74);
 const garden=open(8.61,20.46,.725),books=open(8.23,22.32,.652);
 return {
    h,oven,bake,garden,books,
    // Desk lamps in the lending alcove and a single florist's light are left on.
    bulbs:[.591+.409*books,.123+.877*bake,.224+.776*garden],
    shutter:[1-books,1-bake,1-garden]
 }
}

// Light timber blinds. Each has a lift rail and a tiny drop pull. Pull the
// slats together behind the transom at opening time without exposing the
// geometry above the shop. The central book exchange stays unwalled all night.
export function shopBlinds(kit,group,rows){
 const panels=[],signs=[];
 for(const [i,[l,r,z,n]] of rows.entries()){
   const w=(r-l)/n;
   for(let j=0;j<n;j++){
     if(i===0&&j===1)continue;
     const x=l+(j+.5)*w,top=1.412,depth=z-.064;
     const parent=new T.Group();parent.position.set(x,top,depth);group.add(parent);
     const slats=kit.batch(parent),rail=kit.batch(parent),L=w-.179;
     const drape=i===0?0x73503b:i===1?0x904c3e:0x3d6056;
     for(let k=0;k<22;k++){
       const y=-(k+.52)*.092;
       slats.box(0,y,0,L,.089,.018,k%4===1?drape:i===2?0x547165:i===0?0x896c4c:0xa76348,M.oak,.713,[-.132,0,0]);
       slats.box(0,y+.032,.011,L,.007,.007,i===1?0xeeb893:0xb59467,M.brass,.631);
     }
     for(const side of [-1,1])slats.box(side*(L*.5-.174),-1.015,.022,.024,2.031,.004,P.oxide,M.weave,.728);
     const shade=slats.end('Roller blind / '+i+'.'+j);
     rail.box(0,0,.008,L,.046,.041,P.walnut,M.oak);
     rail.box(0,-.027,.012,L,.013,.034,P.brass,M.brass);
     rail.rod([.064,.018,.019],[0,-.123,.012],.004,P.bright,M.brass);
     rail.rod([-.064,.018,.019],[0,-.123,.012],.004,P.bright,M.brass);
     rail.hoop(0,-.136,.021,.023,.006,P.brass,M.brass,1,undefined,Math.PI*2,20);
     const bottom=rail.end('Braided blind cord');
     panels.push({i,j,shade,bottom})
   }
   if(i===0)continue;
   const at=i===1?l+w*.48:r-w*.53;
   const frame=kit.batch(group);
   const y=.393,depth=z+.021;
   for(const side of [-1,1]){
     frame.rod([at+side*.293,y+.139,depth],[at+side*.133,.742,depth],.008,P.brass,M.brass);
     frame.ball(at+side*.133,.742,depth+.069,.021,P.oxide,M.brass,1,8)
   }
   frame.box(at,y,depth,.846,.333,.03,P.brass,M.brass);
   frame.end('Swing board');
   const times=i===1?'0 6   —   1 9':'0 8   —   2 0';
   const label=t=>kit.sign(group,t,at,y,depth+.017,.818,.302,[[t,.391,.389,'Georgia'],[times,.192,.773,'Arial']],0,'#ffe9bd',i===1?'#773534':'#1b3534');
   signs.push({i,front:label(i===1?'Fresh today':'Open'),back:label(i===1?'At dawn':'See you soon')})
 }
 return hours=>{
    for(const {i,j,shade,bottom} of panels){
       const h=hours.h;
       const shadeSun= i===2?.29*ramp(h,9.5,13)*(1-ramp(h,14,16.3)):.025;
       const last=i===1&&j!==1?.335*ramp(h,17.97,19.031):0;
       const max=i===2?.74+.12*Math.cos(j*4.33):i===0?.825:.967;
       const y=Math.max(.015,shadeSun+last+(max-shadeSun-last)*ramp(hours.shutter[i],(.07*(i+j))%1,1));
       shade.scale.y=y;bottom.position.y=-2.031*y
    }
    for(const {i,front,back} of signs){
       const swap=hours.shutter[i]>.593;
       front.visible=!swap;back.visible=swap
    }
 }
}
