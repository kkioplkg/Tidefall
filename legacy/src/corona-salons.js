import {lantern,divan,table,rosette,potted,wall} from './corona-home.js';
export {arboretum} from './corona-home.js';
import {sides,turn,lit,metal,opal,panel,oak,leaf,pebble,clock,vents,black,coal,slate,iron,
  copper,dark,brass,chrome,aqua,ice,cool,warm,milk} from './corona-frame.js';
const {sin,cos,PI}=Math;
const rose=0xff9472,walnut=0x824331,claret=0x853440,indigo=0x253353,
  teal=0x276962,white=0xffe6bd,tan=0xc77546,
  cream=0xf4c288,blush=0xce6770,denim=0x4e5f96,storm=0x4f3d54;

// The organ pipes vary in length and taper into two acoustic side walls.
export function studio(F){
 const {light,drum,box,rail,face,swing,occupant,mid}=F;
 light(-2.943,3.123,2.318,rose,4.28,2.721);
 light(2.671,3.133,2.032,ice,4.071,2.871);
 light(.42,4.292,3.238,warm,3.867,2.72);
 light(.0,1.611,2.713,milk,2.926,1.837);
 wall(F,0x472739,0x764337);
 for(let j=-10;j<=10;j++){
    const x=j*.401,h=2.83+2.16*cos(j*.33)**2+.582*cos(j*.87);
    drum(x,h*.5+.49,.526,.129,h,j%3?copper:brass,metal,8);
    drum(x,h+.506,.526,.148,.114,chrome,metal,8);
    if(Math.abs(j)%3===1)box(x,h*.5+.49,.661,.031,h-.151,.026,lit(warm,.673),panel);
    mid(()=>{
      box(x,h+.173,.661,.129,.222,.064,dark);
      box(x,h+.037,.661,.168,.051,.092,brass);
      if(j%2===0)drum(x,1.122,.526,.162,.143,brass,vents,7)
    })
 }
 const v=2.271;
 F.shade(0,v,1.975,1.815,.936);
 drum(0,.157,v,1.195,.313,slate,metal,16);
 drum(0,.341,v,1.112,.077,lit(warm,.914),panel,16);
 drum(0,.479,v,.946,.21,copper,vents,16,.87);
 drum(0,.623,v,.822,.091,iron,metal,16);
 const height=3.667;
 drum(.0,3.83,v,.043,6.56,brass,metal,8);
 for(const side of sides){
   const y=height+side*1.807;
   drum(0,y,v,.186,.522,copper,vents,10);
   drum(0,y-side*.143,v,.209,.082,lit(white,1.206),panel,12)
 }
 // The image of the planet is also a scale model in the acoustic hall.
 // Two gimbals carry independent ephemeris pointers around a ribbed globe.
 const globe=(u,j,t)=>{
   const h=2*t-1;
   return [Math.cos(u)*j*Math.sqrt(1-h*h),height+j*h,v+Math.sin(u)*j*Math.sqrt(1-h*h)]
 };
 swing(0,height,v,t=>t*.091,()=>{
   for(let i=0;i<24;i++){
     const a=turn*i/24,b=turn*(i+.947)/24;
     for(let k=0;k<10;k++){
       const radius=.827+.014*cos(i*2.43+k*.871);
       const L=globe(a,radius,k/10),R=globe(b,radius,k/10);
       const P=globe(a,radius,(k+1)/10),Q=globe(b,radius,(k+1)/10);
       const c=sin(4*a+k*.82)+.466*cos(3*a+k*1.42);
       const tone=c>.43?0x9cd4d7:c>-.156?0x4084a7:0x315780;
       if(k===0)face(P,Q,R,L,tone,opal);
       else face(L,R,Q,P,tone,opal)
     }
   }
 });
 for(let i=0;i<2;i++){
   const lean=i?1.483:-1.396,R=i?1.226:1.482;
   const phase=i?-.162:.113;
   swing(0,height,v,t=>phase*t,()=>{
      const pos=(a,rise=0,offset=0)=>[cos(a)*(R+rise),
         height+sin(a)*(R+rise)*sin(lean)+offset*cos(lean),
         v+sin(a)*(R+rise)*cos(lean)-offset*sin(lean)];
      const shade=i?brass:copper;
      for(let j=0;j<36;j++){
         const a=j*turn/36,b=a+turn/36;
         face(pos(a),pos(b),pos(b,-.087),pos(a,-.087),shade);
         face(pos(a,-.078),pos(b,-.078),pos(b,-.121),pos(a,-.121),lit(i?milk:warm,1.216),panel);
         face(pos(a),pos(b),pos(b,0,.061),pos(a,0,.061),chrome);
         if(j%3===0)rail(pos(a,.077),pos(a,-.033),.043,brass)
      }
      for(let j=0;j<3;j++){
         const angle=turn*(j+.238)/3;
         const p=pos(angle,-.044),h=j?.074:.116;
         drum(...p,h,.193,j?chrome:i?lit(ice,1.093):lit(warm,1.521),j?metal:panel,9,.727)
      }
   })
 }
 for(const s of sides){
   for(let j=0;j<3;j++){
     const x=s*(1.543+j*.316),top=2.128-.286*j;
     rail([x,.356,.993],[x,top,.993],.117,copper);
     box(x,top-.091,.993,.22,.062,.275,lit(white,.742),panel)
   }
   box(s*2.011,.214,.976,1.133,.423,.58,walnut,oak)
 }
 for(let s of sides){
   const x=s*3.333;
   divan(F,x,1.423,2.282,s<0?claret:teal);
   table(F,x+.347*s,2.493,.531);
   lantern(F,x-.331*s,3.663,1.789,s<0?rose:ice,.349);
   potted(F,s*4.863,0,2.87,.86,slate)
 }
 occupant('Bay · recital',2,-3.481,1.527,.15,.481)
}

