// The old bank is lived in: the corner oven opens to the quay. Everyone
// here is a neighbour and conversations are optional, with no quest log.
import * as T from 'three';
import {seatedLod} from './people-lod.js';
import {member,putAway} from './life-clock.js';
import {makePatisserie} from '../../migration/People/Patisserie/Patisserie.mjs';
import {makeWaiting} from '../../migration/People/Waiting/Waiting.mjs';
import {makeChessClub} from '../../migration/People/ChessClub/ChessClub.mjs';
import {Draw,frame,sides,oct,ring,oval,belt,solid,edgeLoop,rng,wood,bronze,cloth,porcelain,slate,glow,plant,grass,street,linear,expand} from './mesh.js';
import {leaf,pearMark,drawing} from './tender.js';
import {lathe,ellipsoid,arcBoard} from '../highline/detail.js';
import {word} from '../highline/garden/sign.js';
import {road as Y,iris,meridian as M,link} from './layout.js';
import {ease} from './weather.js';
import {business,neighbour,within,part} from './streetkit.js';
const {sin,cos,PI,max,min,sqrt,hypot,floor,round,abs}=Math,TAU=2*PI;
const ink=0x263132,oak=0x82502f,slat=0xae7443,ivory=0xecdbba,antique=0xb08d53,scarlet=0x9f3a2a,green=0x23534a,steel=0x3c5557;
const field=(F,x,z,t=0)=>frame(...F.at(x,z),F.a+t);
const palette=[0xb54c34,0xbf7740,0x2c6356,0x92772e,0x436e63,0x466273,0xac523f,0x405565];
// The migrated skinned characters use metre-local bones. A generous
// envelope moves with each passenger in all passes, including reflected
// and shadow cameras. Do not recompute a box for every eyelash each tick.
export function peopleBounds(root){
 root.traverse(o=>{
    if(o.isSkinnedMesh&&!o.frustumCulled){
       o.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),3.2);
       o.frustumCulled=true
    }
 })
}
export function localBody(p,root,light=.16){
 // Warm light from the awning, shop windows or overhead canopy. Use
 // the original skinned material, including its own fabric and normals.
 const C=new T.Color(0xffbb79).multiplyScalar(light);
 const shades=new Map();
 root.traverse(o=>{
    if(!o.isMesh)return;
    const m=o.material;
    if(!m.emissive||m.transparent)return;
    shades.set(m,m.emissive.clone());o.receiveShadow=true;o.castShadow=true
 });
 const hue=new T.Color(),ambience=new T.Color();
 return q=>{
    hue.copy(C).multiplyScalar(.126+q.lamps*1.876+.25*q.dark);
    ambience.setRGB(.028,.04,.069).multiplyScalar(1.-q.light);
    for(let [m,col]of shades){
       // Apply the tint to reflected light. Adding emission to skin or
       // fabric would also light the dark pupil, hair and shoe soles.
       // Shader uniforms are live objects. Three's material clone uses
       // JSON for userData, so a copied colour may be just a number.
       if(!m.userData.linnFill?.value?.isColor){
          const u={value:new T.Color()};m.userData.linnFill=u;
          m.onBeforeCompile=shader=>{
             shader.uniforms.linnFill=u;
             shader.fragmentShader='uniform vec3 linnFill;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',
                'outgoingLight+=diffuseColor.rgb*linnFill;\n#include <opaque_fragment>')
          };
          m.customProgramCacheKey=()=> 'dapple-fill-1'
       }
       m.userData.linnFill.value.copy(hue).add(ambience)
    }
 }
}
export function session(p,factory,F,options={}){
 const {y=Y+.046,cut=61,offset=0,light=.205,present}=options;
 const actor=factory(T),root=actor.root;
 // The imported guest factory shares material instances. A customer at
 // the far table must not overwrite the window light on the next guest.
 const own=new Map();
 root.traverse(o=>{
    if(!o.isMesh||!o.material?.emissive)return;
    const m=o.material;
    if(!own.has(m)){
       const copy=m.clone();delete copy.userData.linnFill;
       own.set(m,copy)
    }
    o.material=own.get(m)
 });
 const detail=seatedLod(root);
 peopleBounds(root);member(p,root,options.life);
 root.position.set(F.x,y,F.z);root.rotation.y=F.a;p.scene.add(root);
 const shade=localBody(p,root,light);
 let last=-500,minute=-1e6;
 root.visible=false;
 p.ticks.push((q,t)=>{
    const d=p.camera.position.distanceToSquared(root.position);
    root.visible=d<cut*cut&&(!present||present(q));
    if(!root.visible)return;
    detail?.(d);
    if(abs(t-last)<(d>1225?.087:d>316?.049:.01)&&abs(q.t-minute)<.477)return;
    shade(q);actor.tick(t+offset);last=t;minute=q.t
 });
 return actor
}
export function seat(g,d,F,upholstery,rad=.222,raised=false){
 const height=h=>Y+(raised?1.237-h:h);
 const v=(i,h,j)=>F.p(i,height(h),j);
 for(let a of [1,-1]){
    for(let b of [-1,1]){
       g.pin(v(a*.208,.027,b*.216),v(a*.146,.433,b*.164),.0215,ink,49,6,.029);
       d.pin(v(.167*a,.079,.186*b),v(-.157*a,.333,.169*b),.009,antique,bronze,5)
    }
    g.pin(v(a*.161,.414,-.134),v(a*.191,.887,-.233),.021,steel,49,6)
 }
 g.stick(F.x,height(raised?.446:.408),F.z,.038,rad+.01,antique,bronze,12);
 g.stick(F.x,height(raised?.488:.446),F.z,.042,rad,upholstery,cloth,12);
 for(let k=0;k<9;k++){
    const x=(k-4)*.041,y=.722+.027*cos(x*11);
    d.pin(v(x,.487,-.177),v(x,y+.034,-.209),.009,ink,49,5)
 }
 for(let i=-5;i<=5;i++){
    const x=i*.038;
    F.box(g,x,height(.811+.041*cos(x*9)),-.218+.052*(x/.19)**2,.04,.156,.042,upholstery,wood,0)
 }
}
export function umbrella(g,d,x,z,R,tint,high=2.343){
 const m=Y+high,at=(i,r,h)=>[x+r*sin(i*PI/6),m+h,z+r*cos(i*PI/6)];
 g.stick(x,Y+.09,z,high+.532,.033,oak,wood,7);
 for(let j=0;j<12;j++){
    const clr=j%3?tint:ivory;
    const L=(s,h)=>at(j,s,h),B=(s,h)=>at(j+1,s,h),K=(s,h)=>at(j+.5,s,h);
    g.polygon([L(.003,.656),L(R*.538,.373),B(R*.538,.373)],clr,cloth);
    g.polygon([L(R*.538,.373),L(R,-.021),K(R*.977,.039),K(R*.532,.376)],clr,cloth);
    g.polygon([K(R*.532,.376),K(R*.977,.039),B(R,-.021),B(R*.538,.373)],clr,cloth);
    g.polygon([L(R,-.018),L(R,-.107),K(R*.976,-.171),B(R,-.107),B(R,-.018),K(R*.976,.039)],clr,cloth);
    d.pin(L(.017,.601),L(R*1.008,-.057),.0126,oak,wood,5);
    d.pin([x,m-.294,z],L(R*.617,.247),.0126,antique,bronze,5)
 }
 g.stick(x,m+.548,z,.192,.086,antique,bronze,8,.041);
 g.stick(x,m-.187,z,.209,.081,oak,wood,7,.046)
}
function table(p,g,d0,F,n,shade,guest=false,wide=1){
 const fold=!shade&&!guest;
 const d=fold?new Draw('Set for two'):d0;
 const stacked=fold?new Draw('Before a shower'):null;
 const cafe={F,shade:shade||guest,places:[],seat:null,closed:false};
 (p.terraces??=[]).push(cafe);
 const {x,z}=F,r=.42*wide,v=(a,h,b)=>F.p(a,Y+h,b),at=F.at;
 const color=palette[n%palette.length];
 g.stick(x,Y+.061,z,.087,.24,ink,49,10,.187);
 g.stick(x,Y+.13,z,.563,.039,ink,49,7,.063);
 g.stick(x,Y+.69,z,.039,r,antique,bronze,18);
 g.stick(x,Y+.729,z,.064,r-.014,n%3?ivory:slat,n%3?slate:wood,21);
 for(let side of [-1,1]){
    let e=field(F,0,side*(r+.369),side===1?PI:0);
    cafe.places.push(e);
    seat(fold?d:g,d,e,color);
    if(fold)seat(stacked,stacked,field(F,0,side*.293,side===1?PI:0),color,.222,true);
    // Where paired guests sit, animated cups already come with their hands.
    const served=guest||[-67.138,-83.241,-88.419,-98.917,-109.433,-46.877].includes(F.z)||Math.abs(F.z+582.766)<.07;
    if(!served){
       const q=e.at(-.205,.59);
       d.stick(q[0],Y+.795,q[1],.009,.091,0xeedeee,porcelain,14);
       d.stick(q[0],Y+.806,q[1],.073,.039,0xfff4d7,porcelain,13,.05);
       d.stick(q[0],Y+.879,q[1],.002,.042,0x502820,4,12);
    }
    if(side>0&&n%3!==1){
       cafe.seat={id:'rue.'+x+'.'+z,label:'在露台坐一会儿',x:e.x,z:e.z,y:Y+1.263,a:e.a+PI,b:-.176,fov:71,
          available:()=>!cafe.closed&&!cafe.guest?.visible};
       p.sitting.push(cafe.seat)
    }
 }
 if(shade){
    umbrella(g,d,x,z,1.461,color);
    (p.rainCaps??=[]).push({x,z,r:1.451,y:Y+2.37})
 }
 else{
    d.stick(x,Y+.796,z,.162,.044,steel,porcelain,7,.031);
    for(let j=0;j<4;j++){
       const v=F.p(.091*cos(j*1.57),Y+1.014+j*.027,.081*sin(j*1.57));
       d.pin([x,Y+.91,z],v,.004,0x567b31,plant,4);
       ellipsoid(d,...v,.034,.024,j%2?0xef9056:0xffc785,15,5,3)
    }
 }
 if(fold){
    const props={role:'terrace-set',cut:94,layer:false};
    const open=p.add(d,props),stored=p.add(stacked,props);
    Object.assign(cafe,{open,stored});
    p.ticks.push(c=>{
       cafe.closed=(!p.taken||p.taken!==cafe.seat)&&(putAway(c)||c.m<383||c.m>=1365);
       open.visible=open.visible&&!cafe.closed;
       stored.visible=stored.visible&&cafe.closed
    })
 }
 p.gardens.take(x,z,1.516);
 p.props.push({x,z,w:1.059*wide,d:1.343+r*2,a:F.a,label:'露台小桌'})
}
function planter(p,g,d,F,w,height=Y+.627,depth=.563,rose=true){
 F.box(g,0,(Y+height)*.5,0,w,height-Y,depth,0x614a37,wood);
 for(let i of [-1,1]){
    F.box(d,0,height-.083,i*(depth/2+.017),w+.043,.061,.064,antique,bronze);
    F.box(d,i*(w/2-.061),(Y+height)*.5,0,.087,height-Y+.024,depth+.112,0x445041,49)
 }
 const R=rng(18480+round(F.x*186)+round(F.z*8));
 const q=part({p,F,Y:height,shell:g,detail:d,tiny:d});
 for(let j=0,n=round(w*5);j<n;j++){
    const x=w*((j+.5)/n-.5),h=.127+.198*R(),z=(R()-.5)*.291;
    const A=F.p(x,height-.016,z),B=F.p(x+.085*(R()-.5),height+h+.039,z);
    g.pin(A,B,.072,j%2?0x405b24:0x4d6936,plant,5,.011);
    for(let k=0;k<9;k++){
       const a=k*2.39+j*.68;
       leaf(q,x,.047+.071*R(),z,a,.14+.139*R(),.062+.044*R(),
          k<3?-.112*R():h*(.253+R()*.611),[0x355f35,0x698141,0x527438,0x839248][k%4],d)
    }
    if(j%2===0)for(let i of [-1,1])
       leaf(q,x,.011,i*depth*.397,i*1.56+R()-.5,.167,.071,-.125-.125*R(),0x668743,d);
    if(rose){
       let C=R()>.486?0xef795d:R()>.35?0xf4ae8f:0xffce84;
       for(let i=0;i<3;i++)ellipsoid(d,...F.p(x+(i-1)*.057,height+h+i*.019,z+.036*sin(i*3.893)),.054,.042,C,15,6,4)
    }
 }
 p.gardens.take(F.x,F.z,w*.5);
 p.props.push({x:F.x,z:F.z,w,d:depth,a:F.a,label:'花箱'})
}
const local=(p,g,d,G)=>{
 const {x,z}=G,E=Y+.051;
 const box=(u,y,v,w,h,l,c,t=0)=>G.box(g,u,Y+y,v,w,h,l,c,t);
 // A compact outdoor bakery window on the river side of the lane.
 const hours=[6,15],bakes=Array.from({length:4},(_,i)=>new Draw('BRIO · batch '+i));
 box(0,.039,-.242,3.914,.093,3.06,0x665240,wood);
 box(0,1.442,-1.279,3.752,2.716,.144,green,27);
 box(0,.471,.622,2.264,.937,.846,0x69412c,wood);
 box(0,.966,.657,2.245,.062,.832,ivory,slate);
 box(0,.431,1.041,2.097,.631,.088,green,27);
 for(let c of [-1,1]){
    box(c*1.468,.532,.752,.71,.988,.718,green,27);
    box(c*1.468,1.025,.751,.773,.061,.797,ivory,slate);
    for(let t of [-1,1]){
       const v=t>0?1.052:-1.304;
       box(c*1.836,1.473,v,.103,2.868,.098,ink,49);
       box(c*1.836,1.734,v,.126,.108,.129,antique,bronze)
    }
    box(c*1.84,.706,-.165,.121,1.372,2.397,green,27);
    box(c*1.851,1.413,-.091,.183,.093,2.399,antique,bronze);
    d.truss(G.p(c*1.882,Y+2.212,1.053),G.p(c*1.882,Y+2.481,1.713),.041,.046,ink,49);
    box(c*1.295,2.126,1.014,.069,.383,.076,oak,wood);
    g.stick(...G.p(c*1.295,Y+1.948,.995),.147,.166,antique,bronze,9,.072);
    const always=c===1;
    g.box(...G.p(c*1.295,Y+1.947,.995),.2,.035,.193,linear(0xffd498,always?.491:.793),60,G.a,always?1:business(hours));
    p.streetLights.push([...G.p(c*1.206,Y+1.732,1.043),0xffc27a,always?2.923:3.712,always?1.631:2.731,1,0,always?-1:-business(hours)]);
 }
 for(let j=0;j<3;j++){
    const h=1.15+j*.394;
    box(0,h,-1.097,3.595,.062,.433,oak,wood);
    for(let k=-7;k<=7;k++){
       const c=k%3?0xab6741:0xedaf59,m=k%4===0;
       const pos=G.p(k*.214,Y+h+.036,-1.069);
       const goods=bakes[(k+7+j*3)%4];
       goods.stick(...pos,m?.212:.112,.087,c,wood,7,.071);
       ellipsoid(goods,...G.p(k*.214,Y+h+(m?.24:.155),-1.069),.08,.066,c,wood,8,4)
    }
 }
 box(0,2.63,-.015,3.913,.296,2.993,green,27);
 const n=17;
 for(let j=0;j<n;j++){
    let l=-2.264+j*4.528/n,r=l+4.528/n;
    const c=j%2?ivory:scarlet;
    g.polygon([G.p(l,Y+3.18,-1.677),G.p(r,Y+3.18,-1.677),G.p(r,Y+2.55,1.794),G.p(l,Y+2.55,1.794)],c,cloth);
    box((l+r)/2,2.478,1.79,r-l,.19,.04,c,cloth)
 }
 const H=frame(...G.at(0,1.813),G.a);
 H.box(g,0,Y+2.648,.006,3.717,.536,.071,green,27);
 H.box(d,0,Y+2.868,.071,3.676,.018,.019,antique,bronze);
 H.box(d,0,Y+2.43,.071,3.676,.018,.019,antique,bronze);
 word(d,H,0,Y+2.514,.057,'B R I O',.253,{space:12,face:ivory,mat:wood,depth:.041,maxWidth:2.857});
 word(d,G,0,Y+.357,1.099,'OVEN  07',.141,{face:ivory,depth:.021,mat:wood});
 p.props.push({x,z,w:3.941,d:2.928,a:G.a,label:'面包亭'});
 p.gardens.take(x,z,2.87);
 // Separate the loaves from the counter and fixed woodwork. Clock jumps
 // select a shelf state directly, including opening the following morning.
 const goods=bakes.map((draw,i)=>p.add(draw,{role:'brio-stock',cut:78,layer:false}));
 const closed=new Draw('BRIO · see you tomorrow');
 G.box(closed,0,Y+1.284,1.044,1.138,.511,.082,slat,wood);
 G.box(closed,0,Y+1.284,1.097,1.069,.445,.042,green,27);
 for(const [msg,yy,size]of [['BACK AT SIX',1.337,.08],['06   -   15',1.151,.12]])
    word(closed,G,0,Y+yy,1.127,msg,size,{maxWidth:.915,face:ivory,depth:.016,mat:wood});
 const board=p.add(closed,{role:'brio-board',cut:71,layer:false});
 // Leave the butter box on the counter. The west bank is only a
 // morning's delivery away. The lidded basket goes to the next service.
 function carton(u,v){
    G.box(d,u,Y+1.203,v,.628,.273,.416,oak,wood);
    for(let y of [1.107,1.277])G.box(d,u,Y+y,v,.665,.123,.447,0xb8894e,wood);
    for(let s of [-1,1])G.box(d,u+.292*s,Y+1.201,v+.224,.047,.298,.049,oak,wood);
    G.box(d,u,Y+1.231,v+.241,.483,.127,.018,ivory,wood);
    pearMark({pt:(x,h,z)=>G.p(x,Y+h,z)},u-.178,1.223,v+.255,.078,green,d);
    word(d,G,u+.048,Y+1.198,v+.259,'WEST FARM',.061,{maxWidth:.339,face:ink,depth:.008,mat:wood})
 }
 carton(-1.463,.916);
 d.stick(...G.p(1.456,Y+1.058,.877),.162,.211,0x956332,wood,12,.272);
 for(let j=0;j<5;j++)d.stick(...G.p(1.456,Y+1.077+j*.036,.877),.013,.219+j*.014,0xb78651,wood,12);
 d.stick(...G.p(1.456,Y+1.221,.877),.048,.281,slat,wood,12,.182);
 d.stick(...G.p(1.456,Y+1.267,.877),.048,.041,oak,wood,8);
 const endAt=[533,662,781,900];
 let serving=false;
 const active=t=>within(t.m,hours);
 const baker=session(p,makePatisserie,G,{y:E,offset:1.12,light:.32,present:active});
 p.ticks.push(t=>{
    serving=active(t);
    goods.forEach((box,i)=>{box.visible=box.visible&&serving&&t.m<endAt[i]});
    board.visible=board.visible&&!serving
 });
 const sketch=drawing(p,G,Y);
 p.brio={goods,board,baker:baker.root,open:active,sketch,G,Y};
 for(let [u,v,a,person,j]of [[-.34,2.212,3.121,'reader',0],[-1.025,2.89,2.481,'neighbour',1],[-1.784,3.371,2.206,'elder',2],[-1.963,3.973,3.008,'child',3]]){
    neighbour({p,F:G,Y:E},u,v,a,person,{offset:1.04+2.039*j,fill:1.746,present:q=>q.m>=399+j*11&&q.m<588-j*14&&q.rain<.223})
 }
 // The picture faces the street. It can be read after the counter shuts.
 // Keep the prompt and the action on the same branch, including on reload.
 const offers={posted:'看看黄油箱下面的画',closed:'看看 BRIO 的歇业牌',jam:'用花园路的果酱换一份面包',
    pear:'把像飞船的梨给画画的人看',waiting:'问问窗边的画',bread:'问问今天烤的什么'};
 function offer(k={}){
    if(k.farmDrawing&&sketch.ready&&!k.pearPost)return 'posted';
    if(!serving)return 'closed';
    if(k.northJar===1&&p.seam)return 'jam';
    if(k.farmPear&&!k.farmDrawing)return 'pear';
    if(k.farmDrawing&&!sketch.ready)return 'waiting';
    return 'bread'
 }
 p.stories.push({x:G.at(0,1.66)[0],z:G.at(0,1.66)[1],r:2.936,
    get label(){return offers[offer(p.kept)]},id:'brio',visit:(k,tell)=>{
    const next=offer(k);
    if(next==='posted'){
       k.pearPost=true;
       tell('柜台左边，黄油箱下面多了一幅小画。那只梨装上了舷窗，朝着环星飞去。',6580);
       return
    }
    if(next==='closed'){
       tell('明早六点见。西岸农场的黄油箱旁边，有张字条写着“给明天留一筐”。',5570);
       return
    }
    if(next==='jam'){
       k.northJar=2;p.seam.pantry=2;
       tell('“花园路的？这一罐我收下了。面包刚出炉，带回 8 号，告诉他们明天不用多放糖。”',6210);
       return
    }
    if(next==='pear'){
       k.farmDrawing=true;sketch.leave();
       tell('“呀，跟我们箱子上画的是同一只！画画的人就在窗边。过一刻钟，再来看看？”',5700);
       return
    }
    if(next==='waiting'){
       tell('“在给它画窗户呢，马上就好。”',4340);
       return
    }
    k.brio=(k.brio||0)+1;
    tell(k.brio===1?'“这是旧港的第一种面包。以前黄油要等船来，现在用西岸农场的。趁热尝尝？”':'“上一炉是对岸学校订的。孩子们这星期学做果酱，约好拿一半来跟我换面包。”',6300)
 }});
};


