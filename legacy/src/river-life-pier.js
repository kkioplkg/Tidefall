import * as T from 'three';
import {ink} from './lettering.js';
import {noise} from './sky.js';
import {loft} from './river-life-loft.js';
import {berth,mooring,cycle} from './river-life-route.js';

function signs(){
  const c=document.createElement('canvas');c.width=768;c.height=1536;
  const g=c.getContext('2d'),gold='#ffd896',cream='#ffebc9',jade='#95ffd9';
  for(let i=0;i<4;i++){
    const y=i*192;
    g.fillStyle=i===2?'#12382c':'#112329';g.fillRect(0,y,768,192);
    g.strokeStyle=i===2?jade:gold;g.lineWidth=4;g.strokeRect(9,y+9,750,174);
    if(i===0){
      ink(g,'narrow','STARLING',293,80,86,cream,446,11);
      ink(g,'mono','EAST FERRY',295,143,27,gold,382,7);
      ink(g,'parallel','04',629,97,95,gold,152,0);
    }else if(i===3){
      ink(g,'narrow','OLD PORT',384,y+74,64,cream,521,4);
      ink(g,'mono','TO THE EMBANKMENT',384,y+142,29,gold,492,3);
    }else{
      ink(g,'narrow',i===1?'BOARDING IN':'BOARD NOW',251,y+72,63,i===2?jade:cream,383,4);
      ink(g,'mono',i===1?'EAST FERRY  /  04':'GATE CLOSES IN',251,y+141,24,gold,347,3);
      g.fillStyle='#091f24';g.fillRect(481,y+26,263,140);
      g.fillStyle=i===1?gold:jade;g.fillRect(464,y+32,3,128);
    }
  }
  g.fillStyle='#091f24';g.fillRect(0,768,768,128);
  for(let i=0;i<10;i++)ink(g,'mono',String(i),32+i*64,832,74,cream,44);
  g.fillStyle=gold;g.fillRect(666,809,12,12);g.fillRect(666,843,12,12);
  for(let i=0;i<3;i++){
    g.save();g.translate(256*i,896);
    g.fillStyle=['#f9cc87','#184149','#8a3e3c'][i];g.fillRect(0,0,256,384);
    const shade=i===0?'#20333f':cream;
    g.strokeStyle=shade;g.lineWidth=3;g.strokeRect(9,9,238,366);
    ink(g,'narrow',['RIVER','NIGHT','FIRST'][i],128,71,49,shade,186,6);
    ink(g,'mono',['GUIDE','SAIL','LIGHT'][i],128,125,23,shade,142,5);
    g.fillStyle=shade;g.beginPath();g.arc(128,214,53,0,Math.PI*2);g.fill();
    for(let j=0;j<4;j++){
      const y=233+17*j;
      g.beginPath();g.moveTo(33,y);
      g.bezierCurveTo(91,y-29,169,y+26,223,y-4);g.lineWidth=7;g.stroke();
    }
    ink(g,'mono','OLD PORT  04',128,342,18,shade,162,4);g.restore();
  }
  g.fillStyle='#183439';g.fillRect(0,1280,768,256);
  g.strokeStyle=gold;g.lineWidth=4;g.strokeRect(9,1289,750,238);
  ink(g,'narrow','FIELD NOTES',384,1381,92,cream,579,6);
  ink(g,'mono','STARLING   /   OLD PORT',384,1469,34,gold,539,4);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
}
export function landing(parent,randMap){
  const {box,pipe,bulb,sheet,geometry}=loft();
  const paint=(c,t=0)=>[...new T.Color(c).toArray(),t];
  const navy=paint(0x193439),teal=paint(0x235e5c),brass=paint(0xc1945c),gun=paint(0x394853);
  const deck=paint(0x9b6a4c,-1),wood=paint(0x6e4029,-1),rubber=paint(0x15151c);
  const milk=paint(0xffdea6,2.76),lamp=paint(0xffb766,1.12),line=paint(0xf1ba63,.46);
  const G=berth.floor;
  const post=(x,z,y,h,r,m)=>pipe([[x,y,z],[x,y+h,z]],r,m,8,true);
  const rail=(p,q,r,m)=>pipe([p,q],r,m,6,true);
  const tag=(x,y,z,w,h,i,s=1)=>sheet(1,1,(u,v)=>[x+(u-.5)*w*s,y+(v-.5)*h,z],
    (u,v)=>[u,.876+.123*v-i*.125,i,-2]);
  function light(x,y,z){
    post(x,z,y,.115,.102,brass);
    post(x,z,y+.115,.249,.072,milk);
    post(x,z,y+.364,.061,.114,navy);
    post(x,z,y+.422,.028,.077,brass);
    for(let i=0;i<4;i++){
      const a=i*Math.PI*.5+.39;
      post(x+.083*Math.sin(a),z+.083*Math.cos(a),y+.101,.286,.008,navy);
    }
  }
  const y=d=>G*T.MathUtils.clamp((d-1.23)/5.88,0,1);
  box(0,-.155,-.615,2.744,.31,1.23,gun);
  for(let i=0;i<12;i++)box(0,.007,-.215-i*.071,2.321,.014,.031,i%4?navy:brass);
  for(let i=0;i<17;i++){
    const z=-1.23-5.88*(i+.5)/17;
    box(0,y(-z)-.143,z,2.676,.286,5.88/17+.003,deck);
    box(0,y(-z)+.004,z-.131,2.46,.011,.033,i%4?brass:line);
    for(const s of [-1,1])box(s*1.144,y(-z)+.007,z,.045,.014,.294,brass);
  }
  box(0,G-.13,-7.323,2.703,.26,.45,wood);
  box(0,G-.24,-10.406,7.263,.428,5.759,navy);
  for(let i=0;i<32;i++)box(0,G-.042,-7.53-(i+.5)*.1797,7.261,.084,.172,deck);
  for(const s of [-1,1]){
    for(const d of [.067,1.23,2.7,4.17,5.64,7.11,7.66]){
      post(s*1.286,-d,y(d)-.15,1.217,.048,navy);
      post(s*1.286,-d,y(d)+.891,.079,.063,brass);
      post(s*1.286,-d,y(d)+.084,.061,.074,brass);
      if(d===1.23||d===4.17||d===7.11)light(s*1.286,y(d)+1.054,-d);
    }
    for(const h of [.145,.497,1.041]){
      const path=[.06,1.23,7.11,7.619].map(d=>[s*1.286,y(d)+h,-d]);
      pipe(path,h>1?.049:.026,h>1?brass:navy,7);
    }
    for(const [x,z] of [[1.367,-7.588],[2.517,-7.588],[3.53,-7.588],[3.53,-9.33],
      [3.53,-11.29],[3.53,-13.18],[2.233,-13.18],[.883,-13.18]]){
      post(s*x,z,G-.213,1.24,.052,navy);
      post(s*x,z,G+.922,.097,.065,brass);
    }
    for(const h of [.181,.593,1.061]){
      pipe([[s*1.323,G+h,-7.599],[s*3.53,G+h,-7.599],[s*3.53,G+h,-13.18],[s*.871,G+h,-13.18]],
        h>1?.055:.028,h>1?wood:gun,7);
    }
    for(const z of [-7.971,-10.344,-12.939]){
      post(s*3.41,z,-5.63,2.89,.155,gun);
      post(s*3.41,z,G,.18,.167,brass);
    }
    for(const x of [1.382,3.136])post(s*x,-13.255,-4.228,1.39,.133,rubber);
    for(const z of [-7.974,-10.167,-12.471]){
      rail([s*3.583,G-.317,z],[s*2.788,-4.919,z],.067,gun);
      box(s*3.633,G-.122,z,.044,.238,.233,brass);
    }
    box(s*3.64,G-.286,-10.408,.039,.043,5.731,wood);
    box(s*3.63,G-.326,-10.408,.026,.036,5.731,lamp);
    light(s*3.53,G+1.06,-13.18);
    light(s*.886,G+1.026,-13.18);
    const sliding=paint(0xb7884c,-3);
    for(const h of [.36,.921])box(.436*s,G+h,-13.11,.869,.054,.057,sliding);
    for(let j=0;j<4;j++)box((.06+.206*j)*s,G+.622,-13.11,.024,.562,.039,sliding);
    box(.037*s,G+.621,-13.11,.054,.729,.064,paint(0x224953,-3));
    box(.434*s,G+.642,-13.109,.668,.079,.058,paint(0x234955,-3));
    for(const z of [-9.367,-11.487,-12.788]){
      box(1.217*s,G+.019,z,.078,.019,.466,lamp);
    }
    box(s*1.216,G+.008,-10.597,.052,.014,4.61,brass);
    for(let i=0;i<4;i++)box(s*.217,G+.017,-12.37+i*.758,.521,.02,.044,line,-s*.55);
  }
  const slider=paint(0x655443,-4);
  box(0,G-.122,-12.62,1.608,.157,1.25,slider);
  for(let i=0;i<11;i++)box(0,G-.028,-12.06-.114*i,1.548,.044,.105,slider);
  for(const s of [-1,1])box(s*.751,G-.004,-12.626,.044,.058,1.245,paint(0xc08e4c,-4));

  for(const s of [-1,1]){
    const x=2.777*s,z=-8.241;
    post(x,z,G,2.278,.071,navy);
    light(x,G+2.226,z);
    box(x,G+1.748,z,1.432,.419,.126,brass);
    tag(x,G+1.748,z+.07,1.404,.386,0);
    tag(x,G+1.748,z-.07,1.404,.386,3,-1);
  }
  // Self-service field notes and charts, raked towards the waiting line.
  box(-2.718,G+.446,-10.123,.914,.716,1.783,teal);
  box(-2.718,G+.834,-10.123,.991,.074,1.835,wood);
  box(-2.718,G+.772,-10.123,.951,.034,1.799,brass);
  box(-2.718,G+.129,-10.123,.937,.112,1.799,wood);
  box(-2.277,G+.479,-10.123,.051,.481,1.298,wood);
  sheet(1,1,(u,v)=>[-2.243,G+.476+(v-.5)*.403,-10.123-(u-.5)*1.257],
    (u,v)=>[u,.002+v*.163,0,-2]);
  for(let i=0;i<3;i++){
    const z=-9.673-i*.447;
    for(let j=0;j<3;j++){
      const x=-2.537-.165*j,h=G+.891+.074*j;
      box(x-.036,h-.031,z,.219,.149,.374,wood);
      box(x+.084,h+.023,z,.037,.109,.398,brass);
      for(let k=0;k<2;k++){
        sheet(1,1,(u,v)=>[x-.107*v+.018*k,h+.367*v+.006*k,z-.039*k-(u-.5)*.241],
          (u,v)=>[(i+.023+.954*u)/3,.168+v*.247,0,-2]);
      }
    }
  }
  for(const z of [-10.906,-9.341]){
    post(-2.718,z,G,.139,.095,gun);
    box(-2.718,G+.453,z,.956,.696,.056,wood);
    post(-2.731,z,G+.869,.441,.03,brass);
  }
  rail([-2.731,G+1.303,-10.937],[-2.731,G+1.303,-9.309],.038,brass);
  rail([-2.719,G+1.269,-10.929],[-2.719,G+1.269,-9.314],.022,lamp);
  // Curved bronze armrests and slatted teak back on the opposite side.
  for(let i=0;i<4;i++)box(2.58+i*.169,G+.471,-9.797,.148,.084,1.97,wood);
  for(let i=0;i<3;i++)box(3.134+.022*i,G+.645+i*.131,-9.797,.057,.112,1.97,wood);
  for(const z of [-9.071,-10.531]){
    box(2.831,G+.214,z,.562,.428,.103,gun);
    pipe([[2.549,G+.239,z],[2.549,G+.687,z],[2.587,G+.731,z],[3.094,G+.731,z],
      [3.176,G+.79,z],[3.214,G+.989,z]],.027,brass,8,true);
    rail([3.21,G+.975,z],[3.104,G+.249,z],.032,navy);
  }
  const buoy=a=>[3.45,G+.766+.35*Math.sin(a),-11.868+.35*Math.cos(a)];
  pipe(Array.from({length:33},(_,i)=>buoy(i*Math.PI/16)),.079,paint(0xda5931),8);
  for(let i=0;i<4;i++){
    const a=Math.PI*.5*i;
    pipe([buoy(a-.18),buoy(a),buoy(a+.18)],.082,paint(0xffecd1),9);
  }
  pipe([[3.361,G+1.097,-11.87],[3.395,G+1.17,-11.87],[3.533,G+1.17,-11.87],
    [3.533,G+.527,-11.87]],.021,brass,6);
  post(-1.877,-12.877,G,2.239,.06,brass);
  box(-1.877,G+1.876,-12.877,1.841,.498,.137,teal);
  tag(-1.877,G+1.876,-12.804,1.757,.422,1);
  for(let i=0;i<4;i++){
    sheet(1,1,(u,v)=>[-1.617+.139*i+.139*u,G+1.876+(v-.5)*.268,-12.802],
      (u,v)=>[u,v,i,-5]);
  }
  box(-1.877,G+2.136,-12.885,1.893,.036,.196,brass);
  box(-1.877,G+1.622,-12.885,1.893,.034,.196,brass);
  for(const s of [-1,1])box(-1.877+s*.913,G+1.876,-12.874,.027,.514,.146,brass);
  post(-1.877,-12.877,G,.168,.128,teal);
  post(-1.877,-12.877,G+1.337,.179,.088,navy);
  tag(-1.877,G+1.876,-12.953,1.757,.422,3,-1);
  for(const s of [-1,1]){
    const x=s*1.279;
    post(x,-.481,.2,1.712,.061,navy);
    light(x,1.841,-.481);
  }
  for(const x of [1.361,2.762]){
    rail([x,1.861,-.487],[x,1.861,.248],.036,brass);
    post(x,-.487,-.051,1.936,.047,navy);
  }
  box(2.066,2.037,.259,1.58,.448,.138,brass);
  tag(2.066,2.037,.333,1.544,.402,0);
  tag(2.066,2.037,.184,1.544,.402,3,-1);
  const door={value:0},ready={value:0},remaining={value:0},map=signs();
  const material=new T.ShaderMaterial({side:T.DoubleSide,
    uniforms:{door,ready,remaining,letter:{value:map},randMap:{value:randMap}},
    vertexShader:`
      uniform float door;
      attribute vec4 finish;
      varying vec4 coat;
      varying vec3 L,N;
      void main(){
        L=position;N=normal;coat=finish;
        if(finish.w==-3.)L.x+=sign(L.x)*door*.87;
        if(finish.w==-4.)L.z-=1.291*door;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(L,1.);
      }`,
    fragmentShader:noise+`
      uniform sampler2D letter;
      uniform float ready,remaining;
      varying vec4 coat;
      varying vec3 L,N;
      void main(){
        vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
        vec3 col=coat.rgb;
        if(coat.w== -1.)col*=.48+.31*noise(L.xz*3.)+.54*noise(vec2(L.x*3.,L.z*199.+noise(L.xz*2.)*4.));
        float x=abs(L.x);
        float d=-L.z-1.23;
        float dz=d-clamp(floor(d/2.94+.5),0.,2.)*2.94;
        float rim=1./(1.+1.79*((x-1.286)*(x-1.286)+dz*dz));
        float gate=1./(1.+pow(abs(x-.886),2.)+pow(abs(L.z+13.18),2.));
        float counter=1./(1.+2.63*(pow(abs(x-2.72),2.)+pow(abs(L.z+9.73),2.)));
        float post=1./(1.+pow(abs(x-3.53),2.)+pow(abs(L.z+13.18),2.));
        float h=max(0.,n.y);
        col*=vec3(.102,.114,.183)+vec3(.264,.286,.409)*h+
          vec3(.912,.437,.144)*(gate+rim+.713*post+.942*counter)*(.37+.86*h);
        if(L.y< -2.756){
          vec2 foot=max(vec2(abs(x-2.745),abs(L.z+10.094))-vec2(.48,.986),0.);
          col*=1.-.811*exp(-17.*dot(foot,foot));
          col*=1.-.623*exp(-32.*pow(abs(x-3.489),2.));
        }
        if(coat.w>0.)col=coat.rgb*coat.w;
        if(coat.w== -2.)col=texture2D(letter,coat.xy-vec2(0.,coat.z==1.?ready*.125:0.)).rgb*
          (coat.y<.45?.497:1.146);
        if(coat.w== -5.){
          float digit=coat.z<.5?floor(remaining/60.):coat.z<1.5?10.:coat.z<2.5?
            floor(mod(remaining,60.)/10.):mod(remaining,10.);
          col=texture2D(letter,vec2((digit+.024+.952*coat.x)/12.,(5.024+.952*coat.y)/12.)).rgb*1.53;
        }
        gl_FragColor=vec4(col,1.);
      }`});
  const mesh=new T.Mesh(geometry(),material);
  mesh.name='STARLING · Old Port landing';mesh.position.x=berth.entryX;
  mesh.geometry.boundingSphere.radius+=1.8;parent.add(mesh);
  return t=>{
    const q=mooring(t);
    door.value=q.span;ready.value=q.ready?1:0;
    remaining.value=Math.ceil(cycle((q.ready?berth.close:berth.ready)-q.phase));
  };
}
