import {random} from './sky.js';
import {Part,footprint,tau,PI,S,lamp,lerp,nudge,iron,ink,night,slate,alloy,silver,bronze,copper,brass,stone,teak,cream,enamel,maroon,indigo,
 orange,gold,peach,pearl,sky,mint,rose,metal,timber,concrete,cloth,tile,glazing,light,grate,glass,lampGlass,leaf} from './auric-kit.js';
import {slab as Y} from './auric-plan.js';
const {sin,cos,floor,abs}=Math;
const circle=(x,z,r,n=12)=>Array.from({length:n},(_,i)=>[x+r*cos(i*tau/n),z+r*sin(i*tau/n)]);
export const islands=[
  [-188.32,-486.62,.693,647,2],
  [-162.437,-513.012,.625,843,1],
  [-127.47,-499.765,.61,217,2],
  [-121.093,-456.572,.496,193,1]
];
export function bed(q,x,y,z,w,d,N,seed,flower=true){
  const die=random(seed);
  const palette=[0x24886b,0x398067,0x52734a,0x529344,0x75ad64,0x2d7957];
  for(let i=0;i<N;i++){
    const a=i*2.39996,L=.27+.22*die(),r=Math.sqrt(die())*.472;
    const p=[x+r*w*cos(a),y,z+r*d*sin(a)];
    for(let j=0;j<7;j++){
       const b=j*2.39996+a,l=L*(.22+.77*die());
       const X=cos(b),Z=sin(b),c=palette[Math.floor(6*die())];
       const tip=nudge(p,X*l,L*(1.171+.427*die())-.822*l,Z*l);
       const m=nudge(lerp(p,tip,.521),0,L*.42,0);
       q.q(p,nudge(m,-Z*.059,-.064,X*.059),tip,nudge(m,Z*.071,-.063,-X*.071),c,leaf)
    }
    if(flower&&i%3===0){
       const Q=nudge(p,.134*cos(a),L+.149,.144*sin(a));
       q.rail(p,Q,.009,0x296e5d,leaf,3);
       for(let j=0;j<5;j++){
           const tip=j*1.257;
           const P=nudge(Q,sin(tip)*.079,.029,cos(tip)*.079);
           q.tri(Q,nudge(P,-.04*cos(tip),.013,.039*sin(tip)),nudge(P,.04*cos(tip),.013,-.039*sin(tip)),[0xbd6259,0xff9069,0xffb05d][seed%3],lampGlass)
       }
    }
  }
}
function island(work,h,d,plant,x,z,u,seed,i){
 const {plan,bulb,api}=work;
 const R=u*2.169+1.152,r=R-.652;
 const ring=(r,w,y,d,c,k=metal)=>h.turn(x,Y,z,
   [[r-w/2,y],[r-w/2,y+d],[r+w/2,y+d],[r+w/2,y]],c,k,28,'y');
 const P=lamp(i===1?mint:peach,1.148);
 ring(r,.371,.181,.649,slate,concrete);
 ring(r,.428,.817,.076,bronze);
 ring(r+.211,.046,.643,.084,P,light);
 h.cylinder(x,Y+.429,z,r-.072,.721,0x403337,concrete,28);
 h.cylinder(x,Y+.144,z,R,.308,iron,concrete,32);
 ring(R-.068,.086,.098,.088,brass);
 for(let j=0;j<32;j++){
    const a=j*tau/32,b=(j+1)*tau/32;
    const t=(a,l)=>[x+l*cos(a),z+l*sin(a)];
    for(let k=0;k<3;k++){
       const radius=r+.343+.123*k;
       d.strip(t(a+.002,radius),t(b-.002,radius),Y+.437,.103,.112,k===1?0x965435:teak,timber)
    }
    if(j%2===0)h.strip(t(a,R-.264),t(a,r+.149),Y+.336,.139,.191,bronze);
    if(j%4===0){
        const [X,Z]=t(a,r+.051);
        h.led(X,Y+.864,Z,.101,.092,.109,pearl,1.702);
        bulb(X,Y+1.096,Z,i===1?sky:peach,.412,1.743,1.514,2.73)
    }
 }
 bed(d,x,Y+.78,z,r*1.86,r*1.86,48,seed);
 plant(x,Y+.765,z,u,seed,i);
 const o=circle(x,z,R,24);
 plan.add(o,.357);
 api.beds.push([x,z,R,i])
}
function standard(h,q,x,z,angle,c,k){
 h.place(x,Y,z,angle,d=>{
    d.cylinder(0,.181,0,.254,.372,iron,metal,8);
    d.cylinder(0,.647,0,.178,.844,slate,metal,8);
    d.cylinder(0,1.071,0,.193,.104,brass,metal,8);
    d.cylinder(0,1.196,0,.137,.137,lamp(c,1.265),light,8);
    d.cylinder(0,2.647,0,.094,3.071,bronze,metal,8);
    for(let s of S){
       d.trim([0,2.006,.091*s],[0,3.917,.088*s],.032,brass);
       d.trim([0,3.48,0],[s*.668,4.326,0],.078,copper);
       d.trim([0,4.185,0],[s*.858,4.386,0],.128,bronze);
       d.trim([.182*s,4.14,0],[.852*s,4.288,0],.058,lamp(c,1.925),light);
       const u=s*.409;
       d.box(u,3.998,0,.028,.472,.031,iron);
       d.turn(u,3.52,0,[[.067,-.464],[.123,-.327],[.149,.257],[.119,.374]],lamp(c,1.562),lampGlass,7,'y');
       d.cylinder(u,3.884,0,.148,.062,brass,metal,8);
       d.cylinder(u,3.077,0,.077,.064,bronze,metal,8)
    }
    if(k>=0){
       d.box(0,2.359,-.022,1.722,.671,.116,ink);
       d.labelRect(k,0,2.359,.049,1.668,.619,1.238);
       d.labelRect(k,0,2.359,-.089,1.668,.619,1.238,PI)
    }
 })
}
function showTable(work,h,d,x,z,a,seed){
 const {bulb,plan}=work;
 h.cylinder(x,Y+.109,z,.337,.139,ink,metal,10);
 h.cylinder(x,Y+.544,z,.087,.967,bronze,metal,8);
 h.cylinder(x,Y+1.001,z,.639,.094,brass,metal,16);
 h.cylinder(x,Y+1.041,z,.602,.041,teak,timber,16);
 plan.add(circle(x,z,.66));
 for(let j=0;j<3;j++){
   const u=a+j*2.094,r=.363;
   const X=x+r*cos(u),Z=z+r*sin(u);
   d.cylinder(X,Y+1.079,Z,.132,.027,cream,metal,9);
   if((seed+j)%3){
     d.turn(X,Y+1.091,Z,[[.063,0],[.076,.13],[.057,.13],[.056,.117]],(seed+j)%2?cream:enamel,tile,10,'y');
     d.cylinder(X,Y+1.206,Z,.056,.025,0x35221d,timber,10)
   }else{
     d.sphere(X,Y+1.101,Z,.11,0xb26529,timber,6,.491,.84)
   }
 }
 d.cylinder(x,Y+1.221,z,.077,.29,lamp(pearl,1.762),lampGlass,8);
 d.cylinder(x,Y+1.374,z,.083,.049,bronze,metal,8);
 bulb(x,Y+1.417,z,peach,.909,1.951)
}
export function streetworks(work,plant){
 const {plan,add,bulb,api}=work;
 const h=new Part(),q=new Part();
 api.beds=[];
 for(const args of islands)island(work,h,q,plant,...args);
 for(const [x,z,a,c,k=-1]of [
    [-189.754,-453.672,0,14],[-188.074,-480.983,0,peach],
    [-175.13,-490.883,-.371,peach,36],[-161.49,-489.47,0,pearl],
    [-155.043,-496.842,0,peach,22],[-156.017,-503.234,0,peach],
    [-132.297,-496.613,.113,sky,37],[-132.621,-511.283,0,sky],
    [-117.137,-491.265,0,mint],[-110.59,-466.931,0,sky],
    [-126.183,-462.783,.246,mint,6],[-137.371,-464.63,0,mint],
    [-147.948,-485.54,-.463,peach,2],[-138.935,-475.653,0,sky],
    [-146.746,-466.746,.031,peach]
 ]){
    standard(h,q,x,z,a,c===14?peach:c,c===14?14:k);
    plan.add(circle(x,z,.27,8),.34);
    bulb(x,Y+3.267,z,c===14?peach:c,1.386,3.126,4.621,3.541);
    bulb(x,Y+.601,z,c===14?peach:c,.315,1.351);
 }
 for(const [j,p]of [[-182.897,-460.911],[-184.145,-473.636],[-170.438,-459.871],[-184.36,-478.123]].entries()){
    showTable(work,h,q,...p,j*.88,j)
 }
 add(h,'North · islands and light trees',146);
 add(q,'North · garden beds',74)
}
