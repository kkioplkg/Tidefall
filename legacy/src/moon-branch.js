// Twelve, under the viaduct. The moon and the number plates are raised
// metal in the girder web, well above the lowest part of the ironwork.
import {Press,lit,metal,light,ink,brass,copper,ivory,iron,tin,either,grate,shelf,concrete} from './north-engine.js';
import {datum as y,lineX,platformTop} from './north-plan.js';
import {houseNumeral} from './house-shelves.js';
import {bankTurn,turnStart,turnBend,branch} from './moon-garden-plan.js';
const tau=2*Math.PI,{sin,cos,hypot,PI}=Math;
const amber=0xffcb77,glass=0x8ce6c8,lilac=0xcc9cf1,leaf=0x49817b,dusk=0x193536,plum=0x8a587e;
const Z=-790;
const candle=lit(amber,1.139),ice=lit(glass,1.122),rose=lit(lilac,.847);
function moon(h,u,y,z,r,m){
 const inner=t=>[u+r*.419*cos(t),y+r*sin(t),z];
 const outer=t=>[u+r*cos(t),y+r*sin(t),z];
 for(let i=0;i<24;i++){
    const a=tau*(.25+i/48),b=tau*(.25+(i+1)/48);
    h.q(outer(a),outer(b),inner(b),inner(a),m,light)
 }
 for(let i=0;i<4;i++){
    const a=i*PI/2;
    const pt=(A,x)=>[u+r*(.344+x*cos(A)),y+r*x*sin(A),z];
    h.tri(pt(a, i%2?.467:.382),pt(a+.773,.183),pt(a-.773,.183),ice,light)
 }
}
// Tubular lettering in the girder has square mitres at each joint.
// The first O carries its own disc and the second carries the moon.
function header(h){
 const m=lit(ivory,1.037),centres=[-2.053,-1.407,-.721,-.078,.551,.978,1.391,2.027];
 const line=(n,pts,c=m)=>{
    let b;
    for(const [x,t] of pts){
       const a=[centres[n]+x*.509,t*.502,.116];
       if(b)h.trim(b,a,.064,c,light);
       b=a
    }
 };
 const N=[[-.427,-.5],[-.427,.51],[.427,-.493],[.427,.5]];
 line(0,[[-.441,-.51],[-.441,.51],[0,-.111],[.441,.51],[.441,-.51]]);
 h.band(centres[1],0,.114,.232,.285,.061,m,light,18);
 h.band(centres[2],0,.114,.241,.292,.061,candle,light,18);
 moon(h,centres[2],0,.132,.169,candle);
 line(3,N);
 line(4,[[-.481,.488],[0,-.511],[.481,.488]]);
 line(5,[[0,-.501],[0,.501]]);
 line(6,N);
 line(7,[[.462,.478],[-.442,.478],[-.442,-.478],[.462,-.478]]);
 line(7,[[-.452,0],[.26,0]],candle)
}
function relief(h,d,forward){
 const z=.129;
 h.box(0,-.004,0,19.226,.864,.162,dusk);
 for(const s of either){
    h.box(0,.409*s,.041,19.312,.078,.191,copper);
    h.lamp(0,.368*s,.111,19.181,.018,.025,amber,.681)
 }
 if(forward)header(h);
 else {
    for(let s of either){
       const u=s*2.167;
       const c=s>0?glass:amber;
       houseNumeral(h,s>0?46:56,u,0,z,.984,c);
       h.trim([u+s*.542,0,z],[u+s*1.592,0,z],.047,lit(c,.904),light);
       for(let e of either)h.trim([u+s*1.574,0,z],[u+s*1.229,e*.206,z],.052,lit(c,.903),light)
    }
    moon(h,0,0,z,.292,candle)
 }
 for(let s of either){
    const X=forward?2.723:4.232,len=9.338-X;
    const base=(t,offset=0,z=.117)=>[s*(X+len*t),.113*sin(t*PI*3)+offset,z];
    for(let i=0;i<24;i++){
       h.trim(base(i/24),base((i+1)/24),.048,brass);
       if(i%4!==0)continue;
       const t=i/24,a=base(t),b=base(t+.124);
       b[1]+=(i%8?.133:-.133);
       for(let j of either){
          const c=base(t+.072,(i%8?.078:-.078)+j*.109,.136);
          const mid=[(a[0]+b[0])*.5,(a[1]+b[1])*.5,.178];
          h.q(a,mid,b,c,j===1?leaf:0x77b896,shelf);
          d.trim(a,c,.029,j===1?ice:rose,light);
          d.trim(c,b,.022,j===1?ice:rose,light)
       }
    }
    for(let j=0;j<7;j++)d.disk(s*(.121+X+j*(len-.144)/6),.288*(j%2?1:-1),.114,.041,.068,brass,metal,6)
 }
}
// Each segment has a flush bronze arris, inlaid green enamel and a single
// vein. Keep the floor below the first stair height. Keep the centre road
// open and carry the trail across it with separate cat's eyes.
function paving(h,d,kit){
 const pt=([x,z],H=.071)=>[x,y+H,z];
 function tiles(spline,n,cross){
   for(let k=0;k<n;k++){
      const t=k/n,m=(k+.5)/n,v=(k+1)/n;
      const at=(q,r=0,H)=>pt(spline(q,r),H);
      const pad=(r,s,H,c,o)=>h.q(at(t,r,H),at(t,s,H),at(v,s,H),at(v,r,H),c,o);
      const [X,Z]=spline(m);
      if(cross&&X> -95.837&&X< -87.271){
         if(k%2)continue;
         for(let s of either){
            const [x,z]=spline(m,s*.272);
            h.box(x,y+.081,z,.368,.031,.217,iron);
            h.lamp(x,y+.102,z,.239,.022,.081,s>0?glass:amber,1.266)
         }
         continue
      }
      const r=.477+.178*Math.sin(PI*m);
      pad(-r,r,.078,k%2?0x425467:0x524758,concrete);
      pad(-.08,.08,.088,brass,metal);
      pad(-.024,.024,.094,candle,light);
      for(let s of either){
         pad(s*r,s*(r-.049),.086,brass,metal);
         const t0=(k+.46)/n;
         if(k%2===0||s>0&&cross)continue;
         const a=at((k-.43)/n,s*.073,.09),b=at(t0,s*(r-.119),.092);
         const c=[(a[0]+b[0])*.5,y+.102,(a[2]+b[2])*.5];
         for(let side of either){
            const mid=at((k+.019)/n,s*((r-.044)*.5+side*.124),.091);
            h.q(a,c,b,mid,side>0?0xa17551:leaf,shelf);
            if(side<0){
               d.trim(a,mid,.022,ice,light);
               d.trim(mid,b,.022,ice,light)
            }
         }
      }
      if(k%6===1)kit.pool(X,Z,k%2===1?amber:glass,2.422,2.693,.334)
   }
 }
 tiles((t,r=0)=>[turnStart[0]+(turnBend[0][0]-turnStart[0])*t,turnStart[1]-r],25,true);
 // End the spur at the outer edge of the old bronze moon.
 tiles((t,r=0)=>bankTurn(.91*t,r),23,false)
}
// Tiny suspended bells among cut copper leaves. The existing plinths
// carry all the new work, on both faces of the wind break end frames.
function garlands(h,d,kit){
 for(const s of either){
    const x=lineX-1.873,z=Z+s*4.996;
    const install=()=>{
       const c=s<0?amber:glass;
       h.box(0,1.41,0,.166,1.986,.173,iron);
       h.box(0,1.45,.004,.182,1.771,.128,brass);
       for(let e of either){
          h.lamp(0,1.552,e*.083,.096,1.147,.029,c,1.286)
       }
       for(let j=0;j<3;j++)h.box(0,1.007+j*.451,0,.203,.063,.221,copper);
       for(let i=0;i<3;i++){
          const u=s*(.337+1.247*i),r=s*.121;
          for(let j of either){
             const t=u+j*.169,H=1.579+.232*sin(i+j);
             d.trim([t+r,2.164,0],[t,H+.066,0],.037,leaf);
             for(let f of either){
                const a=[t,H+.126,.036],b=[t+r+f*.289,H+.265,.031];
                d.tri(a,[t+r+f*.166,H+.314,.021],b,leaf,shelf);
                d.tri(a,[t+r+f*.177,H+.156,.095],b,0x9fd3ae,shelf)
             }
             d.turn(t,H-.114,0,[[0,.173],[.072,.146],[.101,.06],[.128,.013],[.088,.016],[0,.064]],i%2?plum:leaf,shelf,7,'y');
             d.cylinder(t,H-.123,0,.055,.129,lit(i===1?lilac:amber,1.049),light,7)
          }
       }
    };
    // Local positive X follows world Z. The north and south spans run
    // away from the usable central gap. All petals fit in the sill width.
    h.place(x,y,z,-PI*.5,()=>d.place(x,y,z,-PI*.5,install));
    kit.pool(x,z,s<0?lilac:glass,2.119,2.337,.472)
 }
}
export function moonBranch(kit){
 const h=new Press(),d=new Press();
 for(let s of either){
    const angle=PI*s*.5,x=lineX+s*2.112,H=platformTop-1.699;
    h.place(x,H,Z,angle,()=>d.place(x,H,Z,angle,()=>relief(h,d,s>0)))
 }
 garlands(h,d,kit);
 paving(h,d,kit);
 kit.add(h,'North Line · Moonvine relief');
 kit.add(d,'North Line · hanging buds',107);
 kit.api.moonBranch=branch
}
