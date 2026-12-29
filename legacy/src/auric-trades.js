import {Part,PI,tau,S,lerp,lamp,nudge,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,
  sandstone,stone,cream,enamel,teak,indigo,orange,peach,gold,pearl,sky,mint,ice,rose,lavender,sage,moss,maroon,
  metal,timber,concrete,tile,glazing,light,grate,glass,lampGlass,leaf,cloth} from './auric-kit.js';
const {sin,cos,floor,min}=Math;
function seats(A,x,z,col,qty=1){
 const {d,h}=A;
 for(let j=0;j<qty;j++){
   const u=x+j*.917;
   d.cylinder(u,.043,z,.174,.074,iron,metal,9);
   d.cylinder(u,.317,z,.028,.514,brass,metal,7);
   h.cylinder(u,.579,z,.205,.086,col,cloth,11);
   d.ring(u,.553,z,.197,.017,brass,metal,12,4,'y')
 }
}
function shade(h,x,y,z,r,tint){
 h.box(x,(4.76+y)/2,z,.016,4.76-y,.016,bronze);
 h.turn(x,y,z,[[.023,.21],[r*.519,.16],[r,0],[r,-.049],[.051,-.05]],teak,metal,8,'y');
 h.cylinder(x,y-.05,z,r*.963,.037,lamp(tint,1.67),light,9)
}
function cup(h,x,y,z,col){
 h.cylinder(x,y+.064,z,.062,.127,col,tile,9);
 h.cylinder(x,y+.129,z,.051,.004,ink,concrete,9);
 h.ring(x+.061,y+.062,z,.034,.009,col,tile,7,3)
}
function bottle(k,x,y,z,h,col){
 k.turn(x,y,z,[[.042,0],[.046,.65*h],[.019,.776*h],[.016,h],[0,h]],col,glazing,6,'y');
 k.cylinder(x,y+.347*h,z,.048,.227*h,cream,cloth,6);
 k.cylinder(x,y+.94*h,z,.023,.143*h,bronze,metal,6)
}
function diner(A){
 const {h,d,w,D,spill,resident}=A;
 const u=w*.422,z=-D+.316;
 h.box(0,.472,z,w-.334,.908,.507,teak,timber);
 h.box(0,.958,z,w-.259,.072,.567,stone,tile);
 for(let j=-2;j<=2;j++){
    const x=j*w*.177;
    h.box(x,1.837,z-.117,w*.166,1.421,.133,enamel,grate);
    h.box(x,2.676,z,w*.171,.229,.398,brass,metal);
    h.led(x,2.543,z,w*.169,.038,.211,pearl,1.449);
    for(let i=0;i<3;i++){
       const y=1.138+i*.461;
       h.box(x,y,z+.066,w*.167,.051,.253,teak,timber);
       for(let b=0;b<6;b++){
          if((b+i+j)%5===3)continue;
          const c=[peach,maroon,mint,sage,enamel,brass,pearl][(b+4*i+j+7)%7];
          bottle(d,x+(b-2.5)*w*.024,y+.029,z+.063,.231+.14*(.5+.5*sin(197*b+43*i-11*j)),c)
       }
    }
    if(j%2===0)shade(h,x,2.423,-.63,.248,peach)
 }
 const v=-1.035;
 h.box(0,.523,v,w-.629,1.037,.46,teak,timber);
 h.box(0,1.075,v,w-.487,.071,.648,cream,tile);
 h.led(0,.908,v+.24,w-.644,.079,.025,orange,.83);
 for(let j=0;j<5;j++){
    const x=(j-2)*w*.181;
    seats(A,x,-.41,j%2?enamel:maroon);
    d.box(x,.757,-.734,.051,.064,.063,brass);
    cup(d,x+.149,1.114,v+.096,cream);
    d.box(x-.106,1.122,v+.171,.118,.022,.145,j%2?teak:enamel);
 }
 d.box(0,.337,v+.353,w-.773,.044,.049,brass);
 const x=-w*.281;
 h.box(x,1.318,v-.081,.871,.416,.433,maroon);
 h.led(x,1.463,v+.141,.731,.03,.031,pearl,.869);
 for(let j=-1;j<=1;j++)d.disk(x+.211*j,1.315,v+.146,.057,.036,alloy,metal,8);
 for(let i=-1;i<=1;i++)d.cylinder(x+.167*i,1.613,v-.091,.073,.172,ink,tile,9);
 spill(x,1.76,-.788,orange,1.641,3.841,1.681,2.874);
 resident('Opal · night cook',1,.782,-1.853,-.11);
 resident('Opal · regular',0,-w*.181,-.41,PI,.601);
 resident('Opal · last cup',5,2*w*.181,-.41,PI-.371,.601)
}
function lens(A){
 const {d,h,w,D,spill,resident}=A;
 const z=-D+.37;
 for(const s of S){
   const x=w*.362*s;
   h.box(x,1.364,z,w*.201,2.72,.387,slate,grate);
   for(let j=0;j<4;j++)h.led(x,.519+j*.583,z+.198,w*.181,.046,.017,mint,1.183);
   h.box(s*w*.303,.497,-.876,w*.292,.968,.746,teak,timber);
   h.box(s*w*.303,1.012,-.876,w*.309,.077,.779,cream,tile);
   for(let i=-1;i<=1;i++)d.cylinder(s*w*.303+i*w*.074,1.167,-.858,.131,.273,iron,grate,10);
   spill(x,2.416,-1.173,sky,2.827,3.326,3.616,3.83);
 }
 const x=.38,y=1.833,c=-.961;
 h.disk(x,y,c,1.181,.241,ink,metal,28);
 h.ring(x,y,c+.183,1.133,.076,brass,metal,30,5);
 h.ring(x,y,c+.212,1.029,.022,lamp(mint,1.31),light,30,5);
 h.ring(x,y,c+.226,.632,.056,enamel,metal,24,4);
 for(let j=0;j<8;j++){
    const a=j*PI/4;
    h.radial(x,y,c+.186,a,.397,1.02,.21,.18,alloy,metal,.06);
    d.disk(x+.887*cos(a),y+.887*sin(a),c+.265,.052,.021,brass,metal,7)
 }
 for(let i=0;i<40;i++)d.radial(x,y,c+.298,i*tau/40,.98,i%5?.938:.837,.021,.018,i%5?alloy:gold);
 h.disk(x,y,c+.299,.375,.16,indigo,glazing,21);
 h.ring(x,y,c+.393,.327,.033,lamp(sky,1.615),light,17,5);
 h.box(x,.321,c,1.042,.638,.771,iron,grate);
 resident('Cobalt · optician',6,-w*.276,-1.624,.657)
}
function materials(A){
 const {h,d,D,w,spill,resident}=A;
 const cols=[peach,cream,cream,sky,moss,sage,lavender,maroon,bronze];
 const z=-D+.281;
 for(let side of S){
    const u=w*.353*side;
    h.box(u,1.623,z,w*.231,3.21,.521,teak,timber);
    for(let j=0;j<5;j++){
       const y=.41+j*.557;
       h.box(u,y,z+.218,w*.226,.072,.413,copper);
       h.led(u,y-.055,z+.362,w*.222,.031,.064,pearl,.831);
       for(let k=0;k<6;k++){
          const r=.38+.076*sin(k*216.3+j*5.13);
          const x=u+w*.028*(k-2.5);
          d.cylinder(x,y+.041+.5*r,z+.275,.081,r,cols[(k+5*j)%9],cloth,8);
          d.cylinder(x,y+.074+r,z+.275,.051,.071,cream,timber,8)
       }
    }
 }
 h.box(0,.162,-.873,w*.786,.288,.941,slate,concrete);
 h.led(0,.303,-.411,w*.782,.04,.037,gold,1.136);
 for(let i of [-2,-1,0,1,2]){
    const x=w*i*.135,z=-.87;
    const dye=cols[(i*5+18)%9];
    const height=.9+.5*(cos(i*2.13)+1);
    h.turn(x,.322,z,[[.321,.0],[.239,.331*height],[.117,.647*height],[.239,.813*height],
       [.159,.958*height],[.069,height],[.071,height+.141]],dye,cloth,10,'y');
    d.cylinder(x,.34+height,z,.112,.052,brass,metal,10);
    h.ring(x,.334+height*.664,z,.132,.022,brass,metal,12,4,'y');
    d.sphere(x,.439+height,z,.092,cream,concrete,8)
 }
 spill(0,2.612,-1.662,rose,2.114,w*.41,3.246,3.284);
 resident('Fold · bolts of linen',4,-1.431,-1.903,.682);
}
function hifi(A){
 const {d,h,w,D,resident,spill}=A;
 const u=w*.336,z=-D+.417;
 const c=[peach,lavender,rose,sky,cream];
 for(let s of S){
    const v=u*s;
    h.box(v,1.273,-.848,w*.136,2.526,.761,teak,timber);
    for(const [y,r]of [[.616,.421],[1.528,.328],[2.216,.146]]){
       h.disk(v,y,-.445,r,.065,ink,grate,15);
       h.ring(v,y,-.391,r*.923,.016,lamp(s<0?rose:peach,.778),light,16,4);
       d.disk(v,y,-.372,r*.316,.137,bronze,metal,9)
    }
    for(let i=0;i<6;i++){
      const x=s*(.42+i*w*.052);
      const Y=2.257+.417*sin(i*1.154+s);
      h.disk(x,Y,z,.31,.114,ink,metal,19);
      d.disk(x,Y,z+.068,.112,.027,c[i%5],tile,11);
      h.ring(x,Y,z+.077,.298,.014,c[i%5],light,20,4)
    }
 }
 h.box(0,.524,-.933,w*.461,1.024,.643,enamel,grate);
 h.box(0,1.067,-.933,w*.478,.073,.671,copper);
 for(let i=0;i<3;i++){
    const u=(i-1)*w*.129;
    d.box(u,1.141,-.921,.655,.073,.472,ink);
    d.cylinder(u,1.198,-.94,.211,.038,night,metal,14);
    d.cylinder(u,1.229,-.94,.078,.023,i?peach:rose,cloth,12);
    for(let j=0;j<7;j++){
      const x=u+(j-3)*.079;
      const h0=.177+.374*absSin(j*5.87+5.492*u);
      d.led(x,.359+h0*.5,-.598,.047,h0,.042,c[Math.floor((j+i)%5)],.927)
    }
 }
 spill(0,1.316,-.531,lavender,2.643,4.62,2.291,2.724);
 resident('Overtone · needle test',7,0,-1.733,-.226)
}
const absSin=x=>Math.abs(sin(x));
export const counters=[diner,lens,materials,hifi];
