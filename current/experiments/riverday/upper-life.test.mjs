// From the repository root: HTML=play/current.html node current/experiments/riverday/upper-life.test.mjs
// On Windows set $env:HTML='play/current.html' before running Node.
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
const {p:tab,report,finish}=await start('upper-life','?still&seed=331');
try{
 report.result=await tab.evaluate(()=>{
    const {model,aim,cal,draw,who:r,ground}=river;
    model.resize(960,600,1);
    const g=model.game,cam=model.camera,V=cam.position.constructor;
    const {abs,min,max,hypot}=Math,L=571.26,U=583.44;
    const point=(x,z)=>({x,z,a:0,b:0,fov:61,shift:.42});
    const check=(v,why)=>{if(!v)throw Error(why+' @ '+JSON.stringify([r.p.x,r.p.y,r.p.z,r.mode,ground.reason,r.action()?.code]))};
    const id=name=>g.sitting.find(s=>s.id===name);
    const obj=name=>g.scene.getObjectByName(name);
    const near=(a,b)=>abs(a-b)<.00001;
    const crowd=g.company.filter(o=>o.area==='glass');
    const step=(m,t=12)=>{
       const v=r.view();
       cam.position.set(v.x,v.y,v.z);
       g.tick(cal.sample(m,'auric'),t,1)
    };
    const walk=(level,...points)=>{
       const y=level==='glass'?L:U;
       let count=0;
       for(let i=1;i<points.length;i++){
          const [a,b]=points[i-1],[c,d]=points[i],n=Math.ceil(hypot(c-a,d-b)/.22);
          for(let j=0;j<=n;j++){
             const x=-350+a+j*(c-a)/n,z=-1180+b+j*(d-b)/n;
             check(ground.probe(x,z,level,y)!=null,'blocked path '+[level,x,z]);
             count++
          }
       }
       return count
    };
    const paths=[
       walk('glass',[0,27.233],[11.63,27.233],[11.63,29.258],[11.91,30.419]),
       walk('glass',[0,27.233],[-9.6,27.233],[-10.411,29.528]),
       walk('glass',[0,27.233],[21.98,27.233],[25.19,20],[25.19,-22],[20,-28.99],
          [3.22,-29.468],[-5.36,-30.33]),
       walk('glass',[-2.18,-2.913],[14,-2.913],[14,-7.4],[23.48,-7.4],[23.48,-23],[10.22,-24.553],[1.83,-24.294]),
       walk('summit',[-2.18,-2.913],[11,-2.913],[25,-4],[25,-22],[20,-28.22],[14.4,-28.22])
    ];
    const scope=id('summit.scope');
    check(ground.probe(scope.x,scope.z,'summit',U)==null,'telescope collision');
    for(const i of [0,1,2,3,4,5,6,7]){
       const s=id('glass.table.'+i);
       check(ground.probe(s.x,s.z,'glass',L)==null,'reading chair collision')
    }
    check(ground.probe(-339.72,-1206.361,'glass',L)==null,'tea station collision');

    // An isolated renderer never signs in a phantom guest.
    r.at('origin',true);
    step(2174);
    check(!r.kept.bearings,'unattended camera wrote memories');
    g.exploring=()=>false;step(2174);
    check(!r.kept.bearings,'title wrote memories');
    g.exploring=()=>true;
    const south=id('glass.origin');
    draw(south,2174,12);
    check(!r.kept.bearings,'remote preview wrote memories');
    r.fly();step(2174);check(!r.kept.bearings,'flight wrote memories');
    // Check each visit against a fresh card, including both ends of the
    // boathouse and the outer arc of the shore. Garden Lane is in North
    // Seam, nearly two kilometres from the Sunnybank greenhouses.
    const only=key=>{
       step(2174);
       const hits=Object.keys(r.kept.bearings||{}).join(',');
       check(hits===key,r.p.place+' lit ['+hits+'], expected ['+key+']');
       delete r.kept.bearings
    };
    for(const [x,z,key] of [
       [-137.4704,-1926.633,'seam'],[-140.7318,-1927.8353,'seam'],
       [-298.07,-1768.349,'seam'],[-916.596,-162.199,'farm'],[-954.38,-185.97,'farm'],
       [-624.9778,-108.5087,'park'],[-592.3396,-83.3118,'park'],[-595.6064,-86.0108,'park'],
       [-614.737,-122.0806,'park'],[-609.1976,-74.4704,'park'],[-429.252,-410.969,'park'],
       [83.3226,-59.7989,''],[30,3,'origin'],[52,6,'origin'],[-62,6,'origin']
    ]){
       check(r.place(point(x,z)),'unreachable test point '+[x,z]);only(key)
    }
    const destinations=['origin','park','farm','seam','lantern','ship'];
    for(const name of destinations){
       check(r.at(name,true),'unreachable mark '+name);only(name)
    }
    const strip=obj('Meridian · engraved bearings').geometry.attributes.tint;
    const before=strip.version;
    for(const name of destinations){
       check(r.at(name,true),'missing destination '+name);step(2174);
       check(r.kept.bearings[name],'unrecorded stop '+name);
       check(r.at('glass',true),'unreachable glass mark');step(2174)
    }
    check(strip.version===before+6,'expected one vertex tint update per new place');
    step(2174);check(strip.version===before+6,'static tint rewritten');
    const start=r.save();
    check(r.use()==='glass.origin','balcony bearing hint');
    const station=draw(r.view(),2174,12);
    check(g.taken===south&&near(r.p.shift,.111),'bearing alignment');
    const projection=[],tips=[];
    const positions=obj('Meridian · engraved bearings').geometry.attributes.position;
    for(let i=0;i<positions.count;i++){
       const tip=new V().fromBufferAttribute(positions,i);
       if(abs(tip.z+1149.091)<.001&&abs(tip.y-L-.337)<.001&&tip.x> -345)tips.push(tip.project(cam))
    }
    tips.sort((a,b)=>a.x-b.x);
    check(tips.length===3,'expected three sighting marks '+tips.length);
    for(const [key,x,z] of [['origin',0,1.291],['park',-461,-228],['farm',-910.212,-155]]){
       const pos=new V(x,3.24,z).project(cam);
       const arrow=tips[projection.length];
       check(abs(pos.x)<.89&&abs(pos.y)<.915&&pos.y>arrow.y,'outside view '+key);
       check(abs(pos.x-arrow.x)<.003,'offset engraving '+key);
       projection.push([key,Math.round((1+pos.x)*480),Math.round((1+arrow.x)*480)])
    }
    r.zoom(1);check(r.p.fov===19,'normal minimum zoom');
    r.zoom(128);check(r.p.fov===86,'normal maximum zoom');
    check(r.use()==='stand'&&JSON.stringify(start)===JSON.stringify(r.save()),'stand at glass');
    for(const name of ['lantern','ship']){
       const s=id('glass.'+name);
       check(r.place(point(s.x,s.z),'glass'),'station '+name);
       check(r.use()===s.id&&g.taken===s,'inspect '+name);r.stand()
    }

    for(const x of [-14.2,15.7]){
       const yaw=Math.atan2(x,15.3);
       for(const suffix of ['','.end']){
          const seat=id('salon.'+L+'.'+x+suffix);
          const pos=point(seat.x+.761*Math.sin(yaw),seat.z+.761*Math.cos(yaw));
          check(r.place(pos,'glass')&&r.use()===seat.id,'unreachable window seat');
          const u=-350+Math.sign(x)*16.827-seat.x,v=-1162.871-seat.z;
          const side=abs(u*Math.cos(seat.a)-v*Math.sin(seat.a));
          check(side>1.483,'pier blocks centre of couch');r.stand()
       }
    }
    // Verify a full circuit, including the smaller model two seconds late.
    check(r.place(point(-363.31,-1156.66),'glass'),'south window');
    const count=[];
    for(const [m,n] of [[2174,7],[1169,10],[1340,3],[193,3],[968,7]]){
       step(m);
       const active=crowd.filter(v=>v.root.visible),seated=active.filter(a=>a.rest);
       check(active.length===n,'visitor count '+[m,active.length,n]);
       check(seated.length>=n*.4,'seating ratio');
       count.push([m,n,seated.length])
    }
    const pair=[obj('Lark · brass and silk'),obj('Lark · two seconds later')];
    const loop=[],winding=obj('Lark · winding drum'),maker=crowd.find(o=>o.name==='Lark').root;
    let gap=10,grip=0;
    for(let i=0;i<=126;i++){
       const t=i*.1;
       step(2174,t);
       check(pair.every(a=>a.visible&&a.position.y>L+1.91&&a.position.z< -1150),'ray outside bay');
       gap=min(gap,pair[0].position.distanceTo(pair[1].position));
       const {x,y,z}=pair[1].position;
       if(i>=20)check(hypot(x-loop[i-20].x,z-loop[i-20].z)<.0001&&near(loop[i-20].y-y,.216),'late ray');
       loop.push(pair[0].position.clone());
       for(const s of [-1,1]){
          const joint=maker.getObjectByName(maker.name+(s<0?'_R_Wrist':'_L_Wrist'));
          const hand=winding.worldToLocal(joint.getWorldPosition(new V()));
          grip=max(grip,hand.distanceTo(new V(s*.107,-.014,-.066)))
       }
    }
    check(gap>.838&&grip<.04,'flight or grip '+[gap,grip]);
    step(1224);check(!pair.some(a=>a.visible),'rays left out');

    // A seat taken before a shift change stays with its occupant.
    const q=id('glass.table.1');
    check(r.place(point(q.x,q.z-.708),'glass'),'chair reach');
    step(682);check(q.available()&&r.use()===q.id,'vacant seat');
    step(738);check(!crowd.find(o=>o.name==='Idra').root.visible,'double occupancy');
    r.stand();step(738);check(!q.available()&&r.action()?.code!==q.id,'room for office guest');
    const tea=g.stories.find(s=>s.id==='glass.tea'),cup=obj('North · mint tea'),liquid=obj('North · infusion'),stream=obj('North · pouring');
    check(r.place(point(tea.x,tea.z+.898),'glass'),'tea counter');
    step(2174,15);check(r.use()===tea.id,'tap control');
    step(2174,15.5);check(stream.visible&&liquid.visible,'tea did not pour');
    const low=liquid.position.y;
    step(2174,17);check(!stream.visible&&liquid.position.y-low>.03,'cup not filled');
    check(r.use()===tea.id,'take tea');step(2174,17.11);
    check(!cup.visible,'cup still at the tap');
    const s=id('glass.table.5');
    check(r.place(point(s.x,s.z+.72),'glass'),'tea chair');
    step(2174,18);check(r.use()===s.id,'sit with tea');step(2174,19);
    check(cup.visible&&liquid.visible&&near(cup.position.y,L+.796)&&abs(s.z-cup.position.z)<.59,'tea not on desk');
    r.stand();step(2174,20);
    check(!liquid.visible&&abs(cup.position.x-tea.x)<.2,'used cup not cleared');

    // The instrument tracks the real primary until the player takes over.
    const plate=g.stories.find(a=>a.id==='summit.oros');
    check(r.place(point(plate.x,plate.z),'summit')&&r.use()===plate.id,'Oros plaque');
    check(r.place(point(scope.x-.56,scope.z+.841),'summit'),'eyepiece');
    step(1169);const atEye=r.save();
    check(r.use()===scope.id&&g.taken===scope,'scope action');
    const live=draw(r.view(),1169,12);
    check(near(r.p.a,-.48731447)&&near(r.p.b,.28056405)&&r.p.shift===0,'Oros alignment');
    check(!obj('Oros · observing pedestal').visible,'scope blocking view');
    river.time.jump(1169);
    r.changeBody();
    for(let n=0;n<30;n++)r.update(1/60,13+n/60);
    check(near(r.p.fov,7.2)&&near(r.p.a,-Math.atan(.266))&&near(r.p.b,Math.atan2(.319,Math.hypot(1,.266))),'satellite centre');
    r.changeBody(true);check(near(r.p.fov,25.5)&&near(r.p.a,scope.a),'centre on planet again');
    r.changeBody();r.update(.106,14);r.glance(.02,.04);
    const manual=r.p.a;r.update(.623,14.623);check(near(manual,r.p.a),'interrupt aiming');
    r.zoom(1);check(r.p.fov===6,'minimum focus');
    r.zoom(99);check(r.p.fov===42,'maximum focus');
    r.glance(.442,.01);const head=r.p.a;
    step(354);
    check(near(r.p.a,head)&&!near(scope.a,head),'pan snapped back');
    check(JSON.stringify(r.save())===JSON.stringify(atEye),'save preserves walking pose');
    check(r.use()==='stand'&&JSON.stringify(r.save())===JSON.stringify(atEye),'leave instrument');
    step(354);check(obj('Oros · observing pedestal').visible,'missing telescope on return');
    return {paths,count,projection,gap,grip,kept:r.kept.bearings,station,live}
 });
 console.log(JSON.stringify(report.result))
}finally{await finish()}
