// Cross sections from the old quay to the last junction below Meridian.
// All offsets are metres from the carriageway centre. The numerals are
// material keys consumed by surface.js, not extra texture samplers.
export const paving={granite:64,herringbone:65,concrete:66,slabs:67,setts:68,cycle:69};
export const boulevard={start:680,end:1141,half:3.5,planting:4.601,cycle:5.538,width:2.5};
const {PI,sin,cos,hypot,min,max}=Math;
const kerb=0xc0ac91,tar=0x545659,ivory=0xe5d7ae,cinder=0x55493f;

// Inlaid cycle mark. The rims are 46 cm across, with narrow breaks
// before crossings. All strokes lie flat, including at road bends.
function emblem(g,F,v,y,side){
 const put=(a,b)=>F.p(a*side*1.346,y,v+b*.918*side);
 function line(x,z,u,w,h=.049){
    const d=h*.5/hypot(u-x,w-z),X=(w-z)*d,Z=(x-u)*d;
    g.polygon([put(x+X,z+Z),put(x-X,z-Z),put(u-X,w-Z),put(u+X,w+Z)],ivory,0)
 }
 for(let s of [-.399,.399])for(let i=0;i<18;i++){
    const t=i*PI/9,a=t+PI/9;
    line(s+.227*cos(t),-.106+.227*sin(t),s+.227*cos(a),-.106+.227*sin(a),.043)
 }
 for(let a of [[-.399,-.106,-.182,.166],[-.399,-.106,-.056,-.106],[-.056,-.106,-.204,.277],
    [-.311,.281,-.136,.281],[-.056,-.106,.262,.187],[-.179,.166,.252,.187],
    [.399,-.106,.194,.367],[.174,.356,.374,.356],[.862,0,1.762,0],
    [1.736,0,1.343,.236],[1.736,0,1.343,-.236]])line(...a)
}

function roadEdge(g,path,strip,s,r,y,lo,hi){
 const ribbon=(a,b,Y,c,m)=>strip(g,path,s<0?-b:a,s<0?-a:b,Y,c,m,lo,hi);
 ribbon(r-.266,r,y+.005,0x3c4040,paving.setts);
 ribbon(r-.031,r+.173,y+.006,kerb,paving.granite);
 ribbon(r-.072,r-.046,y+.007,cinder,0)
}
function sections(start,end,gaps){
 const runs=[];let s=start;
 for(let [u,r]of gaps){
    if(u-r>s)runs.push([s,u-r]);
    s=max(s,u+r)
 }
 if(s<end)runs.push([s,end]);
 return runs
}

