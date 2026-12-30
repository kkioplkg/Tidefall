# WO-13c · 送到后门的橙子

[先在修表铺对一次表](../index.html#wren)，或者从[学校街的早晨](../index.html#hop)开走。手记里点进入游戏的按钮就能站到照片所在的位置。到玛戈后门可以停上半分钟，看送货人走个来回。

## 橙子从哪儿来

旧埠的玛戈一天收两回货。上午 10:25 至 12:41，下午 16:27 至 18:13，避开阵雨。去[自行车旁](margot-cart-fair.jpg)按 E 读收货牌。站在[门前](margot-pass-fair.jpg)能看到送货人把橙子放在窗台上，卷帘合下，等它再开，筐已经被厨房收走。拖斗里还留着一层橙子。

| 从拖斗取货 | 抱起木筐 | 放到窗台 |
|---|---|---|
| ![取](lift.jpg) | ![转身](turn.jpg) | ![放下](deliver.jpg) |
| ![收手](release.jpg) | ![卷帘合下](shut.jpg) | ![空手折返](return.jpg) |

同一条路线循环约 28 秒。六帧取自同一晴天午间和两个固定方位。前两帧在车斗前，后四帧在收货窗旁。

[午间的梨挞](margot-pear-fair.jpg)在 11:11 端上桌，17:16 收走。17:35 到 22:35 摆好[两份晚餐和一盏烛灯](margot-light-blue.jpg)。桌边的客人有十套组合，衣领、袖口、外套、脸形和发式随人变，听的人和说的人也各有动作。仍共用原有骨骼、眨眼和手里的杯子。大部分熟客仍用现有角色改造，近看还能认出相同的骨架。

## 楼上和楼下的两分钟

蓝调时的[棋桌](clock-score-blue.jpg)由一盏近处的路灯照亮。可以从[旧机位](before/clock-score-blue.jpg)看出灯下和树池的明暗变化。右边[钟楼](clock-face-blue.jpg)的窗框、窗洞和底层五格[修表铺](clock-sash-blue.jpg)有实际进深。往上的远窗沿用按住址安排的室内景，19:29 亮着 78 扇，共 195 扇。[橱窗里](clock-wren-blue.jpg)的钟永远慢两分钟。按两次 E 看修表师留下的话。

## 上课铃前，放学铃后

[早上八点十分](court-hop-490.jpg)，操场上有人[投篮](court-hoops-490.jpg)，有人把[自行车推到树下](school-towheel-490.jpg)。孩子在 08:10 至 08:30 和 15:30 至 16:30 出现。第一天[雨里的放学路](school-paving-940.jpg)和第二天[晴天同一时刻](school-paving-2380.jpg)，各有三人和五人。中午只剩[外套和书包](court-sweater-fair.jpg)。课桌、纸叶和小行星仪从窗外看得见，天黑后亮灯的只有[两间教室](class-wide-blue.jpg)。

[东廊](east-length-rain.jpg)雨落到屋檐外，门里有[拿着卡片的孩子](east-family-rain.jpg)，门外有[等雨停的朋友](east-two-rain.jpg)。灯亮后邮局有人[来取信](east-homeward-blue.jpg)。[金塔广场](plaza-fair.jpg)的树冠加密。金塔环景层的外檐向内退，从[南窗](south-window-fair.jpg)又能看到桥，从[北窗](north-window-fair.jpg)能看见近处的田。与上版[南窗](before/south-window-fair.jpg)、[北窗](before/north-window-fair.jpg)同角度对照。

## 复查

用仓库中的 `current/experiments/riverday/clock-street.test.mjs` 核对衣物和表情数据、跨日时差、卷帘和送货动作、用餐时段。学校街测试做了 27,793 次采样，东廊走过 7,050 步并检查 274 次握持。大道午休长椅顺着自行车道弯度旋转并往人行道退，原有骑行测试完整跑过。旧港桥和镜湖码头相对上版每通道平均绝对差均不超过 0.11，草甸回望四舍五入到两位仍为 0.00。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.17 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [sapphire=fair](sapphire-fair.jpg) | 582 | 5.49 | [639 / 6.75](../../../design/evidence/baseline/sapphire-fair.jpg) |
| [plaza=fair](plaza-fair.jpg) | 689 | 5.79 | [751 / 7.34](../../../design/evidence/baseline/plaza-fair.jpg) |
| [plaza=blue](plaza-blue.jpg) | 676 | 5.81 | [569 / 5.03](../../../design/evidence/baseline/plaza-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 674 | 5.94 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 4.01 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 429 | 6.14 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [pier-dining=fair](pier-dining-fair.jpg) | 931 | 6.99 | 新增机位 |
| [pier-dining=blue](pier-dining-blue.jpg) | 962 | 7.36 | 新增机位 |
| [pier-stacked=rain](pier-stacked-rain.jpg) | 603 | 4.71 | 新增机位 |
| [pier-tea=blue](pier-tea-blue.jpg) | 996 | 7.51 | 新增机位 |
| [clock-square=blue](clock-square-blue.jpg) | 410 | 4.23 | 新增机位 |
| [clock-square=fair](clock-square-fair.jpg) | 512 | 4.74 | 新增机位 |
| [clock-lamp=blue](clock-lamp-blue.jpg) | 693 | 6.13 | 新增机位 |
| [clock-score=blue](clock-score-blue.jpg) | 460 | 4.41 | 新增机位 |
| [elm-bench=fair](elm-bench-fair.jpg) | 641 | 5.51 | 新增机位 |
| [seam-byron=gold](seam-byron-gold.jpg) | 512 | 5.67 | 新增机位 |
| [linn-call=fair](linn-call-fair.jpg) | 539 | 4.34 | 新增机位 |
| [linn-table=blue](linn-table-blue.jpg) | 516 | 4.23 | 新增机位 |
| [pier-kid=rain](pier-kid-rain.jpg) | 599 | 5.31 | 新增机位 |
| [elm-bench=blue](elm-bench-blue.jpg) | 648 | 5.52 | 新增机位 |
| [plaza=rain](plaza-rain.jpg) | 683 | 5.88 | 新增机位 |
| [east-length=fair](east-length-fair.jpg) | 612 | 5.43 | 新增机位 |
| [east-length=blue](east-length-blue.jpg) | 597 | 5.38 | 新增机位 |
| [east-length=rain](east-length-rain.jpg) | 626 | 5.52 | 新增机位 |
| [east-homeward=blue](east-homeward-blue.jpg) | 555 | 5.09 | 新增机位 |
| [east-note=blue](east-note-blue.jpg) | 403 | 4.04 | 新增机位 |
| [east-bloom=fair](east-bloom-fair.jpg) | 601 | 5.42 | 新增机位 |
| [east-family=rain](east-family-rain.jpg) | 487 | 4.93 | 新增机位 |
| [east-two=rain](east-two-rain.jpg) | 409 | 4.72 | 新增机位 |
| [court-hoops=490](court-hoops-490.jpg) | 376 | 4.47 | 新增机位 |
| [court-hop=490](court-hop-490.jpg) | 493 | 4.68 | 新增机位 |
| [court-sweater=fair](court-sweater-fair.jpg) | 327 | 3.60 | 新增机位 |
| [class-wide=blue](class-wide-blue.jpg) | 692 | 5.46 | 新增机位 |
| [school-paving=940](school-paving-940.jpg) | 366 | 3.94 | 新增机位 |
| [school-paving=2380](school-paving-2380.jpg) | 191 | 2.49 | 新增机位 |
| [school-umbrella=940](school-umbrella-940.jpg) | 204 | 2.61 | 新增机位 |
| [school-towheel=490](school-towheel-490.jpg) | 340 | 3.65 | 新增机位 |
| [school-chime=fair](school-chime-fair.jpg) | 640 | 5.07 | 新增机位 |
| [class-jar=blue](class-jar-blue.jpg) | 666 | 5.42 | 新增机位 |
| [gull-wing=fair](gull-wing-fair.jpg) | 369 | 3.98 | 新增机位 |
| [gull-glide=fair](gull-glide-fair.jpg) | 366 | 3.80 | 新增机位 |
| [gull-cleat=blue](gull-cleat-blue.jpg) | 528 | 4.41 | 新增机位 |
| [linn-tart=fair](linn-tart-fair.jpg) | 472 | 5.16 | 新增机位 |
| [linn-noon=fair](linn-noon-fair.jpg) | 179 | 2.75 | 新增机位 |
| [pier-load=fair](pier-load-fair.jpg) | 484 | 4.55 | 新增机位 |
| [east-lantern=blue](east-lantern-blue.jpg) | 545 | 5.30 | 新增机位 |
| [school-shade=blue](school-shade-blue.jpg) | 288 | 3.40 | 新增机位 |
| [court-shot=fair](court-shot-fair.jpg) | 360 | 4.06 | 新增机位 |
| [east-length=1380](east-length-1380.jpg) | 558 | 5.12 | 新增机位 |
| [east-weekly=fair](east-weekly-fair.jpg) | 586 | 5.26 | 新增机位 |
| [east-two=blue](east-two-blue.jpg) | 536 | 5.28 | 新增机位 |
| [clock-wren=blue](clock-wren-blue.jpg) | 328 | 3.40 | 新增机位 |
| [clock-wren=fair](clock-wren-fair.jpg) | 448 | 4.00 | 新增机位 |
| [clock-sash=blue](clock-sash-blue.jpg) | 485 | 4.26 | 新增机位 |
| [clock-face=blue](clock-face-blue.jpg) | 380 | 3.83 | 新增机位 |
| [clock-face=fair](clock-face-fair.jpg) | 494 | 4.35 | 新增机位 |
| [clock-lamp=fair](clock-lamp-fair.jpg) | 542 | 5.40 | 新增机位 |
| [clock-square=rain](clock-square-rain.jpg) | 491 | 4.51 | 新增机位 |
| [pier=rain](pier-rain.jpg) | 838 | 6.51 | 新增机位 |
| [pier=blue](pier-blue.jpg) | 867 | 6.63 | 新增机位 |
| [pier=1380](pier-1380.jpg) | 481 | 3.92 | 新增机位 |
| [class-leaf=fair](class-leaf-fair.jpg) | 644 | 5.28 | 新增机位 |
| [class-orbit=fair](class-orbit-fair.jpg) | 525 | 4.72 | 新增机位 |
| [class-jar=fair](class-jar-fair.jpg) | 504 | 4.20 | 新增机位 |
| [court-leap=2380](court-leap-2380.jpg) | 660 | 5.20 | 新增机位 |
| [court-hop=2380](court-hop-2380.jpg) | 468 | 4.09 | 新增机位 |
| [school-umbrella=2380](school-umbrella-2380.jpg) | 231 | 3.36 | 新增机位 |
| [school-rack=rain](school-rack-rain.jpg) | 414 | 4.05 | 新增机位 |
| [plaza-umbrella=rain](plaza-umbrella-rain.jpg) | 495 | 4.99 | 新增机位 |
| [linn-bench=fair](linn-bench-fair.jpg) | 714 | 6.29 | 新增机位 |
| [margot-pear=fair](margot-pear-fair.jpg) | 734 | 6.00 | 新增机位 |
| [margot-hands=fair](margot-hands-fair.jpg) | 376 | 3.29 | 新增机位 |
| [margot-light=blue](margot-light-blue.jpg) | 624 | 4.92 | 新增机位 |
| [margot-supper=blue](margot-supper-blue.jpg) | 556 | 4.26 | 新增机位 |
| [margot-toast=blue](margot-toast-blue.jpg) | 531 | 4.70 | 新增机位 |
| [margot-taking=fair](margot-taking-fair.jpg) | 566 | 5.03 | 新增机位 |
| [margot-cart=fair](margot-cart-fair.jpg) | 235 | 2.69 | 新增机位 |
| [margot-cart=rain](margot-cart-rain.jpg) | 551 | 4.93 | 新增机位 |
| [margot-pass=fair](margot-pass-fair.jpg) | 572 | 4.95 | 新增机位 |
| [margot-ramp=fair](margot-ramp-fair.jpg) | 229 | 2.57 | 新增机位 |
| [margot-ramp=blue](margot-ramp-blue.jpg) | 590 | 5.21 | 新增机位 |
