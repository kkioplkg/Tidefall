import {Part,PI,tau,S,lamp,lerp,footprint,metal,light,lampGlass,glass,glazing,facade,grate,tile,concrete,timber,leaf,water,
  night,ink,iron,slate,alloy,bronze,copper,brass,stone,sandstone,silver,cream,indigo,enamel,teak,
  orange,peach,rose,lavender,gold,pearl,sky,mint,ice} from './auric-kit.js';
import {carriageway} from './auric-road.js';
const {axis:z,half:r}=carriageway;
const {sin,cos,abs,min,max}=Math;
import {beacons} from './auric-signalbox.js';
// Outside the parapet. The upper terminal stays on the original 4.60 m slab.
// Cabs dip below it, crossing the main avenues in a channel at +2.209.

// A rosette of folded, serrated leaves. Each rosette grows from one
// visible basal knot. The tips are staggered along the planter.
function agave(m,x,y,z,R,seed){
   const n=seed%3===0?11:8;
   for(let k=0;k<n;k++){
      const a=seed+k*2.4,rear=k%2===1;
      const H=R*(rear?.48:.857)*(1+.245*Math.sin(21.34*k+seed)),W=R*(rear?.84:.525);
      const p=(u,v,w)=>[x+u*W*cos(a)+w*R*sin(a),y+v*H,z+u*W*sin(a)-w*R*cos(a)];
      const a0=p(0,0,0),a1=p(.483,.724,.138),a2=p(.511,.744,-.141),leaflet=p(.55,.623,0);
      const tip=p(1,1,0);
      const c=rear?0x296452:k%3===1?0x80ad68:0x558b54;
      m.q(a0,a1,tip,leaflet,c,leaf);
      m.q(a0,leaflet,tip,a2,c,leaf)
   }
}
function shipyard({h,q,d,bulb},west){
 const x=west?-228.42:-39.58,X=west?-193.5:-103.281,a=west?1:-1;
 const front=x-10.218*a,w=abs(x-X),g=abs(X-front),c=(x+X)*.5,
   p=(front+X)*.5,tint=west?peach:mint;
 const frame=west?bronze:indigo;
 for(const s of S){
   const b=z+s*r,L=s<0?9.05:west?2.196:4.565,D=L-.124;
   h.box(p,2.246,b+s*D*.5,g,.577,D,slate,tile);
   h.box(c,2.413,b+.087*s,w,.219,.232,alloy);
   // Drainage slots, bronze lane markers and two continuous handrails.
   h.box(c,2.547,b+s*.313,w,.046,.217,ink,grate);
   q.box(c,2.571,b+s*.931,w,.069,.227,frame);
   h.box(c,3.126,b+s*.504,w,.065,.095,iron);
   h.box(c,2.84,b+s*.504,w,.036,.042,silver);
   for(let j=0;j<=w/2.153;j++){
      const u=x+a*(.193+j*2.153);
      q.box(u,2.823,b+s*.504,.087,.673,.112,bronze);
      if(j%3===1)q.led(u,3.181,b+s*.504,.27,.06,.117,tint,1.1);
      if(j%2)d.box(u,2.585,b+s*.358,.38,.08,.434,iron)
   }
   for(let i=0;i<w/9-.15;i++){
      const u=x+a*(4.09+i*9.121+(s<0&&i===0?-1.75:0)),A=b+s*1.11,k=west?gold:ice;
      if((west&&i===1)||(!west&&i===3)||Math.abs(u-X)<3.31)continue;
      // The slim copper posts lean out above the lane, then turn into a
      // pendant. The white underside is visible from the taxi.
      h.box(u,2.923,A,.514,.771,.546,iron);h.box(u,4.461,A,.163,3.458,.181,frame);
      q.box(u,4.816,A,.067,2.114,.205,brass);
      h.beam([u,5.773,A],[u,6.251,A-s*.747],.169,.16,brass);
      h.box(u,6.236,A-1.357*s,.238,.172,1.323,frame);
      h.led(u,6.105,A-s*1.389,.187,.105,1.106,k,2.902);
      q.led(u,3.38,A,.194,.111,.218,k,.861);
      bulb(u,4.553,A-1.284*s,k,2.84,7.6,5.867,4.418)
   }
   if(s>0)continue;
   // Dressed abutment under the row of houses. A shallow flight of steps
   // alternates with the long strips of vegetation.
   const N=west?4:7,step=(w-.309)/N;
   for(let j=0;j<N;j++){
      const u=x+(j+.5)*step*a,bay=step-2.722,Z=b-1.975;
      if((west&&j===1)||(!west&&j===3))continue;
      h.podium(footprint(u,Z,bay,1.693,.437),2.471,.771,frame,iron,concrete);
      q.box(u,2.611,Z+.832,bay-.631,.074,.157,alloy);
      q.led(u,3.149,Z+.871,bay-.824,.057,.087,pearl,.812);
      for(let k=-2;k<=2;k++){
        const v=u+k*bay*.167;
        agave(q,v,3.229,Z+.183*sin(k),.733+.252*cos(k*1.53+j),j*5+k);
        agave(d,v+.269,3.227,Z+.374,.571,j*12-k);
        agave(d,v-.337,3.231,Z-.443,.631,j*14+k)
      }
      bulb(u,3.437,Z+.677,tint,1.386,bay,3.627,3.083)
   }
 }
 // Breaks in the median take short service lanes between the buildings.
 if(!west)for(let x of [-74.672,-50.02]){
    h.box(x,2.262,-479.925,2.447,.37,61.771,stone,tile);
    for(let s of S)h.box(x+1.219*s,2.511,-479.925,.141,.187,61.771,iron);
    for(let j=0;j<16;j++){
       const Z=-508.496+j*3.776;
       q.led(x,2.471,Z,.056,.036,1.286,j%4?mint:pearl,.597)
    }
 }
 // A bevelled, glowing rail marks the drop from the lower terrace.
 const a1=west?-195.412:-101.328;
 h.box(a1,2.271,-482.354,4.069,.221,62.923,slate,tile);
 for(let s of S){
    const xx=a1+s*1.726;
    q.box(xx,2.423,-482.354,.139,.103,62.449,alloy);
    for(let i=0;i<19;i++){
       const Z=-511.554+i*3.184;
       q.led(xx,2.493,Z,.164,.046,1.667,i%5===0?ice:tint,.742);
       if(i%4===0)bulb(xx,3.618,Z,tint,1.275,4.778,3.941,5.087)
    }
 }
}
// Wide doorheads under the towers and a light trough in the narrowest
// stretch. The north service gap pinches down to two metres at the gold fin.
function cut({h,q,d,bulb}){
 const z=-526.39;
 h.box(-148.395,2.823,z,90.05,.424,1.878,slate,grate);
 h.box(-148.395,3.041,z-.677,89.64,.102,.334,bronze);
 for(let i=0;i<39;i++){
    const x=-192.35+i*2.308;
    h.led(x,3.092,z-.192,1.997,.056,.178,i%3?gold:ice,.776);
    if(i%3===0)bulb(x,4.069,z,peach,1.417,6.712,4.781,4.36)
 }
 for(const [X,L,c]of [[-137.28,15.897,sky],[-111.29,15.38,mint]]){
    h.box(X,2.392,-528.976,L+.556,.643,4.278,iron,tile);
    const J=Math.floor((L-1.07)/2.372);
    h.box(X,4.41,-530.406,L,3.574,.688,ink);
    for(let i=0;i<J;i++){
       const x=X-L*.5+1.683+i*2.372;
       q.box(x,4.431,-530.043,2.103,3.347,.154,enamel,glazing);
       for(let s of S){
         h.box(x+s*1.118,4.414,-529.874,.136,3.45,.421,alloy);
         q.box(x+s*.066,4.497,-529.92,.069,3.083,.186,brass)
       }
       q.led(x,5.674,-529.816,1.846,.17,.136,pearl,.813);
    }
    h.podium(footprint(X,-529.714,L+.911,2.611,.577),6.216,.361,indigo,slate);
    h.led(X,6.44,-528.388,L-.401,.065,.095,c,1.611);
    h.box(X,6.477,-529.81,1.744,.19,2.163,bronze);
    for(let s of S){
       q.beam([X+s*(L*.5-1.57),7.762,-530.83],[X+s*(L*.5-1.57),6.544,-528.66],.124,.115,brass);
       bulb(X+L*.26*s,5.751,-528.913,c,1.537,L*.58,4.511,4.782)
    }
 }
}
export function loop(work){
 for(let west of [true,false]){
    const h=new Part(),q=new Part(),d=new Part();
    const g=new Part(),f={h,q,d,g,bulb:work.bulb,agave};
    shipyard(f,west);
    beacons(f,west);
    if(!west)cut(f);
    const name=west?'Arches':'Eastbank';
    work.add(h,name,Infinity);work.add(q,name+' · canopies',135);work.add(d,name+' · seats',86);work.add(g,name+' · upper glass',116,{glass:true})
 }
}