export function supper(F){
 const {box,drum,light,mid,rail,w,occupant}=F;
 light(-2.78,2.817,2.219,warm,3.089,3.228);
 light(2.913,2.843,2.411,rose,3.791,2.972);
 light(.267,2.485,1.954,milk,4.174,2.417);
 light(-.981,5.488,1.328,rose,4.167,2.198);
 wall(F,0x673432,dark);
 F.shade(0,1.441,w,.986,.885);
 box(0,.536,1.442,w-.857,1.072,.729,walnut,oak);
 box(0,1.147,1.442,w-.716,.159,.88,brass);
 box(0,1.016,1.838,w-.734,.052,.06,lit(warm,.971),panel);
 for(let i=-3;i<=3;i++){
    const x=i*1.129;
    if(i%2===0){
      F.shade(x,2.619,.558,.587,.914);
      drum(x,.214,2.619,.064,.438,chrome,metal,8);
      drum(x,.069,2.619,.224,.138,dark,metal,10);
      drum(x,.464,2.619,.239,.123,claret,pebble,12)
    }
    if(Math.abs(i)===3||Math.abs(i)===1)lantern(F,x,3.749+.41*cos(i*.967),2.151,i<0?milk:warm,.31,1.247);
    if(Math.abs(i)%2===1)box(x,2.617,.602,.044,3.217,.217,brass)
 }
 const bottle=(x,y,z,c,H,r=.081)=>{
   const body=.624*H;
   drum(x,y+body*.5,z,r,body,c,opal,7,.942);
   drum(x,y+H*.699,z,r*.944,H*.161,c,opal,7,.415);
   drum(x,y+.889*H,z,r*.38,H*.228,walnut,metal,7);
   F.fine(()=>{
      box(x,y+body*.481,z+r*.931,.101,.089,.016,cream,oak);
      drum(x,y+.968*H,z,r*.472,.031,brass,metal,6)
   })
 };
 for(let j=0;j<3;j++){
   const y=1.803+.612*j;
   for(let s of sides){
     box(s*2.424,y,.382,3.556,.083,.474,copper);
     box(s*2.427,y-.053,.57,3.372,.038,.054,lit(rose,.957),panel);
     mid(()=>{
       for(let i=0;i<11;i++){
         const x=s*(.918+i*.307);
         if((i+3*j+s)%5===0)continue;
         const c=[teal,0x512939,0x334761,0x745335,claret][(11+i+j+s)%5];
         const H=.279+.223*(.5+.5*cos(i*19+j*17+s*.823));
         bottle(x,y+.044,.391,c,H,.07+.02*sin(i*3.14+s*6.71))
       }
     })
   }
 }
 // Old counters on the east roof retain a stepped, backlit solar crest.
 const crest=(theta,r)=>[1.173*cos(theta)*r,5.11+sin(theta)*r,.548];
 for(let i=0;i<24;i++){
   const a=(i+.027)*turn/24,b=(i+.91)*turn/24;
   const p=crest(a,1.021),q=crest(b,1.021);
   rail(p,q,.079,brass);
   rail(crest(a,.984),crest(b,.984),.044,lit(cream,.91),panel);
   if(i%2===1)rail(crest(a,1.074),crest(a,1.317),.069,brass)
 }
 for(let j=0;j<7;j++){
   const h=j*.137;
   const w=.812*Math.sqrt(1-h*h);
   box(0,4.984+h,.46,2*w,.067,.131,lit(j>3?rose:warm,.823),panel)
 }
 for(let j=-1;j<=1;j++){
   const x=j*.313;
   rail([x,4.841,.553],[x,4.331+.237*Math.abs(j),.553],.046,brass)
 }
 box(0,1.881,.632,.713,.071,.114,brass);
 for(let s of sides){
   box(s*2.891,5.007,.413,2.333,.074,.186,copper);
   box(s*2.781,5.142,.461,2.079,.044,.127,lit(warm,.897),panel);
   box(s*2.902,4.878,.416,1.883,.051,.183,copper);
   rail([s*.277,1.251,1.358],[s*.277,2.023,1.358],.118,chrome);
   rail([s*.272,1.928,1.372],[s*.272,1.928,1.698],.121,brass);
   rail([s*.272,1.928,1.699],[s*.272,1.814,1.699],.087,copper);
   mid(()=>{
     for(let j=0;j<3;j++){
       const x=s*(1.231+j*.297);
       bottle(x,1.229,1.327,j?teal:claret,.411+j*.062,.083)
     }
     for(const x of [2.168,2.511,2.967]){
       drum(s*x,1.266,1.626,.133,.072,cream,pebble,8);
       drum(s*x,1.369,1.633,.087,.173,chrome,opal,8,1.29)
     }
     for(let j=0;j<12;j++){
       const x=s*(.18+.32*j);
       box(x,.617,1.812,.054,.618,.043,brass)
     }
     box(s*2.139,.083,1.834,3.994,.116,.097,iron)
   })
 }
 box(0,1.276,1.663,1.071,.094,.318,slate,vents);
 for(let s of sides){
    table(F,s*3.316,3.334,.584,.729);
    potted(F,s*4.118,0,2.437,.882,copper)
 }
 occupant('Bay · last orders',1,-2.25,2.619,PI,.525)
}

