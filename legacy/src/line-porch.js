// Four drying bays around the outside of the turn from the east bridge.
// The swept green path, including the inlays, is clear of furniture.
// The old fittings read the passenger ledger, never the van
// timetable or the instantaneous load on the opposite leg of the track.
import {Press,lit,ink,slate,iron,brass,copper,tin,silver,pearl,ivory,metal,grate,timber,light,clear,either as S} from './north-engine.js';
import {datum as Y,platformX,terminals} from './north-plan.js';
import {crew,produce,seconds,unload} from './line-twelve.js';
const {sin,cos,hypot,PI,min,max}=Math;
const deg=PI/180,OX=platformX-9.82,OZ=-595.55,first=14,step=16;
const mint=0x79ffd9,bone=0xffe2ac,sage=0x397977,pond=0x164553,patina=0x207369,
   deep=0x0d2332,night=0x0b1827,sky=0xb1e3ff,oak=0x9d5839,wine=0xa24636;
const luma=lit(mint,1.48),opal=lit(bone,1.52);
// Framing is high enough for the entire boosted jump. The follow camera
// may be higher still when the player pitches down or changes shoulder.
export function underPorch(x,z){
 if(x< -104||x> -88||z< -594.31||z> -579.63)return false;
 const u=x-OX,v=z-OZ,r=u*u+v*v;
 return r>8.3*8.3&&r<16.5*16.5&&u>.14*v&&v>.13*u
}

