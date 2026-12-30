// The north window. A shared desk and three changes of readers through
// the day. Seats are reserved by the same clock as the occupants.
import {frame,bronze,wood,cloth,porcelain} from './mesh.js';
import {meridian as M} from './layout.js';
import {building,part,ink,brass,paper} from './streetkit.js';
import {word} from '../highline/garden/sign.js';
import {chair} from './furnish.js';
import {contacts} from './room-details.js';
import {desk,lamp,pot} from './belongings.js';
import {session} from './parade.js';
import {visitor} from './visiting.js';
import {carry} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {ease} from './weather.js';

const {PI,cos,sin,abs}=Math;
const floor=M.lounge+.045,top=.751,oak=0x875535,walnut=0x523327,teal=0x235153,cream=0xf3dfbd;
const awake=(m,from,to)=>m>=from&&m<to;
const shifts=[
 ['Noor',7,'看潮报',m=>awake(m,446,1300)],
 ['Idra',4,'从还亮着的办公室上楼喝一杯茶',m=>awake(m,694,827)||awake(m,1094,1414)],
 ['Ivo',2,'等水彩干透',m=>awake(m,450,1313)],
 ['Sola',6,'记小卫星的过境时刻',m=>m>=1051||m<450],
 ['Sethi',8,'等早班船',m=>m>=1300||m<446],
 ['Jo',0,'给家人写信',m=>m>=1414||m<694||awake(m,827,1094)]
];
const places=[
 [-2.55,-1,0],[-.85,-1,1],[.85,-1,5],[2.55,-1,3],
 [-2.55,1,4],[-.85,1],[.85,1,2],[2.55,1]
];
function solid(q,w,d){
 q.p.upperProps.push({x:q.F.x,z:q.F.z,w,d,a:q.F.a,level:M.lounge})
}
function workingSurface(q){
 const {trim:B}=q;
 B(0,top-.063,0,6.999,.085,.905,walnut,wood);
 B(0,top-.022,0,7.024,.044,.967,oak,wood);
 for(let s of [-1,1]){
    B(0,top-.039,s*.482,7.021,.011,.012,brass,bronze);
    B(0,top-.124,s*.345,6.716,.081,.057,teal,49);
    B(0,top+.001,s*.423,6.922,.002,.006,brass,bronze)
 }
 for(let x of [-3.361,-1.701,1.701,3.361]){
    B(x,.346,0,.087,.63,.446,walnut,wood);
    for(let s of [-1,1])B(x,.345,s*.231,.087,.603,.017,brass,bronze);
    B(x,.041,0,.143,.082,.82,teal,49);
    B(x,.662,0,.182,.063,.831,teal,49)
 }
 for(let x of [-1.691,1.692]){
    lamp(q,x,top,0,[16.5,6.5],0x437063,.532);
    q.bit(x,top+.001,0,.311,.004,.354,walnut,wood)
 }
 B(0,top-.114,0,6.709,.113,.057,walnut,wood);
 solid(q,7.03,.977);
 // Each little occupation extends past the hand rail but not into the cup.
 const prop=(x,z,angle=0,H=0)=>q.sub(x,z,angle,top+H);
 desk(prop(-2.336,-.194,-.115),'news');
 desk(prop(-2.198,-.255,-.392,.019),'glasses');
 desk(prop(-.469,-.246,.074),'book',teal);
 desk(prop(-.48,-.241,-.092,.051),'book',0xb4523d);
 const plan=prop(-.792,-.205,.014);
 plan.bit(0,.005,0,.254,.01,.18,0x335569,cloth);
 for(let n=0;n<6;n++)plan.bit(.023,.011,-.064+n*.022,.123+(n%3)*.02,.002,.005,paper,wood);
 plan.bit(-.089,.012,0,.017,.003,.152,brass,bronze);
 const card=prop(-.236,-.159,.121);
 card.bit(0,.006,0,.132,.012,.084,paper,cloth);
 card.bit(0,.013,-.027,.119,.002,.011,teal);
 card.bit(.034,.013,.012,.023,.002,.032,brass,bronze);
 word(card.tiny,{p:(x,y,z)=>card.pt(x,z,-y)},-.024,-.024,.016,'14',.03,
    {maxWidth:.052,face:ink,depth:0,mat:wood});
 const mail=prop(1.121,-.231,-.063);
 mail.bit(0,.004,0,.204,.008,.138,paper,wood);
 for(let i of [-1,1])mail.line([.101*i,.01,.062],[0,.01,-.017],.0016,oak,wood);
 mail.post(0,.011,-.017,.004,.014,0xb94c33,wood);
 desk(prop(2.872,-.218,-.234),'book',0x28435a);
 desk(prop(2.483,-.107,.092),'glasses');
 desk(prop(-2.892,.186,.186),'gloves');
 desk(prop(-2.482,.104,-.06),'book',0xb4663f);
 desk(prop(-1.263,.216,-.283),'book',0x945021);
 desk(prop(.076,-.017,-.391),'flowers');
 const leaf=prop(.528,.246,.109);
 leaf.bit(0,.012,0,.358,.024,.278,walnut,wood);
 leaf.bit(0,.026,0,.334,.006,.258,paper,wood);
 leaf.bit(0,.03,0,.267,.003,.216,0x779a9e,cloth);
 leaf.bit(0,.034,-.056,.266,.003,.098,0x759160,cloth);
 leaf.bit(-.061,.038,-.02,.065,.002,.154,0x29566a,cloth,.289);
 leaf.line([-.177,.041,.073],[-.106,.041,-.147],.005,0xaa3f2c,wood);
 for(let i=0;i<5;i++)leaf.post(.022+i*.027,.037,.09,.004,.011,[0x724037,0xddae44,teal,0x698a59,0xc44332][i],porcelain);
 desk(prop(2.074,.163,.111),'pot',0xb26744);
 desk(prop(2.951,.241,-.216),'cup')
}

