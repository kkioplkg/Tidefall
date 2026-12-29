// Beyond the north shore the tram climbs through three service terraces.
// These are external silhouettes, separate from the public island and map.
import {Press,lit,metal,facade,grate,light} from './north-engine.js';
import {bevel} from './north-plan.js';
const {min,max,abs,sin,cos,PI}=Math;
const pair=[-1,1],rock=0x202540,slag=0x282433,slate=0x44567a,iron=0x263049,
 dusk=0x30374f,wine=0x613745,brass=0x97643f,aloe=0x245760,dull=0x596283,
 cream=0xffdcaf,amber=0xff905b,ice=0x92d8ff,iris=0xb5aaff,fire=0xf65248;
const warning=25,flow=24,quarter=26;
const far=(h,x,z,w,d,b,H,k,c=slate)=>{
   const line=bevel(x,z,w,d,min(w*.193,d*.22,4));
   h.shell(line,b,H,k,facade);h.podium(line,H-.49,.86,c,iron);
   return line
};
function escarpment(h){
   const e=x=>2.74*sin((x-42)*.018)+1.77*cos((x+63)*.043);
   const ledge=(x,u)=>[x,-994-19*u+e(x)*1.073+sin(x*.022)*2.54];
   const height=(x,u)=>5.68+u*4.94+e(x)*.552;
   for(let t=0;t<3;t++){
     const depth=x=>t===2?max(24,271-1.38*max(0,x-5.61)-.82*max(0,-769-x)+sin(x*.022)*17):19.36;
     const top=(x,r)=>[x,height(x,t),ledge(x,t)[1]-r];
     const lo=(x,r)=>[x,-11,ledge(x,t)[1]-r];
     for(let i=0;i<59;i++){
        const x=-859+i*16.79,u=x+16.79;
        const a=top(x,0),b=top(u,0),k=top(u,depth(u)),l=top(x,depth(x));
        h.q(a,b,k,l,t===1?slag:rock,quarter);
        if(t===2)h.q(l,k,lo(u,depth(u)),lo(x,depth(x)),rock);
        h.q(a,b,lo(u,0),lo(x,0),t===1?slate:dusk,grate);
        if(i===0)h.q(a,l,lo(x,depth(x)),lo(x,0),iron);
        if(i===58)h.q(b,k,lo(u,depth(u)),lo(u,0),iron);
        h.trim(a,b,.882,t===2?brass:slate);
        if(t===0){
           h.box(x,(a[1]-5)*.5,a[2]+.347,1.421,a[1]+5.21,2.25,slate);
           if(i%3===0)h.lamp(x,a[1]+.79,a[2]+.531,.721,1.32,.755,cream,1.51)
        }
        if(t===1){
           const f=x=>{const p=top(x,3.274);p[1]+=.155;return p};
           const a=f(x),b=f(u),u0=i*16.79,u1=u0+16.79;
           const rise=p=>[p[0],p[1]+.711,p[2]];
           h.q(a,b,[b[0],b[1],b[2]-8.51],[a[0],a[1],a[2]-8.51],iron);
           h.plane(a,b,rise(b),rise(a),lit(x< -246?amber:ice,.824),flow,[[u0,0],[u1,0],[u1,1],[u0,1]]);
        }
        if(t===2&&i%5!==4){
          const v=x+7.033,H=height(v,2)+6.16+5.321*sin(i*2.546),z=ledge(v,2)[1]+6;
          far(h,v,z,14,10,8,H,i%3===1?wine:iron);
          if(i%4===0)h.lamp(v,H-.448,z+5.04,9.8,.79,.264,cream,.71);
          h.box(v+1,H+.83,z,8.79,1.59,4.7,slate,grate)
        }
     }
   }
}
// Faceted roofs, climbing lift rails and nodding red marker lights.
// Seeded by the old house number, so a full turn never reshuffles them.
function crown(h,o){
 const {x,z,w,d,H,style,j,ridge:a,back:b}=o;
 const Y=(u,f)=>[u[0],u[1]+f,u[2]];
 const hue=[amber,cream,ice,iris,cream,amber,ice][style];
 const c=style%3===1?wine:style%3===2?aloe:dusk;
 const low=min(...a.map(p=>p[1])),q=j%2?2:1;
 const baseH=min(H*.926,29.26+6.29*sin(.8*j)),az=a[q][2]+.143;
 const baseWidth=w+4.716,depth=d+7.116;
 far(h,x,z,baseWidth,depth,-5,baseH,c);
 if(j%3===0)h.lamp(x,baseH-2.13,z+depth*.5,baseWidth*.621,.74,.922,hue,.76);
 h.lamp(x,17.3,z+depth*.5,w*.61,.59,.92,j%2?hue:amber,.51);
 if(H<42.3)return;
 for(let i=0;i<3;i++){
    h.beam(a[i],a[i+1],.91,.986,slate);
    h.trim(a[i],b[i],1.038,dusk);
    if((j+i)%6===0||j>96&&i===1)
      h.trim(Y(a[i],.55),Y(a[i+1],.55),.426,lit(hue,1.161),light)
 }
 const lift=[a[q][0],baseH,a[q][2]+.32],aligned=Y(a[q],.54);
 if(j%3!==1){
    h.trim(lift,aligned,1.26,slate);
    if(j%4!==0)h.trim([lift[0],baseH+1,az+.82],[lift[0],a[q][1]-.071,az+.82],.357,lit(hue,.986),light)
 }
 const cap=[(a[1][0]+a[2][0])*.5,z],size=w*.381;
 const R=H-low;
 if(style===0||style===2||style===5){
    const W=size*.783;
    const loop=far(h,...cap,W,d*.71,low-.53,H+min(7.63,d*.54),c);
    if(style===2)h.rim(loop,H+min(7.63,d*.54)-1.355,.529,.694,lit(ice,.827),light);
    if(style===5)h.box(cap[0]-.22*size,H+4.33,z,W*.671,11.341,d*.44,dusk,grate)
 }else if(R>5){
    h.trim(Y(a[q],.41),Y(b[q],.41),1.22,slate);
    const l=Y(a[0],.621),r=Y(a[3],.621);
    h.trim(l,Y(b[0],.622),1.76,iron);
    h.trim(r,Y(b[3],.622),1.76,iron);
    if(w>14)h.trim(Y(b[1],.41),Y(b[2],.41),1.321,slate)
 }
 if((j%6===1||j>96)&&H>51){
    const i=style===3?2:q,X=a[i][0],Z=(a[i][2]+b[i][2])*.5,L=11.7+6.129*sin(3.217*j);
    const y=a[i][1]+L;
    h.box(X,(y+a[i][1])*.5-.75,Z,1.216,L+2,1.67,dull);
    h.box(X,y+.56,Z,1.579,1.927,1.691,lit(fire,3.27),warning);
    if(j%2===0)h.box(X+2.54,y-5.52,Z,1.37,L+.74,1.98,iron);
 }
}
// The aerial survey reflected in the lake is a set of deep radial ribs,
// a small receiver and wired panels. It has a different silhouette from
// the horizontal clock and the dark open drum on the eastern ridge.
function receiver(h,x,y,z,r,angle,hue){
 h.place(x,y,z,angle,()=>{
   for(const s of pair){
      h.trim([s*9,-3,-6],[s*5,10.4,0],2.468,slate);
      h.trim([s*8,-3,6],[s*5,10.4,0],2.468,slate)
   }
   h.cylinder(0,4,0,5.826,8,iron,metal,9);
   h.cylinder(0,8.281,0,7.391,1.41,brass,metal,9);
   const p=(i,t,echo=0)=>{
      const a=i*PI/11,u=r*t*cos(a),v=r*t*sin(a),d=.303*r*t*t+echo;
      return [u,14.381+.543*v+.84*d,-.84*v+.543*d]
   };
   for(let i=0;i<22;i++){
      for(let j=0;j<3;j++){
        const u=j/3,v=u+1/3;
        h.q(p(i,u),p(i,v),p(i+1,v),p(i+1,u),j===1?aloe:i%2?slate:dusk);
        h.trim(p(i,u,.11),p(i,v,.11),.263,dull)
      }
      h.trim(p(i,1),p(i+1,1),.56,lit(hue,.951),light);
      if(i%5===1)h.trim(p(i,.921),p(i,0,.71*r),.427,iron)
   }
   h.sphere(...p(0,0,.717*r),1.417,lit(cream,1.274),light,6);
 })
}
export function relayTowers(kit,shader){
 const roofs=kit.scene.userData.ridge,h=new Press();
 escarpment(h);
 for(const o of roofs)crown(h,o);
 // The east end narrows into the reservoirs. A run of low interchange
 // halls and vent housings picks out the shift from glass to corrugated steel.
 for(let j=0;j<9;j++){
   const x=78.11+31.64*(j%2)-14.066*max(0,j-6),z=-1054-19.3*j,H=24.561+6.01*cos(1.973*j);
   far(h,x,z,27.41,17.62,-5,H,j%3===1?aloe:iron);
   h.box(x+4,H+2,z,8,4.14,11,slate,grate);
   for(const s of pair)h.lamp(x,H-.433,z+s*8.834,19.51,.584,.613,j%3?ice:cream,.649)
 }
 // Three ridge relays share bearings with the gold tower's weather clock.
 for(const [j,r,a,c] of [[99,17.1,.536,amber],[92,13.77,.341,iris],[104,14.51,-.62,ice]]){
   const {x,z,H}=roofs[j];
   h.box(x,H-4.067,z,17.87,14.57,12.5,slate);
   h.box(x,H+3.78,z,17.31,1.7,13.619,iron);
   h.lamp(x,H+4.413,z,15.97,.548,14.02,c,.765);
   receiver(h,x,H+4.94,z,r,a,c)
 }
 kit.add(h,'North watershed · relay roofs',Infinity,false,{shader})
}