// Local X points back towards the bridge, local +Z looks over the bend.
const point=(angle,r,y=0)=>[OX+r*sin(angle*deg),Y+y,OZ+r*cos(angle*deg)];
const flat=(angle,r)=>[OX+r*sin(angle*deg),OZ+r*cos(angle*deg)];
const mount=(h,a,r,fn)=>h.place(...point(a,r),PI+a*deg,fn);
const project=(a,r,u,v)=>[OX+(r-v)*sin(a*deg)-u*cos(a*deg),OZ+(r-v)*cos(a*deg)+u*sin(a*deg)];
const top=r=>5.91+.177*(r-10.22);
const posts=[0,1,2,3,4].map(i=>first+i*step);
const forward=9.22,rear=15.026,axle=13.67;
const lip=12.855,back=14.446;
function frame(kit,h,q,g){
 // Chordal, straight rafters. Straight planes meet on a common line at
 // each post, above the parapet, without warped panes or twisted girders.
 for(let i=0;i<4;i++){
   const a=posts[i],b=posts[i+1],m=a+step*.5;
   for(const [center,height,hue,power] of [[10.24,4.36,mint,.453],[12.978,2.754,0xffb266,1.14]]){
     const [x,z]=flat(m,center);kit.pool(x,z,hue,height,height,power)
   }
   // Recessed lamps share their footprints with the wet-stone lights.
   for(const r of [10.24,12.978]){
      const [X,Z]=flat(m,r),height=Y+top(r),outer=r>12;
      h.cylinder(X,height-.161,Z,.068,.264,copper,metal,8);
      h.cylinder(X,height-.321,Z,.233,.082,iron,metal,12);
      h.cylinder(X,height-.372,Z,.204,.046,brass,metal,12);
      h.cylinder(X,height-.394,Z,.152,.031,outer?opal:luma,light,12)
   }
   kit.shadow(...flat(m,13.57),2.015,.857,-m*deg,.731);
   for(let n=0;n<2;n++){
     const A=a+n*8,B=A+8;
     function course(r,y,H,w,c,k=metal,o=h){o.strip(flat(A,r),flat(B,r),Y+y,H,w,c,k)}
     // A deep cornice with recessed sightlines. The front and rear lips
     // have independent gutters. Three sheets of blue-green safety glass
     // are supported on the intermediate stringers.
     for(const [r,v,f] of [[forward,1,patina],[rear,-1,pond]]){
       const y=top(r);
       course(r,y-.042,.41,.267,f);
       course(r,y+.16,.089,.306,brass);
       course(r,y-.245,.087,.332,iron);
       course(r-.133*v,y-.077,.055,.037,luma,light);
       course(r-.124*v,y+.044,.019,.056,copper,metal,q);
       course(r+.194*v,y-.084,.338,.182,iron);
       course(r+.194*v,y-.245,.024,.173,lit(sky,.811),light)
     }
     const ribs=[forward+.094,10.49,11.8,13.065,14.49,rear-.087];
     for(let j=1;j<ribs.length;j++){
       const u=ribs[j-1],v=ribs[j],t=(j===1||j===5)?h:g;
       t.q(point(A,u,top(u)),point(B,u,top(u)),point(B,v,top(v)),point(A,v,top(v)),t===h?pond:0x457b81,t===h?grate:clear);
       course(v,top(v)-.071,.158,.09,tin);
       if(j===1||j===4){
         course(v,top(v)-.17,.052,.083,lit(j===1?sky:bone,1.17),light);
         course(v,top(v)+.047,.086,.139,slate)
       }else course(v,top(v)+.015,.036,.107,copper)
     }
     if(n===1){
       h.trim(point(A,forward,top(forward)+.048),point(A,rear,top(rear)+.048),.111,brass);
       h.trim(point(A,forward,top(forward)-.052),point(A,rear,top(rear)-.052),.118,slate)
     }
   }
   for(const r of [13.765,14.254])h.strip(flat(a,r),flat(b,r),Y+.123,.187,.194,iron);
   const chord=14.081*cos(8*deg);
   const L=14.081*sin(8*deg);
   mount(h,m,chord,()=>{
      h.box(0,.421,0,2*L,.832,.203,pond,grate);
      h.box(0,.853,0,2*L,.117,.278,brass);
      h.box(0,2.881,.017,2*L,.19,.218,iron);
      h.box(0,2.86,.117,2*L,.042,.04,copper);
      h.box(0,4.197,0,L*2,2.506,.108,slate,grate);
      h.box(0,5.476,0,L*2,.168,.18,tin);
      for(let k of [-1,0,1])h.box(k*L*.5,1.842,0,.046,1.908,.079,tin);
      h.lamp(0,2.77,.109,L*1.754,.037,.142,bone,1.313)
   });
   mount(g,m,chord,()=>g.q([-L,.862,-.013],[L,.862,-.013],[L,2.898,-.013],[-L,2.898,-.013],0x527c85,clear));
   mount(q,m,chord,()=>{
      for(let k=-11;k<=11;k++){
         q.box(k*.154,1.137,-.021,.056,.061,.023,silver);
         q.box(k*.154,1.229,-.021,.029,.025,.023,sage)
      }
      q.box(0,1.071,0,L*2,.021,.051,brass);
      for(let k=-8;k<=8;k++)q.box(k*.207,4.129,-.071,.038,2.299,.082,k%4===0?brass:sage)
   })
 }
 // Footplate, downpipes and a pair of riveted knee brackets at each
 // upright. Avoid the private north-south pedestrian route to the east.
 for(const a of posts){
    kit.shadow(...flat(a,axle),.833,.824,0,.963);
    mount(h,a,axle,()=>{
       h.box(0,.213,0,.563,.438,1.16,iron);
       h.box(0,.473,0,.538,.09,1.099,brass);
       h.box(0,2.986,0,.283,5.846,.55,patina);
       h.box(0,2.96,-.315,.39,5.822,.109,iron);
       h.box(0,2.988,.259,.327,5.757,.072,sage);
       h.lamp(0,1.956,.307,.074,2.591,.023,mint,1.466);
       for(const y of [.724,3.228,5.127,5.391])h.box(0,y,0,.376,.097,.758,brass);
       h.cylinder(0,3.144,-.554,.089,6.268,copper,metal,8);
       for(const s of S){
         h.box(s*.126,2.168,.318,.037,3.268,.114,copper);
         h.trim([s*.089,4.563,-.061],[s*.161,6.195,.883],.139,tin);
         h.trim([s*.116,5.318,.483],[s*.135,5.812,2.359],.109,copper)
       }
       const bar=(v,w,o,d,c)=>h.trim([0,top(v)+o,axle-v],[0,top(w)+o,axle-w],d,c);
       bar(forward,rear,-.17,.244,iron);
       bar(forward,rear,.029,.158,sage);
       bar(forward+.043,rear-.061,.129,.044,brass);
       h.box(0,5.691,.108,.458,.881,.984,iron);
       h.box(0,5.601,.581,.327,.51,.143,brass)
    });
    mount(q,a,axle,()=>{
       for(const s of S)for(const v of [-.46,0,.46])q.cylinder(s*.225,.444,v,.032,.06,silver,metal,6);
       for(const y of [.861,2.537,3.922,5.731])q.cylinder(0,y,-.554,.123,.071,brass,metal,8);
       for(const v of [-.211,.219])for(const w of [1.31,2.023,2.97,3.89]){
         const y=top(axle-w);
         q.trim([v*.455,y-.144,w],[v*.455,y-.339,w],.071,brass);
         q.trim([v*.455,y-.329,w],[v*.455,y-.298,w+.294],.057,copper)
       }
    })
 }
 const arc=r=>posts.map(a=>flat(a,r));
 const contour=[...arc(lip),...arc(back).reverse()];
 kit.polygon(contour,.355,'Turn 12 · waiting bay');
 for(const end of [0,4]){
   const a=posts[end],r=13.65;
   const rect=[[-.219,.688],[.219,.688],[.219,-.737],[-.219,-.737]].map(([u,v])=>project(a,r,u,v));
   kit.polygon(rect,.365,'Turn 12 · corner upright')
 }
}

