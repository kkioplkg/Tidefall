// From the repository root, set HTML to the candidate if not using play/current.html.
import {start} from './look.mjs';
import {drift} from './weather.js';

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p,report,finish}=await start('blue-lunch','?still&seed=331');
try{
 report.result=await p.evaluate(offset=>{
    const {model,aim,draw,cal,who:r,ground}=river,g=model.game;
    const {F,chair}=g.linnLunch;
    const check=(ok,label)=>{if(!ok)throw Error(label)};
    const local=({x,z})=>[(x-F.x)*F.u-(z-F.z)*F.w,(x-F.x)*F.w+(z-F.z)*F.u];
    const camera=aim(-283.61,4.91,-861.73,-353,96,-1150,73,.71);
    const shot=m=>draw(camera,m,12);
    const peak=cal.sample(969,'auric',offset).event.peak;
    const party=()=>g.company.filter(o=>o.area==='sapphire'&&o.root.visible);
    const visible=name=>party().find(a=>a.name===name);
    const approach=(u,v)=>{
       const [x,z]=F.at(u,v);
       check(r.place({x,z,a:F.a,b:0,fov:64,shift:.56}),'blocked at '+[u,v])
    };
    // The last free place must respect a reader already there, even on
    // a jump to the evening shift or ahead of an approaching shower.
    shot(1091);approach(19.38,4.39);
    check(r.use()===chair.id,'bench unavailable before the evening walk');
    shot(1169);check(g.taken===chair&&!visible('Mira'),'double booking on the bench');
    r.stand();shot(1169);
    check(visible('Mira')?.rest&&visible('Arlo')?.rest&&!chair.available(),'missing evening pair');
    shot(734);
    const seat=g.sitting.find(o=>o.id?.startsWith('seat.sapphire.')&&Math.abs(local(o)[0]-16.35)<.3);
    check(seat&&seat.available(),'no empty chair at the first table');
    approach(local(seat)[0],2.59);
    check(r.use()===seat.id,'coffee table not reachable');
    shot(peak);check(g.taken===seat&&!visible('Ada'),'double booking under the awning');
    r.stand();shot(peak);
    check(party().filter(o=>o.name==='Ada').length===1&&visible('Ada').cover&&!seat.available(),'rain shift');
    check(!visible('Mira')&&!visible('Arlo')&&visible('Jia'),'open-air shift');

    // Orthogonal projection of the actual sloping cloth triangles. Test
    // the whole chair and the moving head, not just a cover flag or a
    // hit on a character's own hair.
    const mesh=g.scene.getObjectByName('sapphire joinery'),geom=mesh.geometry;
    const pos=geom.attributes.position,idx=geom.index,pt=mesh.position.clone();
    const vertex=i=>{
       pt.fromBufferAttribute(pos,idx?idx.getX(i):i).applyMatrix4(mesh.matrixWorld);
       return pt.y>5.6&&pt.y<6.21?local(pt):null
    };
    const triangles=[];
    for(let i=0;i<(idx?.count??pos.count);i+=3){
       const a=vertex(i),b=vertex(i+1),c=vertex(i+2);
       if(a&&b&&c&&Math.min(a[0],b[0],c[0])>12.7&&Math.max(a[1],b[1],c[1])-Math.min(a[1],b[1],c[1])>1.5)
          triangles.push([a,b,c])
    }
    const edge=(a,b,x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
    const below=(x,y)=>triangles.some(([a,b,c])=>{
       const m=edge(a,b,x,y),n=edge(b,c,x,y),k=edge(c,a,x,y);
       return Math.min(m,n,k)>=-1e-5||Math.max(m,n,k)<=1e-5
    });
    const diners=party().filter(o=>o.rest);
    check(diners.length===4&&visible('Nora'),'wet terrace');
    for(const {name,root} of diners){
       const [u,v]=local(root.position);
       for(const i of [-.24,.24])for(const j of [-.221,.221])check(below(u+i,v+j),'uncovered chair '+name)
    }
    const q=cal.sample(peak,'auric',offset),head=visible('Nora').root.getObjectByName('Head');
    let heads=0,steps=0;
    for(let t=0;t<36;t+=.125){
       g.tick(q,t,1);
       const [u,v]=local(head.localToWorld(pt.set(0,.08,0)));
       for(const i of [-.14,.14])for(const j of [-.14,.14])check(below(u+i,v+j),'uncovered head '+t);
       heads++
    }
    const west=g.visitors.jobs.find(o=>o.route===g.boulevard.drive&&o.a>1000&&o.b<1030&&o.v<0);
    const umbrella=visible('Jia');
    check(west&&!west.present(q)&&west.present(cal.sample(1169,'auric',offset)),'pavement handover');
    for(let i=0;i<=380;i++){
       const t=i/10;
       for(const {x,z} of [g.visitors.position(west,t),umbrella.pose(t)]){
          let s=1021;
          for(let j=0;j<3;j++){
             const f=west.route.at(s);s+=(x-f.x)*f.u-(z-f.z)*f.w
          }
          const f=west.route.at(s),v=(x-f.x)*f.w+(z-f.z)*f.u;
          check(v< -5.6&&v> -8.2&&s<1025.5,'left pedestrian path '+[t,s,v]);
          check(Number.isFinite(ground.probe(x,z,'street',3.24,.32)),'blocked route '+t);
          steps++
       }
    }
    shot(2174);
    check(!visible('Ada')?.cover&&seat.available()&&visible('Mira')?.rest,'sunny return');
    return {peak,heads,steps}
 },drift(-283.61,-861.73));
 console.log(JSON.stringify(report.result))
}finally{await finish()}
