// North window signals belong to Line 12. These are workshop samples under
// a separate test supply. No vote, schedule, notebook or permanent storage.
import * as T from 'three';
import {Press,lit,metal,grate,light,ink,slate,iron,silver,tin,brass,copper,ivory,either} from './north-engine.js';
import {action,datum} from './dial-bench-motion.js';
const {sin,cos,floor,min,max,PI,abs,hypot}=Math;
const cool=0x44738a,gilt=0xf1c684,warm=0xffbc71;
const step=3.187;
export const testAxis={x:-207.655,y:39.822,z:-606.373};
const {x:X,y:Y,z:Z}=testAxis;
const edge=(t,a,b)=>{const u=min(1,max(0,(t-a)/(b-a)));return u*u*(3-2*u)};
function cylinderMaterial(){
 return new T.ShaderMaterial({
  side:T.DoubleSide,
  uniforms:{supply:{value:new Float32Array(7).fill(.25)},live:{value:0}},
  vertexShader:`
    attribute vec4 tintSlot;
    varying vec4 body;
    varying vec3 axis;
    void main(){
       body=tintSlot;
       axis=position;
       gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
  fragmentShader:`
    varying vec4 body;
    varying vec3 axis;
    uniform float supply[7],live;
    void main(){
       float x=axis.x-body.x,y=(axis.y-body.y)/body.z;
       float q=supply[int(body.w+.5)];
       float r=clamp(x/.823,-1.,1.);
       float a=asin(r);
       float line=cos(a*25.)*.095+.934;
       float vert=.614+.396*sin(3.14159*clamp(y,0.,1.));
       float n=abs(r);
       float bands=cos(axis.y*11.25)*.047;
       float glaze=.071+.682*pow(n,4.);
       float caustic=pow(.5+.5*cos(a*10.-.2),12.);
       vec3 shade=vec3(.012,.022,.038)+glaze*vec3(.023,.042,.072)+caustic*vec3(.037,.029,.023);
       vec3 wick=mix(vec3(.99,.481,.142),vec3(.236,1.118,1.522),live);
       vec3 lens=mix(wick,vec3(1.33,1.51,1.57),pow(1.-n,2.)*.51*live);
       vec3 col=shade+lens*q*vert*(line+bands+.167*caustic);
       float d=length(cameraPosition-axis);
       gl_FragColor=vec4(mix(col,vec3(.044,.058,.111),1.-exp(-max(.0,d-9.)*.000645)),1.);
    }`
 })
}
// Separate pieces of inlaid porcelain, with a folded return. Right on the
// lake is west in the city. Number one is always on the observer's left.
function number(d,x,y,z,j){
 const bars=['','bc','abged','abgcd','fgbc','afgcd','afgecd','abc'];
 for(const key of bars[j]){
    const i='abcdefg'.indexOf(key);
    if(i%3===0){
       const h=i===0?.693:i===3?-.693:0;
       d.box(x,y+h,z,.709,.127,.173,lit(ivory,1.316),light);
    }else{
       const s=i<3?-1:1,v=i===1||i===5?1:-1;
       d.box(x+.381*s,y+v*.352,z,.128,.653,.173,lit(ivory,1.316),light);
    }
 }
}
function samples(kit,depth,glass){
 const h=new Press(),f=new Press(),lightBank=new Press();
 for(let j=0;j<7;j++){
    const x=X+(3-j)*step,a=abs(j-3);
    const foot=28.264+a*.343,head=55.19-a**1.328*2.32,top=73.4-a**1.624*2.425;
    const post=depth(x)+.164,m=(foot+head)/2,k=head-foot;
    // Backs of the cassettes seat independently in the folded atrium.
    for(const y of [24.411,foot,head,top-1.441]){
       h.box(x,y,(post+Z)/2,1.039,.754,post-Z+.13,slate);
       h.trim([x,y-2.537,post],[x,y,Z+.567],.374,copper)
    }
    h.box(x,(top+20.26)/2,Z+1.267,2.537,top-20.26,1.207,ink,grate);
    for(const s of either){
       const u=x+s*1.245;
       h.box(u,(top+20.276)/2,Z+.527,.292,top-20.276,1.812,slate);
       h.box(u,(top+20.276)/2,Z-.467,.279,top-20.276,.196,brass);
       h.trim([u,top,Z+.735],[x+s*.049,top+1.68,Z+.735],.324,copper);
       h.box(x+.901*s,(head+top-.726)/2,Z+.146,.199,top-head-.864,.326,copper);
       f.box(u,m,Z-.623,.114,k-.337,.131,gilt)
    }
    for(const [r,c] of [[.46,copper],[0,tin],[-.46,copper]])h.cylinder(x+r,(head+top-.291)/2,Z+.367,.173,top-head-.594,c,metal,10);
    h.lamp(x,(head+top-.491)/2,Z+.014,.132,top-head-1.197,.105,warm,.93);
    h.box(x,top-1.628,Z+.141,2.419,.734,1.517,copper);
    h.box(x,top-1.662,Z-.699,1.972,.222,.317,brass);
    h.box(x,25.77,Z+.123,2.638,2.958,1.996,iron,grate);
    h.disk(x,25.77,Z-.92,1.171,.419,brass,metal,16);
    h.disk(x,25.77,Z-1.167,1.011,.239,ink,metal,16);
    number(h,x,25.77,Z-1.32,j+1);
    for(let i=0;i<4;i++)h.box(x,21.173+.719*i,Z+.141,2.123,.434,1.574,i===0?cool:slate);
    for(const s of either){
       const y=s<0?foot:head;
       h.cylinder(x,y,Z,1.108,.759,copper,metal,16);
       h.cylinder(x,y+.348*s,Z,1.18,.193,brass,metal,16);
       h.cylinder(x,y-.491*s,Z,1.028,.277,tin,metal,16);
       h.cylinder(x,y-.729*s,Z,.937,.196,ink,metal,16);
       for(let n=0;n<6;n++){
          const ang=n*PI/5;
          f.cylinder(x+.955*cos(ang),y+.491*s,Z-.955*sin(ang),.077,.15,gilt,metal,6)
       }
    }
    lightBank.cylinder(x,m,Z,.824,k-1.13,[x,foot,k],j,32);
    for(let n=1;n<7;n++)h.cylinder(x,foot+k*n/7,Z,.897,n===3?.151:.073,n===3?brass:copper,metal,18)
 }
 for(const i of [22.378,27.245]){
    h.box(X,i,Z+.147,24.349,.529,2.335,iron);
    h.box(X,i+.177,Z-1.164,24.448,.154,.437,brass)
 }
 kit.add(h,'The seven lights / enamel and ribs',675);
 kit.add(f,'The seven lights / return collars',194);
 kit.add(lightBank,'The seven lights / fluted opals',686,false,{shader:glass})
}

export function focusSample({x,y,z,a,b}){
 // The porcelain numerals stand half a metre proud of the glass tubes.
 // Parallax is appreciable at the west and east edges of the flight area.
 if(z>Z-2.1||cos(a)>-.15||Z-z>97)return -1;
 const yaw=-sin(a),north=-cos(a),pitch=Math.tan(b);
 function pick(plane,number){
    const r=(plane-z)/north,xx=x+yaw*r,yy=y+pitch*r;
    const j=Math.round(3+(X-xx)/step),offset=abs(j-3);
    if(j<0||j>6||abs(xx-X-(3-j)*step)>1.267)return -1;
    if(number)return abs(yy-25.77)<=1.483?j:-1;
    return yy>=27.182&&yy<55.55-offset**1.328*2.32?j:-1
 }
 const j=pick(Z-1.32,true);
 return j>=0?j:pick(Z-.817,false)
}
export function lampCheck(kit,depth){
 const glass=cylinderMaterial();
 samples(kit,depth,glass);
 const indicator=new Press(),base=new Press();
 const x=datum.x-2.763,z=datum.z-.154,y=datum.y;
 // A foot switch clipped to the near edge of the rack has its own opal,
 // distinct from the lens the optician tests on the bench.
 base.box(x,y+.771,z,.283,1.527,.361,slate,grate);
 base.box(x,y+.074,z,.464,.148,.484,copper);
 base.box(x,y+1.168,z,.319,.337,.41,iron);
 base.disk(x,y+1.168,z-.226,.121,.053,brass,metal,18);
 base.disk(x,y+1.168,z-.266,.088,.041,copper,metal,16);
 base.cylinder(x,y+1.523,z,.214,.119,brass,metal,18);
 base.cylinder(x,y+1.934,z,.204,.084,brass,metal,18);
 for(const s of either)base.cylinder(x+s*.169,y+1.726,z,.024,.381,slate,metal,6);
 base.cylinder(x,y+1.73,z,.151,.369,cool,metal,18);
 indicator.cylinder(x,y+1.73,z,.164,.326,lit(0x94effe,1.801),light,18);
 kit.add(base,'Night Glass / test key',101);
 const small=kit.add(indicator,'Night Glass / return signal',Infinity,false,{moving:true});
 const supply=glass.uniforms.supply.value;
 let mode='quiet',fault=-1,answered=false,round=0,struck=0,clock=0,began=-1,reply='',until=0;
 const active=()=>mode==='inspect';
 const near=p=>abs(p.x-datum.x)<3.146&&abs(p.z-datum.z)<3.235;
 function prompt(){
    if(mode==='inspect')return '伊沃尔　·　关掉试灯';
    if(mode==='burn')return answered?'伊沃尔　·　再试一排灯':'伊沃尔　·　听试灯结果';
    return '伊沃尔　·　试一排灯'
 }
 function talk(t){
    if(mode==='inspect'){
       mode='quiet';reply='';
       return '伊沃尔说，先断电。下回经过，再借我一双眼睛。'
    }
    if(mode==='burn'&&!answered){
       answered=true;
       return '「'+(fault+1)+' 号接好了。收工以后，北岸水里就剩七道金色了。」'
    }
    // A new test takes its blank from the sector currently in the press.
    // None of this state belongs to the two story ballots or to the notebook.
    fault=(2+3*round+floor(t/11.6))%7;round++;began=t;
    mode='inspect';answered=false;until=0;reply='';
    return '「哪一盏没亮？借栏边的夜枭，按 8 看灯排。对准了，按空格报号。」'
 }
 function contact(lens,external){
    if(!active())return;
    const j=external?-1:focusSample(lens);
    if(j===fault){
       mode='burn';struck=clock;
       reply='「'+(j+1)+' 号，收到。你看着，我来换保险。」';
       until=clock+3.05;
       return 2
    }
    reply=external?'按 X 切回机载镜头。':j<0?'准星移到灯管或号码上，再按空格。':'「'+(j+1)+' 号有电。再看一眼，找那盏暗的。」';
    until=clock+2.217;
    return 1
 }
 function guidance(lens,external,where){
    if(clock<until&&reply)return reply;
    if(mode==='burn'&&clock<struck+10.136)return '「亮了，没白磨。」　E 回机廊';
    if(!active())return where===8?'四层西侧的修灯台，可以接通这排试灯。':'';
    if(where!==8&&where!==-1)return '伊沃尔在等回话　·　按 8 看试灯';
    if(external)return '按 X 切到机载镜头，瞄准暗灯。';
    const j=focusSample(lens);
    return j<0?'拖动准星找暗灯　·　8 对准灯排':(j+1)+' 号　拖动找暗灯 · 空格报号 · 8 复位'
 }
 function update(t,p,camera,playing){
    if(playing&&!kit.scene.userData.film)clock=t;
    if(mode==='burn'&&clock-struck>46)mode='quiet';
    const glow=mode==='inspect'?edge(clock-began,0,.733):mode==='burn'?1-edge(clock-struck,35,45):0;
    const fix=mode==='burn'?edge(clock-struck,1.66,3.174):0;
    const ambient=.227+.063*action(t).light;
    for(let i=0;i<7;i++){
       const base=ambient*(1-.085*abs(3-i));
       const unit=i===fault?.019+fix*1.097:1.116;
       supply[i]=base+(unit-base)*glow
    }
    glass.uniforms.live.value=glow;
    small.visible=glow>.127&&hypot(p.x-x,p.z-z,p.y-y)<125
 }
 kit.changes.push(update);
 kit.api.lamps={active,contact,guidance,near,prompt,talk,
    read:()=>({mode,answered,round,clock,light:Array.from(supply),small:small.visible})}
}
