import {Brass,S,pi,plus,glow,metal,lit,stone,zinc,enamel,paving,grate,ink,gun,slate,steel,gold,
 bronze,oak,brass,prune,ivory,cream,amber,opal,aqua,peacock,lagoon,marine,umber,brick,limestone} from './approach-mill.js';
const {sin,cos}=Math;
const F=1.69;

// The river signal house still has a working cage lift. Rails and guides
// remain fixed. The brass weight descends between the north pair of columns.
function carriage(h){
 const travel=10.186;
 h.base(0,F,-1.843,2.984,13.37,.452,marine,grate);
 for(const s of S){
   h.base(s*1.409,F,0,.112,13.41,.39,bronze,metal);
   h.base(s*.971,F,-1.428,.089,13.447,.076,steel,metal);
   h.nearer(()=>{
     h.base(s*1.352,F,.119,.05,13.4,.081,brass,metal);
     for(let j=0;j<2;j++)h.base(s*(.241+.141*j),F,-1.323,.036,13.418,.041,tinCable,metal)
   });
 }
 h.nearer(()=>{
   h.moving(9,-travel,0,()=>{
     h.box(0,F+travel+1.11,-1.312,1.687,1.991,.273,slate,metal);
     for(let i=0;i<4;i++)h.box(0,F+travel+.419+i*.411,-1.126,1.747,.127,.092,gold,metal)
   });
   h.moving(9,travel,0,()=>{
     const y=F+.199;
     h.box(0,y+.002,0,2.587,.269,2.124,gun,metal);
     h.box(0,y+2.377,0,2.579,.179,2.11,bronze,metal);
     h.box(0,y+1.152,-.987,2.415,2.287,.083,prune,metal);
     h.box(0,y+.543,1.039,2.36,1,.078,lagoon,enamel);
     for(const s of S){
       h.box(s*1.203,y+.513,0,.114,.96,2.024,peacock,enamel);
       for(const t of S)h.box(s*1.177,y+1.276,t*.978,.158,2.209,.134,bronze,metal);
       h.box(s*1.268,y+1.171,0,.083,1.978,.134,gold,metal);
       h.led(s*1.263,y+.721,0,.05,.079,1.918,opal);
     }
     h.led(0,y+.751,1.094,2.313,.082,.042,opal);
     h.led(0,y+2.231,.619,1.917,.077,.457,cream,1.051);
     h.box(0,y+1.574,-.881,1.596,.968,.115,oak,enamel);
     h.fine(()=>{
       for(const s of S)h.box(.456*s,y+1.552,-.799,.683,.741,.05,gold,metal);
       h.box(0,y+1.121,1.043,2.35,.077,.122,brass,metal)
     })
   })
 });
}
const tinCable=0x8f8381;
function shaft(h){
 h.cylinder(0,F+.079,0,3.662,.151,prune,paving,8);
 h.cylinder(0,F+.184,0,3.346,.107,umber,paving,8);
 for(const s of S)for(const t of S){
   const x=s*1.709,z=t*1.648;
   h.base(x,F,z,.599,13.218,.581,brick,stone);
   h.base(x,F,z,.773,3.554,.739,limestone,stone);
   h.base(x,F,z,.943,.474,.919,prune,stone);
   h.base(x,5.004,z,.956,.349,.85,gold,metal);
   h.base(x,14.116,z,.824,.893,.792,bronze,metal);
   h.nearer(()=>{
     h.base(x+s*.337,5.391,z,.134,8.692,.327,bronze,metal);
     h.base(x,5.391,z+t*.314,.187,8.694,.107,gold,metal);
     h.led(x,3.831,z+t*.391,.076,1.851,.057,amber,.891);
     for(let j=0;j<5;j++)h.box(x,5.67+j*2.058,z,.721,.145,.696,prune,metal)
   })
 }
 for(const s of S){
   const x=s*1.928;
   h.pane([x,5.298,-1.644],[x,14.682,-1.644],[x,14.682,1.644],[x,5.298,1.644],lagoon);
   h.pane([-1.64,5.298,x],[-1.64,14.722,x],[1.64,14.722,x],[1.64,5.298,x],lagoon);
   for(let j=0;j<4;j++){
     const y=5.263+j*2.312;
     h.beam([x,y,j%2?-1.543:1.543],[x,y+2.346,j%2?1.543:-1.543],.177,.191,gun,metal);
     h.nearer(()=>{
       h.box(x,y,0,.194,.13,3.052,bronze,metal);
       h.box(0,y,x,3.459,.134,.15,bronze,metal);
       h.led(x*.679,y+.146,x+s*.118,.142,.041,.088,amber,.826)
     })
   }
   h.base(x,1.894,0,.163,3.193,3.31,prune,stone);
   h.nearer(()=>{
     h.box(x+s*.099,3.636,0,.153,2.044,2.084,bronze,metal);
     h.box(x+s*.193,3.636,0,.043,1.773,1.802,ink,grate);
     for(let j=0;j<5;j++)h.box(x+s*.241,3.022+j*.31,0,.079,.092,1.798,steel,metal)
   });
   h.box(0,5.023,x,3.411,.482,.472,gun,metal);
   h.box(0,2.223,x,2.814,.644,.15,marine,enamel);
   h.box(0,3.652,x,.121,2.417,.154,bronze,metal);
   for(const t of S){
     h.box(t*1.109,3.673,x,.118,2.548,.158,bronze,metal);
     h.box(t*.627,2.561,x,.99,.067,.139,brass,metal)
   }
   h.pane([-1.115,2.611,x],[-1.115,4.743,x],[1.115,4.743,x],[1.115,2.611,x],peacock);
   h.led(0,4.789,x+s*.476,2.31,.052,.05,opal,.878);
   h.box(0,4.909,x+s*.272,3.11,.186,.722,bronze,metal)
 }
 carriage(h)
}

