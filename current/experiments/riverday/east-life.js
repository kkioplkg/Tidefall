// Small, specific interiors. A variation in the contents of the room
// should still identify its use after its fascia has lost the light.
import {Draw,wood,bronze,cloth,porcelain} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {paper,ink,oak,brass,neighbour,within} from './streetkit.js';
import {books,pot,desk,lamp,fitting,bench} from './belongings.js';
import {vale,opal,appointment,lantern} from './east-visitors.js';
import {airmail,notices} from './east-mail.js';
import {sofa,counter,chair,table,cafeTable} from './furnish.js';
const {cos,sin,PI}=Math;
const amber=0xc38e46,cream=0xe6cea6,cherry=0x944238,jade=0x345d54,blue=0x345472;
const tones=[jade,blue,amber,cherry,0xb77858,0x8c5648];
function round(q,x,h,z,r,paint,t=.021,n=22){
 let prev=[x,h+r,z];
 for(let i=1;i<=n;i++){
    const a=i*2*PI/n;
    const pt=[x+r*sin(a),h+r*cos(a),z];
    q.line(prev,pt,t,paint,bronze,5);prev=pt
 }
}
function pendants(q,bay,n=2){
 const {post,bulb}=q;
 for(let j=0;j<n;j++){
    const u=.851+(j-(n-1)/2)*1.411;
    const y=2.152+.145*(j%2);
    post(u,y+.217,-.771,2.927-y,.013,brass,bronze,5);
    post(u,y-.054,-.771,.29,.174,bay.paint,49,11,.089);
    post(u,y-.061,-.771,.021,.181,brass,bronze,11);
    bulb(u,y-.083,-.771,.181,.061,.184,bay.hours,0xffda94)
 }
}
function oven(q,bay){
 const {box,trim:B}=q;
 counter(q.sub(.837,-.731),3.263,.871,.706,false);
 const loaves=new Draw('Morning · batch trays');
 for(let j=0;j<4;j++){
    const h=.578+j*.441;
    B(.482,h,-2.421,4.257,.061,.391,oak,wood);
    for(let i=0;i<11;i++){
       const u=.479+(i-5)*.367;
       ellipsoid(loaves,...q.pt(u,h+.148,-2.399),.153,.129,tones[(j+i)%2?2:4],wood,7,4);
       for(let k=-1;k<=1;k++)loaves.pin(q.pt(u+k*.061-.03,h+.23,-2.34),q.pt(u+k*.061+.01,h+.245,-2.326),.013,cream,wood,4)
    }
 }
 const stock=q.p.add(loaves,{role:'east-oven',cut:61,layer:false});
 q.p.ticks.push(t=>{stock.visible=stock.visible&&within(t.m,bay.hours)});
 for(let j=0;j<3;j++){
    const x=-.284+1.093*j;
    B(x,.923,-.629,.918,.091,.496,oak,wood);
    B(x,1.081,-.411,.411,.167,.037,cream,wood);
    q.type(x,1.053,-.381,['RYE','ROLL','OAT'][j],.059,.281,{color:ink})
 }
 for(let x of [-1.944,2.133])B(x,1.483,-2.613,.146,2.951,.168,oak,wood);
 pendants(q,bay,3)
}
function coffee(q,bay){
 const {trim:B,post,type}=q;
 counter(q.sub(.406,-1.962),4.037,1.011,.777);
 const f=q.sub(1.367,-1.976,0,1.014);
 f.trim(0,.262,0,1.131,.557,.562,jade,49);
 f.trim(0,.421,.287,1.158,.159,.061,brass,bronze);
 f.trim(0,.052,.383,1.226,.093,.334,ink,49);
 for(let i=-1;i<=1;i++){
    f.post(i*.331,.315,.389,.118,.066,ink,49,9);
    f.line([i*.331,.322,.4],[i*.331+.081,.32,.558],.024,ink);
    f.post(i*.331,.096,.391,.12,.073,paper,porcelain,9,.086);
    f.post(i*.331,.544,.027,.12,.069,jade,porcelain,8)
 }
 for(let i=0;i<4;i++){
    const x=-.21-i*.343;
    post(x,1.013,-1.894,.262,.124,tones[i],porcelain,9,.098);
    post(x,1.269,-1.894,.049,.129,amber,bronze,9)
 }
 const menu=q.sub(-.762,-3.42);
 menu.trim(0,1.731,0,2.446,1.287,.102,ink,wood);
 for(let j=0;j<3;j++)menu.type(0,1.99-.34*j,.071,['OAT  LATTE','RIVER  ROAST','COLD  BREW'][j],.145,1.971,{color:paper});
 for(let j=0;j<2;j++){
    B(1.501,1.342+j*.451,-3.313,1.693,.058,.276,oak,wood);
    for(let i=0;i<5;i++)post(.97+i*.274,1.381+j*.451,-3.307,.178,.073,paper,porcelain,8,.092)
 }
 q.trim(1.247,.771,-.392,2.481,.109,.491,oak,wood);
 desk(q.sub(.841,-.387,-.248,.829),'news');
 pot(q,2.138,.832,-.345,.17,0x966143);
 q.stop(1.247,-.392,2.481,.477,'咖啡窗台');
 pendants(q,bay);
 cafeTable(q.sub(1.094,1.162,PI*.5),{n:3,c:jade,hours:bay.hours,party:opal});
 neighbour(q,-.617,-2.902,.236,'reader',{fill:2.961,shelter:true,hours:bay.hours});
 const signal=q.story(-1.031,-1.202,'看看 Opal 磨豆机旁的字条',(k,say)=>{
    k.opal=true;
    say('“下雨时，把报纸留在这里。去东廊尽头取信的人，回来还要接着看。” 纸条底下压着半张旧港船票。',6710)
 },1.446);
 signal.zone='eastshop'
}
function flowers(q,bay,herbs){
 const {trim:B,post}=q;
 for(let j=0;j<3;j++){
    const y=.684+j*.473,z=-.477-j*.617;
    B(.814,y,z,3.354,.121,.443,herbs?oak:jade,wood);
    for(let i=0;i<5;i++){
       const x=-.531+.663*i;
       pot(q,x,y+.061,z,.144+.044*((i+2*j)%3),i%2?0xac693e:cream,!herbs);
       if(!herbs&&j===0)q.bit(x,y+.19,z+.233,.16,.096,.016,paper,wood)
    }
    for(let s of [-1,1])B(.814+1.561*s,y*.5,z,.068,y,.058,brass,bronze)
 }
 for(let j=-1;j<=1;j++){
    const x=j*.986+.923;
    q.line([x,2.082,-1.889],[x,3.166,-1.889],.011,brass,bronze,4);
    pot(q,x,1.913,-1.882,.188,amber,false)
 }
 if(!herbs){
    q.stop(.854,-1.036,3.395,1.874,'花店展架');
    const buckets=vale(q,bay);
    neighbour(q,-.941,-2.614,-.118,'neighbour',{shelter:true,hours:bay.hours,fill:2.169});
    q.story(-1.471,-1.322,'翻看今天的花卡',(k,say)=>{
       k.vale=true;
       if(buckets.inside){
          say('花筒已收回木架。最后一张卡片上写着“明天八点见，别忘了带上奶奶的蓝花瓶。”',6480);return
       }
       say('“镜湖的白花不卖。暮色来时，在栈桥的背风面能闻到。” 下面是铅笔画的一艘小艇。',6480)
    },1.369).zone='eastshop'
 }
}

