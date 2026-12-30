// The cloth cover, the leaf and the red ribbon also appear in number 27.
// This copy belongs to the lending table only while it is available.
import {cloth,wood,bronze} from './mesh.js';
import {carry} from './street-acts.js';
import {ink,brass,paper} from './streetkit.js';
import {word} from '../highline/garden/sign.js';

export const loanHours=[10,22];
const pine=0x1b4243,coral=0xa2482c,milk=0xffebc9,honey=0xf1c880;
const faceUp={p:(x,y,h)=>[x,h,-y]};
const letters=(q,t,h,y,H,width,color,space=7)=>word(q.detail,faceUp,0,y,h,t,H,
 {depth:0,maxWidth:width,face:color,mat:cloth,space});
function book(q){
 for(const s of [-1,1])q.trim(0,.034+s*.031,0,.226,.008,.322,pine,cloth);
 q.trim(.004,.034,0,.207,.054,.311,paper,cloth);
 q.trim(-.11,.034,0,.012,.069,.322,pine,cloth);
 for(let z of [-.13,.13])q.trim(0,.07,z,.198,.002,.003,honey,bronze);
 for(let x of [-.099,.099])q.trim(x,.07,0,.003,.002,.261,honey,bronze);
 q.trim(0,.071,-.035,.181,.003,.108,milk,cloth);
 letters(q,'LINN',.073,.036,.041,.14,ink,10);
 letters(q,'LETTERS',.073,.004,.018,.14,ink,22);
 q.trim(.058,.036,.171,.021,.003,.051,coral,cloth);
 q.line([-.049,.072,.047],[.056,.072,.104],.002,honey,bronze,5);
 for(let i=0;i<6;i++){
    const x=-.046+i*.013,z=.049+i*.007;
    q.line([x,.073,z],[x+.029,.073,z+(i%2?.028:-.017)],.006,i%2?honey:0xaca958,cloth,6,.0008)
 }
}

function card(q,closed){
 q.trim(0,.008,0,.275,.014,.182,0x835237,wood);
 q.trim(0,.017,0,.261,.005,.17,milk,cloth);
 q.trim(0,.02,.01,.193,.002,.003,brass,bronze);
 letters(q,closed?'LOANS':'ON LOAN',.021,.023,.033,.202,ink,17);
 letters(q,closed?'10:00 - 22:00':'LINN  /  17',.021,-.053,.023,.213,coral,6);
 for(const s of [-1,1])q.post(s*.117,.02,-.069,.003,.005,brass,bronze,7)
}
export function lendingTable(q,add){
 const {p}=q;
 const base=q.sub(.827,-5.716,.063,.647);
 const item=(name,make)=>{
    const o=carry(p,p.scene,'Foglight · '+name,make);
    o.position.set(...base.pt(0,0,0));o.rotation.y=base.F.a;
    return o
 };
 const copy=item('Letters on the Linn',book);
 const empty=item('out on loan',a=>card(a,false));
 const hours=item('lending hours',a=>card(a,true));
 const open=m=>m>=60*loanHours[0]&&m<60*loanHours[1];
 const now=()=>open(p.clock.t%1440);
 p.bookshop.loan={copy,empty,hours};
 p.ticks.push(c=>{
    const close=p.camera.position.distanceToSquared(copy.position)<54*54;
    const available=open(c.m);
    copy.visible=close&&available&&!p.kept?.borrowed;
    empty.visible=close&&!!p.kept?.borrowed;
    hours.visible=close&&!p.kept?.borrowed&&!available
 });
 add(.478,-5.036,k=>k.borrowed?'读一读书签上的留言':now()?'借一本《河上来信》':'看看借阅时间',(k,say)=>{
    if(k.borrowed){say('有人把压平的柳叶夹在第十七页。叶柄刚好指向旧港桥。',5020);return}
    if(!now()){say('每天早十点到晚十点借书。你可以先在窗边坐坐，门外的绿箱子随时收还书。',5610);return}
    k.borrowed=true;say('《河上来信》夹着一张手写的书签。看完可以放在门口的还书箱里。',5530)
 },1.45)
}

