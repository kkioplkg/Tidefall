'use strict';
const landing=(key,minute)=>'../../../play/current.html?seed=331&at='+minute+'&entry='+key+'#'+key;
const pair=(what,shot,ext='png')=>[what,'frames/then-'+shot+'.'+ext,'frames/now-'+shot+'.'+ext,'之前','现在'];
const chapters=[
 {key:'lane',small:'转角花窗',title:'有人把窗推开了',at:'学校巷　/　18:36',where:'bank-return',minute:1116,go:'去巷口',zoom:2.1,spot:'46% 49%',
  copy:'从河边的露台回头，在 PAOLA 楼上找那把椅子。面河的窗和小巷这扇花窗通向同一个房间。再晚一点，屋里只会亮起同一盏灯。',
  more:'墙角原来有一层薄薄的内墙穿透石材。这里重新收了边，窗后留出实际进深，屋里还摆着花盆。',views:[pair('晚霞','bank-return-gold'),pair('20:52','bank-return-1252'),pair('河边小径','pier-fair')]},
 {key:'willow',small:'认出自家',title:'桥上的一盏灯',at:'旧港桥　/　19:29',where:'home-lantern',minute:1169,go:'从桥上看',zoom:3.25,spot:'50% 48%',
  copy:'看印坊招牌上方、靠 WILLOW 27 拱门的二层窗子。左边是屋内全暗的时刻，右边只开了书桌灯。那盏折纸灯现在靠近窗沿，平常视角下只是一点暖色。',
  more:'三种灯态取自同一局。模拟步行输入上下楼，再调用游戏里的交互。三次往返共 845.6 米。旧港桥起步，途中没有飞行和传送。这里的入城链接会开新一局，清单里的灯态不会自动写入。',
  views:[['只开书桌灯','frames/lamp-dark.jpg','frames/lamp-desk-only.jpg','全关','书桌灯'],['屋里全亮','frames/lamp-dark.jpg','frames/lamp-all.jpg','全关','全开'],pair('新旧灯罩','home','jpg'),pair('日常视角','usual','jpg'),pair('回到室内','desk','jpg')]},
 {key:'glass',small:'金塔晴午',title:'白天看得见玻璃',at:'旧港桥与镜湖　/　12:14',where:'origin',minute:2174,go:'从旧港桥出发',zoom:3.45,spot:'31% 33%',near:true,
  copy:'从桥上先看塔身中段。原先两片暗格把竖向线条截断了。这次取景时，远处玻璃接住了天光，近处还保留着阳台、窗帘和家具。后来的金塔把住户的阳台收进了楼体。',
  more:'晴天远景的变化随视距逐渐出现。傍晚保留住户自己的灯。选择镜湖可以从木栈道再看一次。',views:[pair('桥上','bridge-fair'),pair('镜湖栈桥','lake-pier-fair')]},
 {key:'porch',small:'窗里窗外',title:'沿着灯光进门',at:'柳岸 27 号　/　19:29',where:'home27-switch',minute:1169,go:'走到开关前',zoom:1.8,spot:'52% 49%',
  copy:'把纸灯移到防雨的玻璃窗格里，给折面加上细铜肋和墨绿木框。窗外的灯和屋里那盏墨绿色台灯共用一个开关。按 E 可以依次试三种状态。',
  more:'单独的开关可以覆盖总灯，第三次按 E 重新跟随总灯。按数字 1 回到旧港桥，再把视角转向右岸。',views:[pair('书桌','desk','jpg'),pair('从桥上看','home','jpg')]}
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
 $('enter').textContent=(d[9]||c.go)+' ↗';$('enter').href=(d[7]||c.href||landing(c.where,c.minute));
 $('when').textContent=d[8]||c.at;
 $('notes').textContent=d[10]||c.copy;
 $('detail').textContent=d[11]||c.more;
 [...$('choices').children].forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 magnify(c.near||false);
 updateLine(c.split??0);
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
chapters[0].split=39;
chapters[0].views[1][7]=landing('bank-return',1252);
chapters[0].views[1][8]='学校巷　/　20:52';
chapters[0].views[2][7]=landing('pier',2174);
chapters[0].views[2][8]='河边小径　/　12:14';
chapters[0].views[2][9]='到河边附近';
chapters[0].views[2][10]='从咖啡桌旁看回去。柳树后面的浅色石墙，从首层一直收到屋檐，拐过街角才看见那扇小窗。';
chapters[1].views[1][10]='从同一位置看 27 号。全屋开灯时，除了书桌，还能看到客厅和露台的光。用下方的对照键切换。';
for(const d of chapters[1].views.slice(2))d[10]='只开书桌灯。对照旧灯被窗间石墙和帘子遮住的情形，看看新的灯罩从这里能否认出来。';
chapters[1].views[3][5]='50% 50%';
chapters[1].views[4][7]=landing('home27-desk',1169);
chapters[1].views[4][9]='到书桌前';
chapters[1].views[4][8]='柳岸 27 号　/　19:29';
chapters[2].views[1][5]='49% 38%';
chapters[2].views[1][7]=landing('park',2174);
chapters[2].views[1][9]='从栈桥看';
chapters[3].views[1][7]=landing('home-lantern',1169);
chapters[3].views[1][9]='回桥上看';
mount();
