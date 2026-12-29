import * as T from 'three';
import {random} from './sky.js';

// From the notebook passed between the tables. The drawings are in ink
// on the paper itself. There is no pop-up reader or list to complete.
export const notes=[
 {tag:'THE GARDEN',mark:'04 + 04',date:'12   MAY',
  title:'四棵树',
  lines:['旧船票背面是我爸的字。','','“下了船，一直走。','  看见四棵树就到了。”','','我数了三遍。','这里明明有八棵。'],
  answer:['后来那四棵也是他种的。','我帮着挖的坑。'],by:'每周四来浇水的那个人'},
 {tag:'REFLECTED LIGHT',mark:'18 / 07',date:'03   JUL',
  title:'绕了一点路',
  lines:['小时候，每天傍晚，','我家饭桌上都有一道斜光。','','金塔盖到窗户那么高的时候，','那道光就没了。','','昨晚，它又落在了桌上。'],
  answer:['这回是从河对岸，','经你的窗子，绕了一点路。'],by:'桥南，四楼'},
 {tag:'THE LONG WAY',mark:'POST  08',date:'21   AUG',
  title:'慢慢回家',
  lines:['我问随身助手小弥，','回旧港，哪条路最远？','','它头一次帮我查这个。','列了三条，','还标出了每条路上','能坐着看日落的地方。'],
  answer:['后来一班邮车过去，','又一班过去。面包吃完了。'],by:'红伞底下的常客'}
];
const paper='#f3e5c5',ink='#303440',teal='#275859',rust='#a65131',gold='#c49053';
const tau=Math.PI*2;
function folio(page){
 const w=768,h=1096,cv=document.createElement('canvas');cv.width=w;cv.height=h;
 const p=cv.getContext('2d'),r=random(71931+page*127),n=page>>1,item=notes[n];
 const text=(t,x,y,size,f='Georgia',col=ink,align='left')=>{
    p.font=size+'px '+f;p.textAlign=align;p.fillStyle=col;
    if(f.includes('KaiTi')){p.save();p.strokeStyle=col;p.lineWidth=.789;p.lineJoin='round';p.strokeText(t,x,y);p.restore()}
    p.fillText(t,x,y)
 };
 const path=(pts,col=teal,size=3,fill=null,close=false)=>{
    p.beginPath();for(const [x,y]of pts)p.lineTo(x,y);if(close)p.closePath();
    if(fill){p.fillStyle=fill;p.fill()}
    if(col){p.strokeStyle=col;p.lineWidth=size;p.stroke()}
 };
 const line=(x,y,X,Y,c=teal,d=2)=>path([[x,y],[X,Y]],c,d);
 const oval=(x,y,a,b,c=teal,d=3,fill=null,t=0)=>{
    p.beginPath();p.ellipse(x,y,a,b,t,0,tau);
    if(fill){p.fillStyle=fill;p.fill()}
    if(c){p.strokeStyle=c;p.lineWidth=d;p.stroke()}
 };
 const sq=(x,y,a,b,c=teal)=>{p.fillStyle=c;p.fillRect(x,y,a,b)};
 const stamp=(x,y)=>{
    p.save();p.translate(x,y);p.rotate(-.193);
    oval(0,0,77,77,rust,4);oval(0,0,68,68,rust,1.7);
    for(let i=0;i<8;i++){
       p.rotate(tau/8);line(0,62,0,68,rust,2)
    }
    line(-53,-17,53,-17,rust,2);line(-53,19,53,19,rust,2);
    text(item.date,0,10,26,'Georgia',rust,'center');
    text('AURORA',0,-31,16,'Georgia',rust,'center');
    text('QUAY',0,47,16,'Georgia',rust,'center');
    for(let i=0;i<4;i++){
       const u=Array.from({length:64},(_,j)=>[69+j*1.672,16*i-28+7*Math.sin(.088*j)]);
       path(u,rust,2)
    }
    p.restore()
 };
 function leafage(x,y,s){
    p.save();p.translate(x,y);p.scale(s,s);
    const t=11*r();
    line(0,10,t,-119,ink,4);
    for(let i=0;i<10;i++){
       const v=i%2?1:-1,q=i/10,u=v*(38-21*q+24*r()),d=-72-65*q-r()*28;
       line(t*q,-94*q-18,u,d,teal,2);
       for(let j=0;j<9;j++)oval(u+47*r()-23,d+42*r()-21,4+r()*10,4+r()*8,null,0,r()<.46?'#21565361':'#7683525e')
    }
    p.restore()
 }
 function tower(){
    // The ring hangs off the tall, elliptical west tower across the inlet.
    oval(217,382,93,93,null,0,'#dd8d4c69');
    for(let j=0;j<19;j++){
       const x=77+j*31,h=64+r()*105;
       path([[x,651],[x,651-h],[x+23,651-h],[x+23,651]],'#38716d77',2,'#60a1a124');
    }
    for(let j=0;j<6;j++){
       const x=402+j*16;
       line(x,637,x+6,263+Math.abs(3-j)*8,teal,2+j%2*2)
    }
    oval(447,337,125,27,teal,4,null,.17);
    oval(447,341,125,27,teal,2,null,.17);
    path([[375,639],[389,286],[433,237],[468,244],[508,300],[523,638]],ink,5,'#6689804d');
    path([[373,641],[399,289],[449,245],[468,247],[472,641]],rust,2);
    for(let j=0;j<10;j++)line(394,382+j*24,469,380+j*24,teal,2);
    line(68,650,700,650,teal,4);
    for(let i=0;i<39;i++){
       const x=344+146*r(),z=654+r()*100;line(x,z,x+22+r()*76,z,r()<.39?gold:'#488c884d',2+r()*4)
    }
    path([[186,360],[442,449],[107,709]],rust,5);
    oval(442,449,9,9,null,0,rust)
 }
 function tram(){
    path([[84,483],[97,405],[153,366],[619,366],[663,417],[674,643],[87,643]],ink,5,'#b152363e',true);
    for(let j=0;j<5;j++){
       const x=j===4?556:115+j*108;
       path([[x,425],[x+86,425],[x+86,531],[x,531]],teal,5,'#31807c38',true);
       line(x+43,425,x+43,530,teal,2);
       line(x,448,x+86,448,teal,2)
    }
    sq(110,549,535,44,'#9b433ab8');line(123,620,654,620,rust,4);
    sq(284,544,198,63,teal);text('P O S T   08',381,586,32,'Georgia',paper,'center');
    for(let x of [177,234,534,594]){
       oval(x,656,24,24,ink,4,'#214344a9');oval(x,656,9,9,paper,2)
    }
    for(let x of [187,557]){
       sq(x,334,64,29,'#25676986');line(x-10,334,x+71,334,ink,4)
    }
    line(66,682,709,682,teal,5);
    for(let i=0;i<9;i++)line(349,695+i*8,581+81*r(),695+i*8,'#77413963',2)
 }
 p.lineCap='round';p.lineJoin='round';
 const grad=p.createLinearGradient(0,0,w,h);
 grad.addColorStop(0,'#ead6ab');grad.addColorStop(.41,'#f7ebcf');grad.addColorStop(1,'#f0dcad');
 p.fillStyle=grad;p.fillRect(0,0,w,h);
 for(let j=0;j<26000;j++)sq(w*r(),h*r(),.4+2.4*r(),.4+2.4*r(),r()<.54?'#623a1a0d':'#ffffff35');
 line(59,77,709,77,'#83664999');line(59,1017,709,1017,'#83664999');
 text('A U R O R A    /    '+item.tag,61,56,20,'Georgia',teal);
 text('Nº  '+String(page+12),706,56,21,'Georgia',rust,'right');
 if(page%2===0){
    text('0'+(1+n),66,175,82,'Georgia',rust);
    text(item.mark,696,169,38,'Georgia',teal,'right');
    if(n===0){
       p.save();p.translate(25,-4);p.rotate(.052);
       sq(94,235,571,172,'#e1bf855e');p.strokeStyle='#6f6047';p.lineWidth=3;p.strokeRect(94,235,571,172);
       text('S T A R L I N G',123,291,35,'Georgia',ink);text('F E R R Y   •   O N E   W A Y',123,365,18,'Georgia',teal);
       text('2 1 7',549,341,37,'Georgia',ink);
       p.setLineDash([7,8]);line(502,238,502,399,ink,1.6);p.setLineDash([]);
       p.restore();
       for(let i=0;i<4;i++){
          leafage(108+i*103,657-i*9,.737+.27*r());
          leafage(337+i*103,796-i*12,.697+.27*r())
       }
       path([[72,670],[493,623],[696,725]],teal,3);
       path([[75,676],[291,813],[702,755]],teal,3)
    }else if(n===1)tower();else tram();
    p.save();p.translate(66,860);p.rotate(-.034);
    text(item.title,0,35,59,'STKaiti,KaiTi,serif',ink);p.restore();
    text('R I V E R   N O T E S     /     T I D E F A L L',64,972,17,'Georgia',teal);
    stamp(550,884)
 }else{
    const face='STKaiti,KaiTi,"Microsoft YaHei",serif';
    for(let j=0;j<12;j++)line(61,190+j*69,711,190+j*69,'#8e784639',1.4);
    p.save();p.translate(77,178);p.rotate(-.016);
    for(const [j,s] of item.lines.entries())text(s,0,j*69,43,face,'#101d24');
    p.restore();
    p.save();p.translate(93,742);p.rotate(.025);
    text(item.answer[0],0,0,40,face,'#133e42');text(item.answer[1],0,64,40,face,'#133e42');
    text('— '+item.by,584,165,34,'KaiTi,STKaiti,serif',rust,'right');
    p.restore()
 }
 const texture=new T.CanvasTexture(cv);
 texture.anisotropy=6;texture.name='Guestbook '+page;
 return texture
}
export const guestLeaves=()=>notes.flatMap((_,n)=>[folio(2*n),folio(2*n+1)]);
