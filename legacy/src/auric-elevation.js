import {Part,PI,tau,S,lerp,lamp,nudge,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,
  sandstone,stone,cream,enamel,teak,indigo,orange,peach,gold,pearl,sky,mint,ice,rose,lavender,
  metal,timber,concrete,tile,glazing,light,grate,glass,lampGlass} from './auric-kit.js';
import {slab as Y} from './auric-plan.js';
const {cos,sin,hypot,atan2,floor,min,max}=Math;
export function bearing(a,b){
 const w=hypot(a[0]-b[0],a[1]-b[1]);
 const [x,z]=lerp(a,b,.5),u=(b[0]-a[0])/w,v=(b[1]-a[1])/w;
 const point=(s,t)=>[x+u*s-v*t,z+v*s+u*t];
 return {w,x,z,yaw:atan2(-v,u),point}
}
function transform(h,x,y,z,yaw){
 const u=cos(yaw),v=sin(yaw),a=h.v;
 for(let j=0;j<a.length;j+=3){
    const i=a[j],k=a[j+2];
    a[j]=x+i*u+k*v;a[j+1]+=y;a[j+2]=z-i*v+k*u
 }
}
// Everything in a shop uses one local frame. Its open edge is z=0 and
// visitors walk in the negative z direction. Customers, obstructions and
// cupboard doors are addressed in the same frame as the floor.
export function tenant(work,a,b,depth,offset=0){
 const {x,z,w,yaw,point:P}=bearing(a,b);
 const {add:push,bulb,plan,api}=work;
 const point=(u,v)=>P(u,v+offset+depth);
 const [X,Z]=point(0,0);
 const h=new Part(),d=new Part(),g=new Part();
 function add(k,name,range,opts){
   transform(k,X,Y,Z,yaw);
   return push(k,name,range,opts)
 }
 function solid(u,v,width,deep,r=.362){
    const dx=width*.5,dz=deep*.5;
    plan.add([point(u-dx,v+dz),point(u+dx,v+dz),point(u+dx,v-dz),point(u-dx,v-dz)],r);
 }
 function spill(u,y,v,...lights){
    const [x,z]=point(u,v);bulb(x,Y+y,z,...lights)
 }
 function resident(name,style,u,v,heading=0,chair=0,end=null,story=null){
   const [x,z]=point(u,v);
   const entry={name,style,x,z,y:Y+.019,yaw:yaw+heading,chair,path:end?.map(p=>point(...p)),story};
   api.people.push(entry);
   return entry
 }
 function finish(name,dist=89){
   add(h,name,203);
   add(d,name+' · interior',dist);
   add(g,name+' · glass',134,{glass:true})
 }
 return {point,h,d,g,w,D:depth,yaw,solid,spill,resident,add,finish}
}
// The raised steelwork is architectural. Light does not replace a frame or
// a recess: even when seen from a side street there is a top and a return.
export function shell(A,id,profile=0,open=false){
 const {w,D,solid,h,d,g,spill}=A;
 const side=w*.5,bright=[gold,sky,peach,mint,rose,pearl][profile];
 const trim=[brass,alloy,copper,silver,bronze,brass][profile];
 const c=[0x3c2934,indigo,0x583027,enamel,0x622744,0x3d3340][profile];
 const color=[0x6f3a35,0x373552,0x744438,0x274445,0x401e3c,0x523334][profile];
 const top=profile%2?5.616:5.21;
 const deep=-D*.5;
 h.box(0,.006,deep,w,.023,D,profile%2?stone:teak,profile%2?tile:timber);
 h.box(0,top*.5,-D+.068,w,top,.143,color,concrete);
 h.box(0,top-.209,deep,w,.434,D,iron,metal);
 h.box(0,top-.154,.447,w+.18,.413,1.127,c,grate);
 h.box(0,top+.083,deep+.557,w+.309,.183,D+1.449,slate,concrete);
 h.box(0,top+.157,1.287,w+.318,.116,.093,trim);
 h.led(0,top-.022,1.026,w-.174,.058,.111,bright,.987);
 h.box(0,3.282,.143,w,.251,.647,iron,grate);
 h.box(0,3.139,.161,w,.074,.644,trim);
 h.led(0,3.093,.168,w-.39,.037,.312,pearl,.884);
 const r=Math.min((w-.51)*.41,2.271);
 h.box(0,4.126,.024,w,1.524,.238,iron,grate);
 h.box(0,4.143,.164,r*2+.138,1.568,.206,trim);
 h.labelRect(id,0,4.143,.273,r*2,1.439,1.572);
 for(let s of S){
   const x=s*(side-.106);
   h.box(x,top*.5,deep,.219,top,D,c,concrete);
   h.box(x,top*.5,.109,.363,top,.48,ink,grate);
   h.box(x-s*.11,top*.5,.358,.123,top-.213,.079,trim);
   h.led(x+s*.094,top*.571,.366,.028,top*.695,.042,bright,.836);
   h.box(x,.271,.142,.471,.514,.567,slate,concrete);
   d.box(x,.54,.142,.497,.048,.573,trim);
   const n=max(1,Math.round((side-r-.664)/.28));
   if(side-r>.833)for(let i=0;i<=n;i++){
      const u=s*(r+.26+i/n*(side-r-.77));
      const len=1.139-.178*sin(.223*i);
      h.box(u,4.162,.177,.081,len,.127,i%2?trim:c);
      if(i%3===1)h.led(u,4.161,.249,.023,len*.741,.031,bright,.823)
   }
   const u=s*(side-.553);
   d.box(u,4.183,.383,.099,1.244,.151,trim);
   for(let j=0;j<3;j++){
     d.beam([u,4.143+j*.12,.348],[u,top-.293,.982],.069,.082,alloy)
   }
   h.box(x*.77,3.859,-D+.227,.229,1.96,.233,teak,timber);
   if(open)solid(x,deep,.232,D+.164);
 }
 if(open)solid(0,-D+.067,w,.17);
 else solid(0,deep,w,D+.246);
 const cant=profile===1||profile===4;
 const door=open?Math.min(1.721,w*.211):0;
 for(let s of S){
   const L=side-door-.325,N=Math.max(1,Math.round(L/1.76));
   const center=(side+door-.325)*.5*s;
   h.box(center,.138,.023,L,.253,.329,c,grate);
   h.box(center,.296,.03,L,.047,.303,trim);
   h.led(center,.214,.196,L-.103,.031,.035,bright,.614);
   g.box(center,1.676,.063,L,2.716,.022,sky,glass);
   h.box(center,2.676,.083,L,.046,.07,trim);
   if(open)solid(center,.023,L,.289);
   for(let i=0;i<=N;i++){
     const x=s*(door+L*i/N);
     if(i===0&&s<0&&!open)continue;
     h.box(x,1.619,.097,i===0?.126:.064,3.138,.151,iron);
     d.box(x,1.789,.187,.012,2.056,.034,trim);
   }
   if(cant){
     const u=s*(side-.27);
     h.beam([u,2.928,.112],[u,3.541,1.41],.161,.142,c);
     h.box(u,3.597,1.325,.161,.253,.183,trim)
   }
 }
 if(cant){
   const n=Math.floor(w/.426);
   h.box(0,3.585,1.264,w,.172,.173,iron);
   for(let j=0;j<n;j++){
     const u=(j+.5-n*.5)*w/n;
     h.beam([u,3.694,.339],[u,3.61,1.27],.149,.094,c);
     d.led(u,3.507,1.363,.118,.053,.038,j%3?bright:pearl,.869)
   }
 }
 // Raised canopy with a small planted return or a grille for heat recovery.
 const width=w-.748;
 h.box(.074,top+.514,deep,width,.693,D*.67,iron,grate);
 h.box(.074,top+.892,deep,width+.14,.104,D*.67+.091,trim);
 for(let j=-2;j<=2;j++)d.box(width*.173*j,top+.989,deep,.741,.108,D*.587,alloy,grate);
 for(let j=-1;j<=1;j++){
    const u=j*w*.284;
    h.box(u,4.893,deep,.063,.557,.062,iron);
    h.box(u,4.593,deep,w*.249,.066,.148,alloy);
    h.led(u,4.536,deep,w*.234,.036,.116,pearl,1.869);
    spill(u,3.17,deep,bright,2.72,w*.38,5,D*.831+1.11)
 }
 spill(0,3.514,.824,bright,1.936,side*1.34,5.31,5.862);
 return {bright,trim,side,top,door}
}
export function canopy(work,a,b,thick=1,tint=peach,wide=2.95,single=false){
 const {w,x,z,yaw}=bearing(a,b);
 const A=tenant(work,a,b,wide,.218),{h,d,g,solid,spill}=A;
 // Granite drums at the base, pilasters and clerestory ribs, followed by
 // a shallow copper folded roof and a continuous rain gutter.
 const H=5.616,upper=9.261;
 const n=Math.max(1,Math.round(w/4.046));
 h.box(0,2.36,-wide+.033,w,4.74,.139,indigo,grate);
 h.box(0,.41,-wide+.312,w,.813,.714,slate,concrete);
 h.box(0,.819,-wide+.211,w,.091,.731,brass);
 h.led(0,.661,-wide+.692,w-.207,.071,.039,tint,.753);
 h.box(0,H-.183,-wide*.5,w,.353,wide+.217,iron,grate);
 h.box(0,H,-.036,w,.113,.387,brass);
 h.led(0,H-.217,.123,w,.052,.03,tint,1.421);
 if(!single){
   h.box(0,(H+upper)*.5,-wide*.72,w,upper-H,wide*.56,indigo,glazing);
   for(let i=0;i<=n*4;i++){
     const u=(i/(n*4)-.5)*w;
     const t=i%4===0;
     h.box(u,(H+upper)*.5,-wide*.421,t?.186:.055,upper-H,.264,t?alloy:bronze)
   }
   h.box(0,upper,-wide*.609,w,.37,wide*.777,iron,grate);
   h.led(0,upper-.152,-wide*.192,w-.253,.049,.053,tint,1.153);
 }
 for(let i=0;i<=n;i++){
   const u=(i/n-.5)*w;
   const R=thick*.32;
   h.box(u,H*.5,-.443,R,H,.339,iron,grate);
   h.box(u,1.013,-.443,R+.293,2.011,.679,slate,concrete);
   h.box(u,2.022,-.443,R+.332,.082,.709,copper);
   h.box(u,H-.567,-.443,R+.067,.715,.419,alloy);
   for(let s of S){
      h.box(u+R*.513*s,3.476,-.416,.061,2.838,.135,brass);
      d.box(u+R*.496*s,.841,-.062,.061,1.373,.026,brass);
   }
   h.led(u,3.679,-.247,.044,2.674,.023,tint,1.38);
   h.trim([u,H-1.781,-.443],[u,H-.184,-wide+.16],.197,copper);
   solid(u,-.443,R+.302,.714);
   if(i===n)continue;
   const U=u+w/n*.5;
   const width=w/n-.54;
   h.box(U,H-.417,-wide*.59,width*.841,.077,.337,bronze);
   h.led(U,H-.46,-wide*.59,width*.793,.047,.31,pearl,1.472);
   h.box(U,2.913,-wide+.189,width,3.784,.183,ink);
   h.box(U,2.945,-wide+.308,width-.211,3.42,.066,enamel,glazing);
   for(let j=0;j<4;j++){
     const y=1.603+j*.873;
     d.box(U,y,-wide+.35,width-.186,.081,.066,alloy);
     d.led(U,y-.081,-wide+.373,width*.854,.023,.023,tint,.483);
   }
   if(!single)for(let s of S){
      const v=U+s*width*.291;
      const a=[v,H+.107,-.039],b=[v,upper-.316,-wide*.301];
      h.trim(a,b,.119,bronze);
      d.trim(nudge(a,0,0,.071),nudge(b,0,0,.071),.04,lamp(tint,.622),light)
   }
   spill(U,3.162,-.583,tint,1.415,4.617,5.536,5.614)
 }
 solid(0,-wide+.286,w,.754,.426);
 A.finish('Covered return',72)
}
