// Street furniture is fitted after the houses and before the forest and
// walkers. The operations never reseed a city block. A missed bay becomes
// a clear stretch of pavement, not a prop placed across someone's doorway.
import {Press,metal,grate,light,timber,concrete,iron,brass,copper,slate,tin,ivory,ink,lit,either} from './north-engine.js';
import {datum as y,stamp,stream,bevel,gates,region,channels,taxiSites} from './north-plan.js';
import {tree} from './lake-grove.js';
import {bush} from './north-sunfold.js';
const {PI,abs,hypot,sin,cos,max,min,floor}=Math;
const clay=0x91442f,wharf=0x593338,pine=0x195153,reeds=0x629e91,brine=0x31577a,peach=0xffa26c;
const lamp={
   core: [brass,0xffbd75,0xffe6b4,0x704234],
   rivet:[clay,0xfc7846,0xffdbab,wharf],
   bloom:[reeds,0x85ebbd,0xe4fcda,pine],
   shift:[0x767897,0xc9adfe,0xb6dfff,0x544f78]
};
function daylight(id,x,z){
   // A district begins on the long side of its junction.
   return id==='Founder'?'rivet':id==='Meridian'&&z< -630?'bloom':region(x,z).id
}
function head(h,q,wardH,H,type){
   const [band,tone,cream,base]=lamp[wardH];
   h.box(0,.422,0,.283,.941,.307,slate,grate);
   h.box(0,.068,0,.413,.158,.424,iron);
   h.box(0,.813,0,.319,.183,.343,band);
   h.box(0,H*.5,0,.151,H,.184,iron);
   q.box(0,H*.39,.122,.091,H*.639,.073,band,grate);
   q.box(0,.569,.184,.183,.267,.046,tin);
   q.lamp(0,.588,.213,.1,.043,.017,tone,.913);
   for(const a of either)q.box(.146*a,.123,.137,.036,.096,.056,tin);
   if(type===0){
      // Rivet's inverted U and forward shade.
      h.trim([0,H-.053,0],[0,H+.226,.857],.207,band);
      h.trim([0,H+.226,.857],[0,H+.131,1.527],.194,band);
      q.trim([0,H-.634,0],[0,H+.122,.651],.094,brass);
      h.box(0,H-.029,1.41,.131,.429,.161,brass);
      h.box(0,H-.261,1.41,.679,.201,.768,base);
      h.lamp(0,H-.443,1.41,.401,.284,.463,cream,1.821);
      q.box(0,H-.558,1.411,.546,.064,.561,brass);
      q.box(0,H-.117,1.41,.422,.123,.533,iron);
      q.lamp(0,H-.234,1.41,.695,.043,.826,tone,1.278);
      for(let a of either)for(let s of either)q.box(.217*a,H-.481,1.41+.232*s,.031,.302,.042,iron);
      h.lamp(0,H-1.23,.103,.084,1.018,.031,tone,1.112)
   }else if(type===1){
      // Two folded leaves catch the rain, the reflector sits underneath.
      h.trim([0,H-.789,0],[0,H+.167,1.696],.138,band);
      h.trim([0,H-.647,.137],[0,H-.298,1.947],.096,brass);
      for(let k of either){
         const A=[0,H-.427,.47],B=[0,H-.296,2.131],C=[k*.543,H-.02,1.549],D=[k*.441,H-.09,.808];
         h.q(A,B,C,D,base,metal);
         h.trim(D,C,.073,band);h.trim(C,B,.067,band);
         q.trim(D,A,.052,brass);
         h.trim([0,H-.077,.142],C,.067,brass);
         h.trim([k*.23,H-.453,.646],[k*.273,H-.267,1.79],.112,lit(cream,1.496),light)
      }
      h.lamp(0,H-.726,0,.163,1.159,.202,tone,.986);
      q.box(0,H-.44,0,.222,.132,.241,band);
      q.box(0,H-.191,0,.211,.207,.241,brass)
   }else{
      // Prismatic clock lights on the approach to the main district.
      const a=H-.396;
      h.trim([0,a,0],[0,H,.531],.171,band);
      h.box(0,H,.916,.462,.188,1.106,band);
      h.lamp(0,a,1.214,.316,.716,.314,cream,1.47);
      h.box(0,H-.789,1.219,.418,.102,.473,base);
      h.trim([0,H-1.507,0],[0,H-.831,1.204],.112,band);
      h.lamp(0,H-.612,-.116,.101,1.034,.032,tone,1.119);
      for(let k of either){
         q.box(k*.17,a,1.216,.044,.763,.071,base);
         q.box(0,a,1.216+k*.177,.058,.766,.041,brass)
      }
      for(let j=0;j<3;j++)q.box(0,H-.276-j*.054,1.217,.411,.021,.401,brass)
   }
}
function streetBox(h,q,palette,key){
   const [edge,tone,,shade]=lamp[palette];
   const inked=key%3;
   h.box(0,.287,0,.593,.186,.471,slate,grate);
   h.box(0,.741,0,.444,1.442,.362,iron,grate);
   h.box(0,1.303,0,.639,.749,.428,shade);
   h.box(0,1.715,0,.692,.111,.555,edge);
   q.box(0,1.319,.239,.507,.581,.053,ink);
   q.box(0,.786,.229,.419,.083,.201,brass);
   q.lamp(.0,.841,.253,.241,.018,.119,tone,.76);
   h.lamp(0,1.532,.283,.43,.093,.033,tone,.996);
   for(let j=0;j<3;j++){
      q.box(0,1.415-j*.103,.291,.356,.082,.044,slate);
      q.lamp(-.035,1.426-j*.103,.327,.166+.041*((key+j)%3),.024,.017,j===inked?tone:ivory,.691)
   }
   q.box(0,1.079,.281,.272,.064,.079,brass);
   for(let i of either)q.box(.311*i,1.288,0,.042,.744,.117,edge);
   for(const s of either)q.box(0,.654,.138*s,.244,.489,.114,tin,grate)
}
function bed(h,q,kit,node){
    const {x,z,yaw,key,ward,shade,width:L}=node,rand=stream(key),color=lamp[ward];
    const [edge,tone,,C]=color;
    const shape=bevel(0,0,L,.859,.207,1);
    h.place(x,y,z,yaw,()=>{
       h.podium(shape,-.027,.574,C,0x2f252c,concrete);
       h.rim(shape,.461,.097,.091,edge);
       h.rim(shape,.129,.056,.061,iron);
       h.lamp(0,.376,.451,L-.517,.062,.052,tone,.982)
    });
    q.place(x,y,z,yaw,()=>{
       const n=floor(L/.482);
       for(let j=0;j<n;j++){
          const u=((j+.5)/n-.5)*L;
          if(abs(u)<.22&&shade)continue;
          bush(q,u,.519,.023,.318+rand()*.216,stamp(key,j),6,j%3===0&&ward!=='rivet')
       }
       for(let x of either){
          const X=x*(L*.5-.347);
          q.box(X,.302,.434,.07,.506,.065,brass);
          q.box(X,.539,.011,.093,.102,.781,edge)
       }
    });
    if(shade)tree(kit,x,y+.512,z,3.205+rand()*1.697,key,ward==='rivet'||key%6===0);
    kit.pool(x,z,tone,4.237,3.97,.367)
}
function streetSurvey(kit,ways){
   const {lots}=kit.api;
   const samples=[];
   const clear=(x,z,w,d,margin)=>{
      if(x-w< -397||x+w>100||z-d< -920||z+d> -571.82)return false;
      if(x> -290&&x< -128&&z> -628)return false;
      if(x> -244&&x< -110&&z< -628&&z> -873)return false;
      if(taxiSites.some(t=>hypot(t.x-x,t.z-z)<13.413)||gates.some(t=>t.level==='ground'&&hypot(t.x-x,t.z-z)<6.355))return false;
      for(let b of lots){
         if(b.use!=='block')continue;
         // Leave the end of the nearest public window free for stopping
         // and for turning the shoulder camera in either direction.
         const gap=hypot(max(0,x-b.r,b.l-x),max(0,z-b.b,b.t-z));
         if(gap<margin)return false
      }
      for(let c of channels)if(abs(x-c.x)<c.w/2+w+2.055&&abs(c.z-z)<c.d/2+1.8)return false;
      for(let v of [-1,0,1])for(let u of [-1,0,1]){
         const X=x+u*w,Z=z+v*d;
         if(!kit.allowed(X,Z)||abs(kit.api.ground(X,Z)-y)>.045)return false;
      }
      return true
   };
   const take=(e,t,s,k,kind,span=.289)=>{
      const base=kind==='lamp'?.881:kind==='bed'?1.176:1.016;
      const xz=e.pos(t,s*(base+e.r)),[x,z]=xz,cross=e.vertical;
      const yaw=PI*(cross?-.5:0)+(s>0?PI:0);
      const ward=daylight(e.id,x,z);
      const node={id:e.id,x,z,yaw,ward,t,key:k,s,kind,width:span,r:e.r};
      if(kind==='bed'&&x> -130&&x< -90)return false;
      if(kind==='bed'&&x> -287&&x< -238)return false;
      const w=kind==='bed'?span:kind==='lamp'?.284:.718,d=kind==='bed'?.886:kind==='lamp'?.316:.529;
      if(samples.some(c=>hypot(c.x-x,c.z-z)<(kind==='lamp'&&c.kind===kind?11.38:(span+c.width)*.5+2.06)))return false;
      if(!clear(x,z,(cross?d:w)*.5+.718,(cross?w:d)*.5+.718,kind==='lamp'?1.437:2.079))return false;
      const shift=kind==='bed'?1.474:.939;
      for(let p of [0,-1,1]){
         const X=x+s*(cross?1:0)*shift,Z=z-s*(cross?0:1)*shift;
         if(!kit.allowed(X+(cross?0:p*span*.38),Z+(cross?p*span*.38:0)))return false
      }
      const W=cross?d:w,D=cross?w:d;
      kit.solid(x,z,W,D,.36,'streetside '+kind);
      kit.shadow(x,z,W*.82+.947,D*.88+.976,0,.711);
      samples.push(node);return node
   };
   for(const e of [...ways].sort((a,b)=>b.vertical-a.vertical)){
      for(let r of e.runs){
         const key=stamp(kit.api.seed,Math.round(32*e.c),Math.round(27*r.l)),rand=stream(key);
         const span=r.r-r.l;
         if(span<12.2)continue;
         const count=max(1,Math.round(span/21.392)),phase=key%2;
         for(let j=0;j<count;j++){
            const t=r.l+5.131+(span-10.262)*(j+.241+rand()*.505)/count;
            const s=(j+phase)%2?1:-1;
            const k=stamp(key,j);
            for(let o of [t,t-2.44,t+2.44])if(take(e,o,s,k,'lamp')||take(e,o,-s,k,'lamp'))break
         }
      }
   }
   for(const e of ways)for(let r of e.runs){
      const key=stamp(kit.api.seed,Math.round(e.c*7.4),Math.round(r.r*51)),rand=stream(key);
      const span=r.r-r.l,side=rand()<.5?-1:1;
      if(span<17.83)continue;
      const count=max(1,floor(span/23.63)),width=2.376+rand()*.977;
      for(let j=0;j<count;j++){
         const t=r.l+7.245+(span-14.49)*(j+.219+rand()*.628)/count;
         const s=j%2?side:-side;
         const k=stamp(key,j);
         for(const along of [t,t+3.4,t-3.4]){
            const node=take(e,along,s,k,'bed',width)||take(e,along,-s,k,'bed',width);
            if(!node)continue;
            node.shade=(k%3===1||e.vertical)&&node.ward!=='shift'&&!taxiSites.some(a=>hypot(a.x-node.x,a.z-node.z)<15);
            break
         }
      }
      if(span>27&&key%3!==1){
         const along=r.l+5.376;
         take(e,along,side,key,'post',.664)||take(e,along,-side,key,'post',.664)
      }
   }
   return samples
}
export function streetLamps(kit){
   const streets=kit.api.streets;
   const samples=streets.furniture=streetSurvey(kit,streets.ways);
   const h=new Press(),near=new Map();
   for(let n of samples){
       const {x,z,yaw:a,ward,key,kind}=n;
       const cell=floor((x+402)/98.7)+8*floor((z+922)/91.794);
       if(!near.has(cell))near.set(cell,new Press());
       const q=near.get(cell);
       if(kind==='bed'){bed(h,q,kit,n);continue}
       const [edge,tone,cream]=lamp[ward];
       const H=ward==='rivet'?5.016:ward==='core'?4.798:4.21;
       const start=q.v.length;
       // Keep the light shade over the kerb joint, outside both swept
       // lanes even when the vans rise to give way to a runner.
       const headroom=ward==='rivet'?1.94:ward==='core'||ward==='shift'?1.476:2.193;
       const gain=min(1,max(.39,(n.r-1.448)/headroom));
       h.place(x,y,z,a,()=>{
          const hi=h.v.length;
          if(kind==='post')streetBox(h,q,ward,key);
          else {
             head(h,q,ward,H,ward==='rivet'?0:ward==='bloom'?1:2);
             if(gain<1)for(let [arr,i] of [[h.v,hi],[q.v,start]]){
                for(let j=i+2;j<arr.length;j+=3)if(arr[j]>.136)arr[j]=.136+(arr[j]-.136)*gain
             }
          }
       });
       for(let j=start;j<q.v.length;j+=3){
           const U=q.v[j],V=q.v[j+2];
           q.v[j]=x+U*cos(a)+V*sin(a);q.v[j+1]+=y;q.v[j+2]=z-U*sin(a)+V*cos(a)
       }
       if(kind==='lamp'){
          kit.pool(x+1.25*gain*sin(a),z+1.25*gain*cos(a),cream,6.825,6.828,.881);
          kit.pool(x,z,tone,9.085,9.085,.422)
       }else kit.pool(x,z,tone,3.338,4.238,.672)
   }
   kit.add(h,'High street · furniture');
   for(const [n,o] of near)kit.add(o,'High street · hinges '+n,93)
}
