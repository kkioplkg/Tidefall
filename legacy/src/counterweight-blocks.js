import {Press,lit,light,grate,metal,brass,copper,iron,slate,silver,tin,ink,ivory,pearl,orange} from './north-engine.js';
import {sides} from './block-mill.js';

const {PI,sin,cos,min,max,hypot,atan2}=Math;
const tau=PI*2;
const river=0x435a77,burnished=0x915640,umber=0x594452,indigo=0x344260;
const gold=0xffbb5a,torch=0xff7c4d,peach=0xffdb9c;
const live=(kit,form,x,y,z,title)=>{
   const m=kit.add(form,title,Infinity,false,{moving:true});
   m.position.set(x,y,z);return m
};

// A shared visual language with the tide instruments in the main tower.
// The dials on the roofs face up, where someone looking from the gallery
// or a passenger looking down from the taxi can actually read the hands.
function dial(kit,o,x,y,z,r,zero,rate){
   const {h,q}=o;
   h.cylinder(x,y+.463,z,r+.402,.697,iron,grate,36);
   h.cylinder(x,y+.847,z,r+.18,.194,brass,metal,40);
   h.cylinder(x,y+.937,z,r-.116,.142,0x172b40,metal,40);
   h.ring(x,y+1.043,z,r+.055,.126,lit(gold,1.061),light,48,5,'y');
   h.ring(x,y+1.028,z,r*.694,.077,brass,metal,40,5,'y');
   for(let i=0;i<48;i++){
      const a=tau*i/48,c=cos(a),s=sin(a);
      const pt=(mult,H=1.037)=>[x+s*r*mult,y+H,z-c*r*mult];
      if(i%4===0){
         h.trim(pt(.713),pt(.961),r*.039,lit(peach,1.268),light);
         q.trim(pt(.476),pt(.598),r*.031,brass);
         h.trim(pt(1,.651),pt(1.119,.136),r*.066,copper)
      }else q.trim(pt(.842),pt(.933),.091,silver)
   }
   h.cylinder(x,y+1.183,z,r*.119,.313,copper,metal,14);
   h.cylinder(x,y+1.419,z,r*.067,.243,lit(pearl,1.184),light,16);
   const form=new Press();
   form.box(0,.036,-r*.341,.292,.123,r*1.18,brass);
   form.lamp(.01,.106,-r*.452,.139,.036,r*.879,pearl,2.067);
   form.profile(.21*r,-.042,.147*r,.506*r,.198,.43,lit(torch,1.439),light,-.745);
   form.cylinder(0,.156,r*.238,r*.081,.139,copper,metal,12);
   const hands=live(kit,form,x,y+1.289,z,'Tide clock · '+o.b.id);
   kit.changes.push((t,p,c)=>{
      hands.visible=hypot(x-p.x,y-p.y,z-p.z)*(c.userData.lodScale||1)<645;
      if(hands.visible)hands.rotation.y=zero+kit.scene.userData.orbit.phase*rate
   })
}

