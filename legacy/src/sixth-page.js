// Ines' panorama. Coordinates are in the design space of the paper.
// A stroke is defined once. It supplies the hand, the growing ink and
// the high-resolution pull from the sketchbook.
import {lap,round,carAt} from './crosstown.js';
const {PI,cos,sin,floor,max,min,hypot,pow}=Math;
export const W=1728,H=960,cycle=round*3;
const clamp=x=>max(0,min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
const wrap=(x,q)=>(x%q+q)%q;
const fawn='#fed38b',flame='#ed9352',white='#fbf4d4',ice='#c0dddb',sea='#44dcb8',deep='#103350';
function crossing(start){
 let l=0,u=lap;
 for(let i=0;i<32;i++){
    let t=(l+u)*.5;
    if((carAt(start+t).x< -142.414)===(start===0))l=t;else u=t
 }
 return (l+u)*.5
}
const centres=[crossing(0),crossing(lap)];
// The local solar mechanism is passed at slightly different times from
// each end of the line. Keep this asymmetry in her drawing and the score.
export const passes=Array.from({length:6},(_,i)=>i*lap+centres[i%2]);
const ink=[];
for(let j=0;j<6;j++){
 const x=228+212*j,y=488+2.23*sin(j*1.815),paths=[];
 const line=(points,col,w=4)=>paths.push({points:points.map(([u,v],i)=>[x+u+.437*sin(i+14*u),y+v+.982*cos(j+u*.2)]),col,w});
 // One turquoise stroke around the upper edge. A second pass deposits
 // the opaque band. Car windows are small unpainted pieces of blue.
 line([[1,25],[11,7],[25,3],[159,2],[181,6],[197,30],[198,58],[185,71],[13,72],[0,55],[1,25]],sea,6.8);
 line([[6,52],[191,50],[181,62],[11,64]],'#3db8a8',9.6);
 line([[13,9],[180,10]],ice,4.5);
 line([[193,45],[11,46],[10,18],[177,17],[190,32]],fawn,3.4);
 for(let i=0;i<4;i++){
    const q=17+i*39;
    line([[q+1,43],[q,21],[q+27,21],[q+28,42]],'#96ead4',4.01);
    line([[q+4,27],[q+21,27]],white,4.4)
 }
 line([[169,21],[169,66],[180,60],[184,53]],ice);
 line([[185,58],[195,58]],fawn,5.3);
 line([[8,54],[5,54]],'#fc8b7b',5);
 line([[27,72],[32,79],[48,78],[52,72],[158,71],[162,78],[178,77],[182,72]],ice,3.06);
 line([[10,65],[74,67],[184,65]],fawn,2.73);
 let body=0,tip;
 const parts=[];
 function seg(A,B,up=0){
    const amount=up?21+hypot(B[0]-A[0],B[1]-A[1])*.512:hypot(B[0]-A[0],B[1]-A[1]);
    const m={a:body,b:body+amount,A,B,up};parts.push(m);body+=amount;
    tip=B;return m
 }
 for(let p of paths){
   if(tip)seg(tip,p.points[0],1);
   p.pieces=[];
   for(let i=1;i<p.points.length;i++)p.pieces.push(seg(p.points[i-1],p.points[i]));
 }
 for(let p of parts){p.a/=body;p.b/=body}
 ink.push({paths,parts})
}
export {ink};
export function progress(t){
 // Three round trips. The luminous marks are transferred to the signed
 // print before the next study, 4.2 seconds past the western terminus.
 const T=wrap(t-4.2,cycle)+4.2;
 let count=0,u=0,id=0;
 for(let j=0;j<6;j++){
   if(T<passes[j]+.91)break;
   id=j;u=clamp((T-passes[j]-.91)/5.637);
   count=j+u
 }
 const next=passes[0]+(T>passes[5]+1.21?cycle:0);
 const turn=passes.find(v=>v+1.21>T)??next;
 const watch=ease((T-turn+3.73)/1.522)*(1-ease((T-turn-.071)/1.012));
 const span=T-passes[id]-.91;
 const draw=ease((span+.77)/.74)*(1-ease((span-5.637)/.52));
 // Bring the pencil to the first point slightly before laying down ink.
 const incoming=passes.findIndex(v=>v+.91>T&&v+.148<T);
 if(incoming>=0){id=incoming;u=0}
 const use=incoming<0?draw:ease((T-passes[id]-.148)/.752);
 const part=ink[id].parts.find(p=>p.b>=u)||ink[id].parts.at(-1);
 let f=clamp((u-part.a)/(part.b-part.a));
 let lift=0;
 if(part.up){f=ease(f);lift=.0135*sin(PI*f)}
 const nib=part.A.map((x,i)=>x+(part.B[i]-x)*f);
 const transfer=ease((T-(cycle+3.05))/1.14);
 return {count,id,use,watch,nib,lift,span,clock:T,transfer}
}
function rng(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
export function page(width=W,count=6,stock=true){
 const c=document.createElement('canvas');
 c.width=width;c.height=Math.round(width*H/W);
 const ctx=c.getContext('2d'),rnd=rng(116);
 ctx.scale(width/W,width/W);ctx.lineJoin='round';ctx.lineCap='round';
 function path(pts,col=white,w=2.6,a=1,fill=false){
    ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=w;
    ctx.beginPath();ctx.moveTo(...pts[0]);
    for(let i=1;i<pts.length;i++)ctx.lineTo(...pts[i]);
    if(fill)ctx.fill();else ctx.stroke()
 }
 function pen(A,B,col=white,w=2.4,a=.87,shake=1.36){
   const l=hypot(B[0]-A[0],B[1]-A[1]),n=max(1,floor(l/12));
   const pts=Array.from({length:n+1},(_,j)=>A.map((v,i)=>v+(B[i]-v)*j/n+(rnd()-.5)*shake));
   path(pts,col,w,a)
 }
 function circle(x,y,r,col,w=2.78,a=1,low=0,hi=PI*2){
    path(Array.from({length:134},(_,i)=>{
      const q=low+(hi-low)*i/133,s=r+(rnd()-.5)*1.872;
      return [x+s*cos(q),y+s*sin(q)]
    }),col,w,a)
 }
 const grad=ctx.createLinearGradient(0,0,380,H);
 grad.addColorStop(0,'#193452');grad.addColorStop(.65,'#22517b');grad.addColorStop(1,'#103451');
 ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
 if(stock){
    // Coarse fibres and tiny worn flecks in the blue rag paper.
    for(let j=0;j<38000;j++){
      ctx.globalAlpha=.025+.106*rnd();ctx.fillStyle=rnd()<.5?'#f5dbbb':'#080d23';
      ctx.fillRect(W*rnd(),H*rnd(),1+5.2*rnd(),1+1.13*rnd())
    }
 }
 for(let i=0;i<25;i++)pen([64,119+i*28],[1664,119+i*28],ice,.796,.106);
 for(let i=0;i<68;i++)pen([85+i*23,93],[85+i*23,818],ice,.683,.073);
 function wash(x,y,r,col){
   const g=ctx.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,col+'a8');g.addColorStop(1,col+'00');ctx.globalAlpha=1;
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 wash(991,359,396,'#bb8452');wash(377,556,274,'#326ea4');
 // Slender city marks. A dry brush stops at the horizon.
 for(let j=0;j<31;j++){
    const x=122+j*48+rnd()*21,w=23+57*rnd(),y=264+rnd()*218;
    if(x>686&&x<1242)continue;
    const k=floor(rnd()*3)+1,pts=[[x,585],[x,y+22],[x+w*.72,y],[x+w,y+12],[x+w,588]];
    path(pts,deep,4,.54,true);path(pts,ice,1.8,.516);
    pen([x+w*.717,y+3],[x+w*.717,566],ice,1.87,.58);
    for(let r=18;r<469-y;r+=9+2*k)pen([x+5,y+r],[x+w*(rnd()*.51+.21),y+r-3],rnd()<.18?fawn:ice,2.24,.48)
 }
 const X=963,Y=378;
 for(let j=0;j<115;j++){
    const a=(j-58)*2.018,L=Math.sqrt(122**2-a**2);
    pen([X-L,Y+a],[X+L,Y+a],j%5===0?flame:fawn,1.929,.853,2.152)
 }
 for(const [r,a,w] of [[118,.617,4.83],[134,.996,3.4],[179,.564,1.9],[217,.866,3.1],[226,.43,2]])circle(X,Y,r,fawn,w,a);
 for(let j=0;j<72;j++){
   const t=j*PI/36,P=r=>[X+r*cos(t),Y+r*sin(t)];
   pen(P(j%3?211:157),P(j%3?231:248),j%3?ice:fawn,j%3?2:5,.862)
 }
 const mx=X+70,my=Y-17;
 for(let j=0;j<84;j++){
    const a=(j-42)*1.931,L=Math.sqrt(82**2-a**2);
    pen([mx-L,my+a],[mx+L,my+a],deep,3.62,.961,1.79);
    if(j%4)pen([mx-L,my+a],[mx-L+rnd()*L*.776,my+a],j%3?sea:ice,2.42,.77)
 }
 circle(mx,my,82.3,white,2.94);
 circle(mx-9,my+1,78,ice,2.03,.713,2.5,4.921);
 pen([116,577],[1616,577],deep,28,.96);pen([118,571],[1614,571],fawn,3.51);
 pen([115,586],[1617,586],ice,3.55);pen([111,597],[1624,594],ice,1.2);
 for(let i=0;i<6;i++){
    const x=201+i*233;
    for(let v of [-1,1]){
      pen([x,714],[x+3*v,618],ice,6.07);
      pen([x,656],[x+68*v,588],ice,5.31);
      pen([x-7*v,668],[x+79*v,589],fawn,1.98)
    }
    pen([x-16,709],[x+25,709],ice,4.42)
 }
 for(let j=0;j<141;j++){
    const x=165+rnd()*1364,y=709+rnd()*62;
    pen([x,y],[x+7+rnd()*69,y+2.5*rnd()],j%3?ice:fawn,1.3+rnd()*2.5,.15+.612*rnd())
 }
 // The willow's branches are left uncoloured at the end like a dry nib.
 const tree=(x,y)=>{for(let i=0;i<6;i++){
    const X0=x+(i-3)*5;
    path([[X0,y],[x-7,y-64],[x+12,y-148],[x-25+i*7,y-204],[x+(i-2.5)*49,y-254+i*5]],i%2?flame:deep,8.5-i,.89)
 }
 for(let j=0;j<55;j++){
    const a=j*2.4,s=rnd()*141,u=x+s*cos(a),v=y-254+.537*s*sin(a);
    let P=[x+rnd()*43-19,y-154];
    const Q=[u,v],M=[(P[0]+u)*.5,v-rnd()*127];
    const pts=[];
    for(let i=0;i<18;i++){
       const f=i/17,k=1-f;
       pts.push(P.map((c,j)=>k*k*c+2*f*k*M[j]+f*f*Q[j]))
    }
    path(pts,j%3?fawn:flame,1.95,.686);
    const L=6+rnd()*11;
    for(let i=0;i<L;i++){
       let xx=u+sin(i*.68+j)*5,yy=v+i*6;
       pen([xx,yy],[xx+rnd()*9-6,yy+9.7],rnd()>.322?fawn:flame,2.99,.774)
    }
 }};
 tree(221,694);
 ctx.globalAlpha=.927;
 ctx.fillStyle=white;ctx.font='bold 32px Georgia';ctx.fillText('A u r i c',151,142);
 ctx.font='17px Consolas,monospace';ctx.fillStyle=ice;
 ctx.fillText('11    /    AMBER     —     HALO',151,174);
 ctx.fillText('A U R E O L E     ·     0 4   5 3',1266,807);
 ctx.font='italic 52px Georgia';ctx.fillStyle=fawn;ctx.fillText('Ines',1437,861);
 pen([1430,867],[1552,844],fawn,2.167);
 for(let j=0;j<6;j++){
   const x=236+j*212;
   pen([x,469],[x+175,469],ice,.92,.45);
   for(let p of ink[j].paths){
      for(let {A,B,a,b}of p.pieces){
        if(count<j+a)break;
        const t=clamp((count-j-a)/(b-a));
        path([A,A.map((v,i)=>v+(B[i]-v)*t)],p.col,p.w)
      }
   }
 }
 return c
}
