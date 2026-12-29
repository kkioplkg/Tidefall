# 素材与许可

## 潮落城

本候选版面向试玩和协作讨论。项目自有代码、世界设定、建筑、角色设计、美术与配乐目前没有授予统一的开源或再分发许可。第三方组件各自适用下列条款。

**图像**　旧版封面为游戏中的星见湖南栈桥。地图由场景高程与道路绘制。导览及地点册里的照片均取自游戏。片内的店招、明信片和人物合照由场景或绘图程序产生。

**模型**　旧版包含离线打包的程序模型与 Blender 模型，当前版还包含河岸、住宅、人物和交通工具等生成代码。部分机械部件的建模使用 Manifold 和 CadQuery。生成工具本身没有打入游戏。

**配乐与音效**　河畔旅店的水岸、露台、纸张与邮车音效由 Sound 为本项目生成。　铆湾《余热未散》、晴棚《一筐晨光》、星见湖《钟声入湖》使用振荡器、噪声与物理建模音色合成。地图版的车站、家用唱机和夜间场景也使用这组三首乐曲。人物对白以文字呈现。游戏中选择播放的个人文件不随包提供。

## 随包第三方材料

| 名称 | 使用范围 | 出处与许可 |
| --- | --- | --- |
| Three.js r180 | 三维渲染、几何运算与附加模块 | [上游](https://github.com/mrdoob/three/tree/r180) · [MIT](THREE-LICENSE.txt) |
| fflate 0.8.2 | 来自 Three.js 的解压模块 | [上游](https://github.com/101arrowz/fflate) · [MIT](FFLATE-LICENSE.txt) |
| Earcut 3.0.1 | 多边形三角剖分 | [上游](https://github.com/mapbox/earcut) · [ISC](EARCUT-LICENSE.txt) |
| Yellowtail、Monoton、Audiowide、Barlow Condensed、Space Mono | 店招使用的字形轮廓，经 Fontsource 和 Google Fonts 取得 | [逐项署名与许可](FONT-LICENSES.txt) |
| MakeHuman Community MPFB2 | 基础人体与面部形变数据，用于生成角色头型 | [上游修订](https://github.com/makehumancommunity/mpfb2/tree/0bf1118c5918b60c6f86c7ad7f05fa3cf1012613) · [出处清单](legacy/assets/form/origin.txt) · [许可说明](legacy/assets/form/LICENSE.md) · [CC0 1.0](legacy/assets/form/LICENSE.ASSETS.md) |

这里只用到 MPFB2 的资产数据，包内没有 MPFB2 插件程序。为方便离线查阅，保留了上游许可说明所引用的[插件源码许可文本](legacy/assets/form/LICENSE.CODE.md)。构建和测试工具通过源码包的依赖清单另行取得。请在分发相关材料时保留第三方作者的署名与许可文本。
