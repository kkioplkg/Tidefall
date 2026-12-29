import * as T from 'three';
import {guestLeaves,notes} from './aurora-pages.js';
import {M,P} from './aurora-craft.js';
import {journal,patioZ,diningHeight,journalX} from './aurora-porch-plan.js';

const vs=`
 uniform float progress,side;
 uniform vec2 size;
 varying vec2 coord;
 varying float l,ridge;
 void main(){
    coord=uv;
    l=side<-.5?1.-uv.x:uv.x;
    float z=(.5-uv.y)*size.y;
    float t=side<-.5?1.:side>.5?0.:progress;
    float arch=sin(t*3.14159265);
    float phase=3.14159265*t+arch*(.76*(.72-l)+.161*(uv.y-.5));
    float curl=.0062*sin(2.98*l)+.0014*sin(10.*l);
    vec3 p=vec3(cos(phase)*l*size.x,.001+curl+l*size.x*sin(phase),z);
    if(abs(side)<.1){
       p.y+=.0014+.015*arch*uv.y;
       p.z+=.016*arch*l*l;
    }
    ridge=p.y;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`;
const fs=`
 uniform sampler2D frontLeaf,backLeaf;
 uniform float side,progress,skyGain,exterior;
 varying vec2 coord;
 varying float l,ridge;
 void main(){
    vec3 paper=gl_FrontFacing?texture2D(frontLeaf,coord).rgb:texture2D(backLeaf,vec2(1.-coord.x,coord.y)).rgb;
    float surface=.71+.277*smoothstep(0.,.16,l)+.02*cos(l*17.);
    float A=sin(3.14159265*progress);
    if(abs(side)<.1)surface*=1.-.24*A+.674*ridge;
    else surface*=1.-.473*A*exp(-3.*l);
    vec3 env=vec3(.235,.219,.203)+skyGain*vec3(.179,.194,.22)+vec3(.628,.409,.252)*exterior;
    gl_FragColor=vec4(pow(paper,vec3(2.26))*surface*env,1.);
 }`;

// Three bent meshes share a stitched centre seam. The moving paper carries
// different print on its two sides. The leaf below is visible as it rises.
export function bookOnTable(parent,kit){
 const mount=new T.Group(),{x,y,z,leaf:w,height:h}=journal;
 mount.name='A book under a red parasol';mount.position.set(x,y,z);parent.add(mount);
 const b=kit.batch(parent),bronze=0xb88844;
 for(const sign of [-1,1]){
    b.box(x+sign*(w*.5+.001),y-.016,z,w+.014,.01,h+.016,P.hart,M.weave,1.227);
    b.box(x+sign*w*.5,y-.006,z,w+.001,.013,h+.001,P.cream,M.lime,1.12);
    for(const k of [-1,1]){
       b.box(x+sign*(w-.001),y-.011,z+k*(h*.5+.005),.022,.005,.009,bronze,M.brass);
       for(let j=-1;j<2;j++)b.box(x+sign*w*.5,y-.007+j*.0035,z+k*h*.502,w,.00083,.00082,0x9a7456,M.oak)
    }
 }
 b.box(x,y-.012,z,.018,.021,h+.013,0x186062,M.weave);
 b.box(x-.079,y-.011,z+h*.5+.027,.016,.002,.068,0x943329,M.weave);
 const pencilX=journalX+.131;
 for(const [a,len,c]of [[.0,.157,0xb76521],[.084,.012,P.brass],[.096,.008,P.walnut]]){
    b.box(pencilX-.28*a,y-.016,z+.098+a*.959,.009,.009,len,c,M.oak,1,[0,-.284,0])
 }
 b.end('Linen boards, ribbon and pencil');
 let leaves=null,page=0,transition=null,last=null,L,R,under;
 const progress={value:0};
 function prepare(){
    if(leaves)return;
    leaves=guestLeaves();
    const geometry=new T.PlaneGeometry(1,1,40,6);
    const sheet=(side)=>{
       const u={frontLeaf:{value:null},backLeaf:{value:null},progress,side:{value:side},size:{value:new T.Vector2(w,h)},
           skyGain:kit.uniforms.skyGain,exterior:kit.uniforms.exterior};
       const m=new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,side:T.DoubleSide});
       const o=new T.Mesh(geometry,m);
       o.name=side?'A page left open':'Turning leaf';
       o.userData.animated=!side;
       mount.add(o);return {o,print(a,b=a){u.frontLeaf.value=leaves[a];u.backLeaf.value=leaves[b]}}
    };
    L=sheet(-1);R=sheet(1);under=sheet(0);
    putDown()
 }
 function putDown(){
   L.print(2*page);R.print(2*page+1);
   under.o.visible=false;transition=null;progress.value=0
 }
 function turn(delta=1,snap=false){
   if(transition&&!snap)return false;
   prepare();const target=(page+delta+notes.length)%notes.length;
   if(snap){page=target;putDown();return true}
   const next=delta>0;
   if(next){R.print(2*target+1);under.print(2*page+1,2*target)}
   else{L.print(2*target);under.print(2*target+1,2*page)}
   progress.value=next?0:1;
   under.o.visible=true;transition={elapsed:0,next,target};return true
 }
 function tick(t,p,eye){
   const d=Math.hypot(p.x-x,p.z-z,eye-y);
   mount.visible=d<13&&p.z>-.45;
   if(!leaves&&mount.visible)prepare();
   if(transition){
     const a=transition;
     a.elapsed+=Math.min(.147,Math.abs(t-(last??t)));
     const u=mount.visible?Math.min(1,a.elapsed/.857):1;
     const f=u*u*(3-2*u);
     progress.value=a.next?f:1-f;
     if(u===1){page=a.target;putDown()}
   }
   last=t
 }
 return {tick,turn,state:()=>({page:page+1,title:notes[page].title,turning:!!transition,open:mount.visible})}
}
