// Physical room-specific displays, local x right, local z toward the street.
// Each model adds far silhouettes first and secondary details after startFine.
const dark='#151620',black='#0b0d14',silver='#a6a2ac',steel='#575764';
const orange='#ff633b',cyan='#73e6fa',paper='#ffe7bd',brass='#c4935a';
const metal=-1,wood=-2,enamel=-4;

export function fitOut(k,id,hero) {
  const {hue,box,panel,card,lathe,cylinder,beam,startFine}=k;
  if(id===4||id===13||id===12)return soundStudio(k,id,hero);
  if(id===7)return opticalStudio(k);
  if(id===8||id===16)return motorworks(k,id,hero);
  if(id===10||id===14)return armatures(k,id,hero);
  if(id===0||id===27||id===31)return fashion(k,id,hero);
  if(id===1||id===15||id===24||id===17)return moduleShop(k,id,hero);
  // A shifting moiré of concentric lights in the object-design gallery.
  for(const s of [-1,1]){
    panel(s*2.83,.45,-.9,2.24,.84,1.45,dark,metal,.147);
    box(s*2.83,.882,-1.56,2.23,.045,1.54,hue,.81);
    card(s*2.83,.512,-.878,.62,.301,'plate'+id,.96);
    for(let j=0;j<4;j++){
      const r=.795-j*.159;
      const y=1.826+.116*Math.sin(j);
      lathe(s*2.83,y,-1.291-j*.16,[[-.021,r-.04],[-.021,r],[.025,r],[.025,r-.042],[.025,r-.042]],j%2===0?hue:paper,1.23,22,'z');
    }
  }
  for(let j=-4;j<=4;j++){
    const u=j*.889;
    box(u,1.562,-3.179,.71,3.07,.43,'#242635',metal);
    box(u-.267,1.48,-2.945,.055,2.28,.029,hue,j%2===0?.81:.14);
  }
  card(0,1.77,-2.85,1.94,1.94,'v'+id,1.19);
  for(let j=0;j<5;j++)cylinder(0,.12+j*.08,-1.41,.947-j*.069,.068,j%2?steel:dark,metal,'y',14);
  startFine();
  for(let j=0;j<7;j++){
    const r=.427+.13*Math.cos(j*.68);
    lathe(0,.735+j*.113,-1.47,[[0,r-.06],[0,r],[.049,r],[.049,r-.06]],j%3===0?cyan:hue,.87,14);
  }
}

