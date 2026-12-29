// West return shop, built into the same measured plinth. The pneumatic line
// once used for stamping empty rack tags now puts bends in seat frames.
import {Press,ink,slate,iron,tin,brass,copper,silver,ivory,light,timber,metal,grate,lit,tau,either as S} from './north-engine.js';
import {scales} from './weigh-plan.js';
import {sign} from './north-type.js';
import {stream} from './north-plan.js';
const {sin,cos,PI,hypot}=Math;
const {floor:F,north:N}=scales;
const W=-232.114,coral=0xcb5930,burgundy=0x672836,blue=0x31596e,sea=0x2f7170,pine=0x193f46,navy=0x1f2c3d;
const oak=0x62302b,lightOak=0xb76239,cream=0xe1c9a1,gold=0xe2a256,pale=0xffe5b6,hot=0xffa757,mint=0x8de9dd;
const bolt=(g,x,y,z,r=.022,c=brass)=>g.disk(x,y,z,r,r*1.38,c,metal,6);
const place=(h,d,x,y,z,a,draw)=>h.place(x,y,z,a,()=>d.place(x,y,z,a,()=>draw(h,d)));
function wall(h,d){
  h.box(0,1.936,.074,29.748,3.872,.228,pine,grate);
  h.box(0,.313,.282,29.756,.626,.424,navy);
  for(let y of [.132,.695,3.084,3.886])h.box(0,y,.257,29.803,.121,.283,y<.4?iron:copper);
  for(let s of S)for(let i=0;i<=1;i++){
     const x=s*(i?14.793:5.93);
     h.box(x,2.126,.463,.204,4.231,.903,ink);
     h.box(x,2.054,.944,.3,4.053,.158,coral);
     h.box(x,2.152,1.055,.161,3.337,.066,brass);
     h.lamp(x,2.209,1.098,.057,2.682,.032,pale,1.561);
     h.box(x,.305,1.01,.346,.61,.305,iron);
     for(let y of [.712,2.898,3.772])h.box(x,y,.846,.426,.14,.733,tin)
  }
  for(let [x,w] of [[-10.36,8.366],[0,11.544],[10.36,8.366]]){
    h.box(x,3.217,.588,w,1.022,.719,navy,grate);
    for(let i=0;i<3;i++){
       const y=3.127+.253*i;
       h.cylinder(x,y,.919,.078,w-.044,i===0?coral:i===1?pine:copper,metal,10,'x');
       for(let s of S)for(let j=1;j<4;j++){
          d.cylinder(x+w*s*(.491-.143*(j-1)),y,.919,.092,.111,brass,metal,10,'x')
       }
    }
    for(let s of S){
       const u=x+s*w*.424;
       h.trim([u,3.982,.931],[u,3.314,2.786],.077,brass);
       h.box(u,3.286,1.929,.148,.131,2.473,iron)
    }
    h.box(x,3.204,2.977,w-.081,.278,.265,pine);
    h.box(x,3.055,2.976,w-.054,.061,.373,copper);
    for(let i=-1;i<=1;i++)h.lamp(x+i*w*.32,3.029,2.982,w*.279,.073,.298,i?mint:ivory,1.352);
    for(let i=-6;i<=6;i++)d.box(x+i*w*.073,3.224,3.119,.089,.158,.053,brass)
  }
}
function returnSeat(h,d,x,y,z,open){
  // The seat pan folds up around the cross pin at y=.458. The two
  // matching side frames stay vertical when the seat is stowed.
  h.place(x,y,z,0,()=>{
    for(let s of S){
       h.trim([s*.277,.042,-.221],[s*.277,1.111,-.285],.056,tin);
       h.box(s*.277,.485,-.221,.082,.288,.151,iron);
       h.box(s*.277,.051,-.214,.123,.102,.211,brass);
       h.trim([s*.258,.432,-.175],[s*.258,open?.089:.838,open?.31:-.092],.04,brass)
    }
    h.box(0,.936,-.273,.521,.308,.091,burgundy,timber);
    h.box(0,1.097,-.26,.518,.036,.092,lightOak,timber);
    h.cylinder(0,.441,-.154,.046,.733,brass,metal,8,'x');
    for(let i=0;i<4;i++){
       const v=.056+.114*i;
       h.box(0,.467+(open?0:v),-.121+(open?v:0),.493,open?.061:.102,open?.103:.061,open?lightOak:oak,timber)
    }
    if(open)h.box(0,.532,.094,.461,.058,.389,0x993d37,5)
  });
  for(let s of S){
    d.cylinder(x+s*.361,y+.441,z-.154,.027,.037,s>0?tin:slate,metal,6,'x');
    bolt(d,x+s*.161,y+.96,z-.21)
  }
}
function racks(h,d){
  const x=10.346;
  h.box(x,.166,1.172,8.301,.326,1.627,iron,grate);
  for(let s of S){
    h.box(x+3.901*s,1.683,.954,.124,2.987,1.303,blue,grate);
    h.box(x+3.901*s,1.683,1.615,.199,2.972,.116,coral)
  }
  for(let j=0;j<2;j++){
    const y=.377+j*1.321;
    h.box(x,y,1.132,7.898,.112,1.291,slate);
    h.box(x,y+.038,1.742,7.921,.055,.171,brass);
    for(let i=0;i<6;i++){
       const t=x+(i-2.5)*1.208;
       h.box(t,y+.534,.434,.927,.935,.269,iron,grate);
       h.box(t,y+.123,.879,.741,.122,.823,oak,timber);
       returnSeat(h,d,t,y+.166,1.196,!j&&i%3!==2);
       d.lamp(t,y-.033,1.793,.183,.031,.069,j?hot:mint,.978);
       for(let e of S)d.box(t+e*.451,y+.519,.674,.037,.907,.053,tin)
    }
  }
  h.box(x,.104,2.219,7.778,.157,.371,ink);
  for(let s of S){
     const x0=x+3.682*s;
     h.box(x0,.59,2.317,.118,1.168,.121,gold);
     h.box(x0,.095,2.317,.362,.19,.362,tin);
     h.cylinder(x0,1.141,2.317,.11,.163,lit(hot,1.333),light,8)
  }
  for(let i=-11;i<12;i++)d.segment([x+i*.321-.06,.076],[x+i*.321+.06,.17],2.414,.078,.013,gold);
  // A shallow tubular guard separates the workshop from the aisle.
  for(let j=0;j<2;j++)h.cylinder(x,.51+.52*j,2.317,.031,7.358,brass,metal,8,'x')
}

