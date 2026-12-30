// Willow No. 27. The book room faces north, with a long reading window
// returning west to the river. The tea counter lies behind its back wall.
import {Draw,frame,linear,wood,bronze,slate,brick,cloth,porcelain,plant,lime,street} from './mesh.js';
import {home,road} from './layout.js';
import {word} from '../highline/garden/sign.js';
import {building,part,neighbour,passer,ink,oak,paper,brass} from './streetkit.js';
import {frontage,doorway,blade} from './frontage.js';
import {bench,treeGrate,lamp,pot,books,desk,windowThings,streetLamp,fitting} from './belongings.js';
import {counter,table,sofa,chair,cafeTable,cafeInterior} from './furnish.js';
const {sin,cos,PI,round,min,max,abs}=Math;
const green=0x224c43,navy=0x214763,iron=0x293333,red=0x96382a,teak=0x6a3d25,ivory=0xe0c79e;
const stone=0xbd9e79,brickRed=0x965443,warm=[6.5,22],late=[0,24],tea=[7,22.5];
const west=home.x-13.908,north=home.z+.045,W=6.5,CX=west+W/2;
const shopFrame=frame(CX,north,PI);
const inside=(x,z)=>x>west-.046&&x<west+W+.017&&z>north-.049&&z<north+9.035;

