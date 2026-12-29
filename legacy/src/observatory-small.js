import {BRASS,STEEL,FOIL,GRILLE,brass,bronze,black,pearl,honey,ice,slate,TAU} from './observatory-material.js';
import {DECK,ease} from './observatory-layout.js';

// Lark's second mobile. The first ray is chased brass; here the ribs are
// slim and the blue cloisonné picks up the colour of a breaking wave.
// Rig coordinates are local to the ceiling pulley. All parts are batched.
const vertexProgram=/* glsl */`
 uniform float time;
 uniform vec2 doors; // physical travel and light of the call stud
 uniform vec4 motion; // suspension, spread, respiration, winch
 attribute vec3 ink,tag;
 varying vec3 wp,loc,normalV,dye;
 varying vec2 st,meta;
 mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
   vec3 p=position,n=normal;
   float hinge=tag.z;
   float span=abs(p.x);
   float phase=1.39*time+1.87+.62*p.z;
   float glow=1.;
   if(hinge<2.5){
     if(hinge>.5 && hinge<1.5){
       float side=sign(p.x);
       float q=clamp((span-.195)/1.64,0.,1.);
       float beat=sin(phase-1.43*q)*(.141+.163*q);
       float angle=side*mix(-1.306,beat*motion.z,motion.y);
       mat2 rot=turn(angle);
       vec2 pivot=vec2(side*.195,0.);
       p.xy=pivot+rot*(p.xy-pivot);
       n.xy=rot*n.xy;
       glow*=.61+.48*motion.y+.26*sin(phase*1.6-q*6.6);
     }else if(hinge>1.5){
       float s=smoothstep(.62,2.355,-p.z);
       p.x+=.181*s*motion.y*sin(phase+p.z);
       p.y+=.104*s*motion.y*cos(phase+p.z);
     }
     p.y+=motion.x;
   }else if(hinge<3.5){
     // The suspension lines change length, never float above the spine.
     p.y=mix(motion.x+.088,7.172,p.y);
   }else if(hinge>5.5){
     if(hinge>6.5)p.xz-=doors.x*vec2(.0459838,.998942);
   }else if(hinge>4.5){
     mat2 spin=turn(motion.w);
     p.xz=spin*p.xz;n.xz=spin*n.xz;
   }
   vec4 w=modelMatrix*vec4(p,1.);
   wp=w.xyz;loc=w.xyz;normalV=mat3(modelMatrix)*n;
   dye=ink;st=uv;meta=vec2(tag.x,tag.y*max(.06,glow)*(.127+.873*motion.y));
   if(hinge>3.5)meta.y=tag.y*(.42+.58*motion.y);
   if(hinge>5.5)meta.y=tag.y*doors.y;
   gl_Position=projectionMatrix*viewMatrix*w;
 }`;
