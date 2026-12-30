// Lunch at the weather institute. The front and side doors share the
// same two tables; one of the seats always belongs to passers-by.
import {cloth,wood,porcelain,bronze} from './mesh.js';
import {ink,paper,oak,neighbour,passer,within} from './streetkit.js';
import {bench,desk} from './belongings.js';
import {cafeTable} from './furnish.js';
import {session} from './parade.js';
import {visitor} from './visiting.js';
import {carry,crossing,openUmbrella,pauseAt} from './street-acts.js';
import {benchMate} from './bench-mate.js';
import {reachArm} from './reach-arm.js';
import {putAway} from './life-clock.js';
import {displays,bouquet} from './orris.js';
const {PI,sin,cos}=Math;
const sea=0x2c5954;
const role=(name,act,group='',cover=false,rest=false)=>({area:'sapphire',name,act,group,cover,rest});

function telephone(p,root){
 const phone=carry(p,root,'Call from the north bank',q=>{
    q.box(0,0,0,.014,.138,.068,0x3c5257,49);
    q.box(.008,0,0,.004,.124,.063,0x796348,bronze);
    q.line([.011,.041,0],[.016,.041,0],.011,ink,49,8)
 });
 const head=root.getObjectByName(root.name+'_Head');
 const L=reachArm(root,root,1,root.name);
 const R=reachArm(root,root,-1,root.name);
 const v=phone.position.clone(),bend=[.453,-1,.883];
 return (t,c,o)=>{
    head.rotation.z=.113;
    head.rotation.x=.095+.061*sin(t*1.88);
    head.rotation.y=.113*cos(.796*t);
    head.updateWorldMatrix(true,false);
    root.worldToLocal(head.localToWorld(v.set(.101,.079,.029)));
    phone.position.copy(v);
    phone.rotation.set(.333,head.rotation.y,-.129);
    L(v.x+.029,v.y-.104,v.z+.114,-2.797,bend);
    const j=.5+.5*cos(t*1.394);
    R(-.173-.058*j,1.04+.153*j,.31+.113*j,-1.146)
 }
}
function oneMorePage(p,root,R,L,share=false){
 const leaf=carry(p,root,'Lunch break · river plan',q=>{
    for(let s of [-1,1]){
       q.box(.082*s,-.018,0,.161,.011,.207,0x8f4533,wood);
       q.box(.081*s,-.009,0,.157,.023,.201,paper,cloth)
    }
    q.box(0,-.019,0,.026,.028,.206,0x733624,wood);
    for(let j=0;j<8;j++){
       q.box(-.083,.004,.073-j*.016,j===7?.076:.112,.002,.005,0x625642,wood);
       const x=j*.019-.012;
       q.line([x,.006,.049-.001*j*j],[x+.019,.006,.049-.001*(j+1)**2],.004,sea,wood,4);
       q.box(x,.008,.018-.001*j*j,.011,.002,.019,0x98412d,cloth)
    }
    q.box(.066,.004,-.079,.115,.002,.008,oak,wood)
 });
 return (t,c,o,head,torso)=>{
    const aside=share?(.5+.5*sin(.677*t))**3:0;
    const h=.849+.021*cos(.958*t)+.052*aside,x=.021-.11*aside;
    leaf.rotation.set(-.431-.033*sin(.484*t),0,0);
    leaf.position.set(x,h,.411);
    L(x+.146,h-.039,.38,-1.276);R(x-.15,h-.04,.397,-1.423);
    head.rotation.x=.427+.094*cos(.885*t)-.36*aside;
    head.rotation.y=.126*sin(t*1.145)-.834*aside
 }
}
function lunch(p,root,R,L){
 const cup=carry(p,root,'Black coffee',q=>{
    q.post(0,-.067,0,.127,.035,paper,porcelain,13,.049);
    q.post(0,-.019,0,.062,.041,0x7e3f2c,cloth,13,.047);
    q.post(0,.055,0,.011,.05,ink,49,14);
    q.post(0,.065,0,.009,.045,ink,49,14,.043)
 });
 const cake=carry(p,root,'Fig tart',q=>{
    q.box(0,-.025,0,.136,.023,.159,paper,cloth);
    q.post(0,-.013,0,.041,.048,0xb56130,wood,10,.06);
    q.post(0,.026,0,.003,.053,0xe39e54,wood,10);
    for(let i=0;i<4;i++)q.post(.028*sin(i*1.58),.027,.028*cos(i*1.58),.008,.019,0x833442,wood,8)
 });
 return (t,c,o,head,torso)=>{
    const k=(.5+.5*sin(.648*t))**5;
    cup.position.set(-.163+.127*k,.844+.354*k,.371-.114*k);
    cup.rotation.x=-.493*k;
    cake.position.set(.162,.718+.019*sin(t),.312);
    const {x,y,z}=cup.position;
    R(x-.041,y-.02,z,-1.153-.712*k);
    L(.181,.671,.318,-1.323);
    head.rotation.set(.167-.316*k,.299*(1-k),-.013)
 }
}

