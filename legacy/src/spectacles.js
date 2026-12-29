// Spring-wire frames in millimetres. A single set of vertices supports
// acetate ovals, thin gold wire and squared-off titanium rims.
const {PI,sin,cos,abs,hypot}=Math;
const diff=(a,b)=>a.map((v,i)=>v-b[i]);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=v=>v.map(x=>x/(hypot(...v)||1));
export function spectacles({ex,ey,ez,lod,vertex,patch}){
 if(lod===2)return;
 const z0=ez+38.6;
 function wire(path,n,r,layer=7,kind=0,axis=[0,0,1]){
   patch(n,lod?4:6,(u,v)=>{
     const center=path(u),dir=unit(diff(path(u+.001),path(u-.001)));
     const a=unit(cross(dir,axis)),b=unit(cross(dir,a));
     const p=center.map((x,i)=>x+r*(cos(v*PI*2)*a[i]+sin(v*PI*2)*b[i]));
     return vertex(...p,0xffffff,layer,kind,center[0],center[1]-ey,u);
   },false);
 }
 for(const s of [-1,1]){
   const x0=s*(ex+1.7),limit=ex+27.8;
   function frame(u){
     const angle=2*PI*u,x=x0+s*25.67*cos(angle),h=20.11*sin(angle);
     return [x,ey+.76+h+cos(angle)*.79,z0-.00298*x*x+h*.035]
   }
   wire(frame,lod?19:41,1.325,7,s);
   if(!lod){
     wire(u=>{const [x,y,z]=frame(.085+.31*u);return [x*.999,y-.9,z+1.19]},14,.338,8,s);
     wire(u=>[s*(6.8+4*u),ey-3.25-6*u,z0-(u*3.3)-1.54],4,1.03,8);
   }
   wire(u=>[s*(limit-1+9*u),ey+2.16+1.26*u,z0-9.50-2.33*u],4,1.59);
   wire(u=>[s*(limit+7.97+10*sin(PI*.62*u)),ey+3.45+1.41*sin(PI*u)-3.2*u,z0-11.83-(z0-20)*u],lod?4:12,1.28,7,0,[0,1,0]);
   wire(u=>[s*(limit+8.51+4*u),ey+3.5,z0-11.21-u*13.09],4,1.78,8,0,[0,1,0]);
   wire(u=>[s*(limit+10.2+5*u),ey+3.59,z0-12.88-u*8.5],3,.574,9,0,[0,1,0]);
 }
 wire(u=>[(u-.5)*(2*ex-47.4),ey+3.16+2.87*sin(PI*u),z0+2.5*sin(PI*u)],10,1.3);
}
