// A sheltered, south-facing garden on 112. The public room occupies two
// courses of the east pier. All dimensions here are metres, measured from
// the lift threshold. Positive Z points to the old port.
import {Draw,frame,rng,linear,wood,slate,bronze,porcelain,plant,cloth,gypsum,glow} from './mesh.js';
import {part,skins,ink,paper} from './streetkit.js';
import {leaf} from './tender.js';
import {gardenFloor as Y,storey,gardenX,gardenZ,benchX,benchZ} from './meridian-grid.js';
const {PI,sin,cos}=Math;
const spruce=0x234742,ash=0xbd9466,clear=0xd5cbb7,walnut=0x744e34;
const cord=0x302f2c,wire=0xb8a17a;
const greens=[0x729058,0x435b3f,0x728650,0x93a360,0x366046,0x76935c,0x9baf69];
const hours=[5.25,23.5];

// Irregular forks, clusters of curved compound leaves and the seed heads
// along the rim. Trunks and first leaves survive the distance cut.
function olive(q,sign,R){
 const {pt,line,detail,tiny}=q;
 const height=sign===1?5.317:5.848;
 const knots=[[0,.638,0],[-.145*sign,1.42,.096],[.131*sign,2.699,-.115],[.097,3.831,-.24],[-.348*sign,height-.2,.19]];
 for(let i=0;i<4;i++)line(knots[i],knots[i+1],.129-.023*i,0x614e3f,wood,8,.11-.021*i);
 for(let i=0;i<13;i++){
    const a=i*2.399+sign,k=i<4?1:i<9?2:3;
    const t=.431+R()*.513,S=knots[k].map((x,j)=>x*(1-t)+knots[k+1][j]*t);
    const w=.568+R()*.674,r=.81+.415*R(),h=.77+.223*R();
    const point=(u,v,f=0)=>[S[0]+(cos(a)*w*u+f*sin(a)),S[1]+v*h,S[2]+(sin(a)*r*u-f*cos(a))];
    const mid=point(.53,.731),end=point(1,1.31,.167);
    line(S,mid,.057,0x74543b,wood,6,.041);line(mid,end,.043,0x604a36,wood,5,.022);
    for(let side of [-1,0,1]){
       const start=side?mid:end;
       const head=side?point(.869+R()*.217,1.333+R()*.41,side*.391):point(1.24,1.87,.08);
       line(start,head,.026,0x715037,wood,4,.009);
       for(let j=0;j<15;j++){
          const m=j*.067,f=j%2?1:-1;
          const centre=head.map((v,b)=>v*(1-m)+start[b]*m);
          const angle=a+f*(.849+R()*.84);
          leaf(q,...centre,angle,.204+.311*R(),.058+.067*R(),.128+R()*.36,greens[(i+j)%7],detail)
       }
       if((i+side)%4===1){
          for(let j=0;j<3;j++){
             const u=R(),a=sign*.55+j*2.381;
             const x=head[0]-.1+u*.18,y=head[1]+u*.082,z=head[2]-.026;
             tiny.stick(...pt(x,y,z),.092,.063,0xc5953b,porcelain,6,.044)
          }
       }
    }
 }
}
function meadow(q,x,z,y,S,R,col){
 const {line,pt,tiny}=q;
 for(let j=0;j<9;j++){
    const a=j*2.4+R(),f=S*(.65+.71*R());
    leaf(q,x,y,z,a,.38*f,.076*f,(.24+.397*R())*f,greens[j%7],q.detail)
 }
 if(!col)return;
 const b=R()*6,h=S*(.733+R()*.319),dx=.119*cos(b),dz=.119*sin(b);
 line([x,y,z],[x+dx,y+h,z+dz],.009,0x47603b,plant,4,.006,tiny);
 for(let j=0;j<5;j++){
    const a=j*2*PI/5;
    const f=(r,u,v)=>pt(x+dx+cos(a)*r-sin(a)*u,y+h+v,z+dz+sin(a)*r+cos(a)*u);
    tiny.polygon([f(0,0,0),f(.077,-.045,.018),f(.105,.006,.058),f(.067,.054,.034)],col,cloth)
 }
 tiny.stick(...pt(x+dx,y+h,z+dz),.042,.029,0xefad49,cloth,6,.021)
}
function bench(q,side){
 const {trim,bit,line,post}=q;
 const woodColour=0xa77748;
 for(let s of [-1,1]){
    const x=s*1.078;
    trim(x,.083,0,.129,.141,.717,ink,79);
    trim(x,.246,0,.079,.397,.523,ink,79);
    trim(x,.664,-.288,.048,.783,.061,ink,79);
    line([x,.411,.231],[x,.78,.231],.028,wire,bronze,6);
    trim(x,.772,-.012,.098,.061,.577,ash,wood)
 }
 for(let j=0;j<5;j++)trim(0,.428,.011+(j-2)*.129,2.515,.086,.119,woodColour,wood);
 for(let j=0;j<3;j++)trim(0,.631+j*.172,-.32,2.515,.155,.066,woodColour,wood);
 for(let j of [-1,1])trim(j*.516,.496,.02,.987,.075,.548,side===1?0x527264:0x936747,cloth);
 for(let s of [-1,1])bit(s*1.13,.883,-.274,.034,.031,.021,wire,bronze);
 // A book and a paper sleeve left at opposite ends, off the seating mark.
 if(side===-1){
    bit(-.754,.555,.047,.259,.038,.337,0x2e4d52,cloth,.179);
    bit(-.753,.576,.047,.244,.021,.311,paper,cloth,.179);
    bit(-.754,.592,.047,.261,.012,.338,0x305055,cloth,.179);
    bit(-.729,.599,.054,.121,.007,.075,wire,wood,.179)
 }else{
    post(.841,.534,.047,.182,.059,0xe7d4b5,porcelain,10,.071);
    post(.841,.577,.047,.067,.065,0x8b6143,wood,10,.069);
    post(.841,.713,.047,.026,.077,cord,49,10,.071)
 }
}