// The raised enamel strokes belong to the same mesh as the case. Keep
// the short ascenders and the wide register of the old destination drum.
const strokes={
 1:'084A40 1060',2:'081A5A68650060',
 A:'002A4A60 1555',B:'000A5A69675505 5564615000',
 D:'000A4A68624000',E:'6A0A0060 0555',H:'000A 606A 0565',
 I:'0A6A 303A 0060',M:'000A356A60',N:'000A606A',
 O:'105062685A1A080210',R:'000A5A69665505 3560',
 S:'6A1A0906155564615000',T:'0A6A 3A30',U:'0A021050626A'
};
function write(h,s,x,y,z,w,H,thickness,c){
 const pitch=w/(s.length-.328);
 for(let j=0;j<s.length;j++){
   const k=s[j];
   if(k===' ')continue;
   for(const word of strokes[k].split(' ')){
     let prev=null;
     for(let i=0;i<word.length;i+=2){
        const u=parseInt(word[i],16),v=parseInt(word[i+1],16);
        const p=[x-.5*w+pitch*(j+.112*u),y+H*(.1*v-.5)];
        if(prev){
           const span=hypot(p[0]-prev[0],p[1]-prev[1]);
           if(span>.0001){
             const ext=.34*thickness/span,du=(p[0]-prev[0])*ext,dv=(p[1]-prev[1])*ext;
             h.segment([prev[0]-du,prev[1]-dv],[p[0]+du,p[1]+dv],z,thickness,.024,c,light)
           }
        }
        prev=p
     }
   }
 }
}
function plate(h,x,y,z,w,t,col){
 h.box(x,y,z-.117,w,t,.218,deep);
 h.box(x,y,z-.016,w-.043,t-.047,.046,night,grate);
 for(const a of S){
   h.box(x+a*w/2,y,z-.106,.069,t+.079,.321,col);
   h.box(x,y+a*t/2,z-.101,w+.063,.063,.334,col);
   h.box(x,y+a*(t*.5-.077),z+.031,w-.129,.017,.029,patina)
 }
}
function advance(h,x,y,z,w,s,c){
 const tip=x+w*.49*s;
 for(const k of S){
   h.segment([tip,y],[x,y+k*w*.45],z,.119*w,.031,c,light);
   h.segment([tip-w*.123*s,y],[x-w*.079*s,y+k*w*.381],z,.102*w,.031,c,light)
 }
 h.box(x,y,z,w,.141*w,.043,c,light)
}
const plateA=56,plateR=12.902;
function fare(kit,h,q){
 mount(h,plateA,plateR,()=>{
    plate(h,0,4.28,0,7.4,1.71,brass);
    h.box(-2.578,4.28,.026,2.068,1.467,.051,patina);
    h.box(-2.578,4.28,.052,1.984,1.405,.027,0x113337);
    write(h,'12',-2.598,4.289,.086,1.516,1.041,.156,luma);
    h.box(-1.424,4.272,.054,.032,1.306,.056,brass);
    write(h,'NORTHBOUND',1.06,4.574,.059,4.539,.482,.072,lit(ivory,1.67));
    advance(h,-.845,3.912,.054,.486,-1,luma);
    h.box(1.477,3.935,.046,3.815,.458,.039,ink);
    for(const a of S){
       h.box(3.19*a,5.433,-.087,.098,.876,.09,brass);
       h.box(3.19*a,3.318,-.087,.098,.223,.09,slate)
    }
 });
 mount(q,plateA,plateR,()=>{
    for(const k of S)for(const j of S)q.disk(k*3.561,4.276+j*.712,.054,.038,.041,silver,metal,8);
    for(let i=-1;i<2;i++){
       const x=i*2.044;
       q.box(x,5.306,.0,.154,.429,.212,iron);
       q.box(x,5.424,-.499,.137,.099,1.112,tin)
    }
 });
 // When looking back down the hill the short end points west. It has its
 // own brackets and stays above the entire jumped path, even on the turn.
 h.place(...point(78.87,11.714),PI*.5+78*deg,()=>{
    plate(h,0,6.159,0,4.678,1.227,copper);
    write(h,'MERIDIAN',-.489,6.159,.042,3.247,.486,.079,opal);
    advance(h,1.721,6.159,.046,.714,1,opal);
    for(const a of S)h.box(a*2.141,6.216,-.27,.099,1.161,.247,tin)
 });
 const vacant=new Press(),names=new Press();
 mount(names,plateA,plateR,()=>write(names,'NORTH SEAM',1.496,3.941,.087,3.14,.236,.044,luma));
 mount(vacant,plateA,plateR,()=>{
    for(let j=0;j<6;j++){
       const u=(j-2.5)*.492+1.511;
       vacant.box(u,3.941,.076,.314,.181,.042,0x20474c);
       vacant.lamp(u,3.942,.099,.264,.052,.024,mint,1.006)
    }
 });
 const draw=(v,title)=>kit.add(v,'Turn 12 · '+title,Infinity,false,{moving:true});
 const label=draw(names,'letter drum'),blank=draw(vacant,'six vacancies');
 return (signed,seen)=>{
    label.visible=seen&&signed;
    blank.visible=seen&&!signed
 }
}

