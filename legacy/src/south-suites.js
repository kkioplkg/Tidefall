import {palm,pendant,spot,chair,sofa,shelf,mug,curtain} from './skyhomes-decor.js';
const wood=0x875335,coral=0xf08366,blue=0x2c4963,ink=0x21273b;
const iron=0x151b2a,ochre=0xc78346,sky=0x86bbd4,carmine=0xb04237,cream=0xffeac3,
 sea=0x316b72,teal=0x72f4d7,orange=0xff8032,peach=0xffae63,porcelain=0xffe1a1,brass=0xbb8c47,walnut=0x6e3c2a,bark=0x582d31;
const {sin,cos,PI}=Math,tau=PI*2,S=[-1,1],front=[PI/2,0,0],flat=[PI*.5,0,0];
function edge(A,c,k,fill=true){
 const {w,d,h,b,lamp}=A;
 b(0,h-.216,-1.264,w-.14,.233,.148,c,8);
 b(0,h-.348,-1.265,w-.386,.05,.093,k,0,.64);
 b(0,h-.307,-d+.371,w,.187,.738,c,1);
 for(const s of S){
   const x=s*(w*.5-.264);
   b(x,h*.5,-.545,.241,h,.332,c,8);
   b(x,h*.547,-.341,.069,h*.561,.042,k,0,.914);
   b(x,h-.3,-d*.5,.264,.241,d,c,1);
   if(fill)lamp(s*w*.326,h*.689,-d*.492,k,1.948,1.674)
 }
}
function shade(A,x,y,z,r,c){
 A.rod([x,A.h,z],[x,y,z],.016,iron);
 A.orb(x,y,z,r,.817*r,r,c,2,.92);
 for(let i=-2;i<=2;i++){
   const dy=i*.276;
   A.ring(x,y+dy*r,z,Math.sqrt(1-dy*dy/.667)*r,.017,brass,.12,flat)
 }
 for(let s of S)A.disk(x,y+.767*r*s,z,r*.393,.041,bark,8)
}
function table(A,x,y,z,w=.94,h=.732,c=walnut){
 const {b,disk,shade}=A;
 disk(x,y+h-.038,z,w*.576,.076,c,1);
 disk(x,y+.049,z,w*.327,.098,iron,8);
 disk(x,y+h*.5,z,.084,h-.15,brass,8);
 shade(x,z,w*.626,w*.526)
}
export function lanternInn(A){
 const {w,h,d,lamp,b,shade:pad,detail,bind,rod,orb}=A;
 const high=h>4;
 edge(A,walnut,0xff9558);
 // Ribbed shutters, woven shades and a row of tables by the window.
 for(let i=-12;i<=12;i++){
   const x=i*.334,l=i%4===0;
   b(x,h*.488,-d+.184,l?.139:.064,h*.956,l?.26:.118,l?walnut:ochre,1);
   if(l)b(x+.09,h*.457,-d+.179,.041,h*.722,.036,peach,0,.87)
 }
 b(0,h*.446,-d+.187,w-.039,.119,.21,walnut,1);
 b(0,h*.811,-d+.389,w-.019,.167,.231,iron,1);
 if(high){
   b(0,3.901,-2.752,w,.164,.427,walnut,1);
   for(let k=-4;k<=4;k++)b(k*.932,4.416,-d*.5,.122,.225,d,wood,1)
 }
 for(let j=-1;j<=1;j++){
    const x=j*2.506,z=-1.919;
    shade(A,x,high?3.479-.7*cos(2.524*j):2.63,-1.782,.48,high?(j===0?porcelain:0xff6b43):0xffaf63);
    chair(A,x,0,z-.871,.747,teal);
    table(A,x,0,z,1.17);
    for(let i=0;i<2;i++){
      const xx=x+.316*(i?1:-1);
      A.disk(xx,.754,z,.168,.041,cream);
      A.disk(xx,.783,z,.121,.019,0xd77432);
      mug(A,xx,.736,z-.241,cream)
    }
    lamp(x,2.11,-2.129,j===0?0xffd791:0xff8c63,3.28,1.646)
 }
 for(let s of S){
    palm(A,s*3.568,0,-1.642,1.1);
    if(high)curtain(A,s*3.58,.173,-.348,h-.5,.722,0x873940)
 }
 // A gold-and-wood fish carried on a fine thread, slowly seeking the breeze.
 const y=high?4.831:2.846,z=-3.295;
 rod([0,h,z],[0,y,z],.016,brass);
 bind((m,t)=>{
   const a=.421*sin(t*.719);
   m.makeRotationY(a).setPosition(-z*sin(a),0,z*(1-cos(a)));
 },()=>{
   orb(.14,y,z,.577,.216,.128,brass,8,.429);
   A.fin(-.427,y,z,.246,.213,.089,coral,2,.421);
   orb(.519,y+.03,z+.092,.032,.032,.033,iron)
 });
 if(high&&d>5)A.resident(0,-2.506,-2.773,.226,.461)
}
export function brewhouse(A){
 const {w,h,d,b,lamp,rod,ring,disk,bind,detail,shade,orb}=A;
 edge(A,iron,cream);
 // A copper drum roaster with cooling tray, bearing housings and flue.
 const x=-1.912,z=-3.188,y=2.082;
 b(x,.497,z,3.167,.994,1.871,iron,8);
 disk(x,y,z,1.183,1.758,ochre,8,0,front,36);
 disk(x,y,z+.891,1.129,.082,walnut,8,0,front,36);
 disk(x,y,z+.958,.86,.09,iron,8,0,front,29);
 for(let i=0;i<3;i++)ring(x,y,z+.984,.79+i*.164,.053,i===2?brass:cream,i===1?.703:.13);
 disk(x,y,z+1.011,.107,.226,cream,8,.53,front);
 bind((m,t)=>{
   const a=t*.641;m.makeRotationZ(a).setPosition(x-x*cos(a)+y*sin(a),y-y*cos(a)-x*sin(a),0);
 },()=>{
    for(let j=0;j<6;j++){
       const a=tau*j/6;
       b(x+.423*cos(a),y+.423*sin(a),z+1.094,.708,.079,.103,brass,8,.312,[0,0,a])
    }
 });
 rod([x,3,z],[x,4.041,z],.197,brass,8,0,.619,16);
 disk(x,4.071,z,.64,.117,peach,8,.386);
 A.tube([[x-.54,3.045,z-.152],[x-.866,3.644,z-.207],[x-.876,4.483,z-.308],[x-.673,h,z-.29]],.167,0x2f3034);
 disk(x,.866,-1.333,.839,.791,brass,8);
 disk(x,1.266,-1.333,.817,.041,0x2a1b1d);
 for(let j=0;j<3;j++)ring(x,1.31,-1.333,.361+j*.168,.025,carmine,0,flat);
 shade(x,-1.284,1.096,.994);
 for(let j=0;j<4;j++){
    const u=.463+j*.769;
    b(u,1.866,-d+.362,.649,3.716,.534,0x224346,8);
    b(u,3.078,-d+.648,.61,.048,.094,cream,0,1.13);
    for(let i=0;i<5;i++)disk(u,1.728+i*.244,-d+.714,.244,.184,i%2?brass:carmine,8,.096)
 }
 for(let j=0;j<3;j++)pendant(A,.644+j*1.197,3.122-j*.247,-1.821,.293);
 b(1.963,.59,-1.562,3.845,1.172,.837,sea,1);
 b(1.963,1.207,-1.562,3.893,.112,.927,ochre,1);
 b(1.963,.953,-1.132,3.721,.043,.039,cream,0,.921);
 for(let k=0;k<3;k++){
   mug(A,.974+k*.624,1.266,-1.412,cream);
   disk(2.978+.273*k,1.568,-1.667,.112,.598,k%2?cream:sea,0)
 }
 lamp(-1.019,3.121,-1.364,0xff8d36,2.711,2.223);
 lamp(.711,2.544,-3.77,peach,2.749,2.363);
 lamp(1.661,2.086,-1.709,0xfce4a3,3.241,1.739);
 lamp(3.453,4.345,-3.399,0x5ba9b5,1.452,1.827);
 A.resident(1,1.677,-2.34,.171);
}
export function bunkroom(A){
 const {h,w,d,b,soft,lamp,detail}=A;
 edge(A,sea,teal);
 b(0,h*.5,-d+.127,w-.123,h-.044,.217,blue,1);
 for(let j=-1;j<=1;j++){
   const x=2.501*j;
   for(let k=0;k<2;k++){
     const y=.141+k*1.104;
     b(x,y,-d+.681,2.398,.179,1.367,walnut,1);
     soft(x,y+.18,-d+.708,2.19,.181,1.087,cream);
     soft(x+.778,y+.309,-d+.613,.558,.208,.815,k===1?teal:0xffb89e);
     soft(x-.331,y+.313,-d+.737,1.368,.116,1.089,(k+j)%2?0x586fa4:0xBD5A56);
     b(x,y+.895,-d+.423,1.787,.056,.111,cream,0,.953);
     b(x-1.135,y+.57,-d+1.217,.062,1.157,.071,ink,8);
     if((j+2*k)%3===0)curtain(A,x-.278,y+.124,-d+1.426,.89,1.431,sea)
   }
   lamp(x,1.64,-d+1.792,j?0xffad6e:0x9dedff,2.127,1.229)
 }
 for(let s of S)palm(A,3.681*s,.0,-1.496,.798);
}
export function hydroponics(A){
 const {w,h,d,b,rod,leaf,orb,lamp,detail,disk,shade}=A;
 edge(A,sea,0x7afcc9);
 const count=h>4?3:2;
 for(let j=0;j<count;j++){
    const y=.19+j*(h-.45)/count;
    for(let z of [-1.037,-d+.798]){
       b(0,y,z,w-.621,.287,.573,0x25424c,8);
       b(0,y+.041,z+.314,w-.649,.052,.047,teal,0,1.007);
       for(let k=0;k<11;k++){
          const x=(k-5)*.695,r=.737+.221*cos(k*3.11+j);
          if(z> -1.1&&k%7===1)continue;
          disk(x,y+.373,z,.216,.209,ochre,1);
          for(let i=0;i<5;i++){
             const a=i*2.371+r;
             const u=x+i*.064*cos(a),v=z+i*.062*sin(a);
             rod([x,y+.463,z],[u,y+.439+r*.56,v],.013,0x468b63);
             leaf(u,y+.417+r*.738,v,.106,r*.296,.133,[0x86ad55,0x407c57,0x68ac86][i%3],2,.19,[.523,a,.75])
          }
       }
    }
    lamp(0,y+.814,-1.293,0xf7ffad,3.379,2.3)
 }
 for(let s of S){
   for(let x of [1.836,3.821])b(s*x,h*.486,-1.034,.117,h*.976,.109,brass,8);
   for(let x of [1.836,3.821])b(s*x,h*.486,-d+.803,.117,h*.976,.109,brass,8)
 }
}
export function sundialShop(A){
 const {d,w,h,b,disk,lamp,ring,rod,bind,shade}=A;
 edge(A,brass,peach);
 const z=-d+.527;
 disk(0,3,z,2.512,.314,walnut,8,0,front,37);
 disk(0,3,z+.221,2.155,.132,blue,0,.296,front,53);
 for(let i=0;i<3;i++)ring(0,3,z+.316,1.786+i*.254,.037,i%2?cream:brass,.916);
 for(let i=0;i<36;i++){
    const a=tau*i/36;
    b(1.897*sin(a),3+1.897*cos(a),z+.33,.063,i%3?.112:.286,.063,cream,0,.713,[0,0,-a]);
 }
 for(let j=0;j<2;j++)bind((m,t)=>{
    const a=-[.053,.007][j]*t+1.493*j;
    m.makeRotationZ(a).setPosition(3*sin(a),3*(1-cos(a)),0)
 },()=>{
    b(0,3.734-.25*j,z+.397+.119*j,.101,1.632-.424*j,.09,j===0?coral:cream,0,1.167)
 });
 disk(0,3,z+.632,.183,.242,teal,8,1.51,front,16);
 for(let s of S){
   const x=s*3.063;
   b(x,2.891,z+.365,1.033,5.741,.554,wood,1);
   lamp(s*1.531,3.383,-d+1.424,0xffa154,2.618,1.823);
   lamp(x,1.674,-.754,0x71f5dc,1.939,1.231);
   for(let k=0;k<3;k++){
     const y=1.17+k*1.636;
     disk(x,y,z+.764,.391,.386,brass,8,.134,front,17);
     ring(x,y,z+.964,.361,.032,cream,.776);
     b(x,y+.138,z+1.011,.049,.32,.053,cream,0,1.317,[0,0,s*.501])
   }
   palm(A,x,0,-1.214,.943)
 }
 table(A,0,0,-1.231,2.493,.936,walnut)
}
export function blueRoom(A){
 const {h,w,d,b,soft,rod,disk,orb,ring,lamp,bind,shade}=A;
 edge(A,ink,0x699dfa,false);
 for(let i=-3;i<=3;i++){
    const x=1.142*i;
    b(x,h*.5,-d+.379,.947,h,.527,i%2?0x662634:0x8b3034,3);
    b(x,h*.844,-d+.687,.041,.91,.043,peach,0,1.141)
 }
 for(let s of S){
    const x=s*3.413;
    b(x,1.276,-2.936,1.138,2.552,.987,ink,8);
    for(let j=0;j<2;j++){
       disk(x,.773+j*1.081,-2.394,.404,.151,0x2e3542,8,0,front);
       ring(x,.773+j*1.081,-2.298,.366,.032,j?cream:brass,.68)
    }
    lamp(s*1.38,3.792,-3.369,0xfa6347,3.638,1.855);
    lamp(x,2.481,-1.583,0x619de9,1.921,1.654);
 }
 // Upright with 36 individual keys and eight articulated treble accents.
 const u=-1.126,z=-2.151;
 b(u,.81,z,2.744,1.629,.836,walnut,1);
 b(u,1.638,z,2.896,.108,.891,ink,8);
 b(u,.732,z+.563,2.86,.146,.453,iron,8);
 b(u,1.28,z+.522,2.648,.058,.182,cream,0,.716);
 for(let k=0;k<36;k++){
   const x=u+(k-17.5)*.071;
   b(x,.83,z+.647,.066,.058,.309,cream,0,.118);
   if(k%7!==2&&k%7!==6)b(x+.034,.878,z+.556,.049,.064,.173,iron);
 }
 for(let i=0;i<8;i++){
    const x=u-.813+.217*i;
    bind((m,t)=>m.makeTranslation(0,.024*sin(t*3.156+i*1.721),0),()=>b(x,.951,z+.663,.077,.049,.103,peach,8,.721))
 }
 shade(u,z,1.657,.829);
 const x=1.946;
 for(const [dx,r,y]of [[0,.667,.701],[-.405,.363,1.528],[.396,.324,1.447]]){
   disk(x+dx,y,z,r,.721,0xae3749,8,.092,front,18);
   disk(x+dx,y,z+.373,r*.887,.022,porcelain,2,.184,front,18);
   ring(x+dx,y,z+.41,r,.021,brass,.743)
 }
 for(let s of S){
   const a=x+s*.855;
   rod([a,0,z],[a,2.22,z],.022,brass);
   disk(a,2.26,z,.419,.027,brass,8,.227,[-s*.154,0,s*.194])
 }
 lamp(.63,2.31,-1.471,0xffc17a,2.567,1.822);
 lamp(-2.136,2.731,-1.792,0x9372ff,2.426,1.81)
}
