// Draw a continuous, north-up survey of both banks. All positions below
// are actual metres. A view never compresses the river or moves a building.
import {riverSurvey,bankExtent,inkBanks} from './river-survey.js';
import inlet from '../assets/workshop/inlet.json';
import {bankInset,bankPlates} from './bank-survey.js';
import {canalInset,bellInset} from './canal-survey.js';
import {yardInset} from './parallax-survey.js';
import {springInset} from './rain-survey.js';
import {gardenBase,gardenKey,landmarkKey} from './park-diagram.js';
import relief from './relief.json';
import {bounds,channels,lineX,terminals,glassLift,platformX} from './north-plan.js';
import {rainCourse,courtEdges,canopy} from './rain-plan.js';
import {hallPath,scales} from './weigh-plan.js';
import {lake,shoreline,promenade,passages,orbitPoint,linkX,upperEnd,summit,orbitZ,tideHall} from './waterfront-plan.js';
import {towerFeet,gateways,precinct} from './auric-plan.js';
import {north} from './meridian.js';
import {pads,padKeys,gatePad} from './docks.js';
import {corridor} from './air-lanes.js';
const {max,min,sin,cos,PI,abs,hypot,floor,ceil,round}=Math,TAU=PI*2;
const pearl='#f4f3e6',ink='#091422',gold='#ffd18c',teal='#7ef4df',cobalt='#8fc8fe',lilac='#c4b8ff',dim='#86a8bd';
const loop=Array.from({length:193},(_,i)=>orbitPoint(i*TAU/192));
const itinerary=[[2,4],[4,6],[6,5],[4,5],[2,5],[2,6],[0,2],[1,2],[3,2],[0,3],[0,1]].map(([a,b])=>corridor(a,b).filter((p,i,l)=>i%4===0||i===l.length-1).map(p=>[p.x,p.z]));
const shade={core:['#614947','#936c4d'],rivet:['#643d3e','#995244'],bloom:['#245056','#40836f'],shift:['#3c456a','#646898']};
const rect=(x,z,w,d)=>[[x,z],[x+w,z],[x+w,z+d],[x,z+d]];
const circle=(x,z,w,d=w)=>Array.from({length:60},(_,j)=>[x+cos(TAU*j/60)*w,z+sin(TAU*j/60)*d]);
const asPair=p=>[p.x,p.z];
const mid=(x,z,loop,f)=>loop.map(([a,b])=>[x+(a-x)*f,z+(b-z)*f]);
const inside=(a,b)=>a[0]<b[2]&&a[1]<b[3]&&b[0]<a[2]&&b[1]<a[3];

import {mainland,harbour} from './plate-plan.js';
const hoods=[
  [-323,-704,'铆湾','R I V E T','#ffb293'],[26,-704,'晴棚','S U N F O L D','#a0f6d0'],
  [-180,-766,'星见湖','S T A R M E R E','#cdc4fb'],[-202,-572,'金塔','M E R I D I A N','#ffcc81'],
  [-136,-435,'主城','D O W N T O W N','#ffdc98'],[0,51,'旧港','S O U T H　Q U A Y','#94e3f8']
];

