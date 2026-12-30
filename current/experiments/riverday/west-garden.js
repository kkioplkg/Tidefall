// The Tower keeps a few grafts and a small lending drawer on the way to
// the river. Local +Z is outside, +X runs along the sill. All six panes
// use the real bay width, stone footings and lintels of the lower facade.
import {Draw,frame,rng,bronze,wood,slate,plant,porcelain,cloth,lime} from './mesh.js';
import {building,part,ink,brass,oak,paper} from './streetkit.js';
import {pot,books,bench} from './belongings.js';
import {leaf,rosette,fruit,rinseCan} from './tender.js';
import {chair,table} from './furnish.js';
import {lathe,ellipsoid} from '../highline/detail.js';
import {road} from './layout.js';
const {PI,cos,sin}=Math;
const tea=0x325749,blue=0x315165,gold=0xdaa25c,bone=0xefe4bf,walnut=0x623c2a;
const moss=[0x49764c,0x7b974d,0x4b6939,0x96ab56,0x325f42];
const pots=[0xb75b36,0x75968c,0xead9a9,0xa44e2b,0x968767,0x456f7a];
const bloom=[0x9597e7,0xe87557,0xe8a437];
const blueHour=[16.75,22.5];

// Furniture has its own cut distances. Its collision edges belong with
// the wall, so they cannot perturb the independent tree and street plan.
function secure(q,x,z,w,d,label){
 const [X,Z]=q.F.at(x,z);
 q.p.podiumEdges.push({x:X,z:Z,w,d,a:q.F.a,label})
}

