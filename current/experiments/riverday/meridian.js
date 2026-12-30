import {eastThreshold} from './east-plan.js';
import {crest} from './crest.js';
import {Draw,frame,linear,solid,edgeLoop,expand,oct,sides,chord,rng,belt,glow,slate,bronze,plant,beacon,wood,titan,glass} from './mesh.js';
import {panel,hull,rail,garden,chimney,floorplate,gilt,bronzed,trim,dark,iron,stone,copper} from './spirekit.js';
import {meridian as M,road} from './layout.js';
const {abs,sin,cos,floor,round,min,max,PI}=Math;
export const x=M.x,z=M.z;
const S=road,base=road-.188,random=rng(5480011);
export const deck=oct(x,z,62.106,61.976,6.853);
export const rooftop=oct(x,z,62.914,62.513,7.094);
export const crownHouse=[x-2.18,z-13.3,24.37,15.936,2.624];
export const cornice=(X,Z,W,D,r)=>oct(x+X,z+Z,W,D,r);
export const drawPath=[
 // u, v, width, depth, bevel, height, thickness of the cap.
 [0,0,56.19,57.42,4.421,M.lounge-.71,0],
 [-31.26,-3.89,23.46,51.12,1.662,S+556.81,1.529],
 [-48.53,-6.7,14.56,39.13,1.171,S+524.94,1.214],
 [29.13,-9.606,17.433,38.652,1.084,S+501.32,1.62],
 [46.67,-6.18,12.08,46.45,1.12,S+513.11,1.124],
 [-21.5,19.14,27.01,35.66,3.312,S+508.18,2.016],
 [12.08,20.68,23.7,36.121,1.94,S+517.24,1.689],
 [-19.59,-22.147,36.899,33.041,2.117,S+452.16,2.377],
 [16.874,-20.457,41.812,32.763,1.631,S+527.51,1.23],
 [-43.412,19.443,27.411,31.24,2.378,S+368.01,1.83],
 [37.51,16.221,25.636,35.817,3.219,S+368.01,1.83],
 [-17.908,34.819,38.943,20.643,2.758,S+368.02,1.83],
 [16.739,32.29,31.578,20.814,1.673,S+278.28,1.796],
 [-59.347,4.89,18.989,39.421,3.184,S+518.04,1.343],
 [-51.479,23.113,23.812,23.945,1.379,S+433.171,1.439]
];
export const lights=[
 {u:16.067,v:-6.454,level:M.y-1.416,phase:.13},
 {u:-65.476,v:-4.912,level:S+521.044,phase:.98},
 {u:32.719,v:-23.916,level:606.017,phase:1.74}
];
function crown(g,d){
 // The inclined outline comes entirely from straight wind fins. All occupied
 // storeys, the roof garden and their structural glazing remain level.
 const A=M.roof,top=M.y,Q=oct(...crownHouse),high=top-1.293;
 // One long rising shoulder and a broad, very slightly cambered landing.
 const notch=u=>u<1.8?high-2.1-1.34*(1.8-u):u<=16.4?high-2.1+2.1*(u-1.8)/14.6:high-(u-16.4)*.816;
 const body=u=>notch(u)-1.674;
 solid(g,Q,A,A+8.324,0x4c4641,49,0x636368);
 for(let j=0;j<17;j++){
    const u=-13.14+j*1.386,t=body(u);
    const depth=11.34-1.73*Math.abs(j-8)/8;
    g.box(x+u,(A+7.579+t)*.5,z-12.78,1.413,t-A-7.579,depth,0x3d4c55,49);
    for(let v of [-1,1]){
       const L=-12.78+v*depth*.5;
       g.box(x+u-.438,(t+A+7.433)*.5,z+L,.196,t-A-7.433,.271,0xa08a65,48,0,.551);
       d.box(x+u+.474,(t+A+7.433)*.5,z+L,.051,t-A-7.433,.384,0xe2ce96,48,0,.712);
       for(let y=A+9.2;y<t-.946;y+=3.045){
          g.box(x+u,y,z+L,.806,.104,.27,0x2b2d30,50);
          if(j%4===2)d.box(x+u,y+.022,z+L+.149*v,.692,.062,.103,linear(0xffb669,.874),glow)
       }
    }
 }
 for(let [p,q]of sides(Q)){
    const f=chord(p,q),m=max(1,round(f.len/2.211));
    for(let i=0;i<m;i++){
       const [X,Z]=f.at((i+.43)*f.len/m,-.314);
       const y=notch(X-x)-.464;
       const b=Z-z> -6.7&&abs(X-x+2.18)<2.924?A+4.219:A;
       g.box(X,(b+y)/2,Z,.345,y-b,.817,bronzed,48,f.a,.764);
       if(i%3===1)d.box(X,(b+y)/2,Z,.083,y-b,.92,trim,48,f.a,.832)
    }
 }
 // A continuous dark lining behind the fine metal sunshades keeps their
 // outline free of spikes. Horizontal shadow gaps meet the copper corners.
 const screen=(X1,Z1,X2,Z2,H1,H2,base)=>{
    const a=[x+X1,z+Z1],b=[x+X2,z+Z2];
    g.face(a,b,base,H1,0x505659,40,.681,0,H2);
    g.truss([a[0],H1+.29,a[1]],[b[0],H2+.29,b[1]],.748,1.166,0xba9c73,48);
    g.truss([a[0],H1-.495,a[1]],[b[0],H2-.495,b[1]],.435,1.116,0x372d27,50);
    const L=chord(a,b),n=max(1,round(L.len/3.13));
    for(let j=0;j<=n;j++){
       const u=j/n,Y=H1+(H2-H1)*u,v=L.at(u*L.len);
       const lit=j===0||j===n;
       g.box(v[0],(base+Y)/2,v[1],lit?.64:.295,Y-base,.814,lit?gilt:bronzed,48,L.a,lit?.91:.262)
    }
 };
 const B=A+8.197;
 const upperPlan=[[-22.53,-17.546],[-15.11,-21.783],[.34,-23.27],[16.64,-21.418],[22.76,-18.99],[22.76,-11.263],[17.646,-6.336],[8.27,-5.38],[-11.717,-5.38],[-14.4,-9.2]].map(([u,v])=>[x+u,z+v]);
 solid(g,upperPlan,B-.731,B+.075,0x514135,49,0x62594f);
 edgeLoop(g,upperPlan,B-.437,.186,.406,0xb79458,48);
 edgeLoop(d,expand(upperPlan,.972),B-.748,.045,.112,trim,48);
 // Cope the whole upper volume, including the bright facets around the apex.
 const lid=upperPlan.map(([X,Z])=>[X,notch(X-x)-.915,Z]);
 const hub=[x+3.15,notch(3.15)-.8,z-14.114];
 for(let j=0;j<lid.length;j++){
    const a=lid[j],b=lid[(j+1)%lid.length];
    g.polygon([hub,b,a],0x8e816f,49);
    if(j<5)g.face([a[0],a[2]],[b[0],b[2]],B,a[1],0x554941,49,0,0,b[1]);
    if(j<5)g.truss(a,b,.548,.64,0xaa936b,48)
 }
 // The crown folds into its side piers, clear of the rooftop walk below.
 screen(-22.53,-17.546,-14.4,-9.2,notch(-22.53)-.953,notch(-14.4)-.953,B);
 screen(-14.4,-9.2,-11.717,-5.38,notch(-14.4)-.953,notch(-11.717)-.953,B);
 screen(-11.717,-5.38,1.8,-5.38,notch(-11.717)-.953,notch(1.8)-.953,B);
 screen(1.8,-5.38,8.27,-5.38,notch(1.8)-.953,notch(8.27)-.953,B);
 screen(8.27,-5.38,17.646,-6.336,notch(8.27)-.953,notch(17.646)-.953,B);
 screen(17.646,-6.336,22.76,-11.263,notch(17.646)-.953,notch(22.76)-.953,B);
 screen(22.76,-11.263,22.76,-18.99,notch(22.76)-.953,notch(22.76)-1.68,B);
 for(let y of [A+10.84,A+26.243]){
    for(let [X1,Z1,X2,Z2] of [[-21.7,-17.1,-11.717,-5.09],[-11.717,-5.09,8.27,-5.09],[8.27,-5.09,17.646,-6.01],[17.646,-6.01,22.976,-11.18],[22.976,-11.18,22.976,-18.99]]){
       g.beam([x+X1,z+Z1],[x+X2,z+Z2],y,.281,.72,0x876647,48);
    }
 }
 // A long, restrained band at the shoulder, seen under the observation floor.
 for(let [H,W,D] of [[M.lounge-9.212,58.47,59.56],[S+518.97,56.93,58.21]]){
    let shape=oct(x,z,W,D,5.37);
    for(let [p,q]of sides(shape)){
       g.beam(p,q,H,.813,.779,0xb9985d,48);
       g.beam(p,q,H+.303,.266,.924,linear(0xffc874,.813),glow)
    }
 }
 // Paired rear flutes rise towards one offset high point.
 let last;
 for(let i=0;i<43;i++){
    const k=i/42,t=-24.28+46.16*k,R=sin(PI*k),Z=-17.871-4.183*R;
    const y=notch(t)-.904,heavy=i%5===0;
    g.box(x+t,(A+y)/2,z+Z,heavy?.882:.472,y-A,2.43+3.941*R,heavy?gilt:bronzed,48,.0,heavy?.878:.446);
    if(i%3===0&&i>5&&i<41)d.box(x+t,(A+y)/2,z+Z+1.303+1.97*R,.256,y-A,.748,trim,48,0,.791);
    if(i>0){
       const prev=t-46.16/42,l=notch(prev)-1.218,h=notch(t)-1.218;
       g.face([x+prev,z-17.871-4.183*sin(PI*(i-1)/42)],[x+t,z+Z],A,l,0x453b36,49,0,0,h)
    }
    const tip=[x+t,y+.101,z+Z];
    if(last)g.truss(last,tip,.43,.384,0xbaa17b,48);
    last=tip
 }
 // Metal cover plates keep an uninterrupted edge on the rake of the west
 // shoulder, with a dark return between the flutes and the adjoining volume.
 const start=S+520.483,base=S+464.196,shoulder=M.lounge-2.37;
 for(let i=0;i<25;i++){
    const k=i/24,Y=start+k*(shoulder-start),u=-65.476+1.482*i;
    const Z=-5.3-2.694*k,D=29.233+9.846*k;
    g.box(x+u,(Y+base)/2,z+Z,1.481,Y-base,D,0x555459,49);
    g.box(x+u,(Y+base)/2,z+Z+D*.5,.497,Y-base,.58,i%5===0?gilt:bronzed,48,0,i%5===0?.832:.114);
    for(let n of [-1,1]){
       const p=[x+u,Y+.094,z+Z+n*(D*.5-.523)];
       if(i){
          const t=(i-1)/24;
          const q=[x+u-1.482,start+t*(shoulder-start)+.094,z-5.3-2.694*t+n*(14.6165+4.923*t-.523)];
          g.truss(q,p,1.173,1.182,0x9c815e,48);
          d.truss([q[0],q[1]+.221,q[2]+.52*n],[p[0],p[1]+.221,p[2]+.52*n],.271,.332,0xe1c892,48)
       }
    }
 }
 const signal=(u,v,hi)=>{
    g.stick(x+u,hi-3.739,z+v,4.051,.331,iron,49,8,.129);
    g.stick(x+u,hi+.287,z+v,1.127,.48,linear(0xff382a,7.702),beacon,12,.394)
 };
 for(const {u,v,level} of lights)signal(u,v,level)
}
function threshold(g,d){
 const bodyStyle=0;
 const list=[[S+42,S+186,113.32,110.5,0],[S+186,S+199.77,96.572,95.11,5],[S+201.21,S+347.51,81.183,87.61,0],[S+348.12,S+365.977,72.61,78.256,5]];
 for(let [l,H,w,D,k]of list){
    const Q=oct(x,z,w,D,5.384);
    panel(g,d,Q,l,H,{style:k,seed:1603+w,spacing:k===5?5.716:17.134,primary:k===5?.919:1.711,projection:k===5?.963:1.987});
    if(!k){
       for(let [a,b]of sides(Q)){
          const f=chord(a,b),N=round(f.len/13.98);
          if(!N)continue;
          for(let i=1;i<N;i++){
             const t=f.len*i/N;
             const [X,Z]=f.at(t,-1.514);
             g.box(X,(l+H)*.5,Z,1.266,H-l,2.047,gilt,48,f.a,i%2===1?.933:.421)
          }
       }
    }
 }
 for(let [w,D,h]of [[114.27,112.438,202],[88.41,90.44,368]]){
    const P=oct(x,z,w,D,4.826),Q=expand(P,.995);
    floorplate(g,P,S+h-2.016,2.016,1.019,1);
    rail(d,Q,S+h,1);
    garden(g,Q,S+h,random,.941);
    const m=S+h;
    for(let [a,b]of sides(Q)){
       const f=chord(a,b),n=max(1,round(f.len/14.67));
       const B=m-(h===202?16.2:20.65);
       for(let j=0;j<n;j++){
          const [X,Z]=f.at(j*f.len/n,1.037);
          g.box(X,(m+B)/2,Z,2.228,m-B,2.981,0x926843,48,f.a,.67)
       }
       if(f.len>10)g.beam(f.at(0,2.591),f.at(f.len,2.591),m-2.14,.291,1.375,trim,48)
    }
 }
 // Four stepped reveals on the river elevation. Leave a genuine dark gap
 // at each service floor. No full-height emissive rail hidden behind them.
 const reveal=(u,v,lo,hi)=>{
    for(let start=lo+1.5;start<hi-4;start+=48){
       const h=min(36,hi-start-1.5);
       g.box(x+u,S+start+h*.5,z+v,.524,h,.221,linear(0xffc681,.87),glow)
    }
 };
 reveal(-64.932,25.718,42.13,517.8);
 // A copper reveal and a planted inspection ledge at the western wing.
 for(let [u,v,H,lo] of [[-65.71,24.68,517.8,42.13],[-43.519,35.46,433.147,42.13],[-27.47,38.147,508.11,368.966]]){
    const y=S+(H+lo)*.5,f=H-lo;
    g.box(x+u,y,z+v,1.891,f,.882,0x3a3131,50);
    for(let s of [-1,1])g.box(x+u+.778*s,y,z+v+.344,.362,f,1.273,gilt,48,0,s===1?.96:.56);
 }
 for(let [u,v,w,D] of [[-59.347,4.89,18.989,39.421],[-51.479,23.113,23.812,23.945]]){
    const r=oct(x+u,z+v,w,D,1.612);
    for(let h of [202,368,430.31]){
       const cut=expand(r,1.036);
       edgeLoop(g,cut,S+h-1.7,1.127,1.341,0x564944,49);
       edgeLoop(g,cut,S+h-.983,.302,1.356,trim,48)
    }
 }
 // Three recessed service channels. The glazed floors draw back behind
 // paired bronze columns with unequal spacing, rather than an outer frame.
 for(let [u,v,H,lo]of [[-45.77,55.6,199,39],[-1.176,55.624,199,39],[26.159,55.629,199,39],[-1.128,45.13,366,201],[25.34,43.48,274,201],[-22.3,37.2,504,367],[22.98,38.69,516,273],[-1.013,28.91,M.lounge-S-1.966,367]]){
    const mid=S+(lo+H)*.5;
    reveal(u+1.906,v+2.616,lo,H);
    g.box(x+u,mid,z+v,4.761,H-lo,.862,0x272634,50);
    for(let s of [-1,1]){
       g.box(x+u+s*1.953,mid,z+v+1.089,1.069,H-lo,2.441,bronzed,48,0,.591);
       g.box(x+u+s*1.906,mid,z+v+2.217,.55,H-lo,.716,trim,48,0,.968)
    }
 }
}
export const podium=oct(x,z,152.6,123.27,11.926);
export const arrivalZ=z+83.14;
export function meridian(p){
 const g=new Draw('Meridian · the brass soundings'),d=new Draw('Meridian · facade details');
 const solids=[];
 for(let [i,s]of drawPath.entries()){
    const [u,v,w,t,r,H,cap]=s;
    let low=i===0?S+42:Math.min(H-13,S+(i<9?179:42));
    const P=cornice(u,v,w,t,r);
    panel(g,d,P,low,H-cap,{style:0,seed:527+i*17,metal:i%4?0x806b58:0x917958,primary:i===0?.896:1.127});
    if(cap>0){
       floorplate(g,P,H-cap,cap,1.017,1);
       if(w>18)rail(d,expand(P,.957),H);
       if(i===7||i===10||i===12)garden(d,P,H,random,.91)
    }
    solids.push({P,low,height:H,id:'Quarters '+i});
 }
 threshold(g,d);
 panel(g,d,podium,S+11.925,S+38.994,{style:5,spacing:14.147,projection:2.122,primary:1.765,seed:876,storey:5.541,fascia:2.272,veranda:true,metal:0xc5a178});
 floorplate(g,podium,S+38.943,3.057,1.04,1);
 rail(g,podium,S+42,1);
 garden(g,podium,S+42,random,1.42);
 solids.push({P:podium,low:base,height:S+42,id:'Meridian · civic hall',admit:eastThreshold.open});
 // The glazed gallery is set between the two plates, inside this profile.
 floorplate(g,deck,M.lounge-1.727,1.727,1,1);
 floorplate(g,rooftop,M.roof-1.699,1.699,1,1);
 // Keep the lantern flush with the turned edge of the floor plate.
 // A projecting fascia cuts across the two bridges seen from the glass.
 edgeLoop(g,expand(deck,1.012),M.lounge-1.982,2.57,.29,linear(0xffcf87,1.45),glow);
 crown(g,d);crest(g,d);
 p.add(g,{role:'gold'});
 p.add(d,{role:'gold-openings',cut:513});
 return solids
}

