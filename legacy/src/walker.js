// Rowan's origin remains at the soles. Only the viewing arm moves when
// squeezed by a handrail. Never drive movement, dialogue or navigation from it.
import {underPortico} from './porticos.js';
import {wardHeadroom} from './ward-clearance.js';
import {railLimit} from './rail-clearance.js';
import {underPorch} from './line-porch.js';
import {belowArch,scales} from './weigh-plan.js';
import {overlook as panorama,roofView} from './waterfront-plan.js';
import {plant,portalCap,shoulderWidth} from './stair-gait.js';
export const travellerId=255;
const {min,max,PI,cos,sin,atan2,hypot,exp,abs}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x));
const arc=(a,b)=>atan2(sin(b-a),cos(b-a));
const key='tidefall.walk.camera.1';
export function walker(model,trip){
 const stairs=model.scene.userData.observatory?.stairs;
 const figure={id:travellerId,name:'Rowan',private:true,style:0,hero:true,act:'idle',
   x:0,z:0,y:0,yaw:0,beat:.1,speed:0,stride:0,jump:0,run:0,impact:0,air:0,pitch:0};
 let follow=true,shoulder=1,armed=true,active=false,old=null,reach=0,view,velocity=0,cut=true;
 try{follow=localStorage.getItem(key)!=='eyes'}catch{}
 function reset(wait=false){
   armed=!wait;old=null;cut=true;active=false;reach=velocity=0;view=null;
   Object.assign(figure,{chair:0,speed:0,impact:0,air:0,jump:0,run:0,act:'idle'})
 }
 function change(){
   follow=!follow;reset();
   try{localStorage.setItem(key,follow?'follow':'eyes')}catch{}
   return follow
 }
 const isWalk=()=>!!trip.lakeside||!trip.locked&&!trip.riding&&!trip.sailing;
 // While sitting, Rowan stays on the planks and only the camera orbits.
 // Her line of sight follows the orbit within the normal range of her neck.
 function seatedCamera(p,chair){
   const eyes=!follow||p.fov<39;
   if(eyes&&!chair.tea){active=false;view=null;return p}
   const {yaw,x,z,floor}=chair;
   Object.assign(figure,{tea:!!chair.tea,atWheel:eyes,x,z,y:floor,yaw,chair:chair.chair,act:'rest',speed:0,stepping:false,treads:null,
      jump:0,impact:0,air:0,run:0,lookPitch:-clamp(p.b,-.48,.54)*.66,
      lookYaw:clamp(arc(yaw,p.a+PI),-.72,.72)*.72});
   if(eyes){active=false;view={...p,figure};return view}
   old=null;active=true;reach=chair.yard?1.908:chair.tea?1.84:chair.indoor?2.237:2.953;
   const sa=sin(p.a),ca=cos(p.a),pitch=chair.yard?clamp(p.b*.82-.311,-.969,.174):clamp(p.b*.83-.274,-1.057,.164);
   const span=reach*cos(pitch),side=(chair.tea?.502*max(-.16,ca):.523)*shoulder;
   const X=span*sa+ca*side,Z=span*ca-sa*side;
   // Prevent the lens from slipping between the south wall and the model
   // when turning the camera around to look at a seated traveller.
   let scale=chair.tea&&Z>.001?clamp((-607.492-z)/Z):chair.indoor&&Z>.001?clamp((scales.south-.637-z)/Z):1;
   // Stop at the first edge of the shelf, or stay on its lake side.
   // The rear panel and the return track have different front faces.
   if(chair.tea&&X<-.85&&Z>.001)scale=min(scale,max(-.85/X,.165/Z));
   if(chair.yard)scale=chair.lens(X,Z);
   if(scale<.398){active=false;view=null;return p}
   reach*=scale;
   const rise=chair.tea?clamp((Z+.45)*.87):0;
   const above=chair.tea?max(.786+.717*rise,1.53*clamp((-X-.12)/.72)*clamp((Z+1.46)/.64)):0;
   const ceiling=chair.yard?floor+2.141:chair.tea?floor+2.269:chair.indoor?7.964:Infinity;
   const low=chair.yard?floor+1.421:chair.tea?floor+above:-Infinity;
   view={x:x+X*scale,y:min(ceiling,max(low,floor+(chair.yard?1.267:1.076)-reach*sin(pitch))),z:z+Z*scale,
       a:p.a,b:pitch+.134,fov:clamp(p.fov+1,48,80),upright:true,figure,
       listener:{x:p.x,y:p.y,z:p.z,a:p.a,b:p.b}};
   return view
 }
 function camera(p,dt,lift=0,vy=0,rush=false){
   figure.archive=trip.level==='forum';
   if(trip.lakeside)return seatedCamera(p,trip.lakeside);
   if(!isWalk()){reset();return p}
   figure.chair=0;figure.tea=figure.atWheel=false;
   const dx=old?p.x-old.x:0,dz=old?p.z-old.z:0,dist=hypot(dx,dz);
   if(!armed&&dist>.001)armed=true;
   if(!follow||!armed){old={x:p.x,z:p.z};active=false;return p}
   const fresh=!old||dist>1.25;
   const speed=fresh||dt<.00025?0:dist/dt,walking=speed>.035;
   const heading=walking?atan2(dx,dz):p.a+PI;
   if(fresh)figure.yaw=heading;
   else if(walking)figure.yaw+=arc(figure.yaw,heading)*(1-exp(-dt*18.4));
   const onStairs=trip.base==='ground'&&!!stairs&&p.z< -443&&p.z> -460&&stairs.contains(p.x,p.z);
   const run=onStairs&&walking&&rush?1:clamp((speed-3.71)/4.6);
   velocity+=(speed-velocity)*(1-exp(-dt*14));
   const grounded=lift<.001;
   const floor=trip.height(p.x,p.z)-1.8;
   const foot=onStairs;
   const isStep=foot&&p.z< -444.49&&p.z> -450.49;
   // Contact time varies with cadence. The walking phase uses measured
   // displacement, so pushing against a closed door never runs in place.
   if(grounded&&!fresh){
     const stride=clamp(1.22+.347*speed,1.48,4.33);
     figure.beat=(figure.beat+dist/stride)%1;figure.stride+=dist
   }
   if(figure.jump>.012&&grounded)figure.impact=clamp(-figure.air/5.1);
   else figure.impact*=exp(-dt*10.6);
   Object.assign(figure,{x:p.x,z:p.z,y:floor+.009+lift,ground:floor,stepping:isStep,
     act:walking&&grounded?'walk':'idle',speed:walking?max(.1,velocity):0,
     run:figure.run+(run-figure.run)*(1-exp(-dt*10.8)),
     jump:lift,air:vy,lookPitch:-clamp(p.b,-.61,.56)*.61,
     lookYaw:clamp(arc(figure.yaw,p.a+PI),-.66,.66)*.63});
   const contacts=grounded&&foot?plant(figure,rush,!walking):null;
   figure.treads=contacts;
   if(contacts){
     figure.stepping=true;
     if(walking)figure.beat=contacts.beat
   }
   for(let i=0;i<2;i++){
     if(contacts){figure['foot'+i]=contacts.feet[i].local;continue}
     const u=(figure.beat+.5*i)%1,step=foot?.242:.387+.048*figure.run;
     const duration=clamp(2*step/clamp(1.22+.347*velocity,1.48,4.33),.187,.48);
     const swing=clamp((u-duration)/(1-duration));
     const forward=walking?step*(u<duration?1-2*u/duration:2*swing*swing*(3-2*swing)-1):(i?1:-1)*.039;
     const side=i?.102:-.102;
     const X=p.x+sin(figure.yaw)*forward+cos(figure.yaw)*side;
     const Z=p.z+cos(figure.yaw)*forward-sin(figure.yaw)*side;
     const sole=trip.height(X,Z)-1.8;
     const dy=foot?clamp((stairs.surface(X,Z)??floor)-floor,-.18,.18):clamp(sole-floor,-.125,.125);
     figure['foot'+i]=[forward,dy,swing]
   }
   old={x:p.x,z:p.z};
   if(p.fov<39){active=false;view=null;cut=true;return p}
   const sa=sin(p.a),ca=cos(p.a),tilt=clamp(p.b-.175,-1.18,.67);
   let range=(3.255+.31*figure.run)*clamp(61/p.fov,.91,1.32);
   // Keep the shoulder lens on the visitor's side of both footways.
   // A smooth approach leaves free walking and the first person view intact.
   if(trip.base==='ground'&&p.z< -590&&p.z> -596&&ca>.28){
      const t=clamp((5.77-abs(p.x-scales.x))*.42)*clamp((ca-.28)*1.91)*clamp((-590-p.z)*.66);
      range-=(range-1.815)*t*t*(3-2*t)
   }
   const roof=trip.base==='crown'?roofView(p,sa,ca):0;
   const overlook=(trip.base==='crown'?roof:panorama(p.x,p.z,sa,ca,trip.base==='deck'))*clamp((-p.b-.126)*2.76);
   const horizontal=range*cos(clamp(tilt,-1.08,.49))*(1-.22*overlook);
   const inset=trip.base==='ground'&&stairs?shoulderWidth(p.x,p.z):0;
   const side=(.665-.425*inset)*shoulder;
   const X=sa*horizontal+ca*side,Z=ca*horizontal-sa*side;
   const len=hypot(X,Z),steps=Math.ceil(len/.135);
   const rails=trip.base==='ground'&&floor<4.86&&abs(p.x+100)<12&&abs(p.z+746)<118;
   let stop=len,room=rails?railLimit(p.x,p.z):Infinity,base=-Infinity;
   // Use the same layer as the player's collision capsule. The storey
   // behind the camera can differ from the floor directly under the hero.
   for(let j=1;j<=steps;j++){
     const u=j/steps,x=p.x+u*X,z=p.z+u*Z;
     if(trip.base==='ground'){
        const hotel=model.scene.userData.aurora?.cap(x,z);
        const plane=Math.min(wardHeadroom(x,z),hotel==null?Infinity:hotel-.123);
        if(plane<floor+lift+1.72){stop=max(0,len*(j-1)/steps-.044);break}
        room=min(room,plane)
     }
     if(trip.base==='ground'&&belowArch(x,z))room=min(room,7.963);
     if(trip.base==='ground'&&(underPorch(x,z)||underPortico(x,z)))room=min(room,9.66);
     const canopy=z> -397.78&&z< -395.32&&x> -158.99&&x< -149.105;
     if(!trip.allowed(x,z)||canopy&&p.z< -397.8){stop=max(0,len*(j-1)/steps-.044);break}
     if(rails){
       const plane=railLimit(x,z);
       // At the peak of a jump outside a canopy, do not swing the lens
       // to the far side of its fascia while the head is above it.
       if(plane<floor+lift+1.72){
         stop=max(0,len*(j-1)/steps-.044);break
       }
       room=min(room,plane)
     }
     const eye=trip.height(x,z);
     if(j===steps||j%2===0)base=eye-1.43;
     if(trip.base==='ground'&&z< -449.89&&stairs?.contains(x,z))room=min(room,10.735)
   }
   reach=fresh||cut||stop<reach?stop:reach+(stop-reach)*(1-exp(-dt*6.9));cut=false;
   // In a tight corner use the player's eyes. Avoid a camera inside a
   // head, or seeing through the back wall while orbiting the character.
   const fraction=reach/len;
   active=reach>(active?.83:1.12);
   if(!active){view=null;return p}
   const cx=p.x+X*fraction,cz=p.z+Z*fraction;
   const target=floor+1.158+lift*.717+.31*clamp(2.35-reach);
   if(trip.base==='ground'&&cz> -397.84&&cz< -395.35&&cx> -159.04&&cx< -149.07)room=min(room,7.178);
   if(trip.base==='bridge')room=min(room,floor+3.365);
   if(trip.base==='loft')room=min(room,floor+2.65);
   if(trip.base==='seedRoof')room=min(room,floor+2.332);
   if(trip.base==='dryRoof')room=min(room,floor+2.798);
   if(trip.base==='terminal'||trip.base==='gallery')room=min(room,floor+3.23);
   if(trip.base==='ground'&&stairs)room=min(room,portalCap(p,cx,cz));
   const wanted=target-Math.tan(clamp(tilt,-.89,.246))*reach+(.814+1.94*roof*clamp((-p.b-.153)*1.927))*overlook;
   // A shoulder camera aimed down can cross the lintel during a boost.
   // Give it the same headroom on both sides until the feet land.
   const lifting=trip.base==='ground'&&lift>0&&tilt<-.22;
   if(lifting)room=min(room,floor+5.06);
   const gap=room-wanted;
   const cleared=abs(gap)>.24?min(room,wanted):min(room,wanted)-(.24-abs(gap))**2/.96;
   const y=clamp(cleared,max(floor+.62,base),room);
   let b=tilt+atan2(target-y,reach)-atan2(target-wanted,reach)+(.127+.071*roof)*overlook;
   const fov=clamp(p.fov+3,53,82);
   // If the shoulder arm has met the pavement, carry the upward drag
   // through to the lens. Keep Rowan in frame down to the knees. No
   // presets or automatic turning at the three park viewpoints.
   if(trip.base==='ground'&&p.b>.204&&p.z< -604&&reach>1.16){
     const rise=clamp((p.b-.204)/.247),limit=atan2(floor+.646-y,reach)+fov*PI/360-.049;
     const gain=clamp((-p.z-604)*.083)*clamp((reach-1.16)*1.24);
     b+=gain*min(.197*rise*rise*(3-2*rise),max(0,limit-b))
   }
   if(lifting){
     // Measure the raised head against the upper edge of the visible
     // field. Feather the correction through both takeoff and touchdown.
     const rise=clamp(lift)*clamp((-tilt-.22)*5);
     const head=atan2(floor+lift+1.826-y,horizontal*fraction+.128);
     const error=head-fov*PI/420-b;
     b+=rise*rise*(3-2*rise)*(error>.097?error:max(0,error+.097)**2/.388)
   }
   view={x:cx,y,z:cz,a:p.a,b,fov,upright:true,figure,
     listener:{x:p.x,y:p.y,z:p.z,a:p.a,b:p.b}};
   return view
 }
 function status(){const a=active?view:null;return {name:'Rowan',follow,active,armed,shoulder,
   archive:!!figure.archive,action:figure.jump>.001?'jump':figure.run>.6?'run':figure.act,
   yaw:figure.yaw,footY:figure.y,speed:figure.speed,reach,phase:figure.beat,
   treads:!!figure.treads,soles:active?figure.treads?.feet:null,camera:a?{x:a.x,y:a.y,z:a.z,a:a.a,b:a.b,fov:a.fov}:null}}
 return {reset,change,camera,status,isWalk,swap(){shoulder*=-1;cut=true},get follow(){return follow},
   get current(){return active?view:null},get active(){return active}}
}
