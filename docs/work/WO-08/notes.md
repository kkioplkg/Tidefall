# WO-08 · 镜湖借艇与船木长廊

> 此页保留第一版的开放时间与测试记录。自 [WO-09b](../WO-09b/notes.md) 起改为每天 06:00 至 19:45，傍晚可以在湖上看见金塔亮灯。

晴天，船屋里那本登记簿压着几枚铜筹。一顶草帽留在长凳上，旁边的书倒扣着。下雨再回长廊，会碰到几位过来躲雨的人。

## 怎么下水

- 打开地图选「镜湖船屋」，沿正前方的木栈台走到底。也能从原来的镜湖栈桥步行约 283 米过来。船屋在西南岸，有两条林间小路连到环湖步道。
- 每天 06:00 开始，18:53 收桨，雷雨暂停。按 E 自取 01 号 MINNOW，等船滑出泊位，用 W / S 前进或倒划，A / D 转向，Shift 加快。拖动视线，V 切船头与跟船视角，H 隐藏界面。
- 按 E 沿来路还艇，再按一次可直接靠岸。返航途中想继续玩，松开再按 WASD。已经开始靠泊、遇到雷雨或过了收桨时间就先还艇。落脚点保留在原栈台，登艇中途换去别的地点也会还艇。
- [离岸看塔](ride-astern-gold.jpg) · [船头](ride-bow-gold.jpg) · [侧看船身](ride-broadside-gold.jpg) · [转向](ride-island-gold.jpg)

## 木作与水面

长廊 60 米，南头另有一间 3 × 4 米的借艇屋。六条小艇共用同一套肋骨和木板形状，四条上架、两条下水。仅 MINNOW 可借。借艇不收钱，也无需先读登记簿。船屋的牌子用英文，登记簿提供中文说明。

原堤岸和栈台有 2.4 米高差。木栈台长约 20 米，先缓降再接一段水平踏板。檐下灯光朝下，最高光源离地不超过 2.4 米。人物沿用步行时的 Rowan 模型，在坐姿上解算双臂，使手随桨柄运动。桨打下的水纹留在落桨位置，逐渐散开。小艇运动采用速度、转向惯性与水深约束，返航只在水域内缩短路径。

## 实测

- `node current/experiments/riverday/skiff.test.mjs`。两侧入口、长椅、登记簿和坡道实走 202.2 米，单步最高 9 厘米。14 次互动，验证离岸、返航接管、跳到夜晚、提前靠岸和地图传送。一次划离原位约 45 米。长廊的白天活动席位晴时 2、雨时 6、深夜 0，远处会简化或隐藏。
- `node current/experiments/riverday/rowing.test.mjs`。100 趟固定种子的转向与返航，430000 步手动航行、224251 步自动返航的坐标均在可航区。最先在栈台拐角出现的越界已经用加密采样和预留间距修正。正常划桨一周期抽样 128 个时刻，两手食指到桨柄中心的最大距离为 17 毫米。
- Chrome 离线实按 E、W、V、E、E 和 M，检查进入船头视角、靠岸、点地图回长廊。晴天、蓝调的旧栈桥各与 WO-06b 同一渲染顺序比对，中间 480 × 600 像素均相同。远望的长廊压在岸线上，近看人物请用 [檐下晴天](skiff-wait-fair.jpg) 和 [檐下阵雨](skiff-wait-rain.jpg)。
- `npm run test:walk` 四组通过，19 段约 15.4 公里的跨区路线仍能走完。新增船屋后地图共 29 站，检查了每个落脚点、全部地图按钮及船屋的实际传送。
- 下表 `ride-` 六张为控制器实拍，运行 skiff.test.mjs 即可从本地 qa/riverday/mirror-skiff 复现，使用相同宽度和画质。其余取自固定机位。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 687 | 6.45 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 850 | 8.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [lake-pier=blue](lake-pier-blue.jpg) | 568 | 5.22 | [565 / 5.24](../../../design/evidence/baseline/lake-pier-blue.jpg) |
| [lake-west=fair](lake-west-fair.jpg) | 352 | 5.09 | [347 / 5.11](../../../design/evidence/baseline/lake-west-fair.jpg) |
| [lake-sw=fair](lake-sw-fair.jpg) | 162 | 3.02 | [154 / 2.94](../../../design/evidence/baseline/lake-sw-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 756 | 6.33 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [lake-sw=rain](lake-sw-rain.jpg) | 259 | 3.32 | 新增机位 |
| [lake-sw=blue](lake-sw-blue.jpg) | 233 | 2.83 | 新增机位 |
| [skiff-wide=fair](skiff-wide-fair.jpg) | 297 | 3.72 | 新增机位 |
| [skiff-shade=fair](skiff-shade-fair.jpg) | 404 | 6.40 | 新增机位 |
| [skiff-shade=rain](skiff-shade-rain.jpg) | 409 | 4.90 | 新增机位 |
| [skiff-house=fair](skiff-house-fair.jpg) | 272 | 3.84 | 新增机位 |
| [skiff-book=gold](skiff-book-gold.jpg) | 261 | 3.48 | 新增机位 |
| [skiff-pier=fair](skiff-pier-fair.jpg) | 749 | 5.77 | 新增机位 |
| [skiff-launch=gold](skiff-launch-gold.jpg) | 686 | 5.11 | 新增机位 |
| [skiff-water=fair](skiff-water-fair.jpg) | 263 | 3.34 | 新增机位 |
| [skiff-water=gold](skiff-water-gold.jpg) | 230 | 2.71 | 新增机位 |
| [skiff-beam=rain](skiff-beam-rain.jpg) | 381 | 3.87 | 新增机位 |
| [skiff-rail=fair](skiff-rail-fair.jpg) | 733 | 7.65 | 新增机位 |
| [skiff-return=gold](skiff-return-gold.jpg) | 258 | 3.48 | 新增机位 |
| [skiff-dusk=blue](skiff-dusk-blue.jpg) | 522 | 4.45 | 新增机位 |
| [skiff-shed=fair](skiff-shed-fair.jpg) | 317 | 3.84 | 新增机位 |
| [skiff-papers=gold](skiff-papers-gold.jpg) | 260 | 3.46 | 新增机位 |
| [skiff-bench=fair](skiff-bench-fair.jpg) | 254 | 3.38 | 新增机位 |
| [skiff-wait=fair](skiff-wait-fair.jpg) | 406 | 6.07 | 新增机位 |
| [skiff-wait=rain](skiff-wait-rain.jpg) | 426 | 5.00 | 新增机位 |
| [skiff-city=fair](skiff-city-fair.jpg) | 857 | 8.24 | 新增机位 |
| [skiff-tie=gold](skiff-tie-gold.jpg) | 465 | 4.38 | 新增机位 |
| [skiff-entry=fair](skiff-entry-fair.jpg) | 760 | 5.79 | 新增机位 |
| [skiff-length=gold](skiff-length-gold.jpg) | 382 | 3.91 | 新增机位 |
| [ride-astern=gold](ride-astern-gold.jpg) | 784 | 5.94 | 新增机位 |
| [ride-broadside=gold](ride-broadside-gold.jpg) | 465 | 6.67 | 新增机位 |
| [ride-pull=gold](ride-pull-gold.jpg) | 582 | 4.88 | 新增机位 |
| [ride-catch=gold](ride-catch-gold.jpg) | 186 | 3.14 | 新增机位 |
| [ride-bow=gold](ride-bow-gold.jpg) | 618 | 5.00 | 新增机位 |
| [ride-island=gold](ride-island-gold.jpg) | 304 | 3.51 | 新增机位 |
