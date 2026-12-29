# WO-10 · 往西，去晴棚

在地图上选「晴棚农场」。从镜湖栈桥出发也可以沿导航走过去。路口左手是面向农场小路的自取摊。沿田路到白杨树旁，转向北，第一栋玻璃棚的两头都能进。再往西是谷仓。回到路口，在农舍门廊坐一会儿，向南能走到梨园和麦田。

## 从麦田到旧港

1. 在摊位左侧按 E 拿一只梨，右侧是铜筹罐。自取和铜筹互不影响，没有消费和任务记录。
2. 进[一号玻璃棚](farm-inside-fair.jpg)。番茄串、草莓、罗勒和细香葱之间留了一块[空床](farm-school-fair.jpg)。读过孩子们的牌子，向西走到[装箱台](farm-shelves-330.jpg)，看木箱上那只歪梨和送货单。
3. 05:18 [浮空送货车](farm-cart-316.jpg)从谷仓出发，绕过镜湖南端。05:50 经过[旧港桥](farm-crossing-350.jpg)，05:56 在 BRIO 后侧[停靠](farm-end-356.jpg)。六点收货，06:16 返程，06:54 回到院子。靠站后可以绕车走，途中碰到行人会升高让路。换时间和隔天再来都按这条路走。
4. 带着梨在 06:00 至 15:00 找面包师。游戏里过一刻钟，柜台左边的黄油箱下会多一张小画。可原地等约 75 秒，也可以通过 T 往前跳。对照一下[刚交到他手里](before/farm-drawing-734.jpg)和[后来](farm-drawing-734.jpg)。这是同一次游玩中能留下的变化，刷新页面会重置。只有这张图需要先互动才能复现。

## 空间和尺度

- [路口原貌](before/west-farm-fair.jpg) · [镜湖西侧](west-farm-fair.jpg) · [路网](farm-plan-fair.jpg) · [农舍](farm-house-fair.jpg) · [傍晚](farm-house-blue.jpg)。农舍带门廊、后院和工具间，谷仓 9 × 18 米。三栋 8 × 30 米的玻璃棚有分开的滑门、悬窗、排水槽和桁架。开放一号，两侧十二张种植床，中间净宽 1.24 米。另两栋和农舍只做外部，谷仓保留门内浅景。
- [六块田](farm-country-gold.jpg)的田垄都沿各自中心与金塔的连线裁进地块。近处两层麦穗随风摆动，远处保留土垄和分块。好看的角度在[麦田南端](farm-rows-gold.jpg)。果园有 9 行、每行 8 株梨树，行距 5 米、株距 4 米。玻璃棚附近保留树篱和浅沟，步道与岸边不盖房。
- [镜湖原机位](lake-west-fair.jpg) · [同处拉近](farm-lake-fair.jpg)。更远的农场在[南窗原有视角](south-window-fair.jpg)以外。按原机位投影，路口横坐标约 1211，画面宽度只有 960。保留原图和朝向，依照 TF-1AD88F9 的建议在同一落脚点向西转约 36 度。[左半是湖、右半是晴棚](farm-turn-fair.jpg)，再[拉近一点](farm-tower-fair.jpg)能分清三道屋脊和果园。没有把农田挪到湖岸。
- 农场夜灯借用原有路灯索引贴图的空位，风和光照沿用城市时钟。这里的麦田是新加在城市西边的田块，河口草甸、天空和水系没有移动。

## 测试

在仓库根目录运行 `node current/experiments/riverday/farm.test.mjs`。沿导航从栈桥到农场实际约 709 米，场内及接驳约 246 米，回旧岸约 1188 米。共 13 次互动。检查两端通行、种植床和非开放房间碰撞、避雨、恢复位置、门廊入座、交梨后画作延时出现。全程 1299 米的送货路线以 18 厘米间隔检查了 7217 个位置，也检查时钟跳跃、次日重复、停车位占用和让行。

