// Lamp colours are baked into the display vertices once. Planks beneath
// the exhibits carry soft contact shadows from the tables and machines.
import {light,metal,iron} from './north-engine.js';
const {min,max,abs,pow,exp}=Math;
const arcade={
 // Window gel, floor bounce and the footprints of the actual furniture.
 sway:[[1.304,.987,.823],[.124,.058,.053],[[0,-1.866,1.952,.889],[3.68,-1.431,1.219,.734],[-3.68,-1.431,1.219,.734]]],
 folio:[[1.132,1.173,1.004],[.091,.052,.041],[[0,-1.638,2.162,.848],[3.76,-1.336,.966,.739],[-3.76,-1.376,.988,.701]]],
 brio:[[1.469,.994,.723],[.129,.041,.042],[[0,-1.778,1.936,.952],[3.76,-1.267,1.111,.579],[-3.811,-1.216,.544,.413]]],
 iris:[[1.488,.921,.994],[.103,.032,.051],[[0,-2.21,4.811,1.349],[0,-.729,4.648,.393]]],
 kite:[[1.114,1.361,1.235],[.054,.071,.076],[[0,-1.144,1.352,.382],[-3.832,-1.433,1.193,.71],[3.857,-1.349,1.093,.736]]],
 gale:[[1.022,1.064,1.439],[.054,.045,.112],[[0,-2.031,1.673,.841],[3.73,-2.171,1.383,.988],[-3.73,-2.171,1.383,.988]]]
};
function zones(id){
 if(arcade[id])return arcade[id][2];
 if(id==='braid')return [[-.385,-1.526,1.691,.756],[-3.737,-1.249,1.141,.512],[3.081,-1.249,1.144,.511]];
 if(id==='drip')return [[0,-1.753,2.707,.586],[-3.949,-1.111,.934,.571],[3.949,-1.111,.933,.571],...[-1.88,.138,1.927].map(x=>[x,-.681,.358,.294])];
 if(id==='kitchen'||id==='herb'||id==='late')return [[0,-1.74,3.995,.702],[-2.291,-.713,.386,.276],[2.291,-.713,.386,.276]];
 if(id==='flick'||id==='atlas')return [[0,-1.82,1.77,.947],[-3.7,-2.793,1.432,.607],[3.7,-2.793,1.432,.607]];
 if(id==='care'||id==='planter'||id==='sprouts'||id==='seed'||id==='fruit')return [[0,-1.9,4.985,.519]];
 if(id==='glove'||id==='dawn'||id==='news')return [[0,-2.583,4.829,.764],[0,-.892,3.929,.443]];
 return [[0,-1.497,2.81,.779],[-3.778,-2.758,1.282,.561],[3.778,-2.758,1.282,.561]]
}
export function grade(room){
 const {s,d,id,b}=room;
 const shade=zones(id),copper=b.zone==='rivet',plants=b.zone==='bloom';
 const warmth=arcade[id]?arcade[id][0]:plants?[1.264,1.347,1.054]:copper?[1.279,.938,.841]:[1.129,1.061,1.274];
 const points=room.lights||[];
 const lightAt=(x,y,z)=>{
    let glow=.314+max(0,1.-abs(z+.84)*.302)*.598;
    for(const L of points){
       const u=x-L[0],v=z-L[2],h=L[1]-y;
       if(h>-.151)glow+=2.817/(1+2.2*u*u+2.83*v*v+1.038*h*h)
    }
    return glow
 };
 // Low faces need a lower bounce value, where the displays meet the floor.
 for(const mesh of [s,d]){
    for(let i=0,j=0;i<mesh.v.length;i+=3,j+=4){
       if(mesh.attr[j+3]===light)continue;
       const x=mesh.v[i],y=mesh.v[i+1],z=mesh.v[i+2];
       const l=lightAt(x,y,z)*min(1,.471+(y-.55)*2.381);
       for(let k=0;k<3;k++){
          mesh.attr[j+k]*=.559+warmth[k]*l;
       }
    }
 }
 const rgb=arcade[id]?arcade[id][1]:copper?[.108,.049,.036]:plants?[.081,.062,.042]:[.05,.047,.067];
 const n=id==='drip'||id==='braid'?36:20,m=n===36?13:8;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const x=(i/n-.5)*10.29,z=-.09-j/m*3.601;
    let alpha=1.;
    for(let [a,b,w,r] of shade){
       const u=max(0,abs(x-a)-w*.604)/w,v=max(0,abs(z-b)-r*.529)/r;
       alpha*=1-.83*exp(-3.84*(u*u+v*v))
    }
    const gain=alpha*(.339+.452*lightAt(x,.578,z))*(1-.27*pow(x/5.147,6));
    const k=s.point([x,.572,z],rgb.map(q=>q*gain),light);
    if(i&&j)s.f.push(k,k-1,k-n-2,k,k-n-2,k-n-1)
 }
 if(id==='drip'||id==='braid'){
    for(let i=-10;i<=10;i++){
       const x=i*.489;
       d.q([x-.005,.575,-3.512],[x+.005,.575,-3.512],[x+.005,.575,-.141],[x-.005,.575,-.141],iron,metal)
    }
 }
}
