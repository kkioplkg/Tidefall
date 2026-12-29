// A parcel survey, shared by the walking surface, night porters and the
// drainage crew. North-south streets stop at the district edge. East-west
// streets enter the spillway only on a real bridge.
import {bounds,platformX,datum,channels,stamp,stream,region} from './north-plan.js';
import {piers} from './waterfront-plan.js';
import {Press,lit,ink,iron,slate,metal,light,grate,brass,copper,tin,ivory,paving,either} from './north-engine.js';
const {abs,PI,ceil,floor,min,max,sin,cos,hypot}=Math;
const asphalt=27,stone=28,paint=29;
const y=datum-.021;
const themes={
  core:{top:0x353040,walk:0x685864,trim:0xb88350,hue:0xffcc8a,band:0x836655},
  rivet:{top:0x332e39,walk:0x624b52,trim:0xba6847,hue:0xff9268,band:0x784536},
  bloom:{top:0x222e40,walk:0x496070,trim:0x65988d,hue:0x8ef2cd,band:0x31645f},
  shift:{top:0x2c304d,walk:0x515974,trim:0x8279a0,hue:0xc5b8ff,band:0x52476b}
};
export function streetSurvey(){
   const ways=[],crossings=[];
   function add(id,vertical,c,a,b,r,bank=-1){
      const pos=vertical?(t,q=0)=>[c-q,t]:(t,q=0)=>[t,c+q];
      const channel=channels[bank],stops=[];
      const BR=channel&&channel.bridges.includes(c);
      const width=BR?channel.w/2+.019:0;
      if(channel)stops.push([channel.x-channel.w/2-.162,channel.x+channel.w/2+.162,'cut']);
      const lane={id,c,a,b,r,vertical,bank,stops,pos,bridge:BR?[channel.x-width,channel.x+width]:null,
        x0:vertical?c-r:a,x1:vertical?c+r:b,z0:vertical?a:c-r,z1:vertical?b:c+r};
      ways.push(lane);return lane
   }
   for(let i=1;i<8;i++){
      const z=bounds.s-44*i,r=i===1||i===7?3.19:i===3||i===5?3.11:2.37;
      add('W'+i,false,z,-394,i===1? -289.38:i<4? -246.461:-250.21,r,0);
      add('E'+i,false,z,i===1? -128.81:i===2||i===6? -90.787:i===7? -147.02:-90.751,97.21,r,1)
   }
   const north=[add('Founder',true,-298.5,-918.691,-573.382,3.411),
                 add('Meridian',true,-48.5,-918.691,-573.382,3.224),
                 add('Seed',true,1.5,-918.691,-573.382,2.641)];
   for(const a of north)for(const b of ways){
      if(b.vertical||a.c<=b.a||a.c>=b.b)continue;
      crossings.push({x:a.c,z:b.c,a,b});
      a.stops.push([b.c-b.r,b.c+b.r,b.id]);
      b.stops.push([a.c-a.r,a.c+a.r,a.id])
   }
   const walks=[{name:'gate',id:'Founder',t:-591.83,w:2.427,ward:'rivet'},
        {name:'ramp',id:'E1',t:platformX,w:2.528,ward:'bloom'},
        {name:'seam',id:'E7',t:platformX,w:2.536,ward:'shift'}];
   for(const w of walks)ways.find(e=>e.id===w.id).stops.push([w.t-w.w,w.t+w.w,'walk']);
   for(let e of ways){
      e.stops.sort((a,b)=>a[0]-b[0]);
      e.runs=[];
      let last=e.a,key='end';
      for(const [u,v,next] of [...e.stops,[e.b,e.b,'end']]){
          e.runs.push({l:last,r:u,before:key,after:next});
          last=v;key=next
      }
   }
   return {ways,crossings,walks}
}
// Replace only the top face of the old plinth. The paving and the carriage
// slabs share edges, so neither fights for depth from the 80th floor.
function tessellate(h,ways,l,r,t,b){
   h.box((l+r)/2,y-3.832,(t+b)/2,r-l,3.496,b-t,0x353447,paving);
   h.shell([[l,t],[r,t],[r,b],[l,b]],y-2.237,y,0x353447,paving);
   const cuts=(l,r,items)=>[...new Set([l,r,...items.flat().filter(v=>v>l&&v<r)])].sort((a,b)=>a-b);
   const band=cuts(t,b,[...ways.map(q=>[q.z0,q.z1]),[-628,-679]]);
   for(let a=1;a<band.length;a++){
      const Z=band[a-1],B=band[a],z=(Z+B)*.5;
      const active=ways.filter(w=>w.z0<z&&w.z1>z&&w.x1>l&&w.x0<r);
      const intervals=cuts(l,r,[...active.map(q=>[q.x0,q.x1]),[-248.5,-107.8,-48.5]]);
      for(let k=1;k<intervals.length;k++){
         const X=intervals[k-1],U=intervals[k],x=(X+U)*.5;
         const road=active.filter(q=>q.x0<x&&q.x1>x);
         const ward=region(x,z).id,style=themes[ward],a=road[0];
         const v=a?.vertical;
         const outside=x< -248.5||x> -91||z< -875&&x> -148;
         const tint=road.length?style.top:outside?style.walk:0x353447;
         const uv=(x,z)=>!a?[x,z]:road.length>1?[x,7]:v?[z,a.c-x]:[x,z-a.c];
         h.plane([X,y,Z],[U,y,Z],[U,y,B],[X,y,B],tint,road.length?asphalt:outside?stone:paving,[uv(X,Z),uv(U,Z),uv(U,B),uv(X,B)])
      }
   }
}

