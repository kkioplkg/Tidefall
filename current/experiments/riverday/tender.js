// Shared by Sunnybank, the garden houses and the morning market.
// Smallest things are batched per garden; never create a mesh per fruit.
import {Draw,frame,wood,plant,cloth,porcelain,bronze,rng} from './mesh.js';
import {ink,paper} from './streetkit.js';
const {PI,cos,sin}=Math;
export const leaves=[0x638347,0x5f7932,0x8a9b44,0x405f38,0x59743b];
export const pear=0xc3b251,peach=0xd47139,tomato=0xbe3823,berry=0xad2230;
export const frameGreen=0x345950,linen=0xeee6ca;

// A folded leaf. The midrib catches the low light from either direction.
export function leaf(q,x,y,z,a,l,w,rise,c,g=q.tiny){
 const u=cos(a),v=sin(a);
 const tip=q.pt(x+u*l,y+rise,z+v*l),base=q.pt(x,y,z);
 let M=base,L=base,R=base;
 // A bent midrib and two asymmetric blade halves. Tiny leaves and the
 // silhouettes on distant hedges stay at four triangles.
 for(let t of l<.105||g!==q.tiny?[.464]:[.248,.478,.742]){
    const h=Math.sin(t*PI),b=l*t,H=y+rise*t+l*.221*h;
    const point=(s,r)=>q.pt(x+u*b-v*s,H-r*h*l,z+v*b+u*s);
    const A=point(0,0),B=point(-w*h,.123),C=point(w*h*.897,.09);
    if(M===base){
       g.polygon([M,A,B],c,plant);g.polygon([M,C,A],c,plant)
    }else{
       g.polygon([L,M,A,B],c,plant);g.polygon([M,R,C,A],c,plant)
    }
    M=A;L=B;R=C
 }
 g.polygon([L,M,tip],c,plant);g.polygon([M,R,tip],c,plant)
}
export function rosette(q,x,y,z,r,a=0,n=7,g=q.tiny){
 for(let j=0;j<n;j++){
    const k=.56+.41*sin((j+1)*2.39)**2;
    leaf(q,x,y,z,a+2.4*j,r*k,r*.171,r*(1.17-k),leaves[j%5],g)
 }
}
// The silhouette is cut from a single piece of tin, like the stamp on
// the crates. A longer stem and an off-centre leaf make it asymmetric.
export function pearMark(q,x,y,z,s=.18,c=pear,g=q.detail){
 const outline=[[0,.58],[.186,.531],[.221,.27],[.416,0],[.393,-.302],[.211,-.467],[-.047,-.488],[-.285,-.44],[-.431,-.26],[-.421,.001],[-.295,.238],[-.186,.337],[-.153,.488]];
 const shape=a=>g.polygon(a.map(([i,j])=>q.pt(x+s*i,y+s*j,z)),c,cloth);
 for(let k=0;k<outline.length;k++)shape([[0,0],outline[k],outline[(k+1)%outline.length]]);
 shape([[.02,.51],[.115,.817],[.152,.83],[.087,.511]]);
 shape([[.09,.65],[-.23,.806],[-.467,.748],[-.289,.611]])
}
export function fruit(q,x,y,z,r,c=tomato,n=7,g=q.tiny,twig=false){
 const isPear=c===pear,short=c===berry;
 const rings=short?[[.19,-1.18],[.788,-.39],[1,.388],[.713,.756],[.24,.848]]:
    isPear?[[.399,-.91],[.941,-.519],[1,.138],[.648,.757],[.384,1.192],[.216,1.305]]:
    [[.278,-.803],[.836,-.567],[1,.083],[.839,.536],[.469,.766],[.173,.683]];
 const twist=.188*sin(x*391+z*23),lean=isPear?.176:0;
 const ray=(i,R,h)=>[R*cos(twist+i*PI*2/n)+h*lean,h,R*sin(twist+i*PI*2/n)];
 const world=([u,v,w])=>q.pt(x+r*u,y+r*v,z+r*w);
 let low,prev;
 for(let [R,h] of rings){
    let ring=Array.from({length:n},(_,i)=>ray(i,R,h));
    if(!prev){low=ring;prev=ring;continue}
    for(let i=0;i<n;i++){
       const j=(i+1)%n,pts=[prev[i],ring[i],ring[j],prev[j]];
       const base=g.n.length;
       g.polygon(pts.map(world),c,porcelain);
       for(let [k,[u,v,w]]of pts.entries()){
          u-=v*lean;
          const L=Math.hypot(u,v,w),i=base+k*3;
          // World-space radial normals keep the fruit round at arm's length.
          g.n[i]=(u*q.F.u+w*q.F.w)/L;g.n[i+1]=v/L;g.n[i+2]=(w*q.F.u-u*q.F.w)/L
       }
    }
    prev=ring
 }
 g.polygon(prev.map(world).reverse(),c,porcelain);
 if(twig)g.polygon(low.map(world),c,porcelain);
 if(twig){
    const h=y+(isPear?1.27:.756)*r,X=x+r*lean;
    q.line([X,h,z],[X+r*.2,h+r*.46,z+r*.14],r*.086,0x536035,wood,4,r*.052,g);
    if(isPear)leaf(q,X,h+.163*r,z,r*53,1.378*r,.423*r,.22*r,0x6d8a43,g);
    else for(let i=0;i<4;i++)leaf(q,X,h,z,i*1.57+twist,.697*r,.148*r,-r*.07,0x57732f,g)
 }
}
export function crate(q,label='',crop=0,s=1){
 const w=.628*s,h=.259*s,d=.43*s,oak=0xaf7a48;
 q.trim(0,.017,0,w,.034,d,0x84532d,wood);
 for(let i of [-1,1]){
    for(let j=0;j<3;j++)q.trim(i*(w*.5-.013),(j+.57)*h/3,0,.026,.26*h,d-.034,oak,wood);
    for(let k of [-1,1])q.trim(i*(w*.5-.044),h*.492,k*(d*.5-.041),.054,h,.054,0xd49a62,wood);
    for(let j=0;j<2;j++)q.trim(0,(j+.56)*h/2,i*(d-.023)*.5,w,.423*h,.023,j?0xbc8855:0xb37b47,wood);
    if(!label)continue;
    const a=q.sub(0,i*(d*.5+.002),i<0?PI:0);
    a.bit(0,h*.512,0,w*.747,h*.594,.006,paper,cloth);
    pearMark(a,-w*.293,h*.49,.004,.076*s,frameGreen,q.tiny);
    a.type(w*.06,h*.389,.006,label,.068*s,w*.481,{color:ink,g:q.tiny,font:'narrow'})
 }
 if(crop){
    const R=rng(crop&65535);
    q.bit(0,h-.055,0,w-.089,.064,d-.069,0x684f2e,wood);
    for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
       fruit(q,(i+.13*(R()-.5))*.098*s,h+.042*(R()-.6),(j+.08*R())*.104*s,s*(.041+R()*.012),crop,6,q.tiny,R()>.695)
    }
 }
}