function readingRoom(q){
 const {p,box,trim:B,bit,stop,post,pane,type,bulb,light}=q;
 box(0,.003,-4.5,W,.065,9,0xab7950,wood);
 box(0,3.838,-4.5,W,.244,9,0x966748,wood);
 box(-3.305,1.969,-4.5,.169,3.917,9.031,ivory,lime);
 box(0,1.972,-9.03,W+.18,3.904,.187,0xbd9164,lime);
 box(-3.649,1.931,-4.481,.732,3.937,9.184,brickRed,brick);
 stop(-3.599,-4.488,.917,9.083,'借阅处东墙');
 stop(0,-9.036,W,.187,'写信台后墙');
 box(0,.052,-4.171,1.673,.022,6.369,0x704034,cloth);
 for(let side of [-1,1])B(side*.764,.069,-4.171,.028,.007,6.315,0xc19163,cloth);
 for(let i=0;i<6;i++)B(0,3.633,-i*1.512-.602,6.447,.219,.152,teak,wood);
 for(let z of [-2.297,-5.726,-7.829]){
    post(-.735,2.757,z,.843,.012,brass,bronze,6);
    post(-.735,2.628,z,.141,.198,0xa57c42,bronze,10,.055);
    bulb(-.735,2.617,z,.268,.034,.268,warm,0xffde9f)
 }
 // Four places. The centres line up with the west mullions' clear spans.
 table(q.sub(2.606,-3.197,PI/2),5.015,.823,.747,0xa36a3b);
 for(let [j,v] of [-1.343,-2.542,-3.798,-5.066].entries()){
    const place=q.sub(1.888,v,PI/2);
    chair(place,j%2?0x9e5b3c:0x486050,true);
    place.sit(0,0,'在绿灯下坐一会儿',0,-.244,1.241);
    p.sitting.at(-1).zone='books';
    p.bookshop.lamps.push({F:place.F,seat:p.sitting.at(-1),Y:place.Y});
    const a=q.sub(2.795,v,PI/2);
    // A green enamel hood with a lit ivory diffuser below it.
    a.post(0,.747,0,.041,.113,brass,bronze,14);
    a.post(0,.773,0,.484,.021,brass,bronze);
    a.trim(0,1.246,0,.204,.048,.071,brass,bronze);
    a.trim(0,1.192,0,.463,.133,.222,linear(0x419b60,1.36),porcelain);
    a.trim(0,1.251,0,.366,.057,.149,0x398665,porcelain);
    a.bulb(0,1.129,0,.452,.069,.192,j===1?late:warm,0xffe7ac,a.detail,2.451);
    a.light(0,1.069,.033,4.166,3.009,0xffce7c,j===1?late:warm);
    desk(q.sub(2.489,v+.013,-.13*j,.752),['book','news','glasses','book'][j],j?0x8b4633:green)
 }
 // The table is visible through the side window. Shelving begins beyond it.
 function bookcase(a,w,seed){
    a.trim(0,1.664,-.153,w,3.291,.083,teak,wood);
    books(a,0,.228,0,w-.017,8,seed);
    for(let s of [-1,1])a.trim(s*w*.5,1.684,0,.059,3.318,.341,teak,wood);
    a.trim(0,3.266,0,w+.091,.117,.411,oak,wood);
    a.trim(0,.127,0,w,.227,.355,oak,wood);
    a.stop(0,0,w,.413,'书架')
 }
 for(let j=0;j<4;j++)bookcase(q.sub(-3.041,-1.822-j*1.762,PI/2),1.719,6+j);
 for(let j=0;j<2;j++)bookcase(q.sub(3.024,-6.916-j*1.251,-PI/2),1.237,17+j);
 B(-2.711,3.08,-4.518,.048,.052,7.212,brass,bronze);
 for(let t of [-1,1])q.line([-2.087,.063,-5.638+t*.254],[-2.753,3.147,-5.638+t*.254],.031,oak,wood);
 for(let j=0;j<10;j++)B(-2.125-j*.061,.26+j*.279,-5.638,.122,.042,.552,paper,wood);
 stop(-2.354,-5.654,.714,.544,'书梯');
 // Public counter, open ledger, recommendations and an old return address.
 counter(q.sub(-1.614,-3.894),1.862,1.082,.712);
 const page=q.sub(-1.518,-3.821,.031,1.084);
 for(let t of [-1,1]){
    page.trim(t*.151,.016,0,.3,.033,.393,paper,porcelain);
    for(let i=0;i<8;i++)page.bit(t*.146,.034,-.132+i*.039,.196+.038*sin(i),.002,.006,0x8b6a48)
 }
 lamp(q,-2.263,1.083,-3.924,warm);
 type(-1.614,.683,-3.517,'FOGLIGHT',.136,1.36,{hours:warm,color:paper});
 const add=(x,z,label,visit,r=1.341)=>{
    const item=q.story(x,z,label,visit,r);item.zone='books';return item
 };
 add(-1.573,-3.323,'翻一页借书登记簿',(k,say)=>{
    const entries=['最早一页，住址一栏只填了「桥下第二个花箱」。','借阅人写着「我还没分到门牌，等灯亮起来就能找到我」。','下一页多了一行铅笔字。「书收到了，花也开了。」'];
    const j=(k.ledger||0)%entries.length;k.ledger=j+1;say(entries[j],5630)
 },1.173);
 table(q.sub(.508,-5.722),1.27,.816,.644,oak);
 for(let i of [-1,1]){
    const x=.508+i*.319;
    desk(q.sub(x,-5.716,.063*i,.647),'book',i===1?0x285555:0x995038);
    B(x,.792,-5.976,.537,.216,.035,ink,slate);
    type(x,.758,-5.954,i===1?'NEW':'PICKS',.067,.463,{metal:true,color:paper})
 }
 add(.478,-5.036,k=>k.borrowed?'读一读书签上的留言':'借一本《河上来信》',(k,say)=>{
    if(k.borrowed){say('有人把压平的柳叶夹在第十七页。叶柄刚好指向旧港桥。',5020);return}
    k.borrowed=true;say('《河上来信》夹着一张手写的书签。看完可以放在门口的还书箱里。',5530)
 },1.45);
 // Writing desk against the former back wall.
 table(q.sub(.165,-8.376),3.431,.853,.749,teak);
 chair(q.sub(-.381,-7.619,PI),0x546348,true);
 desk(q.sub(-.423,-8.264,-.026,.75),'news');
 desk(q.sub(-1.002,-8.367,.753,.75),'cup');
 lamp(q,1.397,.751,-8.437,warm);
 B(.341,1.587,-8.882,.941,.544,.123,red,49);
 B(.341,1.6,-8.813,.774,.069,.054,iron,49);
 type(.341,1.684,-8.799,'RIVER   POST',.074,.807,{metal:true});
 for(let j=0;j<7;j++)bit(.263+j*.073,.753,-8.286,.062,.005,.082,j%2?0xac4f38:0x9c8459);
 add(.47,-7.612,'看看河邮信口',(k,say)=>say('一张贴好邮票的空白卡片。信口下写着「本岸和对岸，傍晚各收一趟」。',4920),1.362);
 p.bookshop.sill={F:q.sub(2.655,-5.417,1.874).F,Y:q.Y+.75};
 light(-.021,2.658,-3.108,3.064,5.13,0xffd69b,warm);
 light(-.735,2.449,-6.582,2.655,5.166,0xffd797,warm);
 neighbour(q,-1.667,-4.628,.092,'elder',{hours:[8,21.5],shelter:true,focus:.476,fill:1.772})
}

