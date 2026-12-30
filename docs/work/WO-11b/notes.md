# WO-11b · 坐看金塔的长椅

在[小站南侧](../index.html#southseat)看到的是坐下时的画面。进入游戏后会站在长椅前，按 E 坐下，抬头就是金塔。再按 E 或走动可以起身。

## 从北缝望回去

![小站的黄昏](halt-seat-gold.jpg)

雨棚下的长椅留在原地。南边檐口抬高了约半米，站名和去向分到两边，[中间一格](halt-porch-rain.jpg)能挡雨，也留得下塔尖。原先的[南向相机](halt-south-rain.jpg)没有挪，能看到站牌移开了，镜头取景的上沿仍然偏低。新加的 [halt-seat](halt-seat-gold.jpg) 对应真实的坐姿，[halt-porch](halt-porch-gold.jpg) 是在棚下抬头看的位置。

通往小站的石屑路从 5.50 米收到 3.95 米，两条轮迹还在。站台外的[野花和草穗](halt-flowers-fair.jpg)伸到路边，中间留三条石板路。[花园路 8 号](seam-meal-blue.jpg)的 Esme 午间和傍晚来陪 Rhea 聊天，靠走廊的椅子留给你。午后和夜里可以回来看看人走了没有。

## 下雨之前

[Ro 在日晷花旁松土](field-dig-fair.jpg)。菜苗箱上的标签可以读。第一天 15:30 能看到人[沿小路收工](field-approach-930.jpg)，15:34 到[棚边](field-shed-934.jpg)，雨下起来时耙子已放好。第二天晴午再来，地里又有人了。

[站在麦穗边](field-grain-fair.jpg)和[从高处看](seed-above-fair.jpg)，北缝五块田用同一组田埂和缺口。靠近麦田才绘制风中的麦秆，离开后用远处的垄沟。西岸的[晴棚和谷仓](farm-plan-blue.jpg)错时亮灯，[隔着湖](west-farm-blue.jpg)看过去有几处小亮点，远处的地还是暗的。

## 渡口

[新城渡口](dune-promenade-blue.jpg)的长灯带拆成两组三盏有遮光罩的小灯，余下的地方让木板和铜片暗下来。可以走下台阶，在[临水茶架](dune-tea-blue.jpg)旁坐下。

## 复查

- `station-view.test.mjs` 通过游戏内的落座动作取得镜头，逐项核对眼高、方向、视野和透视偏移。晚霞、下雨、蓝调三种光线下，塔尖离画面顶边约 15%。再用檐下机位测试避雨，进厨房确认另一把椅子随钟点腾出来。
- `field-life.test.mjs` 采样 1,701 次动作和 80,515 个田地顶点。在北缝、晴棚、金塔北窗之间切换九次，后六张和各自的第一次全画面 RGB 对照差异为 0。
- 同 WO-13c 比，北窗逐通道平均绝对差不超过 0.10。旧港桥、镜湖码头、南窗和草甸回望四舍五入到两位均为 0.00。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 674 | 5.95 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 4.01 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 429 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [north-seam=fair](north-seam-fair.jpg) | 207 | 2.65 | [239 / 2.47](../../../design/evidence/baseline/north-seam-fair.jpg) |
| [west-farm=fair](west-farm-fair.jpg) | 159 | 2.92 | [240 / 4.65](../../../design/evidence/baseline/west-farm-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [halt-south=gold](halt-south-gold.jpg) | 747 | 6.20 | 新增机位 |
| [halt-south=rain](halt-south-rain.jpg) | 725 | 6.14 | 新增机位 |
| [halt-seat=gold](halt-seat-gold.jpg) | 734 | 6.17 | 新增机位 |
| [halt-porch=rain](halt-porch-rain.jpg) | 725 | 6.14 | 新增机位 |
| [halt-porch=gold](halt-porch-gold.jpg) | 747 | 6.21 | 新增机位 |
| [halt-door=fair](halt-door-fair.jpg) | 294 | 2.94 | 新增机位 |
| [halt-sign=gold](halt-sign-gold.jpg) | 310 | 3.44 | 新增机位 |
| [halt-road=fair](halt-road-fair.jpg) | 338 | 3.89 | 新增机位 |
| [seam-turn=fair](seam-turn-fair.jpg) | 231 | 3.43 | 新增机位 |
| [seam-curve=fair](seam-curve-fair.jpg) | 222 | 3.47 | 新增机位 |
| [seam-meal=blue](seam-meal-blue.jpg) | 428 | 4.49 | 新增机位 |
| [seam-meal=fair](seam-meal-fair.jpg) | 408 | 4.46 | 新增机位 |
| [seam-jar=blue](seam-jar-blue.jpg) | 380 | 4.16 | 新增机位 |
| [dune-promenade=blue](dune-promenade-blue.jpg) | 371 | 4.28 | 新增机位 |
| [dune-tea=blue](dune-tea-blue.jpg) | 418 | 4.27 | 新增机位 |
| [seed-rows=fair](seed-rows-fair.jpg) | 383 | 4.41 | 新增机位 |
| [seed-above=fair](seed-above-fair.jpg) | 186 | 2.97 | 新增机位 |
| [seed-rows=rain](seed-rows-rain.jpg) | 359 | 4.42 | 新增机位 |
| [field-grain=fair](field-grain-fair.jpg) | 314 | 4.43 | 新增机位 |
| [west-farm=blue](west-farm-blue.jpg) | 300 | 3.56 | 新增机位 |
| [farm-plan=blue](farm-plan-blue.jpg) | 144 | 2.34 | 新增机位 |
| [farm-barn=blue](farm-barn-blue.jpg) | 118 | 3.49 | 新增机位 |
| [farm-fork=blue](farm-fork-blue.jpg) | 161 | 3.64 | 新增机位 |
| [halt-seat=blue](halt-seat-blue.jpg) | 580 | 5.32 | 新增机位 |
| [halt-seat=rain](halt-seat-rain.jpg) | 717 | 6.13 | 新增机位 |
| [halt-lamp=blue](halt-lamp-blue.jpg) | 336 | 3.33 | 新增机位 |
| [halt-rest=fair](halt-rest-fair.jpg) | 288 | 3.04 | 新增机位 |
| [halt-near=fair](halt-near-fair.jpg) | 170 | 2.24 | 新增机位 |
| [halt-flowers=fair](halt-flowers-fair.jpg) | 168 | 2.51 | 新增机位 |
| [halt-plain=fair](halt-plain-fair.jpg) | 175 | 2.67 | 新增机位 |
| [halt-platform=blue](halt-platform-blue.jpg) | 377 | 4.29 | 新增机位 |
| [halt-south=fair](halt-south-fair.jpg) | 721 | 5.99 | 新增机位 |
| [halt-story=blue](halt-story-blue.jpg) | 289 | 2.89 | 新增机位 |
| [halt-bench=rain](halt-bench-rain.jpg) | 292 | 3.22 | 新增机位 |
| [seam-eight=blue](seam-eight-blue.jpg) | 418 | 4.34 | 新增机位 |
| [seam-eight=fair](seam-eight-fair.jpg) | 407 | 4.32 | 新增机位 |
| [seam-kitchen=fair](seam-kitchen-fair.jpg) | 307 | 4.14 | 新增机位 |
| [seam-hearth=blue](seam-hearth-blue.jpg) | 478 | 5.14 | 新增机位 |
| [seam-meal=921](seam-meal-921.jpg) | 403 | 4.39 | 新增机位 |
| [seam-meal=1260](seam-meal-1260.jpg) | 365 | 4.16 | 新增机位 |
| [dune-tea=fair](dune-tea-fair.jpg) | 552 | 4.90 | 新增机位 |
| [dune-down=blue](dune-down-blue.jpg) | 337 | 3.57 | 新增机位 |
| [dune-gate=fair](dune-gate-fair.jpg) | 459 | 4.33 | 新增机位 |
| [dune-promenade=fair](dune-promenade-fair.jpg) | 370 | 4.28 | 新增机位 |
| [field-rake=fair](field-rake-fair.jpg) | 223 | 3.64 | 新增机位 |
| [field-face=fair](field-face-fair.jpg) | 208 | 3.33 | 新增机位 |
| [field-near=fair](field-near-fair.jpg) | 178 | 3.04 | 新增机位 |
| [field-straw=fair](field-straw-fair.jpg) | 180 | 3.87 | 新增机位 |
| [field-tilled=fair](field-tilled-fair.jpg) | 182 | 3.36 | 新增机位 |
| [field-approach=930](field-approach-930.jpg) | 394 | 4.40 | 新增机位 |
| [field-shift=420](field-shift-420.jpg) | 515 | 5.36 | 新增机位 |
| [field-handover=931](field-handover-931.jpg) | 358 | 4.08 | 新增机位 |
| [field-shed=934](field-shed-934.jpg) | 384 | 4.45 | 新增机位 |
| [field-shed=rain](field-shed-rain.jpg) | 351 | 4.31 | 新增机位 |
| [field-dig=fair](field-dig-fair.jpg) | 378 | 4.75 | 新增机位 |
| [north-window=blue](north-window-blue.jpg) | 557 | 6.77 | 新增机位 |
| [seed-rows=blue](seed-rows-blue.jpg) | 239 | 3.72 | 新增机位 |
| [seed-rows=931](seed-rows-931.jpg) | 376 | 4.43 | 新增机位 |
| [seed-home=fair](seed-home-fair.jpg) | 704 | 6.19 | 新增机位 |
| [farm-rows=fair](farm-rows-fair.jpg) | 525 | 5.61 | 新增机位 |
| [farm-evening=blue](farm-evening-blue.jpg) | 267 | 3.83 | 新增机位 |
| [farm-plan=1390](farm-plan-1390.jpg) | 144 | 2.33 | 新增机位 |
