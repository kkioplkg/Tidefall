// At Willow one can see the lamp without entering the hotel. Up close
// the brass, turned wood, pleats, paper and postmark are separate parts.
import {Draw,wood,slate,cloth,porcelain,bronze,linear} from './mesh.js';
import {building,part,neighbour,within,ink,brass,oak,paper} from './streetkit.js';
import {desk,pot,books,lamp} from './belongings.js';
import {session} from './parade.js';
import {putAway} from './life-clock.js';
import {contacts,relief} from './room-details.js';
import {visitor} from './visiting.js';
import {interior,oriel} from './inn-shell.js';
import {levels,rooms,third,floorplan} from './inn-plan.js';
import {letter} from './inn-letter.js';
const {PI,cos,sin}=Math;
const dark=0x4a2a22,green=0x275145,rust=0x964335,linen=0xefe0bf,
      spruce=0x18433c,honey=0xb98550,stone=0xd0bd98;
const all=[0,24],tea=[6,22],service=[11,23.75],tide=PI*2;
const tabletop=.757;

function chair(q,tone,open=false){
 const {trim:B,post,bit,line}=q;
 for(let s of [-1,1]){
    for(let t of [-1,1])line([s*.197,.013,t*.215],[s*.151,.415,t*.147],.021,oak,wood,6,.026);
    line([s*.165,.413,-.153],[s*.185,.897,-.242],.024,dark,wood,7);
    post(s*.185,.87,-.242,.059,.024,brass,bronze,8,.031);
    B(0,.149,s*.189,.379,.035,.031,dark,wood)
 }
 for(let i=-2;i<=2;i++)line([i*.055,.422,-.171],[i*.068,.814,-.232],.011,oak,wood,6);
 post(0,.396,0,.049,.227,dark,wood,14,.235);
 post(0,.443,0,.039,.219,tone,cloth,14,.204);
 B(0,.844,-.242,.432,.105,.071,oak,wood);
 bit(0,.845,-.204,.38,.018,.009,brass,bronze);
 if(open){
    B(.079,.904,-.235,.159,.03,.096,0x425465,cloth);
    B(.079,.697,-.274,.162,.408,.026,0x425465,cloth);
    for(let i=0;i<9;i++)bit(.013+i*.017,.471,-.278,.008,.052+.012*sin(i),.014,brass,cloth)
 }
 const {foot}=q.p.inn.marks;
 const height=open?.026:.008;
 foot(q,0,0,.418,.448,.457,height);
 for(let i of [-1,1])for(let j of [-1,1])foot(q,.197*i,.215*j,.104,.129,.577,height+.001);
 q.stop(0,0,.449,.477,'木椅')
}

function top(q,linenTop=false){
 const {post}=q;
 for(let [y,h,r,r1,c,k] of [
    [.003,.037,.253,.268,dark,wood],[.04,.056,.268,.177,oak,wood],
    [.096,.028,.182,.187,brass,bronze],[.124,.092,.156,.068,dark,wood],
    [.216,.31,.053,.064,oak,wood],[.526,.048,.095,.073,brass,bronze],
    [.574,.107,.062,.22,oak,wood],[.681,.054,.44,.455,dark,wood],
    [.735,.013,.455,.455,brass,bronze],[.748,.009,.451,.451,linenTop?linen:honey,linenTop?cloth:wood]
 ])post(0,y,0,h,r,c,k,r>.2?24:10,r1);
 const h=q.Y===levels[1]&&q.F.x<q.p.inn.F.x?.026:.009;
 q.p.inn.marks.foot(q,0,0,.898,.915,.428,h);
 q.p.inn.marks.foot(q,0,0,.392,.39,.707,h+.001);
 q.stop(0,0,.815,.824,'圆桌')
}

