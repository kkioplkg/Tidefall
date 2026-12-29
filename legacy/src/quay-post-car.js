import {M,P} from './aurora-craft.js';
import {mailRail as Z,westStop} from './quay-mail-plan.js';
import {panel} from './quay-postcraft.js';
import {random} from './sky.js';
const {sin,cos,PI,min,max}=Math;
const oxide=0x754536,red=0xa83524,cream=0xf7dfa9,iron=0x243337,sea=0x143d3d,maroon=0x642d24;
const rHead=1.238,baseX=4.274,tau=PI*2;
function coach(q,g,kit,car){
 // A double-ended streamline car. Cabs are built from curved glass
 // and their mouldings are generated from the same centres as the hull.
 const sections=[
  [-.827,10.097,.287,2.368,1.13,iron],[-.714,10.645,.194,2.476,1.218,maroon],
  [-.537,10.913,.197,2.582,1.28,red],[-.412,10.986,.053,2.61,1.292,P.bright],
  [-.174,11.025,.435,2.651,1.307,red],[.058,11.066,.071,2.698,1.321,P.brass],
  [.104,11.036,.036,2.654,1.314,cream],[1.583,11.034,.111,2.633,1.307,cream],
  [1.654,11.089,.044,2.695,1.334,P.brass],[1.707,11.112,.061,2.723,1.351,maroon],
  [1.798,11.016,.136,2.679,1.32,red],[1.89,10.914,.081,2.533,1.24,sea],
  [1.97,10.666,.101,2.322,1.116,sea],[2.04,10.362,.047,2.151,1.051,P.brass],
  [2.103,10.154,.089,1.922,.939,sea],[2.154,9.864,.02,1.586,.773,iron]
 ];
 for(const [h,w,y,d,r,col] of sections)panel(q,0,h,0,w,y,d,r,col,M.copper);
 panel(q,0,.158,0,10.864,.049,2.562,1.268,0x572e1e,M.oak);
 const rng=random(33470);
 for(const s of [-1,1]){
    for(const v of [-1,1]){
       for(const i of [-1,1]){
          const x=s*3.318+i*.549,z=v*.884;
          q.cyl(x,-.743,z,.331,.179,iron,M.copper,1,.36,29,[PI/2,0,0]);
          q.cyl(x,-.743,z+.113*v,.184,.056,rare,M.brass,1,.174,17,[PI/2,0,0])
       }
       q.box(s*3.318,-.724,v*1.081,2.086,.21,.101,iron,M.copper);
       q.box(s*3.318,-.691,v*1.147,1.842,.053,.024,rare,M.brass);
       for(let i=0;i<3;i++){
          const x=s*(1.057+1.04*i+.518),z=v*1.293;
          g.box(x,.807,z,1.028,1.404,.032,0x213636,M.door);
          q.box(x,1.262,z,.997,.037,.091,P.brass,M.brass);
          q.box(x,1.45,z,1.003,.157,.074,cream,M.lime);
          q.box(x,-.155,z+v*.044,.792,.324,.019,maroon,M.copper);
          for(let k of [-1,1]){
            const a=x+k*.518;
            q.box(a,.813,z,.077,1.458,.079,cream,M.lime,1.14);
            q.box(a,.814,z+v*.048,.047,1.397,.029,rare,M.brass);
            q.box(x,-.148+k*.164,z+v*.061,.864,.018,.012,P.brass,M.brass)
          }
          q.box(x,-.164,z+v*.054,.764,.272,.023,red,M.copper);
          q.ball(x,-.151,z+v*.091,[.051,.046,.027],P.bright,M.brass,1.7,9)
       }
       q.box(s*4.187,.86,v*1.261,.19,1.39,.129,cream,M.lime);
       q.box(s*1.04,.841,v*1.296,.127,1.443,.123,maroon,M.copper);
       q.rod([s*.994,.287,v*1.39],[s*.994,1.419,v*1.39],.017,P.brass,M.brass);
       for(let j=0;j<8;j++){
          const a=(j+.5)*PI/16,x=s*(baseX+rHead*sin(a)),z=v*rHead*cos(a);
          g.box(x,.833,z,rHead*PI/16+.012,1.442,.043,0x374d4a,M.door,1,[0,-s*v*a,0]);
          if(j%3===1){
             q.box(x,.82,z,.059,1.451,.131,cream,M.lime,1,[0,-s*v*a,0]);
             q.box(x-.016*s,.909,z,.08,1.413,.183,rare,M.copper,1,[0,-s*v*a,0])
          }
          q.box(x,1.439,z,.269,.089,.119,rare,M.copper,1,[0,-s*v*a,0])
       }
       const h=a=>q.cyl(s*a[0],a[1],v*.549,a[2],a[3],a[4],a[5],a[6]||1,a[2],26,[0,0,PI/2]);
       h([5.427,-.155,.176,.198,night,M.copper]);
       h([5.524,-.155,.151,.041,rare,M.brass]);
       h([5.546,-.155,.127,.052,0xffcf88,M.bulb,2.016]);
       q.ball(s*5.516,-.155,v*.549,[.091,.125,.125],0xffdfb4,17,2.294,12);
       h([5.476,-.531,.068,.086,0xff3418,M.bulb,1.497]);
    }
    for(let i=-2;i<=2;i++){
       q.box(s*5.531,-.15+i*.033,0,.069,.014,.546,rare,M.brass);
       q.box(s*5.563,-.15+i*.033,0,.033,.011,.477,cream,M.brass);
    }
    q.box(s*5.556,1.574,0,.294,.378,1.564,iron,M.copper);
    q.box(s*5.693,1.574,0,.048,.336,1.503,rare,M.brass);
    kit.sign(car,'Letter car destination',s*5.723,1.574,0,1.467,.329,[['08   NORTH QUAY',.4,.556,'Georgia']],PI*s/2,'#fff4bf','#14272b');
    q.cyl(s*4.375,2.227,0,.253,.209,iron,M.copper,1,.197,18);
    q.ball(s*4.375,2.362,0,[.172,.148,.171],0xfca143,16,2.419,12);
    q.box(s*4.541,.439,0,.427,.386,1.448,iron,M.copper);
    q.box(s*4.56,.635,0,.476,.138,1.527,rare,M.brass);
    for(let j=-3;j<=3;j++){
      q.box(s*4.597,.729,.162*j,.196,.042,.093,j%3===1?0xa6ffe6:0xffcf7c,M.bulb,1.132)
    }
    q.box(s*4,1.122,0,.069,1.563,1.983,sea,M.oak);
    q.box(s*4.037,1.088,0,.063,.876,.963,0xf1d8af,M.lime);
    kit.sign(car,'Cab number',s*4.079,1.089,0,.797,.781,[['RIVER',.169,.251],['08',.436,.568],['P O S T',.086,.898]],PI*s/2,'#d7b671','#152f32');
    // Open sorting racks with cloth sacks, twine, envelopes and tagged boxes.
    const u=s*2.591;
    for(let j=0;j<4;j++){
      const y=.322+.365*j;
      q.box(u,y,.116,2.589,.049,.972,P.wood,M.oak);
      for(let k of [-1,1])q.box(u,y,.116+.498*k,2.58,.032,.032,P.brass,M.brass);
      for(let k=-3;k<=3&&j<3;k++){
         const x=u+k*.339,v=-.115+rng()*.108,h=.163+rng()*.14,w=.203+rng()*.084;
         if(rng()<.186)continue;
         q.box(x,y+.024+h*.5,v,w,h,.443,k%2?0xc89a5e:0xd6bd8c,M.weave);
         q.box(x,y+.029+h*.5,v,.028,h+.016,.458,P.cream,M.lime);
         q.box(x+w*.221,y+h*.653,v-.224,.083,.047,.009,k%3?0x684a3c:0xa73726,M.weave);
      }
    }
    for(let i=-2;i<=2;i++){
       q.box(u+i*.608,.865,.142,.049,1.198,.849,P.walnut,M.oak);
       q.box(u+i*.608,.853,-.302,.021,1.191,.039,P.brass,M.brass)
    }
    for(const z of [-.913,.842])q.box(u,1.52,z,2.547,.054,.137,0xffdf99,M.bulb,1.699);
    panel(q,u,2.174,0,2.814,.22,1.079,.125,night,M.copper);
    for(let j=0;j<14;j++)q.box(u-1.213+j*.186,2.301,0,.117,.042,.978,alloy,M.copper)
 }
 q.box(0,.822,1.299,2.033,1.439,.077,sea,M.copper);
 kit.sign(car,'Exchange panel',0,.827,1.346,1.874,1.108,[['RIVER POST',.221,.302],['08',.412,.669]],0,'#ffde9a','#123736');
 q.end('River Post 08 · double end coach and pigeonholes');
 g.end('Broad quarter windows')
}
const rare=0xbb9666,alloy=0x52605d,night=0x242426;
function basket(b,x,y,z){
  const r=random(6514);
  for(let j=0;j<8;j++){
    const p=x-.584+j*.164,v=z+.142*sin(j*9.126),h=.271+r()*.257;
    b.box(p,y+.066+h*.5,v,.142,h,.379,j%2?0xffdfb2:0xc9935b,M.weave);
    b.box(p,y+.073+h*.5,v,.016,h+.026,.403,j%3?0x973733:0x153e38,M.weave);
    b.box(p-.026,y+h*.936,v-.201,.049,.05,.012,0xf5fff6,M.weave)
  }
  panel(b,x,y+.051,z,1.535,.098,.939,.169,0x4a3126,M.oak);
  for(let i=0;i<4;i++){
     const h=y+.086+i*.081;
     for(const s of [-1,1]){
       b.box(x,h,z+s*.455,1.48,.055,.032,i===3?P.brass:oxide,i===3?M.brass:M.oak);
       b.box(x+s*.751,h,z,.041,.055,.91,i===3?P.brass:oxide,i===3?M.brass:M.oak)
     }
  }
  for(const s of [-1,1])for(const u of [-1,1])
     b.box(x+s*.733,y+.218,z+u*.439,.046,.293,.041,rare,M.brass);
  b.box(x,y+.218,z-.486,.421,.186,.022,P.pale,M.weave);
  for(const s of [-1,1]){
     b.rod([x+s*.683,y+.317,z-.204],[x+s*.683,y+.491,z-.124],.018,rare,M.brass);
     b.rod([x+s*.683,y+.317,z+.204],[x+s*.683,y+.491,z+.124],.018,rare,M.brass);
     b.rod([x+s*.683,y+.491,z-.124],[x+s*.683,y+.491,z+.124],.021,rare,M.brass)
  }
  b.end('Post baskets · canvas, oak and twine')
}
export function mailCar(kit){
 const car=kit.part(kit.stage,'RIVER POST 08 · mail shuttle');
 const coachwork=kit.part(car,'08'),q=kit.batch(coachwork),g=kit.batch(coachwork,true);
 coach(q,g,kit,coachwork);car.position.z=Z;
 const sides=[];
 for(const sign of [-1,1]){
   const d=kit.part(car,'Roll door'),b=kit.batch(d);
   const x=sign*.507;
   b.box(x,.843,-1.363,1.014,1.467,.064,red,M.copper);
   b.box(x,.835,-1.398,.922,1.398,.024,sea,M.copper);
   b.box(x,1.032,-1.442,.814,.761,.036,rare,M.brass);
   b.box(x,1.032,-1.466,.774,.711,.028,maroon,M.oak);
   b.box(x,.364,-1.438,.811,.319,.034,red,M.copper);
   for(let h of [.671,1.383,.562,.149])b.box(x,h,-1.477,.893,.034,.026,rare,M.brass);
   for(let j=-1;j<=1;j++)b.box(x,.365+j*.076,-1.461,.638,.027,.021,cream,M.copper);
   kit.sign(d,'Enamel / 08',x,1.034,-1.49,.731,.649,[[sign<0?'P O S T':'R I V E R',.258,.51]],PI,'#ffdb9f','#682725');
   b.end('Brass door / sliding');sides.push(d)
 }
 const rail=kit.batch(car);
 rail.box(0,1.543,-.026,1.802,.042,2.573,iron,M.copper);
 rail.box(0,1.522,-.641,1.363,.038,.164,0xffc46e,M.bulb,1.811);
 rail.end('Goods lamp');
 const apron=kit.part(kit.stage,'Extending sorting table'),p=kit.batch(apron);
 for(let i=0;i<14;i++){
   const z=.109+i*.187;
   p.cyl(0,.134,z,.059,1.708,alloy,M.copper,1,.059,8,[0,0,PI*.5]);
 }
 for(const s of [-1,1])p.box(s*.861,.139,1.323,.068,.111,2.643,rare,M.brass);
 p.end('Letter rollers');apron.position.set(westStop,0,-236.557);
 const lift=kit.part(kit.stage,'Loading lift'),table=kit.batch(lift);
 table.box(0,0,0,1.776,.078,1.084,iron,M.copper);
 for(let i=0;i<7;i++)table.cyl(0,.078,(i-3)*.144,.053,1.712,rare,M.brass,1,.053,12,[0,0,PI/2]);
 table.end('Lift and brass rollers');
 const struts=kit.part(kit.stage,'Twin hydraulic rams'),rams=kit.batch(struts);
 for(const s of [-1,1]){
   rams.cyl(s*.577,.49,0,.043,.989,alloy,M.copper,1,.043,9);
   rams.cyl(s*.577,.085,0,.105,.17,P.brass,M.brass,1,.088,10)
 }
 rams.end('Polished lift pistons');struts.position.set(westStop,-1.106,Z-3.534);
 const mesh=kit.part(kit.stage,'Hand-off');
 basket(kit.batch(mesh),0,0,0);
 const grip=kit.part(car,'Service gantry'),c=kit.batch(grip);
 c.box(0,.133,.0,1.648,.109,.168,iron,M.copper);
 for(let k of [-1,1]){
    c.box(k*.683,.114,0,.119,.265,.088,rare,M.brass);
    c.box(k*.671,.148,0,.188,.071,.169,0x9ad8bc,M.local,1.867)
 }
 c.end('Twin hold magnets');
 const cable=kit.part(car,'Mail hoist'),line=kit.batch(cable);
 for(let k of [-1,1])line.cyl(k*.37,.5,0,.014,1,P.oxide,M.brass,1,.014,6);
 line.end('Braided lift cables');
 for(const o of [car,mesh,apron,lift,struts])o.traverse(n=>{n.userData.animated=true});
 return run=>{
   car.position.x=run.x;
   const t=run.phase;
   const ease=(a,b)=>{let v=min(1,max(0,(t-a)/(b-a)));return v*v*(3-2*v)};
   const raise=ease(12.2,13.56)*(1-ease(15.326,16.525));
   const travel=ease(13.622,15.29),inside=ease(6,11.4);
   const h=.703+.446*raise+.443*(1-ease(10.21,11.93)+ease(16.87,18.53));
   const rel=-.386+1.057*travel-.813*ease(22.43,25.131);
   grip.position.set(0,h,rel);cable.position.set(0,h+.129,rel);cable.scale.y=1.519-h-.129;
   sides[0].position.x=-1.119*run.open;sides[1].position.x=1.119*run.open;
   apron.visible=run.apron>.013;apron.scale.z=Math.max(.01,run.apron);
   const up=.204-.868*(1-run.raise)*(1-inside)+.446*raise;
   lift.position.set(westStop,.073-.868*(1-run.raise),Z-3.534);
   struts.scale.y=lift.position.y+1.071;
   mesh.position.set(run.x,up,Z-.386+1.057*travel-3.148*(1-inside));
   mesh.visible=t<54.49&&t>.847;
   if(t>51)mesh.position.y-=1.97*ease(51,54.42);

 }
}
