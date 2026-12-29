// Survey of the existing lifts. All placement in plan is projected from
// the real wall endpoints rather than estimated from the opening image.
export const BLUE=7.82,BRIDGE=31.28,FORUM=234.6,DECK=242.42;
export const clamp=t=>Math.min(1,Math.max(0,t));
export const smooth=t=>(t=clamp(t),t*t*(3-2*t));
export const ease=(x,a,b)=>smooth((x-a)/(b-a));
export const mix=(a,b,t)=>a+(b-a)*t;
export const lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
export function frame(origin,T){
  const [x,z]=origin,[tx,tz]=T,nx=-tz,nz=tx;
  const angle=Math.atan2(nx,nz);
  return {x,z,tx,tz,nx,nz,angle,
    at:(u,s)=>[x+u*tx+s*nx,z+u*tz+s*nz],
    from:(X,Z)=>[(X-x)*tx+(Z-z)*tz,(X-x)*nx+(Z-z)*nz]};
}
export function axis(a,b){
  const x=b[0]-a[0],z=b[1]-a[1],w=Math.hypot(x,z);
  return {...frame(lerp(a,b,.5),[x/w,z/w]),a,b,w};
}
function shaft(tower,i){
  const pick=j=>[tower.hull[j].lo[0],tower.hull[j].lo[2]];
  return axis(pick(i),pick(i+1));
}
export function atSegment(axes,u,a,b){
  const left=axes.from(...a)[0],right=axes.from(...b)[0];
  return lerp(a,b,(u-left)/(right-left));
}
function inside(x,z,loop,pad){
  let result=false;
  for(let i=0,j=loop.length-1;i<loop.length;j=i++){
    const [X,Z]=loop[i],[p,q]=loop[j];
    const u=X-p,v=Z-q;
    if((Z>z)!==(q>z)&&x<p+u*(z-q)/v)result=!result;
    const f=clamp(((x-p)*u+(z-q)*v)/Math.max(.0001,u*u+v*v));
    if((x-p-u*f)**2+(z-q-v*f)**2<pad*pad)return false;
  }
  return result;
}
// One survey drives the drawn steps, manual walking, lift hand-off and camera.
// The landing passes over two barriers. The electrical room underneath stays solid.
export const steps={X:-156.44,Z:-444.55,H:4.6,n:18,run:5.72};
function approach(gate){
  const {X,Z,H,run,n}=steps,top=Z-run;
  const p=gate.at(-1.412,4.273),q=gate.at(1.412,4.273);
  const loop=[[X-1.522,top],[X+1.522,top],[-155.35,-456.42],q,p,[-158.532,-457.088]];
  // Include the last tread in the polygon so its safety margin never seals the seam.
  const path=[[X-1.522,top+.88],[X+1.522,top+.88],...loop.slice(2)];
  function contains(x,z){
    if(z>Z+.63||z< -459.2||x<X-2.7||x>X+1.6)return false;
    if(z>=top)return Math.abs(x-X)<(z>Z-.61?1.007:1.047);
    return inside(x,z,path,.465)
  }
  const surface=(x,z)=>contains(x,z)?mix(H,BLUE,clamp((Z-z+.5*run/n)/run)):null;
  const dock=gate.at(0,5.61);
  const near=(x,z)=>z< -454.89&&contains(x,z);
  const cap=(x,z)=>!contains(x,z)?null:z>Z-.46?.912:z<top?1.021:1.22;
  return {loop,contains,surface,cap,near,dock}
}
export function hall(level,loop){
  const fixed=[];
  const rect=(axes,u,s,w,d)=>fixed.push([axes,u,s,w/2+.317,d/2+.317]);
  const item=(x,z,w,d,angle=0)=>rect(frame([x,z],[Math.cos(angle),-Math.sin(angle)]),0,0,w,d);
  function allowed(x,z){
    if(!Number.isFinite(x+z)||!inside(x,z,loop,.543))return false;
    for(const [f,u,s,w,d] of fixed){
      const [a,b]=f.from(x,z);
      if(Math.abs(a-u)<=w&&Math.abs(b-s)<=d)return false;
    }
    return true;
  }
  return {y:level,eye:level+1.8,loop,rect,item,allowed};
}
function stop(xz,y,radius,a,b=.018){return {x:xz[0],z:xz[1],y:y+1.8,radius,a,b}}
// Constant speed at cruise and parabolic ramps. No time integration, so a
// recorded shot and a reversed route pass exactly the same landing gates.
function travel(t,r=.153){
  t=clamp(t);
  return (t<r?.5*t*t/r:t>1-r?1-r-.5*(1-t)*(1-t)/r:t-.5*r)/(1-r);
}