function bulletin(q){
 const {p,F,Y,trim:B,stop}=q;
 for(let s of [-1,1])for(let k of [-1,1])
    q.line([s*.436,0,k*.364],[s*.426,1.402,0],.031,oak,wood);
 B(0,.779,0,.938,1.232,.135,teak,wood);
 B(0,.779,.071,.846,1.122,.044,0x1d3934,slate);
 q.type(0,1.067,.102,'Today',.177,.681,{font:'brush',metal:true,color:paper});
 B(0,1.023,.1,.647,.013,.027,paper);
 stop(0,0,.941,.743,'天气黑板');
 let last='',mesh;
 // Rebuild the three short lines of chalk only on a change of civil day.
 p.ticks.push(clock=>{
    if(!p.calendar||(p.camera.position.x-F.x)**2+(p.camera.position.z-F.z)**2>45**2)return;
    const key=clock.d+' / '+p.calendar.seed;
    if(key===last)return;
    const f=p.calendar.report(clock.d,'quay');
    const t=f.e?f.e.storm?'Storm':'Rain':f.title.includes('阴')?'Overcast':f.title.includes('云')?'Clouds':'Clear';
    const range=f.e?f.window.replace(' – ',' - '):f.sunset?'Sunset':'Dry';
    const chalk=new Draw('Willow · today');
    for(let [j,name] of [t,range,f.low+' - '+f.high+' C'].entries())
       word(chalk,F,0,Y+.829-.214*j,.111,name,j===1?.085:.111,{maxWidth:.734,font:j===0?'brush':'narrow',face:j===1?0xffde94:paper,mat:slate,depth:0});
    if(!mesh)mesh=p.add(chalk,{cut:41,cast:false,layer:false,role:'chalk'});
    else{
       const prev=mesh.geometry;mesh.geometry=chalk.geometry();prev.dispose()
    }
    last=key
 });
 q.story(0,.373,'看看今天的天气',(k,say)=>{
    const r=p.calendar.report(Math.floor(p.clock.t/1440),'quay');
    say('柳岸今天'+r.title+'，'+r.low+' 至 '+r.high+'°C。'+r.window+'。'+r.lines[2]+'。',6830)
 },1.367)
}
function porch(q,length,n,{skipStart=false}={}){
 const {trim:B,box,stop,type,post,line,light,bulb}=q;
 const pitch=length/n;
 box(length*.5,3.539,1.646,length+.041,.249,3.303,teak,wood);
 box(length*.5,3.687,1.647,length+.108,.071,3.408,0x335754,49);
 box(length*.5,3.316,3.175,length+.066,.291,.233,green,wood);
 B(length*.5,3.176,3.18,length+.083,.059,.287,brass,bronze);
 B(length*.5,3.598,3.287,length+.013,.053,.143,paper,wood);
 for(let j=0;j<8;j++)B(length*.5,3.421,j*.38+.219,length,.089,.092,0x9a6543,wood);
 for(let i=0;i<=n;i++){
    const x=i*pitch;
    // The natural diagonal from the bridge passes through bay 2.
    // A double beam bears on the adjacent posts, leaving the whole
    // corner open. No invisible collider through the clear span.
    const wide=n===3&&i===2;
    if(wide){
       B(x,3.086,3.074,pitch*2,.224,.197,teak,wood);
       for(const s of [-1,1]){
          line([x+s*pitch,2.375,3.074],[x+s*(pitch-1.063),3.016,3.074],.092,green,wood,4);
          line([x+s*pitch,2.532,3.074],[x+s*(pitch-.796),3.013,3.074],.031,ivory,wood,5)
       }
    }else if(i>0||!skipStart){
       box(x,1.648,3.076,.172,3.301,.182,green,wood);
       B(x,.213,3.076,.247,.421,.249,stone,slate);
       for(let y of [.371,.532,2.613,2.884,3.016])
          B(x,y,3.076,.212,.069,.222,y===.532||y===2.884?brass:ivory,wood);
       for(let s of [-1,1])if((s===1&&i<n)||(s===-1&&i>0)){
          line([x,2.713,3.074],[x+s*.487,3.242,3.074],.067,green,wood,4);
          line([x,2.831,3.072],[x+s*.316,3.254,3.072],.027,ivory,wood,6)
       }
       stop(x,3.076,.186,.209,'木檐柱')
    }
    B(x,3.31,1.591,.134,.182,3.101,green,wood);
    if(i===n)continue;
    const u=x+pitch*.51,z=2.67,hours=n===4&&i===3?tea:warm;
    post(u,2.975,z,.452,.017,brass,bronze,7);
    post(u,2.916,z,.116,.182,iron,49,8,.061);
    bulb(u,2.785,z,.186,.211,.186,hours,0xffdaa1,q.detail,.49);
    post(u,2.638,z,.042,.154,iron,49,8);
    light(u,2.521,z,3.197,4.647,0xffbf72,hours);
    // Frosted reflectors under the outer copper rail throw a second,
    // wider fan of light across the paving. No point sprites outside.
    B(u,3.095,3.251,.663,.089,.184,green,wood);
    bulb(u,3.041,3.287,.527,.026,.067,hours,0xffce8d,q.detail,.69);
    light(u,2.973,3.429,n===3?6.294:4.132,n===3?5.716:5.311,0xffb668,hours,true)
 }
}
function floors(q){
 const {box,trim:B,stop}=q;
 // Three stacked flats in the old masonry shell. The floor plates,
 // reveals and dark room backs are all behind proper window openings.
 box(-.414,9.591,-12.527,7.374,11.851,.218,brickRed,brick);
 box(-3.914,9.673,-6.365,.191,11.841,12.607,brickRed,brick);
 box(-.405,15.288,-6.307,7.346,.309,12.682,ivory,lime);
 box(-.405,3.978,-6.307,7.346,.254,12.682,brickRed,brick);
 const strip=(a,w,n,offset)=>{
    const pitch=w/n;
    for(let j=0;j<3;j++){
       const y=3.927+j*3.816,bottom=y+.795,H=1.893;
       const base=a.sub(0,0,0,y);
       base.box(w*.5,.39,-.176,w,.821,.362,brickRed,brick);
       base.box(w*.5,3.236,-.173,w,1.186,.366,brickRed,brick);
       base.trim(w*.5,.033,.03,w+.02,.172,.206,ivory,lime);
       base.trim(w*.5,3.599,.014,w+.02,.113,.14,stone,slate);
       base.box(w*.5,1.896,-2.012,w,3.809,.188,0x67524a,wood);
       base.box(w*.5,.037,-1.05,w,.109,1.99,0x8c633e,wood);
       for(let i=0;i<n;i++){
          const x=(i+.5)*pitch,u=a.sub(x,0,0,bottom);
          const k=offset+j*n+i,l=k%7===1||k%7===5;
          for(let s of [-1,1]){
             const bw=(pitch-1.326)*.5;
             u.box(s*(.663+bw*.5),.934,-.171,bw,1.951,.354,brickRed,brick);
             u.trim(s*.669,.918,.038,.119,2.111,.217,ivory,lime);
             u.trim(s*.579,.944,-.043,.069,1.937,.143,green,wood)
          }
          u.trim(0,-.042,.061,1.673,.113,.46,ivory,slate);
          u.trim(0,H+.047,.039,1.543,.167,.206,stone,slate);
          u.trim(0,H+.136,.039,1.643,.06,.287,ivory,slate);
          u.trim(0,H*.617,-.038,1.166,.069,.171,green,wood);
          u.trim(0,H*.501,-.031,.061,H,.158,green,wood);
          u.pane(0,.012,-.094,1.216,H-.026);
          windowThings(u.sub(0,-.151),['half','open','drawn'][k%3],1.194,H,k%2?0xeac599:0xd0b498);
          if(k%4===0)pot(u,0,.021,.163,.127);
          if(l){
             u.trim(0,-.113,-.751,1.567,.125,.641,oak,wood);
             lamp(u,.157,-.051,-.724,k%2?[17,22.5]:[18,23.5],0xd49148,.581)
          }
       }
    }
 };
 strip(q.sub(-4.064,0),7.309,3,1);
 strip(q.sub(3.249,0,PI/2),12.617,5,9);
 for(let z of [-.098,-12.472]){
    q.post(3.388,3.712,z,11.71,.062,green,49,9);
    for(let y of [4.39,7.77,11.47,14.64])q.post(3.388,y,z,.092,.089,brass,bronze,9)
 }
}
function houseDoor(p){
 const entry=building(p,frame(home.x+13.869,north-.347,PI),'willow-door','old');
 const q=part(entry);
 // Retain the real stair. Only the open leaves and transom sit within the arch.
 doorway(q,{double:true,w:1.78,h:2.371,open:true,c:navy,light:false,mat:true});
 for(let s of [-1,1]){
    const leaf=q.sub(.942*s,-.479,PI/2);
    leaf.trim(0,1.177,0,.89,2.339,.093,navy,wood);
    for(let y of [.626,1.641])leaf.trim(0,y,.061*s,.714,.802,.054,0x345670,wood);
    leaf.trim(.244,1.033,.106*s,.038,.177,.064,brass,bronze);
    q.stop(.947*s,-.446,.091,.861,'蓝门');
 }
 q.trim(0,2.627,.052,1.818,.344,.149,navy,wood);
 q.type(0,4.026,.086,'WILLOW   27',.232,2.89,{space:16,hours:late,lit:true});
 q.type(0,2.504,.139,'27',.223,.786,{hours:late});
 entry.finish(123)
}

