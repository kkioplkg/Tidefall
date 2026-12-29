// Mix the local key light per resident, then compute its directional
// contribution against the actual garment, hair and face normals.
import * as T from 'three';
const warm=0xffb26c, ice=0x8bcaff;
export function practicals(scene){
 const lamps=[];
 function bulb(x,y,z,c,e,r){
    const k=new T.Color(c);
    lamps.push([x,y,z,k.r*e,k.g*e,k.b*e,r*r]);
 }
 for(const shop of scene.userData.shops){
   if(Math.abs(shop.nx)!==1||!shop.cn)continue;
   const colors=[0xb88cff,0xb2ff55,0xff427e,ice,0xff974c,ice,ice,0x65e7ff,0xff7431,ice,0xffb462];
   bulb(shop.x+.96*shop.nx,3.28,shop.z,colors[shop.id]||ice,1.74,9.7);
   if(shop.open)bulb(shop.x-1.66*shop.nx,2.67,shop.z,shop.id===4?warm:ice,.96,4);
 }
 for(let i=-8;i<8;i++)bulb(i*18+9,4.91,2.12,warm,2.61,11);
 // Warm task light and the cobalt test lamp at Ivor's repair bench.
 bulb(-217.98,18.249,-609.62,0xffcc8d,1.99,3.25);
 bulb(-219.87,18.516,-608.07,0x76d6f2,.814,3.17);
 bulb(-19.12,3.37,18.41,0x779aff,2.48,6.75);
 bulb(-18.95,3.38,21.47,0xff407c,2.92,6.55);
 bulb(-14.66,2.72,22.4,0xff955c,1.82,4.9);
 bulb(-15.01,2.32,17.32,0xff775e,1.27,4.43);
 bulb(11.61,2.83,10.39,warm,2.35,6);
 bulb(-12.55,2.67,10.68,0xffcd94,2.17,6);
 bulb(-152.19,7.481,-396.65,0xffce88,2.02,4.63);
 bulb(-155.27,6.728,-395.57,0xff8343,1.17,3.47);
 bulb(-142.98,6.573,-396.31,0x5cffe0,1.15,6.3);
 for(let x of [-215.62,-209.1,-206.1,-201.34])bulb(x,7.71,-408.414,0xffc983,2.02,5.51);
 for(let x of [-177,-122]){
   for(let s of [-1,1]){
    bulb(x+s*1.49,7.5,-405.72,x===-122?ice:warm,1.17,6.1);
    bulb(x+s*5.7,8.23,-411.93,warm,2.21,10);
   }
 }
 for(let x=-210;x< -56;x+=15.5){
   bulb(x,8.16,-427.38,warm,2.54,13);bulb(x-1.6,8.16,-412.63,ice,2.67,13);
 }
 for(let x of [-112,-117,-122,-127,-132]){
   bulb(x,16.33,-404.1,warm,1.15,5.34);
   bulb(x,16.21,-435.2,0xffc885,1.48,6.25);
 }
 for(let z=-410;z>-430;z-=4.6)bulb(-119.51,16.23,z,ice,.89,5);
 if(scene.userData.supper){
   bulb(10.41,2.52,109.27,0xffc890,1.55,3.19);
   bulb(9.28,2.01,109.25,0x76b8ff,.9,4.09);
   bulb(13.78,2.83,107.41,0xff9c66,1.61,5.18);
   bulb(14.91,2.24,105.57,0x86ccff,.97,3.25);
 }
 if(scene.userData.terminal){
   for(const s of [-1,1]){
     for(const y of [10.78,16.78]){
       bulb(7.146*s,y,132.668,s===1?0xffc183:ice,1.682,5.16);
       bulb(7.64*s,y,151.06,warm,1.411,6.38);
       bulb(5.87*s,y,155.43,0x8aceff,1.364,4.511);
     }
   }
   bulb(-8.936,10.49,134.079,0xffb765,1.44,4.13);
   bulb(7.682,16.502,134.52,0xffc784,1.52,2.982);
   bulb(-1.672,11.367,140.771,0x8bdef1,1.399,7.3);
 }
 for(const f of scene.userData.atlasCity?.roofCourt?.list||[]){
   const spot=(u,y,v,c,E,r)=>{const [x,z]=f.position(u,v);bulb(x,f.y+y,z,c,E,r)};
   spot(1.641,2.871,-2.526,f.west?0xffce95:0xfce2b2,1.873,4.284);
   spot(f.stairsU+.168,2.311,f.stairsV+1.824,0xffe5b1,1.569,3.914);
   spot(3.951,3.124,.314,f.west?0x8caafe:0x86fcb8,.938,4.27)
 }
 for(const post of scene.userData.atlasCity?.boxes||[]){
   const {deskX:x,y,deskZ:z,n}=post;
   bulb(x-.64,y+2.021,z+.281,n?0xa5dbfd:0xffc488,1.11,2.54)
 }
 if(scene.userData.observatory){
   bulb(-168.67,244.812,-621.99,0xffd493,2.183,3.815);
   bulb(-165.996,244.062,-621.968,0xffab62,.397,2.468);
   bulb(-156.42,34.35,-469.57,ice,1.62,7.1);
   bulb(-159,34.07,-474.56,0xffc87b,1.58,5.2);
   for(let u=0;u<10;u++)bulb(-158.83-u*.977,34.54,-477-u*4.78,u<6?ice:warm,1.76,6.6);
   bulb(-177.1,245.04,-542.89,0xffb35f,1.77,4.8);
   bulb(-180.332,245.097,-532.078,0xffd9a8,1.57,3.55);
   bulb(-184.19,245.53,-529.24,ice,1.25,6.3);
   bulb(-175.1,245.817,-531.74,warm,1.61,5.6);
   bulb(-176.71,245.71,-536.54,0xffc07d,1.9,6.83);
 }
 // The hotel arcade is a broad source. Project each resident onto the
 // nearby run of windows, including at the ends of the terrace. Only the
 // existing portrait-light row changes, never the scene's light count.
 const yaw=.116,C=Math.cos(yaw),S=Math.sin(yaw);
 // Three opal pendants and the reading light on the clock pier.
 // The glass vault still returns some light on a bright afternoon.
 const postStart=lamps.length;
 for(const x of [105.188,113.527,121.866])bulb(x,1.562,-239.177,0xffd295,1.43,6.18);
 bulb(109.36,1.718,-240.662,0xffdca7,1.51,5.152);
 return (dst,k,x,y,z)=>{
   let a=0,b=0,c=0,r=0,g=0,f=0,sum=0;
   for(let i=0;i<lamps.length;i++){
     if(i===postStart&&(x<99||x>129||z< -246||z> -233||y>2))break;
     const p=lamps[i],dx=p[0]-x,dz=p[2]-z,dy=p[1]-y;
     if(Math.abs(dx)>15||Math.abs(dz)>15||dy<.06||dy>6)continue;
     const d=dx*dx+dz*dz+dy*dy;
     if(d>=p[6])continue;
     const weight=i<postStart?1:(scene.userData.innPortraitLight??1)+.317*(scene.userData.solar?.day??0);
     const w=weight*(1-d/p[6])**2/(1+d*.136);
     const power=w*Math.max(p[3],p[4],p[5]);
     a+=dx*power;b+=dy*power;c+=dz*power;sum+=power;
     if(i>=postStart){
       // A portion returns from the cream platform and the carriage-side
       // glass. Preserve the light's colour and avoid a hard top shadow.
       const reflected=power*.411;
       a+=reflected*.794;b-=dy*reflected;c+=reflected*1.218
     }
     r+=p[3]*w;g+=p[4]*w;f+=p[5]*w;
   }
   if(scene.userData.innCast&&z< -235&&z> -272&&x>74&&x<150&&y<4.1){
     const u=(x-113)*C+(z+268)*S,v=(z+268)*C-(x-113)*S;
     const fade=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));
     const power=Math.max(0,scene.userData.innPortraitLight??1)*fade((34-Math.abs(u))/6)*
        fade((26.8-v)/8.3)*fade((4.1-y)/3.12)*fade((v+.7)/3.7);
     if(power>0){
       // The closest stone pier screens part of the amber light.
       const diffuse=power*(.76+.067*Math.cos(u*1.1047))/(1+.0036*(v-5)*(v-5));
       const dx=(-.264*u+1.375*Math.sin(-u*1.1047)),dz=Math.min(-1,3.9-v);
       a+=(dx*C-dz*S)*diffuse;c+=(dx*S+dz*C)*diffuse;
       b+=(3.33-y)*diffuse;sum+=diffuse;
       r+=diffuse;g+=.578*diffuse;f+=.294*diffuse
     }
   }
   const influence=Math.min(1,sum*3),q=influence/Math.max(.00001,sum);
   dst[k]=x+a*q-1.8*(1-influence);dst[k+1]=y+b*q+3.6*(1-influence);
   dst[k+2]=z+c*q+1.5*(1-influence);dst[k+3]=influence;
   dst[k+4]=r;dst[k+5]=g;dst[k+6]=f;dst[k+7]=1;
 };
}