function lift(i,f,bottom,top,landing=DECK){
  const cold=i===0;
  const seconds=cold?12.4:20.8;
  const low=cold?BLUE:BRIDGE,high=cold?BRIDGE:landing;
  const front=cold?3.85:4.08,center=cold?2.681:2.79;
  const board=cold?.423:.155,rise=cold?.478:.195,land=cold?.811:.829;
  const depart=cold?.869:.879;
  const begin=cold?[.218,.315]:[.012,.063];
  function state(t){
    const height=mix(low,high,travel((t-rise)/(land-rise),cold?.182:.131));
    const entry=ease(t,...begin)*(1-ease(t,board,board+.035));
    const exit=ease(t,land,depart)*(1-ease(t,.976,1));
    return {height,entry,exit};
  }
  function ride(u,up=true){
    const t=clamp(up?u:1-u);
    let {height}=state(t),XZ=f.at(0,center),a,b,fov=62;
    const offset=cold?3.462:3.522;
    if(t<board){
      const w=travel(t/board,cold?.14:.216);
      if(cold){
        const z=mix(bottom.z,XZ[1],w);
        const turn=ease(z,-453.18,-458.62);
        XZ=[mix(bottom.x,f.at(0,(z-f.z)/f.nz)[0],turn),z];
        const slope=clamp((-444.55-z)/5.72);
        height=mix(4.6,BLUE,slope);
      }else XZ=f.at(0,mix(6.56,center,w));
    }else if(t>depart){
      XZ=f.at(0,mix(center,-offset,travel((t-depart)/(1-depart),.203)));
    }
    if(cold){
      if(up){
        a=-.38*ease(t,.17,.346)-2.577*ease(t,.356,.607)+2.577*ease(t,.662,.909)+.634*ease(t,.93,1);
        b=.194+.122*ease(t,.01,.12)-.286*ease(t,.146,.286)-.161*ease(t,.377,.669)+.153*ease(t,.74,.945);
      }else{
        a=2.761+.393*ease(t,.31,.114);
        b=-.057-.246*ease(t,.352,.207)+.252*ease(t,.116,.0);
      }
    }else{
      // The central, unobstructed part of the gold ascent looks over the
      // complete river. Only turn towards the inner doors as they open.
      const cruise=ease(t,.635,.777);
      a=up?.241-3.056*ease(t,.096,.277)+3.056*ease(t,.709,.89)+.907*ease(t,.939,1):-2.814-.084*ease(t,.65,.275);
      b=up?.031-.079*ease(t,.126,.243)-.352*ease(t,.27,.693)+.396*ease(t,.748,.873):
        -.045-.384*ease(t,.24,.622)*(1-ease(t,.777,.94));
      fov+=3.6*ease(t,.211,.398)*(1-cruise);
    }
    return {x:XZ[0],y:height+1.8,z:XZ[1],a,b,fov};
  }
  return {bottom,top,seconds,ride,state,axis:f,low,high,front,center,board,rise,land,depart};
}
// The inner doors are shared by the council chamber and the gallery.
// A short local ride both boards and leaves through the rear of the car.
function galleryLocal(car){
  const {axis:f,center}=car;
  function state(t){
    const entry=0,exit=ease(t,.012,.063)*(1-ease(t,.251,.309))+ease(t,.663,.724)*(1-ease(t,.955,1));
    return {entry,exit,height:mix(FORUM,DECK,travel((t-.321)/.332,.27))}
  }
  function ride(u,up){
    const t=up?u:1-u;
    const s=mix(-3.522,center,travel(u/.25,.21)*(1-travel((u-.723)/.277,.21)));
    const [x,z]=f.at(0,s);
    const a=f.angle-Math.PI+Math.PI*ease(u,.31,.686)+.895*ease(u,.893,1);
    return {x,z,y:state(t).height+1.8,a,b:-.035-.15*Math.sin(u*Math.PI),fov:63}
  }
  return {axis:f,seconds:7.38,state,ride}
}
export function planObservatory(towers){
  const M=towers.find(q=>q.name==='meridian'),S=towers.find(q=>q.name==='sapphire');
  const blue=shaft(S,2),gold=shaft(M,7);
  const a=gold.at(0,4.27),b=[-158.58,-476.87];
  const L=Math.hypot(a[0]-b[0],a[1]-b[1]);
  const path=frame(a,[(b[1]-a[1])/L,(a[0]-b[0])/L]);
  const width=2.342;
  const rear1=shaft(S,7),rear2=shaft(S,8);
  const left=atSegment(path,-width,rear2.a,rear2.b);
  const right=atSegment(path,width,rear1.a,rear1.b);
  const gateLeft=atSegment(path,-width,gold.at(-3,4.27),gold.at(3,4.27));
  const gateRight=atSegment(path,width,gold.at(-3,4.27),gold.at(3,4.27));
  const lobby=[left,[-162.12,-476.31],[-162.12,-468.45],blue.at(-1.87,0),
    blue.at(1.87,0),[-151.76,-467.226],[-151.76,-472.87],[-154.739,-475.673],right];
  const bridge=hall(BRIDGE,[...lobby,gateRight,gateLeft]);
  const west=shaft(M,4),east=shaft(M,5),returnWall=shaft(M,3);
  const start=lerp(west.a,west.b,.091),end=lerp(east.a,east.b,.946);
  const balcony=Array.from({length:11},(_,j)=>{
    const q=lerp(start,end,j/10);
    q[1]+=1.847*(1-(j/5-1)**2);
    return q;
  });
  const room=[[-189.78,-532.752],[-188.732,-530.651],start,...balcony.slice(1),
    [-173.276,-529.23],gold.at(-2.734,0),gold.at(2.736,0),[-165.98,-532.718],
    [-165.98,-542.87],[-169.19,-546.08],[-186.644,-546.08],[-189.78,-542.944]];
  const deck=hall(DECK,room);
  const galleryAllowed=deck.allowed;
  // The door clears the two cabinets. The raised path is continuous from
  // the listening room, through the notch in the second tower to the bow.
  deck.allowed=(x,z)=>{
     if(z> -544.91)return galleryAllowed(x,z);
     if(z>= -546.8&&Math.abs(x+179.717)<.558)return true;
     if(z> -546.08)return galleryAllowed(x,z);
     return !!deck.gangway?.(x,z)
  };
  // The north reading room follows the return faces of the original hull.
  // Both inhabited floors end on the same observation car, 2 storeys apart.
  const bay=Array.from({length:4},(_,k)=>[M.hull[13+k].lo[0],M.hull[13+k].lo[2]]);
  const north=[lerp(bay[0],bay[1],.046),bay[1],bay[2],lerp(bay[2],bay[3],.934)];
  const forum=hall(FORUM,[
    [-194.22,-535.36],[-190.24,-532.14],...room.slice(2,17),
    [-165.98,-546.34],[-169.26,-551.86],...north,[-193.06,-553.1],[-194.22,-551.23]
  ]);
  const rides=[
    lift(0,blue,stop([-156.44,-443.12],4.6,2.12,0,.194),stop(blue.at(0,-3.462),BRIDGE,2.15,.254)),
    lift(1,gold,stop(gold.at(0,6.56),BRIDGE,2.3,.241),stop(gold.at(0,-3.522),DECK,2.16,1.148))
  ];
  const service=galleryLocal(rides[1]);
  const civic=lift(1,gold,rides[1].bottom,stop(gold.at(0,-3.522),FORUM,2.33,1.148),FORUM);
  const clips=[];
  const add=(name,i,lo,hi,u=0,v=1)=>clips.push({name,i,lo,hi,u,v});
  add('sapphire',2,BRIDGE,BRIDGE+3.11,.5-1.136/blue.w,.5+1.136/blue.w);
  add('sapphire',7,BRIDGE,BRIDGE+4.193,(right[0]-rear1.a[0])/(rear1.b[0]-rear1.a[0]),1);
  add('sapphire',8,BRIDGE,BRIDGE+4.193,0,(left[0]-rear2.a[0])/(rear2.b[0]-rear2.a[0]));
  add('meridian',7,FORUM,DECK+3.114,.5-1.21/gold.w,.5+1.21/gold.w);
  add('meridian',4,FORUM,DECK+7.472,.091,1);
  add('meridian',5,FORUM,DECK+7.472,0,.946);
  add('meridian',13,FORUM,DECK+5.17,.046,1);
  add('meridian',14,FORUM,DECK+5.17);
  add('meridian',15,FORUM,DECK+5.17,0,.934);
  const clip=(name,i)=>clips.find(p=>p.name===name&&p.i===i);
  const people=[];
  const person=(name,style,hall,[x,z],yaw,note,chair,end)=>{
    const q={name,style,base:style,hall,x,y:hall==='bridge'?BRIDGE:DECK,z,yaw,note};
    if(chair)q.chair=chair;
    if(end)q.end=end;
    people.push(q);
  };
  const groundBlock=[-158.14,-154.74,-450.95,-444.53];
  // Set the ocular to standing eye level. 'outside' lies on the optical
  // axis, just past the glazing, for a view unobstructed by reflections.
  const scopes=[[-184.971,-529.05,.331,-.354,1.604],[-176.996,-528.18,.325,-.54,1.48]]
    .map(([x,z,r,b,d])=>{
      const at=s=>({x:x+s*Math.sin(r),z:z+s*Math.cos(r),y:deck.eye+(s+.324)*Math.tan(b)});
      return {...at(-1.02),y:deck.eye,a:r-Math.PI,b,radius:1.57,
        ocular:at(-.324),lens:at(.32),outside:at(d),mount:at(0)};
    });
  const api={halls:{bridge,deck,forum},north,service,civic,rides,groundBlock,people,scopes,stairs:approach(blue)};
  const atrium=towers.find(q=>q.name==='atrium');
  return {atrium,blue,gold,path,L,width,lobby,balcony,gateLeft,gateRight,bridge,deck,forum,north,
    person,rides,clip,clips,api};
}