// Six teak seat shells and brushed armrests echo the train's seat count.
// The waiting passenger looks north as the southbound leg brakes.
function benches(kit,h,q){
 const radius=13.466,spacing=.942;
 for(const a of [38,54]){
    mount(h,a,radius,()=>{
       h.box(0,.352,0,3.124,.123,.423,iron);
       for(const side of S){
          const u=side*1.146;
          h.box(u,.192,0,.158,.361,.497,slate);
          h.box(u,.047,0,.319,.128,.624,brass);
          h.trim([u,.209,.131],[u+.188*side,.351,.129],.074,copper)
       }
       for(const j of [-1,0,1]){
          const x=j*spacing;
          h.box(x,.401,-.026,.914,.058,.555,oak,timber);
          for(let m=-2;m<=2;m++)h.box(x,.462,m*.117,.888,.078,.108,m===2?0xad6a47:oak,timber);
          for(const k of S)h.trim([x+k*.334,.397,-.204],[x+k*.334,1.09,-.34],.049,brass);
          for(let m=0;m<4;m++)h.box(x,.63+m*.128,-.211-.024*m,.851,.117,.041,oak,timber);
          h.box(x,1.103,-.303,.878,.047,.072,copper);
          h.box(x,.891,-.239,.738,.247,.04,pond);
          h.lamp(x,1.103,-.263,.217,.012,.032,bone,.959);
          h.box(x,.281,.169,.693,.083,.107,iron);
          h.lamp(x,.276,.224,.661,.031,.037,bone,1.178)
       }
       for(const j of [-1.5,-.5,.5,1.5]){
          const u=j*spacing;
          h.trim([u,.36,.233],[u,.682,.153],.051,tin);
          h.trim([u,.358,-.164],[u,.681,-.263],.044,copper);
          h.box(u,.704,-.041,.074,.055,.515,brass)
       }
    });
    mount(q,a,radius,()=>{
       for(const j of [-1,0,1]){
         const x=j*spacing;
         for(const s of S){
           q.disk(x+.323*s,.901,-.211,.019,.019,silver,metal,7);
           q.disk(x+.348*s,.458,.288,.014,.014,copper,metal,6);
           q.box(x+.397*s,.216,.012,.042,.066,.372,tin)
         }
         q.box(x,.334,.218,.27,.069,.007,brass);
         const n=(a===38?2:5)-j;
         for(let i=0;i<n;i++)q.box(x+(i-.5*(n-1))*.037,.335,.224,.014,.038,.015,ink)
       }
    })
 }
 const u=-spacing,a=54,[x,z]=project(a,radius,u,.051);
 kit.api.seated.push({name:'Palmer',style:2,x,z,y:Y+.006,yaw:PI+a*deg-.146,chair:.516,
    table:true,private:true,noBlock:true,porch:true,
    sample(t){
        const train=kit.api.shift.peek(),delta=(train.z-terminals[0])*.031;
        const focus=max(0,1+delta);
        const turn=.5*(1-cos(focus*PI));
        this.lookPitch=.178+.064*sin(t*.912)-.347*turn;
        this.lookYaw=.123*cos(t*.641)-.647*turn;
        this.act=turn>.09?'watch':sin(t*.912)>.774?'wrist':'idle';
        return this
    }
 });
 // The envelope tucked under the satchel flap has no prompt.
 mount(q,a,radius,()=>{
    const rust=0x97422d;
    q.box(.071,.662,.01,.463,.318,.219,rust,timber);
    q.box(.071,.714,.13,.476,.136,.054,0x672d2c);
    q.box(.071,.777,.014,.486,.071,.233,0x713328);
    q.pipe([[-.042,.815,.019],[-.023,.879,.018],[.136,.88,.015],[.166,.812,.016]],.017,0x603222,metal,6,5);
    for(const s of S){
       const v=.071+s*.131;
       q.box(v,.646,.152,.046,.234,.028,0x522935);
       q.box(v,.654,.177,.059,.048,.022,brass);
       q.disk(v,.687,.173,.011,.026,ivory,metal,6)
    }
    q.box(.073,.832,.013,.194,.029,.135,ivory);
    q.box(.055,.849,.023,.094,.01,.079,patina)
 });
 mount(q,38,radius,()=>{
    const x=1.603,r=.052;
    q.cylinder(x,.029,.193,.121,.088,tin,metal,8);
    q.turn(x,.452,.193,[[.009,-.402],[.023,-.351],[.061,-.127],[.047,-.026],[.078,.232],[.043,.286],[.009,.286]],wine,metal,9,'y');
    q.cylinder(x,.485,.193,r+.005,.044,brass,metal,8);
    q.cylinder(x,.806,.193,.014,.162,silver,metal,8);
    q.arc(x+.056,.881,.193,.056,.014,0,PI,oak,timber,8);
    for(let j=0;j<4;j++){
       const n=j*PI*.5+.34;
       q.trim([x+.024*cos(n),.097,.193+.024*sin(n)],[x+.075*cos(n),.682,.193+.075*sin(n)],.012,0xb65e4a)
    }
 })
}
// Two receipt hooks above the six polished cams of an old lock bar.
// A signed trip changes only the destination drum. Unloading puts one
// article on the hook nearest the seats, then another by the street.
const rackA=70,rackR=13.836,slotU=.719;
function hooks(h,q){
 mount(h,rackA,rackR,()=>{
    h.box(0,.551,.307,3.163,1.026,.794,pond,grate);
    h.box(0,.143,.317,3.226,.281,.826,iron);
    h.box(0,1.076,.364,3.247,.129,.917,copper);
    h.box(0,1.153,.328,3.195,.036,.882,sage);
    h.box(0,1.871,.08,3.116,1.43,.162,deep,grate);
    h.box(0,2.59,.318,3.236,.108,.777,iron);
    h.lamp(0,2.511,.562,2.828,.044,.193,bone,1.712);
    for(const s of S){
       h.box(s*1.533,1.851,.148,.093,1.46,.432,copper);
       h.trim([s*1.536,2.294,.205],[s*1.536,2.567,.622],.069,brass);
       h.box(s*1.511,.666,.734,.063,.766,.068,brass);
       h.lamp(s*1.511,.728,.774,.029,.337,.017,mint,1.237);
       h.box(s*slotU,1.844,.184,1.258,1.028,.07,pond);
       h.box(s*slotU,1.844,.225,1.203,.973,.037,night,grate);
       h.box(s*slotU,2.242,.251,1.096,.078,.067,brass);
       h.box(s*slotU,1.34,.246,1.092,.066,.043,tin);
       // A permanent strike for each arrival, in reading order from the
       // seats. Still legible after both items and the last drop have dried.
       h.box(s*slotU,1.369,.295,.401,.184,.061,brass);
       h.box(s*slotU,1.369,.331,.35,.148,.018,deep);
       for(let ix=0;ix<(s===1?1:2);ix++){
          const u=s*slotU+(s===1?0:.093*(ix-.5));
          h.trim([u-.024,1.315,.347],[u+.024,1.419,.347],.032,opal,light)
       }
       for(const d of S){
          const x=s*slotU+d*.127;
          h.trim([x,2.243,.296],[x,2.163,.48],.043,tin);
          h.box(x,2.206,.497,.046,.132,.061,brass)
       }
    }
    h.box(0,.658,.743,2.833,.646,.102,iron);
    for(let j=0;j<6;j++){
       const u=(j-2.5)*.452;
       h.box(u,.643,.804,.399,.518,.031,deep);
       h.box(u,.629,.822,.162,.364,.031,ink);
       h.box(u,.621,.838,.078,.336,.028,slate);
    }
 });
 mount(q,rackA,rackR,()=>{
    for(let i=0;i<6;i++){
       const u=(i-2.5)*.452;
       for(const s of S){
          q.box(u+s*.134,.632,.829,.026,.422,.041,brass);
          q.disk(u+s*.144,.856,.851,.019,.025,tin,metal,6);
          // Elongated bright scars just under each hinge.
          for(let j=0;j<3;j++)q.box(u+s*(.114+.015*j),.531+.026*sin(i+j),.855,.009,.15+.06*sin(2*i+j),.009,j%2?silver:0xc8936d)
       }
       q.lamp(u,.914,.841,.097,.023,.024,bone,.931)
    }
    q.box(0,1.212,.476,2.694,.047,.441,ink);
    for(let k=-22;k<=22;k++)q.box(k*.059,1.232,.476,.016,.045,.415,silver);
    for(let j=-3;j<=3;j++)q.disk(.439*j,2.317,.175,.016,.052,brass,metal,8);
    // Slotted drains beneath the hooks take the last drops from the gauntlets.
    q.box(0,1.855,.301,.041,1.08,.117,brass);
    for(const a of S)q.box(a*1.361,1.84,.296,.041,1.099,.074,copper)
 })
}
function gloves(q){
 const hide=0xc7713c,patch=0x793e27;
 for(const s of S){
    const u=s*.127;
    q.pipe([[u-.046,-.028,-.016],[u-.041,.061,.0],[u+.038,.061,.0],[u+.046,-.028,-.016]],.011,brass,metal,6,5);
    const center=u+s*.031;
    q.turn(u,-.09,.0,[[.023,.078],[.079,.078],[.068,.019],[.077,-.039],[.047,-.068]],hide,metal,10,'y');
    q.cylinder(u,-.046,.0,.083,.041,patch,metal,10);
    q.cylinder(u,-.081,.0,.076,.014,brass,metal,10);
    q.sphere(center,-.189,.014,.092,hide,metal,9,1.105,.71);
    q.sphere(center,-.183,.071,.062,patch,metal,9,1,.273);
    q.pipe([[u-s*.021,-.14,-.008],[u-s*.069,-.187,.024],[u-s*.081,-.258,.029]],.031,patch,metal,4,6,.025);
    for(let j=0;j<4;j++){
       const mid=center+s*(j-1.5)*.042,d=[.301,.337,.353,.315][j];
       q.pipe([[mid,-.217,.011],[mid+s*.007,-.27,.024],[mid+s*.014,-d,.043]],.025,hide,metal,4,6,.019);
       q.sphere(mid+s*.014,-d,.042,.021,patch,metal,7,.967,.971)
    }
    for(let j=0;j<3;j++)q.box(center+.034*(j-1),-.191,.089,.009,.067,.012,brass)
 }
}
function lid(q){
 const ocean=0x2785d9,edge=0x53b0f5;
 q.box(0,-.333,0,.797,.509,.065,ocean,grate);
 q.box(0,-.335,.029,.672,.398,.048,0x125697);
 q.box(0,-.573,.067,.842,.067,.064,edge);
 q.box(0,-.107,.063,.842,.061,.061,edge);
 for(const a of S){
   q.box(a*.381,-.337,.064,.053,.531,.061,edge);
   q.box(a*.29,-.339,.047,.073,.374,.044,ocean);
   q.box(a*.11,-.033,0,.037,.134,.032,brass);
 }
 q.box(0,.034,0,.262,.043,.044,copper);
 for(let i=-2;i<=2;i++)q.box(i*.09,-.333,.062,.037,.396,.039,ocean);
 for(let s of S)q.box(0,-.327+s*.106,.069,.668,.032,.041,ocean);
 q.box(-.136,-.42,.102,.271,.099,.023,ivory);
 for(let j=0;j<7;j++)q.box(-.212+.018*j,-.42,.119,.011,.072,.014,iron);
 q.box(-.039,-.421,.122,.041,.066,.013,patina);
 // A few broken salt-leaf stems are still trapped in the bottom channel.
 for(let j=0;j<5;j++){
    const x=.174+.04*j,s=j%2?1:-1;
    q.pipe([[x,-.552,.085],[x+s*.034,-.486,.122],[x+s*.067,-.461,.175]],.013,0x9bc05f,metal,4,5,.009);
    const p=[x+s*.067,-.461,.175],u=[x+s*.132,-.364+.066*sin(j),.253];
    q.tri(p,[x+s*.144,-.48,.226],u,0x80c36c,9);
    q.tri(p,[x+s*.055,-.406,.217],u,0x477f36,9)
 }
}

