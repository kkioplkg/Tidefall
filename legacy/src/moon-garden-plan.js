// The brass sight at the entrance, the flower arcade and the rain sail
// lie on one line. Coordinates are in the city's east/south grid.
import {sites,gardenViews} from './landmark-sites.js';
const {sin,cos,atan2,PI}=Math;
export const eye=gardenViews.vine.view;
export const yaw=atan2(eye[0]-sites.sail.x,eye[1]-sites.sail.z);
export const station=12.96;
export function axis(u,d){
 return [eye[0]+u*cos(yaw)-d*sin(yaw),eye[1]-u*sin(yaw)-d*cos(yaw)]
}
// Centre distances in the nave correspond to the six ribs in moonvine.py.
export const bays=[0,.174,.365,.567,.783,1];
export const heel=(s,t,offset=0)=>axis(s*(3.938+2.864*t+offset),station-6.23+10.46*t);
export const arcades=[-1,1].map(s=>[heel(s,-.061,-.75),heel(s,-.064,.69),
                                      heel(s,1.061,.75),heel(s,1.061,-.69)]);
export const sightWalk=[axis(0,-.535),axis(0,20.746),[-130.110,-810.923],[-135.601,-810.477]];

// The station road runs north to south along x=-90.34. The straight
// walk at z=-790 remains open to the lake. These measured controls take
// the north side past the second wind break and finish at the crescent.
export const turnBend=[[-99.316,-791.829],[-105.147,-791.829],[-106.221,-794.137],eye];
export const turnStart=[-84.616,turnBend[0][1]];
export function bankTurn(t,r=0){
 const [a,b,c,d]=turnBend,k=1-t;
 const P=i=>k**3*a[i]+3*k*k*t*b[i]+3*k*t*t*c[i]+t**3*d[i];
 const D=i=>k*k*(b[i]-a[i])+2*k*t*(c[i]-b[i])+t*t*(d[i]-c[i]);
 const x=D(0),z=D(1),h=r/Math.hypot(x,z);
 return [P(0)-h*z,P(1)+h*x]
}
export const branch=[turnStart,...Array.from({length:17},(_,i)=>bankTurn(i/16))];
// A cook leaving the counter can use the short passage at the foot of
// the ramp. The more southerly gap has its own marker. Select by the
// pending turn if both are in sight, independent of the player's heading.
export function bankTarget(p,id,step){
 const {x,z}=p;
 if(!id||x< -111.82||x> -76.03||z< -821.977||z> -756.215)return '';
 const under=x>=-103.317&&x<=-97.763;
 const foot=z>=-812.17&&z<=-805.32;
 if(id==='kitchen'&&z< -794.16){
    if(x< -103.317){
       if(step?.z< -803.214||z< -802.221)return '朝东北走到站台坡脚，穿过高架就能看到 56 号厨房';
       return '沿铜叶向东回到高架，出桥向北找 56 号厨房'
    }
    if(under)return '沿地面向东穿过高架　·　56 号厨房在路对面';
    if(foot)return '从坡脚沿地面向东　·　认准 56 号楼的 Daybreak';
    return z> -807.31?'沿路朝北，56 号楼的长桌就在街坊厨房楼上':'56 号楼西门　·　街坊厨房在 Daybreak 灯牌下'
 }
 if(id==='vine'&&z< -795.86){
    if(x< -104.114){
       if(z< -802.141)return '朝西南走到月藤花廊　·　拱门前地上有一轮铜月';
       return ''
    }
    if(z< -802.102||step?.z< -805)return x> -97.331?
       '沿地面走到坡脚，向西穿过高架去月藤花廊':'穿桥后往西南转　·　地上的铜月正对花廊';
    if(step?.z> -795)return '向南走到 56 号街角，沿铜叶向西穿桥去花廊';
    return ''
 }
 if((id==='skylight'||id==='planter')&&z> -793.357&&x> -99.3){
    if(z< -779.178)return '过高架向东南走，到 46 号插枝房';
    if(id==='planter')return '在 46 号楼的 STAIRS 灯牌下按 E 上苗圃';
    return z> -764.133?'向北走到 46 号，正门写着 GRAFT':'46 号的 GRAFT 是插枝房正门　·　旁边的 STAIRS 通往屋顶'
 }
 return ''
}
export function laneCue(p,id){
 const {x,z}=p;
 if(z< -801.61||z> -784.294||x< -111.822||x> -35.679)return '';
 if(z< -795.86&&x> -103.182)return '';
 if(x< -105.548&&z< -795.059){
   if(id==='kitchen')return '回到桥下，出桥向北找 56 号街坊厨房';
   if(id==='skylight')return '回到桥下，出桥向南找 46 号插枝房';
   return ''
 }
 if(id==='vine')return x< -103.461?'沿脚下的铜叶向北弯，到铜月上往西北看':'从 46 和 56 号中间向西穿过高架，沿铜叶向北去花廊';
 if(id==='kitchen')return x< -101.95?'往东穿过高架，从左边找 56 号街坊厨房':'北边是 56 号街坊厨房　·　正门在 Daybreak 灯牌下';
 if(id==='skylight'||id==='planter')return x< -101.95?'往东穿过高架，从右边找 46 号插枝房':'南边是 46 号插枝房　·　STAIRS 通往苗圃';
 if(id==='match'||id==='sown')return id==='match'?'朝南顺着高架走，去 TURN 12 找棋桌':'高架东侧向南走，种子图书馆在 36 号';
 if(id&&id!=='vine')return '';
 if(x> -83.163)return '46 与 56 号之间　·　向西穿过高架，过桥右转去月藤花廊';
 if(x> -102.795)return '高架下向西去湖边　·　出桥后沿铜叶向北去花廊';
 if(z>=-792.677)return '向西到湖边，沿铜叶向北到花廊　·　东边是车站街';
 return '沿铜叶向北找月藤花廊　·　向东穿桥回住区'
}
