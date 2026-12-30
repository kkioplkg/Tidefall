// Three notes and a brass key, still here when you bring the book home.
import {wood,bronze,porcelain,cloth} from './mesh.js';
import {brassRing,pine,coral,cedar,parchment,honey,umber,milk,slate} from './house-kit.js';
import {ease} from './weather.js';
const {sin,cos,PI,hypot}=Math;
const blue=0x194263,deep=0x102d40;
const letters=[
 '“窗台上那棵柠檬，花是夜里开的。开的时候千万别关窗。”',
 '“借书不用报名字。指一指楼上，他们就知道是哪一家了。”',
 '“我从前下晚班，走到桥中间，总要回头数第四扇窗。现在轮到你给它留灯了。”'
];
function note(q,w,h,tint,stamp,n){
 q.trim(0,0,0,w,h,.009,tint,cloth);
 q.trim(.025,h*.289,.006,w*.33,.012,.006,stamp,cloth);
 for(let k=0;k<n;k++){
    const y=h*.123-k*.025,v=w*(.696+.123*sin(k*1.64+n*3));
    for(let i=0;i<3;i++)q.bit(-w*.389+v*(i+.468)/3,y+.002*sin(i+7*k),.005,v*.296,.004,.003,slate,cloth)
 }
 q.line([0,h*.4,.003],[.004,h*.4,.021],.012,coral,porcelain,7,.009);
 q.trim(-.04,-h*.337,.006,w*.217,.006,.005,stamp,cloth)
}
function board({kit,offer}){
 kit.model('Three notes',q=>{
    q.trim(0,0,0,1.041,.765,.049,umber,wood);
    q.trim(0,0,.028,.996,.717,.024,honey,bronze);
    q.trim(0,0,.044,.978,.69,.018,0xbb8259,wood);
    note(q.sub(-.207,.063,-.029,.117),.326,.303,milk,coral,5);
    note(q.sub(.188,.063,.031,.136),.305,.23,0xb1cec6,pine,4);
    note(q.sub(-.024,.075,-.025,-.126),.332,.23,parchment,blue,3);
    // Pinheads, a numbered tag and a spare mailbox key.
    for(let dx of [-.462,.462])for(let dy of [-.314,.314])
       q.line([dx,dy,.05],[dx,dy,.058],.008,umber,bronze,7);
    const k=q.sub(.325,.061,0,-.084);
    brassRing(k,0,.051,.009,.033,.006);
    k.line([0,.079,-.02],[0,.083,.029],.009,umber,bronze);
    k.trim(0,-.04,.012,.015,.131,.013,honey,bronze);
    k.trim(.016,-.102,.011,.035,.014,.015,honey,bronze);
    k.trim(.015,-.078,.012,.03,.011,.015,honey,bronze);
    k.trim(-.058,-.051,.009,.064,.098,.012,0x295853,cloth);
    k.type(-.058,-.066,.02,'27',.029,.055,{color:parchment});
    // The letters below the board, left in the order they arrived.
    const a=q.sub(-.11,.191,.113,-.603);
    for(let i=0;i<4;i++){
       const f=a.sub(.023*cos(65*i),0,i*.135-.172,i*.008);
       f.trim(0,.007,0,.283,.012,.193,i%2?0xf6ead0:0xe7c7a7,cloth);
       f.bit(.089,.016,.047,.05,.004,.059,coral,cloth);
       for(let j=0;j<3;j++)f.bit(-.026,.016,-.053+.022*j,.121,.003,.006,slate,cloth)
    }
 },{x:3.363,y:1.527,z:9.801,angle:PI/2,exact:5,lit:.42,near:17});
 offer('three-notes',3.401,1.543,9.773,k=>k.news27?'翻下一张便条':'读前住户留下的便条',(k,say)=>{
    const i=(k.news27||0)%3;k.news27=i+1;say(letters[i],5810)
 },1.835,(_,x,z)=>x>3.43&&z>8.293);
}
function doorway({kit,p,home}){
 const leaves=[];
 kit.model('Linn architrave',q=>{
    q.trim(0,2.448,0,1.498,.181,.071,deep,wood);
    q.trim(0,2.449,.04,1.486,.114,.021,pine,wood);
    q.trim(0,2.413,.068,1.469,.01,.008,honey,bronze);
    for(let i=-6;i<=6;i++)q.line([.099*i,2.444,.053],[.099*i+.022,2.474,.053],.004,honey,bronze,5);
    q.trim(0,2.876,.234,.513,.16,.017,deep,wood);
    q.type(0,2.84,.248,'LINN',.077,.329,{metal:true,color:parchment})
 },{x:4.78,z:10.628,angle:PI,exact:5,near:23});
 for(let side of [-1,1]){
    const leaf=kit.model(side>0?'Linn door · right':'Linn door · left',q=>{
       q.trim(0,1.183,0,.753,2.349,.064,blue,wood);
       for(let s of [-1,1]){
          const a=q.sub(0,0,s>0?0:PI);
          a.trim(0,.152,.037,.674,.176,.015,honey,bronze);
          for(let [h,k] of [[.584,.614],[1.695,1.128]]){
             a.trim(0,h,.038,.553,k,.024,deep,wood);
             a.trim(0,h,.052,.514,k-.043,.016,0x2a5772,wood);
             a.trim(0,h,.067,.482,k-.078,.02,blue,wood)
          }
          if(side>0){
             a.trim(0,.985,.044,.318,.099,.017,deep,wood);
             a.trim(0,.981,.056,.292,.076,.012,honey,bronze);
             a.trim(0,.989,.066,.237,.027,.011,umber,wood)
          }
          a.trim(-side*s*.313,1.124,.047,.066,.319,.017,honey,bronze);
          a.trim(-side*s*.313,1.122,.058,.034,.218,.009,deep,bronze);
          if(side===1){
             a.trim(.008,1.796,.081,.302,.19,.023,deep,wood);
             a.type(.008,1.749,.095,'27',.106,.211,{color:0xffcf85,metal:true})
          }
       }
    },{x:4.773+side*.378,z:10.635,exact:5,lit:.36,near:23});
    leaves.push(leaf)
 }
 p.ticks.push(()=>{
    if(!home.root.visible)return;
    const x=p.camera.position.x-home.root.position.x,z=p.camera.position.z-home.root.position.z;
    const d=hypot(x-4.773,z-10.635);
    const travel=.804*ease(2.1,.918,d);
    for(let i=0;i<leaves.length;i++)leaves[i].position.x=4.773+(i?1:-1)*(.378+travel)
 });
 p.flatDoors=leaves
}
function scarf({kit}){
 // A woollen scarf draped over the open end of the coat stand.
 kit.model('Borrowed scarf',q=>{
    q.line([0,.111,-.113],[0,.111,.082],.021,honey,bronze);
    q.trim(0,.095,.083,.137,.078,.042,coral,cloth);
    for(let half of [-1,1]){
       const f=q.sub(half*.026,.084+half*.018,half*.048);
       const m=half<0?.467:.659;
       f.trim(0,.09-.5*m,.017,.126,m,.019,coral,cloth);
       for(let j=0;j<3;j++)f.trim(0,.122-m+.026*j,.028,.127,.011,.004,parchment,cloth);
       for(let j=-4;j<5;j++)f.trim(j*.013,.071-m,.017,.007,.059+.014*cos(j*2.3),.008,honey,cloth);
    }
 },{x:5.898,y:1.445,z:9.674,angle:-PI/2,lit:.386,exact:5,near:14})
}
export function entrance27(flat){board(flat);doorway(flat);scarf(flat)}
