// The west side belongs to the older guest house. The east side opens on
// to the ballrooms. All dimensions are in the same frame as the meeting hall.
import * as T from 'three';
import {random} from './sky.js';
import {ashlar,brass,oak,plant,shingle} from './aurora-upper-material.js';
const {sin,cos,PI}=Math,half=PI/2;
const iron=0x182229,verdigris=0x365757,stone=0x96795e,edge=0xb19569,copper=0xa57846;
const leaf=[0x264c33,0x70915d,0x6d7f49,0x457458,0x33735d],bloom=[0xe09975,0xef755b,0xe9b7a8,0xc04945,0xffdfa3];
const twig=new T.OctahedronGeometry();
function gardening(b,n,x,y,z,w,shade,r){
 const wood=shade?0x344a49:0x784533;
 b.box(x,y+.088,z,w,.173,.25,wood,oak,n);
 for(const yy of [.018,.167])b.box(x,y+yy,z,w+.031,.029,.279,shade?0x746043:0xa2653e,brass,n);
 b.box(x,y+.181,z,w-.057,.021,.229,0x423632,oak,n);
 for(const s of [-1,1]){
    b.box(x+s*w*.353,y+.012,z-.08,.047,.283,.036,iron,brass,n);
    b.box(x+s*w*.353,y+.002,z,.039,.036,.316,iron,brass,n)
 }
 const count=Math.round(w*16),tone=~~(r()*5);
 for(let i=0;i<count;i++){
    const u=x+w*((i+.5)/count-.5),v=z-.03+.106*r();
    const t=.086+r()*.202;
    for(let j=0;j<6;j++){
       const a=2.391*j+u,h=t*(.7+r()*.481);
       b.add(twig,u+.071*cos(a),y+.178+h*.47,v+.092*sin(a),.053+r()*.049,h*.696,.041+r()*.044,leaf[~~(r()*5)],plant,n,[.42+r()*.63,-a,r()*.57])
    }
    if(r()<.71){
       for(let j=0;j<3;j++){
          b.add(twig,u+.051*cos(j*2.1),y+.168+t+.021*sin(j),v+.048*sin(j*2.1),.049,.055,.042,bloom[r()<.75?tone:~~(5*r())],plant,n,[j,.424,j*3])
       }
    }
    if(i%5===1){
       let last=[u,y+.275,z+.161];
       for(let j=0;j<5+~~(4*r());j++){
          const next=[u+.064*sin(j*1.266),y+.225-j*.087,z+.191+.022*sin(j*1.53)];
          b.rod(last,next,.008,0x485834,plant,n,4);
          b.add(twig,...next,.067,.101,.039,leaf[~~(5*r())],plant,n,[j*.41,.283,j%2?.71:-.71]);
          last=next
       }
    }
 }
}

function juliet(b,n,x,y,z,w,depth,variant,ends=true){
 const span=~~(w/.351),f=z+depth,h=y+.769;
 b.box(x,y-.087,z+depth*.48,w+.166,.153,depth+.137,stone,ashlar,n);
 b.box(x,y-.037,f,w+.154,.047,.192,edge,ashlar,n);
 for(const k of [.131,.656,.752])b.box(x,y+k,f,w+.049,.038,.047,iron,brass,n);
 b.box(x,h+.01,f,w+.059,.036,.071,copper,brass,n);
 for(let j=0;j<=span;j++){
    const u=x+w*(j/span-.5);
    const stem=j===0||j===span||j%4===1;
    b.box(u,y+.363,f,stem?.042:.023,.774,stem?.048:.028,iron,brass,n);
    if(stem)b.box(u,y+.673,f,.061,.071,.059,copper,brass,n);
    if(j===span)continue;
    const v=u+.5*w/span;
    b.box(v,y+.387,f,.021,.521,.022,iron,brass,n);
    if(variant){
       b.box(v,y+.39,f+.019,.089,.097,.031,copper,brass,n,[0,0,.7854]);
       for(const a of [-1,1]){
          b.rod([v,y+.546,f],[v+.107*a,y+.385,f],.013,iron,brass,n,5);
          b.rod([v+.107*a,y+.385,f],[v,y+.236,f],.013,iron,brass,n,5)
       }
    }else if(j%2===1)b.hoop(v,y+.385,f,.13,.011,copper,brass,n,[0,0,0],2*PI,11)
 }
 if(!ends)return;
 for(const s of [-1,1]){
    const u=x+s*w*.5;
    for(const a of [.135,.749])b.box(u,y+a,z+depth*.5,.053,.039,depth,iron,brass,n);
    b.cyl(u,h+.032,f,.054,.104,copper,brass,n,.036,8);
    for(const t of [.33,.661])b.box(u,y+.39,z+depth*t,.039,.687,.024,iron,brass,n);
    b.rod([x+s*w*.354,y-.42,z],[x+s*w*.354,y-.123,f-.052],.057,stone,ashlar,n,6)
 }
}