// The lantern shutter turns behind fixed panes. A thin warm back reflector
// travels with it rather than flashing all the windows of the district.
function lantern(h){
 const radial=(j,y,r)=>[r*cos(j*pi/4),y,r*sin(j*pi/4)];
 const collar=(y,r,d,c,k=metal,n=8)=>h.cylinder(0,y,0,r,d,c,k,n);
 collar(14.823,2.739,.336,prune);
 h.turn(0,0,0,[[2.527,14.929],[3.283,15.547]],lagoon,zinc,8,'y');
 collar(15.614,3.358,.167,gold);
 collar(15.781,3.399,.249,gun);
 collar(15.937,3.264,.092,limestone);
 collar(16.148,1.886,.354,bronze);
 collar(16.306,1.982,.13,brass);
 collar(19.715,1.892,.269,bronze);
 collar(19.927,2.325,.245,gun);
 collar(20.109,2.331,.139,gold);
 collar(20.234,2.323,.148,marine);
 // Keep the shoulder below the original 20.81 m eaves on the east route.
 h.turn(0,0,0,[[2.323,20.293],[1.566,20.789],[1.546,21.764],[.273,23.614]],
           peacock,zinc,8,'y');
 collar(20.817,1.606,.116,bronze);
 collar(21.726,1.619,.113,gold);
 collar(23.632,.302,.156,brass);
 collar(24.623,.057,1.994,brass,metal,6);
 for(let i=0;i<8;i++){
   h.beam(radial(i,16.359,1.717),radial(i,19.662,1.717),.127,.156,gun,metal);
   h.pane(radial(i,16.373,1.705),radial(i+1,16.373,1.705),
          radial(i+1,19.671,1.705),radial(i,19.671,1.705),aqua);
   h.beam(radial(i,17.002,3.139),radial(i+1,17.002,3.139),.073,.089,gold,metal);
   h.beam(radial(i,15.904,3.139),radial(i,17.014,3.139),.104,.116,bronze,metal);
   h.beam(radial(i,21.771,1.548),radial(i,23.608,.251),.072,.087,bronze,metal);
   h.nearer(()=>{
     h.beam(radial(i,20.294,2.313),radial(i,20.802,1.544),.067,.081,gold,metal);
     h.beam(radial(i,14.424,1.859),radial(i,15.554,3.229),.127,.16,bronze,metal);
     h.beam(radial(i,16.413,3.139),radial(i+1,16.413,3.139),.068,.073,steel,metal);
     h.strip(radial(i,15.639,3.372),radial(i+1,15.639,3.372),.037,opal,.924);
     h.strip(radial(i,20.036,2.347),radial(i+1,20.036,2.347),.043,amber,1.086);
   })
 }
 collar(17.916,.365,3.201,bronze);
 collar(17.93,.542,2.31,glow(cream,1.462),lit,12);
 h.moving(10,0,0,()=>{
   for(let j=0;j<4;j++){
     const a=radial(j,16.551,-1.123),b=radial(j+1,16.551,-1.123);
     h.q(a,b,plus(b,0,2.744,0),plus(a,0,2.744,0),bronze,metal)
   }
   h.nearer(()=>{
     h.disk(0,18.016,.704,.986,.418,gun,metal,12);
     h.disk(0,18.016,.942,.804,.15,gold,metal,12);
     h.disk(0,18.016,1.051,.713,.081,glow(ivory,1.311),lit,12);
     for(const s of S)h.box(s*.648,18.016,.016,.09,2.387,.125,brass,metal)
   })
 });
 h.nearer(()=>{
    for(let j=0;j<5;j++)collar(17.068+j*.423,.631,.099,brass);
    collar(16.872,1.734,.133,gold);collar(19.082,1.734,.108,gold)
 })
}
export function beacon(batch){
 const h=new Brass();
 shaft(h);lantern(h);
 batch.add('Signal house · brass lift and turning optic',-58,-368,h,187,61)
}
