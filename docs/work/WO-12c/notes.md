# WO-12c · 白榆下的车铺

[街口亮灯](portside-front-blue.jpg) ｜ [白榆树下](elm-arch-fair.jpg) ｜ [雨天](elm-push-rain.jpg) ｜ [进店试试前轮](portside-rim-fair.jpg)

沿林恩河往新城走，木架上停了两辆自行车。铜牌上说，每周三桥那头有人帮忙补胎。转过身就能看见一扇条纹雨篷，进去左手的工作台上夹着给街坊的纸条。窗口的黄车还没落地。

## 从旧轨到车铺

- 老街和新城的两条银线现在接到金塔前庭。7 米宽的街心改铺暖灰色小石块，收掉中间的虚线。银线是铺在地上的旧轨，这一段还没有运行电车。广场保留十株方冠椴，外侧加四株更高的杨树。白榆下换了低一截的暖铜灯。湖边白桦加粗树干，收细枝叶。草坡后那间农舍的门廊也多了一点暖光。
- 天气合适时，白天有两个人在临河长椅上喝茶，前面还有一张可以坐。约 07:02 到 20:39，有人沿着车道推车，到尽头会转弯。车轮根据实际走过的距离转动，握车把的手跟着车走。雨大时车道空下来。玩家目前可以步行，尚不能骑自行车。
- PORTSIDE 的临街底层打开成一间约 23 × 7 米的真车铺，保留原来的楼上住户。透明橱窗背后有修理台、工具板、取件单、车架和等候长椅。08:30 到 18:40 左右有人值班，之后纸条会换，打气筒和试车架继续借用。走到黄车前轮旁按 E，前轮越转越慢，约 7.34 秒后停住，后轮留在原处。跳过游戏时间也不会把车轮快进。
- 修正了推车人、采梨人和路人先后出现时，复制的衣料可能丢失颜色对象、再次接近时报错的问题。

## 复走

