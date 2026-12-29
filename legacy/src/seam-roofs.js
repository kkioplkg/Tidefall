import * as T from 'three';
import {Press,metal,light,grate,lit,brass,tin,iron,slate,ink,pearl,silver,copper,clear,either} from './north-engine.js';

const {sin,cos,atan2,hypot,PI,max,min}=Math,tau=PI*2;
const aster=0x716594,frost=0x80c9ff,dawn=0xffb568,plum=0x493f6a,porcelain=0x587595;
function at(kit,title,x,y,z){
   const group=new T.Group();group.name=title;group.position.set(x,y,z);
   kit.group.add(group);
   const part=(h,n)=>kit.add(h,title+' · '+n,Infinity,false,{parent:group,moving:true});
   const near=(p,c)=>hypot(x-p.x,y-p.y,z-p.z)*(c.userData.lodScale||1)<551;
   return {group,part,near}
}
function ring(h,x,y,z,r,c){
   h.cylinder(x,y+.29,z,r,.637,ink,grate,36);
   h.cylinder(x,y+.625,z,r+.114,.171,c,metal,36);
   h.cylinder(x,y+.796,z,r*.944,.167,slate,metal,36);
   h.ring(x,y+.924,z,r*.918,.14,lit(frost,.913),light,36,6,'y');
   for(let i=0;i<16;i++){
      const a=tau*i/16,u=cos(a),v=sin(a);
      h.trim([x+u*r*.718,y+.891,z+v*r*.718],[x+u*r*.904,y+.891,z+v*r*.904],.119,i%4?brass:lit(dawn,1.122),i%4?metal:light)
   }
}
function atlas(kit,o){
   const {h,g,oct,x,z,w,d,base:L,top:t,brace,vent}=o;
   const H=t-L,split=L+H*.334;
   oct(x,z,w*.914,d*.938,L,split,4.366,porcelain,{mark:.857,edge:aster});
   const U=x+w*.043;
   oct(U,z,w*.714,d*.737,split,t,7.14,plum,{mark:.672,k:.921});
   for(let i=0;i<4;i++){
      const a=PI*(.25+i*.5),s=sin(a),c=cos(a);
      const along=(r,y,offset=0)=>[U+c*r-s*offset,y,z+s*r+c*offset];
      const r=min(w,d)*.346;
      const q=along(r*.969,t+1.936);
      for(const k of either){
         const A=along(r+.581,split+.774,k*2.583),B=along(r+.281,t-.356,k*.651);
         brace(A,B,.613,0x777396,.553);
         h.trim(B,q,.442,brass);
         h.trim(along(r+.978,split+2.446,k*2.441),along(r+.602,t-.361,k*.667),.157,lit(frost,.857),light)
      }
      h.lamp(...q,.224,.289,.228,dawn,1.456)
   }
   ring(h,U,t+.15,z,7.537,aster);
   const y=t+5.347;
   h.cylinder(U,t+1.616,z,3.235,1.397,iron,grate,20);
   h.cylinder(U,t+2.381,z,3.467,.314,brass,metal,24);
   // This instrument follows the *visible limb*, which can be above the
   // horizon while the centre of Oros remains under it. Time controls in O
   // and the two bracket keys move the real trunnions.
   const {group,part,near}=at(kit,'Atlas · limb instrument',U,y,z);
   const cradle=new Press(),tube=new Press();
   for(const k of either){
      const u=k*2.261;
      cradle.box(u,-1.368,0,.567,3.014,2.107,aster);
      cradle.box(u,-1.277,0,.836,2.353,.889,iron,grate);
      cradle.cylinder(u,0,0,.89,.786,copper,metal,16,'x');
      cradle.cylinder(k*2.708,0,0,.619,.133,lit(dawn,1.443),light,16,'x');
      cradle.cylinder(k*2.798,0,0,.468,.092,iron,metal,16,'x');
      cradle.trim([u,-2.791,-1.963],[u,-.276,-.449],.289,brass)
   }
   part(cradle,'cradle');
   tube.disk(0,0,-.679,1.897,7.742,0x385376,metal,24);
   tube.disk(0,0,3.413,1.616,3.119,slate,metal,24);
   for(const Z of [-4.595,-2.384,.937,3.051,4.949]){
      tube.disk(0,0,Z,2.016,.361,silver,metal,24);
      tube.disk(0,0,Z-.159,2.037,.068,brass,metal,24)
   }
   for(let j=0;j<8;j++){
      const a=tau*j/8,u=sin(a),v=cos(a);
      tube.trim([u*1.928,v*1.928,-4.613],[u*1.928,v*1.928,5.413],.136,aster);
      tube.trim([u*1.969,v*1.969,3.188],[u*2.317,v*2.317,5.393],.167,brass)
   }
   tube.disk(0,0,5.286,2.34,.539,iron,grate,32);
   tube.ring(0,0,5.609,2.211,.191,brass,metal,32,6);
   tube.ring(0,0,5.601,1.955,.094,lit(frost,1.782),light,32,6);
   tube.disk(0,0,5.587,1.896,.179,0x115d7b,metal,32);
   tube.ring(0,0,5.713,1.114,.081,lit(0x60c6fe,.874),light,32,6);
   tube.disk(0,0,-5.154,1.147,1.211,copper,grate,23);
   tube.ring(0,0,-5.713,1.131,.142,lit(dawn,.877),light,24,5);
   tube.cylinder(0,0,0,.474,4.697,brass,metal,14,'x');
   const finder=part(tube,'telescope');
   kit.api.reader={group,finder};
   kit.changes.push((t,p,c)=>{
      const orbit=kit.scene.userData.orbit,dir=orbit.uniforms.planet.value;
      group.visible=near(p,c);
      group.rotation.y=atan2(dir.x,dir.z);
      finder.rotation.x=-orbit.limbAt(orbit.uniforms.skyAge.value).height
   })
}
// Projection booth. A perforated pair of reels throws a strip of
// violet light over the silent cinema facing Platform Twelve.
function film(kit,o){
   const {x,z,w,d,h,g,oct,top:T,base:L,vent,brace,lampPost}=o;
   const floor=L+(T-L)*.446,H=T-floor;
   oct(x,z,w*.93,d*.944,L,floor,3.648,porcelain,{mark:.511});
   const Z=z-d*.11;
   oct(x,Z,w*.777,d*.597,floor,T,3.231,0x545575,{edge:aster,mark:.881});
   const front=Z+d*.298;
   for(const k of either){
      const X=x+k*w*.316;
      oct(X,z+d*.233,w*.157,d*.297,floor,T-2.723,1.031,plum,{edge:iron,mark:.823});
      h.trim([X,floor+.352,z+d*.388],[X,T-2.918,z+d*.388],.411,brass);
      h.trim([X,floor+.352,z+d*.394],[X,T-2.918,z+d*.394],.119,lit(dawn,1.119),light)
   }
   // A cutaway film archive. Daylight copying, a darkroom, a night
   // cutting room, storage and an open threading balcony, in that order.
   const q=o.q,face=front+4.613,pitch=H*.143,span=w*.465,lo=floor+1.846;
   const emulsion=0xb593d1,blue=0x66caff;
   for(let i=0;i<5;i++){
       const Y=lo+pitch*i,open=i===4,hot=i===0||i===2;
       const W=span*.5,u=face-(i===1?1.067:i===3?.657:.106),depth=u-front;
       h.box(x,Y,front+depth*.5,span,.243,depth+.429,0x364759,metal);
       h.box(x,Y+.127,u,span,.351,.364,aster);
       h.box(x,Y+.127,u+.201,span*.914,.123,.061,ink);
       if(!open){
          h.box(x,Y+pitch*.5,front+.482,span,pitch-.221,.517,hot?0x46506c:0x201c2c,grate);
          for(let a=-2;a<=2;a++){
             const X=x+a*W*.377;
             h.box(X,Y+pitch-.633,front+1.343,1.557,.136,1.02,iron);
             if(hot||i===1&&a===1){
                h.lamp(X,Y+pitch-.75,front+1.362,1.313,.105,.877,hot?i?0x9fdfff:0xffd49b:0xfd5d52,1.433);
                h.box(X,Y+1.191,front+2.123,2.129,.223,1.15,brass);
                h.box(X-.773,Y+.691,front+2.148,.391,1.052,.937,slate,grate);
                h.box(X+.178,Y+1.869,front+1.793,1.217,1.108,.241,ink);
                h.lamp(X+.178,Y+1.89,front+1.966,1.06,.731,.093,i===1?0xff574a:i?frost:dawn,.669);
                q.box(X-.466,Y+1.339,front+2.469,.621,.07,.384,iron);
                h.box(X+.21,Y+1.096,front+3.052,.797,1.193,.229,0x563248);
                h.box(X+.21,Y+.568,front+2.833,.82,.21,.766,ink);
                q.box(X+.21,Y+.316,front+2.873,.127,.492,.167,tin)
             }else{
                h.box(X,Y+1.416,front+1.12,2.031,2.596,.85,ink);
                for(let a=0;a<4;a++){
                   h.box(X,Y+.586+a*.57,front+1.688,1.84,.464,.196,0x413751);
                   h.lamp(X+.658,Y+.664+a*.57,front+1.802,.113,.074,.073,a%2?emulsion:blue,.676)
                }
             }
          }
          for(let a=0;a<=6;a++){
              const X=x-W+span*a/6;
              h.box(X,Y+pitch*.5,u-.207,.164,pitch,.273,iron);
              if(a<6)g.q([X,Y+.37,u-.216],[X+span/6,Y+.37,u-.216],[X+span/6,Y+pitch-.237,u-.216],[X,Y+pitch-.237,u-.216],i===1?0xca7772:0x729ecc,clear)
          }
          h.lamp(x+(i%2?.242:0)*span,Y-.14,u-.291,i%2?span*.23:span*.78,.099,.16,i===1?0xf86758:hot?dawn:emulsion,i%2?.451:1.192);
          for(const k of either)h.trim([x+k*W,Y+.329,front+.246],[x+k*(W-.11),Y+pitch-.236,u-.067],.142,brass)
       }else{
           for(let k of either){
              const X=x+k*W;
              h.trim([X,Y+.146,u],[X,T-2.916,front+.06],.259,copper);
              h.lamp(X,Y+.236,u,.241,.316,.342,frost,1.371)
           }
       }
       h.box(x,Y+1.173,u+.134,span,.082,.124,brass);
       for(let a=0;a<=8;a++)h.box(x-W+span*a/8,Y+.664,u+.113,.069,1.096,.138,a%2?tin:brass)
   }
   // A return belt is guided down the right pier, then underneath the
   // viewing gallery. The tape never intersects the moving spool faces.
   for(const k of either){
      const X=x+k*(span*.5-.335);
      const Y=lo+4*pitch+.727,U=front+5.241;
      h.box(X,(lo+Y)/2,U,.675,Y-lo+.679,.739,ink,grate);
      h.box(X,(lo+Y)/2,U+.405,.388,Y-lo,.116,0xb27859);
      for(let j=0;j<26;j++)h.box(X,lo+(Y-lo)*(j+.5)/26,U+.471,.194,.258,.059,j%5?ink:lit(frost,1.081),j%5?metal:light);
      for(let A of [lo,Y]){
          h.disk(X,A,U,.734,1.241,iron,metal,16);
          h.disk(X,A,U+.667,.565,.182,brass,metal,16);
          h.disk(X,A,U+.812,.376,.139,slate,grate,16);
          h.ring(X,A,U+.891,.217,.056,lit(emulsion,1.598),light,14,4);
          h.trim([X,A,U-.422],[X,A,front],.364,iron)
      }
   }
   const shelf=z+d*.458;
   for(const k of either){
     const X=x+k*(span*.5+.712);
     h.box(X,(floor+L)*.5,shelf+.413,.764,floor-L,.554,slate,grate);
     for(let a of either)h.lamp(X+a*.262,(floor+L)*.5,shelf+.749,.061,floor-L,.123,emulsion,.854);
     for(let j=0;j<6;j++){
        const y=L+(floor-L)*(j+.5)/6;
        h.box(X,y,shelf+.493,.961,.164,.819,brass);
        h.box(X,y+.259,shelf+.581,.487,.263,.376,iron)
     }
     h.box(X,floor+.623,(shelf+front+5.241)*.5,.838,.66,shelf-front-3.963,iron,grate);
     h.trim([X,floor+.783,front+5.592],[x+k*(span*.5-.335),lo,front+5.665],.36,copper)
   }
   h.box(x,floor+.181,shelf-.989,span*.931,.14,2.252,0x304655);
   h.box(x,floor+1.381,shelf,span*.971,.112,.118,brass);
   for(let j=-4;j<=4;j++)h.box(x+j*(span*.118),floor+.758,shelf,.081,1.293,.112,slate);
   for(let k of either){
      const R=3.471,X=x+k*4.289,Y=T+1.943,Z0=z+d*.167;
      h.trim([X,Y,Z0-2.643],[X,Y,Z0+1.713],.611,brass);
      h.box(X,T-1.141,Z0-2.462,1.419,6.644,1.227,ink,grate);
      h.disk(X,Y,Z0,R-1.01,1.982,0x685373,grate,28);
      h.disk(X,Y,Z0+1.048,.541,.919,brass,metal,10);
      for(const side of either){
          h.trim([X+side*2.368,T+.245,Z0-3.418],[X+.256*side,Y,Z0-2.417],.434,aster);
          h.box(X+side*2.368,T+.171,Z0-3.418,.891,.282,.987,iron)
      }
      h.disk(X,Y,Z0+1.689,.736,.394,ink,grate,20);
      h.disk(X,Y,Z0+1.963,.592,.228,brass,metal,20);
      h.ring(X,Y,Z0+2.132,.427,.085,lit(dawn,1.624),light,20,6);
      h.disk(X,Y,Z0+2.114,.301,.233,0x695775,metal,10);
      h.ring(X,Y,Z0+1.212,R-.37,.32,aster,metal,32,6);
      h.ring(X,Y,Z0+1.321,R,.133,lit(0xd6aaff,1.426),light,36,6);
      const strip=new Press();
      for(let j=0;j<6;j++){
         const a=tau*j/6,s=sin(a),c=cos(a);
         strip.radial(0,0,0,a,.223,R-.29,.344,.152,silver,metal,.576);
         strip.radial(0,0,.089,a,R*.386,R*.868,.142,.084,lit(frost,1.209),light);
         strip.disk(c*(R-.381),s*(R-.381),.003,.119,.266,brass,metal,9)
      }
      const {group,part,near}=at(kit,'Flicker · reel',X,Y,Z0+1.38);
      part(strip,'spokes');
      kit.changes.push((t,p,c)=>{group.visible=near(p,c);group.rotation.z=-t*(.273-.035*k)});
      h.box(x,Y+R*k,Z0,.419*w,.111,.712,0x6b4c36);
      h.box(x,Y+R*k+.047,Z0+.3,.328*w,.038,.191,lit(dawn,.62),light)
   }
   vent(x-2.884,T,Z-3.779,8.112,4.157,aster);
   lampPost(x-w*.301,Z-d*.192,T,3.227)
}
function ventilator(kit,o){
   const {x,z,w,d,h,g,top:T,base:L,oct,lampPost,vent,brace}=o;
   const shelf=L+(T-L)*.356;
   oct(x,z,w*.871,d*.934,L,shelf,4.609,porcelain,{mark:.568});
   // The curved canopy is assembled entirely from short planar bays.
   const W=w*.812;
   for(let j=0;j<3;j++){
     const X=x+(j-1)*W*.329,t=T-(j===1?3.68:j===2?1.312:6.193);
     const D=(.776-j*.11)*d;
     oct(X,z,W*.298,D,shelf,t,1.18,j?plum:porcelain,{edge:aster,mark:.631});
     for(let s of either)h.lamp(X-W*.086,t-3.994,z+s*(D*.5+.11),.142,7.13,.214,frost,1.303);
     const prev=[];
     for(let k=0;k<=8;k++){
        const a=PI*k/8,pt=q=>[X+W*.146*cos(a),t+.239+sin(a)*4.154,z+q*(D*.51)];
        const A=pt(-1),B=pt(1);
        h.trim(A,B,.191,brass);
        if(k){
          h.trim(A,prev[0],.231,aster);
          h.trim(B,prev[1],.231,aster);
          if(k%3)g.q(A,B,prev[1],prev[0],0x87a4f3,clear);
          else h.q(A,B,prev[1],prev[0],aster,metal)
        }
        prev[0]=A;prev[1]=B
     }
     for(let i=0;i<5;i++){
        const Z=z+(i-2)*D*.175;
        h.trim([X-W*.139,t+.51,Z],[X+W*.139,t+.51,Z],.246,slate);
        h.lamp(X,t+.732,Z,W*.23,.087,.181,i===2?dawn:frost,.952)
     }
   }
   for(let s of either)vent(x+s*.233*w,shelf,z+s*.398*d,w*.253,d*.094,aster)
}
export function seamRoofs(kit,o){
   if(o.b.id===26)ventilator(kit,o);
   else if(o.b.id===75)atlas(kit,o);
   else if(o.b.id===76)film(kit,o);
   else throw Error('Unknown station lot '+o.b.id)
}
