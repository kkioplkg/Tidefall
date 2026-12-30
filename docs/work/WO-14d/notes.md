# WO-14d · 从哪扇窗进城，就从那里认路

在[手记](../index.html#inkbook)里选一张照片，点进游戏后按 `/`。窗边的借阅处、花园路 8 号的厨房、茶室和渡口都有自己的提示。带着梨或者果酱去旧港时，指南会告诉你哪一扇窗开着。坐船、在空中或乘电梯的时候，提示也跟着变。

[看银汊原的双虹](clearing.jpg) · [读雨带移过的预报](braids.jpg) · [站在金塔前庭](plaza.jpg) · [筛选相片](album.jpg)

## 今天走到哪里，就从哪里看天气

用种子 331，第一天 16:38 站在银汊原，雨刚过去，24°。同时的旧港仍在打雷，22°。打开 T 后先看脚下，再点旧港，两地报出各自的天气。回到本地听播报，或直接跳到这个时刻，雨带的位置和窗外一致。

- L 只往前。遇到雨天会经过当地雨势最强、雨后转晴的时刻。晴天的午后就留给晴天。下一天从破晓开始。
- 想重看六种取景时刻，按 Shift + L。它会回到指定日期。T 仍可手动选时刻和速度。
- 刚把梨带给 BRIO 时，要等一刻钟才有小画。如果已经过了六分钟，再往回调表，只须等九分钟。画好后调表也不会消失。载入旧书签时，尚未完成的等候最多保留十五分钟。
- 从开始页按 M 和点地图按钮，都可以在同一处开始。重回旧港的散步保留去过的日期，速度回到一倍。

## 我想找一张照片

打开「全部」后试试输入「镜湖 蓝调」。可按地点、画面中的名字或英文机位查找，合并同机位，或只挑有对照图的照片。打开其中一张后，左右键只在本次结果里走。Esc 回到刚才那张，按 C 拖动竖线看改动。跨日照片会写「第二天 12:14」。

金塔东廊的六处入口分开落地。Lantern 的机位西移一米，避开门廊的石柱。站在白榆下、学校街或花园路时，进城会尽量保留取景方向。西岸卵石滩改到距原机位 4.4 米的可步行河岸，湖面回望船屋的一张放到相距 18.2 米的借艇栈台。旧样街和飞行照片没有可落脚的原位，手记会提示从附近进入。研究所接待台指路到星台的铜望远镜。

## 可复查的操作

[第一段散步](../../../current/experiments/riverday/first-walk.test.mjs) 在三个种子、六处位置各推进十二天，检查了 1,404 次跳时。浏览器中又实走一段，查双虹、换区看雨、到前庭开指南、拿梨、调回午夜、读回书签，再连按 36 次 L 跨日。[书签](../../../current/experiments/riverday/keepsake.test.mjs) 覆盖 34 处地图标记和 371 处散步入口。照片顺序、地点筛选、对照和返回在 1,280、390 和 320 像素宽的离线浏览器中复核。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [plaza=fair](plaza-fair.jpg) | 689 | 5.83 | [751 / 7.34](../../../design/evidence/baseline/plaza-fair.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 681 | 6.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 311 | 4.10 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 430 | 6.19 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [home27-before=blue](home27-before-blue.jpg) | 613 | 4.36 | 新增机位 |
| [summit-approach=blue](summit-approach-blue.jpg) | 224 | 2.98 | 新增机位 |
| [pier=rain](pier-rain.jpg) | 871 | 6.66 | 新增机位 |
| [pier=blue](pier-blue.jpg) | 905 | 6.96 | 新增机位 |
