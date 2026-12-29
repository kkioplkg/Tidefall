// A shop is one or more metric bays. It can expose a real room, a shallow
// vitrine or an entrance to another space. The wall is cut around each pane.
import {bronze,wood,slate,cloth,brick,porcelain} from './mesh.js';
import {part,size,scale,ink,paper,brass,oak} from './streetkit.js';
import {books,pot,desk,lamp,fitting,windowThings} from './belongings.js';
const {abs,ceil,max,min,round,PI}=Math;

export function doorway(q,{double=false,open=false,c=q.K.frame,w=size(double?'pair':'single'),
   h=size(double?'pairH':'singleH'),number='',light=true,wooden=false,mail=false,mat=true,hours}={}){
 const {trim:B,box,bit,pane,stop,K}=q;
 const k=K.material,r=w*.5;
 for(let s of [-1,1]){
    box(s*(r+.041),h*.5,0,.082,h,.18,c,k);
    B(s*(r+.048),h*.5,.11,.026,h,.024,K.metal,bronze)
 }
 box(0,h+.041,.006,w+.168,.082,.19,c,k);
 B(0,.017,0,w,.034,.218,K.sill,slate);
 if(!open){
    const n=double?2:1;
    for(let j=0;j<n;j++){
       const a=w/n,x=(j-(n-1)*.5)*a,s=double?(j?-1:1):1;
       const low=wooden?.921:K.old?.45:.236;
       for(let t of [-1,1])B(x+(a/2-.028)*t,h*.5,-.028,.054,h,.087,c,k);
       B(x,low*.5,-.029,a-.014,low,.087,c,k);
       B(x,h-.039,-.029,a-.018,.078,.093,c,k);
       B(x,.119,.026,a-.08,.118,.025,K.metal,bronze);
       if(wooden)B(x,.55,.023,a-.177,.476,.061,c,wood);
       pane(x,low,-.042,a-.091,h-low-.056);
       if(K.old)B(x,1.82,-.043,a,.038,.066,c,k);
       const side=x+s*(a*.5-.105),y=size('handle');
       for(let t of [-1,1])bit(side,y+t*.142,.054,.027,.026,.147,brass,bronze);
       B(side,y,.135,.028,.333,.029,brass,bronze);
    }
    stop(0,.018,w+.074,.21,'店门')
 }
 if(mat)B(0,.016,.401,w+.013,.033,.545,0x694435,cloth);
 if(number){
    const x=-(r+.196);
    B(x,1.697,.132,.247,.178,.048,0x223844,49);
    q.type(x,1.644,.163,String(number),.096,.214,{color:paper,metal:true});
    bit(x,1.327,.109,.087,.177,.103,brass,bronze);
    bit(x,1.342,.171,.047,.051,.044,ink,49)
 }
 if(mail){
    const x=r+.233;
    B(x,1.018,.196,.34,.396,.232,c,49);
    B(x,1.13,.317,.25,.033,.029,ink,49);
    B(x,1.224,.206,.398,.035,.273,brass,bronze)
 }
 if(light)q.bulb(0,h+.023,.129,w*.414,.019,.071,hours);
 return {r,h}
}
function window(q,w,bay){
 const {K,trim:B,box,pane,stop}=q;
 const bottom=bay.sill??size('sill',K.old?.53:.18),H=size('paneH',K.old?.19:.865);
 const k=K.material,c=bay.color??K.frame;
 const count=ceil(w/(scale.paneW[1]-.06)),b=w/count;
 box(0,bottom/2,-.042,w,bottom,.28,c,k);
 B(0,bottom-.031,.137,w+.061,.089,.256,K.sill,slate);
 B(0,.093,.099,w,.151,.068,K.sill,slate);
 if(K.old)for(let i=0;i<count;i++)B((i-(count-1)*.5)*b,bottom*.53,.117,b-.181,.164,.037,K.metal,wood);
 for(let i=0;i<=count;i++){
    const x=-w/2+b*i;
    B(x,bottom+.5*H,.019,i===0||i===count?.071:.056,H,.124,c,k);
    if(i!==count)pane(x+b*.5,bottom,-.017,b-.034,H)
 }
 const y=bottom+H;
 B(0,y,.028,w+.018,.114,.187,c,k);
 if(K.old||bay.leaded){
    B(0,y-.409,.021,w,.047,.116,c,k);
    const n=ceil(w/.404);
    for(let i=1;i<n;i++)B(-.5*w+i*w/n,y-.205,.021,.022,.401,.078,c,k)
 }
 if(bay.blind)windowThings(q.sub(0,-.131,0,bottom+.037),'blinds',w-.038,H-.074,0x837464);
 stop(0,-.036,w,.273,'橱窗')
}
export function canopy(q,w,kind='fabric',c=q.K.shade,hours,reach){
 const {trim:B,K,box,detail,glass,pt,line,post,bulb}=q;
 const fabric=kind==='fabric',d=reach??(fabric?1.556:1.674);
 const lip=fabric?size('hem')+.117:3.741,top=fabric?2.872:lip+.137;
 const n=ceil(w/(fabric?.251:1.488));
 for(let i=0;i<n;i++){
    const x1=w*(i/n-.5),x2=w*((i+1)/n-.5),tint=fabric&&i%6===0?0xf2dcb9:c;
    (fabric?detail:glass).polygon([pt(x1,top,.033),pt(x1,lip,d),pt(x2,lip,d),pt(x2,top,.033)],tint,fabric?cloth:14);
    if(fabric)B((x1+x2)/2,lip-.077,d,x2-x1+.003,.162,.029,tint,cloth)
 }
 for(let t of [-1,1]){
    const x=t*(w/2-.055);
    line([x,lip-.029,d],[x,top-.027,0],.026,K.metal,bronze);
    line([x,lip-.034,d-.043],[x,top+(fabric?-.659:.586),0],.018,K.frame,49);
    if(fabric)detail.polygon([pt(x,top,0),pt(x,lip,d),pt(x,lip,0)],c,cloth)
 }
 box(0,lip-.01,d-.029,w+.04,.066,.082,K.frame,49);
 if(!fabric){
    for(let i=1;i<n;i++)line([w*(i/n-.5),top,0],[w*(i/n-.5),lip,d],.026,K.frame,49);
    for(let s of [-1,1]){
       post(s*w*.268,top-.103,.269,.086,.12,ink,49);
       bulb(s*w*.268,top-.105,.269,.134,.04,.134,hours)
    }
 }
}
export function blade(q,label,c=ink,hours,base=size('blade')){
 const {trim:B,line}=q;
 B(0,base+.683,.304,.056,.057,.607,brass,bronze);
 for(let z of [.139,.539])B(0,base+.596,z,.021,.157,.027,brass,bronze);
 B(0,base+.282,.34,.088,.571,.56,brass,bronze);
 for(let s of [-1,1]){
    const face=q.sub(.049*s,.34,s*PI/2);
    face.trim(0,base+.285,0,.525,.531,.023,c,49);
    face.type(0,base+.192,.021,label,.167,.457,{hours,space:4});
    face.trim(0,base+.124,.021,.273,.013,.009,brass,bronze)
 }
}
function fascia(q,bay,w,index){
 const {K,box,trim:B,type}=q;
 const c=bay.color??K.frame,h=size('fascia'),b=size('sign',K.old?.15:.44);
 box(0,b+h/2,.024,w-.074,h,.292,c,K.material);
 for(let s of [-1,1])B(0,b+(s===1?h:0),.151,w-.043,.044,.124,K.metal,bronze);
 for(let s of [-1,1])B(s*(w/2-.099),b+.5*h,.17,.047,h-.043,.046,K.metal,bronze);
 const H=bay.letter??size('letter',index%2?.4:.72);
 if(bay.name)type(0,b+.5*(h-H),.187,bay.name,H,w-.42,{
    font:bay.font||'narrow',space:bay.space??(bay.font==='brush'?0:12),hours:bay.hours,color:bay.ink??0xffe8bd,metal:bay.paint,lit:!bay.paint
 })
}
export function vitrine(q,bay,w){
 const {trim:B,box,light,bulb,post,K}=q;
 const d=bay.depth??(K.old?2.737:3.143),end=-d+.151,c=bay.back??(K.old?0xb0825c:0xbca682);
 box(0,1.87,-d,w,3.74,.197,c,slate);
 box(0,.008,-d*.5,w,.061,d,0x96785d,wood);
 box(0,3.453,-d*.5,w,.112,d,K.soffit,wood);
 for(let s of [-1,1])B(s*(w*.5-.047),1.733,-d*.5,.082,3.463,d,c,slate);
 if(bay.display==='shelves'||bay.display==='press'){
    books(q,0,.622,end+.091,w-.445,4,1);
    B(0,.558,-1.349,w*.68,1.089,.596,oak,wood);
    B(0,1.122,-1.349,w*.68+.055,.068,.64,paper,slate);
    desk(q.sub(.181,-1.24,.034,1.16),'news');
    lamp(q,-w*.178,1.16,-1.268,bay.hours);
 }else if(bay.display==='flowers'){
    for(let j=0;j<3;j++){
       const z=-.564-j*.647,t=.551+.37*j;
       B(0,t*.5,z,w*.744,t,.52,0x574737,wood);
       for(let i=-2;i<=2;i++)pot(q,i*w*.137,t,z,.164+.034*((i+j+3)%3),i%2?0x9b5538:0x52786c)
    }
 }else if(bay.display==='closed'){
    windowThings(q.sub(0,-.441,0,.069),'blinds',w-.274,2.68,0x645a52);
    bulb(0,.561,-.176,w*.769,.021,.034,[0,24],0xffbd7e,q.detail,.21)
 }else{
    for(let i of [-1,1]){
       const x=i*w*.257;
       B(x,.526,end+.387,w*.363,1.035,.612,oak,wood);
       B(x,1.066,end+.387,w*.373,.087,.647,paper,porcelain);
       B(x,1.86,end,w*.294,.972,.085,0x4a716a,cloth);
       if(i>0)pot(q,x,1.11,end+.394,.217);
       else lamp(q,x,1.11,end+.397,bay.hours)
    }
 }
 for(let s of [-1,1]){
    const x=w*.224*s,z=-.938;
    post(x,2.895,z,.49,.012,brass,bronze,6);
    post(x,2.748,z,.176,.171,bay.color||ink,49,10,.049);
    bulb(x,2.736,z,.239,.037,.239,bay.hours,0xffdba1)
 }
 light(0,2.311,-1.203,4.673,4.71,bay.lamp||0xffcc88,bay.hours)
}

