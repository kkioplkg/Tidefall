# WO-14b · 从南窗认出走过的路

**建议从[南窗](../index.html#sill)开始。** 离开手记进入游戏后，可以按 1 去旧港桥，按 5 去镜湖，按 M 选晴棚，最后按 4 回到环景厅。中间留在同一次散步里。按 E 靠窗，走过的地名泛着金色。站起来往西走，能看见拉克和父亲在放两条金属鳐。

## 走过的路

| 初到 | 去过旧港桥 | 又到过镜湖 | 再去过晴棚 |
|---|---|---|---|
| ![初到](south-before.jpg) | ![桥](south-origin.jpg) | ![桥和湖](south-park.jpg) | ![三站](south-farm.jpg) |

以 960 × 600 的南窗视角测量，三处地面的横向位置依次是 171、480、763 像素，铜箭头也在这三列。距离按金塔到地标的平面直线距离取整到十米。竖屏一次只能看到中间一段，可以左右拖动。回到横屏或起身再靠回窗边，能重新对准。

- [北窗](north-after.jpg) 对应西岬灯塔和北缝。[南窗西侧](port-after.jpg) 的 PORT OF LINN 指向两百米外的 DUNE 展厅。从这里看它就在窗沿下面，屋顶会被挡住。还没有设定真实的星港落地点。
- 在地面步行或从地图抵达都算去过。飞过、路过高空、拿远摄镜头看都不计。实拍组图用同一场景连续移到各个地标后再回窗边。固定机位表采用无人取景模式，即使从桥头开始拍摄，也不会给散步添上一次到访。
- [两条鳐](../index.html#goldfish) 每天 09:17 到 20:24 之间出现在南窗。小的晚两秒转向。看[第一拍](rays-0.jpg)、[回头](rays-2.jpg)、[跟上来](rays-5.jpg)。在西窗还会碰到[找船的两个人](glass-horizon-gold.jpg)。原有的长椅可以看[西侧正中](bench-west-centre.jpg)和[东侧椅端](bench-east-side.jpg)的视野。

## 晴棚的薄荷

从[茶台](../index.html#mint)按 E，等水接满再按 E。带着茶沿长桌靠厅内的一侧走约八米，到紫外套对面的空座，按 E 坐下。低头能看见刚才那杯茶。起身时杯子会收走。走路时不显示手和杯子的模型。把下面的桌边机位单独打开，可以直接遇见对面的人，茶要自己去接。

| 接水 | 满杯 | 端走 | 坐下 | 低头 |
|---|---|---|---|---|
| ![壶嘴](tea-pour.jpg) | ![满杯](tea-full.jpg) | ![已经端走](tea-empty.jpg) | ![桌边](tea-guest.jpg) | ![杯子在身前](tea-seated.jpg) |

长桌有八把椅子，六个人轮流来坐。中午 11:34 到 13:47、晚上 18:14 到 23:34，[坐在对面](../index.html#fourteen)会听到十四楼那间办公室的事。另两把空椅常年留给来客。上面几张互动照取自同一次接茶和落座，中间移到座位前。过道另行检查。

## 望远镜里的奥洛斯

走到露天星台北端，[按 E 读地上的方位](../index.html#dial)。站到[铜镜筒](../index.html#transit)跟前按 E，用 Z 或屏幕上的按钮在两个天体之间切换。用滚轮或双指缩放，拖动可以中断转向。再按 E 或 Esc 离开。指针和镜筒随时间转动，目镜里仍是游戏正在绘制的天空。手动瞄准后视角停在你选的方向，天体会慢慢走出视野。可以切换两次重新找回它。

| 晴午 | 黄昏 | 夜里 | 雨中 |
|---|---|---|---|
| ![大弧线](telescope-2174.jpg) | ![云带](telescope-1169.jpg) | ![夜空](telescope-1370.jpg) | ![雨](telescope-984.jpg) |
| ![日间小卫星](moon-2174.jpg) | ![切换](moon-1169.jpg) | ![夜间](moon-1370.jpg) | ![云中](moon-984.jpg) |

[第一天 05:40](moon-340.jpg) 与 [第二天 06:06](moon-1806.jpg) 是两个晨间样本。没有为了拍摄拨开云层或另加一颗卫星。

## 复走

- [场景与碰撞](../../../current/experiments/riverday/upper-life.test.mjs) 取南窗、两翼过道、茶台、屋顶等五条路径共 1,210 个位置，另测椅子和镜筒占位、时间切换、六块铜牌亮度、接茶与落座。用 21 个独立起点检查漏记和误记。北缝花园路八号的果酱厨房只点亮北缝，借艇屋两端和镜湖北岸步道都能点亮镜湖。走上旧港桥两端就能认出桥，无需再绕去中间。两条鳐的中心最小间距约 90 厘米。拉克两手与线轴的最大采样误差约 1.4 厘米。
- [浏览器操作](../../../current/experiments/riverday/upper-keys.test.mjs) 检查 E、Z、滚轮、拖动打断、390 × 844 竖屏按钮及模拟双指缩放、起身恢复原状，以及依次按 1、5、4 时留下的到访记录。
- 与 WO-14a 相比，旧港桥、镜湖栈桥、环景厅朝外两面窗和草甸回望五幅照片的 RGB 平均绝对差保留两位小数均为 0.00。新增物件可以从窗内、靠窗和屋顶的近景看到。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [home-gable=blue](home-gable-blue.jpg) | 479 | 4.11 | [401 / 3.54](../../../design/evidence/baseline/home-gable-blue.jpg) |
| [plaza=blue](plaza-blue.jpg) | 676 | 5.85 | [569 / 5.03](../../../design/evidence/baseline/plaza-blue.jpg) |
| [lobby=fair](lobby-fair.jpg) | 523 | 4.42 | [525 / 4.76](../../../design/evidence/baseline/lobby-fair.jpg) |
| [east-flank=fair](east-flank-fair.jpg) | 459 | 4.82 | [546 / 6.22](../../../design/evidence/baseline/east-flank-fair.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 674 | 5.95 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 310 | 4.02 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 430 | 6.19 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [glass-bay=fair](glass-bay-fair.jpg) | 358 | 4.28 | 新增机位 |
| [glass-bay=blue](glass-bay-blue.jpg) | 352 | 4.24 | 新增机位 |
| [glass-west=fair](glass-west-fair.jpg) | 600 | 7.05 | 新增机位 |
| [glass-tide=fair](glass-tide-fair.jpg) | 151 | 3.30 | 新增机位 |
| [glass-pair=fair](glass-pair-fair.jpg) | 96 | 2.39 | 新增机位 |
| [glass-river=fair](glass-river-fair.jpg) | 111 | 2.34 | 新增机位 |
| [glass-guest=fair](glass-guest-fair.jpg) | 347 | 5.35 | 新增机位 |
| [glass-wings=fair](glass-wings-fair.jpg) | 64 | 1.58 | 新增机位 |
| [glass-horizon=gold](glass-horizon-gold.jpg) | 501 | 6.63 | 新增机位 |
| [glass-work=fair](glass-work-fair.jpg) | 403 | 3.98 | 新增机位 |
| [glass-quiet=fair](glass-quiet-fair.jpg) | 366 | 5.19 | 新增机位 |
| [glass-night=blue](glass-night-blue.jpg) | 422 | 6.33 | 新增机位 |
| [glass-night=1340](glass-night-1340.jpg) | 263 | 5.12 | 新增机位 |
| [glass-night=193](glass-night-193.jpg) | 263 | 5.12 | 新增机位 |
| [glass-raise=blue](glass-raise-blue.jpg) | 233 | 2.63 | 新增机位 |
| [glass-kettle=fair](glass-kettle-fair.jpg) | 559 | 6.74 | 新增机位 |
| [glass-pour=blue](glass-pour-blue.jpg) | 394 | 3.82 | 新增机位 |
| [glass-office-seat=blue](glass-office-seat-blue.jpg) | 305 | 3.29 | 新增机位 |
| [glass-office-seat=fair](glass-office-seat-fair.jpg) | 446 | 3.96 | 新增机位 |
| [glass-fold=blue](glass-fold-blue.jpg) | 266 | 3.77 | 新增机位 |
| [glass-early=blue](glass-early-blue.jpg) | 353 | 5.37 | 新增机位 |
| [glass-reel=fair](glass-reel-fair.jpg) | 575 | 6.96 | 新增机位 |
| [glass-seat-west-centre=fair](glass-seat-west-centre-fair.jpg) | 285 | 3.62 | 新增机位 |
| [glass-seat-east-side=fair](glass-seat-east-side-fair.jpg) | 379 | 6.12 | 新增机位 |
| [summit-approach=fair](summit-approach-fair.jpg) | 226 | 3.02 | 新增机位 |
| [summit-lens=blue](summit-lens-blue.jpg) | 353 | 3.69 | 新增机位 |
| [summit-lens=fair](summit-lens-fair.jpg) | 354 | 3.72 | 新增机位 |
| [summit-plate=fair](summit-plate-fair.jpg) | 246 | 2.11 | 新增机位 |
| [summit-lead=blue](summit-lead-blue.jpg) | 444 | 4.20 | 新增机位 |
| [summit-track=gold](summit-track-gold.jpg) | 319 | 3.37 | 新增机位 |
| [summit-instrument=blue](summit-instrument-blue.jpg) | 353 | 3.49 | 新增机位 |
| [glass-wings=rain](glass-wings-rain.jpg) | 215 | 2.76 | 新增机位 |
| [glass-pair=blue](glass-pair-blue.jpg) | 249 | 3.57 | 新增机位 |
| [glass-guest=blue](glass-guest-blue.jpg) | 347 | 5.36 | 新增机位 |
| [glass-tide=blue](glass-tide-blue.jpg) | 125 | 2.70 | 新增机位 |
| [glass-night=rain](glass-night-rain.jpg) | 406 | 6.29 | 新增机位 |
| [summit-plate=blue](summit-plate-blue.jpg) | 401 | 3.28 | 新增机位 |
| [summit-lens=rain](summit-lens-rain.jpg) | 344 | 3.69 | 新增机位 |
