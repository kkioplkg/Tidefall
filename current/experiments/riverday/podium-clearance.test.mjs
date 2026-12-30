// Run against the built game. Walk the narrow side of the block, then
// check the actual eastern roof lip against the nearest street frontage.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {podium} from './meridian.js';

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('podium-clearance','?still&seed=331');
try{
 report.result=await tab.evaluate(P=>{
    const {who:r,model:{game:g},ground,marks}=river,p=r.p;
    const check=(ok,name)=>{if(!ok)throw Error(name)};
    const {abs,cos,sin,hypot,min}=Math;
    const guide=river.guide(),plaza=marks.find(m=>m.id==='plaza');
    const test=(x,z)=>ground.probe(x,z,'street',3.24);
    const edges=g.podiumEdges,stone=new Set(edges);
    check(edges?.length&&!g.props.some(t=>stone.has(t)),'wall reused as street furniture');
    for(const name of ['裙楼柱脚','设备百叶','石窗槛'])
       check(edges.some(t=>t.label===name),'missing '+name);
    // Press the walker's toes into each exposed face. Checking just the
    // centre of a box would also pass inside the original solid podium.
    for(const t of edges){
       const offset=t.d*.5+.18;
       const x=t.x+offset*sin(t.a),z=t.z+offset*cos(t.a);
       check(test(x,z)===null,t.label+' breach '+[x,z])
    }
    const [,lip,[X,Z]]=P,u=X-lip[0],v=Z-lip[1],length=hypot(u,v);
    const x=lip[0]+5.31*v/length,z=lip[1]-5.31*u/length;
    const lot=g.centres.filter(c=>c.style>1&&c.z<z)
      .sort((a,b)=>hypot(a.x-x,a.z-z)-hypot(b.x-x,b.z-z))[0];
    check(lot&&hypot(lot.x-x,lot.z-z)<16,'missing corner neighbour');
    const a=cos(lot.a),b=sin(lot.a);
    let gap=Infinity,n=0;
    for(const item of g.list){
       if(!item.geometry?.name.startsWith('east-corner '))continue;
       const pos=item.geometry.attributes.position;
       for(let i=0;i<pos.count;i++){
          const dx=pos.getX(i)-lot.x,dz=pos.getZ(i)-lot.z;
          if(pos.getY(i)<8.5||abs(dx*a-dz*b)>lot.w*.5)continue;
          gap=min(gap,-lot.d*.5-dx*b-dz*a);n++
       }
    }
    check(n>0&&gap>1,'eave to neighbouring wall '+gap+' m, '+n+' samples');
    // Start at the western crossing. Changes of direction use the same
    // movement controller as a person holding the forward key.
    const start=[-433.2,-1197.75];
    check(r.place({x:start[0],z:start[1],a:0,b:0,fov:68,shift:0}),'crossing blocked');
    const before=r.steps;
    let t=0,plans=0;
    function go(x,z){
       const d=()=>hypot(p.x-x,p.z-z),max=90+Math.ceil(d()*33);
       for(let i=0;i<max&&d()>.033;i++){
          r.glance(Math.atan2(p.x-x,p.z-z)-p.a,0);
          r.update(1/60,t+=1/60,0,min(.86,3.5*d()))
       }
       check(d()<.05,'blocked '+[x,z]+' from '+[p.x,p.z]);
       r.stop()
    }
    for(const [x,z] of [[-431.95,-1199],[-431.95,-1215],[-429.5,-1224],[-429.1,-1229],
      [-425.4,-1235],[-419.5,-1243.7],[-416,-1246.5],[-409,-1248.4],[-399,-1248.4],
      [-394.5,-1245.7],[-392,-1243.42],[-379,-1243.42],[-372,-1244.65],[-359,-1244.65],
      [-356,-1243.85],[-326,-1243.85],[-323,-1243.31],[-300,-1243.31],[-287,-1243.31],
      [-284,-1242.3],[-281.05,-1240.07],[-274.7,-1233.5],[-271.4,-1229.5],[-271.4,-1221]]){
       go(x,z);
       if([-409,-392,-379,-359,-326,-284].includes(x)){
          check(guide.itinerary(p,plaza)?.legs.length,'no walking route from '+[x,z]);
          plans++
       }
    }
    for(const [x,z] of [[-366,-1244.8],[-331.7,-1243.3],[-302.88,-1243.43]]){
       const pt={...p,x,z,h:3.24,y:4.91,place:'street'};
       check(test(x,z)===pt.h,'lost alley pavement');
       for(const id of ['plaza','ferry','ship','glass']){
          const route=guide.itinerary(pt,marks.find(m=>m.id===id));
          check(route?.legs.length,'no route '+[x,z,id]);plans++
       }
    }
    check(p.place==='eastwalk'&&r.shield===1,'lost the dry connection to East Walk');
    return {edges:edges.length,lipSamples:n,clearance:+gap.toFixed(3),walk:+(r.steps-before).toFixed(2),plans}
 },podium);
 console.log(JSON.stringify(report.result));
 assert.deepEqual(report.issues,[])
}finally{await finish()}
