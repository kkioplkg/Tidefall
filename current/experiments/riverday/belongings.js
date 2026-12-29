// Personal objects are built once per frontage, using the same small set of
// shapes. Desk items and painted lettering drop out at reading distance.
import {bronze,wood,slate,cloth,porcelain,plant,linear} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {brass,oak,ink,paper,size} from './streetkit.js';
const {PI,cos,sin}=Math,TAU=2*PI;
const red=0xb14538,leather=0x713828,leaf=0x47724b,deep=0x182729,linen=0xf6e7ce;
const bookColors=[0x284f57,0x9c4932,0x526b84,0xba8652,0x59725a,0x6d3441];
export function books(q,x,y,z,w,rows=1,seed=1){
 const {trim,bit}=q;
 for(let j=0;j<rows;j++){
    const b=y+j*.365;
    trim(x,b,z,w,.044,.29,oak,wood);
    const n=Math.max(1,Math.round(w/.074)),pitch=(w-.066)/n;
    for(let i=0;i<n;i++){
       const k=i+j*7+seed;
       if(k%17===0)continue;
       const u=x+(i-(n-1)*.5)*pitch,h=.195+.105*(.5+.5*sin(k*72.29));
       trim(u,b+.023+h*.5,z,pitch*.919,h,.146+.021*(k%3),bookColors[(k*5+j)%6],cloth);
       if(k%3===0)bit(u,b+h*.716,z+.078,.036,.012,.014,paper,porcelain)
    }
 }
}
export function pot(q,x,y,z,r=.138,colour=0xb9714e,flowers=true){
 const {post,line,tiny,detail,pt}=q,g=r>.17?detail:tiny;
 post(x,y,z,r*1.41,.71*r,colour,porcelain,9,r,g);
 post(x,y+1.27*r,z,r*.23,r*1.064,colour,porcelain,9,r*1.064,g);
 post(x,y+1.493*r,z,r*.026,r*.94,0x493125,4,9,r*.94,g);
 for(let i=0;i<10;i++){
    const a=i*2.39,H=1.87*r+r*1.24*(.5+.5*sin(i*4.27)),w=r*(.81+.56*cos(i*9.2));
    const u=x+cos(a)*w,v=z+sin(a)*w,h=y+H;
    line([x,y+1.3*r,z],[u,h,v],r*.243,i%3?leaf:0x83a65c,plant,5,.003,g);
    if(flowers&&i%3===1)ellipsoid(g,...pt(u,h,v),.221*r,.221*r,i%2?0xffc987:0xeaa5a3,cloth,5,3)
 }
}
export function trough(q,w=1.38,color=oak){
 const {trim,stop}=q;
 trim(0,.206,0,w,.41,.436,color,wood);
 for(let h of [.052,.377])trim(0,h,0,w+.028,.045,.47,brass,bronze);
 const n=Math.max(2,Math.floor(w/.269));
 for(let i=0;i<n;i++)pot(q,(i-(n-1)*.5)*w/n,.285,0,.154,color,i%4!==0);
 stop(0,0,w,.45,'花箱')
}
export function desk(q,kind,c=linen){
 const {bit:B,line,post,tiny,pt}=q;
 const pin=(a,b,r,col=ink,m=bronze)=>line(a,b,r,col,m,5,r,tiny);
 const disc=(x,h,z,t,r,col=c,r1=r)=>post(x,h,z,t,r,col,porcelain,12,r1,tiny);
 const oval=(x,h,z,r,t,col)=>ellipsoid(tiny,...pt(x,h,z),r,t,col,porcelain,9,5);
 if(kind==='cup'||kind==='pot'){
    const teapot=kind==='pot';
    if(teapot){
       oval(0,.098,0,.105,.087,c);disc(0,.172,0,.014,.056,brass);disc(0,.186,0,.021,.014,brass);
       line([-.058,.065,0],[-.181,.164,0],.041,c,porcelain,8,.014,tiny)
    }else{
       disc(0,.006,0,.011,.079,c,.085);disc(0,.017,0,.084,.036,c,.047);
       disc(0,.101,0,.002,.041,0x432a24)
    }
    const r=teapot?.085:.041,h=teapot?.096:.057;
    let prev;
    for(let i=0;i<=7;i++){
       const a=PI*(i/7-.5),p=[r+cos(a)*r*.73,h+sin(a)*r*.68,0];
       if(prev)pin(prev,p,teapot?.009:.005,c,porcelain);
       prev=p
    }
 }else if(kind==='flowers'){
    disc(0,0,0,.109,.059,0x397475,.046);disc(0,.108,0,.068,.047,0x6d8c87,.021);
    for(let i=0;i<5;i++){
       const x=.063*cos(i*2.4),z=.063*sin(i*2.4),h=.276+.063*sin(i*5);
       pin([0,.149,0],[x,h,z],.004,leaf);oval(x,h,z,.022,.026,i%2?red:0xffc967)
    }
 }else if(kind==='book'){
    B(0,.004,0,.188,.008,.255,c,cloth);B(0,.026,0,.181,.036,.249,paper);
    B(0,.048,0,.188,.008,.255,c,cloth);B(-.013,.053,-.049,.097,.002,.021,brass)
 }else if(kind==='news'){
    B(0,.008,0,.303,.016,.382,paper);B(0,.017,-.139,.264,.002,.041,ink);
    for(let i=0;i<11;i++)for(let j of [-1,1])B(.067*j,.017,i*.021-.074,.106,.001,.006,0x887564)
 }else if(kind==='chess'){
    B(0,.018,0,.396,.036,.396,leather,wood);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
       const x=(i-3.5)*.046,z=(j-3.5)*.046;
       B(x,.038,z,.046,.004,.046,(i+j)%2?0x634438:paper);
       if((j<2||j>5)&&(i+j)%3!==1){
          const k=j<2?ink:linen;
          disc(x,.04,z,.046,.017,k,.008);oval(x,.086,z,.013,.016,k)
       }
    }
 }else if(kind==='glasses'){
    for(let side of [-1,1]){
       let last;
       for(let i=0;i<=12;i++){
          const a=TAU*i/12,next=[side*.034+.029*cos(a),.011,.021*sin(a)];
          if(last)pin(last,next,.0021);
          last=next
       }
       pin([side*.063,.012,0],[side*.05,.006,-.109],.0024)
    }
    pin([-.01,.01,0],[.01,.01,0],.0022)
 }else if(kind==='gloves'){
    for(let s of [-1,1]){
       B(.06*s,.012,0,.088,.024,.109,leather,cloth);
       for(let i=0;i<4;i++)B(.06*s+(i-1.5)*.021,.011,-.086,.019,.019,.083-.007*i,leather,cloth);
       B(.113*s,.01,-.023,.027,.023,.049,leather,cloth,-s*.37)
    }
 }else throw Error('Unknown desk object '+kind)
}
export function lamp(q,x,y,z,hours,color=0xd9a75e,s=.55){
 const {post,light,bulb}=q;
 post(x,y,z,s*.062,s*.214,brass,bronze,12);
 post(x,y+s*.04,z,s*.721,s*.023,brass,bronze,8);
 post(x,y+s*.67,z,s*.366,s*.327,color,cloth,16,s*.187);
 bulb(x,y+s*.65,z,.392*s,.048*s,.392*s,hours,0xffde92);
 post(x,y+s*1.026,z,s*.061,s*.037,brass,bronze,8);
 light(x,y+s*.593,z,2.57,2.66,0xffbf6e,hours)
}
export function windowThings(q,style,w=1.15,h=1.74,c=paper){
 const {trim:B,bit,line,pt,tiny}=q;
 if(['open','half','drawn'].includes(style)){
    const width=w*({open:.172,half:.311,drawn:.493})[style],n=Math.ceil(width/.063);
    for(let s of [-1,1])for(let i=0;i<n;i++){
       const col=i%2?linear(c,.79):c;
       B((w*.5-(i+.5)*width/n)*s,h*.5,-.068+.027*(i%2),width/n+.008,h-.034,.045,col,cloth)
    }
 }else if(style==='blinds'){
    for(let i=.039;i<h;i+=.068)B(0,i,-.061,w,.048,.034,c,wood)
 }else if(style==='plant')pot(q,0,.001,0,.113);
 else if(style==='cat'){
    const cat=(x,y,z,r,t,col=c)=>ellipsoid(tiny,...pt(x,y,z),r,t,col,cloth,9,5);
    cat(0,.144,0,.11,.155);cat(.041,.32,.028,.091,.084);
    for(let s of [-1,1]){
       line([.041+s*.059,.357,.021],[.045+s*.072,.442,.011],.037,c,cloth,6,.002,tiny);
       cat(.041+s*.031,.33,.107,.011,.012,ink)
    }
    line([-.047,.064,.023],[-.231,.054,.067],.022,c,cloth,6,.015,tiny)
 }else if(style==='towel'){
    B(0,h*.31,-.004,w*.74,.642*h,.033,c,cloth);
    for(let i of [.07,.115])bit(0,i,0,w*.736,.021,.039,red,cloth)
 }else if(style==='drawing'){
    bit(0,0,0,.317,.244,.004,paper);bit(0,-.042,.004,.122,.091,.003,0x5798ae);
    for(let s of [-1,1])line([s*.091,-.001,.005],[0,.069,.005],.009,red,cloth,5,.009,tiny);
    bit(-.013,-.057,.008,.042,.055,.004,ink);bit(.097,.076,.009,.042,.037,.006,0xf5ad51)
 }
}

