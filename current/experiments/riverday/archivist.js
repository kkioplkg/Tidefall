// The public archive still has three cards. The worker's counter and
// listening station are separate from the shelves and the through aisle.
import * as T from 'three';
import {home as H} from './layout.js';
import {makeRowan} from '../../migration/People/Rowan/Rowan.mjs';
import {wood,cloth,bronze,porcelain} from './mesh.js';
import {building,part,brass,ink,oak,paper} from './streetkit.js';
import {carry} from './street-acts.js';
import {member} from './life-clock.js';
import {reachArm} from './reach-arm.js';
import {localBody} from './parade.js';
import {contact} from './visitors.js';
import {ease} from './weather.js';
import {rosette} from './tender.js';
const {sin,cos,PI,abs}=Math;
const deep=0x28423e,olive=0x486761,cognac=0x8e4929,claret=0x823c35,ivory=0xf3ddb2;
const tau=2*PI,opening=[8.5,20.75];
const duty=c=>c.m>=opening[0]*60&&c.m<opening[1]*60&&(c.m<774||c.m>=847);
const bind=(item,tag)=>{item.zone='echo';item.id=tag;return item};
function leaves(q){
 const tray=q.sub(-7.061,-2.316,0,.902);
 tray.post(0,.008,0,.198,.094,olive,porcelain,14,.139);
 tray.post(0,.182,0,.038,.151,deep,porcelain,14);
 tray.post(0,.22,0,.015,.125,0x533829,wood);
 rosette(tray,0,.237,0,.342,.31,15,tray.detail);
 for(const s of [-1,1]){
    const a=q.sub(s*5.247,-2.026);
    a.trim(0,.804,0,4.72,.074,.057,brass,bronze);
    a.trim(0,.441,-.052,4.474,.551,.056,deep,wood);
    a.trim(0,.167,-.006,4.537,.058,.094,0x9e6d3a,bronze);
    for(let j=-2;j<=2;j++){
       const b=a.sub(j*.879,0);
       b.trim(0,.436,0,.823,.444,.061,olive,wood);
       b.trim(0,.446,.04,.378,.127,.031,brass,bronze);
       b.trim(0,.449,.058,.322,.079,.014,ivory,cloth);
       for(let n=-2;n<=2;n++)b.bit(n*.041,.449,.068,.02,.029,.004,ink,wood);
       b.line([-.092,.331,.076],[.092,.331,.076],.021,brass,bronze)
    }
    for(let j of (s===1?[-6,-3,0,3,6]:[-6])){
       const b=a.sub(j*.283,-.532);
       b.trim(.07,1.117,0,.298,.402,.049,claret,cloth);
       b.trim(.07,1.207,.039,.242,.07,.038,ivory,cloth);
       b.type(.07,1.185,.061,'0'+(5+j/3),.053,.161,{color:ink});
       b.trim(.07,1.093,.032,.182,.011,.025,brass,bronze)
    }
    const mat=q.sub(s*5.258,-1.232);
    mat.trim(0,.012,0,4.882,.011,1.33,s>0?0x644634:0x52635a,cloth);
    for(const j of [-1,1]){
       for(let i=0;i<2;i++)mat.trim(0,.019,j*(.522+i*.053),4.699,.002,.016,0xc59261,cloth);
       mat.trim(j*2.316,.019,0,.018,.002,1.161,0xc59261,cloth)
    }
 }
}
// Four bronze sleeves, a small moving pickup and a vertical display.
// No image is pasted onto the turntable or the paper catalogue.
function reader(q){
 const {p}=q;
 const desk=q.sub(-5.684,-2.63,0,.902);
 desk.trim(0,.032,0,1.274,.062,.951,deep,wood);
 desk.trim(0,.076,0,1.261,.04,.925,cognac,wood);
 desk.trim(0,.109,0,1.197,.036,.897,ink,49);
 desk.trim(0,.343,-.366,1.247,.445,.082,brass,bronze);
 desk.trim(0,.356,-.323,1.199,.382,.024,deep,wood);
 desk.type(0,.419,-.297,'09   /   DAWN',.086,.864,{color:ivory,metal:true});
 const head=carry(p,p.scene,'Reading head',a=>{
    a.trim(0,0,0,.012,.184,.021,0xffe0a3,bronze);
    a.trim(0,-.086,.001,.034,.027,.023,claret,cloth)
 });
 head.rotation.y=desk.F.a;
 const wave=(j,y)=>.022+.019*(1+sin(j*.482+y*39))+.059*(1+cos(j*.233))*abs(cos(j*.379));
 for(let i=0;i<53;i++){
    const x=(i-26)*.0191,h=wave(i,.75);
    desk.bit(x,.294,-.294,.011,h*.66,.017,i%7?0xc69159:ivory,bronze)
 }
 const platen=desk.sub(-.111,.069);
 for(let [r,y,c]of [[.314,.148,brass],[.296,.158,deep],[.257,.162,0x45686b],[.23,.165,0x28494d],[.176,.168,olive],[.14,.171,deep],[.108,.174,brass],[.091,.177,paper],[.017,.182,ink]])
    platen.post(0,y-.017,0,.018,r,c,bronze,40);
 for(let i=0;i<48;i++){
    const a=tau*i/48;
    platen.bit(sin(a)*.281,.161,cos(a)*.281,.003,.005,i%6?.016:.028,ivory,bronze,a)
 }
 const sweep=carry(p,p.scene,'Sound glass',a=>{
    a.trim(0,.007,.168,.009,.008,.212,0xf9df9e,bronze);
    a.post(0,.008,.216,.011,.023,0xd47738,cloth,10);
    for(let i=0;i<3;i++){
       const u=tau*i/3;
       a.trim(.069*sin(u),.016,.069*cos(u),.013,.007,.023,ink,wood,u)
    }
 });
 sweep.position.set(...platen.pt(0,.173,0));
 p.ticks.push(()=>{
    const elapsed=p.sound?.elapsed??-1;
    sweep.visible=head.visible=p.camera.position.distanceToSquared(sweep.position)<28**2;
    if(!head.visible)return;
    const a=elapsed<0?0:elapsed/9;
    sweep.rotation.y=desk.F.a-a*3*tau;
    head.position.set(...desk.pt(-.514+a*1.027,.292,-.264))
 });
 for(let i=0;i<3;i++){
    const z=-.144+i*.201;
    desk.post(.407,.126,z,.024,.081,brass,bronze,18);
    desk.post(.407,.149,z,.037,.067,i===2?claret:olive,49,18,.061);
    desk.bit(.407,.189,z-.032,.006,.004,.033,ivory)
 }
 desk.type(-.031,.024,.492,'PALE  QUAY   /   09',.062,.989,{color:paper});
 const id=bind(q.story(-5.558,-1.722,()=>p.sound?.elapsed>=0?'停止播放':'试听《旧港的九秒》',(k,say)=>{
    const s=p.sound;
    if(s&&s.elapsed>=0){s.stopTake();say('玻璃盘停了下来。',2200);return}
    if(!s?.hear('echo')){
       say('《旧港的九秒》　桥上第一辆车、两只碗、开船前的铃。按 O 开启声音，再按 E 试听。',5580);
       return
    }
    k.heardQuay=true;
    say('《旧港的九秒》　清晨，白榆长桥下。',3810)
 },1.291),'quay-listen');
 return {head,sweep,id}
}

