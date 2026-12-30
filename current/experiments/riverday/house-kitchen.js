// The calendar describes the outer harbour, downstream from the locks.
// It does not drive the water mesh at the old quay.
import {cloth,bronze,wood,porcelain,plant} from './mesh.js';
import {stamp} from './weather.js';
import {brassRing,honey,cedar,umber,slate,coral,pine,moss,parchment,milk} from './house-kit.js';
const {PI,sin,cos,ceil,floor}=Math,period=748;
const handAngle=t=>2*PI*(t-322)/period;
export function almanac(t){
 const next=offset=>ceil((t-offset)/period)*period+offset;
 const high=next(322),low=next(322+period/2);
 const at=u=>(floor(u/1440)>floor(t/1440)?'明天':'')+stamp(u);
 return {angle:handAngle(t),high,low,
    note:high<low?'满潮 '+at(high)+'，低潮 '+at(low):'低潮 '+at(low)+'，满潮 '+at(high)}
}
function paperBag(q){
 const ink=0x9b4333;
 q.trim(0,0,.017,.337,.393,.041,0xbc8851,cloth);
 q.trim(0,.012,.04,.306,.373,.011,0xefc07f,cloth);
 q.trim(0,.195,.038,.326,.031,.021,parchment,cloth);
 q.trim(0,-.181,.044,.301,.027,.012,0xd5a36f,cloth);
 for(let s of [-1,1]){
    q.line([s*.08,.191,.048],[s*.015,.343,.065],.006,honey,cloth);
    q.line([s*.018,.342,.065],[0,.349,.065],.006,honey,cloth);
    q.trim(0,s*.047+.02,.049,.251,.004,.006,ink,cloth);
    q.trim(s*.133,.006,.049,.003,.321,.004,0xce975a,cloth)
 }
 q.type(0,.018,.053,'BRIO',.068,.241,{color:ink,metal:true});
 q.type(0,-.073,.053,'06   /   15',.023,.182,{color:umber,metal:true});
 // A lopsided pear just like the one on the crates.
 q.post(.01,.089,.052,.032,.039,ink,cloth,10,.021);
 q.post(.009,.064,.052,.025,.022,ink,cloth,10,.039);
 q.line([.01,.097,.056],[-.018,.149,.056],.02,ink,cloth,8,.012);
 q.line([-.017,.149,.056],[-.028,.166,.056],.003,pine,wood);
 q.line([-.023,.155,.056],[.005,.176,.058],.008,pine,plant,5,.002);
 q.line([0,.337,-.024],[0,.337,.076],.009,honey,bronze);
 q.line([0,.337,.07],[0,.34,.089],.015,umber,wood,9,.011)
}
function tideClock({kit,p,offer}){
 const x=-2.932,y=1.992,z=9.31,angle=PI/2;
 kit.model('Out past the quay',q=>{
    q.trim(0,.079,.005,.681,.747,.029,cedar,wood);
    q.trim(0,.061,.021,.651,.688,.011,milk,cloth);
    q.trim(0,.353,.028,.653,.109,.01,slate,cloth);
    q.type(0,.353,.037,'OUTER   TIDE',.041,.527,{metal:true,color:parchment});
    q.trim(0,.426,.027,.689,.038,.018,honey,bronze);
    for(let i=-4;i<5;i++)q.trim(i*.071,.419,.038,.011,.067,.013,umber,wood);
    for(let d of [.231,.189])brassRing(q,0,.012,.035,d,.0032,slate,40);
    q.type(0,.268,.038,'H',.029,.029,{metal:true,color:coral});
    q.type(0,-.247,.038,'L',.029,.029,{metal:true,color:pine});
    for(let i=0;i<32;i++){
       const a=i*PI/16;
       q.line([sin(a)*.231,.012+cos(a)*.231,.038],
          [sin(a)*(i%4?.215:.19),.012+cos(a)*(i%4?.215:.19),.038],
          i%4?.0023:.005,i%4?slate:coral,bronze,5)
    }
    for(let s of [-1,1])for(let i=0;i<4;i++)q.trim(s*.254,-.258+i*.013,.032,.097,.005,.005,i===1?coral:pine,cloth);
    q.line([0,.012,.039],[0,.012,.088],.018,honey,bronze,10,.009);
    q.trim(0,-.296,.019,.656,.025,.039,slate,wood)
 },{x,y,z,angle,lit:.48,exact:4,near:16});
 const hand=kit.model('Quay almanac',q=>{
    q.line([0,-.059,0],[0,.214,0],.011,coral,bronze,5,.004);
    q.line([-.015,-.061,0],[.015,-.061,0],.015,honey,bronze,6)
 },{x:x+.061,y:y+.012,z,angle,near:17,exact:4,lit:.55});
 kit.model('The paper bag',paperBag,{x:x+.014,y:1.831,z:8.567,angle,exact:4,lit:.46,near:18});
 let t=0;
 p.ticks.push(c=>{
    t=c.t;
    if(hand.visible&&p.willow.root.visible)hand.rotation.z=-handAngle(t)
 });
 offer('kitchen-tide',x+.086,y,z,'读外港的潮汐日历',(k,say)=>{
    const r=almanac(t);
    k.sawTide=true;
    say('外港预报　·　'+r.note+'。'+(r.high<r.low?'红针朝上时，隔着河也能听见系船的铁链响。':'低潮时去找沿岸石阶上那道白线。'),6360)
 },2.061,(_,x,z)=>x> -2.264&&z>=8.03&&z<9.77);
 offer('kitchen-brio',x+.086,1.812,8.567,'翻过纸袋看一眼',(k,say)=>{
    say(k.brio?'袋子背面写着“黄油还热的时候，把梨放在切口朝上的那半边。”':'袋底印着一只歪脖子梨。旧港桥脚的面包亭，早上六点开，下午三点收摊。',5640)
 },1.82,(_,x,z)=>x> -2.264&&z>7.25&&z<9.45);
 p.tideHand=hand
}
function windowPots({kit}){
 kit.model('Three kitchen herbs',q=>{
    // Sage, chives and basil. Space them between the sink and the
    // wooden outer sash, not on the blades of the stove.
    for(let j=0;j<3;j++){
       const a=q.sub([-.646,0,.607][j],0,.37*j),c=[pine,0x924437,slate][j];
       a.post(0,0,0,.152,.054,c,porcelain,11,.082);
       a.post(0,.14,0,.023,.089,parchment,porcelain,11);
       a.post(0,.163,0,.003,.077,umber,wood,10);
       for(let i=0;i<8;i++){
          const b=a.sub(0,0,i*2.3999,.162);
          const h=.169+.053*sin(i*4.2+j),w=.099+.052*cos(i);
          const col=[0x4c764d,0x82a252,0x305638][j];
          b.line([0,0,.014],[0,h,w*.678],j===1?.005:.003,moss,plant,5,.0016);
          if(j===1){b.line([.024,0,0],[.022,h+.072,w*.38],.0047,col,plant,5,.002);continue}
          for(let s of [-1,1]){
             const base=[0,h*.61,w*.39],mid=[s*.037,h*.728,w*.668];
             b.line(base,mid,.003,col,plant,5,.023);
             b.line(mid,[s*.072,h*.893,w*.923],.023,col,plant,5,.001)
          }
       }
    }
 },{x:-1.452,y:1.156,z:10.498,near:18,lit:.338,exact:4})
}
export function kitchen27(flat){tideClock(flat);windowPots(flat)}
