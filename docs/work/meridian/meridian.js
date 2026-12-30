'use strict';

const url=(k,m=1169,fly=false)=>'../../../play/current.html?seed=331&at='+m+(fly?'&entry=plaza&perch='+k+'#plaza':'&entry='+k+'#'+k);
const old=(cam,t)=>'frames/first-'+cam+'-'+t+'.jpg';
const shot=(cam,t)=>'frames/'+cam+'-'+t+'.jpg';
const minute=t=>({blue:1169,fair:2174})[t]||+t;
const at=(cam,t)=>cam+'　/　'+({'723':'12:03',blue:'19:29','1380':'23:00',fair:'次日 12:14'})[t];
function both(name,k,t,venue,go='飞到窗前',walk='',copy=null,more=null,spot=null,zoom=null){
 return [name,old(k,t),shot(k,t),'改造前','现在',spot,zoom,url(walk||k,minute(t),!walk),at(venue,t),go,copy,more]
}
function visit(name,k,venue,go,dest,copy,more,t='blue'){
 return [name,shot(k,723),shot(k,'blue'),'白天','入夜',null,null,url(dest,minute(t)),at(venue,t),go,copy,more]
}

const chapters=[
{key:'glass',small:'一整面窗',title:'金塔的落地窗',group:'MERIDIAN',spot:'72% 51%',zoom:2.2,split:32,
 copy:'先看电梯右边。原来凸出的几排房间已经收进楼体。顺着一道窗框往上看，住家、书房和上方的窗户都落在同一条线上。',
 more:'拖动分界线，或按 C 在两版间切换。游戏中用 A、D 沿窗横移，按 F 回到金塔前庭。',
 views:[both('白天','brass-house',723,'南立面'),both('初灯','brass-house','blue','南立面'),both('深夜','brass-house',1380,'南立面','去看晚归的灯','',
 '同一处窗前，晚饭后的亮灯逐渐熄灭。30 户有立体家具的住家里，19:29 有 12 户亮灯，到 23:00 只剩 3 户。','其余楼层也有自己的亮灯时间。这里的数字只统计那 30 户。')]},
{key:'inside',small:'窗后的家',title:'灯下的书和画',group:'住户层',spot:'46% 49%',zoom:1.83,
 copy:'深色书架、窄画框、餐桌边的吊灯。靠得近时，能看到书脊和桌角。向侧面飞，窗框会依次掠过它们。',
 more:'临河面有 24 户立体房间，北面另有 6 户。其余窗后用两层图像表现进深。住户的房间只能从外面看。',
 views:[both('近看','wind-home',723,'南面书房'),both('夜读','brass-peel','blue','南面起居室'),both('绕到北面','brass-north','blue','北面住户','去北窗') ]},
{key:'distance',small:'塔身比例',title:'从河边把楼看全',group:'天际线',spot:'46% 46%',zoom:2.45,
 copy:'塔高和原来的退台都保留了。由上往下看，塔冠还有少量暖金色，塔身最亮的部分落在各家的窗里。',
 more:'148 层下方的发光圈从 2.57 米收至约 16 厘米。电梯两侧的亮线分段留空，楼板的阴影在白天更容易看清。',
 views:[both('隔河','from-islet','blue','河心草地上空','飞到河心'),both('晴午','from-islet',723,'河心草地上空','飞到河心'),both('塔身','distant-glass','blue','河道上空','飞近金塔'),both('旧港桥','bridge','blue','铁栏杆边','从桥上出发','origin','回到旧港桥。尖头栏杆在近处，画面右边，行星的弧线掠过云层，金塔高出河对岸的几座楼。','往右走是柳岸，往前经过白榆长桥，就能走到金塔前庭。','38% 41%',3.33)]},
{key:'arcade',small:'临街书廊',title:'街角的阅览窗',group:'金塔裙楼',spot:'56% 43%',zoom:2.28,
 copy:'从 DAYBREAK 的雨棚抬头，窗后有书架、工作桌和临街的长椅。高处的窗格到了街边放宽，给两三个人共用一张桌子留出位置。',
 more:'11 组房间占 33 格窗。沿街可以步行，想看看书架上的东西，选「书架」从空中靠近玻璃。这里暂时只开放窗外视角。',
 views:[both('拐角','street-bay','blue','金塔东南侧','站到街角','street-bay'),both('白天','street-bay',723,'金塔东南侧','站到街角','street-bay'),both('书架','shelf-top','blue','临街书廊'),both('转过街角','bend-shade','blue','靠窗长椅')]},
{key:'garden',small:'空中花园',title:'112 层的橄榄树',group:'公共观景层',spot:'47% 52%',zoom:1.67,
 copy:'两层楼的高度留给树冠，门边种了花。透过落地窗能看到高低错落的吊灯和正对玻璃的电梯。花园完整地藏在原有轮廓之内。',
 more:'进楼去 148 层，在星台梯旁找写着 112 / GARDEN 的绿门。走近按 E 换乘。想直接进花园，选「树下」。',
 views:[both('从外面看','garden-sill','blue','南翼花园窗外','飞到花园外'),visit('换乘梯','green-shuttle','148 层','去换乘梯','garden-change',
 '从门厅乘梯到环景厅，再找门上有两片叶子的绿门。柜台上的楼层表提过这处花园，现在电梯也通了。','走近绿门或它右手的按钮，按 E 到 112 层。回程从同一个入口乘梯。'),visit('树下','garden-tilt','112 层','进入空中花园','garden112',
 '吊灯有高有低，橄榄树的枝叶一直伸到上层玻璃。电梯出来往左右看，两张长椅都朝着窗外。','游戏里从电梯前开始。走到椅子旁按 E 坐下，再按一次起身。镜头可以自由转动。')]},
{key:'seats',thumb:'frames/west-chair-723.jpg',small:'窗边坐坐',title:'坐着也能看见河湾',group:'112 层',spot:'50% 49%',zoom:1.76,
 copy:'西侧长椅正对镜湖，另一张望向旧港。两张椅子都向窗边移了约一米半，坐下来，河流的转弯处刚好露在窗槛上方。',
 more:'进门面朝窗户时，右边是西侧。走到长椅旁按 E 坐下。按 T 可选时间，想看全景就回 148 层。',
 views:[visit('镜湖','west-chair','西侧长椅','去窗边坐坐','garden112',null,null,723),visit('旧港','east-chair','东侧长椅','去窗边坐坐','garden112',null,null,723),visit('出电梯','entry-112','电梯前','从这里进去','garden112')]},
{key:'terraces',small:'阳台上的茶',title:'把阳台留给 Formia',group:'东侧公寓',spot:'60% 46%',zoom:1.81,
 copy:'金塔东侧有一栋约 108 米高的住宅楼。28 处阳台沿着南面和西面退台展开。几户放了折椅，有人把条纹遮篷打开，还有人晾着一块布。',
 more:'阳台里侧是移门和起居室。上层往后退，挑板、木扶手与门窗仍沿用下面几层的比例。私人阳台不开放降落。',
 views:[both('条纹篷','formia-bays','fair','Formia 南面','飞到遮篷旁'),both('夜茶','formia-tea','blue','上层茶座','飞到茶桌旁'),both('退台','formia-reach','blue','从楼群中看','去看整栋楼')]},
{key:'street',small:'回到街上',title:'门口的信箱',group:'FORMIA',spot:'49% 51%',zoom:1.95,
 copy:'顺着浅色的石材窗框看到楼下，门牌旁边有一面信箱墙。隔着一扇玻璃，沙发上的靠垫还没整理。绕到西边，靠窗还有一张小桌和几排书。',
 more:'门厅和共用起居室供街边观看。沿着楼往西南角走，抬头能看见两面的阳台。',
 views:[both('公寓门口','form1','blue','住户入口','到门口看看','formia-front'),both('共享书架','form5','blue','西侧街道','沿窗走走','formia-books'),both('楼角','form9',723,'西南角','去看转角','formia-corner'),both('两座楼','block7','blue','树荫边','走到树下','formia-walk','站到树下，左边的金塔以连贯的高窗向上延伸，右边的 Formia 沿街一层一层挑出小阳台。','这两栋楼都在同一张地图上。按 F 可以起飞，按住空格升高，再按 F 回到树下。')]}
];