function pendant(q,x,z,h,hours=tea,c=green){
 const f=q.sub(x,z),y=2.198;
 f.post(0,y+.089,0,h-y-.084,.013,brass,bronze,6);
 f.post(0,h-.053,0,.067,.12,dark,wood,10,.127);
 f.post(0,y,0,.208,.232,c,49,14,.062);
 f.post(0,y-.019,0,.032,.236,brass,bronze,14);
 f.bulb(0,y-.028,0,.292,.048,.292,hours,0xffd793,f.detail,.917);
 f.light(0,y-.086,0,3.632,3.917,0xffdb94,hours,true)
}

function readingLamp(q){
 const {post,line,bulb,light,detail}=q;
 for(let [h,t,r,r1,k] of [
    [0,.021,.136,.131,0],[.021,.022,.122,.087,1],[.043,.059,.073,.027,0],
    [.102,.199,.019,.023,1],[.301,.036,.038,.039,0],[.337,.067,.033,.014,1],
    [.548,.131,.01,.018,1],[.661,.037,.027,.014,0]
 ])post(0,h,0,t,r,k?brass:dark,k?bronze:wood,16,r1);
 // Pleated silk on a wire frame. The silhouette is visible across
 // the river, even beyond the cut distance of the table linens.
 const half=28;
 const point=(i,h,r)=>[sin(tide*i/half)*r,h,cos(tide*i/half)*r];
 for(let i=0;i<half;i++){
    const a=i%2?.008:0,b=.008-a;
    const p=point(i,.362,.239+a),r=point(i+1,.362,.239+b);
    const s=point(i+1,.635,.138+b),t=point(i,.635,.138+a);
    q.shell.polygon([p,r,s,t].map(v=>q.pt(...v)),linear(i%2?0xffd78c:0xffa653,i%2?1.09:.572),2);
    line(p,r,.008,brass,bronze,5);line(s,t,.006,brass,bronze,5);
    if(i%7===0)line([0,.627,0],t,.005,dark,49,5)
 }
 bulb(0,.383,0,.241,.187,.241,all,0xffde97,detail,1.86);
 light(0,.327,0,1.632,2.414,0xffc870,all);
 light(.016,.58,.272,1.353,2.58,0xffbd65,all);
 line([.095,.451,.026],[.095,.236,.026],.003,brass,bronze,5);
 post(.095,.203,.026,.036,.011,dark,wood,8,.006)
}

function vacancy(a){
 const q=a.sub(third.x,third.z);
 top(q);
 chair(q.sub(.486,-.737,-.299),0x95533e,true);
 readingLamp(q.sub(.076,.195,0,tabletop));
 const f=q.sub(.304,-.155,PI+.141,tabletop);
 f.trim(0,.048,0,.089,.092,.027,brass,bronze);
 f.type(0,.018,.016,'3',.058,.066,{color:ink,g:f.tiny});
 q.p.inn.lamp=q.pt(.076,tabletop+.53,.195);
 q.p.inn.letter=letter(q)
}

const dinner=[[1.436,-1.336],[4.908,-1.403],[-1.719,-4.089],[1.517,-4.326],[4.921,-4.372],[-1.718,-7.619]];
const tables=[[-1.714,-1.452],[4.87,-1.413],[third.x,third.z],[-1.731,-4.043],[1.429,-4.19],[4.849,-4.112]];
export function diners(m,i){
 if(m>=1390)return i===5&&m<1410;
 return within(m,[11.5,15.5])?[0,3,5].includes(i):within(m,[17.5,1390/60])
}