function soundStudio(k,id,hero){
  const {box,beam,panel,card,cylinder,lathe,hue,startFine}=k;
  const redwood='#9a5938',glow='#ffbb82';
  // Listening counter at the back, two decks and a pair of monitor stacks.
  panel(0,.525,-2.54,4.178,1.049,.835,redwood,wood,.09);
  box(0,1.091,-2.947,4.248,.086,.919,brass,metal);
  box(0,.955,-2.496,4.119,.025,.023,hue,1.54);
  card(0,.633,-2.488,2.369,.462,'name'+id,1.23);
  for(let j=-17;j<=17;j++)box(j*.111,.261,-2.527,.041,.301,.037,dark,wood);
  card(0,2.398,-3.193,1.172,1.172,'v'+id,1.41);
  for(const s of [-1,1]){
    panel(s*1.672,2.133,-3.285,.94,1.822,.125,brass,metal,.039);
    card(s*1.672,2.133,-3.253,.88,1.764,'p'+(s<0?2:12),.78);
    const x=s*2.793;
    box(x,1.394,-2.92,1.141,2.754,.975,redwood,wood);
    panel(x,1.395,-2.362,1.048,2.653,.089,black,enamel,.093);
    for(const [y,r] of [[.703,.44],[1.68,.36],[2.354,.189]]){
      lathe(x,y,-2.362,[[.0,r],[.058,r],[.084,.914*r],[.084,.738*r],[.045,.363*r],[.098,.2*r],[.117,0]],steel,metal,hero?18:10,'z');
      if(hero){
        lathe(x,y,-2.28,[[.002,.931*r],[.009,.929*r],[.009,.892*r]],glow,.87,20,'z');
        cylinder(x,y,-2.242,.149*r,.019,dark,metal,'z',11);
        for(let j=0;j<6;j++){
          const a=j*Math.PI/3;
          cylinder(x+Math.cos(a)*r*.965,y+Math.sin(a)*r*.965,-2.271,.012,.018,black,metal,'z',5);
        }
      }
    }
    // Independent free-standing bins with angled record sleeves.
    panel(3.19*s,.42,.152,1.82,.785,1.761,redwood,wood,.079);
    box(3.19*s,.834,-.67,1.941,.052,1.8,silver,metal);
    card(3.19*s,.48,.172,1.004,.292,s===1?'label1':'label10',1.022);
    for(let j=0;j<3;j++) {
      const u=3.19*s+(j-1)*.534;
      box(u,1.044,-.46,.461,.371,1.193,dark);
      card(u,1.173,.161,.461,.494,'p'+(s<0?10+j:6+j),1.16);
      box(u,1.043,.183,.493,.093,.069,redwood,wood);
    }
    for(let k=0;k<3;k++){
      const j=k*.993-2.123;
      box(s*4.385,1.94,j,.073,1.492,.827,dark);
      card(s*4.323,1.94,j,.802,1.408,'p'+(s>0?6+k:10+k),.97,-s*Math.PI/2);
    }
    box(3.604*s,2.937,-1.133,.066,.051,3.658,hue,1.85);
  }
  startFine();
  if(!hero)return;
  for(const s of [-1,1]){
    const deck=1.13*s;
    box(deck,1.193,-2.968,1.12,.105,.749,black,metal);
    cylinder(deck,1.26,-2.982,.321,.052,silver,metal,'y',24);
    cylinder(deck,1.293,-2.982,.297,.02,'#9196b2',12,'y',32);
    cylinder(deck,1.306,-2.982,.105,.016,s<0?orange:cyan,.76,'y',16);
    cylinder(deck,1.325,-2.982,.015,.04,brass,metal);
    cylinder(deck+.408,1.298,-3.182,.066,.095,steel,metal);
    cylinder(deck+.408,1.355,-3.182,.045,.024,black,metal);
    beam(deck+.414,1.347,-3.184,deck+.233,1.349,-2.907,.012,silver,metal);
    beam(deck+.233,1.349,-2.907,deck+.144,1.346,-2.888,.012,silver,metal);
    box(deck+.12,1.329,-2.868,.048,.042,.044,orange,.81);
    cylinder(deck-.449,1.274,-2.687,.048,.037,steel,metal);
    cylinder(deck-.449,1.296,-2.687,.024,.008,orange,.97);
    box(deck+.445,1.259,-2.791,.024,.031,.264,steel,metal);
    box(deck+.445,1.275,-2.831,.089,.025,.041,black);
    for(let j=0;j<12;j++)box(deck+.487,1.259,-2.678-.019*j,j%3===0?.029:.017,.011,.006,paper,.71);
    for(let j=0;j<26;j++){
      const a=j*Math.PI/13;
      box(deck+.32*Math.sin(a),1.268,-2.982+.32*Math.cos(a),.016,.009,.016,black);
    }
    for(let j=0;j<6;j++)box(deck-.465,1.262,-3.188+j*.079,.046,.014,.047,j%3?cyan:hue,j%2?.89:.13);
    for(let j=0;j<3;j++){
      const u=3.19*s+(j-1)*.534;
      for(let r=0;r<15;r++) {
        const d=.128-r*.091;
        const p=(r+3*j+(s<0?7:0))%16;
        const h=.461+.115*Math.cos(.73*r);
        box(u,1.157,d-.04,.478,h,.024,r%3?dark:redwood,wood,.06);
        card(u,1.155,d-.009,.456,h,'p'+p,.82);
      }
    }
    for(let j=0;j<4;j++){
      const u=s*(2.464+j*.193);
      box(u,.088,-2.89,.071,.133,.938,dark);
    }
  }
  panel(0,1.223,-2.586,.925,.183,.739,'#484852',metal,.045);
  panel(0,1.589,-3.359,.913,.381,.104,black,enamel,.033);
  box(0,1.595,-3.341,.855,.339,.026,'#141729',metal);
  for(let i=0;i<9;i++){
    const u=(i-4)*.084;
    box(u,1.326,-2.817,.014,.023,.274,black);
    box(u,1.344,-2.806+.094*Math.sin(i),.059,.033,.054,paper,.91);
    for(let j=0;j<4;j++)box(u,1.326,-3.04-.05*j,.044,.012,.03,j>2?hue:cyan,j+i%2===1?.19:.87);
    for(let j=0;j<7;j++)box(u,1.464+j*.042,-3.315,.057,.031,.028,j===6?orange:j===5?paper:cyan,11);
    for(let j=0;j<2;j++)cylinder(u,1.346,-2.982-.054*j,.018,.037,black,metal,'y',7);
    for(let j=0;j<4;j++)box(u+.026,1.328,-2.718-.062*j,.009,.012,.013,steel,metal);
  }
}