// Petals grow around a tilted stem rather than lying on a facing card.
// Three different habits match the allotment labels in North Seam.
const petals=[[0x92a7ed,0x6783e3,0x938be4],[0xed7860,0xd95346,0xfea67d],[0xffcd49,0xf8a82e,0xffdc67]];
function flowerHead(q,id,x,y,z,r,yaw,tilt,phase,g=q.detail){
 const paint=petals[id],U=cos(yaw),V=sin(yaw),H=cos(tilt),D=sin(tilt);
 // A right-handed tangent frame. Positive depth points out of the flower.
 const pos=(u,v,d)=>q.pt(x+r*(u*U+V*(d*H-v*D)),y+r*(v*H+d*D),z+r*(-u*V+U*(d*H-v*D)));
 const ring=(a,len,w,d)=>pos(len*cos(a)-w*sin(a),len*sin(a)+w*cos(a),d);
 const n=[5,6,15][id];
 for(let i=0;i<n;i++){
    const a=phase+2*PI*i/n,big=id===1&&i%2===0;
    const R=(.902+.109*sin(i*2.37+phase))*(id===1&&!big?.71:1);
    const W=id===0?.308:id===2?.153:big?.397:.286;
    const lip=id===0?.319:id===2?.152:big?-.17:.66;
    const length=id===0?.478:id===2?.674:.69;
    const lift=id===0?.183:id===2?.107:.419;
    const A=ring(a,.041,-.038,.013),B=ring(a,.041,.038,.013);
    const L=ring(a,length*R,-W,lift),M=ring(a,(length+.082)*R,0,lift+.113),P=ring(a,length*R,W,lift);
    const I=ring(a,R*.93,-W*.382,lip),J=ring(a,R,0,lip+.076),K=ring(a,R*.93,W*.382,lip+.058);
    const c=paint[i%3];
    g.polygon([A,L,M,B],paint[(i+1)%3],15);
    g.polygon([B,M,P],c,15);
    g.polygon([L,I,J,M],c,15);g.polygon([M,J,K,P],paint[(i+2)%3],15)
 }
 const h=id===2?.266:id===1?.324:.192;
 const disk=id===2?.318:id===1?.143:.154;
 for(let j=0;j<10;j++){
    const a=j*PI/5,b=a+PI/5;
    g.polygon([pos(0,0,h+.05),ring(a,disk,0,h),ring(b,disk,0,h)],id===2?0x71391c:0xffda59,15)
 }
 for(let j=0;j<(id===2?12:4);j++){
    const a=j*2.4,t=disk*.8*Math.sqrt((j+1)/(id===2?12:4));
    const tip=ring(a,t,0,h+.09);
    g.pin(ring(a,t,0,h+.022),tip,r*.044,id===2?0xc58b35:0xffecaf,15,4,r*.025)
 }
}
function vase(q,id,x,z){
 const h=[.417,.373,.468][id],w=[.153,.184,.139][id],y=1.401;
 const profile=[[[.62,0],[.96,.217],[1,.64],[.44,.81],[.38,1]],[[.78,0],[1,.46],[.824,.706],[.46,.829],[.44,1]],[[.918,0],[.74,.441],[.81,.836],[1,1]]][id];
 lathe(q.detail,q.pt(x,y,z),profile.map(([r,k])=>[r*w,k*h]),[0x427483,0xf5d597,0xad573e][id],porcelain,17);
 const top=profile.at(-1)[0]*w;
 q.post(x,y+h-.011,z,.018,top+.009,brass,bronze,17);
 q.post(x,y+h+.002,z,.01,top-.003,0x294632,4,17);
 const n=[9,5,4][id];
 for(let j=0;j<n;j++){
    const a=j*2.4+id*.986,A=(j+1)/n;
    const b=.257*Math.sqrt(A),l=[.659,.774,.567][id]*(1.27-.543*A);
    const u=x+cos(a)*b,v=z+sin(a)*b,Y=y+h+l;
    const X=x+cos(a)*.085,Z=z+sin(a)*.081;
    q.line([x,y+h,z],[X,y+h+l*.581,Z],.012,0x437448,plant,6,.009);
    q.line([X,y+h+l*.581,Z],[u,Y,v],.009,0x62864b,plant,6,.008);
    const r=[.088,.156,.148][id]*(1.067-.207*A);
    leaf(q,x,y+h,z,a+.46,.235+id*.047,.066,.156+.121*cos(j+2),moss[(id+j)%5],q.detail);
    leaf(q,X,y+h+l*.56,Z,a,.101+.05*sin(j),.031,.127,moss[(id+j+2)%5],q.detail);
    flowerHead(q,id,u,Y,v,r,cos(a)*.77,.157+.276*cos(a+1.2),j*1.69+.359)
 }
}
function seedPacket(f,id,h,front){
 const dye=bloom[id],g=f.tiny;
 f.bit(0,h,0,.17,.238,.031,front?0xfbe4ba:paper,cloth);
 f.bit(0,h+.091,.018,.172,.017,.008,dye,cloth);
 f.bit(0,h+.112,.021,.176,.017,.013,bone,cloth);
 if(!front)return;
 // Bookfold, two register marks, and the flower seal in relief.
 const P=(x,y)=>f.pt(x,h+y,.022);
 g.polygon([P(-.064,.082),P(0,.055),P(.064,.082)],0xccac82,cloth);
 f.bit(0,h-.075,.022,.118,.007,.008,walnut,wood);
 f.bit(0,h-.092,.022,.076,.005,.008,walnut,wood);
 f.line([-.011,h-.058,.021],[0,h+.022,.022],.0046,tea,wood,4,.0046,g);
 g.polygon([P(-.008,-.042),P(-.049,-.011),P(-.02,-.021)],tea,cloth);
 flowerHead(f,id,0,h+.019,.024,.034,.01,0,id*.72,g)
}
function sunNeedle(q,x,y,z){
 const p=q.p,hand=p.group('Garden · daylight'),bar=new Draw('24 hour needle');
 bar.pin([0,-.147,0],[0,.606,0],.037,bone,porcelain,8,.014);
 bar.pin([0,.634,-.041],[0,.634,.041],.062,gold,bronze,12);
 bar.pin([0,.634,.041],[0,.634,.092],.039,0xffcf67,15,12);
 hand.position.set(...q.pt(x,y,z));hand.rotation.order='YXZ';hand.rotation.y=q.F.a;
 p.add(bar,{parent:hand,layer:false,cast:false});
 p.ticks.push(clock=>{
    hand.visible=p.camera.position.distanceToSquared(hand.position)<99**2;
    hand.rotation.z=PI-clock.m*PI/720
 })
}

