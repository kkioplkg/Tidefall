import {kitchen} from './seam-plan.js';
import {chair,table} from './furnish.js';
import {books,pot,lamp} from './belongings.js';
import {visitor} from './visiting.js';
import {session} from './parade.js';
import {fruit,rosette,linen,berry} from './tender.js';
import {Draw,frame,wood,gypsum,bronze,porcelain,cloth} from './mesh.js';
import {part,brass,ink,paper,oak} from './streetkit.js';
import {frameGreen} from './tender.js';
const {abs,PI,sin,cos}=Math;
export function insideEight(x,z){
 const {F,d}=kitchen,u=x-F.x,v=z-F.z;
 return abs(u*F.u-v*F.w)<2.04&&abs(u*F.w+v*F.u)<d/2
}
export function jamHouse(q,lot){
 const z=lot.d/2,door=z-5,depth=lot.d-5;
 q.box(0,.023,0,4.111,.096,lot.d,0xab7b55,wood);
 q.box(0,3.011,0,4.144,.121,lot.d,0xe7d8b8,gypsum);
 for(let s of [-1,1]){
    q.box(s*2.064,1.532,0,.146,3.067,lot.d-.172,paper,gypsum);
    q.trim(s*1.984,.171,0,.069,.211,lot.d-.209,frameGreen,wood);
    q.box(s*1.389,1.52,z-depth/2,.992,3.049,depth-.134,0xb1a984,gypsum);
    q.stop(s*1.531,z-depth/2,1.241,depth,'过道');
    q.stop(s*1.378,z-.137,1.318,.267,'前门');
    q.trim(s*.717,1.202,z+.031,.112,2.408,.134,frameGreen,wood);
    q.trim(s*.913,1.321,door-.112,.141,2.621,.189,frameGreen,wood)
 }
 q.trim(0,2.413,z+.045,1.581,.136,.193,frameGreen,wood);
 q.trim(0,2.556,door-.108,1.921,.132,.131,frameGreen,wood);
 q.stop(-.672,-z+.138,2.783,.276,'厨房后窗');
 q.stop(2,-z+.141,.174,.282,'后门');
 for(let x of [.721,1.944])q.trim(x,1.216,-z,.092,2.399,.179,frameGreen,wood);
 q.trim(1.331,2.41,-z,1.316,.137,.153,frameGreen,wood);
 q.trim(1.331,.035,-z-.204,1.47,.081,.48,0xb69473,4);
 for(let s of [-1,1]){
    const leaf=q.sub(s<0?-.682:1.937,s<0?z:-z,s<0?1.623:1.501);
    // Hinges just beyond the opening. Both leaves are pinned back.
    const way=s<0?-1:1;
    leaf.trim(0,1.287,.007,.096,2.344,.112,brass,bronze);
    const r=leaf.sub(way*.582,0);
    r.trim(0,1.264,0,1.176,2.313,.072,frameGreen,wood);
    for(let i of [-1,1]){
       for(let k of [0,1])r.trim(0,.664+1.069*k,i*.044,.989,.812,.018,0x487163,wood);
       r.post(way*.477,.898,i*.092,.146,.026,brass,bronze)
    }
    r.stop(0,0,1.147,.076,'门扇')
 }
 hallway(q.sub(0,door,0,.073),depth);
 family(q.sub(0,-z+2.5,0,.073))
}