const $=id=>document.getElementById(id);
let current=0,view=0,near=false;
const plate=$('plate'),range=$('reveal');
function updateLine(x){
 const v=Math.round(Math.max(0,Math.min(100,x)));
 range.value=v;
 plate.style.setProperty('--line',v+'%');
 plate.dataset.state=v===0?'full':v===100?'old':'compare';
 const pair=chapters[current].views[view];
 $('tag0').style.opacity=v<22?.0:1;$('tag1').style.opacity=v>78?.0:1;
 range.setAttribute('aria-valuetext',pair[3]+'占 '+v+'%，'+pair[4]+'占 '+(100-v)+'%');
 for(const [name,mode] of [['before','old'],['both','compare'],['after','full']])$(name).setAttribute('aria-pressed',plate.dataset.state===mode);
 $('save').href=v===100?pair[1]:pair[2];
 if(pair[3]==='白天'){
    const day=v===100;
    $('enter').href=pair[7].replace(/at=\d+/,'at='+(day?'723':'1169'));
    $('when').textContent=pair[8].split('　/　')[0]+'　/　'+(day?'12:03':'19:29')
 }
}
function magnify(on){
 near=on;
 const c=chapters[current],detail=c.views[view];
 plate.style.setProperty('--spot',detail[5]||c.spot||'50% 50%');
 plate.style.setProperty('--zoom',on?(detail[6]||c.zoom||2):1);
 $('near').setAttribute('aria-pressed',on);
 $('near').textContent=on?'看全景':'细看';
}
function choose(i){
 view=i;
 const c=chapters[current],d=c.views[view];
 for(let j=0;j<2;j++){
    $('im'+j).src=d[j+1];
    $('im'+j).alt=[c.small,d[0],d[j+3]].join(' · ');
    $('tag'+j).textContent=d[j+3];
 }
 $('before').textContent=d[3];$('after').textContent=d[4];
 $('enter').textContent=(d[9]||c.go)+' ↗';$('enter').href=(d[7]);
 $('when').textContent=d[8]||c.at;
 $('notes').textContent=d[10]||c.copy;
 $('detail').textContent=d[11]||c.more;
 [...$('choices').children].forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 magnify(c.near||false);
 updateLine(d[3]==='白天'&&d[7].includes('at=723')?100:(c.split??0));
 const id='#'+c.key+(i?'/'+i:'');
 if(location.hash!==id)try{history.replaceState(null,'',id)}catch(e){location.hash=id}
}
function show(n,i=0){
 current=(n+chapters.length)%chapters.length;
 const c=chapters[current];
 $('no').textContent=(c.group||'滨河散步')+'　'+String(current+1).padStart(2,'0')+' / '+String(chapters.length).padStart(2,'0');
 $('title').textContent=c.title;
 $('choices').replaceChildren();
 if(c.views.length>1)c.views.forEach(([label],j)=>{
    const b=document.createElement('button');b.textContent=label;b.onclick=()=>choose(j);$('choices').append(b)
 });
 [...$('strip').children].forEach((b,j)=>b.setAttribute('aria-current',j===current));
 choose(Number.isInteger(i)&&i>=0&&i<c.views.length?i:0)
}
function init(){
 const [id,n]=location.hash.slice(1).split('/');
 // An album link can refer to either hour of a day/night pair.
 if(id==='photo'&&n){
    const path='frames/'+n;
    for(const [i,c] of chapters.entries()){
       const k=c.views.findIndex(v=>v[1]===path||v[2]===path);
       if(k<0)continue;
       show(i,k);
       updateLine(c.views[k][1]===path?100:0);
       return
    }
 }
 show(Math.max(0,chapters.findIndex(c=>c.key===id)),Number(n))
}
function mount(){
 chapters.forEach((c,i)=>{
    const b=document.createElement('button'),img=new Image(),label=document.createElement('span'),num=document.createElement('em');
    img.alt='';img.loading='lazy';img.src=c.thumb||c.views[0][2];
    num.textContent=String(i+1).padStart(2,'0');label.append(num,document.createTextNode(c.small));b.append(img,label);
    b.onclick=()=>{show(i);if(plate.getBoundingClientRect().top<0)plate.scrollIntoView({block:'start'})};$('strip').append(b)
 });
 $('near').onclick=()=>magnify(!near);
 $('back').onclick=()=>show(current-1);$('fwd').onclick=()=>show(current+1);
 $('before').onclick=()=>updateLine(100);$('after').onclick=()=>updateLine(0);$('both').onclick=()=>updateLine(50);
 range.oninput=()=>updateLine(+range.value);
 window.addEventListener('hashchange',init);
 window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key.toLowerCase()==='c')updateLine(+range.value===100?0:100);
    if(e.key.toLowerCase()==='z')magnify(!near);
    if(e.target===range)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1))}
 });
 init()
}

mount()