export function radio(F){
 const {h,w,box,mid,rail,light,swing,face,occupant}=F;
 light(-2.137,3.419,2.383,ice,4.62,2.771);
 light(1.932,3.357,2.411,warm,4.83,2.258);
 light(.0,5.381,2.018,milk,2.532,2.867);
 wall(F,indigo,iron);
 F.shade(.0,1.864,w*.726,.819,.852);
 box(.0,.746,1.864,w-.92,.376,.778,iron,vents);
 box(.0,.987,1.864,w-.733,.106,.911,cool);
 box(.0,.923,2.303,w-1.063,.061,.039,lit(ice,.763),panel);
 for(let j=-3;j<=3;j++){
   const x=j*1.131;
   box(x,.332,1.867,.126,.664,.444,slate);
   box(x,1.347,1.776,.891,.586,.121,black);
   box(x,1.368,1.843,.797,.427,.021,j%2?lit(aqua,.783):lit(warm,.766),panel);
   mid(()=>{
      for(let i=-2;i<=2;i++)box(x+i*.131,1.326+.046*cos(j*4+i),1.862,.054,.193+.066*sin(i*7+j),.019,slate)
   })
 }
 for(let i=-2;i<=2;i++){
   const x=i*1.536;
   box(x,3.622,.448,1.342,2.604,.456,slate,vents);
   box(x-.519,3.622,.697,.062,2.225,.074,lit(ice,.702),panel);
   box(x,5.029,.562,1.322,.139,.486,chrome);
   mid(()=>{
      for(let j=0;j<7;j++){
        const v=2.793+j*.294;
        box(x+.099,v,.708,.947,.209,.063,j%2?coal:iron);
        box(x+.313,v,.761,.305,.099,.06,black);
        const dot=lit((i+j)%3===0?rose:ice,.781);
        box(x-.217,v,.754,.058,.061,.041,dot,j%3?panel:clock)
      }
   });
 }
 const z=2.112;
 for(let j=0;j<2;j++){
    swing(0,3.966,z,t=>.476*sin(t*.612+j*2.711),()=>{
       const r=j?.838:1.226;
       const P=(a,q)=>[q*cos(a),3.966+q*sin(a),z];
       for(let k=0;k<18;k++){
         const a=k*turn/18,b=a+turn/18;
         face(P(a,r-.073),P(b,r-.073),P(b,r),P(a,r),j?lit(ice,1.217):lit(warm,1.427),panel);
         if(k%3===0)rail(P(a,r-.149),P(a,r+.097),.048,chrome)
       }
    })
 }
 for(let j=-5;j<=5;j++){
    const x=j*.097,v=.404+.242*cos(j*2.019);
    rail([x,3.966-v*.5,2.112],[x,3.966+v*.5,2.112],.048,lit(j%2?milk:ice,.971),panel)
 }
 rail([0,h,2.112],[0,5.192,2.112],.077,brass);
 rail([0,5.192,2.112],[0,4.808,2.112],.038,chrome);
 for(let s of sides){
   divan(F,s*2.183,3.143,1.861,denim);
   lantern(F,s*2.791,4.117,2.833,white,.209)
 }
 occupant('Bay · repeater',7,.592,3.142,PI);
}