function tools(h,d,r){
  const x=-10.451;
  h.box(x,1.865,.466,7.563,1.943,.186,iron,grate);
  h.box(x,1.041,1.156,7.88,.148,1.452,oak,timber);
  h.box(x,1.129,1.122,7.812,.067,1.551,lightOak,timber);
  for(let s of S){
    h.box(x+2.738*s,.531,1.12,1.856,.901,1.332,pine);
    for(let i=0;i<4;i++){
       h.box(x+2.738*s,.189+i*.223,1.808,1.699,.189,.071,blue);
       d.box(x+2.738*s,.221+i*.223,1.885,.426,.047,.081,brass);
       for(let j of S)d.disk(x+2.738*s+.54*j,.19+i*.223,1.857,.039,.04,iron,metal,8)
    }
    h.box(x+3.592*s,2.251,.799,.129,1.156,.599,copper)
  }
  h.box(x,2.866,.859,7.837,.131,.972,slate);
  h.lamp(x,2.792,1.167,7.317,.049,.139,pale,1.622);
  h.box(x,.242,1.112,7.141,.094,1.064,slate);
  for(let i=-8;i<=8;i++){
    // Hammers, double ended spanners and copper handles on steel hooks.
    const u=x+i*.393,A=1.738+.193*r(),l=.274+r()*.179;
    d.box(u,2.573,.672,.036,.144,.246,gold);
    if((i+9)%3===0){
       d.box(u,A,.666,.086,.478,.156,lightOak,timber);
       d.box(u,A+.335,.663,.058,.312,.11,tin);
       h.box(u,A+.527,.711,.333,.124,.134,silver);
       d.box(u-.145,A+.527,.716,.047,.154,.157,brass)
    }else{
       h.segment([u-.077,A-.041],[u,A+l],.667,.068,.077,tin);
       d.ring(u,A+l+.081,.667,.082,.025,silver,metal,10,4);
       d.arc(u-.077,A-.092,.667,.071,.024,-PI*.215,PI*1.37,brass,metal,10)
    }
  }
  // Machinist's vise, strip of loose rivets and a pair of worn work lamps.
  for(let s of S){
     const u=x+3.159*s;
     h.cylinder(u,1.234,1.441,.179,.157,iron);
     h.box(u,1.412,1.419,.298,.203,.333,coral);
     h.box(u+.163*s,1.483,1.419,.156,.172,.349,tin);
     d.cylinder(u+.237*s,1.362,1.421,.041,.597,silver,metal,10,'x');
     d.cylinder(u+.494*s,1.374,1.421,.02,.346,brass);
     const m=x+2.002*s;
     h.cylinder(m,1.217,1.141,.24,.074,ink,metal,10);
     h.trim([m,1.199,1.146],[m+.188*s,1.85,1.21],.047,brass);
     h.trim([m+.188*s,1.85,1.21],[m-.387*s,2.012,1.529],.056,tin);
     h.turn(m-.387*s,1.923,1.529,[[.059,.124],[.157,.047],[.183,-.06],[.212,-.122]],coral,metal,12,'y');
     h.cylinder(m-.387*s,1.808,1.529,.192,.029,lit(pale,1.561),light,10)
  }
  for(let i=0;i<6;i++){
      const u=x+(i-2.5)*.395;
      if(i===4)continue;
      h.box(u,.497,1.149,.34,.398,.868,i%2?burgundy:coral);
      h.box(u,.545,1.593,.232,.034,.058,brass);
      d.cylinder(u,1.203,1.46,.073,.068,cream,metal,8)
  }
  for(let j=0;j<3;j++){
      const a=j*.24;
      h.profile(x+.13*j,1.194+j*.043,1.09,1.021,.041,.632,j===2?cream:oak,timber,a)
  }
}
function base(h,d){
  h.box(0,.247,1.874,10.744,.494,2.577,ink,grate);
  h.box(0,.553,1.878,10.754,.139,2.611,sea);
  h.box(0,.627,1.875,10.598,.069,2.471,brass);
  for(let i=-4;i<=4;i++){
     h.box(i*1.131,.289,3.178,1.036,.312,.057,pine);
     for(let s of S)bolt(d,i*1.131+.455*s,.294,3.228,.033)
  }
  for(let s of S){
     h.box(4.244*s,1.507,1.606,1.477,1.783,1.704,pine);
     h.box(4.244*s,2.304,1.617,1.679,.248,1.915,brass);
     h.box(4.244*s,1.471,2.526,1.289,1.27,.169,blue);
     for(let i=0;i<7;i++)h.box(4.244*s,1.059+i*.116,2.636,1.111,.048,.085,ink);
     h.cylinder(4.244*s,2.461,1.599,.244,.292,iron,metal,12);
     h.cylinder(4.244*s,2.713,1.599,.191,.247,lit(hot,1.687),light,12);
     for(let a of [2.591,2.848])h.cylinder(4.244*s,a,1.599,.214,.059,brass,metal,12);
     h.trim([s*3.552,.761,1.984],[s*2.107,1.864,1.874],.292,blue);
     h.box(s*2.719,1.513,1.391,.223,1.81,.592,tin);
     for(let u of [2.39,3.174]){
        h.cylinder(s*u,1.788,1.172,.191,2.184,coral,metal,12);
        h.cylinder(s*u,2.461,1.172,.222,.168,brass,metal,12)
     }
     const x=s*1.221;
     h.disk(x,1.807,1.371,1.056,.527,iron,metal,32);
     h.band(x,1.807,1.736,1.038,1.176,.293,sea,metal,36);
     h.ring(x,1.807,1.877,1.075,.044,brass,metal,38,6);
     h.box(x,.757,1.531,1.774,.22,1.437,pine);
     for(let i=0;i<12;i++){
        const t=i*PI/6;
        bolt(d,x+1.122*cos(t),1.807+1.122*sin(t),1.902,.024,cream)
     }
     h.box(s*3.868,.994,3.184,.163,.999,.169,gold);
     h.box(s*3.868,1.483,3.152,.186,.076,.183,ink)
  }
  h.box(0,.846,2.623,7.591,.286,.645,slate,grate);
  h.box(0,.983,2.689,7.574,.056,.561,silver);
  h.box(0,.795,2.961,7.581,.087,.057,copper);
  for(let j=-16;j<=16;j++)d.box(j*.227,.986,2.99,.063,.093,.131,iron);
  for(let i=0;i<2;i++)h.cylinder(0,.73+i*.702,3.202,.043,7.778,brass,metal,12,'x');
  // Inner edge of a travelling shoe: 2.30055 - .3095. The stops
  // face it from the centre, leaving over 6 cm at the shortest stroke.
  for(let s of S){
      h.cylinder(s*1.831,1.209,2.776,.089,.396,brass,metal,10);
      h.box(s*1.831,1.291,2.79,.169,.151,.296,pine)
  }
}
function die(g,s){
   g.band(0,0,.0,.757,.979,.23,copper,metal,32);
   g.ring(0,0,.113,.938,.04,gold,metal,36,6);
   g.ring(0,0,.116,.77,.027,lit(s<0?hot:mint,1.191),light,36,5);
   g.disk(0,0,.027,.237,.34,tin,metal,18);
   g.disk(0,0,.187,.177,.112,brass,metal,14);
   for(let i=0;i<8;i++){
      const a=tau*i/8;
      g.radial(0,0,.0,a,.166,.863,.184,.204,i%2?sea:blue,metal,.126);
      bolt(g,.842*cos(a),.842*sin(a),.15,.049)
   }
   g.disk(.534,0,.084,.143,.206,coral,metal,12);
   g.disk(.534,0,.236,.083,.17,silver,metal,12)
}

