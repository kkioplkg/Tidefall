# WO-10b · 十七号 · 这只梨还可以再晒两天

[早起的梨园](farm-pick-fair.jpg) ｜ [十七号的晚上](farm-porch-blue.jpg) ｜ [一只猫](farm-kitchen-blue.jpg) ｜ [原来的农舍](before/farm-house-blue.jpg)

从农场门口沿土路走。经过信箱，沿石板路进到 17 号门前，椅子靠外的一半可以坐。厨房里的梨整整齐齐地排了三只。再往西，绕过红谷仓，在梨园入口读一读筐上的字。

## 两处重做

- 农舍的两层换作同色灰泥，屋角用深绿木条收边。正面剔出两间进深约 2.4 米的小房间，左边是搁板、盆栽、茶巾和梨，右边是一张摆着花和书的桌子，厨房和餐室各有自己的灯。楼上能看见窗帘、架子和几本书，阁楼两扇小窗错开亮。房子仍是门外可看，室内不开放。17:30 到 20:55、雨不太大时有人在门廊喝茶。
- 72 株梨树改用林恩河两岸共用的树枝、叶片和风，保留低接的果枝与铁丝。08:17 到 17:33 之间雨小的时候，果农在木梯旁轻转一只梨，另一人守着木箱。果子还没熟，转不动就留在树上。胳膊与划艇共用两段骨骼的解算，换了手指角度。船屋长凳上的两位也换了衣服、头发和帽子。
- 水沟两边有留茬与不规则的草坡。麦垄与金塔之间不加标记，镜湖与晴棚之间的那段小路也不添灯、不种树。在 [西岸傍晚](west-farm-blue.jpg) 能看到近处原有湖灯，远处是小小的农场。

## 复走

在仓库根目录运行 `node current/experiments/riverday/farm.test.mjs`。从栈桥到摊位、玻璃棚、门廊、梨园，再回旧港，约 2.41 公里，15 次互动。连续穿过两排梨树，80 个动作采样中手指骨至梨心最远 3.5 厘米，梨的半径约 6 厘米。补了一项麦田前景的像素检查，防止只剩远景田垄。送货路 7,217 个样点无阻。划艇的 `skiff.test.mjs` 也复走了。

五个保留机位与上一轮的同尺寸 JPEG 对比，各通道平均绝对差取两位小数均为 0.00。[上一轮](../WO-10/notes.md) 的农舍与梨树仅供对照。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 748 | 6.99 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 652 | 5.88 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [west-farm=fair](west-farm-fair.jpg) | 174 | 3.03 | [240 / 4.65](../../../design/evidence/baseline/west-farm-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 760 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [farm-house=blue](farm-house-blue.jpg) | 125 | 3.31 | 新增机位 |
| [farm-house=fair](farm-house-fair.jpg) | 248 | 3.82 | 新增机位 |
| [farm-avenue=blue](farm-avenue-blue.jpg) | 269 | 4.18 | 新增机位 |
| [farm-porch=blue](farm-porch-blue.jpg) | 126 | 3.49 | 新增机位 |
| [farm-kitchen=blue](farm-kitchen-blue.jpg) | 96 | 2.95 | 新增机位 |
| [farm-supper=fair](farm-supper-fair.jpg) | 248 | 4.17 | 新增机位 |
| [farm-pears=fair](farm-pears-fair.jpg) | 129 | 3.75 | 新增机位 |
| [farm-pick=fair](farm-pick-fair.jpg) | 97 | 2.90 | 新增机位 |
| [farm-rows=gold](farm-rows-gold.jpg) | 651 | 6.18 | 新增机位 |
| [west-farm=blue](west-farm-blue.jpg) | 294 | 3.51 | 新增机位 |
| [farm-ridge=fair](farm-ridge-fair.jpg) | 464 | 5.49 | 新增机位 |
| [farm-supper=blue](farm-supper-blue.jpg) | 255 | 4.28 | 新增机位 |
| [farm-pick-close=fair](farm-pick-close-fair.jpg) | 260 | 4.54 | 新增机位 |
| [farm-pick=rain](farm-pick-rain.jpg) | 240 | 4.03 | 新增机位 |
| [farm-kitchen=fair](farm-kitchen-fair.jpg) | 249 | 3.97 | 新增机位 |
| [farm-porch=fair](farm-porch-fair.jpg) | 94 | 2.94 | 新增机位 |
| [skiff-friends=fair](skiff-friends-fair.jpg) | 155 | 3.01 | 新增机位 |
| [farm-plan=fair](farm-plan-fair.jpg) | 149 | 2.42 | 新增机位 |
