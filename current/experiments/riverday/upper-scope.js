// One of the old quay's optical instruments, here on the open roof.
// Follow the same angular clock as planet() in sky.js. At the eyepiece
// the live view can be panned instead, with no second city or static sky.
import {Draw,frame,linear,bronze,glow,wood} from './mesh.js';
import {contacts} from './room-details.js';
import {meridian as M} from './layout.js';
import {word} from '../highline/garden/sign.js';
import {windStudy} from './wind/edition.js';

const {PI,sin,cos,hypot,atan2,asin,round}=Math;
const tau=PI*2,deck=M.roof,h=1.644;
const dark=0x243437,bronzeBlack=0x3c3b33,leather=0x552f21,cedar=0x763f25,glass=0x134e62;
const brass=0xce9857,pale=0xf4d29d,deep=0x875a31,oak=0x9a6335,gleam=linear(0xffce7e,.198);
const site={x:M.x+14.96,z:M.z-29.664};
const datum=.486,centre=frame(site.x,site.z,-datum),[px,pz]=centre.at(0,2.83);
export function oros(t){
 const phase=tau*(t-1169)/1983;
 const x=.469+.139*sin(phase),y=.912+(windStudy?.094:.25)*(1-cos(phase));
 const r=.869+.023*sin(.531*phase);
 return {a:-atan2(x,.885),b:asin(r)-atan2(y,hypot(x,.885))}
}
// Match the smaller moving body in the live atmosphere. Coordinates
// are angular and time-dependent. A manual pan always takes precedence.
export function satellite(t){
 const s=sin(.88*tau*(t-1169)/1983),x=.266+.127*s,y=.319+.086*s;
 return {a:-atan2(x,1),b:atan2(y,hypot(1,x)),fov:7.2}
}
function pedestal(g){
 const post=(y,H,r,c,m=bronze,R=r,n=24)=>g.stick(0,y,0,H,r,c,m,n,R);
 post(.004,.034,.342,bronzeBlack,49);
 post(.039,.022,.325,brass);
 post(.062,.044,.265,dark,49,.227);
 post(.105,.026,.221,deep);
 post(.128,.057,.19,brass,bronze,.119);
 post(.181,.781,.11,dark,49,.08);
 for(let j=0;j<16;j++){
    const a=tau*j/16,s=sin(a),c=cos(a);
    g.pin([s*.107,.214,c*.107],[s*.079,.958,c*.079],.008,j%4?bronzeBlack:brass,bronze,6,.007);
    if(j%2===0)g.stick(s*.288,.061,c*.288,.018,.017,deep,bronze,6)
 }
 post(.199,.028,.115,brass);
 post(.93,.081,.091,brass,bronze,.127);
 post(1.011,.054,.133,deep);
 post(1.059,.037,.174,brass);
 post(1.095,.041,.18,dark,49);
 for(let j=0;j<48;j++){
    const a=tau*j/48,x=sin(a)*.179,z=cos(a)*.179;
    g.box(x,1.118,z,j%4?.004:.007,j%4?.015:.027,.005,pale,bronze,a)
 }
 post(1.136,.018,.182,pale);
 post(1.155,.022,.167,bronzeBlack);
 post(1.177,.026,.117,brass)
}
function yoke(g){
 g.pin([-.182,1.212,0],[.182,1.212,0],.047,brass,bronze,16);
 for(let i of [-1,1]){
    g.pin([i*.13,1.203,0],[i*.196,1.29,0],.053,brass,bronze,12,.041);
    g.pin([i*.196,1.287,0],[i*.196,h-.02,0],.041,brass,bronze,14,.032);
    for(const [a,b,r,c] of [[.122,.167,.044,deep],[.163,.216,.092,brass],[.214,.226,.081,dark],[.225,.236,.066,deep],[.234,.245,.052,pale],[.244,.254,.032,bronzeBlack]]){
       g.pin([i*a,h,0],[i*b,h,0],r,c,bronze,24)
    }
    const A=(u,z,t)=>[i*u,h+t,z];
    g.pin(A(.237,0,0),A(.237,.105,-.131),.009,brass,bronze,10);
    g.pin(A(.237,.105,-.131),A(.301,.105,-.131),.017,cedar,wood,10,.024);
    for(let j=0;j<=22;j++){
       const a=-.79+j*.085;
       g.pin(A(.23,.071*sin(a),.071*cos(a)),A(.237,.079*sin(a),.079*cos(a)),.0019,pale,bronze,5)
    }
 }
}
function barrel(g){
 const tube=(a,b,r,c,m=bronze,R=r,n=32)=>g.pin([0,0,a],[0,0,b],r,c,m,n,R);
 tube(-.552,.242,.123,brass,bronze,.096);
 tube(-.216,.127,.122,bronzeBlack,49,.111);
 for(const [z,r] of [[-.546,.131],[-.478,.126],[-.226,.127],[-.173,.126],[-.021,.136],[.097,.121],[.222,.101]]){
    tube(z,z+.029,r,deep);
    tube(z+.002,z+.019,r+.004,pale)
 }
 tube(.245,.272,.096,brass,bronze,.062);
 tube(.271,.406,.062,deep);
 for(let i=0;i<6;i++)tube(.292+.011*i,.297+.011*i,.066,brass);
 tube(.405,.468,.065,bronzeBlack,49,.041);
 tube(.463,.558,.041,brass);
 tube(.559,.594,.053,dark,49,.057);
 tube(.592,.598,.035,glass,26);
 tube(-.582,-.537,.148,brass,bronze,.127);
 tube(-.621,-.58,.151,deep);
 tube(-.638,-.617,.154,pale);
 tube(-.643,-.637,.14,dark);
 tube(-.649,-.643,.127,glass,26);
 tube(-.651,-.649,.113,0x16383e,26);
 // A separate finder, two clamps and the small focusing handle.
 for(const z of [-.404,-.171])g.pin([0,.109,z],[0,.172,z],.012,deep,bronze,8);
 g.pin([0,.178,-.515],[0,.178,-.072],.021,dark,49,14,.014);
 for(const z of [-.524,-.421,-.184,-.08])g.pin([0,.178,z],[0,.178,z+.027],.024,brass,bronze,12);
 g.pin([0,-.092,.183],[0,-.142,.214],.021,brass,bronze,8);
 g.pin([0,-.142,.214],[0,-.143,.32],.018,oak,wood,10,.023);
 g.pin([0,-.143,.309],[0,-.143,.334],.024,brass,bronze,12);
 g.pin([0,-.143,.324],[0,-.143,.391],.018,leather,wood,10,.013)
}

