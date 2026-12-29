// FLICK, 76. The old cinema film bends around the fish window and
// brings you to the red shed on the station side of the building.
import {Press,brass,copper,ink,lit,light,metal,grate,either} from './north-engine.js';
import {datum as y} from './north-plan.js';
import {sign} from './north-type.js';
import {highlight,leaderPlan,leaderDepth as D} from './last-show-plan.js';
const {PI,hypot,min,max,cos,sin}=Math;
const shadow=0x241a30,ox=0x7c3040,paint=0xa14c3c,tobacco=0x442636,rose=0xff7353,
   apricot=0xff9a6d,cream=0xffdeb0;
function perforate(kit,plan){
 const slots=new Press(),samples=[];
 const W=plan.length;
 for(const {x,z,offset,L,cells,yaw,across}of plan.segments){
    slots.place(x,y,z,yaw,()=>{
        const step=L/(4*cells);
        for(let j=0;j<cells*4;j++){
           const s=step*(j+.5),w=step*.216;
           const low=slots.attr.length;
           for(const [h,c]of [[3.779,apricot],[4.35,cream]]){
              slots.panel(-s,h,.119,w*2,.071,1,lit(c),light)
           }
           const lamp=(u,d)=>[-across(u,d),3.575,-d];
           slots.q(lamp(s+w,.364),lamp(s-w,.364),lamp(s-w,.187),lamp(s+w,.187),lit(cream),light);
           samples.push({s:s+offset,low,high:slots.attr.length})
        }
    })
 }
 const mesh=kit.add(slots,'Flick · perforations',99,false,{moving:true});
 const colors=mesh.geometry.getAttribute('tintSlot');
 const base=colors.array.slice(),data=colors.array;
 let last=Infinity;
 kit.changes.push(t=>{
    if(!mesh.visible||t===last)return;
    last=t;
    for(const f of samples){
       const v=.635+1.128*highlight(t,f.s,W);
       if(v===f.prev)continue;
       f.prev=v;
       for(let k=f.low;k<f.high;k+=4){
           data[k]=base[k]*v;data[k+1]=base[k+1]*v;data[k+2]=base[k+2]*v
       }
    }
    colors.needsUpdate=true
 })
}
// A sequence of folded fish from the old station cartoon. The tail
// lifts, flattens and folds, a frame at a time as you walk around.
function cel(q,x,k,w){
 const phase=PI*k/3;
 const z=.146,up=.085*sin(phase);
 const p=(u,v)=>[x+u*w,4.074+v,z];
 const tip=p(-.329,0),top=p(-.084,.127),tail=p(.132,up*.493),fin=p(-.04,-.13);
 q.tri(tip,top,tail,lit(cream,.958),light);
 q.tri(tip,fin,tail,lit(rose,.843),light);
 q.tri(p(.102,up*.41),p(.298,.093+up),p(.239,-.096+up),lit(apricot,.886),light);
 q.tri(p(-.026,.04),p(.066,.017),p(.161,.131*cos(phase)),brass,metal);
 q.disk(x-.18*w,4.101,z+.013,.023,.023,ink,metal,8)
}
function reel(h,q,x,z){
 const width=1.833,H=5.671;
 function build(f,detail){
   f.place(x,y+H,z,-PI/2,()=>{
     if(!detail){
        f.box(-.03,0,0,width,1.271,.243,ox);
        f.box(.371,-.97,0,.447,.437,.264,ox);
        f.box(.371,-1.115,0,.756,.121,.337,brass);
        f.disk(.414,0,0,.849,.314,shadow,metal,36);
        f.band(.414,0,0,.793,.856,.336,brass,metal,36);
        f.box(-.949,-.12,0,.202,1.92,.397,tobacco,grate);
        f.box(-.975,-.513,0,.226,.403,.569,copper);
        f.box(-.151,-.659,0,1.775,.068,.326,brass);
        f.trim([-.882,1.108,0],[.406,.639,0],.103,brass);
        f.trim([-.936,1.046,0],[.418,.592,0],.146,ox);
        for(const k of either){
           f.band(.414,0,.175*k,.661,.717,.03,lit(rose,1.52),light,32);
           f.band(.414,0,.164*k,.547,.595,.046,brass,metal,32);
           f.disk(.414,0,.179*k,.521,.035,lit(apricot,.924),light,32);
           for(let j=0;j<5;j++){
             const a=2*PI*j/5+.196;
             f.disk(.414+.311*cos(a),.311*sin(a),.201*k,.118,.022,shadow,metal,12)
           }
           f.band(.414,0,.199*k,.058,.124,.029,shadow,metal,16);
           f.disk(.414,0,.227*k,.051,.058,lit(cream,1.62),light,10);
           f.trim([.469,-.67,.193*k],[.937,-.67,.193*k],.065,lit(rose,1.143),light);
           f.trim([.933,-.67,.193*k],[1.153,-.786,.193*k],.064,lit(rose,1.218),light)
        }
     }else{
        for(let i=0;i<24;i++){
           const a=2*PI*i/24;
           for(let k of either)f.disk(.414+.759*cos(a),.759*sin(a),.173*k,.016,.021,brass,metal,6)
        }
        for(const k of either)for(let i=0;i<3;i++)f.lamp(-.582,.265*(i-1),.169*k,.257,.054,.062,cream,.967)
     }
   })
 }
 build(h,false);build(q,true)
}
export function movieReturn(kit,b,h,q){
 const plan=leaderPlan(kit.api.lots);
 const {centre:C,line,start}=plan;
 const band=(u,v,floor,high,face,top=face,under=face)=>{
    const a=line(u),b=line(v);
    for(let j=0;j<3;j++){
       h.podium([a[j],a[j+1],b[j+1],b[j]],y+floor,high,face,top,metal,under)
    }
 };
 // A stepped, uninterrupted cornice and a red metal soffit.
 band(-.036,D,3.637,.243,ox,shadow,tobacco);
 band(D-.501,D-.044,3.582,.072,paint);
 band(D-.121,D+.083,3.716,.699,shadow,ox);
 band(D-.182,D+.113,3.651,.082,brass);
 band(D-.227,D+.126,4.407,.092,copper);
 band(D-.258,D+.056,4.481,.054,ox);
 let no=0;
 for(const [i,{x,z,L,cells,yaw}] of plan.segments.entries()){
    const end=line(D+.087);
    h.strip(end[i],end[i+1],y+3.645,.032,.062,lit(rose,1.337),light);
    h.strip(end[i],end[i+1],y+4.44,.033,.093,lit(apricot,.987),light);
    const edge=line(D-.964);
    h.strip(edge[i],edge[i+1],y+3.618,.059,.104,lit(cream,.938),light);
    const step=L/cells;
    q.place(x,y,z,yaw,()=>{
       for(let j=0;j<cells;j++){
          const u=-(j+.5)*step;
          const reveal=i!==0||Math.abs(x+u-C)>2.271;
          q.box(u,3.839,.109,step-.101,.024,.035,copper);
          q.box(u,4.287,.109,step-.092,.023,.03,copper);
          if(reveal){
             q.box(u,4.062,.098,step-.109,.392,.038,ox,grate);
             cel(q,u,no,step)
          }
          no++;
          q.box(u-step*.499,4.065,.113,.027,.437,.037,copper);
          const reach=(j===0||j===cells-1)?.985:D-.147;
          q.box(u,3.599,-reach/2-.116,.075,.081,reach,paint);
          if(j%2===0)q.lamp(u+.031,3.55,-.719,.153,.057,.355,apricot,.716)
       }
    });
    const [a0,b0]=line(.327)[i],[a1,b1]=line(.327)[i+1];
    const low=line(.143);
    h.strip(low[i],low[i+1],y+.296,.239,.205,ox);
    h.strip(low[i],low[i+1],y+.353,.036,.223,lit(rose,.948),light);
    const sx=a1-a0,sz=b1-b0;
    const stops=max(1,Math.round(hypot(sx,sz)/3.931));
    for(let j=0;j<stops;j++){
       const u=(j+.5)/stops,X=a0+sx*u,Z=b0+sz*u;
       const dx=sin(yaw),dz=cos(yaw);
       h.trim([X,y+4.984,Z],[X+dx*1.691,y+4.393,Z+dz*1.691],.089,copper);
       q.box(X,y+4.847,Z,.217,.34,.216,brass);
       q.trim([X,y+3.381,Z],[X+.687*dx,y+3.682,Z+.687*dz],.102,copper);
       kit.pool(X+dx*1.258,Z+dz*1.258,rose,3.824,3.348,.341)
    }
 }
 // The original shop sign, mounted in the strip in front of the projector.
 for(const s of either)h.box(C+s*1.414,y+4.135,b.b+D+.097,.116,.865,.38,brass);
 sign(q,'flick',C,y+4.161,b.b+D+.389,3.998,0,1.566,shadow,brass);
 reel(h,q,start-.146,b.b+1.097);
 perforate(kit,plan)
}
