import * as T from 'three';
import {Press,metal,timber,concrete,light,ink,slate,iron,tin,ivory,brass,copper,orange,blue,leaf,either,tau} from './north-engine.js';
import {slot,crew,produce,unload,seconds} from './line-twelve.js';
import {terminals,platformX,platformTop as Y} from './north-plan.js';
import {sign} from './north-type.js';
const {cos,sin,PI,min,max,hypot}=Math;
const glaze=0x317e80,enamel=0xffe8b6,clay=0xbb6844,indigo=0x354d9a;
const ease=q=>(q=max(0,min(1,q)),q*q*(3-2*q));
const Z=terminals[0],X=platformX+1.833;
const point=(x,y,z,r,t)=>[x+r*cos(t),y,z+r*sin(t)];
function bowl(h,x,y,z,hot,id){
   const face=id%3===0?glaze:enamel,trim=id%3===0?enamel:glaze;
   // Turned stoneware with a glazed edge. Cold dishes are left upside down.
   const H=a=>hot?y+a:y+.138-a;
   const band=(a,b,r,R,c)=>{
      for(let k=0;k<22;k++){
        const p=tau*k/22,q=tau*(k+1)/22;
        h.q(point(x,H(a),z,r,p),point(x,H(a),z,r,q),point(x,H(b),z,R,q),point(x,H(b),z,R,p),c,metal)
      }
   };
   band(.001,.022,.075,.072,trim);band(.022,.045,.072,.103,face);
   band(.045,.106,.103,.143,face);band(.106,.131,.143,.147,trim);
   band(.131,.139,.147,.137,enamel);band(.139,.129,.137,.133,face);
   h.cylinder(x,H(.018),z,.071,.012,face,metal,16);
   if(!hot)return;
   h.cylinder(x,H(.124),z,.134,.007,0xab4525,metal,22);
   for(let i=0;i<11;i++){
      const [u,v,w]=point(x,H(.129),z,.034+.063*(i%4)/3,2.399*i+id*.4);
      h.profile(u,v,w,i%2?.046:.023,.009,.017,i%4?i%2?0x74ac41:leaf:0xeeb84c,metal,i*1.74)
   }
   h.trim([x-.03,H(.13),z+.065],[x-.126,H(.223),z+.148],.016,ivory);
   for(let i of either)h.box(x+i*.101,y+.03,z,.017,.018,.205,clay,timber);
}
function glove(h,x,y,z,k){
   const c=k?0xbc562f:0x426478;
   h.box(x,y,z,.064,.157,.115,c,concrete);
   h.box(x,y+.081,z,.073,.075,.12,slate,concrete);
   h.box(x,y+.074,z,.074,.018,.121,0xffad57);
   for(let n=0;n<4;n++){
      const e=.071+.043*sin(n*.88);
      h.box(x-.005,y-.067-e/2,z+(n-1.5)*.029,.037,e,.026,c,concrete)
   }
   h.trim([x-.012,y+.005,z+k*.046],[x-.081,y-.064,z+k*.081],.046,c,concrete)
}
function vapor(kit,pts){
   const g=new T.BufferGeometry();
   const pos=[];
   for(const [x,y,z] of pts)for(let j=0;j<11;j++)pos.push(x,y,z);
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   const mat=new T.ShaderMaterial({
     uniforms:{time:kit.uniforms.time},transparent:true,depthWrite:false,vertexShader:`
     varying float alpha;
     uniform float time;
     void main(){
       float n=float(gl_VertexID),f=fract(time*(.61+.09*sin(n))+.3819*n);
       vec3 v=position+vec3(.038*cos(n+time*3.)-.062*f,.032+f*.52,.049*sin(time*3.1+n*61.)+.013*f);
       vec4 p=modelViewMatrix*vec4(v,1.);
       gl_Position=projectionMatrix*p;
       alpha=.094*sin(f*3.14159);
       gl_PointSize=clamp((52.+94.*f)/max(.3,-p.z),1.,121.);
     }`,fragmentShader:`
     varying float alpha;
     void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.75,.814,.97,alpha*(1.-smoothstep(.07,.499,d)));}`
   });
   const steam=new T.Points(g,mat);steam.name='Bowl service · six plumes';steam.renderOrder=5;
   steam.userData.animated=true;kit.group.add(steam);return steam
}
export function breakfast(kit){
   const shelf=new Press(),trim=new Press(),workers=new Press(),early=new Press(),meal=new Press(),fresh=new Press(),hot=[];
   const mid=Z+(slot(0)+slot(5))/2;
   const entry=Z+slot(5)+.716;
   for(let side of either){
      const z=mid+3.356*side,x=platformX+3.01;
      shelf.box(x,Y+1.331,z,.099,2.712,.117,iron);
      shelf.box(x-.149,Y+2.651,z,.434,.137,.151,brass);
      shelf.trim([x,Y+2.184,z],[x-.459,Y+2.598,z],.057,copper)
   }
   shelf.box(platformX+2.783,Y+2.63,mid,.615,.138,6.981,slate);
   shelf.lamp(platformX+2.493,Y+2.538,mid,.056,.041,6.482,ivory,1.674);
   sign(shelf,'folk',platformX+2.43,Y+2.747,mid,2.031,-PI/2,1.242,iron,brass);
   const locker=platformX+2.668;
   for(let j=0;j<6;j++){
      const z=Z+slot(j),a=z+.441;
      // Backlit locker numbers, side trays on offset arms, and a clip
      // beside each seat. The floor in front stays clear for the carts.
      const x=platformX+2.703;
      shelf.box(x,Y+1.825,z,.123,.16,.592,iron);
      trim.box(x-.073,Y+1.806,z,.038,.096,.541,glaze);
      for(let k=0;k<j+1;k++)trim.lamp(x-.09,Y+1.814,z+(k-j/2)*.061,.025,.079,.036,ivory,.661);
      shelf.box(x,Y+1.021,a,.076,1.918,.061,slate);
      shelf.box(x-.071,Y+1.632,a,.176,.031,.049,brass);
      shelf.box(x-.148,Y+1.661,a,.044,.081,.036,brass);
      shelf.box(x-.342,Y+.486,a,.811,.057,.047,brass);
      shelf.box(x-.691,Y+.59,a,.072,.211,.056,copper);
      shelf.box(x-.691,Y+.698,a,.446,.052,.307,0x864726,timber);
      shelf.box(x-.691,Y+.722,a,.42,.019,.296,brass);
      if(j===5||j===1||j===3){
         for(let k of either){
           const u=locker-.101,v=Y+1.506,w=a+k*.05;
           glove(workers,u,v,w,k);
           workers.pipe([[u,v+.107,w],[u-.013,v+.178,w],[u,v+.1,a-k*.03]],.009,0x845140,concrete,7,5)
         }
      }else{
         workers.box(x-.098,Y+1.445,a,.056,.378,.16,j===4?glaze:clay,timber);
         workers.box(x-.136,Y+1.367,a,.021,.046,.16,ivory)
      }
      // A plate with a scored loaf when people precede the vegetables.
      workers.lamp(x-.133,Y+1.898,z,.037,.016,.471,orange,.993);
      const u=x-.703;
      early.cylinder(u,Y+.755,a,.131,.037,glaze,metal,16);
      early.cylinder(u,Y+.78,a,.114,.025,ivory,metal,16);
      for(let t=-2;t<=2;t++){
         const d=.127-.011*t*t;
         early.box(u+t*.039,Y+.817,a,.037,d*.619,d,0xdd803a,timber);
         early.box(u+t*.039,Y+.818+d*.302,a,.031,.014,d*.66,0xffc379,timber)
      }
      // The incoming telegram flips the six covered bowls.
      bowl(fresh,u,Y+.734,a,false,j);
      bowl(meal,u,Y+.734,a,true,j);hot.push([u,Y+.866,a]);
      meal.lamp(x-.132,Y+1.852,z,.036,.022,.461,0x82ecc4,1.033)
   }
   // Leave the service luggage tucked behind the shoulder of the ramp.
   for(let j=0;j<3;j++){
      const x=platformX+2.629,z=entry-.164*j;
      shelf.box(x,Y+.125,z,.183,.249,.113,indigo);
      trim.box(x-.102,Y+.154,z,.023,.047,.114,ivory)
   }
   const steam=vapor(kit,hot);
   kit.add(shelf,'Meridian · side trays and meal rail',155);
   kit.add(trim,'Meridian · warm locker lights',70);
   const add=(h,k)=>kit.add(h,'Serving · '+k,Infinity,false,{moving:true});
   const rack=add(workers,'gloves'),bread=add(early,'bread'),closed=add(fresh,'covered'),soup=add(meal,'hot');
   kit.api.rail.meal={rack,bread,closed,soup,steam};
   kit.changes.push((t,p)=>{
      const s=kit.api.shift.read(),near=hypot(p.x-X,p.y-Y,p.z-mid)<64;
      const seated=s.arrivals===2||s.arrivals===1&&s.first===crew;
      rack.visible=near&&seated;
      bread.visible=near&&s.arrivals===1&&s.first===crew;
      closed.visible=near&&s.arrivals===1&&s.first===produce;
      steam.visible=soup.visible=near&&s.arrivals===2;
      if(rack.visible)rack.position.y=.139*(1-ease((s.time-unload-(s.first===crew?0:seconds))/.717));
      if(soup.visible)soup.position.y=.042*(1-ease((s.time-unload-seconds)/.54))
   })
}
