'use strict';
const route = [
 ['river','meridian/bridge-blue','origin','The old bridge','桥上，刚刚亮灯','风从河口上来。隔着铁栏杆，先看见塔冠一点暖色，再看见河两边次第亮起的窗。沿右手的桥面走到尽头，拐角就是家。','拖动环顾，WASD 行走。途中的椅子可以坐。'],
 ['quay','04/home-gable-gold','willow-quay','Willow Quay','沿河走到柳岸','这里的老房子比沿河的树高不了多少。公寓西翼有一家借阅处，廊子在街角转了个弯。二楼还有人没收走窗台上的花。','朝红砖楼走，绕到面向广场的木廊里。'],
 ['return','04/bridge-home-blue','bridge-home','On the way home','回过头，灯亮了','桥面上只有脚步声。从这里能看见檐灯落在广场上。沿着那片暖色斜穿过去，正好遇到借阅处的蓝门。','朝正前方红砖楼下的亮处走。天气写在门边的黑板上。'],
 ['patio','04/willow-tea-blue','willow-tea','Tea by the river','红伞下的四张桌子','沿河的窗后摆着四盏绿罩灯。在伞下坐一会儿，能看见茶铺里有人等朋友，也能等到河邮车从窗外经过。','走近空椅按 E 坐下。再按 E 起身。'],
 ['littleleaf','13d/willow-cat-close-fair','willow-cat-close','A seat in the sun','柳枝占了我的位置','靠窗那张桌子已经有人先到了。小客人把前爪搁在最暖和的地方，尾巴几乎扫到书角。','按 E 和它打个招呼，看看它会不会回头。夜里十一点再来，它已经困了。'],
 ['returnslot','13d/willow-pip-fair','willow-pip','Just in reach','差一点够得着','还书口比小读者的肩膀高一点。书脊送进去时，书包还挂在背上。','留意还书箱和花箱之间这几步。晴天午后，拐角还有人给花浇水。'],
 ['books','04/foglight-entry-blue','foglight','Books & letters','门前的天气黑板','门前的小黑板每天都换。今天会不会下雨，傍晚的云会不会散，先看一眼，再决定去河边还是留下来读一会儿。','走近黑板按 E。左侧开着的蓝门通往借阅处。'],
 ['lantern','04/foglight-room-blue','foglight-room','Inside Foglight','桥下第二个花箱','登记簿上最早的地址只有这几个字。往里走，矮桌上有一本《河上来信》。靠窗的位置留给慢慢读的人。','往前走两步，靠近柜台按 E 翻登记簿。再往里可以借书或看河邮信口，出门能还书。'],
 ['inkbook','04b/linn-register-fair','linn-register','An address in pencil','还没分到门牌的时候','有人借书，留下一个花箱做地址。往后再翻两页，看看那本书最后送到了没有。','按 E 翻登记簿。等纸落平，再按两次 E。'],
 ['loanhours','04b/linn-leaf-599','linn-leaf','A minute to ten','差一分钟十点','矮桌上还摆着一张借阅时间牌。再等一会儿，一本绿布封面的书就会放在手边。','十点前按 E 看时间。十点后再按 E 借书，接着按 E 读上面的留言。'],
 ['onebook','04b/home27-borrow-fair','home27-borrow','One book','借一本书回家','矮桌上有一本墨绿色的书。以前的借书人压平了一片柳叶，忘了把它带走。','按 E 借《河上来信》。在这一页按 M 回柳岸公寓，走近起居室左墙的书架。还书箱在借阅处门外。'],
 ['studio','04/willow-shop-blue','willow-shop','The Willow Print Room','四扇窗里的一间工作室','印刷机旁边堆着刚压好的纸。右边的台面上，三张河景小版画正在装框。楼上的阳台就是家。','沿墙向左走，灯罩下的蓝门通往楼梯。'],
 ['newpage','13d/willow-print-fair','willow-print','Willow Print','把今天添进旧图册','印坊在装订新版河湾图册。旧版还留着通车前的渡口，去年住在对岸的人常带来补上一页。','按 E 看橱窗底下的那行字。下午再来，另一扇窗边有人翻书。'],
 ['stairs','04/willow-step-blue','willow-step','Linn Steps  /  27','今晚，从楼下回家','走进蓝门，穿过灯下的拱廊，到尽头转弯上楼。亮着灯的那扇窗在二层。','进门直走，右转上楼，走到楼梯尽头再右转。'],
 ['bluekey','14a/home27-notes-fair','home27-notes','Three notes','钥匙和三张便条','住这里的人搬走了，顺手把屋里的事写在三张纸上。第一张说起窗外那棵柠檬，最后一张说起下晚班的路。','按 E 读一张。接着按，读到信箱钥匙旁的那一张。'],
 ['openroom','14a/home27-lounge-blue','home27-lounge','Number 27','河面还有一点光','隔着起居室，能看见铁栏杆外面那条河。朝街的窗子里，桌上的茶和下午放下的时候一样。','从餐桌左手边绕到沙发前，按 E 坐一会儿。旁边小几上的灯能调全屋的光。'],
 ['pressleaf','14a/home27-book-blue','home27-book','Seventeen','第十七页的柳叶','两本旧书悄悄让出了一点地方，刚够塞进一本精装书。楼下借来的《河上来信》就放在这里。','先从借阅处那一站按 E 借书，在同一个游戏页面按 M 回柳岸公寓。走近客厅的书架，按 E 放书，再按一次读信。'],
 ['tidehand','14a/home27-tide-fair','home27-tide','Outer tide','厨房里的两种时间','纸袋是面包亭的，旁边那张是外港潮汐日历。红针回到高处的时候，厨房里的钟已经走了半天多一点。','按 E 读下次满潮与低潮。按 T 拨到傍晚，看看红针。稍向右转能看见纸袋上的歪梨。'],
 ['leaflight','14a/home27-chart-blue','home27-chart','Letters in the sky','走过一整天的铜针','卧室墙上，前两张画的是叶片。最里边的那张也有细细的脉络，沿着它走，最后是一颗红色的星。','按 E 读星图下的小字，再按一次看背面的留言。铜针每二十四小时绕回原处。'],
 ['rainpail','14a/home27-lemon-fair','home27-lemon','Lemon in a pot','替我照顾一下柠檬','午后，茶巾和两只小袜子在晾衣绳上轻轻摆。桶里存了一点水，檐下的花盆却没怎么淋着。','按 E，看绿水壶倾过去。给它几秒钟，泥土会变深。再看那根晾衣绳，雨天只剩夹子。'],
 ['desklight','14a/home27-switch-blue','home27-switch','Leave a light on','给自己留一盏灯','桌上的旧台灯和窗前的纸灯共用一个开关。从河岸回头，能看见它们亮在窗帘之间。','对着台灯按 E 关灯、开灯，第三次跟随总灯。在同一个页面按 M 去旧港桥，转身朝柳岸看。'],
 ['litwindow','14a/home27-home-blue','home27-home','A light on the river','下晚班的路','越过桥上的树和灯，找到楼下那间印坊。往上数一层，绿窗框里有一盏折纸灯。','沿桥往柳岸走，露台会慢慢从树影里露出来。这里单独打开时，家里按此刻的天光亮灯。'],
 ['closingbell','04b/linn-teller-blue','linn-teller','The evening desk','晚班','灯已经亮了。柜台那边坐着一位系绿围巾的老人，身后墙上挂着红色的河邮信箱。','在柜台边按 E，再看一次那行铅笔字。'],
 ['returnbox','04b/linn-ten-1380','linn-ten','Late returns','下了夜班再还','门口的小灯照着借阅时间。书脊朝上，把书放进绿箱里，连同第十七页的柳叶。','按 E 看还书口。想把书还回来，借书后走到门外再按 E。'],
 ['night','04b/linn-nightdesk-1380','linn-nightdesk','After closing','最后一盏灯','夜里十一点。穿过已经熄灯的檐廊，河边那张桌子还留着一盏灯。要还的书放进门外的绿箱子就行。','沿过道走到亮着绿灯的椅子旁。等到出现坐下的提示，按 E 看河。'],
 ['windows','07/upper-old-blue','rosewater','Above Rosewater','楼上是谁家的灯','同一排窗里，一扇还能看见写字台，另一扇已拉上窗帘。再过几个小时，这一排灯只会剩下零星的几盏。','这是从对街高处取的景。进游戏会站在楼下，抬头就能看到。'],
 ['redfront','07c/miette-walk-418','miette-walk','Baking at first light','花箱后的红窗框','刚过七点，白墙映着晨光，檐下已经有一家店亮起两盏小灯。橱窗外挑着一枚小小的麦穗。','绕过街边的桌子，沿着红窗走到麦穗下面。'],
 ['miette','07c/miette-window-452','miette-window','Miette','玻璃后的一篮长棍','莓果挞放在白色高脚盘里，长棍挨着篮沿，一根靠着一根。篮子下面露出一角条纹布。','这间小店可以从街上看。往前走两步，看看三层架子上的牌子。'],
 ['butter','07c/miette-left-430','miette-left','Beurre','中间一层是黄油可颂','上面一层是黑麦，下面一层是葡萄干卷。第一炉刚端上来，纸上已经落了一些酥皮。','滚轮拉近。再看看同一扇窗临近打烊的样子。'],
 ['lastloaf','07c/miette-front-899','miette-front','One minute to three','收摊前一分钟','白盘已经空了。等城里的钟走到下午三点，明早六点再来的小牌子会摆在盘子上。','保持这个位置。正常流速下，城里一分钟差不多是五秒。'],
 ['ovenlight','07c/miette-front-blue','miette-front','Retour à six heures','留一盏灯','架子空了，纸上的面包屑还在。今晚走这条路回家，透过玻璃依然看得清那只篮子。','下一站去河边的 BRIO。那里的店主会和你说两句。'],
 ['morning','07b/brio-466','brio','Brio · 07:46','清早第一炉','带着手提袋的邻居已经排到第三个。黄油刚从西岸送来，木箱还搁在左手的台面上。','绕到队伍旁边，走近柜台，按 E 听听店主说什么。'],
 ['apartment','07b/old-lamp-blue','rosewater','Above the quay','桌上的小灯','浅色灰泥上有一圈很细的挂画线。屋里的桌灯比外面的天早亮了一会儿，窗台上的花盆正好挡住一点光。','从楼下看，楼上这几间房各有自己的灯和家具。'],
 ['close','07b/brio-1380','brio','Back at six','给明天留一筐','灯下只剩一只盖好的篮子。货架已经空了，店主在柜台上留了张牌。','靠近柜台按 E 看歇业牌。按 T 选明天，把时间拖到 07:46，再来看看柜台。'],
 ['lightsaboard','13e/port-boat-visit-blue','port-boat-visit','Last sailing','帮外婆点亮最后两扇窗','这艘小渡船缀着一只红白救生圈。前舱已经亮了三扇窗，船头旁的孩子还差一点才能碰到那只灯。','按 E 点亮船尾，再按一次听孩子说起末班船。没下雨的傍晚，去玛戈餐厅沿街的转角找他们。'],
 ['bouquet','13e/port-flowers-blue','port-flowers','A table by the window','花束留在门外','街边的桌上已经摆好杯子。来早了的人抱着一束花，站在能看见街口的那扇窗旁边。','往餐厅门口走，里边的黑板上写着今晚的菜单。天晴时，傍晚六点半左右能在窗外遇见他。'],
 ['hotel','09b/inn-front-blue','inn-front','Margot','街角晚餐','街角的绿雨棚下面，客人陆续坐定。后厨的铜锅还挂在灯光照得到的地方。','从招牌下的双门进去，往里走到手写菜牌。'],
 ['dinner','09b/inn-pair-blue','margot','For two','还有一份梨挞','厨房旁边坐了两对客人。邻桌那位比他的同伴晚一点举杯。','从双门进去，走到右前方柜台旁，按 E 看当天的手写菜单。'],
 ['supper','09b/inn-late-1401','inn-late','After hours','今晚最后一桌','厨房还留着一盏灯。坐在那幅帆船画下的客人，又续了一杯茶。','回到门口，面朝店内往左转，沿地毯上二楼。'],
 ['twojourneys','13d/willow-map-2380','willow-map','A map for two','把地图摊在下午茶旁边','朋友来了。地图摊开了好一阵，他们还没决定明天往哪边走。原来坐进靠窗的这个角落，河就一直在眼前。','现在可以在旁边坐一会儿。换个时间再来，客人会把地图带走。'],
 ['hotelroom','09b/inn-tea-blue','inn-tea','Aurora','要赶船的话','柜台后那面钟快了两分钟。寄放的旧箱子上，船票已经一张叠着一张。','走到柜台前按 E，或者顺着灯光去凸窗。'],
 ['vacancy','09/inn-third-1380','inn-third','Table no. 3','留给谁的位置','茶室的吊灯熄了，凸窗里还有一盏台灯亮着。桌上只有一张旧港的明信片。','按 E 翻到背面。再按 E、Esc 或移动就会放回去。'],
 ['innbook','09b/inn-room-blue','inn-room','Room 03','三楼那间房','转过身就能看见河。有人把留言簿摊在写字台上，记下第三次住进这里的早晨。','靠近写字台按 E。读过二楼那张明信片，再来看这一页。'],
 ['dimlamp','09/inn-terrace-1438','inn-terrace','Willow 27','再找一次那盏灯','临近午夜，沿街的店铺都暗了。两棵树中间，那扇凸窗刚好还看得见。','往北看，滚轮拉近，找到灯罩上的褶子。'],
 ['hatch','13c/margot-cart-fair','margot-taking','Twice a day','一天两趟','玛戈在侧门留了扇小窗。门旁写着两个送货时间，早上十点二十五分，下午四点二十七分。','按 E 读收货牌。看一会儿车斗，再跟着穿蓝衣的人走到厨房侧门。'],
 ['fruitbox','13c/pier-load-fair','pier-load','Before lunch','橙子从拐角来','木筐上印着餐馆的名字。绕过红伞，收货窗就在拐角。空着手回去的人路过车斗，又弯下腰。','在拐角等一会儿，沿红伞下的人行道就能到玛戈。'],
 ['summershower','13c/pier-kid-rain','pier-kid','Under one umbrella','雨伞偏向孩子那一边','雨落到旧车道的银线上。桌子上的椅子一把把倒扣着，绿篷下却还有人在续杯。','沿着旧车道往南看，等一大一小共一把伞走过来。'],
 ['dryseat','13a/pier-close-1026','pier-close','After the shower','先把椅背擦干','桌边又多了一瓶花。店员手里的布有一道红条，刚擦过的椅背还湿着。','看完后沿着绿色的窗框往前走，走近空位按 E 坐下。'],
 ['tarts','13c/margot-pear-fair','margot-pear','Two pear tarts','梨挞还热着','浅盘里的梨挞刚端上来。一个人伸手比划，另一个人收回了端杯的手，等他说完。','留在这里，按 T 把时间拨到晚饭时分，看看桌上换了什么。'],
 ['candle','13c/margot-supper-blue','margot-supper','At seven','河边第一盏桌灯','站在街口，只看得见绿篷底下一圈小小的暖光。走到桌边才发现，灯下还摆着两盘热菜。','等到夜里十点三十五分，露台的最后几盏桌灯也熄了。'],
 ['firstarch','04d/span-approach-blue','bridge','Under the white elms','水面上有一个金环','每晚从柳岸回来，总能看见白榆长桥在水上画了半个圈。风小的时候，河水会替它补完另一半。','按 W 从中间的桥孔穿过去。想看仔细一点，按住 X 慢飞。按 F 回桥上。'],
 ['underelm','04d/span-view-gold','bridge','Light on brick','砖缝间的夕阳','河面还亮着，石拱下先入了夜。一条一条的水光从拱脚往上爬。','拖动抬头看砖券，按住 S 慢慢退出桥孔，或按 F 返回桥面。'],
 ['reversebank','04d/span-old-blue','bridge','Back towards Linn','回望来时的岸','换一头望过去，对岸三层高的老屋挤在树影中。这边的灯刚亮，那边已经有人拉上窗帘。','按 A、D 横移，穿出桥洞再升高。回到桥上可以沿路步行。'],
 ['chessnight','13c/clock-lamp-blue','clock-lamp','At the chess table','还差一步棋','街灯刚亮，有人摊开棋谱。那匹马已经被捏在手里好一会儿了。','走到棋桌旁按 E，再往里走，树丛后面是报时池。'],
 ['twominutes','13a/clock-etch-fair','clock-etch','By bridge time','两根分针','报时池旁边有一张普通的木长椅。扶手内侧嵌着一块小铜牌，日子久了，刻字几乎看不清了。','按两次 E 读铜牌，略微退后就能坐下。'],
 ['wren','13c/clock-wren-blue','clock-wren','Bridge time','晚两分钟的橱窗','黄铜摆锤荡回来，楼上和楼下的分针始终隔着两小格。玻璃后的便条上沾了一滴钟油。','面前按 E 对一次表。再按一次，看看修表师的便条。'],
 ['watersteps','12b/steps-descent-fair','steps-descent','Linn steps','回到水面上','向北数到第二只救生圈，转下石阶。站在桥上几乎看不见的两只铁环，在这里伸手就能摸到。','沿扶手下到最低一级，朝右转，按 E 看看系船环。'],
 ['railbird','13c/gull-wing-fair','gull-wing','A place on the rail','今天这段栏杆归它','水边升起一道白影，在桥和石阶之间转了个弯。栏杆上的那只还没打算走。','站一会儿，等水鸟低低地飞过来。'],
 ['linnblue','12b/steps-spire-blue','steps-spire','The third landing','塔在水里又长了一截','到第三道石阶，河面忽然安静下来。路上刚亮灯，金塔的轮廓还很深。','回头上台阶，沿河往北走，靠近 WILLOW 渡口按 E 乘船。'],
 ['dunelight','11b/dune-promenade-blue','dune-promenade','Dune landing','灯光落在木头上','木板路离水面只差一小截。沿着铜线走几步，回头能看见上层步道的灯。','从木板路走近写着 DUNE 的水尺，按 E 看看当年的水位。'],
 ['dunetea','11b/dune-tea-fair','dune-tea','By the water','河边还有半张长椅','午饭后有人带着杯子来这里，坐到河风吹凉了茶。','从茶架旁绕过去，靠近空着的半边长椅，按 E 坐下。'],
 ['willowbend','12/willow-quay-fair','towpath','The river bend','柳岸的名字','这边的砖路总比对街凉快一点。沿着柳树走，河就慢慢拐向西边了。','先朝河边走，再顺着栏杆往北。'],
 ['arcroad','12c/elm-arch-fair','elm-arch','Under the elms','白榆下的长街','红砖已经走完了。白榆的枝条从街两侧伸过来，在头顶碰到了一起。','沿右边的人行道走，留意树池旁那道红色。'],
 ['dawnroll','13d/pale-read-blue','pale-read','Pale Quay · 09','旧港的九秒','桥上第一辆车过了两道接缝。早饭铺碰了两下碗，渡船才响铃。九秒钟里，一天已经开始了。','按 O 开声音，按 E 试听。听完向右挪两步，找洛温聊聊。拿到一份后在同一局按 M 回柳岸公寓，在台灯旁按 E 重听。'],
 ['rowandesk','13d/pale-desk-blue','pale-desk','The keeper','她认得那两声碗响','洛温习惯在纸上写下谁把声音带来。装订孔旁边留了一小块空白，给后来认出它的人。','按 E 打招呼。向左就是玻璃盘，正中黄铜管前还能读三张藏品卡。午休和晚间，桌上留着值班时间。'],
 ['cicli','12c/elm-mark-fair','elm-mark','Two ways','留给自行车的路','地上有两枚白色的车轮。榆树和屋檐之间留出的空隙，刚好够两辆车擦肩而过。','在车道旁能遇见推车回家的人。走进右边的 PORTSIDE，可以亲手拨动一只车轮。'],
 ['portside','12c/portside-front-blue','portside-front','Portside','车铺的灯还亮着','店主下了班，打气筒还留在门里。工具都挂回了墙上，桌角用夹子压了一张纸。','沿两扇橱窗之间的门进去，走近修理台，按 E 读一下纸条。'],
 ['tyre','12c/portside-rim-fair','portside-rim','The yellow bicycle','拨一下前轮','这辆鹅黄色的车还在架上。轮子转起来，两枚琥珀色反光片就从车叉后面交替闪过。','按 E 拨动车轮，往后退一步，等它自己慢慢停下。'],
 ['nearside','12c/elm-landing-fair','elm-landing','Lunch by the river','他们坐在树下喝茶','穿过车铺前的两道旧轨，河边有张长椅。两位街坊把杯子放在手边，坐着看水。','顺着水边往前走一小段，还有一张空长椅。'],
 ['leaves','12/elm-sun-gold','elm-sun','Looking up','一小块傍晚','树枝中间的天，像一条细细的河。在路口会突然宽起来。','拖动画面，把暮色留在树梢上。'],
 ['goldcourt','12/lime-court-fair','lime-court','The forecourt','在塔下换一列树','枝叶都齐齐整整地收了边。到了这里，扇形的石板路又露了出来。','往门厅走，也可以坐在树池边看一会儿。'],
 ['city','02/sapphire-wet','city','Sapphire Avenue','阵雨停在新城','大道上还留着一层浅水。沿着轻轨望过去，铜色的塔夹在楼与楼之间。右手的咖啡馆已经把桌子摆回了檐下。','沿右侧人行道向前走，越过咖啡馆就到研究所。'],
 ['lunchhour','13c/linn-tart-fair','linn-tart','A fig tart','空出来的一刻钟','地图上有一条弯弯的蓝线。树荫挪过来了一点，左边的人还在想，怎么腾出手来撕开纸托。','下午两点一刻到六点，走到看地图的人坐过的位置，按 E 坐下。'],
 ['inbloom','13b/linn-stems-fair','linn-stems','Three buckets','沿街走，闻到一阵花香','这里的花从西岸坐早班船来。快关店时，最后几枝晚香被挑了出来，剪短，裹上牛皮纸。','早八点到晚七点，走到花桶前按 E 问花。收摊以后再问，有人留了一张字条。'],
 ['homeflowers','13b/linn-gift-blue','linn-gift','For Willow 27','有人记得你的门牌号','咖啡窗边摆着一束花。牛皮纸底下压了张小卡片，写的是你这两天才开始用的那个地址。','晚上七点到十一点，按 E 取花。同一局回到 27 号，从窗边椅背后按 E 看花。'],
 ['morrow','02/sapphire-cafe-blue','sapphire-cafe','Morrow Coffee','街角最后一桌','Morrow 把灯开到晚上十一点。窗内是木吧台和瓷杯，窗外的树旁有张空桌。','试试在不同时间再来一趟。'],
 ['sharedmap','13e/blue-read-blue','blue-read','An unhurried evening','一张地图，一块无花果挞','米拉把河湾图摊在膝上，阿洛留着最后一小块挞。往桥上走能早一点到家，沿河走又更凉快些。','向后转，就是对面分着吃梨挞的两个人。下张可以看见阵雨里的同一个路口。'],
 ['onepage','13e/blue-coffee-rain','blue-coffee','One more page','雨来之前还有一页','读报的客人赶在雨前，从树下换到了棚里。最靠街的椅背也收进了檐下，雨沿着椅子外面的石板落下来。','在长椅边按 E 坐下。看向咖啡窗，留意桌角和雨篷边沿。'],
 ['sapphire','02/sapphire-door-blue','sapphire','Linn Research','有人刚下班','穿过门厅向上看，左边的会议室已经熄灯，右边的阅览室还开着。研究所旁的四个店面也各有作息。','从中间的双扇门进入，靠近接待台按 E。'],
 ['linn','02/sapphire-lobby-fair','sapphire-lobby','The institute','走入门廊','从树影里抬头便能认出 SAPPHIRE。进门后看左边的接待台，问问去哪里看小卫星。','大厅可以步行进入。这里的两樘电梯暂时只作陈设。'],
 ['pram','13b/plaza-crossing-fair','plaza-crossing','A family outing','把小车从水边推过去','姐姐走几步就回头。喷泉另一边，两个同事也正往这边来，一个人手里还拿着一张图。','沿着石缝往塔里走，门口有人领着孩子认地上的年线。'],
 ['threeroofs','13b/plaza-postcard-blue','plaza-postcard','Three roofs','还没封顶时画的塔','西侧长凳后面挂着一张旧画。三个屋顶那么不一样，倒让人想看看当年那群小孩子如今住在哪里。','走近按两次 E。雨天这里也坐得下三个人。'],
 ['lending','meridian/street-bay-blue','street-bay','After hours','街角的阅览窗','从檐下看二楼。灯照见一排木书架，再沿街走几步，就能看见转角的长椅。','站在人行道上向左上方看。想看书架后面那排窗，按 F 起飞，空格升高。'],
 ['slowtea','meridian/formia-tea-blue','plaza','Tea on the balcony','还剩半杯茶','东边的 Formia 比金塔矮得多。沿着三段楼顶，一户人家搭了遮篷，另一户摆着折椅和小桌。','从金塔前庭起飞。拖动看看邻近的楼，按 F 回到地面。'],
 ['letters','meridian/formia-front-blue','formia-front','Letters at home','回家先看信箱','沿着窗框向下看，住户门边的灯刚好照着一排信箱。门厅另一边是靠窗的沙发。','这里是私人公寓，只能从街上看。沿外墙转过楼角去看看书架。'],
 ['hall','meridian/plaza-blue','plaza','Meridian','金塔前庭','抬头看，高处的亮窗一直排到天边。路灯、檐下的筒灯和零星亮着的房间，让人能辨认楼下的入口。','沿正中的步道走进门厅。按 M 可以查看地图。'],
 ['arbor','03d/arbor-porch-blue','arbor-porch','The seed library','三粒种子','西庭的窄窗里，木抽屉一直排到吊灯下。借种子的人只要记得，来年多收的那一把也有人想种。','走到最下面一排纸袋前，按 E 看回信。'],
 ['seedmail','03d/arbor-fold-gold','arbor-fold','Pressed in a letter','信里夹了一朵蓝花','夹在纸袋里的这封回信，来自一户连院子都没有的人家。','按 E 拉起回信，再按一次放回去。在北缝读过花签，回来看纸袋。'],
 ['citrustag','03d/arbor-letter-rain','arbor-letter','A branch from home','从镜湖来的一截树枝','几年前路上颠得厉害，叶子掉了大半。如今长椅晒不到太阳了。','对着木牌按 E。去镜湖看过阿尔玛的树，再回来看这块牌子。'],
 ['eveningsit','03d/arbor-bench-blue','arbor-bench','Under the oranges','橙树下的空位','长椅朝着街面。在这里等人，能看见整条街变暗，街灯亮起来。','按 E 坐下，转头看看街口。再按 E 起身。'],
 ['acrossarbor','07d/west-mews-blue','west-mews','Across the way','等对街的人回家','从橙树下转身看街对面。树后有一扇窗亮了，隔壁还拉着帘。天再晚一点，两边的灯也会慢慢熄。','按 E 坐下。想看更晚的街道，按 T 拖动时间轴到深夜，或者按 L 等下一段天光。'],
 ['crossafter','07d/west-cross-rain','west-cross','After the crossing','雨过斑马线','过街以后，檐灯照得见雨丝。沿着树往北，两栋楼之间刚好有一条缝，可以看见后排人家的灯。','沿着人行道往北走。路口背后是金塔的西庭。'],
 ['quietfront','07d/west-junction-blue','west-junction','On the bend','街角最后一扇窗','朝人行道的窗有的亮了一半。房子的另一面向着背街，天黑以后更安静。','在转角左右走几步，看看窗后柜子和帘子的远近。按 M 可以标记金塔前庭。'],
 ['firstflight','03d/solar-vases-blue','solar-vases','North window','朝北开的花','星航客轮头班出发时，送行的人把花留在了地面。三只瓶子，朝着同一片天空。','按 E 看字条。退到檐下，按 L 换个时间，留意窗上的指针。'],
 ['papercase','03d/passage-scroll-blue','passage-scroll','Out on loan','一卷没放回去的纸','沿着窗下的灯走，能从一排排纸筒里找到白榆长桥的名字。','按 E 看借阅单。去 PALE QUAY 的潮汐档案室听过旧录音，再回来看看。'],
 ['tideneedle','03d/passage-graph-blue','passage-graph','The second trough','第二个低谷','红线落下去两次。旧港那天的第一艘船，在第二个低谷靠岸。','按 E 让笔沿红线走一遍。可以中途按 E 停住，再按一次从头走。'],
 ['backlights','03d/podium-lane-blue','podium-lane','Round to the east','沿灯向东','从橙树绕到塔背后，三组檐灯顺着北巷一直亮到转角。抬头就能从背面认出东廊的路牌。','从西口沿巷往东走，在路尽头右拐，沿东廊走回前庭。'],
 ['narrowblue','03c/podium-reverse-blue','podium-reverse','One more turning','再拐一个弯','北巷里的风比大街上小。走到这根石柱前，一侧是邻楼透出的一线天，另一侧是还开着门的东廊。','走到柱子前，顺着地上的黄铜线往左，沿东廊往南逛。按 M 可以标记金塔前庭。'],
 ['lookbetween','03c/podium-joint-fair','podium-joint','Above the corner','一线天','从东廊拐出来，檐口和隔壁的窗子之间，刚好能望见下一条街。','拖动画面向上看，再退两步看看立柱上的铜线。'],
 ['south','06b/steps-sign-blue','steps-sign','Meridian · South','铜线穿过了门','脚下的铜线从前庭圆心一直伸进门里。门檐够高，容得下雨天赶来避雨的人，也容得下停下来看天的人。','从三组敞开的门里任选一组。走到正中看脚下的刻度。'],
 ['clock','05/lobby-fair','meridian-lobby','One floor for all','四十七个夜晚','钟下有三樘电梯，右边立着一块刻了四十七道痕的石碑。顺着地上的两条铜线看过去，柜台上摊着前一位访客写过的本子。','靠近接待台按 E 留言。想歇一会儿，可以坐在旧锚旁。'],
 ['post','05/meridian-post-blue','meridian-post','Letters upstairs','有人落下今天的报纸','一排排的铜格在廊下亮起来。有一格还夹着今天的报纸，露出几行有关旧港小学的消息。','沿信箱找露出的报纸。返回门厅，走到钟下按 E 上 148 层。'],
 ['passage','06/east-arcade-rain','east-arcade','A covered walk','雨里绕个弯','从住户信箱旁出来，玻璃廊有几张能等雨停的长椅。雨再大一点也可以沿着屋檐走到下一条街。','正前方拐向左边。走到东廊招牌下，再沿檐柱往前。'],
 ['letterhome','13c/east-homeward-blue','east-homeward','Last collection','去赶夜航的信','去外环的最后一班夜航，收件到十点零八分。木格旁边，有人把一枚压平的花瓣夹在告示下。','在木格旁按 E，看看哪种花可以寄走。'],
 ['waiting','13c/east-family-rain','east-family','Waiting room','雨落在诊所的窗外','等叫号的时候，孩子从书里翻出一张卡，递给身边的大人看。','沿着窗往前走。拐角有人在挑花，再往前是那两张淋不到雨的小桌。'],
 ['opal','06/east-opal-blue','east-opal','Opal · Breakfast club','靠门的那张桌子','快到晚饭时间，早餐店还开着。老板说有人喜欢晚上吃早餐，于是把营业时间一口气延到了十一点。','进门靠近磨豆机看纸条，也可以坐在门外看人来人往。'],
 ['vale','06/east-vale-blue','east-vale','Vale · Floral studio','不卖的那种花','店主把今天的花卡夹在第一层架子边。最后一行没有价格，只有一幅手绘的小艇。','店已经打烊了。按 T 选第二天午后，进门按 E 读白花那张卡。'],
 ['council','06/east-board-blue','east-board','Tidal council','湖边该留几盏灯','有居民提议给湖边加灯。公告板上排满了用图钉固定的小纸条，背面还写着另一种意见。','走进前厅看公告。往北是托儿所，孩子们在窗边挂了三只纸鸢。'],
 ['end','06/east-late-1257','east-length','The walk at night','一半的窗暗下来','晚八点半以后，面包房和花店歇了业，咖啡、书报和收信的地方还亮着。要是从这里回家，就向南找那条通往大厅的连廊。','入场从东廊南端向北看。回门厅可以按 M 选观光梯。'],
 ['doors','06b/courtyard-24-blue','courtyard-24','After hours','街对面的 24 号','咖啡店对面有两盏很低的门灯。回家的路朝北拐，沿着树影走五十来米，提着袋子的人从 16 号门前经过。','沿人行道向北走到 16 号。这里是私人住宅，可以在树下歇一会儿。'],
 ['lastpavement','13c/school-paving-2380','school-paving','School Street','最后一段人行道','从写字楼转角往北，路边出现了一座自行车棚，几辆车还在等主人。再往前，就是放学时要过的斑马线。','顺着树荫走，过街去车棚。再往前绕过左侧联排，能看见球场。'],
 ['hop','13c/court-hop-490','court-hop','Before the bell','格子里的晨光','八点十分。球场上已经有人了，地上的粉笔格也没空着。等早课铃响完，再来找围网上那件红外套。','从球场朝车棚走。赶早课的学生只在八点十分到八点半这二十分钟里经过。'],
 ['umbrellas','13c/school-umbrella-940','school-umbrella','On the way home','同一条回家路','三点四十。两个孩子举着伞走过路口，来取车的人在车棚底下多留了一会儿。','在这条路上等他们迎面走来。第二天同一个时候，球场又热闹了。'],
 ['afterschool','13c/court-shot-fair','court-shot','After school','还差一个球','中午球场空出来了，围网上还挂着一件红外套。罚球线旁，篮球落地弹了几下。','朝罚球线迈一步，按 E 投篮。跟过去，等球落稳了再按 E 捡回。'],
 ['lightsout','13c/class-jar-blue','class-jar','After hours','还有两间教室亮着','教室里没了人。纸鸟悬在灯下，早上摆在窗边的叶子还在原来的地方。','走到门边按 E，看看周三放学后要去哪一家。'],
 ['jamclub','13c/school-chime-fair','school-chime','JAM CLUB','黑板上的约定','周三下午三点半，花园路 8 号。走近才知道这回该带什么。','走近门边写着 JAM CLUB 的小黑板，按 E 看看。按 M 选北缝 · 花园路。'],
 ['laneeight','11b/seam-eight-blue','seam-eight','Eight, Garden Lane','从走廊就闻到苹果香','廊灯先亮起来。走到门口，从窄窄的走廊能一直看到后院。','沿着地毯进去，穿过饭桌右边的空隙，出后门看秋千。'],
 ['moretea','11b/seam-meal-blue','seam-meal','Room for one more','来得正好','Rhea 把一锅果酱端上了桌。Esme 听她讲刚刚那一锅要煮多久。桌上还有一张写了一半的方子。','往前几步，在长桌靠走廊一侧按 E 坐下。起身后绕到另一侧，可以读食谱。'],
 ['breadjar','11/seam-jam-fair','seam-jam','The jam exchange','拿果酱换面包','Rhea 在六人桌上摊开了食谱，锅里的果酱刚刚离火。送到桥那头去，还能赶上今天的面包。','按 E 看食谱，再按 E 带一罐。留在同一次游戏里，按 M 去河边小径，到 BRIO 换一条面包，再回 8 号。'],
 ['linenwind','11/seam-hands-fair','seam-hands','A little white whale','一阵风会带来白鲸','Odel 捏着被单的一角。隔壁又多牵了半根绳，留给下班晚的邻居。','站在篮子边按 E。想看阵雨里的晾衣绳，翻到下一张，再从那里进游戏。'],
 ['windgone','11/seam-air-rain','seam-air','After the wash','绳上只剩木夹子','风从小路那头拐过来，白床单已经收进屋里了。这会儿能从两条晾衣绳之间望到屋后的树。','这是同一片晾衣场。想看见床单，回到上一张，在晴天进游戏。'],
 ['timepieces','13c/seam-byron-gold','seam-byron','The third watch','三只表的时间','马路对面的 7 号，Byron 坐在门廊下。木匣上有三只旧表，只有一只停着。','走到木匣旁按 E，问问停着的那一只。'],
 ['seedcommon','11b/seed-rows-fair','seed-rows','Seed Common','沿路认三种花','蓝星铃、珊瑚鸢、日晷花。原来温室里的小种子已经被送到了这个街区。','沿菜园中间的小路找三种花签。读完后，回南门旁的工具棚看看借用单。'],
 ['sundial','11b/field-near-fair','field-near','Seedlings','窗台朝东的话','小苗分成几格。戴着草帽的人正沿着花圃松土。看见木箱上那张手写的小标签了吗？','按 E 看标签背后的话。走到路尽头的小棚旁，看看下雨以前工具都放在哪儿。'],
 ['seedwind','11b/field-grain-fair','field-grain','Below the wind','走到麦穗那么高的地方','往北几步，柏树和屋顶一道低了下去。隔着成片的麦子，能看见天上的白云。','顺着垄沟走一小段。按 M 去北缝小站，可以回头认一认城里的几座塔。'],
 ['orchardlight','11/seed-apple-fair','seed-apple','The apple trees','苹果园里的一阵凉风','从菜园的另一扇门出去，过了田埂，草上都是树荫。','沿树行向房子那头走，在果园南侧找一只木筐。'],
 ['firstsix','11/halt-story-blue','halt-story','The first six','回空车里的六个人','第一班车的单子写着“回空”。第二天，时刻表上就有了北缝。','靠近铜牌，按两次 E 看看最早的报站。旁边有一张可以坐下的长椅。'],
 ['southseat','11b/halt-seat-gold','halt-rest','South bench','站台尽头的长椅','坐下后，金塔恰好从麦田上方升起来。有一小会儿，玻璃上还留着太阳的颜色，下面几条街已经开始亮灯了。','进游戏后站在椅子前，按 E 坐下就是这个角度。再按一次起身，走回有顶的那一边。'],
 ['lastawning','11b/halt-porch-rain','halt-porch','Rain over Meridian','在雨棚下等一会儿','雨水顺着木檐落下来，田野对面的塔楼一会儿看得清，一会儿又藏起来了。','往前走几步就出雨棚了。按 T 换到傍晚，看看同一个方向的金塔。'],
 ['lakecanvas','13b/lake-painting-fair','lake-painting','A smaller shadow','倒影也小一截','画架前的孩子正用指尖数着湖里的水鸟。颜料还没干，草丛里又钻出来一只。','按 E 帮忙数一数。再往画布上看，会多一只小鸟。'],
 ['lakeblanket','13b/lake-lunch-fair','lake-lunch','A spare stool','留给路过的人的黄凳子','格子布的另一头搁着柳条篮。壶里是茉莉花茶。有人在找绕湖一圈的路。','按 E 坐一坐，或者沿水边走近那丛芦苇。'],
 ['lakebend','08b/sedge-bend-fair','sedge-bend','Under the poplars','草一直长到水里','走过画架，沿湖朝船屋走。岸边一簇一簇的香蒲在水里站着，细小的白花从脚下冒出来。','向左沿岸走三十来米，再低头看看草丛。'],
 ['twoheads','08b/sedge-pair-fair','sedge-pair','Two perches','等它飞到另一根上','褐色的两根香蒲之间，蓝蜻蜓走的那条路高出草尖一点，回来的路又稍微靠近岸边。','在这里停十二秒。它会从左到右，再飞回来。'],
 ['darter','08b/sedge-point-fair','sedge-point','A small blue visitor','翅膀透得过光','停着的时候，翅膀也在轻轻地动。蓝色的腹部上，一节一节扣着小小的黑环。','等它停下来。滚轮拉远，可以看到第二根香蒲。'],
 ['darterrain','08b/sedge-pair-rain','sedge-pair','After it took shelter','雨替它落了下来','午后的阵雨来了。刚才落脚的两根香蒲还在，再等也不见它飞回来。','沿水边往西，船屋的长廊可以躲雨。'],
 ['sedgecity','08b/sedge-song-blue','sedge-song','The lanterns across the water','对岸的窗开始亮了','快入夜，水边安静下来。一道道细长的灯影，一直往这边伸。','从这里抬头看一眼，再沿湖往船屋走。'],
 ['lakewalk','08/skiff-city-fair','skiff-city','Mirror Lake','又看见刚才那座塔','在南门前仰头看不到塔顶。换到湖的另一边，整座塔刚好装进木檐和栏杆之间。','稍向右看，顺着木栈台下坡就能借艇。沿有顶的长廊往右走四十来米，能找到登记簿。'],
 ['friends','10b/skiff-friends-fair','skiff-friends','One more cup','一块儿来的','长凳上多了两只小杯子。两个人都背对着草地，一起看着湖。','顺着木廊往右前方走几步，靠近花盆旁的空长椅，按 E 坐下。'],
 ['rainbook','13e/port-north-walk-rain','port-north-walk','A dry book','把书护在伞下','一只手撑伞，另一只手把书抱在怀里。刚才看风景的人还等在画棚下。','沿碎石路慢慢走。另一段湖岸上有人拎着包，伞是深绿色的。'],
 ['rainwait','09b/skiff-wait-rain','skiff-wait','Summer shower','等这阵雨过去','几个人从环湖小路跑过来躲雨。长凳上的书还扣着，草帽的主人去哪儿了呢？','在靠背长椅前按 E 坐下，T 可以查天气、挑一个傍晚。'],
 ['boatbook','09b/skiff-papers-blue','skiff-papers','Last launch','第一位借船的人','名字是第一位借它出湖的人起的。铜筹已经磨圆了边，纸上还看得出好几个人的笔迹。','按 E 读登记簿。小艇 06:00 开借，19:45 收桨，遇雷雨停航。'],
 ['mirror','08/ride-astern-gold','skiff-launch','MINNOW  /  01','把桨放进晚霞里','从船尾望过去，飞行器划过塔尖。停一会儿，水面又把整座城接了回来。','进入游戏后按 E 解缆。W / S 划桨，A / D 转向，V 看船头，E 返航。'],
 ['bow','08/ride-bow-gold','skiff-launch','Row into the light','听一会儿湖水','船头朝着城里的灯，旧港和老街藏在右岸的树后。下次可以从另一边绕过芦苇岛。','O 开声音，E 解缆。滑出栈台后按 W 划桨，V 换到船头。听听哪支桨先碰到水。'],
 ['bluehour','09b/ride-astern-blue','skiff-launch','19.29','桨尖的星球','日落以后，先是塔顶，再是湖面，慢慢浮出一条金线。等波纹散开，水底还有半个星球。','按 E 离岸，往前划一会儿，V 看船头。19:45 开始自动返航，按 E 可以直接靠岸。'],
 ['truck','10/farm-cart-316','farm-cart','05.16','还有两分钟','谷仓的门开了一条缝。小车装满了第一批货，车灯开着，院子里还是深蓝色。','等到 05:18 看它开出院子。路上遇见你，它会升高让行。'],
 ['milk','10/farm-crossing-350','farm-crossing','Old quay','谁比面包师起得早','沿着湖边的小路绕了半圈，那辆小车正从旧港桥上经过。','朝老街的方向看。05:56 到 06:16，车会停在面包亭背后。'],
 ['orchard','10/farm-honesty-fair','farm-honesty','Help yourself','一只长得像飞船的梨','摊位上没有价目表。花瓶旁的铜罐里，有人放了几枚小小的铜筹。','在左边按 E 挑一只梨。往右挪两步可以看铜罐。'],
 ['school','10/farm-school-fair','farm-school','Fridays','小葱不算','两排种植床里有一块空着。棉绳系得很整齐，泥土也已经翻过了。','站在牌子前按 E。沿着中间的小路往西走，左边是装箱台。'],
 ['boxes','10/farm-shelves-330','farm-shelves','First delivery','第一车送到哪里','木箱按去处分好，底下压了一张铅笔画。相同的歪梨标记，刚才在小车上也见过。','按 E 读单子。要看筐底的画，再往西走几步。'],
 ['drawing','10/farm-drawing-734','farm-honesty','For tomorrow','它有一扇舷窗','一幅画从西岸传到了旧港。它会在你走过这段路以后，留在柜台下面。','从摊位拿梨，按 M 去河边小径。早六点到下午三点找 BRIO 面包师，按 E。游戏里过一刻钟再看黄油箱下面。'],
 ['gardenhouse','10b/farm-house-blue','farm-house','17  /  Sunnybank','睡醒就来','门廊亮着，阁楼还有扇窗没关灯。门外的木牌约了个没有钟点的周六。','走到信箱前读木牌，沿石板路进去，可以坐在门廊下。'],
 ['cupboard','10b/farm-kitchen-blue','farm-kitchen','Seventeen','窗台上有只猫','几只梨排在晾干的茶巾上。厨房里点了灯，窗外有只猫守着。','向右挪一步，按 E 看长椅旁的茶杯。'],
 ['frontstep','10b/farm-porch-blue','farm-porch','After supper','长椅还空着一半','十七号门口有人在喝茶。抬头看，两座老虎窗，亮了一扇。','走到长椅靠门的一侧按 E 坐下。靠近小木墩可以看茶杯。'],
 ['pearcheck','10b/farm-pick-fair','farm-pick','Half a turn','今天熟了没有','木梯架在第一棵梨树下。抬起手，轻轻转一下，果子还不愿意下来。','走到两人中间读梨筐上的字。沿着树行往里走，能一直走到另一头。'],
 ['wheat','10b/farm-rows-gold','farm-rows','West fields','麦田尽头的金塔','麦穗顺着风倒向一边。远处的塔已经开始亮了，身边还能听见风。','转身就能走进田里。H 隐藏界面，P 拍照。'],
 ['farmsky','10/farm-turn-fair','farm-turn','Meridian  /  West','从窗边找梨园','同一扇南窗，往西看一点。湖水的右边是白杨，三条细白线是刚去过的玻璃棚。','滚轮推近。往左转回旧港，或绕环景厅走一圈。'],
 ['view','14b/south-window-fair','glass','Floor 148','从北岸望回家','换到第二天中午，站在环景厅朝南的玻璃前。可以绕着窗子走一圈，望回旧港，再去看北面的草原。','按 E 靠在窗边找旧港桥。'],
 ['sill','14b/glass-bay-fair','glass-bay','Names on the sill','桥在第一个箭头上面','从左到右，旧港桥、镜湖、晴棚。刚走过的路，站在这里一眼就能认出来。','按 E 靠近窗台。按 1 去桥头，按 4 回到南窗，再看一眼铜字。'],
 ['goldfish','14b/glass-pair-fair','glass-pair','Two seconds later','小的那条慢两秒','拉克收了一点线，窗外那条金属鳐就抬起了翅膀。父亲一直在看更远一点的地方。他在等小的那条。','看它们各自拐个弯。午后和傍晚都能碰见这对父女。'],
 ['drum','14b/glass-reel-fair','glass-reel','Brass and silk','拉克的线轴','小小一排黄铜线轮托在两只手上。手腕略微一转，鳐的翅尖就亮了一下。','绕到身后看，能同时看见两条鳐。'],
 ['boatwatch','14b/glass-horizon-gold','glass-horizon','From the west window','指给你看','夕阳还没落下去，西窗的玻璃里全是杏色。有人指给孩子看，水上那只小小的船。','沿窗慢慢走。离开这扇窗，往北能找到长桌。'],
 ['longdesk','14b/glass-night-blue','glass-night','Four places taken','四个人各想各的事','一位在看潮报，一位等水彩干，另一位算着小卫星什么时候经过。还有一位刚从楼下上来。','沿桌边走到铜壶前，给自己倒杯茶。'],
 ['mint','14b/glass-raise-blue','glass-raise','Mint from Sunnybank','薄荷还在杯底打转','水壶下的白瓷杯很小。要是把它翻过来，可以看见晴棚十七号的印章。','按 E 倒茶，等两秒再按 E 端起。沿长桌靠厅内的一边走，找紫外套对面的空椅。'],
 ['fourteen','14b/glass-office-seat-blue','glass-office-seat','One window on fourteen','十四楼那间办公室','对面的人也在喝茶。过桥的时候，你也许见过她说的那扇窗。','按 E 坐下，听她说完。自己带来的茶会出现在桌上，低头就能看见。'],
 ['skyshade','meridian/brass-sill-fair','plaza','Shade above the river','在空中乘凉','飞到临河的桦树旁，阳光刚好越过树梢。再绕过塔身，会看见两张书桌。','这里从空中进入。拖动环顾，空格升高，按住 Ctrl 下降。F 回金塔前庭。'],
 ['aftersix','meridian/brass-table-blue','plaza','The shared shelf','两盏灯，一架书','下班后把杯子捧出来，翻完白天剩下的几页。隔着栏杆，可以望到城外的平原。','向左绕到树影前，看看亮灯的树池。按 F 返回前庭。'],
 ['highhomes','meridian/brass-house-blue','plaza','Supper time','有人已经回家','一整面落地窗后，餐桌上的吊灯已经亮了。再往旁边一格，书房的窗帘只拉上了一半。','以金塔外的飞行视角进入。按 T 换个时间，也可以在下一站原地等到夜深。'],
 ['lastwindows','meridian/brass-house-1380','plaza','Eleven o’clock','还剩三盏灯','塔背后的几扇窗已经暗了。临河这面，三户人家还亮着吊灯。','用 A、D 横移，拖动视角绕到北面，沿窗看过去。想下楼就按 F。'],
 ['greenlift','meridian/green-shuttle-blue','garden-change','A green door','电梯门上两片叶子','环景厅的另一部电梯停在 112 层。门缝合拢，叶子就像长在同一根枝条上。','走到绿门旁按 E 去空中花园。'],
 ['olive','meridian/garden-tilt-blue','garden112','Under the olives','灯下是橄榄树','电梯一开，眼前就是整条河。木顶的灯一直垂到树梢旁。沿着花池走到窗边，长椅上留了一本书。','从花园电梯前入场。按 E 坐下或起身，靠近门再按 E 回到 148 层。'],
 ['highlake','meridian/west-chair-723','garden112','The lake below','从窗边看镜湖','坐下来，河道和镜湖就在脚下铺开。越过远处的桥，还能认出柳岸的街道。','面向窗时，西侧的长椅在右手边。走近按 E 坐下，拖动环顾。'],
 ['distantlight','14b/glass-west-fair','glass-west','West Light','沿着河，直到入海口','西岬与北缝之间隔着大片草地。两块小小的铜牌，让人知道这一路走了多远。','按 E 看刻度。坐电梯上露天星台，朝北走就能看见望远镜。'],
 ['dial','14b/summit-plate-fair','summit-plate','North by east','地上一根黄铜针','星台的地面嵌着一只小小的圆盘。奥洛斯在天上挪动，地面上的针也跟着它转。','按 E 读今天的方位，顺着指针再走两三步。'],
 ['transit','14b/summit-lens-blue','summit-lens','Transit','它走到了云带前面','从旧港桥上看到的那道大弧线，在这里铺满了整个目镜。等小卫星经过，朝着光的一侧会留下一道细边。','按 E 看奥洛斯，Z 转向小卫星。拖动转向，滚轮或双指缩放。再按 E 回到风里。'],
 ['throughrain','14b/summit-lens-rain','summit-lens','Under the shower','什么也看不见的时候','同一个位置，换成阵雨。云把那道弧线藏了起来，镜筒还朝着它。','按 E 再按 Z 试试。等云走开，或回到前一站看蓝调。']
];
const $=id=>document.getElementById(id);
const keyMap=Object.fromEntries(captures.map(q=>[q.id,q]));