- `node current/experiments/riverday/bike.test.mjs` 沿约 972 米往返路段取 5,403 个点，含两端回转。201 个姿势里，手腕参考点到车把的最大误差约 1.05 毫米。再跨机位反复加载，检查人物衣料。
- `node current/experiments/riverday/portside.test.mjs` 从街上进店，绕过车架、试前轮、到长椅再出门，共走约 69 米，检查五次互动。橱窗内外共 64 个点全部挡住。门口最高一步约 6.2 厘米。
- `node current/experiments/riverday/avenue.test.mjs` 复走约 3.32 公里，重查 5,535 个点。30 个基线机位全部重拍，绘制调用、面数在预算内。保留 30 组改前画面，封面可直接到访。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=fair](bridge-fair.jpg) | 747 | 6.94 | [913 / 8.97](../../../design/evidence/baseline/bridge-fair.jpg) |
| [bridge=blue](bridge-blue.jpg) | 765 | 7.05 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [pier=fair](pier-fair.jpg) | 807 | 6.39 | [774 / 5.64](../../../design/evidence/baseline/pier-fair.jpg) |
| [sapphire=fair](sapphire-fair.jpg) | 520 | 5.16 | [639 / 6.75](../../../design/evidence/baseline/sapphire-fair.jpg) |
| [sapphire=blue](sapphire-blue.jpg) | 637 | 5.66 | [573 / 4.96](../../../design/evidence/baseline/sapphire-blue.jpg) |
| [plaza=fair](plaza-fair.jpg) | 610 | 5.45 | [751 / 7.34](../../../design/evidence/baseline/plaza-fair.jpg) |
| [plaza=blue](plaza-blue.jpg) | 617 | 5.48 | [569 / 5.03](../../../design/evidence/baseline/plaza-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 665 | 5.80 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.96 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 760 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [pier=blue](pier-blue.jpg) | 703 | 6.08 | 新增机位 |
| [elm-arch=fair](elm-arch-fair.jpg) | 621 | 5.69 | 新增机位 |
| [elm-arch=blue](elm-arch-blue.jpg) | 621 | 5.69 | 新增机位 |
| [elm-mark=fair](elm-mark-fair.jpg) | 629 | 5.82 | 新增机位 |
| [elm-cycling=gold](elm-cycling-gold.jpg) | 682 | 6.17 | 新增机位 |
| [elm-path=fair](elm-path-fair.jpg) | 605 | 5.53 | 新增机位 |
| [elm-trees=fair](elm-trees-fair.jpg) | 517 | 5.18 | 新增机位 |
| [elm-landing=fair](elm-landing-fair.jpg) | 494 | 5.10 | 新增机位 |
| [elm-parking=fair](elm-parking-fair.jpg) | 326 | 4.43 | 新增机位 |
| [elm-rails=fair](elm-rails-fair.jpg) | 520 | 5.08 | 新增机位 |
| [elm-lamp=blue](elm-lamp-blue.jpg) | 673 | 5.76 | 新增机位 |
| [silver-bark=fair](silver-bark-fair.jpg) | 483 | 4.88 | 新增机位 |
| [lime-court=fair](lime-court-fair.jpg) | 439 | 4.62 | 新增机位 |
| [west-farm=blue](west-farm-blue.jpg) | 298 | 3.51 | 新增机位 |
| [farm-house=blue](farm-house-blue.jpg) | 125 | 3.31 | 新增机位 |
| [farm-avenue=blue](farm-avenue-blue.jpg) | 139 | 3.56 | 新增机位 |
| [farm-evening=blue](farm-evening-blue.jpg) | 125 | 3.19 | 新增机位 |
| [portside-front=fair](portside-front-fair.jpg) | 493 | 4.09 | 新增机位 |
| [portside-front=blue](portside-front-blue.jpg) | 491 | 4.03 | 新增机位 |
| [portside-from-crossing=fair](portside-from-crossing-fair.jpg) | 431 | 3.43 | 新增机位 |
| [portside-walk=blue](portside-walk-blue.jpg) | 643 | 5.74 | 新增机位 |
| [portside-walk=fair](portside-walk-fair.jpg) | 645 | 5.74 | 新增机位 |
| [portside-door=wet](portside-door-wet.jpg) | 597 | 5.34 | 新增机位 |
| [portside-sign=fair](portside-sign-fair.jpg) | 645 | 5.82 | 新增机位 |
| [elm-push=fair](elm-push-fair.jpg) | 475 | 5.08 | 新增机位 |
| [elm-hello=fair](elm-hello-fair.jpg) | 362 | 4.16 | 新增机位 |
| [elm-wheel=fair](elm-wheel-fair.jpg) | 211 | 3.22 | 新增机位 |
| [elm-push=blue](elm-push-blue.jpg) | 604 | 5.64 | 新增机位 |
| [elm-bench=fair](elm-bench-fair.jpg) | 629 | 5.38 | 新增机位 |
| [elm-bench=blue](elm-bench-blue.jpg) | 634 | 5.38 | 新增机位 |
| [elm-chain=fair](elm-chain-fair.jpg) | 354 | 3.99 | 新增机位 |
| [elm-arch=wet](elm-arch-wet.jpg) | 636 | 5.74 | 新增机位 |
| [portside-rim=fair](portside-rim-fair.jpg) | 408 | 3.28 | 新增机位 |
| [portside-stand=fair](portside-stand-fair.jpg) | 359 | 3.17 | 新增机位 |
| [portside-counter=fair](portside-counter-fair.jpg) | 441 | 4.28 | 新增机位 |
| [portside-counter=blue](portside-counter-blue.jpg) | 646 | 5.77 | 新增机位 |
| [portside-rim=blue](portside-rim-blue.jpg) | 198 | 1.68 | 新增机位 |
| [portside-bow=fair](portside-bow-fair.jpg) | 423 | 4.62 | 新增机位 |
| [portside-gear=fair](portside-gear-fair.jpg) | 428 | 4.15 | 新增机位 |
| [portside-arch=fair](portside-arch-fair.jpg) | 529 | 5.25 | 新增机位 |
| [portside-stand=blue](portside-stand-blue.jpg) | 559 | 4.64 | 新增机位 |
| [elm-push=rain](elm-push-rain.jpg) | 587 | 5.55 | 新增机位 |