// A small brass sign fixed to the lid, behind the return chute.
export function returnHours(q){
 const plate=q.sub(-.037,.112);
 const shutter=[22,10];
 for(const s of [-1,1]){
    plate.trim(.177*s,1.344,.036,.011,.016,.09,brass,bronze);
    plate.trim(.177*s,1.284,-.007,.011,.13,.012,brass,bronze)
 }
 plate.trim(0,1.344,.09,.445,.023,.052,pine,wood);
 plate.bulb(0,1.33,.09,.41,.009,.036,shutter,0xffdfae,plate.detail,.62);
 plate.light(0,1.315,.18,17.7,.928,0xffe3b9,shutter,true);
 for(const s of [-1,1]){
    plate.post(.176*s,1.052,0,.105,.008,brass,bronze,7);
    plate.trim(.176*s,1.056,0,.077,.009,.104,brass,bronze)
 }
 plate.trim(0,1.179,0,.477,.179,.024,brass,bronze);
 plate.trim(0,1.179,.013,.46,.162,.004,pine,wood);
 plate.type(0,1.199,.017,'LOANS',.047,.297,{depth:0,color:honey,space:15});
 plate.type(0,1.127,.017,'10:00 - 22:00',.041,.411,{depth:0,color:milk,space:7})
}

// All leaves share one binding, kept in the counter's rotated frame.
// The thin sheet curls over the spine. No page textures or HTML overlay.
export function loanRegister(page,add){
 const {p}=page;
 const make=(name,build)=>{
    const o=carry(p,p.scene,'Foglight · '+name,build);
    o.position.set(...page.pt(0,.035,0));o.rotation.y=page.F.a;
    return o
 };
 page.bit(0,.001,0,.628,.01,.414,0x5e3729,cloth);
 for(const sign of [-1,1]){
    page.bit(sign*.151,.018,0,.297,.031,.392,paper,cloth);
    page.bit(sign*.294,.01,0,.004,.011,.385,honey,bronze);
    for(let i=0;i<3;i++)page.bit(sign*.153,.013+.006*i,.196,.286,.001,.002,0xbb9469,cloth)
 }
 page.bit(.17,.015,.224,.014,.002,.099,coral,cloth);
 const pen=page.sub(.384,.047,-.102);
 pen.line([0,0,-.122],[0,0,.113],.012,pine,cloth,10);
 pen.line([0,0,.104],[0,0,.138],.012,honey,bronze,8,.001);
 for(const z of [-.096,-.076,.098])pen.line([0,0,z],[0,0,z+.006],.013,brass,bronze,9);
 pen.line([.008,.01,-.108],[.008,.01,-.052],.003,honey,bronze,7);
 function leaf(q,side,n){
    const u=q.sub(side*.151,0);
    u.bit(0,.001,0,.298,.002,.392,milk,cloth);
    const letter=(text,x,y,size,w,tint)=>word(q.detail,faceUp,side*.151+x,y,.0033,text,size,
       {depth:0,maxWidth:w,face:tint,mat:cloth,space:6});
    letter(side<0?'FOGLIGHT':'OLD QUAY',-.04,.139,.023,.162,pine);
    letter('0'+(n*2+(side>0?2:1)),.091,.14,.019,.055,coral);
    u.bit(0,.0024,-.118,.247,.0008,.002,coral,cloth);
    u.bit(-.064,.0024,.023,.0017,.0008,.261,coral,cloth);
    for(let j=0;j<7;j++){
       const z=-.074+j*.035;
       u.bit(0,.0024,z+.013,.246,.0008,.001,0xa1896c,cloth);
       if((n+2*j+side)%11===0)continue;
       for(let i=0;i<8;i++){
          const span=i<2?.009:.012;
          const b=j*82+n*581+i*6.09+side;
          const len=span*(1.144+.446*Math.sin(b+.57*i));
          const x=i<2?-.11+i*.019:-.047+.022*(i-2);
          u.line([x,.0033,z],[x+len,.0033,z-.004*Math.sin(5.62*b)],
             .00125,i<2?coral:ink,cloth,4,.00075)
       }
    }
    const stamp=u.sub(.093,.053+.038*((n+side+1)%3),-.122*n+.186,.0037);
    for(let i=0;i<15;i++){
       const point=j=>[.026*Math.cos(j*Math.PI*2/15),0,.026*Math.sin(j*Math.PI*2/15)];
       stamp.line(point(i),point(i+1),.0017,coral,cloth,4)
    }
    stamp.line([-.012,0,.003],[.002,0,.012],.002,coral,cloth,4);
    stamp.line([.002,0,.012],[.012,0,-.011],.002,coral,cloth,4)
 }
 const spread=[0,1,2,3].map(n=>make('register '+n,q=>{
    if(n){leaf(q,-1,n-1);leaf(q,1,n-1);return}
    // The open register is resting at its flyleaf before the first turn.
    q.bit(-.151,.001,0,.298,.002,.392,0x20544d,cloth);
    q.bit(.151,.001,0,.298,.002,.392,milk,cloth);
    const gilt=(text,y,h,w,color=honey)=>word(q.detail,faceUp,-.151,y,.003,text,h,
       {depth:0,maxWidth:w,face:color,space:11,mat:cloth});
    for(const s of [-1,1]){
       q.bit(-.151+s*.126,.0026,0,.002,.0007,.342,honey,cloth);
       q.bit(-.151,.0026,s*.17,.252,.0007,.002,honey,cloth)
    }
    gilt('FOGLIGHT',.053,.036,.221);gilt('OLD QUAY',-.119,.021,.184);
    const at=(i,d)=>[-.151+.043*Math.sin(i*2*Math.PI/32),.003,d+.043*Math.cos(i*2*Math.PI/32)];
    for(let j=0;j<32;j++)q.line(at(j,-.022),at(j+1,-.022),.0016,honey,cloth,5);
    gilt('27',-.039,.033,.053,milk);
    word(q.detail,faceUp,.151,.059,.003,'LOANS',.029,{depth:0,maxWidth:.184,face:ink,mat:cloth,space:9});
    for(let j=0;j<6;j++)q.bit(.151,.0026,-.019+j*.024,.204,.001,.0015,0xb59574,cloth);
    q.bit(.151,.0025,.134,.062,.001,.024,coral,cloth)
 }));
 const turn=make('turning page',q=>{
    for(let i=0;i<12;i++)for(let j=0;j<4;j++){
       const a=(u,v)=>[u*.0247,0,v*.097-.194];
       q.detail.polygon([a(i,j),a(i,j+1),a(i+1,j+1),a(i+1,j)],0xfaeacb,cloth)
    }
    // Ink on both faces, in the same local coordinates as the paper.
    for(const s of [-1,1])for(let j=0;j<8;j++){
       const z=-.113+j*.035;
       for(let i=0;i<6;i++){
          const x=.026+.04*i;
          q.line([x,s*.0016,z],[x+.022+.012*Math.sin(i*41+j),s*.0016,z+.004*Math.sin(67*i+j)],.0012,i?ink:coral,cloth,4)
       }
    }
 });
 const attr=turn.geometry.attributes.position,flat=attr.array.slice();
 turn.frustumCulled=false;
 let start=-10,last=0;
 const notes=['最早一页，住址一栏只填了「桥下第二个花箱」。','借阅人写着「我还没分到门牌，等灯亮起来就能找到我」。','下一页多了一行铅笔字。「书收到了，花也开了。」'];
 add(-1.573,-3.323,'翻一页借书登记簿',(k,say)=>{
    const j=(k.bookPage||0)%notes.length;
    k.bookPage=j+1;start=last;say(notes[j],5630)
 },1.173);
 p.bookshop.register={spread,turn,rest:()=>{start=-10}};
 p.ticks.push((c,t)=>{
    last=t;
    const near=p.camera.position.distanceToSquared(turn.position)<144;
    const n=p.kept?.bookPage||0;
    for(let i=0;i<spread.length;i++)spread[i].visible=near&&i===n;
    const v=(t-start)/.62;
    turn.visible=near&&v>=0&&v<1;
    if(!turn.visible)return;
    const f=v*v*(3-2*v);
    for(let i=0;i<attr.count;i++){
       const x=flat[3*i],y=flat[3*i+1],z=flat[3*i+2];
       const a=Math.PI*f+Math.sin(Math.PI*f)*(.37-.9*x+z*.544);
       const c=Math.cos(a),s=Math.sin(a);
       attr.setXYZ(i,x*c-y*s,.006+x*s+y*c,z)
    }
    attr.needsUpdate=true;turn.geometry.computeVertexNormals()
 })
}
