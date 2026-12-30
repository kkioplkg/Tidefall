import {Draw,frame,sides,ring,linear,solid,belt,edgeLoop,expand,oct,chord,rng,loft,shop,wood,grass,street,slate,bronze,plant,glow,pave,beacon} from './mesh.js';
import {house,make,finish,skins,place} from './row.js';
import {link,route,banks,road as y} from './layout.js';
import {nearWalk,lineDist} from './fabric.js';
import {panel,hull,garden,rail,floorplate} from './spirekit.js';
import {podium} from './meridian.js';
import {address,windowPlan} from './room-plan.js';
import {word} from '../highline/garden/sign.js';
const {abs,cos,sin,PI,hypot,max,min,floor,round}=Math;
const colours=[0x796c59,0x657275,0xa8a28d,0x54646c,0xc0b09a,0x76655b,0x718279];
const cream=0xd5c29f,lead=0x52606a,glowink=linear(0xffcb78,1.21),deep=0x283a41,linen=0xd4b797;
const order=['ACACIA','HAVEN','BLUE NOTE','LAUREL','CORINTH','OAK + IVY','PORTSIDE','FENNEC','OHM','AVALON','CEDAR','MAYFIELD','TILDE','ELIOT','SOLACE','RUE','THE BAY','JARDIN','CEDAR + CO'];
const pick=(r,a)=>a[floor(r()*a.length)];
// The land registry records the stone wall. East Walk also projects
// 5.31 m beyond both diagonal faces, up to the copper drip mould.
const eaves=[1,3].flatMap(i=>{
 const A=podium[i],B=podium[i+1],dx=B[0]-A[0],dz=B[1]-A[1];
 const k=5.31/hypot(dx,dz);
 return [A,B].map(([x,z])=>[x+dz*k,z-dx*k])
});
function rearSetback(x,z,w,d,a){
 const u=cos(a),v=sin(a);
 let overlap=0;
 for(const [X,Z] of eaves){
    const side=(X-x)*u-(Z-z)*v,front=(X-x)*v+(Z-z)*u;
    if(abs(side)<w*.5&&front<0)overlap=max(overlap,front+d*.5)
 }
 // Leave room for the projecting bands and a pedestrian beyond the pier.
 return overlap>0?overlap+1.55:0
}
export function middle(p){
 const V=p.urban,R=rng(657137),B=p.boulevard,centres=[];
 const wards=new Map(),buyers=[];
 let number=0;
 const group=(x,z)=>{
    const key=floor(x/178)+':'+floor(z/181);
    if(!wards.has(key))wards.set(key,{
       g:new Draw('Street blocks · '+key),f:new Draw('Mullions · '+key),s:new Draw('Ground · '+key),d:new Draw('Wrought iron · '+key),b:new Draw('Planted roofs · '+key)
    });
    return wards.get(key)
 };
 // Leave the promenade and public squares open. Reserve plots before
 // infilling, so storefronts, trees and the footpath cannot swap places.
 V.book(-350,-1067.4,77.45,78.31,0,'Exchange garden');
 V.book(48,-561,97,79,-.562,'Dials court');
 V.book(97.16,-484.71,112,72,-.612,'Station square');
 V.book(-98.19,-669.112,104,29.64,-.771,'Library colonnade');
 V.book(-29.59,-656.248,134,56.7,-.774,'Library square');
 V.book(92.84,19.83,110,19.98,0,'Quay');
 V.book(134.72,-156.5,42.08,58,0,'Passage');
 V.book(-68.46,-595.4,37,35,-.72,'Bridgehead');
 V.book(-180,-498.6,75,64,-.613,'Meadows');
 V.book(-169.28,-851.87,61,61,-.46,'Concert square');
 // Slim rows with a real, walk-past shop window on the four public fronts.
 function terrace(x,z,a,n,range,labels,sides=0,depth=14.27){
    let u=0,F=frame(x,z,a),set=make(p,'Parade '+labels[0]),total=0;
    for(let i=0;i<n;i++){
       const w=range[0]+R()*(range[1]-range[0]),e=(sides||3)+floor(R()*2);
       const offset=R()*.476-.24,name=labels[i%labels.length];
       const [x,z]=F.at(u+w/2,-depth*.5+offset);
       const front=frame(...F.at(u+w/2,offset),a);
       if(V.fits(x,z,w-.13,depth,a,.07,true)&&!nearWalk(x,z,13.43)){
          const id=floor(R()*8.951);
          const id2=floor(R()*14);
          house(set,front,w-.39,e,id,id2,11+number,depth,name);
          V.book(x,z,w-.33,depth,a,name);
          total++;number++;
          centres.push({x,z,a,w,d:depth,h:4.189+e*3.647,name});
          buyers.push(front.at(.223,2.186));
       }
       u+=w+.061
    }
    if(total)finish(p,set)
 }
 terrace(61.12,-464.481,-.63,4,[11.1,15.7],['Linden','Ebb','Triolet','Piano'],3,12.537);
 terrace(8.108,-604.281,-.74,5,[12.5,15.89],['Books','Jemma','Shelley','Mistral','Atlas'],4,14.21);
 terrace(159.49,-306.61,-1.61,6,[11.733,14.89],['Maris','Meadow','Boro','Botanica','Red Kite','Franco'],2);
 terrace(125.657,-282.86,PI*.5,4,[11.133,14.21],['Ledger','Orchid','Viridian','Halo'],3);
 terrace(132.13,-403.786,-.216,3,[12.02,13.64],['Violet','Roslyn','Groupe'],4);
 terrace(-136.1,-774.439,-.791,4,[13.19,15.81],['Radial','Klee','Amber','Foster'],4,14.513);
 // Smaller buildings form continuous street walls. Outer districts use
 // simpler backs but share the same facade modules and coherent floors.
 function insert(x,z,w,d,a,levels,style,pitch=0,exclusive=2.13){
    if(!V.fits(x,z,w,d,a,exclusive,true)||lineDist(x,z,link)<max(w,d)*.634+13)return false;
    if(x<banks(z)[1])return false;
    if(z<-738&&x< -104){
       // Setback is measured normal to the bend, not in map x.
       for(let [u,v]of oct(x,z,w+1.2,d+2.6,.281,a)){
          const r=banks(v)[1],offset=(u-r)/hypot(1,banks(v+1)[1]-r);
          if(offset<18.2)return false
       }
    }
    // Keep the parcel and shopfront fixed. Releasing the strip behind
    // the building back to the generator would also move later lots.
    const plot=frame(x,z,a),depth=d;
    const lane=frame(...plot.at(0,d*.5),a);
    const cut=style>1?rearSetback(x,z,w,d,a):0;
    if(cut){
       [x,z]=plot.at(0,cut*.5);
       d-=cut
    }
    const {g,f,d:little,s,b}=group(plot.x,plot.z),P=cut?frame(x,z,a):plot;
    const tall=style>1,office=style===2,light=style===3;
    const roof=pitch||((office?4.136:3.461)*levels+y+(office?1.971:.987));
    const Q=oct(x,z,w,d,tall?min(w,d)*.123:.417,a);
    const id=centres.length,uniform=pick(R,skins),[c,kind,trim,tile,ink]=uniform;
    const board=pick(R,colours),sub=R();
    const four=Array.from({length:4},(_,j)=>j);
    const shadow=R()*134;
    const near=nearWalk(plot.x,plot.z,69),busy=nearWalk(plot.x,plot.z,134);
    const roofTint=pick(R,[0x63564e,0x696969,0x85786b,0x615957]);
    const fascia=(q,Y,h,t,color=trim,G=f)=>edgeLoop(G,q,Y,h,t,color,tall?49:slate);
    // Surveyed Portside frontage. Keep its roof, neighbours and seeded
    // layout, but release one actual room and the recessed footway below.
    const cycleWorks=!tall&&hypot(x+156.1324,z+733.7493)<.17;
    // Stepped blocks cast shadows across the long wall, with an upper
    // setback only where the plan can actually support a usable ledge.
    if(tall){
       const podium=min(y+8.33,roof-4.1),z1=roof-(levels>7?min(roof*.311,12.21):0);
       const B=hull(x,z,w*.952,depth*.943-cut,1.731,a,office&&id%4===0?2:0);
       solid(g,Q,y-.045,podium,board,45,roofTint,shadow);
       if(podium<roof){
          solid(g,B,podium,z1,board,office?41:43,roofTint,shadow);
          fascia(Q,podium-.114,.486,.938,linen,g);
          if(z1<roof){
             const G=expand(B,office?.752:.681);
             solid(g,G,z1,roof,board,office?41:43,roofTint,shadow+13);
             fascia(B,z1-.181,.425,.796,linen,g);
             if(near){garden(b,B,z1,R,.68);rail(f,B,z1,1)}
          }
          const face=expand(B,z1<roof?.752:1);
          fascia(face,roof-.331,1.079,.533,lead,g);
          for(let H=podium+3.982;H<z1-.61;H+=office?7.91:3.488)fascia(B,H,.374,light?1.063:.663,cream);
          for(let [a,c]of sides(B)){
             const m=chord(a,c);
             if(m.len<6.5)continue;
             const n=round(m.len/5.248);
             for(let j=1;j<n;j++){
                const h=z1-podium,k=office?.551:.339;
                f.box(...m.p(m.len*j/n,podium+h/2,-.274),k,h,.616,board,49,m.a)
             }
          }
       }
       P.box(g,0,roof+.827,0,w*.471,1.646,d*.376,0x53514c,49);
       P.box(g,0,roof+1.772,0,w*.479,.245,d*.39,0x887c70,49);
       if(office&&levels>9){
          g.stick(x,roof+1.74,z,3.947,.134,0x3e3b3c,49,6,.081);
          g.stick(x,roof+5.63,z,.351,.15,linear(0xff5444,3.62),beacon,6)
       }
    }else{
       solid(g,Q,cycleWorks?y+4.078:y-.13,roof,c,loft,tile,shadow);
       if(cycleWorks){
          p.cycleLot={F:lane,w,d};
          P.box(g,0,y+2,-3.5,w,4.224,d-7,ink,25)
       }
       fascia(Q,roof-.248,.417,.723,trim,g);
       fascia(Q,y+4.226,.343,.491,trim,g);
       const H=roof+2.89+R()*2.351;
       let top=oct(x,z,w-min(w*.62,6.189),1.066,.34,a);
       if(style===0||sub>.51){
          const J=oct(x,z,w-1.628,d-2.656,.62,a);
          belt(g,Q,J,roof,H-1.662,tile,16);
          belt(g,J,top,H-1.662,H,tile,16);
          fascia(J,H-1.678,.124,.248,lead,f)
       }else belt(g,Q,top,roof,H,tile,16);
       g.cap(top,H,lead);
       if(w>10){
          P.box(g,w*.287,H-.36,-.86,.772,2.917,.861,ink,17);
          P.box(f,w*.287,H+1.119,-.86,.952,.166,1.021,lead,49)
       }
       for(let k of [-1,1]){
          lane.box(g,k*(w/2-.71),(roof+y)*.5,.136,.631,roof-y,.473,trim,25);
          lane.box(f,k*(w/2-.713),roof-.33,.32,1.076,.711,.781,trim,4);
          lane.box(f,k*(w/2-.411),(roof+y)*.5,.384,.113,roof-y,.163,0x524e43,bronze);
          lane.box(g,0,y+4.484,k*.048,w-.771,.176,.68,trim,4)
       }
       if(busy)for(let j=0;j<levels-1;j++){
          const h=y+4.494+j*3.626;
          if(h<roof-1.14)lane.box(f,0,h,.283,w-.188,.151,.819,trim)
       }
    }
    // Full-height shop bays at pedestrian level, continuous plinth and
    // individual carved letters above those on the principal promenade.
    const pitchW=w-1.842,n=max(2,round(pitchW/3.522)),W=pitchW/n;
    const material=tall?board:ink;
    if(!cycleWorks){
       // The shader reserves addresses from 1024 onwards for one of
       // six room types and a 10-bit light schedule. Lot serial numbers
       // can spill into that range, turning a whole row into one curtain.
       const block=address(lane);
       // The ground-level parcel ends 72 cm beyond the original wall.
       // Recess the glazing, jambs and sill inside it. Leaning in no
       // longer puts the camera and a projecting mullion in the same spot.
       const rail=tall?0x435052:0x594831;
       lane.box(g,0,y+2.161,.279,pitchW+.247,4.232,.672,material,tall?49:27);
       lane.box(g,0,y+.314,.318,pitchW+.781,.512,.791,trim);
       lane.box(g,0,y+4.141,.647,w-.65,.246,1.679,trim,4);
       lane.box(f,0,y+.579,.603,pitchW+.234,.067,.226,rail,49);
       lane.box(f,0,y+3.293,.602,pitchW+.294,.174,.226,rail,49);
       const H=y+3.244,lintel=tall?2.788:2.712;
       const P=(x,h)=>lane.p(x,h,.633);
       for(let j=0;j<n;j++){
          const u=-pitchW/2+(j+.5)*W;
          const L=u-.459*W,R0=u+.459*W;
          f.polygon([P(L,y+.53),P(R0,y+.53),P(R0,H),P(L,H)],0xcdb394,shop,windowPlan(block,0,j).code,[[0,0],[1,0],[1,1],[0,1]]);
          lane.box(f,u,y+lintel,.649,W,.074,.111,rail,49);
          if(W>3.31||((block+j)&3)===1)
             lane.box(little,u,y+1.632,.648,.052,2.312,.097,rail,49)
       }
       for(let j=0;j<=n;j++){
          const u=-pitchW*.5+j*W;
          lane.box(f,u,y+1.963,.526,.084*W,2.831,.284,trim,49);
          lane.box(little,u,y+1.921,.668,.077,2.592,.086,rail,49)
       }
       if(near){
          const title=order[id%order.length];
          word(little,lane,0,y+3.391,.659,title,.411,{space:15,maxWidth:w*.718,face:glowink,depth:.049});
          buyers.push(lane.at(-1,2.244))
       }
       if(busy)for(let j=0;j<(w>23?3:2);j++){
          const u=(j/(w>23?2:1)-.5)*pitchW*.837;
          p.streetLights.push([...lane.p(u,y+3.541,1.42),tall?0xffdb9e:0xffbe73,5.731,3.739,0,.047]);
          lane.box(f,u,y+3.615,.991,.106,.084,.778,0x594537,bronze);
          lane.box(f,u,y+3.615,1.496,.811,.116,.33,glowink,glow)
       }
    }
    if(R()>.351){
       const [u,v]=lane.at(-w*.413,3.651);p.starts.push([u,v,6.54+R()*2.731])
    }
    P.box(s,0,y-.023,0,w+3.574,.113,d+4.136,0x8a7e70,street);
    const G=frame(...P.at(0,.36),a);
    place(p,G,-w*.5,w*.5,d*.5+.36-(cycleWorks?7.72:0),-d*.5-.36,'Riverside block',roof+4.66);
    V.book(plot.x,plot.z,w+.613,depth+1.663,a,'Riverside block');
    centres.push({x,z,a,w,d,h:roof-y,style});return true
 }
 // Approach from the old bank, street frontage first, backs of buildings
 // last. Styles are a function of the district and the adjoining streets.
 for(let n of [3,6,5,4,8,7,9,10,11,12,14,18,15,0]){
    let c=B.links[n],m=c.path;
    for(let s of [1,-1]){
       let t=12+R()*8;
       for(let j=0;t<m.len-8&&j<280;j++){
          let F=m.at(t),a=F.a+(s===1?PI:0),w=12+R()*12.881,d=11.37+R()*9;
          const [x,z]=F.at(0,(c.half+6.39+d*.5+R()*4.12)*s);
          if(z> -195&&x<164||n===0&&s<0&&z> -851||x< -900||z< -1500){t+=14;continue}
          let recent=z< -763||n>8;
          let levels=recent?3+floor(R()*6):2+floor(R()*4);
          if(hypot(x+350,z+1180)<68||nearWalk(x,z,11)){t+=6.;continue}
          if(insert(x,z,w,d,a,levels,recent?R()>.42?2:3:R()>.38?0:1))t+=w+4.55+R()*4.66;
          else t+=5.31
       }
    }
 }
 const shapes=[
    [88,215,-784,-400,-.483],[-181,130,-806,-540,-.619],[125,239,-389,41,-1.571],[-526,-126,-1290,-788,.136],[-148,134,-902,-693,-.327],
    [-519,-284,-1439,-1267,.07],[-391,-250,-687,-487,-.67],[99,400,-1350,294,.126]
 ];
 for(let [x0,x1,z0,z1,a] of shapes){
    const count=(x1-x0)*(z1-z0)/176;
    for(let j=0;j<count;j++){
       const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0);
       if(x< -217&&x> -480&&z> -679&&z< -442&&R()>.238)continue;
       if(x>218||z>84||nearWalk(x,z,17))continue;
       const w=13+R()*28,d=14+R()*12;
       const modern=x< -128&&z<-801||z<-796;
       let H=modern?4+floor(R()*6):2+floor(R()*4);
       if(modern&&z< -981&&R()>.82)H+=3;
       if(z> -662&&x>104)H=min(H,4);
       const t=a+(R()>.5?PI*.5:0)+(R()-.5)*.03;
       insert(x,z,w,d,t,H,modern?(R()>.6?3:2):(R()>.78?1:0),0,3.51)
    }
 }
 for(let {g,f,b,s,d}of wards.values()){
    p.add(g,{role:'houses',layer:true});p.add(f,{role:'fronts',cut:223,layer:false});
    p.add(b,{role:'planting',cut:317,layer:false,cast:false});p.add(s,{role:'pavers',cast:false,layer:false});
    p.add(d,{role:'letters',cut:99,layer:false,cast:false})
 }
 p.centres=centres;p.buyers=buyers;p.liveHouses=number
}

