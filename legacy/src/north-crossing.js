import {sign} from './north-type.js';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,spine,bevel} from './north-plan.js';
const {cos,sin,max,min,abs,PI,hypot}=Math;
const meet=-179.717;
const railY=platformTop-1.079;
export function railway(kit){
 const h=new Press(),trim=new Press();
 const X=lineX,U=platformX,f=platformHalf,Y=platformTop;
 const beamLength=219.5,mid=(terminals[0]+terminals[1])/2;
 h.box(X,railY-.551,mid,3.89,1.089,beamLength,0x3f4356,grate);
 h.box(X,railY-1.181,mid,2.914,.171,beamLength,slate);
 for(const a of either){
   h.box(X+a*1.879,railY-.19,mid,.277,.596,beamLength,iron);
   h.lamp(X+a*2.022,railY-.129,mid,.061,.074,beamLength,0x91bcff,1.627);
   h.lamp(X+a*1.292,railY-1.286,mid,.105,.073,beamLength,ivory,1.22);
   h.box(X+a*.975,railY+.064,mid,.156,.123,beamLength,tin);
   for(let j=0;j<=100;j++){
      const z=mid+(j-50)*2.169;
      trim.box(X+a*1.842,railY-.577,z,.404,.947,.249,0x576485,grate)
   }
 }
 for(let i=-4;i<=4;i++){
   const z=mid+i*22+11;
   if(abs(z-mid)>73)continue;
   const H=railY-1.26;
   h.box(X,(H+y)*.5,z,1.341,H-y,1.27,slate,concrete);
   h.box(X,y+.383,z,1.737,.797,1.759,tin);
   h.lamp(X,y+.842,z,1.755,.088,1.758,0xff9d68,1.33);
   for(const a of either)h.trim([X,H-1.041,z],[X+a*1.567,H,z],.411,iron);
   kit.solid(X,z,1.84,1.804,.38,'line support')
 }
 for(const [i,z0] of terminals.entries()){
   const hue=i?0x9895ff:0xffc075,warm=i?0xaadfff:ivory;
   h.box(X,(Y-1.093+y)*.5,z0,3.18,Y-1.093-y,26,slate,grate);
   kit.solid(X,z0,3.21,26,.39,'line terminal');
   h.box(U,(Y+y-.26)*.5,z0,2*f,Y-y-.26,32,iron,concrete);
   h.box(U,Y-.148,z0,2*f+.289,.296,32.2,0x535268,paving);
   for(const a of either){
     const edge=U+f*a;
     h.box(edge,Y-.271,z0,.219,.388,32.2,copper);
     h.lamp(edge,Y-.064,z0,.244,.057,32.2,hue,1.6);
     h.lamp(edge-a*.41,Y+.023,z0,.093,.033,31.998,ivory,.911);
     for(let j=-7;j<=7;j++){
        if(a<0&&abs(j)<=4)continue;
        h.box(edge,Y+.518,z0+j*2,.127,1.082,.121,brass)
     }
     if(a>0){
       h.box(edge,Y+1.05,z0,.136,.082,32.17,brass);
       h.box(edge,Y+.414,z0,.093,.713,31.99,iron,grate);
     }
     const head=z0+16*a,end=z0+32*a;
     // The ramps and the actual sampled walking surface share end heights.
     const p=(side,u,dy=0)=>[U+side*f,Y+(y-Y)*u+dy,head+(end-head)*u];
     h.q(p(-1,0),p(1,0),p(1,1),p(-1,1),0x6d6370,paving);
     for(const side of either){
       h.tri(p(side,0),p(side,1),p(side,0,y-Y-.08),slate,grate);
       h.trim(p(side,0,.102),p(side,1,.102),.25,iron);
       h.trim(p(side,0,1.02),p(side,1,1.02),.117,brass);
       h.trim(p(side,0,.96),p(side,1,.96),.043,lit(warm,.971),light);
       for(let k=0;k<=10;k++)h.trim(p(side,k/10,.16),p(side,k/10,1.02),.09,slate);
       for(let j=0;j<24;j++){
         const v=(j+.5)/24;
         trim.box(U+side*(f-.54),Y+(y-Y)*v+.03,head+(end-head)*v,.783,.072,.114,lit(j%4===0?warm:tin,.815),light)
       }
     }
     kit.pool(U,end,hue,6.22,7.116,.91)
   }
   for(let j=-2;j<=2;j++){
     const z=z0+j*6.42;
     const top=Y+6.4+2.85*(1-abs(j)*.5);
     for(const a of either){
       const x=U-2.543+a*8.832;
       h.box(x,y+3.45,z,.523,6.9,.49,slate);
       kit.solid(x,z,.567,.545,.357,'terminal arch');
       h.trim([x,y+5.5,z],[x-a*2.916,top-1.064,z],.537,tin);
       h.beam([x-a*2.916,top-1.064,z],[U-2.543,top+.84,z],.473,.192,iron);
       h.trim([x-a*2.916,top-1.312,z+.071],[U-2.543,top+.583,z+.071],.081,lit(hue,1.793),light);
       h.lamp(x,y+2.883,z,.579,2.4,.557,hue,.664)
     }
   }
   h.lamp(U-1.784,Y+5.34,z0,.137,.12,28.4,warm,1.314);
   h.box(U-1.784,Y+5.504,z0,.214,.267,28.7,ink)
 }
 kit.add(h,'line 12 stations');
 kit.add(trim,'line 12 sleepers',150);
}
export function walkout(kit){
 const deck=kit.scene.userData.observatory.halls.deck;
 const h=new Press(),d=new Press(),g=new Press(),y=deck.y,X=meet,L=3.24;
 const end=-610,W=11.62,north=-620.27;
 const edge=z=>z>=-614.24?W:W+(z+614.24)*.762;
 deck.gangway=(x,z)=>{
   const u=abs(x-X);
   if(z> -548)return u<.63;
   if(z> -609.51)return u<1.133;
   if(z<north+.279)return false;
   if(z> -610.51&&u>1.16)return false;
   return u<edge(z)-.486
 };
 h.box(X,y-.243,-578.014,L,.484,64.012,0x474252,paving);
 h.box(X,y-.584,-578.014,L+.269,.222,64.566,iron,grate);
 for(const a of either){
   const x=X+a*(L/2-.083);
   if(a===1)h.box(X,y+4.415,-551.902,L+.224,.416,11.533,slate,grate);
   for(let j=0;j<32;j++){
     const z=-547.06-j*2;
     if(a===-1&&abs(z+560.71)<2)continue;
      h.box(x,y+.615,z,.108,1.22,.106,brass);
     d.box(x,y+.829,z,.156,.126,.213,ink);
     if(j%2===0)h.lamp(x,y+.014,z,.122,.051,.516,ivory,1.16);
     if(j===0||j>29)continue;
     if(j%4===0)h.box(x,y-1.144,z,.31,1.818,.382,tin);
     const next=x;
     if(j%4===0){
       h.trim([next,y-1.989,z],[x,y-.377,z-3.737],.229,copper);
       h.trim([next,y-1.989,z],[x,y-.377,z+3.737],.229,copper)
     }
   }
   for(const [a0,a1] of a<0?[[-546,-558.954],[-562.466,end]]:[[-546,end]]){
     const M=(a0+a1)*.5,D=a0-a1;
     h.box(x,y+1.128,M,.081,.087,D,brass);
     h.lamp(x,y+1.051,M,.056,.026,D,pearl,1.213);
     h.box(x,y+.174,M,.173,.331,D,iron);
     g.face([x,a0],[x,a1],y+.192,y+1.088,0x7092bb,clear)
   }
   h.lamp(x,y-.32,-578,.21,.117,64,ivory,1.22);
   h.lamp(X+a*.94,y+.008,-578,.034,.014,64,ivory,.727);
   for(let j=0;j<3;j++){
     const z=-547.569-3.753*j;
     h.box(x,y+2.163,z,.114,4.276,.135,brass);
     d.lamp(x-.068*a,y+2.433,z,.032,2.963,.049,ivory,1.119)
   }
   for(let j=0;j<6;j++){
     const z=-558.11-j*8;
     h.box(x+a*.076,y+1.728,z,.159,3.75,.19,iron);
     h.trim([x+a*.076,y+3.623,z],[X,y+4.711,z],.163,brass);
     h.trim([x,y+3.547,z],[X,y+4.591,z],.046,lit(ivory,.7),light);
     d.lamp(x-a*.088,y+1.927,z,.062,1.893,.053,j===3?orange:pearl,1.753)
   }
 }
 // The lookout projects beyond the tower notch. Clear apron and a low sill.
 const outline=[[X-W,end],[X-W,-614.24],[X-edge(north),north],[X+edge(north),north],[X+W,-614.24],[X+W,end]];
 h.podium(outline,y-.58,.576,slate,0x675361,paving);
 h.rim(outline,y-.46,.124,.24,lit(orange,1.237),light);
 for(let j=0;j<outline.length;j++){
    const a=outline[j],b=outline[(j+1)%outline.length];
    for(const [u,v] of j===5?[[a,[X+L/2,end]],[[X-L/2,end],b]]:[[a,b]]){
       const n=Math.max(2,Math.ceil(hypot(v[0]-u[0],v[1]-u[1])/2.27));
       if(j===2){
          const strips=[[u,[X-2.24,north]],[[X+2.24,north],v]];
          for(const [u,v] of strips){
          // Laminated panorama glazing. A low toe plate disappears beneath
          // the sightline at each of the two brass standing marks.
          h.strip(u,v,y+.047,.105,.089,iron);
          h.strip(u,v,y+.981,.023,.027,brass);
          g.face(u,v,y+.056,y+.968,0x193565,11);
          for(const a of [u,v])h.box(a[0],y+.522,a[1],.081,1.02,.077,brass);
          }
          continue
       }
       h.strip(u,v,y+.17,.348,.262,iron);
       h.strip(u,v,y+.969,.067,.092,brass);
       h.strip(u,v,y+.839,.022,.05,lit(ivory,.512),light);
       g.face(u,v,y+.109,y+.928,0x457191,clear);
       for(let i=0;i<=n;i++){
          const x=u[0]+(v[0]-u[0])*i/n,z=u[1]+(v[1]-u[1])*i/n;
          h.box(x,y+.541,z,.084,.959,.103,brass);
          d.lamp(x,y+.967,z,.092,.037,.087,ivory,.94)
       }
    }
 }
 for(const a of either){
   const u=X+a*7.433;
   h.trim([u,y-.72,end],[X+a*4.26,y-17.7,-594.21],.75,iron);
   h.trim([u,y-.72,-617.53],[X+a*4.26,y-17.7,-594.21],.685,brass);
   h.trim([u,y-.72,-617.53],[u,y-.72,-590.13],.74,slate);
 }
 for(let j=-8;j<=8;j++){
   h.lamp(X+j*.807,y+.016,-618.966,.047,.022,j%4?.44:.839,j===0?blue:ivory,.647)
 }
 // Follow the blue glass lift to the island and the honey lights to the roof.
 for(const [z,forward,back]of [[-560.71,'updeck','updeck'],[-607.796,'downdeck','updeck']]){
    for(let s of either){
      const u=X+s*1.534;
      if(!(s<0&&z===-560.71)){
        h.box(u,y+2.11,z,.169,2.143,.178,iron);
        d.lamp(u-s*.092,y+2.071,z,.044,1.647,.073,s<0?ivory:blue,1.244)
      }
    }
    h.box(X,y+3.572,z,3.352,.224,.397,iron);
    sign(h,forward,X,y+3.044,z+.193,2.845,0,1.771);
    sign(h,back,X,y+3.044,z-.193,2.845,PI,1.771);
    for(let side of either){
      let dx=z===-560.71?-1:1;
      for(let k=0;k<3;k++){
        const zz=z+(k-.5)*.362;
        d.trim([X+dx*.647,y+.029,zz],[X+dx*.333,y+.029,zz+side*.163],.029,lit(dx<0?ivory:blue,.822),light)
      }
    }
 }
 kit.add(h,'upper bridge over the atrium',440);
 kit.add(g,'northern windscreens',143,true);
 kit.add(d,'upper brass footlights',128);
}
