# WO-11 · 北缝的回空车

[金塔北窗](north-window-fair.jpg) ｜ [楼群的尽头](north-seam-fair.jpg) ｜ [花园路 8 号](seam-eight-blue.jpg) ｜ [雨棚下看金塔](halt-south-rain.jpg)

学校的黑板上写着“果酱社，08，15:30”。沿着花园路的门牌找，8 号的门开着。沿走廊进去，左手是六个人吃饭的桌子，右手是三只走得不一样快的钟。后窗外晾着被单，再远处是木秋千。

## 在同一次散步里

- **从金塔步行**　按 M，选「学校街」再选「指路」。穿过前庭东侧，往北走过最后几座写字楼。公寓分成六层、五层和三层，再往北是联排和操场。人行道在花园路口收窄，弯路两边共 14 户。北缝一带才做了这段过渡，城外的河道和远方地形沿用原版。
- **学校街**　沿斑马线去车棚，绕过联排就是球场。在白线旁按 E 投篮，等球落地弹完，走过去按 E 把球捡回来。校门口的黑板可以读。课后有人在树荫下坐着，旁边的空地方用来跳房子。
- **花园路 8 号**　只有这户可以穿过前门和厨房到后院。厨房约 4 × 5 米，长桌旁有个空座。Rhea 白天在这里。沿饭桌右侧走到盘子边，按 E 读食谱，再按 E 带上一罐果酱。按 M 去「河边小径」，走到红白条纹的 BRIO 柜台，在 06:00 到 15:00 之间按 E 换面包。打烊后果酱还在身上。按 M 回「北缝 · 花园路」，在原来的盘子边按 E 放下面包，再按一次读回信。学校门口的黑板会跟着变。换物只跟着这次游玩，重新打开游戏会重新开始。
- **前廊和后院**　7 号门廊上有 Byron 的旧表，早晚他坐在这里。隔壁 Odel 在晴天晾被单，能看到手指捏住的一角和另一头被木夹固定的布。下雨后绳上只剩夹子。看过洗衣篮，再去看看苹果树旁的秋千底下刻了什么。
- **菜园与果园**　从花园路口往西沿田埂进 SEED COMMON。两侧三种花签能读，找全之后再去读工具棚的借用单。豆架和蜂箱沿地块边缘排开，穿过防风林是七行共 63 棵苹果树。南头的木筐边可以读到关于 8 号厨房的一句话。五块耕地之间留了空地和草甸。
- **北缝小站**　路的尽头有一座 40 米长的单侧站台。最早的车是 04:53。靠近右侧铜牌，按两次 E，读原来那句报站的文字记录。左侧有手写时刻表和可以坐的长椅，转身正好看见金塔。此版有站台和旧班次的故事，尚不能乘车。短途可用 M 直接前往。

## 旧版留下了什么

旧版的邻居、三种花和回空车的故事分别落在前廊、厨房、菜地与站台。新街区和旧港、金塔、镜湖共用一张地图。后院这 14 块地的草坪以街边和地界为限，远处延续原有草甸。北窗里仍能看到河水一直伸到远方。

## 复走

