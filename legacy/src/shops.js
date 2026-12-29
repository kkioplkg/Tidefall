import {tenants} from './shops-art.js';
import {createAtelier} from './shops-kit.js';
import {fitOut} from './shops-fittings.js';
import {moth,windows} from './lounge.js';

const steel='#6d7385', gunmetal='#343747', black='#10131b', offwhite='#ffe1b3';
const lacquer='#703634', teal='#394655', steelBlue='#8497bd';
const metal=-1,wood=-2,tile=-3,enamel=-4;
export function createStorefronts(scene,root,block,map,art) {
  const {begin,tick}=createAtelier(root,tenants,map,art);
  let venueLights;
  function make(face,centre,id,light) {
    const nx=face.nx,x=face.x,z=face.Z(centre,0),venue=id===2,open=venue||id===4||id===7,hero=Math.abs(x)<10;
    const {b}=face;
    const kit=begin(x,z,nx,id);
    const {cn,en,hue,box,panel,quad,card,lathe,cylinder,beam,startFine,finish}=kit;
    scene.userData.shops.push({x,z,nx,nz:0,id,cn,en:cn,description:en,open,doorX:x+nx*.43,doorZ:z});
    const classic=id===4||id===2||id===21||id===29;
    const lab=id===7||id===3||id===22||id===17;
    const works=id===8||id===10||id===14||id===16;
    const wall=classic?'#452638':works?'#302a32':lab?'#374056':'#21243a';
    const keyLight=classic?offwhite:lab?'#bffcff':works?'#ffbe92':hue;
    const rim=classic?'#bd8460':lab?'#82bac4':steelBlue;
    const side=id%2===0?1:-1;
    const awning=works?1.58:classic?1.22:lab?.81:1.06;
    const trim=classic?wood:enamel;
    // Integrated collision in the same coordinate system as the geometry.
    function barrier(uMin,uMax,dMin,dMax){
      const x0=x+nx*dMin,x1=x+nx*dMax,z0=z-nx*uMin,z1=z-nx*uMax;
      block(Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1));
    }
    if(open&&!venue){
      barrier(-4.55,4.55,-3.66,-2.54);
      for(const s of [-1,1]){
        barrier(1.61*s,4.55*s,-.25,.67);
        barrier(2.36*s,4.55*s,-2.54,-.25);
      }
    } else if(hero&&!venue)barrier(-4.55,4.55,-3.66,.72);
    light(x+nx*.63,z,6.74,hue,.61);
    light(x-nx*1.32,z,3.34,keyLight,.56);

    // A real recess, 4.2 m deep. Front and rear framing are independent
    // of the apartment tower above so sideways parallax remains coherent.
    if(!venue){
      box(0,.007,-1.44,9.08,.042,4.63,classic?'#825444':'#757484',classic?wood:tile);
      box(0,3.336,-1.51,9.075,.19,4.25,wall,trim);
      box(0,1.656,-3.53,9.08,3.27,.136,wall,trim);
      box(0,3.141,-3.392,8.82,.107,.14,keyLight,1.69);
      box(0,.139,-3.402,8.93,.21,.125,black);
    }
    box(0,4.137,-1.55,9.09,1.66,4.08,gunmetal,enamel);
    for(const s of [-1,1]){
      box(s*4.49,1.645,-1.44,.116,3.27,4.32,wall,trim);
      box(s*4.342,1.663,.24,.289,3.28,.72,gunmetal,metal);
      box(s*4.309,1.655,.63,.119,3.21,.108,rim,metal);
      box(s*4.366,3.134,-1.56,.139,.13,3.72,hue,1.1);
      box(s*4.358,.111,-1.61,.144,.178,3.83,black);
      if(!venue)box(s*4.11,1.576,-3.427,.113,3.09,.137,rim,metal);
      if(!classic){
        box(s*1.72,3.20,-1.488,.084,.068,3.47,black);
        box(s*1.72,3.159,-1.488,.041,.026,2.96,keyLight,.98);
      }
      if(lab||works)for(let j=0;j<3;j++){
        const u=(3.02+j*.26)*s;
        beam(u,2.79,-3.369,u-.78*s,.35,-3.369,.031,j===0?hue:steel,j===0?1.57:metal);
      }
    }
    if(classic&&!venue){
      for(let j=-5;j<=5;j++)box(j*.746,3.17,-1.563,.068,.157,3.66,lak(id),wood);
      for(const u of [-2.62,0,2.62]){
        cylinder(u,2.925,-.83,.017,.58,black,0,'y',6);
        lathe(u,2.64,-.83,[[-.071,0],[-.071,.324],[0,.319],[.157,.11],[.22,.107],[.22,0]],rim,metal,12);
        cylinder(u,2.55,-.83,.29,.041,offwhite,1.84);
      }
    } else if(!venue) {
      for(let k=0;k<4;k++)box(0,3.122,-.46-k*.81,7.82,.125,.088,gunmetal,metal);
    }

    // Sliding door pockets and distinct storefront profiles.
    for(const s of [-1,1]){
      const stile=open?1.643:works?2.602:lab?2.11:classic?1.47:1.218;
      const w=4.188-stile;
      box(s*stile,1.59,.456,.113,3.173,.293,black);
      box(s*stile,1.59,.61,.038,3.172,.025,rim,metal);
      box(s*stile,.117,.49,.173,.167,.363,steel,metal);
      if(!works){
        box(s*(stile+w*.5),.193,.443,w,.339,.437,wall,trim);
        box(s*(stile+w*.5),.38,.441,w,.059,.495,rim,metal);
        if(!lab&&!venue)box((stile+w*.46)*s,1.732,.427,.048,2.752,.095,gunmetal,metal);
      }
      if(!works)b(centre+s*(stile+w*.5),1.74,.437,w,2.79,.013,'#76b5ca',-1);
      if(!open&&!works){
        box(s*.055,1.587,.334,.067,3.086,.16,gunmetal,metal);
        box(s*.18,1.267,.467,.033,.63,.044,rim,metal);
        for(const yy of [.971,1.551])box(s*.18,yy,.398,.05,.034,.144,steel,metal);
        b(centre+stile*s*.5,1.57,.317,stile,3.08,.013,'#a2aad1',-1);
        box(s*stile*.5,.128,.382,stile,.222,.103,gunmetal);
      }
      if(open){
        const u=s*(stile+.405);
        box(u,1.58,.547,.737,3.149,.037,'#262b39',metal);
        box(u,1.56,.573,.518,2.871,.021,wall,enamel);
        box(u,2.628,.601,.464,.033,.037,hue,1.96);
        box(u,.453,.601,.464,.033,.037,keyLight,.77);
        box(s*(stile+.093),1.52,.61,.045,1.387,.087,rim,metal);
        card(u,1.91,.603,.449,.197,s<0?'label0':venue?'label4':id===4?'label1':'label9',1.35);
        for(let k=0;k<4;k++)box(u,.64+k*.099,.598,.387,.051,.074,black);
      }
    }
    if(!open&&!works){
      card(-.479,1.776,.416,.522,.213,'label7',.64);
      for(const s of [-1,1])box(s*2.176,.92,.56,4.13,.019,.025,hue,.41);
    }
    const signHeight=classic?4.177:works?4.08:lab?4.12:4.04;
    const sw=id===4?6.37:id===2?6.53:id===7?6.58:works?5.49:lab?6.05:5.37;
    // A mix of slotted timber, brushed aluminium, and louvred sign coves.
    box(0,3.236,.5,8.82,.171,.69,gunmetal,metal);
    box(0,4.861,.527,8.99,.125,.51,black);
    if(works){
      panel(0,4.052,.651,8.86,1.598,.18,wall,metal,.188);
      for(const s of [-1,1]){
        for(let j=0;j<3;j++)beam(s*(3.49+j*.19),3.5,.708,s*(3.12+j*.19),4.559,.708,.052,j===2?hue:steel,j===2?.92:metal);
        for(let j=0;j<3;j++)box(s*4.156,3.518+j*.414,.748,.111,.226,.08,black);
      }
      // Lifted segmented shutter, open display below.
      for(let j=0;j<6;j++){
        box(0,3.074-j*.106,.28,8.345,.102,.118,steel,metal);
        box(0,3.036-j*.106,.351,8.345,.019,.018,black);
      }
      box(0,2.432,.288,8.294,.128,.211,black);
      box(0,2.364,.312,7.812,.03,.154,hue,.96);
      for(const s of [-1,1]){
        box(s*3.872,1.185,.227,.342,2.361,.35,black);
        for(let j=0;j<7;j++)beam(s*3.988,.13+j*.331,.406,s*3.746,.334+j*.331,.406,.033,hue,.53);
      }
      for(const s of [-1,1])box(s*2.344,.563,.276,3.408,.071,.155,steel,metal);
    } else if(classic){
      for(let j=0;j<44;j++)box(-4.27+j*.199,4.067,.551,.123,1.56,.17,lak(id),wood);
      box(0,3.406,.641,8.83,.081,.108,rim,metal);
      box(0,4.775,.641,8.83,.081,.108,rim,metal);
      for(const s of [-1,1]){
        for(let j=0;j<3;j++)box(s*(4.13-j*.14),4.088,.706,.068,1.18-j*.139,.087,rim,metal);
        box(s*3.661,4.078,.723,.041,.76,.039,hue,.85);
      }
    } else {
      panel(0,4.134,.626,8.559,1.483,.164,wall,trim,.222);
      for(const s of [-1,1]){
        const u=s*3.954;
        box(u,4.152,.701,.067,.74,.064,rim,metal);
        box(u-s*.342,4.453,.739,.443,.057,.079,hue,1.23);
        box(u-s*.174,4.331,.73,.137,.063,.058,steel,metal);
        if(lab)box(u-s*.04,3.907,.734,.512,.057,.062,keyLight,.74);
      }
    }
    card(id===1?-.39:0,signHeight,.891,sw,sw*.191,'name'+id,id===8?1.03:id===2?1.35:1.82);
    box(0,3.266,awning*.5+.18,8.91,.103,awning+.06,black,metal);
    box(0,3.241,awning+.182,8.76,.095,.079,rim,metal);
    if(!works){
      const width=classic?2.43:3.52;
      for(const s of [-1,1])
        box(s*2.121,3.192,awning+.204,width,.033,.038,hue,classic?1.38:.68);
    }
    for(const s of [-1,1])box(s*2.183,3.129,.693,classic?2.95:3.53,.046,.121,keyLight,1.73);

    // Suspended double-sided symbols. No flipped back face text.
    const u=(id===4?-2.64:id===2?-.59:id===7?-.67:side*3.49);
    const radius=[4,7,2].includes(id)?1.05:.793;
    const depth=radius+1.05;
    const level=id===4?5.985:id===2?5.57:id===7?5.733:5.51;
    if((hero&&!works&&id!==0)||(!hero&&id%3!==0&&!works)){
      const arm=level+radius+.178;
      box(u,arm,depth*.5+.572,.119,.119,depth+1.252,gunmetal,metal);
      beam(u,arm+.817,.139,u,arm,depth+.329,.031,steel,metal);
      for(const s of [-1,1]){
        cylinder(u,arm-.176,depth+s*.485,.023,.441,steel,metal);
        card(u+s*.035,level,depth,radius*1.94,radius*1.94,'v'+id,id===2?1.82:1.48,s*Math.PI*.5);
      }
      if(id===4||id===7||id===3||id===13){
        lathe(u,level,depth,[[-.015,radius-.025],[-.015,radius],[.015,radius],[.015,radius-.025],[-.015,radius-.025]],hue,1.1,32,'x');
      }
    }

    // Services deliberately alternate sides, heights and silhouettes.
    const ventU=u<0?3.357:-3.357;
    panel(ventU,5.784,.866,1.578,.851,.831,gunmetal,metal,.083);
    for(let k=0;k<7;k++)box(ventU,5.476+k*.096,.899,1.363,.035,.111,steel,metal,.13);
    for(const sign of [-1,1]){
      const ux=sign*4.391;
      cylinder(ux,4.1,.747,.037,8.21,steel,metal,'y',7);
      for(let k=0;k<4;k++)box(ux,.477+k*2.028,.736,.174,.112,.193,gunmetal,metal);
    }
    const badge=4.041*side;
    panel(badge,1.786,.729,.461,.398,.135,gunmetal,metal,.043);
    card(badge,1.786,.741,.41,.238,'plate'+id,.96);

    kit.frontOnly();
    if(venue)venueLights=moth(kit,barrier,root,x,z);
    else if(id===21||id===29)windows(kit,id);
    else fitOut(kit,id,hero);
    finish();
  }
  return {make,tick(t,camera){tick(t,camera);venueLights?.(t,camera)}};
}
function lak(id){return id===2?'#391527':lacquer}

