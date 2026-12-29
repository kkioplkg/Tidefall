// A single transparent pass, batched per building. Amount is darkest
// close to each foot and fades smoothly at the edge of its footprint.
import * as T from 'three';
import {brass,ink,paper} from './streetkit.js';
import {bronze,wood,cloth} from './mesh.js';
const {PI,sin,cos}=Math;
export function contacts(p,key){
 const xy=[],st=[];
 function foot(f,x,z,w,d,opacity=.48,h=.008){
    for(let [s,t] of [[-1,-1],[-1,1],[1,1],[1,1],[1,-1],[-1,-1]]){
       xy.push(...f.pt(x+s*w,h,z+t*d));st.push(s,t,opacity)
    }
 }
 function finish(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xy,3));
    g.setAttribute('shade',new T.Float32BufferAttribute(st,3));
    const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`
       attribute vec3 shade; varying vec3 v;
       void main(){v=shade;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
       varying vec3 v;
       void main(){
          float r=dot(v.xy,v.xy);
          gl_FragColor=vec4(.014,.007,.006,v.z*(1.-smoothstep(0.,1.,r)));
       }
    `});
    p.add(g,{cast:false,layer:false,cut:27,role:key+' foot shadows',material:mat})
 }
 return {foot,finish}
}

// A few small bas-reliefs are mementos of the same river seen outside.
// A crescent over the roofs, long ripples, a ferry under full sail.
export function relief(q,w=1.71,h=1.043,phase=0){
 const {trim:B,bit,line}=q;
 const side=phase%2?1:-1;
 const frame=0x583326,border=0xae804c;
 const sea=[0x2b5455,0x3c7168,0x394960][phase%3];
 const sky=[0x50676d,0xb77751,0x415f6d][phase%3];
 const evening=phase%3===1;
 const tile=(x,y,z,a,b,c)=>bit(x*w,y*h,z,a*w,b*h,.004,c,cloth);
 B(0,0,0,w+.144,h+.143,.073,frame,wood);
 B(0,0,.041,w+.113,h+.106,.019,border,bronze);
 B(0,0,.049,w+.072,h+.072,.025,paper,wood);
 B(0,0,.061,w,h,.018,sky,cloth);
 const sun=[.244*w*side,.193*h,.075];
 line(sun,[sun[0],sun[1],.078],.197*h,evening?0xffd18b:0xe7bd79,cloth,24);
 tile(0,-.274,.103,.994,.446,sea);
 for(let i=-12;i<=12;i++){
    const u=.039*i,height=.053+.127*(.5+.5*sin(phase*2.01+2.838*i))+.263/(1+Math.abs(i+side*4));
    tile(u,height*.5-.087,.086,.037,height,i%2?0x2d4340:ink);
    if(i%3)tile(u,.289*height-.067,.093,.006,height*.409,border)
 }
 for(let i=0;i<19;i++){
    const x=.364*sin(i*2.35+phase),width=.035+.069*(.5+.5*cos(i*27));
    tile(x,-.074-i*.019,.119,width,.006,i%3?0xc7b28a:0x86b1ac)
 }
 const v=(x,y)=>q.pt(side*(x-.118)*w,y*h,.127);
 q.tiny.polygon([v(0,.248),v(-.086,-.226),v(.005,-.213)],paper,wood);
 q.tiny.polygon([v(.009,.187),v(.016,-.209),v(.099,-.194)],0xc99468,wood);
 tile(-.103*side,-.249,.129,.223,.031,ink);
 B(0,-h*.5-.087,.044,.192,.043,.036,brass,bronze)
}
