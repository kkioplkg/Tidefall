// On a closed lot, retain its envelope for collision and cut the shop
// windows back into the plinth. Each shop has its own short draw distance
// for the stock. The masonry and roof remain part of the permanent shell.
import {movieReturn} from './last-show.js';
import {leaderPlan} from './last-show-plan.js';
import {coolingHouse} from './salt-leaf.js';
import {hallTop,loftPlan} from './lofting-plan.js';
import {loftingHall} from './lofting-hall.js';
import {cutEdge,turningBay} from './turning-bays.js';
import {Press,lit,metal,timber,concrete,storeGlass,clear,light,grate,slate,iron,ink,ivory,tin,brass,copper,either} from './north-engine.js';
import {datum,stream,stamp} from './north-plan.js';
import {opaque} from './north-visibility.js';
import {sign} from './north-type.js';
import {grade} from './shop-window-lighting.js';
import {arcadeFront,streetShops} from './shop-window-arcade.js';
import {frontage,sideBay,cornerBay} from './shop-window-bays.js';
import {fittings,returns} from './shop-window-rooms.js';
const {abs,PI,min,max,hypot,atan2,floor}=Math;
const toe=.464,soffit=3.594,back=3.75,half=5.19,short=1.632;
const projects={
 ...streetShops,
 // The two workshops facing the towpaths have a return on each corner.
 31:{3:'braid',0:'loom',2:'ferry'},
 38:{1:'drip',0:'planter',2:'late'},
 20:{1:'untie'},22:{3:'brass'},30:{1:'coil'},32:{3:'stoves'},
 40:{1:'sail'},50:{1:'cable'},57:{},60:{1:'valves'},61:{2:'dawn'},
 27:{1:'kitchen'},29:{3:'care'},37:{1:'fruit'},39:{3:'knit'},
 49:{3:'sprouts'},59:{3:'glove'},67:{2:'herb'},68:{2:'seed'},
 75:{2:'atlas'},76:{2:'flick'},79:{},16:{2:'news'}
};
const plaques=new Set(['braid','untie','brass','coil','dawn','drip','late','kitchen','care','knit','glove','herb','atlas','flick']);
const districts={
 rivet:{body:0x513339,shade:0x282432,rail:0xbe6746,paint:0x9d4935,bulb:0xffa15c,tint:0x603736,edge:0x5f4233},
 bloom:{body:0x234548,shade:0x182e38,rail:0x65a293,paint:0x286152,bulb:0x8afed1,tint:0x285059,edge:0x674434},
 shift:{body:0x38355f,shade:0x24243f,rail:0x9398c6,paint:0x4e4f92,bulb:0x95bfff,tint:0x30495e,edge:0x3d3a68},
 core:{body:0x384057,shade:0x262737,rail:0xd29252,paint:0x72544c,bulb:0xffdb96,tint:0x2c4862,edge:0x5f3b38}
};
function shadeOf(b){
 return districts[b.zone]
}
// A return column at the chamfer ties the service door into the next street.
// A real chamfer faces the junction. At the tea room it is a tiled
// light-well. The cable shop hangs a drum gauge above each end of its rail.
function turning(q,b,w,theme){
 const {paint,bulb,rail}=theme;
 if(b.id!==31&&b.id!==38)return;
 if(b.id===31){
    const c=min(.552,w*.261);
    q.disk(0,2.542,.184,c,.068,ink,metal,16);
    q.disk(0,2.542,.217,c*.866,.021,copper,metal,16);
    for(let i=0;i<4;i++){
       const a=i*PI*.5+.347;
       q.radial(0,2.542,.24,a,.072,c*.81,.043,.036,lit(ivory,.772),light)
    }
    q.disk(0,2.542,.241,c*.28,.092,tealShade,metal,8);
    q.lamp(0,1.329,.189,w*.43,.048,.046,bulb,.684)
 }else{
    const radius=min(1.082,w*.368);
    const X=Math.max(0,w*.5-radius-.67);
    q.panel(0,2.127,.222,w-.616,2.713,1,0x122f36,concrete);
    q.disk(0,2.199,.246,radius,.036,0x275660,metal,24);
    q.disk(0,2.199,.272,radius*.862,.016,ink,metal,24);
    const co=lit(0x9dffcb,1.207);
    const at=(x,y)=>[x*radius,2.199+y*radius];
    q.segment(at(0,-.642),at(0,.436),.287,.033,.017,co,light);
    for(let i of either){
       q.segment(at(0,-.311),at(.619*i,.117),.287,.042,.017,co,light);
       q.segment(at(.619*i,.117),at(.551*i,-.219),.287,.042,.017,co,light);
       q.segment(at(.551*i,-.219),at(0,-.567),.287,.042,.017,co,light);
       q.segment(at(0,.096),at(.395*i,.327),.287,.039,.017,co,light);
       q.segment(at(.395*i,.327),at(.453*i,.661),.287,.039,.017,co,light);
       q.segment(at(.453*i,.661),at(0,.443),.287,.039,.017,co,light);
       if(X>.614){
          const U=i*(radius+X*.49+.22);
          q.lamp(U,2.385,.245,X*.67,.042,.037,bulb,.678);
          for(let j=0;j<4;j++)q.box(U,2.217-.173*j,.241,X*(.615-.103*j),.055,.073,rail)
       }
    }
    q.box(0,3.786,.372,w-.206,.154,1.026,paint);
    q.lamp(0,3.693,.796,w-.456,.047,.061,bulb,.612)
 }
}
const tealShade=0x386773;
function cutout(ctx){
 const {id,b,d,q,theme:r}=ctx;
 const {body,paint,rail,bulb}=r;
 const gears=b.zone==='rivet',florist=b.zone==='bloom';
 const main=id==='drip'||id==='braid';
 if(gears){
    // Riveted corner braces and a pair of sliding tracks behind the glass.
    for(const i of either){
       const x=half*i;
       q.segment([x,2.282],[x-i*1.251,3.483],.026,.201,.209,rail,metal,.336);
       q.segment([x,2.492],[x-i*1.026,3.491],.149,.047,.033,lit(bulb,.867),light);
       q.segment([x,.506],[x-i*.666,.506],.06,.083,.124,rail,metal,.086);
       for(let j=0;j<4;j++){
          d.disk(x-i*(j*.243+.084),2.36+.236*j,.159,.056,.051,brass,metal,7)
       }
       if(main){
          q.box(i*3.976,3.921,.182,3.062,.16,.361,r.shade,grate);
          for(let k=-3;k<=3;k++)q.box(3.976*i+k*.363,3.942,.369,.183,.116,.028,k%3?copper:rail)
       }
    }
    if(main){
       for(let k=-2;k<=2;k++){
          q.box(k*2.138,3.733,.369,.229,.168,.717,rail);
          q.box(k*2.138,3.721,.763,.241,.197,.086,paint)
       }
    }
 }else if(florist){
    const c=main?0x294947:id==='late'?0x7f423b:0x395878;
    const stitches=main?17:13;
    const W=(2*half+.24)/stitches;
    for(let k=0;k<stitches;k++){
       const x=(k-(stitches-1)*.5)*W;
       const tint=k%2?c:paint;
       const a=x-W*.499,b=x+W*.499;
       q.q([a,3.847,.091],[b,3.847,.091],[b,3.313,.973],[a,3.313,.973],tint,timber);
       q.q([a,3.313,.972],[b,3.313,.972],[b,3.196,.972],[a,3.196,.972],tint,timber);
       q.tri([a,3.196,.972],[b,3.196,.972],[x,3.121,.974],tint,timber);
       d.trim([a,3.197,.982],[x,3.121,.984],.019,brass);
       d.trim([x,3.121,.984],[b,3.197,.982],.019,brass);
       if(k%4===0)q.trim([a,2.743,.184],[a,3.228,.922],.048,rail)
    }
    for(const t of either)q.box(t*half,3.184,.646,.082,.134,.455,rail);
    q.box(0,3.293,.904,2*half+.363,.08,.092,brass)
 }else{
    for(const t of either){
       q.box(t*half,2.071,.083,.417,3.047,.197,body);
       for(let k=-1;k<=1;k++)q.lamp(t*half,2.149+.574*k,.199,.043,.368,.048,bulb,.841);
       q.box(t*(half-.523),3.211,.082,.976,.162,.143,paint)
    }
 }
}
function corners(b,h,q){
 const {footprint:f}=b,{paint,rail,shade,bulb}=shadeOf(b);
 for(let i=1;i<8;i+=2){
    if(cutEdge(b,i)||b.id===32&&i===3||b.id===79&&i===5)continue;
    const a=f[i],c=f[(i+1)%8],w=hypot(c[0]-a[0],c[1]-a[1]);
    const X=(a[0]+c[0])*.5,Z=(a[1]+c[1])*.5,A=atan2(c[1]-a[1],a[0]-c[0]);
    q.place(X,datum,Z,A,()=>{
       if(cornerBay(q,b,i,w,shadeOf(b)))return;
       turning(q,b,w,shadeOf(b));
       const long=w>3.28;
       q.box(0,2.195,.029,w-.185,3.397,.123,shade,grate);
       for(const s of either){
          const x=s*(w*.5-.123);
          q.box(x,2.541,.086,.139,4.15,.167,paint);
          q.lamp(x,2.813,.183,.032,2.512,.029,bulb,.67)
       }
       q.box(0,.668,.113,w-.394,.114,.129,rail);
       if(long){
          for(let j=-1;j<=1;j++)q.box(j*w*.231,1.432,.116,w*.216,1.172,.086,paint);
          for(let j=0;j<4;j++)q.box(0,2.433+.308*j,.141,w*.685,.077,.169,rail)
       }else{
          q.box(0,2.122,.148,.169,2.125,.089,paint)
       }
    });
 }
}
// Lobbies and closed loading doors are laid out per address. Keep dark
// stretches between the pools of light at the bridge intersections.
function service(h,q,L,R,theme,rng,accent,variant,style,zone){
 const {rail,paint,shade,tint,bulb,body}=theme;
 const w=R-L,u=(L+R)*.5;
 if(w<.514)return;
 const glass=variant%5<2,entry=variant%5===2;
 if(style&&sideBay(h,q,L,R,theme,style,variant,zone)){
    // The old glazed panel used three samples. Keep the placement of
    // all the neighbours and the beam above this face unchanged.
    if(glass){rng();rng();rng()}
    return
 }
 if(glass||w<2.4){
    const k=rng()<.55?paint:rail;
    const start=31*floor(rng()*24);
    h.face([L+.102,.036],[R-.102,.036],.519,3.531,k,storeGlass,start);
    const count=Math.ceil(w/(2.8+rng()*1.9));
    for(let n=1;n<count;n++)q.box(L+w*n/count,2.002,.091,.087,3.026,.097,shade);
    q.box(u,.684,.083,w-.207,.121,.084,rail);
    if(w>3.461)q.box(u,2.947,.103,w-.217,.079,.079,paint);
 }else if(entry){
    const room=min(1.699,w*.42);
    h.panel(u,2.009,.026,w-.117,3.046,1,body,concrete);
    h.panel(u,1.926,.054,room*1.98,2.723,1,shade,metal);
    for(let s of either){
       const x=u+s*room*.5;
       q.box(x,1.672,.116,room-.052,2.177,.085,tint);
       q.box(x,1.962,.175,room*.696,.785,.044,lit(accent,.133),light);
       q.box(x-s*room*.312,1.555,.225,.042,.397,.071,brass)
    }
    q.box(u,2.968,.127,room*2.016,.192,.19,paint);
    q.lamp(u,2.896,.212,room*1.636,.055,.067,bulb,.684)
 }else{
    h.panel(u,2.004,.028,w-.115,3.026,1,shade,grate);
    const ratio=variant%5===3?.871:.648;
    h.panel(u,1.76,.052,w*ratio,2.456,1,paint,grate);
    q.box(u,3.144,.134,w*ratio,.23,.179,body);
    for(let s of either)q.box(u+s*w*ratio*.5,1.737,.108,.147,2.421,.155,rail);
    if(variant%5===3){
       q.lamp(u,2.621,.083,w*.637,.063,.034,bulb,.477);
       for(const s of either)q.box(u+s*w*.311,1.664,.099,.048,1.49,.047,shade)
    }else{
       q.box(u,2.095,.073,w*.616,.582,.035,ink);
       for(let s of either)q.box(u,2.095+s*.128,.141,w*.612,.059,.146,tin)
    }
 }
}
function flank(h,q,L,R,theme,rng,accent,menu,zone){
 const w=R-L;
 if(w<.61)return;
 let start=L;
 const n=max(1,Math.round(w/(7.61+rng()*2.246)));
 const code=floor(rng()*29);
 for(let i=0;i<n;i++){
    const end=i===n-1?R:L+w*(i+1+.19*(rng()-.5))/n;
    const style=menu?.[floor((i+.5)*menu.length/n)];
    service(h,q,start,end,theme,rng,accent,code+i*3,style,zone);
    if(i)q.box(start,2.363,.069,.198,3.787,.194,theme.shade);
    start=end
 }
}
function wallHead(h,q,w,theme,b,side,hasSign,rng){
 const {rail,paint,bulb,body,shade}=theme;
 const style=hasSign?0:(b.id+side)%3;
 const extent=hasSign?min(w*.495,7.47):w*.473;
 const height=3.682+style*.107;
 const ledge=streetShops[b.id]?.462:hasSign?.787:.426+.189*style;
 h.box(0,height,ledge*.382,extent*2,.157,ledge,shade);
 h.box(0,height+.022,ledge*.882,extent*2,.147,.069,paint);
 const bits=style===1?3:2;
 for(let j=0;j<bits;j++){
    const x=2*extent*((j+.5)/bits-.5);
    const col=j===0&&style?ivory:bulb;
    q.lamp(x,height-.072,ledge*.79,extent*(.83+.856*rng())/bits,.052,.079,col,hasSign?.86:.54)
 }
 const columns=Math.floor(w/4.28);
 for(let i=0;i<=columns;i++){
    const u=(i/columns-.5)*(w-.42);
    if(hasSign&&abs(u)<half)continue;
    q.box(u,4.14,.133,.183,1.688,.277,body);
    if(abs(u)<extent-.16)q.trim([u,4.355,.198],[u,height+.11,ledge*.828],.099,rail)
 }
}
// Unsigned windows carry enamel trade marks on the beam. Keep them
// below the brightness of the wayfinding plates along the towpaths.
function makerMark(q,id,r){
 const mirrored=id==='news'||id==='loom'||id==='valves'||id==='sprouts';
 const x=mirrored?-2.793:2.793,y=4.211;
 const inked=lit(r.bulb,.894);
 const line=(a,b,w=.039,col=inked,k=light)=>{
    q.segment([x+a[0],y+a[1]],[x+b[0],y+b[1]],.287,w,.024,col,k)
 };
 const rail=(a,b)=>line(a,b,.042,r.rail,metal);
 const bar=(pts)=>{for(let j=1;j<pts.length;j++)line(pts[j-1],pts[j])};
 q.box(x,y,.125,2.574,.731,.231,r.body,grate);
 q.box(x,y,.248,2.512,.664,.028,r.shade);
 for(let k of either){
    rail([k*1.226,-.279],[k*1.226,.273]);
    q.box(x+k*1.369,y,.181,.181,.587,.312,r.rail)
 }
 if(id==='ferry'){
    bar([[-.926,.026],[-.632,-.178],[.549,-.178],[.953,.026],[-.926,.026]]);
    bar([[-.519,.025],[-.492,.178],[.462,.178],[.542,.025]]);
    line([-.104,.026],[-.104,.191],.045)
 }else if(id==='planter'||id==='sprouts'||id==='seed'||id==='fruit'){
    for(let j=-1;j<=1;j++){
       const a=j*.647;
       const u=id==='sprouts'?-.109*j:id==='fruit'?.072:.042;
       const low=[a,-.176],top=[a+u,.176];
       bar([low,[a-.223,-.086],[a-.226,.104],top,[a+.226,.083],[a+.172,-.079],low]);
       line(low,[a+u,.021])
    }
 }else if(id==='loom'||id==='sail'||id==='news'){
    for(let i=-3;i<=3;i++){
       const a=i*.274;
       line([a-.119,-.148],[a+.119,.151],.056);
       if(i%2)rail([a-.088,.146],[a+.216,-.162])
    }
 }else{
    const h=id==='valves'?.267:.19;
    q.arc(x,y,.284,h,.036,.271,PI*2-.271,inked,light,13);
    line([0,0],[h*.81,h*.61]);
    for(let k of either){
       rail([k*.345,0],[k*1.042,0]);
       for(let j=1;j<=3;j++)line([k*(.28+j*.16),-.097],[k*(.28+j*.16),.097])
    }
 }
}

