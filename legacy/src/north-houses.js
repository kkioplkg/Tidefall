import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
import {serviceRow} from './bank-service.js';
import {breakfastWall,supperWindow} from './daybreak-supper.js';
import {propagation,nurseryBase,livingGlass} from './graft-wing.js';
import {shopClock} from './offcut-clock.js';
import {terraceWing} from './bank-yard-plan.js';
import {washFold} from './fold-yard.js';
import {regulator,communalGarden} from './bank-skylines.js';
import {roofUse} from './roof-clubs.js';
import {roofLighting} from './roof-light.js';
import {cupboards,lintel} from './house-shelves.js';
import {household} from './household.js';
import {bush} from './north-sunfold.js';
import {tree} from './lake-grove.js';
const oak=0xa46a49,olive=0x375f56,paper=0xf6d69e,wine=0x7e383c,navy=0x313456,mist=0x9cbbcf;
const daybeds=[0x2f7473,0xb45d46,0x5266a8,0xa88b5c];
import {homeLayout,lobbies} from './north-plan.js';
function commonRoom(h,d,g,L,id,rng){
 // Common property occupies the street level. Keep the middle aisle
 // open; both the doormat and the recessed windows are real spaces.
 const laundry=id===42;
 const k=4.645,base=-k;
 h.box(0,2.083,base-.1,2*L,4.272,.214,0x805442,timber);
 h.box(0,.029,.076-k/2,2*L,.071,k+.214,0x675451,timber);
 h.box(0,4.152,-2.34,2*L,.142,4.69,0x694a37,timber);
 for(const s of either){
   const u=(L+1.536)*.5*s,w=L-1.536;
   h.box(L*s,2.07,base/2,.147,4.144,k,iron,grate);
   h.box(u,.267,0,w,.613,.127,copper);
   h.box(u,3.491,0,w,1.056,.164,iron);
   h.box(u,3.023,-.099,w,.113,.077,brass);
   h.lamp(u,3.363,.112,w-.277,.087,.044,paper,1.413);
   g.face([u-w/2,.024],[u+w/2,.024],.535,3.027,0x526779,clear);
   for(let j=0;j<=3;j++)h.box(u-w/2+j*w/3,1.711,.055,.116,2.791,.148,j%3?brass:iron);
   const back=u+s*.1;
   h.box(back,3.192,-2.835,.083,1.787,.072,iron);
   h.cylinder(back,2.97,-2.835,.446,.336,brass,metal,10);
   h.cylinder(back,2.778,-2.835,.402,.112,lit(ivory,2.776),light,12);
   if(laundry){
      for(let j=0;j<3;j++){
        const x=u+(j-1)*1.116,z=-3.946;
        h.box(x,.864,z,1.084,1.607,1.181,0xb3ae9a,metal);
        d.disk(x,.887,z+.572,.474,.189,iron,grate,16);
        d.disk(x,.887,z+.669,.389,.056,0x537588,metal,16);
        d.band(x,.887,z+.7,.304,.327,.041,silver,metal,16);
        d.lamp(x+.328,1.511,z+.616,.223,.074,.077,j===0?orange:blue,1.411);
        for(let a=0;a<=2;a++)d.box(x,1.716+a*.105,z,.818-.041*a,.099,.669,daybeds[(j+a+id)%4],timber)
      }
   }else if(id===62||(id===36&&s===1)){
      const span=w*.902;
      h.box(u,1.8,-4.213,span,3.476,.624,0x372a29,timber);
      for(let k=0;k<5;k++){
        const v=.517+k*.579;
        h.box(u,v,-4.017,span+.035,.081,.662,oak,timber);
        let x=u-span/2+.081;
        for(let i=0;i<31;i++){
          const s=.073+rng()*.137,t=.312+rng()*.171;
          if(x+s>u+span/2-.05)break;
          if(rng()>.184)d.box(x+s*.5,v+.041+t*.5,-3.817,s-.013,t,.298,[0xc07c44,0xbfa680,0x467977,0x573040,0x4c4f6d][~~(rng()*5)],concrete);
          x+=s
        }
        d.lamp(u,v+.06,-3.732,span*.96,.037,.04,ivory,.448)
      }
   }
   if(!laundry&&id!==62&&!(id===36&&s===1))alcove(h,d,rng,id,s,u);
   d.box(2.159*s,.121,-.637,.837,.193,.772,oak,timber);
   d.cylinder(2.159*s,.353,-.637,.291,.376,paper,metal,9);
   bush(d,2.159*s,.533,-.637,.472,id+61*s,9)
 }
 counter(h,d,id,rng,laundry);
 lintel(h,id);
 for(let j=0;j<=11;j++)d.box(0,.075,-.461+j*.05,2.212,.032,.03,0x36424e,timber)
}
export function bankHouses(kit){
 const paint=roofLighting(kit);
 const lots=kit.api.lots.filter(b=>b.use==='housing'),blocks=[];
 for(const b of lots){
   const h=new Press(),d=new Press(),g=new Press();
   const {west,a,s,x,z,span,depth,L,R,front,half,position}=homeLayout(b),rng=stream(stamp(b.key,418,12));
   const solid=(u,v,w,l,name)=>{const [X,Z]=position(u,v);kit.solid(X,Z,l,w,.368,name)};
   const walk=(o,fn)=>o.place(x,y,z,a,fn);
   rng(); // The first draw supplies the surveyed roof height in roofAddress.
   const trim=west?0xc98751:0x57aba9,frame=west?0x8d544a:0x315465;

   solid(0,-3.092,L*2,depth-6.595,'Bank houses '+b.id);
   solid(0,front-4.69,half*2,.235,'common room wall');
   solid(0,front-4.05,5.231,1.054,'post shelf');
   for(const e of either){
      solid(e*(half+L)*.5,front-2.214,L-half,5.124,'house wing');
      solid(e*(half+1.506)*.5,front,half-1.506,.248,'recessed shop window');
      solid(e*3.769,front-4.103,4.013,b.id===42?1.931:1.646,'window display');
      solid(e*2.16,front-.642,.854,.793,'clay pot');
   }
   // The same local coordinates supply the three detail distances.
   const interior=(u,v,w,fn)=>{
      const i=h.v.length,j=d.v.length,k=g.v.length;
      fn();
      for(const [o,n]of [[h,i],[d,j],[g,k]])for(let b=n;b<o.v.length;b+=3){
         const [X,Z]=position(u+o.v[b],w+o.v[b+2]);
         o.v[b]=X;o.v[b+1]+=y+v;o.v[b+2]=Z
      }
   };
   blocks.push({id:b.id,side:west?'west':'east',entry:position(0,front+2.656),inside:position(0,front-2.447),label:lobbies[b.id][0],name:lobbies[b.id][1],note:lobbies[b.id][2]});
   interior(0,0,front,()=>{
     commonRoom(h,d,g,half,b.id,rng);
     household(kit,h,d,blocks[blocks.length-1],position,front,s,a)
   });
   const [dx,dz]=position(0,front+.676),[px,pz]=position(0,front-2.41);
   kit.pool(dx,dz,ivory,8.74,9.14,.89);kit.pool(px,pz,orange,6,6,1);

   if(b.id===52)shopClock(kit,b);
   serviceRow(kit,b,{L,R,x,z,a,west,position},h,d,g);
   walk(h,()=>{
     h.box(0,2.171,-2.626,L*2-1.84,4.561,depth-7.194,frame,grate);
     for(let e of either){
       const W=L-half,U=e*(L+half)/2;
       h.box(U-e*.32,2.163,front-2.454,W-.64,4.442,5.61,frame,metal);
       h.box(U,1.951,front+.407,W-.54,2.766,.128,ink,grate);
       h.face([U-W*.44,front+.492],[U+W*.44,front+.492],.65,3.337,frame,storeGlass,6);
       for(let j=-1;j<=1;j++){
          h.box(U+j*W*.211,2.114,front+.592,.148,3.319,.178,trim);
       }
       if(e>0||![42,46].includes(b.id))sign(h,e>0?(west?'home':'homeb'):'beds',U,3.814,front+.769,Math.min(W*.737,4.376),0,1.664,iron,copper);
     }
     h.box(0,4.483,-.11,2*L+.313,.57,depth+.262,iron);
     h.lamp(0,4.151,R-.448,2*L-.633,.068,.084,pearl,1.03);
     const loop=bevel(0,.235,2*L-.224,depth-.933,3.863,.72);
     if(b.id===56)breakfastWall(h,loop,frame);
     else h.shell(loop,4.734,10.576,frame);
     h.podium(loop,10.447,.311,slate,0x364047);
     h.rim(loop,10.532,.214,.381,trim);
     const split=~~(rng()*2);
     if(b.id===52||b.id===56){
        (b.id===52?regulator:communalGarden)(h,b,L,depth,trim,frame,paint);
        return
     }
     if(b.id===46)nurseryBase(h,L,depth);
     if(b.id===42)washFold(h);
     for(let j of either){
        if((b.id===46||b.id===42)&&j>0)continue;
        const {u,v,w,d:run,head:hh,outline:wing}=terraceWing(b,j);
        h.shell(wing,10.71,hh,west?0x76574e:0x4a5368);
        h.podium(wing,hh-.056,.333,frame,tin);
        h.rim(wing,hh-.121,.169,.319,trim);
        h.rim(wing,hh-.584,.087,.313,lit(west?ivory:teal,1.13),light);
        roofUse(h,b,j,u,hh,v,w,run,trim,frame,paint);
        for(let k=0;k<Math.round((hh-11)/3.334)-1;k++){
           const Y=11.287+k*3.337,D=v+depth*.362;
           h.box(u,Y,D+.471,L*.693,.221,1.91,iron);
           h.box(u,Y+.617,D+1.358,L*.697,.871,.121,frame,grate);
           h.box(u,Y+1.123,D+1.359,L*.703,.063,.153,trim);
           if(k%2)h.lamp(u,Y+.169,D+1.436,L*.668,.061,.064,ivory,1.29)
        }
     }
     if(b.id===46||b.id===42)return;
     const walk=13.628+3.364*split;
     h.box(0,walk,-3.277,L*.461,2.119,4.563,0x2e414c);
     h.lamp(0,walk+.218,-.981,L*.437,1.521,.067,west?paper:blue,.381)
   });
   if(b.id===46){propagation(kit,b);livingGlass(kit,b)}
   else if(b.id===56)supperWindow(kit,b);
   else walk(d,()=>{
      for(let j=-2;j<=2;j++){
         const u=j*L*.332;
         for(let k=0;k<2;k++){
            const Y=4.971+2.752*k;
            d.box(u,Y,R-.44,L*.314,.215,2.547,frame);
            d.box(u,Y+1.176,R+.761,L*.311,.062,.112,brass);
            for(let v=-2;v<=2;v++)d.box(u+v*L*.063,Y+.621,R+.774,.05,1.103,.051,silver);
            d.trim([u-L*.126,Y+2.123,R+.636],[u+L*.126,Y+2.113,R+.636],.023,ink);
            for(let v=-1;v<=1;v++){
               const u0=u+v*L*.073;
               if(rng()>.28)d.box(u0,Y+1.764,R+.632,.68,.711,.064,daybeds[~~(rng()*4)],timber)
            }
            d.box(u,Y+.362,R+.326,L*.241,.371,.428,olive);
            for(let j=-1;j<=1;j++)bush(d,u+j*.934,Y+.55,R+.326,.451,stamp(b.key,j,k),6,false)
         }
      }
   });
   // Small elevated gardens, supported by the continuous lower floor.
   for(let k=0;k<5;k++){
      if(b.id===42&&k>=2||b.id===46||b.id===56&&k>=2||b.id===52&&k===1)continue;
       const [u,v]=position(-L*.74+k*.371*L,R-1.981);
      tree(kit,u,y+10.724,v,2.767+rng()*2.37,stamp(b.key,41,k),k%3===1)
   }
   const title='Bank houses '+b.id;
   kit.add(h,title);kit.add(d,title+' · laundry and room',94);kit.add(g,title+' · front',119,true);
 }
 kit.api.blocks=blocks
}
const teal=0x7be8d3;