// Run is a line segment in the building frame. Reversing it puts the shops
// on the other side of the street. Centres are measured, never auto-scaled.
export function frontage(set,from,to,bays,{edge=[],lane=4.649,base=0,h,porchDepth=3.233}={}){
 const dx=to[0]-from[0],dz=to[1]-from[1],length=Math.hypot(dx,dz);
 const q=part(set,from[0],from[1],Math.atan2(-dz,dx),base),{K}=q;
 if(abs(bays.reduce((a,b)=>a+b.w,0)-length)>.005)throw Error('Bay widths do not match '+set.tag);
 const H=h??size(K.old?'oldFloor':'newFloor'),doors=[],centres=[];
 const [a,b]=scale[K.old?'oldBay':'newBay'];
 let u=0;
 for(let [i,bay] of bays.entries()){
    const {w,door='none',open=false,cover='none',hours,join=false}=bay;
    if(!join&&(w<a-.001||w>b+.001))throw Error('Bay outside walking scale '+set.tag+' #'+i);
    const x=u+w*.5,A=q.sub(x,0),c=bay.color||K.frame,k=K.material;
    centres.push(x);
    const half=w*.5-.128;
    for(let s of [-1,1]){
       const x=s*(w/2-.064);
       A.box(x,H*.5,0,.128,H,.481,K.old?K.side:K.masonry,K.old?brick:slate);
       A.trim(x,.218,.058,.136,.436,.483,K.sill,slate);
       A.trim(s*(w/2-.113),1.701,.258,.042,2.586,.046,c,k)
    }
    const gap=door!=='none',dw=bay.width??size(bay.double?'pair':'single',(i*37%10)*.1);
    const pad=dw*.5+.124,centre=gap?(door==='left'?-half+pad:door==='right'?half-pad:0):0;
    if(gap){
       const side=A.sub(centre,0);
       const {h:dh}=doorway(side,{double:bay.double,w:dw,open,c,number:bay.number,mail:bay.mail,
          wooden:bay.wooden,hours,mat:bay.mat});
       side.pane(0,dh+.088,-.04,dw,2.78-dh-.076);
       for(let s of [-1,1])side.trim(s*(dw*.5+.041),2.553,0,.082,.517,.141,c,k);
       doors.push({x:x+centre,w:dw,h:dh,open});
    }
    const spans=gap?[[-half,centre-pad],[centre+pad,half]]:[[-half,half]];
    for(let [l,r] of spans)if(r-l>.064){
       const win=A.sub((l+r)*.5,0);
       window(win,r-l,bay);
       if(bay.sillItems)bay.sillItems(win,r-l)
    }
    A.box(0,(H+2.684)*.5,-.062,w,H-2.684,.247,K.masonry,slate);
    fascia(A,bay,w,i);
    if(bay.blade)blade(A.sub(w*.5-.118,.272),bay.blade,c,hours);
    if(cover==='porch'){
       const e=bay.eave??size(K.old?'oldEave':'newEave');
       A.box(0,e+.104,porchDepth*.5,w+.003,.22,porchDepth,K.soffit,wood);
       A.trim(0,e,porchDepth-.02,w,.293,.182,c,k);
       A.trim(0,e+.155,porchDepth,w,.058,.267,K.metal,bronze);
       for(let j of i===0?[-1,1]:[1]){
          const x=j*w*.5;
          A.box(x,e*.5,porchDepth-.213,.193,e,.212,c,k);
          A.stop(x,porchDepth-.213,.21,.224,'檐柱')
       }
       A.bulb(0,e-.034,porchDepth*.617,.223,.057,.223,hours)
    }else if(cover!=='none')canopy(A,w-.033,cover,bay.shade??(K.old?c:0x8c989b),hours,bay.reach);
    if(bay.room)bay.room(A,bay,w);
    else if(bay.display)vitrine(A,bay,w);
    for(const [name,x,z,turn=0,label] of bay.items||[])fitting(A.sub(x,z,turn),name,label);
    u+=w
 }
 const used=[];
 for(const [i,item] of edge.entries()){
    const target=(i+.5)*length/edge.length;
    const x=[0,.877,-.877,1.716,-1.716,2.473,-2.473].map(t=>target+t).find(a=>a>.693&&a<length-.693&&
       !doors.some(d=>abs(d.x-a)<d.w*.5+.717)&&!used.some(t=>abs(t-a)<1.742));
    if(x!==undefined){
       used.push(x);fitting(q.sub(x,lane,PI),item)
    }
 }
 return {q,doors,centres,used,length}
}