// Lot 00. A pair of load-bearing piers and a high transfer floor hold
// a swinging tide bob over a void. The cable always meets the bearing.
function gravity(kit,o){
   const {h,q,x,z,w,d,c,top:t,base:l,oct,brace,vent,lampPost}=o;
   const mid=l+(t-l)*.422,foot=x-w*.043,W=w*.886,D=d*.721;
   oct(x,z,w*.946,d*.953,l,mid,3.09,umber,{mark:.779});
   const axis=mid+(t-mid)*.766,top=axis+(t-axis)*.368;
   for(const s of sides){
     const X=foot+s*W*.364;
     oct(X,z,W*.235,D,mid,t-(s>0?2.42:0),1.342,s===1?c:river,{mark:.71,step:.117});
     vent(X,t+(s>0?-2.42:0),z,W*.153,D*.563);
     for(let k of sides){
        const M=X+s*.094*W,Z=z+k*D*.474;
        h.box(M,(mid+axis)*.5,Z,.416,axis-mid,.723,burnished);
        h.lamp(M,(mid+axis)*.5,Z+k*.369,.196,axis-mid-.523,.089,gold,1.384);
        brace([M,mid+.41,Z],[X+s*W*.107,mid+7.339,z+k*D*.291],.636,brass,.523)
     }
   }
   oct(foot,z,W*.612,D*.78,axis-1.343,top,1.185,river,{mark:.68});
   const R=W*.252,Y=axis-2.128;
   for(const side of sides){
      const Z=z+side*.39*D;
      h.disk(foot,Y,Z,1.314,1.692,copper,metal,16);
      h.ring(foot,Y,Z+side*.936,.833,.191,lit(orange,1.392),light,24,6);
      for(const k of sides){
         brace([foot+k*R,mid+.284,Z],[foot+k*R,axis-.644,Z],.352,brass,.552);
         brace([foot+k*R,mid+.382,Z],[foot,mid+R,Z],.419,copper,.284);
         h.trim([foot+k*R,axis,Z],[foot,top+1.195,Z],.268,brass)
      }
   }
   h.disk(foot,Y,z,.681,D*.822,tin,grate,12);
   const arm=new Press(),length=Y-mid-R*.747;
   arm.box(0,-length/2,0,.71,length,.587,brass);
   for(const k of sides)arm.lamp(0,-length/2,.301*k,.181,length-.082,.062,peach,1.521);
   arm.disk(0,-length,0,R*.473,1.106,0xcc823a,metal,32);
   for(const k of sides){
      arm.ring(0,-length,k*.639,R*.431,.247,lit(gold,1.394),light,26,6);
      arm.disk(0,-length,k*.621,R*.318,.276,burnished,metal,24);
      arm.disk(0,-length,k*.781,R*.114,.211,lit(ivory,1.58),light,16);
      arm.trim([k*.324,-.44,0],[k*R*.383,-length,0],.169,iron)
   }
   const bob=live(kit,arm,foot,Y,z,'Gravity · tide bob');
   kit.changes.push((t,p,c)=>{
      bob.visible=hypot(p.x-foot,p.y-Y,p.z-z)*(c.userData.lodScale||1)<703;
      bob.rotation.z=.109*sin(t*.6271+.81)
   });
   lampPost(foot-W*.364,z-D*.278,t,5.142)
}

function tracery(h,x,y,z,w,H,side,c){
   const span=.482*H,end=y+span;
   for(const a of sides){
      h.trim([x,y,z],[x+a*w,end,z],.667,brass);
      h.trim([x+a*w,end,z],[x,y+H,z],.667,copper);
      const p=[x+a*w*.873,end,z+.284*side];
      h.trim([x,y+H*.066,z+.284*side],p,.146,lit(c,1.339),light);
      h.trim(p,[x,y+H*.931,z+.284*side],.148,lit(c,.898),light)
   }
   h.disk(x,end,z,.616,.912,iron,metal,14);
   h.disk(x,end,z,.366,.986,lit(orange,1.78),light,14)
}
// Lot 01. A high reading room is hung between two unequal book towers.
function shelves(kit,o){
   const {h,q,x,z,w,d,c,top:t,base:l,tower,oct,brace,vent,lampPost}=o;
   const ground=l+(t-l)*.246;
   oct(x,z,w*.921,d*.952,l,ground,3.773,river,{mark:.714});
   const gap=x+w*.055;
   for(const k of sides){
      const h0=k>0?t-8.112:t,dx=k>0?.173:.214;
      const X=x+w*(k>0?.293:-.231),Z=z+k*d*.072,E=d*(k>0?.611:.714);
      oct(X,Z,2*w*dx,E,ground,h0,2.026,k>0?0x71564e:0x414460,{mark:.776,edge:k>0?copper:brass});
      vent(X,h0,Z,w*dx*1.438,E*.561);
      for(const s of sides){
         const V=Z+s*.5021*E;
         const H=(h0-ground)*.5;
         tracery(h,X,ground,V,dx*w*.867,H,s,gold);
         tracery(h,X,ground+H,V,dx*w*.867,H,s,peach);
         h.box(X,(ground+h0)*.5,V,.339,h0-ground,.543,burnished);
         for(const i of sides){
            const U=X+i*w*dx*.726;
            h.trim([U,h0-.264,V],[X,h0+5.062,V],.791,brass);
            h.trim([U,h0+.243,V+s*.22],[X,h0+5.544,V+s*.22],.179,lit(gold,1.671),light)
         }
      }
      h.box(X,h0+5.056,Z,.668,.68,E*1.031,brass);
      for(let j=0;j<4;j++){
         const Y=ground+(t-ground)*(.117+j*.181);
         h.box(X+k*w*dx,Y,Z,.783,.829,d*.356,slate);
         q.box(X+k*(w*dx+.347),Y-.421,Z,.178,.232,d*.316,brass)
      }
   }
   for(let i=0;i<2;i++){
     const Y=ground+(t-ground)*(.237+.314*i);
     oct(gap,z,w*.271,d*(i?.366:.193),Y,Y+(i?6.94:3.527),1.142,0x866652,{edge:brass,mark:.73});
     for(let k of sides)brace([gap,Y,z+k*2.744],[gap+k*w*.137,Y-4.086,z+k*2.744],.442,brass,.691)
   }
   lampPost(x-w*.361,z-d*.266,t,4.113)
}

