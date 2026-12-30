// The corner above Paola, seen through the willow from the south terrace.
import {frame,rng,slate,plant,wood,bronze,shop,lime} from './mesh.js';
import {part,skins as palette} from './streetkit.js';
import {address,windowPlan} from './room-plan.js';
import {road} from './layout.js';
const {PI,sin,cos}=Math;
const groupAt=(F,u,v,a)=>frame(...F.at(u,v),F.a+a);
const coal=0x1f3134,marble=0xdbcab1,brass=0xbe955b;

// The flat over Paola faces both the river and School Lane. The second
// casement opens into the same three-metre room and follows its lamp.
export function orchidWindow(q,column){
 const {g,joint,d,first,H,pigment:[stone,kind,trim]}=q;
 const F=groupAt(q.F,q.w*.5-.005,-1.836,PI/2);
 const plan=windowPlan(q.block,0,column);
 const w=1.538,l=-w*.5,r=w*.5,base=.658,top=2.684,h=top-base,mid=(top+base)*.5;
 const box=(draw,x,y,z,a,b,c,col,k=0)=>F.box(draw,x,first+y,z,a,b,c,col,k);
 const masonry=(x,y,width,height)=>box(g,x,y,-.064,width,height,.128,stone,kind);
 for(let s of [-1,1])masonry(s*(1.69+r)*.5,H*.5,1.69-r,H);
 masonry(0,base*.5,w,base);masonry(0,(H+top)*.5,w,H-top);
 const at=(x,y)=>F.p(x,first+y,-.127);
 q.screen.face(F.at(l,-.11),F.at(r,-.11),first+base,first+top,0xa4adac,35);
 q.distant.polygon([at(l,base),at(r,base),at(r,top),at(l,top)],0x41413b,shop,plan.code,[[0,0],[1,0],[1,1],[0,1]]);
 // Slightly proud stone hood, two folding shutters and a worn brass stay.
 box(g,0,base-.072,.095,w+.457,.145,.483,trim);
 box(g,0,top+.096,.022,w+.331,.195,.272,trim);
 box(joint,0,top+.219,.075,w+.443,.079,.291,0xccb698);
 box(joint,0,mid,-.068,.063,h,.115,marble);
 box(joint,0,top-.517,-.057,w,.061,.121,marble);
 for(let s of [-1,1]){
    box(g,s*(r+.061),mid,.021,.122,h,.167,trim);
    box(joint,s*(r-.033),mid,-.077,.068,h,.104,marble);
    const a=s*(r+.389);
    box(joint,a,mid,.088,.47,h,.074,0x24453f,wood);
    for(let i=0;i<12;i++)
       box(joint,a,base+.123+i*.161,.129,.384,.065,.043,0x3b5b51,wood);
    for(let y of [base+.164,top-.164])box(joint,a-s*.108,y,.168,.301,.044,.051,0x936b3c,bronze);
    box(joint,.562*s,base-.174,.056,.121,.253,.267,0xbda689)
 }
 // A shallow sill with two pots. All parts use the existing row batches.
 for(let [x,size,c] of [[-.492,.13,0x9d5532],[-.183,.092,0x526e6b]]){
    const y=first+base;
    d.stick(...F.p(x,y,.139),size*1.6,size*.68,c,slate,9,size);
    d.stick(...F.p(x,y+size*1.438,.139),size*.247,size*1.057,0xb8865e,slate,9);
    for(let i=-3;i<=3;i++){
       const z=.163+sin(i*2.421)*size*.551;
       const tip=F.p(x+size*i*.414,y+size*(3.28+.735*cos(i)),z);
       const a=F.p(x,y+size*1.423,.144);
       const b=F.p(x+size*(i*.29-.34),y+size*2.568,z+.067);
       d.polygon([a,tip,b],i%2?0x627344:0x365947,plant)
    }
 }
}

