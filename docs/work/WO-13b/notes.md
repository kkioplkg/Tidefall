# WO-13b · 午休、取花和第三只水鸟

从[蓝塔的街角](linn-trees-fair.jpg)出发，到[金塔广场](plaza-crossing-fair.jpg)，再去[镜湖野餐](lake-lunch-fair.jpg)。[散步手记](../index.html#homeflowers)可以换地点和时刻。想把花带回家，领花后留在同一局，用地图回柳岸。通过手记另开一个页面会从头开始。

## 蓝塔的午休和晚班

两个人分一张长椅。左边的人端着咖啡和[无花果挞](linn-tart-fair.jpg)，右边的人在翻河湾地图。如果已经坐在右边，读地图的人不会压在你身上。研究所下班后，隔壁的咖啡窗还开着。

[三只锌桶](linn-stems-fair.jpg)在 08:00 摆出来，19:00 收进去。预报有雨时先把[菜单立牌](linn-pies-rain.jpg)搬过门槛。路面上的碰撞也跟着收走。19:00 到 23:00，去隔壁的 [27 号取花窗](linn-gift-blue.jpg)按 E。花束从货架上消失，纸拆掉，出现在[柳岸公寓的窗边](willow-after.jpg)。先前在拱廊收过乔迁花束的住户也能看到花瓶。同一局只能领一束。

## 三个屋顶

广场入口可以看见[帮忙看弟弟的姐姐](plaza-hands-fair.jpg)。往里是沿着刻度[找年份的两个人](plaza-mark-fair.jpg)。下雨时推车的一家离开，同行的人[各自举伞](plaza-umbrella-rain.jpg)，西檐下[多一杯热茶](plaza-bench-rain.jpg)。长凳后面的小画可以读两次。厅里有人带了画，正和接待员说话。

## 画布上的第三只鸟

[两只成鸟和一只小鸟](lake-birds-fair.jpg)在浅水游动。沿芦苇走到[画架](lake-painting-fair.jpg)旁按 E，画面上会[多出一个小点](lake-after.jpg)。在黄凳上可以坐下。下雨时收野餐垫，画画的两人留在伞下。

## 复查

晴午、蓝调、阵雨依次在固定机位做遮挡检查。用不同颜色标记人物，保留不透明遮挡，至少留下 12 个像素计一人。括号内是坐靠人数。隔着玻璃能看到的顾客也计入，动画在第 12 秒取样，数值会随走动变化。

| 机位 | 晴午 | 蓝调 | 阵雨 |
|---|---|---|---|
| 蓝塔 | 14（6） | 8（4） | 7（3） |
| 金塔广场 | 14（6） | 10（5） | 9（6） |
| 镜湖西岸 | 7（4） | 5（2） | 4（2） |

旧港在同样口径下分别有 15、20、15 人，包含餐馆里用餐的客人。将室内外一起计数会超过老街的目标人数，下一轮复看屋外和桌边的位置。远处座客的细节分级调整后，蓝塔蓝调从 689 次绘制降至 679 次，五个远景与 [13a](../WO-13a/notes.md) 各通道平均绝对差四舍五入到两位为 0.00。

在仓库根目录用 Node 分别运行 `current/experiments/riverday/` 下的 `linn-lunch.test.mjs`、`plaza-life.test.mjs`、`lake-life.test.mjs`。三项合计 22,228 个位置采样，另检查推车掉头、取花、让座、时段切换、画布和水鸟航迹。水鸟单独采样 21,600 次，计入喙和尾巴的位置。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 773 | 7.14 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [pier=fair](pier-fair.jpg) | 848 | 6.52 | [774 / 5.64](../../../design/evidence/baseline/pier-fair.jpg) |
| [sapphire=fair](sapphire-fair.jpg) | 582 | 5.49 | [639 / 6.75](../../../design/evidence/baseline/sapphire-fair.jpg) |
| [sapphire=wet](sapphire-wet.jpg) | 710 | 5.96 | [602 / 5.18](../../../design/evidence/baseline/sapphire-wet.jpg) |
| [sapphire=blue](sapphire-blue.jpg) | 679 | 5.95 | [573 / 4.96](../../../design/evidence/baseline/sapphire-blue.jpg) |
| [sapphire-door=fair](sapphire-door-fair.jpg) | 516 | 3.90 | [559 / 4.36](../../../design/evidence/baseline/sapphire-door-fair.jpg) |
| [plaza=fair](plaza-fair.jpg) | 689 | 5.74 | [751 / 7.34](../../../design/evidence/baseline/plaza-fair.jpg) |
| [plaza=blue](plaza-blue.jpg) | 676 | 5.76 | [569 / 5.03](../../../design/evidence/baseline/plaza-blue.jpg) |
| [door=blue](door-blue.jpg) | 628 | 5.58 | [536 / 4.83](../../../design/evidence/baseline/door-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 674 | 5.92 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [lake-pier=blue](lake-pier-blue.jpg) | 629 | 5.60 | [565 / 5.24](../../../design/evidence/baseline/lake-pier-blue.jpg) |
| [lake-west=fair](lake-west-fair.jpg) | 384 | 4.26 | [347 / 5.11](../../../design/evidence/baseline/lake-west-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 4.00 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 429 | 6.14 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [sapphire=rain](sapphire-rain.jpg) | 684 | 5.81 | 新增机位 |
| [sapphire=1380](sapphire-1380.jpg) | 636 | 5.77 | 新增机位 |
| [plaza=rain](plaza-rain.jpg) | 680 | 5.83 | 新增机位 |
| [plaza=1380](plaza-1380.jpg) | 647 | 5.68 | 新增机位 |
| [lake-west=rain](lake-west-rain.jpg) | 352 | 4.04 | 新增机位 |
| [lake-west=blue](lake-west-blue.jpg) | 346 | 4.04 | 新增机位 |
| [lake-west=1380](lake-west-1380.jpg) | 156 | 2.89 | 新增机位 |
| [pier=rain](pier-rain.jpg) | 825 | 6.45 | 新增机位 |
| [pier=blue](pier-blue.jpg) | 857 | 6.57 | 新增机位 |
| [linn-trees=fair](linn-trees-fair.jpg) | 714 | 6.08 | 新增机位 |
| [linn-call=fair](linn-call-fair.jpg) | 404 | 3.71 | 新增机位 |
| [linn-rings=fair](linn-rings-fair.jpg) | 335 | 2.80 | 新增机位 |
| [linn-bench=fair](linn-bench-fair.jpg) | 580 | 5.67 | 新增机位 |
| [linn-table=blue](linn-table-blue.jpg) | 516 | 4.22 | 新增机位 |
| [linn-table=rain](linn-table-rain.jpg) | 532 | 4.15 | 新增机位 |
| [linn-pies=fair](linn-pies-fair.jpg) | 540 | 4.44 | 新增机位 |
| [linn-pies=rain](linn-pies-rain.jpg) | 532 | 4.23 | 新增机位 |
| [linn-window=blue](linn-window-blue.jpg) | 632 | 5.11 | 新增机位 |
| [linn-window=rain](linn-window-rain.jpg) | 664 | 5.18 | 新增机位 |
| [linn-rows=fair](linn-rows-fair.jpg) | 542 | 4.97 | 新增机位 |
| [linn-rest=fair](linn-rest-fair.jpg) | 449 | 4.67 | 新增机位 |
| [linn-tart=fair](linn-tart-fair.jpg) | 261 | 3.49 | 新增机位 |
| [linn-noon=fair](linn-noon-fair.jpg) | 179 | 2.75 | 新增机位 |
| [linn-gift=blue](linn-gift-blue.jpg) | 409 | 3.55 | 新增机位 |
| [linn-packet=blue](linn-packet-blue.jpg) | 245 | 2.17 | 新增机位 |
| [linn-petal=fair](linn-petal-fair.jpg) | 492 | 4.09 | 新增机位 |
| [linn-stems=fair](linn-stems-fair.jpg) | 419 | 3.53 | 新增机位 |
| [linn-paper=rain](linn-paper-rain.jpg) | 631 | 5.27 | 新增机位 |
| [plaza-crossing=fair](plaza-crossing-fair.jpg) | 650 | 5.59 | 新增机位 |
| [plaza-hands=fair](plaza-hands-fair.jpg) | 404 | 3.41 | 新增机位 |
| [plaza-mark=fair](plaza-mark-fair.jpg) | 465 | 4.72 | 新增机位 |
| [plaza-umbrella=rain](plaza-umbrella-rain.jpg) | 627 | 5.57 | 新增机位 |
| [plaza-canopy=rain](plaza-canopy-rain.jpg) | 421 | 4.90 | 新增机位 |
| [plaza-bench=rain](plaza-bench-rain.jpg) | 250 | 3.21 | 新增机位 |
| [plaza-waiting=fair](plaza-waiting-fair.jpg) | 582 | 4.78 | 新增机位 |
| [plaza-postcard=blue](plaza-postcard-blue.jpg) | 603 | 5.38 | 新增机位 |
| [plaza-bell=fair](plaza-bell-fair.jpg) | 421 | 4.01 | 新增机位 |
| [plaza-lens=fair](plaza-lens-fair.jpg) | 524 | 4.48 | 新增机位 |
| [plaza-commute=fair](plaza-commute-fair.jpg) | 415 | 3.89 | 新增机位 |
| [plaza-mist=rain](plaza-mist-rain.jpg) | 568 | 5.41 | 新增机位 |
| [lake-drawing=fair](lake-drawing-fair.jpg) | 379 | 4.13 | 新增机位 |
| [lake-approach=fair](lake-approach-fair.jpg) | 292 | 4.07 | 新增机位 |
| [lake-painting=fair](lake-painting-fair.jpg) | 207 | 3.03 | 新增机位 |
| [lake-birds=fair](lake-birds-fair.jpg) | 485 | 5.05 | 新增机位 |
| [lake-reeds=fair](lake-reeds-fair.jpg) | 263 | 3.70 | 新增机位 |
| [lake-lunch=fair](lake-lunch-fair.jpg) | 214 | 3.38 | 新增机位 |
| [lake-teapot=fair](lake-teapot-fair.jpg) | 295 | 3.37 | 新增机位 |
| [lake-sip=fair](lake-sip-fair.jpg) | 124 | 2.47 | 新增机位 |
| [lake-field=blue](lake-field-blue.jpg) | 690 | 5.93 | 新增机位 |
| [lake-drawing=rain](lake-drawing-rain.jpg) | 346 | 3.90 | 新增机位 |
| [lake-lunch=rain](lake-lunch-rain.jpg) | 183 | 3.16 | 新增机位 |