function service(q,bay){
 // A little transport workshop: a dismounted lift fan, a box of
 // replacement vanes and tools hung at arm's reach on a pegboard.
 const {trim:B,line}=q;
 counter(q.sub(.52,-1.812),3.557,1.014,.742);
 B(.279,1.924,-3.432,3.791,1.713,.094,blue,wood);
 for(let j=0;j<9;j++){
    const x=-1.271+j*.364;
    B(x,1.834,-3.344,.066,.727,.069,j%2?amber:paper,49);
    if(j%3===0)round(q,x,2.286,-3.328,.108,brass,.029,12);
    else B(x+.043,2.21,-3.344,.194,.131,.087,brass,bronze)
 }
 const u=.984,h=1.731,z=-1.713;
 round(q,u,h,z,.673,brass,.052,28);
 round(q,u,h,z,.528,ink,.047,26);
 for(let j=0;j<7;j++){
    const a=j*PI*2/7;
    const v=(r,b)=>q.pt(u+r*cos(a+b),h+r*sin(a+b),z+.028);
    q.detail.polygon([v(.067,-.21),v(.512,.22),v(.471,.65),v(.146,.69)],j%2?0x79949b:0x647883,49)
 }
 ellipsoid(q.detail,...q.pt(u,h,z+.012),.174,.174,amber,bronze,11,6);
 for(let s of [-1,1])line([u+s*.257,1.011,z],[u+s*.488,1.39,z],.056,ink);
 desk(q.sub(-.498,-1.824,.244,1.016),'gloves');
 lamp(q,-.748,1.013,-1.899,bay.hours,0xc6d5db,.661);
 neighbour(q,-.144,-2.74,0,'elder',{shelter:true,hours:bay.hours,fill:2.654});
 q.story(-1.127,-1.029,'看看拆下来的风扇',(k,say)=>{
    say('蓝漆干了又掉，铜圈里敲了三个字母。纸签上写着“林恩小学的花圃车，周四放学前要用”。',6460)
 },1.221).zone='eastshop'
}
function pages(q,bay){
 const paperShop=bay.use==='press';
 for(let j=0;j<3;j++){
    const y=.646+j*.59,z=-.434-j*.243;
    q.trim(.83,y,z,3.18,.063,.348,oak,wood);
    for(let i=0;i<5;i++){
       const a=q.sub(-.471+i*.64,z,0,y);
       a.trim(0,.244,0,.428,.435,.081,paperShop?paper:tones[(i+j)%6],cloth);
       a.trim(0,.354,.051,.371,.08,.018,tones[(i+j)%6],wood);
       for(let k=0;k<3;k++)a.bit(-.051,.259-.043*k,.061,.244-k*.044,.013,.011,paperShop?ink:cream,wood);
       if(paperShop&&j===0)a.type(0,.323,.061,'TIDE',.049,.22,{color:paper})
    }
 }
 if(paperShop){
    q.stop(.886,-.713,3.178,1.346,'报架');
    books(q,.332,.479,-3.218,3.28,5,13);
    fitting(q.sub(-2.463,-1.729,PI/2),'stand');
    q.story(-1.114,-1.06,'翻开今天的《林恩潮报》',(k,say)=>{
       k.tidepaper=true;
       say(k.postroom?'正是信箱里那一期。四十幅画会在环景厅展到月底。背面印着一张湖边的船班表。':'“从我家看出去”。环景厅办了个小展览，请旧港小学的孩子们自己来挂画。',6940)
    },1.387).zone='eastshop'
 }else{
    books(q,0,.543,-2.513,4.032,5,47);
    const stool=q.sub(-1.551,-1.376,.514);
    chair(stool,jade);lantern(stool,bay);
    lamp(q,-2.391,.014,-1.289,bay.hours,0x627653,1.649);
    lamp(q,1.95,1.861,-.962,bay.hours,0x687953,.486)
 }
 pendants(q,bay)
}
function council(q,bay){
 notices(q);
 const {trim:B}=q;
 B(.297,1.754,-3.429,4.586,2.021,.197,oak,wood);
 B(.297,1.744,-3.317,4.422,1.872,.061,0x89583e,wood);
 for(let i=0;i<12;i++){
    const x=(i%6-2.5)*.709+.294,h=1.405+.767*Math.floor(i/6)+.083*sin(i);
    B(x,h,-3.261,.504,.632,.019,[paper,cream,0xa0b3a9,0xbb9b86][i%4],cloth);
    B(x-.07,h+.187,-3.243,.25,.073,.017,tones[i%6],wood);
    for(let k=0;k<4;k++)q.bit(x-.023,h+.052-.059*k,-3.229,.349-.075*(k%2),.024,.011,ink,cloth);
    q.post(x,h+.287,-3.227,.041,.021,cherry,wood,6)
 }
 const t=q.sub(1.046,-.999);
 table(t,2.331,.791,.758,oak);
 desk(t.sub(-.351,0,.271,.761),'book',jade);desk(t.sub(.361,0,-.219,.761),'news');
 lamp(t,.911,.759,.044,bay.hours,jade,.553);
 q.story(-.477,-2.51,'读潮议会的公告',(k,say)=>{
    k.assembly=true;
    say('周三晚，东廊。议题是给湖边加几盏矮灯。有人在图纸的背面写，能不能留一小段没有灯的岸，好让孩子们看星星。',7990)
 },1.241).zone='eastshop'
}
function waitingRoom(q,bay){
 const care=bay.use==='clinic';
 const {trim:B}=q;
 if(care){
    appointment(q);
    B(.229,1.927,-2.626,.321,1.241,.051,paper,wood);
    B(.229,1.927,-2.617,1.237,.319,.055,paper,wood);
    for(let k=0;k<4;k++)chair(q.sub(-.674+k*.756,-1.321),jade);
    pot(q,2.014,.131,-1.447,.438,paper,false);
    lamp(q,1.914,.021,-.81,bay.hours,paper,1.648)
 }else{
    // The last drawing is of the parent planet above the lighthouse.
    for(let j=0;j<5;j++){
       const x=-1.685+j*.928;
       B(x,1.907,-2.658,.802,.791,.086,paper,cloth);
       const a=q.sub(x,-2.598);
       a.trim(0,1.741,0,.763,.254,.044,0x588aab,cloth);
       a.trim(.09,1.888,.02,.136,.334,.049,cherry,wood);
       a.trim(.09,2.081,.032,.196,.051,.053,ink,wood);
       round(a,-.16,2.081,.051,.121,tones[j],.038,11)
    }
    table(q.sub(.826,-1.241),2.291,.747,.684,amber,false);
    for(let k=-1;k<=1;k++)chair(q.sub(.772+k*.799,-1.84),tones[k+1]);
    for(let i=0;i<10;i++)B(.047+(i%5)*.307,.769+.18*Math.floor(i/5),-1.22,.176,.174,.174,tones[i%6],wood);
    for(let j=0;j<3;j++){
       const x=.022+j*.774;
       q.line([x,3.164,-.691],[x,2.066+j*.156,-.691],.009,oak);
       const y=2.052+j*.156;
       q.detail.polygon([q.pt(x-.26,y,-.693),q.pt(x,y+.264,-.693),q.pt(x+.312,y,-.693),q.pt(x,y-.374,-.693)],tones[j+2],cloth)
    }
    q.story(.89,.735,'看看托儿所窗上的画',(k,say)=>{
       say('远处的行星被画成了五种不同的颜色。靠门那一张，灯塔的个子比它还要高。',5890)
    },1.502).zone='eastwalk'
 }
}
function stamps(q,bay){
 const {trim:B}=q;
 B(.301,1.467,-3.417,4.483,2.134,.129,ink,49);
 for(let j=0;j<5;j++)for(let i=0;i<8;i++){
    const x=.317+(i-3.5)*.553,y=.659+.409*j;
    if(i===4&&j===2)airmail(q,x,y+.056);
    B(x,y,-3.312,.531,.394,.108,(i+2*j)%5?0xad8250:0x957149,bronze);
    B(x,y+.056,-3.242,.346,.032,.031,ink,49);
    q.bit(x-.099,y-.053,-3.236,.153,.063,.026,paper,wood);
    q.type(x-.099,y-.068,-3.219,''+(101+i+8*j),.031,.118,{color:ink,g:q.tiny,depth:.003});
    q.bit(x+.133,y-.046,-3.239,.057,.09,.035,brass,bronze);
    q.bit(x+.133,y-.042,-3.218,.011,.041,.006,ink,49)
 }
 for(let j=0;j<=5;j++)B(.301,.449+.409*j,-3.236,4.483,.026,.045,ink,49);
 counter(q.sub(1.174,-.687),2.296,.908,.741);
 for(let i=0;i<3;i++){
    const x=.618+.363*i;
    q.trim(x,1.042+i*.232,-.695,.61,.231,.447,0xb68c5e,wood);
    q.trim(x,1.042+i*.232,-.69,.067,.243,.46,cream,cloth)
 }
 fitting(q.sub(-.119,-1.367),'return');
 q.story(-1.162,-2.469,'读信箱旁的寄件须知',(k,say)=>{
    k.airmail=true;
    say('“还有一班去外环的夜航。花种要留在这里，干花可以带走。” 有人把一枚压平的花瓣夹在告示下面。',6770)
 },1.367).zone='eastshop';
 pendants(q,bay)
}
function shopWindow(q,bay){
 const {trim:B,post}=q;
 switch(bay.use){
 case 'booth':{
    sofa(q.sub(.15,-2.236),3.835,0xa45433,false);
    table(q.sub(.313,-1.611),2.967,.651,.742,oak,false);
    for(let i=-1;i<=1;i++){
       const t=q.sub(.369+i*.842,-1.568,0,.746);
       desk(t,i===0?'flowers':'cup',cream)
    }
    pendants(q,bay,3);
    break
 }
 case 'fabric':
 case 'arts':{
    for(let i=0;i<10;i++){
       const x=-1.837+i*.467;
       post(x,.157,-2,.863+i%3*.43,.207,tones[(i+2)%6],cloth,8);
       post(x,.99+i%3*.43,-2,.092,.104,cream,wood,8)
    }
    counter(q.sub(1,-.832),2.673,.924,.637,false);
    for(let i=0;i<5;i++)B(.894,1.001+i*.144,-.848,1.124-i*.079,.129,.45,tones[i],cloth);
    lamp(q,1.924,.927,-.892,bay.hours,amber,.754);
    break
 }
 case 'music':
 case 'record':{
    B(.263,.61,-1.276,3.124,.546,.766,oak,wood);
    for(let j=0;j<2;j++){
       const x=.243+(j===0?-1.193:1.193);
       B(x,1.481,-1.268,.689,1.13,.531,ink,49);
       for(let i=0;i<2;i++)round(q,x,1.262+i*.481,-.966,.201-i*.052,amber,.045,12)
    }
    B(.249,1.323,-1.268,1.465,.091,.512,oak,wood);
    for(let j=0;j<3;j++)B(.236+j*.138,.975+j*.122,-1.282,.654,.114,.471,blue,49);
    for(let j=0;j<4;j++){
       const x=(j-1.5)*1.143;
       B(x,1.937,-2.614,.937,.928,.128,tones[j],cloth);
       round(q,x,1.919,-2.513,.319,ink,.084,13)
    }
    break
 }
 case 'garden':{
    for(let j=0;j<4;j++)pot(q,-1.31+.968*j,0,-1.657,j%2?.482:.632,0x95623c,true);
    break
 }
 case 'lamps':{
    for(let i=0;i<4;i++)lamp(q,-.631+i*.833,.031,-1.071,bay.hours,tones[(i+2)%5],1.083+.256*(i%3));
    pendants(q,bay,3);
    break
 }
 case 'north':
 case 'arrival':{
    const north=bay.use==='north';
    const sign=q.sub(.484,north?-3.394:-2.617);
    sign.trim(0,1.639,0,3.769,1.677,.162,bay.paint,49);
    for(let i=0;i<3;i++){
       const line=north?['MIRROR LAKE','NORTH   01','PARK WALK']:['LOBBY    148','EAST WALK','MAIL HALL'];
       sign.type(0,2.014-i*.437,.118,line[i],.201,2.613,{color:paper,metal:true});
       sign.trim(0,1.903-i*.437,.116,3.472,.031,.039,brass,bronze)
    }
    if(north){
       bench(q.sub(1.074,-1.167),{c:0x773d2b,sit:'坐在北门看看行人'});
       pot(q,2.156,0,-2.334,.363,0x9b6848);
       q.story(-1.167,-1.935,'读北门的散步路线',(k,say)=>{
          say('北门外，顺着湖边的步道可以走到木栈桥。最后一班小艇收起的时候，水面正好能映出整座塔。',6780)
       },1.436).zone='eastshop'
    }else{
       counter(q.sub(.815,-1.412),3.153,.834,.744,false);
       desk(q.sub(.538,-1.414,0,.846),'news');
       lamp(q,1.973,.835,-1.473,bay.hours,amber,.619)
    }
    break
 }
 }
}
export function tenancy(q,bay){
 switch(bay.use){
 case 'bread':oven(q,bay);break;
 case 'coffee':coffee(q,bay);break;
 case 'florist':case 'herbs':flowers(q,bay,bay.use==='herbs');break;
 case 'repair':service(q,bay);break;
 case 'press':case 'books':pages(q,bay);break;
 case 'notices':council(q,bay);break;
 case 'clinic':case 'nursery':waitingRoom(q,bay);break;
 case 'mail':stamps(q,bay);break;
 default:shopWindow(q,bay)
 }
 if(bay.use==='music'){
    neighbour(q,-.498,1.06,2.991,'neighbour',
       {hours:bay.hours,offset:2.629,shelter:true,fill:2.194})
 }
}
