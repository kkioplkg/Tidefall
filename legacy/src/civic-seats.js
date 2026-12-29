import {frame,axis,FORUM as Y} from './observatory-layout.js';
import {STEEL,WOOD,BRASS,LINEN,GRILLE,MARBLE,PRINT,black,ink,carbon,indigo,steel,alloy,brass,bronze,honey,pearl,ice,jade,wood,ruby,sides,point} from './observatory-material.js';
import {CX as X,CZ as Z,wash,label} from './civic-room.js';

export function seat(i){
 const n=(i+3)%12;
 const a=Math.floor(n/3)*Math.PI*.5+(n%3-1)*.352;
 return frame([X,Z],[Math.cos(a),-Math.sin(a)])
}
export function chair(o,f,r,col,accent){
 const a=f.angle;
 const p=(u,h,s)=>point(f.at(u,r+s),Y+h);
 const b=(u,h,s,w,H,d,c,m=STEEL,pow=0)=>o.box(...p(u,h,s),w,H,d,c,pow,m,a);
 o.drum(...p(0,.044,0),.352,.083,carbon,0,STEEL,18,.283);
 o.drum(...p(0,.139,0),.13,.117,bronze,0,BRASS,12,.077);
 o.drum(...p(0,.288,0),.071,.19,steel,0,BRASS,10);
 o.hoop(...p(0,.059,0),.312,.015,brass,.124,BRASS,undefined,18);
 b(0,.369,0,.584,.094,.533,wood,WOOD);
 o.round(...p(0,.451,-.036),.611,.124,.579,.051,col,0,LINEN,a);
 o.round(...p(0,.753,.237),.603,.641,.135,.059,col,0,LINEN,[.112,a,0,'YXZ']);
 for(let s of sides){
    o.post(p(s*.319,.388,.151),p(s*.319,.665,.154),.025,bronze,.086,BRASS,.018,6);
    b(s*.325,.655,-.04,.082,.057,.424,wood,WOOD);
    b(s*.325,.621,-.04,.086,.012,.429,brass,BRASS,.123);
    o.post(p(s*.286,.378,.184),p(s*.286,.974,.34),.027,bronze,0,BRASS,.018,5)
 }
 o.box(...p(0,.87,.338),.564,.154,.032,wood,0,WOOD,[.112,a,0,'YXZ']);
 b(0,.877,.367,.362,.022,.013,accent,BRASS,.679);
 for(let sign of [-1,1])b(sign*.235,.877,.367,.033,.022,.014,brass,BRASS,.241)
}
function delegateDesk(o,forum,i){
 const f=seat(i),a=f.angle,r=4.411;
 const tint=i<5?ice:i<10?honey:i===10?steel:jade;
 const pad=i<5?0x245669:i<10?0x863d38:i===10?indigo:0x236356;
 const p=(u,h,s=0)=>point(f.at(u,r+s),Y+h);
 const b=(u,h,s,w,H,d,c,m=STEEL,pow=0)=>o.box(...p(u,h,s),w,H,d,c,pow,m,a);
 chair(o,f,5.352,pad,tint);
 const [x,z]=f.at(0,5.063);
 o.shade(x,z,.795,.845);
 forum.rect(f,0,4.408,1.502,.814);
 forum.rect(f,0,5.419,.709,.711);
 b(0,.096,-.024,1.371,.172,.671,carbon,GRILLE);
 b(0,.184,-.053,1.349,.024,.622,brass,BRASS);
 b(0,.414,-.286,1.32,.536,.112,wood,WOOD);
 b(0,.516,-.353,1.128,.349,.044,black,GRILLE);
 b(0,.721,.0,1.475,.12,.843,0x67382a,WOOD);
 b(0,.785,.0,1.489,.026,.856,brass,BRASS);
 b(0,.815,.0,1.492,.043,.86,0x79432d,WOOD);
 for(let s of sides){
    b(s*.641,.436,-.039,.072,.547,.623,carbon);
    b(s*.641,.436,-.359,.084,.551,.026,brass,BRASS);
    b(s*.416,.529,-.379,.179,.013,.013,tint,BRASS,.94);
    b(s*.606,.635,.097,.071,.066,.552,bronze,BRASS);
    o.post(p(s*.659,.197,.223),p(s*.659,.677,.356),.026,brass,.04,BRASS,.034,6)
 }
 // A raised brass number on the aisle, a second one on the writing side.
 const plate='number'+i;
 o.sign(f.at(.149,r-.377),f.at(-.149,r-.377),Y+.514,.289,plate,1.183);
 b(0,.847,.068,.877,.016,.578,pad,LINEN);
 b(0,.881,-.14,.542,.061,.213,black);
 b(0,.909,-.174,.493,.014,.092,tint,STEEL,.741);
 const read=(u,h,s,d,t,m)=>o.box(...p(u,h,s),d,t,m,ink,0,STEEL,[-.36,a,0,'YXZ']);
 read(0,1.029,-.137,.491,.287,.036);
 o.quad(p(-.224,.923,-.063),p(.224,.923,-.063),p(.224,1.137,-.142),p(-.224,1.137,-.142),black,.943,9,o.uniforms.atlas.value.userData.tiles[plate]);
 // Task light, bendable microphone, a brass switch and paper notes.
 const s=i%3===0?-1:1;
 o.drum(...p(s*.546,.864,-.232),.083,.048,bronze,0,BRASS,12);
 o.post(p(s*.546,.886,-.232),p(s*.544,1.247,-.233),.014,brass,.162,BRASS);
 o.post(p(s*.544,1.247,-.233),p(s*.361,1.308,-.148),.013,brass,.162,BRASS);
 o.drum(...p(s*.328,1.311,-.144),.112,.113,bronze,0,BRASS,12,.047);
 o.drum(...p(s*.328,1.252,-.144),.094,.013,pearl,1.41,BRASS,12);
 o.detail(()=>{
   o.drum(...p(-s*.481,.848,-.133),.069,.031,black,0,STEEL,10);
   o.post(p(-s*.481,.859,-.133),p(-s*.463,1.131,-.102),.012,steel,0,STEEL,.009,6);
   o.post(p(-s*.463,1.131,-.102),p(-s*.352,1.165,.087),.011,steel,.03,BRASS,.011,6);
   o.post(p(-s*.352,1.165,.087),p(-s*.314,1.172,.137),.021,black,.041,GRILLE,.019,8);
   o.box(...p(-.092,.862,.16),.224,.009,.303,0xe5d4b2,.015,LINEN,a+.17);
   for(let k=0;k<5;k++)b(-.091,.868,.039+k*.018,.144-(k%2)*.034,.002,.006,indigo);
   b(-.086,.873,.207,.113,.004,.019,bronze,LINEN);
   o.post(p(.086,.87,.004),p(.111,.87,.247),.009,black,.041,BRASS,.007,6);
   o.post(p(.111,.87,.247),p(.114,.87,.265),.007,brass,.097,BRASS,.002,6);
   for(let k=0;k<3;k++)b(.247+k*.054,.871,.266,.042,.03,.041,k===1?tint:steel,STEEL,k===1?.981:.08);
 });
 return f
}
export function councilSeats(work,plan){
 const o=work.craft('Meridian · twelve seats and writing lamps',Y,113);
 wash(o);
 for(let i=0;i<12;i++)delegateDesk(o,plan.forum,i);
 o.finish();
 const counter=work.craft('Meridian · roll call / seat 12',Y,124);
 const {box,post,sign}=counter;
 wash(counter);
 const a=.782,f=frame([X,Z],[Math.cos(a),-Math.sin(a)]),r=6.699;
 const p=(u,h,s=0)=>point(f.at(u,r+s),Y+h);
 const b=(u,h,s,w,H,d,c,pw=0,m=STEEL)=>box(...p(u,h,s),w,H,d,c,pw,m,a);
 // A lectern faces the lift. Its two sides stay open to pedestrians.
 b(0,.042,0,1.713,.079,.774,carbon);
 b(0,.108,0,1.615,.057,.671,bronze,.09,BRASS);
 b(0,.537,0,1.18,.83,.37,0x61362b,0,WOOD);
 b(0,.578,.208,1.009,.586,.044,ink,0,GRILLE);
 b(0,.937,0,1.738,.147,.744,brass,.057,BRASS);
 b(0,1.013,0,1.746,.051,.757,carbon,0,MARBLE);
 b(0,1.241,-.228,1.654,.361,.104,ink,.012);
 b(0,1.432,-.229,1.729,.034,.143,jade,1.01);
 for(const s of sides){
   post(p(s*.603,.127,.199),p(s*.717,.885,.242),.038,brass,.089,BRASS,.042,6);
   b(s*.791,1.232,-.166,.019,.268,.021,jade,.587);
   b(s*.37,1.056,.079,.539,.034,.326,s<0?0x15405a:0x662b28,.038);
   b(s*.37,1.08,.136,.447,.009,.043,s<0?ice:honey,1.028);
 }
 sign(f.at(-.469,r+.235),f.at(.469,r+.235),Y+.58,.247,'poll',1.099);
 plan.forum.rect(f,0,r,1.743,.779);
 const [x,z]=f.at(0,r);
 plan.api.clerk={x,z,a};
 counter.shade(x,z,.787,.758);
 counter.finish();
 const boards=[0,1,2].map(k=>{
   const q=work.craft('Assembly · lamp bank '+k,Y,119);
   q.sign(f.at(-.741,r-.167),f.at(.741,r-.167),Y+1.239,.259,'ballot'+k,1.13);
   q.box(...p(0,.946,.375),1.657,.037,.021,k===1?ice:k===2?honey:jade,1.07,STEEL,a);
   // The gallery tally can be read from the opposite end of the room.
   q.sign([-183.914,-552.764],[-176.384,-552.764],Y+4.142,1.312,'ballot'+k,.882);
   q.finish();return q.group
 });
 return vote=>{for(const [index,g] of boards.entries())g.visible=g.visible&&vote===index}
}
