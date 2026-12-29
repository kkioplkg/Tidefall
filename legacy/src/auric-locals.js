import {stops,deck,rail} from './crosstown.js';
import {slab} from './auric-plan.js';
import {pool} from './auric-pool.js';
const {cos,sin,PI}=Math;
const lines={
 Hana:['AMBER · 等车的人','要是两个人同时上车，谁都接不到谁。我叮嘱了我哥三遍，在对面那张长椅上坐着别动。','你从这儿坐过去，帮我看看他在不在。灰头发，手里一定没拿伞。'],
 Otto:['HALO · 来接妹妹','家里只有一把伞。我坐到西站去接她，她又坐过来接我。刚才我们在车窗里打了个照面。','她让我别动。这回我真坐下了。伞啊，伞还搁在家里。'],
 Ines:['金柳池 · 画画的人','我在画那座日蚀仪，路过的那辆绿车每次都停在纸上不同的地方。','后来索性画了六辆。去夜市买纸时，那个人猜我画的是一条毛毛虫。'],
 Pavel:['新月夜市 · 逛文具摊','有人每天来挑一张长条的蓝纸，今天给我看了画。金色的树底下卧着一条绿色的大毛毛虫。','原来是六辆车。现在一从那座桥下过，我就忍不住笑。'],
 Gia:['北街 · 听唱片的人','我在这家店里听完了一面唱片。出门时雨停了，针尖的沙沙声听着倒还像在下。','东站那个人借我录音机。明天想录一段真下雨的声音，接在唱片后面。'],
 Wes:['北庭 · 收集声音','夜里最后一班车关门以后，有两秒钟，连鞋底的水声都听得清。','录音机借给去唱片铺的朋友了。我刚发现，没带着它的时候，我听得更仔细。'],
 Astrid:['北街 · 吃早饭的人','我和楼上的邻居对着窗户吃了三个月的早饭，今天才约在楼下见面。','她先认出的是我的杯子。那只红杯子，比我还上镜。'],
 Noel:['东廊 · 散步的人','对面窗户每到这个点就冒出一只红杯子。我就知道，我的面包该翻面了。','刚和她吃过早饭。明天还隔着窗户打招呼，省得我烤焦。']
};
export function locals(api){
 const add=(name,style,x,z,yaw,chair=0,path=null,y=slab+.026)=>{
    const story=lines[name],p={name,style,x,z,yaw,chair,path,y,street:true};
    if(story)p.story={role:story[0],line:story[1],reply:story[2]};
    api.people.push(p);
    return p
 };
 // The platform benches face the carriage. Their occupants are part of
 // the public cast, distinct from those in the moving saloon.
 for(const [i,x] of stops.entries()){
    add(i?'Otto':'Hana',i?3:6,x+(i?-4.432:4.43),-510.341,PI,.464,null,deck+.011);
    add('Line 11 · early '+i,i?4:2,x+(i?3.827:-3.718),-510.341,PI,.46,null,deck+.014);
    add('Line 11 · map '+i,i?5:0,x+(i?7.285:-7.29),-514.77,i?-2.36:2.64,0,null,deck+.024)
 }
 function garden(name,style,x,z,r,a){
    add(name,style,x+r*cos(a),z+r*sin(a),PI*.5-a,.481)
 }
 const [X,Z,r]=pool;
 // The artist looks north-east, along the actual cantilevered guideway.
 garden('Ines',4,X,Z,r-.16,-.692);
 garden('Here for the fountain',2,X,Z,r-.16,2.27);
 garden('Here for the lamps',7,X,Z,r-.16,2.438);
 garden('Second circuit',3,X,Z,r-.16,4.703);
 for(const [i,p]of api.beds.entries()){
    const [x,z,R]=p;
    const args=[['Quiet hour',6,-.41],['Vista',0,1.091],['Wes',7,-1.963],['Noel',5,.271]][i];
    garden(args[0],args[1],x,z,R-.197,args[2])
 }
 // Little groups with positions tied to real standing tables, counters
 // and the sheltered side of the pillars.
 add('Pavel',3,-181.16,-462.125,1.477);
 add('Crescent · morning',1,-181.181,-472.65,1.448);
 add('Crescent · low tea',5,-185.023,-474.372,.438);
 add('Crescent · terrace',0,-183.571,-472.611,-2.73);
 add('Crescent · water',6,-183.608,-459.865,2.608);
 add('Crescent · blue paper',2,-182.625,-462.163,-.612);
 add('Crescent · choosing',0,-173.383,-471.889,-1.647);
 add('Tea with milk',3,-171.131,-458.807,2.609);
 add('Gia',4,-169.984,-488.079,2.312);
 add('Astrid',2,-143.667,-473.641,-1.886);
 add('A refund',6,-136.727,-470.801,1.335);
 add('Fabrics · first look',3,-138.69,-480.526,1.73);
 add('Fabrics · new lease',4,-138.91,-481.457,1.292);
 // Fixed addresses keep the crowd out of the central approach, the rear
 // of the glass lifts, and the two boarding lanes.
 for(const [i,nodes] of [
    [[-142.12,-458.016],[-141.41,-470.007],[-141.659,-484.511],[-142.853,-487.036]],
    [[-142.373,-492.129],[-148.894,-494.24],[-145.57,-486.88],[-142.907,-481.566]],
    [[-160.26,-491.21],[-170.832,-491.464],[-178.101,-486.36],[-177.374,-483.017],[-173.947,-488.371],[-166.243,-489.165]],
    [[-171.31,-479.249],[-171.481,-471.083],[-170.509,-465.031],[-170.789,-471.643]],
    [[-186.391,-481.797],[-186.62,-467.618],[-186.243,-455.297],[-187.57,-461.306],[-187.611,-476.139]],
    [[-184.726,-469.457],[-181.832,-467.521],[-174.836,-467.324],[-172.184,-467.111],[-183.011,-467.06]],
    [[-157.828,-500.667],[-157.516,-508.192],[-150.13,-510.612],[-147.717,-505.543]],
    [[-133.991,-501.374],[-137.64,-504.511],[-129.37,-507.873],[-123.898,-505.613]],
    [[-106.968,-495.471],[-106.698,-476.071],[-106.384,-473.112],[-106.759,-463.62],[-105.472,-469.128],[-106.214,-474.188],[-107.766,-478.644],[-107.785,-491.689]],
    [[-131.991,-456.892],[-128.859,-458.242],[-121.533,-461.176],[-134.334,-460.181]],
    [[-165.67,-459.571],[-164.285,-455.583],[-172.424,-453.037],[-171.107,-455.421]],
    [[-114.457,-493.726],[-119.852,-493.438],[-132.01,-494.783],[-122.44,-492.741]],
    [[-151.235,-490.131],[-160.763,-494.241],[-154.288,-493.649],[-145.376,-490.887]],
    [[-144.582,-511.277],[-139.121,-513.18],[-135.275,-513.642],[-143.636,-508.265]]
 ].entries()){
    add('North · '+i,(3*i+1)%8,...nodes[0],0,0,nodes.slice(1))
 }
}
