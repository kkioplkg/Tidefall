import * as T from 'three';
import {foundry} from './foundry.js';
import {promenadePrint} from './promenade-print.js';
import {promenadeFinish} from './promenade-finish.js';
import {porcelain} from './promenade-cup.js';

const {sin,cos,PI}=Math;
const coal=0x14151d,wire=0x27212e,iron=0x413744,steel=0x9394a0,silver=0xd9dbd6,
  teal=0x175052,deep=0x10373e,rust=0xc06243,cream=0xfce4b4,wood=0xa65f36,
  brass=0xd1914a,walnut=0x643727,gold=0xffbb68,white=0xffeed3,slate=0x373553,pink=0xff9a92,
  bloom=0x864665,mint=0x93dfc5,denim=0x2f5562;
const front=PI,side=-PI/2,flat=[PI/2,0,0],opposed=[0,0,PI/2];
export const nightDrinks=['Amber Latte','Night Mocha','Mint Cocoa'];

// The cashier and printers face the water (-Z). These coordinates are also
// the source of truth for the photo tray and for screening player approaches.
export const markets={
  coffee:{x:11.74,z:9.72,service:[11.74,.186,11.82,PI]},
  paper:{x:-12.67,z:9.78,service:[-12.67,.026,11.83,PI]},
  tray:{x:-12.30,y:1.114,z:10.864,width:1.02,height:.6375,pitch:-.90,yaw:PI},
  seats:[[8.72,10.98,0],[8.72,12.42,PI],[13.47,8.48,PI/2],[14.91,8.48,-PI/2]],chair:.646
};