function planter(q,w,seed,h=.48){
 q=q.sub(0,0,0,-.071);
 const r=rng(seed),u=w/2;
 q.box(0,h*.5,0,w,h,.658,tea,49);
 for(let y of [.071,h-.046])q.trim(0,y,0,w+.047,.064,.695,brass,bronze);
 q.trim(0,h+.001,0,w-.078,.036,.574,0x46382a,4);
 for(let j=-u+.132;j<u;j+=.154)q.trim(j,h/2,.334,.084,h-.178,.031,0x517064,49);
 secure(q,0,0,w+.047,.695,'西庭花槽');
 for(let j=0;j<w*7;j++){
    const x=(j/(w*7)-.5)*(w-.264)+(r()-.5)*.112,z=(r()-.5)*.417;
    rosette(q,x,h,z,.216+.16*r(),r()*PI,8,q.detail);
    if(j%4===2)continue;
    const tip=h+.26+r()*.417;
    q.line([x,h,z],[x+.07,tip,z+.065],.009,moss[j%5],plant,5,.006,q.detail);
    leaf(q,x+.034,h+(tip-h)*.46,z+.03,r()*PI,.129,.037,.058,moss[(seed+j)%5],q.detail);
    flowerHead(q,seed%3,x+.07,tip,z+.065,.064+.031*r(),r()*1.99-.96,.61+r()*.75,j*2.1,q.tiny)
 }
}
function orange(q,x,y,z,seed){
 const r=rng(seed);
 q.post(x,y,z,.51,.261,0xa95031,porcelain,12,.373);
 q.post(x,y+.45,z,.081,.398,0xc16b46,porcelain,12,.398);
 q.post(x,y+.517,z,.017,.36,0x452f23,slate,12);
 q.line([x,y+.49,z],[x+.047,y+1.39,z-.038],.079,walnut,wood,7,.039);
 for(let i=0;i<12;i++){
    const a=2.4*i,wide=.61+.27*r()-.021*i;
    const X=x+wide*cos(a),Y=y+1.456+.095*i+r()*.301,Z=z+wide*sin(a);
    q.line([x+.047,y+1.23,z-.038],[X,Y,Z],.027,walnut,wood,6,.009);
    for(let j=0;j<6;j++){
       const b=a+2.4*j,B=Y-.214+r()*.492;
       const U=X+.243*cos(b),V=Z+.224*sin(b);
       q.line([X,Y,Z],[U,B,V],.011,0x78603b,wood,5,.004);
       for(let k=0;k<5;k++)leaf(q,U,B,V,b+2.4*k,.188+r()*.174,.081,.167*r()-.082,moss[(j+k+i)%5],q.detail);
       if((j+i*2)%7===0){
          fruit(q,U,B-.076,V,.092,0xf3912f,8,q.detail,true);
          leaf(q,U,B,V,b+.377,.21,.059,-.091,0x6d9539,q.detail)
       }
    }
 }
}
function seedlings(q,x,y,z,n,r,seed){
 for(let j=0;j<n;j++){
    const X=x+(j-(n-1)*.5)*r*2.62,k=(j+seed)%pots.length;
    q.post(X,y,z,1.318*r,.682*r,pots[k],porcelain,9,.975*r);
    q.post(X,y+1.19*r,z,.263*r,1.057*r,pots[k],porcelain,9);
    q.post(X,y+1.445*r,z,.041*r,.861*r,0x413127,4,8);
    rosette(q,X,y+1.47*r,z,(1.431+.465*sin(k))*r,k,9,q.detail);
    if(j%3){
       q.bit(X+.056,y+r*2.548,z-.06,.025,r*2.469,.025,oak,wood);
       q.bit(X+.056,y+r*3.647,z-.06,.119,.071,.017,bone,porcelain,.18)
    }
 }
}
function plantStand(q,x,z,w,seed){
 for(const s of [-1,1]){
    const u=x+s*(w/2-.061);
    q.trim(u,2.16,z,.06,2.364,.093,tea,49);
    for(let j=0;j<3;j++)q.trim(u,1.074+j*.771,z+.067,.042,.079,.493,brass,bronze)
 }
 for(let j=0;j<3;j++){
    const h=1.15+j*.771;
    q.box(x,h,z,w,.082,.619,oak,wood);
    seedlings(q,x,h+.041,z+.012,Math.floor(w/.431),.149,seed+j)
 }
}

