// The guest rig caches its geometry. Own the colours of a particular
// profile, keep the original bones, eyes, fingers and the teacup.
import {reachArm} from './reach-arm.js';
import {dressGuest,portrait} from './guest-clothes.js';
import {Draw,linear,cloth,bronze} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {makeGuest} from '../../migration/People/CafeGuest.mjs';
const {PI,sin,cos}=Math;

const looks=[
 [0x37251f,1.04,1.0,'bun'],
 [0x633b24,.95,.96,'parting'],
 [0x24252b,1.19,1.06,'cap'],
 [0x977962,1.03,1.04,'glasses'],
 [0x25181a,.94,.95,'waves'],
 [0xaaa697,1.015,.978,'reader'],
 [0x814127,.947,.985,'swept'],
 [0xccc1a5,1.083,1.016,'reader'],
 [0x3f2e1e,.937,.973,'waves'],
 [0x9d9a8b,1.089,1.031,'cap']
];

function spectacles(g,c){
 const u=.0244;
 for(let s of [-1,1]){
    const p=a=>[s*(.0336+u*cos(a)),.113+.018*sin(a),.133-.01*cos(a)];
    for(let j=0;j<16;j++)g.pin(p(PI*j/8),p(PI*(j+1)/8),.0016,c,bronze,4);
    g.pin(p(0),[s*.079,.108,.012],.0022,c,bronze,4);
    g.pin(p(PI),[0,.117,.142],.0019,c,bronze,5)
 }
}
function hairdo(g,key,h){
 const base=linear(h);
 const lock=(x,y,z,r,b,t)=>ellipsoid(g,x,y,z,r,b,linear(base,t),cloth,10,7);
 if(key==='bun'){
    lock(.007,.178,-.094,.067,.068,.897);
    lock(.011,.216,-.108,.053,.062,1.139);
    for(let i=0;i<7;i++)lock(.056*sin(i*2.4),.188+.024*cos(i),-.109+.036*cos(i*2.4),.024,.046,.72+.087*i);
    g.pin([-.074,.208,-.137],[.083,.225,-.135],.004,0xc48952,bronze,6)
 }else if(key==='cap'){
    ellipsoid(g,0,.227,.017,.113,.061,0x887b58,cloth,16,8);
    g.stick(0,.18,.016,.027,.101,0x49382e,cloth,16,.107);
    g.stick(0,.182,.092,.008,.081,0x635d39,cloth,16,.075);
    ellipsoid(g,0,.291,.016,.011,.006,0x604936,cloth)
 }else if(key==='waves'||key==='swept'){
    for(let j=0;j<13;j++){
       const a=-1.932+j*.321;
       const n=key==='waves'?.116:.087;
       lock(.074*sin(a),.119+.028*sin(j*2.15),-.071*cos(a)+.005,.034,n,.935+.188*sin(3.29*j));
       lock(.079*sin(a),.053+.039*cos(j*1.779),-.076*cos(a)+.009,.028,.052,.787+.227*sin(4.42*j))
    }
    for(let i of [-1,1])ellipsoid(g,i*.082,.061,.043,.008,.016,0xc89657,bronze)
 }else if(key==='parting'||key==='reader'){
    for(let j=-4;j<6;j++){
       const a=j*.031;
       lock(.071*sin(4*a),.213+.016*cos(15*a),.073*cos(a*4),.036,.037+.011*sin(14*a),.926+.127*cos(j*2.32))
    }
 }else if(key==='glasses'){
    for(let j=-6;j<=6;j++){
       const a=j*.224;
       lock(.047*sin(a),.012-.017*cos(a),.093*cos(a)+.008,.018,.017+.012*cos(a),.888+.131*sin(j))
    }
 }
 if(key==='reader'||key==='glasses')spectacles(g,key==='reader'?0x59342b:0xbb9957)
}
// The right arm and cup keep the original pickup path. Use the free
// hand to punctuate a sentence. A listener can rest it in their lap.
function conversation(actor,profile,talk){
 const root=actor.root,left=reachArm(root,root,1,'CafeGuest');
 const head=root.getObjectByName('Head'),cup=root.getObjectByName('Nilo_Cup');
 const tick=actor.tick,relax=[1,-1,-.32];
 const speaker=talk==='speaking',reflect=talk==='thinking';
 actor.tick=t=>{
    tick(t);
    const beat=t*(.739+.0167*profile)+profile*1.485;
    const lift=speaker?.24+.76*(.5+.5*sin(beat))**2:reflect?.24+.76*(.5+.5*sin(beat*.61))**2:.017+.039*cos(beat);
    if(cup.position.y<.768){
       head.rotateY(.122*sin(.498*beat));
       head.rotateZ(speaker?.043:-.074+.031*cos(beat));
       head.rotateX(.052*cos(2.51*beat))
    }
    root.updateWorldMatrix(true,true);
    if(speaker){
       left(.286-.139*lift+.033*cos(beat*2),.854+.187*lift,.429-.023*lift,-1.41+.904*lift,relax)
    }else if(reflect){
       left(.182-.099*lift,.877+.285*lift,.381-.144*lift,-1.445+1.159*lift,relax)
    }else{
       left(.157+.027*sin(.613*beat),.655+lift,.253,-1.53,relax)
    }
 };
 return actor
}
export function visitor(p,n,talk=''){
 return T=>{
    const a=makeGuest(T),[h,w,y,key]=looks[n%looks.length];
    const root=a.root,head=root.getObjectByName('Head');
    root.userData.appearance=n%looks.length;
    dressGuest(root.getObjectByName('Nilo_Coat'),root.userData.appearance,linear(h));
    portrait(root.getObjectByName('Nilo_Portrait'),root.userData.appearance);
    root.scale.set(w,1,1);
    head.scale.set(1/y,y,1);
    const d=new Draw('Hair and glasses');
    hairdo(d,key,h);
    p.add(d,{parent:head,layer:false,role:'visitor',cast:false});
    return talk?conversation(a,root.userData.appearance,talk):a
 }
}
