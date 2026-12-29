// PASSAGE IRIS — iron ribs added to the masonry customs hall in year 42.
// The passage and the public winter garden are two independent storeys.
import * as T from 'three';
import {Draw,wood,bronze,glow,slate,porcelain,brick,leaded,linear} from '../kit.js';
import {frame} from '../detail.js';
import {X,Z,N,S,D,door,main,shop,ceil,posts} from './floor.js';
import {ground as y} from './plan.js';
import {rect,colours as C} from './base.js';
import {fill,disk,bow,curve,practical,irisMark,arc,rim,strand,petal} from './mould.js';
import {floorTiles} from './mosaic.js';
import {visitors} from './neighbours.js';
import {theatre} from './album.js';
import {irisGlaze} from './glaze.js';
import {showWindows} from './shop.js';
const {PI,sin,cos,abs,sqrt,min,max}=Math;
const plaster=0xead7bd,haze=0xb69879,stone=0xcbb091,red=0x845340,
 ink=0x203c38,green=0x32514a,tile=0x4a776a,light=0xffd18a;
const spring=y+5.667,span=main-.193,rise=2.61,keystone=spring+rise;
const talc=linear(0xffddac,1.726),cloud=linear(0xf8f2d4,.572),celadon=linear(0x86bfc1,.584);
const unit=(x,z)=>frame(x,z,0);
function column(g,d,s,z){
 const x=X+s*main;
 const f=frame(x,z,-s*PI/2);
 const pack=(b,u,w,t,c,k=porcelain)=>f.box(g,0,y+.5*(u+b),0,w,u-b,t,c,k);
 pack(.001,.219,1.284,.909,ink);
 pack(.219,.322,1.251,.887,green);pack(.322,.352,1.228,.861,C.brass,bronze);
 pack(.352,.895,1.158,.801,0x597068);
 pack(.895,1.015,1.209,.818,tile);pack(1.015,1.121,1.245,.862,plaster);
 pack(1.121,1.156,1.222,.859,C.brass,bronze);pack(1.156,3.314,1.158,.797,stone);
 pack(3.314,3.432,1.227,.846,haze);pack(3.432,3.56,1.386,.971,plaster);
 pack(3.56,3.659,1.295,.904,red);pack(3.659,3.679,1.341,.94,C.brass,bronze);
 pack(3.679,5.173,1.201,.801,plaster);pack(5.173,5.272,1.263,.849,stone);
 pack(5.272,5.458,1.386,.994,plaster);pack(5.458,5.493,1.412,1.069,C.brass,bronze);
 pack(5.493,5.682,1.473,1.164,tile);
 // Two slim cast-iron half columns and a fluted earthenware pier.
 for(let i of [-1,1]){
    const [a,b]=f.at(i*.413,.402);
    g.stick(a,y+1.161,b,2.155,.093,plaster,porcelain,10,.075);
    d.stick(a,y+1.173,b,.155,.113,haze,porcelain,10,.089);
    d.stick(a,y+3.147,b,.102,.077,C.brass,bronze,10,.121);
    d.stick(a,y+3.252,b,.061,.119,plaster,porcelain,10);
    const [c,t]=f.at(i*.57,.379);
    g.stick(c,y+3.678,t,1.493,.083,green,bronze,9);
    for(let j=0;j<7;j++)f.box(d,i*.441,y+1.256+j*.305,.025,.295,.014,.779,haze);
 }
 for(let j=-1;j<2;j++)f.box(d,j*.177,y+.615,.408,.144,.402,.036,green,porcelain);
 f.box(g,0,y+2.132,.406,.466,1.797,.042,plaster,porcelain);
 f.box(d,0,y+2.132,.431,.368,1.702,.014,red,porcelain);
 f.box(d,0,y+2.132,.442,.326,1.656,.013,tile,porcelain);
 for(let i of [-1,1]){
   petal(d,f,0,y+1.529,.451,.093,.672,.206*i,C.brass,bronze,9);
   petal(d,f,0,y+2.869,.451,.093,.672,PI+.206*i,C.brass,bronze,9)
 }
 irisMark(d,f,0,y+4.308,.415,.415,tile,porcelain);
 disk(d,f,0,y+4.371,.409,.522,.582,0,haze,porcelain,18);
 disk(d,f,0,y+4.371,.412,.486,.539,0,0xefe6c6,porcelain,18);
 // High on the pier, a shade of opaline glass.
 const Y=y+2.897;
 f.box(g,0,Y-.014,.551,.121,.537,.228,C.copper,bronze);
 const [u,v]=f.at(0,.751);
 d.stick(u,Y-.413,v,.241,.045,C.brass,bronze,7,.114);
 d.stick(u,Y-.205,v,.021,.152,ink,bronze,8);
 g.stick(u,Y-.184,v,.397,.135,talc,glow,8,.161);
 for(let j=0;j<4;j++){
    const a=PI*.5*j;
    d.pin([u+.133*cos(a),Y-.201,v+.133*sin(a)],[u+.167*cos(a),Y+.222,v+.167*sin(a)],.009,C.copper,bronze,5,.009,false)
 }
 g.stick(u,Y+.213,v,.101,.186,green,bronze,8,.068);
 d.stick(u,Y+.314,v,.085,.038,C.brass,bronze,5,.006);
 practical(g,[u-s*.202,Y-.168,v],1.29,.237)
}
function transom(g,d,s,z,index){
 const f=frame(X+s*main,z,-s*PI/2),w=3.244;
 const Y=y+4.123,H=1.514;
 // Low balcony with individual open arches looking onto the upper shop.
 const beam=bow(w,H,Y,0,26);
 fill(g,f,beam,spring+.315,-.104,.611,stone,porcelain);
 for(let i of [-1,1])f.box(g,i*(w+.288),y+4.755,-.351,.606,2.514,1.09,plaster,porcelain);
 arc(g,f,0,Y,.233,w-.068,H-.071,.171,.226,plaster,porcelain,26);
 arc(d,f,0,Y,.35,w+.104,H+.101,.052,.06,C.brass,bronze,26);
 arc(d,f,0,Y,.289,w+.177,H+.174,.061,.078,tile,porcelain,26);
 for(let j=1;j<13;j++){
    const a=PI*j/13;
    arc(d,f,0,Y,.382,w-.046,H-.049,.126,.019,haze,porcelain,1,a-.0027,a+.0027)
 }
 f.box(g,0,spring-.011,.32,.306,.449,.273,plaster,porcelain);
 f.box(d,0,spring-.047,.481,.119,.189,.083,C.brass,bronze);
 f.box(g,0,y+3.478,-1.762,6.611,.213,4.313,0xb98d61,wood);
 // Lintel, gallery bar and railing in patinated iron.
 for(let [u,w,v,c,k]of [[3.349,.151,.422,haze,porcelain],[3.438,.043,.458,C.brass,bronze],[3.553,.186,.422,plaster,porcelain],[3.672,.053,.34,ink,bronze]])
     f.box(g,0,y+u,v-.167,6.561,w,.527,c,k);
 for(let a of [3.784,4.247,4.344])f.box(g,0,y+a,.198,6.566,.043,.061,a===4.344?C.brass:ink,bronze);
 for(let j=-10;j<=10;j++){
    const u=j*.303;
    f.box(d,u,y+4.013,.198,j%5===0?.052:.023,.656,.038,green,bronze);
    if(j%2===0){
       f.box(d,u,y+4.009,.198,.073,.123,.071,C.brass,bronze);
       for(let i of [-1,1])d.truss(f.p(u,y+3.825,.202),f.p(u+i*.243,y+4.226,.202),.015,.018,green,bronze)
    }
 }
 // The old upper lights behind the balcony have real recesses.
 f.box(g,0,y+4.731,-3.334,6.47,2.497,.253,index%2?0x8f5e4b:0xc99660,wood);
 f.box(g,0,y+5.945,-1.677,6.47,.152,3.536,red,wood);
 for(let i of [-1,1])f.box(g,i*3.294,y+4.737,-1.705,.137,2.471,3.871,haze,brick);
 for(let j=-2;j<=2;j++){
    const u=j*1.186,H0=.651+.951*sqrt(1.-(u/3.187)**2),F=y+3.961;
    f.box(g,u,F+H0*.5,-3.153,1.064,H0,.11,ink,wood);
    f.box(g,u,F+H0*.5,-3.09,.937,H0-.162,.03,(index+j+1)%3?linear(0xffc989,.565):linear(0xa1ccd4,.327),glow);
    f.box(d,u,F+H0*.5,-3.052,.049,H0,.067,green,wood);
    f.box(d,u,F+H0*.5,-3.052,1.055,.046,.067,green,wood)
 }
 if(index===1||index===3){
    // A fanlight of coloured glass over the two end galleries.
    fill(g,f,bow(3.151,1.443,Y,0,26),Y,-.066,0,index===1?celadon:cloud,glow);
    for(let j=1;j<14;j++){
       const a=PI*j/14,c=cos(a),h=sin(a);
       d.truss(f.p(.614*c,Y+.286*h,.022),f.p(3.213*c,Y+1.471*h,.022),.044,.072,ink);
       if(j%2===0){
          const A=3.096*c,B=Y+1.388*h;
          petal(d,f,A,B,.043,.093,.537,Math.atan2(-2.72*c,-1.34*h),tile,porcelain,10)
       }
    }
    for(let t of [.263,.74,.947])arc(d,f,0,Y,.036,3.135*t,1.44*t,.043,.055,t===.74?C.copper:ink,bronze,26);
    f.box(g,0,Y,-.024,6.48,.067,.224,ink,bronze)
 }
}

