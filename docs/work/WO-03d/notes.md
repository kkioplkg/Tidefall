# WO-03d · 西庭的种子，北巷的潮水

在[西庭的种子柜](../../../play/current.html?seed=331&at=1116#arbor-fold)按 E，蓝色的花从最里面那一排纸袋后升起来。纸上写着“我家没花园，在窗边试了一回。信封里是今年收的，给下一个人。” 再按一次，夹子会带着回信落回原处。

[之前的橱窗](before/arbor-porch-blue.jpg) · [西庭入夜](arbor-porch-blue.jpg) · [纸袋上的三种花](arbor-packets-fair.jpg) · [在树下坐一会儿](../../../play/current.html?seed=331&at=1169#arbor-bench)

![夹着蓝星铃的回信](reply.jpg)

## 沿着塔脚转过弯

- 西面三扇、转过弯又有三扇。抽屉、种袋、夹子、工作桌和送行的花都做在有纵深的窗内。沿街能坐在[橙树下](bench.jpg)，也可以在[雨天读木牌](arbor-letter-rain.jpg)。去镜湖认过阿尔玛的橙树，再来读会得到不同的回应。
- [DAYLIGHT 北窗](../../../play/current.html?seed=331&at=1169#solar-vases)摆着蓝星铃、珊瑚鸢和日晷花。读过北缝的三块花签，西庭的纸袋和北窗的字条会让你认出它们。窗上的黄铜指针一天绕一圈。对比[中午](solar-vases-734.jpg)和[深夜](solar-vases-1380.jpg)。
- [北巷西口](podium-lane-blue.jpg)有九盏檐灯。两处展示窗之间的路连着东廊与西庭。读过[纸卷的借阅单](../../../play/current.html?seed=331&at=1169#passage-scroll)可以到 PALE QUAY 的潮汐档案室听白榆长桥清晨的声音。再回来，单子上多了两个小圆。
- [记录仪](../../../play/current.html?seed=331&at=1169#passage-graph)重放一条旧港潮线。按 E 启动，途中可以停住，再按一次重放。全程约 9.37 秒，笔架横向走过 2.066 米，笔尖贴着纸筒上的曲线。这里的八扇窗都从街上看，室内没有开放通行。

![笔尖经过低谷](low.jpg)

## 回访

- 随游戏构建运行 `garden-walk.test.mjs`。检查 30 处站位原地存取，12 次交互、回信自动收起、离开橱窗的复位、长椅起身、5 个时刻的指针方向及笔架 44 个位置。上面三张交互照片取自在游戏里按 E 之后。
- 西面花槽、借种抽屉和长椅补上碰撞。沿塔脚检查 95 处边缘和 654 处檐口样本，最窄净距约 1.54 米。另用 6 份旧书签在界面导入、导出和再读。5 份避开新构件 0.32 至 0.56 米，1 份原位恢复，全部再次读档稳定。
- 30 组固定画面复测，绘制调用、三角面数都在基线增加 20%、25% 的预算内。把展窗外壳并入已有建筑批次后，蓝调前庭由 683 次降到 677 次。此处统计场景复杂度，帧率还会受机器和分辨率影响。
- 75 条跨区路线各走六种速度和帧率组合，共 450 次。411 个就近散步站位、197 张座椅的 587 处出发点以及四组长距离实走均通过。视锥裁剪对照 54 组，画面差异为零。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 771 | 7.21 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 682 | 6.20 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 4.09 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 423 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 763 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [arbor-lane=blue](arbor-lane-blue.jpg) | 368 | 3.76 | 新增机位 |
| [arbor-porch=gold](arbor-porch-gold.jpg) | 711 | 5.32 | 新增机位 |
| [arbor-packets=fair](arbor-packets-fair.jpg) | 570 | 4.63 | 新增机位 |
| [arbor-oranges=blue](arbor-oranges-blue.jpg) | 581 | 4.68 | 新增机位 |
| [arbor-letter=rain](arbor-letter-rain.jpg) | 560 | 4.40 | 新增机位 |
| [arbor-seat=blue](arbor-seat-blue.jpg) | 661 | 5.26 | 新增机位 |
| [arbor-blue=blue](arbor-blue-blue.jpg) | 464 | 3.86 | 新增机位 |
| [solar-court=gold](solar-court-gold.jpg) | 443 | 4.81 | 新增机位 |
| [solar-letters=fair](solar-letters-fair.jpg) | 610 | 5.18 | 新增机位 |
| [solar-vases=blue](solar-vases-blue.jpg) | 612 | 5.06 | 新增机位 |
| [solar-table=rain](solar-table-rain.jpg) | 548 | 5.04 | 新增机位 |
| [solar-corner=blue](solar-corner-blue.jpg) | 711 | 5.18 | 新增机位 |
| [arbor-bench=blue](arbor-bench-blue.jpg) | 406 | 4.13 | 新增机位 |
| [arbor-fold=gold](arbor-fold-gold.jpg) | 569 | 4.67 | 新增机位 |
| [passage-marker=fair](passage-marker-fair.jpg) | 532 | 4.23 | 新增机位 |
| [passage-stylus=blue](passage-stylus-blue.jpg) | 623 | 5.08 | 新增机位 |
| [passage-records=rain](passage-records-rain.jpg) | 628 | 5.14 | 新增机位 |
| [passage-graph=blue](passage-graph-blue.jpg) | 576 | 4.87 | 新增机位 |
| [passage-scroll=blue](passage-scroll-blue.jpg) | 482 | 4.44 | 新增机位 |
| [passage-reading=gold](passage-reading-gold.jpg) | 605 | 5.25 | 新增机位 |
| [passage-vent=fair](passage-vent-fair.jpg) | 554 | 4.95 | 新增机位 |
| [passage-pip=blue](passage-pip-blue.jpg) | 594 | 4.55 | 新增机位 |
| [passage-west=rain](passage-west-rain.jpg) | 452 | 4.68 | 新增机位 |
| [passage-case=blue](passage-case-blue.jpg) | 629 | 4.64 | 新增机位 |
| [passage-spill=blue](passage-spill-blue.jpg) | 256 | 3.43 | 新增机位 |
| [passage-drum=gold](passage-drum-gold.jpg) | 648 | 5.38 | 新增机位 |
| [passage-dusk=fair](passage-dusk-fair.jpg) | 392 | 4.11 | 新增机位 |
| [passage-anchor=blue](passage-anchor-blue.jpg) | 403 | 4.15 | 新增机位 |
| [passage-n03=rain](passage-n03-rain.jpg) | 400 | 4.07 | 新增机位 |
| [passage-entry=blue](passage-entry-blue.jpg) | 571 | 4.66 | 新增机位 |
| [arbor-lane=fair](arbor-lane-fair.jpg) | 489 | 4.46 | 新增机位 |
| [arbor-packets=blue](arbor-packets-blue.jpg) | 587 | 4.68 | 新增机位 |
| [arbor-porch=blue](arbor-porch-blue.jpg) | 468 | 3.36 | 新增机位 |
| [arbor-bench=fair](arbor-bench-fair.jpg) | 521 | 4.71 | 新增机位 |
| [solar-vases=734](solar-vases-734.jpg) | 468 | 4.39 | 新增机位 |
| [solar-vases=1380](solar-vases-1380.jpg) | 612 | 5.06 | 新增机位 |
| [solar-court=fair](solar-court-fair.jpg) | 397 | 4.34 | 新增机位 |
| [passage-marker=blue](passage-marker-blue.jpg) | 548 | 4.41 | 新增机位 |
| [passage-records=gold](passage-records-gold.jpg) | 652 | 5.39 | 新增机位 |
| [podium-east=blue](podium-east-blue.jpg) | 697 | 5.03 | 新增机位 |
| [podium-lane=blue](podium-lane-blue.jpg) | 458 | 3.97 | 新增机位 |
| [podium-backlane=blue](podium-backlane-blue.jpg) | 329 | 4.13 | 新增机位 |
| [podium-reverse=blue](podium-reverse-blue.jpg) | 340 | 4.26 | 新增机位 |
