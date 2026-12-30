// A pressed willow leaf travels with the borrowed book. A mechanical
// chart in the bedroom follows local time, even after a time jump.
import {bronze,cloth,glow,glass,wood,porcelain,rng} from './mesh.js';
import {brassRing,slate,coral,honey,pine,parchment,cedar,milk,moss,umber} from './house-kit.js';
const {PI,sin,cos,sqrt}=Math;
const tau=2*PI;
const ink=0x172f3b;
function thinBook(q,c,w=.196){
 q.trim(0,.161,0,w-.014,.298,.048,parchment,cloth);
 for(let s of [-1,1])q.trim(0,.161,s*.028,w,.322,.009,c,cloth);
 q.trim(-w*.492,.161,0,.008,.322,.069,c,cloth);
 for(let y of [.039,.289])q.trim(0,y,.034,w-.019,.005,.004,honey,bronze)
}
function library({kit,offer,p}){
 const shelf=6.143;
 const x=-2.727;
 kit.model('The empty bay',q=>{
    for(let i=0;i<2;i++){
       const s=i?1:-1;
       const a=q.sub(s*.239,.032,-s*.22);
       thinBook(a,i?0x6f463d:0xb98a52,.126);
       a.trim(0,.117,.035,.067,.084,.005,pine,cloth);
       a.trim(0,.233,.036,.090,.014,.004,milk,cloth);
       a.trim(0,.079,-.066,.009,.154,.082,honey,bronze)
    }
    q.trim(0,-.02,.16,.304,.026,.009,umber,wood);
    q.trim(0,-.021,.17,.213,.021,.008,honey,bronze)
 },{x,y:1.588,z:shelf,angle:PI*.5,exact:1,lit:.39});
 const returned=kit.model('Letters on the Linn',q=>{
    thinBook(q,pine,.226);
    q.trim(0,.198,.037,.174,.107,.008,parchment,cloth);
    q.type(0,.203,.043,'LINN',.033,.125,{metal:true,color:ink});
    q.type(0,.163,.043,'LETTERS',.017,.138,{metal:true,color:ink});
    q.trim(.052,.076,.035,.015,.12,.006,coral,cloth);
    q.trim(.027,.308,.003,.031,.085,.008,coral,cloth);
    // A little spray, pressed between the pages.
    q.line([-.077,.114,.042],[-.014,.064,.042],.002,honey,bronze,5);
    for(let i=0;i<4;i++)q.line([-.063+.013*i,.103-.011*i,.044],[-.059+.013*i,.076-.011*i,.044],.0065,moss,cloth,6,.0006)
 },{x:x+.046,y:1.588,z:shelf,angle:PI*.5+.096,exact:1,near:0,lit:.51});
 p.ticks.push(()=>{
    returned.visible=!!(p.kept?.borrowed&&p.kept.shelved&&p.willow.root.visible)
 });
 p.linnBook=returned;
 offer('letters-home',-2.616,1.76,shelf,k=>!k.borrowed?'看书架上空着的地方':
    k.shelved?'翻到第十七页':'把《河上来信》放上书架',(k,say)=>{
       if(!k.borrowed){say(k.returned?'书还给楼下了。木板上，书签刚才垂下来的地方还有一小段影子。':'有两本书往旁边挪了挪，空出一册的位置。在楼下借阅处的矮桌上能找到它。',4600);return}
       if(!k.shelved){
          k.shelved=true;say('《河上来信》刚好放在两本旧书之间。那枚柳叶还在。',4340);return
       }
       say('“你问，新家离河有多远？我可以在第四扇窗前，把早饭铺开门的声音听得清清楚楚。”',6100)
    },1.978,(_,x,z)=>x> -2.536&&z>4.745&&z<7.616)
}
function starChart({kit,p,offer}){
 const x=-3.164,y=1.862,z=5.899;
 const angle=-PI/2;
 kit.model('The old star chart',q=>{
    q.trim(0,0,.009,1.35,1.376,.024,cedar,wood);
    q.trim(0,0,.027,1.311,1.339,.021,honey,bronze);
    q.trim(0,0,.043,1.289,1.314,.016,ink,cloth);
    q.trim(0,.018,.054,1.22,1.196,.01,0x243c48,cloth);
    const r=rng(7291);
    for(let j=0;j<100;j++){
       const a=r()*tau,d=.529*sqrt(r()),w=.004+r()**5*.016;
       q.bit(sin(a)*d,.02+cos(a)*d,.062,w,w,.004,j%5?0xeed8ab:0x99c2d0,porcelain)
    }
    for(let d of [.186,.341,.514,.541])brassRing(q,0,.024,.068,d,d>.534?.005:.002,honey,48);
    for(let i=0;i<48;i++){
       const a=i*tau/48;
       q.line([.514*sin(a),.024+.514*cos(a),.069],[(i%4?.521:.539)*sin(a),.024+(i%4?.521:.539)*cos(a),.069],.0022,parchment,bronze,4)
    }
    const route=[[-.378,.236],[-.302,.126],[-.187,.143],[-.107,.084],[.038,.11],[.184,.053],[.281,.105],[.371,.072]];
    for(let [i,[u,v]]of route.entries()){
       if(i)q.line([...route[i-1],.068],[u,v,.068],.0038,0xe3a863,bronze,5);
       q.line([u,v,.061],[u,v,.082],i===7?.021:.011,i===7?coral:parchment,porcelain,8,.008)
    }
    q.type(0,-.615,.066,'LINN    /    09',.041,.644,{metal:true,color:parchment});
    q.line([0,.024,.064],[0,.024,.111],.046,honey,bronze,18,.018);
    for(let s of [-1,1])for(let d of [-1,1])q.bit(.564*s,.021+d*.526,.067,.044,.003,.012,parchment,bronze);
 },{x,y,z,angle,exact:6,near:21,lit:.311});
 const hand=kit.model('Tide hand',q=>{
    q.trim(0,.232,0,.013,.476,.008,0xe3b87a,bronze);
    q.trim(0,-.079,0,.028,.16,.009,0xc76e46,bronze);
    brassRing(q,0,.435,.002,.023,.005,0xffe4bf,12);
    q.trim(0,.45,.009,.008,.065,.005,milk,porcelain)
 },{x:x-.094,y:y+.024,z,angle,exact:6,near:19,lit:.39});
 p.ticks.push(c=>{if(hand.visible)hand.rotation.z=-tau*(c.m/1440)});
 p.linnChart=hand;
 offer('letters-chart',-3.252,1.761,z,'看星图下的小字',(k,say)=>{
    const t=k.seenChart;k.seenChart=true;
    say(t?'“把每天回家的时间记在外圈。等点连成一条线，你就知道哪段日子最舍不得天黑。”':
       '铜针一天刚好走一圈。红点下有一个地址，柳岸，二十七号。背面还有字。',5870)
 },2.061,(_,x,z)=>x< -3.281&&z>3.93&&z<6.96)
}
function windowDrop({kit}){
 // A small glass storm case, held between the rails of the existing sash.
 // The bridge sees the side pane. The desk sees the same pleats through
 // the inside glass; both return to shadow on the desk switch.
 const x=5.192,y=1.827,z=-.312;
 kit.model('Ferry light',q=>{
    // Local y = .925 and 2.115 match the two existing timber rails.
    // This narrow bay clears the paired handles, tree and terrace path.
    const bay=q.sub(0,-.233-z,0,.925-y);
    bay.trim(0,0,0,.564,.043,.713,pine,wood);
    bay.trim(0,.019,-.343,.562,.009,.027,honey,bronze);
    bay.trim(0,.029,0,.546,.016,.688,pine,wood);
    bay.trim(0,1.19,0,.566,.046,.713,pine,wood);
    bay.trim(0,1.217,0,.578,.009,.725,honey,bronze);
    bay.pane(0,.02,-.333,.493,1.153,0xb6cbd3,glass);
    for(let side of [-1,1]){
       const u=side*.247;
       bay.sub(u,.022,side*PI/2).pane(0,.021,0,.71,1.152,0xb6cbd3,glass);
       bay.trim(u,.59,-.334,.026,1.172,.026,pine,wood);
       bay.trim(u,-.093,.361,.033,.221,.042,pine,wood);
       bay.line([u,-.018,-.288],[u,-.187,.354],.013,honey,bronze,7);
       for(let j of [.067,1.102])bay.trim(u,j,-.334,.034,.036,.034,honey,bronze)
    }
    q.post(0,.229,0,.029,.007,umber,wood,6);
    q.post(0,.249,0,.021,.037,honey,bronze,12,.052);
    q.post(0,.202,0,.046,.058,honey,bronze,12,.029);
    q.post(0,-.229,0,.179,.078,0xffc467,glow,14,.196);
    q.post(0,-.05,0,.114,.196,0xffdfa1,glow,14,.191);
    q.post(0,.064,0,.154,.191,0xffd484,glow,14,.054);
    q.post(0,-.241,0,.024,.083,honey,bronze,14);
    q.post(0,-.263,0,.025,.035,cedar,wood,12,.048);
    for(let j=0;j<14;j++){
       const q0=q.sub(0,0,tau*j/14);
       const pts=[[0,-.228,.08],[0,-.049,.197],[0,.064,.192],[0,.216,.055]];
       for(let i=1;i<pts.length;i++)q0.line(pts[i-1],pts[i],.0036,honey,bronze,4)
    }
 },{x,y,z,near:153,exact:2,sheltered:true})
}
export function apartmentPaper(flat){library(flat);starChart(flat);windowDrop(flat)}
