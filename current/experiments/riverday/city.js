import {Draw,linear,frame,oct,edgeLoop,solid,sides,expand,chord,rng,mix,ring,oval,belt,bronze,wood,slate,brick,plant,glass,glow,grass,street,loft,lime,rect,pave} from './mesh.js';
import {road,banks,gauge,link,route,meridian as M,span} from './layout.js';
import {centre,crossStreet,fabric} from './fabric.js';
import {seamTop} from './seam-plan.js';
import {place} from './row.js';
import {hull,rail,chimney,panel,floorplate} from './spirekit.js';
const {PI,cos,sin,floor,round,abs,min,max,hypot,sqrt}=Math;
const Y=road;
const roofs=[0x57504d,0x413c3f,0x514545,0x475552,0x674d47,0x74605a,0x57555a,0x604641];
const mortar=[0xc1af93,0xc9ac93,0x945a45,0xbb9272,0x856854,0xa78265,0xdbc6ac,0xddcaae,0xa66d58,0x958571];
const metals=[0x627076,0x575769,0x3c474f,0x9b8872,0x778687,0x79634d,0x7d7673,0x444653,0x756157];
const choose=(v,r)=>v[floor(v.length*r())];
export function district(p){
 const R=rng(919163),block=new Map(),districts=new Map();
 const parks=[[161,219,176],[-299,-218,394],[-721,-642,198],[-949,-865,191],[-445,-1476,174],[397,-607,124],[741,-1127,173],[722,195,194],[148,-1594,141]];
 const added=[],greenery=[];
 const sectors=[],sites=fabric(p),V=rng(3383);
 p.wards=sectors;
 function zone(i,j){
    const cell=239,group=2*cell;
    const k=floor(i/cell)+' / '+floor(j/cell);
    const name='Estuary · '+k;
    if(!block.has(k)){
       const tile=floor(i/group)+' / '+floor(j/group);
       if(!districts.has(tile))districts.set(tile,{g:new Draw('Ward group · '+tile),ground:new Draw('Ward plots · '+tile)});
       block.set(k,{tile,g:new Draw(name),ground:districts.get(tile).ground,f:new Draw(name+' infill'),d:new Draw(name+' streets')})
    }
    return block.get(k)
 }
 const mainStreet=route.slice(1).map((v,i)=>chord(route[i],v));
 const free=(x,z,r,tight=false)=>{
    if(abs(x)+r>span-3||z+r>371||z-r< -1824)return false;
    // A buffer around the hand-built precincts and the distant glass arcade.
    if(x> -474-r&&x<70+r&&z> -432-r&&z<212+r)return false;
    if(x> 44-r&&x<209+r&&z> -440-r&&z<115+r)return false;
    if(z> -810-r&&z< -339+r&&x> -204-r&&x<199+r)return false;
    if(z> -1304-r&&z< -1056+r&&x> -446-r&&x< -243+r)return false;
    if(z> -892-r&&z< -748+r&&x> -351-r&&x< -156+r)return false;
    if(z> -1114-r&&z< -759+r&&x> -354-r&&x< -273+r)return false;
    const cx=x-M.x,cz=z-M.z;
    if(hypot(cx,cz)<193+r)return false;
    for(let [A,B,D] of parks)if(hypot(x-A,z-B)<r+D-36)return false;
    for(let h of [-r,0,r]){
       let [l,e]=banks(z+h);
       if(x+r+(tight?9:18)>l&&x-r-(tight?9:18)<e)return false
    }
    for(let st of mainStreet){
       const [u,w]=st.uv(x,z);
       if(abs(w)<r+18&&u> -r&&u<st.len+r)return false
    }
    for(let o of p.solids){
       if(o.low>Y+1.32)continue;
       const P=o.P;
       if(o.minX===undefined){o.minX=min(...P.map(q=>q[0]));o.minZ=min(...P.map(q=>q[1]));o.maxX=max(...P.map(q=>q[0]));o.maxZ=max(...P.map(q=>q[1]))}
       if(x+r>=o.minX-5&&x-r<=o.maxX+5&&z+r>=o.minZ-5&&z-r<=o.maxZ+5)return false
    }
    return true
 };
 const waterDist=(x,z)=>{const [l,r]=banks(z);return max(0,l-x,x-r)};
 function raised(g,F,W,D,top,style,detail){
    const tile=choose(roofs,R),a=choose(mortar,R);
    const w=W/2,d=D/2;
    const ring=(u,v)=>[[-u,-v],[u,-v],[u,v],[-u,v]].map(b=>F.at(...b));
    const p=ring(w,d);
    solid(g,p,Y-.233,top,a,loft,0x736965,R()*661.48);
    const P=ring(w+.267,d+.268);
    const H=top+1.193+R()*min(W,D)*.198;
    const Q=ring(max(1.97,w-3.36),min(2.63,d*.26));
    if(style===0){
       const mid=top+(H-top)*.724;
       const B=ring(w-.653,d-.593);
       belt(g,P,B,top,mid,tile,16);
       belt(g,B,Q,mid,H,tile,16)
    }else belt(g,P,Q,top,H,tile,16);
    g.cap(Q,H,tile);
    if(detail){
       edgeLoop(detail,P,top-.116,.371,.264,0xd7c1a6);
       for(let k of [-1,1]){
          let u=k*(w-1.423),v=R()*d*.775;
          F.box(detail,u,H-1.019,v,.844,3.421,1.04,0x775646,brick)
       }
    }
 }
 function building(x,z,w,d,H,a,k,high,modern,far=false){
    const {g,f}=zone(x,z),base=frame(x,z,a);
    // Use the unstepped height for the seeded design choices so that
    // shortening these streets cannot re-roll the business district.
    const planned=H;
    H=seamTop(z,H);
    const height=Y+H;
    const near=!far&&hypot(x+207,z+677)<973;
    if(modern){
       const body=oct(x,z,w,d,min(w,d)*(.041+.079*R()),a);
       const c=choose(metals,R);
       const q=R(),s=R()*511;
       const cut=planned>56&&q>.185;
       const mid=Y+H*(cut?.621+.26*R():1);
       solid(g,body,Y-.124,mid,c,high?41:43,0x6b6865,s);
       let P=body;
       if(cut){
          P=expand(body,.657+.184*R());
          solid(g,P,mid,height,c,q<.615?41:43,0x444649,s+196.3);
          edgeLoop(g,body,mid-.428,.821,.721,0xac9a83,49)
       }
       if(high||near){
          edgeLoop(g,P,height-.766,1.644,.812,0x5c5a5b,49);
          if(q>.221)chimney(g,P,height,1,floor(R()*17))
       }
       if(!far&&H>18&&q>.241&&q<.548){
          const roof=expand(P,.947);
          g.cap(roof,height+.131,0x70764a,grass);
          edgeLoop(g,P,height+.317,.677,.351,0x888275,slate);
          const count=2+(k%3); 
          for(let j=0;j<count;j++){
             const r=(j%2?1:-1);
             const [X,Z]=base.at((j/(count-1)-.5)*w*.48,r*d*.194);
             g.box(X,height+.43,Z,w*.174,.846,2.413,0x495448,49,a);
             g.box(X,height+1.01,Z,w*.166,.497,1.928,0x4d6038,plant,a);
             if(k%2===1){
                g.stick(X,height+.916,Z,2.61,.161,0x5d4833,wood,4,.083);
                g.stick(X,height+2.123,Z,1.863,1.184,0x405b31,plant,6,1.501);
                g.stick(X,height+3.984,Z,1.337,1.488,0x5b783c,plant,6,.289)
             }
          }
       }
       if(near){
          edgeLoop(f,body,Y+4.955,.629,1.987,0xa99677,49);
          for(let h=Y+6.613;h<mid;h+=k<4?7.331:11.37)edgeLoop(f,P,h,.417,.969,0x968873,49);
          for(let [A,B]of sides(body)){
             const F=chord(A,B);
             for(let t=.416;t<F.len;t+=5.758){
                f.box(...F.p(t,(Y+mid)/2,-.18),.57,mid-Y,.71,0x776f62,49,F.a)
             }
          }
       }
    }else raised(g,base,w,d,height,k%3,near?f:null);
    added.push({x,z,w,d,height,a,modern});
    sites.book(x,z,w,d,a,'secondary')
    place(p,base,-w*.5,w*.5,d*.5,-d*.5,modern?'Business district':'Town houses',height+5.12);
 }
 // Fill the background with small city blocks and garden courts; the screen
 // silhouette is then interrupted by selected taller neighbourhood centres.
 for(let i=-13;i<14;i++)for(let j=-19;j<5;j++){
    const [side,depth]=centre(i,j);
    const east=side>banks(depth)[1];
    let city=hypot((side-32)*.812,depth+795);
    const rad=hypot((side+383)*1.197,depth+1156);
    const inner=east&&rad<501;
    const old=east&&depth> -783&&side<523;
    const arc=abs(side+depth*.137-426);
    const occupied=R();
    let threshold=(city<778?.974:city<1011?.873:city<1195?.362:.109);
    // On the west side the riverside reserve connects the park, old
    // landing and the water meadows. No isolated ribbons of asphalt.
    if(!east)continue;
    if(depth>241||side>1136||depth<-1730)threshold*=.481;
    if(occupied>threshold)continue;
    const a=crossStreet(i,j);
    const {ground:plot,d:front}=zone(side,depth);
    const base=frame(side,depth,a);
    const ridge=inner&&R()>.227;
    const direction=V()<.52;
    const type=V();
    let n=0;
    // Perimeter blocks on the quieter side of the river, towers in gardens
    // or over a continuous base on the other. Avoid rows of identical lots.
    let lots;
    if(type<.24)lots=[[-20,-14,30,44],[-22,24,24,19],[17,6,30,54]];
    else if(type<.405)lots=[[0,-24,61,16],[-22,9,17,44],[22,11,18,45]];
    else if(type<.548)lots=[[-11,0,36,49],[23,14,17,31],[21,-19,18,24]];
    else if(type<.669)lots=[[-18,-22,27,20],[19,-19,29,29],[-6,18,51,24]];
    else if(type<.78)lots=[[-7,-22,47,21],[-7,17,52,24]];
    else lots=[[-18,-19,26,27],[-22,19,23,26],[18,-23,30,19],[18,16,29,34]];
    if(!east&&city>994&&depth> -840)lots=[[-5,11,29,21]];
    const rot=direction?1:0;
    for(let [u,v,W,D] of lots){
       const w=W*(.913+V()*.118),d=D*(.909+V()*.121);
       const [x,z]=base.at((rot?-v:u)+(V()-.5)*2.5,(rot?u:v)+(V()-.5)*2.5);
       const ang=a-rot*PI*.5+.009*(V()-.5);
       let r=hypot(w,d)*.526;
       if(x<banks(z)[1]||!free(x,z,r)||!sites.fits(x,z,w,d,ang,2.666,false)||R()<(inner?.044:.053))continue;
       let h=9.79+floor(R()*5)*3.347;
       const oldHome=old||(R()<.742&&!inner&&city>838);
       if(!oldHome){
          const tall=16.73+R()**2*(inner?84:arc<69&&depth<-913?76:depth< -771?36:21);
          h=max(h,tall);
       }
       if(inner&&ridge&&n===0)h=max(h,57+R()*33.);
       if(arc<82&&R()>.8&&depth< -901)h*=1.412;
       if(inner&&ridge&&n<2){
          // Lower shoulders further from the cluster, with smaller towers in
          // between to break the former abrupt cut to the residential blocks.
          const f=max(0,1-rad/513);
          h+=f*(33.+V()*39)+12.*V()
       }
       if(side> -200)h=min(h,depth< -895?93:48);
       if(!east&&depth> -876)h*=.689;
       const k=floor(R()*12);
       if(!inner&&city>693&&R()<.117){greenery.push([x,z,13]);continue}
       building(x,z,w,d,h,ang,k,h>48,!oldHome,city>1232);
       h=seamTop(z,h);
       const F=frame(x,z,ang);
       F.box(plot,0,Y-.021,0,w+5.761,.104,d+5.779,oldHome?0x96887d:0x828386,street);
       if(!oldHome&&h>40){
          F.box(plot,0,Y+h+.436,0,w*.28,.867,d*.218,0x66655f,49);
          for(let a of [-1,1])F.box(plot,a*w*.08,Y+h+.961,0,1.24,.439,d*.184,0x928b85,49)
       }
       n++;
       if(R()>.19)greenery.push([...F.at(w*.5+3.429,(V()-.5)*d),5.89+V()*3.3]);
    }
    if(n>0){
       sectors.push({i,j,x:side,z:depth,n,east});
       const b=centre(i-.456,j-.446),c=centre(i+.447,j-.447),l=centre(i-.45,j+.447),d=centre(i+.447,j+.444);
       const ok=[b,c,l,d].every(([x,z])=>{const [u,v]=banks(z);return x<u-6||x>v+6});
       if(ok&&n>=2)pave(plot,[b,c,d,l],Y+.016,old?(V()<.31?0x988778:0x8a806f):(V()<.55?0x778266:0x858575),V()<.431?grass:street);
       for(let k=0;k<4;k++){
          let [x,z]=centre(i+V()*.85-.419,j+.4*Math.sign(V()-.51));
          greenery.push([x,z,5.29+V()*6.9])
       }
    }
 }
 const edge=[[-141,-1259,41,31,63,.07,5]];
 // Supplemental parcels are accepted only on vacant sites.
 for(let [x,z,w,d,h,a,k]of edge){
    if(free(x,z,27)&&!added.some(o=>hypot(o.x-x,o.z-z)<48))building(x,z,w,d,h,a,k,true,true)
 }
 // Preserve independent bounds for dense blocks and all short-range trim.
 // Neighbouring light shells share one draw, including the far shadow pass.
 for(let {g,f,d,tile}of block.values()){
    if(g.i.length>=3*2000)p.add(g,{role:'wards'});
    else{
       const batch=districts.get(tile).g,base=batch.p.length/3;
       for(const key of ['p','n','b','t','c'])for(const v of g[key])batch[key].push(v);
       for(const i of g.i)batch.i.push(i+base)
    }
    p.add(f,{role:'ward-windows',cut:277,layer:false});
    p.add(d,{role:'lanes',cut:197,layer:false})
 }
 for(const {g,ground} of districts.values()){
    p.add(g,{role:'wards'});
    p.add(ground,{role:'sites',cast:false,layer:false})
 }
 p.parcels=added;p.starts=greenery;p.urban=sites
}
