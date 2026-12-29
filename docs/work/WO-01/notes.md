# WO-01 · 以人和店门校准两条街

同一套门窗和街具，按米给出两端和中间的开间。老街长 40 米，11 个开间、8 扇门。新城也长 40 米，10 个开间、6 扇门。每扇门旁一个站人，单扇门净高 2.20 米，双扇门净高 2.35 米。两面都保留一层参照窗。看 [晴天近处](sample-near-fair.jpg)、[营业中](sample-near-blue.jpg) 和 [打烊以后](sample-near-1380.jpg)。

- `streetkit.js` 统一尺寸、局部坐标、光源、人物和碰撞。人物复用已有行人池。
- `frontage.js` 按每间店分配门窗、陈列、遮蔽、门口和设施带。招牌、灯具和照到街上的光都读同一个营业区间。
- `belongings.js` 提供桌上、窗边、门前和街上的物品。沿用当前着色器的静态几何合批。每条街按外壳、细部、小物件和玻璃分成四批，共享材质，近处的小物件到 54 米隐藏。对象差异大，未另开逐类 GPU 实例绘制。

独立样街建在测试用的测量台上，正式游戏里看不到它。可从仓库根目录执行下列命令复拍。

```sh
(cd current && node experiments/riverday/build.mjs --sample)
HTML=qa/street-sample.html WIDTH=960 CHROME=1 node design/tools/shots.mjs qa/shop-test sample-quay=fair sample-quay=blue sample-city=fair sample-city=blue sample-near=fair sample-near=blue sample-near=1380
```

## 实机验收

五个固定机位使用正式试玩文件和原有的拍摄顺序。sample 系列在同一浏览器单独拍摄。两组均为 960 × 600，种子 331。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 670 | 6.40 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 845 | 8.19 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 279 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.96 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 736 | 6.38 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [sample-quay=fair](sample-quay-fair.jpg) | 781 | 5.72 | 新增机位 |
| [sample-quay=blue](sample-quay-blue.jpg) | 566 | 3.60 | 新增机位 |
| [sample-city=fair](sample-city-fair.jpg) | 751 | 5.40 | 新增机位 |
| [sample-city=blue](sample-city-blue.jpg) | 544 | 3.41 | 新增机位 |
| [sample-near=fair](sample-near-fair.jpg) | 573 | 4.17 | 新增机位 |
| [sample-near=blue](sample-near-blue.jpg) | 444 | 2.85 | 新增机位 |
| [sample-near=1380](sample-near-1380.jpg) | 292 | 2.00 | 新增机位 |
