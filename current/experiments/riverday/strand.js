// The convex side of the first turn is a tidal garden, below the original
// paved embankment. Distances are measured landwards from the west waterline.
import {road} from './layout.js';
import {ease} from './weather.js';
import {grass,street,slate,glow,plant,linear,rng} from './mesh.js';
const {sin,cos,ceil}=Math;
const cuts=[0,.543,1.631,2.878,3.942,4.096,7.345,7.506,9.072,11.024,12.39];
const grade=[-.174,.014,.379,.718,.986,.986,.986,1.026,1.647,2.759,road];
const curve=s=>ease(123.852,229,s)*(1-ease(346,447.73,s));
export const strandZone=s=>s>123.8&&s<447.75;
export const reachEdge=s=>road+(grade[0]-road)*curve(s);
export function strandY(s,dist){
 if(!strandZone(s)||dist>=12.39)return road;
 const k=curve(s);if(dist<=0)return road-(road-grade[0])*k;
 let i=1;while(i<cuts.length-1&&cuts[i]<dist)i++;
 const j=i-1,t=(dist-cuts[j])/(cuts[i]-cuts[j]);
 return road+(grade[j]+(grade[i]-grade[j])*t-road)*k
}
export function lowWalk(g,lo,hi,left,end){
 const R=rng(47219+Math.round(lo)*61),count=ceil((hi-lo)*.49);
 const X=s=>left+(end-left)*(s-lo)/(hi-lo);
 const point=(s,d)=>[X(s)-d,strandY(s,d),-s];
 const flagstone=0xac9780;
 for(let j=0;j<count;j++){
    const s=lo+(hi-lo)*j/count,S=lo+(hi-lo)*(j+1)/count,K=curve((s+S)*.5);
    for(let n=1;n<cuts.length;n++){
       let l=cuts[n-1],r=cuts[n],turf=K>.075&&n>7||K>.499&&(n===3||n===4);
       let mat=turf?grass:n<=2&&K>.24||n===5||n===7?slate:street;
       let tint=turf?0x87945c:mat===slate?n<3?0x807b66:0x9e9175:flagstone;
       g.polygon([point(s,l),point(S,l),point(S,r),point(s,r)],tint,mat)
    }
    if(K<.52)continue;
    if(j===3){
       const [x,y,z]=point((s+S)*.5,3.816);
       g.stick(x,y-.056,z,.49,.137,0x334046,49,8,.104);
       g.stick(x,y+.424,z,.181,.102,linear(0xffd593,1.085),glow,8);
       g.stick(x,y+.605,z,.072,.145,0x966d4b,48,8,.127)
    }
    if(K<.902)continue;
    // Low, irregular tussocks along the water. Never occupy the flat path.
    for(let k=0;k<9;k++){
       let u=s+(S-s)*(.086+.816*R()),v=.26+2.881*R();
       const [x,y,z]=point(u,v);
       const r=.131+.258*R(),A=R()*6.283;
       if(v<1.26||R()<.155){
          const h=r*(.468+.339*R());
          g.stick(x,y-.186,z,.145+h,r,0x6d7064,49,6,.717*r);
          g.stick(x,y-.041+h,z,.166*r,r*.72,0xa29b7d,49,6,.368*r)
       }else if(R()>.36){
          for(let i=0;i<8;i++){
             const a=A+i*2.4,dx=cos(a),dz=sin(a),d=.276+r*R(),w=.023+.032*R();
             let X=x+.097*dx,Z=z+.097*dz;
             g.polygon([[X-dz*w,y-.106,Z+dx*w],[X+dz*w,y-.106,Z-dx*w],
               [X+d*dx*.53,y+d*(.607+R()*.693),Z+d*dz*.53]],i%3?0x7e893b:0x9c9948,plant)
          }
       }
    }
 }
}

