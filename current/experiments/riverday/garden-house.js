// Garden houses are laid out from the front door. The street, porch,
// sash pockets and the much smaller rear gardens share one metre frame.
import {Draw,wood,shingle,timber,cloth,brick,slate,bronze,gypsum,linear,rng} from './mesh.js';
import {putAway} from './life-clock.js';
import {quietRoom,eveningRoom} from './garden-rooms.js';
import {part,paper,brass,ink} from './streetkit.js';
import {bench,pot,windowThings} from './belongings.js';
import {frameGreen,pearMark,linen,rosette} from './tender.js';
const {PI,cos,sin}=Math;
const slateBlue=0x484b50,weather=0x93816a,terracotta=0xa15a38;
export const paintBox=[
 // lime or painted timber, roof, sashes, front door, brick at the foot
 [0xeee1c1,0x8b4933,0x345952,0x27514a,0x9e633e],
 [0xdac399,0x4c5557,0xe9dfc7,0x82412f,0x94513c],
 [0xb6c7b8,0x53605e,0xeee1c1,0x324856,0x955e3d],
 [0xcb8e6b,0x534e4c,0xf2e1bc,0x325956,0x914631],
 [0xece2c9,0x5a5d61,0x696344,0x7c403a,0x98503b],
 [0xb1bfcb,0x6c544a,0xffedcd,0x394e53,0x8c5434]
];
// Ridgeline along local X, gables at its ends. Four real fascia boards,
// two verges, an eaves gutter and a raised cap instead of a scaled prism.
export function roof(q,w,d,y,rise,c,wall,mat=gypsum,over=.32,bar=0xe9d6b0,clad=shingle){
 const W=w*.5+over,L=d*.5+over,Y=y+rise,low=y-2*over*rise/d;
 const {shell:g,pt,detail,box,line}=q;
 const pitch=(x,z)=>pt(x,Y-2*rise*Math.abs(z)/d,z);
 for(let s of [-1,1]){
    const cap=[pt(s*w*.5,y,-d*.5),pt(s*w*.5,Y,0),pt(s*w*.5,y,d*.5)];
    if(wall!=null)g.polygon(cap,wall,mat);
    const end=[pitch(-W,0),pitch(-W,s*L),pitch(W,s*L),pitch(W,0)];
    g.polygon(s>0?end:end.reverse(),c,clad);
    box(0,low-.085,s*L,W*2,.173,.117,bar,wood);
    line([-W,low-.049,s*(L+.069)],[W,low-.049,s*(L+.069)],.066,slateBlue,49,7);
    for(let i of [-1,1]){
       g.truss(pitch(s*W,0),pitch(s*W,i*L),.164,.15,bar,wood);
       const x=s*(w/2-.175);
       if(d>6&&i===s){
          line([x,0,i*(d*.5+.072)],[x,low-.39,i*(d*.5+.072)],.053,0x565c57,49,8);
          line([x,low-.39,i*(d*.5+.072)],[x,low-.068,i*L],.057,0x565c57,49,8)
       }
    }
    for(let x=-w*.5+.24;x<w*.5;x+=.673)detail.truss(
      pt(x,y-.162,s*(d*.5-.104)),pt(x,low-.172,s*(L-.051)),.09,.119,bar,wood)
 }
 box(0,Y+.027,0,2*W+.06,.166,.216,c,clad)
}