// A flared end beside each crossing lowers the stone to the road surface.
// Brass dovetails and drain slots are close-range geometry only.
function curb(h,q,lo,hi,s,r,theme,id){
    const {trim,hue,band}=theme;
    const track=r*s,point=(x,n,y=0)=>[x,y,track+n*s];
    const length=hi-lo;
    if(length<1.63)return;
    const ramp=min(.953,length*.188);
    const A=lo+ramp,B=hi-ramp;
    const run=(a,b,v,w,H,C,k=metal,o=q)=>o.q(point(a,v,H),point(a,w,H),point(b,w,H),point(b,v,H),C,k);
    for(const [v,w,c] of [[-.041,.176,0x677185],[.176,.239,trim],[.239,.397,0x313d4d]]){
       h.q(point(lo,v,.012),point(lo,w,.012),point(A,w,.063),point(A,v,.063),c,metal);
       h.q(point(B,v,.063),point(B,w,.063),point(hi,w,.012),point(hi,v,.012),c,metal);
       run(A,B,v,w,.063,c,metal,h)
    }
    for(const [a,b,H,J] of [[lo,A,.012,.063],[A,B,.063,.063],[B,hi,.063,.012]]){
       h.q(point(a,-.041,.001),point(a,-.041,H),point(b,-.041,J),point(b,-.041,.001),iron,metal);
       h.q(point(a,.397,H),point(a,.397,.001),point(b,.397,.001),point(b,.397,J),iron,metal)
    }
    run(lo,hi,-.269,-.055,.009,ink,paint,h);
    run(lo,hi,-.291,-.254,.015,trim,metal,q);
    const spans=max(1,floor((B-A)/1.312));
    for(let i=1;i<spans;i++){
       const X=A+(B-A)*i/spans;
       run(X-.023,X+.021,-.044,.397,.065,ink);
       if((i+id)%4===1){
           run(X-.421,X+.424,.263,.369,.069,band);
           run(X-.267,X+.261,.278,.343,.073,lit(hue,.733),light);
           for(let j=-5;j<=5;j++){
              const u=X+j*.08;
              run(u-.013,u+.014,-.256,-.073,.013,tin)
           }
       }
    }
    const split=floor((B-A)/11.3);
    for(let j=0;j<split;j++){
        const x=A+(B-A)*(j+.58)/split;
        run(x-.737,x+.737,.436,.822,.018,iron);
        for(let k=-11;k<=11;k++){
           const u=x+k*.061;
           run(u-.017,u+.017,.45,.796,.025,0x68778b)
        }
    }
}
function carriage(kit,h,q,way){
   const {a,b,c,r,pos,vertical}=way;
   // Build in the coordinates of a single street, then place the
   // complete section without duplicating geometry at intersections.
   const i=h.v.length,j=q.v.length;
   function put(o,k){
     for(let at=k;at<o.v.length;at+=3){
        const [u,v]=pos(o.v[at],o.v[at+2]);o.v[at]=u;o.v[at+1]+=y;o.v[at+2]=v
     }
   }
   function patch(a,b,u,v,c,mode=paint,Y=.017,o=h){
       o.q([a,Y,u],[b,Y,u],[b,Y,v],[a,Y,v],c,mode)
   }
   const junction=v=>v!=='end'&&v!=='cut'&&v!=='walk';
   let index=0;
   for(let {l,r:R,before,after} of way.runs){
      const len=R-l,X=(l+R)*.5;
      const theme=themes[region(...pos(X)).id];
      const atLeft=junction(before),atRight=junction(after);
      const spanA=atLeft&&(len>14||!atRight&&len>5.1),spanB=atRight&&(len>14||!atLeft&&len>5.1);
      const L=l+(spanA?4.08:before==='cut'?1.284:1.072);
      const H=R-(spanB?4.08:after==='cut'?1.284:1.072);
      for(const s of either){
         curb(h,q,l+(spanA?3.75:.7),R-(spanB?3.75:.7),s,r,theme,index++);
         if(H>L){
            const edge=s*(r-.457);
            patch(L,H,edge-.052,edge+.052,theme.trim);
            if(r>2.9)patch(L,H,edge-.214*s,edge-.24*s,0xaea6a1,metal,.019,q)
         }
      }
      // A broken inlay indicates a delivery corridor. Empty wheeled
      // strips are dark enough that the film of rain is still apparent.
      let count=floor((H-L)/4.68);
      for(let i=0;i<count;i++){
         const m=L+(i+.51)*(H-L)/count;
         if(r>2.7){
            patch(m-.722,m+.722,-.055,.055,i%5===1?theme.trim:0xbfb4a5);
            patch(m-.978,m-.783,-.082,.082,ink);
            patch(m-.933,m-.821,-.042,.042,lit(theme.hue,.697),light,.023,q)
         }else patch(m-.197,m+.197,-.038,.038,theme.trim)
      }
      // End stop. Brass strip and staggered ivory bars run across the
      // road only where there is a pedestrian crossing, never on a quay.
      for(const k of either){
         let cross=k<0?spanA:spanB;
         const end=k<0?l:R;
         const t=v=>end-k*v;
         if(cross){
            const n=r>2.7?11:9,w=(r*2-.268)/n;
            for(let f=0;f<n;f++){
               const v=(f-(n-1)*.5)*w;
               const worn=.043*cos(f*7.23+end);
               patch(t(1.267+worn),t(2.857+worn),v-.242*w,v+.242*w,f===0||f===n-1?theme.trim:f%4===2?0xb7aea5:0xd1c8b9);
               patch(t(1.018),t(1.139),v-.186*w,v+.186*w,theme.trim);
            }
            patch(t(3.514),t(3.67),.258*k,(r-.387)*k,0xb3afa5);
            for(const d of either){
               patch(t(.961),t(3.122),(r+.236)*d,(r+.718)*d,theme.band);
               for(let a=0;a<6;a++)for(let b=0;b<2;b++)patch(t(1.154+.349*a),t(1.218+.349*a),(r+.343+b*.204)*d,(r+.428+b*.204)*d,brass,metal,.028,q);
               patch(t(.87),t(3.396),(r+.148)*d,(r+.207)*d,lit(theme.hue,.691),light,.021)
            }
         }else if((k<0?before:after)==='cut'){
            const yes=!!way.bridge;
            const d=yes?.31:.65;
            for(let j=0;j<7;j++){
               const mid=r*(j-3)*.268;
               patch(t(.363),t(.363+d),mid-.097,mid+.097,yes?0xc9b99d:theme.trim)
            }
         }
      }
   }
   put(h,i);put(q,j)
}
// The first pair of crossings receive the island gangways. At the far
// terminus there is a matching cut to the projection room and lens shop.
function crossing(kit,h,q,e,stop,theme){
   const {r,pos}=e,v=stop.t,W=stop.w;
   function board(x,X,z,Z,C,y=.018,o=h,k=paint){
      const p=(t,u)=>{const [x,z]=pos(v+t,u);return [x,datum-.021+y,z]};
      o.q(p(x,z),p(X,z),p(X,Z),p(x,Z),C,k)
   }
   const n=13,w=(r*2-.173)/n;
   for(let i=0;i<n;i++){
      const mid=(i-(n-1)*.5)*w;
      const accent=i===0||i===6||i===12;
      for(const d of either){
         board(W*.123*d,W*.845*d,mid-w*.231,mid+w*.231,accent?theme.trim:0xd9cfc2);
         if(i%2===0)board(W*.95*d,W*1.036*d,mid-w*.303,mid+w*.303,0xc3bca9)
      }
      board(-W*.061,W*.061,mid-w*.171,mid+w*.171,theme.trim)
   }
   for(const a of either){
      board(-W-.196,W+.196,(r+.087)*a,(r+.858)*a,theme.band);
      board(-W,W,(r+.211)*a,(r+.269)*a,lit(theme.hue,1.121),.027,h,light);
      board(a*(W+1.281),a*(W+1.43),a*.161,a*(r-.364),0xb8ae9d);
      for(let i=-6;i<=6;i++){
         const V=i*W/6.43;
         for(let j=0;j<2;j++)board(V-.067,V+.067,(r+.367+.226*j)*a,(r+.453+.226*j)*a,brass,.03,q,metal)
      }
      const [x,z]=pos(v,a*(r+.194));
      kit.pool(x,z,theme.hue,5.036,5.036,.482)
   }
}
function feeders(kit,h,q){
   // Metred inlays lead from the two island thresholds to street level.
   const west=[[-289.079,-591.83],[-294.186,-591.83]];
   const east=[[-128.971,-585.73],[-104.66,-585.73]];
   for(let j=1;j<=8;j++){
      const a=j*PI/16;
      east.push([-104.66+9.82*sin(a),-585.73-9.82*(1-cos(a))])
   }
   east.push([platformX,-609.848]);
   function path(points,theme){
      const n=points.length;
      const along=(i,d)=>{
         const p=points[i],a=points[max(0,i-1)],b=points[min(n-1,i+1)];
         const unit=(p,q)=>{let x=q[0]-p[0],z=q[1]-p[1],m=hypot(x,z)||1;return [x/m,z/m]};
         const [x,z]=unit(a,p),[u,v]=unit(p,b),f=d/(1+x*u+v*z);
         return [p[0]-(z+v)*f,p[1]+(x+u)*f]
      };
      for(let i=1;i<n;i++){
         const [x,z]=points[i-1],[X,Z]=points[i],dist=hypot(x-X,z-Z);
         const lane=(d,a,H)=>{const [u,w]=along(d,a);return [u,y+H,w]};
         const band=(a,b,H,C,k)=>h.q(lane(i-1,a,H),lane(i-1,b,H),lane(i,b,H),lane(i,a,H),C,k);
         band(-2.36,2.36,.018,theme.walk,paving);
         for(let k of either){
            band(k*2.13,k*2.432,.029,theme.band,paint);
            band(k*2.06,k*2.133,.052,theme.trim,metal);
            band(k*1.774,k*1.842,.038,ink,grate);
            const m=ceil(dist/3.663);
            for(let j=0;j<m;j++){
               const [a,b]=along(i-1,k*1.814),[c,d]=along(i,k*1.814);
               const pt=s=>[a+(c-a)*s,b+(d-b)*s];
               const M=(j+.511)/m;
               h.strip(pt(M-.26/dist),pt(M+.264/dist),y+.048,.014,.077,lit(theme.hue,.91),light);
               const f=pt(M);
               if(j%2===0&&i%2===1)kit.pool(...f,theme.hue,3.71,3.53,.432)
            }
         }
      }
   }
   path(west,themes.rivet);path(east,themes.bloom)
}
export function streetBed(kit,h){
   const {ways,crossings,walks}=streetSurvey();
   const {n,s,l,r}=bounds,[L,R,N]=piers;
   tessellate(h,ways,l,r,n,N);tessellate(h,ways,l,L,N,s);tessellate(h,ways,R,r,N,s);
   const lanes=new Press(),west=new Press(),east=new Press();
   for(const e of ways)carriage(kit,lanes,e.pos(e.a)[0]<-209?west:east,e);
   for(const w of walks)crossing(kit,lanes,w.ward==='rivet'?west:east,ways.find(e=>e.id===w.id),w,themes[w.ward]);
   feeders(kit,lanes,east);
   kit.add(lanes,'Foundry & Seed · crossings');
   kit.add(west,'Rivet · storm drains',83);
   kit.add(east,'Sunfold · storm drains',83);
   kit.api.streets={ways,crossings,walks}
}