const names={'miette-front':'Miette · 面包橱窗','miette-approach':'Miette · 街角小店','miette-icon':'Miette · 橱窗招牌','miette-left':'Miette · 三层陈列架','miette-basket':'Miette · 长棍和果挞','miette-window':'Miette · 玻璃后面','miette-dawn':'Miette · 天亮前','miette-walk':'Miette · 沿街走来','sedge-point':'镜湖南岸 · 蓝蜻蜓','sedge-wing':'镜湖南岸 · 三对足','sedge-pair':'镜湖南岸 · 一来一回','sedge-song':'镜湖南岸 · 云影和塔尖','sedge-bend':'镜湖南岸 · 回湾','sedge-still':'镜湖南岸 · 树影下','sedge-grass':'镜湖南岸 · 小雏菊','sedge-west':'镜湖西岸 · 林子尽头','sedge-return':'镜湖北岸 · 苇间','sedge-open':'镜湖北岸 · 浅滩','sedge-east':'镜湖东岸 · 风过水面','linn-ledger':'借阅处 · 第一页的住址','linn-leaf':'借阅处 · 一本绿布封面的书','linn-ten':'借阅处 · 门外的返还箱','linn-twilight':'借阅处 · 借书的钟点','linn-register':'借阅处 · 柜台上的钢笔','linn-teller':'借阅处 · 灯下的值班人','linn-nightdesk':'借阅处 · 留一盏绿灯','glass-bay':'环景厅 · 认出走过的路','glass-west':'北窗 · 灯塔和北缝','glass-tide':'南窗西侧 · 林恩港展厅','glass-pair':'南窗 · 跟在后面的小鳐','glass-river':'南窗 · 洄游','glass-guest':'南窗 · Lark 和她的父亲','glass-wings':'南窗 · 黄铜与绢','glass-horizon':'西窗 · 找到那条船','glass-work':'北窗 · 读到哪一页','glass-quiet':'北窗 · 两把空椅','glass-night':'北窗 · 过境的时刻','glass-raise':'北窗 · 倒一杯薄荷茶','glass-kettle':'北窗 · 晴棚的薄荷','glass-pour':'北窗 · 铜壶下的茶杯','glass-office-seat':'北窗 · 十四楼的灯','glass-fold':'北窗 · 对面的人','glass-early':'北窗 · 海风里的水彩','glass-reel':'南窗 · 手里的线轴','glass-seat-west-centre':'南窗 · 玻璃前的长椅','glass-seat-east-side':'东窗 · 长椅的另一头','summit-approach':'星台 · 往北走','summit-lens':'星台 · 奥洛斯望远镜','summit-plate':'星台 · 跟着铜针看','summit-lead':'星台 · 透过夜色','summit-track':'星台 · 整片星空','summit-instrument':'星台 · 目镜和转轴','home27-borrow':'借阅处 · 带走一本书','home27-drop':'借阅处 · 把书还回去','home27-before':'楼梯转角 · 蓝门','home27-through':'27 号 · 进门','home27-notes':'玄关 · 三张便条','home27-lounge':'客厅 · 河面上的晚风','home27-book':'起居室 · 留给书签的位置','home27-library':'书架 · 第十七页','home27-tide':'厨房 · 外港潮表','home27-tag':'厨房 · 旧港的纸袋','home27-onion':'厨房 · 窗台的香草','home27-chart':'卧室 · 顺着星图回家','home27-switch':'书桌 · 给窗口留灯','home27-lemon':'露台 · 柠檬树','home27-laundry':'露台 · 晾衣绳','home27-home':'旧港桥 · 认出自家窗户','home27-foot':'旧港桥 · 再往前走','home27-window':'河岸 · 27 号的窗','home27-spout':'露台 · 接雨的旧桶','home27-handrail':'露台 · 浇花的水壶','home27-post':'露台 · 灯下的砖路','home27-sill':'厨房 · 茶壶在灶上','home27-stars':'卧室 · 白昼的星星','home27-twilight':'27 号 · 黄昏','home27-atlas':'卧室 · 纸上航线','home27-slope':'柳岸 · 上楼','home27-pocket':'玄关 · 信箱钥匙','home27-kitchen':'厨房 · 早餐的余味','home27-desk':'书桌 · 纸灯','home27-tea':'露台 · 小桌旁','port-rain-walk':'镜湖 · 雨中的绿伞','port-rain-lane':'镜湖 · 另一条路','port-north-walk':'镜湖 · 带书去北岸','port-corner':'玛戈 · 街角灯下','port-dusk':'玛戈 · 傍晚的来客','port-porch':'玛戈 · 沿街回望','port-boat':'旧港 · 外婆的船','port-boat-hand':'旧港 · 把手伸过去','port-flowers':'玛戈 · 等人','port-boat-visit':'旧港 · 船尾两扇窗','blue-front':'蓝塔 · 榆树下的晚点心','blue-coffee':'蓝塔 · 雨天的咖啡窗','blue-read':'蓝塔 · 长椅上的河湾图','blue-roof':'蓝塔 · 顺着雨篷看','blue-lab':'蓝塔 · 实验室橱窗','blue-outside':'蓝塔 · 转角','blue-chairs':'蓝塔 · 两张桌子','blue-table':'蓝塔 · 分享梨挞','willow-cat-close':'柳岸 · 橘猫柳枝','willow-bell':'柳岸 · 铃铛','willow-print':'印坊 · 河湾图册','willow-folio':'印坊 · 窗边翻看图册','willow-proofs':'印坊 · 版样','willow-pip':'柳岸 · 踮脚还书','willow-can':'柳岸 · 浇花','willow-together':'柳岸 · 同桌','willow-shelter':'柳岸 · 避雨','willow-view':'柳岸 · 红伞下','willow-window':'客栈 · 临窗的座位','willow-ione':'十四行诗 · 核对页码','sonnet-ir':'十四行诗 · 内街','willow-map':'客栈 · 一起看地图','pale-hall':'潮汐档案室 · 黄铜管','pale-plaza':'潮汐档案室 · 过街','pale-inside':'潮汐档案室 · 藏品卡','pale-case':'潮汐档案室 · 采声簿','pale-booth':'潮汐档案室 · 从门外看','pale-shelves':'潮汐档案室 · 第七册','pale-rowan':'潮汐档案室 · 洛温','pale-music':'潮汐档案室 · 清晨','pale-writing':'潮汐档案室 · 抄卡片','pale-side':'潮汐档案室 · 窗前','pale-pen':'潮汐档案室 · 笔尖','pale-desk':'潮汐档案室 · 值班台','pale-read':'潮汐档案室 · 九秒','willow-nine':'柳岸 27 号 · 窗前的台灯','halt-seat':'北缝 · 坐看金塔','halt-porch':'北缝 · 雨檐以南','halt-lamp':'北缝 · 候车灯','halt-rest':'北缝 · 南向长椅','halt-near':'北缝 · 棚外','halt-flowers':'北缝 · 风里的穗子','field-rake':'共用菜园 · 一把耙子','field-face':'共用菜园 · 向着太阳','field-near':'共用菜园 · 菜苗箱','field-grain':'北缝 · 麦浪','field-straw':'北缝 · 金穗','field-tilled':'北缝 · 田埂之间','field-approach':'共用菜园 · 变天了','field-shift':'共用菜园 · 上工','field-handover':'共用菜园 · 收工路上','field-shed':'共用菜园 · 棚旁','field-dig':'共用菜园 · 草帽檐下','margot-pear':'玛戈 · 两份梨挞','margot-hands':'玛戈 · 午后的谈话','margot-light':'玛戈 · 一点烛光','margot-supper':'玛戈 · 晚饭时分','margot-toast':'玛戈 · 桌子那头','margot-cart':'玛戈 · 一车橙子','margot-taking':'玛戈 · 后门的收货牌','margot-pass':'玛戈 · 送到后厨','margot-ramp':'玛戈 · 放在窗台上','clock-wren':'钟楼 · 慢两分的钟','clock-sash':'钟楼 · 修表铺','clock-face':'钟楼 · 沿街的窗','gull-wing':'旧埠 · 栏杆上的来客','gull-cleat':'旧埠 · 缆桩','gull-glide':'旧埠 · 贴水飞','east-bloom':'东廊 · 选一束花','east-two':'东廊 · 避雨的小桌','east-weekly':'东廊 · 本周告示','east-homeward':'东廊 · 取信回家','east-family':'东廊 · 等候叫号','east-note':'东廊 · 灯下读信','class-wide':'榆树学校 · 两扇亮窗','class-jar':'榆树学校 · 放学之后','class-orbit':'榆树学校 · 窗内的行星','class-leaf':'榆树学校 · 窗花','court-hop':'学校街 · 跳房子','court-hoops':'学校街 · 早场','court-leap':'学校街 · 午后的格子','court-sweater':'学校街 · 红外套','school-towheel':'学校街 · 推着车','school-umbrella':'学校街 · 放学路','school-rack':'学校街 · 车棚边','linn-trees':'蓝塔 · 午后的树影','linn-call':'MORROW · 一通电话','linn-bench':'MORROW · 花架下','linn-table':'蓝塔 · 外摆桌','linn-pies':'MORROW · 今日派单','linn-window':'ORRIS · 灯下橱窗','linn-rows':'蓝塔 · 走廊尽头','linn-rest':'蓝塔 · 长凳尽头','linn-tart':'MORROW · 无花果挞','linn-noon':'蓝塔 · 午休','linn-gift':'MORROW · 27 号取花窗','linn-packet':'蓝塔 · 晚归的花束','linn-petal':'ORRIS · 问花','linn-stems':'ORRIS · 三只锌桶','linn-rings':'蓝塔 · 听筒另一头','linn-paper':'MORROW · 收进檐下','plaza-crossing':'金塔 · 推车过广场','plaza-hands':'金塔 · 车篷下','plaza-mark':'金塔 · 旧年线','plaza-lens':'金塔 · 站在镜头前','plaza-umbrella':'金塔 · 双伞','plaza-canopy':'金塔 · 西檐避雨','plaza-bench':'金塔 · 雨里的长椅','plaza-waiting':'金塔 · 风车和花','plaza-postcard':'金塔 · 西廊小画','plaza-bell':'金塔 · 柜台递画','plaza-mist':'金塔 · 雨里的人','plaza-commute':'金塔 · 穿行','lake-drawing':'镜湖 · 一张未完的画','lake-approach':'镜湖 · 绕过草坪','lake-painting':'镜湖 · 第三只鸟','lake-birds':'镜湖 · 水面上的来客','lake-reeds':'镜湖 · 芦苇后面','lake-lunch':'镜湖 · 黄色矮凳','lake-teapot':'镜湖 · 野餐壶','lake-sip':'镜湖 · 茶水刚好','lake-field':'镜湖 · 收画时分','pier-dining':'玛戈门口的座位','pier-setting':'放下布篷','pier-stacked':'桌上的椅子','pier-load':'午餐前的橙子','pier-pair':'两个人的散步','pier-kid':'小红伞','pier-towel':'雨停了','pier-close':'重新开桌','pier-tea':'一壶水','pier-pup':'等船的小狗','clock-square':'棋桌和黄伞','clock-score':'树下的棋谱','clock-lamp':'点起棋灯','clock-etch':'按桥上的时间','clock-orbit':'河湾花园的星仪','seam-link':'金塔向北 · 拐过弯','school-paving':'学校街 · 树影','school-bikes':'学校街 · 自行车棚','school-steps':'学校街 · 联排','school-garden':'河湾学校 · 放学之后','school-sign':'学校黑板 · 果酱社','court-shot':'放学后的罚球线','court-steps':'操场 · 跳房子','seam-in':'花园路口','seam-return':'花园路 · 回头看','seam-door':'花园路 8 号','seam-eight':'8 号门口','seam-meal':'厨房里的六人桌','seam-jam':'学做果酱，换面包','seam-yard':'后院 · 看厨房的灯','seam-apple':'厨房外 · 苹果树','seam-odel':'Odel 和晾衣绳','seam-byron':'7 号的收藏家','seed-gate':'共用菜园的木门','seed-rows':'一排日晷花','seed-vines':'木杆下的豆藤','seed-hives':'蜂箱旁','seed-apple':'苹果园','seed-woods':'果林边的田埂','halt-door':'北缝小站','halt-bench':'木雨棚下','halt-story':'回空车的铭牌','halt-desk':'粉笔写的时刻表','halt-south':'从北缝望金塔','halt-tall':'草甸边回望','halt-plain':'站台尽头','seam-hands':'被单的一角','seam-air':'风来了','school-chime':'榆树下的学校','north-edge':'向北 · 最后几座楼','north-seam':'从楼群到田地','seam-over':'飞过花园路','school-tiers':'北面的公寓','school-south':'学校街的回程','school-fields':'放学后的绿地','school-road':'学校街','halt-road':'公路的尽头','halt-sign':'北缝小站 · 落日','seed-flight':'暮色中的田野','seed-above':'共用菜园和果树','seed-orchard':'一条路往果园去','seam-market':'树荫里的路','seam-school':'过斑马线','school-shade':'车棚外','school-cycle':'等放学的车','court-green':'操场上的树影','seam-turn':'花园路的第一个弯','seam-curve':'花园路的另一个弯','seam-hedges':'院门外的绿篱','seam-hall':'8 号 · 穿堂','seam-jar':'煮苹果的锅','seam-swing':'厨房门外的秋千','seam-kitchen':'炉边','seam-back':'苹果树下的家','seam-sunday':'晒被单的好天气','seam-pocket':'三块表的时间','seed-fields':'沿着花签走','seed-can':'明天还来浇水','seed-shed':'工具棚旁','seed-basket':'苹果分两筐','seed-walk':'穿过菜园','halt-hour':'等车的人','halt-platform':'北缝小站 · 天黑以后','portside-front':'PORTSIDE 车铺','portside-walk':'白榆下 · 车铺门口','portside-counter':'修理台的纸条','portside-door':'街坊车铺门前','portside-bow':'从车铺往外看','portside-rim':'试车架上的黄车','elm-push':'白榆下推车的人','elm-bench':'临河的两位邻居','elm-parking':'旧轨旁的停车架','elm-landing':'白榆下喝茶','elm-rails':'嵌在石头里的银线','farm-evening':'从草坡看农舍','elm-wheel':'车把和手','elm-hello':'林荫道上','elm-chain':'车架的链条','portside-sign':'车铺雨篷下','portside-from-crossing':'街角看车铺','portside-gear':'工具板','portside-arch':'白榆的窗框','portside-stand':'车架上的黄车','elm-trees':'河边的白榆','elm-lamp':'树下的灯','steps-town':'旧港桥 · 第二道石阶','steps-descent':'第二道水阶的扶手','steps-down':'水面上的塔影','steps-spire':'从第三道台阶回望','quay-rings':'老渡口的铁环','dune-down':'新城渡口 · 西梯','dune-promenade':'新城渡口 · 水边','dune-repair':'新城渡口的水尺','dune-tea':'临水茶架','dune-gate':'渡口上层花台','dune-planks':'渡口木台','dune-river':'从东边看林恩河','dune-bow':'渡口的晚风','steps-bend':'从桥上看三道水阶','steps-leaf':'扶手与苔痕','steps-latch':'路边的救生圈','bank-walk':'西岸的卵石与草坡','dune-glass':'新城双层渡口','dune-salon':'渡口上层步道','dune-ride':'渡船进港','quay-mouth':'一号码头的木桩','quay-view':'桥洞外的三道水阶','elm-road':'长桥北 · 白榆','elm-arch':'从白榆下走过','elm-cycling':'小径旁的车铃','lime-court':'金塔前庭 · 方椴','silver-bark':'镜湖桦树林','tread':'沿着平原散步','elm-end':'白榆长桥西端','elm-mark':'树下的双向车道','elm-sun':'白榆的树梢','tread-west':'风里的小路','walk-grate':'小叶椴下','willow-quay':'第一道河湾的柳','elm-bricks':'混合街区','elm-path':'白榆下的石板','elm-river':'傍晚的河','track-bridge':'铁轨与桥','farm-porch':'十七号门廊','farm-supper':'农舍晚饭','farm-pick':'梨树下的木梯','farm-kitchen':'厨房的猫','farm-pick-close':'托住，转半圈','farm-ridge':'麦田留草','west-farm':'镜湖以西','farm-turn':'从南窗往西看','farm-tower':'南窗的远野','farm-plan':'晴棚路口','farm-fork':'岔进小路','farm-lea':'风里的白杨','farm-lane':'去一号棚的路','farm-roof':'白色的屋脊','farm-lake':'从栈桥找农场','farm-country':'草地对面的城','farm-rows':'金塔与麦穗','farm-pears':'梨园','farm-house':'带花园的农舍','farm-barn':'谷仓','farm-avenue':'农场小路','farm-front':'玻璃棚的东门','farm-inside':'南北两排种植床','farm-work':'棚顶的雨','farm-aisle':'暮色里的玻璃棚','farm-grove':'番茄架','farm-school':'留给学校','farm-shelves':'清晨装箱','farm-tag':'木箱上的标记','farm-stall':'自取摊','farm-honesty':'挂在摊后的黑板','farm-copper':'铜筹罐','farm-cart':'发车前两分钟','farm-dawn':'晨光里的小车','farm-crossing':'穿过旧港桥','farm-end':'面包亭的清晨','farm-drawing':'最小的一艘飞船','skiff-friends':'并排坐的两个人','skiff-lantern':'船屋亮了灯','inn-pair':'两人一桌','inn-front':'旅店正面','inn-door':'玛戈门前','inn-terrace':'柳岸 27 号向北看','inn-ferry':'隔河能看见的灯','inn-lamp':'二层的凸窗','inn-supper':'六桌晚餐','inn-late':'最后一桌','inn-kitchen':'开放厨房','inn-flight':'第一段楼梯','inn-tea':'朝河的茶室','inn-keys':'船票和钥匙','inn-window':'朝河的凸窗','inn-third':'空下来的第三张桌','inn-desk':'客房的留言簿','inn-room':'三楼河景房','inn-letter':'给外婆的明信片','skiff-shade':'船架下的木板路','skiff-book':'借艇簿与铜筹','skiff-launch':'栈台的尽头','skiff-water':'水上回望长廊','skiff-rail':'栏杆外的金塔','skiff-beam':'檐下听雨','skiff-shed':'镜湖船屋','skiff-house':'从一侧看船屋','skiff-papers':'19:45 收桨','skiff-bench':'草帽和书','skiff-wait':'雨还没停','skiff-pier':'长廊下看湖','skiff-tie':'第一根系缆桩','skiff-wide':'西南岸远眺','skiff-dusk':'船屋的夜灯','skiff-city':'出发前','skiff-entry':'回到林间','skiff-return':'栈台上看回廊','skiff-length':'水边的长椅','ride-astern':'在水上看金塔','ride-bow':'船头视角','ride-broadside':'转头看看岸边','ride-pull':'回桨','ride-catch':'入水','ride-island':'绕岛转向','south-band':'水池后面的柱廊','steps-sign':'檐灯下的铜字','courtyard-16':'北端 16 号','courtyard-24':'对街 24 号','road-south':'人行道南段','road-north':'人行道北段','road-mid':'窗前的树','east-length':'沿东廊北行','east-opal':'Opal 的早餐','east-vale':'Vale 花店','east-repair':'Cobalt 风扇修理','east-lantern':'Lantern 书窗','east-clinic':'Linn 门诊','east-small':'托儿所的纸鸢','east-mail':'Aeromail','east-cross':'东廊街树','east-late':'晚上八点以后','east-north':'北端折角','east-join':'信箱厅出口','east-bend':'有顶的转角','east-sign':'东廊路牌','east-board':'潮议会公告栏','east-counter':'吧台前','east-garden':'小树和路灯','east-arcade':'玻璃连廊','old-lamp':'灰泥和挂画线','old-curtain':'纱帘后的书桌','brio':'旧港面包亭','podium-wall':'裙楼南侧','meridian-bell':'铜铃和访客簿','meridian-anchor':'第一艘船的锚','meridian-stone':'四十七夜石刻','meridian-map':'楼层牌','meridian-side':'信箱厅侧门','meridian-stoop':'檐下看南门','meridian-view':'沿刻度进门','meridian-out':'从门厅看雨','meridian-walk':'滨河门廊','meridian-post':'住户信箱','meridian-return':'回望门厅','upper-old':'二楼的书桌','upper-side':'沿墙看窗','old-row':'旧港码头街','old-high':'楼上的窗帘','upper-cafe':'蓝塔幕墙','study-walk':'路过雨篷','pier':'码头绿雨篷','bridge-home':'桥上望家','willow-shop':'柳岸版画室','sapphire-north':'研究所北侧街','sapphire-mews':'咖啡馆侧街','sapphire-corner':'河潮浮雕','sapphire-upper':'二层铜格栅','sapphire-lane':'侧街转角',bridge:'旧港桥','lake-pier':'镜湖栈桥','south-window':'环景厅南窗','north-window':'环景厅北窗','meadow-back':'草甸回望','sample-quay':'样街 · 老街','sample-city':'样街 · 新城','sample-near':'样街 · 门口',sapphire:'新城大道','sapphire-door':'研究所正门','sapphire-lobby':'接待台','sapphire-cafe':'街角咖啡馆','sapphire-reading':'二楼阅览角',plaza:'金塔前庭',door:'金塔南门',wide:'从空中看金塔','home-gable':'柳岸山墙','willow-back':'回望旧港','willow-tea':'檐廊茶铺','willow-step':'27 号蓝门','foglight-entry':'借阅处入口','foglight-room':'绿灯长桌','foglight-desk':'写信台'};
const arrivals={'miette-front':'miette-front','miette-approach':'miette-approach','miette-icon':'miette-icon','miette-left':'miette-left','miette-basket':'miette-basket','miette-window':'miette-window','miette-dawn':'miette-dawn','miette-walk':'miette-walk','sedge-point':'sedge-point','sedge-wing':'sedge-wing','sedge-pair':'sedge-pair','sedge-song':'sedge-song','sedge-bend':'sedge-bend','sedge-still':'sedge-still','sedge-grass':'sedge-grass','sedge-west':'sedge-west','sedge-return':'sedge-return','sedge-open':'sedge-open','sedge-east':'sedge-east','linn-ledger':'linn-ledger','linn-leaf':'linn-leaf','linn-ten':'linn-ten','linn-twilight':'linn-twilight','linn-register':'linn-register','linn-teller':'linn-teller','linn-nightdesk':'linn-nightdesk','glass-bay':'glass-bay','glass-west':'glass-west','glass-tide':'glass-tide','glass-pair':'glass-pair','glass-river':'glass-river','glass-guest':'glass-guest','glass-wings':'glass-wings','glass-horizon':'glass-horizon','glass-work':'glass-work','glass-quiet':'glass-quiet','glass-night':'glass-night','glass-raise':'glass-raise','glass-kettle':'glass-kettle','glass-pour':'glass-pour','glass-office-seat':'glass-office-seat','glass-fold':'glass-fold','glass-early':'glass-early','glass-reel':'glass-reel','glass-seat-west-centre':'glass-seat-west-centre','glass-seat-east-side':'glass-seat-east-side','summit-approach':'summit-approach','summit-lens':'summit-lens','summit-plate':'summit-plate','summit-lead':'summit-lead','summit-track':'summit-track','summit-instrument':'summit-instrument','home27-borrow':'home27-borrow','home27-drop':'home27-drop','home27-before':'home27-before','home27-through':'home27-through','home27-notes':'home27-notes','home27-lounge':'home27-lounge','home27-book':'home27-book','home27-library':'home27-library','home27-tide':'home27-tide','home27-tag':'home27-tag','home27-onion':'home27-onion','home27-chart':'home27-chart','home27-switch':'home27-switch','home27-lemon':'home27-lemon','home27-laundry':'home27-laundry','home27-home':'home27-home','home27-foot':'home27-foot','home27-window':'home27-window','home27-spout':'home27-spout','home27-handrail':'home27-handrail','home27-post':'home27-post','home27-sill':'home27-sill','home27-stars':'home27-stars','home27-twilight':'home27-twilight','home27-atlas':'home27-atlas','home27-slope':'home27-slope','home27-pocket':'home27-pocket','home27-kitchen':'home27-kitchen','home27-desk':'home27-desk','home27-tea':'home27-tea','port-rain-walk':'port-rain-walk','port-rain-lane':'port-rain-lane','port-north-walk':'port-north-walk','port-corner':'port-corner','port-dusk':'port-dusk','port-porch':'port-porch','port-boat':'port-boat','port-boat-hand':'port-boat-hand','port-flowers':'port-flowers','port-boat-visit':'port-boat-visit','blue-front':'blue-front','blue-coffee':'blue-coffee','blue-read':'blue-read','blue-roof':'blue-roof','blue-lab':'blue-lab','blue-outside':'blue-outside','blue-chairs':'blue-chairs','blue-table':'blue-table','willow-cat-close':'willow-cat-close','willow-bell':'willow-bell','willow-print':'willow-print','willow-folio':'willow-folio','willow-proofs':'willow-proofs','willow-pip':'willow-pip','willow-can':'willow-can','willow-together':'willow-together','willow-shelter':'willow-shelter','willow-view':'willow-view','willow-window':'willow-window','willow-ione':'willow-ione','sonnet-ir':'sonnet-ir','willow-map':'willow-map','pale-hall':'pale-hall','pale-plaza':'pale-plaza','pale-inside':'pale-inside','pale-case':'pale-case','pale-booth':'pale-booth','pale-shelves':'pale-shelves','pale-rowan':'pale-rowan','pale-music':'pale-music','pale-writing':'pale-writing','pale-side':'pale-side','pale-pen':'pale-pen','pale-desk':'pale-desk','pale-read':'pale-read','willow-nine':'willow-nine','halt-seat':'halt-rest','halt-porch':'halt-porch','halt-lamp':'halt-lamp','halt-rest':'halt-rest','halt-near':'halt-near','halt-flowers':'halt-flowers','field-rake':'field-rake','field-face':'field-face','field-near':'field-near','field-grain':'field-grain','field-straw':'field-straw','field-tilled':'field-tilled','field-approach':'field-approach','field-shift':'field-shift','field-handover':'field-handover','field-shed':'field-shed','field-dig':'field-dig','margot-pear':'margot-pear','margot-hands':'margot-hands','margot-light':'margot-light','margot-supper':'margot-supper','margot-toast':'margot-toast','margot-cart':'margot-cart','margot-taking':'margot-taking','margot-pass':'margot-pass','margot-ramp':'margot-ramp','clock-wren':'clock-wren','clock-sash':'clock-sash','clock-face':'clock-face','gull-wing':'gull-wing','gull-cleat':'gull-cleat','gull-glide':'gull-glide','east-bloom':'east-bloom','east-two':'east-two','east-weekly':'east-weekly','east-homeward':'east-homeward','east-family':'east-family','east-note':'east-note','class-wide':'class-wide','class-jar':'class-jar','class-orbit':'class-orbit','class-leaf':'class-leaf','court-hop':'court-hop','court-hoops':'court-hoops','court-leap':'court-leap','court-sweater':'court-sweater','school-towheel':'school-towheel','school-umbrella':'school-umbrella','school-rack':'school-rack','linn-trees':'linn-trees','linn-call':'linn-call','linn-bench':'linn-bench','linn-table':'linn-table','linn-pies':'linn-pies','linn-window':'linn-window','linn-rows':'linn-rows','linn-rest':'linn-rest','linn-tart':'linn-tart','linn-noon':'linn-noon','linn-gift':'linn-gift','linn-packet':'linn-packet','linn-petal':'linn-petal','linn-stems':'linn-stems','linn-rings':'linn-rings','linn-paper':'linn-paper','plaza-crossing':'plaza-crossing','plaza-hands':'plaza-hands','plaza-mark':'plaza-mark','plaza-lens':'plaza-lens','plaza-umbrella':'plaza-umbrella','plaza-canopy':'plaza-canopy','plaza-bench':'plaza-bench','plaza-waiting':'plaza-waiting','plaza-postcard':'plaza-postcard','plaza-bell':'plaza-bell','plaza-mist':'plaza-mist','plaza-commute':'plaza-commute','lake-drawing':'lake-drawing','lake-approach':'lake-approach','lake-painting':'lake-painting','lake-birds':'lake-birds','lake-reeds':'lake-reeds','lake-lunch':'lake-lunch','lake-teapot':'lake-teapot','lake-sip':'lake-sip','lake-field':'lake-field','pier-dining':'pier-dining','pier-setting':'pier-setting','pier-stacked':'pier-stacked','pier-load':'pier-load','pier-pair':'pier-pair','pier-kid':'pier-kid','pier-towel':'pier-towel','pier-close':'pier-close','pier-tea':'pier-tea','pier-pup':'pier-pup','clock-square':'clock-square','clock-score':'clock-score','clock-lamp':'clock-lamp','clock-etch':'clock-etch','clock-orbit':'clock-orbit','seam-link':'seam-link','school-paving':'school-paving','school-bikes':'school-bikes','school-steps':'school-steps','school-garden':'school-garden','school-sign':'school-sign','court-shot':'court-shot','court-steps':'court-steps','seam-in':'seam-in','seam-return':'seam-return','seam-door':'seam-door','seam-eight':'seam-eight','seam-meal':'seam-meal','seam-jam':'seam-jam','seam-yard':'seam-yard','seam-apple':'seam-apple','seam-odel':'seam-odel','seam-byron':'seam-byron','seed-gate':'seed-gate','seed-rows':'seed-rows','seed-vines':'seed-vines','seed-hives':'seed-hives','seed-apple':'seed-apple','seed-woods':'seed-woods','halt-door':'halt-door','halt-bench':'halt-bench','halt-story':'halt-story','halt-desk':'halt-desk','halt-south':'halt-south','halt-tall':'halt-tall','halt-plain':'halt-plain','seam-hands':'seam-hands','seam-air':'seam-air','school-chime':'school-chime','north-edge':'school-paving','north-seam':'school-paving','seam-over':'seam-in','school-tiers':'school-paving','school-south':'school-south','school-fields':'school-garden','school-road':'school-steps','halt-road':'halt-door','halt-sign':'halt-door','seed-flight':'seed-woods','seed-above':'seed-gate','seed-orchard':'seed-woods','seam-market':'seam-market','seam-school':'school-paving','school-shade':'school-bikes','school-cycle':'school-bikes','court-green':'court-shot','seam-turn':'seam-in','seam-curve':'seam-curve','seam-hedges':'seam-byron','seam-hall':'seam-eight','seam-jar':'seam-jam','seam-swing':'seam-apple','seam-kitchen':'seam-jam','seam-back':'seam-yard','seam-sunday':'seam-air','seam-pocket':'seam-byron','seed-fields':'seed-rows','seed-can':'seed-vines','seed-shed':'seed-gate','seed-basket':'seed-apple','seed-walk':'seed-gate','halt-hour':'halt-story','halt-platform':'halt-door','portside-front':'portside-front','portside-walk':'portside-walk','portside-counter':'portside-counter','portside-door':'portside-door','portside-bow':'portside-bow','portside-rim':'portside-rim','elm-push':'elm-push','elm-bench':'elm-bench','elm-parking':'elm-parking','elm-landing':'elm-landing','elm-rails':'elm-rails','farm-evening':'farm-evening','elm-wheel':'elm-push','elm-hello':'elm-push','elm-chain':'elm-parking','portside-sign':'portside-walk','portside-from-crossing':'portside-front','portside-gear':'portside-counter','portside-arch':'portside-walk','portside-stand':'portside-rim','elm-trees':'elm-arch','elm-lamp':'elm-arch','steps-town':'steps-town','steps-descent':'steps-descent','steps-down':'steps-down','steps-spire':'steps-spire','quay-rings':'quay-rings','dune-down':'dune-down','dune-promenade':'dune-promenade','dune-repair':'dune-repair','dune-tea':'dune-tea','dune-gate':'dune-gate','dune-planks':'dune-planks','dune-river':'dune-river','dune-bow':'dune-bow','steps-bend':'origin','steps-leaf':'quay-rings','steps-latch':'steps-town','bank-walk':'bank-walk','dune-glass':'dune-gate','dune-salon':'dune-gate','dune-ride':'ferry','quay-mouth':'steps-town','quay-view':'origin','elm-road':'elm-road','elm-arch':'elm-arch','elm-cycling':'elm-cycling','lime-court':'lime-court','silver-bark':'silver-bark','tread':'tread','towpath':'towpath','elm-end':'elm-end','elm-mark':'elm-mark','elm-sun':'elm-sun','tread-west':'tread-west','walk-grate':'towpath','willow-quay':'towpath','elm-bricks':'elm-bricks','elm-path':'elm-path','elm-river':'elm-mark','track-bridge':'origin','farm-porch':'farm-porch','farm-kitchen':'farm-kitchen','farm-pick':'farm-pick','farm-pick-close':'farm-pick','farm-supper':'farm-porch','farm-ridge':'farm-rows','west-farm':'farm','farm-turn':'farm-turn','farm-tower':'farm-tower','farm-plan':'farm','farm-fork':'farm','farm-lea':'farm-lea','farm-lane':'farm-front','farm-roof':'farm-front','farm-lake':'farm-lake','farm-country':'farm-rows','farm-rows':'farm-rows','farm-pears':'farm-pears','farm-house':'farm-house','farm-barn':'farm-cart','farm-avenue':'farm','farm-front':'farm-front','farm-inside':'farm-front','farm-work':'farm-school','farm-aisle':'farm-school','farm-grove':'farm-front','farm-school':'farm-school','farm-shelves':'farm-shelves','farm-tag':'farm-shelves','farm-stall':'farm-stall','farm-honesty':'farm-honesty','farm-copper':'farm-honesty','farm-cart':'farm-cart','farm-dawn':'farm','farm-crossing':'farm-crossing','farm-end':'farm-end','farm-drawing':'farm-honesty','skiff-friends':'skiff-friends','skiff-lantern':'skiff-wait','inn-pair':'margot','inn-front':'inn-front','inn-door':'inn-front','inn-terrace':'inn-terrace','inn-ferry':'inn-ferry','inn-lamp':'inn-front','inn-supper':'margot','inn-late':'inn-late','inn-kitchen':'margot','inn-flight':'margot','inn-tea':'inn-tea','inn-keys':'inn-tea','inn-window':'inn-third','inn-third':'inn-third','inn-desk':'inn-room','inn-room':'inn-room','inn-letter':'inn-third','skiff-shade':'skiff-wait','skiff-book':'skiff-papers','skiff-launch':'skiff-launch','skiff-water':'skiff-water','skiff-rail':'skiff-pier','skiff-beam':'skiff-pier','skiff-shed':'skiff-shed','skiff-house':'skiff-shed','skiff-papers':'skiff-papers','skiff-bench':'skiff-bench','skiff-wait':'skiff-wait','skiff-pier':'skiff-pier','skiff-tie':'skiff-launch','skiff-wide':'skiff-pier','skiff-dusk':'skiff-pier','skiff-city':'skiff-city','skiff-entry':'skiff-entry','skiff-return':'skiff-pier','skiff-length':'skiff-pier','ride-astern':'skiff-launch','ride-bow':'skiff-launch','ride-broadside':'skiff-launch','ride-pull':'skiff-launch','ride-catch':'skiff-launch','ride-island':'skiff-launch','steps-sign':'steps-sign','south-band':'steps-sign','courtyard-24':'courtyard-24','courtyard-16':'courtyard-24','road-south':'courtyard-24','road-north':'courtyard-24','road-mid':'courtyard-24','east-length':'east-length','east-opal':'east-opal','east-vale':'east-vale','east-repair':'east-repair','east-lantern':'east-lantern','east-clinic':'east-clinic','east-small':'east-small','east-mail':'east-mail','east-cross':'east-length','east-late':'east-length','east-north':'east-north','east-join':'east-arcade','east-bend':'east-arcade','east-sign':'east-arcade','east-board':'east-board','east-counter':'east-opal','east-garden':'east-length','east-arcade':'east-arcade','brio':'brio','old-lamp':'rosewater','old-curtain':'rosewater','podium-wall':'meridian-door','lobby':'meridian-lobby','meridian-bell':'meridian-lobby','meridian-anchor':'meridian-lobby','meridian-stone':'meridian-lobby','meridian-post':'meridian-post','meridian-return':'meridian-post','meridian-side':'meridian-lobby','meridian-map':'meridian-lobby','meridian-out':'meridian-out','upper-old':'rosewater','upper-side':'rosewater','old-row':'pier','old-high':'rosewater','study-walk':'pier-shop','upper-cafe':'sapphire','pier':'pier-shop','bridge-home':'bridge-home','willow-shop':'willow-shop','sapphire-north':'sapphire-north','sapphire-mews':'sapphire-cafe','sapphire-corner':'sapphire-cafe','sapphire-upper':'sapphire-cafe','sapphire-lane':'sapphire-lane',bridge:'origin','lake-pier':'park','south-window':'glass','north-window':'north','meadow-back':'inland',sapphire:'city','sapphire-door':'sapphire','sapphire-reading':'sapphire','sapphire-lobby':'sapphire-lobby','sapphire-cafe':'sapphire-cafe',plaza:'plaza',door:'meridian-door',wide:'origin','home-gable':'willow-quay','willow-back':'home27-home','willow-tea':'willow-tea','willow-step':'willow-step','foglight-entry':'foglight','foglight-room':'foglight-room','foglight-desk':'foglight-room'};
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
 $('kicker').textContent=title;$('page').textContent=current<0?'':pad(current+1)+' / '+pad(route.length);
 $('full').href=q.url;
 const paired=q.name==='meridian'&&!['plaza','brass-sill','brass-table'].includes(q.view);
 $('read').href=paired?'meridian/index.html#photo/'+q.url.split('/').pop():q.name==='meridian'?'meridian/README.md':q.name+'/notes.md';
 $('read').textContent=paired?'对照页 ↗':'手记 ↗';
 $('shotTime').textContent=timeText(q)+'　·　'+q.name;
 const fly=q.perch||(q.view.startsWith('brass-')&&arrival==='plaza')||
    (q.view.startsWith('span-')&&arrival==='bridge');
 $('play').href='../../play/current.html?seed=331&at='+q.minute+(q.entry?'&entry='+q.entry:'')+(fly?'&perch='+(q.perch||q.view):'')+'#'+(q.entry||arrival||'willow-quay');
 $('play').firstChild.nodeValue=fly?'从这里起飞  ':(q.entry||arrival)?'进入游戏散步  ':'去柳岸看看  ';
 $('strip').querySelectorAll('button').forEach((node,i)=>node.setAttribute('aria-current',String(i===current)));
 const pick=$('strip').children[current];
 if(pick)$('strip').scrollTo({left:pick.offsetLeft-$('strip').offsetLeft-34,behavior:'instant'});
}
const lightNames={
 early:'破晓前',dawn:'清晨',morning:'上午',fair:'晴午',noon:'中午',afternoon:'午后',
 rain:'阵雨',wet:'雨后',gold:'晚霞',blue:'蓝调',night:'入夜',late:'深夜'
};
function light(q){
 if(Object.hasOwn(lightNames,q.light))return q.light;
 const m=q.minute%1440;
 if(m<300)return 'early';
 if(m<480)return 'dawn';
 if(m<660)return 'morning';
 if(m<840)return q.minute===2174?'fair':'noon';
 if(m<1090)return 'afternoon';
 if(m<1155)return 'gold';
 if(m<1200)return 'blue';
 return m<1320?'night':'late'
}
const day=q=>['第一天','第二天','第三天'][Math.floor(q.minute/1440)]||'第 '+(1+Math.floor(q.minute/1440))+' 天';
const timeText=q=>day(q)+' '+clock(q)+' · '+lightNames[light(q)];
const findKey=s=>s.normalize('NFKC').toLowerCase().trim();
const textByView=new Map();
for(const [,id,,caption,title] of route){
 const view=keyMap[id].view;
 textByView.set(view,(textByView.get(view)||'')+' '+caption+' '+title)
}
const placeLabels={
 'west-mews':'西庭 · 向外看','west-cross':'西街 · 过街以后','west-atelier':'西街 · 橙树对面','west-junction':'西街 · 向北','west-desk':'西街 · 柱边的灯','west-frame':'西街 · 树下的四扇窗','west-stop':'西街 · 转角小楼','west-far':'塔西 · 楼缝的另一头','west-panes':'北街 · 柜子后的光','west-night':'北城 · 晚归的窗','west-one':'东岸 · 明暗错落','west-step':'河湾 · 临街小楼',
 'arbor-lane':'西庭 · 花房外的步道','arbor-porch':'西庭 · 玻璃后的抽屉','arbor-packets':'西庭 · 北缝的三种花','arbor-oranges':'西庭 · 阿尔玛的橙树','arbor-letter':'西庭 · 园丁的木牌','arbor-seat':'西庭 · 橙树下的空位','arbor-blue':'西庭 · 亮灯前后','solar-court':'北窗 · DAYLIGHT','solar-letters':'北窗 · 送行的人','solar-vases':'北窗 · 日晷花','solar-table':'北窗 · 采种案','solar-corner':'西庭 · 转角','arbor-bench':'西庭 · 在橙树下坐一会儿','arbor-fold':'西庭 · 夹在种袋后的回信','passage-marker':'北巷 · 沿灯走','passage-stylus':'北巷 · 走动的笔','passage-records':'北巷 · 纸卷','passage-graph':'北巷 · 旧潮线','passage-scroll':'北巷 · 借阅单','passage-reading':'北巷 · 旧图室','passage-vent':'北巷 · 黄铜门号','passage-pip':'北巷 · 向东廊','passage-west':'北巷 · 向西庭','passage-case':'北巷 · 窗外','passage-spill':'北巷 · 入夜','passage-drum':'北巷 · 河口的潮位','passage-dusk':'北巷 · 檐灯','passage-anchor':'北巷 · 翻过一页','passage-n03':'北巷 · 背街','passage-entry':'北巷 · 东廊前',
 'podium-joint':'金塔东廊 · 檐下的一线天','podium-jointlow':'金塔东廊 · 转角石柱','podium-reverse':'回望东廊','podium-east':'金塔 · 东廊北端','podium-lane':'金塔 · 北巷西口','podium-backlane':'金塔 · 北巷东段','podium-garden':'金塔 · 西侧步道','podium-court':'金塔 · 西北转角','podium-w2':'金塔 · 沿河外街','podium-n2':'金塔 · 北墙',
 'lobby':'金塔 · 滨河门厅','east-flank':'金塔 · 东廊外侧','lake-west':'镜湖 · 临水的画架','lake-sw':'镜湖 · 南岸回望',
 'seam-hearth':'北缝 · 苹果树与厨房','seed-home':'共用菜园 · 从田埂看家'
};
Object.assign(names,placeLabels);
Object.assign(arrivals,{
 'west-mews':'west-mews','west-cross':'west-cross','west-atelier':'west-atelier','west-junction':'west-junction','west-desk':'west-desk','west-frame':'west-frame','west-stop':'west-stop','west-far':'west-far','west-panes':'west-panes','west-night':'west-night','west-one':'west-one','west-step':'west-step',
 'arbor-lane':'arbor-lane','arbor-porch':'arbor-porch','arbor-packets':'arbor-packets','arbor-oranges':'arbor-oranges','arbor-letter':'arbor-letter','arbor-seat':'arbor-seat','arbor-blue':'arbor-blue','solar-court':'solar-court','solar-letters':'solar-letters','solar-vases':'solar-vases','solar-table':'solar-table','solar-corner':'solar-corner','arbor-bench':'arbor-bench','arbor-fold':'arbor-fold','passage-marker':'passage-marker','passage-stylus':'passage-stylus','passage-records':'passage-records','passage-graph':'passage-graph','passage-scroll':'passage-scroll','passage-reading':'passage-reading','passage-vent':'passage-vent','passage-pip':'passage-pip','passage-west':'passage-west','passage-case':'passage-case','passage-spill':'passage-spill','passage-drum':'passage-drum','passage-dusk':'passage-dusk','passage-anchor':'passage-anchor','passage-n03':'passage-n03','passage-entry':'passage-entry',
 'podium-joint':'podium-joint','podium-jointlow':'podium-jointlow','podium-reverse':'podium-reverse','podium-east':'podium-east','podium-lane':'podium-lane','podium-backlane':'podium-backlane','podium-garden':'podium-garden','podium-court':'podium-court','podium-w2':'podium-w2','podium-n2':'podium-n2',
 'span-approach':'bridge','span-center':'bridge','span-view':'bridge','span-wrap':'bridge','span-out':'bridge','span-side':'bridge','span-old':'bridge','span-rail':'bridge','span-rise':'bridge','span-low':'bridge','span-west':'bridge',
 'brass-sill':'plaza','brass-canopy':'plaza','brass-corner':'plaza','brass-house':'plaza','brass-window':'plaza','brass-tram':'plaza','brass-pass':'plaza','brass-reading':'plaza','brass-peel':'plaza','brass-silk':'plaza','brass-table':'plaza','brass-shadow':'plaza','brass-north':'plaza','brass-descent':'plaza',
 'meridian-stoop':'meridian-door','meridian-view':'meridian-door','meridian-walk':'meridian-post',
 'east-flank':'east-length','lake-west':'lake-drawing','lake-sw':'lake-birds','seam-hearth':'seam-jam','seed-home':'field-approach'
});
const districtTerms=[
 [/^(brass-|wind-home|street-bay|garden-sill|green-shuttle|garden-tilt|entry-112|west-chair|east-chair|shelf-top|bend-shade|from-islet|distant-glass)/,'金塔 Meridian 高空 落地窗'],
 [/^(garden-sill|green-shuttle|garden-tilt|entry-112|west-chair|east-chair)/,'空中花园 换乘 112 层'],
 [/^formia-/,'东侧公寓 Formia 住宅 阳台 Downtown'],
 [/^(glass-|south-window|north-window)/,'金塔 环景厅 148 层 Meridian'],
 [/^(plaza|meridian-|lobby|door|east-|summit-)/,'金塔 downtown Meridian'],
 [/^(sedge-|lake-|skiff-)/,'镜湖 lake'],
 [/^sedge-(point|wing|pair)$/,'蜻蜓 香蒲'],
 [/^(foglight-|linn-(ledger|leaf|ten|twilight|register|teller|nightdesk))/, '柳岸 FOGLIGHT 书店 借阅处'],
 [/^linn-(ledger|register|teller)$/, '登记簿 登记本 旧港地址'],
 [/^(home27-|willow-|bridge-home)/,'柳岸公寓 27 号'],
 [/^(inn-|margot-)/,'老街 旧港 旅店 玛戈 Margot'],
 [/^(brio|miette-)/,'老街 面包店 橱窗'],
 [/^(field-|seed-|school-|court-|seam-|halt-)/,'北缝'],
 [/^(farm-|west-farm)/,'晴棚 农场'],
 [/^(sapphire-|blue-)/,'蓝塔 Sapphire']
];
const tags=q=>districtTerms.filter(([re])=>re.test(q.view)).map(([,s])=>s).join(' ');
const words=captures.map(q=>findKey([q.view,tags(q),q.display||names[q.view]||'',textByView.get(q.view)||'',timeText(q),q.name].join(' ')));
let results=captures,cursor=-1,previousStop=0,lastGrid=null;
function filter(){
 const batch=$('section').value,period=$('weather').value,pair=$('pairs').checked;
 const tokens=findKey($('query').value).split(/\s+/).filter(Boolean);
 $('resetFilters').disabled=!batch&&!period&&!pair&&!tokens.length&&!$('unique').checked;
 results=captures.filter((q,i)=>(!batch||q.name===batch)&&(!period||light(q)===period)&&(!pair||q.base)&&tokens.every(t=>words[i].includes(t)));
 // Keep the latest available capture of a given view and minute.
 if($('unique').checked&&!batch){
    const take=new Map();
    for(const q of results)take.set(q.view+'='+q.minute,q);
    results=Array.from(take.values())
 }
 $('count').textContent=results.length+' / '+captures.length;
 const grid=document.createDocumentFragment();
 for(const q of results){
    const btn=document.createElement('button');btn.innerHTML='<img loading="lazy" alt=""><span class="pack"></span><span class="name"></span><small></small>';
    btn.querySelector('img').src=q.url;btn.querySelector('.name').textContent=q.display||names[q.view]||q.view;
    btn.querySelector('.pack').textContent=q.name;
    btn.querySelector('small').textContent=timeText(q)+(q.base?' · 可对比':'');
    btn.onclick=()=>{lastGrid=q;change('frame/'+q.id)};
    grid.append(btn)
 }
 if(!results.length){
    const blank=document.createElement('p');blank.className='empty';
    blank.textContent='没有找到这组画面。试试少写一个词，或清空筛选后再看。';
    grid.append(blank)
 }
 $('all').replaceChildren(grid)
}
function clearFilters(){
 $('query').value='';$('section').value='';$('weather').value='';$('pairs').checked=false;$('unique').checked=false;
 lastGrid=null;filter()
}
function changeFrame(n){
 if(cursor<0||results.length<2)return;
 const q=results[(cursor+n+results.length)%results.length];
 lastGrid=q;change('frame/'+q.id)
}
function grid(){
 filter();
 const i=results.indexOf(lastGrid),btn=i<0?null:$('all').children[i];
 if(btn){btn.focus({preventScroll:true});btn.scrollIntoView({block:'center'})}
 else window.scrollTo(0,0)
}
function refresh(){
 const h=location.hash.slice(1),deck=h==='atlas';
 const fromGrid=h.startsWith('frame/')&&!!keyMap[h.slice(6)];
 $('walkMode').setAttribute('aria-selected',String(!deck&&!fromGrid));$('albumMode').setAttribute('aria-selected',String(deck||fromGrid));
 $('routeBar').hidden=!!fromGrid;$('frameBar').hidden=!fromGrid;
 $('album').hidden=!deck;$('walk').hidden=deck;
 if(deck){grid();return}
 if(fromGrid){
    const q=keyMap[h.slice(6)];current=-1;
    if(!results.includes(q))clearFilters();
    lastGrid=q;cursor=results.indexOf(q);
    $('frameIndex').textContent=(cursor+1)+' / '+results.length;
    $('prevFrame').disabled=$('nextFrame').disabled=results.length<2;
    const r=route.find(a=>a[1]===q.id);
    const parts=(q.display||names[q.view]||q.view).split(' · ');
    const short=parts.length>1?parts.slice(1).join(' · '):parts[0];
    display(q,(parts.length>1?parts[0]:q.name)+'   /   '+q.view,short,
      r?.[5]||q.title+'。本张实机取景使用 '+q.draws+' 次绘制调用，三角面数为 '+q.tris+'。',
      r?.[6]||(q.entry==='garden112'?'从花园电梯口入场，走近长椅按 E 坐下。':q.perch?'从金塔前庭放飞相机。按 F 回到起点。':'')||({'skiff-water':'照片从湖面回望。进城后已在栈台尽头，按 E 解缆。06:00 开放，19:45 收桨，雷雨停航。','bank-walk':'从卵石岸入场，面前的河栏外就是照片里的水边。','skiff-book':'按 E 翻登记簿。雷雨时小艇停航，仍然可以在这里读一会儿。'}[q.view])||(q.view.startsWith('sample-')?'独立搭建的比例样街只在验收版中出现。':'入场位置选在附近可以落脚的地点。'),r?.[2]||arrivals[q.view])
 }else{
    current=Math.max(0,route.findIndex(a=>a[0]===h));
    cursor=-1;previousStop=current;lastGrid=null;
    const [,id,arrival,kicker,title,copy,hint]=route[current];display(keyMap[id],kicker,title,copy,hint,arrival)
 }
 window.scrollTo(0,0)
}
for(const name of new Set(captures.map(q=>q.name))){
 const title=captures.find(q=>q.name===name).title;
 $('section').add(new Option(name+' · '+title.split('·')[0].trim().slice(0,22),name))
}
for(const [key,title] of Object.entries(lightNames))if(captures.some(q=>light(q)===key))$('weather').add(new Option(title,key));
for(const [id,k,arrival,tag,title] of route){
 const b=document.createElement('button');
 b.innerHTML='<img alt=""><small></small><span></span>';
 b.querySelector('img').src=keyMap[k].url;
 b.querySelector('small').textContent=timeText(keyMap[k]);
 b.querySelector('span').textContent=title;
 b.onclick=()=>change(id);$('strip').append(b)
}
$('brand').onclick=e=>{e.preventDefault();change('river')};
$('counter').textContent=route.length+' STOPS';
$('query').oninput=$('section').onchange=$('weather').onchange=$('pairs').onchange=$('unique').onchange=()=>{lastGrid=null;filter()};
$('resetFilters').onclick=()=>{clearFilters();$('query').focus()};
$('prevFrame').onclick=()=>changeFrame(-1);
$('nextFrame').onclick=()=>changeFrame(1);
$('backToGrid').onclick=()=>change('atlas');
$('range').oninput=e=>$('picture').style.setProperty('--cut',e.target.value+'%');
$('toggle').onclick=()=>compare($('control').hidden);
$('albumMode').onclick=()=>change('atlas');$('walkMode').onclick=()=>change(route[previousStop][0]);
function go(delta){if(current<0)changeFrame(delta);else change(route[(current+delta+route.length)%route.length][0])}
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
addEventListener('keydown',e=>{
 if(e.target.matches('input,select')||e.altKey||e.ctrlKey||e.metaKey||$('walk').hidden)return;
 if(e.key==='Escape'&&current<0)change('atlas');
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}
 if(e.key.toLowerCase()==='c')compare($('control').hidden);
});
addEventListener('hashchange',refresh);refresh();
