import {S,glow,wood,metal,enamel,lit,grate,slate,steel,gun,ink,prune,bark,oak,gold,bronze,brass,
 peacock,marine,lagoon,garnet,limestone,amber,opal,cream,chalk,ivory} from './approach-mill.js';
import {pot} from './approach-life.js';
const {sin,cos}=Math;
const counter=5.679;
const pigments=[lagoon,garnet,slate,oak,prune,peacock,bronze];

// The inner walk looks into the backs of the old river workshops. Each
// object sits on the joinery, clear of the mullions, at its physical scale.
function books(h,x,y,z,n,k){
 const unit=.102;
 for(let j=0;j<n;j++){
    const a=x+(j-.5*n+.5)*unit,d=.297+.113*sin(k+4.168*j);
    const c=pigments[(j+k)%7];
    h.base(a,y,z,unit-.009,d,.209,c,wood);
    if(j%3!==1)h.box(a,y+d*.72,z-.108,.077,.031,.013,brass,metal)
 }
}
function binding(h,x,y,z,w){
 const left=x-.196*w,right=x+.181*w;
 books(h,right,y,z,7,4);
 // A book press with a threaded vertical spindle.
 h.box(left,y+.057,z,.796,.114,.485,bark,wood);
 for(let j=0;j<3;j++){
    h.box(left,y+.138+j*.063,z,.537,.056,.328,j===1?peacock:chalk,wood);
    h.box(left,y+.167+j*.063,z,.564,.013,.342,j===1?brass:garnet,wood)
 }
 for(let s of S)h.box(left+s*.343,y+.459,z,.069,.813,.171,bronze,metal);
 h.box(left,y+.346,z,.634,.095,.424,oak,wood);
 h.box(left,y+.81,z,.813,.108,.217,gold,metal);
 h.cylinder(left,y+.727,z,.054,.667,steel,grate,8);
 h.box(left,y+1.102,z,.531,.061,.067,bronze,metal);
 for(let s of S)h.box(left+s*.236,y+1.093,z,.103,.091,.091,gold,metal)
}
function vessel(h,x,y,z,r,d,c,neck){
 const profile=[[.61,0],[.69,.07],[1,.39],[.87,.683],[neck,.851],[neck,.977],[neck+.086,1]];
 h.turn(x,y,z,profile.map(([u,v])=>[u*r,v*d]),c,enamel,9,'y');
 h.cylinder(x,y+d,z,r*(neck+.088),.033,brass,metal,9);
 h.cylinder(x,y+d+.018,z,r*neck*.835,.007,ink,metal,9)
}
function pottery(h,x,y,z,w,index){
 const a=x-w*.176,b=x+w*.181;
 if(index===0){
    vessel(h,a,y,z,.192,.804,lagoon,.239);
    vessel(h,b,y,z,.221,.489,ivory,.588);
    vessel(h,b+.276,y,z-.125,.107,.324,garnet,.413)
 }else{
    h.disk(a,y+.411,z,.366,.116,lagoon,enamel,14);
    h.disk(a,y+.411,z-.069,.314,.031,cream,enamel,14);
    h.ring(a,y+.411,z-.097,.241,.027,bronze,metal,13,4);
    h.disk(a,y+.411,z-.122,.141,.023,peacock,enamel,11);
    h.box(a,y+.038,z,.531,.076,.277,bark,wood);
    vessel(h,b,y,z,.208,.729,prune,.372)
 }
}
function music(h,x,y,z,w){
 const a=x-w*.189,b=x+w*.179;
 h.box(a,y+.344,z,.796,.673,.421,prune,enamel);
 h.box(a,y+.659,z,.846,.112,.442,oak,wood);
 for(let s of S){
    h.disk(a+s*.186,y+.337,z-.227,.152,.054,gun,metal,10);
    h.disk(a+s*.186,y+.337,z-.262,.109,.044,ink,enamel,10);
    h.disk(a+s*.186,y+.337,z-.303,.052,.037,brass,metal,8)
 }
 h.led(a,y+.568,z-.216,.597,.041,.039,amber,.954);
 h.box(b,y+.346,z+.114,.103,.679,.148,gold,metal);
 h.box(b,y+.058,z,.732,.116,.362,oak,wood);
 h.disk(b,y+.626,z,.485,.095,gun,metal,23);
 h.disk(b,y+.626,z-.081,.463,.09,ink,enamel,23);
 for(let r of [.367,.409])h.ring(b,y+.626,z-.132,r,.01,steel,metal,16,3);
 h.disk(b,y+.626,z-.15,.176,.043,garnet,enamel,12);
 h.moving(12,b,y+.626,()=>{
    h.disk(b,y+.626,z-.184,.068,.028,gold,metal,9);
    h.box(b-.12,y+.626,z-.182,.047,.064,.017,cream,metal)
 })
}
function camera(h,x,y,z,w){
 const a=x-w*.187,b=x+w*.186;
 // Folding field camera and a slide box.
 h.box(a,y+.471,z,.582,.408,.366,prune,wood);
 h.box(a,y+.718,z,.683,.067,.394,bronze,metal);
 h.box(a-.131,y+.794,z,.193,.107,.129,gun,metal);
 h.disk(a,y+.473,z-.19,.161,.271,slate,metal,12);
 h.disk(a,y+.473,z-.336,.148,.061,gold,metal,12);
 h.disk(a,y+.473,z-.378,.113,.048,marine,enamel,12);
 h.disk(a-.027,y+.506,z-.413,.036,.022,opal,enamel,8);
 for(let s of S)h.beam([a+s*.229,y,z-.099],[a,y+.348,z],.044,.058,gold,metal);
 h.beam([a,y,z+.221],[a,y+.361,z],.049,.059,gun,metal);
 h.box(b,y+.101,z,.498,.196,.399,lagoon,enamel);
 for(let j=0;j<5;j++)h.box(b,y+.232,z+.058*j-.12,.427,.218+.037*cos(j),.021,
                             j%2?limestone:chalk,wood);
 h.box(b,y+.104,z-.217,.248,.083,.032,brass,metal)
}
function tea(h,x,y,z,w){
 const a=x-w*.174,b=x+w*.189;
 vessel(h,a,y,z,.243,.364,peacock,.409);
 h.ring(a,y+.38,z,.222,.025,gold,metal,13,4);
 h.rail([a+.149,y+.171,z],[a+.287,y+.247,z],.061,brass,metal,6);
 h.rail([a+.287,y+.247,z],[a+.377,y+.422,z],.038,brass,metal,6);
 h.cylinder(a,y+.417,z,.051,.088,bark,metal,7);
 h.box(b,y+.047,z,.86,.078,.474,oak,wood);
 for(let j=0;j<3;j++){
    const v=b+(j-1)*.24;
    h.cylinder(v,y+.104,z,.112,.032,peacock,enamel,9);
    h.cylinder(v,y+.201,z,.083,.179,ivory,enamel,9);
    h.cylinder(v,y+.294,z,.069,.012,bark,wood,9);
    h.cylinder(v,y+.264,z,.089,.026,bronze,metal,9)
 }
}
function observatory(h,x,y,z,w){
 const a=x-w*.169,b=x+w*.177;
 h.box(a,y+.056,z,.984,.097,.499,bark,wood);
 for(let j=-2;j<=2;j++){
   const u=a+.174*j,d=[.381,.661,.976,.738,.46][j+2];
   h.base(u,y+.097,z,.139,d,.211,j%2?peacock:marine,enamel);
   h.led(u,y+d+.074,z,.154,.034,.221,j===0?amber:opal,.96);
   if(j%2===0)h.led(u+.033,y+.13+.47*d,z-.109,.019,d*.736,.026,cream,.834)
 }
 h.cylinder(a,y+1.22,z,.023,.323,brass,metal,6);
 h.sphere(b,y+.652,z,.321,peacock,enamel,10);
 h.cylinder(b,y+.176,z,.059,.397,bronze,metal,8);
 h.cylinder(b,y+.053,z,.297,.092,gold,metal,10);
 h.ring(b,y+.652,z,.413,.026,gold,metal,16,4);
 h.ring(b,y+.652,z,.386,.019,brass,metal,16,4,'y')
}
const make=[binding,pottery,music,camera,tea,observatory];