// Let the gaze settle on each visitor's own piece of work. The inherited
// cup animation owns the head again before the cup reaches the mouth.
function reader(p,style,i){
 return T=>{
    const actor=visitor(p,style)(T),root=actor.root;
    const head=root.getObjectByName('Head'),cup=root.getObjectByName('Nilo_Cup');
    const left=reachArm(root,root,1,'CafeGuest'),step=actor.tick;
    actor.tick=t=>{
       step(t);
       const breath=sin(t*.601+i*1.338);
       const raised=ease(.773,.991,cup.position.y);
       const focus=(1-ease(.519,.902,breath))*(1-raised);
       head.rotateX((.417-.216*breath)*focus);
       head.rotateY((i===1?-.088:.176)*focus);
       root.updateWorldMatrix(true,true);
       const f=.5+.5*sin(1.093*t+i*.723);
       const x=i===1?.077+.033*f:.199+.038*f;
       left(x,.794+(i===2?.023:.003)+.007*f,.474+.084*f,-1.521,[.643,-.8,-.38])
    };
    return actor
 }
}

function readingTable(q,shade){
 workingSurface(q);
 const seats=[];
 for(const [j,[x,s,i]] of places.entries()){
    const yaw=s<0?0:PI;
    const a=q.sub(x,s*.792,yaw+.043*sin(j*7));
    chair(a,j%3?0x355b53:0x994b33);
    for(let u of [-1,1])for(let v of [-1,1]){
       a.post(.211*u,0,.202*v,.032,.022,brass,bronze,7);
       shade.foot(a,.211*u,.202*v,.103,.117,.44)
    }
    solid(a,.503,.494);
    shade.foot(a,0,.047,.432,.421,.36);
    const seat={id:'glass.table.'+j,x:a.F.x,z:a.F.z,y:a.Y+1.226,a:a.F.a+PI,b:-.162,fov:67,label:'在北窗长桌坐一会儿',
       get message(){
          if(j===5&&!seats[1].available())return '“你说桥上能看见的那盏灯？十四楼靠南那间，就是我们办公室。”'
       }};
    seats.push(seat);
    if(i!=null){
       const [name,n,act,present]=shifts[i];
       const life={name,act,area:'glass',group:'north-table',rest:true,cover:true};
       const guest=session(q.p,reader(q.p,n,i),a.F,{
          life,y:a.Y,light:.206,cut:78,offset:2.317+4.149*i,
          present:c=>abs(q.p.camera.position.y-floor)<11.08&&q.p.taken!==seat&&present(c.m)
       });
       // These visitors never leave their chairs. The tighter bound keeps
       // their clothes and hair out of the pass when facing the plain.
       guest.root.traverse(o=>{
          if(o.isMesh)o.castShadow=false;
          if(o.isSkinnedMesh&&o.boundingSphere)o.boundingSphere.radius=1.33
       });
       seat.available=()=>!guest.root.visible
    }
    q.p.sitting.push(seat)
 }
 for(let x of [-3.361,-1.701,1.701,3.361])shade.foot(q,x,0,.312,.679,.55);
 shade.foot(q,0,0,4.448,.877,.37);
 return seats
}