function notes(q){
 const desk=q.sub(-3.968,-3.567,0,.901);
 const mat=desk.sub(.015,.141,-.137);
 mat.trim(0,.009,0,.71,.016,.533,olive,cloth);
 mat.trim(0,.033,0,.488,.031,.398,cognac,wood);
 for(let s of [-1,1]){
    const leaf=mat.sub(.112*s,.017,0,.049);
    leaf.trim(0,.012,0,.224,.023,.336,ivory,cloth);
    for(let j=0;j<11;j++){
       leaf.bit(0,.025,-.133+.026*j,.146+.031*cos(j*4.63),.002,.004,j===9?claret:0x7e725e,cloth)
    }
 }
 for(let j=0;j<6;j++)mat.post(0,.056,j*.053-.122,.022,.008,brass,bronze,6);
 const tray=desk.sub(.562,.57);
 tray.trim(0,.017,0,.394,.032,.391,oak,wood);
 for(let j=0;j<13;j++){
    tray.trim(.034*cos(j*1.2),.036+j*.01,0,.282,.009,.249,j%2?paper:0xcd955c,cloth,.134*cos(j*1.66))
 }
 tray.bit(-.013,.165,0,.174,.009,.068,deep,wood,.312);
 const stand=desk.sub(.017,1.167);
 stand.trim(0,.016,0,.684,.031,.118,brass,bronze);
 stand.trim(0,.109,0,.621,.171,.047,deep,wood);
 stand.type(0,.073,.031,'ROWAN',.082,.515,{metal:true,color:ivory});
 const pot=desk.sub(-.437,.408);
 pot.post(0,0,0,.164,.076,cognac,porcelain,16,.083);
 pot.post(0,.164,0,.01,.067,ink,wood,14);
 for(let j=-2;j<=2;j++)pot.line([0,.143,.011*j],[.06*j,.31+.044*cos(1.713*j),-.016*j],.009,j===1?claret:oak,wood,6);
 // Flat envelopes on the shelf the visitor can see through the glass.
 for(let i=0;i<4;i++){
    const w=-.276+i*.142;
    desk.bit(w,.033,1.114,.107,.018,.159,ivory,cloth,.193*i-.29);
    desk.bit(w,.044,1.114,.089,.006,.096,i===2?claret:olive,cloth,.193*i-.29)
 }
}
function keeperColour(root){
 // The walker and the rower have their own copies of the skinned rig.
 // Reserve the copper waistcoat and short blue ribbon for the keeper.
 const tint=new T.Color(),garment=new T.Color(0x994c37),hair=new T.Color(0x764433);
 root.traverse(o=>{
    if(!o.isMesh)return;
    o.material=o.material.clone();o.castShadow=false;
    const strand=o.name==='Rowan_Strand';
    if(o.name!=='Rowan_Fabric'&&!strand)return;
    const copy=new T.BufferGeometry(),g=o.geometry;
    copy.setIndex(g.index);
    copy.morphAttributes=g.morphAttributes;copy.morphTargetsRelative=g.morphTargetsRelative;
    for(const [k,a] of Object.entries(g.attributes))copy.setAttribute(k,k==='color'?a.clone():a);
    const {color}=copy.attributes;
    for(let i=0;i<color.count;i++){
       tint.fromBufferAttribute(color,i);
       if(strand)tint.lerp(hair,.283);
       else if(tint.g>tint.r*1.217&&tint.g>tint.b*.743&&tint.b>tint.r*1.07)
          tint.copy(garment).multiplyScalar(.431+2.768*color.getY(i));
       else continue;
       color.setXYZ(i,tint.r,tint.g,tint.b)
    }
    o.geometry=copy
 })
}

