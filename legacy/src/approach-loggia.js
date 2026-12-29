import {Brass,S,tau,mix,blend,plus,metal,stone,plaster,wood,zinc,enamel,velvet,paving,ink,gun,
 slate,steel,tin,gold,bronze,oak,brass,prune,ivory,cream,amber,opal,aqua,peacock,lagoon,garnet,
 marine,umber,brick} from './approach-mill.js';
import {word,pendant,pot,seat,table,shelf} from './approach-life.js';
const {sin,cos}=Math;

// Two adjoining warehouses have had their central party wall removed. From
// the landing stage the old compass axis is now visible through both halls.
const pavingTop=1.693,Z=-395.46,hallX=-87.7,F=4.126;
function salon(h,s){
 const c=s>0?aqua:amber,f=s>0?peacock:garnet;
 const u=7.251*s;
 h.box(u,F-.042,4.214,4.921,.09,7.342,oak,wood);
 h.base(9.717*s,F,4.232,.326,5.167,7.496,prune,stone);
 h.base(u,F,7.741,4.991,4.7,.29,prune,stone);
 h.box(u,8.978,4.064,5.13,.379,7.912,slate,metal);
 h.box(u,8.767,4.083,4.918,.073,7.68,oak,wood);
 h.led(u,8.722,1.448,4.592,.052,.074,cream,1.083);
 h.led(u,8.715,6.901,4.335,.038,.121,c,1.271);
 for(const z of [1.154,4.097,7.087]){
   h.column(4.918*s,z,F,4.56,.251,slate,gold)
 }
 // Entire window runs are transparent. Books, bottles, seats and ceilings
 // sit at their own physical depths, including the metal return to the hall.
 h.pane([s*4.875,F+.26,.862],[s*9.592,F+.26,.862],[s*9.592,8.61,.862],[s*4.875,8.61,.862],s>0?peacock:bronze);
 h.base(u,F,.837,4.694,.415,.182,slate,metal);
 h.base(u,8.223,.837,4.673,.503,.168,gun,metal);
 h.nearer(()=>{
   for(let i=0;i<5;i++)h.base(s*(4.932+i*1.147),F,.813,.079,4.67,.164,bronze,metal);
   for(let v of [4.559,5.199,7.879,8.146,8.379])h.box(u,v,.819,4.587,.061,.155,gold,metal);
   for(let i=0;i<6;i++)h.box(u,8.774,1.151+i*1.161,4.611,.131,.139,bronze,metal);
   for(let z of [3.17,5.86]){
     seat(h,u,F,z+.884,3.523,f,-1);
     table(h,u-.73,F,z,.462,c);
     table(h,u+.76,F,z,.462,c);
     pendant(h,u-.763,8.64,z,7.132,.277,cream);
     pendant(h,u+.766,8.64,z,7.42,.233,c)
   }
   if(s>0){
      // An open transit almanac, angled towards the reader.
      const x=u+.618,z=3.531,y=F+.844;
      for(let side of S){
         const a=[x,y,z],b=[x+side*.169,y+.017,z-.023],
           c=plus(b,0,.208,-.087),d=plus(a,0,.208,-.087);
         h.ridge(a,b,c,d,.031,ivory,plaster,marine);
         for(let i=1;i<=5;i++){
           const v=blend(a,d,i/6),w=blend(b,c,i/6);
           h.beam(plus(blend(v,w,.121),0,0,.007),plus(blend(v,w,.871-.137*(i%3)),0,0,.007),
                  .009,.006,side===1&&i===5?garnet:steel,metal)
         }
      }
   }
   pot(h,u-1.572*s,F,1.493,.262,1.148,s<0?4:7,slate);
   pot(h,u+1.491*s,F,1.572,.387,1.842,s<0?6:5,brick);
   shelf(h,u,5.491,7.348,3.219,2.239,oak,s+5);
   for(let i=0;i<4;i++){
      const z=2.04+i*1.37;
      h.base(9.451*s,5.714,z,.125,1.87,1.148,bronze,metal);
      h.base(9.369*s,5.778,z,.069,1.742,1.004,i%2?lagoon:garnet,velvet)
   }
   h.box(u,9.223,4.208,4.539,.138,6.761,slate,zinc);
   h.lowrail(u-2.369,u+2.37,9.153,.52,bronze,brass);
   for(let i=0;i<4;i++)h.box(u,9.564,2.043+i*1.364,4.172,.353,.065,tin,metal);
   h.base(9.615*s,9.112,4.48,.163,1.85,7.427,peacock,metal)
 });
 h.fine(()=>{
   const t=5.3;
   for(let i=0;i<13;i++){
     const a=u+(i-6)*.313;
     h.box(a,t,.708,.139,.044,.236,bronze,metal);
     h.base(a,t+.021,.676,.057,.322,.064,slate,metal)
   }
   for(let i=0;i<5;i++){
     const x=u+(i-2)*.728;
     h.box(x,8.488,.601,.664,.164,.064,ink,metal);
     h.led(x,8.488,.561,.542,.032,.027,c,i===2?1.252:.478)
   }
 })
}
function roof(h){
 // Four fixed pitches, a bronze ridge cap, and a clerestory above the
 // fanlight. Only the thin louvers in the opening are actuated.
 const profile=[[0,12.916],[3.012,14.323],[6.498,11.769],[10.054,11.237]];
 for(let s of S){
   const P=(j,z,dy=0,dx=0)=>[s*(profile[j][0]+dx),profile[j][1]+dy,z];
   for(let j=0;j<3;j++){
     const a=P(j,.26),b=P(j+1,.26),c=P(j+1,11.665),d=P(j,11.665);
     if(j===0){
       h.pane(a,b,c,d,peacock);
       h.pane(plus(a,0,-.37,.01),plus(b,0,-.37,.01),plus(c,0,-.37,-.01),plus(d,0,-.37,-.01),lagoon)
     }else h.ridge(a,b,c,d,.261,j===1?peacock:marine,zinc,bronze);
     h.beam(b,c,.183,.222,slate,metal);
     if(j===0)h.strip(plus(b,0,.113,0),plus(c,0,.113,0),.048,amber,.782);
     h.nearer(()=>{
       for(let i=1;i<6;i++){
          const u=i/6,p=plus(blend(a,b,u),0,.028,0),q=plus(blend(d,c,u),0,.028,0);
          h.beam(p,q,.063,.065,i===3?gold:slate,metal)
       }
       if(j===1)for(let i=0;i<3;i++){
          const z=2.372+i*3.122;
          const p=plus(blend(P(1,z),P(2,z),.29),0,.12,0),q=plus(blend(P(1,z),P(2,z),.787),0,.12,0);
          const v=plus(q,0,0,1.177),w=plus(p,0,0,1.177);
          h.ridge(p,q,v,w,.17,marine,enamel);
          h.strip(p,q,.041,s>0?aqua:amber,.694)
       }
     });
     for(let u=0;u<5;u++){
       const z=.303+2.814*u;
       const A=P(j,z),B=P(j+1,z);
       const low=plus(A,0,-.526,0),end=plus(B,0,-.526,0);
       h.beam(A,B,.257,.209,bronze,metal);
       h.beam(low,end,.136,.146,gun,metal);
       if(!u||u===4){
         h.strip(plus(A,0,-.023,u===0?-.115:.115),plus(B,0,-.023,u===0?-.115:.115),
            .069,u===0?(j===0?cream:amber):opal,j===2?.823:1.172);
       }
       h.nearer(()=>{
         for(let i=0;i<5;i++){
           const x=blend(A,B,i/5),y=blend(low,end,(i+1)/5);
           h.beam(x,y,.053,.056,steel,metal);
           h.beam(x,blend(low,end,i/5),.071,.081,slate,metal);
         }
       })
     }
   }
   // The hinge bar is supported by the roof trusses. Its fins move
   // individually; the steel and all external glazing stay plumb.
   h.box(2.199*s,11.902,2.242,4.446,.173,.259,bronze,metal);
   for(let j=0;j<2;j++){
     const x=(1.18+2.223*j)*s;
     h.base(x,11.913,2.242,.084,1.69,.069,gold,metal);
     h.beam([x,11.944,2.254],[x,13.493,3.091],.081,.086,gun,metal)
   }
   for(let i=0;i<8;i++){
     const x=(i+.5)*.54*s;
     const a=11.867,L=.693+.543*cos((i+.38)*.643)**2,base=s>0?aqua:cream;
     h.moving(4,a,2.242,()=>{
       h.box(x,a-.5*L,2.242,.206,L,.093,bronze,metal);
       h.led(x,a-L*.48,2.168,.123,L*.844,.063,base,.754+.204*sin(i*1.34))
     })
   }
 }
 h.box(0,12.952,5.952,.183,.23,11.565,gun,metal);
}
function pier(h,s){
 const c=s>0?aqua:amber;
 const x=s*4.613;
 for(let z of [1.17,5.671,10.839]){
   h.base(x,1.677,z,.693,8.318,.772,umber,stone);
   h.base(x,2.24,z,.743,6.11,.79,bronze,metal);
   h.beam([x,8.077,z],[s*2.77,10.087,z],.433,.714,slate,metal);
   h.beam([x,8.43,z],[s*6.769,10.457,z],.376,.626,bronze,metal);
   h.base(x,9.304,z,.383,3.331,.343,bronze,metal);
   h.nearer(()=>{
     h.base(x,4.131,z,.826,.562,.846,slate,metal);
     h.box(x,4.698,z,.859,.106,.859,gold,metal);
     h.base(x,8.866,z,.72,.173,.716,bronze,metal);
     h.box(x,6.317,z-.408,.266,3.134,.106,gun,metal);
     h.led(x,6.331,z-.472,.128,2.88,.047,c,1.47);
     h.box(x,7.981,z-.328,.54,.391,.512,bronze,metal);
     h.box(x,7.794,z-.273,.581,.081,.579,gold,metal);
     h.box(x,4.864,z-.318,.463,.173,.423,bronze,metal);
     for(let t of S)h.box(x+t*.238,6.363,z-.42,.074,3.426,.079,brass,metal);
     const a=[x,8.009,z-.351],b=[s*2.824,9.901,z-.351];
     h.beam(a,b,.193,.193,bronze,metal);
     h.strip(plus(a,0,0,-.114),plus(b,0,0,-.114),.077,c,1.184);
     h.fine(()=>{
       for(let n=0;n<=3;n++){
          const v=blend(a,b,.121+n*.248);
          h.beam(plus(v,s*.109,.098,-.141),plus(v,-s*.109,-.098,-.141),.023,.031,brass,metal)
       }
       for(let u of S)h.disk(x+u*.16,7.957,z-.607,.045,.041,brass,metal,7)
     })
   });
 }
 for(let z of [.76,5.721,10.976]){
    h.column(s*9.625,z,pavingTop,9.249,.464,slate,gold);
    h.beam([s*9.625,8.79,z],[s*7.915,11.058,z],.265,.301,gun,metal)
 }
 h.nearer(()=>{
    {
      for(let y of [4.617,7.318])h.box(s*4.224,y,5.96,.455,.154,.187,bronze,metal);
      h.box(s*4.077,5.97,5.96,.064,2.81,.098,bronze,metal);
      h.led(s*4.025,5.97,5.96,.059,2.562,.091,c,1.417);
      h.box(s*8.831,1.783,9.954,.217,.226,2.673,gun,metal)
    }
    if(s===1)for(let x of [-3.388,-1.693,0,1.693,3.388]){
       h.beam([x,9.828,3.109],[x,9.828,8.676],.117,.126,slate,metal);
    }
    for(let j=0;j<2;j++){
       const z=3.99+j*3.55;
       pendant(h,s*3.518,9.846,z,7.872,.345,c)
    }
 })
}
function crest(h){
 // The inscription faces the skiff, across a separate parapet.
 h.box(0,10.136,.652,9.886,1.431,.731,ink,enamel);
 h.box(0,10.14,.223,9.603,1.195,.132,peacock,metal);
 h.nearer(()=>{
   for(let t of S){
     h.box(0,10.139+t*.643,.172,9.84,.106,.148,bronze,metal);
     h.led(0,10.139+t*.537,.138,9.631,.021,.083,amber,.928);
     h.box(t*4.833,10.131,.142,.163,1.186,.152,gold,metal);
     for(let i=0;i<3;i++){
        const x=3.023+.23*i,z=.082;
        h.strip([t*x,9.963-.043*i,z],[t*(x+.938),10.242+.088*i,z],.057,ivory,1.117)
     }
   }
   word(h,'PORTICO',0,10.139,.09,5.207,.69,-1,cream,1.952,.497)
 });
 for(let i=0;i<3;i++){
    const z=1.424+i*4.508;
    h.box(0,9.947,z,9.264,.37,.358,bronze,metal);
    h.box(0,10.234,z,9.291,.169,.384,slate,metal);
    h.nearer(()=>{
      h.led(0,9.751,z,7.973,.049,.161,cream,.986);
      for(let t of S)h.beam([t*1.74,10.221,z],[t*2.91,13.661,z],.173,.196,gold,metal)
    })
 }
}
function roseInlay(h){
 const y=F+.011,z=5.913;
 // Two brass circles and a compass with a dark stone counter-change. All
 // parts are flush with the landing and picked up by the grazing light.
 const p=(i,r,h=0)=>[r*cos(tau*i/48),y+h,z+r*sin(tau*i/48)];
 const circle=(u,v,c,k)=>{
    for(let i=0;i<48;i++)h.q(p(i,u),p(i+1,u),p(i+1,v),p(i,v),c,k)
 };
 h.nearer(()=>{
   circle(2.117,2.181,bronze,metal);
   circle(1.911,1.948,brass,metal);
   circle(.43,.49,gold,metal);
   for(let j=0;j<8;j++){
      const i=j*6,b=p(i,j%2?1.241:1.793);
      h.tri(p(i,.513),p(i-3,.582),b,j%2?bronze:gold,metal);
      h.tri(p(i,.513),p(i+3,.582),b,j%2?marine:lagoon,enamel)
   }
   h.cylinder(0,y-.008,z,.367,.038,peacock,enamel,20)
 });
 h.fine(()=>{
   for(let i=0;i<48;i++){
      const t=i%6===0;
      h.q(p(i-.083,t?1.977:2.041),p(i+.083,t?1.977:2.041),p(i+.077,2.108),p(i-.077,2.108),
          t?brass:bronze,metal)
   }
   for(let i=0;i<12;i++){
      const a=i*4;
      h.q(p(a,.194,.016),p(a+4,.194,.016),p(a+4,.236,.016),p(a,.236,.016),gold,metal)
   }
 })
}
function concourse(h){
 h.base(0,1.668,5.476,19.897,F-1.668,10.357,prune,stone);
 h.box(0,F-.061,5.46,19.839,.124,10.461,gun,paving);
 h.base(0,F-.321,.337,19.755,.359,.544,slate,metal);
 for(let s of S){
   salon(h,s);pier(h,s);
   h.base(7.388*s,pavingTop,10.281,4.899,2.453,2.16,prune,stone);
   h.nearer(()=>{
     h.led(3.688*s,F+.003,4.83,.077,.036,8.218,s>0?aqua:amber,.631);
     h.lowrail(s<0?-4.436:1.728,s<0?-1.728:4.436,F,.692,gun,bronze);
     pot(h,3.271*s,F,1.371,.352,1.47,s===1?5:6,gun);
     seat(h,2.966*s,F,3.102,1.318,s===1?peacock:garnet);
     pot(h,s*6.5,F,9.16,.478,1.81,5,prune)
   })
 }
 h.lowrail(-1.779,1.779,F,.692,gun,bronze);
 // The rear flight is in the old public lane. The inaccessible side on the
 // player's terrace always retains its fixed handrail on the far side.
 for(let i=0;i<14;i++){
   const y=mix(F,pavingTop,i/14),z=10.707+.251*i;
   h.base(0,1.654,z,8.541,y-1.654,.259,slate,stone);
   h.nearer(()=>h.box(0,y-.018,z+.114,8.47,.024,.029,gold,metal))
 }
 for(let s of S){
   h.beam([s*4.18,5.029,10.308],[s*4.18,2.645,14.096],.089,.089,gold,metal);
   for(let j=0;j<5;j++)h.base(s*4.18,F-j*.59,10.448+.901*j,.071,.947,.084,gun,metal)
 }
 roseInlay(h);crest(h);roof(h)
}
export function portico(batch){
 const h=new Brass();
 concourse(h);
 batch.add('PORTICO · old customs arcade',hallX,Z,h,154,68);
}