- `node current/experiments/riverday/seam.test.mjs`　用人行控制器沿指路从金塔前庭到学校、花园路、小站再回前庭。连同操场和校门口约 2.39 公里。沿道路和小径检查 8,377 个点，另查 14 户前门，球在 1.596 秒穿过 3.05 米的篮圈。
- `node current/experiments/riverday/seam-kitchen.test.mjs`　进门到后院再回厨房，连同面包亭约 59.7 米、10 次互动。100 个墙体采样点都挡住了，最高一步 6.9 厘米。测试直接把角色移到面包亭，未把两地之间的直线距离算作步行。
- `node current/experiments/riverday/seam-halt.test.mjs`　走过雨棚、菜园、果林和邻居家，分段约 126.5 米，12 次互动。抽查 81 个捏住被单的姿势、雨中收衣、站台内外遮雨、厨房外的灯光索引和 199 处树干与建筑的位置。
- 地图在 1440 × 900 和 390 × 844 都点选了学校街、花园路、北缝小站，再回金塔。北缝与风弦桥的标注已分开。`npm run test:walk` 核对 34 个目的地的名字、落脚点和原有长途线路。
- 同样顺序复拍基线 30 帧。与 [上一站](../WO-12c/notes.md) 对照，旧港桥蓝调、镜湖栈桥晴天、金塔南窗晴天和草甸日落四处解码后像素一致。北窗晴天每通道平均绝对差为 0.36、0.31、0.26（0 到 255）。近处变化看 [之前的北缝](before/north-seam-fair.jpg) 与 [现在的北缝](north-seam-fair.jpg)。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 768 | 7.10 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 668 | 5.85 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 429 | 6.14 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [north-edge=fair](north-edge-fair.jpg) | 189 | 2.75 | [379 / 4.96](../../../design/evidence/baseline/north-edge-fair.jpg) |
| [north-seam=fair](north-seam-fair.jpg) | 207 | 2.61 | [239 / 2.47](../../../design/evidence/baseline/north-seam-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [seam-over=fair](seam-over-fair.jpg) | 307 | 3.21 | 新增机位 |
| [school-tiers=fair](school-tiers-fair.jpg) | 193 | 2.77 | 新增机位 |
| [school-steps=fair](school-steps-fair.jpg) | 230 | 3.28 | 新增机位 |
| [school-south=blue](school-south-blue.jpg) | 631 | 5.47 | 新增机位 |
| [school-fields=fair](school-fields-fair.jpg) | 377 | 4.58 | 新增机位 |
| [school-road=fair](school-road-fair.jpg) | 192 | 2.95 | 新增机位 |
| [seam-return=fair](seam-return-fair.jpg) | 620 | 5.24 | 新增机位 |
| [seam-in=fair](seam-in-fair.jpg) | 216 | 3.23 | 新增机位 |
| [seam-eight=blue](seam-eight-blue.jpg) | 423 | 4.30 | 新增机位 |
| [seam-door=fair](seam-door-fair.jpg) | 454 | 4.44 | 新增机位 |
| [seam-yard=fair](seam-yard-fair.jpg) | 340 | 4.64 | 新增机位 |
| [seam-apple=fair](seam-apple-fair.jpg) | 337 | 3.89 | 新增机位 |
| [halt-road=fair](halt-road-fair.jpg) | 208 | 2.58 | 新增机位 |
| [halt-sign=gold](halt-sign-gold.jpg) | 313 | 2.77 | 新增机位 |
| [halt-door=blue](halt-door-blue.jpg) | 284 | 2.61 | 新增机位 |
| [seed-flight=gold](seed-flight-gold.jpg) | 705 | 4.70 | 新增机位 |
| [seed-above=fair](seed-above-fair.jpg) | 320 | 3.52 | 新增机位 |
| [seed-apple=fair](seed-apple-fair.jpg) | 174 | 3.58 | 新增机位 |
| [seed-gate=fair](seed-gate-fair.jpg) | 246 | 3.57 | 新增机位 |
| [seed-walk=fair](seed-walk-fair.jpg) | 219 | 3.23 | 新增机位 |
| [seed-orchard=fair](seed-orchard-fair.jpg) | 241 | 4.00 | 新增机位 |
| [seam-link=fair](seam-link-fair.jpg) | 270 | 3.20 | 新增机位 |
| [seam-market=fair](seam-market-fair.jpg) | 224 | 3.23 | 新增机位 |
| [seam-school=fair](seam-school-fair.jpg) | 193 | 3.06 | 新增机位 |
| [seam-school=gold](seam-school-gold.jpg) | 368 | 3.95 | 新增机位 |
| [school-shade=fair](school-shade-fair.jpg) | 409 | 3.84 | 新增机位 |
| [school-shade=blue](school-shade-blue.jpg) | 422 | 4.00 | 新增机位 |
| [school-bikes=fair](school-bikes-fair.jpg) | 654 | 5.26 | 新增机位 |
| [school-cycle=gold](school-cycle-gold.jpg) | 711 | 5.70 | 新增机位 |
| [school-paving=fair](school-paving-fair.jpg) | 319 | 3.55 | 新增机位 |
| [school-steps=blue](school-steps-blue.jpg) | 372 | 3.97 | 新增机位 |
| [school-south=fair](school-south-fair.jpg) | 628 | 5.47 | 新增机位 |
| [school-chime=fair](school-chime-fair.jpg) | 506 | 4.41 | 新增机位 |
| [school-garden=fair](school-garden-fair.jpg) | 316 | 4.27 | 新增机位 |
| [school-garden=gold](school-garden-gold.jpg) | 503 | 5.23 | 新增机位 |
| [school-sign=fair](school-sign-fair.jpg) | 586 | 4.98 | 新增机位 |
| [court-green=fair](court-green-fair.jpg) | 509 | 4.74 | 新增机位 |
| [court-shot=fair](court-shot-fair.jpg) | 225 | 3.41 | 新增机位 |
| [court-steps=1024](court-steps-1024.jpg) | 416 | 4.43 | 新增机位 |
| [seam-turn=fair](seam-turn-fair.jpg) | 363 | 3.91 | 新增机位 |
| [seam-curve=fair](seam-curve-fair.jpg) | 226 | 3.32 | 新增机位 |
| [seam-hedges=fair](seam-hedges-fair.jpg) | 281 | 3.59 | 新增机位 |
| [seam-door=blue](seam-door-blue.jpg) | 468 | 4.52 | 新增机位 |
| [seam-eight=fair](seam-eight-fair.jpg) | 406 | 4.20 | 新增机位 |
| [seam-hall=fair](seam-hall-fair.jpg) | 215 | 2.79 | 新增机位 |
| [seam-meal=fair](seam-meal-fair.jpg) | 262 | 3.71 | 新增机位 |
| [seam-meal=blue](seam-meal-blue.jpg) | 423 | 4.45 | 新增机位 |
| [seam-meal=rain](seam-meal-rain.jpg) | 374 | 4.32 | 新增机位 |
| [seam-jar=fair](seam-jar-fair.jpg) | 357 | 4.02 | 新增机位 |
| [seam-jam=fair](seam-jam-fair.jpg) | 177 | 2.62 | 新增机位 |
| [seam-jam=blue](seam-jam-blue.jpg) | 388 | 4.21 | 新增机位 |
| [seam-swing=fair](seam-swing-fair.jpg) | 381 | 4.16 | 新增机位 |
| [seam-kitchen=fair](seam-kitchen-fair.jpg) | 237 | 3.17 | 新增机位 |
| [seam-kitchen=blue](seam-kitchen-blue.jpg) | 451 | 4.76 | 新增机位 |
| [seam-apple=gold](seam-apple-gold.jpg) | 490 | 4.67 | 新增机位 |
| [seam-back=fair](seam-back-fair.jpg) | 465 | 5.11 | 新增机位 |
| [seam-hands=fair](seam-hands-fair.jpg) | 248 | 3.17 | 新增机位 |
| [seam-odel=fair](seam-odel-fair.jpg) | 233 | 3.01 | 新增机位 |
| [seam-air=fair](seam-air-fair.jpg) | 169 | 2.58 | 新增机位 |
| [seam-air=rain](seam-air-rain.jpg) | 341 | 4.05 | 新增机位 |
| [seam-sunday=fair](seam-sunday-fair.jpg) | 362 | 3.74 | 新增机位 |
| [seam-byron=gold](seam-byron-gold.jpg) | 518 | 5.70 | 新增机位 |
| [seam-byron=blue](seam-byron-blue.jpg) | 510 | 5.58 | 新增机位 |
| [seam-pocket=gold](seam-pocket-gold.jpg) | 517 | 5.59 | 新增机位 |
| [seed-gate=gold](seed-gate-gold.jpg) | 273 | 3.81 | 新增机位 |
| [seed-fields=fair](seed-fields-fair.jpg) | 348 | 4.03 | 新增机位 |
| [seed-rows=fair](seed-rows-fair.jpg) | 239 | 3.56 | 新增机位 |
| [seed-rows=gold](seed-rows-gold.jpg) | 389 | 4.31 | 新增机位 |
| [seed-vines=fair](seed-vines-fair.jpg) | 481 | 4.74 | 新增机位 |
| [seed-hives=fair](seed-hives-fair.jpg) | 228 | 3.72 | 新增机位 |
| [seed-can=fair](seed-can-fair.jpg) | 245 | 3.58 | 新增机位 |
| [seed-shed=fair](seed-shed-fair.jpg) | 244 | 3.62 | 新增机位 |
| [seed-woods=fair](seed-woods-fair.jpg) | 222 | 3.75 | 新增机位 |
| [seed-basket=fair](seed-basket-fair.jpg) | 197 | 3.91 | 新增机位 |
| [seed-apple=gold](seed-apple-gold.jpg) | 326 | 4.24 | 新增机位 |
| [seed-flight=fair](seed-flight-fair.jpg) | 676 | 4.52 | 新增机位 |
| [halt-door=fair](halt-door-fair.jpg) | 158 | 2.07 | 新增机位 |
| [halt-bench=rain](halt-bench-rain.jpg) | 290 | 2.95 | 新增机位 |
| [halt-story=fair](halt-story-fair.jpg) | 292 | 2.70 | 新增机位 |
| [halt-story=blue](halt-story-blue.jpg) | 287 | 2.62 | 新增机位 |
| [halt-desk=fair](halt-desk-fair.jpg) | 306 | 2.91 | 新增机位 |
| [halt-desk=blue](halt-desk-blue.jpg) | 301 | 2.83 | 新增机位 |
| [halt-hour=blue](halt-hour-blue.jpg) | 197 | 2.49 | 新增机位 |
| [halt-plain=fair](halt-plain-fair.jpg) | 315 | 3.09 | 新增机位 |
| [halt-south=gold](halt-south-gold.jpg) | 747 | 5.93 | 新增机位 |
| [halt-south=rain](halt-south-rain.jpg) | 722 | 5.82 | 新增机位 |
| [halt-tall=gold](halt-tall-gold.jpg) | 748 | 6.05 | 新增机位 |
| [halt-platform=blue](halt-platform-blue.jpg) | 375 | 4.01 | 新增机位 |
