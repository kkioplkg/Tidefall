import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('halt-door','?still&seed=331');
try{
 const out=await tab.evaluate(()=>{
    const {model,who:r,draw,ground}=river,{p}=r;
    const g=model.game,seam=g.seam;let F=seam.lots[7].F;
    const {min,max,hypot,atan2,abs}=Math;
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+JSON.stringify([p.x,p.z,p.place,ground.reason,r.action()?.label]))};
    let t=0,walked=0,highest=0,events=0;
    function walk(u,v){
       const [X,Z]=F.at(u,v),d=hypot(X-p.x,Z-p.z);
       for(let i=0;i<d*61+118;i++){
          let a=p.x-X,b=p.z-Z,l=hypot(a,b),h=p.h;
          if(l<.031)break;
          p.a=atan2(a,b);
          r.update(1/60,t+=1/60,0,min(.891,l*3.66));
          highest=max(highest,abs(h-p.h))
       }
       check(hypot(p.x-X,p.z-Z)<.051,'walk '+u+' '+v);r.stop();walked+=d
    }
    const use=s=>{check(r.action()?.label.includes(s),'expected '+s);events++;r.use()};
    function at(zone,u,v){
       F=zone;
       const [x,z]=F.at(u,v);
       check(r.place({x,z,a:F.a,b:0,fov:67,shift:.55}),'arrive')
    }
    F=seam.shelter.F;
    check(r.at('halt',true)&&!r.shield,'station');
    walk(0,1.326);check(r.shield,'rain roof');
    walk(3.13,.225);use('铭牌');use('铭牌');check(r.kept.six===2,'story');
    walk(-3.15,.323);use('时刻表');walk(-5.763,-.231);use('雨棚');
    check(r.shield,'dry seat');use('起身');walk(0,1.667);walk(.091,-3.298);
    check(!r.shield,'open sky');
    at(seam.seedFrame,0,31.894);walk(1.235,25.996);
    for(let y of [20.282,4.312,-11.658]){
       walk(1.26,y);walk(2.131,y);use('花签');walk(1.24,y)
    }
    check(r.kept.seeds===7,'all signs');
    walk(1.249,26.7);walk(7.59,26.651);use('借用单');
    check(seam.appleCount===63,'trees');
    at(seam.appleFrame,2.86,27.445);walk(3.25,23.04);use('苹果筐');
    at(seam.lots[7].F,-.94,-10.113);draw(r.view(),2174,t);
    use('洗衣篮');
    const {odel,sheet,pos,contact,hand,flutter}=seam.laundry;
    check(odel.root.visible&&sheet.visible,'sunny garden');
    const err=[];
    for(let i=0;i<81;i++){
       const now=t+i*.173;
       odel.tick(now);
       flutter({rain:0,m:724,breeze:.3,light:1},now+.09);
       const v=sheet.localToWorld(hand.clone().fromBufferAttribute(pos,contact));
       err.push(v.distanceTo(hand))
    }
    check(max(...err)<.001,'sheet grip');
    flutter({rain:.61,m:724,breeze:.5,light:.31},t+19);
    check(!sheet.visible,'brought in');
    const lights=g.wall.uniforms.places.value.image;
    const u=Math.floor((p.x+332)/4),v=Math.floor((p.z+2088)/4);
    const ix=((346+v+48*Math.floor(u/12))*460+448+u%12)*12;
    check(lights.data[ix]>0,'lamplight in garden');
    at(seam.lots[6].F,-1.623,6.478);
    draw(r.view(),1169,t+1);check(seam.byron.root.visible,'on porch');use('表匣');
    draw(r.view(),2174,t+2);check(!seam.byron.root.visible,'gone out');
    const trees=g.props.filter(o=>o.r&&o.z<-1657&&o.z>-2163&&o.x>-350&&o.x<-95);
    for(let t of trees)for(let h of g.blocks)if(h.z<-1646){
       const i=t.x-h.x,j=t.z-h.z,c=Math.cos(h.a||0),s=Math.sin(h.a||0);
       check(abs(i*c-j*s)>=h.w/2||abs(i*s+j*c)>=h.d/2,'trunk in '+h.label)
    }
    return {walked,highest,events,contact:err.length,error:max(...err),trees:trees.length}
 });
 console.log(JSON.stringify(out));
 assert(out.walked>75&&out.highest<.12&&out.events>=12);
 assert(!report.issues.length)
}finally{await finish()}