// Grounded street furniture. The feed is a list of [name,x,z,rotation] or
// an automatically spaced strip. Keep the furnished zone off the door axis.
export function bench(q,{length=size('bench'),sit='坐一会儿',c=oak,occupied=false}={}){
 const {trim:B,stop,line}=q,h=size('seat');
 for(let i=-2;i<=2;i++)B(0,h-.027,i*.096,length,.052,.082,c,wood);
 for(let i=0;i<3;i++)B(0,h+.137+i*.119,-.229-.015*i,length,.096,.048,c,wood);
 for(let s of [-1,1]){
    const a=s*(length*.5-.198);
    B(a,h-.073,0,.066,.067,.546,ink,49);
    for(let t of [-1,1])line([a,.012,t*.235],[a,h-.069,t*.159],.036,ink,49);
    line([a,.361,-.188],[a,h+.461,-.307],.028,ink,49);
    line([a,.39,.157],[a,.659,.152],.021,brass);
    B(a,.667,-.047,.066,.054,.46,brass,bronze)
 }
 stop(0,0,length,.57,'长椅');
 if(sit)q.sit(occupied?.395:0,.036,sit);
}
export function streetLamp(q,h=size('lamp'),color=ink){
 const {post,light,stop,bulb,trim:B,line}=q;
 post(0,.01,0,h-.19,.062,color,49,10,.039);
 post(0,0,0,.441,.13,color,49,10,.096);
 for(let y of [.025,.432,h-.73,h-.35])post(0,y,0,.047,y<1?.144:.081,brass,bronze,12);
 if(q.K.old){
    post(0,h-.762,0,.098,.109,ink,49,8,.23);
    bulb(0,h-.443,0,.275,.472,.275,[0,24],0xffda95);
    for(let i of [-1,1])for(let j of [-1,1])line([i*.134,h-.69,j*.134],[i*.174,h-.193,j*.174],.016,ink,49);
    post(0,h-.201,0,.196,.344,color,49,4,.052)
 }else{
    B(0,h-.18,.278,.127,.078,.71,color,49);
    B(0,h-.129,.51,.248,.084,.531,brass,bronze);
    bulb(0,h-.217,.523,.182,.077,.414,[0,24],0xffe4b9)
 }
 light(0,h-.473,.34,4.4,6.8,0xffd4a1);
 stop(0,0,.28,.28,'路灯')
}
export function bicycle(q,paint=red,scooter=false){
 const {line,post,trim,stop}=q,r=scooter?.101:.326,d=scooter?.431:.523;
 for(let s of [-1,1]){
    for(let k=0;k<20;k++){
       const pt=t=>[d*s+r*cos(t),r+.014+r*sin(t),0],a=TAU*k/20;
       line(pt(a),pt(a+TAU/20),scooter?.026:.019,deep,49,5);
       if(k%2===0&&!scooter)line([s*d,r+.014,0],pt(a),.0035,0xbac1be,49,4)
    }
 }
 const fork=[d-.127,1.006,0];
 line([d,r,0],fork,.023,paint,49);
 line([fork[0],1.008,-.229],[fork[0],1.008,.229],.019,ink,49);
 if(scooter)trim(0,.136,0,.874,.053,.153,paint,49);
 else{
    const pedals=[-.063,.296,.006],seat=[-.172,.928,0],nose=[.42,.747,0];
    for(const [a,b] of [[[-d,r,0],seat],[seat,pedals],[[-d,r,0],pedals],[pedals,nose],[[-.148,.746,0],nose]])
       line(a,b,.019,paint,49);
    trim(-.173,.94,0,.251,.047,.147,leather,cloth);
    line([-.149,.207,-.13],[.018,.363,.13],.014,ink,49);
    for(let i of [-1,1])trim(i*.084-.067,.294+i*.087,.125*i,.104,.022,.106,deep,49);
    trim(.45,.846,0,.15,.125,.021,paper,bronze)
 }
 stop(0,0,2*(d+r),.4,scooter?'滑板车':'自行车')
}
export function treeGrate(q,r=.867){
 const {trim:B,post,stop}=q;
 B(0,.012,0,2*r,.042,2*r,ink,49);
 for(let k=-8;k<=8;k++){
    const v=k*r/9;
    for(let s of [-1,1])B(v,.042,s*r*.561,.029,.032,r*.873,0x736858,49)
 }
 post(0,.049,0,.031,r*.427,brass,bronze,16);
 post(0,.071,0,.024,r*.39,0x413629,slate,16);
 stop(0,0,r*.67,r*.67,'树池')
}
export function fitting(q,kind,label=''){
 const {trim:B,post,stop,type,bit,pt,detail,line}=q;
 if(kind==='bench')bench(q);
 else if(kind==='lamp')streetLamp(q);
 else if(kind==='grate')treeGrate(q);
 else if(kind==='bike'||kind==='scooter')bicycle(q,0x477679,kind==='scooter');
 else if(kind==='planter')trough(q);
 else if(kind==='stand'){
    for(let s of [-1,1])for(let w of [-1,1])
       line([w*.302,.016,s*.298],[w*.302,1.049,0],.021,oak,wood);
    B(0,.571,0,.614,.846,.098,oak,wood);
    B(0,.571,.055,.559,.778,.014,ink,slate);
    type(0,.746,.07,label||'TODAY',.107,.47,{metal:true,color:paper,font:'brush'});
    for(let i=0;i<4;i++)bit(0,.345+i*.079,.069,.267+.071*sin(5*i),.012,.005,paper);
    stop(0,0,.6,.52,'今日菜单')
 }else if(kind==='rack'){
    for(let i=-1;i<=1;i++){
       const x=i*.623;
       for(let z of [-.362,.362])post(x,.006,z,.694,.023,0xabaca5,49,8);
       B(x,.707,0,.048,.057,.776,0xabaca5,49)
    }
    stop(0,0,1.326,.822,'车架')
 }else if(kind==='clock'){
    post(0,0,0,2.765,.049,ink,49,10);stop(0,0,.19,.19,'街钟');
    for(let i=0;i<2;i++){
       const side=i?.067:0;
       line([0,2.811,side-.121],[0,2.811,side+.066],i?.327:.38,i?paper:ink,49,24);
    }
    for(let i=0;i<12;i++)B(sin(TAU*i/12)*.279,2.811+cos(TAU*i/12)*.279,.149,.026,.032,.027,ink);
    for(const h of [true,false]){
       const hand=q.p.group('Street clock hand');
       const l=h?.147:.233;
       const bar=new detail.constructor('Clock');
       bar.box(0,l*.5,0,h?.026:.015,l,.012,ink,49);
       hand.position.set(...pt(0,2.811,h?.18:.195));hand.rotation.order='YXZ';hand.rotation.y=q.F.a;
       q.p.add(bar,{parent:hand,layer:false,cast:false});
       q.p.ticks.push(clock=>{
          hand.visible=q.p.camera.position.distanceToSquared(hand.position)<85**2;
          hand.rotation.z=-TAU*clock.m/(h?720:60)
       })
    }
 }else if(kind==='manhole'){
    post(0,.006,0,.021,.361,ink,49,18);
    for(let i=-4;i<=4;i++)B(0,.029,i*.062,.631-.021*i*i,.009,.022,0x706252,49)
 }else if(kind==='hydrant'||kind==='tap'){
    const fire=kind==='hydrant',c=fire?red:0x507567,h=fire?.59:.91;
    post(0,0,0,h,.107,c,49,12);post(0,h,0,.108,.151,c,49,12,.052);
    B(0,h*.714,0,.361,.104,.124,brass,bronze);
    if(!fire)post(0,h,.14,.062,.173,0xc0b998,49,12,.226);
    stop(0,0,.38,.34,fire?'消防栓':'饮水处')
 }else if(kind==='bin'||kind==='papers'||kind==='return'){
    const c=kind==='bin'?ink:kind==='return'?0x36645c:0x25527b;
    B(0,.51,0,.612,1.02,.492,c,49);B(0,1.024,0,.652,.052,.536,brass,bronze);
    B(0,.83,.251,.47,.114,.035,deep);B(0,.902,.271,.487,.032,.115,brass,bronze);
    if(kind!=='bin')type(0,.546,.26,label||(kind==='return'?'BOOKS':'PRESS'),.095,.491,{metal:true,color:paper});
    stop(0,0,.626,.51,kind==='return'?'还书箱':'街边设施')
 }else if(kind==='notice'){
    for(let s of [-.71,.71])B(s,1.134,0,.085,2.25,.082,ink,49);
    B(0,1.377,0,1.677,1.287,.164,oak,wood);
    B(0,1.377,.084,1.571,1.183,.036,0x395d52);
    B(0,2.093,.057,1.808,.116,.471,ink,49);
    type(0,1.758,.112,label||'RIVER CLUB',.115,1.274,{metal:true});
    for(let i=0;i<6;i++){
       const x=i%3*.479-.479,y=1.066+.431*(i%2);
       B(x,y,.113,.363,.384,.013,i%3===1?0xd8c694:paper);
       for(let j=0;j<5;j++)bit(x,y+.047*j-.115,.121,.256,.013,.005,0x786e64)
    }
    stop(0,0,1.63,.24,'公告栏')
 }else if(kind==='milk'){
    B(0,.121,0,.388,.244,.293,oak,wood);
    for(let i of [-1,1]){
       post(i*.088,.234,0,.111,.065,linen,porcelain,8,.038);
       post(i*.088,.343,0,.027,.043,i>0?red:ink,49,8)
    }
    stop(0,0,.4,.3,'奶箱')
 }else if(kind==='umbrella'){
    post(0,0,0,.503,.106,0x37616b,porcelain,10,.142);
    for(let i of [-1,1]){
       line([0,.117,0],[i*.131,.936,0],.014,oak,wood);
       line([0,.285,0],[i*.083,.766,0],.046,i===1?red:ink,cloth,7,.072)
    }
    stop(0,0,.249,.25,'伞桶')
 }else throw Error('Unknown street item '+kind)
}
