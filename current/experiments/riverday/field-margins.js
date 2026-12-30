// The allotments still point their rows at the old city marker. Leave a
// turning strip at the ends and let clover follow the uneven field edge.
import {frame,linear,rng,mix,grass} from './mesh.js';
import {road} from './layout.js';
import {loam} from './farm-plan.js';
import {fieldEdge} from './field-plan.js';
import {rows,crops} from './farm-fields.js';

const {abs,min,max,PI,cos,sin,ceil}=Math;

// Walk clockwise round the parcel, then inwards along each ray. Do not
// widen the survey rectangle or spill outside onto the nursery track.
function margin(g,F,a,b,edge,y,h,earth,R,n,small=false){
 const centre=F.p(0,y,0);
 const ring=[];
 const outer=small?.053:.271;
 for(let i=0;i<n;i++){
    const angle=2*PI*i/n,u=cos(angle),v=-sin(angle);
    const rad=min((a-outer)/abs(u),(b-outer)/abs(v));
    const x=rad*u,z=rad*v;
    let low=0,high=1;
    for(let j=0;j<12;j++){
       const s=.5*(low+high);
       if(edge(x*s,z*s)>0)low=s;else high=s
    }
    const fraction=R()*.186+.228;
    const bank=low+(1-low)*fraction;
    const rim=low+(1-low)*(small?.446+.126*R():.593+.286*R());
    const up=h*(.381+.432*R());
    ring.push([
       F.p(x*low,y,z*low),F.p(x*bank,y+up,z*bank),
       F.p(x*rim,small?road+.043+.246*up:y+.318*up,z*rim),F.p(x,road-.013,z)
    ]);
    if(R()<.33)continue;
    // Clumps grow on the slope; the end of each blade remains inside it.
    const X=x*bank,Z=z*bank,stems=small?13:3;
    for(let j=0;j<stems;j++){
       const angle=R()*6.28;
       const span=small?.017:.104;
       const dx=cos(angle)*span,dz=sin(angle)*span;
       const side=.05+.8*R();
       const fade=small?.47:1;
       const along=small?.33*(R()-.5):0;
       const spread=small?R():0;
       const bx=small?max(-a+.051,min(a-.051,X+v*along+x*(rim-bank)*spread)):X;
       const bz=small?max(-b+.051,min(b-.051,Z-u*along+z*(rim-bank)*spread)):Z;
       const base=y+up-.076*spread;
       const A=F.p(bx-dx,base-.041,bz-dz);
       const B=F.p(bx+dx,base-.041,bz+dz);
       const C=F.p(bx-2.259*dz,base+fade*(.097+.173*side),bz+2.259*dx);
       g.polygon([A,B,C],j%2?0x728438:0x99a44c,63)
    }
 }
 for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length];
    g.polygon([centre,a[0],b[0]],earth,loam);
    const straw=small?0x7f8144:0x8f944f;
    const clover=small?0x819446:0x7f9852;
    const colors=[linear(earth),mix(earth,straw,.59+.22*R()),linear(clover,.824+.281*R()),linear(clover)];
    for(let j=0;j<3;j++){
       const before=g.c.length;
       g.polygon([a[j],a[j+1],b[j+1],b[j]],colors[j],j===2?grass:loam);
       // The two outer vertices blend into the next ring.
       if(g.c.length>before)for(let k=0;k<6;k++)g.c[before+3+k]=colors[j+1][k%3]
    }
 }
}
export function kitchenSoil(q,seed,earth){
 // The centre is still exactly level with the timber beds. Only the last
 // few hand spans slope back into the lawn.
 const a=6.7675,b=6.8245;
 const edge=(x,z)=>1-(abs(x/a)**14+abs(z/b)**14)**(1/14)
    -.065-.014*sin(x*3.45+seed)-.017*cos(z*2.04-seed)-.01*sin(z*6+x*3);
 margin(q.shell,q.F,a,b,edge,q.Y+.0215,.037,earth,rng(45+seed*7283),164,true)
}
export function northPlot(g,plot,id){
 const [x,z,w,d,angle,key]=plot;
 const [earth,leaf,grain,,H,space]=crops[key];
 const field=frame(x,z,angle),R=rng(1381*id+227);
 const edge=fieldEdge(w,d,id);
 margin(g,field,w*.5,d*.5,edge,road+.032,.143,earth,R,ceil(2.46*(w+d)));
 const {F,lines}=rows(plot,space);
 const a=cos(F.a-angle),b=sin(F.a-angle);
 const count=[];
 for(let [s,start,end] of lines){
    const free=t=>edge(s*a+t*b,t*a-s*b);
    const trim=.45+.51*R();
    while(start<end&&free(start)<trim)start+=.328;
    while(end>start&&free(end)<trim)end-=.328;
    if(end-start<1.74)continue;
    const half=space*(key===1?.465:.403);
    const steps=ceil((end-start)/2.337);
    const H0=H*(.418+.099*R());
    const tint=mix(leaf,grain,.471+R()*.248);
    let last;
    for(let j=0;j<=steps;j++){
       const t=start+(end-start)*(j/steps);
       const tip=j===0||j===steps?.393+.267*R():1;
       const width=half*tip*max(.25,min(1,free(t)/half));
       const height=H0*tip*(.854+.284*R());
       const ridge=[[-width,.027],[-width*.54,.904*height],[width*.432,height],[width,.022]]
          .map(([i,h])=>F.p(s+i,road+h,t));
       if(last)for(let k=0;k<3;k++){
          const c=k===1?tint:linear(leaf,k?.787:.847);
          g.polygon([last[k],ridge[k],ridge[k+1],last[k+1]],c,63)
       }
       if(j===0)g.polygon(ridge,leaf,63);
       if(j===steps)g.polygon([...ridge].reverse(),leaf,63);
       last=ridge
    }
    count.push([s,start,end])
 }
 return count
}