function sail(b,n,x,y,z,w,c){
 // Sun-faded canvas on a slim folding frame. Welt and valance are separate.
 const run=1.151,h=.422,alpha=Math.atan(h/run),l=Math.hypot(h,run);
 for(let i=0;i<9;i++){
    const u=x+w*((i+.5)/9-.5);
    const cloth=i===1||i===7?0xe0c099:c;
    b.box(u,y-h*.5,z+run*.5,w/9+.002,.038,l,cloth,oak,n,[alpha,0,0]);
    b.box(u,y-h-.071,z+run,w/9+.002,.169,.035,cloth,oak,n);
    b.box(u,y-h-.133,z+run+.016,w/9+.002,.014,.009,0xdebe93,oak,n)
 }
 for(const s of [-1,1]){
    const a=x+s*(w*.5-.061);
    b.rod([a,y-.934,z],[a,y-h-.061,z+run],.024,iron,brass,n,6);
    b.rod([a,y-.039,z],[a,y-h-.061,z+run],.023,copper,brass,n,6)
 }
}
function highStreet(b,n,l,r,z,top,rise,i){
 const x=(l+r)*.5,w=r-l;
 // Cornice profiles, stone consoles and copper rain pipes break the
 // shadows immediately below the slate. Their pitch follows the roof bays.
 for(const [d,y,t,k] of [[.053,top-.087,.153,stone],[.189,top-.033,.047,edge],[.126,top-.236,.052,0x694c35]]){
    b.box(x,y,z+d,w+.074,t,.181,k,ashlar,n)
 }
 const m=~~(w/.52);
 for(let j=0;j<m;j++){
    const a=l+(j+.5)*w/m;
    b.box(a,top-.178,z+.151,.187,.126,.178,edge,ashlar,n)
 }
 const e=r-.163;
 b.cyl(e,(top+2.773)*.5,z+.224,.063,top-2.822,0x553e36,brass,n,.063,8);
 for(let j=0;j<8;j++){
    const h=top-1.214-1.733*j;
    b.cyl(e,h,z+.224,.079,.096,bronzeRing,brass,n,.085,9);
    b.box(e,h,z+.117,.216,.093,.216,0x513f36,brass,n)
 }
 if(!rise)return;
 const apex=top+rise,flat=i===5?1.128:.291;
 for(const s of [-1,1]){
    const x0=x+s*(w*.5+.063),x1=x+s*flat;
    b.rod([x0,top-.059,z+.241],[x1,apex+.077,z+.241],.106,0x4b4c52,shingle,n,5);
    b.rod([x0,top-.123,z+.306],[x1,apex+.029,z+.306],.031,0x988267,brass,n,6);
    const a=x+s*.904;
    b.box(a,top+.309,z+.168,1.126,.087,.235,edge,ashlar,n);
    for(const side of [-1,1]){
       b.box(a+side*.486,top+.94,z+.154,.058,1.271,.081,stone,ashlar,n)
    }
    b.box(a,top+1.571,z+.164,1.064,.119,.147,stone,ashlar,n)
 }
 const y=top+2.071;
 b.cyl(x,y,z+.156,.353,.096,0x183333,oak,n,.37,36,[half,0,0]);
 b.hoop(x,y,z+.211,.351,.032,edge,ashlar,n,[0,0,0],PI*2,24);
 b.hoop(x,y,z+.221,.263,.013,copper,brass,n,[0,0,0],PI*2,20);
 for(let j=0;j<8;j++){
    const a=j*PI/4;
    b.rod([x,y,z+.209],[x+sin(a)*.241,y+cos(a)*.241,z+.245],j%2?.011:.021,copper,brass,n,5)
 }
 b.cyl(x,y,z+.241,.081,.093,edge,brass,n,.049,12,[half,0,0])
}
const bronzeRing=0x856643;
export function balconies(b,g,rooms,bays){
 const r=random(63411);
 for(const [i,[l,right,f,top,rise]] of bays.entries()){
    const n=rooms.findIndex(q=>q.i===i);
    highStreet(b,n,l,right,f,top,rise,i);
    const x=(l+right)*.5;
    const gallery=i===4?[9.304,12.017,14.694]:i===1||i===3?[9.347]:[];
    for(const y of gallery){
       const w=right-l-.436;
       const a=f+.99;
       for(let j=0;j<=(i===4?7:4);j++){
          const u=x+w*(j/(i===4?7:4)-.5);
          b.rod([u,y-.727,f],[u,y-.421,f+.892],.039,iron,brass,n,6);
          b.box(u,y-.725,f+.083,.172,.261,.177,stone,ashlar,n)
       }
       juliet(b,n,x,y-.228,f+.105,w,.929,false,false);
       const places=i===4?[-4.49,3.093]:[-2.52,2.426];
       for(const d of places){
          gardening(g,n,x+d,y+.419,a+.156,1.174+.408*r(),i===3,r)
       }
    }
 }
 for(const [n,q] of rooms.entries()){
    const {x,y,z,w,h,i,j,k}=q;
    const low=j===0||j===1;
    if(i===4&&j===2){
       if(k%2===0)sail(b,n,x+1.053,y+h+.12,z,4.094,0x2a595a);
       continue
    }
    const jul=(i===0&&j===1)||(i===2&&j===3)||(i===5&&j===2);
    const hood=(i===0&&j===3)||(i===3&&j===0&&k===1)||(i===5&&j===0)||(i===2&&j===1&&k!==1);
    if(jul)juliet(b,n,x,y-.078,z+.154,w+.189,.437,i!==2);
    if(hood)sail(b,n,x,y+h+.137,z,w+.282,i===5?0x416259:i===3?0x826045:0x874b3f);
    const windowBox=(jul&&k%2===0)||low&&k!==1&&((i*5+j*13+k*3)%5<=1)||i===0&&j===4&&k===1;
    if(windowBox){
       gardening(g,n,x,y+(jul?.547:.013),z+(jul?.723:.322),w*(.748+.19*r()),r()<.344,r)
    }
    if(i===1&&j===3||i===4&&j===0||i===5&&j===4||i===3&&j===1){
       // Hinged louvres sit at different angles on the inhabited side.
       for(const s of [-1,1]){
          const width=.312,tilt=s*(.091+r()*.54),c=cos(tilt),d=sin(tilt);
          const hinge=x+s*(w*.5+.103),u=hinge+s*width*.5*c,v=z+.161+Math.abs(d)*width*.5;
          const panel=(a,e,l,t,m,col)=>{
             b.box(u+a*c,y+h*.5+e,v+a*d,l,t,m,col,oak,n,[0,-tilt,0])
          };
          panel(0,0,width,h,.055,i===4?verdigris:0x405155);
          for(const f of [-1,1])panel((width*.5-.014)*f,0,.034,h,.093,0x2e3d38);
          for(let j=0;j<13;j++)panel(0,(j-6)*h/14,.269,.065,.086,0x4b6056);
          for(const f of [-1,1])panel(0,.38*f,.278,.084,.102,0x22232a)
       }
    }
 }
}