function atTable(q,i,meal){
 const left=(i%2===0?1:-1),t=q.sub(0,0,left*(PI/2-.061));
 top(t,meal);
 const a=t.sub(0,-.724,0),b=t.sub(.01,.739,PI);
 chair(a,green);chair(b,i%2?rust:green);
 if(i===1||!meal&&(i===3||i===4))b.sit(0,0,meal?'在玛戈等朋友':'坐下来喝杯花茶',0,-.247);
 if(!meal)q.p.inn.tea[i]=[{F:a.F,Y:a.Y},{F:b.F,Y:b.Y,seat:i===1||i===3||i===4?q.p.sitting.at(-1):null}];
 if(meal){
    for(let s of [-1,1]){
       const f=t.sub(.016,s*.251,0,tabletop);
       f.post(0,0,0,.017,.103,paper,porcelain,14,.139);
       f.post(0,.017,0,.014,.139,0xc7cbba,porcelain,14,.125);
       for(let j of [-1,1]){
          f.bit(j*.166,.008,0,.014,.009,.186,brass,bronze);
          f.bit(j*.166,.013,.071,.026,.011,.076,brass,bronze)
       }
    }
    desk(t.sub(.233,.141,0,tabletop),'cup');
    if(i%2)desk(t.sub(-.26,.065,.262,tabletop),'flowers');
    else lamp(t,-.266,tabletop,.017,service,0xebc576,.269)
 }else{
    // The person on the near chair brings the moving cup and saucer.
    // Leave a spare place setting at the two unclaimed end tables.
    if(i>=4)desk(t.sub(.156,.213,0,tabletop),'cup');
    desk(t.sub(-.139,.061,-.321,tabletop),'pot',i%2?paper:green);
    if(i!==1)desk(t.sub(.154,-.179,.136,tabletop),'book',i%2?green:rust);
    if(i===0)desk(t.sub(.001,-.281,PI,tabletop),'cup');
    if(i<2)lamp(t,0,tabletop,.288,tea,0xefcc8d,.413)
 }
 if(meal||i===1){
    const present=clock=>meal?diners(clock.m,i)||putAway(clock)&&clock.m>=930&&clock.m<1050&&[0,3,5].includes(i):within(clock.m,[8.75,20.534]);
    const c=session(q.p,visitor(q.p,meal?i:6),a.F,{cut:28,y:a.Y,light:.217,offset:1.88+i*3.322,present});
    if(meal)q.p.inn.diners.push({root:c.root,present});
    else q.p.inn.tea[i][0].guest=c.root
 }
 if(meal&&(i===3||i===4)){
    const present=t=>t.m>=1050&&t.m<1390||i===3&&putAway(t)&&t.m>=690&&t.m<1050;
    const pal=session(q.p,visitor(q.p,i===3?0:2),b.F,{cut:28,y:b.Y+.009,
       light:.216,offset:i===3?7.655:3.245,present});
    q.p.inn.pairs.push({table:i,root:pal.root,present})
 }
 pendant(q,0,.029,meal?3.513:3.193,meal?(i%2?service:[11.5,23.5]):tea,i%2?spruce:rust)
}

