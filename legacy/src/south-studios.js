import {palm,pendant,spot,chair,sofa,shelf,stairs,mug,curtain} from './skyhomes-decor.js';

const ink=0x162131,blue=0x2b5782,sage=0x498569,cyan=0x70ecfc,coral=0xef7251,red=0x91323c,
 wood=0x8c4c32,teak=0xc28252,yolk=0xffb635,cream=0xffdea2,white=0xfff0cf,brass=0xc48746;
const {cos,sin,PI}=Math,tau=2*PI,axis=[PI/2,0,0],sides=[-1,1];
function grid(A,c,paper){
 const {b,d,w,h}=A;
 b(0,h*.5,-d+.061,w,h,.12,paper,2);
 for(let i=0;i<6;i++){
   const x=(w-.218)*(i/5-.5);
   b(x,h*.5,-d+.25,.158,h,.278,c,8);
   b(x,h-.21,-d*.5,.173,.364,d,c,8)
 }
 b(0,h-.393,-d+.593,w-.128,.036,.169,cream,0,.89)
}
function lamps(A,c=cream){
 const {w,h,d,lamp}=A;
 for(let i=-1;i<=1;i++){
    const x=w*i*.317;
    pendant(A,x,h*.617,-d*.328,.279);
    lamp(x,h*.548,-d*.319,c,2.431,1.899);
    lamp(x,h*.478,-d*.733,i===0?coral:cream,2.745,1.962)
 }
}
function bench(A,x,z,len,y=.883,depth=1.044){
 const {b,shade}=A;
 b(x,y-.047,z,len,.094,depth,teak,1);
 for(let s of sides)for(const v of sides)b(x+s*len*.41,(y-.093)/2,z+depth*.379*v,.084,y-.093,.086,ink,8);
 b(x,.26,z,len*.933,.069,depth*.83,wood,1);
 shade(x,z,len*.61,depth*.733)
}
function hoop(A,x,y,z,r,c,light=.839){
 const {ring,disk}=A;
 disk(x,y,z-.087,r+.123,.154,ink,8,0,axis,40);
 ring(x,y,z,r,.047,c,light);
 ring(x,y,z,r*.77,.013,cream,.246);
 for(let j=0;j<18;j++){
   const a=tau*j/18;
   disk(x+r*.889*cos(a),y+r*.889*sin(a),z,.029,.072,c,0,light*.72,axis,7)
 }
}
function mannequin(A,x,y,z,c,spin){
 const {rod,disk,orb,soft,bind}=A;
 bind((m,t)=>{
    const a=spin+.537*sin(t*.42+2*x);
    m.makeRotationY(a).setPosition(x-x*cos(a)-z*sin(a),0,z-z*cos(a)+x*sin(a))
 },()=>{
    disk(x,y+.045,z,.253,.09,ink,8);
    disk(x,y+.543,z,.032,1.023,brass,8);
    rod([x,y+.628,z],[x,y+1.241,z],.473,c,2,.049,.167,22);
    rod([x,y+1.211,z],[x,y+1.602,z],.17,c,2,.047,.286,19);
    soft(x,y+1.611,z,.606,.184,.341,c,.061);
    disk(x,y+1.753,z,.109,.214,teak,1);
    orb(x,y+1.895,z,.122,.094,.122,brass,8);
    disk(x,y+1.245,z,.181,.056,cream,8,.294);
    for(let s of sides)rod([x+s*.22,y+1.638,z],[x+s*.429,y+1.372,z],.119,c,2,0,.093)
 })
}
export function clothHouse(A){
 const {w,h,d,b,rod,detail,resident,shade}=A;
 grid(A,0x895c45,red);lamps(A,0xffd3a1);
 b(0,3.5,-d+1.11,w,.251,2.231,teak,1);
 b(0,3.393,-d+2.213,w,.054,.111,cream,0,1.158);
 const scrolls=Math.floor((w*.5-.33)/.644);
 for(let i=-scrolls;i<=scrolls;i++){
   const x=i*.644;
   rod([x,3.619,-d+1.614],[x,5.39,-d+1.614],.246,[cream,coral,yolk,sage,red,blue][(i+8)%6],3);
   rod([x,5.39,-d+1.614],[x,5.47,-d+1.614],.109,teak,1)
 }
 for(let s of sides){
   curtain(A,s*(w*.5-.671),.03,-.354,h-.218,1.223,0x9a3644);
   mannequin(A,s*w*.3196,.155,-1.385,s<0?0xffc688:0x4898b7,s*.14);
   b(s*w*.3196,.077,-1.385,1.43,.154,1.557,wood,1);
   shade(s*w*.3196,-1.385,1.026,1.08)
 }
 bench(A,0,-2.628,4.965,.982);
 b(.11,1.012,-2.625,2.471,.052,.982,red,3);
 for(let i=0;i<9;i++)b(.431,1.053+i*.054,-2.516,1.278,.054,.619,i%2?cream:blue,3,0,[0,sin(i*1.733)*.143,0]);
 detail(()=>{
    for(let j=0;j<7;j++)rod([-1.882+j*.127,.998,-2.472],[-1.882+j*.127,1.23,-2.472],.058,j%2?coral:yolk,2)
 });
 resident(6,-1.418,-3.461,.212)
}
export function laundry(A){
 const {w,d,h,b,disk,ring,bind,lamp,rod,detail,shade}=A;
 grid(A,0x186b74,0x337e92);
 const n=Math.min(8,Math.floor((w-1.481)/1.126));
 for(let j=0;j<n;j++){
    const x=(j-(n-1)*.5)*1.125,z=-d+1.067;
    b(x,.982,z-.471,1.074,1.882,.94,j%2?0xe2ac7a:0x96c2bf,8);
    b(x,1.741,z+.027,.979,.289,.06,ink,8);
    for(let k=0;k<3;k++)b(x-.262+.127*k,1.748,z+.061,.071,.062,.027,k===0?yolk:cyan,0,1.491);
    for(let k=0;k<2;k++){
       const y=.48+k*.736;
       disk(x,y,z+.067,.338,.116,blue,8,0,axis,20);
       ring(x,y,z+.124,.327,.032,j%3?brass:cream,.351);
       if(!k&&j%3!==1)bind((m,t)=>{
          const a=1.317*t+j*4.;
          m.makeRotationZ(a).setPosition(x-x*cos(a)+y*sin(a),y-y*cos(a)-x*sin(a),0)
       },()=>disk(x+.134,y+.034,z+.137,.111,.019,cream,2,.292,axis,8))
    }
 }
 rod([-w*.5,2.291,-1.338],[w*.5,2.291,-1.338],.028,teak);
 for(let k=0;k<5;k++){
    const x=.784*(k-2),z=-1.337,y=1.721;
    const c=[0xf7dfb6,coral,blue,0x5bbca6,red][k];
    rod([x,2.291,z],[x,2.118,z],.017,brass);
    for(let s of sides)b(x+.303*s,1.937,z,.184,.37,.093,c,3,0,[0,0,s*.567]);
    b(x,y,z,.583,.891,.065,c,2);
    detail(()=>b(x,y-.113,z+.038,.566,.118,.027,c===blue?white:blue,3));
 }
 b(w*.379,.39,-1.72,.732,.78,.75,blue,8);
 shade(w*.38,-1.722,.65,.653);
 for(let s of sides){
   lamp(s*w*.273,h-.385,-1.194,s>0?0x82ffe1:cream,2.481,1.727);
   b(s*w*.276,h-.166,-1.522,w*.38,.083,.22,cream,0,1.26)
 }
 lamp(0,2.323,-d+.875,0xb7caff,2.973,2.329)
}
export function clayShop(A){
 const {w,d,h,b,disk,rod,orb,ring,detail,resident}=A;
 grid(A,wood,0x47343c);lamps(A,0xffb26d);
 const kiln=-w*.254;
 b(kiln,1.848,-d+.575,4.161,3.696,1.113,red,1);
 rod([kiln,3.696,-d+.653],[kiln,4.319,-d+.586],.629,teak,8,0,.348);
 disk(kiln,(h+4.27)*.5,-d+.586,.341,h-4.268,brass,8);
 hoop(A,kiln,1.818,-d+1.261,1.43,coral,1.737);
 disk(kiln,1.818,-d+1.392,.994,.111,0xff561b,0,.671,axis,32);
 for(let i=-2;i<=2;i++)b(kiln+i*.294,1.818,-d+1.467,.034,1.589,.061,wood,8);
 const rack=w*.171;
 for(let i=0;i<6;i++){
    const y=.219+i*.746;
    b(rack,y,-d+.659,5.412,.078,.732,teak,1);
    for(let j=0;j<9;j++){
      const x=rack+(j-4)*.559,z=-d+.719,c=[coral,cream,teak,sage,blue][(j+i*3)%5];
      const r=.128+.047*cos(j*1.812);
      orb(x,y+.243,z,r,.199,r,c);
      disk(x,y+.429,z,r*.62,.197,c,0);
      detail(()=>ring(x,y+.522,z,r*.673,.012,brass,0,axis))
    }
 }
 for(let s of sides)b(rack+s*2.639,2.381,-d+.481,.107,4.762,.526,ink,8);
 bench(A,.7,-1.416,6.142);
 for(let j=0;j<8;j++){
   const x=-1.533+j*.578,c=[0xffc685,0x287770,coral][j%3],z=-1.666;
   const y=.903;
   rod([x,y,z],[x,y+.197,z],.139,c,0,0,.227);
   rod([x,y+.197,z],[x,y+.486+.111*cos(j*1.84),z],.225,c,0,0,.136)
 }
 resident(3,.418,-2.345,.033)
}
export function bikeRoom(A){
 const {d,w,h,b,ring,rod,lamp,disk,bind}=A;
 grid(A,red,0x362938);
 lamps(A,0xb9f1fa);
 for(let j=-1;j<=1;j++){
   const x=j*w*.306,y=2.131+cos(PI*j)*.421,z=-1.969;
   for(let s of sides){
      const u=x+s*.891;
      rod([u,h,z],[u,y,z],.012,brass);
      ring(u,y,z,.551,.074,ink);
      ring(u,y,z,.469,.021,cream,.618);
      disk(u,y,z,.091,.124,wood,8,0,axis);
      bind((m,t)=>{
        const a=(.411+Math.abs(j)*.23)*t;
        m.makeRotationZ(a).setPosition(u-u*cos(a)+y*sin(a),y-u*sin(a)-y*cos(a),0)
      },()=>{
        for(let k=0;k<10;k++){
          const a=tau*k/10;
          rod([u,y,z],[u+.486*cos(a),y+.486*sin(a),z],.012,0x9caebe,8)
        }
      })
   }
   const c=[coral,cyan,yolk][j+1];
   const a=[x-.89,y,z],f=[x+.89,y,z],p=[x-.15,y+.072,z],s=[x-.362,y+.86,z],o=[x+.632,y+.8,z];
   for(const [a1,b1]of [[a,p],[p,o],[a,s],[o,s],[s,p],[o,f]])rod(a1,b1,.048,c,8,.33);
   b(x-.413,y+.922,z,.383,.117,.221,ink);
   rod(o,[x+.601,y+1.028,z],.044,ink);
   rod([x+.601,y+1.028,z-.376],[x+.601,y+1.028,z+.376],.047,ink);
   b(x,1.07,-d+.394,w*.297,2.14,.723,blue,8)
 }
 bench(A,0,-1.442,w-.964,.862);

}
export function glassworks(A){
 const {w,h,d,b,disk,lamp,ring,bind,rod,orb,shade}=A;
 grid(A,blue,0x2d3448);lamps(A,0xfab584);
 hoop(A,0,3.078,-d+.512,2.312,cream,1.157);
 for(let j=-2;j<=2;j++){
   const x=j*w*.18,y=3.511+1.314*sin(1.843*j),z=-1.798;
   const c=[red,cyan,coral,blue,yolk][j+2];
   rod([x,h,z],[x,y,z],.019,brass);
   bind((m,t)=>{
      const a=t*(.47+.291*cos(j*2.339));
      m.makeRotationY(a).setPosition(x-x*cos(a)-z*sin(a),0,z-z*cos(a)+x*sin(a))
   },()=>{
     const p=[x,y-.96,z],q=[x,y+.994,z];
     for(let i=0;i<5;i++){
       const a=i*tau/5;
       const k=[x+.614*cos(a),y,z+.614*sin(a)];
       rod(k,p,.026,brass,8,.335);rod(k,q,.026,brass,8,.335)
     }
     ring(x,y,z,.612,.036,c,.813,axis);
     orb(x,y,z,.34,.64,.34,c,0,1.19)
   });
   disk(x,.255,z,.52,.51,teak,1);
   disk(x,.528,z,.548,.045,c,0,.812);
   shade(x,z,.679,.687)
 }
}
export function loftSchool(A){
 const {w,h,d,b,lamp,rod,detail,disk,ring,bind}=A;
 grid(A,brass,0x4d293b);lamps(A,0xffb462);
 // A set of moving harbour beacons and tethered flight models.
 for(let j=-2;j<=2;j++){
   const x=j*w*.183,z=-d+.6;
   const y=2.833+sin(j*2.164)*1.376;
   b(x,y,z,1.939,2.839,.086,ink,8);
   disk(x,y,z+.095,.741,.039,[cyan,cream,coral,red,white][j+2],0,.71,axis,27);
   ring(x,y,z+.121,.894,.028,cream,.72);
   for(let k=0;k<4;k++)b(x,y-.341+k*.271,z+.188,1.689,.079,.041,ink,8)
 }
 for(let i=0;i<3;i++){
    const x=(i-1)*w*.267,y=3.432+sin(i*1.792)*.682,z=-1.861;
    rod([x,h,z],[x,y+.203,z],.014,brass);
    bind((m,t)=>{
       const a=.563*sin(1.372*t+.339*i);
       m.makeRotationY(a).setPosition(x-x*cos(a)-z*sin(a),0,z-z*cos(a)+x*sin(a))
    },()=>{
       const c=i%2?cyan:coral;
       b(x,y,z,.429,.431,2.559,cream,8);
       for(let s of sides){
          b(x+s*.583,y,z,.939,.224,1.458,c,8,.4,[.14,s*.631,s*.24]);
          b(x+s*.257,y+.304,z-.661,.123,.639,.584,ink,8,0,[.139,0,-s*.631])
       }
    })
 }
 bench(A,0,-1.97,w*.83,1.147);
 for(let k=-2;k<=2;k++)chair(A,k*1.593,0,-2.953,.694,blue)
}
export function swimHall(A){
 const {d,w,h,b,rod,lamp,shade,resident,detail}=A;
 grid(A,0x2d7979,0x112438);
 // Sunken pool, edge channel, tiled apron and access ladder.
 b(0,.29,-2.671,w-.359,.601,4.271,0x1c697b,9);
 b(0,.612,-2.671,w-.577,.044,3.899,0x19626b,13,.412);
 b(0,.469,-.507,w-.11,.939,.209,0x20828c,8);
 b(0,.909,-.491,w-.08,.039,.217,cyan,0,1.237);
 for(let s of sides){
    b(s*(w*.5-.889),.483,-2.627,1.653,.967,4.428,teak,1);
    palm(A,s*(w*.5-.811),1.012,-3.569,.947,0xc47442);
    palm(A,s*(w*.5-.872),1.012,-1.666,.76,0x49847a);
    lamp(s*w*.364,2.848,-d+.978,0xffac5b,2.996,2.032);
    lamp(s*w*.237,2.124,-1.062,0x44d2f8,3.479,2.159)
 }
 for(let k=-4;k<=4;k++){
    const x=k*1.173;
    rod([x,.449,-d+.781],[x,1.821,-d+.781],.177,0x3aaaa4,8);
    rod([x,1.82,-d+.781],[x,1.731,-d+1.304],.147,brass,8);
    rod([x,1.706,-d+1.301],[x,.583,-d+1.148],.027,cyan,9,1.016);
    b(x,3.083,-d+.448,.783,4.313,.072,0x387484,9,.742);
    b(x,4.479,-1.323,1.138,.146,2.427,wood,1,0,[.153,0,.04]);
    rod([x,h,-2.436],[x,4.646,-2.436],.039,brass);
    rod([x,h,-.216],[x,4.312,-.216],.022,ink);
    rod([x,4.52,-1.415],[x,4.209,-1.415],.076,ink);
    b(x,4.209,-1.415,.796,.047,.63,cream,0,.926)
 }
 for(let i=0;i<2;i++){
    const x=3.681+i*.673;
    A.tube([[x,.621,-1.759],[x,1.579,-1.826],[x,1.842,-2.117],[x,1.481,-2.388],[x,.632,-2.443]],.046,brass)
 }
 for(let j=0;j<3;j++)rod([3.682,.83+j*.236,-1.763],[4.35,.83+j*.236,-1.763],.042,brass);
 lamp(0,3.412,-2.763,0x61d1d7,3.22,3.02)
}