// The short return faces the lane. Use the street's two storeys above a
// high shop floor. The rear tenement grid would add an extra storey.
export function laneReturn(q,depth,windowBay){
 const {g,joint,H,first,pigment:[stone,kind,trim,,ink]}=q;
 const base=q.w*.5-.005,axis=v=>groupAt(q.F,base,-v,PI/2);
 const start=3.526,end=depth+.0304,n=3,bw=(end-start)/n;
 // The blue ceramic plate takes its light from the street.
 const plate=part({p:q.p,F:axis(1.733),Y:road,tag:'school lane',K:palette.old,shell:g,detail:joint,tiny:q.d,glass:q.screen});
 const B=plate.trim;
 B(0,2.676,.052,1.83,.458,.079,0x263335,bronze);
 B(0,2.681,.082,1.776,.406,.026,0xe9deba,slate);
 B(0,2.681,.101,1.718,.353,.017,0x153654,slate);
 plate.type(0,2.604,.114,'SCHOOL LANE',.159,1.482,{color:0xffefd2,font:'narrow',space:14});
 for(let s of [-1,1])for(let t of [-1,1])
    B(s*.81,2.681+t*.122,.117,.024,.024,.019,brass,bronze);
 // The same foundation and sill wrap the end wall. A recessed iron vent
 // stays below eye level and flush with the building's collision edge.
 const foot=axis(1.825);
 foot.box(g,0,road+.187,.014,3.421,.591,.211,0x82705c,lime);
 foot.box(g,0,road+.462,.062,3.421,.075,.205,0xb6a489,lime);
 foot.box(g,0,road+2.034,-.091,3.421,4.107,.27,stone,kind);
 B(.016,.728,.039,1.267,.462,.068,0x81725c,lime);
 B(.016,.728,.078,1.148,.37,.031,0x141918,wood);
 for(let i=-6;i<=6;i++)B(.016+i*.085,.728,.115,.029,.352,.04,0x34433f,bronze);
 B(.016,.728,.129,1.151,.032,.026,0x373832,bronze);
 const lane=axis((end+start)*.5),other={...q,F:lane,block:address(lane),bw,fitted:false,rand:rng(q.block)};
 // The upper corner window lines up with the greenhouse below.
 const side=axis(1.961);
 windowBay({...other,F:side,bw:3.13,block:address(side)},1,0,0);
 for(let level of [0,1])
    for(let i=0;i<n;i++)windowBay(other,level,i,(i-1)*bw,level===0&&i===1);
 for(const level of [0,1,2]){
    const f=axis((end+.213)/2);
    f.box(g,0,first+H*level+(level===2?-.147:.021),.025,end-.213,.152,.207,trim)
 }
 // High workroom windows and a limestone kick course below the shop.
 const y=road+.083,rise=first-y,low=y+1.394,hi=first-.724;
 const sill=(x,Y,z,W,h,d,col,k=0)=>lane.box(joint,x,Y,z,W,h,d,col,k);
 for(let i=-1;i<=1;i++){
    const x=i*bw,w=1.714,h=hi-low,mid=(hi+low)*.5;
    for(let s of [-1,1])lane.box(g,x+s*(bw+w)*.25,y+rise*.5,-.194,(bw-w)*.5,rise,.388,stone,kind);
    for(let [lo,top]of [[road-.12,low],[hi,first]])lane.box(g,x,(lo+top)*.5,-.194,w,top-lo,.388,stone,kind);
    lane.box(g,x,mid,-.228,w,h,.073,0x253739,wood);
    for(let j=-1;j<=1;j++){
       const u=x+j*.529;
       sill(u,mid,-.18,.473,h-.131,.052,0x6e7368,slate);
       for(let k=0;k<7;k++)sill(u,low+.135+k*.213,-.141,.476,.187,.057,0x344e49,wood)
    }
    for(let s of [-1,1]){
       sill(x+s*.803,mid,-.084,.104,h,.217,ink,wood);
       sill(x+s*.264,mid,-.081,.044,h,.113,ink,wood);
       sill(x+s*.923,mid,.03,.141,h,.178,trim)
    }
    sill(x,hi+.073,.021,w+.498,.173,.249,trim);
    sill(x,low-.069,.058,w+.321,.147,.322,trim);
    sill(x,mid,.034,w,.053,.117,coal,bronze)
 }
 lane.box(g,0,road+.199,.011,end-start,.568,.256,0x82705c,lime);
 lane.box(g,0,road+.462,.053,end-start,.075,.177,0xb6a489,lime)
}