function kitchen(q){
 const f=q.sub(3.019,-6.962),{box,trim:B,bit,post,stop}=f;
 box(.112,.523,0,6.412,1.043,.693,green,wood);
 box(.111,1.053,0,6.512,.081,.818,stone,slate);
 for(let i=-3;i<=3;i++){
    B(i*.849,.484,.366,.779,.822,.048,honey,wood);
    B(i*.849,.473,.389,.709,.762,.054,oak,wood)
 }
 for(let i of [-1,1]){
    box(i*2.481,2.309,-.059,1.54,2.472,.259,0xb18452,wood);
    box(i*1.721,1.806,0,.144,1.459,.469,dark,wood)
 }
 box(0,3.021,0,3.42,1.11,.278,green,wood);
 box(0,2.518,.04,3.614,.126,.53,dark,wood);
 f.type(0,2.811,.146,'MARGOT',.302,2.416,{font:'narrow',metal:true,color:paper,space:41});
 f.bulb(0,2.441,.01,2.27,.046,.176,service,0xffdfa9);
 f.light(.024,2.369,.289,2.245,4.117,0xffd28f,service,true);
 f.light(-.2,2.431,-1.727,5.94,5.189,0xffdeae,service,true);
 stop(.106,0,6.483,.791,'餐台');
 // The copper shelf stands clear of the pass. Behind it the white
 // tiles, pans and clean plates catch the light of the last service.
 const chalk=f.sub(-2.506,.102,.013);
 chalk.trim(0,1.914,0,1.326,1.409,.124,oak,wood);
 chalk.trim(0,1.914,.068,1.251,1.313,.038,0x213a38,slate);
 for(let [j,l] of ['Soup','Lemon sole','Pear tart','Rose tea'].entries())
    chalk.type(.036*sin(j*23),2.291-.29*j,.091,l,.137,j?1.054:.811,{font:'brush',color:paper});
 for(let i=-5;i<=5;i++)for(let j=0;j<6;j++)
    B(i*.396,1.223+j*.223,-3.397,.389,.215,.056,(i+j)%3===0?0xc4c6ac:paper,porcelain);
 box(0,.589,-2.986,5.994,1.123,.824,0x8d8371,49);
 f.line([-1.842,2.374,-2.989],[1.842,2.374,-2.989],.014,brass,bronze);
 for(let j=-3;j<=3;j++){
    const x=j*.481;
    B(x,2.173,-2.973,.041,.412,.022,ink,49);
    const pan=f.sub(x,-2.974,0,1.924);
    const r=.129+.047*sin(j*7);
    pan.line([0,0,-.042],[0,0,.024],r,j%2?brass:ink,bronze,14);
    pan.line([0,0,.024],[0,0,.037],r*.783,0x825336,bronze,14)
 }
 for(let j=0;j<3;j++){
    const x=-1.43+j*1.041;
    post(x,1.137,-2.782,.249,.188,j%2?brass:ink,bronze,10);
    post(x,1.386,-2.782,.051,.204,brass,bronze,10,.07)
 }
 for(let i=0;i<13;i++)post(.974,1.102+.026*i,.159,.021,.102,paper,porcelain,14,.124);
 for(let i=0;i<7;i++)desk(f.sub(1.824+.166*i,.208,0,1.093),'cup');
 pot(f,-1.994,1.095,.248,.127);
 f.story(-2.303,.393,'看看今天的手写菜单',(_,say)=>say('芹菜浓汤、柠檬煎鳎鱼、梨挞。最下一行的玫瑰茶又添上了。',5920),1.312);
 neighbour(f,-.283,-1.717,.069,'reader',{offset:1.228,present:t=>t.m>=660&&t.m<1390,shelter:true,range:25,fill:1.9});
 const clearing=neighbour(f,1.706,.835,-2.64,'neighbour',{offset:4.239,hours:[23+10/60,23.879],shelter:true,range:26,fill:2});
 q.p.inn.clearing=clearing;
 const h=q.sub(-2.893,-2.114,PI/2);
 h.trim(0,1.677,0,1.504,.426,.124,green,wood);
 h.type(0,1.585,.069,'TEA   ROOM',.142,1.277,{color:linen});
 pot(q,-2.912,0,-9.882,.302);
 books(q,-1.728,.573,-10.223,1.912,4,11);
 q.stop(-1.667,-10.206,2.773,.38,'餐厅小书架');
 q.light(-1.576,2.861,-9.485,2.981,4.01,0xffcf8a,service)
}

function clock(q){
 const {post,line,p,pt}=q;
 for(let [z,r,c] of [[0,.469,dark],[.047,.452,brass],[.074,.431,ink],[.089,.401,paper]])
    line([0,0,z-.039],[0,0,z],r,c,c===paper?porcelain:bronze,36);
 for(let i=0;i<60;i++){
    const r=i%5?.344:.306,u=sin(i*PI/30),v=cos(i*PI/30);
    line([u*r,v*r,.096],[u*.373,v*.373,.096],i%5?.004:.009,dark,wood,5)
 }
 q.type(0,-.152,.097,'AURORA',.034,.296,{color:ink,space:9});
 const hands=[.229,.306].map((l,i)=>{
    const d=new Draw('Ferry time');
    d.box(0,.41*l,0,i?.016:.024,l*1.151,.011,i?rust:ink,49);
    const m=p.add(d,{role:'inn-clock',layer:false,cast:false});
    m.position.set(...pt(0,0,.129+i*.019));
    return m
 });
 line([0,0,.139],[0,0,.174],.018,brass,bronze,9);
 p.ticks.push(t=>{
    p.inn.clock=(t.m+2)%1440;
    const near=p.camera.position.distanceToSquared(hands[0].position)<29**2;
    hands.forEach((m,i)=>{
       m.visible=near;
       if(near)m.rotation.set(0,q.F.a,-tide*(t.m+2)/(i?60:720),'YXZ')
    })
 })
}

