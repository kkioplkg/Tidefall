import {Hull,TRIM,RAIL,VINYL,LIGHT,LABEL,METAL} from './vehicles-material.js';

const navy=0x1c293b,iron=0x37495a,ink=0x141d28,aluminium=0x89939b,brass=0xce8d58,cream=0xcdc5b4,steel=0x69818e;
const amber=[1.96,.791,.141],cool=[.07,.741,.997],bulb=[1.421,1.192,.969],sides=[-1,1];
const poster=[1.18,1.21,1.27],bright=[1.403,1.33,1.268];
const x0=95,y0=12.30;

// The original perimeter, elevator landing and north concourse stay clear.
// Geometry below 15.5 m is confined to the opposite waiting room, the
// outside of the glass, and the beam supporting the platform.
function viaduct(){
 const h=new Hull();
 for(let s of sides){
   const edge=64+s*5.629;
   h.box(x0,11.651,edge,53.87,.841,.069,iron,METAL);
   h.box(x0,11.281,edge+s*.071,53.868,.121,.115,navy,METAL);
   h.box(x0,12.142,edge+s*.083,53.817,.071,.104,aluminium,METAL);
   h.box(x0,11.433,edge+s*.074,53.885,.037,.113,navy,METAL);
   h.box(x0,16.34,edge+s*.503,54.749,.382,.109,navy,TRIM);
   h.box(x0,16.145,edge+s*.491,54.721,.089,.155,iron,METAL);
   h.box(x0,16.117,edge+s*.534,54.701,.021,.109,cool,LIGHT);
   for(let j=-6;j<=6;j++){
     const x=x0+4.45*j;
     h.box(x,11.738,edge+s*.113,.179,.781,.123,navy,METAL);
     h.box(x,16.319,edge+s*.525,.237,.429,.142,aluminium,METAL);
     h.box(x,11.432,edge+s*.197,.119,.059,.046,amber,LIGHT);
     if(j===6)continue;
     const mid=x+2.225;
     h.box(mid,11.774,edge+s*.051,4.031,.368,.041,navy,TRIM);
     for(let i=-1;i<=1;i++)h.box(mid,11.771+.088*i,edge+s*.083,3.829,.023,.024,iron,TRIM);
     for(let d of sides){
       h.rail([mid+2.16*d,12.09,edge+s*.117],[mid+1.586*d,11.488,edge+s*.117],.057,aluminium,RAIL);
       h.box(mid+1.901*d,16.358,edge+s*.571,.163,.057,.039,amber,LIGHT);
     }
     // Segmented outer gutter with drain outlets and maintenance gantry.
     for(let k=-3;k<=3;k++)h.box(mid+.511*k,16.318,edge+s*.573,.435,.046,.024,iron,TRIM);
     h.rail([x,10.913,edge-.213*s],[x+4.45,10.913,edge-.213*s],.073,iron,METAL);
     if(j%3===0)h.panel(mid,11.769,edge+s*.092,1.339,.316,s,poster,LABEL,35);
   }
   for(let [j,x] of [71.862,80.702,109.313,118.142].entries()){
      const z=edge+s*.287;
      h.box(x,16.979,z,2.52,.696,.127,navy,TRIM);
      h.panel(x,16.979,z+s*.069,2.455,.626,s,bright,LABEL,j%2?40:32);
      for(let d of sides)h.box(x+d*.868,16.735,z-.068*s,.054,.642,.128,aluminium,TRIM);
   }
 }
 return h;
}
function canopy(){
 const h=new Hull();
 for(let s of sides){
   const edge=64+2.064*s;
   // Two-level drip edge, suspended conduits and anti-glare baffles.
   h.box(x0,16.255,edge,54.537,.358,.161,navy,TRIM);
   h.box(x0,16.206,edge-.106*s,54.54,.071,.048,aluminium,RAIL);
   for(let k=0;k<2;k++)h.rail([68.11,16.034,edge+s*(.257+k*.134)],[121.89,16.034,edge+s*(.257+k*.134)],.043,iron,TRIM,7);
   for(let j=-6;j<6;j++){
      const x=x0+4.45*(j+.5);
      h.box(x,16.07,edge-.031*s,4.15,.027,.036,cool,LIGHT);
      h.box(x,16.014,edge+s*.84,3.683,.148,.39,iron,TRIM);
      h.box(x,15.933,edge+s*.84,3.337,.031,.129,bulb,LIGHT);
      for(let d of sides){
        h.box(x+d*1.779,15.943,edge+s*.84,.086,.061,.399,ink,TRIM);
        h.box(x+d*2.022,16.076,edge+s*.309,.057,.17,.406,aluminium,TRIM);
        h.box(x+d*1.746,16.32,edge-.098*s,.074,.147,.044,amber,LIGHT);
      }
      if(j%2===0){
        h.box(x,15.929,edge+s*1.926,.669,.237,.359,aluminium,TRIM);
        h.box(x,15.801,edge+s*1.926,.526,.022,.247,ink,TRIM);
        for(let n=-4;n<=4;n++)h.box(x+n*.054,15.782,edge+s*1.926,.012,.016,.227,steel,TRIM);
        h.box(x+.288,15.79,edge+s*1.926,.026,.022,.066,cool,LIGHT);
      }
   }
 }
 return h;
}
function waitingRoom(){
 const h=new Hull(),z=69.071;
 // South waiting room seen across the train tracks. Keep a sightline
 // through the centre panes toward the Afterglow balconies and rocket ring.
 for(let j=0;j<54;j++){
   const x=68.5+j;
   h.box(x,y0+.013,67.874,.985,.019,2.406,iron,TRIM);
   h.box(x,y0+.028,67.048,.97,.008,.043,brass,TRIM);
   for(let n=0;n<4;n++)h.box(x+(n-1.5)*.212,y0+.033,66.861,.109,.018,.061,cream,TRIM);
   if(j%4===1)h.box(x,y0+.028,68.361,.774,.013,.039,cool,LIGHT);
 }
 for(let j=-6;j<=6;j++){
   const x=x0+j*4.45;
   h.box(x,13.018,z-.041,.138,1.391,.157,steel,TRIM);
   h.box(x,13.771,z-.043,.158,.055,.151,amber,LIGHT);
   if(j===6)continue;
   const u=x+2.225;
   if(j===0||j===-1||j===-4||j===3){
     h.box(u,15.016,67.653,2.412,.637,.137,navy,TRIM);
     for(let sign of sides)h.panel(u,15.016,67.653+sign*.077,2.304,.576,sign,bright,LABEL,j===0||j===-1?32:35);
     for(let d of sides)h.box(u+d*.854,15.761,67.653,.044,.86,.048,aluminium,TRIM);
   }
   if(j===0||j===-1||j===2||j===-3)continue;
   const width=2.473;
   h.box(u,12.719,z-.275,width+.074,.079,.461,steel,TRIM);
   h.box(u,12.946,z-.046,width+.074,.456,.091,iron,TRIM);
   h.box(u,12.702,z-.514,width,.023,.035,amber,LIGHT);
   for(let d of sides){
      h.box(u+d*.892,12.494,z-.317,.094,.364,.281,iron,TRIM);
      h.rail([u+d*1.245,12.742,z-.413],[u+d*1.245,12.94,z-.413],.031,steel,RAIL);
      h.rail([u+d*1.245,12.94,z-.413],[u+d*1.245,12.94,z-.092],.032,steel,RAIL);
   }
   for(let n=0;n<4;n++){
     let w=u+.612*(n-1.5);
     const colour=(j+n)%2===0?0x496470:0x67514a;
     h.box(w,12.789,z-.275,.591,.079,.468,colour,VINYL);
     h.box(w,13.046,z-.111,.591,.418,.079,colour,VINYL);
   }
   h.box(u,14.092,z-.046,2.892,1.132,.136,navy,TRIM);
   h.panel(u,14.217,z-.119,2.643,.648,-1,poster,LABEL,36+((j+7)%4));
   h.box(u,13.776,z-.127,2.591,.041,.045,steel,TRIM);
   h.box(u,13.744,z-.124,2.61,.012,.019,bulb,LIGHT);
   for(let d of sides)h.box(u+1.381*d,14.091,z-.124,.018,.968,.044,cool,LIGHT);
 }
 for(let u of [83.875,106.125]){
   // Two ticketing totems. The bays behind each are backed by station signs.
   h.box(u,13.671,z-.143,3.433,2.688,.277,iron,TRIM);
   h.box(u,13.662,z-.309,3.144,2.503,.113,navy,TRIM);
   h.panel(u,14.463,z-.381,2.91,.703,-1,poster,LABEL,53);
   for(let d of sides){
     const x=u+.752*d;
     h.box(x,13.228,z-.421,1.234,1.813,.187,steel,TRIM);
     h.box(x,13.728,z-.547,1.086,.655,.108,ink,TRIM);
     h.panel(x,13.853,z-.614,.966,.241,-1,poster,LABEL,d<0?40:41);
     h.panel(x,13.594,z-.614,.941,.211,-1,bright,LABEL,d<0?32:35);
     h.box(x,13.267,z-.571,1.047,.068,.227,ink,TRIM);
     h.box(x+.316,13.301,z-.64,.197,.012,.047,cool,LIGHT);
     h.box(x,13.037,z-.528,.467,.071,.077,ink,TRIM);
   }
 }
 for(let x of [68.073,121.927]){
   h.box(x,12.83,67.848,.09,1.041,2.621,navy,TRIM);
   h.rail([x,13.358,66.527],[x,13.358,69.141],.031,steel,RAIL);
   for(let i=-5;i<=5;i++)h.box(x,12.842,67.848+.212*i,.094,.059,.116,brass,TRIM);
 }
 return h;
}