const bench=.917,spout=.169;
function pantry(q,shade){
 const {trim:B,bit,post,line}=q;
 solid(q,2.668,.846);
 B(0,.459,0,2.582,.763,.731,walnut,wood);
 B(0,.076,0,2.406,.152,.612,ink,49);
 B(0,.862,0,2.613,.047,.77,brass,bronze);
 B(0,.897,0,2.657,.04,.838,0xaf8a5e,wood);
 for(let x of [-1.026,-.514,0,.514,1.026]){
    B(x,.465,.371,.491,.673,.044,teal,49);
    B(x,.454,.397,.419,.593,.015,0x1d3b3b,49);
    B(x,.683,.421,.136,.023,.038,brass,bronze)
 }
 for(let s of [-1,1]){
    B(1.287*s,.461,0,.04,.768,.776,teal,49);
    B(1.31*s,.462,.369,.015,.734,.033,brass,bronze)
 }
 shade.foot(q,0,0,1.921,.635,.661);
 const table=q.sub(0,0,0,bench);
 // Fluted urn, tap and a footed tray. The little shelf is on the
 // longer side so that visitors reach the hot tap without reaching over cups.
 const vessel=table.sub(0,-.131);
 for(const [y,t,r,R,c] of [[0,.046,.189,.191,ink],[.047,.022,.184,.18,brass],[.069,.163,.11,.139,teal],[.232,.043,.152,.194,brass],[.275,.288,.194,.186,0xa37545],[.563,.026,.211,.211,brass],[.589,.057,.197,.087,teal],[.646,.021,.099,.093,brass],[.667,.038,.025,.038,walnut]]){
    vessel.post(0,y,0,t,r,c,bronze,32,R)
 }
 for(let j=0;j<22;j++){
    const a=j*2*PI/22,b=(y,r)=>[r*sin(a),y,r*cos(a)];
    vessel.line(b(.304,.194),b(.541,.187),.005,brass)
 }
 for(let i of [-1,1]){
    for(let h of [.327,.516])vessel.line([.181*i,h,0],[.262*i,h,0],.012,brass);
    vessel.post(.262*i,.315,0,.213,.023,walnut,wood,12)
 }
 vessel.line([0,.271,.17],[0,.271,.301],.023,brass,bronze,13);
 table.post(0,.205,spout,.086,.017,brass,bronze,12);
 table.post(0,.287,spout,.026,.023,ink,49);
 table.trim(0,.012,spout,.31,.024,.246,teal,49);
 for(let i=-4;i<=4;i++)table.bit(.031*i,.027,spout,.006,.005,.198,brass,bronze);
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    const x=.332+i*.119,z=-.257+j*.136;
    post(x,bench,z,.083,.047,cream,porcelain,12,.036);
    post(x,bench+.084,z,.009,.032,teal,porcelain)
 }
 const board=table.sub(.522,.143,-.07);
 board.trim(0,.092,0,.514,.184,.034,teal,49);
 board.type(0,.065,.019,'MINT   TEA',.05,.427,{metal:true,color:cream,depth:.003});
 board.trim(0,.019,0,.573,.038,.135,brass,bronze);
 desk(table.sub(-.519,-.044,-.049),'pot',cream);
 for(let i=0;i<3;i++){
    const y=bench+.012+i*.019;
    bit(-.817,y,.149,.212,.02,.223,i===1?teal:cream,cloth,.017*i)
 }
 lamp(q,1.049,bench,-.109,[16.5,6.5],0xde9456,.554);
 pot(q,-1.103,bench,-.127,.114,teal,false);
 for(let i=0;i<2;i++)for(let j=0;j<4;j++){
    post(-.404-i*.172,bench+.013*j,.204,.012,.069,cream,porcelain,14,.077)
 }
 for(let j=0;j<5;j++)line([-.863+cos(j)*.074,bench,-.217+sin(j)*.049],[-.859+cos(j)*.093,bench+.228+.053*sin(j),-.228+sin(j)*.087],.007,brass);
 post(-.859,bench,-.219,.163,.067,cream,porcelain,16,.075);
}
function teacup(q){
 q.post(0,0,0,.011,.078,teal,porcelain,21,.086);
 q.post(0,.011,0,.012,.032,cream,porcelain,20);
 q.line([.039,.044,0],[.071,.043,0],.005,cream,porcelain);
 q.line([.071,.043,0],[.069,.079,0],.005,cream,porcelain);
 q.line([.069,.079,0],[.045,.083,0],.005,cream,porcelain);
 for(let i=0;i<18;i++){
    const edge=(j,r,y)=>[r*sin(j*PI/9),y,r*cos(j*PI/9)];
    const layer=(y,r,Y,R,c)=>q.detail.polygon([edge(i,r,y),edge(i+1,r,y),edge(i+1,R,Y),edge(i,R,Y)],c,porcelain);
    layer(.019,.034,.095,.051,cream);
    layer(.095,.051,.095,.045,brass);
    layer(.095,.045,.024,.031,cream)
 }
 q.post(0,.024,0,.006,.032,cream,porcelain,18)
}