// Bent metal aprons below a shallow fabric awning. No decal on the stone.
function canopy(q,w,north){
 const c=north?blue:tea,h=4.034,range=1.277,N=15;
 for(let i=0;i<N;i++){
    const X=w*(i/N-.5),A=X+w/N;
    const face=i%5===2?0xdbc594:c;
    let U=0,V=h;
    for(let j=1;j<=5;j++){
       const t=j/5,z=.019+range*sin(1.231*t),y=h-.58*(1-cos(1.354*t));
       q.shell.polygon([q.pt(X,V,U),q.pt(X,y,z),q.pt(A,y,z),q.pt(A,V,U)],face,cloth);
       U=z;V=y
    }
    q.box((X+A)/2,V-.086,U,A-X+.002,.178,.056,face,cloth);
    q.trim((X+A)/2,V-.177,U+.013,A-X,.026,.059,gold,bronze)
 }
 for(let s of [-1,1]){
    const x=(w/2-.124)*s;
    q.line([x,h+.378,.196],[x,h-.416,1.151],.019,brass,bronze,7);
    q.line([x,h-.437,.143],[x,h-.437,1.167],.032,tea,49,8)
 }
 q.trim(0,h-.447,1.127,w,.073,.089,walnut,wood)
}
function lantern(q,x,z,h,hours,c){
 q.line([x,4.664,z],[x,h+.154,z],.016,brass,bronze,6);
 q.post(x,h+.145,z,.169,.247,c,49,12,.105);
 q.post(x,h+.13,z,.029,.256,brass,bronze,12,.249);
 q.bulb(x,h+.109,z,.208,.069,.169,hours,0xffcf88,q.detail,.98);
 q.light(x,h-.104,z,7.24,2.786,0xffce86,hours,true)
}
function room(q,W,night,north){
 const w=W-.739;
 q.box(0,2.746,-3.472,W,5.443,.146,north?0x7e8581:0xb6a17b,lime);
 q.box(0,.062,-1.72,W,.123,3.455,walnut,wood);
 q.box(0,4.78,-1.689,W,.187,3.672,0xb1916f,wood);
 for(let s of [-1,1]){
    const x=s*(W*.5-.234);
    q.box(x,2.631,-1.65,.431,5.246,3.482,north?0xb7afa0:0xa88b68,lime);
    q.box(s*(w/2-.056),2.805,.004,.122,3.765,.221,tea,49)
 }
 for(let j=-4;j<=4;j++)q.trim(.602*j,4.633,-1.673,.086,.108,3.425,oak,wood);
 for(let i of [-1,1]){
    q.trim(i*w*.307,2.86,.047,.069,3.679,.114,tea,49);
    q.trim(i*w*.307,2.88,.113,.019,3.669,.044,brass,bronze)
 }
 q.box(0,4.968,-.049,W,.591,.191,tea,49);
 q.box(0,3.581,.069,w,.106,.206,tea,49);
 q.trim(0,3.646,.167,w,.034,.062,gold,bronze);
 q.trim(0,1.003,.081,w,.122,.134,tea,49);
 for(let i=-4;i<=4;i++){
    q.trim(i*w*.097,4.12,.051,.044,1.054,.052,brass,bronze);
    q.line([i*w*.097,3.698,.053],[(i+.497)*w*.097,4.11,.053],.014,brass,bronze,5);
    q.line([i*w*.097,3.698,.053],[(i-.497)*w*.097,4.11,.053],.014,brass,bronze,5)
 }
 q.pane(0,1.018,-.036,w,3.692,north?0x889797:0x879284);
 lantern(q,north?-.631:.871,-1.441,3.162,night,north?blue:tea);
 q.light(north?.817:-.976,2.164,-1.977,5.321,3.274,0xffd9a1,night);
 q.trim(0,.902,-.611,w,.181,1.353,walnut,wood);
 q.box(0,.624,-.541,w,.631,1.04,tea,wood)
}

// A hand-cut emblem. A stem carries two folded brass leaves and a fruit.
function sprig(q,x,y,z,r){
 const a=q.sub(x,z,0,y);
 const P=(u,v,d=0)=>a.pt(r*u,r*v,d);
 a.line([0,-r,0],[0,r*.58,0],.031*r,gold,bronze);
 for(let s of [-1,1]){
    const v=s<0?-.168:-.613;
    a.detail.polygon([P(0,v),P(s*.173,v+.374),P(s*.71,v+.587),P(s*.46,v+.134)],gold,bronze);
    a.line([.031*r*s,v*r,.015],[s*.501*r,(v+.396)*r,.016],r*.026,tea,49)
 }
 ellipsoid(q.detail,...a.pt(0,.658*r,0),.241*r,.246*r,0xffb750,porcelain,9,5)
}

