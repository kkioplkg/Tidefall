import {Press,lit,metal,timber,paving,concrete,light,clear,grate,ink,slate,iron,tin,ivory,brass,copper,pearl,either,tau} from './north-engine.js';
import {pavilion,datum as Y,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,hypot,PI,min,max,abs}=Math;
const {x:X,z:Z}=pavilion;
const walnut=0x623527,edge=0xbd7956,teal=0x276467,mist=0x9bebe3,marine=0x143947,sun=0xffc370;
const hues=[0xff9156,0xffb754,0xffd27a,0xffdfb7,0xa1ffda,0x7edef9,0x7ba8ff,0xd7b8ff];
const offset=(u,v)=>[X+u,Z+v];
const base=(u,h,v)=>[X+u,Y+h,Z+v];
const arc=(a,r,h)=>base(sin(a)*r,h,cos(a)*r);
function floorMarks(h,d){
 // Two dozen fan-shaped pieces of stone, cut to the radius of the roof.
 // The four outward bands are broken around actual entrances.
 const N=48;
 for(let j=0;j<N;j++){
   const a=tau*j/N,b=tau*(j+1)/N;
   const sector=(r,R,y,c,k=metal,o=.001)=>{
      h.q(arc(a+o,r,y),arc(a+o,R,y),arc(b-o,R,y),arc(b-o,r,y),c,k)
   };
   sector(.023,4.824,.031,j%2?0x324049:0x354351,concrete);
   sector(4.831,8.708,.034,j%2?0x554343:0x574748,timber);
   sector(8.735,10.612,.03,j%3?0x435456:0x475954,paving);
   for(const r of [3.41,4.74,8.351,8.719,10.417])sector(r,r+.065,.041,brass,metal,0);
   if(j%4===0||j%4===3)sector(8.43,8.504,.046,lit(j%8>3?mist:ivory,1.618),light);
   d.trim(arc(a,2.323,.044),arc(a,j%4?2.863:3.311,.044),.026,brass);
   for(let k=0;k<4;k++){
      const p=a+(k+.5)*tau/(4*N);
      d.trim(arc(p,3.573,.048),arc(p,3.623+.775*(.5+.5*sin(p*15+.91*sin(3*p)))*(.62+.34*cos(4*p)),.048),.022,k===1&&j%2?lit(sun,1.612):tin,k===1&&j%2?light:metal)
   }
   if(j%4===2){
      d.cylinder(...arc(a,9.738,.036),.134,.024,brass,metal,12);
      d.cylinder(...arc(a,9.738,.054),.083,.023,lit(mist,1.322),light,12)
   }
 }
 h.cylinder(X,Y+.052,Z,.577,.068,teal,metal,24);
 h.ring(X,Y+.065,Z,1.959,.023,lit(mist,1.097),light,56,5,'y')
}
const digits=['bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg'];
function number(d,k,x,y,z){
 const w=.032,r=.049;
 for(const bit of digits[k]){
    const n='afbgecd'.indexOf(bit),m=n%3;
    if(m===0)d.lamp(x,y+r*(1-n/3),z,.052,.011,.014,ivory,1.971);
    else d.lamp(x+(m===2?1:-1)*w,y+(n<3?.5:-.5)*r,z,.011,.039,.014,ivory,1.971)
 }
}
function bank(kit,h,d){
   const bars=[];
   const wing=u=>[.459*u,.129+.026*u*u];
   const crown=u=>3.281-.068*u+.141*cos(u*.722);
   const key=(u,y,v=0)=>{const [a,b]=wing(u);return base(a,y,b+v)};
   // The two brass end plates and their wooden rails support all eight
   // resonators, including the shorter ones tuned for the answer phrase.
   for(const s of either){
      const u=4.16*s,[x,z]=wing(u);
      h.cylinder(...base(x,.135,z),.317,.27,ink,grate,12);
      d.cylinder(...base(x,.275,z),.295,.047,brass,metal,12);
      h.trim(key(u,.291),key(u,crown(u)+.092),.182,copper);
      h.trim(key(u,.284,.086),key(u,crown(u)-.035,.086),.044,lit(mist,1.023),light);
      for(let k=0;k<3;k++)h.cylinder(...key(u,.917+k*.862),.161,.072,brass,metal,12);
      h.sphere(...key(u,crown(u)+.169),.168,brass,metal,10);
      h.trim(key(u,crown(u)+.311),key(u*.813,6.163,-1.799),.046,tin);
      h.trim(key(u*.813,6.163,-1.799),arc(s*2.386,2.585,8.544),.023,brass)
   }
   for(let j=0;j<18;j++){
      const a=j*.464-4.176,b=a+.464;
      h.beam(key(a,.815),key(b,.815),.166,.783,walnut,timber);
      const A=key(a,crown(a)),B=key(b,crown(b));
      h.beam(A,B,.193,.187,edge,timber);
      h.trim(key(a,crown(a)-.104,.036),key(b,crown(b)-.104,.036),.051,lit(ivory,1.448),light);
      for(const s of either){
         h.trim(key(a,.703,s*.267),key(b,.703,s*.267),.163,marine);
         d.trim(key(a,.761,s*.349),key(b,.761,s*.349),.041,brass)
      }
   }
   for(let j=0;j<8;j++){
      const u=j-3.5,[x,z]=wing(u),height=2.797-j*.121+.076*cos(.59*j);
      const ca=crown(u);
      const form=new Press(),lamp=new Press();
      const hue=hues[j],sunny=j<4;
      const r=.109-j*.0029;
      h.cylinder(...key(u,.442),.126,.884,j%2?iron:teal,grate,10);
      d.cylinder(...key(u,.074),.21,.073,brass,metal,10);
      h.cylinder(...key(u,.248),.159,.113,brass,metal,12);
      d.cylinder(...key(u,.316),.145,.032,lit(hue,1.093),light,12);
      const yaw=-.125*u;
      h.profile(X+x,Y+.836,Z+z,.383,.193,.564,teal,metal,yaw);
      h.profile(X+x,Y+.947,Z+z+.089,.267,.076,.321,brass,metal,yaw);
      h.profile(X+x,Y+.995,Z+z+.108,.244,.042,.287,lit(hue,.837),light,yaw);
      d.place(X+x,Y+.834,Z+z,yaw,()=>{d.box(0,0,.376,.234,.153,.046,ink);number(d,j,0,0,.401)});
      kit.solid(X+x,Z+z,.499,.841,.397,'Driftwood · key '+(j+1));
      const L=height-.998,t=L+.046;
      const hook=key(u,ca-.049);
      d.trim(hook,key(u,height+.123),.026,brass);
      d.trim(key(u,height+.081),key(u,1.047),.019,lit(mist,1.242),light);
      form.cylinder(0,-.5*L,0,r,L,sunny?0xb0734a:0x488b90,metal,14);
      form.cylinder(0,-.021,0,r+.036,.091,brass,metal,12);
      form.ring(0,.055,0,.061,.016,iron,metal,12,5);
      for(let i=0;i<5;i++){
         const b=-L*(.148+i*.108);
         form.cylinder(0,b,0,r+.004,.014,copper,metal,10)
      }
      form.cylinder(0,-.91*L,0,r+.017,.055,brass,metal,12);
      form.cylinder(0,-.944*L,0,r+.022,.034,lit(hue,1.634),light,12);
      form.cylinder(0,-L,0,r+.014,.065,ink,metal,12);
      form.cylinder(0,-t*.5,r*.811,.019,L*.747,lit(hue,.965),light,7);
      lamp.cylinder(0,-.5*L,0,r+.015,L*.812,lit(hue,2.834),light,14);
      lamp.cylinder(0,-.947*L,0,r+.026,.061,lit(hue,4.564),light,12);
      const pivot=kit.add(form,'Driftwood · tuned bar '+j,Infinity,false,{moving:true});
      const flare=kit.add(lamp,'Driftwood · glass reply '+j,Infinity,false,{moving:true});
      pivot.position.set(...key(u,height));
      flare.position.copy(pivot.position);
      bars.push({pivot,flare,yaw,j})
   }
   for(const s of either){
      const a=key(s*4.19,.337),b=key(s*4.19,.613);
      h.trim(a,key(s*2.5,.738),.14,slate);
      d.trim(b,key(s*2.5,.791),.043,brass)
   }
   return bars
}