function brassRotunda(kit,o){
   const {x,z,w,d,h,q,oct,base:l,top:t,vent,brace,tower}=o;
   const floor=l+(t-l)*.427,r=min(w,d)*.396,ring=[];
   oct(x,z,w*.944,d*.93,l,floor,4.42,0x594446,{mark:.812});
   for(let i=0;i<12;i++){
      const a=tau*(i-.5)/12;
      ring.push([x+cos(a)*r,z+sin(a)*r])
   }
   tower(ring,floor,t,river,{mark:.594,posts:false,edge:slate});
   for(let j=0;j<12;j++){
      const a=tau*(j-.5)/12;
      const at=(offset,y,r0=r+.34)=>[x+r0*cos(a+offset),y,z+r0*sin(a+offset)];
      const odd=j%2,H=t-floor;
      const start=at(0,floor),end=at(0,t+1.749);
      h.trim(start,end,.463,brass);
      if(!odd){
         h.trim(at(0,floor+H*.158,r+.588),at(0,t+1.766,r+.588),.162,lit(gold,1.197),light);
         h.trim(at(0,floor+.436,r+1.446),at(0,floor+H*.342),.489,copper);
      }
      for(let k=0;k<3;k++){
         const y=floor+(k+.5)*H/3;
         brace(at(.041,y),at(tau/12-.041,y),.123,k===1?brass:iron,.278)
      }
      h.box(...at(0,t+1.762),.564,.471,.526,odd?slate:copper,grate);
      h.lamp(...at(0,t+2.018),.276,.247,.319,odd?pearl:gold,1.632)
   }
   h.ring(x,t+1.362,z,r+.386,.099,brass,metal,40,6,'y');
   dial(kit,o,x,t+.123,z,r*.831,2.289,2)
}
// Two offset fan-shaped lights above a roof with structural folds. Each
// valley has its own frame, with skylights behind rather than a decal.
function fans(kit,o){
   const {x,z,w,d,h,g,top:t,base:l,oct,brace}=o;
   const mid=l+(t-l)*.473,X=x-w*.071;
   oct(x,z,w*.938,d*.936,l,mid,4.671,0x4d5774,{edge:brass,mark:.68});
   oct(X,z,w*.743,d*.784,mid,t-2.286,3.887,river,{edge:copper,mark:.641});
   // Each of the two folded fans has an actual structural drum and
   // a sill carrying the ribs. No blade extends outside the deck.
   const W=w*.291,D=d*.262;
   for(const k of sides){
     const U=X-k*w*.144,V=z+k*d*.017;
     const H=t-2.144;
     h.cylinder(U,H+.546,V,1.647,1.142,slate,metal,14);
     h.cylinder(U,H+1.162,V,1.392,.202,brass,metal,14);
     h.cylinder(U,H+1.288,V,1.168,.119,lit(peach,1.266),light,14);
     for(let i=0;i<9;i++){
        const a=PI*(i/9-.227),b=a+PI/9;
        const pt=(a,m,dy=0)=>[U+k*W*m*cos(a),H+.797+m*(3.244+2.352*cos(a-.963))+dy,V+k*D*m*sin(a)];
        const A=pt(a,.161),B=pt(a,.971),C=pt(b,.971,-.926),E=pt(b,.159,-.517);
        const A1=pt(b,.161),B1=pt(b,.971);
        h.trim(A,B,.232,brass);
        h.trim(B,C,.218,copper);
        h.trim(C,E,.129,copper);
        h.trim(B,[B[0],H,B[2]],.224,iron);
        h.trim([A[0],A[1]+.119,A[2]],[B[0],B[1]+.119,B[2]],.078,lit(i%2?peach:orange,1.314),light);
        h.q(A,B,C,E,i%3?0x3b5068:0x7c5342,metal);
        g.q(A1,B1,C,E,0x6892c4,11);
        if(i===8){
           h.trim(A1,B1,.196,brass);
           h.trim(B1,[B1[0],H,B1[2]],.253,iron)
        }
     }
   }
}
// The last crown catches light from the east spillway. Slender masts and
// diagonal links frame the upper terrace, leaving the glass itself plumb.
function kite(kit,o){
   const {x,z,w,d,h,q,top:t,base:l,oct,brace,vent,seed}=o;
   const L=t-l,peak=x+w*.034;
   for(let j=0;j<3;j++){
      const W=w*(.944-.154*j),D=d*(.924-.154*j);
      const m0=l+L*([0,.368,.746][j]),m1=l+L*([.368,.746,1][j]);
      const X=peak+(j-1)*.041*w;
      const p=oct(X,z,W,D,m0,m1,min(W,D)*.316,j===1?0x71574c:indigo,{mark:j===0?.534:.911,k:.946});
      for(let i=0;i<p.length;i+=2){
         const [u,v]=p[i],[U,V]=p[(i+1)%p.length];
         const mid=[(u+U)*.5,(m0+m1)*.5,(v+V)*.5];
         const A=[u,m0+.47,v],B=[U,m1-.317,V];
         const C=[U,m0+.47,V],D=[u,m1-.317,v];
         if(j===1){
            brace(A,B,.271,brass,.412);
            brace(C,D,.271,brass,.412);
            h.box(...mid,.831,.842,.839,iron)
         }
      }
   }
   vent(peak,t,z,6.661,5.115,brass);
   for(let i=0;i<8;i++){
      const a=tau*i/8,ca=cos(a),sa=sin(a);
      const hi=i%2?7.486:4.432;
      const A=[peak+ca*w*.288,t-1,z+sa*d*.287],B=[peak+ca*w*.231,t+hi,z+sa*d*.241];
      const C=[peak+cos(a+PI/4)*w*.288,t-1,z+sin(a+PI/4)*d*.287];
      const F=[peak+ca*w*.311,t-6.142,z+sa*d*.315];
      brace(F,B,.539,brass,.361);brace(B,C,.586,copper,.452);
      h.trim(A,B,.234,lit(gold,1.422),light);
      h.lamp(...B,.321,.417,.382,peach,1.671);
      brace(B,[peak+ca*1.937,t+1.209,z+sa*1.937],.219,tin,.418)
   }
}
// The newspaper under the station used to print the departure times.
// Its three rollers still show a travelling stripe before first shift.
function press(kit,o){
   const {x,z,w,d,h,q,base:l,top:t,oct,vent,brace}=o;
   const j=l+(t-l)*.504,H=t-j;
   oct(x,z,w*.932,d*.964,l,j,3.63,indigo,{mark:.68,edge:brass});
   const M=x+w*.139;
   oct(M,z,w*.59,d*.792,j,t,3.577,0x615671,{mark:.539});
   const U=x-w*.29;
   for(const k of sides){
      const Z=z+k*.286*d;
      oct(U,Z,.214*w,.173*d,j,t+1.229,1.179,river,{edge:slate,mark:.639});
      h.trim([U-.102*w,j,Z],[U-.102*w,t+.917,Z],.212,lit(pearl,.794),light)
   }
   const width=d*.416;
   for(let k=0;k<3;k++){
      const y=j+H*(.198+.312*k),r=H*.122;
      h.disk(U,y,z,r,width,0x995432,grate,20);
      for(const side of sides){
         h.disk(U,y,z+side*width*.431,r+.184,.319,brass,metal,20);
         h.disk(U,y,z+side*width*.5,r+.117,.213,tin,metal,20)
      }
      const cage=new Press();
      for(let i=0;i<8;i++){
         const a=i*tau/8;
         cage.box(cos(a)*(r+.055),sin(a)*(r+.055),0,.131,.133,width*.861,
            i===0?lit(gold,1.077):iron,i===0?light:metal)
      }
      const m=live(kit,cage,U,y,z,'Press rollers · '+k);
      kit.changes.push((t,p,camera)=>{
         m.visible=hypot(x-p.x,y-p.y,z-p.z)*(camera.userData.lodScale||1)<216;
         if(m.visible)m.rotation.z=(k===1?-1:1)*t*.391
      })
   }
   for(let k of sides)brace([M,t,z+k*d*.316],[U,t+1.872,z+k*d*.316],.827,brass,.692);
   vent(M,t,z+5,6,6);
   dial(kit,o,M,t,z-4.882,5.413,.774,1)
}
export function counterweightBlocks(kit,o){
   const id=o.b.id;
   if(id===0)gravity(kit,o);
   else if(id===1)shelves(kit,o);
   else if(id===6)brassRotunda(kit,o);
   else if(id===7)fans(kit,o);
   else if(id===8)kite(kit,o);
   else if(id===16)press(kit,o);
   else throw Error('Unassigned Meridian lot '+id)
}
