import {Draw,wood,bronze,cloth,porcelain,satin,glow} from '../mesh.js';
const {sin,cos,PI,hypot,atan2}=Math;
// A lateen-inspired daysailer belongs to this city, even far from its towers.
// Local +X points at the prow, +Z to starboard. The sail is a bowed loft.
const enamel=0x204355,oak=0xb36b37,rig=0x3b4545,ivory=0xfffadd,copper=0xe57435;
function hull(g){
 const sections=[[-3.37,.816,.58],[-2.71,1.009,.554],[-1.16,1.127,.502],[.078,1.096,.507],
                 [1.24,.919,.543],[2.23,.661,.62],[3.25,.286,.712],[3.81,.019,.789]];
 const col=[0x101e2d,enamel,0xeee4ba,enamel,ivory,oak,oak];
 const edge=([x,w,h],s)=>[[x*.891,-.36,s*.25*w],[x*.96,-.07,s*w*.81],[x*.993,.223,s*w*.942],
    [x*.997,h-.221,s*w*.985],[x,h-.143,s*w],[x,h-.069,s*w],[x,h,s*w],[x,h-.002,0]];
 for(let i=1;i<sections.length;i++){
    for(const s of [-1,1]){
       const A=edge(sections[i-1],s),B=edge(sections[i],s);
       for(let j=0;j<A.length-1;j++)g.polygon([A[j],A[j+1],B[j+1],B[j]],col[j],j===6?wood:satin);
       g.pin(A[6],B[6],.035,ivory,porcelain);
       if(i===1||i===sections.length-1){
          const points=i===1?A:B;
          for(let j=0;j<6;j++){
             const a=points[j],b=points[j+1];
             g.polygon([a,b,[b[0],b[1],0],[a[0],a[1],0]],j===5?oak:enamel)
          }
       }
    }
 }
 g.box(-1.78,.559,0,2.56,.057,1.327,0x242a33);
 for(const s of [-1,1]){
    g.box(-1.47,.62,s*.656,2.077,.133,.262,0xba8149,wood);
    g.pin([-.18,.62,s*.922],[.576,8.73,0],.011,rig);
    g.pin([.87,.598,s*.907],[1.151,1.03,s*.62],.032,ivory);
    g.pin([-2.78,.61,s*.65],[-2.78,1.026,s*.65],.031,rig);
    g.pin([-2.81,1.026,s*.65],[-2.81,1.026,0],.028,ivory);
 }
 g.box(.48,.688,0,1.96,.282,1.22,ivory);
 g.box(.569,.893,0,1.47,.166,1.14,0x284155);
 g.box(.634,1,0,1.48,.088,1.124,ivory);
 g.box(.59,1.06,0,.84,.032,.767,0x3c596a);
 g.pin([3.71,.783,0],[.574,8.896,0],.011,rig);
 g.pin([-3.01,.65,0],[.568,8.87,0],.009,rig);
 g.pin([.59,.778,0],[.57,9.447,0],.069,ivory,satin,10,.032);
 g.pin([.61,1.46,0],[-2.935,1.641,.596],.055,0x594239,bronze,9);
 g.pin([.61,9.431,0],[.61,9.531,0],.046,0xffc38a,glow);
 g.pin([3.78,.743,0],[3.78,.836,0],.047,0xefe6ca,glow);
}
function rigging(g){
 const span=(v,u,jib)=>{
    const f=1-v;
    const x=jib?(.691+2.926*f-2.631*f*u):.498-u*(3.34*f+.441*sin(PI*v)+.078);
    const y=jib?1.114+v*7.296+.262*u*f:1.551+v*7.43+.186*u*f;
    const z=(jib?-.092:.034)+u*f*(jib?.273:.58)+sin(PI*u)*(.049+.296*f)*sin(.791+1.961*v);
    return [x,y,z]
 };
 for(let jib of [false,true]){
    for(let j=0;j<32;j++){
       const a=j/32,b=(j+1)/32;
       for(let i=0;i<10;i++){
          const l=i*.1,r=(i+1)*.1;
          const colour=!jib&&j>=26&&j<29?copper:!jib&&j===24?0x174f60:
                     j%4===0?0xece8d5:jib?0xffe4b7:0xfffced;
          g.polygon([span(a,l,jib),span(a,r,jib),span(b,r,jib),span(b,l,jib)],colour,54)
       }
       if(!jib&&j%7===0)g.pin(span(a,0,jib),span(a,1,jib),.009,0xd0c7ae);
       g.pin(span(a,0,jib),span(b,0,jib),.012,ivory)
    }
 }
 g.polygon([[.583,9.38,0],[.583,9.,0],[-.63,9.198,.125]],0xfa652c,cloth)
}
// A narrow bend of deep water between the two spits. The wake in tide.js
// uses the same tangent as the hull, independent of playback / frame rate.
export function tack(C,t){
 const u=.01735*t-.827;
 const x=C.x+59+119*sin(u),z=C.z-267+65*cos(u);
 const dx=119*cos(u),dz=-65*sin(u),n=hypot(dx,dz);
 return {x,z,dx:dx/n,dz:dz/n,a:atan2(-dz,dx)}
}
export function daysailer(p,C){
 const hullGroup=p.group('Linn · petrel'),g=new Draw('Petrel · hull and sails');
 hull(g);rigging(g);
 p.add(g,{parent:hullGroup,role:'daysailer',cast:false});
 const initial=tack(C,0);
 hullGroup.position.set(initial.x,0,initial.z);
 p.cape.sail=hullGroup;
 p.ticks.push((q,t)=>{
    const {x,z,dx,dz,a}=tack(C,t);
    const bob=.048*sin(1.49*t)+.024*sin(2.96*t);
    hullGroup.position.set(x,bob,z);
    hullGroup.rotation.set(-.079+.036*sin(t*.757)+.008*sin(1.52*t),a,.014*sin(.767*t),'YXZ');
    hullGroup.visible=p.camera.position.distanceToSquared(hullGroup.position)<4140**2;
    p.water.surface.material.uniforms.petrel.value.set(x,z,dx,dz)
 })
}
