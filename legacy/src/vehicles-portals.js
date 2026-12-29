import {METAL,LIGHT,LABEL,CLOTH,gain} from './vehicles-material.js';

// The median and track disappear into two distinct double-deck underpasses.
// Reuse the signal batch so their trims and lamps add no render passes.
export function portals(h){
  const frame=0x333544,iron=0x1b202d,wall=0x373749,black=0x101321,pipe=0x606472;
  const bell=[3.1,1.22,.072],ice=[.24,1.43,2.91],go=[.102,2.53,1.21],stop=[3.81,.093,.041];
  for(const d of [-1,1]){
    const box=(x,y,z,w,a,b,k,m=METAL)=>h.box(d*x,y,z+64,w,a,b,k,m);
    const sign=(x,y,z,w,a,k,m=METAL,i=0)=>h.end(d*x,y,64+z,w,a,-d,k,m,i);
    const edge=d===1?ice:bell;
    // Each tunnel is closed on all non-entrance sides.
    box(182,19.35,0,60,1.34,15.97,black,CLOTH);
    box(182,8.55,0,60,2.66,15.97,iron,CLOTH);
    box(182,.009,0,60,.015,15.94,black,CLOTH);
    for(const z of [-.067,.067])box(182,.024,z,60,.011,.072,0x9e693b,CLOTH);
    for(let i=0;i<4;i++)box(152.02+i*.084,.023,0,.051,.021,13.85,pipe);
    box(212,9.4,0,.24,19.8,15.99,black,CLOTH);
    for(const s of [-1,1]){
      box(181.85,9.7,7.83*s,60.3,19.58,.34,iron,CLOTH);
      box(181.91,14.28,5.38*s,60.21,9.16,5.17,black,CLOTH);
      box(181.95,.201,6.96*s,60.1,.4,.944,wall);
      box(181.95,2.45,7.56*s,60.1,.22,.18,frame);
      box(181.95,5.82,7.43*s,60.1,.19,.21,frame);
      box(151.83,4.24,7.385*s,1.29,8.49,1.13,wall);
      box(151.12,3.74,7.32*s,.17,7.38,.47,iron);
      box(151.08,3.42,7.32*s,.129,6.43,.089,edge,LIGHT);
      box(151.15,7.44,6.93*s,.51,.67,2.23,frame);
      box(151.27,15.16,3.63*s,.83,6.49,.57,frame);
      box(150.78,14.93,3.67*s,.049,6.12,.096,edge,LIGHT);
      box(151.61,19.12,4.23*s,.71,1.63,7.6,wall);
      box(151.19,14.34,5.518*s,.09,7.75,2.83,frame);
      for(let i=0;i<13;i++){
        box(151.12,11.42+i*.48,5.518*s,.157,.176,2.63,pipe);
      }
      for(let i=0;i<7;i++){
        const y=.63+.633*i;
        h.q([150.933*d,y,64+6.94*s],[150.933*d,y+.217,64+6.94*s],
          [150.933*d,y+.61,64+7.68*s],[150.933*d,y+.39,64+7.68*s],0x98714d);
      }
      for(let j=0;j<12;j++){
        const x=154+j*4.86,k=Math.exp(-.28*j);
        box(x,2.73,7.51*s,.23,5.46,.17,frame);
        box(x,6.96,4.84*s,2.41,.09,.37,gain(edge,k*.79),LIGHT);
        box(x,.389,6.45*s,1.89,.071,.09,gain(bell,k*.71),LIGHT);
        box(x,1.82,7.276*s,3.9,.058,.043,gain(edge,k*.4),LIGHT);
        box(x,14.73,2.716*s,.24,6.94,.34,frame);
        box(x,16.39,2.61*s,2.54,.081,.074,gain(edge,k*.85),LIGHT);
        box(x,.024,3.03*s,2.33,.013,.098,gain(0x867b65,k));
      }
    }
    box(151.61,8.545,0,.943,2.79,15.93,wall);
    box(150.97,7.29,0,.394,.121,15.36,pipe);
    box(150.68,7.32,0,.056,.044,15.31,edge,LIGHT);
    box(150.62,9.39,0,.353,.14,15.34,pipe);
    box(150.49,8.37,0,.361,1.62,5.75,black);
    sign(150.298,8.37,0,5.51,1.37,[1.24,1.24,1.34],LABEL,d===1?49:50);
    sign(150.813,18.851,0,4.57,1.033,[1.03,1.08,1.24],LABEL,d===1?51:52);
    box(151.07,18.12,0,.957,.12,7.86,edge,LIGHT);
    for(const s of [-1,1])for(let i=0;i<2;i++){
      const z=s*(3.83+1.97*i),level=s===d?go:stop;
      box(150.94,8.325,z,.28,1.22,1.41,black);
      for(const a of [-1,1]){
        const x=150.77*d,u=64+z;
+        h.rail([x,8.673,u+.33*a],[x,s===d?8.324:8.043,u+(s===d?0:-.33*a)],.062,level,LIGHT);
        if(s===d)h.rail([x,8.352,u+.33*a],[x,8.017,u],.061,level,LIGHT);
      }
    }
  }
}