export function conservatory(p){
 const shell=new Draw('Meridian · 112 garden'),detail=new Draw('Meridian · olive room'),tiny=new Draw('Meridian · first blossom'),glass=new Draw('Meridian · garden glass');
 const F=frame(gardenX,gardenZ);
 const q=part({F,Y,K:skins.city,p,shell,detail,tiny,glass}),R=rng(112393);
 const {box,trim,bit,sub,pt,bulb,post,type}=q;
 const D=8.0205,H=storey*2;
 p.garden112=[];
 function obstacle(x,z,footprint){
    const [X,Z]=F.at(x,z);
    p.garden112.push({x:X,z:Z,...footprint})
 }
 // Exposed warm stone, inlaid ash along the benches, unbroken view from
 // the entrance. Stop the opaque covers behind the curtain wall.
 box(0,-.161,3.961,19.893,.318,8.064,0x968c7d,slate);
 box(0,H-.21,3.979,19.857,.413,8.019,0x634936,wood);
 box(0,3.888,-.094,19.913,7.968,.182,0xc8bda7,gypsum);
 for(let j=0;j<10;j++)for(let k=-5;k<=5;k++){
    const x=k*1.692;
    const shade=linear(0xc9bba3,.859+R()*.128);
    trim(x,.002,.396+j*.799,1.684,.007,.791,shade,slate)
 }
 for(let j of [-1,1]){
    const s=j;
    box(s*9.566,3.91,3.993,.587,7.91,8.015,0xd1c6b2,gypsum);
    box(s*9.017,3.917,7.934,1.717,7.916,.096,0x474d4e,79);
    for(let i=0;i<29;i++){
       const x=s*(.151+i*.323);
       trim(x,H-.504,3.872,.139,.294,7.748,i%3===0?0xc09b6b:ash,wood);
       if(i%10===2)bulb(x,H-.662,3.789,.049,.025,6.947,hours,0xffdda2,detail,.355)
    }
    trim(s*1.411,.008,3.891,.039,.007,7.716,wire,bronze);
    trim(s*6.452,.007,3.84,.036,.006,7.648,wire,bronze);
    const group=sub(benchX*s,benchZ);
    bench(group,s);
    obstacle(benchX*s,benchZ,{w:2.52,d:.735,a:0});
    for(let k=0;k<26;k++){
       const u=benchX*s+(k-12.5)*.129;
       trim(u,.009,benchZ+.029,.122,.011,1.846,linear(0x95633b,.83+.32*R()),wood)
    }
    // An olive in a flared stone well, and a long aromatic bed by the lift.
    const x=s*7.84,z=5.17;
    obstacle(x,z,{r:1.06});
    const tree=sub(x,z);
    tree.post(0,0,0,.693,.876,clear,slate,24,1.059,shell);
    tree.post(0,.638,0,.061,1.073,wire,bronze,24,1.064);
    tree.post(0,.697,0,.014,.937,0x483d2d,wood,23,.931);
    olive(tree,s,R);
    const petals=[0xf2dec3,0xc48b69,0xdca958,0xb0c4ab];
    for(let i=0;i<22;i++){
       const a=i*2.399,b=.45+.39*R();
       meadow(tree,b*cos(a),b*sin(a),.703,.34+.349*R(),R,i%2?petals[i%4]:null)
    }
    const u=s*5.329;
    obstacle(u,1.087,{w:5.904,d:1.471,a:0});
    box(u,.452,1.087,5.863,.846,1.421,0x88765e,slate);
    trim(u,.838,1.087,5.904,.136,1.472,clear,slate);
    trim(u,.915,1.08,5.726,.043,1.319,0x443725,wood);
    for(let j=0;j<43;j++)trim(u+(j-21)*.134,.425,1.801,.098,.644,.061,j%3===1?ash:walnut,wood);
    for(let i=0;i<48;i++){
       const v=u+(R()-.5)*5.424,w=1.078+(R()-.5)*.934;
       meadow(q,v,w,.918,.444+1.494*R(),R,i%3===0?petals[i%4]:null)
    }
    for(let j=0;j<16;j++){
       const v=s*(2.353+j*.406);
       trim(v,4.258,.113,.241,6.743,.184,j%2===1?0x5b6d5c:0x768572,wood)
    }
    // Overlapping shades on slender cords. Furniture and pools of light
    // have the same mounting positions at every viewing distance.
    for(let [i,[v,w,y]] of [[3.122,2.396,3.791],[3.948,2.039,4.614],[3.769,2.782,3.251],[6.28,6.617,4.382],[6.586,6.32,5.121]].entries()){
       const a=s*v,b=y+(s<0?.207:0),r=i%2?.163:.249;
       post(a,b,w,H-b-.381,.013,cord,49,5);
       detail.stick(...pt(a,b-.421,w),.759,r*.91,linear(0xffdb98,.633),glow,12,r);
       post(a,b-.472,w,.067,r*.93,walnut,wood,12,r*.91);
       post(a,b+.311,w,.061,r,wire,bronze,12,r*.973);
       for(let j=0;j<5;j++)post(a,b-.347+.141*j,w,.012,r*(.941+.015*j),wire,bronze,12);
    }
 }
 // The threshold is shared with the inner lift at the panoramic lounge.
 box(0,2.116,.043,4.487,4.267,.243,spruce,wood);
 for(let s of [-1,1]){
    trim(s*.661,1.591,.196,1.311,3.181,.11,0x565c5b,79);
    trim(s*.804,1.54,.264,.077,3.047,.049,wire,bronze);
    trim(s*1.387,1.693,.201,.135,3.376,.129,ash,wood);
    bulb(s*1.546,1.656,.196,.037,2.741,.051,hours,0xffe0a1,detail,.491)
 }
 trim(0,3.197,.25,2.793,.071,.083,wire,bronze);
 trim(1.849,1.313,.218,.428,.686,.103,cord,49);
 type(1.849,1.471,.291,'148',.127,.369,{space:11,color:paper});
 bulb(1.85,1.193,.286,.144,.103,.058,[0,24],0xffd793,detail,.634);
 type(0,3.851,.211,'112',.352,1.216,{space:31,color:paper});
 type(0,3.455,.211,'SOUTH  GARDEN',.139,2.72,{space:19,color:0xdacd96});
 type(0,5.679,.167,'MERIDIAN',.329,2.66,{space:19,color:spruce});
 const glaze=F.at(9.913,D),end=F.at(-9.913,D);
 glass.face(glaze,end,Y+.024,Y+H-.121,0xb1c7d2,35);
 box(0,.066,D-.053,19.831,.132,.192,0x454b50,79);
 trim(0,.157,D-.096,19.809,.051,.181,0x7b715b,79);
 trim(0,4.054,D-.049,19.809,.112,.116,0x677176,79);
 trim(0,7.317,D-.049,19.809,.115,.117,0x666e6b,79);
 // The interior cover profiles sit clear of the exterior weather caps.
 for(let j=-4;j<=4;j++){
    const x=j*19.82/9+19.82/18;
    const heavy=j===-2||j===1;
    trim(x,3.847,D-.033,heavy?.115:.057,7.74,.099,0x424949,79)
 }
 p.add(shell,{role:'gold'});
 p.add(detail,{role:'gold-openings',cut:218,layer:false,cast:false});
 p.add(tiny,{role:'terrace-detail',cut:49,layer:false,cast:false});
 p.add(glass,{role:'terrace-glass',panel:true,layer:false,cast:false})
}