// The needle is independent of the instrument. A guest who turns the
// eyepiece away can always find the moving limb again from the inscription.
function plaque(g){
 for(const [y,r,c,m] of [[.006,.538,deep,bronze],[.011,.521,brass,bronze],[.015,.49,dark,49],[.019,.478,brass,bronze],[.023,.454,bronzeBlack,49]]){
    g.stick(0,y,0,.006,r,c,m,64)
 }
 const on=(r,a,y=.031)=>[sin(a)*r,y,-cos(a)*r];
 for(let j=0;j<72;j++){
    const a=tau*j/72,r=j%9===0?.362:j%3===0?.388:.416;
    g.truss(on(.439,a),on(r,a),j%3?.005:.012,.003,j%9?pale:gleam,j%9?bronze:glow)
 }
 for(let j=0;j<8;j++){
    const [x,,z]=on(.503,tau*(j+.5)/8);
    g.stick(x,.019,z,.004,.012,deep,bronze,7)
 }
 const face={p:(x,y,z)=>[x,z,-y]};
 word(g,face,0,-.226,.034,'OROS',.111,{space:12,depth:0,maxWidth:.518,face:pale,mat:bronze});
 for(let i of [-1,1]){
    g.truss([.119*i,.031,0],[.309*i,.031,0],.007,.004,brass,bronze);
    g.polygon([[.332*i,.032,0],[.276*i,.032,-.033],[.241*i,.032,0],[.276*i,.032,.033]],pale,bronze)
 }
 g.stick(0,.03,0,.023,.062,brass,bronze,20);
 g.stick(0,.053,0,.006,.04,dark,49,16)
}
function pointer(g){
 for(const i of [-1,1]){
    const a=[0,.04,-.366],b=[.064*i,.04,-.131],c=[0,.046,-.091];
    g.polygon(i===1?[a,c,b]:[a,b,c],i===1?pale:brass,bronze);
    g.polygon([b,[.017*i,.042,-.021],[0,.045,-.01],c],i===1?brass:pale,bronze)
 }
 g.stick(0,.059,0,.009,.024,brass,bronze,12)
}

export function starDeck(p){
 const base=p.group('Oros · observing pedestal'),az=p.group('Oros · rotating telescope',base);
 const arm=p.group('Oros · altitude',az);
 const disk=p.group('Oros · compass');
 base.position.set(site.x,deck,site.z);arm.position.y=h;
 disk.position.set(px,deck,pz);disk.rotation.y=-datum;
 const add=(name,shape,parent)=>{
    const g=new Draw(name);shape(g);
    return p.add(g,{parent,role:'star-deck',cast:parent!==disk,cut:76,layer:false})
 };
 add('Oros · pedestal',pedestal,base);
 add('Oros · azimuth',yoke,az);
 add('Oros · telescope',barrel,arm);
 add('Oros · brass plate',plaque,disk);
 const hand=add('Oros · bearing needle',pointer,disk);
 const shade=contacts(p,'summit');
 shade.foot({pt:(u,v,w)=>centre.p(u,deck+v,w)},0,0,.61,.61,.58);
 shade.finish();
 const scope={id:'summit.scope',scope:true,label:'用铜望远镜看奥洛斯',
    x:site.x,z:site.z,y:deck+h,a:0,b:.227,fov:25.5,moon:false,
    get nextBody(){return this.moon?'回到奥洛斯':'看小卫星'},
    sight(){
       this.moon=!this.moon;
       if(this.moon)return satellite(p.clock.t);
       const {a,b}=oros(p.clock.t);
       return {a,b:b-.034,fov:25.5}
    }
 };
 p.upperProps.push({...site,r:.369,level:deck});
 p.sitting.push(scope);
 p.stories.push({local:true,id:'summit.oros',x:px,z:pz,y:deck+1.67,r:1.554,label:'看星台上的奥洛斯铜牌',
    visit(k,say){
       const heading=round(-scope.a*180/PI);
       say('奥洛斯　·　北偏东 '+heading+'°。铜针跟着它走。顺着针尖看，望远镜那头是它的云带。',6770)
    }});
 p.ticks.push(q=>{
    const bearing=oros(q.t);
    hand.rotation.y=datum+bearing.a;
    scope.a=az.rotation.y=bearing.a;
    scope.b=arm.rotation.x=bearing.b-.034;
    // Hide the tube around the eye so panning back cannot reveal its inside.
    disk.visible=p.camera.position.y>deck-.05;
    base.visible=disk.visible&&p.taken!==scope
 })
}