export function weavehouse(F){
 const {box,rail,drum,face,light,w,mid,occupant}=F;
 light(-3.219,3.381,2.663,warm,4.167,2.337);
 light(-.081,4.081,2.654,ice,4.339,1.741);
 light(3.161,3.297,2.514,milk,4.462,2.894);
 wall(F,storm,walnut);
 box(0,5.894,.991,w-.596,.144,.133,copper);
 box(0,5.988,1.102,w-.764,.044,.063,lit(milk,.889),panel);
 for(let i=-5;i<=5;i++){
   const x=i*.931,L=3.398+1.167*cos(i*.643)+.293*sin(2.476*i);
   const tint=[claret,teal,cream,denim,blush,0x806588,0xad6634][(i+14)%7];
   rail([x-.433,5.798,.999],[x+.433,5.798,.999],.087,brass);
   const strip=(t,h,offset=0)=>{
     const u=.97*h/L;
     const slide=.111*u*sin(3.417*i+u*4.71);
     return [x+.806*(t-.5)+slide,5.791-h+.047*sin(t*7.281+i)*u,
        .962+.114*cos(t*turn*2.578+.217*i+u*.297)*(.166+u)+.08*u*u+offset]
   };
   for(let j=0;j<13;j++){
      const s=j/13,t=(j+1)/13;
      for(let k=0;k<3;k++){
         const y=L*k/3,v=L*(k+1)/3;
         face(strip(s,y),strip(t,y),strip(t,v),strip(s,v),tint,pebble)
      }
      mid(()=>{
        const c=i%2?cream:walnut;
        face(strip(s,L-.118,.012),strip(t,L-.118,.012),strip(t,L-.074,.012),strip(s,L-.074,.012),c,leaf);
        if(j%2===1){
           const p=strip(s,L);
           const q=[p[0]+.031*sin(j),p[1]-.146-.062*cos(j+i),p[2]];
           rail(p,q,.019,c,pebble)
        }
      })
   }
   for(const s of sides)box(x+.253*s,5.789,1.038,.064,.171,.133,iron)
 }
 for(let k of sides){
   const x=k*2.611;
   F.shade(x,2.294,2.418,1.189,.863);
   box(x,.868,2.294,3.477,.168,.877,tan,oak);
   for(let s of sides)box(x+s*1.457,.413,2.3,.143,.816,.71,copper);
   lantern(F,x,3.338,2.631,white,.322);
   for(let j=0;j<6;j++){
     const y=.984+.084*j;
     box(x+.771*k,y,2.316,.838,.084,.574,j%2?cream:claret,pebble,.069*cos(j*3.74))
   }
   for(let j=0;j<4;j++){
      const u=x-.767*k+.169*j;
      const rise=.29+.061*sin(j*4.231+k);
      drum(u,.956+rise*.5,2.34,.072,rise,j%2?teal:denim,pebble,7);
      drum(u,.946+rise,2.34,.081,.039,cream,oak,7);
   }
   mid(()=>{
      box(x+.617*k,.293,2.236,.765,.492,.479,walnut,oak);
      box(x+.615*k,.448,2.489,.437,.063,.074,chrome);
      for(let i=0;i<2;i++){
         const q=x-.877*k;
         box(q,.293+i*.233,2.259,.713,.214,.516,storm,pebble);
         box(q,.293+i*.233,2.521,.267,.072,.054,cream)
      }
   })
 }
 occupant('Bay · cutter',0,0,2.691,.13)
}

