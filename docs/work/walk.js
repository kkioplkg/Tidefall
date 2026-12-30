'use strict';
const route = [
 ['river','03/bridge-blue','origin','The old bridge','桥上，刚刚亮灯','风从河口上来。隔着铁栏杆，先看见塔顶那一圈暖光，再看见有人还坐在办公室里。沿右手的桥面走到尽头，拐角就是家。','拖动环顾，WASD 行走。途中的椅子可以坐。'],
 ['quay','04/home-gable-gold','willow-quay','Willow Quay','沿河走到柳岸','这里的老房子比沿河的树高不了多少。公寓西翼有一家借阅处，廊子在街角转了个弯。二楼还有人没收走窗台上的花。','朝红砖楼走，绕到面向广场的木廊里。'],
 ['return','04/bridge-home-blue','bridge-home','On the way home','回过头，灯亮了','桥面上只有脚步声。从这里能看见檐灯落在广场上。沿着那片暖色斜穿过去，正好遇到借阅处的蓝门。','往左前方的亮处走。天气写在门边的黑板上。'],
 ['patio','04/willow-tea-blue','willow-tea','Tea by the river','红伞下的四张桌子','沿河的窗后摆着四盏绿罩灯。在伞下坐一会儿，能看见茶铺里有人等朋友，也能等到河邮车从窗外经过。','走近空椅按 E 坐下。再按 E 起身。'],
 ['books','04/foglight-entry-blue','foglight','Books & letters','门前的天气黑板','门前的小黑板每天都换。今天会不会下雨，傍晚的云会不会散，先看一眼，再决定去河边还是留下来读一会儿。','走近黑板按 E。左侧开着的蓝门通往借阅处。'],
 ['lantern','04/foglight-room-blue','foglight-room','Inside Foglight','桥下第二个花箱','登记簿上最早的地址只有这几个字。往里走，矮桌上有一本《河上来信》。靠窗的位置留给慢慢读的人。','按 E 翻登记簿、借书或看河邮信口。还书箱在门外。'],
 ['studio','04/willow-shop-blue','willow-shop','The Willow Print Room','四扇窗里的一间工作室','印刷机旁边堆着刚压好的纸。右边的台面上，三张河景小版画正在装框。楼上的阳台就是家。','沿墙向左走，灯罩下的蓝门通往楼梯。'],
 ['stairs','04/willow-step-blue','willow-step','Linn Steps  /  27','今晚，从楼下回家','走进蓝门，穿过灯下的拱廊，到尽头转弯上楼。亮着灯的那扇窗在二层。','进门直走，右转上楼，走到楼梯尽头再右转。'],
 ['night','04/foglight-room-1380','foglight-room','After closing','最后一盏灯','夜里十一点。穿过已经熄灯的檐廊，河边那张桌子还留着一盏灯。要还的书放进门外的绿箱子就行。','再去看看同一个角落在开灯时的样子。'],
 ['windows','07/upper-old-blue','rosewater','Above Rosewater','楼上是谁家的灯','同一排窗里，一扇还能看见写字台，另一扇已拉上窗帘。再过几个小时，这一排灯只会剩下零星的几盏。','这是从对街高处取的景。进游戏会站在楼下，抬头就能看到。'],
 ['morning','07b/brio-466','brio','Brio · 07:46','清早第一炉','带着手提袋的邻居已经排到第三个。黄油刚从西岸送来，木箱还搁在左手的台面上。','绕到队伍旁边，走近柜台，按 E 听听店主说什么。'],
 ['apartment','07b/old-lamp-blue','rosewater','Above the quay','桌上的小灯','浅色灰泥上有一圈很细的挂画线。屋里的桌灯比外面的天早亮了一会儿，窗台上的花盆正好挡住一点光。','从楼下看，楼上这几间房各有自己的灯和家具。'],
 ['close','07b/brio-1380','brio','Back at six','给明天留一筐','灯下只剩一只盖好的篮子。货架已经空了，店主在柜台上留了张牌。','靠近按 E。用游戏里的时间面板跳到次日早晨再来。'],
 ['hotel','09b/inn-front-blue','inn-front','Margot','街角晚餐','街角的绿雨棚下面，客人陆续坐定。后厨的铜锅还挂在灯光照得到的地方。','从招牌下的双门进去，往里走到手写菜牌。'],
 ['dinner','09b/inn-pair-blue','margot','For two','还有一份梨挞','厨房旁边坐了两对客人。邻桌那位比他的同伴晚一点举杯。','回头看黑板，今天还有柠檬鳎鱼和玫瑰茶。'],
 ['supper','09b/inn-late-1401','inn-late','After hours','今晚最后一桌','厨房还留着一盏灯。坐在那幅帆船画下的客人，又续了一杯茶。','回到门口，面朝店内往左转，沿地毯上二楼。'],
 ['hotelroom','09b/inn-tea-blue','inn-tea','Aurora','要赶船的话','柜台后那面钟快了两分钟。寄放的旧箱子上，船票已经一张叠着一张。','走到柜台前按 E，或者顺着灯光去凸窗。'],
 ['vacancy','09/inn-third-1380','inn-third','Table no. 3','留给谁的位置','茶室的吊灯熄了，凸窗里还有一盏台灯亮着。桌上只有一张旧港的明信片。','按 E 翻到背面。再按 E、Esc 或移动就会放回去。'],
 ['innbook','09b/inn-room-blue','inn-room','Room 03','三楼那间房','转过身就能看见河。有人把留言簿摊在写字台上，记下第三次住进这里的早晨。','靠近写字台按 E。读过二楼那张明信片，再来看这一页。'],
 ['dimlamp','09/inn-terrace-1438','inn-terrace','Willow 27','再找一次那盏灯','临近午夜，沿街的店铺都暗了。两棵树中间，那扇凸窗刚好还看得见。','往北看，滚轮拉近，找到灯罩上的褶子。'],
 ['hatch','13c/margot-cart-fair','margot-taking','Twice a day','早上十点二十五分','玛戈在侧门留了扇小窗。门旁挂着两行数字，底下画了一辆自行车。','按 E 读收货牌。看一会儿车斗，再跟着穿蓝衣的人走到厨房侧门。'],
 ['fruitbox','13c/pier-load-fair','pier-load','Before lunch','橙子从拐角来','木筐上印着餐馆的名字。绕过红伞，收货窗就在拐角。空着手回去的人路过车斗，又弯下腰。','在拐角等一会儿，沿红伞下的人行道就能到玛戈。'],
 ['summershower','13c/pier-kid-rain','pier-kid','Under one umbrella','雨伞偏向孩子那一边','雨落到旧车道的银线上。桌子上的椅子一把把倒扣着，绿篷下却还有人在续杯。','沿着旧车道往南看，等一大一小共一把伞走过来。'],
 ['dryseat','13a/pier-close-1026','pier-close','After the shower','先把椅背擦干','桌边又多了一瓶花。店员手里的布有一道红条，刚擦过的椅背还湿着。','看完后沿着绿色的窗框往前走，走近空位按 E 坐下。'],
 ['tarts','13c/margot-pear-fair','margot-pear','Two pear tarts','梨挞还热着','浅盘里的梨挞刚端上来。一个人伸手比划，另一个人收回了端杯的手，等他说完。','留在这里，按 T 把时间拨到晚饭时分，看看桌上换了什么。'],
 ['candle','13c/margot-supper-blue','margot-supper','At seven','河边第一盏桌灯','站在街口，只看得见绿篷底下一圈小小的暖光。走到桌边才发现，灯下还摆着两盘热菜。','等到夜里十点三十五分，露台的最后几盏桌灯也熄了。'],
 ['chessnight','13c/clock-lamp-blue','clock-lamp','At the chess table','还差一步棋','街灯刚亮，有人摊开棋谱。那匹马已经被捏在手里好一会儿了。','走到棋桌旁按 E，再往里走，树丛后面是报时池。'],
 ['twominutes','13a/clock-etch-fair','clock-etch','By bridge time','两根分针','报时池旁边有一张普通的木长椅。扶手内侧嵌着一块小铜牌，日子久了，刻字几乎看不清了。','按两次 E 读铜牌，略微退后就能坐下。'],
 ['wren','13c/clock-wren-blue','clock-wren','Bridge time','晚两分钟的橱窗','黄铜摆锤荡回来，楼上和楼下的分针始终隔着两小格。玻璃后的便条上沾了一滴钟油。','面前按 E 对一次表。再按一次，看看修表师的便条。'],
 ['watersteps','12b/steps-descent-fair','steps-descent','Linn steps','回到水面上','向北数到第二只救生圈，转下石阶。站在桥上几乎看不见的两只铁环，在这里伸手就能摸到。','沿扶手下到最低一级，朝右转，按 E 看看系船环。'],
 ['railbird','13c/gull-wing-fair','gull-wing','A place on the rail','今天这段栏杆归它','水边升起一道白影，在桥和石阶之间转了个弯。栏杆上的那只还没打算走。','站一会儿，等水鸟低低地飞过来。'],
 ['linnblue','12b/steps-spire-blue','steps-spire','The third landing','塔在水里又长了一截','到第三道石阶，河面忽然安静下来。路上刚亮灯，金塔的轮廓还很深。','沿右手的街往北，走到写着 WILLOW 的渡口按 E。'],
 ['dunelight','12b/dune-promenade-blue','dune-promenade','Dune landing','灯光落在木头上','渡船还停在身后。从上层步道看过河湾，再下十六级，就能看见金属墙面上窄窄的一条铜线。','从木板路走近写着 DUNE 的水尺，按 E 看看当年的水位。'],
 ['dunetea','12b/dune-tea-fair','dune-tea','By the water','河边还有半张长椅','午饭后有人带着杯子来这里，坐到河风吹凉了茶。','从茶架旁绕过去，靠近空着的半边长椅，按 E 坐下。'],
 ['willowbend','12/willow-quay-fair','towpath','The river bend','柳岸的名字','这边的砖路总比对街凉快一点。沿着柳树走，河就慢慢拐向西边了。','先朝河边走，再顺着栏杆往北。'],
 ['arcroad','12c/elm-arch-fair','elm-arch','Under the elms','白榆下的长街','红砖已经走完了。白榆的枝条从街两侧伸过来，在头顶碰到了一起。','沿右边的人行道走，留意树池旁那道红色。'],
 ['cicli','12c/elm-mark-fair','elm-mark','Two ways','留给自行车的路','地上有两枚白色的车轮。榆树和屋檐之间留出的空隙，刚好够两辆车擦肩而过。','在车道旁能遇见推车回家的人。走进右边的 PORTSIDE，可以亲手拨动一只车轮。'],
 ['portside','12c/portside-front-blue','portside-front','Portside','车铺的灯还亮着','店主下了班，打气筒还留在门里。工具都挂回了墙上，桌角用夹子压了一张纸。','沿两扇橱窗之间的门进去，走近修理台，按 E 读一下纸条。'],
 ['tyre','12c/portside-rim-fair','portside-rim','The yellow bicycle','拨一下前轮','这辆鹅黄色的车还在架上。轮子转起来，两枚琥珀色反光片就从车叉后面交替闪过。','按 E 拨动车轮，往后退一步，等它自己慢慢停下。'],
 ['nearside','12c/elm-landing-fair','elm-landing','Lunch by the river','他们坐在树下喝茶','穿过车铺前的两道旧轨，河边有张长椅。两位街坊把杯子放在手边，坐着看水。','顺着水边往前走一小段，还有一张空长椅。'],
 ['leaves','12/elm-sun-gold','elm-sun','Looking up','一小块傍晚','树枝中间的天，像一条细细的河。在路口会突然宽起来。','拖动画面，把暮色留在树梢上。'],
 ['goldcourt','12/lime-court-fair','lime-court','The forecourt','在塔下换一列树','枝叶都齐齐整整地收了边。到了这里，扇形的石板路又露了出来。','往门厅走，也可以坐在树池边看一会儿。'],
 ['city','02/sapphire-wet','city','Sapphire Avenue','阵雨停在新城','大道上还留着一层浅水。沿着轻轨望过去，铜色的塔夹在楼与楼之间。右手的咖啡馆已经把桌子摆回了檐下。','沿右侧人行道向前走，越过咖啡馆就到研究所。'],
 ['lunchhour','13c/linn-tart-fair','linn-tart','A fig tart','空出来的一刻钟','地图上有一条弯弯的蓝线。树荫挪过来了一点，左边的人还在想，怎么腾出手来撕开纸托。','午休后再来，靠着看地图的人坐过的地方按 E，也能在这张长椅上坐下来。'],
 ['inbloom','13b/linn-stems-fair','linn-stems','Three buckets','沿街走，闻到一阵花香','这里的花从西岸坐早班船来。快关店时，最后几枝晚香被挑了出来，剪短，裹上牛皮纸。','早八点到晚七点，走到花桶前按 E 问花。收摊以后再问，有人留了一张字条。'],
 ['homeflowers','13b/linn-gift-blue','linn-gift','For Willow 27','有人记得你的门牌号','咖啡窗边摆着一束花。牛皮纸底下压了张小卡片，写的是你这两天才开始用的那个地址。','晚上七点到十一点，按 E 取花。同一局回到 27 号，去看看窗边那盏台灯。'],
 ['morrow','02/sapphire-cafe-blue','sapphire-cafe','Morrow Coffee','街角最后一桌','Morrow 把灯开到晚上十一点。窗内是木吧台和瓷杯，窗外的树旁有张空桌。','试试在不同时间再来一趟。'],
 ['sapphire','02/sapphire-door-blue','sapphire','Linn Research','有人刚下班','穿过门厅向上看，左边的会议室已经熄灯，右边的阅览室还开着。研究所旁的四个店面也各有作息。','从中间的双扇门进入，靠近接待台按 E。'],
 ['linn','02/sapphire-lobby-fair','sapphire-lobby','The institute','走入门廊','从树影里抬头便能认出 SAPPHIRE。进门后看左边的接待台，问问今晚的开放安排。','大厅可以步行进入。这里的两樘电梯暂时只作陈设。'],
 ['pram','13b/plaza-crossing-fair','plaza-crossing','A family outing','把小车从水边推过去','姐姐走几步就回头。喷泉另一边，两个同事也正往这边来，一个人手里还拿着一张图。','沿着石缝往塔里走，门口有人领着孩子认地上的年线。'],
 ['threeroofs','13b/plaza-postcard-blue','plaza-postcard','Three roofs','还没封顶时画的塔','西侧长凳后面挂着一张旧画。三个屋顶那么不一样，倒让人想看看当年那群小孩子如今住在哪里。','走近按两次 E。雨天这里也坐得下三个人。'],
 ['hall','13c/plaza-blue','plaza','Meridian','金塔前庭','抬头看，铜肋的亮线在设备层断开。路灯、檐下的筒灯和零星亮着的房间，让人能辨认楼下的入口。','沿正中的步道走进门厅。按 M 可以查看地图。'],
 ['south','06b/steps-sign-blue','steps-sign','Meridian · South','铜线穿过了门','脚下的铜线从前庭圆心一直伸进门里。门檐够高，容得下雨天赶来避雨的人，也容得下停下来看天的人。','从三组敞开的门里任选一组。走到正中看脚下的刻度。'],
 ['clock','05/lobby-fair','meridian-lobby','One floor for all','四十七个夜晚','钟下有三樘电梯，右边立着一块刻了四十七道痕的石碑。顺着地上的两条铜线看过去，柜台上摊着前一位访客写过的本子。','靠近接待台按 E 留言。想歇一会儿，可以坐在旧锚旁。'],
 ['post','05/meridian-post-blue','meridian-post','Letters upstairs','有人落下今天的报纸','一排排的铜格在廊下亮起来。有一格还夹着今天的报纸，露出几行有关旧港小学的消息。','沿信箱找露出的报纸。返回门厅，走到钟下按 E 上 148 层。'],
 ['passage','06/east-arcade-rain','east-arcade','A covered walk','雨里绕个弯','从住户信箱旁出来，玻璃廊有几张能等雨停的长椅。雨再大一点也可以沿着屋檐走到下一条街。','正前方拐向左边。走到东廊招牌下，再沿檐柱往前。'],
 ['letterhome','13c/east-homeward-blue','east-homeward','Last collection','去赶夜航的信','去外环的最后一班夜航，收件到十点零八分。木格旁边，有人把一枚压平的花瓣夹在告示下。','在木格旁按 E，看看哪种花可以寄走。'],
 ['waiting','13c/east-family-rain','east-family','Waiting room','雨落在诊所的窗外','等叫号的时候，孩子从书里翻出一张卡，递给身边的大人看。','沿着窗往前走。拐角有人在挑花，再往前是那两张淋不到雨的小桌。'],
 ['opal','06/east-opal-blue','east-opal','Opal · Breakfast club','靠门的那张桌子','快到晚饭时间，早餐店还开着。老板说有人喜欢晚上吃早餐，于是把营业时间一口气延到了十一点。','进门靠近磨豆机看纸条，也可以坐在门外看人来人往。'],
 ['vale','06/east-vale-blue','east-vale','Vale · Floral studio','不卖的那种花','店主把今天的花卡夹在第一层架子边。最后一行没有价格，只有一幅手绘的小艇。','从花筒左边进去按 E。出门后沿廊往北，还有风扇修理铺和报摊。'],
 ['council','06/east-board-blue','east-board','Tidal council','湖边该留几盏灯','有居民提议给湖边加灯。公告板上排满了用图钉固定的小纸条，背面还写着另一种意见。','走进前厅看公告。往北是托儿所，孩子们在窗边挂了三只纸鸢。'],
 ['end','06/east-late-1257','east-length','The walk at night','一半的窗暗下来','晚八点半以后，面包房和花店歇了业，咖啡、书报和收信的地方还亮着。要是从这里回家，就向南找那条通往大厅的连廊。','入场从东廊南端向北看。回门厅可以按 M 选观光梯。'],
 ['doors','06b/courtyard-24-blue','courtyard-24','After hours','街对面的 24 号','咖啡店对面有两盏很低的门灯。回家的路朝北拐，沿着树影走五十来米，提着袋子的人从 16 号门前经过。','沿人行道向北走到 16 号。这里是私人住宅，可以在树下歇一会儿。'],
 ['lastpavement','13c/school-paving-2380','school-paving','School Street','最后一段人行道','从写字楼转角往北，路边出现了一座自行车棚，几辆车还在等主人。再往前，就是放学时要过的斑马线。','顺着树荫走，过街去车棚。再往前绕过左侧联排，能看见球场。'],
 ['hop','13c/court-hop-490','court-hop','Before the bell','格子里的晨光','八点十分。球场上已经有人了，地上的粉笔格也没空着。等早课铃响完，再来找围网上那件红外套。','从球场朝车棚走。赶早课的学生只在八点十分到八点半这二十分钟里经过。'],
 ['umbrellas','13c/school-umbrella-940','school-umbrella','On the way home','同一条回家路','三点四十。两个孩子举着伞走过路口，来取车的人在车棚底下多留了一会儿。','在这条路上等他们迎面走来。第二天同一个时候，球场又热闹了。'],
 ['afterschool','13c/court-shot-fair','court-shot','After school','还差一个球','中午球场空出来了，围网上还挂着一件红外套。罚球线旁，篮球落地弹了几下。','按 E 试着投一个篮，跟过去，等它落稳了再按 E 捡回。'],
 ['lightsout','13c/class-jar-blue','class-jar','After hours','还有两间教室亮着','教室里没了人。纸鸟悬在灯下，早上摆在窗边的叶子还在原来的地方。','走到门边按 E，看看周三放学后要去哪一家。'],
 ['jamclub','13c/school-chime-fair','school-chime','JAM CLUB','黑板上的约定','周三下午三点半，花园路 8 号。门口的黑板上没有写要带什么。','走近门边写着 JAM CLUB 的小黑板，按 E 看看。按 M 选北缝 · 花园路。'],
 ['laneeight','11/seam-eight-blue','seam-eight','Eight, Garden Lane','从走廊就闻到苹果香','廊灯先亮起来。走到门口，从窄窄的走廊能一直看到后院。','沿着地毯进去，穿过饭桌右边的空隙，出后门看秋千。'],
 ['breadjar','11/seam-jam-fair','seam-jam','The jam exchange','拿果酱换面包','Rhea 在六人桌上摊开了食谱，锅里的果酱刚刚离火。送到桥那头去，还能赶上今天的面包。','按 E 看食谱，再按 E 带一罐。留在同一次游戏里，按 M 去河边小径，到 BRIO 换一条面包，再回 8 号。'],
 ['linenwind','11/seam-hands-fair','seam-hands','A little white whale','一阵风会带来白鲸','Odel 捏着被单的一角。隔壁又多牵了半根绳，留给下班晚的邻居。','站在篮子边按 E。按 T 换到下雨的时刻，绳上只剩下夹子。'],
 ['timepieces','13c/seam-byron-gold','seam-byron','The third watch','三只表的时间','马路对面的 7 号，Byron 坐在门廊下。木匣上有三只旧表，只有一只停着。','走到木匣旁按 E，问问停着的那一只。'],
 ['seedcommon','11/seed-rows-fair','seed-rows','Seed Common','沿路认三种花','蓝星铃、珊瑚鸢、日晷花。原来温室里的小种子已经被送到了这个街区。','沿菜园中间的小路找三种花签。读完后，回南门旁的工具棚看看借用单。'],
 ['orchardlight','11/seed-apple-fair','seed-apple','The apple trees','苹果园里的一阵凉风','从菜园的另一扇门出去，过了田埂，草上都是树荫。','沿树行向房子那头走，在果园南侧找一只木筐。'],
 ['firstsix','11/halt-story-blue','halt-story','The first six','回空车里的六个人','第一班车的单子写着“回空”。第二天，时刻表上就有了北缝。','靠近铜牌，按两次 E 看看最早的报站。旁边有一张可以坐下的长椅。'],
 ['lastawning','11/halt-south-rain','halt-south','Rain over Meridian','在雨棚下等一会儿','雨水顺着木檐落下来，田野对面的塔楼一会儿看得清，一会儿又藏起来了。','往前走几步就出雨棚了。按 T 换到傍晚，看看同一个方向的金塔。'],
 ['lakecanvas','13b/lake-painting-fair','lake-painting','A smaller shadow','倒影也小一截','画架前的孩子正用指尖数着湖里的水鸟。颜料还没干，草丛里又钻出来一只。','按 E 帮忙数一数。再往画布上看，会多一只小鸟。'],
 ['lakeblanket','13b/lake-lunch-fair','lake-lunch','A spare stool','留给路过的人的黄凳子','格子布的另一头搁着柳条篮。壶里是茉莉花茶。有人在找绕湖一圈的路。','按 E 坐一坐，或者沿水边走近那丛芦苇。'],
 ['lakewalk','08/skiff-city-fair','skiff-pier','Mirror Lake','又看见刚才那座塔','在南门前仰头看不到塔顶。换到湖的另一边，整座塔刚好装进木檐和栏杆之间。','转过身，沿长廊走到南端的借艇屋。'],
 ['friends','10b/skiff-friends-fair','skiff-wait','One more cup','一块儿来的','长凳上多了两只小杯子。两个人都背对着草地，一起看着湖。','沿长廊往前走，靠近托盘。可以在相邻的长椅上坐下。'],
 ['rainwait','09b/skiff-wait-rain','skiff-wait','Summer shower','等这阵雨过去','几个人从环湖小路跑过来躲雨。长凳上的书还扣着，草帽的主人去哪儿了呢？','在靠背长椅前按 E 坐下，T 可以查天气、挑一个傍晚。'],
 ['boatbook','09b/skiff-papers-blue','skiff-papers','Last launch','第一位借船的人','名字是第一位借它出湖的人起的。铜筹已经磨圆了边，纸上还看得出好几个人的笔迹。','按 E 读登记簿。06:00 到 19:45 开放，雷雨天暂歇。'],
 ['mirror','08/ride-astern-gold','skiff-launch','MINNOW  /  01','把桨放进晚霞里','从船尾望过去，飞行器划过塔尖。停一会儿，水面又把整座城接了回来。','进入游戏后按 E 解缆。W / S 划桨，A / D 转向，V 看船头，E 返航。'],
 ['bow','08/ride-bow-gold','skiff-launch','Row into the light','听一会儿湖水','船头朝着城里的灯，旧港和老街藏在右岸的树后。下次可以从另一边绕过芦苇岛。','E 出发，V 坐到船头。H 隐藏界面，P 拍照。按两次 E 可以直接还艇。'],
 ['bluehour','09b/ride-astern-blue','skiff-launch','19.29','桨尖的星球','日落以后，先是塔顶，再是湖面，慢慢浮出一条金线。等波纹散开，水底还有半个星球。','按 E 离岸，往前划一会儿，V 看船头。到 19:45 会自动还艇。'],
 ['truck','10/farm-cart-316','farm-cart','05.16','还有两分钟','谷仓的门开了一条缝。小车装满了第一批货，车灯开着，院子里还是深蓝色。','等到 05:18 看它开出院子。路上遇见你，它会升高让行。'],
 ['milk','10/farm-crossing-350','farm-crossing','Old quay','谁比面包师起得早','沿着湖边的小路绕了半圈，那辆小车正从旧港桥上经过。','朝老街的方向看。05:56 到 06:16，车会停在面包亭背后。'],
 ['orchard','10/farm-honesty-fair','farm-honesty','Help yourself','一只长得像飞船的梨','摊位上没有价目表。花瓶旁的铜罐里，有人放了几枚小小的铜筹。','在左边按 E 挑一只梨。往右挪两步可以看铜罐。'],
 ['school','10/farm-school-fair','farm-school','Fridays','小葱不算','两排种植床里有一块空着。棉绳系得很整齐，泥土也已经翻过了。','站在牌子前按 E。沿着中间的小路往西走，左边是装箱台。'],
 ['boxes','10/farm-shelves-330','farm-shelves','First delivery','给明天留一筐','木箱按去处分好，底下压了一张铅笔画。相同的歪梨标记，刚才在小车上也见过。','按 E 读单子。要看筐底的画，再往西走几步。'],
 ['drawing','10/farm-drawing-734','farm-honesty','For tomorrow','它有一扇舷窗','一幅画从西岸传到了旧港。它会在你走过这段路以后，留在柜台下面。','从摊位拿梨，按 M 去河边小径。早六点到下午三点找 BRIO 面包师，按 E。游戏里过一刻钟再看黄油箱下面。'],
 ['gardenhouse','10b/farm-house-blue','farm-house','17  /  Sunnybank','睡醒就来','门廊亮着，阁楼还有扇窗没关灯。门外的木牌约了个没有钟点的周六。','走到信箱前读木牌，沿石板路进去，可以坐在门廊下。'],
 ['cupboard','10b/farm-kitchen-blue','farm-kitchen','Seventeen','窗台上有只猫','几只梨排在晾干的茶巾上。厨房里点了灯，窗外有只猫守着。','往右退两步，去看看长椅旁的茶杯。'],
 ['frontstep','10b/farm-porch-blue','farm-porch','After supper','长椅还空着一半','十七号门口有人在喝茶。抬头看，两座老虎窗，亮了一扇。','走到长椅靠门的一侧按 E 坐下。靠近小木墩可以看茶杯。'],
 ['pearcheck','10b/farm-pick-fair','farm-pick','Half a turn','今天熟了没有','木梯架在第一棵梨树下。抬起手，轻轻转一下，果子还不愿意下来。','走到两人中间读梨筐上的字。沿着树行往里走，能一直走到另一头。'],
 ['wheat','10b/farm-rows-gold','farm-rows','West fields','麦田尽头的金塔','麦穗顺着风倒向一边。远处的塔已经开始亮了，身边还能听见风。','转身就能走进田里。H 隐藏界面，P 拍照。'],
 ['farmsky','10/farm-turn-fair','farm-turn','Meridian  /  West','从窗边找梨园','同一扇南窗，往西看一点。湖水的右边是白杨，三条细白线是刚去过的玻璃棚。','滚轮推近。往左转回旧港，或绕环景厅走一圈。'],
 ['view','03/south-window-fair','glass','Floor 148','从北岸望回家','换到第二天中午，坐观光梯去环景厅。可以绕着窗子走一圈，望回旧港，再去看北面的草原。','按 M 选北窗、露天星台或镜湖栈桥，继续自由探索。']
];
const $=id=>document.getElementById(id);
const keyMap=Object.fromEntries(captures.map(q=>[q.id,q]));
const timeNames={fair:'晴午',gold:'晚霞',blue:'蓝调',dawn:'清晨',rain:'阵雨',wet:'雨后','1380':'深夜'};
const names={'margot-pear':'玛戈 · 两份梨挞','margot-hands':'玛戈 · 午后的谈话','margot-light':'玛戈 · 一点烛光','margot-supper':'玛戈 · 晚饭时分','margot-toast':'玛戈 · 桌子那头','margot-cart':'玛戈 · 一车橙子','margot-taking':'玛戈 · 后门的收货牌','margot-pass':'玛戈 · 送到后厨','margot-ramp':'玛戈 · 放在窗台上','clock-wren':'钟楼 · 慢两分的钟','clock-sash':'钟楼 · 修表铺','clock-face':'钟楼 · 沿街的窗','gull-wing':'旧埠 · 栏杆上的来客','gull-cleat':'旧埠 · 缆桩','gull-glide':'旧埠 · 贴水飞','east-bloom':'东廊 · 选一束花','east-two':'东廊 · 避雨的小桌','east-weekly':'东廊 · 本周告示','east-homeward':'东廊 · 取信回家','east-family':'东廊 · 等候叫号','east-note':'东廊 · 灯下读信','class-wide':'榆树学校 · 两扇亮窗','class-jar':'榆树学校 · 放学之后','class-orbit':'榆树学校 · 窗内的行星','class-leaf':'榆树学校 · 窗花','court-hop':'学校街 · 跳房子','court-hoops':'学校街 · 早场','court-leap':'学校街 · 午后的格子','court-sweater':'学校街 · 红外套','school-towheel':'学校街 · 推着车','school-umbrella':'学校街 · 放学路','school-rack':'学校街 · 车棚边','linn-trees':'蓝塔 · 午后的树影','linn-call':'MORROW · 一通电话','linn-bench':'MORROW · 花架下','linn-table':'蓝塔 · 外摆桌','linn-pies':'MORROW · 今日派单','linn-window':'ORRIS · 灯下橱窗','linn-rows':'蓝塔 · 走廊尽头','linn-rest':'蓝塔 · 长凳尽头','linn-tart':'MORROW · 无花果挞','linn-noon':'蓝塔 · 午休','linn-gift':'MORROW · 27 号取花窗','linn-packet':'蓝塔 · 晚归的花束','linn-petal':'ORRIS · 问花','linn-stems':'ORRIS · 三只锌桶','linn-rings':'蓝塔 · 听筒另一头','linn-paper':'MORROW · 收进檐下','plaza-crossing':'金塔 · 推车过广场','plaza-hands':'金塔 · 车篷下','plaza-mark':'金塔 · 旧年线','plaza-lens':'金塔 · 站在镜头前','plaza-umbrella':'金塔 · 双伞','plaza-canopy':'金塔 · 西檐避雨','plaza-bench':'金塔 · 雨里的长椅','plaza-waiting':'金塔 · 风车和花','plaza-postcard':'金塔 · 西廊小画','plaza-bell':'金塔 · 柜台递画','plaza-mist':'金塔 · 雨里的人','plaza-commute':'金塔 · 穿行','lake-drawing':'镜湖 · 一张未完的画','lake-approach':'镜湖 · 绕过草坪','lake-painting':'镜湖 · 第三只鸟','lake-birds':'镜湖 · 水面上的来客','lake-reeds':'镜湖 · 芦苇后面','lake-lunch':'镜湖 · 黄色矮凳','lake-teapot':'镜湖 · 野餐壶','lake-sip':'镜湖 · 茶水刚好','lake-field':'镜湖 · 收画时分','pier-dining':'玛戈门口的座位','pier-setting':'放下布篷','pier-stacked':'桌上的椅子','pier-load':'午餐前的橙子','pier-pair':'两个人的散步','pier-kid':'小红伞','pier-towel':'雨停了','pier-close':'重新开桌','pier-tea':'一壶水','pier-pup':'等船的小狗','clock-square':'棋桌和黄伞','clock-score':'树下的棋谱','clock-lamp':'点起棋灯','clock-etch':'按桥上的时间','clock-orbit':'河湾花园的星仪','seam-link':'金塔向北 · 拐过弯','school-paving':'学校街 · 树影','school-bikes':'学校街 · 自行车棚','school-steps':'学校街 · 联排','school-garden':'河湾学校 · 放学之后','school-sign':'学校黑板 · 果酱社','court-shot':'放学后的罚球线','court-steps':'操场 · 跳房子','seam-in':'花园路口','seam-return':'花园路 · 回头看','seam-door':'花园路 8 号','seam-eight':'8 号门口','seam-meal':'厨房里的六人桌','seam-jam':'学做果酱，换面包','seam-yard':'后院 · 看厨房的灯','seam-apple':'厨房外 · 苹果树','seam-odel':'Odel 和晾衣绳','seam-byron':'7 号的收藏家','seed-gate':'共用菜园的木门','seed-rows':'一排日晷花','seed-vines':'木杆下的豆藤','seed-hives':'蜂箱旁','seed-apple':'苹果园','seed-woods':'果林边的田埂','halt-door':'北缝小站','halt-bench':'木雨棚下','halt-story':'回空车的铭牌','halt-desk':'粉笔写的时刻表','halt-south':'从北缝望金塔','halt-tall':'草甸边回望','halt-plain':'站台尽头','seam-hands':'被单的一角','seam-air':'风来了','school-chime':'榆树下的学校','north-edge':'向北 · 最后几座楼','north-seam':'从楼群到田地','seam-over':'飞过花园路','school-tiers':'北面的公寓','school-south':'学校街的回程','school-fields':'放学后的绿地','school-road':'学校街','halt-road':'公路的尽头','halt-sign':'北缝小站 · 落日','seed-flight':'暮色中的田野','seed-above':'共用菜园和果树','seed-orchard':'一条路往果园去','seam-market':'树荫里的路','seam-school':'过斑马线','school-shade':'车棚外','school-cycle':'等放学的车','court-green':'操场上的树影','seam-turn':'花园路的第一个弯','seam-curve':'花园路的另一个弯','seam-hedges':'院门外的绿篱','seam-hall':'8 号 · 穿堂','seam-jar':'煮苹果的锅','seam-swing':'厨房门外的秋千','seam-kitchen':'炉边','seam-back':'苹果树下的家','seam-sunday':'晒被单的好天气','seam-pocket':'三块表的时间','seed-fields':'沿着花签走','seed-can':'明天还来浇水','seed-shed':'工具棚旁','seed-basket':'苹果分两筐','seed-walk':'穿过菜园','halt-hour':'等车的人','halt-platform':'北缝小站 · 天黑以后','portside-front':'PORTSIDE 车铺','portside-walk':'白榆下 · 车铺门口','portside-counter':'修理台的纸条','portside-door':'街坊车铺门前','portside-bow':'从车铺往外看','portside-rim':'试车架上的黄车','elm-push':'白榆下推车的人','elm-bench':'临河的两位邻居','elm-parking':'旧轨旁的停车架','elm-landing':'白榆下喝茶','elm-rails':'嵌在石头里的银线','farm-evening':'从草坡看农舍','elm-wheel':'车把和手','elm-hello':'林荫道上','elm-chain':'车架的链条','portside-sign':'车铺雨篷下','portside-from-crossing':'街角看车铺','portside-gear':'工具板','portside-arch':'白榆的窗框','portside-stand':'车架上的黄车','elm-trees':'河边的白榆','elm-lamp':'树下的灯','steps-town':'旧港桥 · 第二道石阶','steps-descent':'第二道水阶的扶手','steps-down':'水面上的塔影','steps-spire':'从第三道台阶回望','quay-rings':'老渡口的铁环','dune-down':'新城渡口 · 西梯','dune-promenade':'新城渡口 · 水边','dune-repair':'新城渡口的水尺','dune-tea':'临水茶架','dune-gate':'渡口上层花台','dune-planks':'渡口木台','dune-river':'从东边看林恩河','dune-bow':'渡口的晚风','steps-bend':'从桥上看三道水阶','steps-leaf':'扶手与苔痕','steps-latch':'路边的救生圈','bank-walk':'西岸的卵石与草坡','dune-glass':'新城双层渡口','dune-salon':'渡口上层步道','dune-ride':'渡船进港','quay-mouth':'一号码头的木桩','quay-view':'桥洞外的三道水阶','elm-road':'长桥北 · 白榆','elm-arch':'从白榆下走过','elm-cycling':'小径旁的车铃','lime-court':'金塔前庭 · 方椴','silver-bark':'镜湖桦树林','tread':'沿着平原散步','elm-end':'白榆长桥西端','elm-mark':'树下的双向车道','elm-sun':'白榆的树梢','tread-west':'风里的小路','walk-grate':'小叶椴下','willow-quay':'第一道河湾的柳','elm-bricks':'混合街区','elm-path':'白榆下的石板','elm-river':'傍晚的河','track-bridge':'铁轨与桥','farm-porch':'十七号门廊','farm-supper':'农舍晚饭','farm-pick':'梨树下的木梯','farm-kitchen':'厨房的猫','farm-pick-close':'托住，转半圈','farm-ridge':'麦田留草','west-farm':'镜湖以西','farm-turn':'从南窗往西看','farm-tower':'南窗的远野','farm-plan':'晴棚路口','farm-fork':'岔进小路','farm-lea':'风里的白杨','farm-lane':'去一号棚的路','farm-roof':'白色的屋脊','farm-lake':'从栈桥找农场','farm-country':'草地对面的城','farm-rows':'金塔与麦穗','farm-pears':'梨园','farm-house':'带花园的农舍','farm-barn':'谷仓','farm-avenue':'农场小路','farm-front':'玻璃棚的东门','farm-inside':'南北两排种植床','farm-work':'棚顶的雨','farm-aisle':'暮色里的玻璃棚','farm-grove':'番茄架','farm-school':'留给学校','farm-shelves':'清晨装箱','farm-tag':'木箱上的标记','farm-stall':'自取摊','farm-honesty':'挂在摊后的黑板','farm-copper':'铜筹罐','farm-cart':'发车前两分钟','farm-dawn':'晨光里的小车','farm-crossing':'穿过旧港桥','farm-end':'面包亭的清晨','farm-drawing':'最小的一艘飞船','skiff-friends':'并排坐的两个人','skiff-lantern':'船屋亮了灯','inn-pair':'两人一桌','inn-front':'旅店正面','inn-door':'玛戈门前','inn-terrace':'柳岸 27 号向北看','inn-ferry':'隔河能看见的灯','inn-lamp':'二层的凸窗','inn-supper':'六桌晚餐','inn-late':'最后一桌','inn-kitchen':'开放厨房','inn-flight':'第一段楼梯','inn-tea':'朝河的茶室','inn-keys':'船票和钥匙','inn-window':'朝河的凸窗','inn-third':'空下来的第三张桌','inn-desk':'客房的留言簿','inn-room':'三楼河景房','inn-letter':'给外婆的明信片','skiff-shade':'船架下的木板路','skiff-book':'借艇簿与铜筹','skiff-launch':'栈台的尽头','skiff-water':'水上回望长廊','skiff-rail':'栏杆外的金塔','skiff-beam':'檐下听雨','skiff-shed':'镜湖船屋','skiff-house':'从一侧看船屋','skiff-papers':'19:45 收桨','skiff-bench':'草帽和书','skiff-wait':'雨还没停','skiff-pier':'长廊下看湖','skiff-tie':'第一根系缆桩','skiff-wide':'西南岸远眺','skiff-dusk':'船屋的夜灯','skiff-city':'出发前','skiff-entry':'回到林间','skiff-return':'栈台上看回廊','skiff-length':'水边的长椅','ride-astern':'在水上看金塔','ride-bow':'船头视角','ride-broadside':'转头看看岸边','ride-pull':'回桨','ride-catch':'入水','ride-island':'绕岛转向','south-band':'水池后面的柱廊','steps-sign':'檐灯下的铜字','courtyard-16':'北端 16 号','courtyard-24':'对街 24 号','road-south':'人行道南段','road-north':'人行道北段','road-mid':'窗前的树','east-length':'沿东廊北行','east-opal':'Opal 的早餐','east-vale':'Vale 花店','east-repair':'Cobalt 风扇修理','east-lantern':'Lantern 书窗','east-clinic':'Linn 门诊','east-small':'托儿所的纸鸢','east-mail':'Aeromail','east-cross':'东廊街树','east-late':'晚上八点以后','east-north':'北端折角','east-join':'信箱厅出口','east-bend':'有顶的转角','east-sign':'东廊路牌','east-board':'潮议会公告栏','east-counter':'吧台前','east-garden':'小树和路灯','east-arcade':'玻璃连廊','old-lamp':'灰泥和挂画线','old-curtain':'纱帘后的书桌','brio':'旧港面包亭','podium-wall':'裙楼南侧','meridian-bell':'铜铃和访客簿','meridian-anchor':'第一艘船的锚','meridian-stone':'四十七夜石刻','meridian-map':'楼层牌','meridian-side':'信箱厅侧门','meridian-stoop':'檐下看南门','meridian-view':'沿刻度进门','meridian-out':'从门厅看雨','meridian-walk':'滨河门廊','meridian-post':'住户信箱','meridian-return':'回望门厅','upper-old':'二楼的书桌','upper-side':'沿墙看窗','old-row':'旧港码头街','old-high':'楼上的窗帘','upper-cafe':'蓝塔幕墙','study-walk':'路过雨篷','pier':'码头绿雨篷','bridge-home':'桥上望家','willow-shop':'柳岸版画室','sapphire-north':'研究所北侧街','sapphire-mews':'咖啡馆侧街','sapphire-corner':'河潮浮雕','sapphire-upper':'二层铜格栅','sapphire-lane':'侧街转角',bridge:'旧港桥','lake-pier':'镜湖栈桥','south-window':'环景厅南窗','north-window':'环景厅北窗','meadow-back':'草甸回望','sample-quay':'样街 · 老街','sample-city':'样街 · 新城','sample-near':'样街 · 门口',sapphire:'新城大道','sapphire-door':'研究所正门','sapphire-lobby':'接待台','sapphire-cafe':'街角咖啡馆','sapphire-reading':'二楼阅览角',plaza:'金塔前庭',door:'金塔南门',wide:'从空中看金塔','home-gable':'柳岸山墙','willow-back':'回望旧港','willow-tea':'檐廊茶铺','willow-step':'27 号蓝门','foglight-entry':'借阅处入口','foglight-room':'绿灯长桌','foglight-desk':'写信台'};
const arrivals={'margot-pear':'margot-pear','margot-hands':'margot-hands','margot-light':'margot-light','margot-supper':'margot-supper','margot-toast':'margot-toast','margot-cart':'margot-cart','margot-taking':'margot-taking','margot-pass':'margot-pass','margot-ramp':'margot-ramp','clock-wren':'clock-wren','clock-sash':'clock-sash','clock-face':'clock-face','gull-wing':'gull-wing','gull-cleat':'gull-cleat','gull-glide':'gull-glide','east-bloom':'east-bloom','east-two':'east-two','east-weekly':'east-weekly','east-homeward':'east-homeward','east-family':'east-family','east-note':'east-note','class-wide':'class-wide','class-jar':'class-jar','class-orbit':'class-orbit','class-leaf':'class-leaf','court-hop':'court-hop','court-hoops':'court-hoops','court-leap':'court-leap','court-sweater':'court-sweater','school-towheel':'school-towheel','school-umbrella':'school-umbrella','school-rack':'school-rack','linn-trees':'linn-trees','linn-call':'linn-call','linn-bench':'linn-bench','linn-table':'linn-table','linn-pies':'linn-pies','linn-window':'linn-window','linn-rows':'linn-rows','linn-rest':'linn-rest','linn-tart':'linn-tart','linn-noon':'linn-noon','linn-gift':'linn-gift','linn-packet':'linn-packet','linn-petal':'linn-petal','linn-stems':'linn-stems','linn-rings':'linn-rings','linn-paper':'linn-paper','plaza-crossing':'plaza-crossing','plaza-hands':'plaza-hands','plaza-mark':'plaza-mark','plaza-lens':'plaza-lens','plaza-umbrella':'plaza-umbrella','plaza-canopy':'plaza-canopy','plaza-bench':'plaza-bench','plaza-waiting':'plaza-waiting','plaza-postcard':'plaza-postcard','plaza-bell':'plaza-bell','plaza-mist':'plaza-mist','plaza-commute':'plaza-commute','lake-drawing':'lake-drawing','lake-approach':'lake-approach','lake-painting':'lake-painting','lake-birds':'lake-birds','lake-reeds':'lake-reeds','lake-lunch':'lake-lunch','lake-teapot':'lake-teapot','lake-sip':'lake-sip','lake-field':'lake-field','pier-dining':'pier-dining','pier-setting':'pier-setting','pier-stacked':'pier-stacked','pier-load':'pier-load','pier-pair':'pier-pair','pier-kid':'pier-kid','pier-towel':'pier-towel','pier-close':'pier-close','pier-tea':'pier-tea','pier-pup':'pier-pup','clock-square':'clock-square','clock-score':'clock-score','clock-lamp':'clock-lamp','clock-etch':'clock-etch','clock-orbit':'clock-orbit','seam-link':'seam-link','school-paving':'school-paving','school-bikes':'school-bikes','school-steps':'school-steps','school-garden':'school-garden','school-sign':'school-sign','court-shot':'court-shot','court-steps':'court-steps','seam-in':'seam-in','seam-return':'seam-return','seam-door':'seam-door','seam-eight':'seam-eight','seam-meal':'seam-meal','seam-jam':'seam-jam','seam-yard':'seam-yard','seam-apple':'seam-apple','seam-odel':'seam-odel','seam-byron':'seam-byron','seed-gate':'seed-gate','seed-rows':'seed-rows','seed-vines':'seed-vines','seed-hives':'seed-hives','seed-apple':'seed-apple','seed-woods':'seed-woods','halt-door':'halt-door','halt-bench':'halt-bench','halt-story':'halt-story','halt-desk':'halt-desk','halt-south':'halt-south','halt-tall':'halt-tall','halt-plain':'halt-plain','seam-hands':'seam-hands','seam-air':'seam-air','school-chime':'school-chime','north-edge':'school-paving','north-seam':'school-paving','seam-over':'seam-in','school-tiers':'school-paving','school-south':'school-steps','school-fields':'school-garden','school-road':'school-steps','halt-road':'halt-door','halt-sign':'halt-door','seed-flight':'seed-woods','seed-above':'seed-gate','seed-orchard':'seed-woods','seam-market':'school-paving','seam-school':'school-paving','school-shade':'school-bikes','school-cycle':'school-bikes','court-green':'court-shot','seam-turn':'seam-in','seam-curve':'seam-return','seam-hedges':'seam-byron','seam-hall':'seam-eight','seam-jar':'seam-jam','seam-swing':'seam-apple','seam-kitchen':'seam-jam','seam-back':'seam-yard','seam-sunday':'seam-air','seam-pocket':'seam-byron','seed-fields':'seed-rows','seed-can':'seed-vines','seed-shed':'seed-gate','seed-basket':'seed-apple','seed-walk':'seed-gate','halt-hour':'halt-story','halt-platform':'halt-door','portside-front':'portside-front','portside-walk':'portside-walk','portside-counter':'portside-counter','portside-door':'portside-door','portside-bow':'portside-bow','portside-rim':'portside-rim','elm-push':'elm-push','elm-bench':'elm-bench','elm-parking':'elm-parking','elm-landing':'elm-landing','elm-rails':'elm-rails','farm-evening':'farm-evening','elm-wheel':'elm-push','elm-hello':'elm-push','elm-chain':'elm-parking','portside-sign':'portside-walk','portside-from-crossing':'portside-front','portside-gear':'portside-counter','portside-arch':'portside-walk','portside-stand':'portside-rim','elm-trees':'elm-arch','elm-lamp':'elm-arch','steps-town':'steps-town','steps-descent':'steps-descent','steps-down':'steps-down','steps-spire':'steps-spire','quay-rings':'quay-rings','dune-down':'dune-down','dune-promenade':'dune-promenade','dune-repair':'dune-repair','dune-tea':'dune-tea','dune-gate':'dune-gate','dune-planks':'dune-planks','dune-river':'dune-river','dune-bow':'dune-bow','steps-bend':'origin','steps-leaf':'quay-rings','steps-latch':'steps-town','bank-walk':'park','dune-glass':'dune-gate','dune-salon':'dune-gate','dune-ride':'ferry','quay-mouth':'steps-town','quay-view':'origin','elm-road':'elm-road','elm-arch':'elm-arch','elm-cycling':'elm-cycling','lime-court':'lime-court','silver-bark':'silver-bark','tread':'tread','towpath':'towpath','elm-end':'elm-end','elm-mark':'elm-mark','elm-sun':'elm-sun','tread-west':'tread-west','walk-grate':'towpath','willow-quay':'towpath','elm-bricks':'towpath','elm-path':'elm-arch','elm-river':'elm-mark','track-bridge':'origin','farm-porch':'farm-porch','farm-kitchen':'farm-kitchen','farm-pick':'farm-pick','farm-pick-close':'farm-pick','farm-supper':'farm-porch','farm-ridge':'farm-rows','west-farm':'farm','farm-turn':'farm-turn','farm-tower':'farm-tower','farm-plan':'farm','farm-fork':'farm','farm-lea':'farm','farm-lane':'farm-front','farm-roof':'farm-front','farm-lake':'park','farm-country':'farm-rows','farm-rows':'farm-rows','farm-pears':'farm-pears','farm-house':'farm-house','farm-barn':'farm-cart','farm-avenue':'farm','farm-front':'farm-front','farm-inside':'farm-front','farm-work':'farm-school','farm-aisle':'farm-school','farm-grove':'farm-front','farm-school':'farm-school','farm-shelves':'farm-shelves','farm-tag':'farm-shelves','farm-stall':'farm-stall','farm-honesty':'farm-honesty','farm-copper':'farm-honesty','farm-cart':'farm-cart','farm-dawn':'farm','farm-crossing':'farm-crossing','farm-end':'farm-end','farm-drawing':'farm-honesty','skiff-friends':'skiff-wait','skiff-lantern':'skiff-wait','inn-pair':'margot','inn-front':'inn-front','inn-door':'inn-front','inn-terrace':'inn-terrace','inn-ferry':'inn-ferry','inn-lamp':'inn-front','inn-supper':'margot','inn-late':'inn-late','inn-kitchen':'margot','inn-flight':'margot','inn-tea':'inn-tea','inn-keys':'inn-tea','inn-window':'inn-third','inn-third':'inn-third','inn-desk':'inn-room','inn-room':'inn-room','inn-letter':'inn-third','skiff-shade':'skiff-wait','skiff-book':'skiff-shed','skiff-launch':'skiff-launch','skiff-water':'skiff-pier','skiff-rail':'skiff-pier','skiff-beam':'skiff-pier','skiff-shed':'skiff-shed','skiff-house':'skiff-shed','skiff-papers':'skiff-papers','skiff-bench':'skiff-bench','skiff-wait':'skiff-wait','skiff-pier':'skiff-pier','skiff-tie':'skiff-launch','skiff-wide':'skiff-pier','skiff-dusk':'skiff-pier','skiff-city':'skiff-pier','skiff-entry':'skiff-entry','skiff-return':'skiff-pier','skiff-length':'skiff-pier','ride-astern':'skiff-launch','ride-bow':'skiff-launch','ride-broadside':'skiff-launch','ride-pull':'skiff-launch','ride-catch':'skiff-launch','ride-island':'skiff-launch','steps-sign':'steps-sign','south-band':'steps-sign','courtyard-24':'courtyard-24','courtyard-16':'courtyard-24','road-south':'courtyard-24','road-north':'courtyard-24','road-mid':'courtyard-24','east-length':'east-length','east-opal':'east-opal','east-vale':'east-vale','east-repair':'east-length','east-lantern':'east-length','east-clinic':'east-length','east-small':'east-length','east-mail':'east-length','east-cross':'east-length','east-late':'east-length','east-north':'east-length','east-join':'east-arcade','east-bend':'east-arcade','east-sign':'east-arcade','east-board':'east-board','east-counter':'east-opal','east-garden':'east-length','east-arcade':'east-arcade','brio':'brio','old-lamp':'rosewater','old-curtain':'rosewater','podium-wall':'meridian-door','lobby':'meridian-lobby','meridian-bell':'meridian-lobby','meridian-anchor':'meridian-lobby','meridian-stone':'meridian-lobby','meridian-post':'meridian-post','meridian-return':'meridian-post','meridian-side':'meridian-lobby','meridian-map':'meridian-lobby','meridian-out':'meridian-lobby','upper-old':'rosewater','upper-side':'rosewater','old-row':'pier','old-high':'rosewater','study-walk':'pier-shop','upper-cafe':'sapphire','pier':'pier-shop','bridge-home':'bridge-home','willow-shop':'willow-shop','sapphire-north':'sapphire','sapphire-mews':'sapphire-cafe','sapphire-corner':'sapphire-cafe','sapphire-upper':'sapphire-cafe','sapphire-lane':'sapphire',bridge:'origin','lake-pier':'park','south-window':'glass','north-window':'north','meadow-back':'cape',sapphire:'city','sapphire-door':'sapphire','sapphire-reading':'sapphire','sapphire-lobby':'sapphire-lobby','sapphire-cafe':'sapphire-cafe',plaza:'plaza',door:'meridian-door',wide:'origin','home-gable':'willow-quay','willow-back':'origin','willow-tea':'willow-tea','willow-step':'willow-step','foglight-entry':'foglight','foglight-room':'foglight-room','foglight-desk':'foglight-room'};
const pad=n=>String(n).padStart(2,'0');
const clock=q=>pad(Math.floor((q.minute%1440)/60))+':'+pad(q.minute%60);
let current=0,active=null;
function change(id){
 if(location.hash==='#'+id)refresh();
 else location.hash=id
}
function compare(on){
 if(!active?.base||!on){$('control').hidden=true;$('toggle').textContent='同机位对比';$('toggle').setAttribute('aria-pressed','false');return}
 $('old').src=active.base;
 $('range').value='50';$('picture').style.setProperty('--cut','50%');
 $('control').hidden=false;$('toggle').textContent='只看改后';$('toggle').setAttribute('aria-pressed','true')
}
function display(q,title,heading,copy,hint,arrival){
 active=q;compare(false);$('toggle').hidden=!q.base;$('now').src=q.url;$('now').alt=heading+' · '+clock(q);
 $('heading').textContent=heading;$('bodyCopy').textContent=copy;$('hint').textContent=hint;
 $('kicker').textContent=title;$('page').textContent=current<0?q.name:pad(current+1)+' / '+pad(route.length);
 $('full').href=q.url;$('read').href=q.name+'/notes.md';
 $('shotTime').textContent=clock(q)+'　'+(timeNames[q.light]||'')+'　·　'+q.name;
 $('play').href='../../play/current.html?seed=331&at='+q.minute+'#'+(arrival||'willow-quay');
 $('play').firstChild.nodeValue=arrival?'进入游戏散步  ':'去柳岸看看  ';
 $('strip').querySelectorAll('button').forEach((node,i)=>node.setAttribute('aria-current',String(i===current)));
 const pick=$('strip').children[current];
 if(pick)$('strip').scrollTo({left:pick.offsetLeft-$('strip').offsetLeft-34,behavior:'instant'});
}
function filter(){
 const rows=captures.filter(q=>(!$('section').value||q.name===$('section').value)&&(!$('weather').value||q.light===$('weather').value));
 $('count').textContent=rows.length+' / '+captures.length;$('all').replaceChildren();
 for(const q of rows){
    const btn=document.createElement('button');btn.innerHTML='<img loading="lazy" alt=""><span class="pack"></span><span class="name"></span><small></small>';
    btn.querySelector('img').src=q.url;btn.querySelector('.name').textContent=names[q.view]||q.view;
    btn.querySelector('.pack').textContent=q.name;btn.querySelector('small').textContent=clock(q)+'　'+(timeNames[q.light]||q.light)+'　·　'+q.tris;
    btn.onclick=()=>change('frame/'+q.id);
    $('all').append(btn)
 }
 if(!rows.length)$('all').textContent='这一批没有该时刻的画面。试试其他时刻。'
}
function refresh(){
 const h=location.hash.slice(1),deck=h==='atlas';
 $('walkMode').setAttribute('aria-selected',String(!deck));$('albumMode').setAttribute('aria-selected',String(deck));
 $('album').hidden=!deck;$('walk').hidden=deck;
 if(deck){filter();return}
 if(h.startsWith('frame/')&&keyMap[h.slice(6)]){
    const q=keyMap[h.slice(6)];current=-1;
    const r=route.find(a=>a[1]===q.id);
    display(q,q.name+'   /   '+q.view,names[q.view]||q.view,
      r?.[5]||q.title+'。本张实机取景使用 '+q.draws+' 次绘制调用，三角面数为 '+q.tris+'。',
      r?.[6]||(q.view.startsWith('sample-')?'独立搭建的比例样街只在验收版中出现。':'入场位置选在附近可以落脚的地点。'),r?.[2]||arrivals[q.view])
 }else{
    current=Math.max(0,route.findIndex(a=>a[0]===h));
    const [,id,arrival,kicker,title,copy,hint]=route[current];display(keyMap[id],kicker,title,copy,hint,arrival)
 }
 window.scrollTo(0,0)
}
for(const name of new Set(captures.map(q=>q.name))){
 const title=captures.find(q=>q.name===name).title;
 $('section').add(new Option(name+' · '+title.split('·')[0].trim().slice(0,22),name))
}
for(const m of new Set(captures.map(q=>q.light)))$('weather').add(new Option(timeNames[m]||m,m));
for(const [id,k,arrival,tag,title] of route){
 const b=document.createElement('button');
 b.innerHTML='<img alt=""><small></small><span></span>';
 b.querySelector('img').src=keyMap[k].url;
 b.querySelector('small').textContent=clock(keyMap[k])+'　/　'+(timeNames[keyMap[k].light]||'');
 b.querySelector('span').textContent=title;
 b.onclick=()=>change(id);$('strip').append(b)
}
$('brand').onclick=e=>{e.preventDefault();change('river')};
$('counter').textContent=route.length+' STOPS';
$('section').onchange=$('weather').onchange=filter;
$('range').oninput=e=>$('picture').style.setProperty('--cut',e.target.value+'%');
$('toggle').onclick=()=>compare($('control').hidden);
$('albumMode').onclick=()=>change('atlas');$('walkMode').onclick=()=>change(route[Math.max(0,current)][0]);
function go(delta){change(route[(Math.max(current,0)+delta+route.length)%route.length][0])}
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
addEventListener('keydown',e=>{
 if(e.target.matches('input,select')||e.altKey||e.ctrlKey||e.metaKey||$('walk').hidden)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}
 if(e.key.toLowerCase()==='c')compare($('control').hidden);
});
addEventListener('hashchange',refresh);refresh();