function opticalStudio(k) {
  const {box,beam,panel,card,cylinder,lathe,hue,startFine}=k;
  // Backlit iris sculpture and calibration hoops.
  cylinder(0,1.986,-3.366,.998,.127,dark,metal,'z',36);
  for(let j=0;j<4;j++){
    const r=.969-.089*j;
    lathe(0,1.986,-3.258+.026*j,[[0,r],[.033,r],[.033,r-.022]],j%2?hue:cyan,j%2?.73:1.67,40,'z');
  }
  card(0,1.985,-3.053,1.27,1.27,'v7',1.45);
  panel(0,.474,-2.548,4.045,.921,.657,'#4d596d',metal,.141);
  box(0,.96,-2.862,4.109,.071,.704,black,enamel);
  card(0,.47,-2.511,1.89,.44,'h7',.89);
  for(const s of [-1,1]){
    const u=3.307*s;
    box(u,1.443,-3.214,1.651,2.823,.46,black);
    for(let j=0;j<4;j++){
      const y=.442+.607*j;
      box(u,y,-3.017,1.662,.038,.413,silver,metal);
      box(u,y-.041,-2.836,1.61,.026,.039,hue,1.4);
      for(let k=0;k<4;k++){
        const ux=u+.35*(k-1.5);
        cylinder(ux,y+.161,-2.985,.113,.274,k%2?steel:dark,metal);
        cylinder(ux,y+.217,-2.985,.117,.019,k%2?hue:brass,.73);
      }
    }
    panel(s*1.644,2.113,-3.326,.838,1.688,.113,steel,metal,.04);
    card(s*1.644,2.113,-3.281,.779,1.612,'p'+(s>0?13:3),.76);
    // Tripods and articulated optical bench.
    for(let j=0;j<3;j++){
      const a=j*Math.PI*2/3;
      const aX=u+Math.sin(a)*.629,aZ=-.884+Math.cos(a)*.655;
      beam(aX,.08,aZ,u,1.318,-.86,.041,steel,metal);
      beam(aX*.5+u*.5,.697,(aZ-.86)*.5,u,1.384,-.86,.053,silver,metal);
      beam(aX*.65+u*.35,.501,.65*aZ-.301,u,.701,-.86,.018,black,metal);
    }
    cylinder(u,1.369,-.86,.105,.371,black,metal);
    panel(u,1.694,-.564,.838,.477,.52,'#73778c',metal,.064);
    box(u-.053,1.954,-.865,.353,.117,.238,black);
    lens(k,u,1.69,-.564,.24);
    for(let j=0;j<3;j++)card(s*4.394,1.83,.06-j*.981,.796,1.54,'p'+(s>0?9+j:j+5),.66,-s*Math.PI/2);
    box(s*2.467,1.729,-1.829,.026,2.65,.024,hue,.93);
    box(s*2.525,1.729,-1.829,.015,2.65,.024,steel,metal);
  }
  startFine();
  for(let j=0;j<5;j++){
    const x=(j-2)*.674;
    const scale=[.82,1.11,1.19,1.05,.75][j];
    const y=1.157+.125*scale, tint=[silver,'#282b33','#71818b',black,'#af6941'][j];
    panel(x,1.068,-2.662,.535,.165,.425,steel,enamel,.024);
    box(x,1.148,-2.855,.48,.024,.355,black);
    card(x,1.071,-2.646,.167,.064,'label'+(j%2===0?9:2),.65);
    panel(x,y,-2.755,.442*scale,.25*scale,.239,tint,metal,.032);
    panel(x+.142*scale,y,-2.71,.087*scale,.219*scale,.152,black,enamel,.024);
    box(x,y+.088*scale,-2.738,.372*scale,.041,.032,steel,metal);
    lens(k,x-.019,y,-2.746,.111*scale);
    panel(x-.02,y+.146*scale,-2.816,.133*scale,.063,.164,black,metal,.015);
    box(x-.02,y+.153*scale,-2.801,.073,.024,.031,'#336381',metal);
    cylinder(x+.14*scale,y+.136*scale,-2.824,.034,.031,dark,metal);
    cylinder(x+.14*scale,y+.161*scale,-2.824,.021,.018,orange,.81);
    cylinder(x-.155*scale,y+.141*scale,-2.831,.029,.036,steel,metal);
    box(x-.163*scale,y+.071*scale,-2.722,.038,.024,.033,paper,.71);
    for(let i=0;i<5;i++)box(x+.142*scale,y-(i-2)*.033,-2.702,.077,.009,.008,steel,enamel);
  }
  for(let j=0;j<24;j++){
    const a=j*Math.PI/12,b=.79,c=j%4?.842:.886;
    beam(b*Math.sin(a),1.986+b*Math.cos(a),-3.125,c*Math.sin(a),1.986+c*Math.cos(a),-3.125,.009,paper,13);
  }
}
function lens({lathe,cylinder,beam},x,y,z,r){
  lathe(x,y,z,[[0,r*.8],[.47*r,r*.8],[.58*r,r],[1.19*r,r],[1.22*r,.8*r],[.96*r,.64*r],[1.01*r,0]],dark,-1,18,'z');
  lathe(x,y,z,[[.614*r,1.017*r],[.72*r,1.017*r]],cyan,.83,18,'z');
  cylinder(x,y,z+1.05*r,.62*r,.048*r,'#1a4659',-1,'z',15);
  cylinder(x,y,z+1.08*r,.45*r,.026*r,'#060b19',-1,'z',15);
  lathe(x,y,z,[[1.093*r,.36*r],[1.101*r,.323*r]],'#66d5ec',.47,18,'z');
  for(let j=0;j<4;j++)lathe(x,y,z,[[1.203*r,(.81+j*.062)*r],[1.221*r,(.82+j*.062)*r]],j%2===0?silver:steel,metal,17,'z');
  cylinder(x-.21*r,y+.224*r,z+1.08*r,.102*r,.047*r,'#a6faff',.89,'z',8);
}


