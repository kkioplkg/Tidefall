// From the Willow reading lamps to the Sonnet display. The furniture is
// registered by the rooms themselves: no second copy of the seating plan.
import {frame,wood,cloth,bronze} from './mesh.js';
import {road,iris} from './layout.js';
import {B} from '../highline/garden/book-plan.js';
import {X,Z} from '../highline/garden/floor.js';
import {building,part,ink,brass,paper} from './streetkit.js';
import {chair} from './furnish.js';
import {putAway,member} from './life-clock.js';
import {visitor} from './visiting.js';
import {session} from './parade.js';
import {carry,pauseAt} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {ease} from './weather.js';
import {atThePress} from './willow-prints.js';
import {sillCat} from './willow-cat.js';
import {underPorch} from './willow-porch.js';

const {PI,sin,cos}=Math;
const claret=0x923833,pine=0x236255,navy=0x26495e;

function atlas(p,root,tone,desk){
 const book=carry(p,root,'River atlas',q=>{
    q.trim(0,-.009,0,.356,.021,.258,tone,cloth);
    q.trim(0,-.014,.024,.028,.029,.259,tone,cloth);
    for(let s of [-1,1]){
       q.trim(s*.086,.009,0,.166,.018,.243,paper,wood);
       for(let j=0;j<6;j++)q.bit(s*.087,.02,-.072+j*.018,.11+.017*sin(j*5),.003,.004,ink);
       q.bit(s*.087,.019,.066,.127,.005,.052,s>0?navy:pine,cloth);
       q.bit(s*.087,.024,.059,.08,.002,.009,paper,cloth)
    }
    q.bit(.013,.022,-.106,.013,.004,.114,claret,cloth)
 });
 const leaf=carry(p,book,'Turning leaf',q=>{
    q.trim(.084,0,0,.166,.002,.239,0xf8e9c5,cloth);
    for(let j=0;j<6;j++)q.bit(.086,.002,-.072+.019*j,.112,.002,.004,ink,cloth)
 });
 leaf.position.y=.023;
 const head=root.getObjectByName(desk?'Head':root.name+'_Head');
 const left=reachArm(root,root,1,root.name),right=reachArm(root,root,-1,root.name);
 return t=>{
    const glance=ease(.689,.944,sin(.55*t)),wave=.028*sin(.811*t);
    const y=(desk?.951:1.183)+.059*glance+.011*cos(1.731*t);
    const z=(desk?.446:.381)-.023*glance;
    const f=(t%9+9)%9,flip=ease(6.84,8.266,f);
    const lift=sin(PI*flip);
    book.position.set(wave,y,z);
    book.rotation.x=-.489-.124*glance;
    leaf.rotation.z=PI*flip;
    head.rotation.x=.337-.296*glance;head.rotation.y=wave*4+.194*glance;
    root.updateWorldMatrix(true,true);
    left(wave+.166*cos(flip*PI)+.331*ease(8.266,8.961,f),y+.022+.149*lift,z-.006-.056*lift,-1.416);
    right(wave-.16,y+.021,z+.004,-1.556)
 }
}
function reader(p,id,tone){
 return T=>{
    const a=visitor(p,id)(T);
    // The loan copy replaces the cup, not the windowsill's own books.
    for(let n of ['Nilo_Cup','Nilo_Saucer'])a.root.getObjectByName(n)?.removeFromParent();
    const update=atlas(p,a.root,tone,true);
    return {root:a.root,tick:t=>{a.tick(t);update(t)}}
 }
}
function place(p,area,group,spot,name,act,id,open,style='',colour=pine){
 const {F,Y,seat}=spot;
 const life={name,area,act,rest:true,group,cover:true};
 const factory=style==='book'?reader(p,id,colour):visitor(p,id,style);
 const present=c=>open(c)&&(!seat||p.taken!==seat);
 const person=session(p,factory,F,{life,y:Y+.007,offset:2.092+id*2.813,
    light:area==='foglight'?.222:.166,cut:area==='willow'?42:23,present});
 spot.guest=person.root;
 if(seat)seat.available=()=>!person.root.visible;
 return person
}
function lamps(p){
 const [first,,third,last]=p.bookshop.lamps;
 const here=(...args)=>place(p,'foglight','reading desk',...args);
 // The second green lamp always has a free chair, even on a wet evening.
 here(first,'Nellie','翻着一本河道图册',5,c=>c.m>=588&&c.m<1233,'book',claret);
 here(third,'Jia','借了《河上来信》',0,c=>c.m>=1017&&c.m<1221||putAway(c)&&c.m>504&&c.m<1131,'book');
 here(last,'Hugo','等雨时喝杯茶',9,c=>putAway(c)&&c.m>=462&&c.m<1263,'thinking')
}
function afternoon(p){
 const t=p.inn.tea;
 const sit=(i,k,...args)=>place(p,'aurora','Aurora '+(i+1),t[i][k],...args);
 const wet=c=>c.m>=481&&c.m<1231&&putAway(c);
 // The original guest at table two keeps his tea. Someone has come to
 // join him. The third table, its letter, lamp and pulled chair stay free.
 member(p,t[1][0].guest,{name:'Leon',area:'aurora',act:'等来同船的朋友',rest:true,cover:true,group:'Aurora 2'});
 sit(1,1,'Elin','说起上一班渡船',4,c=>c.m>=714&&c.m<1218||wet(c),'speaking');
 sit(0,0,'Ben','在窗边翻看地图',3,c=>c.m>=614&&c.m<1091,'book',navy);
 sit(0,1,'Eli','等朋友挑一条路',8,c=>c.m>=811&&c.m<1072||wet(c),'listening');
 sit(3,0,'Joy','听人讲旅途中的见闻',1,c=>c.m>=821&&c.m<1198||wet(c),'listening');
 sit(3,1,'Ari','和旧友叙一会儿',2,c=>c.m>=878&&c.m<1094||wet(c),'speaking');
 sit(5,0,'Suzanne','喝完茶等天放晴',7,wet,'thinking')
}
function bookseller(p){
 // Share the original arcade's imported shop frame, including its offset
 // from the highline model. Leave the central pop-up album accessible.
 const set=building(p,frame(B.x+iris.x-X,B.z+iris.z-Z,B.a),'Sonnet','old',road+.024);
 const shop=part(set);
 const a=shop.sub(-1.974,-1.477,2.493);
 chair(a,pine,true);
 for(let s of [-1,1]){
    a.trim(.205*s,.641,.006,.036,.041,.419,0x663920,wood);
    a.post(.205*s,.431,.179,.218,.015,brass,bronze);
    a.post(.205*s,.649,.173,.018,.018,brass,bronze)
 }
 a.sit(0,0,'坐在十四行诗的橱窗旁',.031,-.032,1.278);
 p.sitting.at(-1).zone='arcade';
 pauseAt(p,{name:'Ione',area:'sonnet',act:'核对新到旧书的页码',cover:true},
    shop.sub(2.117,-5.214,1.153).F,{
       person:'reader',jacket:0x426364,h:shop.Y+.006,range:17,limit:24,lit:.166,
       visible:c=>c.m>=511&&c.m<1221,offset:3.776,
       carryItem:(p,root)=>atlas(p,root,claret,false)
    });
 set.finish(58)
}
export function makeWillowLife(p){
 lamps(p);sillCat(p);underPorch(p,place);atThePress(p,place);afternoon(p);bookseller(p)
}