export function display(h,x,z,w,y,id,index,mode){
 const v=counter,Z=z+.847;
 const edge=y-.859;
 const mark=mode===2?amber:opal;
 if(mode===1){
    // Partly lowered roller blinds leave some light at the sill.
    const step=.387+.122*sin(id+index);
    const lower=5.112+step;
    h.base(x,lower,z+.381,w-.344,edge-lower,.092,slate,grate);
    h.box(x,lower,z+.304,w-.256,.089,.107,bronze,metal);
    h.box(x,lower-.131,z+.309,.338,.159,.073,gold,metal);
    h.led(x,5.029,z+.169,w-.442,.048,.066,mark,.459);
    return
 }
 h.box(x,v+.044,Z+.244,w-.32,.032,.086,bronze,metal);
 h.led(x,v-.048,Z-.379,w-.544,.026,.026,mark,.772);
 h.box(x,edge+.165,Z,w-.437,.082,.188,bronze,metal);
 h.led(x,edge+.109,Z,w-.519,.037,.13,mark,.836);
 h.fine(()=>{
   if(mode===2){
     make[id](h,x,v,Z,w,index);
     const r=id===5?1.531:id===4?.864:id===1?.988:1.219;
     const a=Z+.164;
     h.box(x,v+r,a,w-.453,.109,.514,oak,wood);
     h.led(x,v+r-.071,a-.213,w-.633,.018,.072,amber,.716);
     if(id%2===0)books(h,x+w*.164,v+r+.057,a,6,id);
     else{
       for(let j=0;j<3;j++){
         const u=x+w*(j-1)*.227,d=.196+.036*j;
         h.base(u,v+r+.057,a,.263,d,.306,[peacock,oak,prune][j],wood);
         h.box(u,v+r+.057+d,a,.288,.048,.334,brass,metal)
       }
     }
     for(let s of S){
        const u=x+s*w*.388;
        h.base(u,v-.137,z+.296,.104,edge-v+.222,.168,bronze,metal);
        h.box(u,v+.477,z+.198,.052,.188,.046,gold,metal)
     }
   }else{
     const side=id%2?1:-1;
     pot(h,x+side*w*.204,v+.008,Z,.154,.842+.179*cos(id),id+1,lagoon);
     books(h,x-side*.21*w,v+.008,Z,5,id);
     h.box(x,v+.85,Z+.21,w-.687,.056,.334,oak,wood);
     h.led(x,v+.812,Z+.08,w-.84,.024,.036,opal,.574);
     if(id===4){
        const a=x-.177*w,b=v+1.219;
        h.cylinder(a,v+.919,Z,.266,.077,bronze,metal,10);
        h.cylinder(a,v+1.036,Z,.043,.181,brass,metal,7);
        h.sphere(a,b,Z,.179,lagoon,enamel,10);
        h.ring(a,b,Z,.267,.018,gold,metal,16,4);
        h.ring(a,b,Z,.21,.012,brass,metal,12,4,'y');
        h.moving(12,a,b,()=>h.disk(a+.264,b,Z,.037,.053,glow(cream,.884),lit,9))
     }
   }
   if(id===5){
      h.box(x,7.716,z+.041,w-.31,.268,.212,bronze,metal);
      for(let j=0;j<4;j++){
         const u=x+(j-1.5)*w*.203;
         h.box(u,9.121,z+.269,.069,2.643,.081,gold,metal);
         h.box(u,9.783,z+.299,.286,.107,.086,lagoon,enamel)
      }
   }
 })
}