// A pressed blue star on the back of a reply. The envelope rises clear of
// the centre tray and closes itself when its reader walks away.
function reply(q){
 const p=q.p,card=p.group('ARBOR · pressed flower');
 const g=new Draw('A note from the upper floor');
 // A spring clip sliding out of a brass tube behind the seed trays.
 q.post(0,1.303,-.368,.352,.029,brass,bronze,9);
 q.post(0,1.637,-.368,.026,.043,tea,49,10);
 g.pin([0,-.386,-.016],[0,.111,-.016],.014,brass,bronze,8);
 g.box(0,.054,-.019,.18,.055,.023,tea,49);
 g.box(0,.011,0,.109,.039,.032,brass,bronze);
 g.pin([0,.014,.015],[0,.014,.023],.011,tea,49,8);
 g.box(0,.145,0,.444,.29,.011,0xfae6ba,cloth);
 const pen=(a,b,c=ink,r=.0021)=>g.pin([...a,.008],[...b,.008],r,c,wood,4);
 for(const d of [0,.158]){
    const x=-.068+d;
    for(let i=0;i<4;i++)pen([x,.116+.028*i],[x+.079+.033*sin(i*9.87+2*d),.116+.028*i],0x996345)
 }
 pen([.021,.045],[.118,.045],tea,.003);
 pen([.112,.039],[.161,.068],0x885238);
 pen([-.15,.029],[-.162,.179],tea,.004);
 g.polygon([[-.157,.101,.007],[-.111,.145,.008],[-.133,.115,.009]],tea,cloth);
 for(let i=0;i<5;i++){
    const a=i*PI*.4+.357,X=j=>-.162+cos(a+j)*.05,Y=j=>.195+sin(a+j)*.05;
    g.polygon([[-.162,.194,.009],[X(-.388),Y(-.388),.01],[X(0),Y(0),.012],[X(.388),Y(.388),.01]],0x717acb,cloth)
 }
 g.pin([-.162,.195,.01],[-.162,.195,.016],.013,gold,porcelain,6);
 p.add(g,{parent:card,cast:false,layer:false});
 card.rotation.order='YXZ';card.rotation.y=q.F.a;
 card.visible=false;
 let last,opened,shut,open=false;
 const anchor=q.pt(0,1.394,-.368);
 p.ticks.push((c,t)=>{
    last=t;
    if(!open)return;
    const age=t-opened,u=Math.min(1,age/.638,(shut-t)/.775);
    const dist=(p.camera.position.x-anchor[0])**2+(p.camera.position.z-anchor[2])**2;
    if(u<0||dist>5**2||Math.abs(p.camera.position.y-anchor[1])>3.8){
       card.visible=open=false;return
    }
    const h=u*u*(3-2*u);
    card.position.set(...q.pt(0,1.362+h*.499,-.352));
    card.visible=true
 });
 return {label:()=>open?'把回信放回种袋后面':'拉起纸袋后的回信',show(){
    if(!Number.isFinite(last))return false;
    if(open){shut=Math.min(shut,last+.775);return false}
    opened=last;shut=opened+9.4;open=true;return true
 }}
}