function teaService(q,shade,seats){
 pantry(q,shade);
 const {p}=q,base=bench+.031;
 const item=(name,shape)=>carry(p,p.scene,name,shape);
 const cup=item('North · mint tea',teacup);
 const tea=item('North · infusion',b=>b.post(0,0,0,.003,.043,0xad5c24,porcelain,17));
 const tap=item('North · lever',b=>b.line([0,0,0],[.081,0,0],.011,walnut,wood,8,.016));
 const flow=item('North · pouring',b=>b.post(0,0,0,1,.004,0xcc7e35,porcelain,8));
 const atTap=q.pt(0,base,spout);
 tap.position.set(...q.pt(0,bench+.319,spout));
 let time=0,started=0,state='empty',last=0;
 p.northTea={rest(){
    state='empty';started=time;
    flow.visible=tea.visible=cup.visible=false
 }};
 const labels={empty:'接一杯晴棚薄荷茶',pour:'等茶接满',full:'端去北窗坐一会儿',carry:'看看杯底'};
 const [x,z]=q.F.at(0,.329);
 p.stories.push({id:'glass.tea',x,z,y:q.Y+1.67,local:true,r:1.639,label:()=>labels[state],visit(k,say){
    if(state==='empty'){
       started=time;state='pour';
       say('壶嘴底下，薄荷叶慢慢舒展开来。',2700)
    }else if(state==='pour')say('还差一点。',1000);
    else if(state==='full'){
       state='carry';say('捧着这杯茶，去长桌旁找个空位。',3960)
    }else say('杯底盖着一枚小小的十七号梨园印章。',3950)
 }});
 p.ticks.push((c,t)=>{
    time=t;
    if(t<last||p.resident?.p.level!=='glass')state='empty';
    last=t;
    const elapsed=t-started;
    if(state==='pour'&&elapsed>1.82)state='full';
    const seated=seats.includes(p.taken);
    if(state==='carry'&&seated)state='sit';
    if(state==='sit'&&!seated)state='empty';
    const close=p.camera.position.distanceToSquared(tap.position)<36**2;
    const pouring=state==='pour',toTable=state==='sit';
    tap.visible=close;
    cup.visible=close&&state!=='carry';
    flow.visible=close&&pouring&&elapsed>.186&&elapsed<1.61;
    tea.visible=cup.visible&&state!=='empty'&&(!pouring||elapsed>.29);
    if(!close)return;
    const k=pouring?ease(.288,1.549,elapsed):1;
    const angle=pouring?ease(0,.19,elapsed)-ease(1.588,1.809,elapsed):0;
    tap.rotation.y=q.F.a-1.391*angle;
    let yaw=q.F.a;
    if(toTable){
       const s=p.taken;
       yaw=s.a-PI;
       const F=frame(s.x,s.z,yaw);
       cup.position.set(...F.p(-.151,floor+top,.537))
    }else cup.position.set(...atTap);
    cup.rotation.y=yaw;
    const height=.032+.049*k;
    tea.position.copy(cup.position);tea.position.y+=height;
    tea.scale.set(.743+.23*k,1,.743+.23*k);
    flow.position.set(...atTap);flow.position.y+=height;
    flow.scale.y=.205-(base-bench)-height
 })
}
export function northTable(p){
 const set=building(p,frame(M.x,M.z),'gallery desk','city',floor),shadow=contacts(p,'gallery');
 const seats=readingTable(part(set,2.68,-25.82),shadow);
 teaService(part(set,10.28,-26.361,-.186),shadow,seats);
 shadow.finish();
 // The room is above a solid floor. Its furniture does not need a second
 // pass in the river reflections or a city-wide shadow map.
 for(const g of [set.shell,set.detail,set.tiny])p.add(g,{role:'gallery desk',cast:false,layer:false,cut:71})
}