// The public corridor stays open down its centre. Each room has a different
// shelf arrangement, a post shelf and low lamps the residents can leave on.
function counter(h,d,id,rng,wash){
 const tone={42:0x3e6373,52:0x784230,62:0x543742,72:0x2e3448,36:0x21483f,46:0x3e5953,56:0x633431}[id],stain=wash?0x4a3737:0x523b2e;
 const paper=0xffebc4;

 h.box(0,1.974,-4.489,5.164,4.203,.249,tone,timber);
 h.box(0,.511,-4.124,3.921,.795,.762,stain,timber);
 for(const s of either)h.box(s*1.908,.478,-4.032,.162,.883,.689,brass);
 const bench={36:0xad8059,42:0xa9afae,46:0x80a192,52:0x9d4a2c,56:0x95a2b5,62:0xce8c52,72:0x603855}[id];
 h.box(0,.944,-4.021,4.124,.123,.946,bench,id===42||id===56?metal:timber);
 if(id===62||id===72){
    for(let j=0;j<36;j++)d.box(-1.797+j*.103,.499,-3.642,.059,.632,.046,j%3?bench:stain,timber);
    d.box(0,.229,-3.623,3.916,.086,.115,brass);
 }else if(id===52||id===46){
    for(let j=-2;j<=2;j++){
       const u=j*.756;
       for(let k=0;k<3;k++){
         const q=.311+.217*k;
         d.box(u,q,-3.654,.708,.179,.131,k%2?bench:stain,timber);
         d.box(u,q,-3.558,.213,.042,.082,brass)
       }
    }
 }
 h.lamp(0,.857,-3.642,3.73,.033,.056,paper,.953);
 d.box(0,.23,-3.691,3.746,.069,.084,brass);
 if(id===42||id===36||id===56)for(let k=-1;k<=1;k++){
   d.box(k*1.17,.551,-3.713,1.117,.497,.052,tone);
   d.box(k*1.17,.692,-3.662,.461,.046,.065,brass)
 }
 for(let s of either){
   h.box(s*2.333,1.966,-4.16,.236,4.186,.376,ink);
   d.box(s*2.333,1.966,-3.946,.126,3.882,.138,copper);
   h.lamp(s*2.333,2.379,-3.865,.061,2.338,.079,wash||id===46?teal:id===72?0xb194ff:id===52?orange:ivory,1.12);
   cupboards(h,d,id,s,tone);
 }
 for(let s of either){
   d.box(5.381*s,1.081,-3.932,.356,1.264,.919,stain,timber);
   d.box(5.381*s,1.713,-3.932,.491,.064,1.026,brass);
   d.cylinder(5.381*s,1.951,-3.916,.172,.454,tone,metal,10);
   bush(d,5.381*s,2.177,-3.916,.54,id+s*525,8,false);
   for(let k=0;k<5;k++)d.box((2.868+.657*k)*s,3.794,-3.733,.472,.069,.361,lit(paper,.824),light);
   // Timber inlays and a low rail for the removable tool carts.
   for(let k=0;k<5;k++)d.box(s*(1.44+k*.912),.086,-1.41,.027,.012,2.647,0x988067,timber)
 }
 d.box(0,3.571,-3.677,4.222,.162,.401,slate);
 d.lamp(0,3.486,-3.643,3.721,.058,.265,ivory,1.62)
}