function corner(p,F,name='河畔'){
 const g=new Draw('Porcelain · '+name),d=new Draw('Patisserie · '+name);
 return {g,d,finish(){
    p.add(g,{role:'tea',cut:247,layer:false});
    p.add(d,{role:'jars',cut:59,layer:false})
 }}
}
function chat(p,x,z,bearing,direction){
 const {x:u,z:v}=frame(x,z,bearing);
 const G=frame(u,v,bearing);
 const a=direction==='chess';
 const {root}=session(p,a?makeChessClub:makeWaiting,G,{y:Y+.049,cut:a?56:69,light:a?.453:.205});
 // The bench and the table stay. The pieces go back in the box.
 const actors=(a?['Marcel','Maud','Ivory_Ebony','Midnight_Ebony']:['Tessa','Pippin']).map(n=>root.getObjectByName(n));
 let here=false;
 p.ticks.push(c=>{
    here=!putAway(c)&&(a?c.m>=477&&c.m<1223:c.m>=347&&c.m<1334);
    for(const o of actors)o.visible=here
 });
 p.props.push({x:u,z:v,w:a?2.129:2.743,d:a?1.01:1.249,a:bearing,label:a?'棋桌':'长椅'});
 p.gardens.take(x,z,1.916);
 p.stories.push({x:u,z:v,get r(){return here?3.024:0},id:direction,label:a?'在旁边看一局':'和长椅边的小狗打招呼',visit:(k,tell)=>{
    if(a){
       k.chess=(k.chess||0)+1;
       tell(k.chess===1?'“有人说机器早就算完了这盘棋。你瞧，她还肯坐在这里，陪我再下一遍。”':'“她倒是不着急。那只马每次回原位，讲的就换了个故事。”',6200)
    }else{
       tell('“它一听见过桥的脚步就抬头。等的人今晚才从外环到港呢。”',5260)
    }
 }})
}
export function parade(p){
 {
    const c=corner(p,null,'Rosewater'),{g,d}=c;
    local(p,g,d,frame(89.054,-61.49,-PI/2+.089));
    const F=frame(102.28,-61.497,-PI/2-.29);
    table(p,g,d,F,4,false,true);
    for(let [j,z] of [-67.138,-55.644,-50.628,-46.877,-39.429,-35.977,-31.732,-26.019].entries()){
       table(p,g,d,frame(102.017,z,PI*.026*(j%4-1.5)),j,j===0||j===2||j===3||j===5||j===6)
    }
    for(let [z,w]of [[-66.79,1.918],[-61.51,4.728],[-55.28,2.417],[-49.17,5.971],[-36.018,4.481],[-30.272,3.761]]){
       planter(p,g,d,frame(99.897,z,-PI/2),w,Y+.518,.43)
    }
    // A coffee terrace where the quay is wider.
    for(let [j,z] of [-30.69,-35.21,-39.452].entries())table(p,g,d,frame(87.834,z,-.089),j+2,j!==1);
    c.finish()
 }
 {
    const c=corner(p,null,'Tall Pines'),{g,d}=c;
    for(let [j,z]of [-119.636,-116.31,-109.433,-105.849,-98.917,-88.419,-83.241].entries()){
       table(p,g,d,frame(101.841,z,PI*(.294*sin(j*.679))),j+1,j===0||j===1||j===3||j===4)
    }
    for(let z of [-120.713,-116.64,-107.732,-99.371,-86.707])planter(p,g,d,frame(99.593,z,PI/2),3.571,Y+.728,.657,z!==-107.732);
    chat(p,89.775,-84.393,-PI*.537,'dog');
    c.finish()
 }
 {
    const c=corner(p,null,'Meringue'),{g,d}=c;
    for(let [j,z]of [-309.886,-306.377,-302.81,-296.115,-292.641,-288.378].entries())table(p,g,d,frame(100.832+(z+300)*.103,z,.108),j+1,j%3!==0);
    for(let z of [-307.044,-294.106])planter(p,g,d,frame(98.913+(z+300)*.103,z,PI/2+.111),8.359,Y+.594,.591);
    c.finish()
 }
 const kiosks=corner(p,null,'Books under the clock'),{g,d}=kiosks;
 chat(p,15.453,-587.484,-.348,'chess');
 for(let [x,z,a]of [[-27.641,-564.326,-.843],[-34.317,-583.042,-.716],[14.728,-579.569,-1.105],[31.878,-557.797,1.531]]){
    const f=frame(x,z,a);
    for(let j=-1;j<=1;j++){
       const Q=field(f,j*3.588,0,.055*j);
       if(p.gardens.clear(Q.x,Q.z,1.497))table(p,g,d,Q,j+4,j!==0)
    }
 }
 kiosks.finish()
}