// The clothes, names and personal rhythms stay consistent across visits.
// A manual note reaches the nearest listener first. The couple at the far
// bench answer one another after the last tone dies away.
const players=[
 ['Cleo',1,'旧船钟调音师','我老家的船只响四声。短的两下是问路，长的那声，是说我还在。'],
 ['Otto',6,'借琴的人','拇指往上走两格，再退一格。第一回我弹反了，我太太在对岸笑得直不起腰。'],
 ['Lien',4,'铆湾的休班邻居','西堤按下去没声音的那只键，我拿到这里修好了。试一试，一、二、四、三。'],
 ['Tess',3,'听琴的邻居','还没架桥的时候，我和姐姐隔着湖练。我们总抢同一拍。'],
 ['Vale',5,'听琴的邻居','在窗后敲两下杯子。她听见了，就知道我到家了。'],
 ['Hani',0,'第一排的熟客','我只听落在最后的那一下。风刚停的时候，整座亭子都像在吸气。']
];
function audience(kit,h,d,stage){
 let k=0;
 for(const [i,bench] of kit.api.benches.filter(b=>b.shell).entries()){
   const {x,z,a}=bench;
   const seats=[[-.687,.57],[-.084],[.142],[-.643,.577]][i];
   for(const t0 of seats){
      const id=k++,[name,style,role,line]=players[id];
      const paired=seats.length>1,sg=t0<0?1:-1;
      const u=x+cos(a)*t0+sin(a)*.048,v=z-sin(a)*t0+cos(a)*.048;
      const yaw=a+(paired?sg*.158:-.025);
      kit.api.seated.push({name,style,role,x:u,z:v,y:Y+.029,yaw,chair:.50,table:true,private:false,parkListener:true,
        voice:()=>line,within:p=>hypot(p.x-u,p.z-v)<2.7,
        sample(t){
           const {notes,hands,alive}=stage;
           const m=(t+i*4.71)%16.54;
           const cue=alive?max(0,...notes.map(q=>q.strength),...hands.map(q=>q.strength)):0;
           const hear=hands.length>.5||alive&&cue>.081;
           const chatting=paired&&!alive&&m>3.21&&m<11.44;
           this.lookYaw=chatting?.731*sg+.061*sin(t+i):.178*cos(t*.614+i);
           this.lookPitch=.14*cos(t*.5+id)-(hear?.206+.291*cue:.018);
           this.act=chatting&&((m<7.231)===(sg===1))?'talk':hear?'watch':'idle';
           this.beat=cue;
           return this
        },
        work(t,s){
          const tap=s===(id%2?1:-1);
          const beat=tap?this.beat:0;
          const sway=this.act==='talk'&&tap?.131+.064*sin(t*2.46):0;
          const f=.317+.041*sin(t*.799+id)+sway*.42;
          const w=s*(.166+.014*cos(t*.792+id));
          return [u+cos(yaw)*w+sin(yaw)*f,Y+.84+sway+.046*beat+.012*sin(t*.743+id),v+cos(yaw)*f-sin(yaw)*w,.11+beat*.53]
        }
      })
   }
   const end=i%2?1:-1;
   d.place(x,Y,z,a,()=>{
      const u=end*1.182;
      d.cylinder(u,.671,0,.081,.266,i%2?teal:edge,metal,10);
      d.cylinder(u,.817,0,.086,.043,ink,metal,10);
      d.cylinder(u,.633,0,.084,.035,lit(sun,.976),light,10);
      if(i===1||i===2){
        d.box(-end*.936,.633,.017,.412,.21,.286,i===2?walnut:teal,timber);
        d.arc(-end*.936,.741,.043,.107,.016,0,PI,brass,metal,10)
      }
   })
 }
}
export function windStage(kit){
 const h=new Press(),d=new Press(),rack=new Press();
 const blank=()=>({notes:[],hands:[],side:-1,alive:false,manual:false,elapsed:0,length:0,strikes:0,plays:0});
 const song=kit.api.harp={...blank(),hit:Array(8).fill(0),joined:-1e6,age:1e6,applause:0};
 floorMarks(h,d);
 const bars=bank(kit,h,d);
 audience(kit,h,d,song);
 // A pair of maker's plates face the lake and the descending station path.
 for(const s of either){
   sign(rack,'wind',X,Y+3.771,Z+.359*s,2.531,s===1?0:PI,1.764,ink,brass);
   rack.trim(base(s*.942,3.436,.141),base(s*.942,3.095,.141),.065,brass);
   const angle=PI*.5*s;
   rack.place(X+8.751*s,Y,Z,angle,()=>{
      rack.box(0,1.84,0,.374,3.59,.414,teal,grate);
      rack.box(0,3.721,0,.491,.131,.519,brass);
      rack.lamp(0,1.991,.194,.138,2.817,.065,ivory,1.37);
      rack.lamp(0,1.991,-.194,.138,2.817,.065,ivory,1.37)
   });
   kit.pool(X+8.751*s,Z,sun,5.38,6.25,.818)
 }
 for(let j=0;j<8;j++){
   const a=(j-3.5)*.168;
   const u=base(.46*(j-3.5),crownAt(j),.181);
   rack.trim(u,arc(a,2.561,8.511),.016,brass);
   rack.trim(arc(a,2.561,8.474),arc(a,5.321,8.218),.071,lit(hues[j],.744),light)
 }
 function crownAt(j){const u=j-3.5;return 3.281-.068*u+.141*cos(u*.722)}
 kit.add(h,'Driftwood · fan pavement and cedar board',239);
 kit.add(d,'Driftwood · brass inlay and key stops',66);
 kit.add(rack,'Driftwood · suspension wires',164);
 kit.pool(X,Z,mist,6.241,8.728,.511);
 let audio=null,counter=0;
 const normal=p=>hypot(p.x-X,p.z-Z)<=3.879&&p.y<8.72;
 const prop={id:'harp',listen:true,near:normal,inShell:p=>hypot(p.x-X,p.z-Z)<13.37,at:[X,Z+3.319],
    prompt:()=>song.side<0?'听风弦':song.side===2?'停琴':'换一段',
    use(t,engine){
       audio=engine;
       const live=audio.park?.read();
       if(live?.side===2){audio.park.listen(-1);counter=0;return ['风过亭檐，留下湖声']}
       const side=live&&live.side>=0?live.side+1:counter%3;
       audio.park?.listen(side);counter=(side+1)%3;
       const title=audio.park?.read().name;
       return [title?'风弦亭　·　'+title:'风弦亭　·　V 开启声音']
    },
    improv(engine){
       audio=engine;audio.park?.touch(!audio.park.manual);
       return !!audio.park?.manual
    },
    state(){return {side:song.side,active:song.alive,manual:song.manual,strikes:song.strikes,plays:song.plays,elapsed:song.elapsed,hit:song.hit.slice()}}
 };
 kit.api.local.push(prop);song.prop=prop;
 let pending=-1e6;
 kit.changes.push((t,p,camera,play)=>{
    const live=audio?.park;
    if(live){
      const q=live.read();
      const answer=audio.on&&play&&hypot(p.x-X,p.z-Z)<25.7&&p.y<9;
      if(!answer){pending=-1e6;song.joined=-1e6}
      else{
         const played=q.strikes>song.strikes;
         const last=song.side>=0&&q.side<0&&song.elapsed>song.length-.431;
         if(played||last)pending=t+(played?1.068:.411);
         if(pending>0&&t>=pending){
            pending=-1e6;
            if(t-song.joined>2.477){
               song.joined=t;song.applause++;
               if(song.neighbour)audio.clap?.(song.neighbour)
            }
         }
      }
      song.age=t-song.joined;
      Object.assign(song,q);
    }
    const dist=hypot(p.x-X,p.z-Z,p.y-Y)*(camera.userData.lodScale||1);
    if(dist>93){for(const {pivot,flare} of bars){pivot.visible=false;flare.visible=false}return}
    song.hit.fill(0);
    for(const note of song.notes) song.hit[note.bar]=max(song.hit[note.bar],note.strength);
    for(const hand of song.hands) song.hit[hand.bar]=max(song.hit[hand.bar],hand.strength);
    for(const {pivot,flare,yaw,j} of bars){
       pivot.visible=true;
       const v=song.hit[j];
       pivot.rotation.set(sin(t*1.422+j)*.012+v*.055*sin(t*21.426),yaw,.021*cos(t*1.625+j)+sin(t*18.5+j)*v*.079);
       flare.visible=v>.027;
       if(flare.visible){
          flare.rotation.copy(pivot.rotation);
          flare.scale.y=.24+.76*min(1,v*2.865);
          flare.position.copy(pivot.position);
          flare.translateY(-(1-flare.scale.y)*(.886-.055*j))
       }
    }
 })
}