const imprints=[...relief,...inlet].map(({image,tag,metres})=>{
   const source=new Image();source.src=image;
   return {source,tag,metres}
});
export const reliefReady=Promise.all(imprints.map(p=>p.source.decode())).catch(()=>null);
export function seaChart(c,W,H,state){
 const {model,stations,marks,page,points,focus,nav,level,player,zoom:k,cx,cz,transport,hover}=state;
 const api=model.scene.userData.atlasCity,note=api.shift.read(),obs=model.scene.userData.observatory;
 const sky=page==='tower',air=page==='flight',urban=page==='city',wide=k<.85;
 const X=x=>W*.5+k*(x-cx),V=z=>H*.5+k*(z-cz);
 const meter=([x,z])=>[X(x),V(z)],hits=[],busy=[];
 const small=W<530,s=small?.88:1;
 const line=(points,tint,r=1,fill,close=false)=>{
    if(points.length<2)return;
    c.beginPath();for(const [u,v]of points)c.lineTo(u,v);
    if(close||fill)c.closePath();
    if(fill){c.fillStyle=fill;c.fill()}
    if(tint&&r){c.lineWidth=r;c.strokeStyle=tint;c.stroke()}
 };
 const setFill=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const dot=(a,b,r,f,t,h=1)=>{
   c.beginPath();c.arc(a,b,r,0,TAU);
   if(f){c.fillStyle=f;c.fill()}
   if(t){c.lineWidth=h;c.strokeStyle=t;c.stroke()}
 };
 const font=(size,weight='500')=>{c.font=weight+' '+size+'px Bahnschrift, "Microsoft YaHei UI", sans-serif'};
 const type=(str,x,y,col,sz,align='center',weight='500',outline=false)=>{
   font(sz,weight);c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;
   if(outline){c.lineWidth=3.8;c.strokeStyle='#091523ee';c.strokeText(str,x,y)}
   c.fillText(str,x,y)
 };
 const land=(pts,col,a,b)=>line(pts.map(meter),a,b,col,true);
 const road=(pts,col,w,r)=>line(pts.map(meter),col,max(r||0,w*k));
 const facet=(a,b,d,h,col)=>setFill(X(a),V(b),d*k,h*k,col);
 const visible=(x,z,e=5)=>X(x)>-e&&X(x)<W+e&&V(z)>-e&&V(z)<H+e;
 const within=(x,z,w=10,d=w)=>X(x+w)>0&&X(x-w)<W&&V(z+d)>0&&V(z-d)<H;
 const sheet=c.createLinearGradient(0,0,W*.55,H);
 sheet.addColorStop(0,'#142839');sheet.addColorStop(.54,'#0d2031');sheet.addColorStop(1,'#101b2b');
 c.lineCap=c.lineJoin='round';setFill(0,0,W,H,sheet);
 const northLand=cz-H*.5/k< -383,southLand=cz+H*.5/k> -90;
 const g=(k>.98?50:100),x0=cx-W*.5/k,z0=cz-H*.5/k;
 for(let x=ceil(x0/g)*g;X(x)<W;x+=g)setFill(X(x),0,.8,H,'#78acc916');
 for(let z=ceil(z0/g)*g;V(z)<H;z+=g)setFill(0,V(z),W,.8,'#78acc916');
 for(let i=0;i<21;i++){
    const path=[];
    for(let j=0;j<=55;j++){
      const u=cx+W*(j/55-.5)/k;
      path.push([u,-305+13.5*i+14*sin(u*.031+.066*i)+12*sin(u*.014+1.5+i*.46)])
    }
    road(path,i%5===0?'#498a9b54':'#42728836',0,.74)
 }
 // Main waterbody, recessed inlets, island and marina. Shallow lines
 // / plant symbols give the lake a different vocabulary from open sea.
 for(const [t,col] of [[15,'#1c3d4e'],[9,'#25485b'],[3,'#416174']]){
   if(northLand)road([...mainland,mainland[0]],col,t);
   if(southLand)road([...harbour,harbour[0]],col,t)
 }
 if(northLand){
   land(mainland,'#263f4c','#628498',1);
   land(rect(bounds.l,bounds.n,150,295),'#49383f');
   land(rect(-48.5,bounds.n,150,296),'#214448');
   land(rect(-248.5,bounds.n,147,293),'#234c51');
   land(rect(-242,-878,129,221),'#2b5757');
   // These accesses are the only public crossings of the two canals.
   for(const q of channels){
      facet(q.x-q.w*.5,q.z-q.d*.5,q.w,q.d,'#0c263b');
      facet(q.x-q.w*.35,q.z-q.d*.5,.72,q.d,'#3a6174');
      for(const t of q.bridges){
         facet(q.x-q.w*.5-.4,t-4.85,q.w+.8,9.7,'#65747a');
         road([[q.x-q.w*.5,t],[q.x+q.w*.5,t]],'#c4d0ca',.332,.75)
      }
   }
   for(let j=1;j<10;j++)if(![1,4,5,9].includes(j)){
      const x=bounds.l+50*j;
      const end=j===3?-628:j===6?-621:-570;
      road([[x,-921],[x,end]],'#5f87934f',1.4,.6)
   }
   for(let j=1;j<8;j++){
      const z=-570-44*j;
      road([[-397,z],[-249,z]],'#bb937f4a',1,.71);
      road([[-89,z],[99,z]],'#84afa338',1,.71)
   }
   land(promenade,'#57433d');
   for(const [x,z,w,d]of passages){
      land(rect(x-w,z-d,w*2,d*2),'#c2a477','#f3ce94',.9)
   }
   for(const [f,col] of [[1.102,'#456e65'],[1.031,'#548071'],[1,'#224953'],[.951,'#193c4e'],[.76,'#153346']])land(mid(lake.x,lake.z,shoreline,f),col,f===1?'#78beab':0,.82);
   gardenBase({land});
   for(let i=0;i<shoreline.length;i+=2){
      const [x,z]=shoreline[i],d=1.133+.046*sin(i*3.17);
      const u=lake.x+(x-lake.x)*d,v=lake.z+(z-lake.z)*d;
      if(u< -244||v> -645||u> -115||!visible(u,v))continue;
      dot(X(u),V(v),max(.9,k*(2.15+sin(i*4.47))),i%3?'#4886779d':'#88aa8173')
   }
   road([[-161.66,-846.98],[-161.66,-822.6]],'#e6aa73',4.31,1.49);
   road([[-181.35,-649],[-181.35,-683]],'#c4a784',4.5,1.55);
   facet(-187,-685,11.3,9.33,'#d5b184');
   // Gold Tower's old riverside grid sits south of the clock.
   land(rect(north.x0,north.z0,north.x1-north.x0,north.z1-north.z0),'#465063','#8094a0',.86);
   land(rect(precinct.left,precinct.back,precinct.right-precinct.left,74.43),'#415065','#69798a',.8);
   for(let [a,b]of gateways)facet(a,-454,b-a,7,'#9c8c77');
   for(const f of Object.values(towerFeet))land(f,'#222e45','#7d95a0',1);

   if(obs){
      for(const name of ['bridge','deck']){
         const q=obs.halls[name];
         if(q?.loop)land(q.loop,'#795836a8','#d9ad72',.74)
      }
   }
 }
 if((urban||page==='river')&&within(-310,-392,640,390))inkBanks({land,road,k});
 if(southLand){
   land(harbour,'#2b4859','#7195a2',.97);
   facet(45.5,-14,4.3,15,'#88a1ac');
   for(const x of [-95,0,95]){
      facet(x-3.67,16,7.34,103,'#182837');
      for(const v of either)facet(x+7.53*v,18,.75,96,'#506c7a')
   }
   facet(-150,59.1,300,10.2,'#21334a');
   for(const z of [63,65])road([[-150,z],[150,z]],'#d4a97f',.47,.75);
   facet(-149,0,298,1.7,'#d6b17d');
 }
 c.save();
 for(const [l,r,f,b] of model.walls){
    if(f<-525.35||r-l<2||b-f<2||X(r)<0||X(l)>W||V(b)<0||V(f)>H)continue;
    facet(l,f,r-l,b-f,'#152332');
    if(k>1.16)facet(l+.54,f+.56,r-l-1.08,b-f-1.12,f< -393?'#52444a':'#283949')
 }
 c.restore();
 if(northLand){
   for(const o of api.all){
      if(X(o.x1)<0||X(o.x0)>W||V(o.z1)<0||V(o.z0)>H)continue;
      const span=min(o.z1-o.z0,o.x1-o.x0)*k;
      if(span<1.8)continue;
      land(o.loop,'#102030bb',k>1.9&&span>5?'#5d7179':null,.55)
   }
   for(const b of api.lots){
      if(!within(b.x,b.z,24,21)||!['block','housing','lock','garden','drydock','orchard'].includes(b.use))continue;
      const [base,cap]=shade[b.zone];
      const raised=b.use==='housing',west=b.zone==='rivet';
      const u=b.id===32&&api.lofting?api.lofting.site.core:b.id===71&&api.bellows?api.bellows.plan.base:b.footprint;
      c.save();
      c.translate(.43*min(4.5,k*2),.679*min(5,k*2));land(u,'#061626af');
      c.restore();
      land(u,raised?'#594450':base,raised?'#d9ab73':cap,.91);
      if(raised)for(let j=-2;j<=2;j++)facet(b.x+(west?1:-1)*b.w*.405-.62,b.z+j*b.d*.112,1.22,1.632,'#ebb778');
   }
   const walk=[...promenade,promenade[0]];
   road(walk,'#ffc471bd',4.316,2.61);road(walk,'#79543c',1.626,.93);
   // The shape is supplied by the surface survey. The crown and the
   // close-set shoulders are distinct from the islands of open water.
 }
 for(const {source,metres:[l,n,w,h],tag}of imprints){
   const port=tag==='port',river=tag==='inlet';
   if(river&&!(urban||page==='river'))continue;
   if(!source.complete||!source.naturalWidth||!within(l+w/2,n+h/2,w*.501,h*.501))continue;
   c.save();c.beginPath();
   for(const polygon of river?bankExtent:port?[harbour,circle(-90,-67,6.63),circle(96,-46,6.63),rect(45.45,-14.2,4.91,15)]:
       [mainland,promenade,rect(-223,-451,172,55),rect(-193.42,-525.43,90.05,75),...passages.map(([x,z,w,d])=>rect(x-w,z-d,2*w,2*d))]){
      c.moveTo(...meter(polygon[0]));for(const q of polygon.slice(1))c.lineTo(...meter(q));c.closePath()
   }
   c.clip();
   c.globalCompositeOperation='overlay';c.globalAlpha=.88;
   c.drawImage(source,0,0,source.width,source.height,X(l),V(n),w*k,h*k);
   c.globalCompositeOperation='luminosity';c.globalAlpha=.158;
   c.drawImage(source,0,0,source.width,source.height,X(l),V(n),w*k,h*k);
   c.restore()
 }
 if(northLand){
   if(within(-259,-715,19,15)&&api.lofting){
      const {room,hull:[x,z],path}=api.lofting.site;
      land(room,'#664839');
      road(path,'#15222c',3.089,2.65);
      road(path,'#ffc977',1.117,1.34);
      if(k>1.09){
          land([[x-5.531,z],[x-3.518,z-1.364],[x,z-1.624],[x+3.127,z-1.507],[x+5.499,z],
                [x+3.257,z+1.399],[x,z+1.677],[x-3.521,z+1.482]],'#2d4346','#ffda9f',.876);
          if(k>2)for(let j=-2;j<=2;j++)road([[x+j*1.482,z-1.175],[x+j*1.482,z+1.175]],'#ffda9f',.338,.56)
      }
   }
   if(within(-164,-906,92,89))springInset({land,road,meter,dot,k,type,yaw:page==='paper'?0:api.weave?.turn.rotation.y});
   if(within(-174,-810,128,123))bankInset(api.lots,{
     land:(path,color,edge,width)=>land(path,color+(k>1.8?'6a':'9c'),edge?edge+'a7':edge,width),
     road,meter,dot,k});
   if(within(-321,-899,23,23)&&api.bellows)bellInset(api.bellows.inlay,{land,road,dot,meter,k});
   if(within(63,-803,40,119))canalInset(api.lots,{land,road,dot,meter,k});
   if(within(76.5,-592,27,23))yardInset({land,road,dot,meter,k});
   const line12=[[lineX,terminals[1]-11.3],[lineX,terminals[0]+11.3]];
   road(line12,'#0e1929',5.7,4.7);
   road(line12,lilac,1.51,2.19);
   for(const z of terminals){
      facet(platformX-3.41,z-31.6,6.82,63.2,'#b6b2cc80');
      dot(X(lineX),V(z),4.8,ink,lilac,2)
   }
   const u=X(lineX);
   if(page!=='paper'){
      const v=V(note.event.z);
      c.save();c.shadowColor='#958eff';c.shadowBlur=6;
      setFill(u-3,v-6,6,12,pearl);c.restore()
   }
   if(k>1.03)type('12',u-10,(V(-739)),lilac,12,'right','600',true);
   road([[-181.2,-518.64],[-115.85,-518.64]],'#92d8ed',1.488,1.77);
   if(k>1.66)type('11',X(-145),V(-518.64)+6,cobalt,11,'center','600',true)
 }
 if(air||urban||transport){
   if(!sky)for(const track of itinerary){
      c.setLineDash([3.5,4.7]);road(track,air?'#85decfba':'#72b4ac7a',0,air?1.57:1.11);c.setLineDash([])
   }
 }
 if(northLand&&!sky){
    const {x,w,wall,front}=tideHall;
    const {east,west,north,south}=scales;
    land([[west,north],[east,north],[east,south],[west,south]],'#7551319e','#cd9c6297',.731);
    land(courtEdges,'#194942ca','#65bfaaaa',.634);
    road(rainCourse,'#94ecd1',0,1.453);
    land(Array.from({length:32},(_,j)=>[canopy.x+canopy.r*Math.sin(j*Math.PI/16),canopy.z+canopy.r*Math.cos(j*Math.PI/16)]),'#10495a','#ffc779',1.39);
    road(hallPath,'#f2cd88',0,1.71);
    land([[x-w/2,front],[x+w/2,front],[x+w/2,wall],[x-w/2,wall]],'#a96d3677','#f1c680aa',.937)
 }
 if(northLand&&(sky||page==='island'||nav?.id==='lookout'||level==='deck'||level==='crown')){
    if(sky){
      setFill(0,0,W,H,'#061527c8');
      for(const [i,theta]of [0,1,2,3].entries()){
        const u=theta*PI/2;
        for(let j=-20;j<=20;j++){
           const a=u+j*PI/48,b=orbitPoint(a,5.5),d=orbitPoint(a,j%4?6.624:7.854);
           road([b,d],j%4?'#dbc89948':'#ffeab4bc',0,.89)
        }
      }
    }
    road(loop,sky?'#76532e':'#f9b96a65',5,3.15);
    road(loop,sky?gold:'#ffca81ae',1.427,1.416);
    if(sky){
      const deck=obs.halls.deck;
      land(deck.loop,'#926340','#ffcc92',1.617);
      const connector=[[linkX,-542.862],[linkX,upperEnd]];
      road(connector,'#946849',4.37,3.75);road(connector,gold,.989,1.18);
      road([[glassLift.exit,glassLift.z],[linkX,glassLift.z]],gold,1.446,1.753);
      land(summit.floor,'#b68c73a1',pearl,1.34);
      dot(X(summit.clock[0]),V(summit.clock[1]),max(3,3.43*k),'#342d38',gold,1.3);
      type('80',X(summit.clock[0]),V(summit.clock[1])+1,gold,11,'center','700');
      type('62',X(-189.261),V(-540.45),pearl,11,'center','600');
      for(const pos of [[glassLift.exit,glassLift.z],[summit.entry,summit.z]])dot(...meter(pos),4.64,pearl,ink,1.53)
    }
 }
 // A route booklet can be read with no WebGL. Its plates use these same
 // surveyed lots and paths. A printed map never shows a live train or GPS.
 if((urban||page==='port'||page==='river')&&within(-202,-390,411,393))riverSurvey({land,road,facet,meter,dot,k,c,walk:model.scene.userData.landingWalk,page});
 if(page==='paper'){gardenKey({road});return}
 const walk=state.stroll;
 if(walk){
    setFill(0,0,W,H,'#05132447');
    road(walk.path,'#071622',0,6.81);road(walk.path,walk.hue,0,3.03);
    let d=28;
    for(let i=1;i<walk.path.length;i++){
       const [a,b]=meter(walk.path[i-1]),[x,y]=meter(walk.path[i]),l=hypot(x-a,y-b);
       for(;d<l;d+=78){
          c.save();c.translate(a+(x-a)*d/l,b+(y-b)*d/l);c.rotate(Math.atan2(y-b,x-a));
          line([[-4,-3.1],[.8,0],[-4,3.1]],'#112030',4.78);line([[-4,-3.1],[.8,0],[-4,3.1]],walk.hue,2.4);c.restore()
       }
       d-=l
    }
 }
 const vessel=api.lake.launch,boat=vessel.pose();
 if(page==='lake'){
    gardenKey({road});
    const path=vessel.route().map(asPair);
    if(path.length>1){
       road(path,'#0c1d32',0,5.77);
       c.save();c.setLineDash([6,3]);road(path,'#a0f5dd',0,2.43);c.restore();
       for(const q of path.slice(1))dot(...meter(q),2.64,'#1a3647','#9ff9dc',1)
    }
    if(!vessel.active&&hypot(player.x-boat.x,player.z-boat.z)*k>21){
       c.save();c.translate(X(boat.x),V(boat.z));c.rotate(-boat.a);
       const r=max(.786,min(1.311,k*.291));
       c.scale(r,r);
       line([[0,-10],[5,-4],[5,8],[-5,8],[-5,-4]],'#142b39',2.36,'#9ff9dc',true);
       line([[-3,-1],[3,-1],[2,5],[-2,5]],null,0,'#39575e',true);c.restore()
    }
 }
 if(nav?.step?.path?.length&&(!walk||walk.id===nav.walk?.id&&walk.reverse===nav.walk.reverse&&player.z< -500&&level==='ground')){
    const path=[player,...nav.step.path].map(asPair);
    road(path,'#081727',0,6);road(path,teal,0,2.81);
    for(const q of path.slice(1))dot(...meter(q),2.555,ink,teal,1.423)
 }
 const real=[X(player.x),V(player.z)];
 const [px,py]=real;
 const rectHit=(r,id,pin=false)=>hits.push({r,id,pin});
 const pencil=page==='workshop';
 const onMap=!pencil&&px>=15&&px<=W-15&&py>=15&&py<=H-15;
 if(onMap)busy.push([px-13,py-13,px+13,py+13]);
 busy.push([1,1,61,73],[0,H-40,114,H],[W-71,H-44,W,H],[W-50,1,W,160]);
 const hasSpace=(r)=>r[0]>6&&r[1]>7&&r[2]<W-8&&r[3]<H-9&&!busy.some(t=>inside(r,t));
 const block=(x,y,w,h)=>[x-w/2,y-h/2,x+w/2,y+h/2];

 const primaryStop=id=>state.main.includes(id)||page==='lake'&&(id==='tern'||id==='reedjetty');
 if(page==='lake'||walk||page==='river'){
    if(page==='lake')landmarkKey({c,W,H,meter,s,focus,hover,busy,block,rectHit,dot,line});
    // Reserve the primary pin centres before choosing label positions.
    // This lets the close northern cluster keep its anchor lines clear.
    for(const p of points){
       if(primaryStop(p.id)||p.id===focus||p.id===nav?.id||p.id===hover||k>=.956)
          busy.push(block(X(p.x),V(p.z),19,19))
    }
 }

 // A label always stays anchored to its survey point. Try both sides
 // of a street, then a short leader before suppressing a minor name.
 const labels=[];
 const label=(item,pin,important,active,target,isObjective,airKey)=>{
   const name=airKey?'  '+item.title:item.title;
   const {x,z,id}=item,[u,v]=[X(x),V(z)];
   const col=item.hue||gold;
   const a=active||id===hover||target,colour=target?teal:active?pearl:isObjective?'#ffd485':col;
   const number=page==='river'?points.indexOf(item)+1:0;
   const smallDot=number?(number<=3||k>.931?8.1:5.247):walk?(item.walkNo?9.21:4.2):airKey?7.8:isObjective?5.63:pin!=null?7.553:4.053;
   const open=visible(x,z,1);
   if(!open)return;
   const r=a?max(smallDot,6.4):important?smallDot:max(2.8,smallDot-1.13);
   const drawPin=()=>{
      if(a||target){dot(u,v,r+7,colour+'22');dot(u,v,r+3,null,colour,1.041)}
      dot(u,v,r+1.8,ink);
      if(isObjective&&!airKey){
         line([[u,v-r-1],[u+r+1,v],[u,v+r+1],[u-r-1,v]],'#191b28',1.1,colour);
         dot(u,v,2.12,ink)
      }else if(number||walk&&item.walkNo){
          dot(u,v,r,colour,ink,1.4);
          type(String(number||item.walkNo),u,v+.273,ink,number>3&&k<.931?8.43:11.617,'center','700')
       }else dot(u,v,r,airKey||pin!=null?colour:ink,colour,1.887);
      if(!number&&!walk&&(pin!=null||airKey))type(airKey||String((pin+1)%10),u,v+.674,ink,10.8,'center','700')
   };
   const gap=pencil?Infinity:hypot(u-px,v-py);
   if(walk||gap>13||!onMap)drawPin();
   if(!important&&k<.898)return;
   const fz=(a?13.625:12.284)*s,weight=a?'600':'500';font(fz,weight);
   const w=ceil(c.measureText(name).width)+14,h=ceil(fz)+9;
   const ds=max(page==='lake'?10.4:0,r+5.1)+(gap<18?15:0);
   const A=(n,m)=>[n*(w/2+ds),m*(h/2+ds)];
   const left=u>W*.6?-1:1;
   const alternatives=[A(left,0),A(-left,0),A(0,-1),A(0,1),A(left,-1),A(-left,1),A(-left,-1),A(left,1)];
   if(a||important)for(let i=0;i<8;i++){
      const [x,z]=alternatives[i];alternatives.push([x*1.21,z*1.87])
   }
   if((page==='lake'||walk||page==='river')&&important){
      for(const factor of [2.54,3.6])for(const [x,y]of alternatives.slice(0,8))alternatives.push([x*1.31,y*factor])
   }
   let where;
   for(const [x,y]of alternatives){
      const pos=block(u+x,v+y,w+3,h+3);
      if(hasSpace(pos)){where=[u+x,v+y,pos];break}
   }
   if(!where){
      if(important&&(walk||gap>11))rectHit(block(u,v,17,17),id,true);
      return
   }
   const [l,t,cover]=where;
   busy.push(cover);rectHit(cover,id);
   if(walk||gap>11)rectHit(block(u,v,19,19),id,true);
   const A1=[min(l+w/2,max(l-w/2,u)),min(t+h/2,max(t-h/2,v))];
   line([[u,v],A1],colour+'b3',1.029);
   setFill(l-w/2,t-h/2,w,h,a?colour:'#0a1725eb');
   if(!a){setFill(l-w/2,t-h/2,1.836,h,colour)}
   type(name,l,t+.056,a?ink:important?pearl:'#c4dce4',fz,'center',weight);
   labels.push({id,name,cover})
 };
 // Give the focused place, story and active walking route first refusal.
 const sorted=points.map((p,i)=>{
    const hot=p.id===focus,at=p.id===nav?.id,primary=primaryStop(p.id);
    const sign=!walk&&(note.tracking&&!note.signed&&note.next.includes(p.id))||(page==='story'&&primary&&p.id!=='bowl');
    return {p,i,hot,at,sign,primary,score:hot?0:at?1:sign?2:p.id===hover?3:p.walkNo?3.5:primary?4:5}
 }).sort((a,b)=>a.score-b.score||a.i-b.i);
 for(const {p,hot,at,sign,primary}of sorted){
    const pad=gatePad(p.id),airKey=air&&pad!=null?padKeys[pad]:null;
    const main=primary||hot||at||sign||p.id===hover;
    if(!main&&page==='river'&&k<2.4)continue;
    if(!main&&((k<.956)||(air&&p.dock==null)||(p.level!=='ground'&&!sky&&k<2.53)))continue;
    if(!main&&k<1.623&&(p.label||'').endsWith('AIR'))continue;
    label(p,p.pin,main,hot,at,sign,airKey)
 }
 // Parcel numbers are passive enamel marks, never extra destinations.
 // Leave every route, player dot, interactive pin and its text untouched.
 if(northLand&&!walk&&!sky&&!air&&k>=1.836&&page!=='story'){
    for(const {id,back,center} of bankPlates(api.lots).homes){
       for(const point of [back,center,[center[0],center[1]+7.086],[center[0],center[1]-7.086]]){
          const [x,z]=point,u=X(x),v=V(z);
          const w=13.527*s,h=9.349*s,pad=block(u,v,w*2+4,h*2+4);
          if(!hasSpace(pad))continue;
          busy.push(pad);
          setFill(u-w,v-h,w*2,h*2,'#101c29e9');
          type(String(id),u,v,id%10===2?'#ffe2c4':id===56?'#ffca89':'#aff3d2',11.691*s,'center','700',true);
          break
       }
    }
 }
 for(const [x,z,title,en,col]of hoods){
    if(sky||walk||!visible(x,z)||k>4.1||page==='story'||page==='flight')continue;
    const u=X(x),v=V(z);
    const accent=title==='星见湖';
    const sz=max(12,min(19,(accent?15:14)*k**.18))*s;
    const b=block(u,v,Math.max(sz*title.length,65)+4,31);
    if(!hasSpace(b))continue;
    busy.push(b);
    type(title,u,v-5,col,sz,'center','600',true);
    type(en,u,v+10,col,8.79*s,'center','500',true)
 }
 if(!sky&&visible(-51,-212)&&k>.316&&hasSpace(block(X(-51),V(-212),102,25)))type('内   海     /     INLET',X(-51),V(-212),'#9cc4cdad',12.67*s,'center','500',true);

 if(!pencil&&!onMap){
    const a=min((W*.5-20)/max(.01,abs(px-W*.5)),(H*.5-19)/max(.01,abs(py-H*.5)));
    const u=W*.5+a*(px-W*.5),v=H*.5+a*(py-H*.5);
    if(v>69||u>56){
       dot(u,v,10.31,ink,pearl,1.063);
       c.save();c.translate(u,v);c.rotate(Math.atan2(px-W*.5,H*.5-py));
       line([[0,-7],[4,3],[0,1],[-4,3]],null,0,pearl);c.restore();
       rectHit(block(u,v,24,24),'locate')
    }
 }else if(onMap){
    c.save();c.translate(px,py);c.rotate(vessel.active?-boat.a:-player.a);
    const haze=c.createRadialGradient(0,0,3,0,0,37);
    haze.addColorStop(0,'#bbeeef61');haze.addColorStop(1,'#a7ecfc00');
    line([[0,0],[-23,-37],[23,-37]],null,0,haze);
    // Keep the number and its hit area at a walk stop. Surround it
    // with the player's bearing, like the bezel of a compass.
    if(walk&&points.some(q=>hypot(X(q.x)-px,V(q.z)-py)<21)){
       dot(0,0,15.2,null,ink,3.3);dot(0,0,15.2,null,pearl,1.44);
       line([[0,-23],[5.42,-14],[0,-15.4],[-5.42,-14]],ink,1.111,pearl,true)
    }else{
       dot(0,0,12.1,'#0b1c2798',pearl+'88',.938);
       line([[0,-12],[7.4,8],[0,4],[-7.4,8]],ink,1.794,pearl)
    }
    c.restore()
 }
 // Cartographic furniture sits in predictable corners on every sheet.
 const shadeV=c.createLinearGradient(0,H-46,0,H);
 shadeV.addColorStop(0,'#0d152000');shadeV.addColorStop(1,'#07101c99');
 setFill(0,H-46,W,46,shadeV);
 const a=[500,250,100,50,25,10,5,2].find(d=>d*k<72)||1,w=k*a;
 type(a+' m',17,H-27,'#dce2da',11,'left','500',true);
 line([[17,H-18],[17,H-14],[17+w,H-14],[17+w,H-18]],'#c3d2d5',1.343);
 line([[17+w*.5,H-17],[17+w*.5,H-14]],'#c3d2d5',1.12);
 type('N',27,17,pearl,11.65,'center','700',true);
 line([[27,28],[34,48],[27,42],[20,48]],'#d7b47a',1.189,'#172c3d');line([[27,28],[27,42],[20,48]],null,0,'#e3ca99');
 if(W>=480&&page!=='flight'){
    type(page==='river'?'AURORA   /   RIVER WALK':walk?'WALK　·　'+walk.en:sky?'62   /   80     ·     MERIDIAN':page==='lake'?'533 m    ·    STARMERE':northLand?'12    NORTH LINE':'SOUTH QUAY',W-16,H-17,sky?gold:dim,10,'right','600',true)
 }
 return {hits,labels,onMap,k,px,py}
}
const either=[-1,1];
