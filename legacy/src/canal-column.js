// 49. The high roof collects dew for the sprouting beds. A glazed
// standpipe on the corner shows the height of the header tank.
import {canalFace,towerGlass} from './canal-plan.js';
import {datum as Y} from './north-plan.js';
import {Press,metal,grate,light,clear,ink,iron,tin,ivory,brass,lit,either} from './north-engine.js';
const {cos,sin,min,max}=Math;
const jade=0x7cebd0,bronze=0xb78150,shell=0x347269,blue=0x318395,foam=0xaef9ec;
const smooth=t=>t*t*(3-2*t);
const q=t=>smooth(min(1,max(0,t)));
export function liftAt(t){
 const a=((t%24)+24)%24;
 return .091+.832*(q((a-.78)/15.44)-q((a-17.14)/6.22))
}
export function seedColumn(o,kit){
 const {h,g,q:d,b}=o;
 const {angle}=canalFace(b),gauge=towerGlass(b);
 const {x,z,lo,hi,r,bend:[u,v],collector:[X,Z]}=gauge;
 const ny=Y+lo,head=Y+hi,half=(head-ny)/2;
 const fill=new Press(),buoy=new Press();
 const M=ny+half;
 // The pressure vessel runs through the centre of four solid ribs.
 h.cylinder(x,ny-.117,z,r+.297,.957,iron,metal,12);
 h.cylinder(x,ny+.329,z,r+.481,.279,bronze,metal,12);
 h.cylinder(x,ny+.486,z,r+.194,.099,lit(jade,1.39),light,12);
 h.cylinder(x,head-.194,z,r+.208,.65,shell,metal,12);
 h.cylinder(x,head+.171,z,r+.435,.236,brass,metal,12);
 h.cylinder(x,head+.549,z,r*.8,.573,tin,grate,12);
 g.cylinder(x,M,z,r,half*2-.44,0x6af3fe,clear,12);
 // A low-power luminous lip is visible behind the silver float.
 fill.cylinder(0,.5,0,r-.162,1,lit(blue,.752),light,12);
 buoy.cylinder(0,0,0,r-.085,.944,0xbb541b,metal,12);
 buoy.cylinder(0,.397,0,r-.031,.131,lit(0xffbf4f,2.16),light,12);
 buoy.cylinder(0,.06,0,r-.03,.252,lit(0xff851a,1.97),light,12);
 buoy.cylinder(0,-.522,0,r-.117,.226,lit(foam,1.44),light,12);
 const water=kit.add(fill,'Canal 49 · header level',Infinity,false,{moving:true});
 const float=kit.add(buoy,'Canal 49 · brass float',Infinity,false,{moving:true});
 water.position.set(x,ny+.404,z);float.position.set(x,ny+1.73,z);
 kit.api.canal={gauge,water,float};
 kit.changes.push(t=>{
    const depth=(2*half-1.246)*liftAt(t);
    water.scale.y=depth;
    float.position.y=water.position.y+depth+.293
 });
 const A=(w,y,a)=>[x+w*sin(angle+a),y,z+w*cos(angle+a)];
 for(const s of either){
    h.trim(A(r+.15,ny+.385,s*.88),A(r+.15,head,s*.88),.193,brass);
    h.trim(A(r+.26,ny+.411,s*2.02),A(r+.26,head,s*2.02),.452,shell);
    const p=(y,d=.0)=>[x+(2.36+d)*Math.SQRT1_2,y,z+(2.36+d)*Math.SQRT1_2];
    const B=A(1.23,ny+.39,s*1.35);
    h.trim(B,p(ny-.828),.244,bronze);
    const H=A(r+.181,head+.274,s*1.57),U=[u+s*1.637,head-.041,v-s*1.637];
    h.trim(H,U,.673,shell);h.trim(U,A(r+.132,head-6.748,s*1.57),.396,iron);
    d.trim(A(r+.255,head+.562,s*1.57),[U[0],U[1]+.361,U[2]],.126,tin);
 }
 for(let i=0;i<=6;i++){
    const y=ny+.807+(head-ny-1.62)*i/6;
    h.ring(x,y,z,r+.118,.137,i%3===0?bronze:iron,metal,12,5,'y');
    if(i%3===0){
       const a=A(r+.304,y,.801),b=A(r+.304,y,-.801);
       h.trim(a,[u+1.25,y-.16,v-1.25],.217,shell);
       h.trim(b,[u-1.25,y-.16,v+1.25],.217,shell)
    }
 }
 d.place(x,Y,z,angle,()=>{
   for(const s of either){
      d.box(s*1.34,(lo+hi)/2,.97,.153,hi-lo,.181,ink);
      for(let j=0;j<32;j++){
         const dy=lo+.848+j*(hi-lo-1.694)/31;
         const w=j%4===0?.483:.224;
         d.lamp(s*(1.364-w*.5),dy,1.103,w,.039,.071,ivory,j%4===0?1.249:.851)
      }
   }
 });
 // Two bolted unions, and a straight feed to the collector on the roof.
 const a=[x,head+1.4,z],b1=[u,head+1.4,v],c=[u,Y+gauge.top+1.023,v],e=[X,Y+gauge.top+1.023,Z];
 for(const [l,k] of [[[x,head,z],a],[a,b1],[b1,c],[c,e]])h.trim(l,k,.71,bronze);
 for(const pt of [a,b1,c])h.box(...pt,1.12,1.12,1.12,shell);
 h.cylinder(u,Y+gauge.top+.35,v,.88,1.601,iron,grate,12);
 for(let i=0;i<5;i++){
    const a=i/5;
    d.cylinder(u,head+1.822+a*(c[1]-head-1.791),v,.566,.206,brass,metal,12)
 }
 kit.pool(x-1.86,z-1.46,0x65ddda,6.4,7.5,.735)
}