const meals=[16.05,22.47],jam=0x84252b,sugar=0xe2a758,pine=0x41604d;
function hallway(q,d){
 const runner=q.sub(0,d/2);
 runner.trim(0,.019,0,1.392,.019,d-.631,0x943e35,cloth);
 for(let s of [-1,1]){
    for(let u of [.55,.613])runner.bit(s*u,.03,0,.022,.008,d-.71,0xf2ceb0,cloth);
    runner.trim(s*.87,.377,0,.101,.759,d-.163,pine,wood)
 }
 runner.trim(0,2.68,0,.574,.211,.536,0xdfaa63,cloth);
 runner.bulb(0,2.573,0,.448,.035,.416,[6,23],0xffd392);
 runner.light(0,2.423,0,3.34,3.981,0xffd69e,[6,23]);
 const wall=runner.sub(-.864,0,PI/2);
 wall.trim(0,1.531,.032,2.361,.158,.068,oak,wood);
 for(let i of [-1,0,1]){
    wall.line([i*.91,1.51,.066],[i*.91,1.554,.182],.021,brass,bronze);
    if(i!==1){
       for(let s of [-1,1])wall.line([i*.91,1.536,.168],[i*.91+s*.176,.816,.187],.056,i?0xc78443:0xc8b286,cloth,6,.089);
       wall.trim(i*.91,.762,.141,.486,.651,.104,i?0x446955:0xe8ca86,cloth);
       wall.trim(i*.91,.779,.197,.194,.21,.016,paper,cloth)
    }
 }
 const gallery=runner.sub(.865,0,-PI/2);
 for(let i of [-1,0,1]){
    const f=gallery.sub(i*.913,0);
    f.trim(0,1.563,.047,.647,.842,.058,oak,wood);
    f.trim(0,1.563,.079,.569,.754,.018,paper,cloth);
    f.trim(0,1.62,.09,.471,.441,.008,0x85b3b8,cloth);
    f.trim(0,1.498,.096,.473,.194,.005,0x738041,cloth);
    for(let j=0;j<5;j++)f.bit(.067*(j-2),1.56,.103,.055,.287+.135*cos(i*j+.171*i+j),.005,j%2?0xd09a55:0x314d5d,cloth);
    f.type(0,1.291,.106,['LINN','LAKE','MERIDIAN'][i+1],.049,.412,{color:ink,g:q.tiny})
 }
}
function jar(q,on=true,preserve=jam){
 q.post(0,0,0,.136,.068,preserve,porcelain,14,.066);
 q.post(0,.134,0,.031,.068,preserve,porcelain,14,.052);
 q.post(0,.165,0,.019,.056,0xa8886a,bronze,14);
 if(on){
    q.post(0,.183,0,.028,.065,0xbd8e42,bronze,14);
    q.post(0,.158,0,.042,.082,linen,cloth,10,.052)
 }else q.post(0,.185,0,.003,.049,0x60142a,porcelain,14);
 q.trim(0,.083,.064,.087,.063,.007,paper,cloth);
 q.bit(0,.083,.069,.032,.026,.003,0x91293e,cloth)
}
function counter(q){
 const f=q.sub(-.666,-1.824);
 f.trim(0,.415,0,2.621,.826,.63,pine,wood);
 f.trim(0,.854,0,2.691,.069,.691,0xb88957,wood);
 f.trim(0,.116,.324,2.643,.098,.06,ink,wood);
 f.stop(0,0,2.612,.671,'灶台');
 for(let i of [-2,-1,0,1,2]){
    f.trim(.509*i,.464,.319,.469,.635,.036,0x648274,wood);
    f.bit(.509*i,.439,.34,.381,.429,.031,pine,wood);
    f.bit(.509*i,.714,.363,.164,.031,.044,brass,bronze)
 }
 f.trim(.416,.895,-.013,.627,.022,.424,0xc8b9a6,porcelain);
 f.trim(.416,.91,-.013,.528,.017,.333,0x6f7169,49);
 f.post(.416,.899,-.268,.341,.026,brass,bronze,9);
 f.line([.416,1.235,-.267],[.416,1.235,-.079],.025,brass);
 f.post(.416,1.179,-.077,.076,.026,brass,bronze);
 f.trim(-.659,.893,.021,.768,.024,.489,0x303435,49);
 f.post(-.761,.909,.022,.139,.139,frameGreen,porcelain,12,.155);
 f.post(-.761,1.045,.022,.027,.159,linen,porcelain);
 f.post(-.761,1.066,.022,.032,.096,frameGreen,porcelain,12,.033);
 f.post(-.761,1.088,.022,.053,.034,ink,49);
 f.line([-.654,1,.033],[-.298,1.134,.042],.023,oak,wood);
 pot(f,1.054,.898,-.054,.127,0xb16a41);
 const side=q.sub(-1.739,-.278,PI/2);
 side.trim(0,.427,0,2.374,.851,.472,0xa47950,wood);
 side.stop(0,0,2.343,.473,'餐柜');
 for(let i=0;i<3;i++){
    const t=1.331+.407*i;
    side.trim(0,t,-.073,2.547,.05,.291,oak,wood);
    for(let j=0;j<4;j++){
       const a=side.sub(-1.011+j*.227,.005,0,t+.029);
       jar(a,true,[jam,sugar,0x854031,0xa04a48][(i+j)%4]);
       a.post(1.293,0,0,.131,.074,j%2?0x2d5956:linen,porcelain,10,.08);
       a.post(1.293,.131,0,.004,.067,ink,porcelain,10)
    }
    for(let j=0;j<=i+2;j++)side.post(-.065,t+.023+.021*j,0,.022,.113,paper,porcelain,13,.136)
 }
 books(side,0,.86,.033,.532,1,61);
 lamp(side,.736,.853,0,meals,0xcf7841,.584)
}
function clocks(q){
 // Three discarded train clocks have been handed down to the class.
 q.trim(0,1.319,.079,2.203,.114,.178,oak,wood);
 for(let i of [-1,0,1]){
    const a=q.sub(i*.679,0);
    a.line([0,1.636,.018],[0,1.636,.123],.267,i===0?0xb1683b:pine,wood,18);
    a.line([0,1.636,.124],[0,1.636,.145],.233,paper,cloth,18);
    for(let k=0;k<12;k++){
       const b=PI*k/6;
       a.line([.179*sin(b),1.636+.179*cos(b),.151],[.213*sin(b),1.636+.213*cos(b),.151],.009,ink,49,5,.009,q.tiny)
    }
    for(let r of [0,1]){
       const b=[[1.26,-1.28],[1.312,-1.04],[2.556,-.771]][i+1][r],l=r?.171:.123;
       a.line([0,1.636,.163],[l*sin(b),1.636+l*cos(b),.163],.012,ink,49,6)
    }
 }
}
function exchange(q){
 const {p}=q;
 p.seam.pantry=0;
 // The same jar moves between two counters. A paper-wrapped loaf returns
 // to its place. They persist through the journey, not a browser reload.
 function prop(name,F,Y,isLoaf,show){
    const g=new Draw(name),a=part({p,F,Y,shell:g,tiny:g,detail:g});
    if(isLoaf){
       a.post(0,0,0,.127,.141,0xa4592b,wood,16,.207);
       a.post(0,.124,0,.069,.207,0xd99a41,wood,16,.176);
       a.post(0,.19,0,.054,.177,0xf6bd61,wood,16,.082);
       for(let i of [-1,0,1])a.bit(i*.059,.241-.012*abs(i),.006,.021,.009,.116,0x935029,wood,.099)
    }else jar(a);
    const mesh=p.add(g,{role:'pantry',cast:true,layer:false});
    p.ticks.push(()=>{mesh.visible=show(p.seam.pantry)&&abs(p.camera.position.z-F.z)<38&&abs(p.camera.position.x-F.x)<38})
 }
 const {G,Y}=p.brio;
 prop('To Brio',q.F,q.Y,false,i=>i===0);
 prop('Eight at the old bridge',frame(...G.at(.693,.9),G.a),Y+.999,false,i=>i>=2);
 prop('The loaf',q.F,q.Y,true,i=>i===3);
 const labels=['带一罐果酱去旧港 BRIO','再看看面包亭的地址','把面包放在六人桌上','看盘子边的回信'];
 const note=q.story(.632,.074,k=>labels[k.northJar]??'看一眼食谱',(k,say)=>{
    if(k.northJar==null){
       k.northJar=0;
       say('“学做果酱，换面包。”　Rhea 在食谱下面添了一行小字，“要是顺路，帮忙带一罐去旧港桥边的 BRIO 吧。”',6410);
       return
    }
    if(k.northJar===1){
       say('果酱用方巾包好了。旧港桥东边有个红白条纹的小亭子。早六点到下午三点，烤炉一直热着。',5920);
       return
    }
    if(k.northJar===3){
       say('一张字条压在空盘边。“下次生日，留一个座位给你。”',4380);return
    }
    k.northJar=p.seam.pantry=k.northJar===0?1:3;
    say(k.northJar===1?'玻璃罐还有点温。去旧港找红白条纹的面包亭。':'把面包放在盘子上。厨房里一下子有了黄油和苹果的味道。',5120)
 },1.127);
 note.zone='jam';
}
function family(q){
 counter(q);
 clocks(q.sub(1.971,.117,-PI/2));
 const t=q.sub(-.306,.411);
 table(t,.874,1.951,.758,0x986640);
 for(let s of [-1,1])for(let j of [-1,0,1]){
    const a=t.sub(s*.692,.633*j,-s*PI/2);
    chair(a,j%2===0?pine:0x9e5639,true);
    if(s<0&&j===0){
       const {root}=session(q.p,visitor(q.p,4,'speaking'),a.F,{
          y:q.Y,light:.231,present:c=>c.m>=583&&c.m<1248,cut:22,offset:1.62,
          life:{name:'Rhea',area:'jam',act:'讲果酱煮到哪一刻',rest:true,cover:true}
       });
       q.p.seam.steward=root
    }
    if(s>0&&j===0){
       // Leave the near chair for the player and the bread plate in reach.
       const {root}=session(q.p,visitor(q.p,5,'listening'),a.F,{
          y:q.Y,light:.244,cut:22,offset:11.527,
          present:c=>c.m>=679&&c.m<829||c.m>=1029&&c.m<1237,
          life:{name:'Esme',area:'jam',act:'在六人桌喝茶',rest:true,cover:true}
       });
       q.p.seam.secondCup=root
    }
    if(s<0&&j===1){
       a.sit(0,0,'坐在厨房长桌边',.62,-.092,1.192);
       q.p.sitting.at(-1).zone='jam'
    }
 }
 const tray=t.sub(0,0,0,.759);
 tray.trim(0,.002,0,.494,.012,1.928,0xe4ca93,cloth);
 for(let x of [-.221,.221])tray.bit(x,.012,0,.014,.007,1.928,0xb66a43,cloth);
 tray.post(.015,.009,-.578,.053,.202,0xecd4ab,porcelain,16,.214);
 exchange(tray.sub(.015,-.578,0,.063));
 const potter=tray.sub(-.035,.006);
 potter.post(0,.011,0,.236,.183,0xa24d25,bronze,18,.216);
 potter.post(0,.236,0,.019,.219,0xe4a864,bronze,18);
 potter.post(0,.249,0,.006,.199,jam,porcelain,18);
 for(let s of [-1,1])potter.bit(.224*s,.182,0,.094,.037,.118,brass,bronze);
 for(let j=0;j<16;j++)fruit(potter,.142*cos(j*2.4),.248,.146*sin(j*2.4),.022+.009*cos(j*31),berry,5);
 potter.line([.043,.217,0],[.163,.552,-.073],.017,oak,wood,8,.022);
 jar(tray.sub(.164,.368),false);
 tray.trim(-.052,.024,.639,.42,.021,.411,paper,cloth,.061);
 for(let j=0;j<6;j++)tray.bit(-.097,.036,.559+.038*j,.167+.042*sin(j*11),.003,.006,0x724635,wood,.06);
 fruit(tray,-.144,.114,.451,.08,0xbb3d24,8,q.tiny,true);
 tray.post(-.313,.009,.746,.123,.074,pine,porcelain,12,.081);
 tray.post(-.313,.133,.746,.004,.071,0x663f2d,porcelain,12);
 t.post(0,2.051,0,.859,.016,ink,49);
 t.post(0,1.901,0,.183,.286,0xc97a41,cloth,16,.108);
 t.bulb(0,1.897,0,.354,.032,.354,[7,22.5],0xffcc7d);
 t.light(0,1.746,0,3.769,3.216,0xffd09c,[7,22.5]);
 t.light(.145,2.34,-1.211,2.876,3.24,0xffe1b9,meals);
 q.light(-.781,1.816,-1.982,2.196,3.557,0xfffae9,[7,17]);
 rosette(q,1.701,0,2.226,.24,0)
}
