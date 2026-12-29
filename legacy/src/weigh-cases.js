import {Press,metal,light,grate,timber,copper,brass,ivory,slate,iron,tin,ink,lit,clear,either as S} from './north-engine.js';
import {scales,ceiling} from './weigh-plan.js';
const {PI}=Math;
const {south:Z,floor:F}=scales;
const w=ceiling.pitch-.185;
const pine=0x20535b,oak=0x582c28,teal=0x316a6e;
export function habitatFrame(kit,X,wet){
  const g=new Press(),q=new Press(),v=new Press();
  const trim=wet?brass:copper,col=wet?0x85edff:0xffdc8a;
  g.place(X,F,Z,PI,()=>{
    for(let y of [.618,3.668]){
       g.box(0,y,-1.14,w*2+.21,.187,2.912,iron,grate);
       g.box(0,y,.133,w*2+.28,.224,.244,oak,timber);
       g.box(0,y,.259,w*2+.193,.128,.069,trim);
       g.lamp(0,y+.031,.306,w*2+.201,.023,.038,col,.716)
    }
    for(const s of S){
       const u=s*(w-.115);
       g.box(u,2.177,-1.261,.298,3.245,2.69,iron,grate);
       g.box(u,2.177,.018,.439,3.285,.306,pine);
       g.box(u,2.177,.161,.262,3.285,.238,trim);
       g.lamp(u,2.224,.286,.047,2.584,.038,col,.901);
       for(let y of [.696,1.106,3.226,3.642])g.box(u,y,.133,.427,.099,.402,brass);
       for(let d of S){
          const y=2.106+1.427*d;
          g.segment([u-.036*s,y-.557*d],[u-.623*s,y],.136,.147,.088,teal);
          g.segment([u-.036*s,y-.537*d],[u-.595*s,y],.189,.041,.04,brass)
       }
    }
    g.box(0,.291,.036,w*2-.161,.463,.24,pine);
    g.box(0,.165,.106,w*2-.083,.179,.246,ink);
    for(let i=-4;i<=4;i++)g.box(i*1.436,.34,.172,1.396,.239,.149,iron,grate)
  });
  q.place(X,F,Z,PI,()=>{
    for(let i=-23;i<=23;i++){
       const x=i*.269;
       q.disk(x,.603,.329,.021,.073,tin,metal,7);
       q.box(x,3.666,.313,.076,.114,.027,brass)
    }
    for(let s of S){
       for(let j=0;j<7;j++)q.box(s*(w-.349),1.495+.209*j,.164,.063,.036,.172,lit(0xffeda3,.96),light);
       q.box(s*3.679,2.14,.127,.033,2.914,.016,slate)
    }
  });
  v.place(X,F,Z,PI,()=>v.face([-w,.096],[w,.096],.666,3.634,wet?0x234362:0x315e46,clear));
  kit.add(g,wet?'Intake · bronze reveal':'Nursery · glasshouse reveal',110);
  kit.add(q,wet?'Intake · fittings':'Nursery · fittings',37);
  kit.add(v,wet?'Intake · wet glass':'Nursery · warm glass',89,true);
  kit.pool(X,Z-.231,col,8.792,3.456,.361)
}