// A shallow printmakers' studio, viewed through the four windows under
// the flat. The red press, racks of paper and harbour study share a room.
// No extra shop entrance through the opaque stair or collision volume.
function willowPrints(q){
 const {box,trim:B}=q;
 const shop=[8,21.5];
 box(0,.033,-2.03,12.748,.113,4.061,0x795438,wood);
 box(0,3.919,-2.017,12.763,.16,4.061,ivory,lime);
 box(0,1.997,-3.969,12.83,3.993,.12,0xcdb592,lime);
 B(0,.612,-3.819,12.782,1.218,.266,green,wood);
 B(0,1.259,-3.812,12.782,.091,.318,teak,wood);
 const colours=[0x355d65,0x3d6261,0xb45335,0x413842];
 for(let [i,x] of [-4.56,-1.52,1.52,4.56].entries()){
    const a=q.sub(x,0),c=colours[i];
    a.box(0,.293,-.116,3.054,.586,.412,brickRed,brick);
    a.box(0,3.61,-.139,3.054,1.026,.411,stone,lime);
    a.pane(0,.609,.014,2.083,2.51);
    for(const s of [-1,1])a.box(s*1.269,1.849,-.127,.503,2.566,.356,stone,lime);
    a.type(0,3.321,.268,['THE','WILLOW','PRINT','ROOM'][i],.223,1.87,
       {space:18,hours:shop,lit:true,color:paper});
    a.trim(0,2.316,-3.817,1.936,1.596,.081,teak,wood);
    a.trim(0,2.316,-3.763,1.848,1.508,.041,paper,cloth);
    a.trim(0,2.316,-3.729,1.651,1.334,.038,c,cloth);
    a.post(0,2.934,-1.838,.91,.013,brass,bronze,6);
    a.post(0,2.902,-1.838,.203,.276,c,49,16,.085);
    a.bulb(0,2.886,-1.838,.341,.034,.301,shop,0xffdda0);
    a.light(0,2.784,-1.838,3.37,4.181,0xffcf8a,shop);
    table(a.sub(0,-1.04),2.198,.798,.849,oak,false);
    // A relief of the river profile, including the old clock, on the wall.
    for(let j=-4;j<=4;j++){
       const h=j===i-2?.87:.183+.231*(1+sin(5.61*j+i));
       a.trim(j*.159,1.847+h/2,-3.692,.127,h,.039,j%2?ivory:brass,wood)
    }
    if(i===0){
       books(a,0,.855,-1.114,1.413,1,4);
       lamp(a,-.796,.853,-.818,shop,0x346357,.651);
       pot(a,.677,.594,.015,.127)
    }else if(i===1){
       for(const s of [-1,1]){
          a.trim(s*.422,1.323,-1.149,.119,.956,.132,red,49);
          a.trim(0,1.346+s*.398,-1.149,.957,.113,.126,red,49)
       }
       a.trim(0,1.221,-1.13,.701,.117,.347,ink,49);
       a.post(0,1.279,-1.153,.762,.043,brass,bronze);
       a.line([-.453,1.924,-1.153],[.453,1.924,-1.153],.034,brass);
       for(let j=0;j<5;j++)a.bit(.249,.857+.017*j,-.942,.562,.017,.397,paper,cloth,j*.062)
    }else if(i===2){
       chair(a.sub(.671,-1.811,-.512),0x70826a);
       desk(a.sub(-.237,-.924,.3,.857),'book',paper);
       desk(a.sub(.255,-.933,0,.857),'cup',navy);
       lamp(a,-.679,.85,-1.012,[6,23.25],red,.747);
       windowThings(a.sub(0,-.112,0,.626),'open',2.064,2.477,0x956c4a)
    }else{
       for(let j=-1;j<2;j++){
          const b=a.sub(j*.474,-.947+j*.084,.173*j,.873);
          b.trim(0,.384,0,.473,.648,.058,teak,wood);
          b.trim(0,.384,.037,.424,.611,.028,paper,cloth);
          b.trim(0,.38,.059,.327,.482,.021,colours[2-j],cloth);
          b.trim(0,.376,-.067,.031,.816,.033,brass,bronze)
       }
       pot(a,.625,.589,.034,.184,red);
       pot(a,.71,.851,-1.119,.295,green,false)
    }
 }
}

