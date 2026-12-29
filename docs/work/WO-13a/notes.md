# WO-13a · 一把伞和一盏棋灯

这段路从旧港的橙子箱走到河湾的棋桌。天气种子 331 的第一天下午四点有阵雨，可以一次跳完，也能在玛戈门口从 15:49 开始等。时刻用市民时间，动画用实时时间。直接进入时，行人会从路线上别处走来。

## 玛戈门口

- [午间](pier-fair.jpg)送来的箱子、[雨中的伞](pier-kid-rain.jpg)和[傍晚的水壶](pier-tea-blue.jpg)跟着手和步幅走。转身时孩子跟着大人的朝向换边。天气改变时人物按位置和营业时段重新出现，没有模拟每家人回家的全过程。
- [15:49](pier-setting-949.jpg) 到 [15:58](pier-setting-958.jpg) 绿布篷向外伸。雨前十分钟，空椅倒扣到桌面。有人坐着时等他起来。雨中店内留了三桌，让没带伞的人躲一会儿。雨停后等六分钟再放下椅子，店员拿着条纹布[擦椅背](pier-close-1026.jpg)。桌椅是两种摆法切换，手擦椅背和布篷展开是连续运动。
- 门里 11:30 开始午市，晚市六桌，23:10 剩最后一桌，23:30 收完，厨房的灯再多亮十五分钟。BRIO 的面包架在 15:00 清空，窗边的小灯继续亮。隔壁旅店仍可上楼。
- 走到[棋桌](clock-lamp-blue.jpg)旁按 E 看一局。旁边有人在记谱。雨大时收棋，人坐到黄伞底下。长椅铜牌的两根分针取自[城里的故事](../../../world/stories.md)，按两次 E 再试着坐下。

## 复查

`node current/experiments/riverday/bank-life.test.mjs` 在实际离线页面里验证布篷、收椅、先坐下再遇雨、起身让座、换时段后的补光、棋牌与长椅。12,139 个采样位置通过行走面检查。伞下两人的水平距离约 56 厘米，转身也量在内。检查针对路面和静态障碍，尚未给整条街做行人之间的主动避让。

与 [北缝版](../WO-11/notes.md) 同机位相比，五个远景的各通道平均绝对差至多 0.01（8 位图）。晴午旧港由基线的 774 次绘制、564 万三角面到 868 次、673 万。远桌复用简化骨骼形体，靠近时换回有手指、眼睛、发饰的版本。跳时间时每位客人的补光会随当下的灯重新计算。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 767 | 7.12 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [pier=fair](pier-fair.jpg) | 868 | 6.73 | [774 / 5.64](../../../design/evidence/baseline/pier-fair.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 666 | 5.87 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 3.99 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 429 | 6.14 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [pier=rain](pier-rain.jpg) | 848 | 6.67 | 新增机位 |
| [pier=blue](pier-blue.jpg) | 894 | 6.94 | 新增机位 |
| [pier=1380](pier-1380.jpg) | 488 | 4.04 | 新增机位 |
| [brio=fair](brio-fair.jpg) | 677 | 4.92 | 新增机位 |
| [brio=rain](brio-rain.jpg) | 626 | 4.79 | 新增机位 |
| [brio=blue](brio-blue.jpg) | 633 | 4.80 | 新增机位 |
| [inn-front=fair](inn-front-fair.jpg) | 609 | 4.92 | 新增机位 |
| [inn-front=rain](inn-front-rain.jpg) | 610 | 4.88 | 新增机位 |
| [inn-front=blue](inn-front-blue.jpg) | 634 | 4.90 | 新增机位 |
| [pier-dining=fair](pier-dining-fair.jpg) | 924 | 6.99 | 新增机位 |
| [pier-stacked=rain](pier-stacked-rain.jpg) | 607 | 4.72 | 新增机位 |
| [pier-kid=rain](pier-kid-rain.jpg) | 469 | 4.72 | 新增机位 |
| [pier-close=1026](pier-close-1026.jpg) | 857 | 6.64 | 新增机位 |
| [clock-score=fair](clock-score-fair.jpg) | 656 | 5.81 | 新增机位 |
| [clock-square=rain](clock-square-rain.jpg) | 479 | 4.41 | 新增机位 |
| [clock-lamp=blue](clock-lamp-blue.jpg) | 684 | 6.01 | 新增机位 |
| [clock-etch=fair](clock-etch-fair.jpg) | 307 | 2.59 | 新增机位 |
| [pier-dining=blue](pier-dining-blue.jpg) | 956 | 7.36 | 新增机位 |
| [pier-setting=949](pier-setting-949.jpg) | 574 | 5.16 | 新增机位 |
| [pier-setting=958](pier-setting-958.jpg) | 625 | 5.54 | 新增机位 |
| [pier-setting=rain](pier-setting-rain.jpg) | 623 | 5.53 | 新增机位 |
| [pier-setting=wet](pier-setting-wet.jpg) | 574 | 5.25 | 新增机位 |
| [pier-stacked=fair](pier-stacked-fair.jpg) | 621 | 4.85 | 新增机位 |
| [pier-stacked=1020](pier-stacked-1020.jpg) | 615 | 4.81 | 新增机位 |
| [pier-stacked=1024](pier-stacked-1024.jpg) | 635 | 5.13 | 新增机位 |
| [pier-load=fair](pier-load-fair.jpg) | 631 | 5.35 | 新增机位 |
| [pier-pair=fair](pier-pair-fair.jpg) | 487 | 4.53 | 新增机位 |
| [pier-towel=1024](pier-towel-1024.jpg) | 530 | 5.14 | 新增机位 |
| [pier-tea=blue](pier-tea-blue.jpg) | 987 | 7.43 | 新增机位 |
| [pier-pup=fair](pier-pup-fair.jpg) | 586 | 4.79 | 新增机位 |
| [pier-pup=rain](pier-pup-rain.jpg) | 551 | 4.73 | 新增机位 |
| [clock-square=fair](clock-square-fair.jpg) | 500 | 4.63 | 新增机位 |
| [clock-square=blue](clock-square-blue.jpg) | 530 | 4.75 | 新增机位 |
| [clock-score=blue](clock-score-blue.jpg) | 534 | 5.25 | 新增机位 |
| [clock-score=rain](clock-score-rain.jpg) | 626 | 5.53 | 新增机位 |
| [clock-lamp=fair](clock-lamp-fair.jpg) | 669 | 5.92 | 新增机位 |
| [clock-orbit=gold](clock-orbit-gold.jpg) | 643 | 6.01 | 新增机位 |