export function sash(q,w,h,c,hours,seed=0,shutters=false,room=0){
 const R=rng(seed),D=-.071;
 // Open gaps in the wall terminate in a shallow room. The back board
 // darkens at dusk, then the shade at one side lights up, on its own clock.
 if(room===1||room===2)eveningRoom(q,room===1,hours);
 else if(!room)quietRoom(q,w,h,hours,seed);
 for(let s of [-1,1]){
    q.box(s*w*.5,h*.5,-.16,.102,h+.148,.434,c,wood);
    q.trim(0,s>0?h:0,-.116,w+.142,.089,.432,c,wood);
    if(shutters){
       const u=s*(w*.75+.114);
       q.trim(u,h*.5,.048,w*.459,h+.047,.088,frameGreen,wood);
       for(let j=-2;j<=2;j++)q.bit(u+j*w*.087,h*.5,.092,.012,h-.031,.023,0x527367,wood);
       for(let t of [.16,h-.157])q.trim(u,t,.098,w*.446,.077,.039,c,wood)
    }
 }
 q.trim(0,h*.523,D,w,.047,.072,c,wood);
 q.trim(0,h*.5,D,.057,h,.074,c,wood);
 q.trim(0,-.061,.038,w+.299,.108,.369,weather,slate);
 const shade=(seed%3===1)?0xe9cc98:0xeadbc3;
 const curtain=q.sub(0,-.002,0,-.004);
 for(let s of [-1,1]){
    const wide=w*(room?.117+R()*.066:.129+R()*.188);
    for(let i=0;i<5;i++)curtain.trim(s*(w*.458-wide*(i+.5)/5),h*.49,-.231+.028*cos(i*2.45),
       wide*.217,h*.91,.079,i%2?shade:linear(shade,.758),cloth)
 }
 q.pane(0,.012,D-.033,w-.068,h-.036,0x69776d);
 if(seed%4===3)windowThings(q.sub(.186,.194,0,.005),'plant');
 if(seed%8===0)windowThings(q.sub(-.172,.132,0,.004),'cat',1.15,h,0x79513b)
}

export function entry(q,w,c,number){
 q.box(0,1.155,-.088,w,2.31,.155,c,wood);
 for(let s of [-1,1]){
    q.trim(s*(w*.5+.036),1.17,.014,.12,2.412,.131,linen,wood);
    for(let y of [.373,1.036]){
       q.trim(s*w*.219,y,.013,w*.359,.526,.038,linear(c,.746),wood);
       q.trim(s*w*.219,y,.038,w*.287,.452,.033,c,wood)
    }
    q.trim(s*w*.21,1.815,.028,w*.366,.672,.032,0x344441,1)
 }
 q.trim(0,2.348,.037,w+.31,.117,.191,linen,wood);
 q.trim(0,1.355,.065,.301,.066,.044,brass,bronze);
 q.post(.377,.869,.084,.251,.027,brass,bronze,7);
 q.type(0,1.737,.071,number,.154,.485,{color:linen,metal:true,g:q.tiny})
}

export function porch(q,w,door,seat='坐到门廊下',occupied=false){
 const dim=1.572;
 q.box(0,.01,.758,w,.086,dim,0x92633e,wood);
 q.shell.truss(q.pt(0,2.989,-.075),q.pt(0,2.571,1.784),w+.38,.11,0x485659,49);
 q.box(0,2.479,1.678,w+.36,.181,.126,linen,wood);
 for(let s of [-1,1]){
    const u=s*(w*.5-.176);
    q.box(u,1.311,1.38,.139,2.526,.139,linen,wood);
    q.trim(u,.447,1.38,.251,.849,.249,door,wood);
    q.trim(u,.876,1.38,.295,.074,.297,paper,wood);
    q.detail.truss(q.pt(u,1.922,1.38),q.pt(u-s*.442,2.397,1.38),.073,.086,linen,wood);
    q.stop(u,1.38,.242,.242,'廊柱')
 }
 const hours=[17.5,23];
 q.trim(0,2.528,.701,.18,.371,.18,ink,49);
 q.bulb(0,2.391,.701,.212,.225,.212,hours,0xffb764,q.shell,occupied?1.412:1);
 q.light(0,2.27,.728,occupied?3.168:2.21,3.366,0xffbb71,hours,true);
 if(seat)bench(q.sub(-(w*.25+.162),.526,0,.046),{length:1.473,c:door,sit:seat,occupied});
 pot(q,w*.5-.51,.059,.559,.217,terracotta,true)
}

