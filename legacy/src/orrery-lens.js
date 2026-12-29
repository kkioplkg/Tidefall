// A real inspection rail, always outside the swept volume. Only the
// optical axis moves. The listener and the player's feet remain on 80.
import {shuttle,pivotHeight} from './aureole-plan.js';
import {summit} from './waterfront-plan.js';
const {cos,sin,max,min,tan,atan,atan2,hypot,PI}=Math;
const [X,Z]=summit.clock,H=summit.y,C=pivotHeight;
const D=PI/180;
const clamp=(x,l,h)=>max(l,min(x,h));
const diff=(u,v)=>atan2(sin(v-u),cos(v-u));
const signed=n=>(n<0?'−':'+')+Math.abs(n).toFixed(1)+'°';
export function orreryLens(model,p){
    const orbit=model.scene.userData.orbit;
    const lens={x:p.x,y:p.y,z:p.z,a:p.a,b:p.b,fov:57,scope:true,listener:{x:p.x,y:p.y,z:p.z,a:p.a,b:p.b}};
    const labels=['弧高','方位','风带','小卫星','相位珠','俯视','对天'];
    const startA=atan2(p.x-X,p.z-Z);
    // Every pose is a carriage bearing, distance and eye height, followed
    // by a local aim point and the vertical field of view in degrees.
    function view(i){
       const a=orbit.limbAt();
       switch(i){
         case 1:return [.239,5.567,3.53,1.325,C+.357,0,23];
         case 2:return [PI-a.bearing*.54,3.944,3.38,1.596*sin(a.bearing*.66),.506,-1.565,38];
         case 3:return [-.424,4.285,1.318,0,C,0,25];
         case 4:{
            const s=orbit.status().sat;
            const k=atan2(s[0],s[2]);
            return [k+.132,4.815,clamp(C+4.22*s[1],1.848,5.851),.95*s[0],C+.95*s[1],.95*s[2],17]
         }
         case 5:{
            const [x,y,z]=shuttle(a.phase);
            return [atan2(x,z)+.293,5.016,clamp(y+1.252,2.852,5.883),x,y,z,20]
         }
         case 6:return [.527,3.731,9.997,0,2.572,0,48];
         case 7:return [-a.bearing,7.83,2.136,0,3.518+2.29*a.height,0,68];
         default:return [startA,7.045,3.421,0,2.538,0,55]
       }
    }
    let cur=view(0),id=0,motion=null,spin=false,manual=false,zoom=1;
    function pose(){
       const [a,r,h,x,y,z,f]=cur;
       const u=r*sin(a),v=r*cos(a);
       lens.x=X+u;lens.y=H+h;lens.z=Z+v;
       const aim=atan2(u-x,v-z);
       lens.a+=diff(lens.a,aim);
       lens.b=atan2(y-h,hypot(u-x,v-z));
       const portrait=clamp(1/Math.max(.1,model.camera.aspect),1,2.646);
       lens.fov=clamp(2*atan(tan(f*D*.5)*portrait*zoom)/D,8,116);
       lens.listener.a=lens.a;lens.listener.b=lens.b
    }
    function preset(i){
       if(i<0||i>7)return;
       id=i;manual=false;spin=false;
       motion={t:0,from:cur.slice(),zoom}
    }
    function move(x,y){
       if(!x&&!y)return;
       motion=null;spin=false;manual=true;
       cur[0]+=x*1.252;
       cur[2]=clamp(cur[2]-y*3.735,.481,10.804);
       pose()
    }
    function wheel(delta){
       if(motion){cur=view(id);motion=null;zoom=1}
       zoom=clamp(zoom*Math.exp(clamp(delta,-210,210)*.00157),.16,2.515);
       pose()
    }
    function moving(){
       if(!spin)preset(0);
       spin=!spin;
       if(!spin)manual=true
    }
    function tick(dt){
       if(motion){
          const e=motion,u=min(1,e.t+=dt/1.064),k=u*u*(3-2*u),goal=view(id);
          cur=goal.map((v,i)=>e.from[i]+k*(i===0?diff(e.from[0],v):v-e.from[i]));
          cur[6]+=sin(PI*u)*min(34,Math.abs(diff(e.from[0],goal[0]))*16);
          zoom=e.zoom+(1-e.zoom)*k;
          if(u===1)motion=null
       }else if(spin)cur[0]+=dt*.226;
       else if(!manual)cur=view(id);
       pose()
    }
    pose();
    return {lens,labels,preset,tick,move,wheel,moving,work:true,floor:80,
       get spin(){return spin},get index(){return id},get motion(){return !!motion||spin},
       get title(){
          const a=orbit.limbAt(),az=(a.bearing/D+360)%360;
          return ['天台星仪','弧顶  '+signed(a.height/D),'方位  '+az.toFixed(1)+'°','奥洛斯风带','伴月  '+signed(orbit.status().moon),'七分钟一周','金塔上空','星仪与北天'][id]
       },
       get note(){
          return ['金针读弧高，底座蓝针指方位','金针越过零刻线时，行星露出上缘','蓝针从正北起，向东数角度','风带与天空取自同一个时刻','淡蓝光点追随另一颗卫星','轨道亮珠最高时，弧顶也最高','正北是望湖长桥','对照金塔北边的天际线'][id]
       }
    }
}