const {cos,sin,PI,hypot,min,max}=Math;
const cx=-184.228,cz=-534.612,yaw=.803;
const enamel=[0x0c6681,0x1397a6,0x38bba7,0x399bbc,0x206c99],ink=0x142736;
const pinion=0xffb963,foam=0xb7fff1;
function casework(o){
 const {post,hoop,orb,drum,box,push}=o;
 push(4,()=>{
   drum(0,7.356,0,.49,.211,ink,0,GRILLE,48);
   drum(0,7.227,0,.463,.098,bronze,0,BRASS,48);
   hoop(0,7.304,0,.474,.025,brass,.12,BRASS,undefined,48);
   hoop(0,7.201,0,.437,.013,honey,.912,STEEL,undefined,48);
   drum(0,7.19,0,.084,.228,black,0,GRILLE,18);
   for(let i=0;i<16;i++){
     const a=i/16*TAU;
     orb(.411*cos(a),7.166,.411*sin(a),.022,.031,.022,brass,.16,BRASS,null,7)
   }
   for(const z of [-.373,.344]){
     box(0,7.125,z,.272,.15,.084,ink,.01,GRILLE);
     for(const x of [-.085,.085])orb(x,7.073,z,.029,.057,.028,brass,0,BRASS)
   }
 });
 push(5,()=>{
    drum(0,7.12,0,.225,.117,slate,0,GRILLE,28);
    hoop(0,7.092,0,.224,.022,brass,.163,BRASS);
    for(let i=0;i<10;i++){
      const a=i/10*TAU;
      post([0,7.107,0],[.265*sin(a),7.107,.265*cos(a)],.026,i%2?bronze:pinion,.157,BRASS,.018,6)
    }
 });
 for(const x of [-.085,.085])for(const z of [-.373,.344]){
    push(3,()=>post([x,0,z],[x,1,z],.0077,0xba8e60,0,BRASS,.0077,5));
    post([x,.075,z],[x,.211,z],.019,brass,.051,BRASS,.013,8);
    hoop(x,.179,z,.036,.011,bronze,0,BRASS,[0,PI*.5,0],13)
 }
}
function body(o){
 const {post,orb,wire,hoop,push}=o;
 orb(0,.027,0,.321,.162,.668,0x138fa4,.118,FOIL,0,25);
 orb(0,-.047,.089,.288,.11,.553,0xffd796,.137,BRASS,0,22);
 for(let i=0;i<5;i++){
   const z=.323-i*.118,l=.209+.034*sin(i*.8);
   wire([[-l,-.112,z],[-l*.71,-.14,z+.048],[0,-.164,z+.071],[l*.71,-.14,z+.048],[l,-.112,z]],
    .0112,i===1?ice:bronze,i===1?.83:.154,BRASS,10)
 }
 for(const s of [-1,1]){
   post([.195*s,0,-.478],[.195*s,0,.494],.061,bronze,.091,BRASS,.061,12);
   for(let j=0;j<5;j++){
     const z=-.418+j*.207;
     hoop(s*.195,0,z,.062,.012,brass,.139,BRASS,[0,0,0],15)
   }
   orb(.229*s,.012,.411,.067,.069,.078,ink,0,FOIL,0,10);
   orb(.267*s,.012,.452,.037,.037,.048,ice,1.843,FOIL,0,10);
   const horn=[[s*.091,0,.499],[s*.197,-.036,.667],[s*.233,.023,.819],[s*.172,.123,.944]];
   wire(horn,.045,brass,.09,BRASS,13);
   wire(horn.map(([x,y,z])=>[x,y-.038,z+.021]),.016,foam,1.664,FOIL,13);
   orb(...horn.at(-1),.045,.05,.049,pinion,1.33,FOIL,0,10);
 }
 push(2,()=>{
   const tail=[[0,0,-.509],[.028,-.07,-.856],[.183,-.123,-1.364],[.277,.018,-1.902],[.189,.231,-2.397]];
   post([0,0,-.409],tail[1],.183,bronze,.09,BRASS,.063,16);
   post(tail[1],tail[2],.079,0x3bb4bb,.094,FOIL,.021,12);
   wire(tail,.028,brass,.145,BRASS,31);
   wire(tail.map(([x,y,z])=>[x+.009,y-.024,z]),.011,ice,1.403,FOIL,31);
   orb(...tail.at(-1),.042,.058,.049,honey,1.673,FOIL,null,10)
 })
}
function fans(o){
 const {post,quad,orb}=o;
 const count=24;
 for(const s of [-1,1]){
   const at=(j,v)=>{
     const u=j/count,span=.195+1.567*u;
     const edge=.512+.153*sin(PI*u)-.846*u*u;
     const chord=(1.027-.532*u)*Math.sqrt(1-u);
     const y=.14*sin(PI*u)-.084*u*u+.078*sin(PI*v)*chord;
     return [span*s,y,edge-chord*v]
   };
   for(let j=0;j<count;j++){
     const tone=enamel[Math.round(j*.307+2.9)%enamel.length];
     for(let i=0;i<7;i++){
       const a=at(j,i/7),b=at(j+1,i/7),c=at(j+1,(i+1)/7),d=at(j,(i+1)/7);
       quad(a,b,c,d,i===6?pinion:i===4?0x126082:tone,i===6?.39:.22,FOIL);
       if(i===0||i===4)post(a,b,i===0?.018:.007,i===0?ice:brass,i===0?1.63:.42,FOIL,.012,7);
       if(i===6)post(d,c,.012,pearl,1.12,FOIL,.011,6);
       if(!(j%3))post(a,d,.012,brass,.171,BRASS,.01,6)
     }
     if(j%2&&j<21){
       const [x,y,z]=at(j,.192+.066*sin(j*.63));
       orb(x,y-.009,z,.026,.017,.032,foam,1.27,FOIL,null,7);
       if(j<16){
         const [u,h,d]=at(j,.662);
         orb(u,h-.008,d,.012,.01,.016,pearl,1.69,FOIL,null,6)
       }
     }
   }
   const v=at(count,0);
   orb(...v,.036,.037,.069,honey,1.591,FOIL,null,9)
 }
}

// A recessed, sprung enamel stud on the right of the title card. Both
// fittings and the mechanical sculpture use the same draw call and clock.
function callStud(o){
 const {push,round,post,hoop,orb,wire}=o;
 const a=.849-yaw;
 const u=(-179.6-cx)*cos(yaw)-(-538.19-cz)*sin(yaw);
 const w=(-179.6-cx)*sin(yaw)+(-538.19-cz)*cos(yaw);
 const at=(x,y,z)=>[u+x*cos(a)+z*sin(a),y,w-x*sin(a)+z*cos(a)];
 const pin=(d,d2,r,c,p=0,mat=BRASS)=>post(at(.895,1.044,d),at(.895,1.044,d2),r,c,p,mat,r,27);
 push(6,()=>{
   round(...at(.821,1.04,2.34),.489,.52,.139,.032,bronze,0,BRASS,a);
   round(...at(.903,1.042,2.40),.313,.463,.044,.021,ink,0,GRILLE,a);
   for(const x of [.791,1.012])for(const y of [.862,1.221]){
     orb(...at(x,y,2.425),.013,.013,.007,brass,.105,BRASS,a,7)
   }
   pin(2.417,2.461,.14,brass);
   pin(2.46,2.476,.119,black,0,GRILLE);
   hoop(...at(.895,1.044,2.472),.123,.006,ice,1.212,FOIL,[0,a,0],34);
   for(let i=0;i<5;i++)post(at(.845+.025*i,1.214,2.426),at(.845+.025*i,1.223,2.426),.0048,honey,1.053,FOIL)
 });
 push(7,()=>{
   pin(2.458,2.51,.101,brass,.116);
   pin(2.508,2.516,.096,0x0c6071,.344,FOIL);
   for(const s of [-1,1]){
     wire([[0,0],[.023,.021],[.066,.031],[.042,-.005],[.016,-.018],[.002,-.006]].map(([x,y])=>at(.895+s*x,1.044+y,2.52)),.0048,foam,1.852,FOIL,14)
   }
   wire([at(.895,1.075,2.52),at(.895,1.026,2.52),at(.91,.998,2.52)],.0046,pinion,1.63,FOIL,8)
 })
}

