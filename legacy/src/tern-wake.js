import * as T from 'three';
// Eulerian samples of the last five seconds of travel. A turn leaves its
// earlier waves in place; hard stops release the wake rather than spinning it.
export function wake(uniforms){
   let sample=-Infinity,prev=-Infinity;
   const trail=Array.from({length:16},()=>new T.Vector4(0,0,-100,0));
   const live=new T.Vector4(0,0,0,1),phase=new T.Vector2();
   uniforms.launchTrace={value:trail};
   uniforms.hullPose={value:live};
   uniforms.hullMotion={value:phase};
   return (q,t)=>{
      const {x,z,a,speed}=q,s=Math.sin(a),c=Math.cos(a);
      if(t<prev||t-prev>1.731){
         for(const v of trail)v.set(x,z,t-6,0);
         sample=t-1
      }
      prev=t;
      live.set(x,z,s,c);
      phase.set(Math.abs(speed)/6.5,Math.abs(q.motor));
      if(t-sample>.194){
         for(let i=trail.length-1;i>0;i--)trail[i].copy(trail[i-1]);
         trail[0].set(x+1.721*s,z+1.721*c,t,Math.min(1,(Math.abs(speed)+.201*Math.abs(q.motor))/5.673));
         sample=t
      }
   }
}
export const launchWater=`
    vec2 ke=p.xz-hullPose.xy;
    if(dot(ke,ke)<1000.){
       float u=abs(dot(ke,hullPose.wz*vec2(1.,-1.))),v=dot(ke,hullPose.zw);
       float s=hullMotion.x,gas=hullMotion.y;
       float r=length(ke);
       float d=length(vec2(u, .4*v));
       float band=d-.972;
       trough+=.91*(1.-smoothstep(.46,1.34,d));
       float hull=sin(band*17.-time*3.81)*exp(-3.15*abs(band));
       float bow=smoothstep(-2.718,-1.85,v)*(1.-smoothstep(-.97,.39,v))*s;
       float cut=u-.735-.432*(v+1.2);
       float spray=bow*exp(-6.11*abs(cut))*noise(ke*27.+time*1.34);
       curl+=.42*hull+spray;
       ridge+=.162*abs(hull)+spray*1.52;
       float wash=exp(-2.894*u)*smoothstep(2.27,2.78,v)*(1.-smoothstep(3.,7.5,v))*gas;
       ridge+=wash*(.4+1.4*noise(ke*8.266-time*3.));
       if(r<27.6){
          float ripples=0.,foam=0.;
          for(int j=0;j<16;j++){
             vec4 seg=launchTrace[j];
             float age=time-seg.z;
             if(seg.w>.038&&age>=0.&&age<3.4){
                float rad=length(p.xz-seg.xy);
                float sd=rad-(.868+age*1.932);
                float k=seg.w*(1.-smoothstep(.016,3.327,age));
                float wave=sin(12.*sd-.8*age)*exp(-1.54*abs(sd));
                ripples+=k*wave;
                foam=max(foam,k*smoothstep(.27,.86,wave)+.48*k*exp(-1.239*rad));
             }
          }
          curl+=.61*clamp(ripples,-1.,1.);
          ridge+=foam*noise(ke*13.+time);
       }
    }
`;