export function promenade(scene,block,noise){
 const workshop=foundry(scene,noise,{name:'Afterglow · Nacre & Paper Moon'});
 const {box,rod,item,beam,cable,root,cluster,shader}=workshop;
 const paper=promenadePrint(root),lighting=promenadeFinish(workshop,scene);
 const {panel}=paper,{shade,spill,shine,steam,festoon,awning,planter,flowers}=lighting;
 // Four small, local pools on the counters and bistro tables. The matching
 // footprint goes into the common street irradiance map for wet paving,
 // the passers-by and shop windows.
 shader.fragmentShader=shader.fragmentShader.replace('c*=.32+.68',`
   c+=rectangular(vec3(11.97,2.226,10.99)-p,n,V,vec3(1.9,.86,.37),roughness);
   c+=rectangular(vec3(-12.42,2.06,10.84)-p,n,V,vec3(1.4,.88,.54),roughness);
   c+=rectangular(vec3(8.83,1.21,11.72)-p,n,V,vec3(.51,.23,.08),roughness);
   c+=rectangular(vec3(14.19,1.21,8.62)-p,n,V,vec3(.51,.23,.08),roughness);
   c*=.32+.68`);
 function frame(x,y,z,w,h,tone,trim=brass,margin=.042){
   box(x,y,z,w,h,.068,tone,0,2);
   for(const a of [-1,1]){
     box(x+a*(w-margin)/2,y,z-.038,margin,h,.019,trim,0,2);
     box(x,y+a*(h-margin)/2,z-.038,w,margin,.019,trim,0,2);
   }
 }
 function post(x,z,y,h,tone=iron){
   rod(x,h/2+y,z,.031,h,tone,0,2);
   for(const dy of [.062,h-.08])rod(x,y+dy,z,.045,.061,brass,0,4);
   rod(x,y+.018,z,.071,.036,tone,0,2);
 }
 function lightbulb(x,y,z,r=.056,tone=gold,lit=3.4){
   rod(x,y+.037+r,z,.031,.065,brass,0,2);
   item('dome',x,y,z,r*2,r*2.4,r*2,tone,lit);
   shine(x,y,z,r*5.5,tone,.35);
 }
 function wheel(x,z,r=.29){
   const y=r+.006;
   rod(x,y,z,r,.117,coal,0,3,flat);
   for(const s of [-1,1]){
     rod(x,y,z+s*.067,r*.76,.021,steel,0,2,flat);
     rod(x,y,z+s*.083,r*.635,.018,iron,0,2,flat);
     rod(x,y,z+s*.10,r*.29,.037,brass,0,2,flat,'hex');
     rod(x,y,z+s*.13,r*.17,.029,teal,0,2,flat);
     if(s<0)for(let j=0;j<9;j++){
       const a=2*PI*j/9;
       beam([x+r*.25*cos(a),y+r*.25*sin(a),z-.103],[x+r*.65*cos(a),y+r*.65*sin(a),z-.098],.012,brass,0,2);
     }
   }
   shade(x,z,r*1.5,.29,.93);
 }
 function tumbler(x,y,z,col=cream,r=.048,h=.115,top=0x5d281c){
   // The rolled paper lip is wider than the foot.
   rod(x,y+h/2,z,r,h,col,0,3,[PI,0,0],'vent');
   rod(x,y+h,z,r*1.04,.008,cream,0,2);
   rod(x,y+h+.005,z,r*.92,.004,top);
   rod(x,y+h*.54,z,r*.99,h*.21,teal,0,3);
 }
 function lamp(x,y,z,k=1){
   rod(x,y+.01*k,z,.077*k,.022*k,brass,0,4);
   rod(x,y+.083*k,z,.017*k,.151*k,iron,0,2);
   rod(x,y+.186*k,z,.054*k,.116*k,cream,2.2);
   rod(x,y+.25*k,z,.11*k,.101*k,rust,0,2,null,'vent');
   rod(x,y+.199*k,z,.112*k,.011*k,brass,0,2);
   rod(x,y+.298*k,z,.042*k,.018*k,brass,0,2);
   shine(x,y+.167*k,z,.32*k,gold,.45);
 }
 function cart(){
   const x=12.24,z=11.83;
   cluster('nacre',65);
   block(10.07,14.43,10.54,12.94);
   block(14.31,14.99,11.63,12.08);
   shade(x,z,3.55,1.75,.87);spill(11.91,10.43,4.7,'#ff9056',.66);
   spill(10.55,11.9,3.3,'#69c7ac',.28);
   // A small converted double-axle trailer with folded aluminium skins,
   // timber louvers, brass bump strips and a low walk-in service deck.
   box(x,.119,z,4.08,.082,2.05,iron,0,2);
   box(x,.155,z,3.99,.031,1.96,walnut,0,1);
   for(const q of [10.61,13.87]){
     rod(q,.28,z,.064,2.03,iron,0,2,flat);
     for(const p of [10.875,12.78])wheel(q,p,.287);
     for(const s of [-1,1]){
       const zz=z+s*.963;
       box(q,.659,zz,.716,.161,.263,teal,0,2);
       box(q,.59,zz,.759,.039,.28,brass,0,4);
       for(const k of [-1,1])box(q+k*.364,.493,zz,.038,.236,.257,teal,0,2,[0,0,k*.35]);
     }
   }
   for(const s of [-1,1]){
     const a=x+s*1.984;
     box(a,.624,z,.156,.884,1.91,deep,0,2);
     box(a+s*.08,.619,z,.028,.676,1.78,teal,0,2);
     for(let i=0;i<12;i++)box(a+s*.098,.64,11.075+i*.134,.025,.587,.018,brass,0,2);
     box(a,1.014,z,.258,.086,2.03,wood,0,1);
     for(const b of [11.05,12.71]){
       post(a,b,.25,2.32,teal);
       rod(a,1.119,b,.058,.144,brass,0,4);
     }
   }
   for(const q of [10.97,12.71]){
     box(x,.638,q,4.06,.864,.236,teal,0,2);
     box(x,.331,q,4.05,.088,.304,deep,0,2);
     for(const h of [.327,.828,.981])box(x,h,q,4.089,.028,.321,brass,0,4);
   }
   for(let j=0;j<31;j++)box(x+(j-15)*.124,.587,10.839,.065,.459,.047,j%3?teal:deep,0,2);
   box(x,.942,10.773,4.236,.085,.487,walnut,0,1);
   box(x,1.021,10.867,4.27,.094,.696,wood,0,1);
   box(x,1.03,10.51,4.233,.029,.024,brass,0,2);
   box(x,.944,10.564,4.193,.013,.022,gold,1.16);
   frame(12.23,.613,10.786,1.85,.421,deep,brass,.024);
   panel('sign',12.23,.613,10.743,1.788,.357,front,0,0,1.09);
   box(x,1.021,12.621,4.14,.098,.533,wood,0,1);
   box(x,1.673,12.821,4.068,1.239,.117,deep,0,2);
   for(let j=0;j<29;j++)box(10.35+j*.134,1.672,12.756,.115,1.212,.019,j%2?walnut:wood,0,1);
   box(x,1.685,12.814,4.11,1.392,.069,teal,0,2);
   for(let j=0;j<3;j++)box(x,1.225+j*.441,12.868,4.164,.022,.034,brass,0,4);
   panel('nacre',x,1.753,12.894,2.68,.674,0,0,0,.79);
   for(let i=0;i<2;i++){
     const ax=14.312+i*.326;
     beam([ax,.234,11.59],[14.886,.255,11.895],.024,iron,0,2);
     beam([ax,.234,12.16],[14.886,.255,11.895],.024,iron,0,2);
   }
   rod(14.873,.15,11.88,.032,.274,iron,0,2);
   rod(14.873,.028,11.88,.125,.048,iron,0,2);
   box(14.773,.283,11.88,.367,.086,.097,steel,0,2);
   for(const y of [1.32,1.73,2.099]){
     box(13.224,y,12.582,1.837,.052,.303,wood,0,1);
     box(13.224,y-.028,12.475,1.79,.013,.029,cream,1.16);
     for(let k=0;k<7;k++){
       const xx=12.459+k*.252;
       if(y>2&&k%3===0)continue;
       if(k%3===0){
         box(xx,y+.146,12.56,.149,.227,.142,k===0?teal:walnut,0,3);
         panel('box',xx,y+.158,12.486,.14,.076,front,0,0,.61);
       }else{
         const a=[rust,cream,teal,denim][(k+Math.round(y*10))%4];
         rod(xx,y+.136,12.556,.084,.212,a,0,2);
         rod(xx,y+.237,12.556,.088,.031,brass,0,4);
         rod(xx,y+.114,12.556,.087,.056,cream,0,3);
       }
     }
   }
   // Espresso group, double portafilters, cup rail, grinder and dosing tray.
   const mx=10.846;
   box(mx,1.11,10.865,.736,.083,.5,iron,0,2);
   box(mx,1.132,10.728,.69,.032,.213,silver,0,2);
   for(let i=0;i<15;i++)box(mx+(i-7)*.042,1.154,10.721,.013,.009,.181,coal);
   box(mx,1.301,11.016,.699,.4,.172,steel,0,2);
   for(const s of [-1,1])box(mx+s*.333,1.321,10.934,.049,.433,.297,teal,0,2);
   box(mx,1.493,10.883,.735,.18,.484,deep,0,2);
   box(mx,1.579,10.883,.755,.022,.492,brass,0,4);
   box(mx,1.398,10.705,.68,.017,.107,cream,1.32);
   for(const s of [-1,1]){
     const xx=mx+s*.149;
     rod(xx,1.357,10.747,.069,.087,silver,0,2);
     rod(xx,1.329,10.747,.078,.021,coal,0,2);
     rod(xx,1.295,10.747,.018,.058,brass,0,2);
     beam([xx,1.328,10.741],[xx+s*.097,1.31,10.588],.017,coal,0,2);
     tumbler(xx,1.163,10.743,cream,.045,.083);
     rod(xx,1.493,10.627,.038,.047,steel,0,2,flat);
     rod(xx,1.493,10.602,.028,.007,cream,.94,0,flat);
     beam([xx,1.493,10.595],[xx+.014,1.509,10.595],.004,coal);
     steam(xx,1.257,10.707,.095);
   }
   for(let j=0;j<4;j++)tumbler(mx-.216+j*.145,1.596,10.863,cream,.052,.099,cream);
   panel('dial',mx,1.493,10.636,.183,.111,front,0,0,1.25);
   cable([[10.534,1.42,10.772],[10.494,1.338,10.619],[10.527,1.286,10.648],[10.543,1.214,10.678]],.01,silver,0,2,8);
   const grinder=11.325;
   rod(grinder,1.27,11.00,.095,.386,rust,0,2);
   rod(grinder,1.461,11.00,.107,.059,steel,0,2);
   rod(grinder,1.58,11.00,.123,.198,walnut,0,1,[PI,0,0],'vent');
   rod(grinder,1.689,11.00,.126,.031,coal);
   box(grinder,1.341,10.899,.078,.091,.084,iron,0,2);
   // The counter is clear directly in front of the barista's hands.
   rod(11.71,1.08,10.69,.105,.021,deep,0,2);
   rod(11.71,1.093,10.69,.087,.007,brass,0,4);
   steam(11.71,1.26,10.69,.128);
   lamp(12.17,1.068,10.898,.9);
   for(let i=0;i<3;i++){
     const xx=12.486+i*.159;
     rod(xx,1.174,11.041,.066,.205,i===0?rust:i===1?bloom:mint,0,2);
     rod(xx,1.296,11.041,.03,.055,brass,0,2);
     rod(xx,1.364,11.041,.011,.086,iron,0,2);
     box(xx-.023,1.413,11.041,.072,.016,.02,coal);
     rod(xx,1.163,11.041,.069,.065,cream,0,3);
   }
   tumbler(13.932,1.068,10.995,cream,.063,.157);
   rod(13.932,1.296,10.995,.057,.157,cream,0,3);
   for(let i=1;i<=6;i++)rod(13.932,1.227+i*.025,10.995,.065,.01,cream,0,2);
   rod(13.932,1.384,10.995,.059,.006,walnut,0,3);
   planter(14.113,1.068,10.706,.135,.081,14,teal);
   const frameX=13.427;
   frame(frameX,1.667,11.163,.872,1.081,walnut,brass,.03);
   panel('menu',frameX,1.667,11.117,.8,1.009,front,0,0,1.037);
   for(const s of [-1,1])beam([frameX+s*.317,2.16,11.16],[frameX+s*.317,2.433,11.16],.011,brass,0,2);
   frame(10.781,1.881,12.685,.59,.557,walnut,brass,.028);
   panel('window',10.781,1.881,12.642,.528,.502,front,0,0,1.16);
   // Retractable pearl-and-ochre valance, brass gantry and street blade.
   awning(12.241,11.827,4.658,3.333,2.752,.318,19,0xc1633a,0xf5ce8a,.571);
   frame(12.241,2.889,10.394,2.811,.764,teal,brass,.029);
   panel('nacre',12.241,2.889,10.354,2.74,.692,front,0,0,1.67);
   for(const s of [-1,1]){
     post(12.24+s*1.13,10.417,2.404,.641,brass);
     beam([12.24+s*1.13,3.058,10.419],[12.24+s*1.13,2.731,11.598],.019,brass,0,2);
   }
   beam([10.26,2.391,11.308],[9.759,2.391,11.308],.026,brass,0,4);
   rod(9.957,2.406,11.31,.412,.069,deep,0,2,opposed);
   panel('seal',9.916,2.406,11.31,.799,.799,side,0,0,1.48);
   for(let x of [10.952,12.1,13.667]){
     beam([x,2.55,10.507],[x,2.378,10.507],.014,iron);
     rod(x,2.378,10.507,.12,.078,teal,0,2,null,'vent');
     lightbulb(x,2.308,10.507,.054,white);
   }
   festoon([9.977,2.337,9.964],[14.524,2.337,9.964],.087,14);
   festoon([10.062,2.522,10.301],[8.096,2.938,9.537],.241,6,cream);
   festoon([8.096,2.938,9.537],[8.127,2.871,12.953],.256,8);
   festoon([8.127,2.871,12.953],[10.27,2.497,12.704],.193,6,cream);
   for(const [a,b,h] of [[8.096,9.537,2.995],[8.127,12.953,2.94]]){
     post(a,b,.06,h,brass);planter(a,0,b,.356,.233,22,teal);block(a-.207,a+.207,b-.207,b+.207);
   }
 }

 function tables(){
   cluster('cafe',33);
   function roundtable(x,z,az){
     rod(x,.013,z,.147,.024,iron,0,2);
     rod(x,.051,z,.098,.067,brass,0,4,null,'vent');
     rod(x,.509,z,.053,.868,teal,0,2);
     rod(x,.802,z,.081,.046,brass,0,4);
     rod(x,.899,z,.262,.068,iron,0,2);
     rod(x,.949,z,.433,.066,walnut,0,1,null,'vent');
     rod(x,.974,z,.441,.016,brass,0,4);
     rod(x,.991,z,.429,.024,wood,0,1);
     for(let j=0;j<8;j++){
       const a=j*PI/4;
       beam([x,.674,z],[x+.274*cos(a),.913,z+.274*sin(a)],.012,brass,0,2);
     }
     const [u,v]=[cos(az),sin(az)];
     lamp(x+.174*u,1.003,z+.174*v,.86);
     for(const s of [-1,1]){
       const a=x+s*.245*v-.061*u,b=z+s*.245*u-.061*v;
       rod(a,1.013,b,.083,.017,cream,0,2,null,'vent');
       tumbler(a,1.022,b,s<0?rust:cream,.052,.112);
       if(s<0)steam(a,1.142,b,.078);
       const h=x+s*.722*v,k=z+s*.722*u;
       rod(h,.03,k,.203,.059,iron,0,2);
       rod(h,.313,k,.044,.554,teal,0,2);
       rod(h,.527,k,.057,.093,brass,0,4);
       rod(h,.588,k,.172,.061,iron,0,2);
       rod(h,.622,k,.192,.048,s<0?rust:teal,0,3,null,'vent');
       rod(h,.598,k,.198,.014,brass,0,2);
       item('hoop',h,.229,k,.316,.316,.316,brass,0,4,flat);
       beam([h-.139,.23,k],[h+.139,.23,k],.013,brass,0,4);
       shade(h,k,.414,.414,.82);
       block(h-.184,h+.184,k-.184,k+.184);
     }
     panel('print2',x-.151,1.005,z+.056,.192,.141,front,-PI/2,-.31,.68);
     shade(x,z,.74,.74,.65);spill(x,z,2.3,'#ffb566',.32);
     block(x-.407,x+.407,z-.407,z+.407);
   }
   roundtable(8.72,11.7,0);
   roundtable(14.19,8.48,PI/2);
 }
 function moon(){
   const x=-12.857,z=11.813;
   cluster('paper',61);
   block(-14.743,-11.025,10.522,12.799);
   shade(x,z,3.25,1.728,.79);spill(-12.759,10.613,4.18,'#fda477',.52);
   spill(-14.869,10.943,2.43,'#9aceef',.37);
   for(const s of [-1,1]){
     const a=x+s*1.742;
     for(const q of [10.936,12.63]){
       post(a,q,0,2.513,slate);
       rod(a,.129,q,.119,.252,slate,0,2);
     }
     beam([a,2.391,10.938],[a,2.391,12.662],.022,brass,0,2);
     beam([a,.21,10.974],[a,.21,12.643],.027,slate,0,2);
   }
   // Flat-file drawer fronts, numbered pull cups, corner brackets.
   box(x,.498,10.94,3.52,.781,.694,walnut,0,1);
   box(x,.885,10.94,3.69,.038,.824,wood,0,1);
   box(-13.843,.921,10.94,1.703,.037,.824,wood,0,1);
   box(-11.388,.921,10.94,.75,.037,.824,wood,0,1);
   box(x,.87,10.518,3.702,.027,.023,brass,0,4);
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){
     const a=x+(i-1.5)*.862,y=.248+j*.158;
     box(a,y,10.583,.831,.139,.031,j%2?deep:slate,0,2);
     box(a,y,10.562,.227,.068,.018,brass,0,4);
     box(a,y+.004,10.548,.139,.046,.011,cream);
     beam([a-.071,y-.023,10.529],[a+.071,y-.023,10.529],.011,brass,0,4);
   }
   box(x,.553,12.652,3.58,.943,.257,slate,0,2);
   box(x,1.036,12.588,3.596,.089,.372,wood,0,1);
   box(x,1.703,12.698,3.504,1.278,.061,slate,0,2);
   for(let i=0;i<19;i++)box(x+(i-9)*.177,1.707,12.659,.009,1.255,.021,brass,0,4);
   for(let i=0;i<7;i++)box(x,1.093+i*.19,12.65,3.52,.013,.031,walnut,0,1);
   for(let i=0;i<6;i++)for(let j=0;j<3;j++){
     const a=x+(i-2.5)*.54,y=1.292+j*.375;
     panel('print'+((i+j*2)%8),a,y,12.613,.425,.31,front,0,.045*sin(i*7+j*2),.78);
     box(a,y+.152,12.594,.024,.053,.018,brass,0,2,[0,0,.07*cos(i+j)]);
   }
   panel('moon',x,1.898,12.736,2.78,.582,0,0,0,.83);
   box(x,1.228,12.742,3.466,.06,.041,brass,0,4);
   for(let k=0;k<6;k++)panel('print'+(7-k),x+(k-2.5)*.503,1.452,12.745,.419,.31,0,0,.018*sin(k),.67);
   for(const s of [-1,1]){
     const edge=x+1.738*s;
     beam([edge,1.011,10.984],[edge,1.011,12.571],.034,brass,0,4);
     for(let j=0;j<2;j++){
       const y=1.43+j*.54;
       beam([edge,y,10.984],[edge,y,12.567],.009,wire);
       for(let k=0;k<4;k++){
         const a=11.129+k*.399;
         panel('print'+(j*4+k),edge+.012*s,y-.104,a,.306,.221,s*PI/2,0,.059*cos(k*5),.79);
         box(edge+.016*s,y,a,.025,.051,.018,wood,0,1,[.06*k,0,.02]);
       }
     }
   }
   // The sampled photo plane is supplied by the journal. An ivory border
   // and bevelled tilt stand remain visible around both portrait and 16:10 art.
   const tray=markets.tray,dy=sin(.90),dz=-cos(.90);
   const board=(drop,w,h,d,tone)=>box(tray.x,tray.y-drop*dy,tray.z-drop*dz,w,h,d,tone,0,1,[.9,0,0]);
   board(.046,1.164,.754,.051,walnut);
   board(.015,1.10,.704,.019,cream);
   for(const s of [-1,1]){
     beam([tray.x+s*.443,.943,11.163],[tray.x+s*.443,1.254,11.134],.021,brass,0,2);
   }
   box(tray.x,.895,10.527,1.198,.035,.062,brass,0,4);
   panel('ticket',tray.x,.756,10.501,.762,.199,front,0,0,.91);
   frame(-11.409,1.203,10.841,.391,.332,slate,brass,.014);
   panel('buy',-11.409,1.203,10.799,.353,.293,front,0,0,1.12);
   box(-11.409,1.018,10.884,.082,.173,.082,brass,0,4);
   lamp(-11.445,.94,11.174,.81);
   // Paper rolls, print slot and a stack of proof sheets.
   box(-13.339,1.037,10.912,.662,.194,.524,slate,0,2);
   box(-13.339,1.123,10.912,.677,.068,.54,denim,0,2);
   box(-13.339,1.057,10.641,.448,.039,.022,coal);
   box(-13.339,1.045,10.573,.39,.009,.167,cream);
   box(-13.613,1.059,10.641,.043,.019,.022,mint,1.57);
   rod(-13.339,1.199,11.063,.074,.48,cream,0,3,opposed);
   rod(-13.339,1.199,11.063,.025,.563,brass,0,2,opposed);
   for(let i=0;i<6;i++){
     box(-13.343,1.159+.005*i,10.796,.356,.005,.223,cream,0,3,[0,.025*sin(i),0]);
   }
   panel('print4',-13.343,1.19,10.796,.345,.208,front,-PI/2,.026,.73);
   flowers(-14.014,.94,10.892,.308,.162,1);
   flowers(-14.313,.94,11.049,.327,.154,2,0x8e8caa);
   // Galvanised florist's buckets stand in a shallow cedar crate.
   for(let i=0;i<2;i++){
     const a=-15.58+i*.538;
     box(a,.106,10.621,.524,.196,.941,walnut,0,1);
     for(let j=0;j<2;j++){
       const q=10.394+j*.441,h=.262+j*.192;
       rod(a,h*.5+.192,q,.207,h,i?teal:denim,0,2,[PI,0,0],'vent');
       rod(a,h+.184,q,.218,.042,brass,0,4);
       rod(a,h+.208,q,.204,.011,coal,0,3);
       flowers(a,h+.121,q,.391,.182,i+j*2,j?0xae9794:0xe2b980);
       shade(a,q,.441,.427,.64);
     }
   }
   block(-15.857,-14.747,10.116,11.174);
   // An upright postcard spinner on the opposite corner.
   const cx=-10.571,cz=10.677;
   rod(cx,.042,cz,.268,.082,slate,0,2);
   rod(cx,.94,cz,.025,1.83,brass,0,4);
   for(let j=0;j<4;j++){
     const a=j*PI/2,dx=sin(a),dz=cos(a);
     for(let k=0;k<5;k++){
       const y=.509+k*.249,x0=cx+.182*dx,z0=cz+.182*dz;
       box(x0,y,z0,.287,.202,.025,slate,0,2,[0,a,0]);
       panel('print'+((k+3*j)%8),x0+.017*dx,y,z0+.017*dz,.263,.185,a,0,0,.946);
       box(x0+.026*dx,y-.07,z0+.026*dz,.297,.011,.011,brass,0,4,[0,a,0]);
     }
     beam([cx+.159*dx,.316,cz+.159*dz],[cx+.159*dx,1.66,cz+.159*dz],.013,brass,0,2);
   }
   rod(cx,1.676,cz,.242,.045,brass,0,2);
   lightbulb(cx,1.786,cz,.067,cream);
   block(cx-.201,cx+.201,cz-.201,cz+.201);shade(cx,cz,.53,.53,.86);
   awning(x,11.789,4.137,3.122,2.693,.373,17,0x66568a,0xe3b495,.548);
   frame(x,2.753,10.798,2.777,.617,slate,brass,.024);
   panel('moon',x,2.753,10.756,2.71,.558,front,0,0,1.44);
   for(const s of [-1,1]){
     beam([x+s*.994,2.358,10.793],[x+s*.994,2.658,10.793],.018,brass,0,2);
     beam([x+s*.994,2.817,10.798],[x+s*.994,2.691,11.772],.016,brass,0,2);
   }
   festoon([-14.859,2.274,10.156],[-10.867,2.274,10.156],.135,12,cream);
   festoon([-14.522,2.276,10.998],[-14.522,2.286,12.548],.104,6,pink);
   for(const p of [-11.723,-13.01,-14.165]){
     beam([p,2.554,10.483],[p,2.28,10.483],.009,wire);
     rod(p,2.284,10.483,.118,.068,slate,0,2,null,'vent');
     lightbulb(p,2.197,10.483,.058,cream);
   }
   planter(-10.45,0,11.744,.381,.249,19,slate);
   block(-10.702,-10.195,11.483,12.008);
 }
 cart();tables();moon();
 const detail=workshop.flush();
 paper.finish();
 const effects=lighting.finish();
 // The selected drink remains an actual tapered ceramic cup, visible in
 // reflections. Changing its glaze leaves the static furniture batches alone.
 const cup=porcelain(root);
 const tick=(time,camera)=>{
   const p=camera.position;
   root.visible=Math.hypot(Math.abs(p.x)-12,p.y-1.3,p.z-11)<60;
   if(!root.visible)return;
   detail(time,camera);effects(time,camera);
   const near=Math.hypot(p.x-11.71,p.y-1.21,p.z-10.69)<28;
   cup.mesh.visible=near;
 };
 tick.serve=index=>{
   const id=Math.max(0,Math.min(2,Number.isFinite(index)?Math.floor(index):0));
   cup.pour(id);tick.drink=id;
   return nightDrinks[id];
 };
 tick.serve(0);
 return tick;
}