function receipts(kit,h,q){
 hooks(h,q);
 function make(label,fn){
   const v=new Press();fn(v);
   return kit.add(v,'Turn 12 · '+label,Infinity,false,{moving:true})
 }

 // A common drawbar lifts all six handles on each arrival, then settles
 // back one notch. The slotted faces and wear marks stay stationary.
 const bar=make('lock rail',q=>{
    q.box(0,.405,.89,2.549,.037,.059,copper);
    for(let j=0;j<6;j++){
       const u=(j-2.5)*.452;
       q.disk(u,.608,.865,.113,.071,copper,metal,9);
       q.disk(u,.608,.907,.084,.018,tin,metal,10);
       q.box(u,.515,.904,.043,.256,.055,brass);
       q.box(u,.648,.934,.062,.197,.061,brass);
       q.box(u,.677,.973,.026,.089,.023,ivory)
    }
 });
 bar.position.set(...point(rackA,rackR));
 bar.rotation.y=PI+rackA*deg;

 const gauntlets=make('west gloves',gloves),crate=make('blue lid',lid);
 const drop=make('drip',o=>o.sphere(0,0,0,.012,lit(sky,1.101),light,6,2.47,1));
 for(const o of [gauntlets,crate,drop]){o.visible=false;o.rotation.y=PI+rackA*deg}
 const parts={[crew]:gauntlets,[produce]:crate};
 return (distance)=>{
    bar.visible=distance<=72;
    if(distance>72){gauntlets.visible=crate.visible=drop.visible=false;return}
    const st=kit.api.shift.read();
    const age=st.time-unload-(st.arrivals-1)*seconds;
    const u=st.arrivals?min(1,max(0,age/.652)):1;
    const rise=u<.383?u/.383:1-(u-.383)/.617;
    bar.position.y=Y+.05*st.arrivals+.112*rise*rise*(3-2*rise);

    for(const what of [crew,produce]){
       const obj=parts[what],early=st.first===what,rank=early?1:2;
       obj.visible=st.arrivals>=rank;
       if(!obj.visible){if(what===crew)drop.visible=false;continue}
       const slot=early?slotU:-slotU,[x,z]=project(rackA,rackR,slot,.427);
       const dt=st.time-unload-(rank-1)*seconds;
       obj.position.set(x,Y+2.17,z);
       obj.rotation.z=what===crew?.016*sin(dt*1.52)-.034:.021;
       if(what===crew){
          const d=dt/1.387;
          const u=(d-Math.floor(d))/.228;
          drop.visible=distance<23&&dt>=0&&dt<21.22&&u<1;
          if(drop.visible){
             const [X,Z]=project(rackA,rackR,slot-.201,.468);
             drop.position.set(X,Y+1.801-.556*u*u,Z)
          }
       }
    }
 }
}