function teaAndPorch(set,q){
 const w=q.sub(3.25,0,PI/2);
 const blue={door:'left',double:true,width:1.722,open:true,color:navy,wooden:true};
 frontage(set,[-3.25,0],[3.25,0],[
    {w:3.25,...blue,hours:warm,name:'FOGLIGHT',space:16},
    {w:3.25,name:'BOOKS & LETTERS',letter:.231,color:green,hours:warm}
 ],{h:3.839});
 frontage(set,[3.25,0],[3.25,-12.626],[
    {w:3,name:'FOGLIGHT',space:11,color:green,hours:warm},
    {w:3,name:'READING',color:green,hours:warm},
    {w:3,name:'LETTERS',color:green,hours:warm,blind:true},
    {w:3.626,door:'right',name:'TEA  ROOM',font:'brush',color:red,room:cafeInterior,hours:tea,depth:3.017}
 ],{h:3.831});
 // Turn the tea counter back into the end wall, towards the square.
 w.box(10.816,1.891,-5.087,3.636,3.811,3.911,brickRed,brick);
 w.box(12.595,1.9,-1.693,.187,3.932,3.817,brickRed,brick);
 w.box(4.156,.061,-.086,8.303,.101,.249,stone,slate);
 w.trim(8.99,1.753,.108,.236,3.574,.342,green,wood);
 const byDoor=q.sub(-2.053,-.051);
 for(let s of [-1,1]){
    const leaf=byDoor.sub(s*.936,-.437,PI*.5);
    leaf.trim(0,1.178,0,.871,2.342,.078,navy,wood);
    leaf.trim(0,1.547,-.057*s,.706,1.242,.041,0x687877,1);
    leaf.trim(0,.48,-.059*s,.708,.712,.069,0x355772,wood);
    byDoor.stop(s*.929,-.427,.074,.893,'蓝色门扇')
 }
 porch(q.sub(-4.045,0),10.374,3);
 porch(w,12.626,4,{skipStart:false});
 // A raised blade marks the entrance from the old harbour bridge.
 blade(q.sub(2.722,3.291,-PI/2),'F',green,warm,2.512);
 const arrow=q.sub(-3.753,.161);
 arrow.trim(0,2.179,.071,.571,.844,.133,navy,wood);
 arrow.type(0,2.208,.149,'27',.214,.437,{hours:late});
 arrow.trim(0,2.015,.147,.336,.023,.021,brass,bronze);
 for(let s of [-1,1])arrow.line([-.193,2.015,.155],[-.081,2.015+.072*s,.155],.014,brass,bronze);
 for(let i=0;i<5;i++)pot(w,1.344+i*2.485,3.721,2.896,.171,0xa26643);
 for(let x of [-3.626,.571,3.027,5.551])pot(q,x,3.721,2.442,.186,0xb4684a);
 bulletin(q.sub(2.173,.846,-.254));
 const drop=q.sub(-.299,.387,.03);
 q.p.bookshop.drop=drop.F;
 fitting(drop,'return','RETURN');
 drop.story(0,.426,k=>k.borrowed?'归还《河上来信》':'看看还书箱',(k,say)=>{
    if(!k.borrowed){say('书脊朝上。哪怕天还没亮，也可以把书从这里送回来。',4360);return}
    k.borrowed=false;k.shelved=false;k.returned=true;say('箱子里传来很轻的一声。柳叶还夹在第十七页，等下一个人翻到。',5510)
 },1.224);
 q.p.bookshop.menu=w.sub(8.073,.363,-.146).F;
 for(let [i,[x,z,a]] of [[1.396,2.584,.04],[4.541,4.514,.21],[8.032,4.39,-.098],[10.949,2.443,.067]].entries()){
    const group=[],party=(chair,s)=>{
       const place={F:chair.F,Y:chair.Y};
       if(s===1){
          chair.sit(0,0,'在小桌旁坐一会儿',0,-.31);
          place.seat=q.p.sitting.at(-1);
          place.seat.zone='street'
       }
       group.push(place)
    };
    cafeTable(w.sub(x,z,a+PI/2),{parasole:i===1||i===2?0xb63729:false,party,
       c:i%2?red:green,n:i,hours:tea});
    q.p.bookshop.tables.push(group)
 }
 q.p.bookshop.terrace=w.F;
 passer(q,-16.421,3.66,4.538,'elder',17.543,.924,[8,22])
}
function mailRun(p){
 // The postal shuttle uses the sheltered towpath. Its delivery stop and
 // turnaround share the 96-second service period of the old version.
 const root=p.group('Willow · river post'),g=new Draw('River post van');
 g.box(0,.416,0,1.151,.323,2.007,iron,49);
 g.box(0,.896,-.217,1.026,.841,1.368,red,49);
 g.box(0,1.344,-.219,1.129,.078,1.433,ivory,49);
 g.box(0,.721,.723,1.011,.425,.484,red,49);
 g.box(0,1.112,.692,.931,.383,.326,0x364750,1);
 g.box(0,1.357,.719,1.104,.106,.616,red,49);
 for(let s of [-1,1]){
    const f=frame(s*.517,-.284,s*PI/2);
    word(g,f,0,.891,.021,'POST',.178,{maxWidth:.988,mat:bronze,face:paper,depth:0});
    g.box(s*.317,.717,.984,.173,.103,.046,linear(0xffdfa4,.785),2);
    for(let t of [-1,1]){
       g.pin([s*.349,.216,.661*t],[s*.613,.216,.661*t],.206,iron,49,12);
       g.pin([s*.622,.216,.661*t],[s*.625,.216,.661*t],.1,brass,bronze,10)
    }
 }
 p.add(g,{parent:root,layer:false,role:'postal-van'});
 p.ticks.push((clock,t)=>{
    root.visible=clock.m>354&&clock.m<1317&&(p.camera.position.x-63)**2+(p.camera.position.z-33)**2<146**2;
    if(!root.visible)return;
    const f=((t%96)+96)%96;
    const route=(a,b)=>{const u=max(0,min(1,(f-a)/(b-a)));return u*u*(3-2*u)};
    const z=68-41*(route(1,27)-route(49,76));
    root.position.set(60.57,road+.036,z);
    root.rotation.y=PI*(1+route(40,47)+route(82,94))
 })
}
export function foglight(p){
 const set=building(p,shopFrame,'willow','old'),q=part(set);
 p.bookshop={inside,F:shopFrame,lamps:[],tables:[]};
 readingRoom(q);teaAndPorch(set,q);floors(q);
 willowPrints(q.sub(CX-home.x,north-home.z,0,-.045));
 houseDoor(p);
 for(let [x,z,m] of [[61.99,45.137,.917],[88.628,15.48,1.093]]){
    const tree=q.sub(CX-x,north-z);
    treeGrate(tree,1.051);p.elm.add(x,z,m,3,tree.Y+.083,1.079,x>80?.841:1);
    p.gardens.take(x,z,3.173)
 }
 bench(q.sub(CX-64.81,north-41.909,PI*.5),{sit:'坐在柳树下看对岸'});
 streetLamp(q.sub(CX-65.478,north-39.877),3.724);
 set.finish(618);mailRun(p)
}