export function linnStreet(g,d,path,A,strip){
 const {start,end,half,cycle,width}=boulevard,V=3.418;
 // Leave the side streets in control at the dropped crossings.
 const old=[[26.4,2.021],[145.73,2.783],[207.06,2.7],[285,2.836],[358.1,2.34]];
 const mixed=[[440,3.717],[568.173,3.136],[666,5.404]];
 const cut=[[712.84,2.676],[923.5,2.573],[989,5.189],[1030,4.46],[1074,5.197],[1138,5.28]];
 const road=(a,b,w,c)=>strip(g,path,-w,w,A,c,51,a,b);
 road(0,374,V,0x665f59);road(374,start,V,0x646362);
 road(start,end,half,tar);road(end,path.len,V,tar);
 // The disused track is worn down to the level of the tar. Its dark
 // flangeway and polished inner edge disappear at the end of Old Quay.
 for(let s of [-1,1]){
    const r=s*.714;
    strip(g,path,r-.094,r+.094,A+.004,0x453f39,0,6.17,356.84);
    strip(g,path,r-.051,r+.051,A+.006,0x9c8972,3,6.17,356.84);
    strip(g,path,r-.018,r+.016,A+.008,0xdac9a8,49,6.17,356.84);
    // Each district has its own footway. It is kept below real sills
    // and thresholds, with a damp dark seam next to the kerb.
    for(let [from,to,gaps,k,c,l]of [
       [2.63,374,old,paving.herringbone,0x9c7760,s<0?7.449:7.735],
       [374,start,mixed,paving.concrete,0xb0a899,9.11],
       [start,end,cut,paving.slabs,0xaaa598,s<0?8.713:10.716],
       [end,path.len-25,[[1175.9,4.16]],paving.slabs,0xa49d91,7.061]
    ]){
       const w=from===start?half:V;
       for(let [a,b]of sections(from,to,gaps)){
          roadEdge(g,path,strip,s,w,A,a,b);
          const lay=(u,v,y,t,m)=>strip(g,path,s<0?-v:u,s<0?-u:v,A+y,t,m,a,b);
          lay(w+.049,l,-.028,c,k);
          lay(w+.224,w+.364,-.022,0x817567,paving.granite);
          if(from===start){
             lay(3.889,5.371,-.0091,0x736c64,paving.setts);
             for(let t of [3.839,5.37])lay(t,t+.063,-.003,kerb,paving.slabs);
          }
          if(from===2.63){
             lay(l-.181,l,-.024,0xc4ad8e,paving.granite);
             lay(w+.511,w+.717,-.02,0x79604e,paving.setts)
          }
       }
    }
 }
 // A two-way, 2.5 m strip of burnt umber aggregate. The opposite
 // bank stays entirely pedestrian. Keep the line through minor mouths.
 for(let [a,b]of sections(start,end,[[989,4.705],[1074,5.195],[1138,5.28]])){
    strip(g,path,cycle,cycle+width,A-.004,0x865b45,paving.cycle,a,b);
    for(let t of [cycle+.041,cycle+width-.102])strip(g,path,t,t+.056,A+.002,0xcebc9d,0,a,b);
    for(let t=a+2;t<b-2;t+=6.422)strip(d,path,cycle+1.227,cycle+1.273,A+.003,0xd0bda0,0,t,t+1.169);
    for(let t=a+8;t<b-3;t+=65.43)for(let s of [-1,1]){
       emblem(d,path.at(t+1.492*s),cycle+width*.5+s*.624,A+.006,s)
    }
 }
 // Reassurance marks across the mouths of the two main junctions.
 for(let t of [989,1074])for(let r of [cycle,cycle+width-.183]){
    for(let j=-5;j<=5;j++)strip(d,path,r,r+.183,A+.042,0xc7bda7,0,t+.919*j-.266,t+.919*j+.266)
 }
 for(let [t,r]of cut)for(let s of [-1,1]){
    if(t+r>end)continue;
    // A bevel terminates each side of the kerb. One face slopes 3.6 cm
    // over 88 cm. Longitudinal ribs are aligned with the crossing.
    for(let u of [-1,1]){
       const a=path.at(t+r*u),b=path.at(t+(r-.881)*u);
       g.polygon([a.p(0,A+.006,s*3.481),a.p(0,A+.006,s*3.812),
          b.p(0,A-.03,s*3.812),b.p(0,A-.03,s*3.481)],kerb,0);
       for(let i=0;i<7;i++)a.box(d,.162*u,A-.007,s*(3.89+i*.151),.31,.031,.067,0xceaa66,4)
    }
 }
 for(let t=381;t<end-5;t+=8.813){
    if([...mixed,...cut].some(([at,r])=>Math.abs(at-t)<r+2.82))continue;
    strip(d,path,-.047,.047,A+.004,0xc3b49c,0,t,min(end,t+2.736))
 }
}

// A side road may end on the centre line for route planning. Trim its
// visible kerbs to the shoulder rather than painting across the rails.
export function junction(drive,path,index){
 const station=({2:149,3:205,4:289,5:360,6:441,8:567,9:669,10:988,11:1076,12:1146,14:1031})[index];
 if(!station)return path;
 const D=drive.at(station),back=index===8||index===14;
 const A=path.at(back?path.len:0);
 const rate=A.u*D.w-A.w*D.u;
 const sign=Math.sign(back?-rate:rate);
 if(Math.abs(rate)<.442)return path;
 const e=station>=boulevard.start?3.48:3.389;
 return {...path,clip:(P,t)=>{
    if((back?path.len-t:t)>14)return P;
    const y=(P[0]-D.x)*D.w+(P[2]-D.z)*D.u;
    if(y*sign<e){
       const s=(e*sign-y)/rate;P[0]+=A.u*s;P[2]-=A.w*s
    }
    return P
 }}
}