function alcove(h,d,rng,id,s,u){
 const k=-4.16,z=-3.874,w=3.34;
 const cyan=0x83d5d4,navy=0x293345,gold=0xffc177,steel=0x536476,coral=0xae5633;
 const colors=[slate,copper,olive,steel,coral],col=colors[id%5];
 const speaker=id===72,grow=id===46||id===36;
 h.box(u,1.841,k-.231,w+.338,3.623,.357,col,grate);
 h.box(u,.504,k,w,.874,1.133,col);
 h.box(u,.972,k,w+.116,.124,1.244,silver);
 d.lamp(u,.868,z+.283,w-.223,.04,.031,grow?teal:ivory,.921);
 for(let q of [-1,0,1]){
   const x=u+q*1.066;
   d.box(x,.438,z+.28,.977,.637,.026,navy,timber);
   d.box(x,.675,z+.32,.411,.054,.047,brass)
 }
 if(grow){
   const plant=s>0?ivory:cyan;
   for(let r=0;r<3;r++){
     const Y=1.071+r*.806;
     d.box(u,Y,k,w,.09,1.064,iron,metal);
     d.lamp(u,Y+.722,z+.07,w-.025,.053,.096,plant,1.325);
     for(let j=0;j<(s>0?5:4);j++){
       const x=u+(s>0?j-2:j-1.5)*(s>0?.593:.728),Z=z-rng()*.213;
       d.cylinder(x,Y+.147,Z,.185,.223,s>0?0xad5338:0x67847e,concrete,8);
       d.cylinder(x,Y+.267,Z,.206,.051,brass,metal,8);
       d.cylinder(x,Y+.291,Z,.171,.035,ink,concrete,8);
       bush(d,x,Y+.299,Z,.292+.19*rng(),id*311+j+s*17+r*4,7,true)
     }
   }
   for(let q of either)d.box(u+q*1.576,2.161,z+.124,.079,2.441,.082,silver)
 }else if(id===52||speaker){
   for(let j=-1;j<=1;j++){
     const x=u+1.013*j;
     if(speaker&&j){
       d.box(x,2.132,k,.914,2.171,.763,0x674732,timber);
       d.box(x,2.132,z+.111,.851,2.068,.064,ink,grate);
       for(let v of [1.61,2.356,2.856]){
         const r=v>2.68?.104:v>2?.279:.368;
         d.disk(x,v,z+.197,r,.135,tin,metal,16);
         d.disk(x,v,z+.261,r*.78,.076,0x2c2b3f,grate,16);
         d.disk(x,v,z+.317,r*.325,.08,brass,metal,12)
       }
     }else{
       const r=j?.34:.475,v=j?2.476:2.133;
       d.disk(x,v,z-.101,r+.037,.677,copper,metal,24);
       d.disk(x,v,z+.25,r,.061,speaker?navy:paper,grate,24);
       const a=(j+1)*1.615+(.72+1.221*s);
       for(let k=0;k<12;k++){
         const b=k*tau/12;
         if(speaker)d.disk(x+sin(b)*r*.738,v+cos(b)*r*.738,z+.301,r*.118,.033,silver,metal,6);
         else d.box(x+sin(b)*r*.817,v+cos(b)*r*.817,z+.302,.039,.041,.033,k===8?orange:ink)
       }
       d.trim([x,v,z+.317],[x+sin(a)*r*.765,v+cos(a)*r*.765,z+.317],.034,speaker?blue:0x972b22);
       d.disk(x,v,z+.331,.069,.062,iron,metal,8);
       for(let n=0;n<7;n++){
         d.box(x-.338+n*.11,1.214,z,.101,.336,.369,colors[~~(rng()*5)]);
         d.box(x-.338+n*.11,1.278,z+.189,.073,.074,.011,paper)
       }
     }
   }
   d.lamp(u,3.344,z+.065,3.159,.042,.063,ivory,.978)
 }else{
   h.box(u,2.917,k,w,.663,.861,steel,grate);
   d.box(u,2.625,z,w+.136,.188,.567,brass);
   d.lamp(u,2.522,z-.021,2.936,.039,.186,gold,1.285);
   for(let j=-1;j<=1;j++){
     const x=u+j*1.017,c=colors[~~(rng()*5)];
     d.cylinder(x,1.082,z,.396,.084,iron,metal,12);
     d.cylinder(x,1.142,z,.322,.081,lit(orange,.748),light,12);
     d.cylinder(x,1.383,z,.339,.392,c,metal,14);
     d.cylinder(x,1.622,z,.363,.067,tin,metal,14);
     d.cylinder(x,1.701,z,.091,.089,iron,metal,10);
     for(let v of either)d.box(x+v*.371,1.487,z,.189,.061,.119,brass)
   }
   d.box(u,2.342,-4.181,3.17,.036,.063,silver);
   for(let j=0;j<8;j++){
     const x=u+j*.382-1.344;
     d.box(x,2.166,-4.162,.034,.352,.051,tin);
     d.disk(x,1.966,-4.137,.077,.044,copper,metal,8)
   }
 }
}
