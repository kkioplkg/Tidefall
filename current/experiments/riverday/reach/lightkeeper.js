// The West Light. A navigational lantern deliberately on a human scale.
// Beside the service door a bronze chart shows the sound and the pole star.
import {Draw,frame,wood,slate,bronze,beacon,glow,linear,titan,porcelain,ring,satin,rng} from '../mesh.js';
import {bench} from '../commons.js';
import {bridge,deckHeight} from './path.js';
const {PI,sin,cos,hypot,abs,min,max}=Math,T=PI*2;
const ivory=0xe3dec5,salt=0xcecab7,plinth=0x69625c,iron=0x213336,verdigris=0x49756c,copper=0xb5804e,red=0x994936,dark=0x13262b;
const glowGlass=linear(0xffc278,.83);
export function westLight(p){
 const x=-3992,z=-4352,y=p.groundAt(x,z);
 const wall=new Draw('West Light · limewash and oxide'),
    d=new Draw('West Light · brasswork'),trim=new Draw('West Light · lamp house'),
    stone=new Draw('West Light · charts'),R=rng(57381);
 const radial=(a,h,r)=>[x+r*sin(a),y+h,z+r*cos(a)];
 const lathe=(g,a,b,r,R,c,m=slate,n=48)=>g.stick(x,y+a,z,b-a,r,c,m,n,R);
 const rim=(g,h,r,w,c,m=bronze)=>ring(g,x,z,y+h,r,w,c,m,52,w);
 // A flush apron, laid in sectors. Three low courses of basalt carry a
 // limewashed shaft. The gallery hangs on cast metal knee braces.
 lathe(stone,-.222,.022,5.32,5.24,plinth);
 for(let i=0;i<56;i++){
    const a=T*i/56,b=T*(i+.988)/56;
    for(let j=0;j<4;j++){
       const r=3.09+.528*j;
       stone.polygon([radial(a,.027,r),radial(a,.027,r+.517),radial(b,.027,r+.517),radial(b,.027,r)],linear(j===3?0x93867a:0xaa9b83,.773+.316*R()),slate)
    }
 }
 lathe(wall,-.56,.18,3.363,3.363,0x615853);
 lathe(wall,.178,1.11,3.219,3.094,plinth);
 lathe(wall,1.107,1.278,3.155,3.071,salt);
 lathe(wall,1.265,13.8,3.057,2.09,ivory);
 lathe(wall,13.79,15.89,2.091,1.96,red);
 lathe(wall,15.882,16.023,1.966,2.08,salt);
 lathe(wall,16.02,16.46,2.08,2.674,iron,bronze);
 lathe(wall,16.43,16.72,2.971,2.971,iron,bronze);
 lathe(trim,16.705,16.78,3.019,3.019,copper,bronze);
 lathe(trim,16.761,16.844,2.927,2.855,verdigris,bronze);
 for(let i=0;i<24;i++){
    const a=i*T/24;
    if(!(i%2)){
       wall.truss(radial(a,15.383,1.891),radial(a,16.49,2.846),.158,.143,iron,bronze);
       trim.truss(radial(a,16.071,2.189),radial(a,16.487,2.833),.097,.079,copper,bronze)
    }
    trim.pin(radial(a,16.774,2.848),radial(a,17.871,2.848),.036,iron,bronze,8,.022);
    if(!(i%6))trim.pin(radial(a,17.855,2.848),radial(a,17.961,2.848),.048,copper,bronze)
 }
 for(let j=0;j<4;j++)rim(trim,17.03+j*.267,2.852,j===3?.073:.032,j===3?copper:iron);
 lathe(wall,16.829,17.592,1.711,1.674,iron,bronze,20);
 lathe(trim,17.58,17.721,1.811,1.817,copper,bronze,20);
 // A layered optical assembly with narrow flashing prisms. The unswept
 // part remains amber; the sea light never blacks out altogether.
 lathe(wall,17.703,19.894,.927,.927,glowGlass,glow,24);
 for(let i=0;i<23;i++){
    const h=17.774+.09*i,r=1.087+.132*sin(i*.144);
    lathe(trim,h,h+.079,r-.081,r,linear(0xffdda2,1.31),i%3?beacon:glow,22)
 }
 for(let i=0;i<16;i++){
    const a=i*T/16,b=(i+1)*T/16;
    wall.pin(radial(a,17.692,1.658),radial(a,19.93,1.657),.073,iron,bronze,8,.065);
    trim.pin(radial(a,i%2?19.87:17.736,1.647),radial(b,i%2?17.736:19.87,1.647),.019,iron,bronze,6);
    if(i%4===0)trim.pin(radial(a,17.825,1.676),radial(a,19.829,1.676),.029,copper,bronze,6)
 }
 rim(trim,18.82,1.67,.032,iron);
 lathe(wall,19.87,20.024,1.961,1.962,iron,bronze);
 lathe(trim,20.019,20.105,2.039,2.039,copper,bronze);
 for(let i=0;i<7;i++){
    const h=i/7,k=(i+1)/7;
    const roof=t=>.218+1.805*cos(t*1.46);
    lathe(wall,20.096+h*1.47,20.096+k*1.47,roof(h),roof(k),verdigris,bronze,32);
    for(let n=0;n<12;n++)trim.pin(radial(n*T/12,20.098+h*1.47,roof(h)),radial(n*T/12,20.098+k*1.47,roof(k)),.026,iron,bronze,6)
 }
 lathe(wall,21.563,21.935,.49,.328,copper,bronze);
 lathe(wall,21.92,23.68,.112,.045,iron,bronze,10);
 lathe(trim,23.61,23.816,.107,.062,copper,bronze,10);
 // A swallowtail vane used by the fishing skiffs.
 trim.pin([x-1.14,y+23.039,z],[x+1.163,y+23.039,z],.031,copper,bronze);
 trim.polygon([[x-.47,y+22.703,z],[x-1.14,y+23.039,z],[x-.47,y+23.365,z]],copper,bronze);
 for(let s of [-1,1])trim.polygon([[x+.349,y+23.039,z],[x+1.163,y+23.039,z],[x+1.419,y+23.039+s*.441,z],[x+.892,y+23.039+s*.339,z]],verdigris,bronze);
 for(let i=1;i<6;i++){
    const h=1.284+i*2.082;
    rim(d,h,3.057-(h-1.265)*.0773,.012,0x9e988a,slate);
 }
 for(let i=0;i<9;i++){
    const h=3.794+1.153*i,a=.281+PI*i*.44,f=frame(x,z,a),r=3.057-.0772*(h-1.265);
    const eye=(a,b,R,c,m)=>trim.pin(f.p(0,y+h,r+a),f.p(0,y+h,r+b),R,c,m,20);
    eye(-.197,.038,.427,salt,slate);eye(.036,.067,.341,iron,bronze);
    eye(.061,.088,.294,copper,bronze);eye(.083,.091,.251,0x233942,titan);
    eye(.091,.096,.222,glowGlass,glow);
    for(let j=0;j<8;j++){
       const u=.318*sin(j*PI/4),v=y+h+.318*cos(j*PI/4);
       d.pin(f.p(u,v,r+.067),f.p(u,v,r+.095),.014,iron,bronze,6)
    }
    f.box(trim,0,y+h,r+.103,.029,.452,.017,iron,bronze);
    f.box(trim,0,y+h,r+.103,.452,.029,.017,iron,bronze)
 }
 const f=frame(x,z);
 const slab=(i,h,v,w,t,D,c,m=bronze)=>f.box(stone,i,y+h,v,w,t,D,c,m);
 slab(0,1.406,2.927,1.873,2.8,.691,0xaeaba0,slate);
 slab(0,1.309,3.289,1.545,2.569,.145,iron);
 for(let i=0;i<10;i++)slab((i-4.5)*.134,1.286,3.363,.132,2.357,.085,i%3===0?0x3d675e:0x315450,wood);
 slab(0,.116,3.481,1.934,.191,.744,salt,slate);
 slab(0,2.73,3.262,2.135,.207,1.453,iron);
 slab(0,2.626,3.957,2.147,.066,.097,copper);
 for(let s of [-1,1]){
    slab(s*.86,1.392,3.313,.089,2.446,.202,salt,slate);
    slab(s*.86,.393,3.326,.176,.593,.255,plinth,slate);
    slab(s*.86,2.483,3.324,.176,.265,.243,plinth,slate);
    stone.pin(f.p(.868*s,y+2.227,3.37),f.p(.868*s,y+2.617,3.926),.037,copper,bronze)
 }
 slab(.475,1.164,3.436,.087,.411,.095,copper);
 slab(.475,1.178,3.534,.041,.332,.081,copper);
 for(let h of [1.049,1.331])d.pin(f.p(.475,y+h,3.459),f.p(.475,y+h,3.565),.022,iron,bronze);
 for(let h of [1.483,2.23])slab(0,h,3.417,1.293,.032,.025,copper);
 // Inlaid radial dial. The two close stars on the chart stand for
 // the light here and the one visible from Meridian.
 const disk=(r,c,j,m=bronze)=>d.pin(f.p(0,y+1.832,3.412+j),f.p(0,y+1.832,3.442+j),r,c,m,36);
 disk(.301,copper,0);disk(.269,dark,.031);disk(.184,0xe7c68d,.063);
 disk(.167,0x2f555a,.095);disk(.063,glowGlass,.129,glow);
 const mark=(a,r=1)=>f.p(r*sin(a),y+1.832+r*cos(a),3.58);
 for(let i=0;i<16;i++)d.pin(mark(i*T/16,.211),mark(i*T/16,i%4?.237:.27),i%4?.004:.009,copper,bronze,5);
 for(let i=0;i<4;i++){
    const a=i*T/4;
    d.polygon([mark(a-.764,.056),mark(a+.764,.056),mark(a,i?.157:.234)],0xdcb882,bronze)
 }
 p.add(wall,{role:'west-light',cut:7700});p.add(trim,{role:'lens',cut:1780,layer:false});
 p.add(stone,{role:'threshold',cut:480,layer:false});p.add(d,{role:'brass',cut:97,cast:false,layer:false});
 p.props.push({x,z,r:3.337,label:'西岬航标'},{x,z:z+3.386,w:1.922,d:.574,a:0,label:'航标门槛'});
 p.stories.push({id:'the-light',x,z:z+4.565,y:y+1.67,r:2.184,label:'读门上的铜牌',visit(kept,tell){
    const later=kept.westLight;
    kept.westLight=true;
    tell(later?'“我第一次从环轨回来，先认出的是门前这一小片草地。”　——守灯人的女儿':'“进港时，把这盏灯和金塔的塔尖慢慢对齐。再往前，右手边第一扇亮着的窗就是家。”',8660)
 }});
 const woodwork=new Draw('Seats on the old coast path'),rivets=new Draw('Seat caps');
 for(const [X,Z,a,b,fov,id,label] of [
    [-1641.24,-2639.73,-1.043,-.133,48,'bank-view','坐下看河水分成几股'],
    [-3984,-4356,-1.273,-.095,47,'skerry-view','坐下看小岛和回城的方向']
 ]){
    const F=frame(X,Z,a),base=p.groundAt(X,Z)+.124;
    bench(p,woodwork,rivets,F,base,id,label,a,b,fov);p.cape.benches.push(p.props.pop());
    for(let i of [-.876,.876]){
       const [X,Z]=F.at(i,0),h=p.groundAt(X,Z);
       F.box(woodwork,i,(base+h)*.5-.173,0,.242,.346+base-h,.651,plinth,slate)
    }
 }
 p.add(woodwork,{role:'seat',cut:454,layer:false});p.add(rivets,{role:'seat detail',cut:62,layer:false});
 const last=p.cape.clearance;
 p.cape.clearance=function(X,Z){
    let high=last.call(this,X,Z);
    if(abs(X-x)<54&&abs(Z-z)<54)high=max(high,y+23.94-max(0,hypot(X-x,Z-z)-2.285)*1.244);
    if(X<-905&&X>-1304&&Z<-1957&&Z>-2262){
       const [s,q]=bridge.uv(X,Z);
       const end=max(0,-s,s-bridge.len);
       high=max(high,deckHeight(s)+1.29-hypot(end,max(0,abs(q)-5.659)));
       for(let a of [-1,1]){
          const start=a<0?29.75:72.25,len=170,t=min(1,max(0,(s-start)/len));
          const arc=4*t*(1-t),top=deckHeight(start)*(1-t)+deckHeight(start+len)*t-.24+33.2*arc;
          high=max(high,top-1.223*max(0,hypot(s-start-len*t,q-a*(4.56+4.75*arc))-1.841))
       }
    }
    return high
 }
}
