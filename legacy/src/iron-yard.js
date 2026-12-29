import {bevel} from './north-plan.js';
import {setback} from './turning-bays.js';
import {lit,metal,grate,light,orange,ink,iron,tin,copper,slate,silver} from './north-engine.js';
import {sides} from './block-mill.js';
const {PI,cos,sin,max,min}=Math;
const enamel=0x883827,rust=0xaa5330,teak=0x805045,purple=0x4a4158,brim=0x383e53,
 bright=0xffb570,milk=0xffddae,smoke=0x556987,ice=0x99e0ff;
const sets={
    10:'light',11:'gate',12:'cradle',20:'tubes',22:'light',
    30:'cradle',31:'light',32:'forge',40:'forge',50:'tubes',
    60:'light',61:'cradle',70:'gate',71:'tubes'
};
function millShed(o){
   const {b,x,z,w,d,h,q,top,base,oct,trim,vent,seed}=o;
   // Sawtooth daylight monitors. Shelves run under the vertical side
   // of the glazing so rain sheds onto a gutter away from the opening.
   const count=b.id===31?3:b.id===60?5:4;
   const X=x-w*.417,Z=z-d*.363,U=w*.821/count,D=.73*d;
   const floor=top-max(4.775,(top-base)*.37);
   oct(x,z,w*.971,d*.964,base,floor,2.1,b.id===31?purple:0x665051,{step:.074});
   const front=b.id%3===1?teak:enamel;
   oct(x,z,w*.874,d*.79,floor,top-3.38,1.79,front,{mark:.463});
   for(let j=0;j<count;j++){
       const u=X+j*U,low=top-3.23,H=top+.518+.646*sin(.91*b.id);
       const a=[u,low,Z],b1=[u+U*.772,H,Z],c=[u+U*.951,low,Z];
       const back=p=>[p[0],p[1],p[2]+D];
       h.q(a,b1,back(b1),back(a),j%2?smoke:brim);
       h.q(b1,c,back(c),back(b1),lit(j%2?milk:ice,.214+.12*seed()),light);
       h.trim(b1,back(b1),.302,copper);
       for(const k of sides){
          const f=p=>k===1?back(p):p;
          h.tri(f(a),f(b1),f(c),teak);
          h.trim(f(a),f(b1),.3,trim);
          h.trim(f(b1),f(c),.279,iron);
          const x1=u+U*.51,v=z+k*d*.482;
          h.box(x1,(floor+base)*.5,v,.68,floor-base+.663,.63,slate);
          h.box(x1,floor-.499,v,.781,.833,.773,copper)
       }
       for(let k=1;k<7;k++){
          const lift=p=>[p[0]-.047,p[1]+.065,p[2]+D*k/7];
          q.trim(lift(a),lift(b1),.124,slate);
          q.trim(lift(b1),lift(c),.113,ink)
       }
   }
   const s=b.id===31?-1:1;
   vent(x+w*.13,floor+.103,z+s*.44*d,w*.285,d*.074,iron)
}
function caisson(o){
   const {b,x,z,w,d,h,q,top,base,oct,brace,trim,vent,seed}=o;
   const tall=top-base>27;
   const sill=base+(top-base)*(tall?.354:.469),rise=top-sill;
   oct(x,z,w*.968,d*.956,base,sill,3.16,brim,{mark:.629});
   const r=w*.267,L=d*.306;
   // A cylindrical hull on paired triangular supports is tucked into a
   // U-shaped stack of rooms. It is a real barrel with two open rims.
   const center=sill+min(rise*.539,r+.638),R=min(rise*.392,r);
   for(const s of sides){
      oct(x+s*w*.364,z,w*.171,d*(s>0?.736:.86),sill,top-rise*(s>0?.065:.225),1.361,s>0?teak:purple,{mark:.383});
      const Z=z+s*(L-1.362);
      for(const k of sides)brace([x+k*(R+1.87),sill,Z],[x+k*.44*R,center-.531*R,Z],1.233,smoke,1.197);
      h.box(x,center-R*.851,Z,R*1.738,.813,1.019,ink);
      const v=z+s*L;
      h.band(x,center,v,R*.878,R+.546,.616,trim,metal,22);
      h.band(x,center,v+s*.35,R*.941,R*.989,.19,lit(bright,.961),light,22);
      h.disk(x,center,v-s*.544,R*.91,.461,iron,grate,22);
      h.disk(x,center,v-s*.31,R*.472,.497,brim,metal,16);
      h.disk(x,center,v,R*.274,.659,rust,metal,12);
      for(let i=0;i<9;i++){
         const a=i*2*PI/9+.078;
         const p=v=>[x+R*v*sin(a),center+R*v*cos(a),Z+s*1.161];
         h.trim(p(.357),p(.908),.257,smoke)
      }
   }
   h.disk(x,center,z,R,2*L-.938,brim,grate,24);
   for(let k=0;k<7;k++){
      const a=.5*k-1.5,X=x+R*sin(a),Y=center+R*cos(a);
      h.box(X,Y,z,.41,.481,L*2,seed()>.51?iron:copper);
      q.lamp(X,Y+.251,z,.125,.136,L*1.961,k===3?milk:bright,k===3?.917:.421)
   }
   for(const i of [-2,-1,0,1,2]){
      const k=z+i*L*.341;
      h.band(x,center,k,R-.087,R+.425,.463,i===0?copper:slate,metal,18)
   }
   vent(x,sill+.195,z-d*.39,w*.337,d*.064)
}
function bays(o){
   const {x,z,w,d,h,q,top,base,oct,trim,accent,vent,lampPost}=o;
   const pad=base+(top-base)*.48,H=top-pad;
   const salient=o.b.id===40;
   const skirt=bevel(x,z,w*.947,d*.945,3.426,.82);
   o.tower(salient?setback(o.b,skirt):skirt,base,pad,purple,{step:.161,mark:.544});
   const high=H>18;
   const dir=high?1:-1,large=x-.187*w*dir;
   oct(large,z,w*.521,d*.746,pad,top,4.53,enamel,{step:.331,mark:.861});
   oct(x+.242*w*dir,z,w*.247,d*.382,pad,pad+H*.697,1.062,smoke);
   vent(large,top,z,w*.358,d*.247,rust);
   if(high)lampPost(large-w*.144,z+d*.2,top+.056,5.44);
   for(const s of sides){
      const v=z+s*d*.464;
      const shift=salient&&s<0?w*.148:0;
      h.box(x-shift*.5,pad-.473,v,w*.841-shift,1.198,1.449,rust);
      for(let i=0;i<4;i++){
         const A=x+(i-2)*w*.194,B=A+w*.194,V=v+s*.411;
         if(salient&&s<0&&i>=3)continue;
         h.trim([A,base,V],[A,pad+.72,V],.471,tin);
         h.trim([A,base,V],[B,pad-.228,V],.356,trim);
         q.trim([A,base+.332,V+s*.177],[B,pad-.418,V+s*.177],.078,lit(accent,i%2?.684:1.03),light)
      }
      const X=x+dir*w*.284,V=z+s*d*.296;
      const Y=pad+H*.662;
      h.box(X,Y,V,3.427,H*.667,4.322,ink,grate);
      for(let i=0;i<4;i++)h.box(X,Y+H*(i-1.5)*.189,V,3.897,.51,4.577,trim);
      h.lamp(X,Y+H*.216,V,4.01,.244,4.61,orange,1.927);
      for(const d0 of sides)h.trim([X+d0*1.178,pad,V],[X+d0*1.178,Y,V],.573,iron)
   }
}
function stacks(o){
   const {b,x,z,w,d,h,q,top,base,oct,trim,accent,vent,lampPost,upright,seed}=o;
   const Y=base+(top-base)*.414;
   const dir=b.id===71?1:-1;
   oct(x,z,w*.964,d*.968,base,Y,b.cut,enamel,{step:.078});
   const X=x-dir*.204*w;
   oct(X,z,.432*w,d*.709,Y,top,2.11,purple,{mark:.666});
   vent(X,top+.122,z,w*.248,d*.285,slate);
   const count=b.id===71?2:3;
   const u=x+dir*w*.202,R=min(w*.115,d*.113);
   for(let i=0;i<count;i++){
      const Z=z+(i-(count-1)*.5)*d*.274;
      const H=Y+(top-Y)*(.761+.368*seed());
      upright(u,Z,Y,H,R,i===1?rust:brim);
      for(const t of [.26,.72,.899]){
         const y=Y+(H-Y)*t;
         h.cylinder(u,y,Z,R+.256,.618,t===.899?trim:iron,metal,14);
         if(t>.81)h.cylinder(u,y-.484,Z,R+.133,.217,lit(accent,1.211),light,14)
      }
      h.trim([u,Y+(H-Y)*.55,Z],[X,Y+(H-Y)*.55,Z],1.072,iron);
      for(const s of sides)h.box(u+s*R*.789,Y+(H-Y)*.525,Z+R*.68,.349,(H-Y)*.886,.317,trim)
   }
   if(b.id===50)lampPost(X+.16*w,z+4.41,top,5.24)
}
// A bridge crane embedded between two occupied vertical spines. Narrow
// steel diagonals are bracing. The glazing remains on rectangular planes.
function gate(o){
   const {b,x,z,w,d,h,q,top,base,oct,brace,trim,accent,vent,lampPost}=o;
   const platform=base+.293*(top-base),rise=top-platform,R=w*.168;
   const ratio=b.id===70?.713:.638;
   oct(x,z,w*.967,d*.941,base,platform,b.cut,rust,{mark:.7,step:.137});
   for(const s of sides){
      const X=x+s*w*.27,H=s===(b.id===70?-1:1)?top:platform+rise*.874;
      oct(X,z,w*.281,d*(s===1?.672:.771),platform,H,2.222,s===1?purple:brim,{mark:.516,step:.151});
      for(const k of sides){
         const v=z+d*(k===1?.369:-.367);
         const l=X+w*.101*s;
         h.box(l,(H+platform)*.5,v,.794,H-platform,.923,rust);
         h.lamp(l,(H+platform)*.5,v+k*.49,.349,(H-platform)*.921,.179,accent,1.537);
         const A=platform+rise*.319,B=platform+ratio*rise;
         h.trim([X-s*w*.095,A,v],[x+s*.243,B,v],1.157,trim);
         for(let t=1;t<=6;t++){
            const h0=platform+(H-platform)*t/7;
            h.box(X,h0,v,w*.312,.399,1.317,k>0?slate:trim);
            q.trim([X-.135*w,h0,v+k*.408],[l,h0-2.64,v+k*.408],.217,teak)
         }
      }
      vent(X,H+.106,z,w*.161,d*.317,rust);
      lampPost(X+s*.061*w,z+d*.244,H,5.3)
   }
   const head=platform+ratio*rise;
   for(const k of sides){
      const v=z+k*d*.336;
      h.box(x,head,v,w*.947,2.371,3.215,rust,grate);
      h.lamp(x,head-.917,v+k*1.644,w*.889,.218,.161,orange,1.673);
      h.box(x,head+4.69,v,w*.913,1.163,1.83,brim);
      for(let i=0;i<8;i++){
         const u=x+w*(i-4)*.111;
         brace([u,head+1,v],[u+w*.111,head+4.517,v],.571,trim)
      }
   }
   h.box(x,head+.746,z,4.681,2.025,d*.719,iron,grate);
   for(const k of sides){
      h.box(x+k*2.146,head-6.481,z,.203,13.843,.234,silver);
      h.trim([x+k*2.461,head-12.72,z],[x,head-16.34,z],.27,slate)
   }
   h.box(x,head-12.94,z,5.226,2.911,d*.384,teak,grate);
   h.lamp(x,head-14.487,z,4.167,.326,d*.368,milk,1.393)
}
export function rivetLots(o){
 const f={light:millShed,gate,forge:bays,tubes:stacks,cradle:caisson}[sets[o.b.id]];
 if(!f)throw Error('Unassigned workshop at '+o.b.id);
 if(f===gate&&o.top-o.base<47)bays(o);
 else f(o)
}
