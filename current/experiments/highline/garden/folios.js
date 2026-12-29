// Bindings and fittings are dimensioned in metres. Cloth boards, the paper
// block and the spine are separate on every volume one can pick up and read.
import {Draw,wood,cloth,bronze,porcelain,glow,linear,rng} from '../kit.js';
import {frame,ellipsoid,lathe} from '../detail.js';
import {plaque,starMark} from '../letter.js';
import {colours as C} from './base.js';
import {arc,disk,petal,practical} from './mould.js';
const {cos,sin,PI,max,min,floor,hypot}=Math;
const boards=[0x8d4232,0xe8c08a,0xc9894e,0x28403f,0x456664,0x263b4e,0xb56549,0x473338,0xa9976d,0x8f995a,0xe6d2bb,0xbd7434,0x45636b,0x554335,0x2e4366,0xb5ad8e,0x39574c,0xca7d43];
export const paper=0xeddab6,old=0x653b25,mahogany=0x673d2f,walnut=0x92583b,brass=0xc69757,shade=0x3b2322;
export function folio(g,F,u,y,v,c,w=.235,d=.309,h=.038,a=0){
 const f=frame(...F.at(u,v),F.a+a);
 for(let t of [.003,h-.003])f.box(g,0,y+t,0,w,.006,d,c,cloth);
 f.box(g,-.003,y+.5*h,0,w-.013,h-.009,d-.018,paper);
 f.box(g,-w*.501,y+.5*h,0,.012,h,d,c,cloth);
 return y+h
}
export function pile(g,F,u,y,v,n,rnd,w=.224,d=.293){
 for(let i=0;i<n;i++){
    let s=.917+.146*rnd();
    y=folio(g,F,u+.017*(rnd()-.5),y,v+.028*(rnd()-.5),boards[floor(rnd()*boards.length)],w*s,d*s,.027+.029*rnd(),rnd()*.41-.206)
 }
 return y
}
export function openPage(g,F,u,y,v,k=1,look=.211,drawing=true){
 const A=frame(...F.at(u,v),F.a+look);
 const p=(x,b,z)=>A.p(x*k,y+b*k,z*k);
 for(let s of [-1,1]){
    A.box(g,s*.141*k,y+.004*k,0,.282*k,.008*k,.364*k,0x334946,cloth);
    const pt=(x,z,i=0)=>p(s*x,.024+.132*x+.014*sin(x*11.747)+i,z);
    for(let i=0;i<12;i++){
       let a=i*.0223,b=(i+1)*.0223;
       const face=[pt(a,.171),pt(b,.171),pt(b,-.171),pt(a,-.171)];
       g.polygon(s>0?face:face.reverse(),paper);
       for(let z of [.171,-.171])g.polygon([pt(a,z),pt(b,z),p(s*b,.009,z),p(s*a,.009,z)],0xc8ad88)
    }
    let b=.2676;
    g.polygon([pt(b,-.171),pt(b,.171),p(s*b,.009,.171),p(s*b,.009,-.171)],0xcfb293);
    proofPage(g,s,pt,drawing)
 }
 A.box(g,-.023*k,y+.032*k,.15*k,.022*k,.0028*k,.12*k,0x963931,cloth)
}
// The visible section of a tightly packed shelf. Near rows have cloth banding,
// gilding, room between bindings and cover-first books at intervals.
function row(g,F,u,y,v,w,H,rnd,detailed){
 const end=u+w;let j=0,l=u,series=0,col;
 while(l<end-.044){
    const newSet=series--<=0;
    if(newSet){
       col=boards[floor(rnd()*boards.length)];
       series=rnd()<.236?2+floor(rnd()*5):0
    }
    const cover=rnd()<.083&&end-l>.227;
    const width=cover?.187:min(end-l-.001,.032+.054*rnd()),h=H*(cover?.868:.671+.302*rnd());
    const front=v+.027*rnd()-(j%4===2?.016:0);
    const x=l+width*.5,d=cover?.038:.177+rnd()*.066;
    const A=(a,b,c=front)=>F.p(a,y+b,c),r=l+width;
    g.polygon([A(l,0),A(r,0),A(r,h),A(l,h)],col,cloth);
    g.polygon([A(l,h),A(r,h),A(r,h,front-d),A(l,h,front-d)],cover?col:paper);
    for(let edge of [l,r]){
       g.polygon([A(edge,0),A(edge,h),A(edge,h,front-d),A(edge,0,front-d)],linear(col,.78),cloth)
    }
    if(detailed||j%3===0){
       let text=col===0xe6d2bb||col===0xe8c08a?C.cast:brass;
       const trim=(a,h,t,c)=>{
         const L=x-width*a*.5,R=x+width*a*.5,b=front+.0015;
         g.polygon([A(L,h,b),A(R,h,b),A(R,h+t,b),A(L,h+t,b)],c,bronze)
       };
       if(cover){
          trim(.613,h*.766,.011,text);
          trim(.34,h*.718,.004,text);
          starMark(g,...F.p(x,y+h*.413,front+.003),F.a,.043,text,bronze);
       }else if(rnd()<.63){
          trim(.76,h*.766,.013,text);
          trim(.76,h*.114,.006,text);
          if(detailed)trim(.62,h*.437,.026,col===0xe6d2bb?C.tile:0xe0bd80)
       }else if(detailed){
          trim(.44,h*.47,.077,text)
       }
    }
    l=r+.002+rnd()*.004;j++
 }
}
export function shelf(g,d,F,w,y,h,n,rnd,{step=.372,style=0,tag='',detail=true,base=.532}={}){
 const a=style===1?0x294b49:style===2?0x7e3d30:mahogany,b=style===1?0x3c6058:walnut;
 F.box(g,0,y+h*.5,-.131,w,h,.078,shade,wood);
 for(let k of [-1,1]){
    F.box(g,k*(w*.5-.042),y+h*.5,.038,.083,h,.392,a,wood);
    F.box(g,k*(w*.5-.047),y+h*.5,.234,.04,h-.079,.031,b,wood);
    for(let j of [.117,base,h-.163])F.box(d,k*(w*.5-.044),y+j,.236,.074,.046,.029,brass,bronze)
 }
 F.box(g,0,y+.065,.038,w,.13,.421,old,wood);
 if(base>.238){
    F.box(g,0,y+base*.5,.012,w-.173,base,.379,a,wood);
    for(let i of [-1,1]){
       F.box(d,i*w*.221,y+base*.541,.209,w*.393,base-.182,.019,b,wood);
       F.box(d,i*w*.221,y+base*.541,.223,w*.356,base-.224,.012,a,wood);
       const [x,z]=F.at(i*w*.078,.241);
       ellipsoid(d,x,y+base*.633,z,.021,.021,brass,bronze,6,3)
    }
 }
 for(let j=0;j<=n;j++){
    let Y=y+base+step*j;
    F.box(g,0,Y-.019,.032,w-.146,.038,.352,j===0?b:a,wood);
    F.box(d,0,Y-.013,.211,w-.142,.008,.01,j===0?brass:b,bronze);
    let bay=w-.197;
    if(j===n)continue;
    if(detail&&rnd()<.271&&bay>1.4){
       const k=rnd()<.5?-1:1;
       pile(d,F,k*(bay*.5-.213),Y,.061,3+floor(rnd()*3),rnd,.23,.273);
       row(d,F,-bay*.5+(k<0?.407:0),Y,.149,bay-.407,step-.045,rnd,true)
    }else row(d,F,-bay*.5,Y,.158,bay,step-.046,rnd,detail&&j>0)
 }
 F.box(g,0,y+h-.137,.04,w,.183,.39,a,wood);
 F.box(g,0,y+h-.04,.05,w+.006,.077,.431,b,wood);
 F.box(d,0,y+h-.076,.266,w,.009,.013,brass,bronze);
 if(tag)plaque(d,...F.p(0,y+h-.192,.251),F.a,tag,.071,{color:C.limestone,mat:porcelain,space:3.1,weight:.088})
}

