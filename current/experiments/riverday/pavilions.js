import * as T from 'three';
import {Draw,frame,oct,solid,edgeLoop,sides,expand,ring,linear,glow,slate,bronze,wood,plant,glass,cloth,porcelain,rng,street} from './mesh.js';
import {word} from '../highline/garden/sign.js';
import {ellipsoid,lathe} from '../highline/detail.js';
import {makeAster} from '../../migration/Transit/Aster/Aster.mjs';
import {localBody} from './parade.js';
import {road as Y,banks,meridian} from './layout.js';
import {ease,clamp} from './weather.js';
const {PI,sin,cos,sqrt,min,max,hypot,atan2,abs,round,ceil,floor}=Math;
const brass=0xb9854d,tt=0xc6aa86,linen=0xede2ca,chalk=0xcebda5,old=0x9c764b;
const wall=0x827566,oak=0x85472c,steel=0x333d42,dark=0x2d3737,teal=0x264d51,silver=0x8da4a8,concrete=0x978c83;
const honey=linear(0xffc481,1.842),milk=linear(0xffdfaf,1.677);
import {entries} from './porches.js';
import {atTheArchive} from './archivist.js';
import {sapphire} from './sapphire.js';
export function openGallery(p){
 const rooms=p.solids.filter(q=>q.opening);
 p.porticoes=rooms.map(q=>q.opening);
 for(let {P,opening:o} of rooms){
    const {name,F,r,l,h,span,open,museum,music}=o;
    if(name==='Sapphire'){sapphire(p,o,P);continue}
    const [title,subtitle,stone,metal]=entries[name];
    const g=new Draw(name+' · colonnade'),d=new Draw(name+' · reliefs'),window=new Draw(name+' · lites');
    const ox=Y+.052,pt=(x,y,z)=>F.p(x,ox+y,z),box=(g,u,y,v,w,h,b,c,k)=>F.box(g,u,ox+y,v,w,h,b,c,k);
    const shield=1.902+(museum?1.316:music?.968:.533),trim=museum?brass:metal;
    const lie=(u,v,w,b,label)=>{
       let [x,z]=F.at(u,v);
       p.props.push({x,z,w,d:b,a:F.a,label});
       if(v>0)p.gardens.take(x,z,.51*hypot(w,b))
    };
    const lamp=(u,y,v,power=3.227,limit=6.371,t=0xffc177)=>p.streetLights.push([...pt(u,y,v),t,limit,power,0,.05]);
    // Unbroken side returns, bevels, thresholds and the soffit over the hall.
    for(let [a,b,k] of sides(P)){
       if(k===6)continue;
       g.face(a,b,Y-.126,Y+h,stone,45,k*.436+3);
       g.beam(a,b,Y+.478,.956,.39,concrete,slate);
       g.beam(a,b,Y+h-.287,.576,.644,stone,49);
       let L=hypot(a[0]-b[0],a[1]-b[1]),n=max(1,round(L/4.7));
       for(let i=0;i<n;i++){
          const t=i/n,x=a[0]*(1-t)+b[0]*t,z=a[1]*(1-t)+b[1]*t;
          g.stick(x,Y,z,h,.339,metal,49,8,.313);
          d.stick(x,Y,z,1.351,.393,stone,slate,8,.344)
       }
    }
    g.cap(P,Y+h-.037,stone,49,0,true);
    edgeLoop(g,expand(P,1.019),Y+h-.138,.447,1.211,metal,49);
    edgeLoop(g,expand(P,1.021),Y+h-.399,.078,1.219,0x938463,49);
    box(g,0,-.078,-l*.5+1.615,r*2+.156,.164,l+3.374,0xab9681,street);
    box(g,0,h*.5,-l-.219,r*2+.67,h,.447,stone,slate);
    box(g,0,h-.147,-l*.5+shield*.492,r*2+.216,.249,l+shield,oak,wood);
    box(g,0,h-.113,shield*.48,r*2+1.114,.611,shield+.447,metal,49);
    const a0=min((r-.79)*.777,h*1.418);
    box(g,0,h-1.063,shield+.082,a0*2,1.45,.354,stone,49);
    for(let y of [h-.391,h-1.75])box(d,0,y,shield+.118,a0*2+.013,.067,.415,trim,bronze);
    word(d,F,0,ox+h-1.362,shield+.287,title,.571,{space:18,maxWidth:a0*1.803,depth:.068,face:0xffdfa3});
    for(let i=0;i<=floor(l+shield)*3;i++){
       let a=-l+i*.3326;
       box(d,0,h-.276,a,r*2,.083,.102,0x5c4332,wood)
    }
    for(let z of [.37,-l*.842])box(g,0,h-.378,z,r*2,.053,.158,0xb49d73,49);
    for(let s of [-1,1]){
       const u=s*(r+span)*.5;
       box(g,u,h*.5,-.171,span-r,h,.481,stone,slate);
       box(g,s*(r+.063),h*.5,-l*.5,.227,h,l,0xaf9f88,slate);
       box(g,s*r,h*.5,.085,.352,h,.513,trim,49);
       box(d,s*(r-.441),h-.393,-l*.388,.081,.108,l*1.21,0x99836d,49);
       for(let t=0;t<2;t++){
          let i=(r-.42)*s,v=t?1.886:-l+.644;
          const [x,z]=F.at(i,v);
          g.stick(x,ox-.041,z,h,.296,metal,49,12,.264);
          g.stick(x,ox,z,.592,.343,stone,slate,12,.307);
          for(let b of [.576,h-.714,h-.544])g.stick(x,ox+b,z,.091,.338,trim,bronze,12);
          lie(i,v,.547,.547,'雨棚立柱')
       }
       for(let k=0;k<4;k++){
          const i=s*(.741+k*(r-1.461)*.333);
          for(let v of [-l*.626,1.811]){
             d.stick(...pt(i,h-.373,v),.091,.171,milk,glow,10);
             if(k%2===1)lamp(i,h-.641,v,museum?4.51:2.82,h*1.401);
          }
       }
       if(s===1)for(let i=0;i<5;i++)box(d,0,.018,-l+.493+i*.101,r*2,.022,.038,trim,bronze)
    }
    // Side panels are glass. The broad middle opening is always passable.
    const door=2.91;
    for(let s of [-1,1]){
       const n=ceil((r-door)/2.547),step=(r-door)/n;
       for(let j=0;j<=n;j++){
          let x=(door+j*step)*s;
          box(g,x,(h-.574)*.5,0,j===0?.197:.078,h-.531,.193,metal,49);
          if(j===n)continue;
          const X=x+s*step;
          window.polygon([pt(x,.16,0),pt(X,.16,0),pt(X,h-.572,0),pt(x,h-.572,0)],0x98cde1,35);
          box(d,x+s*step*.5,.191,0,step,.179,.192,trim,bronze);
          box(d,x+s*step*.5,3.199,0,step,.095,.154,metal,49);
          for(let u=0;u<6;u++)box(d,x+s*step*(.186+.121*u),1.391,.023,.066,.047,.066,linen,porcelain)
       }
       lie(s*(r+door)*.5,0,r-door,.176,'玻璃门');
       box(g,(r-.592)*s,.63,-l*.537,.856,1.26,l*.464,metal,49);
       lie((r-.592)*s,-l*.537,.876,l*.464,'墙边坐席');
       box(d,(r-.592)*s,1.279,-l*.537,.911,.07,l*.498,stone,slate)
    }
    box(g,0,3.469,.071,5.884,.621,.374,stone,49);
    word(d,F,0,ox+3.376,.291,subtitle,.189,{maxWidth:4.72,space:17,face:0xffdb9a,depth:.043});
    window.polygon([pt(-door,3.717,0),pt(door,3.717,0),pt(door,h-.543,0),pt(-door,h-.543,0)],0x98cde1,35);
    if(museum)shipHall(p,o,g,d,window,pt,box,lie,lamp);
    else if(music)echo(p,o,g,d,pt,box,lie,lamp);
    else{
       for(let s of [-1,1]){
          box(g,s*1.211,1.71,-l+.09,2.38,3.4,.168,0x353a3f,49);
          box(d,s*1.211,1.71,-l+.191,2.156,3.196,.041,0x71868c,1);
          for(let u of [.251,2.143])box(d,u*s,1.772,-l+.316,.063,1.142,.053,brass,bronze);
          let [x,z]=F.at((r*.611)*s,-l+.756);
          g.stick(x,ox,z,1.098,.529,concrete,slate,10,.696);
          for(let j=0;j<11;j++){
             const w=2.399886*j,y=1.529+.24*sin(j*15.14);
             d.pin([x,ox+.884,z],[x+cos(w)*.733,ox+y,z+sin(w)*.733],.184,0x4a6c47,plant,6,.023);
          }
          lie(r*.611*s,-l+.756,1.28,1.28,'花盆')
       }
       word(d,F,0,ox+3.863,-l+.187,title,.46,{space:21,face:0xeed6b0,depth:.041,maxWidth:r*.79})
    }
    p.add(g,{role:'porticoes',cut:1486});p.add(d,{role:'arcade-trim',layer:false,cut:154});
    p.add(window,{role:'curtainwall',panel:true,layer:false,cut:216})
 }
}


