import {S,glow,plus,metal,lit,wood,enamel,velvet,globe,foliage,gun,slate,gold,bronze,brass,chalk,
 oak,bark,umber,prune,ivory,amber,coral,lagoon,palm,olive,garnet} from './approach-mill.js';
const {sin,cos}=Math;

// The names here use lengths of opaline glass laid into bronze channel.
// Letter spacing and angles describe the outline, not screen-space type.
const letters={
 P:[[[0,0],[0,1],[.565,1],[.75,.814],[.75,.586],[.578,.422],[.071,.422]]],
 O:[[[.208,0],[.581,0],[.793,.209],[.793,.791],[.582,1],[.208,1],[0,.79],[0,.21],[.208,0]]],
 R:[[[0,0],[0,1],[.538,1],[.722,.82],[.722,.603],[.534,.422],[.075,.422]],[[.382,.424],[.766,0]]],
 T:[[[0,1],[.826,1]],[[.413,.99],[.413,0]]],
 I:[[[.096,1],[.096,0]]],
 C:[[[.765,.153],[.614,0],[.218,0],[0,.211],[0,.793],[.209,1],[.593,1],[.763,.837]]],
 L:[[[0,1],[0,0],[.638,0]]],
 E:[[[.673,1],[0,1],[0,0],[.683,0]],[[.017,.524],[.558,.524]]],
 W:[[[0,1],[.189,0],[.321,0],[.54,.768],[.76,0],[.88,0],[1.061,1]]],
 A:[[[0,0],[.363,1],[.484,1],[.845,0]],[[.127,.322],[.702,.322]]],
 Y:[[[0,1],[.416,.462],[.825,1]],[[.416,.462],[.416,0]]],
 H:[[[0,0],[0,1]],[[.79,0],[.79,1]],[[0,.479],[.79,.479]]],
 M:[[[0,0],[0,1],[.461,.327],[.946,1],[.946,0]]],
 N:[[[0,0],[0,1],[.844,0],[.844,1]]],
 D:[[[0,0],[0,1],[.491,1],[.77,.708],[.77,.289],[.493,0],[0,0]]],
 S:[[[.71,.859],[.562,1],[.181,1],[0,.813],[0,.666],[.169,.501],[.55,.501],[.721,.33],[.721,.168],[.561,0],[.144,0],[0,.132]]],
 B:[[[0,0],[0,1],[.547,1],[.716,.843],[.716,.628],[.574,.498],[.735,.349],[.735,.143],[.588,0],[0,0]],[[.552,.498],[.114,.498]]],
 V:[[[0,1],[.361,0],[.492,0],[.849,1]]]
};
export function word(h,name,x,y,z,width,height,side,c,power=1.36,track=.355){
 const pts=[...name].map(a=>letters[a]);
 const w=pts.map(t=>Math.max(...t.flat(1).map(p=>p[0])));
 const total=w.reduce((a,b)=>a+b,0)+(w.length-1)*track;
 let start=-total*.5;
 for(const [i,paths] of pts.entries()){
   for(const path of paths){
     const at=(j,d)=>[x+side*(start+path[j][0])*width/total,y+height*(path[j][1]-.5),z+side*d];
     for(let j=1;j<path.length;j++){
       const p=at(j-1,.0),q=at(j,.0);
       h.beam(p,q,height*.127,height*.114,bronze,metal);
       h.beam(at(j-1,.064*height),at(j,.064*height),height*.069,height*.061,glow(c,power),lit)
     }
   }
   start+=w[i]+track
 }
}
export function pendant(h,x,top,z,y,r,tone=amber){
 h.rail([x,top,z],[x,y+r*.678,z],r*.037,slate,metal,4);
 h.cylinder(x,y+r*.739,z,r*.44,r*.454,bronze,metal,8);
 h.cylinder(x,y+.037*r,z,r*.966,.228*r,gold,metal,10);
 h.cylinder(x,y-r*.263,z,r*.673,.429*r,glow(tone,1.46),lit,10);
 h.fine(()=>{
   h.turn(x,y,z,[[r*.32,r*.752],[r*.91,.119*r]],gun,metal,12,'y');
   h.cylinder(x,y-r*.513,z,r*.34,.144*r,ivory,globe,10)
 })
}
export function pot(h,x,y,z,r,tall,k=0,c=umber){
 const n=k%2?10:8;
 const Y=y+r*1.271;
 h.cylinder(x,y+r*.627,z,r*.937,r*1.254,c,enamel,n);
 h.cylinder(x,Y-.133*r,z,r+.01,r*.224,gold,metal,n);
 h.cylinder(x,Y-.024*r,z,r*.838,.048*r,bark,wood,n);
 const height=Math.max(.18,tall-r*1.271);
 const root=[x,Y-.019,z];
 const leaf=(i,fine=false)=>{
   const a=i*2.39996+k*.729,w=(.51+.49*cos(i*3.631+k))*(fine?.441:.798)+.192;
   const H=height*(.44+.563*w),A=r*(1.26+.67*sin(i*1.84+k));
   const B=height*(.198+.24*w);
   const axis=(m,n)=>plus(root,cos(a)*m,n,sin(a)*m);
   const pt=axis(A*.39,H*.75);
   const end=axis(A,H-.163*B);
   const d=r*(fine?.174:.317);
   const b=plus(pt,sin(a)*d,-.107*B,-cos(a)*d);
   const e=plus(pt,-sin(a)*d,-.107*B,cos(a)*d);
   const tip=[0x377372,0x466841,0x2c4541,0x547c61,0x778457][(i+Math.abs(k))%5];
   h.q(root,b,end,e,tip,foliage);
   if(fine&&i%4===0)h.rail(root,end,r*.017,olive,foliage,3)
 };
 for(let i=0;i<8;i++)leaf(i);
 h.fine(()=>{for(let i=8;i<18;i++)leaf(i,true)})
}
export function seat(h,x,y,z,width,c,facing=1){
 h.box(x,y+.25,z,width,.408,.592,bark,wood);
 h.box(x,y+.459,z,width+.049,.144,.637,c,velvet);
 h.box(x,y+.728,z-.296*facing,width,.716,.119,c,velvet);
 for(let s of S)h.box(x+s*(width*.5-.063),y+.491,z,.129,.49,.627,bronze,metal);
 h.fine(()=>{
   h.box(x,y+1.104,z-.296*facing,width,.036,.119,oak,wood);
   for(let i=0;i<4;i++)h.box(x+(i-1.5)*(width-.27)*.25,y+.771,z-.216*facing,
      (width-.289)*.239,.494,.068,glow(c,i%2?.82:1),velvet)
 })
}
export function table(h,x,y,z,r=.57,tone=coral){
 h.cylinder(x,y+.041,z,r*.6,.082,gun,metal,10);
 h.cylinder(x,y+.39,z,.064,.721,brass,metal,8);
 h.cylinder(x,y+.781,z,r,.094,oak,wood,12);
 h.cylinder(x,y+.824,z,r+.017,.021,gold,metal,12);
 h.fine(()=>{
   h.cylinder(x,y+.884,z,.063,.114,bronze,metal,7);
   h.cylinder(x,y+1.006,z,.016,.208,brass,metal,5);
   h.cylinder(x,y+1.136,z,.109,.122,glow(tone,1.182),lit,9);
   for(let s of S){
     const a=x+s*.262,b=z-s*.125;
     h.cylinder(a,y+.847,b,.119,.021,chalk,metal,9);
     h.cylinder(a,y+.911,b,.072,.119,ivory,enamel,8);
     h.cylinder(a,y+.972,b,.056,.006,bark,wood,8)
   }
 })
}
export function shelf(h,x,y,z,width,height,c,seed=1){
 h.box(x,y+height*.5,z+.113,width,height,.156,bark,wood);
 const rows=4,u=height/rows;
 for(let s of S)h.box(x+s*width*.5,y+height*.5,z,.086,height,.428,c,wood);
 for(let j=0;j<=rows;j++){
    const v=y+j*u;
    h.box(x,v,z,width,.055,.419,c,wood);
    if(j===rows)continue;
    if(j%2===1)h.led(x,v+u-.058,z-.051,width-.113,.016,.086,amber,.966);
    h.fine(()=>{
      const count=Math.min(22,Math.floor(width/.088));
      for(let l=0;l<count;l++){
        const a=x+width*(l+.5)/count-width*.5;
        const b=.5+.5*sin(l*41.21+j*4.932+seed);
        if(b<.089)continue;
        const size=u*(.42+.315*b);
        const tint=[chalk,garnet,lagoon,bronze,prune,palm,oak,slate][(j*3+l+seed)%8];
        h.box(a,v+.028+size*.5,z-.068,width/count*.82,size,.218,tint,wood)
      }
    })
 }
}
