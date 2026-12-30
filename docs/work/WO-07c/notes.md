# WO-07c · 花箱后的面包橱窗

天刚亮时沿旧岸长街走，经过花箱，抬头看红砖檐下的麦穗。Miette 在街这一面留了一整扇橱窗。从玻璃外看过去，三层架子上是黑麦面包、黄油可颂和葡萄干卷，右手边的白盘里放着莓果挞。

[早晨的街道](../index.html#redfront) · [玻璃后面](../index.html#miette) · [三层架](../index.html#butter) · [三点前一分钟](../index.html#lastloaf) · [打烊后](../index.html#ovenlight)

## 一扇窗走过一天

| 城里的时间 | 同一扇窗 | 架上、盘里和篮子里的总数 |
|---|---|---:|
| 05:59 | [冷却架和明早的牌子](miette-front-359.jpg) | 0 |
| 06:00 | [第一炉](miette-front-360.jpg) | 32 |
| 08:46 | [早饭过后](miette-front-526.jpg) | 24 |
| 12:29 | [午间](miette-front-749.jpg) | 16 |
| 14:14 | [还剩几件](miette-front-854.jpg) | 7 |
| 15:00 | [收起托盘](miette-front-900.jpg) | 0 |
| 19:29 | [一盏小灯](miette-front-blue.jpg) | 0 |

![长棍篮和果挞](miette-basket-440.jpg)

这里是沿街观赏的橱窗。想找店主说话，可以去河边的 [BRIO](../index.html#morning)。两处的开门时间相同，沿街看面包不用按键，也没有交易。

## 画面和通行

柜台、烤架、纸屑、藤篮和面包都有厚度。只有靠近橱窗才绘制换盘的部分，时钟决定可见的点心，跨天、倒回清早或跳到下一次打烊都会重新对时。测试覆盖 17 个时刻、沿街约 155 米折返、玻璃外的站位和 BRIO 的开门与闭店互动。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [pier=fair](pier-fair.jpg) | 871 | 6.70 | [774 / 5.64](../../../design/evidence/baseline/pier-fair.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 681 | 6.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 311 | 4.10 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 430 | 6.19 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [miette-front=425](miette-front-425.jpg) | 520 | 4.38 | 新增机位 |
| [miette-front=fair](miette-front-fair.jpg) | 477 | 4.08 | 新增机位 |
| [miette-front=880](miette-front-880.jpg) | 522 | 4.34 | 新增机位 |
| [miette-front=900](miette-front-900.jpg) | 496 | 4.26 | 新增机位 |
| [miette-front=blue](miette-front-blue.jpg) | 480 | 4.25 | 新增机位 |
| [miette-icon=457](miette-icon-457.jpg) | 774 | 6.01 | 新增机位 |
| [miette-window=452](miette-window-452.jpg) | 570 | 4.71 | 新增机位 |
| [miette-walk=418](miette-walk-418.jpg) | 538 | 4.80 | 新增机位 |
| [miette-left=430](miette-left-430.jpg) | 515 | 4.33 | 新增机位 |
| [miette-basket=440](miette-basket-440.jpg) | 518 | 4.37 | 新增机位 |
| [miette-dawn=345](miette-dawn-345.jpg) | 549 | 4.63 | 新增机位 |
| [miette-approach=fair](miette-approach-fair.jpg) | 665 | 5.31 | 新增机位 |
| [miette-front=359](miette-front-359.jpg) | 503 | 4.35 | 新增机位 |
| [miette-front=360](miette-front-360.jpg) | 264 | 1.85 | 新增机位 |
| [miette-front=526](miette-front-526.jpg) | 495 | 4.31 | 新增机位 |
| [miette-front=749](miette-front-749.jpg) | 479 | 4.10 | 新增机位 |
| [miette-front=800](miette-front-800.jpg) | 516 | 4.33 | 新增机位 |
| [miette-front=854](miette-front-854.jpg) | 520 | 4.34 | 新增机位 |
| [miette-front=899](miette-front-899.jpg) | 527 | 4.34 | 新增机位 |
| [miette-front=rain](miette-front-rain.jpg) | 483 | 4.11 | 新增机位 |
| [miette-approach=gold](miette-approach-gold.jpg) | 727 | 5.79 | 新增机位 |
| [miette-walk=blue](miette-walk-blue.jpg) | 487 | 4.39 | 新增机位 |
| [miette-approach=blue](miette-approach-blue.jpg) | 555 | 4.93 | 新增机位 |
| [miette-window=blue](miette-window-blue.jpg) | 398 | 3.96 | 新增机位 |
| [pier=blue](pier-blue.jpg) | 771 | 6.33 | 新增机位 |
