// A distant rush is still a leaf. Swept blades keep the original
// grouping, while stems and narrower curls only draw near the shore.
import {plant,wood,rng} from './mesh.js';
import {bankHeight} from './reserve.js';
import {reservedShore} from './slipway.js';
const {sin,cos,round}=Math;
const greens=[0x476736,0x789044,0x91a352,0x4f6d32,0x657f35,0x758e41,0x526c3d];
const straw=[0x798243,0x9a9c54,0xa7995b,0x72813e,0x5d783a,0x637a3d,0x8a944a];
function blade(g,x,z,a,length,reach,bend,width,tint){
 if(reservedShore(x,z,.65))return;
 const u=cos(a),v=sin(a),y=bankHeight(x,z)-.078;
 const at=(s,h,w)=>[x+u*s-v*w,y+h,z+v*s+u*w];
 const l=at(.109*reach,.43*length,-width),r=at(.109*reach,.43*length,width);
 const b=at(.463*reach,.719*length,-width*.66),c=at(.463*reach,.719*length,width*.66);
 g.polygon([at(0,0,-width*.54),l,r,at(0,0,width*.54)],tint,plant);
 g.polygon([l,b,c,r],tint,plant);
 g.polygon([b,at(reach,length*bend,0),c],tint,plant)
}
export function marshFan(g,x,z,r,q){
 const R=rng(539191+round(871*x+2741*z)),a0=R()*6.28;
 const palette=q<.2?straw:greens;
 for(let j=0;j<7;j++){
    const a=a0+2.39996*j+.23*R(),s=r*(.047+.331*R()),h=.58+.42*R()+.172*q;
    blade(g,x+cos(a)*s,z+sin(a)*s,a,h,.08+.344*R(),.823+.31*R(),.016+.021*R(),palette[j])
 }
}
// Only a few heads are close enough to see their long axis above
// the seeds. Give them a rounded top and short, uneven tufts of fibre.
function tassel(d,p,head,c){
 const R=rng(round(p[0]*1707+p[2]*131));
 const at=(t,r=0,a=0)=>[p[0]+.021*t+r*cos(a),p[1]+t*(head[1]-p[1]),p[2]-.013*t+r*sin(a)];
 d.pin(p,at(.067),.0122,0x55341e,wood,12,.0187);
 d.pin(at(.067),at(.897),.0187,c,wood,12,.0174);
 d.pin(at(.897),at(.966),.0174,0x8e5228,wood,12,.0141);
 d.pin(at(.966),head,.0141,0xa7673c,wood,12,.0049);
 for(let j=0;j<143;j++){
    const a=j*2.4,t=.059+.89*R(),r=t>.898?.0144:.0182-.00112*t;
    const fibre=R()>.478?0x643719:0xb6773e;
    d.polygon([at(t,r-.001,a-.182),at(t,r-.001,a+.182),at(t+.015+.046*R(),r+.0026,a+.048)],fibre,wood)
 }
}
export function bulrush(d,x,z,h,tall,bloom,q,s){
 if(reservedShore(x,z,.83))return;
 const bottom=bankHeight(x,z)-.081,top=bottom+.868*tall;
 const a=(h-.123)*32.37+.74*q,u=cos(a),v=sin(a);
 const p=[x+.064+.051*u,top,z-.041+.078*v];
 d.pin([x,bottom,z],p,.009,0x73813c,plant,4,.006,false);
 let tip;
 if(bloom){
    const head=[p[0]+.021,p[1]+.137+h*.239,p[2]-.013];
    const near=(x+480.25)**2+(z+83.5)**2<4.5**2;
    const c=q>.48?0x834a23:0x5c391f;
    if(near)tassel(d,p,head,c);
    else d.pin(p,head,.021,c,wood,6,.016);
    tip=[head[0]+.008,head[1]+.05,head[2]-.004];
    d.pin(head,tip,near?.003:.0046,0xd9bc6d,plant,near?7:3,.002,false)
 }
 blade(d,x,z,a,.49*tall,.083+h,.93+.18*q,.016,0x80933c);
 blade(d,x+.042*u,z+.042*v,a+2.34*s,.63*tall,.105+.158*q,.88+.66*h,.014,0x618037);
 blade(d,x-.034*v,z+.034*u,a-2.45*s,.571*tall,.142+.06*s,.978,.018,0x75863a);
 return tip
}
