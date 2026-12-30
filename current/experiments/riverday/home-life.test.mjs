// A library loan on the old quay, through the front door, up the
// existing staircase and into the flat. All walks use player controls.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('number-27','?still&seed=331');
try{
 report.result=await tab.evaluate(()=>{
    const {who:r,model,ground,draw,aim}=river,{game:g}=model,p=r.p;
    model.resize(960,600,1);
    const check=(ok,why)=>{if(!ok)throw Error(why+' at '+JSON.stringify([p.x,p.z,p.h,p.place,ground.reason,r.action()?.label]))};
    const near=(x,z)=>Math.hypot(p.x-x,p.z-z);
    let t=0,total=0,step=0;
    const events=[];
    function walk(x,z){
       const d=near(x,z);
       for(let k=0;near(x,z)>.021&&k<d*59+147;k++){
          const old=p.h;
          p.a=Math.atan2(p.x-x,p.z-z);
          r.update(1/60,t+=1/60,0,Math.min(.826,near(x,z)*3.824),0,false);
          step=Math.max(step,Math.abs(old-p.h))
       }
       check(near(x,z)<.049,'blocked toward '+x+', '+z);
       total+=d;r.stop()
    }
    const room=(x,z)=>walk(83.78+x,26.1+z);
    function visit(code){
       const item=g.flat.things.find(o=>o.id===code);
       const v=aim(p.x,p.h+1.67,p.z,item.x+83.78,item.y+7.554,item.z+26.1);
       p.a=v.a;p.b=v.b;draw(v,2174,t);
       check(r.use()===code,code);
       events.push(code);
       return v
    }
    const bookV=aim(72.749,4.91,30.908,72.64,4.143,31.15,58,.526);
    check(r.place(bookV),'borrow desk');draw(bookV,2174,t);
    check(r.action()?.label.includes('借一本'),'ask to borrow');r.use();
    check(r.kept.borrowed&&!r.kept.shelved,'loan on desk');
    const quay=[[73.345,30.908],[73.345,28.198],[75.24,28.198],[75.24,24.66],
       [75.24,21.63],[97.647,21.63],[97.647,38.331],[88.563,38.331],[88.563,35.679]];
    for(let v of quay)walk(...v);
    check(p.place==='home','cross threshold');
    const note=visit('three-notes');r.use();r.use();
    check(r.kept.news27===3,'all three letters');
    const width=()=>g.flatDoors[1].position.x-g.flatDoors[0].position.x;
    const open=width();
    room(4.78,7.146);room(1.81,7.146);room(1.81,5.812);
    room(-1.193,5.812);const bay=visit('letters-home');
    draw(bay,2174,t+=.3);
    check(width()<.8&&open>1.81,'blue door opening '+open);
    check(g.linnBook.visible&&r.kept.shelved,'book on shelf');
    check(r.action()?.label.includes('十七'),'bookmark text');r.use();
    room(1.81,5.812);room(1.81,9.044);room(-1.82,9.044);
    visit('kitchen-brio');
    const tide=visit('kitchen-tide'),red=g.tideHand.rotation.z;
    draw(tide,2174+374,t+=.3);
    check(r.kept.sawTide&&Math.abs(Math.abs(g.tideHand.rotation.z-red)-Math.PI)<.00001,'half tide after jump');
    room(1.81,9.044);room(1.81,1.355);
    const path=[[.281,1.438],[-1.611,1.532],[-2.432,1.919],[-3.532,1.934],[-3.532,4.963],[-4.632,5.32]];
    for(let v of path)room(...v);
    const chart=visit('letters-chart'),theta=g.linnChart.rotation.z;
    draw(chart,2174+360,t+=.4);
    check(r.kept.seenChart&&Math.abs(Math.abs(g.linnChart.rotation.z-theta)-Math.PI/2)<.00001,'six hours on chart');
    for(let v of path.slice(0,-1).reverse())room(...v);
    room(1.531,1.271);room(1.531,-1.32);room(3.52,-1.32);
    const patio=visit('lemon-pot'),a=g.linnPour;
    check(g.linnLaundry.visible&&!a.run.visible&&!a.wet.visible,'before pouring');
    draw(patio,2174,t+1.53);
    const armBase=g.flat.kit.scenery.getObjectByName('Folding arm 0');
    const fore=g.flat.kit.scenery.getObjectByName('Folding arm 1');
    function reaches(arm,target){
       const q=arm.position.clone().set(.423,0,0).applyQuaternion(arm.quaternion).add(arm.position);
       check(Math.hypot(q.x-target.position.x,q.y-target.position.y)<.00012,arm.name+' detached')
    }
    reaches(armBase,fore);reaches(fore,a.can);
    check(a.can.position.y>.56&&a.run.visible&&a.wet.visible&&a.hover.visible,'watering');
    const tip=a.run.position;
    const end=tip.y-.285*a.run.scale.y;
    check(Math.abs(end-.433)<.004&&Math.hypot(tip.x+.059-4.011,tip.z+.362)<.176,'missed the pot');
    draw(patio,2175,t+=4);check(!a.run.visible&&a.wet.visible&&a.can.position.y<.14,'watering finished');
    const level=a.water.position.y;
    draw(patio,984,t+=.33);
    check(!g.linnLaundry.visible&&a.water.position.y>level,'rain at home');
    room(1.551,-1.32);room(1.551,2.04);room(1.81,7.128);room(4.782,7.128);
    for(let v of quay.slice(3).reverse())walk(...v);
    walk(73.45,24.66);
    check(r.action()?.label.includes('归还'),'loan still active');r.use();
    draw(bay,2174,t+=.13);
    check(r.kept.returned&&!r.kept.shelved&&!r.kept.borrowed&&!g.linnBook.visible,'shelf after return');
    return {distance:+total.toFixed(1),step:+step.toFixed(4),events,triangles:g.flat.kit.cost}
 });
 assert(report.result.step<.22);
 assert(report.result.triangles<36000);
 report.result.lights=await tab.evaluate(()=>{
    const {who:r,draw,aim,model:{game:g}}=river;
    const {lights,things}=g.flat;
    const switches=[
       [81.3476,9.224,28.1079],
       [82.2478,9.224,31.1203],
       [86.9162,9.224,27.2223],
       [88.4302,9.224,29.8301],
       [86.1556,9.224,34.2496],
       [88.3463,9.224,35.6294],
       [79.4493,9.224,28.2994],
       [86.879,9.224,24.804]
    ];
    const check=(ok,msg)=>{if(!ok)throw Error(msg)};
    const target=(n)=>{
       const item=things.find(o=>o.id==='light-'+n);
       return aim(...switches[n],item.x+83.78,item.y+7.554,item.z+26.1,52,.527)
    };
    const w=document.getElementById('world'),buf=document.createElement('canvas');
    buf.width=w.width;buf.height=w.height;
    const b=buf.getContext('2d',{willReadFrequently:true});
    const image=v=>{
       check(r.place(v),'camera position');draw(v,1169,22);draw(v,1169,24);
       b.drawImage(w,0,0);return b.getImageData(0,0,w.width,w.height).data
    };
    const brighter=(a,b)=>{
       let n=0;for(let i=0;i<a.length;i+=4)if(b[i]-a[i]>=14)n++;
       return n
    };
    g.willow.setState({lamp:'off'});lights.clear();
    const bridge=aim(0,4.91,1.291,84.615,9.253,25.147,22,.54),before=image(bridge);
    const seat=g.willow.actions.map(a=>{
       check(r.place(aim(83.78+a.reach[0],9.224,26.1+a.reach[1],83.78+a.x,7.554+a.y,26.1+a.z)),a.id+' blocked');
       check(r.action()?.code===a.id,'inaccessible '+a.id);return a.id
    });
    for(let i=0;i<8;i++){
       const view=target(i);
       check(r.place(view),'plate '+i);
       draw(view,1169,12);
       for(let state of [1,-2,0]){
          check(r.use()==='light-'+i&&r.kept.roomLights?.[i]===state,'switch '+i+' at '+state);
          draw(view,1169,17+[1,-2,0].indexOf(state));
          check(Math.abs(lights.values[i]-(state>0?1:state<0?0:-1))<.001,'level '+i)
       }
    }
    const desk=target(2);
    check(r.place(desk)&&r.use()==='light-2','turn on window light');
    const deskLight=brighter(before,image(bridge));
    check(deskLight>77&&r.kept.roomLights[2]===1,'window was dark '+deskLight);
    const lamp=g.willow.actions.find(a=>a.id==='lamp');
    check(r.place(aim(83.78+lamp.reach[0],9.224,26.1+lamp.reach[1],83.78+lamp.x,7.554+lamp.y,26.1+lamp.z)),'master point');
    check(r.use()==='lamp'&&!r.kept.roomLights,'master resets');
    g.willow.setState({lamp:'on'});
    const all=brighter(before,image(bridge));
    check(all>deskLight*2,'master too dim '+all);
    const stair=aim(90.716,8.4867,38.51,88.602,8.866,36.752,68,.56);
    check(r.place(stair)&&r.p.place==='stairs'&&Math.abs(r.p.y-stair.y)<.01,'stairs deep link');
    return {switches:switches.length,seat,deskLight,all}
 });
 assert(!report.issues.length);
 console.log(JSON.stringify(report.result))
}finally{await finish()}
