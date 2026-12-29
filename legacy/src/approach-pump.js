import {Brass,S,tau,pi,glow,metal,lit,stone,zinc,enamel,paving,grate,ink,gun,slate,steel,gold,
 bronze,brass,chalk,prune,cream,amber,opal,peacock,lagoon,marine,umber,brick,limestone} from './approach-mill.js';
const {cos,sin}=Math;
const F=-1.541;

// The old station is part of the instanced Railyards. Keep that footprint,
// its roof exit and original strip lights, then build around the actual shell.
function facades(h){
 h.base(0,-1.726,.442,19.018,.185,13.874,slate,paving);
 h.box(0,3.643,0,16.674,.171,11.321,gun,metal);
 for(let s of S){
   const z=5.461*s,x=8.117*s;
   h.box(0,F+.242,z,16.298,.478,.437,prune,stone);
   h.box(0,2.967,z,16.688,.497,.447,brick,stone);
   h.box(0,3.239,z,16.913,.14,.527,gold,metal);
   h.box(0,3.427,z,16.761,.231,.466,slate,metal);
   h.box(x,F+.242,0,.412,.481,10.966,prune,stone);
   h.box(x,2.965,0,.501,.521,10.996,brick,stone);
   h.box(x,3.241,0,.537,.139,11.124,gold,metal);
   h.box(x,3.428,0,.418,.237,11.122,slate,metal);
   for(let j=0;j<=5;j++){
      const X=-6.808+3.404*j;
      h.base(X,F,z,.453,4.398,.627,brick,stone);
      h.base(X,F,z,.589,.981,.739,limestone,stone);
      h.base(X,2.282,z,.664,.406,.747,bronze,metal);
      h.nearer(()=>{
        h.box(X,1.221,z+s*.359,.102,1.911,.101,gold,metal);
        h.box(X,2.176,z+s*.388,.148,.093,.611,bronze,metal);
        h.led(X,2.117,z+s*.463,.069,.052,.297,cream,.96)
      })
   }
   for(let j=0;j<4;j++){
      const X=-5.106+3.404*j;
      h.box(X,.139,z,2.941,2.534,.313,slate,grate);
      h.box(X,2.448,z,2.956,.531,.342,umber,stone);
      h.box(X,1.374,z,2.97,.181,.342,bronze,metal);
      if(s<0||j===0){
         h.box(X,1.816,z,2.569,.812,.237,marine,enamel);
         h.nearer(()=>h.led(X,1.863,z+s*.142,2.193,.297,.052,j===3?opal:amber,.537))
      }
      h.nearer(()=>{
        for(let u of [-.812,0,.812]){
          h.box(X+u,.236,z+s*.2,.091,2.313,.119,bronze,metal);
          h.box(X+u,1.786,z+s*.2,.073,.821,.097,gun,metal)
        }
        if(j===1&&s>0)return;
        for(let i=-1;i<=1;i++)h.box(X,.128+i*.776,z+s*.211,2.742,.062,.176,gold,metal)
      })
   }
   for(let j=0;j<4;j++){
      const Z=-4.874+j*3.249;
      h.base(x,F,Z,.529,4.204,.466,brick,stone);
      h.base(x,F,Z,.613,.937,.653,limestone,stone);
      h.base(x,2.184,Z,.679,.524,.596,bronze,metal)
   }
   for(let j=-1;j<=1;j++){
      const Z=j*3.249;
      h.box(x,1.921,Z,.308,1.398,2.891,slate,grate);
      h.box(x,-.409,Z,.333,1.508,2.906,umber,stone);
      h.nearer(()=>{
         for(let i=-1;i<=1;i++){
           h.box(x+s*.209,1.92+i*.384,Z,.167,.089,2.511,steel,metal);
           h.box(x+s*.169,.703,Z+i*.693,.189,.914,.093,bronze,metal)
         }
      })
   }
 }
 h.box(-1.667,-.034,5.718,2.373,3.041,.173,bronze,metal);
 for(let s of S){
    const u=-1.667+.526*s;
    h.box(u,-.014,5.854,.961,2.789,.114,marine,enamel);
    h.box(u,.746,5.932,.819,.941,.051,glow(amber,.363),lit);
    h.nearer(()=>{
      h.box(u,.741,5.977,.049,.938,.072,bronze,metal);
      h.box(u,.747,5.979,.877,.058,.071,bronze,metal);
      h.box(u-.38*s,-.167,6.01,.036,.489,.068,brass,metal)
    })
 }
 h.box(-1.667,1.45,6.213,3.074,.216,1.288,gun,metal);
 h.led(-1.667,1.33,6.211,2.894,.04,.433,cream,.922)
}

