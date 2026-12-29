import {Draw,rng,linear} from '../mesh.js';
const {sin,cos,max,min,PI,floor}=Math;
const stock=[0x565752,0x717065,0x887b68,0x403e37,0x635853,0xb39a7d,0x4d5150,0xb9aca0,0xd6cdc0];
// The high-tide line follows the sampled beach, including the slight angle
// of every walkable triangle. Little stones should disappear long before
// they turn into glittering one-pixel dots in a distant view.
function stone(g,x,y,z,r,R){
 const theta=2*PI*R(),dx=cos(theta),dz=sin(theta);
 const tint=stock[floor(R()*stock.length)];
 const breadth=.49+.51*R(),height=.24+.44*R(),n=6+floor(R()*3);
 const a=[],b=[];
 for(let i=0;i<n;i++){
    const t=(i+R()*.24)*2*PI/n;
    const s=.825+.268*R(),q=r*cos(t)*s,w=r*sin(t)*s*breadth;
    const X=q*dx-w*dz,Z=q*dz+w*dx;
    const k=.54+.34*R();
    a.push([x+X,y-r*.28,z+Z]);
    b.push([x+X*k,y+r*height*(.393+.384*R()),z+Z*k])
 }
 const peak=[x-.185*r*dx,y+r*height,z+.161*r*dz];
 const damp=.67+.33*min(1,y*1.6);
 for(let i=0;i<n;i++){
    const j=(i+1)%n;
    g.polygon([a[i],b[i],b[j],a[j]],linear(tint,.63*damp),55);
    g.polygon([b[i],peak,b[j]],linear(tint,damp),55)
 }
}
function shell(g,x,y,z,r,R){
 const a=R()*2*PI,body=[x,y-.009,z];
 const glow=R()<.39;
 const at=(t,k)=>[x+k*r*cos(t+a),y+r*Math.max(-.18,.57-k*k*.551),z+k*r*sin(t+a)];
 for(let i=-4;i<4;i++){
    const u=.277*i,v=u+.277,k=i%2===0?.86:1;
    g.polygon([body,at(u,.627),at(v,.627)],linear(glow?0xc19778:0xd9caba,k),55);
    g.polygon([at(u,.627),at(u,1.),at(v,1.),at(v,.627)],linear(glow?0xecbd9e:0xfff4df,k),55)
 }
}
export function shellBanks(p,C){
 const R=rng(12749231);
 for(let j=-6;j<7;j++){
    const g=new Draw('Linn · wash line '+j);
    for(let i=0;i<84;i++){
       const u=(j+R())*24,x=C.x+u;
       let z=C.z-9;
       const tier=.148+.42*R()+.23*sin(u*.235);
       const target=max(.08,tier);
       while(z>C.z-134&&p.groundAt(x,z)>target)z-=.33;
       if(z<C.z-133)continue;
       const chain=1+floor(12*R()**3);
       for(let n=0;n<chain;n++){
          const X=x+(R()-.5)*.953,Z=z+(R()-.5)*1.873;
          const y=p.groundAt(X,Z);
          if(y<.037||y>.862)continue;
          if(R()<.168)shell(g,X,y,Z,.026+.047*R(),R);
          else stone(g,X,y,Z,.012+.058*R()**2+(i%17===2?.033*R():0),R)
       }
    }
    if(g.i.length)p.add(g,{role:'drift shells',cast:false,cut:49,layer:false})
 }
}