// The central barrel is enamelled metal backed by a luminous opal diffuser.
// Light is supplied through the utility space above; the orangery is higher.
function barrel(g,d,glass){
 const F=frame(X,Z),xn=38,st=bow(span,rise,spring,0,xn);
 const make=(theta,dr=0,z)=>[X-(span-dr)*cos(theta),spring+(rise-dr)*sin(theta),z];
 for(let j=0;j<5;j++){
    const A=posts[j],B=posts[j+1],m=(A+B)*.5;
    const z0=j===0?A+.36:A,z1=j===4?B-.36:B;
    for(let l=0;l<xn;l++){
       const [p,q]=[st[l],st[l+1]];
       const col=l<4||l>=xn-4?0x497371:l===4||l===xn-5?0xb39369:l%6===0?0xb6c7b4:0xe6dcc1;
       const pos=(x,y,z)=>[X+x,y,z];
       g.polygon([pos(...p,z0),pos(...q,z0),pos(...q,z1),pos(...p,z1)],col,porcelain);
       if(l<1||l>=xn-1)continue;
       if(l%3===1||l===5||l===xn-5||l===xn*.5)
          g.truss(pos(...p,z0),pos(...p,z1),.062,.062,l%3===1?ink:C.copper,bronze);
       if(l>=5&&l<xn-5){
          if(l%3===0)continue;
          let mode=abs(l-xn/2+.5);
          let pattern=mode<2.5||mode>11,amber=mode<6&&j%2;
          for(let i=0;i<6;i++){
            let a=(i+.062)/6,b=(i+.938)/6;
            const z=v=>z0+.112+v*(z1-z0-.224);
            const P=(x,t)=>[X+x[0]*.998,x[1]-.016,z(t)];
            const milk=amber?0xffd399:0xffefd3;
            const k=(i===0||i===5)?mode>10?0x59a199:0xd39766:pattern?0x89b4ae:milk;
            glass.polygon([P(p,a),P(q,a),P(q,b),P(p,b)],linear(k,(i===0||i===5)?.688:pattern?.49:.839),glow)
          }
       }
    }
    for(let i=1;i<6;i++){
       let v=z0+.112+(z1-z0-.224)*i/6;
       arc(d,F,0,spring,v-Z,span-.067,rise-.068,.071,.057,i===3?green:ink,bronze,xn)
    }
    for(let s of [-1,1]){
       let a=s===1?.764:.236;
       for(let i=0;i<=1;i++){
          let v=z0+.112+(z1-z0-.224)*(i*2+1)/6;
          for(let u of [-1,1]){
             const dv=(z1-z0-.224)/6;
             const p=make(PI*a,.041,v),q=make(PI*(a+u*.06),.033,v+dv),r=make(PI*a,.041,v+dv*2);
             d.truss(p,q,.036,.052,C.brass,bronze);
             d.truss(q,r,.036,.049,C.brass,bronze)
          }
       }
       g.box(X+s*(span-.15),spring-.019,m,.76,.283,z1-z0,green,bronze);
       g.box(X+s*(span-.466),spring+.028,m,.209,.068,z1-z0,C.brass,bronze);
       g.box(X+s*(span-.562),spring+.116,m,.052,.078,z1-z0,talc,glow)
    }
 }
 for(let i=0;i<=5;i++){
    const z=posts[i]+(i===0?.62:i===5?-.62:0);
    arc(g,F,0,spring,z-Z,span-.376,rise-.276,.383,.284,green,bronze,xn);
    arc(g,F,0,spring,z-Z,span-.41,rise-.309,.049,.386,C.brass,bronze,xn);
    for(let k of [-1,1]){
       arc(d,F,0,spring,z-Z+.154*k,span-.261,rise-.184,.033,.046,C.copper,bronze,xn);
       arc(g,F,0,spring,z-Z+.14*k,span-.067,rise-.054,.081,.123,ink,bronze,xn);
       for(let j=1;j<19;j++){
          const t=j/19*PI;
          const [x,a]=make(t,.151,z);
          d.pin([x,a,z+.119*k],[x,a,z+.194*k],.057,j%2?C.brass:haze,bronze,7,.031,false)
       }
    }
    g.box(X,keystone-.163,z,.521,.524,.532,tile,bronze);
    g.box(X,keystone-.442,z,.286,.046,.28,C.brass,bronze)
 }
}
function doorFrame(g,d,out){
 const z=out===1?S:N,F=frame(X,z,out===1?0:PI);
 const Y=y+5.574,h=2.203;
 // Jamb depth is shared with the outdoor portal. The interior reveal keeps
 // a small air gap to the central moulding of the street elevation.
 fill(g,F,bow(door,h,Y,0,32),ceil+.475,0,1.221,stone,porcelain);
 for(let k of [-1,1]){
    const w=main+.902-door;
    F.box(g,k*(door+w*.5),y+4.329,-.315,w,8.658,.61,plaster,porcelain);
    F.box(g,k*(door+.427),y+2.876,-.608,.885,5.79,.209,stone,porcelain);
    F.box(g,k*(door+.319),y+.56,-.631,.699,1.109,.402,green,porcelain);
    F.box(g,k*(door+.091),y+2.854,.007,.184,5.667,1.208,ink,bronze);
    F.box(g,k*(door+.048),y+2.81,-.601,.101,5.564,.095,C.brass,bronze);
    F.box(g,k*(door+.276),Y-.088,-.034,.676,.234,1.414,green,porcelain);
    for(let i of [-1,1]){
       const [a,b]=F.at(k*(door+.245),i*.515);
       g.stick(a,y+1.181,b,4.202,.161,C.limestone,porcelain,9,.127);
       g.stick(a,y+.04,b,1.144,.252,tile,porcelain,9,.217);
       g.stick(a,Y-.423,b,.207,.131,C.brass,bronze,9,.201)
    }
 }
 for(let [r,b,d0,m,w,c,k]of [[0,0,.069,-.605,.229,green,bronze],[.069,.069,.047,-.744,.052,C.brass,bronze],[.118,.118,.293,-.673,.171,plaster,porcelain],[.417,.417,.056,-.641,.079,green,bronze]])
   arc(g,F,0,Y,m,door+r,h+b,d0,w,c,k,32);
 for(let i=1;i<16;i++){
    const a=PI*i/16;
    arc(d,F,0,Y,-.767,door+.118,h+.118,.286,.014,haze,porcelain,1,a-.005,a+.005)
 }
}
function hang(g,d,z,j){
 const x=X,Y=y+4.808+(j%2?0:.163);
 const f=frame(X,z);
 g.stick(x,Y+.353,z,keystone-Y-.35,.035,C.brass,bronze,8);
 for(let a of [.594,1.032,1.448])d.stick(x,Y+a,z,.07,.101,ink,bronze,8,.114);
 g.stick(x,Y-.46,z,.856,.178,talc,glow,8,.216);
 g.stick(x,Y+.392,z,.206,.286,green,bronze,8,.088);
 g.stick(x,Y-.631,z,.167,.053,C.brass,bronze,8,.241);
 d.stick(x,Y-.702,z,.111,.013,ink,bronze,8,.077);
 practical(g,[x,Y-.572,z],4.117,.842);
 practical(g,[x,keystone-.782,z],3.221,1.618);
 const p=(t,r,u)=>[x+r*cos(t),Y+u,z+r*sin(t)],n=8;
 for(let i=0;i<n;i++){
    const a=i*PI/4,k=a+PI/4;
    for(let v of [.076,.328]){
       const r=v===.076?.731:.806;
       g.truss(p(a,r,v),p(k,r,v),.052,.061,v===.076?ink:C.brass,bronze)
    }
    d.truss(p(a,.803,.334),p(a,.048,1.467),.017,.021,C.copper,bronze);
    g.truss(p(a,.743,.095),p(a,.179,-.326),.049,.054,green,bronze);
    d.truss(p(a,.747,.062),p(a,.814,.34),.031,.037,C.copper,bronze);
    d.truss(p(a,.817,.336),p(k,.745,.069),.021,.025,C.brass,bronze);
    const [u,_,v]=p(a,.781,0);
    d.stick(u,Y-.156,v,.314,.034,C.copper,bronze,5);
    g.stick(u,Y-.456,v,.301,.067,linear(0xffcb75,2.152),glow,6,.092);
    d.stick(u,Y-.566,v,.104,.011,green,bronze,5,.079);
    d.stick(u,Y-.181,v,.061,.111,C.brass,bronze,6,.058)
 }
}
export function irisArcade(draw,context={},B){
 const {root,steps}=context;
 const parent=root?new T.Group():null;
 if(parent){
    parent.name='Iris · passage';root.add(parent);
    steps.push((t,camera)=>{
       const {x,y,z}=camera.position;
       const d=z<N?N-z:z>S?z-S:0;
       // Deep behind structural walls the passage cannot be seen from the
       // orangery. Keep the exterior side of each reveal outside this group.
       parent.visible=d===0?y<18.71&&x>X-19&&x<X+12:abs(x-X)<13+2.68*d&&y<18.71+1.76*d
    })
 }
 const light=irisGlaze(context);
 const add=(g,o={})=>{
    const m=draw(g,{...(parent?{parent}:{}),role:'passage iris',...o});
    light?.receive(m,o);
    return m
 };
 const g=new Draw('Iris · piers'),d=new Draw('Iris · mouldings'),glass=new Draw('Iris · lantern roof');
 for(let s of [-1,1]){
    for(let z of posts.slice(1,-1))column(g,d,s,z);
    for(let j=0;j<5;j++)transom(g,d,s,posts[j]+3.82,j);
    doorFrame(g,d,s)
 }
 barrel(g,d,glass);
 for(let j=0;j<5;j++)hang(g,d,posts[j]+3.82,j);
 add(g);add(d,{cut:96});add(glass,{cut:167});
 floorTiles(add);
 const clockwork=showWindows(add,context,B);
 const book=theatre(add,context,parent);
 const people=visitors(context,parent,light?.shoes);
 return {parent,field:light?.field,surface:light?.polish(people),book,clockwork,people}
}
