// Shallow shopfronts in the depth of a stone window ledge. The shelves,
// blades, pleated fabric and foreground cut-outs have independent depths.
// The wall behind them stays opaque for the entire lifetime of the block.
import {lit,metal,timber,grate,light,concrete,ink,iron,brass,copper,ivory,either} from './north-engine.js';
const {sin,cos,min,max,floor,round}=Math;
const oak=0x964e33,petrol=0x265f6a,purple=0x493960;
const champagne=0xffcb86;
// Glaze a bank of built-in lighting onto the painted backing boards.
// All the depth stays in the actual objects between board and stone lip.
export function wash(q,x,y,w,H,z,c,low,high){
 const v0=y-H*.5,v1=y+H*.5,u0=x-w*.5,u1=x+w*.5;
 const base=lit(c,low),top=lit(c,high);
 const i=q.point([u0,v0,z],base,light);
 q.point([u1,v0,z],base,light);q.point([u1,v1,z],top,light);q.point([u0,v1,z],top,light);
 q.f.push(i,i+1,i+2,i,i+2,i+3)
}
// Runners on a tapered bronze curtain rail. Each return between two
// folds is visible in profile at the crossroads.
export function pleats(q,W,e,col){
 const h=min(.934,W*.274);
 const section=(j,k)=>{
   const u=j/8,t=k===1?.343:k===2?1:.594;
   return [e*(W*.49-h*t*u),[.897+.113*sin(3.926*j),1.689,2.987][k],j%2?.222:.146]
 };
 for(let i=0;i<8;i++){
    const c=lit(col,i%2?.472:1.093);
    for(let j=0;j<2;j++){
       q.q(section(i,j),section(i+1,j),section(i+1,j+1),section(i,j+1),c,timber)
    }
 }
 const x=e*(W*.49-h*.174);
 q.box(x,1.685,.238,h*.383,.099,.022,brass);
 q.panel(x,1.683,.251,h*.369,.029,1,champagne)
}
function blades(q,x,y,s,tone,seed){
 const n=7;
 for(let j=0;j<n;j++){
    const a=(j-3)*.39,c=cos(a),u=sin(a);
    const h=s*(.664+.348*sin(seed+2.05*j)),d=h*.161;
    const v=.152+j*.007;
    const l=[x+u*h*.502-d*c,y+c*h*.581+d*u,v],r=[x+u*h*.61+d*c,y+c*h*.452-d*u,v];
    const A=[x,y,v+.01],B=[x+u*h,y+c*h,v+.041];
    q.tri(A,l,B,j%2?0x2f816d:0x4e8c62,concrete);
    q.tri(A,B,r,j%2?0x70ad77:tone,concrete)
 }
}
function pot(q,x,y,d,H,c){
 for(let j=0;j<4;j++){
    const u=j*.5-1;
    const A=[x+d*u*.37,y,.162+.074*(1-u*u)],B=[x+d*u*.5,y+H,.162+.084*(1-u*u)];
    const v=u+.5;
    q.q(A,B,[x+d*v*.5,y+H,.162+.084*(1-v*v)],[x+d*v*.37,y,.162+.074*(1-v*v)],c,timber)
 }
 q.box(x,y+H-.027,.184,d+.029,.051,.157,brass)
}
function sprouts(q,w,corner,key){
 const n=corner?3:max(3,min(6,round(w/.852))),gap=w/n;
 const green=[0x79ad8e,0xaab979,0x73b593];
 for(let j=0;j<n;j++){
    const x=(j-n*.5+.5)*gap,H=.272+.112*cos(j*3.162+key);
    const d=min(.575,gap*.563),high=j%2===0;
    const y=.947+(high?.205:0);
    if(high)q.box(x,1.041,.138,gap*.737,.202,.232,petrol,grate);
    pot(q,x,y,d,H,[0x8c6456,0xc86e4e,0x387975][(key+j)%3]);
    blades(q,x,y+H-.018,min(gap*.749,1.117),green[j%3],key+j);
    if(high){
       const top=2.533+.183*sin(key*2.32+j);
       q.panel(x,(top+3.019)*.5,.181,.019,3.019-top,1,brass);
       q.box(x,top,.161,d*.633,.102,.157,petrol);
       q.panel(x,top-.044,.244,d*.461,.052,1,lit(0xffca8f,1.317),light)
    }
 }
}
function harvest(q,w,key){
 const cols=min(5,max(3,floor(w/1.056))),unit=w/cols;
 for(let k=0;k<2;k++){
   const sill=.941+k*.592;
   if(k)q.box(0,sill-.048,.134,w,.094,.231,oak,timber);
   for(let j=0;j<cols;j++){
      const x=(j+.5-cols*.5)*unit;
      const pick=(key+j+k)%4,c=[0xc88b4b,0xad5150,0x367473,0x5b6583][pick];
      if(j===(key+k)%cols){
         // Leave one bin open, and one black space where it was taken out.
         if(!k){
            const H=.211;
            q.box(x,sill+H*.5,.139,unit*.91,H,.166,petrol,timber);
            q.box(x,sill+H,.226,unit*.93,.022,.039,brass);
            for(let i=-1;i<=1;i++){
               const X=x+i*unit*.246;
               q.box(X,sill+.244,.133,unit*.208,.258+.126*sin(i+key),.11,i?c:0xceaf74,grate)
            }
         }else{
            q.box(x,sill+.064,.126,unit*.713,.131,.161,iron,timber);
            q.panel(x,sill+.092,.211,unit*.519,.044,1,brass)
         }
         continue
      }
      const H=.314+.082*sin(key+j*2+k*.68),W=unit*(.869-.036*cos(key+j*2));
      q.box(x,sill+H*.5,.141,W,H,.166,c,timber);
      q.box(x,sill+H,.148,W+.026,.062,.171,copper);
      if((pick+k)%3){
         q.panel(x-unit*.199,sill+H*.551,.23,unit*.284,.096,1,ivory,concrete);
         q.panel(x-unit*.196,sill+H*.552,.235,unit*.145,.021,1,c,metal)
      }else q.panel(x,sill+H*.492,.233,unit*.222,.059,1,ink);
      if(pick%2===0)q.box(x+unit*.27,sill+H*.5,.243,.039,H,.046,brass)
   }
 }
}
// At the spooling house the roll-up door has stopped halfway up.
function rolls(q,w,key){
 const n=min(11,max(4,round(w/.496))),step=w/n;
 const colors=[0x524659,0x9b3942,0x397675,0xd08c58,0x47618d];
 q.box(0,1.075,.139,w*.961,.248,.235,oak,timber);
 for(let j=0;j<n;j++){
    const x=(j+.5-n*.5)*step,h=.53+.362*cos(j*3.69+key);
    const c=colors[(key+j)%colors.length];
    const edge=(k,y)=>[x+step*(k-1.5)*.269,y,k===0||k===3?.133:.238];
    for(let k=0;k<3;k++){
       q.q(edge(k,1.198),edge(k+1,1.198),edge(k+1,1.198+h),edge(k,1.198+h),lit(c,k===1?1.498:.886),timber)
    }
    q.q(edge(0,1.198+h),edge(1,1.198+h),edge(2,1.198+h),edge(3,1.198+h),c,timber);
    q.panel(x,1.198+h-.054,.251,step*.823,.058,1,brass);
    q.box(x,1.228+h,.168,step*.199,.08,.064,ink)
 }
}
// The neighbourhood gallery mounts hand-cut metal scenery on four steps.
// A viewer crossing the corner can see the hills shift across the moon.
function seascape(q,w,key,shift){
 const u=(key%2?1:-1)*w*.129,r=min(.537,w*.218);
 const lightColor=shift?0xffadde:0xffbb77;
 q.disk(u,2.197,.093,r,.034,lit(lightColor,.831),light,24);
 if(!shift){
    q.disk(u+.083,2.258,.121,r*.895,.023,0x603848,metal,20);
    const x=-u-w*.074;
    q.box(x,2.037,.159,.107,.895,.113,0x835759);
    q.box(x,2.453,.172,.228,.123,.137,brass);
    q.panel(x,2.463,.244,.168,.067,1,lit(0xffdf9c,1.442),light)
 }
 if(shift)for(let j=0;j<3;j++){
    const v=2.11-j*.092;
    const diameter=2*Math.sqrt(max(.001,r*r-(2.197-v)**2));
    q.panel(u,v,.117,diameter,.012+j*.011,1,purple)
 }
 for(let row=0;row<3;row++){
    const N=10,l=.98+.193*(2-row),z=.135+row*.043;
    const c=[0x795981,0x384c73,0x205367][row];
    const pt=i=>[(i/N-.5)*w,l+.38+.261*sin(i*1.313+row*2.51+key)+.145*cos(i*2.958+row),z];
    for(let j=0;j<N;j++){
       const A=pt(j),B=pt(j+1);
       q.q([A[0],.942,z],A,B,[B[0],.942,z],c,metal);
       if(row===1){
          q.q(A,B,[B[0],B[1]-.036,z+.006],[A[0],A[1]-.036,z+.006],brass)
       }
    }
 }
 for(let j=0;j<3;j++){
    q.panel(u+w*.081*sin(5.04*j),1.237-j*.093,.245,w*(.163-j*.025),.028,1,lit(champagne,.577),light)
 }
}
// The brass frames hang at slightly different heights from one common rail.
function lanterns(q,w,key,cold){
 const N=w<2.4?1:w<4.2?3:5;
 for(let i=0;i<N;i++){
    const x=(i+.5-N*.5)*w/N,y=1.996+.243*cos(i*2.43+key);
    const r=min(.369,.354*w/N),c=cold?0xa2efe7:0xffac69;
    const t=y+r*1.47;
    q.panel(x,(t+3.021)*.5,.162,.019,3.021-t,1,brass);
    for(const e of either){
       for(const k of either){
          const u=x+e*r,v=y+k*r*1.47;
          q.q([u,y,.165],[x,v,.173],[x,v,.214],[u,y,.208],copper);
          q.q([u,y,.208],[x,v,.214],[x,v-k*.051,.216],[u-e*.034,y,.211],brass)
       }
    }
    if((key+N)%3===0){
       q.disk(x,y,.156,r*.512,.155,lit(c,.914),light,11);
       for(const e of either){
          q.panel(x,y+r*.623*e,.164,.027,r*.332,1,brass);
          q.panel(x,y+r*.849*e,.169,r*.454,.051,1,brass)
       }
    }else{
       q.box(x,y,.16,r*.686,r*1.539,.152,lit(c,.914),light);
       for(const e of either)q.box(x,y+e*r*.798,.16,r*.923,.056,.185,copper);
       if(key%3===2)for(const e of either)q.panel(x,y+e*r*.443,.241,r*.719,.029,1,brass)
    }
 }
}
// A piece of the orrery burnished bright on one side. Each thin metal
// strip passes behind the brass sphere and rises in front on its return.
function mobile(q,w,key){
 const r=min(.519,w*.194),x=0,y=1.967;
 const line=(a,k,j)=>{
    const u=(min(w*.451,r*2.67)*(1-.11*j)+k)*cos(a),v=(r*(.79+j*.274)+k)*sin(a);
    const b=(key%2?1:-1)*(.252-j*.589);
    return [u*cos(b)-v*sin(b),y+u*sin(b)+v*cos(b),.163+.098*sin(a)]
 };
 for(let j=0;j<2;j++)for(let i=0;i<24;i++){
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12;
    q.q(line(a,0,j),line(b,0,j),line(b,.027,j),line(a,.027,j),j?brass:lit(champagne,.655),j?metal:light)
 }
 q.disk(x,y,.158,r,.115,lit(0xf6985f,.824),light,22);
 q.disk(x-r*.132,y+.012,.219,r*.873,.021,0x804553,metal,21);
 for(const [a,j,rad] of [[.634,0,.125],[3.41,1,.092],[2.411,0,.061]]){
    const [u,v,z]=line(a,0,j);
    q.disk(u,v,z,rad,.042,lit(j?0x8adfd1:0xffca8d,.866),light,9)
 }
 q.box(0,1.038,.147,.431,.193,.211,brass);
 q.box(0,1.434,.153,.046,.667,.069,copper)
}
function flower(q,x,y,r,c){
 for(let i=0;i<5;i++){
    const a=i*1.257+.524;
    const p=(u,v,t)=>[x+r*(cos(a)*u-sin(a)*v),y+r*(sin(a)*u+cos(a)*v),t];
    q.q(p(.12,0,.23),p(.673,.408,.257),p(1.068,.047,.223),p(.652,-.342,.163),lit(c,.659),light)
 }
 q.disk(x,y,.228,r*.223,.053,brass,metal,6)
}
function flowers(q,w,key){
 const gap=w/3,cluster=key%3===2;
 for(let j=-1;j<=1;j++){
    const x=gap*j,H=j?.238:.38,y=.969+H,z=.154;
    const v=cluster?(j?2.306+.136*j:2.046):j?1.994+.123*sin(j+key*7):2.376;
    const t=x+.11*j,d=min(.697,.605*gap),r=min(j?.178:.244,.231*gap);
    pot(q,x,.949,d,H,j?petrol:0x995646);
    blades(q,x,y,j?.481:.733,0x86ae6a,key+j);
    const c=cluster?(j?0xff887c:0xf9be5b):(j===0?0xff8d72:0xffd596);
    q.beam([x,y,z],[t,v,.154],.027,.024,0x8db577);
    flower(q,t,v,r,c);
    if(cluster?j!==0:j===0){
       for(const side of either){
          const u=t+side*min(.246,gap*.327);
          q.beam([t,v-.632,z],[u,v-.321,z],.021,.031,0x96b481);
          flower(q,u,v-.321,r*.573,0xffb878)
       }
    }
 }
}
function hanging(q,w,key,cold){
 const count=w>3.52?5:3;
 const colors=cold?[0x487971,0x7f5471,0x51778a]:[0xab5346,0x457875,0xb56a45];
 q.box(0,2.831,.159,w,.073,.067,brass);
 for(let j=0;j<count;j++){
    const u=(j+.5-count*.5)*w/count,H=1.273+.228*sin(2.711*j+key),h=2.8-H;
    const c=colors[(j+key)%3],W=w/count*.841;
    for(let k=0;k<6;k++){
       const p=(i,y,d=0)=>[u+W*(i/6-.5),y,.139+(i%2)*.077+d];
       q.q(p(k,H),p(k,2.83),p(k+1,2.83),p(k+1,H),lit(c,k%2?.772:1.306),timber);
       q.q(p(k,H+.087,.011),p(k,H+.121,.011),p(k+1,H+.121,.011),p(k+1,H+.087,.011),brass)
    }
    q.box(u,H+.046,.165,W,.062,.139,brass);
    q.panel(u,H+h*.863,.231,W*.416,.067,1,lit(0xffcc8e,.776),light)
 }
}
export function tableau(q,type,w,corner,key,zone){
 switch(type){
    case 'R':return mobile(q,w,key);
    case 'P':return flowers(q,w,key);
    case 'T':return hanging(q,w,key,zone==='shift');
    case 'F':return sprouts(q,w,corner,key);
    case 'L':return lanterns(q,w,key,zone==='shift'||zone==='bloom');
    case 'S':return rolls(q,w,key);
    case 'B':return harvest(q,w,key);
    case 'M':return seascape(q,w,key,zone==='shift')
 }
}