function wheel(h,x,z,s){
 const y=.682;
 h.disk(x,y,z,1.848,.304,bronze,metal,20);
 h.disk(x,y,z+s*.177,1.707,.18,gun,grate,20);
 h.disk(x,y,z+s*.3,1.392,.169,ink,metal,20);
 h.disk(x,y,z+s*.512,.478,.343,gold,metal,12);
 h.disk(x,y,z+s*.713,.278,.147,lagoon,enamel,12);
 h.nearer(()=>{
    h.ring(x,y,z+s*.379,1.434,.079,gold,metal,24,5);
    h.ring(x,y,z+s*.418,1.538,.021,glow(amber,.948),lit,24,4);
    h.moving(12,x,y,()=>{
      for(let i=0;i<12;i++){
         const a=i*pi/6;
         h.radial(x,y,z+s*.412,a,.213,1.363,.112,.128,bronze,metal,.303);
         h.radial(x,y,z+s*.516,a,.466,1.066,.033,.037,gold,metal,.106)
      }
    });
    for(let i=0;i<16;i++){
      const a=i*pi/8;
      h.disk(x+1.62*cos(a),y+1.62*sin(a),z+s*.34,.051,.072,steel,metal,6)
    }
 })
}
function cooling(h){
 const x=2;
 h.base(x,3.648,0,7.596,1.798,7.134,slate,grate);
 h.box(x,5.478,0,7.844,.184,7.414,bronze,metal);
 h.box(x,5.607,0,7.679,.087,7.354,gun,metal);
 for(let s of S){
   const z=3.613*s;
   h.box(x,4.116,z,7.648,.081,.171,bronze,metal);
   h.box(x,4.981,z,7.664,.077,.168,bronze,metal);
   h.led(x,5.322,z,6.536,.062,.151,opal,.766);
   for(let j=-2;j<=2;j++)h.box(x+j*1.827,4.524,z,.134,1.666,.211,gold,metal);
   const Z=s*1.753;
   h.cylinder(x,5.836,Z,1.559,.429,marine,metal,16);
   h.cylinder(x,6.049,Z,1.621,.184,bronze,metal,16);
   h.cylinder(x,6.158,Z,1.459,.053,ink,metal,16);
   h.cylinder(x,6.227,Z,.378,.246,gold,metal,8);
   h.nearer(()=>{
      h.ring(x,6.271,Z,1.474,.057,steel,metal,16,5,'y');
      h.moving(13,x,Z,()=>{
         for(let i=0;i<8;i++){
            const a=i*pi*.25;
            const p=(d,r)=>[x+r*cos(a+d),6.241,Z+r*sin(a+d)];
            h.q(p(0,.264),p(.266,1.393),p(.637,1.327),p(.322,.277),steel,metal)
         }
      });
      for(let i=0;i<3;i++){
         const a=i*pi/3,c=1.424*cos(a),d=1.424*sin(a);
         h.beam([x+c,6.434,Z+d],[x-c,6.434,Z-d],.082,.076,gun,metal)
      }
      h.cylinder(x,6.366,Z,.214,.224,bronze,metal,9)
   })
 }
 // A filled expansion tank on the west half of the real low roof.
 h.cylinder(-4.815,4.068,-1.824,2.067,.859,prune,metal,14);
 h.cylinder(-4.815,5.337,-1.824,1.776,2.154,peacock,enamel,14);
 h.cylinder(-4.815,6.513,-1.824,1.924,.269,bronze,metal,14);
 h.turn(-4.815,6.644,-1.824,[[1.872,0],[.716,.668]],lagoon,zinc,14,'y');
 h.cylinder(-4.815,7.371,-1.824,.748,.213,gun,metal,12);
 h.nearer(()=>{
   for(let j=0;j<3;j++)h.cylinder(-4.815,4.511+.868*j,-1.824,1.831,.122,gold,metal,14);
   for(let i=0;i<7;i++){
      const a=i*tau/7;
      h.cylinder(-4.815+1.814*cos(a),5.383,-1.824+1.814*sin(a),.067,2.092,bronze,metal,6)
   }
   h.led(-4.815,5.419,-.011,.169,1.481,.11,amber,.913);
   for(const u of S){
      const a=7.906*u;
      h.box(a,4.347,0,.107,.109,10.689,bronze,metal);
      for(let j=-3;j<=3;j++)h.box(a,4.029,j*1.743,.077,.677,.075,gun,metal);
      h.lowrail(-7.988,7.988,3.681,5.188*u,gun,bronze)
   }
 })
}
function feed(h){
 for(const s of S){
   const x=7.69*s;
   const curve=[[x,-1.692,-6.107],[x,.484,-6.107],[x,2.167,-6.107],[x,2.931,-5.732],
      [x,3.784,-4.912],[x,4.096,-4.316],[x,4.116,.914],[x*.824,4.116,1.557],
      [s<0?-4.819:6.186,4.116,1.557],[s<0?-4.819:4.917,4.116,s<0?-.365:1.432]];
   for(let j=1;j<curve.length;j++)h.rail(curve[j-1],curve[j],.206,bronze,metal,8);
   h.nearer(()=>{
     for(let y of [-.728,.637,2.037])h.cylinder(x,y,-6.107,.263,.124,gold,metal,8);
     for(let z of [-4.14,-1.964,.188])h.disk(x,4.11,z,.265,.108,gold,metal,8)
   })
 }
 // Pressure gauges, paired risers and valve wheels at the riverside corner.
 h.nearer(()=>{
   for(let j=0;j<3;j++){
     const x=1.153+1.074*j;
     h.base(x,F,6.201,.443,1.314,.472,bronze,metal);
     h.cylinder(x,.091,6.197,.136,1.599,lagoon,enamel,9);
     h.disk(x,.766,6.2,.363,.307,gold,metal,12);
     h.disk(x,.766,6.371,.314,.104,chalk,metal,12);
     h.radial(x,.766,6.453,1.719-j*.522,.01,.259,.024,.018,garnetGauge,metal);
     h.ring(x,-.239,6.611,.297,.044,garnetGauge,metal,12,5);
     h.disk(x,-.239,6.431,.084,.415,bronze,metal,8);
     for(let k=0;k<3;k++)h.radial(x,-.239,6.616,k*tau/3,0,.283,.048,.069,bronze,metal)
   }
 })
}
const garnetGauge=0x93382d;
export function pump(batch){
 const h=new Brass();
 cooling(h);
 h.nearer(()=>{facades(h);feed(h);wheel(h,-4.841,5.844,1);wheel(h,.119,-5.874,-1)});
 batch.add('Vesper · filter wheels and pump house',-186.55722,-370,h,192,53)
}
