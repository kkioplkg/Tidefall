# WO-04d · 白榆长桥的拱下

从[水面的灯影](../../../play/current.html?seed=331&at=1169&perch=span-approach#bridge)按 W 进入中孔。按住 X 放慢，松开 W 看拱顶的水光，按 F 可以回到桥面。也可以留在这里，等桥灯映进水里。

- [18 时 36 分](../../../play/current.html?seed=331&at=1116&perch=span-view#bridge)面向新城，抬头看光落在砖缝里的地方。
- [19 时 29 分](../../../play/current.html?seed=331&at=1169&perch=span-old#bridge)回望旧港。从右边的孔望去，能看见远处几幢灯还亮着的老房子。
- [19 时 29 分](../../../play/current.html?seed=331&at=1169#bridge)站上桥面。按 F 起飞，Ctrl 或 C 降低高度，看到落脚提示按 E。触屏用升降箭头和返回键。

![河灯](span-view-blue.jpg)

## 这条路怎么走通的

- 五孔桥的砖券和碰撞共用同一条分段轮廓。摄像机在中间三个孔能通过，另两个孔贴近岸边，水面以上没有足够净高。中孔下面按升高会停在券底，不能穿到桥面上，也不能隔着石拱落脚。
- 沿河自由飞行时，10 米以下维持每秒 10.9 米，升到 32 米恢复每秒 35.6 米。按住 X 减慢到每秒 4.48 米。Shift 仍适合赶路。飞行相机从栏杆附近起飞可以用 F 回到原处。
- 桥腹逐层砌砖，端面石块、横肋、壁龛的照明和水面反光各自留有暗部。对比[从前的拱腹](before/span-view-blue.jpg)和[现在的拱腹](span-view-blue.jpg)。这次修改没有改变桥面步行路线。
- 新的贴地高度也用于晴棚农场、旧港、金塔前庭和镜湖栈桥。到开阔处停下再落地。仍是自由飞行相机，河上没有增设载客航线。

## 复核

在仓库根目录运行 `node current/experiments/riverday/over-water.test.mjs`。检查 1,829 个券底采样点。按 12、20、30、60、120 Hz 分别运行，双向通过 60 次，桥墩阻挡 80 次，拱下升高 15 次，返回桥面 140 次，五处起降共 25 次。

`node current/experiments/riverday/span-entry.test.mjs` 用普通游戏页面逐个打开 11 个飞行地址，走一遍键盘穿桥和落地，再检查三个错误配对。图片在固定时刻拍摄，实际游玩时钟会继续走。

从手记进入中孔，键盘测试从桥心前方 36 米到券下，再到另一侧 21 米，按 F 回到桥面，重新起飞、降高、按 E 落脚都通过。四条长路线另用 `npm run test:walk` 跑完。

`view-boxes` 在这台电脑首次比对 54 对画面时，雨后旧港桥一个通道相差一级。保持源码、分辨率和断言不变，在同一张显卡上复查原始像素及重跑原测试，均为 54 对一致。没有调高容差，单次差异的原因尚未确认。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 771 | 7.21 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 682 | 6.20 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 4.09 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 423 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 763 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [span-approach=blue](span-approach-blue.jpg) | 438 | 4.39 | 新增机位 |
| [span-approach=gold](span-approach-gold.jpg) | 628 | 5.35 | 新增机位 |
| [span-approach=fair](span-approach-fair.jpg) | 565 | 4.99 | 新增机位 |
| [span-center=fair](span-center-fair.jpg) | 463 | 4.61 | 新增机位 |
| [span-view=blue](span-view-blue.jpg) | 579 | 5.15 | 新增机位 |
| [span-view=gold](span-view-gold.jpg) | 633 | 5.53 | 新增机位 |
| [span-wrap=blue](span-wrap-blue.jpg) | 571 | 5.18 | 新增机位 |
| [span-old=blue](span-old-blue.jpg) | 363 | 3.20 | 新增机位 |
| [span-side=blue](span-side-blue.jpg) | 448 | 4.77 | 新增机位 |
| [span-out=gold](span-out-gold.jpg) | 656 | 5.57 | 新增机位 |
| [span-rise=blue](span-rise-blue.jpg) | 625 | 5.17 | 新增机位 |
| [span-west=blue](span-west-blue.jpg) | 379 | 3.11 | 新增机位 |
| [span-low=gold](span-low-gold.jpg) | 549 | 4.47 | 新增机位 |
| [span-rail=fair](span-rail-fair.jpg) | 346 | 3.71 | 新增机位 |