function recordist(q){
 const {p}=q;
 const a=makeRowan(T),root=a.root;
 keeperColour(root);p.scene.add(root);
 const F=q.sub(-3.968,-3.949).F;
 const shade=localBody(p,root,.165),shadow=contact(p);
 const body={id:255,hero:true,x:F.x,y:q.Y+.006,z:F.z,ground:q.Y+.006,
    yaw:F.a,act:'stand',speed:0,beat:0,run:0,jump:0};
 const ribs=root.getObjectByName('Rowan_Ribs'),neck=root.getObjectByName('Rowan_Neck');
 const left=reachArm(root,root,1,'Rowan'),right=reachArm(root,root,-1,'Rowan');
 const hand=id=>root.getObjectByName('Rowan_'+id);
 const writing=hand('R_Wrist'),thumb=hand('R_Thumb'),index=hand('R_Index'),grip=hand('R_Curl');
 const rest=hand('L_Wrist'),fingers=hand('L_Curl'),straight=hand('L_Index');
 const pencil=carry(p,root,'Archive pencil',n=>{
    n.line([0,0,0],[-.013,.026,-.008],.003,oak,wood,6,.009);
    n.line([-.013,.026,-.008],[-.082,.161,-.061],.009,0xab5631,wood,6);
    n.line([-.082,.161,-.061],[-.091,.181,-.069],.0091,brass,bronze,6)
 });
 // Protect her standing room, leaving the rear passage open.
 const space=q.stop(-3.968,-3.952,.527,.401,'档案员');
 space.away=true;
 const visits=member(p,root,{name:'Rowan',area:'echo',act:'誊写前一晚的采声卡',cover:true});
 const controls={root,visits,pencil,awake:false,until:-1,now:0};
 shadow.position.set(F.x,q.Y+.018,F.z);shadow.scale.set(.637,.398,1);
 root.visible=shadow.visible=false;
 p.ticks.push((c,t)=>{
    const me=p.resident?.p;
    // If someone waited in her spot through lunch, let them leave first.
    const waiting=space.away&&me?.place==='echo'&&(me.x-F.x)**2+(me.z-F.z)**2<.715**2;
    controls.now=t;controls.awake=duty(c)&&!waiting;space.away=!controls.awake;
    const d=(p.camera.position.x-F.x)**2+(p.camera.position.z-F.z)**2+(p.camera.position.y-q.Y)**2;
    if(space.away||d>43**2){root.visible=shadow.visible=false;return}
    a.tick(t,body,false);
    root.visible=shadow.visible=true;shade(c);
    const remaining=controls.until-t;
    const look=remaining>0&&remaining<7?ease(0,.517,remaining)*ease(6.37,5.881,remaining):
       .59*ease(.585,.943,cos(.743*t+.822));
    const lean=.273-.179*look+.026*sin(.718*t);
    ribs.rotateX(lean);neck.rotateX(.303-.449*look+.031*cos(1.56*t));
    neck.rotateY(-.113+.225*look+.074*sin(.646*t));
    root.updateWorldMatrix(false,true);
    const wobble=(1-look)*.027;
    const x=-.115+wobble*sin(t*5.714),y=.977+.052*look,z=.548+wobble*cos(1.77*t);
    left(.174,.992,.504,-1.418);
    rest.rotateY(-1.361);fingers.rotation.z=-.113;straight.rotation.z=-.078;
    right(x,y+.051,z,-1.249);
    writing.rotateY(.263);writing.rotateZ(.239);
    thumb.rotation.z=.564;index.rotation.z=.994;grip.rotation.z=1.186;
    pencil.position.set(x+.064,y,z+.021);
    pencil.rotation.y=.12*sin(3.7*t)
 });
 const prompt=k=>!controls.awake?'翻到采声簿的末页':
    k.heardQuay&&!k.keptQuay?'问问洛温那两声碗响':k.metRowan?'再和洛温聊两句':'和洛温打个招呼';
 bind(q.story(-3.841,-1.804,prompt,(k,say)=>{
    if(!controls.awake){
       say('“早八点半到晚八点四十五，午休十二点五十四分到两点零七分。”　洛温在下面添了一句，玻璃盘随时可以用。',6200);return
    }
    controls.until=controls.now+6.37;
    let line;
    if(k.heardQuay&&!k.keptQuay){
       line=k.metRowan?'“那两声碗响，我也舍不得剪。给你留了一份，回家在窗边就能听。”':
          '“我叫洛温。我妈一听就认出是她常去的早饭铺。喜欢吗？给你留一份，放在家里那盏台灯旁吧。”';
       k.metRowan=k.keptQuay=true
    }else if(!k.metRowan){
       k.metRowan=true;
       line='“我叫洛温。录到第一班车的时候，碗碰了一下。我妈一听就知道，是她常去的那家早饭铺。”'
    }else if(k.keptQuay){
       line=k.clockShop?'“你也发现那只慢两分钟的钟了？等到桥上报时，站在店门口能听见两次。”':
          '“下回走到桥底下，停一会儿。两边的埠头有各自的回音。”'
    }else line='“左边的玻璃盘。九秒刚好，能听见车从桥上过去、柜台上两只碗，还有最后一声船铃。”';
    say(line,6150)
 },1.329),'quay-rowan');
 return controls
}
export function atTheArchive(p,F,Y){
 const set=building(p,F,'Pale Quay','old',Y),q=part(set);
 leaves(q);notes(q);
 const person=recordist(q),player=reader(q);
 q.light(-3.821,2.224,-3.084,2.184,3.067,0xffd4a6,[0,24],true);
 q.light(-5.798,1.864,-2.082,1.342,2.335,0xffe6b7,[0,24],true);
 q.light(5.438,2.634,-2.814,2.681,3.171,0xffcf8e,[0,24],true);
 p.quayArchive={F,person,player,copy:homeCopy(p)};
 set.finish(85)
}