function luggage(q){
 q.trim(0,.242,0,.772,.478,.337,0x77452e,wood);
 for(let s of [-1,1]){
    q.trim(.273*s,.241,.004,.047,.496,.354,dark,wood);
    q.bit(.273*s,.276,.185,.074,.089,.026,brass,bronze);
    q.bit(.136*s,.511,0,.019,.095,.024,brass,bronze)
 }
 q.bit(0,.544,0,.284,.038,.036,dark,wood);
 for(let j=0;j<5;j++){
    const x=j*.127-.261,y=.143+.186*(j%2),a=.394*sin(j*3.694);
    const card=(h,w,d,c,l)=>q.line([x-(w/2)*cos(a)-l*sin(a),y-(w/2)*sin(a)+l*cos(a),d],
       [x+(w/2)*cos(a)-l*sin(a),y+(w/2)*sin(a)+l*cos(a),d],h,c,cloth,4,h,q.tiny);
    card(.065,.163,.195,[linen,rust,0x537979,brass,paper][j],0);
    for(let i=0;i<3;i++)card(.004,.068+.033*sin(i*3.83),.263,j===0||j===4?ink:linen,.017-i*.017)
 }
}
function counter(q){
 const f=q.sub(3,-6.927),{box,trim:B,post,bit}=f;
 box(.018,.531,0,5.879,1.054,.732,spruce,wood);
 box(0,1.041,0,6.059,.091,.89,oak,wood);
 B(0,1.047,.449,6.091,.027,.039,brass,bronze);
 for(let i=-3;i<=3;i++){
    const x=.811*i;
    B(x,.496,.374,.712,.743,.051,honey,wood);
    B(x,.496,.391,.671,.698,.045,green,wood)
 }
 f.stop(0,0,6.04,.852,'茶室吧台');
 f.type(0,.442,.419,'A U R O R A',.179,2.775,{color:brass,metal:true});
 f.light(0,2.467,.768,2.882,4.599,0xffcd83,tea);
 lamp(f,-2.457,1.086,-.064,all,0xf7cd83,.538);
 desk(f.sub(-1.516,.038,0,1.086),'pot',paper);
 for(let j=-1;j<3;j++)desk(f.sub(-.627+j*.227,-.14,0,1.086),'cup');
 luggage(f.sub(1.988,-.051,.157,1.086));
 f.story(1.917,.572,'看看那只旧箱子',(_,say)=>say('新港、白榆、晴棚渡口。最旧的一张船票上还能看见一九年的水印。',5610),1.711);
 f.story(-1.521,.544,'打听墙上的时间',(_,say)=>say('“我们家的钟快两分钟。从这里走到码头，正好赶上那班船。”',5470),1.899);
 // Against the bar, keys for eighteen rooms. Some were taken out.
 const r=f.sub(.086,-1.876);
 r.box(0,1.357,0,5.838,2.751,.147,0xbe9765,wood);
 r.trim(-1.087,1.794,.136,2.93,1.554,.212,dark,wood);
 const fixed=[1,2,6,7,9,11,12,15,16];
 for(let j=0;j<18;j++){
    const x=-2.273+(j%6)*.476,y=2.249-Math.floor(j/6)*.477;
    r.trim(x,y,.244,.427,.427,.046,oak,wood);
    r.trim(x,y+.118,.291,.023,.032,.082,brass,bronze);
    r.bit(x,y-.14,.275,.276,.062,.029,paper,porcelain);
    r.type(x,y-.163,.292,String(j+1).padStart(2,'0'),.041,.117,{color:ink,g:r.tiny});
    if(fixed.includes(j)){
       r.line([x,y-.056,.348],[x,y+.111,.334],.011,brass,bronze,6);
       r.bit(x+.026,y-.035,.349,.058,.036,.023,brass,bronze);
       r.post(x+.032,y-.039,.356,.109,.036,j%2?spruce:rust,wood,8,.028)
    }
 }
 clock(r.sub(1.564,.173,0,2.076));
 books(r,1.514,.859,.22,1.627,2,9);
 r.light(-1.411,2.556,.688,2.322,3.69,0xffd288,tea);
 r.light(1.632,2.796,.543,2.718,3.884,0xffda8d,tea);
 r.stop(0,0,5.887,.299,'钥匙柜');
 f.stop(.014,-2.84,5.882,2.013,'茶柜背板');
 neighbour(f,.75,-1.139,-.199,'elder',{offset:2.492,fill:1.733,hours:tea,shelter:true,range:22});
 pot(q,-2.797,0,-6.903,.241);
 q.stop(-2.797,-6.903,.485,.482,'茶室棕榈')
}

