// Graft's glass is rendered separately from the metal frame. The moving
// skylight pivots in the coordinates of its actual hinge in the Blender scene.
import {graft,seedBay} from './bank-yard-plan.js';
import file from '../assets/workshop/graft.model.json';
import {foundry} from './workshop.js';
import {homeLayout,datum as y,stamp} from './north-plan.js';
import {Press,ink,iron,tin,brass,ivory,copper,pearl,clear,light,grate,metal,storeGlass,foliage,timber,either,shelf} from './north-engine.js';
import {bush} from './north-sunfold.js';
const {PI,sin,cos,hypot}=Math;
const midnight=0x192f41,pine=0x184c45,mint=0x8ae3c3,gilt=0xe5ad64,sea=0x386773;
function panes(kit,craft){
 const glass=new Press(),vent=new Press();
 const {postL:[l,h],postR:[r,H],hip:[u,v],bay:z,sill,floor,tie}=graft;
 for(const end of [z[0],z.at(-1)]){
    for(const [a,b,f] of [[l,h,0],[r,H,1]]){
        const p=(x,y)=>[x,y,end];
        glass.q(p(a,sill),p(u,sill),p(u,v),p(a,b),f?0x60a99b:0x68bfb5,clear)
    }
 }
 for(let i=1;i<z.length;i++){
    const a=z[i-1],b=z[i],tint=i%2?0x469b9e:0x63bba7;
    for(const [x,q] of [[l,h],[r,H]]){
       for(const [f,k] of [[sill,floor],[floor,tie],[tie,q]]){
          glass.q([x,f,a],[x,f,b],[x,k,b],[x,k,a],tint,clear)
       }
    }
    glass.q([l,h,a],[l,h,b],[u,v,b],[u,v,a],0x4b8087,clear);
    vent.q([0,0,a],[0,0,b],[r-u,H-v,b],[r-u,H-v,a],tint,clear)
 }
 kit.add(glass,'Graft · sealed panes',Infinity,true,{parent:craft.group,moving:true});
 kit.add(vent,'Graft · sash',Infinity,true,{parent:craft.links.Leeward,moving:true});
}
export function propagation(kit,b){
 const {position,a}=homeLayout(b);
 const [u,h,v]=graft.seat,[x,z]=position(u,v);
 const craft=foundry(file,{name:'Graft · propagation house',origin:[x,y+h,z],yaw:a,
    key:[-2.16,6.7,4.834],fill:[5.524,12.427,-4.257],ambient:[.332,.381,.449],
    tungsten:[1.021,.782,.412],day:[.233,.828,.765],lampSize:5.682,strength:1.109});
 kit.group.add(craft.group);
 craft.links.Frame.userData.solidRoof=true;
 panes(kit,craft);
 kit.api.propagator={craft,x,z};
 kit.changes.push((t,p,camera)=>{
    const d=hypot(x-p.x,z-p.z,20-p.y)*(camera.userData.lodScale||1);
    craft.group.visible=d<528;
    if(!craft.group.visible)return;
    const s=kit.api.roofCourt.east.state(t);
    craft.links.Leeward.rotation.z=graft.roofRise*s.open;
    craft.uniforms.day.value.set(.233,.828+.421*s.flow,.765+.483*s.flow)
 })
}
// A visible return pipe, the slate service floor and two cuttings benches.
// The north half carries the original stairs. Only the south wing opens.
export function nurseryBase(h,L,D){
 const u=graft.seat[0],v=graft.seat[2],ledge=graft.seat[1];
 const edge=seedBay.glazing;
 h.box(u,ledge-.099,v,11.815,.387,18.148,pine);
 for(const x of [1.848,11.672]){
    h.box(x,ledge-.041,v+.098,.411,.417,17.952,sea);
    h.box(x,ledge+.358,8.373,.121,.92,.143,brass)
 }
 for(const H of [ledge+.514,ledge+.816])
   h.box(6.779,H,8.373,10.317,.078,.099,sea);
 for(let j=0;j<=7;j++){
    const t=1.779+j*1.425;
    h.box(t,ledge+.446,8.373,.061,.881,.068,tin)
 }
 // Straight pipe at the end of the central valley.
 const x=u+graft.hip[0];
 h.cylinder(x,ledge+.233,8.581,.205,.641,copper,metal,10);
 h.trim([x,ledge+.286,8.593],[x,ledge+.286,edge-.127],.338,copper);
 h.box(x,7.646,edge+.178,.321,5.944,.363,pine);
 h.box(x,ledge-.057,edge-.129,.54,.678,.701,copper);
 for(let k=0;k<4;k++)h.box(x,5.325+1.463*k,edge-.1,.599,.216,.657,brass)
}
// The parent plant in the centre bay anchors the two ranks of cuttings.
// Every branch has a pair of folded leaf blades that stop before the glass.
function motherStock(h,d,X,y,V){
 const H=y+.115,c=V+.084;
 h.box(X,H,c,4.983,.255,1.153,pine);
 h.box(X,H+.116,c,4.984,.142,1.177,gilt);
 h.box(X,H+.174,c,4.635,.059,.916,midnight);
 for(const [j,shift] of [-1.49,.019,1.524].entries()){
    const x=X+shift,r=j===1?.526:.419;
    h.turn(x,H+.187,c,[[0,0],[r*.77,0],[r,.588],[r+.039,.636],[r+.022,.714],[0,.716]],j===1?0xa64b2a:sea,metal,10,'y');
    h.cylinder(x,H+.819,c,r+.055,.085,gilt,metal,10);
    h.cylinder(x,H+.909,c,r-.043,.026,0x4c3529,grate,10);
    const asc=j===1?3.815:2.554+j*.227;
    const centre=t=>[x+.245*sin(4*t+2.8*j)*t,H+.891+asc*t,c+.207*t*cos(4.7*t+j)];
    const total=j===1?13:9;
    let a=centre(0);
    for(let n=1;n<=total;n++){
       const t=n/total,b=centre(t),s=(n+j)%2?1:-1;
       h.trim(a,b,.15-.083*t,j===1?0x799664:0x477550,shelf);
       const w=(.89+.353*sin(n*3.243+j*1.43))*(1.117-.371*t);
       const up=.132+.478*t;
       const [u,v,z]=b;
       const p=[u+s*w*.493,v+up*.961+.124,z+.076*sin(n*8.121)];
       const e=[u+s*w,v+up*.844+.124*cos(n*1.17),z-.18*cos(n*4.43)];
       const k=sin(n*3.413+j*2.43);
       for(let side of either){
          const r=[p[0]+s*.013,p[1]+side*(.117+.064*k)-.082,p[2]+side*.128];
          const shade=side>0?(k>0?0x8bc473:0x7dbd97):(k>0?0x2a7966:0x449071);
          h.tri(b,p,r,shade,shelf);
          h.tri(p,e,r,shade,shelf)
       }
       if(n%4===3){
         const m=[u-.221*s,v+.31,z+.086];
         d.trim(b,m,.046,0x6b965a);
         for(let i=0;i<3;i++){
            d.sphere(m[0]+.096*(i-1),m[1]+.145-.107*Math.abs(i-1),m[2],.112,i===1?0xffcd6d:0xed6134,shelf,6,1.571,.91)
         }
       }
       a=b
    }
 }
 // A stepped bronze support for the warm plant lamps.
 for(let side of either){
   const x=X+side*2.48;
   h.trim([x,H+5.339,V+.318],[x-side*.995,H+4.994,V+.318],.091,gilt);
   h.lamp(x-side*.968,H+4.896,V+.32,.328,.166,.291,ivory,1.739);
   h.box(x,H+1.172,V+.471,.067,1.871,.059,gilt)
 }
}
export function livingGlass(kit,b){
 const {L,R,a,x,z}=homeLayout(b);
 const {floor:y0,soffit:y1,glazing:v}=seedBay;
 const h=new Press(),d=new Press(),g=new Press(),left=-L+3.482,right=L-3.164,W=right-left,X=(left+right)/2;
 // Each tray carries cuttings at a different stage. Keep a gap, in front
 // of the water pipe, through which the upper line is visible at night.
 const edge=R-.227;
 h.place(x,y,z,a,()=>{
    h.box(X,7.549,edge+.183,W+1.81,5.891,.249,0x193b3d);
    for(const s of either){
       const H=s<0?y0:y1;
       h.box(X,H+.033,v-.09,W+.813,.24,2.29,midnight);
       h.lamp(X,H-.085,v+.971,W+.367,.07,.139,s>0?mint:ivory,1.082);
       h.box(X,H+.088,v+1.033,W+1.362,.125,.223,sea)
    }
    for(let i=0;i<=8;i++){
       const U=left+W*i/8;
       const side=!i||i===8;
       if(i===4)continue;
       h.box(U,(y1+y0)*.5,v+.947,side?.302:.112,y1-y0,.212,side?pine:tin);
       if(side)h.box(U,(y0+y1)/2,v,.292,y1-y0,1.96,pine);
       if(!(i%2))h.trim([U,y0-1.042,v-1.28],[U,y0-.041,v+.867],.159,brass);
       if(i<8&&i!==3){
          const p=U+W/16;
          for(let j=0;j<3;j++){
             const H=y0+.268+j*1.723;
             h.box(p,H,v+.19,W/8-.19,.294,.876,j%2?0x85503d:sea);
             h.box(p,H+.139,v+.19,W/8-.126,.086,.927,brass);
             h.lamp(p,H-.166,v+.372,W/8-.489,.057,.078,ivory,1.01);
          }
       }
    }
    for(let s of either)h.box(X+s*W*5/16,7.617,v+.898,W*3/8,.091,.108,iron);
    d.place(x,y,z,a,()=>motherStock(h,d,X,y0,v));
    for(const s of either){
       const U=s>0?R-2.63:-R+2.061;
       h.cylinder(U,(y0+y1)*.5,v+1.041,.11,y1-y0,copper,metal,9);
    }
 });
 d.place(x,y,z,a,()=>{
    for(let j=0;j<3;j++)for(let k=0;k<8;k++){
       if(k===3||k===4)continue;
       const x0=left+W*(k+.5)/8,H=y0+.437+j*1.723;
       for(let s=-1;s<=1;s++){
          const seed=stamp(b.key,j,k*3+s+1);
          bush(d,x0+s*.674,H,v+.226,.322+.341*(.5+.5*sin(seed*.913)),seed,7,(k+2*j+s)%3===1)
       }
       if(k%3===1){
          d.box(x0,H-.012,v+.706,.487,.13,.043,ivory);
          d.box(x0+.091,H-.004,v+.728,.187,.064,.017,pine)
       }
    }
 });
 g.place(x,y,z,a,()=>{
    g.q([left,y0,v+.821],[right,y0,v+.821],[right,y1,v+.821],[left,y1,v+.821],0x5dbaad,clear)
 });
 kit.add(h,'Graft · bench spines');
 kit.add(g,'Graft · winter garden',156,true);
 kit.add(d,'Graft · cuttings',131)
}