// A duplicate made by the archive sits beside the apartment's existing
// tabletop assistant. The window seat, the curtains and the flowers keep
// separate approaches. A listening copy does not start by entering a room.
function homeCopy(p){
 const mark=carry(p,p.scene,'Copy 09',q=>{
    q.trim(0,.005,0,.197,.01,.134,cognac,wood);
    q.trim(0,.011,0,.19,.004,.128,brass,bronze);
    q.trim(0,.014,0,.181,.003,.121,deep,cloth);
    q.post(-.033,.016,0,.002,.048,brass,bronze,40);
    q.post(-.033,.018,0,.002,.043,olive,porcelain,40);
    q.post(-.033,.02,0,.002,.019,ivory,porcelain,30);
    q.post(-.033,.022,0,.003,.004,claret,porcelain,12);
    for(let i=0;i<19;i++){
       const a=tau*i/19;
       q.bit(-.033+.035*sin(a),.021,.035*cos(a),.0013,.002,i%4?.007:.013,ivory,bronze,a)
    }
    for(let i=0;i<12;i++)
       q.bit(.027+.0042*i,.016,0,.0029,.002,.008+.054*abs(sin(5.72*i)*cos(i*.388)),ivory,cloth);
    for(let s of [-1,1])q.bit(.05,.017,.041*s,.051,.002,.004,brass,bronze)
 });
 const cursor=carry(p,mark,'Nine seconds',q=>q.trim(0,0,0,.002,.002,.065,0xff8651,cloth));
 mark.position.set(H.x+3.716,H.y+.7955,H.z+.927);
 mark.rotation.y=-.166;
 p.ticks.push(()=>{
    mark.visible=!!p.kept?.keptQuay&&p.camera.position.distanceToSquared(mark.position)<28**2;
    if(!mark.visible)return;
    const t=p.sound?.elapsed??-1;
    cursor.visible=t>=0;cursor.position.set(.026+.052*t/9,.02,0)
 });
 function listen(say){
    if(p.sound?.elapsed>=0){p.sound.stopTake();say('屋里又只剩下窗外的声音。',2900);return}
    if(p.sound?.hear('home'))say('《旧港的九秒》　洛温留给你的那一份。',3990);
    else say('桥上的车轮，两只碗，一声船铃。按 O 开启声音，再按 E 重听。',4850)
 }
 return {mark,cursor,listen}
}