// Two depot vests hang from the brass rack, clear of the parcel stack.
// Shoulder shapes narrow around the neck and underarms. The two fronts
// fold independently over a continuous back, with a hem and sewn tape.
function vest(q,x,h,c,seed){
 const y=1.753;
 const colors=[c,0xefd79d,0xdbc17c];
 const mix=(a,b,u)=>a+(b-a)*u;
 const profile=t=>{
    const notch=t<.16?.178+.034*t/.16:t<.319?.212+.02*(t-.16)/.159:.232-.021*sin((t-.319)*5.303);
    return [t<.34?.071-.063*t/.34:.011+.007*sin(14*t),notch]
 };
 for(const s of S){
   const arm=[x+s*.178,y-.046,-.016];
   q.trim([x,1.845,-.124],arm,.021,0xcb9152);
   q.trim(arm,[x+s*.116,1.644,-.002],.016,tin);
   const p=(t,u,side=1,offset=0)=>{
     const [a,b]=profile(t);
     const fold=.016*cos(16*u+seed+1.83*t)+.011*cos(8*u+seed*.51-3*t);
     const u0=mix(a,b,u);
     return [x+s*u0-.017*t, y-h*t-.043*(1-t)*u+.011*t*sin(13*u),.041+fold+side*(.075+.012*t+offset)]
   };
   const cuts=[0,.13,.256,.441,.643,.777,.889,1];
   for(const f of S)for(let j=0;j<8;j++)for(let k=0;k<cuts.length-1;k++){
      const u=cuts[k],v=cuts[k+1],t=j*.125,b=t+.125;
      q.q(p(t,u,f),p(t,v,f),p(b,v,f),p(b,u,f),c,5)
   }
   for(const t of [0,1])for(let k=0;k<cuts.length-1;k++)q.q(p(t,cuts[k]),p(t,cuts[k+1]),p(t,cuts[k+1],-1),p(t,cuts[k],-1),c,5);
   for(let j=0;j<8;j++){
       const a=j/8,b=(j+1)/8;
       q.q(p(a,.441,1,.006),p(a,.643,1,.006),p(b,.643,1,.006),p(b,.441,1,.006),colors[1],5);
       for(const k of [0,1]){
          if(k===1&&j<3)continue;
          q.q(p(a,k,-1),p(a,k),p(b,k),p(b,k,-1),c,5)
       }
       q.q(p(a,0,1,.004),p(a,.042,1,.004),p(b,.042,1,.004),p(b,0,1,.004),0x8c553b,5)
   }
   for(const [t,i] of [[.749,1],[.854,2]])for(let k=0;k<cuts.length-1;k++){
       const u=cuts[k],v=cuts[k+1];
       q.q(p(t,u,1,.014),p(t,v,1,.014),p(t+.055,v,1,.014),p(t+.055,u,1,.014),colors[i],5)
   }
   q.box(x+s*.132,y-.337,.145,.109,.092,.042,c,5);
   q.box(x+s*.132,y-.291,.163,.109,.02,.022,copper);
   q.disk(x+s*.132,y-.308,.166,.012,.019,brass,metal,7)
 }
 q.trim([x,1.802,-.125],[x,1.862,-.123],.019,silver);
 q.q([x-.091,y,-.042],[x+.091,y,-.042],[x+.057,y-.353,-.051],[x-.069,y-.353,-.051],c,5)
}