// The small ray is first observed in the real telescope, not by selecting a
// view or watching the film. An old general sighting cannot stand in for it.
const key='tidefall.migration.wings.1';
export function returnFlight(scene,work){
 const o=work.craft('Following · enamel and warm brass',DECK,44);
 const root=o.group;
 root.position.set(cx,DECK,cz);root.rotation.y=yaw;
 casework(o);body(o);o.push(1,()=>fans(o));callStud(o);
 o.lamp(cx,DECK+6.659,cz,0xf7bc68,2.32,2.234);
 o.lamp(cx+1.65,DECK+1.138,cz+1.993,0x45dbea,2.112,2.376);
 o.lamp(cx-2.12,DECK+3.981,cz+.616,0x94c9ff,2.358,1.692);
 o.lamp(cx+.57,DECK+3.041,cz-1.31,0xffac55,1.776,1.947);
 const motion=o.uniforms.motion={value:o.uniforms.flex.value.clone()};
 o.finish(vertexProgram);
 const hull=root.children[0].geometry;
 hull.boundingSphere.center.set(2.38,3.98,1.01);hull.boundingSphere.radius=6.23;
 let progress=0,saved=true,since=-Infinity,replay=false;
 try{const v=Number(localStorage.getItem(key));if([1,2,3].includes(v))progress=v}catch{saved=false}
 function mark(n){
   if(n<=progress||n!==progress+1)return;
   progress=n;
   try{localStorage.setItem(key,String(n));saved=true}catch{saved=false}
 }
 const observed=()=>mark(1),share=()=>mark(2);
 const duration=()=>replay?9.46:6.28;
 const active=t=>progress===3&&t-since<duration()&&t>=since;
 function operation(p,t){
   if(active(t)||Math.abs(p.y-DECK-1.8)>.31)return;
   const atSign=hypot(p.x+177.844,p.z+536.64)<2.38;
   const atLark=hypot(p.x+174.68,p.z+537.851)<3.416;
   if(!atSign&&!(atLark&&progress>=2))return;
   return ['mobile',['读《洄游》铭牌','看 Lark 留的字','让小鳐展翅','再看小鳐展翅'][progress]]
 }
 function turn(p,t){
   if(progress<2||active(t))return;
   replay=progress===3;since=t;mark(3);
   const dist=hypot(cx-p.x,cz-p.z);
   const fromChild=Math.atan2(p.x-cx,p.z-cz),fromParent=Math.atan2(p.x+179.6,p.z+538.19);
   const gap=Math.atan2(sin(fromParent-fromChild),cos(fromParent-fromChild));
   const wide=innerWidth/innerHeight;
   const angle=fromChild+gap*min(.39,.36*wide);
   const parentDist=hypot(p.x+179.6,p.z+538.19);
   const fov=max(49,min(75,Math.atan2(2.78+max(0,1.4-wide)*1.79,parentDist)*360/PI));
   const tilt=.62*Math.atan2(4.33-1.8,dist)+.38*Math.atan2(4.21-1.8,parentDist);
   return {angle,tilt,fov}
 }
 function tick(t){
   // Existing cinematics depict the gallery before the second flight.
   if(scene.userData.film){root.visible=false;return}
   if(!root.visible)return;
   const z=t-since,ready=progress===3;
   let drop=ready?1:0,open=drop;
   if(ready&&z<duration()){
     if(replay&&z<3.18){
       drop=1-ease(z,.05,3.05);open=1-ease(z,.49,2.69)
     }else{
       const u=z-(replay?3.18:0);
       drop=ease(u,.104,4.615);open=ease(u,.72,3.834)
     }
   }
   const h=6.12-2.728*drop+.069*open*sin(t*.91+.39);
   const press=ease(z,0,.079)*(1-ease(z,.164,.416));
   const light=progress<2?.22:progress===2?.972+.413*sin(4.16*t):.708+.94*press;
   o.uniforms.doors.value.set(.031*press,light);
   motion.value.set(h,open,open,drop*PI*7.2)
 }
 function state(t){return {progress,saved,active:active(t),height:motion.value.x,span:motion.value.y,button:o.uniforms.doors.value.x}}
 return {tick,operation,observed,share,turn,state,active,get progress(){return progress},get saved(){return saved}}
}
