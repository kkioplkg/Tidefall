import * as T from 'three';
import {Draw,grass,linear,slate,brick,wood,bronze,loft,glow,frame,oct,rng,pave,rect} from './mesh.js';
import {gauge,banks,road,span} from './layout.js';
import {windStudy} from './wind/edition.js';
import {tidalHeight} from './coast.js';
import {clamp,ease} from './weather.js';
const {PI,sin,cos,abs,floor,ceil,min,max,hypot,sqrt,exp}=Math;
// Shallow basins amid river meanders. Level floodplain near the quays;
// in the far distance, long hummocks tens of metres high. No perimeter rim.
export const pools=[
 [-792,-2671,341,218,-.58],[-2329,-3248,521,212,-.61],
 [-618,-3074,141,211,-.291],[1029,-2904,539,279,.75],
 [1586,-2593,187,351,.95],[-2657,-669,414,659,.278],
 [2230,-881,366,716,-.58],[2321,1094,514,747,.44],
 [-176,2096,956,438,.54],[-891,1533,382,251,.712],
 [1315,-4559,326,637,.261],[-4091,-5163,1468,571,-.423],
 [-6025,1460,879,1783,-.16],[6457,-1835,1434,658,-.33]
].map(([x,z,w,d,a])=>({x,z,w,d,c:cos(a),s:sin(a),limit:max(w,d)*1.446}));
const haze=(x,z)=>.418*sin(x*1.389+z*.589)+.311*cos(x*.744-z*1.007)+.271*sin(x*.627+sin(z*2.207));
import {reachStudy} from './wind/edition.js';
import {gradeSeam} from './seam-plan.js';
import {northernLand,riverbed} from './reach/earth.js';
export function upland(x,z){
 const U=abs(x);
 if(U<=1566&&(z>=-1877&&z<=432))return reachStudy&&z< -1827?northernLand(x,z,road):road;
 const e=ease(0,830,max(U-1566,-z-1877,z-882));
 const q=U+z;
 const g=haze(x*.0069,z*.0057),t=6+7.764*haze(x*.0084+1,z*.0091)+2.46*haze(x*.021,z*.0191);
 let h=road+e*(max(.053,t)+9.32*(.95+g));
 const k=ease(1972,6005,hypot(x,z+716));
 h+=k*(36+27.122*haze(x*.0033,z*.0029)+10.281*haze(x*.0041+51,z*.0047));
 let gap=1e6;
 if((z<-1819||z>365)&&(!windStudy||z>-6350)){
    const [a,b]=banks(z),d=max(0,a-x,x-b);
    gap=d;
    const w=z>365?ease(374,749,z):ease(-1827,-2099,z);
    h=h+(1.828-h)*w*(1-ease(0,533,d));
    if(d<33)h-=3.77*w*(1-ease(1,32,d));
 }
 for(let pool of pools){
    let u=x-pool.x,v=z-pool.z;
    if(abs(u)>pool.limit||abs(v)>pool.limit)continue;
    let r=hypot((u*pool.c-v*pool.s)/pool.w,(u*pool.s+v*pool.c)/pool.d);
    r+=.124*haze(x*.029,z*.029)+.116*haze(x*.009,z*.011);
    h+=(-12.77-h)*(1.-ease(.731,1.282,r))
 }
 const y=tidalHeight(x,z,h,gap);
 return reachStudy?gradeSeam(x,z,northernLand(x,z,y)):y
}
import {meadowTiles} from './meadow-tiles.js';
import {distantFields} from './distant-fields.js';
export function prairie(p){
 const farFields=distantFields(p),inland=[];
 // Hedges, field margins and rushes grow on the triangulated surface,
 // including the irregular edge along the river. Query a short list of
 // strips rather than planting at an unrelated analytical height.
 const lookup=new Map(),slices=[],slope=new Draw('Estuary · earthen banks');
 p.groundAt=(x,z)=>{
    if(z>=-1827&&z<=374&&abs(x)<=span)return road;
    const strips=reachStudy?lookup.get(floor(z/64)):slices;
    if(!strips)return null;
    for(const [lo,hi,query] of strips)if(z>=lo&&z<=hi){
       const y=query(x,z);
       if(y!=null)return y
    }
    return null
 };
 // The river and all oxbow lakes use a common water level, reflection
 // model and atmosphere. The shape of their edges comes from this terrain.
 // At a change of spacing, both strips sample the same profile at
 // different points. Join their *actual* edges; a blanket skirt would
 // show through when looking inland across the small tidal inlets.
 const cuts=new Map();
 function remember(pos,axis,side,start,step,n,bank=0){
    const key=bank+':'+axis+':'+pos[start*3+(2-axis)];
    if(!cuts.has(key))cuts.set(key,[[],[],axis]);
    const chain=cuts.get(key)[side];
    for(let j=0;j<=n;j++){
       const i=(start+step*j)*3;
       chain.push([pos[i],pos[i+1],pos[i+2]]);
    }
 }
 function stitch(){
    let seams=0;
    for(let [a,b,axis] of cuts.values()){
       if(!a.length||!b.length)continue;
       for(let v of [a,b])v.sort((u,w)=>u[axis]-w[axis]);
       // The two banks are stored separately and an open river is not
       // a join. Both chains must span the same run of dry land.
       let i=0,j=0;
       while(i+1<a.length&&j+1<b.length){
          const l=a[i],r=b[j],u=a[i+1],v=b[j+1];
          const next=u[axis]<=v[axis]?a[++i]:b[++j];
          if(l[axis]===r[axis]&&l[1]===r[1])continue;
          const area=(r[axis]-l[axis])*(next[1]-l[1])-(r[1]-l[1])*(next[axis]-l[axis]);
          if(abs(area)>.00001){
             slope.polygon([l,r,next],0x859158,grass);
             // This is sub-pixel terrain stitching. Preserve the grassy
             // surface normal instead of lighting it as a cliff wall.
             for(let k=1;k<=3;k++)slope.n.splice(slope.n.length-k*3,3,0,1,0);
             seams++;
          }
       }
    }
    p.seamFaces=seams;cuts.clear()
 }
 function land(aa,bb,s,count,start,end,step,middle=false,depth=false){
    const ds=ceil((end-start)/step);
    let xyz=[],c=[],uv=[],style=[],ix=[];
    const r=(count+1);
    for(let i=0;i<=ds;i++){
       const z=start+(end-start)*i/ds,l=aa(z),w=bb(z)-l;
       for(let j=0;j<=count;j++){
          const x=l+w*j/count,h=depth?riverbed(x,z):upland(x,z);
          const blue=haze(.00488*x,.005941*z);
          const home=z>0?max(abs(x)-span,z-376):max(abs(x)-span,-z-1826);
          const tint=ease(0,94,home)*(1-.52*ease(0,1600,home));
          const col=linear(blue>.61?0x94a457:blue<-.53?0x788e46:0x819b58);
          const shade=linear(0x889c61);
          const b=ease(3.32,1.55,h);
          xyz.push(x,h,z);uv.push(x,z);
          c.push(...col.map((k,n)=>k*tint+shade[n]*(1-tint)+b*[.094,.043,.013][n]));
          style.push(grass,0);
          if(i!==ds&&j!==count){
             const u=i*r+j;
             if(s===1)ix.push(u,u+r,u+1,u+1,u+r,u+r+1);
             else ix.push(u,u+1,u+r,u+1,u+r+1,u+r)
          }
       }
    }
    const geom=new T.BufferGeometry();
    for(let [name,list,n]of [['position',xyz,3],['tint',c,3],['uv',uv,2],['style',style,2]])
       geom.setAttribute(name,new T.Float32BufferAttribute(list,n));
    const pos=geom.attributes.position.array;
    if(!middle){
       if(aa!==edgeFn)remember(pos,2,s<0?1:0,0,r,ds);
       remember(pos,2,s<0?0:1,count,r,ds);
       remember(pos,0,0,0,1,count,s);
       remember(pos,0,1,ds*r,1,count,s)
    }
    if(aa===edgeFn&&(!reachStudy||end<=-2311)){
       for(let i=0;i<ds;i++){
          const a=i*3*r,b=a+3*r;
          const top=j=>[pos[j],pos[j+1],pos[j+2]];
          const heel=j=>[pos[j]-s*max(.1,1.82*pos[j+1]+1.217),-2.061,pos[j+2]];
          if(pos[a+1]>=0||pos[b+1]>=0)slope.polygon([top(a),top(b),heel(b),heel(a)],0x89845c,grass);
       }
    }
    slices.push([start,end,(x,z)=>{
       const ij=(z-start)*ds/(end-start),row=min(ds-1,max(0,floor(ij))),v=ij-row,t=row*r*3,k=t+3*r;
       const mix=(a,b)=>a+(b-a)*v;
       const left=mix(pos[t],pos[k]),right=mix(pos[t+3*count],pos[k+3*count]);
       const u=count*(x-left)/(right-left);
       if(u<0||u>count)return null;
       const a=t+3*min(floor(u),count-1),b=a+r*3,split=mix(pos[a+3],pos[b]);
       if((x-split)*s<0)return mix(pos[a+1],pos[b+1])+(pos[a+4]-pos[a+1])*(x-mix(pos[a],pos[b]))/(pos[a+3]-pos[a]);
       return mix(pos[a+4],pos[b+4])+(pos[b+4]-pos[b+1])*(x-mix(pos[a+3],pos[b+3]))/(pos[b+3]-pos[b])
    }]);
    geom.setIndex(ix);geom.computeVertexNormals();
    geom.computeBoundingSphere();geom.name='The open country';
    const rim=end<=-3400&&start>=-8250;
    // Only the inland reach. The coastal and far-field meshes have their own visibility rules.
    if(reachStudy&&!rim&&end<=-1827&&start>=-3445){inland.push(geom);return}
    const mesh=p.add(geom,{role:'land',cast:false,layer:rim});
    if(reachStudy&&rim)farFields.add(mesh,r,ds,s,end)
 }
 let edgeFn;
 for(let s of [-1,1]){
    const edge=edgeFn=z=>banks(z)[s===1?1:0];
    const o=()=>s*span,m=()=>s*3900,u=()=>s*8207,v=()=>s*21180;
    for(let i=1;i<gauge.length;i++){
       const [t]=gauge[i-1],[T]=gauge[i];
       if(t<1827)continue;
       if(t>=8235)break;
       // Denser west-bank sampling is confined to the two coves and
       // the observation point. The width of the city stays untouched.
       if(reachStudy&&s>0&&t<4563){
          const bank=()=>138;
          land(edge,bank,s,t<2473?263:286,-T,-t,t<2473?3.23:4.98);
          land(bank,m,s,83,-T,-t,38)
       }else if(reachStudy&&s<0&&t<3445){
          const oxbow=()=>-2864.25;
          land(edge,oxbow,s,t<2473?337:258,-T,-t,t<2473?3.23:5.52);
          land(oxbow,m,s,63,-T,-t,17.3)
       }else if(s<0&&t>=3445&&t<4204){
          const centre=t>=3561&&t<(windStudy?4160:4025);
          const left=()=>-2351.0,right=()=>-3121.18;
          const step=centre?(windStudy?1.61:2.014):5.3;
          land(edge,left,s,windStudy?88:37,-T,-t,step);
          if(windStudy&&t>=3793&&t<3909){
             // Subdivide the playable part of the beach, not the whole delta.
             const cusp=()=>-2534.09,alder=()=>-2816.15;
             land(left,cusp,s,116,-T,-t,step);
             land(cusp,alder,s,529,-T,-t,.535);
             land(alder,right,s,179,-T,-t,step)
          }else land(left,right,s,centre?405:135,-T,-t,step);
          land(right,m,s,reachStudy?(t>=3793?316:150):43,-T,-t,reachStudy?(t>=3793?2.02:5.16):step)
       }else if(reachStudy&&s<0&&t>=4204&&t<5275){
           const border=()=>-2990.1;
           land(edge,border,s,57,-T,-t,18);
           land(border,m,s,178,-T,-t,4.796)
       }else if(t>=5481&&t<8235)land(edge,m,s,s===1?187:69,-T,-t,27);
       else land(edge,m,s,t<4025?117:69,-T,-t,t<4690?27:69)
    }
    land(o,m,s,71,-1827,374,42);
    land(edge,m,s,103,374,3988,42);
    land(edge,u,s,56,3988,8100,127);
    land(edge,v,s,49,8100,21223,217);
    if(reachStudy&&s<0){
       const slate=()=>-5317;
       const head=()=>-4169;
       land(m,head,s,64,-5390,-4610,9);
       land(m,head,s,172,-4610,-3971,1.84);
       land(m,head,s,56,-3971,-3371,11);
       land(head,slate,s,145,-5390,-3371,7.92);
       land(slate,u,s,57,-5390,-3371,41);
       land(m,u,s,39,-3371,3988,101)
    }else land(m,u,s,32,-5390,3988,111);
    land(m,u,s,s<0?131:32,-8235,-5390,s<0?36:111);
    land(u,v,s,47,-8235,8100,216);
    land(edge,v,s,75,-21361,-8235,168)
 }
 // Across the sound the opposite landmass is continuous: the
 // inland river ends at the estuary rather than cutting through it.
 for(let i=1;i<gauge.length;i++){
    const [t]=gauge[i-1],[T]=gauge[i];
    if(reachStudy&&t>=1827&&t<4025)land(z=>banks(z)[0],z=>banks(z)[1],1,75,-T,-t,t<2473?3.23:4.047,true,true);
    if(t>=5632&&t<8235)land(z=>banks(z)[0],z=>banks(z)[1],1,18,-T,-t,27,true)
 }
  if(windStudy)land(z=>banks(z)[0],z=>banks(z)[1],1,15,-21361,-8235,168,true);
 if(reachStudy)for(let slice of slices){
    for(let j=floor(slice[0]/64);j<=floor(slice[1]/64);j++){
       if(!lookup.has(j))lookup.set(j,[]);
       lookup.get(j).push(slice)
    }
 }
 for(const g of meadowTiles(inland))p.add(g,{role:'land',cast:false,layer:false});
 inland.length=0;
 stitch();farFields.finish();
 p.add(slope,{role:'land',cast:false,layer:false})
}
