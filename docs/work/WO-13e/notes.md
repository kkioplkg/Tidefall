# WO-13e · 外婆的末班船与雨中的长椅

## 最后两扇窗

![外婆手里的船](port-boat-hand-blue.jpg)

在[玛戈的转角](../index.html#lightsaboard)碰到外婆和孩子时，小船前舱有三扇亮窗。按 E，后面两扇也亮起来，船尾的红灯跟着亮。再按一次听听末班船的故事。

[点亮之后](after-dark.jpg)是从游戏实际入口按 E 再按 H 所拍。两个人在无雨的 17:54 到 21:08 出门，孩子伸手时外婆把船往下放。18:23 到 20:14，沿着窗往回走能遇到[捧花的人](port-flowers-blue.jpg)。

## 没有带伞的人往哪儿坐

[两个人把河湾图摊在长椅上](blue-read-blue.jpg)。吃挞的那位先到，另一边空着的时候你也可以坐。你要是已经坐下了，晚来的客人不会占那个位置。

[下雨的时候](blue-coffee-rain.jpg)，树下的读报人会把那一页带进咖啡窗旁边的雨棚。靠街的小圆桌连同椅背向里收了些。对面的行人沿着榆树下的人行道走到路口，把红色车道留给自行车。

[西岸的绿伞](port-rain-walk-rain.jpg)和[北岸的棕伞](port-north-walk-rain.jpg)一人一把。下雨以后，一只手得撑伞，另一只还得提包或者抱着那本书。

## 街面复查

按固定时刻和原机位逐人核对。数字为街面可见人数，括号内为坐着或靠着的人。咖啡座和门廊计入，室内另列在[逐镜记录](street.csv)。

| 地方 | 晴午 | 亮灯后 | 阵雨 | 阵雨时所在的位置 |
| --- | ---: | ---: | ---: | --- |
| 旧港 | 9（7） | 14（8） | 9（6） | 檐下和固定伞 6，手伞 3 |
| 蓝塔 | 14（6） | 8（5） | 10（4） | 檐下和固定伞 9，手伞 1 |
| 金塔 | 14（6） | 10（5） | 9（6） | 檐下和固定伞 6，手伞 3 |
| 镜湖 | 7（4） | 5（2） | 4（2） | 棚下 2，手伞 2 |

- 保留场景深度，给角色单独着色。960 × 600 至少露出 12 个像素才计数，1280 × 800 取 22 个。12 帧在两种尺寸下的街面人数一致。结伴时要同组两人都能看见。坐靠占比最低 40%，结伴占比最低 40%。
- 同一蓝调时刻，在 0、7、12、19、27、36、45、55 秒复看，旧港 12 至 14 人，蓝塔 8 人。街上的人会走出镜头。四幅雨景按檐面、伞面和人物头部的位置检查遮挡，没有逐滴模拟雨水碰撞。
- `blue-lunch.test.mjs` 复查 288 次头部位置、椅角和 762 个步行位置。`port-evening.test.mjs` 检查船身、两只手和孩子的动作，以及在转角经过的行人。`lake-life.test.mjs` 检查八次撑收伞、邻近行人的间距和有人坐下的情况。
- 与 WO-13d 对照，旧港桥、镜湖码头、金塔南北窗和草甸回望的 RGB 平均绝对差四舍五入到两位小数均为 0.00。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [pier=fair](pier-fair.jpg) | 871 | 6.67 | [774 / 5.64](../../../design/evidence/baseline/pier-fair.jpg) |
| [sapphire=fair](sapphire-fair.jpg) | 582 | 5.53 | [639 / 6.75](../../../design/evidence/baseline/sapphire-fair.jpg) |
| [sapphire=blue](sapphire-blue.jpg) | 686 | 6.06 | [573 / 4.96](../../../design/evidence/baseline/sapphire-blue.jpg) |
| [plaza=fair](plaza-fair.jpg) | 689 | 5.83 | [751 / 7.34](../../../design/evidence/baseline/plaza-fair.jpg) |
| [plaza=blue](plaza-blue.jpg) | 676 | 5.85 | [569 / 5.03](../../../design/evidence/baseline/plaza-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 674 | 5.95 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [lake-west=fair](lake-west-fair.jpg) | 386 | 4.27 | [347 / 5.11](../../../design/evidence/baseline/lake-west-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 4.01 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 429 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [pier=blue](pier-blue.jpg) | 771 | 6.31 | 新增机位 |
| [pier=rain](pier-rain.jpg) | 871 | 6.64 | 新增机位 |
| [sapphire=rain](sapphire-rain.jpg) | 698 | 5.93 | 新增机位 |
| [plaza=rain](plaza-rain.jpg) | 549 | 5.30 | 新增机位 |
| [lake-west=blue](lake-west-blue.jpg) | 349 | 4.05 | 新增机位 |
| [lake-west=rain](lake-west-rain.jpg) | 356 | 4.05 | 新增机位 |
| [port-boat-visit=blue](port-boat-visit-blue.jpg) | 896 | 6.72 | 新增机位 |
| [port-boat-hand=blue](port-boat-hand-blue.jpg) | 300 | 2.33 | 新增机位 |
| [port-flowers=blue](port-flowers-blue.jpg) | 514 | 4.97 | 新增机位 |
| [port-rain-walk=rain](port-rain-walk-rain.jpg) | 637 | 5.34 | 新增机位 |
| [port-north-walk=rain](port-north-walk-rain.jpg) | 419 | 4.37 | 新增机位 |
| [blue-coffee=rain](blue-coffee-rain.jpg) | 518 | 4.06 | 新增机位 |
| [blue-read=blue](blue-read-blue.jpg) | 400 | 4.52 | 新增机位 |
| [blue-front=blue](blue-front-blue.jpg) | 379 | 3.51 | 新增机位 |
| [blue-table=rain](blue-table-rain.jpg) | 613 | 5.11 | 新增机位 |
| [blue-chairs=rain](blue-chairs-rain.jpg) | 274 | 2.29 | 新增机位 |
| [port-rain-lane=rain](port-rain-lane-rain.jpg) | 274 | 3.58 | 新增机位 |
| [port-corner=blue](port-corner-blue.jpg) | 800 | 6.31 | 新增机位 |
| [port-dusk=blue](port-dusk-blue.jpg) | 724 | 5.97 | 新增机位 |
| [port-porch=blue](port-porch-blue.jpg) | 309 | 3.20 | 新增机位 |
| [port-boat=blue](port-boat-blue.jpg) | 723 | 5.82 | 新增机位 |
| [blue-roof=rain](blue-roof-rain.jpg) | 681 | 5.74 | 新增机位 |
| [blue-lab=blue](blue-lab-blue.jpg) | 573 | 4.77 | 新增机位 |
| [blue-outside=blue](blue-outside-blue.jpg) | 447 | 4.66 | 新增机位 |
| [blue-chairs=blue](blue-chairs-blue.jpg) | 344 | 3.30 | 新增机位 |
| [blue-table=blue](blue-table-blue.jpg) | 394 | 3.56 | 新增机位 |
| [blue-coffee=blue](blue-coffee-blue.jpg) | 294 | 2.47 | 新增机位 |
| [blue-read=fair](blue-read-fair.jpg) | 407 | 4.60 | 新增机位 |
| [blue-read=rain](blue-read-rain.jpg) | 400 | 4.42 | 新增机位 |
| [blue-chairs=fair](blue-chairs-fair.jpg) | 508 | 4.15 | 新增机位 |
| [blue-front=rain](blue-front-rain.jpg) | 518 | 3.99 | 新增机位 |
| [blue-outside=rain](blue-outside-rain.jpg) | 446 | 4.53 | 新增机位 |
| [port-boat-visit=fair](port-boat-visit-fair.jpg) | 871 | 6.60 | 新增机位 |
| [port-boat-visit=1073](port-boat-visit-1073.jpg) | 907 | 6.88 | 新增机位 |
| [port-boat-visit=1075](port-boat-visit-1075.jpg) | 927 | 7.03 | 新增机位 |
| [port-boat-visit=1269](port-boat-visit-1269.jpg) | 849 | 6.36 | 新增机位 |
| [port-boat-visit=rain](port-boat-visit-rain.jpg) | 836 | 6.27 | 新增机位 |
| [port-flowers=1215](port-flowers-1215.jpg) | 628 | 5.44 | 新增机位 |
| [port-rain-walk=fair](port-rain-walk-fair.jpg) | 695 | 5.68 | 新增机位 |
| [port-north-walk=fair](port-north-walk-fair.jpg) | 281 | 3.75 | 新增机位 |
| [port-rain-lane=fair](port-rain-lane-fair.jpg) | 156 | 3.12 | 新增机位 |
| [port-flowers=fair](port-flowers-fair.jpg) | 473 | 4.50 | 新增机位 |
| [linn-window=rain](linn-window-rain.jpg) | 659 | 5.18 | 新增机位 |
| [linn-bench=blue](linn-bench-blue.jpg) | 675 | 6.16 | 新增机位 |
| [linn-trees=fair](linn-trees-fair.jpg) | 711 | 6.13 | 新增机位 |
| [sapphire-lane=blue](sapphire-lane-blue.jpg) | 600 | 5.02 | 新增机位 |
| [elm-bench=fair](elm-bench-fair.jpg) | 641 | 5.52 | 新增机位 |
| [elm-push=blue](elm-push-blue.jpg) | 614 | 5.71 | 新增机位 |
| [pier-dining=blue](pier-dining-blue.jpg) | 869 | 7.11 | 新增机位 |
| [margot-supper=blue](margot-supper-blue.jpg) | 584 | 4.55 | 新增机位 |
| [willow-tea=blue](willow-tea-blue.jpg) | 391 | 3.67 | 新增机位 |
| [clock-square=blue](clock-square-blue.jpg) | 410 | 4.23 | 新增机位 |