// A model in the arrivals hall is the actual local spacecraft, at 1:18.
// The roof hangers, cradle and plinth are static. Only the engine shutters,
// navigation lights and the starboard route display are driven by the clock.
function shipHall(p,o,g,d,gl,pt,box,lie,lamp){
 const {F,r,l,h}=o,ox=Y+.052,v=-5.32;
 const vessel=makeAster(T),scale=1/18,C=pt(0,2.284,v);
 const root=vessel.root;
 root.scale.setScalar(scale);root.position.set(...C);
 root.rotation.set(0,F.a+PI/2,0,'YXZ');root.name='ASTER · launch model 1 / 18';p.scene.add(root);
 const light=localBody(p,root,.59);
 p.ticks.push((q,t)=>{
    root.visible=p.camera.position.distanceToSquared(root.position)<175**2;
    if(root.visible){light(q);vessel.tick(t)}
 });
 const hull=oct(...F.at(0,v),8.622,3.681,.596,F.a);
 solid(g,hull,ox,ox+.83,teal,49,steel);
 edgeLoop(d,hull,ox+.211,.037,.081,honey,glow);
 edgeLoop(d,expand(hull,1.016),ox+.782,.114,.156,brass,48);
 lie(0,v,8.548,3.521,'客轮模型');
 const frameA=expand(hull,.922);
 for(let [a,b,i]of sides(frameA)){
    gl.face(a,b,ox+.852,ox+1.551,0x4398bd,35);
    d.beam(a,b,ox+1.541,.035,.033,tt,49);
    d.stick(a[0],ox+.814,a[1],.744,.022,tt,49,7)
 }
 for(let s of [-1,1]){
    // Twin prismatic saddles under the keel, with the wiring inside.
    const u=1.719*s;
    g.stick(...pt(u,.832,v),1.376,.154,brass,bronze,10,.057);
    d.stick(...pt(u,.884,v),.08,.252,milk,glow,9);
    for(let z of [-.361,.361])d.pin(pt(u,.936,v),pt(u,2.181,v+z),.022,brass,bronze,5);
    box(d,u,.841,v,.041,.016,2.815,brass,bronze);
    for(let i=1;i<=12;i++)box(d,u+s*i*.15,.855,v+1.346,.018,.021,i%5===0?.274:.112,milk,glow);
    box(d,s*2.81,.855,v+.48,.65,.015,.039,tt,49);
    lamp(u,3.526,v+1.219,3.182,5.14,0xffdb9d);
    for(let k=0;k<3;k++){
       const a=(r-2.48)*s,z=-2.231-k*2.312;
       const y=1.82+sin(k*2.131+s)*.493;
       g.stick(...pt(a,0,z),y,.267,steel,49,8,.379);
       d.stick(...pt(a,y-.043,z),.11,.497,brass,bronze,12,.467);
       d.stick(...pt(a,y+.018,z),.066,.263,milk,glow,12);
       const b=.264+.097*cos(k*14.89+s);
       ellipsoid(d,...pt(a,y+.439,z),b,b,[0xb37245,0x5d8993,0xc19869][k],k===1?49:bronze,18,10);
       ring(d,...F.at(a,z),ox+y+.437,b*1.394,.041,tt,bronze,26,.019);
       lie(a,z,.91,.91,'行星展台')
    }
 }
 word(d,F,0,ox+.323,v+1.854,'A S T E R',.252,{face:0xffdda0,space:19,depth:.043});
 const z0=-l+.043;
 // A shallow relief of the original route. Inlaid nodes and gilded
 // trajectories share their world coordinates with the real plinth.
 box(g,0,3.93,z0,18.164,6.13,.093,0x162b38,49);
 for(let s of [-1,1]){
    box(g,0,3.93+s*3.041,z0+.073,18.314,.085,.072,metalTone,bronze);
    box(g,s*9.037,3.93,z0+.074,.11,6.112,.077,metalTone,bronze);
    box(g,s*11.28,3.931,z0+.091,4.21,6.121,.197,0x394244,49);
    for(let i=0;i<17;i++)box(d,s*(9.37+.22*i),3.931,z0+.21,.127,6.124,.113,i%4?0x765636:0xa68053,49);
 }
 const R=rng(1147),ink=linear(0x97d4ff,.921);
 for(let i=0;i<261;i++){
    const x=16.88*(R()-.5),y=R()*4.74+1.324,w=.013+.032*R()**4;
    if(abs(x)<4.8&&y>4.47)continue;
    box(d,x,y,z0+.069,w,w,.021,i%3?ink:milk,glow)
 }
 word(g,F,0,ox+5.87,z0+.133,'PORT   OF   LINN',.481,{face:0xffdb97,depth:.026,space:29});
 word(d,F,0,ox+5.279,z0+.131,'S T E L L A R     P A S S A G E S',.183,{face:0xa2b9bc,depth:.022,space:7});
 function waypoint(u){return pt(-7.613+15.226*u,2.87+.312*u+.817*sin(u*PI*2.68+.23)+.277*sin(u*PI*5),z0+.116)}
 for(let i=0;i<91;i++){
    const t=waypoint(i/90);
    if(i!==90)d.pin(t,waypoint((i+1)/90),.024,ink,glow,5);
    if(i%18===0){
       const [x,y,z]=t;
       d.pin(pt(-7.613+15.226*i/90,y-ox,z0+.072),pt(-7.613+15.226*i/90,y-ox,z0+.167),.248,tt,bronze,18);
       ellipsoid(g,x,y,z,.136,.136,i%36?milk:ink,glow,12,7);
    }
 }
 word(d,F,6.81,ox+1.477,z0+.125,'LINN   /  06',.211,{face:0xffdf9e,depth:.034});
 word(d,F,-6.491,ox+4.578,z0+.125,'SOL   /  01',.211,{face:0xffdf9e,depth:.034});
 // Narrow lettered plaques in the public threshold can be read from the quay.
 for(let s of [-1,1]){
    box(d,s*2.61,.472,v+1.882,1.897,.365,.068,0x152730,49);
    word(d,F,s*2.61,ox+.405,v+1.928,s>0?'1  /  18':'118   M',.132,{face:linen,space:18,depth:.016})
 }
 const [x,z]=F.at(0,-2.147);
 p.stories.push({x,z,r:3.68,label:'看看首航客轮的说明',id:'ship',visit:(m,tell)=>{
    const lines=[
       '「星槎号」全长 118 米。晴天从早六点到晚十点，每小时 32 分，去旧港桥面向金塔，可以看见它从右侧天空飞过。',
       '展柜下有张手写的票根。“我们原打算住两年。等女儿学会喊河的名字，已经舍不得走了。”',
       '船上第六排的客人捐了这架模型。每年首航纪念日，西岸花房会给最晚一班船送去新鲜的橙子。'
    ];tell(lines[(m.ship||0)%lines.length],7230);m.ship=(m.ship||0)+1
 }});
 p.vessel={root,show:[x,z]}
}
const metalTone=0xb2824d;
function echo(p,o,g,d,pt,box,lie,lamp){
 const {F,r,l,h}=o,ox=Y+.052,R=rng(11104);
 const panel=-l+.213;
 box(g,0,2.817,panel,2*r,5.684,.234,0x372a26,49);
 for(let i=-53;i<=53;i++){
    const w=i*.163,H=1.676+1.505*abs(sin(i*.146+.711))*abs(cos(i*.071))+.75*R();
    d.pin(pt(w,2.846-.5*H,panel+.232),pt(w,2.846+.5*H,panel+.232),.061,i%7?0xb77b42:0xdfbe7f,bronze,8);
    box(d,w,2.846+.5*H,panel+.242,.054,.098,.129,milk,glow)
 }
 for(let s of [-1,1]){
    const u=5.247*s;
    box(g,u,.422,-2.892,4.576,.844,1.519,0x5b4135,wood);
    box(g,u,.847,-2.892,4.728,.101,1.66,0x976343,wood);
    lie(u,-2.892,4.766,1.711,'唱片柜');
    for(let j=-7;j<=7;j++){
       let w=u+j*.283,H=.424+.129*R();
       if(s<0&&w>-6.45){for(let i=0;i<4;i++)R();continue}
       for(let i=0;i<4;i++)box(d,w+i*.058,.904+.5*H,-2.912,.052,H,.551,[0x646152,0xb56b43,0xa58368,0xc8b68f,0x3b585b][floor(R()*5)],cloth);
    }
    box(g,u,s>0?2.317:4.437,-2.914,.032,s>0?1.724:2.796,.042,brass,bronze);
    ellipsoid(d,...pt(u,3.08,-2.914),.293,.163,honey,glow,12,5);
    g.stick(...pt(u,3.131,-2.914),.152,.433,old,bronze,10,.143);
    lamp(u,2.836,-2.863,2.64,5.872)
 }
 atTheArchive(p,F,ox);
 word(d,F,0,ox+.43,panel+.178,'THE   SOUND   OF   WATER',.31,{face:0xd6b07a,space:18,depth:.048});
 const [x,z]=F.at(0,-3.784);
 p.stories.push({x,z,id:'echo',r:3.442,label:'读一张藏品卡片',visit:(m,tell)=>{
    const i=(m.echo||0)%3;m.echo=i+1;
    tell(['「渡口的最后一晚」白榆长桥通车前，船夫请每个乘客说出自己想到对岸做的第一件事。','「第一场雷雨」录到了雷声，还有一群没来得及收衣服的人在楼上大笑。','「钟楼检修日」只有河水声。捐赠者在背面写道，那天我才知道自己一直在等钟响。'][i],6540)
 }})
}

