// On the terrace the pie and the first evening plate do not share a
// clock. A folded table has neither. Align each cup with the hand rig.
import {Draw,wood,cloth,porcelain,bronze} from './mesh.js';
import {road} from './layout.js';
import {part,paper,brass,ink} from './streetkit.js';
import {ellipsoid} from '../highline/detail.js';
const {PI,sin,cos}=Math;
const claret=0x7a4330,glass=0x296556,silver=0xabb6b1;
const evening=[17.583,22.583];
function covers(b,dinner,i){
 const pt=b.pt;
 const at=(x,y,z,w,h,c)=>ellipsoid(b.detail,...pt(x,y,z),w,h,c,porcelain,8,4);
 b.post(0,0,0,.012,.103,0xc49053,porcelain,18,.118);
 b.post(0,.012,0,.005,.118,0x295653,porcelain,18,.121);
 b.post(0,.017,0,.003,.115,0xefe4cf,porcelain,18,.111);
 if(dinner){
    // Crisped potatoes, a green salad and one half of a blood orange.
    at(-.024,.036,-.019,.051,.017,i?0xb05733:0xd9924d);
    for(let k=0;k<4;k++){
       const x=-.031+.021*k;
       b.line([x-.007,.051,-.048],[x+.007,.051,.007],.0028,claret,wood,4)
    }
    for(let j=-2;j<3;j++){
       const a=j*.41;
       at(.071*sin(a),.035,.073*cos(a),.016,.015,j%2?0xcb883f:0xe4b564);
       at(.078*cos(a),.028,.041*sin(1.53*a),.021,.016,j%2?0x457036:0x739236)
    }
    at(-.072,.033,.013,.026,.012,0xeb982b);
    b.bit(.144,.007,.003,.056,.011,.163,i?0xf0c88e:0x893f27,cloth);
    for(let j=0;j<3;j++)b.bit(.144,.014,.041+j*.008,.053,.002,.003,0xe9c993,cloth);
    b.line([.143,.024,-.072],[.143,.024,.063],.006,silver,bronze,6);
    for(let j=-1;j<2;j++)b.line([.143,.023,.042],[.143+.009*j,.023,.099],.0024,silver,bronze,5);
    const n=b.sub(-.141,0,-.059);
    n.trim(0,.008,-.045,.014,.014,.081,ink,49);
    n.trim(0,.012,.037,.022,.007,.096,silver,bronze)
 }else{
    b.post(-.014,.022,-.008,.032,.061,0xb57436,wood,13,.068);
    b.post(-.014,.054,-.008,.005,.059,0xf2ce77,wood,13);
    for(let k=0;k<5;k++){
       const a=k*2*PI/5;
       at(-.014+.04*cos(a),.067,-.008+.04*sin(a),.018,.011,i?0x782b41:0xcd6b2a)
    }
    b.bit(.147,.007,.014,.058,.011,.167,paper,cloth);
    b.bit(.147,.016,.041,.048,.006,.026,claret,cloth)
 }
}
function votive(b){
 b.post(0,.002,0,.024,.064,glass,porcelain,12,.053);
 b.post(0,.025,0,.055,.049,0xecc582,porcelain,12,.046);
 b.post(0,.079,0,.014,.05,brass,bronze,12,.054);
 b.post(0,.092,0,.018,.008,ink,wood,5);
 for(let i=0;i<5;i++){
    const a=i*PI*.4;
    b.bulb(.019*cos(a),.056,.019*sin(a),.054,.046,.058,evening,0xffb650,b.detail,.842)
 }
 b.bulb(0,.127,0,.018,.049,.018,evening,0xffce65,b.detail,2.427);
 b.light(0,.178,0,5.424,1.115,0xffb975,evening);
 for(let s of [-1,1])b.line([.051*s,.014,0],[.037*s,.169,0],.0047,brass,bronze,5);
 b.post(0,.169,0,.018,.047,glass,bronze,12,.021)
}
export function supper(p){
 const tables=p.terraces.filter(t=>[-61.497,-67.138,-50.628].includes(t.F.z));
 const make=(F,g)=>part({p,F,tag:'Margot supper',Y:road+.794,shell:g,tiny:g,detail:g,glass:g});
 const modes=[false,true].map(dinner=>{
    const g=new Draw(dinner?'Margot · the first candle':'Margot · tarts at noon');
    for(const t of tables){
       for(let i=0;i<t.places.length;i++)covers(make(t.places[i],g).sub(.016,.581,i?.042:-.041),dinner,i);
       if(dinner)votive(make(t.F,g).sub(.251,-.024))
    }
    return p.add(g,{role:'place-setting',cut:33,layer:false})
 });
 p.ticks.push(c=>{
    modes[0].visible=modes[0].visible&&c.m>=671&&c.m<1036;
    modes[1].visible=modes[1].visible&&c.m>=1055&&c.m<1355
 });
 p.margotSettings=modes
}
