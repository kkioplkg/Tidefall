// Between the stone apron and the cinder lane. Keep the three footpaths
// across the ditch open, including the short walk back from the platform.
import {rng,plant,cloth,linear} from './mesh.js';
const {sin,cos,abs,PI}=Math;

export function verge(q){
 const R=rng(45083),g=q.tiny;
 const f=(x,y,z)=>q.pt(x,y,z);
 const green=[0x566536,0x777836,0x496239,0x84894a,0x698843];
 const petals=[0xfff3d6,0xffca58,0xa999ea,0xfff3d9,0xedb796];
 const paths=[-11.031,0,10.923];
 const pick=a=>a[Math.floor(R()*a.length)];
 for(let i=0;i<862;i++){
    const x=R()*37.972-18.986,z=4.314+1.404*R();
    if(paths.some(u=>abs(x-u)<1.212))continue;
    const tuft=(.47+.19*cos(x*2.26)+.093*sin(x*4+z*4)+.262*R());
    const c=linear(pick(green),.91+R()*.223);
    for(let j=0;j<6;j++){
       const a=R()*2*PI,u=.0085*cos(a),v=.0085*sin(a);
       const height=tuft*(.098+R()*.371),r=.036+R()*.137;
       const X=x+cos(a)*r,Z=z+sin(a)*r;
       const lo=f(x,-.084,z),left=f(X*.42+.58*x-v,height*.676-.056,Z*.42+.58*z+u);
       const right=f(X*.42+.58*x+v,height*.676-.056,Z*.42+.58*z-u);
       g.polygon([lo,right,left],c,plant);
       g.polygon([left,right,f(X+.04,height-.016,Z)],c,plant)
    }
    if(R()>.19+.082*sin(3.1*x))continue;
    const h=.14+.378*tuft*R(),X=x+.049+.078*R(),Z=z-.061+.122*R();
    g.pin(f(x,-.064,z),f(X,h,Z),.004,c,plant,3,.0026);
    const tint=pick(petals),r=.018+R()*.014;
    const a0=R()*PI,tilt=R()*.64-.757;
    const point=(a,d,y)=>f(X+cos(a)*d,h+y+tilt*sin(a)*d,Z+sin(a)*d);
    for(let k=0;k<6;k++){
       const a=a0+k*PI/3;
       g.polygon([point(a,.003,0),point(a+.354,r,.007),point(a-.354,r,.007)],tint,cloth)
    }
    g.pin(f(X,h-.002,Z),f(X,h+.008,Z),.009,0xde8132,plant,5,.006)
 }
 // Clumps of taller timothy lean out over the edge of the lane.
 for(const [cx,count] of [[-16.35,13],[-6.183,12],[3.819,15],[8.98,14],[12.584,16],[15.67,19],[18.568,13]]){
    for(let i=0;i<count;i++){
       const x=cx+.83*(R()-.5),z=5.108+.632*R(),y=.426+R()*.295;
       const X=x+.153*R(),Z=z+.254*R();
       const w=f(x,-.043,z),v=f(x+.023,y*.614,z+.036);
       g.pin(w,v,.006,0x637036,plant,3,.0043);
       g.pin(v,f(X,y,Z),.0044,0x808046,plant,3,.0031);
       const c=linear(R()<.724?0xc5a05d:0xe9ce83,.713+.382*R());
       const n=3+Math.floor(R()*4);
       for(let j=0;j<n;j++){
          const u=j/n,a=j*3.83;
          g.pin(f(X-.076*u,y-.107*u,Z-.095*u),
             f(X+.017*cos(a)-.03*u,y+.059-.106*u,Z+.017*sin(a)-.037*u),.0086,c,plant,4,.002)
       }
    }
 }
}
