# WO-13f · 黄油箱下的一张画

在[晴棚的自取摊](../index.html#drawing)挑一只梨。下午三点前把它送到河边小径的 BRIO。下次路过时，看看黄油箱下面。

| 14:58 · 画还没画完 | 15:04 · 小亭刚关门 |
|---|---|
| [![问问窗边的画](before.jpg)](before.jpg) | [![明早六点再来](closed.jpg)](closed.jpg) |
| **15:09 · 梨有了一扇舷窗** | **读完后还贴在街边** |
| [![黄油箱下面的画](ready.jpg)](ready.jpg) | [![能从外面读](post.jpg)](post.jpg) |

## 收摊以后也能看到

这次交梨的时间是 14:54。等十五个游戏分钟，摊位已经歇业，第一下 E 仍然可以读画。第二下再读歇业牌。果酱和梨都带来了，营业时先用果酱换一份面包，再把梨交给画画的人。

把货摊、果酱、画笔和新贴出的画合并到同一个判断里，屏幕上出现的提示与按下 E 后发生的事一致。原有的书签和画画时间仍然有效。

[摊位与收摊后的画](../../../current/experiments/riverday/brio.test.mjs)检查了过一刻钟前后的动作。[书签往返](../../../current/experiments/riverday/keepsake.test.mjs)覆盖读回临近完成的画。另从游戏导出的存档在离线浏览器里重开，图中的三次时间跳转都用面板执行。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 681 | 6.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 311 | 4.10 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 430 | 6.19 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [brio=894](brio-894.jpg) | 680 | 5.03 | 新增机位 |
| [brio=909](brio-909.jpg) | 616 | 4.86 | 新增机位 |
| [farm-honesty=fair](farm-honesty-fair.jpg) | 610 | 6.43 | 新增机位 |
| [seam-jar=fair](seam-jar-fair.jpg) | 235 | 3.52 | 新增机位 |