// The Vanta lift receives a full-size model from the traffic renderer.
// A separate hubless bike is built for the other service shop.
function motorworks(k,id,hero) {
  const {box,panel,card,lathe,cylinder,beam,hue,startFine}=k;
  for(const s of [-1,1]){
    panel(s*3.131,.521,-1.558,1.453,1.01,1.21,dark,metal,.055);
    for(let j=0;j<5;j++)box(s*3.131,.133+j*.192,-1.526,1.257,.143,.077,'#773529',metal);
    for(let j=0;j<5;j++)box(s*3.131,.155+j*.192,-1.458,.62,.028,.074,steel,metal);
    box(s*3.131,1.657,-2.759,1.495,1.217,.107,steel,enamel);
    card(s*3.131,1.713,-2.685,1.244,.694,s>0?'label6':'label15',.83);
    beam(s*3.903,.055,-1.37,s*3.321,2.87,-1.37,.073,steel,metal);
    beam(s*3.829,.165,-1.407,s*3.259,2.835,-1.407,.023,hue,1.07);
  }
  for(let j=0;j<3;j++)box(0,2.85,-.831-j*.762,4.356,.063,.114,paper,1.64);
  card(.061,1.97,-3.316,3.477,.666,'name'+id,1.48);
  panel(0,.177,.224,4.493,.282,2.294,steel,metal,.074);
  box(0,.088,.231,4.025,.042,.037,hue,1.48);
  if(hero){
    for(const s of [-1,1]){
      beam(2.564*s,.19,-1.87,2.564*s,2.258,-1.87,.113,steel,metal);
      beam(2.562*s,1.881,-1.88,1.721*s,1.447,-1.41,.093,'#a04630',enamel);
      beam(2.522*s,1.726,-1.834,1.757*s,1.318,-1.485,.041,silver,metal);
      cylinder(1.744*s,1.372,-1.444,.179,.288,dark,metal,'z',12);
      cylinder(1.744*s,1.372,-1.288,.107,.047,hue,1.25,'z',12);
      for(let k=0;k<5;k++){
        box(s*1.97,.334,-.192-k*.352,.354,.025,.118,dark);
        box(s*(2.086-.069*k),.246,.234,.043,.031,.035,hue,.91);
      }
    }
    startFine();
    for(let j=-10;j<=10;j++){
      box(j*.167,.207,.237,.118,.043,.045,black,enamel);
      box(j*.167,.204,.267,.085,.012,.014,j%2===0?orange:paper,j%4===0?.96:.12);
    }
    return;
  }
  for(const s of [-1,1]){
    const u=s*1.166;
    lathe(u,.792,-.733,[[-.19,.361],[-.18,.444],[-.09,.506],[.091,.506],[.18,.444],[.19,.361]],'#11131a',0,24,'z');
    lathe(u,.792,-.733,[[-.171,.422],[.172,.422],[.18,.333],[.176,.306],[-.18,.306]],silver,metal,24,'z');
    lathe(u,.792,-.733,[[.189,.388],[.19,.355]],hue,1.73,24,'z');
    for(const zz of [-.561,-.921]){
      beam(u,.798,zz,s*.558,1.401,zz,.066,silver,metal);
      beam(u,.809,zz,s*.321,.837,zz,.083,dark,metal);
      beam(s*.471,.747,zz,s*.649,1.441,zz,.069,steel,metal);
    }
  }
  panel(0,.987,-.49,1.123,.591,.515,black,enamel,.132);
  panel(-.173,1.293,-.453,1.58,.417,.594,'#90392d',enamel,.165);
  panel(-.813,1.456,-.562,1.053,.153,.371,black,.0,.066);
  panel(.639,1.497,-.52,.781,.265,.476,'#b84b2a',metal,.121);
  beam(-1.463,1.396,-.721,-.684,1.308,-.721,.082,'#9b422f',metal);
  beam(-1.51,1.464,-.613,-.869,1.384,-.613,.037,orange,1.61);
  beam(.531,1.41,-.692,.389,1.771,-.69,.049,silver,metal);
  beam(.389,1.773,-.361,.389,1.773,-1.076,.037,black,metal);
  box(.944,1.542,-.747,.081,.053,.424,paper,2.54);
  box(.073,1.263,-.14,.823,.041,.036,hue,1.86);
  startFine();
  for(let j=0;j<9;j++)box(-.431+.092*j,.974,-.192,.042,.229,.117,silver,metal);
  for(const s of [-1,1]){
    for(let j=0;j<6;j++)box(s*1.871,.367,-.176-j*.284,.331,.05,.115,black,metal);
    for(let j=0;j<9;j++)box(s*1.166+.35*Math.sin(j*.711),.792+.35*Math.cos(j*.711),-.499,.027,.027,.023,dark);
  }
  for(let j=0;j<6;j++)box(.612+j*.067,1.498,-.263,.032,.11,.029,hue,j===0?1.28:.14);
}