// The delivery trolley holds parcels smaller than a produce crate.
function smallCart(kit,h,q){
 const at=22,r=13.546;
 mount(h,at,r,()=>{
   h.box(0,.236,.03,1.861,.098,.836,iron);
   h.box(0,.29,.03,1.832,.063,.821,sage);
   h.box(0,.332,.379,1.806,.056,.073,copper);
   for(const s of S){
      h.box(s*.885,.384,.051,.057,.273,.851,brass);
      h.trim([-.791,.307,s*.31],[-1.08,1.194,s*.31],.056,brass);
      h.trim([-.337,.273,s*.31],[-.876,.572,s*.31],.042,tin);
      for(const d of S){
        const x=s*.691,z=d*.331;
        h.disk(x,.11,z,.127,.081,ink,metal,12);
        h.disk(x,.11,z+d*.033,.079,.047,slate,metal,10);
        h.disk(x,.11,z+d*.053,.041,.037,brass,metal,8)
      }
   }
   h.box(-1.08,1.191,0,.081,.082,.662,oak,timber);
   for(const [x,y,z,w,H,d,c] of [[-.41,.55,.006,.722,.475,.511,0xaa7848],[.301,.515,.008,.63,.397,.619,0x6b4231],[-.426,.89,.024,.599,.217,.479,0xb5794b]]){
      h.box(x,y,z,w,H,d,c,timber);
      h.box(x,y+H*.5,z,w+.021,.036,d+.021,0xbd8c61);
      for(const k of S)h.box(x+w*.32*k,y+.006,z,.028,H+.054,d+.034,patina);
      h.box(x+w*.034,y+.026,z+d*.5,.235,.137,.027,ivory)
   }
   for(const s of S){
      h.box(s*1.344,1.272,-.263,.094,1.719,.116,tin);
      h.box(s*1.354,2.115,-.254,.136,.178,.193,copper)
   }
   h.box(0,2.101,-.284,2.816,.101,.156,brass)
 });
 mount(q,at,r,()=>{
   for(const [x,y,z] of [[-.389,.571,.281],[.331,.538,.331],[-.394,.901,.280]]){
      for(let i=0;i<6;i++)q.box(x-.079+i*.021,y,z,.01,.089,.013,iron);
      q.box(x+.058,y,z,.061,.091,.031,copper)
   }
   for(let j=0;j<8;j++){
      const x=(j-3.5)*.332;
      q.box(x,1.984,-.218,.041,.217,.049,brass);
      q.trim([x,1.877,-.217],[x,1.79,-.049],.036,copper);
      q.box(x,1.849,-.041,.038,.136,.046,brass)
   }
   vest(q,.498,.679,0xbe4e2e,3.4);
   vest(q,-.167,.604,patina,1.7)
 });
 kit.shadow(...flat(at,r),1.25,.664,-at*deg,.822)
}