function guest(q){
 const bed=q.sub(-.874,-3.296);
 bed.box(0,.253,0,1.297,.427,2.258,dark,wood);
 bed.box(0,.498,0,1.319,.22,2.277,paper,cloth);
 bed.trim(0,.701,-1.151,1.368,1.416,.109,oak,wood);
 for(let i=-4;i<=4;i++)bed.trim(.144*i,.946,-1.082,.124,.813,.064,dark,wood);
 bed.trim(0,.613,.322,1.402,.127,1.816,linen,cloth);
 bed.trim(0,.721,-.779,.851,.215,.432,paper,cloth,.071);
 bed.trim(0,.697,.766,1.429,.058,.833,green,cloth);
 for(let s of [-1,1]){
    bed.trim(.677*s,.468,.771,.073,.467,.846,green,cloth);
    bed.trim(.671*s,.558,.016,.063,.19,.659,linen,cloth);
    for(let i=0;i<3;i++)bed.bit(0,.729,.783+s*(.216+i*.04),1.437,.009,.022,brass,cloth)
 }
 bed.stop(0,0,1.379,2.28,'床');
 const night=q.sub(-1.997,-4.051);
 night.trim(0,.307,0,.686,.631,.584,spruce,wood);
 night.trim(0,.636,0,.704,.069,.649,oak,wood);
 night.stop(0,0,.681,.583,'床头柜');
 lamp(night,-.038,.671,.051,[17.5,23.25],0xc48754,.429);
 const f=q.sub(-1.644,-.778,PI);
 f.trim(0,.724,0,1.522,.068,.591,oak,wood);
 for(let s of [-1,1])for(let t of [-1,1])f.trim(s*.666,.358,.219*t,.051,.709,.054,dark,wood);
 f.stop(0,0,1.489,.592,'写字台');
 desk(f.sub(-.48,.017,0,.761),'flowers');
 const g=f.sub(.118,.031,.116,.759);
 g.bit(0,.018,0,.452,.034,.293,green,cloth);
 for(let s of [-1,1]){
    g.bit(.105*s,.046,0,.201,.029,.272,paper,porcelain);
    for(let i=0;i<12;i++)g.bit(.104*s,.061,.112-.019*i,.137+.024*cos(i),.001,.003,i%6===0?brass:0x587072,cloth)
 }
 g.bit(.252,.01,0,.013,.019,.164,dark,wood,-.11);
 q.story(-1.724,-1.116,'翻开客房留言簿',(kept,say)=>{
    say(kept.postcard?'“今天再来，那把椅子还是朝着河。下次想带外婆来看看。”':'“第三次住进这间房。早上醒来，窗台上又落了两颗梧桐果。”',6730)
 },1.584);
 for(let s of [-1,1])for(let i=0;i<6;i++)
    q.trim(-1.666+s*(.926-i*.052),1.646,-.473-.056*sin(i*2.37),.071,2.646,.053,i%2?0x386863:0x558379,cloth);
 q.trim(-1.69,.012,-2.557,1.904,.023,2.427,0x9a563d,cloth);
 for(let s of [-1,1])q.trim(-1.69,.029,-2.557+1.075*s,1.882,.012,.049,paper,cloth);
 q.light(-2.027,2.529,-2.112,.813,2.95,0xffbf75,[6,22.25]);
 const r=q.sub(-2.775,-4.039);
 r.trim(0,.552,.004,.741,.05,.541,oak,wood);
 for(let i of [-1,1])r.trim(i*.284,.271,0,.053,.536,.447,dark,wood);
 luggage(r.sub(0,0,0,.581));
 r.stop(0,0,.698,.527,'行李架')
}

