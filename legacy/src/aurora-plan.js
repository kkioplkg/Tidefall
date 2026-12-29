// All dimensions in metres in the existing riverHotel() frame. +Z faces
// the water. Each tread and its analytic walk surface use the same run.
import {mailSpace,postSpot} from './quay-mail-plan.js';
const {cos,sin,PI,min,max,abs,hypot}=Math;
export const angle=.116,bay=-18.2465,ledge=.745,storey=13.585,plaza=-1.26;
const c=cos(angle),s=sin(angle);
export const local=(x,z)=>({x:(x-113)*c+(z+268)*s,z:(z+268)*c-(x-113)*s});
export const worldPoint=(x,z)=>({x:113+c*x-s*z,z:-268+c*z+s*x});
export const roomPoint=(x,y)=>worldPoint(bay-x,ledge+y);
export const rise=(storey-plaza)/85;
export const flights=[
 {x:0,z:-5,dx:0,dz:-1,start:0,n:30,length:9.95},
 {x:-1.56,z:-16.51,dx:-1,dz:0,start:30,n:30,length:9.95},
 {x:-13.07,z:-14.95,dx:0,dz:1,start:60,n:25,length:8.28}
];
export const readingSeat={...roomPoint(-.914,-1.224),y:storey+1.311,a:PI-angle-.583,b:-.047,fov:60,upright:false};
export const companionSeat={...roomPoint(1.083,-1.34),y:storey+1.256,a:PI-angle+.656,b:-.12,fov:65,upright:false};
export const doorway={...worldPoint(0,4.97),a:-angle,b:.114};
export const tableView={...roomPoint(-.746,-3.22),a:PI-angle-.221,b:-.171,fov:49};
export const behindWindow=(x,z)=>abs(x-bay)<3.585&&z>=-4.09&&z<.817;
export const reachInn=(x,z)=>x>76&&x<149&&z< -234.5&&z> -295;
const inside=(x,z,l,r,n,s)=>x>=l&&x<=r&&z>=n&&z<=s;
function street(x,z){
  if(abs(x)>28.53||z<1.722)return false;
  const a=abs(x);
  if(a>1.083&&a<7.37&&(abs(z-9.2)<1.404||abs(z-15.35)<1.404))return false;
  if(a>8.77&&abs(z-11.481)<2.739)return false;
  if(a>8.1&&abs(z-14.932)<.5&&abs(a-23.46)<1.93)return false;
  if(abs(a-3.56)<.496&&abs(z-3.632)<.492)return false;
  if(abs(z-6.46)<.578&&a>2.844&&abs(a-5.688*Math.round(a/5.688))<.52)return false;
  if(a>11.73&&a<27.4&&abs(z-5.192)<1.73&&abs(a-14.241-5.452*Math.round((a-14.241)/5.452))<1.52)return false;
  if(a>4.29&&z<2.991&&abs(a-2.862*Math.round(a/2.862))<.52)return false;
  return true
}
export function part(x,z){
  if(behindWindow(x,z))return 'room';
  if(z>=1.39)return 'plaza';
  if(z>=-4.99&&x> -4.18)return 'lobby';
  if(z> -6.69&&x< -9.77)return 'landing';
  return 'stairs'
}
function allowRoom(x,z){
 const u=bay-x,v=z-ledge;
 if(abs(u)>3.281||v>-.264)return false;
 if(abs(u)>.694&&v< -4.553)return false;
 if(abs(u)<1.037&&v> -1.968&&v<-.546)return false;
 if((u+1.124)**2+(v+1.216)**2<.495**2||(u-1.206)**2+(v+1.426)**2<.49**2)return false;
 if(v>-.52&&abs(u)>.49&&abs(u)<.971)return false;
 return true
}
export function innAllowed(X,Z){
 if(!reachInn(X,Z)||Z> -236)return false;
 const {x,z}=local(X,Z);
 if(z>=1.722)return street(x,z)&&mailSpace(X,Z);
 // The door opens before a pedestrian reaches this strip.
 if(inside(x,z,-1.183,1.183,.338,1.79))return true;
 if(inside(x,z,-3.092,3.061,-4.647,.396)){
   if(x>1.769&&z<-.762&&z> -3.615)return false;
   if(x< -2.182&&z<-.878&&z> -3.93)return false;
   return true
 }
 if(inside(x,z,-1.16,1.16,-17.673,-4.49))return true;
 if(inside(x,z,-14.23,1.16,-17.668,-15.35))return true;
 if(inside(x,z,-14.23,-11.91,-17.673,-5.823))return true;
 if(inside(x,z,-21.426,-11.907,-6.346,-4.358))return true;
 if(inside(x,z,bay-.679,bay+.679,-4.53,-3.75))return true;
 return behindWindow(x,z)&&allowRoom(x,z)
}
export function slope(x,z){
 for(const f of flights){
    const d=(x-f.x)*f.dx+(z-f.z)*f.dz;
    if(d>=0&&d<=f.length&&abs((x-f.x)*f.dz-(z-f.z)*f.dx)<1.566)
       return {f,d}
 }
}
export function innFloor(X,Z){
 if(!reachInn(X,Z)||Z> -236||!innAllowed(X,Z))return null;
 const {x,z}=local(X,Z);
 const run=slope(x,z);
 if(run)return plaza+rise*(run.f.start+run.f.n*run.d/run.f.length);
 if(z< -14.93)return plaza+(x< -9?60:30)*rise;
 return x< -10.3&&z<1?storey:plaza
}
export function innCap(X,Z){
 if(!reachInn(X,Z))return null;
 if(Z< -236.67&&Z> -241.71&&X>99.76&&X<127.41){
   return Math.hypot(X-109.36,Z+238.804)<.957?.811:1.239
 }
 const {x,z}=local(X,Z),a=abs(x);
 if(z>4.241||a>29.8)return null;
 if(z>=.53)return z<2.93||a<4.11?2.128:null;
 if(x> -4.14&&z> -4.86)return z>-.014?1.758:2.186;
 if(z< -4.058||x< -10.1)return z> -4.67&&abs(x-bay)<1.12?storey+2.346:storey+2.949;
 return null
}
export function tripName(X,Z){
 if(!reachInn(X,Z)||Z> -236)return '';
 if(postSpot(X,Z))return '北埠 · 河邮站';
 const p=local(X,Z);
 return {room:'窗边的空位',stairs:'旅店中庭',landing:'楼上回廊',lobby:'河畔旅店',plaza:'右岸广场'}[part(p.x,p.z)]
}
export function sideOfTable(X,Z){
 const {x,z}=local(X,Z);
 if(!behindWindow(x,z))return null;
 const u=bay-x,v=z-ledge;
 return {u,v,left:hypot(u+1.089,v+1.216),right:hypot(u-1.206,v+1.426),dial:hypot(u+1.258,v+.078),card:hypot(u-.151,v+1.546)}
}

export const writingView={...roomPoint(.07746,-1.878),y:storey+1.418,a:PI-angle-.218,b:-1.082,fov:17.75,upright:false};
export function supperViews(from){
 const q=sideOfTable(from.x,from.z);
 const side=q&&q.u>.21?companionSeat:readingSeat;
 const pose=(x,z,h,bearing,pitch,fov,upright=false)=>({
     ...roomPoint(x,z),y:storey+h,a:PI-angle-bearing,b:pitch,fov,upright
 });
 return [
    ['innSeat','窗边落座',side],
    ['innPrint','明信片上的旧港',pose(-.16,-2.037,1.392,.55,-.816,19.8)],
    ['innClock','候船钟',pose(-1.63,-1.34,1.242,.329,.015,28.21)],
    ['innWindow','余晖街的铁栏',pose(-.129,-.424,1.511,.219,-.046,13.46,true)],
    ['innTable','窗边的空位',pose(-.746,-3.22,1.53,.221,-.17,48.6,true)]
 ]
}
