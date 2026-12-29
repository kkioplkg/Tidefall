import * as T from 'three';
import {Mill,teal,dark,iron,glaze,copper,brass,patina,walnut,clay,burgundy,pale,ivory,pearl,ice,cyan,
 flat,metal,wood,ceramic,tile,glass,plant,petal,bark,blade,light,shade,water,porcelain,filament,bright,S,tau,PI,nudge,mix} from './nursery-base.js';
import {frond,clump,pot,tendril,blossom,shadow,green} from './nursery-grove.js';
import {counterY,can} from './nursery-shop.js';
import {pots,counter} from './nursery-life.js';
import {random} from './sky.js';

const {sin,cos,abs}=Math;
const height=[1.937,1.81,2.048],pat=[0x296079,0x9c3c49,0xb66324],beads=[0x93e7ff,0xff9375,0xffdc77];
const Z=.6;
function grow(o,x,id,dice){
 const y=height[id],s=[-.71,.59,-.84][id],h=y-1.32,c=green[[1,0,2][id]];
 const root=[x,1.32,Z];
 const curve=[
   root,[x+.06*s,1.32+h*.29,Z-.033],[x-.044*s,1.32+h*.56,Z-.076],
   [x+.018*s,1.32+h*.817,Z-.034],[x+.072*s,y,Z+.006]
 ];
 o.pipe(curve,.018,c[5],bark,18,7,.009);
 const u=curve[4][0],tilt=[1.382,1.391,1.217][id];
 const tip=blossom(o,curve[4],[.246,.263,.264][id],-.183*s,tilt,id,.026,'macro');
 for(let i=0;i<2;i++){
   const side=i===1?1:-1;
   const b=curve[1+i];
   const end=[x+side*(.238+.046*dice()),y-(i?.133:.238),Z-.024];
   const mid=[end[0]-.096*side,b[1]+.052,Z-.071-.072*dice()];
   o.pipe([b,mid,nudge(end,-.029*side,-.049,-.037),end],.0091,c[0],bark,9,6,.006);
   frond(o,...mid,side===1?.69:2.64,.216,.036,.058,.04,c[3],0,8,.006);
   blossom(o,end,i?.094:.129,.676*side,1.046,id,.218+.299*i,true);
   for(let k=1;k<=3;k++)frond(o,...nudge(end,-.011*side,-.024,-.023),k*2.094,.057,.024,.022,.01,c[1],0,5,.002);
 }
 for(let j=0;j<23;j++){
   const a=j*2.399963+.37*sin(j);
   const f=j/23;
   const r=(.159+dice()*.071)*(.623+f);
   const q=.035+dice()*.054;
   const t=dice()*.469;
   const U=t>.29?curve[1]:root;
   const length=.404-.359*f;
   frond(o,U[0]+.023*cos(a),U[1],Z+.023*sin(a),a,r,length*.84,q,.077,c[j%6],f*.132,9,.0051)
 }
 return tip
}
function basin(o,detail,casts,x,id,dice){
 const y=counterY,c=pat[id];
 // Split stoneware basin, copper drip arm, glazed rim, level rod and
 // a stamped brass label in front. Kept inside the collision plane.
 shadow(casts,x,y+.002,Z,.421,.322);
 o.turn(x,y+.002,Z,[[.162,0],[.216,.009],[.233,.024],[.238,.046],[.216,.048],[.201,.023],[.158,.019]],copper,metal,28,'y');
 pot(o,x,y+.022,Z,.216,.252,c,true);
 detail.ring(x,y+.22,Z,.211,.007,brass,metal,31,5,'y');
 for(let j=0;j<23;j++){
   const a=j*tau/23;
   detail.rail([x+.177*cos(a),y+.079,Z+.177*sin(a)],[x+.202*cos(a),y+.215,Z+.202*sin(a)],.0049,copper,metal,5);
 }
 for(let j=0;j<40;j++){
   const a=j*2.399963,r=.023+.149*dice();
   detail.sphere(x+r*cos(a),y+.259,Z+r*sin(a),.007+dice()*.009,[0x634539,0x3d292a,0xbb986d][j%3],flat,6,.7)
 }
 const d=x+.325;
 o.pipe([[d,y+.023,.35],[d,1.42,.35],[d-.022,1.486,.373],[d-.099,1.478,.409],[d-.119,1.41,.437]],.014,brass,metal,13,7);
 o.cylinder(d-.116,1.405,.437,.023,.049,copper,metal,14);
 detail.sphere(d-.116,1.365,.438,.008,bright(ice,1.56),light,9,1.74);
 for(let j=0;j<5;j++)detail.cylinder(d,y+.038+j*.027,.35,.021,.012,patina,metal,9);
 o.box(x,1.127,.877,.416,.136,.049,walnut,wood);
 o.box(x,1.13,.904,.394,.123,.016,brass,metal);
 o.sign(11+id, x,1.13,.915,.375,.109,1.21);
 detail.cylinder(x,1.342,Z,.017,.014,bright(beads[id],.86),light,12);
 for(let j=0;j<5;j++)detail.disk(x+(j-2)*.041,1.011,.897,.009,.023,brass,metal,8)
}
export function windowsill(stage){
 const dice=random(175478),o=new Mill(),flora=new Mill(),detail=new Mill(),casts=new Mill();
 const stems=[],tips=[];
 for(let i=0;i<3;i++){
   const x=pots[i],life=new T.Vector4(1,x,Z,1),flower=new Mill();
   basin(o,detail,casts,x,i,dice);
   tips.push(grow(flower,x,i,dice));
   const a=stage.add(flower,'winter annual '+i,72,false,4,life);
   a.geometry.boundingSphere.radius+=.39;
   stems.push({a,life})
 }
 o.box(counter,1.088,.361,2.936,.02,.074,brass);
 // Creeping stems left alone during the first visit make the empty pots
 // stand out. The folded lip of the sill catches the hanging runners.
 for(const s of S){
    const u=counter+s*2.223;
    o.box(u,1.184,.549,1.22,.212,.421,teal,ceramic);
    o.box(u,1.282,.548,1.287,.061,.475,copper);
    o.box(u,1.317,.548,1.214,.028,.407,0x351d28,flat);
    for(let j=-2;j<=2;j++){
      const xx=u+j*.228;
      clump(flora,[xx,1.332,.563],.286+.324*dice(),dice,(j+3)%3,11,.85);
      if(j%2===0){
         const v=.35+.39*dice();
         flora.pipe([[xx,1.316,.622],[xx+.048,1.399,.78],[xx,1.312,.979]],.009,green[0][0],bark,6,4);
         tendril(flora,[xx,1.32,.975],v,.061,dice,green[1]);
         blossom(flora,[xx,1.607,.65],.119,j*.28,.711,j===0?1:2,.009)
      }
    }
    const xx=counter+3.861*s;
    pot(o,xx,counterY,.569,.304,.407,patina,true);
    clump(flora,[xx,1.461,.556],1.18,dice,1,19,.582);
    clump(flora,[xx,1.424,.607],.753,dice,2,10,.67);
    can(detail,counter+3.218*s,counterY,.536,1.165,s>0?3:0);
    for(let j=0;j<2;j++)tendril(flora,[xx-s*.244+j*.362*s,4.438,.674],1.229+.59*dice(),.181,dice);
 }
 stage.add(o,'propagation basins',123);
 stage.add(flora,'lichen and fern trays',64);
 stage.add(detail,'irrigation',20);
 stage.add(casts,'plants on the sill',22,true,3);
 return {tips,update(f){
   for(let i=0;i<3;i++){
     const {a,life}=stems[i];
     life.x=f.growth[i];life.w=f.bloom[i];
     a.visible=a.visible&&life.x>.001;
   }
 }}
}
