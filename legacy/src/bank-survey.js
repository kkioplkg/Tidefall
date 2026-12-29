// Distinctive roof outlines are carried through from the live street.
// Player destinations and labels are drawn later, above these inlays.
import {homeLayout,bevel,roofAddress,datum} from './north-plan.js';
import {foldPoles,foldColumn,foldBents,foldPoint,foldTubs,foldStoreys,terraceWing,clockPlinth,clockShelf,clockCorner,pendulum,regulatorSteps,gables} from './bank-yard-plan.js';
import {graftRoof,supper,supperSteps,hoodLevels,hoodLegs} from './bank-yard-plan.js';
function westSurvey(plots){
 const f=homeLayout(plots[42]),r=homeLayout(plots[52]);
 const lift=([u,y,v])=>[...f.position(u,v),y];
 const shade=foldStoreys.map(s=>({outline:bevel(s.u,s.v,s.w,s.d,s.r,.89).map(q=>f.position(...q)),y:s.base,top:s.head}));
 const ribs=foldBents.map((s,j)=>foldPoles.map((x,i)=>lift(foldColumn(i,j))));
 const sheets=[0,1].flatMap(j=>[0,1,2].map(i=>({i,rows:[0,.25,.5,.75,1].map(t=>[.037,.963].map(u=>lift(foldPoint(i,j,u,t))))})));
 const tubs=foldTubs.map(([u,v,r,h])=>({point:f.position(u,v),r,h}));
 const yard={steps:shade,ribs,sheets,tubs};
 const {steps,saw}=regulatorSteps(r.L,r.depth);
 const over=loop=>loop.map(q=>r.position(...q)),clock=clockCorner();
 const shop={
    steps:steps.map(s=>({outline:over(s.outline),y:s.y,top:s.head})),
    teeth:gables(saw).map(({x,u,step,a,b,h,peak})=>({rows:[a,b].map(v=>over([[x,v],[u,v],[x+step,v]])),h,peak})),
    seat:over(clockShelf),level:clockPlinth,head:pendulum.y,
    axle:r.position(pendulum.u,pendulum.v),rim:over([clock(-3.33,0),clock(3.33,0)]),
    pillars:over([clock(-2.52,-.858),clock(2.52,-.858)]),
    disk:r.position(steps[1].u,steps[1].v+1.16)
 };
 return {yard,shop}
}
export function bankSurvey(plots){
 const homes=plots.filter(b=>b.use==='housing').map(b=>{
   const {position,L,R,depth}=homeLayout(b);
   const map=loop=>loop.map(([u,v])=>position(u,v));
   const drawn=[];
   if(![52,56].includes(b.id))for(const side of [-1,1]){
      if(side===1&&[42,46].includes(b.id))continue;
      const row=terraceWing(b,side);
      const {u,v,w,d}=row;
      const well=position(u+side*.262*w,v-d*.5+2.758);
      const reach=position(u,v+d*.29);
      const pad=(left,right,D)=>map([[u+left,v+D],[u+right,v+D]]);
      const lines=b.id===42?[-.281,2.291,4.863]:b.id===46?[-2.611,1.16,4.931]:[];
      drawn.push({side,outline:map(row.outline),well,reach,lines:lines.map(t=>pad(-w*.373,w*.373,t)),top:row.head});
   }
   return {id:b.id,drawn,core:map(bevel(0,.235,2*L-.224,depth-.933,3.863,.72)),sill:position(0,R-.844),
    back:position(0,-R+3.177),center:position(0,-2.87)}
 });
 const b=plots[46],f=homeLayout(b),roof=roofAddress(b);
 const greenhouse=graftRoof(f);
 greenhouse.annex=bevel(roof.x,roof.z,roof.D,roof.W,2.226,1);
 greenhouse.h=roof.y-datum-.352;
 const {position,L,depth}=homeLayout(plots[56]);
 const outline=loop=>loop.map(([u,v])=>position(u,v));
 const range={
   steps:supperSteps(L,depth).map(q=>({outline:outline(q.outline),y:q.y,top:q.h})),
   room:outline(supper.window),soffit:supper.soffit,
   legs:outline(hoodLegs(L)),
   cover:hoodLevels(L).map(({corners,y})=>({outline:outline(corners),y})),
   stacks:[...supper.flues,supper.chimney,supper.shoulder].map(([u,v,y,top])=>({point:position(u,v),y,top}))
 };
 return {homes,greenhouse,range,...westSurvey(plots)}
}
const ledger=new WeakMap();
export function bankPlates(plots){
 if(!ledger.has(plots))ledger.set(plots,bankSurvey(plots));
 return ledger.get(plots)
}
function westImprint({yard,shop},{land,road,meter,dot,k}){
 const point=(p,r,c,o)=>dot(...meter(p),Math.max(1,k*r),c,o,.86);
 for(const {outline}of yard.steps)land(outline,'#5f4951','#c98659',.61);
 for(const {i,rows}of yard.sheets){
    const [a,b]=rows[0],[c,d]=rows.at(-1);
    land([a,b,d,c],['#427d9f','#b3c7b8','#288996'][i],'#a9e2dc',.57)
 }
 if(k>1.317)for(const {rows}of yard.sheets)road(rows[1],'#e4bb80',.373,.633);
 for(const line of yard.ribs)road(line,'#e4b069',.447,.753);
 for(const {outline}of shop.steps)land(outline,'#6f4540','#c68f5d',.575);
 for(const {rows}of shop.teeth){
    const [[a,b,c],[d,e,f]]=rows;
    land([a,b,e,d],'#a25c45','#d49365',.71);
    land([b,c,f,e],'#4e5e6b','#a0775b',.5);
    road([b,e],'#f9bf7d',.52,.88)
 }
 land(shop.seat,'#64403a','#d99962',.822);
 road(shop.rim,'#ffcc83',1.267,1.176);
 if(k>.994){
   point(shop.axle,1.15,'#ffe49b','#5e372c');
   point(shop.disk,3.203,'#1c2b3d','#ebb269');
   if(k>1.4)road([shop.disk,[shop.disk[0]+2.093,shop.disk[1]-1.339]],'#ffe2a2',.73,.819)
 }
}
export function bankInset(plots,{land,road,meter,dot,k}){
 if(k<.693)return;
 const city=bankPlates(plots),{homes,greenhouse,range}=city;
 for(const {id,core,drawn} of homes){
    const west=id%10===2,edge=west?'#d69665':'#75a595';
    land(core,west?'#5c4040':'#203e4a',west?'#a4785d':'#73ad9d',.69);
    for(const {side,outline,well,lines} of drawn){
       land(outline,west?(side<0?'#775248':'#8c6550'):(side<0?'#3b675f':'#3f7577'),edge,.626);
       if(k>1.12){
          dot(...meter(well),Math.max(1.132,1.417*k),'#344752',west?'#ffcc94':'#b0dabe',.63);
          for(const line of lines)road(line,id===42?'#addeee':'#a2dfad',.66,.711)
       }
    }
 }
 westImprint(city,{land,road,meter,dot,k});
 const [a,b,c]=greenhouse.members.map(m=>m.line);

 land([...a,b[1],b[0]],'#539e93','#9ed3bf',.78);
 land([...b,c[1],c[0]],'#256e6b','#acd9c1',.78);
 if(k>=1.363)for(let i=1;i<=4;i++){
   const at=line=>line[0].map((x,j)=>x+(line[1][j]-x)*i/5);
   road([at(a),at(c)],'#89cdac',.415,.493)
 }
 road(b,'#fadb8c',.841,.94);
 for(const j of [0,1,2,3,4]){
    const {outline}=range.steps[j];
    land(outline,j%2?'#42625c':'#3f7664','#6f9d80',.58)
 }
 land(range.room,'#bb693d','#ffbf74',.77);
 const {cover,stacks}=range;
 land(cover[0].outline,'#924b35','#efad64',.95);
 for(const i of [0,2,4,6])road([cover[0].outline[i],cover[3].outline[i]],'#ec9758',.63,.626);
 land(cover.at(-1).outline,'#422d38','#e4a465',.782);
 for(const [i,{point}]of stacks.entries()){
    dot(...meter(point),Math.max(1.12,k*(i===1?.977:1.137)),'#352c36','#ffca86',.79)
 }
}