const readingHours=c=>c.m>535&&c.m<1123;
function terrace(q){
 const p=q.p,places=[];
 // Shift the tables together. Leave room for the backs, the sloping
 // edge of the awning and the flower collection shelf by the doorway.
 for(let i=0;i<2;i++){
    const a=q.sub(i?17.895:15.612,i?1.741:1.714,PI/2);
    cafeTable(a,{c:i?sea:0xa15636,n:i+1,party(f,s){
       let chair=null;
       if(s>0){
          f.sit(0,0,'在小桌旁坐一会儿',0,-.31);chair=p.sitting.at(-1);
          if(i===0){
             desk(f.sub(-.182,.639,.223,.76),'cup',0xf8e7ca);
             // Ada brings the same open page from the bench when rain
             // is due. No one takes the chair out from under the player.
             const reader=benchMate(p,role('Ada','等雨停，读完这一页','',true),f.F,{
                visible:c=>readingHours(c)&&putAway(c)&&p.taken!==chair,
                person:'elder',jacket:0x654235,activity:oneMorePage,lit:.165
             });
             chair.available=()=>!reader.root.visible;
             return
          }
       }
       const id=i?Number(s===1)+1:0;
       const {root}=session(p,visitor(p,[7,0,9][id],['thinking','listening','speaking'][id]),f.F,{
          y:q.Y-.018,light:.17,cut:50,offset:2.537+id*3.276,
          life:role(['Yasmin','Jordi','Nora'][id],id===0?'看当天的报纸':'喝咖啡，分一块梨挞',i?'一人一半的梨挞':'',true,true),
          present:c=>(!chair||p.taken!==chair)&&c.m>421&&c.m<1327&&(id!==2||within(c.m,[11,14.75])||putAway(c)||within(c.m,[18.5,20.75]))
       });
       if(chair)chair.available=()=>!root.visible;
       places.push(root)
    }});
    if(!i)desk(a.sub(.013,-.157,.107,.758),'news')
 }
 return places
}
export function midday(q,office,florist,late){
 const p=q.p;
 const display=displays(q,florist),places=terrace(q);
 const hour=c=>within(c.m,florist)&&!display.buckets.inside;
 pauseAt(p,role('Mina','包好一束花','窗边的晚香',true),q.sub(6.51,1.375,-1.309).F,{
    visible:hour,jacket:0x2c6252,person:'elder',offset:1.342,lit:.212,carryItem:bouquet
 });
 pauseAt(p,role('Gabe','等花束','窗边的晚香',true),q.sub(5.486,1.516,1.808).F,{
    visible:c=>hour(c)&&within(c.m,[9.25,18.267]),jacket:0x824632,offset:3.487,lit:.162,look:t=>.286*cos(.917*t)
 });
 const chats=c=>within(c.m,[9.596,18.2])&&!putAway(c);
 pauseAt(p,role('Clay','在树下通话'),q.sub(15.203,4.964,-.527).F,{
    visible:chats,person:'neighbour',jacket:0x3c4e71,offset:5.098,carryItem:telephone
 });
 // The long side of the paths remains clear, even when the seats fill.
 // Rotate with the bend in the cycle path. Leave the painted edge clear.
 const A=q.sub(19.624,5.19,PI+.602),B=q.sub(-10.914,5.62,PI);
 bench(A,{length:1.796,sit:false,c:0x875838});
 bench(B,{occupied:true,sit:'在花店对面的树荫下坐一会儿'});
 benchMate(p,role('Ada','午间读报'),B.sub(-.422,.045).F,{
    visible:c=>readingHours(c)&&!putAway(c),person:'elder',jacket:0x654235,activity:oneMorePage
 });
 A.sit(.463,.058,'在长椅上看咖啡窗',0,-.094);
 const chair=p.sitting.at(-1);
 const breakTime=c=>!putAway(c)&&(within(c.m,[8.25,14.532])||within(c.m,[17.984,20.322]));
 benchMate(p,role('Arlo','吃无花果挞','一张河湾图'),A.sub(-.421,.044,.138).F,{
    visible:breakTime,person:'neighbour',jacket:0x2c6064,activity:lunch,offset:1.985,lit:.202
 });
 const mate=benchMate(p,role('Mira','商量沿河散步的路线','一张河湾图'),A.sub(.461,.051,-.146).F,{
    visible:c=>breakTime(c)&&(c.m>=613&&c.m<852||within(c.m,[18.5,20.25]))&&chair!==p.taken,
    person:'reader',jacket:0x83536d,activity:(...arms)=>oneMorePage(...arms,true),offset:3.281,lit:.226
 });
 chair.available=()=>!mate.root.visible;
 const locals=[
    [-6.83,.986,2.853,'reader',[7,18.25],true],[-7.671,1.319,2.346,'elder',[9,17.25],true],
    [-2.727,-4.211,.092,'reader',office,true],[1.683,-2.312,-.977,'neighbour',office,true],
    [10.897,-1.768,2.483,'neighbour',late,true],[10.262,1.21,2.239,'elder',late,true]
 ];
 for(let [i,[x,z,a,person,hours,shelter]]of locals.entries())
    neighbour(q,x,z,a,person,{hours,shelter,focus:.264,offset:i*1.571,range:13});
 passer(q,-17.188,17.61,3.481,'neighbour',11.583);
 p.neighbours.at(-1).present=c=>within(c.m,[7,22])&&!putAway(c);
 // A straight line parallel to the window used to cut across the red
 // cycleway. Follow the far pavement under the elms to the crossing,
 // with a different walker carrying an umbrella during the shower.
 const route=p.boulevard.drive,a=1017.66,b=1025.1,v=-6.419,y=q.Y-.006;
 p.neighbours.push({person:'reader',route,a,b,v,y,width:.083,pace:.892,wait:4.13,offset:5.72,range:14,
    present:c=>within(c.m,[7.083,23.63])&&!putAway(c)});
 crossing(p,role('Jia','打伞去上晚班','',true),[a,(a+b)/2,b].map(s=>route.at(s).at(0,v)),{
    visible:c=>putAway(c)&&within(c.m,[6.5,22.5]),h:y,pace:.977,offset:4.37,wait:4.33,turn:.079,
    person:'elder',carryItem:(p,r)=>openUmbrella(p,r,-1,0xd08538),jacket:0x46533a
 });
 p.linnLunch={F:q.F,display,places,chair}
}