function armatures(k,id,hero) {
  const {box,beam,lathe,cylinder,panel,card,hue,startFine}=k;
  card(0,2.12,-3.334,4.04,.86,'name'+id,1.03);
  for(const s of [-1,1]){
    const u=2.688*s;
    cylinder(u,.319,-1.257,.557,.577,dark,metal);
    cylinder(u,.638,-1.257,.471,.112,silver,metal);
    cylinder(u,.713,-1.257,.476,.037,hue,1.3);
    beam(u,.755,-1.257,3.212*s,1.98,-1.257,.22,'#ba5533',enamel);
    beam(u-s*.154,.745,-1.092,3.211*s,2.067,-1.092,.061,steel,metal);
    beam(3.211*s,1.987,-1.256,1.29*s,2.331,-1.256,.137,'#b25f35',metal);
    beam(2.99*s,1.904,-1.129,1.33*s,2.224,-1.129,.051,silver,metal);
    beam(1.29*s,2.328,-1.244,.811*s,1.683,-1.244,.104,black,metal);
    for(const [x,y,r] of [[u,.755,.25],[3.211*s,1.987,.268],[1.29*s,2.331,.215],[.81*s,1.688,.113]]){
      cylinder(x,y,-1.252,r,.504,steel,metal,'z',12);
      cylinder(x,y,-.977,r*.68,.055,black,metal,'z',12);
      cylinder(x,y,-.942,r*.38,.028,hue,1.09,'z',12);
    }
    beam(.74*s,1.649,-1.244,.521*s,1.48,-1.244,.041,silver,metal);
    beam(.521*s,1.48,-1.244,.319*s,1.482,-1.244,.024,hue,1.04);
    box(s*3.92,1.38,-1.963,.132,2.689,.127,hue,.8);
  }
  panel(0,.391,-.194,2.567,.737,1.839,dark,metal,.142);
  card(0,.453,-.161,.85,.348,'label6',.78);
  lathe(0,1.115,-1.22,[[-.34,.253],[-.219,.435],[.187,.43],[.292,.229]],silver,metal,12);
  cylinder(0,1.446,-1.22,.289,.047,cyan,1.48);
  startFine();
  for(let j=-6;j<=6;j++){
    box(j*.133,.63,-.156,.077,.03,.016,hue,j%2?.95:.11);
    if(hero)box(j*.324,.345,-3.061,.217,.588,.521,steel,metal);
  }
}