// A single sweep takes one real round trip, with north and south at the
// poles. The little brass pointer and the rider both follow the train
// clock. Stepping through phases of the planet cannot turn the pointer.
function cycleDial(kit,h,q){
 const a=22,r=13.593,cy=4.182;
 mount(h,a,r,()=>{
    h.box(0,cy,-.184,3.779,.337,.297,iron);
    for(const s of S)for(let j=-1;j<=1;j++){
       h.box(s*(1.314-.063*j),cy+.117*j,.018,.884-.184*j,.058,.128,brass);
       h.lamp(s*(1.294-.063*j),cy+.117*j,.087,.881-.174*j,.029,.021,j===0?bone:mint,j?1.01:1.617)
    }
    h.disk(0,cy,0,1.046,.314,iron,metal,44);
    h.band(0,cy,.149,.899,1.017,.079,brass,metal,44);
    h.disk(0,cy,.181,.91,.058,night,metal,48);
    h.band(0,cy,.199,.796,.871,.044,sage,metal,48);
    h.disk(0,cy,.314,.076,.096,brass,metal,16);
    h.disk(0,cy,.372,.038,.03,opal,light,14);
    write(h,'N',0,cy+.531,.218,.139,.18,.031,luma);
    write(h,'M',0,cy-.531,.218,.164,.174,.03,opal);
    for(let j=0;j<30;j++){
       const t=PI*.5-j*PI/15,bold=j%5===0;
       h.radial(0,cy,.232,t,bold?.669:.733,.844,bold?.047:.018,.033,j<7||j>=23?luma:opal,light)
    }
 });
 mount(q,a,r,()=>{
    for(let j=0;j<12;j++){
       const t=j*PI/6;
       q.disk(.957*sin(t),cy+.957*cos(t),.201,.028,.037,iron,metal,8);
       q.disk(.957*sin(t),cy+.957*cos(t),.217,.014,.02,silver,metal,6)
    }
    for(let j=0;j<2;j++){
       const t=PI*.5+j*PI;
       for(const s of S)q.arc(0,cy,.243,.613,.01,t+s*.229,t+s*1.373,j?brass:patina,metal,8)
    }
 });
 const v=new Press();
 v.segment([0,-.226],[0,.707],0,.066,.049,brass,metal,.036);
 v.segment([0,.024],[0,.702],.035,.041,.036,lit(pearl,1.579),light,.026);
 v.disk(0,.69,.045,.042,.041,lit(ivory,1.641),light,8);
 const dial=kit.add(v,'Turn 12 · minute hand',Infinity,false,{moving:true});
 const [x,z]=project(a,r,0,.284);
 dial.position.set(x,Y+cy,z);
 dial.rotation.y=PI+a*deg;
 return (time,visible)=>{
   dial.visible=visible;
   if(visible)dial.rotation.z=-(time%seconds)*PI*2/seconds
 }
}


// The two inlays read in opposite directions. A pair of small forward
// chevrons catches the eye at the bend before the ramp enters view.
function arrows(h){
 for(const a of [5,46,86])for(const side of S){
   const radius=9.82+1.294*side;
   mount(h,a,radius,()=>{
     for(const t of [-.143,.143])for(const wing of S){
        const p=[t-.118*side,0],q=[t+.065*side,wing*.235];
        h.strip(p,q,.007,.011,.094,iron);
        h.strip(p,q,.016,.01,.05,lit(side>0?mint:bone,.847),light)
     }
   })
 }
}

export function linePorch(kit){
 const h=new Press(),q=new Press(),g=new Press();
 frame(kit,h,q,g);
 arrows(q);
 benches(kit,h,q);
 smallCart(kit,h,q);
 const ticket=fare(kit,h,q),store=receipts(kit,h,q),dial=cycleDial(kit,h,q);
 kit.add(h,'Turn 12 · outside the curve');
 kit.add(q,'Turn 12 · brackets',90);
 kit.add(g,'Turn 12 · rib lights',300,true);
 kit.changes.push((t,p,cam)=>{
   const d=hypot(p.x+94.5,p.y-6.9,p.z+585.617)*(cam.userData.lodScale||1);
   ticket(kit.api.shift.names,d<125);
   dial(kit.api.shift.time,d<165);
   store(d)
 })
}