const axle=1.807,pin=.534,length=1.752,track=1.243;
export function linkage(time,s){
  // A proper slider–crank: pin, tie rod and ram follow their own axes.
  const a=(s<0?1:-1)*time*tau/9.637+(s<0?0:2.074);
  const x=1.221*s+pin*cos(a),y=axle+pin*sin(a);
  const dy=track-y,dx=s*Math.sqrt(length*length-dy*dy);
  return {a,x,y,u:x+dx,b:Math.atan2(dy,dx)}
}
function moving(kit){
   const pairs=[];
   for(let s of S){
      const part=(name,draw)=>{
         const g=new Press();draw(g);
         return kit.add(g,'Return works · '+name,Infinity,false,{moving:true})
      };
      const wheel=part('eccentric',g=>die(g,s));
      wheel.position.set(W+s*1.221,F+axle,N+1.896);
      const bar=part('connecting rod',g=>{
         g.segment([.034,0],[length,0],0,.129,.122,brass,metal,.209);
         for(let x of [0,length]){
            g.disk(x,0,0,.136,.177,navy,metal,14);
            g.disk(x,0,.093,.089,.115,coral,metal,12);
            bolt(g,x,0,.175,.061,tin)
         }
      });
      const slide=part('sliding jaw',g=>{
         g.box(0,0,.271,.474,.376,.547,coral);
         g.box(0,-.196,.269,.619,.057,.599,silver);
         g.box(0,.144,.315,.287,.181,.467,pine);
         g.disk(0,0,-.007,.115,.185,iron);
         g.lamp(0,.053,.557,.346,.044,.043,s<0?hot:mint,1.048)
      });
      pairs.push({wheel,bar,slide,s})
   }
   kit.changes.push((t,p,c)=>{
      const near=hypot(p.x-W,p.z-N,p.y-F)*(c.userData.lodScale||1)<73&&p.z>N+.339&&p.y<10.335;
      for(const {wheel,bar,slide,s} of pairs){
         wheel.visible=bar.visible=slide.visible=near;
         if(!near)continue;
         const v=linkage(t,s);
         wheel.rotation.z=v.a;
         bar.position.set(W+v.x,F+v.y,N+2.23);bar.rotation.z=v.b;
         slide.position.set(W+v.u,F+track,N+2.342)
      }
   })
}
function fitter(kit){
   const x=W-10.153,z=N+2.162;
   const jig=new Press(),driver=new Press();
   // A frame lies in a small brass clamp below the assembler's left palm.
   const at=t=>{
     const grip=(1+sin(t*1.849))*.5,pause=(.5+.5*cos(t*.681))**5;
     const bend=.11+.19*grip+.79*pause;
     return {grip,pause,bend}
   };
   const J=[x+.06,F+1.291,z-.522];
   jig.place(...J,0,()=>{
      jig.box(0,-.046,-.081,.689,.078,.345,pine);
      for(let s of S){
         jig.cylinder(.277*s,.008,-.044,.037,.116,brass,metal,10);
         jig.cylinder(.277*s,.076,-.037,.039,.428,copper,metal,9,'z');
         jig.box(.277*s,.067,.137,.062,.041,.139,lightOak,timber)
      }
      jig.cylinder(0,.069,-.206,.037,.553,tin,metal,9,'x');
      jig.disk(0,.0,.04,.094,.072,gold,metal,12)
   });
   driver.cylinder(0,0,.0,.023,.173,silver,metal,10,'z');
   driver.disk(0,0,.097,.079,.046,iron,metal,14);
   driver.segment([0,0],[.32,0],.099,.042,.036,coral,metal,.081);
   driver.segment([.182,0],[.279,0],.099,.066,.053,oak,timber);
   driver.disk(.313,0,.099,.042,.06,brass,metal,10);
   kit.add(jig,'Return works · hand fixture',34);
   const spanner=kit.add(driver,'Return works · ratchet wrench',Infinity,false,{moving:true});
   spanner.position.set(...J);
   kit.changes.push((t,p,c)=>{
      spanner.visible=hypot(p.x-x,p.y-F,p.z-z)*(c.userData.lodScale||1)<32&&p.z>N&&p.y<F+5.56;
      if(spanner.visible)spanner.rotation.z=at(t).bend
   });
   kit.api.seated.push({name:'Sera',role:'装配工',style:1,private:true,fixed:true,noBlock:true,
      x,y:F+.012,z,yaw:PI,returnWorks:true,
      work(t,s){
        const {bend,grip}=at(t),guide=[s*.367,-.936,-.39];
        return s>0?[J[0]-.271,J[1]+.091+.013*grip,J[2]+.139,.734,guide]:
          [J[0]+.222*cos(bend),J[1]+.222*sin(bend)+.021,J[2]+.152,.826,guide]
      },
      sample(t){
         const pause=(.5+.5*cos(t*.681))**5;
         this.lookYaw=.051*sin(t*.771)+.675*pause;
         this.lookPitch=.51+.031*cos(t*1.849)-.431*pause;
         this.act='idle';this.stride=this.speed=0
      }})
}
export function returnWorks(kit){
   const h=new Press(),d=new Press(),r=stream(46593);
   place(h,d,W,F,N,0,()=>{
      wall(h,d);base(h,d);tools(h,d,r);racks(h,d);
      for(let s of S){
        h.box(s*5.432,1.411,2.596,.271,2.791,.271,blue);
        h.lamp(s*5.432,1.689,2.744,.063,1.657,.039,mint,.849);
        h.trim([s*5.431,2.621,2.611],[s*4.987,3.139,2.947],.118,brass)
      }
      sign(h,'seatworks',0,3.485,3.217,3.576,0,1.18,iron,brass)
   });
   kit.solid(W,N+1.68,11.899,3.418,.371,'Return works · bending mill');
   kit.solid(W-10.376,N+.975,9.048,2.081,.385,'Return works · assembly');
   kit.solid(W-10.153,N+2.182,1.018,.762,.371,'Return works · attendant');
   kit.solid(W+10.376,N+1.221,9.048,2.536,.365,'Return works · rack');
   for(let i=-1;i<=1;i++){
      kit.shadow(W+i*10.34,N+1.583,6.804,2.819,.0,.957);
      kit.pool(W+i*10.34,N+2.516,i?mint:hot,5.318,3.782,.61)
   }
   kit.add(h,'Return works · west machine shop',116);
   kit.add(d,'Return works · fixed tools',44);
   fitter(kit);moving(kit)
}