export function guesthouse(p,F,w,d){
 const inn=p.inn=Object.assign(floorplan(F,w,d),{marks:contacts(p,'aurora'),diners:[],pairs:[],tea:[],tables:tables.map(([x,z])=>F.at(x,z)),levels});
 const b=building(p,F,'aurora','old',levels[0]);
 p.stories??=[];
 function make(n,build){
    const start=p.props.length,seats=p.sitting.length,stories=p.stories.length;
    const q=part(b,0,0,0,levels[n]-levels[0]);
    build(q);
    inn.add(n,p.props.splice(start));
    for(let s of p.sitting.slice(seats))s.zone=rooms[n];
    for(let s of p.stories.slice(stories))s.zone=rooms[n]
 }
 make(0,q=>{
    interior(q);kitchen(q);
    for(let j=0;j<3;j++){
       const z=-3.687-j*2.866;
       relief(q.sub(-3.228,z,PI/2,1.948),1.512,.921,j+1)
    }
    for(let j=0;j<2;j++)relief(q.sub(6.31,-1.756-j*3.15,-PI/2,1.914),1.815,1.131,2+j);
    inn.marks.foot(q,3.079,-6.534,4.121,.474,.47);
    dinner.forEach(([x,z],i)=>atTable(q.sub(x,z),i,true))
 });
 make(1,q=>{
    oriel(q);vacancy(q);counter(q);
    relief(q.sub(-3.214,-2.833,PI/2,1.886),1.814,1.133,1);
    relief(q.sub(6.297,-5.603,-PI/2,1.917),1.515,1.002,0);
    inn.marks.foot(q,3.079,-6.548,3.771,.561,.41);
    tables.forEach(([x,z],i)=>{if(i!==2)atTable(q.sub(x,z),i,false)});
    books(q.sub(6.178,-2.931,-PI/2),0,.424,0,2.486,5,6);
    q.stop(6.137,-2.931,.33,2.576,'茶室书架');
    const f=q.sub(-2.436,-10.304);
    f.box(0,1.757,0,1.58,.738,.116,green,wood);
    f.type(0,1.884,.071,'A U R O R A',.112,1.301,{color:linen,space:6});
    f.type(0,1.571,.071,'ROOM    03',.141,1.074,{color:brass,metal:true,space:10});
    f.light(.048,2.408,.47,1.243,3.381,0xffdc9e,all,true);
    q.light(-1.723,2.745,-6.116,.738,3.647,0xffcf8b,all)
 });
 make(2,q=>{
    guest(q);
    relief(q.sub(-1.102,-4.647,0,2.003),1.785,.932,2);
    inn.marks.foot(q,-.936,-3.276,1.231,1.816,.661,.031);
    inn.marks.foot(q,-1.611,-.724,1.089,.419,.428)
 });
 inn.marks.finish();
 b.finish(198)
}