export function daylight(F){
 const {box,drum,light,face,rail,swing,occupant,w,h}=F;
 light(.42,3.986,3.119,ice,4.814,2.346);
 light(-.577,1.926,1.828,warm,2.974,2.327);
 wall(F,0x263953,teal);
 for(let i=-2;i<=2;i++){
   const x=i*.842,z=1.726+.24*cos(i*1.63),Y=3.477+.719*sin(1.21*i+.614);
   rail([x,h,z],[x,Y+.751,z],.019,brass);
   swing(x,Y,z,t=>sin(t*.52+i*1.319)*.727,()=>{
      const p=[x,Y+.767,z],q=[x,Y-.952,z];
      const a=[x-.388,Y+.072,z],b=[x+.388,Y+.072,z];
      const hue=i%2?warm:ice;
      const rib=[x,Y+.054,z+.34];
      face(p,rib,a,a,lit(hue,.378),panel);
      face(p,b,rib,rib,lit(hue,.724),panel);
      face(q,a,rib,rib,lit(hue,.193),panel);
      face(q,rib,b,b,lit(hue,.463),panel);
      rail(p,rib,.033,brass);rail(rib,q,.032,chrome);
      rail(a,rib,.029,brass);rail(rib,b,.029,brass);
      F.mid(()=>{
         const e=[x+.091,Y-1.144,z+.027];
         rail(q,e,.019,copper);
         const k=[x+.061,Y-1.325,z+.078];
         const s=[x-.033,Y-1.317,z+.096],v=[x+.157,Y-1.264,z-.014];
         face(e,s,k,v,lit(i%2?ice:milk,1.228),panel);
         rail(a,p,.021,chrome);rail(a,q,.023,copper);
         rail(b,p,.021,chrome);rail(b,q,.023,copper)
      })
   });
 }
 F.shade(0,.832,w*.832,1.184,.938);
 box(0,.369,.659,w-.756,.738,1.171,walnut,oak);
 box(0,.793,.659,w-.662,.097,1.231,tan,oak);
 for(let j=-2;j<=2;j++){
    const x=j*.763;
    drum(x,.971,.766,.164,.268,claret,pebble,9);
    rosette(F,x,1.111,.764,.423,j+3)
 }
 for(const s of sides){
    lantern(F,s*2.091,s<0?4.962:5.477,2.474,s<0?ice:milk,.181,.923);
    box(s*.958,.407,1.259,1.776,.061,.041,brass)
 }
 divan(F,-.868,2.199,2.097,teal);
 table(F,.913,2.449,.473,.741);
 occupant('Bay · kite shelf',5,-.976,2.268,.184,.481)
}
