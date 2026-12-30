# WO-14a · 柳岸 27 号，留一盏灯

![入夜的起居室](home27-lounge-blue.jpg)

## 你家在楼上

从[借阅处的矮桌](../index.html#onebook)开始。按 E 借《河上来信》，走出蓝门，向右经过印坊，穿过写着 WILLOW 27 的拱门上楼。在 LINN 牌子旁找写着 27 的蓝门。27 号的[三张便条](../index.html#bluekey)提到同一盏灯。

想省去这段路，可以在同一页按 M 回柳岸公寓。朝左侧的高书架走，靠近两本精装书之间的空格，按 E 放书，再按一次把书翻到第十七页。再下楼，借阅处门外有只绿色的还书箱。单独打开手记里的新机位会另起一次散步。

| 借阅处 | 放进空格 | 楼下还书之后 |
|---|---|---|
| ![矮桌](loan.jpg) | ![压住柳叶的书](shelf.jpg) | ![空书格](empty.jpg) |

## 烧水的工夫

- [外港潮表](../index.html#tidehand)旁挂着旧港面包亭的纸袋。看看上面那只梨，再去晴棚看看装黄油的木箱。窗台种了三盆香草。
- [卧室的铜针](../index.html#leaflight)一天走一圈。外港表的红针每 748 个当地分钟转一圈。这是为故事设定的外港潮时，城里的河面高度维持原状。两根指针都能跟上 T 换时。
- [露台](../index.html#rainpail)上有一只水壶。按 E，折臂托着壶嘴朝花盆倾过去。浇过水，盆土会比平时深一阵子。晴天白天能看到布巾和袜子，遇雨只剩绳和夹子。没浇水的树也会好好生长。

![铰臂托起水壶](pour-top.jpg)

## 从桥上认出家

靠近灯座、拉绳或墙上的小开关，对准以后按 E 可以单独控制八组灯。第一次切换当前明暗，第二次反向，第三次交还给总灯。沙发旁的总灯能清掉单灯设置。亮度切换会短暂过渡。

[墨绿台灯和纸灯](../index.html#desklight)共用一个开关。先关总灯，再把书桌灯打开，按 M 去旧港桥。对准柳岸印坊招牌上方、靠 WILLOW 27 拱门的二层窗子，那里会剩下一点光。下面两组均取自同一次试玩，蓝调时刻保持不动。

| 从哪儿看 | 全关 | 只开书桌灯 |
|---|---|---|
| 旧港桥 | [看桥上原图](homedark.jpg) | [认出那盏灯](homelit.jpg) |
| 半途 | ![桥上关灯](halfdark.jpg) | ![桥上点灯](halflit.jpg) |
| 印坊门前 | ![楼上关灯](windowdark.jpg) | ![楼上点灯](windowlit.jpg) |

## 复走结果与保留项

- 新的 [home-life.test.mjs](../../../current/experiments/riverday/home-life.test.mjs) 在楼下矮桌安置一次角色，接着全程用角色控制器步行 188.7 米。试过上楼、自动门、三张留言、借书上架、读表、浇水、下楼还书。单步地面最大高差 6.1 厘米。
- 另验八处灯掣、七个原有互动点、楼梯落脚和光线。旧港桥原点 960 × 600 镜头，相同时间与方向，以红通道增加至少 14 为准，单开书桌灯有 166 个像素变亮，全开有 1,062 个。这个镜头朝向柳岸，常用的桥头机位仍面朝金塔。
- 原公寓仍是印坊的二层，保留露台圆桌和双人椅、厨房岛台和床头台灯。房间卡原先写的三楼、折叠桌和夹灯仍是备选。新添 28,958 个三角面，多数仅在近处绘制。和 WO-13e 相比，桥头、镜湖码头、金塔两面窗和草甸回望五张图的平均 RGB 变化四舍五入到两位小数均为 0.00。
- 复查前 115 站和其中 57 站写明的 E 互动。把[从湖上看塔](../index.html#lakewalk)和[喝茶的两个人](../index.html#friends)分别放回原来的取景点，保留雨天的等候座。纠正另外九处路标、时间与标题。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [home-gable=gold](home-gable-gold.jpg) | 492 | 4.25 | [421 / 3.75](../../../design/evidence/baseline/home-gable-gold.jpg) |
| [home-gable=blue](home-gable-blue.jpg) | 479 | 4.11 | [401 / 3.54](../../../design/evidence/baseline/home-gable-blue.jpg) |
| [sapphire=fair](sapphire-fair.jpg) | 582 | 5.53 | [639 / 6.75](../../../design/evidence/baseline/sapphire-fair.jpg) |
| [door=blue](door-blue.jpg) | 627 | 5.67 | [536 / 4.83](../../../design/evidence/baseline/door-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 674 | 5.95 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 4.01 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 429 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [home27-borrow=fair](home27-borrow-fair.jpg) | 381 | 3.53 | 新增机位 |
| [home27-drop=gold](home27-drop-gold.jpg) | 461 | 4.33 | 新增机位 |
| [home27-before=blue](home27-before-blue.jpg) | 742 | 4.96 | 新增机位 |
| [home27-through=blue](home27-through-blue.jpg) | 579 | 3.62 | 新增机位 |
| [home27-notes=fair](home27-notes-fair.jpg) | 468 | 3.56 | 新增机位 |
| [home27-notes=blue](home27-notes-blue.jpg) | 465 | 3.51 | 新增机位 |
| [home27-pocket=fair](home27-pocket-fair.jpg) | 381 | 3.17 | 新增机位 |
| [home27-lounge=blue](home27-lounge-blue.jpg) | 777 | 5.21 | 新增机位 |
| [home27-desk=fair](home27-desk-fair.jpg) | 653 | 4.49 | 新增机位 |
| [home27-switch=blue](home27-switch-blue.jpg) | 628 | 4.40 | 新增机位 |
| [home27-library=fair](home27-library-fair.jpg) | 484 | 4.02 | 新增机位 |
| [home27-book=blue](home27-book-blue.jpg) | 396 | 3.36 | 新增机位 |
| [home27-tide=fair](home27-tide-fair.jpg) | 456 | 4.01 | 新增机位 |
| [home27-tag=fair](home27-tag-fair.jpg) | 183 | 2.10 | 新增机位 |
| [home27-kitchen=fair](home27-kitchen-fair.jpg) | 217 | 2.16 | 新增机位 |
| [home27-sill=blue](home27-sill-blue.jpg) | 400 | 3.24 | 新增机位 |
| [home27-onion=fair](home27-onion-fair.jpg) | 361 | 3.20 | 新增机位 |
| [home27-chart=blue](home27-chart-blue.jpg) | 489 | 3.64 | 新增机位 |
| [home27-stars=fair](home27-stars-fair.jpg) | 516 | 3.66 | 新增机位 |
| [home27-atlas=fair](home27-atlas-fair.jpg) | 280 | 1.80 | 新增机位 |
| [home27-lemon=fair](home27-lemon-fair.jpg) | 306 | 2.79 | 新增机位 |
| [home27-spout=fair](home27-spout-fair.jpg) | 112 | 1.14 | 新增机位 |
| [home27-handrail=fair](home27-handrail-fair.jpg) | 133 | 1.22 | 新增机位 |
| [home27-laundry=fair](home27-laundry-fair.jpg) | 236 | 2.40 | 新增机位 |
| [home27-laundry=rain](home27-laundry-rain.jpg) | 517 | 4.33 | 新增机位 |
| [home27-tea=blue](home27-tea-blue.jpg) | 486 | 4.23 | 新增机位 |
| [home27-post=blue](home27-post-blue.jpg) | 248 | 2.32 | 新增机位 |
| [home27-home=blue](home27-home-blue.jpg) | 302 | 4.30 | 新增机位 |
| [home27-foot=blue](home27-foot-blue.jpg) | 324 | 3.95 | 新增机位 |
| [home27-window=blue](home27-window-blue.jpg) | 297 | 2.77 | 新增机位 |
| [home27-slope=blue](home27-slope-blue.jpg) | 394 | 3.49 | 新增机位 |
| [home27-twilight=blue](home27-twilight-blue.jpg) | 648 | 4.78 | 新增机位 |
| [home27-lounge=fair](home27-lounge-fair.jpg) | 758 | 5.16 | 新增机位 |
| [home27-through=fair](home27-through-fair.jpg) | 576 | 3.61 | 新增机位 |
| [home27-desk=blue](home27-desk-blue.jpg) | 674 | 4.55 | 新增机位 |
| [pier=blue](pier-blue.jpg) | 771 | 6.31 | 新增机位 |