function roof(){
 const h=new Hull();
 for(let s of sides){
   const lip=64+s*2.21,vent=64+s*4.568;
   for(let j=-6;j<6;j++){
     const x=x0+4.45*(j+.5);
     h.box(x,16.512,lip+.451*s,4.327,.021,1.211,iron,TRIM);
     h.box(x,16.728,vent,4.359,.068,1.874,navy,TRIM);
     h.box(x,16.558,lip,.126,.081,.173,cool,LIGHT);
     for(let k=0;k<3;k++)h.box(x,16.536,lip+s*(.278+k*.368),4.218,.038,.046,steel,TRIM);
     if(j%2===1||j%2===-1){
       h.box(x,16.884,vent,2.811,.269,1.304,iron,TRIM);
       for(let d of sides){
         h.box(x+d*.885,17.024,vent,.824,.034,1.134,ink,TRIM);
         for(let k=-3;k<=3;k++)h.box(x+d*.885,17.064,vent+k*.136,.763,.051,.056,steel,TRIM);
         h.box(x+d*1.319,16.947,vent+s*.659,.053,.101,.023,amber,LIGHT);
       }
     }else{
       h.rail([x-2.14,16.827,vent],[x+2.14,16.827,vent],.072,aluminium,TRIM);
       for(let k=-4;k<=4;k++)h.box(x+.404*k,16.796,vent,.066,.067,1.81,iron,TRIM);
     }
   }
   const z=64+s*5.257;
   // The large mast sign now has a serviceable back, including the ribs
   // that transfer its weight to the canopy. Nothing above the original top.
   h.box(95,17.587,z,9.893,1.817,.141,navy,TRIM);
   for(let j=-4;j<=4;j++){
     h.box(95+j*1.119,17.59,z-s*.133,.087,1.827,.142,steel,TRIM);
     if(j%2===0)h.rail([95+j*1.119,18.146,z-s*.176],[95+j*1.119,16.566,z-s*1.779],.06,iron,RAIL);
   }
   for(let k of sides)h.box(95,17.59+k*.581,z-s*.201,9.542,.033,.039,steel,TRIM);
   h.panel(95,17.59,z-s*.219,2.947,.727,-s,poster,LABEL,32);
 }
 return h;
}

export function platformDetails(root,shop){
 const items=[viaduct(),canopy(),waitingRoom(),roof()].map((h,i)=>{
   const mesh=shop.batch(h,['Tidal · deck truss','Tidal · lights and baffles','Tidal · south waiting room','Tidal · canopy top'][i]);
   mesh.frustumCulled=true;root.add(mesh);return mesh;
 });
 return p=>{
   const d2=(p.x-x0)**2+(p.z-64)**2+(p.y-14)**2;
   items[0].visible=d2<108**2;
   items[1].visible=d2<76**2;
   items[2].visible=d2<68**2;
   items[3].visible=p.y>16.32&&d2<94**2;
 };
}