// Letterpress on bowed paper. A word is a separate ink run on the local
// paper, split at the ribs of the curve so plates do not disappear into it.
function proofPage(g,s,pt,illustrated){
 const ink=0x5d4436,brick=0x934129,sea=0x264345;
 const sheet=(u,a,v,b,l,c)=>{
    let n=Math.ceil((v-u)/.017);
    for(let j=0;j<n;j++){
       let U=u+(v-u)*j/n,V=u+(v-u)*(j+1)/n;
       let quad=[pt(U,a,l),pt(V,a,l),pt(V,b,l),pt(U,b,l)];
       g.polygon(s>0?quad.reverse():quad,c)
    }
 };
 const band=(h1,h2,T,b,l,c)=>{
    let n=22;
    for(let j=0;j<n;j++){
       let u=h1+(h2-h1)*j/n,v=h1+(h2-h1)*(j+1)/n;
       g.polygon([pt(u,T(u),l),pt(u,b,l),pt(v,b,l),pt(v,T(v),l)],c)
    }
 };
 const m0=[.817,.78,.924,.923,.721,.862,.851,.486];
 const rnd=rng(97155);
 const bars=(t,n,x0,x1,advance,colour)=>{
    for(let i=0;i<n;i++){
       const a=t+i*advance;
       let x=x0,l=m0[i%8]*(x1-x0);
       while(x<l+x0-.006){
          const w=min(.007+rnd()*.031,l+x0-x);
          sheet(x,a,x+w,a+.0018,.00107,colour);
          x+=w+.0038+rnd()*.002
       }
    }
 };
 // Short, raised strokes use the same curved baseline as the paragraph.
 const legend=(line,z,h,colour)=>{
    let font=new Draw('ink');
    plaque(font,0,0,0,0,line,h,{space:3.74,weight:.101,color:colour,mat:0});
    for(let k=0;k<font.i.length;k+=3){
       const line=[];
       for(let m=0;m<3;m++){
          let a=3*font.i[k+m];
          line.push(pt(.134+s*font.p[a],z-font.p[a+1],.0016+font.p[a+2]))
       }
       g.polygon(line,colour)
    }
 };
 if(s<0||!illustrated){
    legend(illustrated?'SONNET':'MAREA',-.105,.021,ink);
    sheet(.067,-.091,.201,-.089,.001,brick);
    bars(-.073,7,.032,.243,.0121,ink);
    bars(.024,9,.032,.243,.0121,ink);
    sheet(.115,.145,.153,.147,.001,brick)
 }else{
    sheet(.024,-.144,.245,.041,.0011,ink);
    sheet(.027,-.141,.242,.038,.0018,0x6e877a);
    band(.028,.241,x=>-.016-.14*Math.sqrt(max(0,1.-((x-.17)/.145)**2))*.777,.02,.0021,0xb7ac86);
    band(.028,.241,x=>-.008+.013*cos(x*50)+.004*sin(x*260),.025,.00246,0x5a726d);
    for(let i=0;i<17;i++){
       let u=.029+i*.0125,w=.009+rnd()*.002;
       sheet(u,-.002-.021*rnd(),u+w,.019,.00284,i%3?0x415357:0x805a36)
    }
    sheet(.062,-.083,.088,.012,.003,0x50372c);
    sheet(.071,-.11,.084,.014,.0033,ink);
    for(let i=0;i<3;i++)sheet(.068+i*.006,-.079,.07+i*.006,.009,.00362,0xc09156);
    sheet(.028,.019,.241,.037,.0039,sea);
    for(let i=0;i<4;i++)sheet(.063-.008*rnd(),.02+.004*i,.082+.021*rnd(),.022+.004*i,.0042,0xd49b4f);
    legend('MERIDIAN',.068,.014,brick);
    bars(.084,5,.035,.244,.0117,ink)
 }
}
