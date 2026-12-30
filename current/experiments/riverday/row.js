// Street fronts are laid out in metres along the pavement. Primary façades
// have recesses, sashes and a shop bay with room behind it. Rear tenements
// reuse the roof and chimney grammar without duplicating the joinery.
import {Draw,linear,frame,oct,rng,solid,edgeLoop,expand,belt,loft,shop,satin,gypsum,bronze,glow,plant,timber,cloth,wood,shingle,slate,brick,lime,rect,mix,oct as octagon,glass,grass} from './mesh.js';
import {arc,disk,bow,strand,irisMark} from '../highline/garden/mould.js';
import {orchidWindow,laneReturn} from './school-lane.js';
import {guesthouse} from './inn.js';
import {fitHome,sillLife,counterCase} from './window-rooms.js';
import {miette,mietteHours} from './miette.js';
import {address,windowPlan} from './room-plan.js';
import {business,part,skins as palette} from './streetkit.js';
import {road,home,iris,banks} from './layout.js';
const {PI,sin,cos,floor,round,hypot,min,max,abs}=Math;
const coal=0x1f3134,lead=0x3c474c,stone=0xbcb09a,marble=0xdbcab1,ochre=0xbba67f,white=0xf2eadb,brass=0xbe955b,oak=0x714432;
const skins=[
 [0xa46146,brick,0xe3ceaa,0x384655,0x264d43],
 [0xddc7a6,lime,0xf3e0c6,0x484a50,0x8b3431],
 [0xad9376,lime,0xd7c7ae,0x4b5249,0x234145],
 [0x9d5b3e,brick,0xc89d74,0x3c3437,0x253d49],
 [0xe2d5b3,lime,0xf4d396,0x844d35,0x356463],
 [0xe6c9ae,7,0xefe6ca,0x394445,0xa45939],
 [0x978879,lime,0xdecfb7,0x343943,0x493443],
 [0xb9785b,brick,0xf4d8b3,0x325b57,0x344939],
 [0xc8b998,lime,0xe6d2ad,0x364c54,0x5c2c28]
];
const gum=0x263533;
const groupAt=(F,u,v,a=0)=>frame(...F.at(u,v),F.a+a);
export function place(p,F,l,r,f,b,label,height=180,floor=road-.6){
 const [x,z]=F.at((l+r)/2,(b+f)/2);
 p.blocks??=[];p.blocks.push({x,z,w:r-l,d:abs(b-f),a:F.a,label,height,floor})
}
const cornice=(g,F,u,v,y,w,d,h,col,k=0)=>F.box(g,u,y,v,w,h,d,col,k);
export function cottage(g,F,w,d,Y,h,kind,P,rand,detail=null){
 const [wall,s,ash,roof]=P,W=w/2,D=d/2;
 const center=groupAt(F,0,-D);
 const dir=center.a;
 const ring=(width,depth,x=0,z=0)=>{
    return rect(x-width*.5,z-depth*.5,x+width*.5,z+depth*.5).map(a=>center.at(...a))
 };
 const tile=kind===0?0x5a5859:roof;
 let A=ring(w+.827,d+.844),B,C,rise;
 F.box(g,0,Y-.086,-D,w+.77,.261,d+.773,ash);
 if(h<=.2){
    edgeLoop(g,A,Y+.35,.665,.243,ash);
    F.box(g,0,Y+.896,-D-1.61,w*.379,1.819,d*.235,tile);
    F.box(g,0,Y+1.836,-D-1.61,w*.393,.108,d*.249,0x33383a,slate);
    return
 }
 if(kind===0||kind===2){
    rise=h*.736;
    B=ring(w-1.72,d-1.97);
    C=ring(max(1,w-.612*d),1.963);
    belt(g,A,B,Y,Y+rise,tile,shingle);
    belt(g,B,C,Y+rise,Y+h,tile,shingle);
    edgeLoop(g,B,Y+rise,.108,.132,lead,bronze)
 }else{
    B=ring(max(2.2,w-2.48),.672);
    belt(g,A,B,Y,Y+h,tile,shingle);C=B
 }
 g.cap(C,Y+h,0x484447);
 edgeLoop(g,A,Y+.083,.16,.236,lead,0);
 edgeLoop(g,C,Y+h+.028,.117,.152,lead,bronze);
 if(kind!==3&&w>6.321){
    const count=round(w/4.797);
    for(let j=0;j<count;j++){
       const u=(j+.5-count*.5)*w/count;
       const depth=kind===0||kind===2?.13:1.869;
       const v=-depth,top=Y+min(1.88,h*.64),e=top-Y;
       F.box(g,u,Y+e*.5,v-1.34,1.476,e,2.76,tile);
       F.box(g,u,Y+.506*e,v+.057,1.253,e*.934,.074,ash);
       F.box(g,u,Y+.517*e,v+.108,.959,e*.776,.048,0x4d4940,shop,0);
       F.box(g,u,top+.089,v-1.229,1.733,.241,3.032,lead);
       if(detail){
          F.box(detail,u,Y+.5*e,v+.188,.061,e*.831,.029,marble);
          F.box(detail,u,Y+.622*e,v+.172,1.06,.056,.05,marble);
          if(kind===0){
             const H=top+.656;
             g.polygon([F.p(u-.895,top+.206,v+.251),F.p(u+.895,top+.206,v+.251),F.p(u,H,v+.251)],ash);
             for(let s of [-1,1])g.polygon([F.p(u+.903*s,top+.169,v+.292),F.p(u,H+.056,v+.292),F.p(u,H+.056,v-1.761),F.p(u+.903*s,top+.169,v-1.761)],tile)
          }
       }
    }
 }
 for(let sign of [-1,1]){
    let x=(W-.953)*sign,v=-D+(rand()-.5)*d*.44;
    F.box(g,x,Y+.49*h+.27,v,.97,h+.734,1.34,wall,s);
    F.box(g,x,Y+h+.594,v,1.193,.258,1.61,ash);
    for(let j of [-1,1])g.stick(...F.p(x,Y+h+.592,v+j*.387),.631,.213,0x72483a,0,6,.153)
 }
}
function windowBay(q,level,i,u,arch=false,rail=false){
 const {g,F,joint:j,d,rand,bw,first,H,pigment:[paint,kind,trim,tile,frameCol]}=q;
 const y=first+H*level;
 const center=y+1.653,h=rail?2.516:2.049,w=bw*(arch?.639:.563),l=u-w*.5,r=u+w*.5;
 const lo=y+(rail?.255:.699),hi=lo+h,yh=(lo+hi)/2;
 const hue=mix(frameCol,0x513628,.227);
 rand(); // Keep the roof, awning and flower-box random stream stable.
 const plan=windowPlan(q.block,level,i);
 const real=q.fitted&&level===0;
 const inventory=q.p.windowStock;
 const publicRoom=q.inn&&(level===0||i<2);
 const bay=q.inn&&level===0&&i===2;
 if(!publicRoom){
 inventory.upper.push({name:q.name,group:q.street,level,column:i,kind:plan.kind,
    rank:plan.rank,hours:plan.hours,real,code:plan.code});
 if(real)fitHome(q,plan,u,lo,w,h,rail);
 else sillLife(q,plan,u,lo,w,h,rail);
 }
 const front=(x,Y,z,a,b,c,C,k=0)=>F.box(j,x,Y,z,a,b,c,C,k);
 const side=(x,Y,z,a,b,c,C,k=0)=>F.box(g,x,Y,z,a,b,c,C,k);
 // Recesses are actual cuts in the front wall. Stone returns keep the
 // divisions thick from the long grazing view along the river.
 if(publicRoom){
    // Gypsum lining and oak reveals face the tea room. The exterior
    // stone blocks stop at the inner edge of each actual opening.
    const W=bay?bw-.678:w,low=bay?y:lo,high=bay?y+3.086:hi;
    const C=0xe1d1b9,oak=0x72482e;
    for(let s of [-1,1]){
       front(u+s*(W+bw)*.25,y+H*.5,-.394,(bw-W)*.5+.003,H,.061,C,gypsum);
       front(u+s*W*.5,(low+high)*.5,-.304,.053,high-low,.283,oak,wood)
    }
    front(u,(high+y+H)*.5,-.394,W,y+H-high,.061,C,gypsum);
    front(u,high-.028,-.331,W+.09,.052,.298,oak,wood);
    if(!bay){
       front(u,(low+y)*.5,-.394,W,low-y,.061,C,gypsum);
       front(u,low+.02,-.382,W+.151,.069,.437,oak,wood)
    }
 }
 if(bay){
    // This opening continues above the pavement as an oriel.
    for(let s of [-1,1])side(u+s*(bw*.5-.17),y+H*.5,-.184,.344,H,.368,paint,kind);
    side(u,y+3.37,-.184,bw-.653,.554,.368,paint,kind);
    return
 }
 const remain=(bw-w)*.5;
 for(let s of [-1,1])side(u+s*(w+remain)*.5,y+H*.5,-.184,remain+.009,H,.368,paint,kind);
 side(u,(hi+y+H)*.5,-.184,w,y+H-hi,.368,paint,kind);
 side(u,(lo+y)*.5,-.184,w,lo-y,.368,paint,kind);
 const at=(x,y)=>F.p(x,y,-.152);
 const proxy=real?q.distant:g;
 if(publicRoom)q.screen.polygon([at(l,lo),at(r,lo),at(r,hi),at(l,hi)],0xa4adac,35);
 else proxy.polygon([at(l,lo),at(r,lo),at(r,hi),at(l,hi)],0x41413b,shop,plan.code,[[0,0],[1,0],[1,1],[0,1]]);
 front(u,yh,-.076,.061,h,.119,marble);
 front(u,hi-h*.32,-.062,w,.054,.123,marble);
 front(u,lo-.059,.022,w+.374,.156,.48,trim);
 for(let s of [-1,1])front(u+(w*.5+.04)*s,yh,.044,.117,h+.132,.134,trim);
 front(u,hi+.076,.075,w+.306,.181,.241,trim);
 if(arch){
    arc(j,F,u,hi-.02,.089,w*.501,.29,.129,.192,trim,0,8);
    front(u,hi+.268,.123,.217,.226,.24,trim)
 }
 if(rail){
    const Y=lo-.16;
    front(u,Y,-.003+.41,w+.653,.211,1.35,trim);
    const n=round((w+.376)/.199);
    for(let v of [.152,.771,1.012])front(u,Y+v,1.048,w+.561,.041,.048,coal);
    for(let s of [-1,1]){
       front(u+s*(w*.5+.247),Y+.565,1.038,.071,1.09,.067,coal);
       front(u+s*(w*.5+.254),Y+1.006,.513,.043,.058,1.082,coal);
       front(u+s*(w*.5+.254),Y+.181,.513,.041,.048,1.085,coal);
       front(u+s*(w*.5+.257),Y+.554,.575,.028,.966,.026,coal)
    }
    for(let j=0;j<n;j++)front(u+(j-(n-1)*.5)*(w+.492)/n,Y+.58,1.043,.027,.913,.031,coal);
    if(rand()>.32){
       front(u,Y+.354,.81,w*.786,.353,.351,0x874c35);
       for(let r=0;r<7;r++){
          let x=u+(r-3)*.173;
          d.stick(...F.p(x,Y+.391,.814),.232+.236*rand(),.079,0x375732,plant,5,.156)
       }
    }
 }else if(q.type===3||q.type===4){
    for(let s of [-1,1]){
       front(u+s*w*.664,yh,.12,w*.264,h+.053,.103,hue,wood);
       for(let j=0;j<6;j++)front(u+s*w*.664,lo+.246+j*.3,.178,w*.21,.063,.069,frameCol)
    }
 }
}
function awning(q,u,Y,w,red,striped){
 const {F,g,joint}=q;
 const count=striped?max(5,round(w/.31)):1;
 for(let j=0;j<count;j++){
    const a=u-w*.5+j*w/count,b=u-w*.5+(j+1)*w/count;
    const tone=j%2?0xf3d8ac:red;
    g.polygon([F.p(a,Y,.143),F.p(b,Y,.143),F.p(b,Y-.504,1.763),F.p(a,Y-.504,1.763)],tone,cloth);
    F.box(g,(a+b)*.5,Y-.608,1.747,b-a,.214,.048,tone,cloth)
 }
 for(let s of [-1,1])joint.pin(F.p(u+s*w*.476,Y-1.13,.074),F.p(u+s*w*.476,Y-.543,1.718),.022,brass,bronze,6)
}
function establish(q){
 const {g,F,joint,d,rand,l,w,first,mode,pigment:[wall,kind,trim,roof,ink],name}=q;
 const A=road,B=first,G=first-A;
 const row=(x,y,z,W,H,D,c,k=0)=>F.box(g,x,y,z,W,H,D,c,k);
 const detail=(x,y,z,W,H,D,c,k=0)=>F.box(joint,x,y,z,W,H,D,c,k);
 const depth=3.117;
 const bays=max(2,round(w/3.645)),run=w/bays,lo=l;
 const heritage=mode%3===0,parlour=mode%4===1;
 const terms=[[6.5,21.5],[8,22],[8.5,20.75],[7,23.25],[9,19],[8,21]];
 const bakery=name==='Miette';
 const hours=bakery?mietteHours:name==='Margot'?[6,23.75]:terms[q.block%terms.length];
 const shopSeed=business(hours);
 const showroom=part({p:q.p,F,Y:A,K:palette.old,tag:'linn',shell:g,detail:joint,tiny:d,glass:q.screen});
 if(!q.inn)row(0,A+G*.5,-depth-.12,w,G,.267,mix(ink,0xb66b44,.31),wood);
 if(!q.inn)row(0,A+.078,-1.59,w,.165,3.416,stone,slate);
 row(0,B-.347,-1.282,w,.691,3.982,ink);
 row(0,B-(q.inn?.112:.075),.168,w+.339,.215,.661,trim);
 row(0,B-.671,.144,w+.18,.084,.403,brass,bronze);
 const entry=floor((bays-1)*.5);
 for(let i=0;i<bays;i++){
    const x=lo+run*(i+.5),door=i===entry;
    const W=run-.448,H=door?2.918:2.42,Y=door?A+1.537:A+1.896;
    if(q.inn)row(x+run*.5,A+.449*G,-.038,.389,G*.917,.706,trim,lime);
    else if(q.returnWindow&&i===bays-1)row(x+run*.5-.104,A+.449*G,-1.387,.181,G*.917,3.415,trim,lime);
    else row(x+run*.5,A+.449*G,-1.387,.389,G*.917,3.415,trim,lime);
    if(i===0)row(x-run*.5+.029,A+.447*G,-1.421,.362,G*.92,3.397,trim,lime);
    for(let s of [-1,1]){
       const a=x+(run*.5-.171)*s;
       row(a,A+.439*G,.177,.211,G*.876,.354,ink);
       row(a,A+.339,.146,.273,.675,.461,ink);
       detail(a,A+G*.764,.215,.382,.135,.48,brass,bronze)
    }
    if(heritage){
       arc(joint,F,x,A+2.619,.068,W*.5,.728,.16,.211,trim,0,10);
       for(let j=-4;j<=4;j++){
          const a=PI*j/9.7;
          joint.pin(F.p(x,A+2.62,.032),F.p(x+sin(a)*W*.5,A+2.62+cos(a)*.711,.032),.022,ink,0,5)
       }
    }
    if(!door){
       row(x,A+.328,-.32,run-.291,.663,.896,ink);
       row(x,A+.673,-.349,run-.291,.103,.984,brass,bronze);
       row(x,A+2.061,-.032,.092,2.813,.176,ink);
       row(x,A+3.09,-.036,run-.23,.109,.156,ink)
    }else if(!q.inn){
       for(let j of [-1,1]){
          const a=x+j*.407;
          row(a,A+.417,-.1,.826,.711,.152,ink);
          row(a,A+2.816,-.104,.823,.271,.157,ink);
          for(let s of [-1,1])row(a+s*.366,A+1.494,-.101,.091,2.916,.158,ink);
          detail(x+j*.123,A+1.133,.038,.038,.512,.054,brass,bronze)
       }
    }
    let at=(a,y)=>F.p(a,y,-.172);
    if(!q.inn||!door)q.screen.polygon([at(x-W/2,Y-H/2),at(x+W/2,Y-H/2),at(x+W/2,Y+H/2),at(x-W/2,Y+H/2)],0x51636a,q.inn?35:13);
    const trays=bakery&&i===bays-1;
    const kind=trays?1:name==='Margot'?[4,3,3,1][i%4]:(q.block+i*3)%5;
    const active=q.fitted&&!door;
    const lampX=door?.169:.581;
    if(!q.inn)showroom.bulb(x,2.958,-1.611,W*lampX,.042,.136,hours,0xffdc9e,g,.894);
    if(!q.inn)q.p.streetLights.push([...F.p(x,A+2.613,-1.495),0xffc587,4.448,door?1.843:3.016,1,0,shopSeed]);
    if(!door){
       if(!q.inn)q.p.windowStock.ground.push({name,group:q.street,column:i,kind});
       if(trays)miette(showroom.sub(x,0),W);
       else if(active&&!q.inn)counterCase(q,x,W,kind,hours);
       else if(!active){
          row(x,A+.621,-1.176,W*.71,1.091,.622,oak,wood);
          row(x,A+1.202,-1.176,W*.73,.073,.678,marble);
          for(let j=0;j<7;j++){
             const u=x+(j-3)*W*.091;
             d.stick(...F.p(u,A+1.261,-1.169),.133+rand()*.297,.084,j%2?ink:trim,0,7,.064)
          }
       }
       for(let s of [-1,1]){
          const a=x+s*W*.24;
          d.stick(...F.p(a,A+2.736,-1.146),.619,.013,coal,0,5);
          d.stick(...F.p(a,A+2.534,-1.146),.256,.219,parlour?ink:oak,49,9,.078);
          const watch=trays&&s===1;
          showroom.bulb(a,2.522,-1.146,.271,.036,.261,watch?undefined:hours,0xffd490,d,watch?.631:1.206);
          if(watch)showroom.light(a,2.438,-1.146,2.52,2.877,0xffcd8c,undefined,true)
       }
    }
    if(!heritage&&(i!==entry||parlour))awning(q,x,B-.721,W+.126,ink,mode%2===1);
    if(door||active&&i%2===0){
       // A covered pool at the threshold gives the pavement a rhythm
       // without tracing the entire cornice with an emissive strip.
       detail(x,B-.752,.534,.661,.076,.212,brass,bronze);
       showroom.bulb(x,G-.801,.582,.497,.036,.114,hours,0xffd795,joint,.686);
       showroom.light(x,G-.866,.868,door?4.686:3.128,door?5.596:5.207,0xffc681,hours,true)
    }
 }
 if(name){
    const logo=bakery||mode%4===1||mode%5===2;
    const ht=logo?.343:.306;
    // Raised enamel sits against the fascia beneath short brass hoods.
    row(0,B-.406,.564,w-.129,.613,.517,ink,wood);
    showroom.type(0,G-.579,.842,logo?name:name.toUpperCase(),ht,
       min(w*.7,name.length*.367+.233),{font:logo?'brush':mode%3===1?'mono':'narrow',
       space:logo?1:21,color:0xffebbd,lit:true,hours});
    for(let side of [-1,1]){
       const x=side*(w*.5-.843);
       detail(x,B-.69,.827,.068,.529,.091,coal);
       if(bakery){
          d.stick(...F.p(x,B-1.21,.846),.532,.181,brass,bronze,7,.129);
          showroom.bulb(x,G-1.218,.846,.217,.024,.217,hours,0xffd598,d,.611)
       }else d.stick(...F.p(x,B-1.21,.846),.532,.181,linear(0xffd598,.558),2,7,.129);
       d.stick(...F.p(x,B-.731,.846),.163,.251,ink,0,7,.046);
       q.p.streetLights.push([...F.p(x,B-.966,.847),0xffc081,3.886,2.376,1,.013,shopSeed])
    }
 }
}