function archive(q,w){
 const label=q.sub(0,0);
 label.box(0,4.036,.224,w-.741,.894,.178,tea,49);
 for(let h of [3.65,4.422])q.trim(0,h,.322,w-.903,.024,.033,gold,bronze);
 sprig(q,-1.86,4.053,.347,.314);
 q.type(-.178,3.851,.344,'ARBOR',.351,2.583,{color:bone,metal:true});
 q.type(1.651,3.958,.344,'06',.173,.598,{color:gold,metal:true});
 q.pictureLight(0,4.447,.358,3.611,blueHour);
 q.trim(0,1.538,-2.922,4.394,2.911,.535,walnut,wood);
 for(let j=0;j<6;j++)for(let i=0;i<8;i++){
    const x=(i-3.5)*.509,h=.591+j*.412;
    q.trim(x,h,-2.626,.475,.381,.092,(i+j)%3===2?0x926844:0x815231,wood);
    q.bit(x,h,-2.571,.133,.076,.014,brass,bronze);
    q.bit(x,h,-2.558,.074,.044,.026,bone,porcelain)
 }
 books(q,.511,3.014,-2.871,1.457,1,68);
 pot(q,-1.48,3.007,-2.927,.262,0xbd8e59);
 table(q.sub(-.237,-1.662),2.188,.731,1.124,oak,false);
 chair(q.sub(-.318,-2.183,.396),0x944e2a,false);
 rinseCan(q.sub(-1.65,-.528,.227,.993));
 seedlings(q,1.046,.996,-.539,4,.167,13);
 // The street side remains accessible after closing time.
 const r=q.sub(0,.781,0,-.071);
 r.box(0,.621,0,2.839,1.248,.772,tea,wood);
 r.box(0,1.266,0,2.956,.077,.843,oak,wood);
 r.trim(0,.121,.383,2.876,.186,.054,ink,49);
 for(let s of [-1,1])r.trim(s*1.384,.699,.399,.046,1.043,.047,gold,bronze);
 r.type(0,.924,.424,'SEED LIBRARY',.162,2.24,{color:paper});
 for(let i=-1;i<=1;i++){
    const a=r.sub(.844*i,0);
    a.trim(0,.593,.404,.756,.359,.071,walnut,wood);
    a.trim(0,.628,.447,.429,.111,.031,brass,bronze);
    a.bit(0,.635,.468,.329,.071,.014,bone,porcelain);
    a.trim(0,.51,.481,.248,.035,.1,ink,49);
    a.trim(0,1.378,-.041,.702,.154,.593,oak,wood);
    for(let k=0;k<4;k++)for(let j=-1;j<=1;j++){
       if(k>=2&&(k+2*j+i+6)%4===2)continue;
       const f=a.sub(j*.197,.211-k*.131,sin(i+j*7+k)*.166);
       const h=1.566+.018*sin(i*2+6*k+j)+.026*k;
       seedPacket(f,i+1,h,!k)
    }
 }
 secure(r,0,0,2.956,.843,'借种抽屉');
 r.light(0,2.045,.966,3.124,2.313,0xffd990,blueHour,true);
 for(let s of [-1,1])planter(q.sub(s*2.117,.818),1.104,73+s);
 const letter=reply(r);
 q.story(0,1.306,letter.label,(k,say)=>{
    if(!letter.show()){say('把花夹好，轻轻放回去。',2380);return}
    if(k.seeds===7)say('蓝星铃、珊瑚鸢、日晷花。北缝那三块手写花签上的字，你全认得。纸袋上还多了一行小字。“阳台也算一块地。”',7640);
    else if(k.seeds)say('纸袋上的字很眼熟。有人把北缝花圃的花签抄在了背面，连画歪的太阳也照着描了。',6290);
    else say('每袋只装三粒。柜里压着一封回信。“我家没花园，在窗边试了一回。信封里是今年收的，给下一个人。”',6820)
 },1.729)
}
function west(q,index,w){
 const n=index-2;
 room(q,w,[[6,21],[6.5,22.5],[7,20.5]][n],false);
 if(n===1){archive(q,w);return}
 canopy(q,w-.536,false);
 if(n===0){
    orange(q,-.537,.141,-1.473,737);
    plantStand(q,1.663,-1.627,1.369,46);
    seedlings(q,-.682,.992,-.409,6,.176,6);
    const seat=q.sub(0,.941,0,-.071);
    seat.light(.314,2.057,.267,4.716,2.546,0xffcb83,[17,22],true);
    bench({...seat,stop:()=>secure(seat,0,0,2.633,.598,'西庭长椅')},
       {length:2.62,sit:'坐在橙树下面',c:0x9f5e36});
    for(let s of [-1,1])planter(q.sub(s*2.014,.812),1.107,56+s)
 }else{
    plantStand(q,-.996,-1.012,2.653,37);
    plantStand(q,1.624,-2.489,1.726,23);
    pot(q,1.331,.995,-.566,.364,0xb06242,false);
    pot(q,2.165,.995,-.371,.196,0x8f7253);
    planter(q.sub(-.19,.818),4.716,45,.518);
    const card=q.sub(.943,1.121);
    card.light(.149,1.806,.569,2.437,1.969,0xffd39c,blueHour,true);
    card.trim(0,1.257,0,.737,.442,.065,tea,49);
    card.trim(0,.791,0,.04,.541,.043,brass,bronze);
    card.type(0,1.192,.039,'ALMA',.132,.546,{color:bone,metal:true});
    q.story(.944,1.211,'看看园丁留下的枝条',(k,say)=>say(k.citrus?
       '隔着湖，你认得这棵树了。木牌上有一行新添的字。“阿尔玛，过来看看。你留在金塔的那枝也结果了。”':
       '“这枝从镜湖搬过来，路上一路掉叶子。现在好了，能给我遮一整张椅子的太阳。” 木牌下面画着一个小橙子。',6530),1.6)
 }
}
function sunDisc(q,x,y,z){
 const s=q.sub(x,z,0,y);
 for(let i=0;i<24;i++){
    const a=i*PI/12,b=(i+1)*PI/12;
    s.line([.789*cos(a),.789*sin(a),0],[.789*cos(b),.789*sin(b),0],.019,brass,bronze,5);
    const r=i%6?.686:.579;
    s.line([r*cos(a),r*sin(a),.012],[.758*cos(a),.758*sin(a),.012],.011,gold,bronze,5)
 }
 sunNeedle(q,x,y,z+.046);
 ellipsoid(q.detail,...s.pt(0,0,.071),.094,.094,brass,bronze,8,4)
}
function north(q,index,w){
 const n=index-18;
 room(q,w,[[8,19],[6,21.5],[14,23]][n],true);
 if(n===1){
    q.box(0,2.514,-3.313,3.811,3.963,.21,blue,49);
    sunDisc(q,0,2.85,-2.986);
    for(const s of [-1,1])plantStand(q,s*1.871,-1.749,1.187,51+s);
    q.trim(0,1.277,-.718,2.493,.249,.626,oak,wood);
    q.trim(0,1.117,-.717,2.567,.097,.702,brass,bronze);
    for(let j=0;j<3;j++)vase(q,j,.823*(j-1),-.711+(j===1?.106:0));
    q.light(.167,2.494,.092,2.556,1.962,0xffe4b5,[17,22]);
    q.box(0,4.055,.188,3.947,.777,.178,blue,49);
    q.type(0,3.926,.293,'DAYLIGHT',.264,3.24,{color:paper,metal:true});
    q.pictureLight(0,4.502,.318,3.496,[17,22]);
    q.story(0,.863,'读三只花瓶旁的字条',(k,say)=>say(k.seeds===7?
       '三种花沿着北缝的田埂从南到北开。有人把它们放到了这里，连花瓶的次序都没换。':
       '“给第一班去外环的人。这里的花带不上船，你走时我把它们放在朝北的窗里。” 落款只有一朵蓝花。',6260),1.717)
 }else{
    canopy(q,w-.717,true);
    if(n===2){
       orange(q,1.018,.141,-1.637,151);
       plantStand(q,-1.439,-2.129,1.932,49)
    }else{
       table(q.sub(0,-1.673),3.217,1.246,1.194,walnut,false);
       chair(q.sub(.736,-2.761,-.274),tea,false);
       books(q,-.71,1.208,-1.797,1.057,1,43);
       rinseCan(q.sub(.574,-1.751,.311,1.203),0xa56245);
       q.trim(0,2.569,-3.277,3.397,2.418,.249,walnut,wood);
       for(let j=-2;j<=2;j++)books(q,j*.65,1.564,-3.034,.611,4,11+j)
    }
    seedlings(q,.176,.999,-.504,8,.18,index);
    planter(q.sub(0,.791),4.36,n===2?11:6,.437)
 }
}

export function hasGarden(i,j){
 return (i===6&&j>=2&&j<=4)||(i===0&&j>=18&&j<=20)
}
export function gardenBays(g,slots,shell){
 for(const northSide of [false,true]){
    const bays=slots.filter(({i})=>(i===0)===northSide);
    if(!bays.length)continue;
    const tag=northSide?'daylight':'arbor';
    const set=building(g,frame(0,0),tag,'city',road+.074);
    for(const {F,i,j,pitch} of bays){
       const q=part({...set,F,shell});
       (i===6?west:north)(q,j,pitch)
    }
    set.finish(246)
 }
}