function fashion(k,id,hero){
  const {box,panel,lathe,cylinder,beam,card,hue,startFine}=k;
  for(const s of [-1,1]){
    const x=2.72*s;
    box(x,.132,-.759,2.101,.204,1.611,dark,enamel);
    box(x,.179,.074,1.921,.04,.046,hue,1.49);
    // Abstract chrome display forms with asymmetric layered jacket shells.
    cylinder(x,.329,-.745,.362,.135,steel,metal);
    cylinder(x,.936,-.745,.047,1.226,silver,metal);
    lathe(x,1.682,-.731,[[-.582,.341],[-.371,.274],[-.166,.202],[.12,.281],[.176,.289],[.244,.109],[.367,.087]],s>0?'#7d607e':'#435370',enamel,13);
    lathe(x,1.702,-.731,[[.218,.148],[.251,.149]],hue,.94,11);
    for(const a of [-1,1]){
      beam(x+.234*a,1.813,-.73,x+.425*a,1.278,-.796,.093,steel,metal);
      beam(x+.211*a,1.885,-.548,x+.052*a,1.554,-.469,.021,hue,1.38);
    }
    cylinder(x,2.032,-.731,.085,.14,silver,metal);
    box(x,2.719,-.76,1.853,.062,.094,hue,1.03);
  }
  beam(-3.736,2.692,-2.63,3.736,2.692,-2.63,.033,silver,metal);
  for(const s of [-1,1])for(let n=0;n<5;n++){
    const x=s*(1.743+n*.422);
    beam(x,2.696,-2.63,x,2.447,-2.63,.012,steel,metal);
    box(x,1.766,-2.573,.176,1.404,.614,[dark,'#533353','#637791'][n%3],wood,.0,.069*n);
    box(x,1.782,-2.244,.153,.337,.024,hue,.74);
  }
  card(0,1.68,-3.354,1.191,2.229,'p'+(id===0?5:4),.91);
  startFine();
}

function moduleShop(k,id,hero){
  const {box,panel,card,hue,startFine}=k;
  panel(0,.485,-2.063,6.984,.956,.791,dark,metal,.131);
  box(0,.871,-2.052,6.852,.055,.031,hue,1.14);
  for(let j=-2;j<=2;j++){
    panel(j*1.396,1.996,-3.219,1.329,1.94,.216,steel,enamel,.035);
    card(j*1.396,2.088,-3.164,1.199,1.716,'p'+(j+8),1.09);
  }
  for(const s of [-1,1]){
    const u=s*2.953;
    panel(u,1.204,-.367,1.997,2.342,.87,black,enamel,.081);
    for(let j=0;j<5;j++){
      const y=.386+j*.411;
      box(u,y,-.321,1.883,.336,.149,steel,metal);
      box(u,y,-.24,1.745,.227,.078,dark,enamel);
        for(let k=0;k<5;k++)box(u-.73+k*.104,y,-.188,.039,.08,.04,j%2?hue:cyan,14);
      box(u+.32,y,-.181,.77,.062,.047,hue,j%3?.26:1.23);
    }
    card(u,2.57,-.317,1.429,.281,'h'+id,1.5);
  }
  startFine();
  if(hero)for(let j=-4;j<=4;j++){
    const u=.665*j;
    panel(u,1.226,-2.154,.563,.426,.341,steel,metal,.038);
    card(u,1.231,-2.137,.498,.235,'label'+(j+10),1.096);
  }
}