// A child's pencil sketch pinned underneath the carton. The same little
// pear with a circular porthole now sails under a ringed planet.
export function drawing(p,G,Y){
 const g=new Draw('BRIO · the smallest starship');
 const F=frame(...G.at(-1.462,1.129),G.a);
 const pt=(x,y,z=.058)=>F.p(x,Y+.659+y,z);
 F.box(g,0,Y+.659,.021,.598,.453,.043,0x804527,wood);
 F.box(g,0,Y+.659,.045,.564,.409,.019,0xffe8ae,cloth);
 const blue=0x28475b,red=0xaa4324;
 const line=(A,B,c=blue,r=.003)=>g.pin(pt(...A),pt(...B),r,c,cloth,4);
 const path=(a,c,r)=>{for(let j=1;j<a.length;j++)line(a[j-1],a[j],c,r)};
 const loop=(x,y,w,h,c=blue,z=.065,tilt=0)=>path(Array.from({length:25},(_,i)=>{
    const a=PI*i/12,t=w*cos(a);
    return [x+t,y+sin(a)*h+t*tilt,z]
 }),c);
 const mark={pt:(x,y,z)=>pt(x,y,.061+z)};
 pearMark(mark,-.061,-.019,0,.199,0xc99832,g);
 loop(-.062,-.024,.031,.031,blue,.069);
 loop(-.062,-.024,.021,.021,blue,.069);
 path([[-.109,-.102,.067],[-.154,-.142,.067],[-.141,-.049,.067],[-.119,-.033,.067]],red,.004);
 path([[-.013,-.104,.067],[.034,-.137,.067],[.011,-.038,.067]],red,.004);
 for(let x of [-.083,-.064,-.045])line([x,-.126],[x-.017,-.169],red);
 loop(.142,.101,.062,.061);loop(.142,.101,.111,.027,red,.063,.237);
 for(let [x,y]of [[-.223,-.051],[-.193,.139],[.086,-.066],[.229,-.101],[.003,.126]]){
    line([x-.018,y],[x+.018,y]);line([x,y-.022],[x,y+.019])
 }
 g.pin(pt(.001,.186,.057),pt(0,.186,.083),.017,red,bronze,8);
 const o=p.add(g,{role:'brio-postcard',layer:false,cut:48,cast:false});
 let time=0,due=Infinity,seen=false;
 o.visible=false;
 p.ticks.push(q=>{
    // The title screen paints the harbour at dusk without changing the
    // resident's clock. Looking at its backdrop must not finish the drawing.
    time=p.exploring&&p.clock?p.clock.t:q.t;
    if(time>=due)seen=true;
    o.visible=o.visible&&seen
 });
 return {
    o,leave(){due=time+15},get ready(){return seen},
    // The drawing stays up if the player turns the town clock back.
    // A second visit must not restart the original fifteen-minute wait.
    snapshot(){return seen?'posted':Number.isFinite(due)?due:null},
    seek(from,to){
       if(!seen&&Number.isFinite(due)){
          if(from>=due||to>=due)seen=true;
          else if(to<from)due=to+Math.min(15,due-from)
       }
       time=to
    },
    restore(note,minute){
       time=minute;seen=note==='posted';
       // Older bookmarks may have been written after a backward jump.
       due=typeof note==='number'?Math.min(note,minute+15):Infinity;
       o.visible=false
    }
 }
}

export function rinseCan(q,c=0x667e74){
 q.post(0,0,0,.25,.148,c,bronze,11,.13);
 q.post(0,.25,0,.015,.14,0x394d44,bronze,11);
 q.post(0,.266,0,.004,.127,0x2e413b,0,11);
 q.line([.11,.049,0],[.36,.301,0],.048,c,bronze,7,.021);
 q.line([.337,.28,0],[.397,.341,0],.019,0xb39258,bronze,8,.054);
 const arc=i=>[-.176*cos(i*PI/8),.221+.173*sin(i*PI/8),0];
 for(let i=0;i<8;i++)q.line(arc(i),arc(i+1),.012,c,bronze,6)
}