`npm run test:walk` 覆盖全图 31 个目的地可落脚性、19 段长线行程和海岸操作。另在实际地图选择晴棚、镜湖并传送。五张保护视线与 WO-09b 比较，解码后平均每通道差异四舍五入至百分位均为 0。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 748 | 6.99 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 652 | 5.88 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [lake-west=fair](lake-west-fair.jpg) | 334 | 4.14 | [347 / 5.11](../../../design/evidence/baseline/lake-west-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [west-farm=fair](west-farm-fair.jpg) | 174 | 3.03 | [240 / 4.65](../../../design/evidence/baseline/west-farm-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 760 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [farm-turn=fair](farm-turn-fair.jpg) | 335 | 4.19 | 新增机位 |
| [farm-tower=fair](farm-tower-fair.jpg) | 69 | 2.11 | 新增机位 |
| [farm-plan=fair](farm-plan-fair.jpg) | 149 | 2.42 | 新增机位 |
| [farm-fork=fair](farm-fork-fair.jpg) | 168 | 3.80 | 新增机位 |
| [farm-lea=fair](farm-lea-fair.jpg) | 112 | 2.34 | 新增机位 |
| [farm-lane=fair](farm-lane-fair.jpg) | 438 | 5.47 | 新增机位 |
| [farm-roof=fair](farm-roof-fair.jpg) | 168 | 3.68 | 新增机位 |
| [farm-lake=fair](farm-lake-fair.jpg) | 162 | 2.91 | 新增机位 |
| [farm-country=gold](farm-country-gold.jpg) | 649 | 5.65 | 新增机位 |
| [farm-rows=fair](farm-rows-fair.jpg) | 637 | 6.14 | 新增机位 |
| [farm-rows=gold](farm-rows-gold.jpg) | 651 | 6.21 | 新增机位 |
| [farm-pears=fair](farm-pears-fair.jpg) | 241 | 3.58 | 新增机位 |
| [farm-house=fair](farm-house-fair.jpg) | 114 | 3.27 | 新增机位 |
| [farm-house=blue](farm-house-blue.jpg) | 248 | 3.92 | 新增机位 |
| [farm-barn=fair](farm-barn-fair.jpg) | 246 | 4.04 | 新增机位 |
| [farm-avenue=blue](farm-avenue-blue.jpg) | 269 | 4.25 | 新增机位 |
| [farm-front=fair](farm-front-fair.jpg) | 268 | 3.75 | 新增机位 |
| [farm-front=blue](farm-front-blue.jpg) | 266 | 3.78 | 新增机位 |
| [farm-inside=fair](farm-inside-fair.jpg) | 279 | 3.89 | 新增机位 |
| [farm-work=rain](farm-work-rain.jpg) | 601 | 5.49 | 新增机位 |
| [farm-aisle=blue](farm-aisle-blue.jpg) | 280 | 3.99 | 新增机位 |
| [farm-grove=fair](farm-grove-fair.jpg) | 557 | 5.57 | 新增机位 |
| [farm-school=fair](farm-school-fair.jpg) | 167 | 3.36 | 新增机位 |
| [farm-shelves=330](farm-shelves-330.jpg) | 264 | 3.95 | 新增机位 |
| [farm-tag=fair](farm-tag-fair.jpg) | 257 | 3.82 | 新增机位 |
| [farm-stall=fair](farm-stall-fair.jpg) | 322 | 5.03 | 新增机位 |
| [farm-stall=blue](farm-stall-blue.jpg) | 449 | 5.61 | 新增机位 |
| [farm-honesty=fair](farm-honesty-fair.jpg) | 590 | 6.26 | 新增机位 |
| [farm-copper=fair](farm-copper-fair.jpg) | 182 | 3.96 | 新增机位 |
| [farm-cart=316](farm-cart-316.jpg) | 248 | 3.93 | 新增机位 |
| [farm-dawn=321](farm-dawn-321.jpg) | 117 | 3.25 | 新增机位 |
| [farm-crossing=350](farm-crossing-350.jpg) | 290 | 3.70 | 新增机位 |
| [farm-end=356](farm-end-356.jpg) | 825 | 6.66 | 新增机位 |
| [farm-end=364](farm-end-364.jpg) | 896 | 6.87 | 新增机位 |
| [farm-drawing=734](farm-drawing-734.jpg) | 184 | 1.52 | 新增机位 |