function roomShell(ctx){
 const {b,side,h,q,s,d,g,len,theme:r,pt,kit,id,rng}=ctx;
 const {rail,paint,shade,bulb,tint,body,edge}=r,L=len*.5;
 const emblem=plaques.has(id),work=b.zone==='rivet',hero=id==='braid'||id==='drip';
 // The entire concealed bulkhead is permanent. The glossy glass is set
 // just behind the lower bronze stop so the actual depth can be read.
 for(const side of either){
   if(!hero)h.panel(side*(L+half)*.5,(toe+soffit)*.5,0,L-half,soffit-toe,1,body,concrete);
   h.end(side*half,(toe+soffit)*.5,-back*.5,back,soffit-toe,side,shade,metal);
   h.box(side*half,2.103,.024,.323,3.333,.342,paint);
   q.box(side*(half-.108),2.179,.176,.058,3.446,.046,rail);
   q.lamp(side*(half+.102),2.472,.204,.029,2.012,.022,bulb,.964);
   // Return the colour of the workshop onto the reveals. The recessed rail
   // meets the glass at the front and disappears behind the back shelving.
   s.end(side*(half-.016),.961,-1.871,3.681,.623,-side,body,grate);
   d.box(side*(half-.046),1.276,-1.892,.077,.094,3.635,rail);
   d.box(side*(half-.052),2.819,-1.889,.084,.107,3.622,paint);
   d.end(side*(half-.098),2.819,-.852,.732,.052,-side,lit(bulb,.656),light)
 }
 h.panel((ctx.left+ctx.right)/2,(toe+soffit)*.5,-back,ctx.right-ctx.left,soffit-toe,1,shade,timber);
 h.box(0,.489,.022,2*half,.116,.272,rail);
 q.box(0,.524,-1.892,2*half,.091,3.709,edge,timber);
 if(!streetShops[b.id])q.lamp(0,3.448,-.561,9.341,.047,.241,hero?ivory:bulb,.692);
 for(const t of either){
    h.box(2.916*t,2.013,-.012,.078,3.174,.135,shade);
    d.box(2.916*t,2.017,.062,.024,3.154,.026,rail)
 }
 g.panel(0,2.016,-.026,half*2-.176,2.95,1,tint,clear);
 if(streetShops[b.id])arcadeFront(ctx);
 else if(emblem&&id!=='flick'){
   const W=hero?4.201:3.39;
   const t=work?-.224:.446;
   const lift=hero?4.247:4.191;
   for(const v of either){
     q.box(t+v*W*.36,lift,.431,.111,.744,.857,iron);
     q.trim([t+v*W*.36,4.874,.101],[t+v*W*.36,4.453,.766],.064,rail)
   }
   sign(q,id,t,lift,.953,W,0,1.32,shade,rail)
 }else if(!emblem)makerMark(q,id,r)
 if(hero)returns(ctx,L,half,short);
 else{
    flank(h,q,-L,-half-.18,r,rng,bulb);
    flank(h,q,half+.18,L,r,rng,bulb)
 }
 if(!streetShops[b.id])cutout(ctx);
 for(let i=0;i<3;i++){
   const pos=pt((i-1)*3.621,-1.12);
   kit.pool(...pos,i===1?ivory:bulb,3.22,2.51,.384)
 }
 kit.pool(...pt(.344,1.155),hero?0xffb06c:bulb,3.993,4.174,hero?.298:.119);
 kit.shadow(...pt(0,.246),side%2?.49:4.939,side%2?4.949:.49,0,.435)
}
function faceKit(kit,b,side,o){
 const {h,q,m,n,len,yaw,pt,accent}=o;
 const theme=shadeOf(b),id=len>=2*half+.743?projects[b.id]?.[side]:null;
 const rng=stream(stamp(b.key,side,731));
 const enter=(form,draw)=>form.place(m,datum,n,yaw,draw);
 return {kit,b,side,id,h,q,m,n,pt,len,yaw,theme,rng,enter,accent}
}
// Only retain the two GPU objects and the face plane in the live callback.
// The Press builders can be collected once the city has been assembled.
function cullBehind(stock,fine,x,z,a){
 const nx=Math.sin(a),nz=Math.cos(a);
 return (t,p)=>{
    if((p.x-x)*nx+(p.z-z)*nz<-.52)stock.visible=fine.visible=false
 }
}
export function shopWindows(kit){
 const wall=opaque(kit.scene);
 // Trim is grouped by plinth instead of sending all nine lots in a
 // city-block batch through the close and reflected passes together.
 const lines=new WeakMap(),panes=new WeakMap();
 const front=(b,side,o)=>{
    if(b.id===67&&side===0){
       coolingHouse(kit,b,o,lines.get(b),panes.get(b),wall);
       return true
    }
    const ctx=faceKit(kit,b,side,{...o,q:lines.get(b)});
    const {h,q,m,n,id,len,pt,theme,rng,enter,accent}=ctx;
    const w=.5*len;
    const main=!!id;
    const hasStore=!!projects[b.id];
    if(hasStore){
       const Z=main?-back:0;
       // The jambs are at 45 degrees. A rear wall can run farther into
       // each end by the depth of the recess until it meets a party wall.
       const width=side%2?b.d:b.w;
       const shift=(side%2?b.z-n:b.x-m)*(side<2?-1:1);
       ctx.left=max(-w+Z,shift-width*.5);
       ctx.right=min(w-Z,shift+width*.5);
       const hide=(a,b)=>wall(a,b,datum-.066,datum+5.426);
       hide(pt(ctx.left+.031,Z),pt(ctx.right-.031,Z));
       if(main){
          // A visible doorway must never stand in for a whole block. These
          // are the two permanent, opaque side walls on either side of it.
          const wing=id==='braid'||id==='drip';
          for(let k of either){
             hide(pt(k*(half+.029),wing?-short:0),pt(k*(w-.029),wing?-short:0));
             if(wing)hide(pt(k*half,-.023),pt(k*half,-back+.023))
          }
       }
    }
    enter(h,()=>enter(q,()=>{
       if(main){
          const s=ctx.s=new Press(),d=ctx.d=new Press(),g=ctx.g=panes.get(b);
          enter(s,()=>enter(d,()=>enter(g,()=>{
             roomShell(ctx);
             fittings(ctx);
             grade(ctx)
          })));
          const stock=kit.add(s,'Counter · '+id,82);
          const fine=kit.add(d,'Counter · '+id+' · fittings',32);
          kit.changes.push(cullBehind(stock,fine,m,n,ctx.yaw))
       }else{
          if(hasStore)h.panel(0,(toe+soffit)*.5,0,len,soffit-toe,1,theme.body,concrete);
          flank(h,q,-w,w,theme,rng,accent,frontage(b,side),b.zone)
       }
       // The cinema beam returns around the corner to the platform.
       // Shorten the original west head so the two soffits do not intersect.
       if(b.id===76&&side===3){
          const cut=b.footprint[6][1]-leaderPlan(kit.api.lots).end;
          h.place(-cut/2,0,0,0,()=>q.place(-cut/2,0,0,0,()=>wallHead(h,q,len-cut,theme,b,side,main,rng)))
       }else if(id!=='flick')wallHead(h,q,len,theme,b,side,main,rng);
       for(let v of either){
          q.box(w*v,2.283,.077,.213,3.877,.229,theme.body);
          if(main)q.lamp(w*v,2.049,.209,.059,2.723,.059,theme.bulb,1.054)
       }
    }));
    if(id==='flick')movieReturn(kit,b,h,q);
    if(side===3){
       kit.add(q,'plinth relief '+b.id,73);
       if(hasStore)kit.add(panes.get(b),'Counter · '+b.id+' · glass',87,true)
    }
    return true
 };
 front.base=(b,h)=>{
    const q=new Press();
    lines.set(b,q);
    corners(b,h,q);
    if(!projects[b.id])return false;
    panes.set(b,new Press());
    const f=b.footprint,loft=loftPlan(b),cap=loft?hallTop:soffit;
    h.podium(loft?.core??f,datum-.09,toe+.09,iron,slate,concrete);
    if(loft){
       h.podium(loft.core,datum+soffit,cap-soffit,iron,slate,concrete);
       loftingHall(kit,loft)
    }
    h.podium(f,datum+cap,5.45-cap,iron,slate,concrete);
    turningBay(kit,b,h,q,panes.get(b));
    for(let i=1;i<8;i+=2)if(!cutEdge(b,i)&&!(loft&&i===3)&&!(b.id===79&&i===5))h.face(f[i],f[(i+1)%8],datum+toe,datum+soffit,iron,concrete);
    return true
 };
 return front
}
