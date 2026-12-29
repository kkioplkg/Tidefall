import * as T from 'three';
import {Press,lit,light} from './north-engine.js';
import {laundry} from './roof-neighbour-laundry.js';
import {seedlings} from './roof-neighbour-seedlings.js';
const {sin,cos,PI,hypot,min,max}=Math;
const smooth=t=>(t=min(1,max(0,t)),t*t*(3-2*t));
const fade=(t,a,d)=>smooth((t-a)/d);
const mix=(a,b,k)=>a+(b-a)*k;

// One short-lived stream is a single batch of falling beads, the trajectory
// is a free fall from the actual tip of a spout into a grate or planter.
function stream(build,title,threads,drops){
 const segments=[];
 const mesh=build(title,h=>{
   for(let j=0;j<threads*drops;j++){
     const at=h.v.length;
     h.sphere(0,0,0,1,lit(j%3?0xb0e9eb:0x91bce2,1.164),light,5,1.614,.768);
     segments.push([at,h.v.length])
   }
 });
 const geo=mesh.geometry.getAttribute('position'),rest=geo.array.slice();
 geo.setUsage(T.DynamicDrawUsage);mesh.frustumCulled=false;
 return (t,strength,start,end,spread)=>{
   mesh.visible=strength>.018;
   if(!mesh.visible)return;
   const [x,y,z]=start,[u,h,v]=end,fall=Math.sqrt(max(.012,2*(y-h)/9.81));
   const tick=t/fall;
   for(let j=0;j<segments.length;j++){
     const [a,b]=segments[j],k=j%threads;
     const f=((tick+j/(segments.length)+.369*k)%1+1)%1;
     const radius=(.0063+.0034*cos(j*2.197)**2)*Math.sqrt(strength);
     const w=spread*(f*.814+.186);
     const X=mix(x,u,f)+w*sin(4.713*k+.036*j),Z=mix(z,v,f)+w*cos(4.713*k+.043*j);
     const Y=mix(y,h,.191*f+.809*f*f);
     for(let i=a;i<b;i+=3){
       geo.array[i]=X+rest[i]*radius;
       geo.array[i+1]=Y+rest[i+1]*radius*(.831+f*.989);
       geo.array[i+2]=Z+rest[i+2]*radius
     }
   }
   geo.needsUpdate=true
 }
}

// One read per action. If the tap closes mid-pour, retain the reached
// position, then let the roof's release envelope bring the can home.
function performance(f){
 let carry=0,fillLevel=0;
 return t=>{
   const {age,open,flow}=f.state(t);
   if(f.west){
     const drag=fade(open,.187,.637),grasp=fade(open,.003,.184)*(1-fade(open,.826,.174));
     const seat=1.794+.856*drag,body=seat+.772;
     return {open,age,flow,drag,grasp,seat,u:body,v:-1.749,theta:-1.764+.137*grasp,
       speed:.918*sin(drag*PI),stride:2.972-.856*drag}
   }
   if(age>0)carry=fade(age,4.694,2.427)*(1-fade(age,10.147,2.479));
   else if(open===0)carry=0;
   const motion=carry*open,lift=fade(motion,.017,.293),turn=fade(motion,.173,.617);
   const tip=fade(motion,.716,.284);
   const angle=-tip*(.521+.032*cos(t*2.841));
   const can=[2.179+.433*turn,.937+.192*lift,-1.975-.064*turn];
   const point=(x,y,z)=>[can[0]+x*cos(angle)-y*sin(angle),can[1]+x*sin(angle)+y*cos(angle),can[2]+z];
   if(age>0)fillLevel=fade(age,2.229,2.496)*(1-fade(age,7.381,2.699));
   const filled=flow*fillLevel;
   return {open,age,flow,can,point,turn,tip,angle,filled,
      u:2.384,v:-1.541,theta:PI+.334-.798*turn,speed:0,stride:0,
      fill:flow*(1-fade(motion,0,.047)),pour:fade(tip,.644,.316)*flow}
 }
}
function work(f,q,side,t){
 if(f.west){
   const weight=q.grasp,grip=q.seat+.312;
   const v=mix(q.v+.213*side,-1.776+.158*side,weight);
   return [mix(q.u-.264+.022*sin(t*.724+side),grip+.083,weight),
     mix(1.085+.034*sin(t*.861+side),1.152,weight),v,.36+.52*weight,[side*.379,-1,-.421]]
 }
 // The two grips move with the handle, including its pitch.
 const [x,y,z]=q.point(-side*.124,.243,.059);
 return [x-.084*sin(q.theta),y+.012,z-.081*cos(q.theta),.78,[side*.58,-.94,-.465]]
}

function court(kit,f){
 const group=new T.Group(),prefix='Rooftop · '+(f.west?'linen':'cress');
 group.name=prefix;group.position.set(f.x,f.y,f.z);group.rotation.y=f.a;kit.group.add(group);
 function build(label,draw){
   const form=new Press();draw(form);
   return kit.add(form,prefix+' · '+label,Infinity,false,{parent:group,moving:true})
 }
 const read=performance(f);
 const [x,z]=f.position(2.52,-1.805);
 const pose={build,stream:(...args)=>stream(build,...args)};
 const animate=f.west?laundry(pose):seedlings(pose);
 kit.api.seated.push({name:f.west?'Torr':'Esme',style:f.west?5:2,x,z,y:f.y+.002,
   fixed:true,private:true,noBlock:true,roofWork:f.level,
   sample(t){
      const q=read(t),[X,Z]=f.position(q.u,q.v);
      this.x=X;this.z=Z;this.yaw=f.a+q.theta;
      this.speed=q.speed;this.stride=q.stride;
      this.act=q.speed>.01?'walk':'idle';
      if(f.west){
        this.lookPitch=.141+.152*q.grasp-.328*q.flow+.066*sin(t*.627);
        this.lookYaw=.071*cos(t*.771)-.048*q.flow
      }else{
        this.lookPitch=.188+.241*q.tip+.056*cos(t*1.077)-.156*q.fill;
        this.lookYaw=-.234*q.tip+.051*sin(t*.913)
      }
      return this
   },
   work(t,side){
     const [u,h,v,grip,guide]=work(f,read(t),side,t),[X,Z]=f.position(u,v);
     return [X,f.y+h,Z,grip,guide]
   }
 });
 kit.changes.push((t,p,camera)=>{
   const distance=hypot(p.x-x,p.z-z,p.y-f.y-1)*(camera.userData.lodScale||1);
   group.visible=distance<124;
   if(group.visible)animate(t,read(t),distance)
 })
}

export function roofNeighbours(kit){
 const {west,east}=kit.api.roofCourt;
 court(kit,west);court(kit,east)
}