// Fragments between doors and windows, ordered from left to right.
// The rear wall and all four reveals have independent thickness.
export function openings(q,w,h,items,c,mat){
 let u=-w/2;
 const infill=(x,X,l,H)=>{
    if(X-x>.001&&H-l>.001)q.box((x+X)*.5,(l+H)*.5,-.169,X-x,H-l,.338,c,mat)
 };
 for(const [x,b,lo,high,f] of items){
    infill(u,x-b*.5,0,h);infill(x-b*.5,x+b*.5,0,lo);
    infill(x-b*.5,x+b*.5,high,h);
    f(q.sub(x,0,0,lo));u=x+b*.5
 }
 infill(u,w/2,0,h);
 const door=items.find(([x,b,y])=>y===0&&Math.abs(x)>.01);
 if(door){
    const [x,b]=door;
    for(let s of [-1,1]){
       const end=s*w/2,v=x+s*b/2;
       q.box((v+end)/2,.114,.017,Math.abs(end-v),.226,.068,0x9e8063,brick)
    }
 }else for(let s of [-1,1])q.box(s*(w+1.246)*.25,.114,.017,(w-1.246)*.5,.226,.068,0x9e8063,brick)
}
function dormer(q,c,side){
 const {shell:g,pt}=q;
 for(let s of [-1,1])g.polygon([pt(s,0,-2.364),pt(s,1.39,-2.364),pt(s,1.39,0),pt(s,0,0)],linen,wood);
 openings(q,2,1.448,[[0,1.17,.21,1.25,a=>sash(a,1.17,1.04,frameGreen,side<0?[18.54,20.417]:[21.07,22.5],side<0?6:9)]],linen,gypsum);
 roof(q.sub(0,-1.147,PI*.5),2.33,2,1.448,.614,c,linen,wood,.097)
}
export function mailbox(q,colour,id,mark=false){
 q.stop(0,0,.38,.376,'信箱');
 q.post(0,0,0,1.061,.066,0xb28757,wood,6);
 q.trim(0,1.115,0,.431,.368,.346,colour,49);
 q.trim(0,1.218,.18,.324,.043,.044,ink,49);
 q.trim(0,1.316,0,.493,.054,.437,ink,49);
 q.type(0,.994,.183,id,.113,.348,{color:linen,metal:true,g:q.tiny});
 if(mark)pearMark(q.sub(.219,.012,PI*.5),0,1.101,.003,.172,paper,q.tiny)
}
export const washingOut=c=>!putAway(c)&&c.m>440&&c.m<1183;
export function clothesline(q,len=4.8,palette=0xa16b49,reserve=false){
 const dry=new Draw('Linen in the garden'),towel=part({...q,detail:dry,tiny:dry});
 const p=(s,t)=>[len*(s-.5),2.127-.124*sin(s*PI),t];
 for(let s of [-1,1]){
    const x=s*len/2;
    q.post(x,-.021,0,2.177,.042,frameGreen,49);
    q.stop(x,0,.103,.13,'晾衣杆');
    q.trim(x,2.114,0,.052,.058,.829,frameGreen,49)
 }
 for(let t of [-.342,.342]){
    for(let i=0;i<10;i++)q.line(p(i*.1,t),p((i+1)*.1,t),.009,0xe9daba,cloth,4);
    for(let j=0;j<4;j++){
       let u=.158+j*.226,[x,h,z]=p(u,t);
       if(t>0&&j%2||reserve&&(t<0&&j===1||j===0))continue;
       const c=[palette,0xeedfc7,0x75898c,0xffecd8][j],w=j%2?.86:.613,l=j%2?1.29:.731;
       for(let k=0;k<9;k++){
          const X=x+w*((k+.5)/9-.5),Z=z+.022*cos(k*1.89);
          const L=l+.017*sin(k*1.6+j);
          towel.trim(X,h-L*.5,Z,w/9+.014,L,.035,c,cloth);
          if(!j||j===2)towel.trim(X,h-L+.083,Z,w/9+.014,.018,.038,0xeadbc0,cloth)
       }
       for(let s of [-1,1])q.bit(x+s*w*.378,h,z+.017,.029,.133,.078,0xbe8949,wood)
    }
 }
 const mesh=q.p.add(dry,{cut:108,role:'garden-linen',layer:false});
 q.p.ticks.push(c=>{mesh.visible=mesh.visible&&washingOut(c)})
}
export function cottage(q,{w=9,d=9.4,floors=2,tone=0,seed=57,num='08',farm=false,dormers=false,open=false}={}){
 const [wall,tile,sashC,c,foot]=paintBox[tone];
 const h=3.078,H=floors*h,e=H+.194,rise=farm?2.769:2.367;
 const {F,p,Y}=q;
 if(!open)p.blocks.push({x:F.x,z:F.z,a:F.a,w,d,label:farm?'农舍':'花园住宅',floor:Y-.04,height:Y+e+rise});
 const front=q.sub(0,d*.5),rear=q.sub(0,-d*.5,PI);
 // Leave the front two bays hollow for the real kitchen and dining room.
 const inset=farm?2.095:0;
 if(!open)q.box(0,H*.5,-inset*.5,w-.967,H,d-.967-inset,0x8b7e68,wood);
 else{
    if(floors>1)q.box(0,h+(H-h)*.5,0,w-.967,H-h,d-.967,0x8b7e68,wood);
    for(let s of [-1,1]){
       const span=w/2-2.04;
       const x=s*(2.04+span/2);
       q.stop(x,0,span,d,'厨房外墙');
       q.box(x,.5*h,0,span-.831,h,d-.974,foot,wood)
    }
 }
 for(let i=0;i<floors;i++){
    for(let k=0;k<4;k++){
       const length=k%2?d:w;
       const t=q.sub(0,0,k*PI/2,i*h).sub(0,(k%2?w:d)*.5);
       const A=[];
       if(k%2){
          for(let j of [-1,1]){
             const s=i*17+k+j+seed;
             A.push([j*length*.249,1.27,.851,2.392,b=>{
                sash(b,1.27,1.541,sashC,s%2?[18.3,21.83]:null,s);
                // The landing window faces back toward Mirror Lake. Its
                // shaded light remains in the same place in the far mesh.
                if(farm&&!i&&k===3&&j===1){
                   b.bulb(-.052,.936,-.249,.759,.856,.027,[18.3,21.83],0xffb158,b.shell,.469);
                   b.light(-.052,.937,-.24,1.656,1.794,0xffc571,[18.3,21.83])
                }
             }])
          }
       }else{
          for(let j of [-1,0,1]){
             if(open&&!i&&!j){
                if(!k){
                   A.push([0,1.462,0,2.421,()=>{}])
                }else{
                   A.push([-1.339,1.21,0,2.421,()=>{}],[.685,2.268,.915,2.566,b=>sash(b,2.268,1.651,sashC,null,14,false,3)])
                }
                continue
             }
             if(!i&&!j){
                A.push([0,1.124,0,2.33,b=>entry(b,1.124,c,num)]);continue
             }
             const l=j===0?1.112:1.564,s=seed+13*i-k+j;
             const room=farm&&!i&&!k?(j<0?1:2):0;
             const hours=room===1?[17.25,21.42]:room===2?[18.83,22.25]:
                s%4===2?null:[17.743+(s%3)*.821,20.47+(s%5)*.49];
             A.push([j*w*.313,l,.754,2.459,b=>sash(b,l,1.705,sashC,hours,s,!i&&w>9.58,room)])
          }
       }
       openings(t,length,h,A,i?wall:farm&&k%2?foot:wall,i&&tone===2?timber:!i&&farm&&k%2?brick:gypsum);
       if(i)t.box(0,.034,0,length+.15,.227,.177,linen,wood);
       for(let s of [-1,1])t.trim(s*(length*.5-.113),h*.5,.029,.186,h,.113,sashC,wood)
    }
 }
 q.box(0,H+.088,0,w+.23,.249,d+.19,sashC,wood);
 roof(q,w,d,e,rise,tile,wall,tone===2?timber:gypsum,.386);
 if(dormers)for(let s of [-1,1])dormer(q.sub(s*w*.268,d*.5-.643,0,e+rise*1.286/d),tile,s);
 const stack=q.sub(-w*.339,-.937);
 stack.box(0,e+rise-.517,0,.682,2.987,.785,foot,brick);
 stack.trim(0,e+rise+.914,0,.816,.161,.927,weather,slate);
 for(let s of [-1,1])stack.post(0,e+rise+1,s*.216,.376,.132,terracotta,brick,10,.098);
 porch(front,farm?6.686:5.422,c,'坐到门廊下',farm);
 for(let s of [-1,1]){
    const t=rear.sub(s*w*.306,.47);
    t.trim(0,.238,0,1.593,.432,.519,0x8e603e,wood);
    t.stop(0,0,1.626,.53,'香草圃');
    for(let j=-2;j<=2;j++)rosette(t,.28*j,.432,0,.354,j)
 }
 return {front,rear,c,w,d}
}
