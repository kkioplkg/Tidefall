// A city with its own time. The clock tower looks over a public garden
// where the brass markers show sunset and the hour on the same dial.
import {Draw,frame,oval,ring,solid,expand,oct,chord,sides,edgeLoop,wood,bronze,slate,glow,grass,plant,porcelain,cloth,street,rng,linear} from './mesh.js';
import {lathe,ellipsoid,arcBoard} from '../highline/detail.js';
import {word} from '../highline/garden/sign.js';
import {road as Y,meridian as M} from './layout.js';
import {places} from './forum.js';
import {dawn,dusk,stamp} from './weather.js';
const {PI,cos,sin,abs,min,max,hypot,ceil,atan2,round}=Math,T=PI*2;
const ochre=0xb07a4d,steel=0x283933,lead=0x494b4b,flax=0xd4c08c,brass=0xcd9a51,linen=0xd8bea1,rose=0x9f6b51,chalk=0xd8c9a7;
const light=linear(0xffbf60,1.531),warm=linear(0xffce83,.77),pea=0x5d823a;
export const dial={x:8.247,z:-614.514,r:22.68};
const {x:X,z:Z}=dial;
const rad=(r,a)=>[X+r*cos(a),Z+r*sin(a)];
const at=(r,a,h)=>[X+r*cos(a),Y+h,Z+r*sin(a)];
function instrument(p,g,d){
 const W=Y+.122,H=W+3.61,l=2.41;
 const R=54;
 // One uninterrupted stone lip surrounds the reflecting pool.
 const P=oval(X,Z,5.487,5.487,R);
 g.stick(X,Y+.041,Z,.243,5.243,lead,slate,R,5.471);
 g.stick(X,Y+.271,Z,.154,5.452,0x564733,49,R);
 ring(g,X,Z,W+.31,5.281,.448,linen,slate,57,.169);
 ring(d,X,Z,W+.347,5.519,.038,brass,bronze,72,.086);
 ring(d,X,Z,W+.146,5.495,.048,warm,glow,67,.072);
 g.cap(expand(P,.936),W+.327,0x326870,34);
 for(let j=0;j<18;j++){
    const a=T*j/18;
    const [x,z]=rad(4.633,a);
    d.stick(x,W+.316,z,.067,.118,light,glow,9,.072);
    if(j%3===0)p.streetLights.push([x,W+.56,z,0xffdf9d,6.871,2.18,0,.057])
 }
 // Markers for the day: two teeth of the brass dial are cast longer.
 for(let i=0;i<96;i++){
    const a=T*i/96,r=i%4===0?1.13:.413;
    const F=frame(X,Z,PI-a);
    F.box(g,0,W-.036,7.476+.5*r,.083,W-Y-.071,r,i%4===0?steel:0x897255,49);
    if(i%8===0)F.box(d,0,W+.004,7.476+.453,.043,.01,.916,warm,glow)
 }
 for(let m of [dawn,dusk]){
    let a=-m*T/1440,F=frame(X,Z,a-PI);
    F.box(g,0,W,7.67,.204,.056,2.977,brass,bronze);
    F.box(d,0,W+.04,7.687,.114,.04,2.559,light,glow)
 }
 // A tilted terrestrial grid, carried by a yoke of patinated brass.
 lathe(g,[X,W+.287,Z],[[1.84,0],[1.92,.17],[1.84,.331],[1.599,.414],[1.498,.618],[.336,1.326],[.156,1.797]],steel,49,24);
 for(let i=0;i<12;i++){
    const a=i*T/12;
    d.pin(at(1.617,a,.791),at(.267,a,1.76),.049,brass,bronze,5)
 }
 const arm=(a,c,v,r,col,k=bronze,n=48)=>{
    const u=cos(v),w=sin(v),q=sin(c),b=cos(c);
    const A=i=>{
       let theta=a+T*i/n,U=r*cos(theta),V=r*sin(theta);
       return [X+U*u+V*w*b,H+q*V,Z-U*w+V*u*b]
    };
    for(let i=0;i<n;i++)g.pin(A(i),A(i+1),k===glow?.021:.063,col,k,6)
 };
 arm(0,.326,.23,2.517,brass);
 arm(0,.326,.23,2.459,warm,glow);
 arm(0,1.62,.43,2.21,0xaa8844);
 arm(0,1.508,2.016,1.982,0x977e4f);
 for(let j=-2;j<=2;j++){
    const r=1.544*cos(j*.521),y=H+1.544*sin(j*.521);
    ring(g,X,Z,y,r,.052,j===0?brass:0x47736e,bronze,38,.056)
 }
 for(let j=0;j<6;j++)arm(0,PI*.5,j*PI/6,1.55,0x366356,49,27);
 // The object at the centre is itself a clock. No separate timer to drift.
 const hand=new Draw('Sundial · orbit');
 hand.pin([0,0,0],[0,0,-2.126],.054,brass,bronze,7);
 ellipsoid(hand,0,0,-2.157,.281,.291,light,glow,16,10);
 ellipsoid(hand,0,0,0,.627,.612,0xe3a049,bronze,27,17);
 ring(hand,0,0,0,.741,.036,warm,glow,36,.038);
 const orb=p.add(hand,{role:'sundial',cut:291,layer:false});orb.position.set(X,H,Z);
 p.ticks.push(q=>orb.rotation.y=-T*q.m/1440);
 p.props.push({x:X,z:Z,r:5.468,label:'星仪池'});
 p.gardens.take(X,Z,6.16);
 p.stories.push({id:'brass',x:X,z:Z,r:7.31,label:'读一读报时池的铭牌',visit:(k,say)=>{
    say('“今天的白昼，从 '+stamp(dawn)+' 到 '+stamp(dusk)+'。”　小球每天绕一圈。两道长铜线分别记着日出和日落。',7200)
 }})
}
function gardens(p,g,d,h){
 const R=rng(11482);
 const offset=-.368,len=T/4;
 for(let j=0;j<4;j++){
    let b=offset+j*len,l=b+.14,u=b+len-.14;
    // Alternating arc lengths and breaks. Across the court you can see the
    // actual hands of the station clock over the beds, even when seated.
    arcBoard(g,X,Z,12.124,20.666,l,u,Y+.073,.162,0x779342,grass,21);
    for(let r of [12.179,20.627]){
       arcBoard(g,X,Z,r-.123,r+.155,l,u,Y+.147,.197,chalk,slate,23);
       for(let k=0;k<19;k++){
          let a=l+(u-l)*k/19,v=l+(u-l)*(k+1)/19;
          g.truss(at(r,a,.361),at(r,v,.361),.076,.058,brass,bronze)
       }
    }
    for(let a of [l,u])g.truss(at(12.411,a,.248),at(20.464,a,.248),.184,.21,linen,slate);
    // Continuous clipping circles approximate the actual planting perimeter.
    for(let r of [12.438,19.962])for(let k=0;k<=ceil((u-l)*r/.811);k++){
       let a=l+(u-l)*k/ceil((u-l)*r/.811);
       let [x,z]=rad(r,a);
       p.props.push({x,z,r:.47,label:'花圃'})
    }
    for(let r=12.967;r<19.89;r+=.881)for(let a of [l,u]){
       const [x,z]=rad(r,a);
       p.props.push({x,z,r:.484,label:'花圃'})
    }
    for(let k=0;k<5;k++){
       const a=l+(u-l)*(k+.5)/5,r=k%2===0?17.716:14.317;
       const [x,z]=rad(r,a);p.elm.add(x,z,.712+.263*R(),k%2===0?0:1,Y+.227,1.174);
       p.gardens.take(x,z,2.14)
    }
    for(let i=0;i<143;i++){
       const r=12.636+R()*7.31,a=l+(u-l)*(.017+.965*R());
       const [x,z]=rad(r,a),y=Y+.275,w=.328+.577*R(),s=R();
       const tint=s<.16?0x879844:s<.51?0x527237:0x31582d;
       ellipsoid(g,x,Y+.367,z,w,.317+.303*R(),tint,plant,7,4);
       for(let k=0;k<3;k++){
          const ax=i*2.4+2.094*k;
          ellipsoid(h,x+w*.669*cos(ax),Y+.487,z+w*.669*sin(ax),w*.573,.23+.088*cos(i*.56+k),tint,plant,6,4)
       }
       for(let j=0;j<3;j++){
          const X=x+w*(R()-.5),Z=z+w*(R()-.5),t=y+.413+R()*.659;
          h.pin([X,y,Z],[X+.119,t,Z-.037],.011,0x687831,plant,4);
          const flower=s>.834?0xd08394:s>.609?0xebcc8d:s>.477?0xdaa766:s>.33?0xb4a3b9:0xde9b98;
          ellipsoid(h,X+.119,t,Z-.037,.078,.051,flower,15,6,3);
          h.pin([X+.043,t-.293,Z-.024],[X+.199,t-.12,Z+.022],.053,0x68843b,plant,5,.005)
       }
    }
    // Wood seats and warm reading lights face the instrument.
    for(let a of [l+.266,u-.266]){
       const [x,z]=rad(11.46,a),v=atan2(X-x,Z-z),F=frame(x,z,v);
       for(let t of [-1,1]){
          F.box(g,.981*t,Y+.283,0,.164,.431,.759,steel,49);
          F.box(d,.981*t,Y+.652,.047,.071,.062,.594,antique,bronze);
          g.pin(F.p(.981*t,Y+.421,-.29),F.p(.981*t,Y+.938,-.456),.058,steel,49,6)
       }
       for(let k=0;k<6;k++)F.box(g,0,Y+.494,-.286+k*.113,2.718,.078,.096,ochre,wood);
       for(let k=0;k<4;k++)F.box(g,0,Y+.63+.091*k,-.346-.027*k,2.723,.074,.079,ochre,wood);
       p.props.push({x,z,w:2.681,d:.763,a:v,label:'花园座椅'});
       if(j===0&&a===l+.266){
          F.box(d,.637,Y+.539,-.127,.443,.013,.131,brass,bronze);
          F.box(d,.637,Y+.548,-.127,.418,.008,.116,steel,49);
          for(let n of [-1,1])d.stick(...F.p(.637+n*.195,Y+.549,-.127),.009,.01,flax,bronze,6);
          const plaque=frame(...F.at(.637,-.083),v);
          // Two faint marks on the same dial, two minutes apart.
          for(let k=0;k<12;k++){
             const t=k*T/12;
             d.stick(...plaque.p(.042*sin(t),Y+.553,.041*cos(t)-.044),.003,.004,brass,bronze,5)
          }
          for(let a of [0,-T/30])d.pin(plaque.p(0,Y+.554,-.044),plaque.p(.036*sin(a),Y+.554,-.044+.036*cos(a)),.002,brass,bronze,4);
          p.stories.push({id:'bridge-time',x:plaque.x,z:plaque.z,local:true,y:Y+1.662,r:1.177,label:'摸摸椅子上的两道铜线',
             visit:(k,say)=>{
                k.slowWatch=!k.slowWatch;
                say(k.slowWatch?'“六点，按桥上的时间。” 两根分针刻在同一个小圆里，差了两格。铜牌边上还有一行更小的字。':
                   '“后来钟修好了。她还是会坐在这里，多等我两分钟。”',6250)
             }})
       }
       p.sitting.push({id:'dials.'+j+'.'+v,label:'坐下看星仪报时',x,z,a:v-PI,y:Y+1.282,b:.044,fov:72})
    }
    for(let a of [b+.086,b+len-.086]){
       const [x,z]=rad(11.893,a);
       g.stick(x,Y+.037,z,3.313,.079,lead,49,7,.057);
       g.stick(x,Y+.046,z,.397,.129,steel,49,8,.122);
       g.stick(x,Y+3.25,z,.513,.223,light,glow,8,.346);
       g.stick(x,Y+3.763,z,.237,.444,steel,49,8,.071);
       p.props.push({x,z,r:.132,label:'园灯'});
       p.streetLights.push([x,Y+3.529,z,0xffcd8a,7.8,3.45,0,.056])
    }
 }
 p.gardens.take(X,Z,8.22);
 for(let a=0;a<19;a++)p.gardens.take(...rad(16.6,T*a/19),6.02)
}
const antique=brass;
export function dials(p){
 const g=new Draw('The Brass Garden'),d=new Draw('Brass · markers'),h=new Draw('Dahlia · August');
 g.stick(X,Y-.073,Z,.147,23.198,0xb09677,street,58);
 for(let r of [10.11,9.932,7.298,7.163,22.74,21.494]){
    ring(g,X,Z,Y+.084,r,.094,0x585246,slate,61,.036)
 }
 instrument(p,g,d);gardens(p,g,d,h);
 const q=places.chimes;
 for(let i=0;i<4;i++){
    const e=frame(q.x,q.z,q.a+PI/2*i);
    e.box(g,0,Y+.034,11.461,23.39,.064,1.613,0xc0ab92,slate);
    for(let k of [-1,1]){
       let [x,z]=e.at(k*9,13.486);
       if(!p.gardens.clear(x,z,1.343))continue;
       const R=oct(x,z,2.659,2.655,.537,q.a);
       solid(g,R,Y+.021,Y+.532,steel,slate,pea);edgeLoop(g,R,Y+.498,.153,.139,brass,bronze);
       p.elm.add(x,z,.943,1,Y+.493,.867);p.gardens.take(x,z,1.659,1.32);
       p.streetLights.push([x-.094,Y+1.194,z+.336,0xffcc82,7.619,1.887,0,.031])
    }
 }
 p.add(g,{role:'calendar',layer:false,cut:939});
 p.add(d,{role:'clock brass',layer:false,cut:171});
 p.add(h,{role:'clock dahlias',cut:87,layer:false,cast:false})
}

