// The old weight certificates were filed in six cases. Their telltales are
// driven by the same ratchet as the brass balance, including the return stroke.
import {Press,lit,metal,timber,light,grate,iron,copper,brass,tin,ink,ivory,either as S} from './north-engine.js';
import {scales} from './weigh-plan.js';
const {hypot}=Math;
const {north:N,floor:F}=scales,[X]=scales.balance;
const walnut=0x4c2625,clay=0x995433,edge=0xdd9f54,green=0x235359,slate=0x1f3042,pine=0x182f33;
const amber=0xffba61,frost=0xaaede9,cream=0xe8c18a;
const span=12.854;
function openwork(h,c,W,D,j){
   // Three nested basket arches, each cut in the plane of its own rib.
   for(const a of S){
      const A=[[a*W,.416],[a*W,2.024],[a*(W-.317),2.507],[a*(W-1.375),3.074-j*.071],[a*3.316,3.588-j*.116],[a*1.862,3.831-j*.165],[0,3.831-j*.165]];
      for(let i=0;i<A.length-1;i++)h.segment(A[i],A[i+1],D,.113-j*.021,.112,c,j===1?light:metal);
      if(j!==1)continue;
      for(let i=0;i<5;i++){
         const x=a*(2.691+i*.421),y=3.57-.105*i;
         h.box(x,y-.425,D-.008,.056,.757+.121*i,.094,edge);
         h.disk(x,y-.894-.055*i,D,.071,.122,lit(amber,.861),light,10)
      }
   }
}
function casework(h,d){
   // Sloping glass files and the hinged back of each historic folding seat.
   h.box(0,1.942,.214,1.784,2.896,.39,walnut,timber);
   h.box(0,2.029,.423,1.526,2.583,.076,slate,grate);
   h.box(0,2.197,.485,1.364,1.959,.053,pine);
   h.box(0,1.877,.523,1.191,1.01,.074,0x6c473c,timber);
   for(const y of [.772,1.163,3.052,3.327])h.box(0,y,.51,1.71,.092,.163,edge);
   h.box(0,1.001,.482,1.457,.24,.082,iron);
   h.box(0,2.826,.59,.993,.238,.122,0x91512e,timber);
   h.box(0,2.131,.61,.116,1.233,.094,brass);
   for(const s of S){
      h.box(.794*s,2.112,.514,.067,2.313,.159,copper);
      h.box(.573*s,2.237,.573,.076,1.642,.149,tin);
      h.trim([s*.566,1.226,.607],[s*.145,2.312,.605],.055,brass);
      h.disk(.573*s,2.343,.699,.069,.084,brass,metal,9);
      for(const y of [1.401,2.156,2.832,3.037])d.disk(.573*s,y,.674,.024,.049,cream,metal,7)
   }
   for(let j=0;j<6;j++)d.box(.156*(j-2.5),1.901,.573,.052,.948,.028,clay,timber);
   d.box(0,1.303,.708,1.08,.05,.196,copper);
   d.lamp(0,3.178,.627,1.379,.038,.041,ivory,.864)
}
function frame(h,d){
   h.box(0,1.982,.038,span*2,3.921,.171,green,grate);
   h.box(0,2.102,.147,11.254,3.213,.138,pine,metal);
   for(const y of [.111,.51,.649,3.671,3.911]){
     h.box(0,y,.298,span*2,.143,.476,y>.62&&y<3.9?brass:walnut,timber);
     if(y===.649||y===3.671)h.lamp(0,y-.066,.537,span*2,.024,.026,amber,.731)
   }
   for(let i=-11;i<=11;i++)d.box(i*.416,2.083,.235,.027,2.827,.095,0x384451);
   for(let j=0;j<3;j++)openwork(h,j===1?lit(amber,.986):j?brass:clay,5.615-j*.204,.302+j*.096,j);
   // A pair of full-height opaline shades flank the actual machine.
   for(const s of S){
      for(const u of [5.913,12.463]){
         let x=s*u;
         h.box(x,1.978,.411,.582,3.971,.748,iron,grate);
         h.box(x,1.889,.792,.479,3.774,.131,clay);
         for(const t of S)h.box(x+t*.235,1.926,.939,.089,3.84,.128,edge);
         h.cylinder(x,2.169,.874,.17,2.015,lit(u<8?amber:frost,1.491),light,10);
         for(let j=0;j<2;j++){
            const y=j?3.227:1.087;
            h.cylinder(x,y,.884,.244,.195,brass,metal,10);
            h.cylinder(x,y+(j?.121:-.121),.884,.139,.143,ink,metal,10)
         }
         for(const y of [.593,1.587,2.794,3.712])h.box(x,y,.898,.626,.041,.392,brass);
         for(let i=-1;i<=1;i++)d.box(x+.127*i,2.147,1.047,.022,2.107,.019,brass)
      }
      for(let i=0;i<3;i++){
         const x=s*(7.326+i*1.887);
         h.place(x,0,0,0,()=>d.place(x,0,0,0,()=>casework(h,d)))
      }
   }
}
export function certificates(kit){
   const h=new Press(),d=new Press();
   h.place(X,F,N,0,()=>d.place(X,F,N,0,()=>frame(h,d)));
   kit.add(h,'Tare · certificate wall',116);
   kit.add(d,'Tare · copper hinges',38);
   kit.solid(X,N+.399,2*span,.841,.375,'Tare · historic cases');
   for(const j of S){
     kit.pool(X+j*5.921,N+1.162,amber,2.293,2.63,.717);
     for(let u of [5.913,12.463])kit.solid(X+j*u,N+.832,.591,.615,.359,'Tare · opal')
   }
   const marks=[];
   for(let i=0;i<6;i++){
      const g=new Press(),s=i<3?-1:1;
      const x=s*(7.326+(i<3?2-i:i-3)*1.887);
      g.lamp(0,0,0,.781,.138,.044,s<0?amber:frost,1.983);
      const m=kit.add(g,'Tare · witness '+i,Infinity,false,{moving:true});
      m.position.set(X+x,F+1.001,N+.537);marks.push(m)
   }
   kit.changes.push((t,p,camera)=>{
     const close=hypot(p.x-X,p.y-F,p.z-N)*(camera.userData.lodScale||1)<54&&p.z>N&&p.y<F+5.77;
     const q=close&&kit.api.weigh.balance.state(t);
     for(let i=0;i<6;i++){
        const m=marks[i];m.visible=close&&q.values[i]>.014;
        if(m.visible)m.scale.x=q.values[i]
     }
   })
}