const shops=['Margot','Rosewater','Vela','Tall Pines','Album','Riverside','Helio','Paola','June','Tertulia','Tide Times','The Parlour','Cleo','Romy','Auburn','Meringue','Tess','Breezes','Cirrus','Merlotte','Cider House','The Blake','Aureole','Faro','Mara','Sundae','Rosemary','Lute','Trio','Stella','Velvet','Sunbeam','Thorn','Vista','Concord','Adria','Earl Grey','Lino','Old Station','The Ferryman'];
const make=(p,n)=>({p,street:n,upper:new Draw('Flats · '+n),distant:new Draw('Room lights · '+n),g:new Draw('Linn · '+n),joint:new Draw('Sashes · '+n),screen:new Draw('Showcases · '+n),d:new Draw('Tables · '+n)});
const finish=(p,{g,joint,screen,d,upper,distant})=>{
 // A row changes representation as a unit. Proxy panes and interiors
 // have different bounds, so a single distance check switches both.
 const near=p.add(upper,{role:'quay-flats',cut:87,layer:false});
 const far=p.add(distant,{role:'quay-lights',cast:false});
 if(near&&far)p.ticks.push(()=>{far.visible=!near.visible});
 p.add(g,{role:'mansards'});
 p.add(joint,{role:'joinery',cut:118,layer:false});
 p.add(screen,{role:'arcade-glass',panel:true,layer:false,cut:92});
 p.add(d,{role:'emporiums',cut:65,layer:false})
};
export function house(set,F,w,e,type,mode,i,depth=15.634,name=shops[i%shops.length]){
 const {g,joint,p}=set,rand=rng(2911+mode*147+i*437);
 const first=road+4.189,H=3.647;
 const q={...set,rand,F,mode,type,name,pigment:skins[type%9],w,l:-w*.5,H,first};
 let bays=max(3,round(w/3.149)),bw=w/bays;
 const top=first+e*H,[wall,k,trim,tile,ink]=q.pigment;
 const superstructure=type===2||type===0||type===7;
 q.bw=bw;
 q.block=address(F);
 q.inn=q.street==='Water court'&&name==='Margot';
 q.returnWindow=q.street==='Bank'&&name==='Paola';
 q.fitted=/^(Water court|Dyers|Bank|Press|Pavilion|Whitby|Yard|School Lane|Parade )/.test(q.street);
 p.windowStock??={ground:[],upper:[]};
 // Rear flats have separate windows and their own chimney stacks.
 if(q.inn){
    const rear=10.573;
    F.box(g,0,(top+road)*.5,-(depth+rear)/2,w,top-road,depth-rear,wall,loft);
    for(let s of [-1,1])F.box(g,(w*.5-.071)*s,(top+road)*.5,-6.948,.135,top-road,7.369,wall,k);
    F.box(g,w*.247,first+H*1.5,-6.933,w*.493,H,7.38,wall,loft)
 }else if(q.returnWindow){
    F.box(g,-.22,(top+road)*.5,-depth*.5-1.6369,w-.46,top-road,depth-3.213,wall,loft);
    laneReturn(q,depth,windowBay)
 }else F.box(g,0,(top+road)*.5,-depth*.5-1.6369,w-.02,top-road,depth-3.213,wall,loft);
 const back=first+(q.fitted?H:0);
 if(top>back&&!q.inn){
    const inset=q.returnWindow?.22:0;
    F.box(g,-inset,(top+back)*.5,-1.91,w-.02-2*inset,top-back,3.027,wall,k)
 }
 if(q.fitted){
    if(q.inn)F.box(g,w*.247,first+H*1.5,-1.94,w*.493,H,3.044,wall,k);
    for(let s of [-1,1]){
       if(s===1&&q.returnWindow)orchidWindow(q,bays-1);
       else F.box(g,s*(w*.5-.069),first+(q.inn?H:H*.5),-1.836,.128,q.inn?H*2:H,3.38,wall,k)
    }
 }
 for(let s of [-1,1]){
    F.box(g,(w/2-.112)*s,(first+road)/2,-1.7,.209,first-road,3.48,wall,k);
    F.box(g,(w/2-.11)*s,(top+first)/2,.053,.246,top-first,.175,trim);
    for(let j=0;j<e*5;j++)F.box(joint,(w/2-.22)*s,first+(j+.5)*H/5,.076,.32+(j%2)*.19,.643,.17,trim);
    joint.stick(...F.p((w/2-.137)*s,road,.351),top-road,.074,0x514e44,bronze,7)
 }
 for(let level=0;level<e;level++){
    for(let b=0;b<bays;b++){
       const u=(b+.5)*bw-w*.5;
       const a=(level===e-1&&(mode%2===1))||level===0&&superstructure;
       const rail=(level===0&&mode%2===0&&(b%2===0||bays<=3))||
          (superstructure&&level===1&&b===floor(bays/2));
       windowBay(q,level,b,u,a,rail)
    }
    if(q.inn&&level===0){
       for(let s of [-1,1]){
          const a=s<0?-w*.5:bw-.356;
          const b=s<0?.37:w*.5;
          F.box(g,(a+b)/2,first+.061,.08,b-a,.188,.31,trim)
       }
    }else if(level===0||level===e-1||superstructure)
       F.box(g,0,first+level*H+.061,.08,w,.188,.31,trim);
 }
 if(superstructure)for(let j=0;j<bays*3;j++)F.box(joint,-.5*w+(j+.5)*w/(bays*3),top-.477,.117,.182,.34,.269,trim);
 F.box(g,0,top-.272,.149,w+.044,.159,.327,trim);
 cottage(g,F,w,depth,top,mode%7===4?.06:3.013+rand()*1.731,type%4,q.pigment,rand,joint);
 establish(q);
 const n=top+5.43;
 if(q.inn)guesthouse(p,F,w,depth);
 else place(p,F,-w*.5-.142,w*.5+.142,.468,-depth,name,n);
 return top
}
function row(p,items,x,z,a,w0=0,group='Quay',i0=0){
 const base=frame(x,z,a);
 let u=w0;
 const set=make(p,group);
 let i=i0;
 for(let item of items){
    if(!Array.isArray(item)){u+=item;continue}
    const [w,n,k,offset=0,m=i,name,d=14.376]=item;
    const F=groupAt(base,u+w*.5,offset);
    house(set,F,w-.338,n,k,m,i,d,name);
    i++;u+=w;
 }
 finish(p,set)
}
export function lining(p){
 row(p,[[13.2,3,0,0,3],[15,2,1,.032,5],[10.4,2,6,0,1],[15,2,5,-.05,4],[17.3,3,3]],-245.04,39.664,0,0,'West wharf',36);
 row(p,[[16,3,5],[14,2,2],[13.8,3,1,.02,4],[11.818,2,7,.049,6,'Marina']],-164.636,32.076,0,0,'Terrace',19);
 row(p,[[11.28,3,2,.095,8,'Mimosa'],[13.7,2,4],[16.45,2,0],[9.79,2,1]],155.97,26.121,PI,0,'Dyers',30);
 row(p,[[13.66,2,4,0,2],[16.87,3,0,.176,3],[11.48,2,1,-.073,4],[12.38,2,6,-.64,6]],105.25,-70.4,-PI/2,0,'Water court',0);
 row(p,[[13.6,2,7,0,1],[11.4,2,1],[14.97,3,5,0,6,'Miette'],[10.7,2,2]],104.61,-129.631,-PI/2,0,'Bank',4);
 row(p,[[11.471,2,7],[14.87,3,6],[12.36,2,4],[16.93,3,3,-.38,1],[18.84,3,0,-1.109,6]],105.345,-266.945,-PI/2,0,'Press',8);
 row(p,[[21.06,3,5],[12.31,4,8,.5],[11.94,3,3,.034,7],[14.467,4,1]],112.24,-338.311,-PI/2-.108,0,'Pavilion',13);
 row(p,[[16.2,4,8,0,5],[18.7,4,0,.153,3],[13.7,3,6,.24,5],[11.346,4,1]],110.54,-408.2,-PI/2-.094,0,'Whitby',23);
 // Return fronts draw the player into the narrow lane, towards the arcades.
 row(p,[[9.447,2,0],[11.747,2,1],[13.523,3,2],[12.03,2,4]],120.984,-80.059,0,0,'School Lane',27);
 row(p,[[11.171,2,1],[15.451,3,2],[12.116,3,5]],160.621,-69.657,PI,0,'Stone Alley',35);
 row(p,[[11.93,2,4],[11.33,2,6],[12.633,3,7]],117.38,9.544,0,0,'Yard',17);
 // North and south forecourts of the glass arcade.
 row(p,[[19.48,3,7],[12.671,2,4],[20.122,3,1]],151.193,-183.911,-PI/2,0,'Conservatory',10);
}
export {shops,skins,make,finish};

