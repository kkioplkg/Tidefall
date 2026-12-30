# 是否要换引擎

**当前建议是保留网页试玩，单独验证一段有室内外切换的街角。** 先确定这座塔有什么人在用，再衡量另一套工具能否用更少的返工做出同样可玩的地方。

## 两岸初灯已经能走到哪里

- [河畔旅店](work/WO-09/notes.md)把旧版明信片的文字、排版和邮戳放进了新茶室，楼梯、钥匙柜与客房依照柳岸的楼宽重建。另有[老街二层窗](work/WO-07/notes.md)和[金塔东廊](work/WO-06/notes.md)。
- [镜湖](work/WO-08/notes.md)有自己的栈台、船屋和借艇路线。旧港版的星见湖及风弦亭仍保留在原版。继续向西可以走到[晴棚农场](work/WO-10/notes.md)和[17 号住宅](work/WO-10b/notes.md)。
- [金塔](work/meridian/)有 30 间能从外面看进去的住家、临街书廊、四处室外种植台，以及能走进去的 112 层空中花园。从[大厅](work/WO-05/notes.md)乘梯到 [148 层环景厅](work/WO-14b/notes.md)，再换乘到花园或星台。外挑的住户阳台设在东侧的 Formia。旧版的 62 层、80 层与这版楼层标高不同。

## 引擎试验的边界

本地用 Godot 4.8 的 [GLTFDocument](https://docs.godotengine.org/en/stable/classes/class_gltfdocument.html) 读取已登记的 32 个 GLB，包含不同年代和精度的备选模型。能解析网格、材质和部分动画。文件内没有现成的可行走地图、碰撞体和游戏逻辑。项目中的导入文件与画面试验留在本地。

另从 [4a891d0](https://github.com/kkioplkg/Tidefall/tree/4a891d03d19106bb641b5596ac55e543e5371ece) 的真实金塔截取一段南侧住宅，范围约 86 × 42 × 15 米。24 扇住户窗按本地时间重新点灯，同机位对比了 12:03、19:29 和 23:00。这个切片只验证站位、几何与开灯时序。街面、全城反射、行人、天气和电梯还没有接入这组引擎画面。

### 再试一次新金塔

从[新窗格](work/meridian/)取相同范围。南面 24 个房间，32,498 个三角面。把同一个下午到夜间的三份天空反射、灯具时间和室内图像带进独立的 Godot 样段。六个机位各渲染三次，另留五个能自由平移、转动和拉近的观察点。只计算这 24 户，12:03、19:29 和 23:00 分别有 5、10、3 户亮灯，房号和网页版相符。

只导几何时，日光下的客厅亮得像没有玻璃。重新接入双层室内图案、按角度变化的反射、三块一组的窗格和吊灯下的暖光之后，同一扇窗在正面和侧面的进深才接近。细框在斜角下的明暗和灯罩周围的光晕仍有差别。这里天空来自三个固定时刻，不能由此判断连续天气、整城性能或交互迁移的成本。

## 最初的两版选材表

下表记录动工之前的取舍。当前进度见上方实机记录。

| 内容 | 有什么可用 | 若迁入当前版需要重新做什么 |
| --- | --- | --- |
| 河岸书店、面包店与茶座 | [临街模型](../legacy/src/aurora-shops.js)、[邮车与窗边餐桌](../legacy/src/river-stops.js) | 以柳岸街面重新定檐高、地面标高和门洞。试走座椅、送货与路人共用的通道 |
| 星见湖 | [船木长廊与月藤花廊](../legacy/src/landmark-sites.js)、[风弦亭](../legacy/src/wind-stage.js) | 先在[镜湖岸线](../current/experiments/riverday/reserve.js)选侧湾，重新贴水、对齐步道、处理碰撞和声音 |
| 金塔与 Downtown | 旧版的日蚀仪、空中庭院、织坊和商铺。新版的[塔群](../current/experiments/riverday/spires.js)、[幕墙](../current/experiments/riverday/spirekit.js)和[前庭](../current/experiments/riverday/parvis.js) | 两版高程和坐标不同。保留可辨识的用途，选择几扇近窗加入可见室内，按新建筑重新排布 |
| 郊区住宅与农场 | [公寓](../current/migration/Homes/Willow/Willow.mjs)、[旧版晴棚](../legacy/src/north-plan.js)、[平原](../current/experiments/riverday/lowlands.js) | 新做低密度屋型、地块边界与农田排水。保留草甸回望城市的角度。现状见上方晴棚农场与 17 号住宅 |

## 现有迁移证据

| 网页原景 | Blender 回读 |
| --- | --- |
| ![檐廊](frames/transfer-quay-web.jpg) | ![檐廊](frames/transfer-quay-blender.png) |
| ![书架](frames/transfer-books-web.jpg) | ![书架](frames/transfer-books-blender.png) |

本地河岸切片约 24.5 × 18.5 米。GLB 含 45 个模型节点、151,247 个三角面、23 个材质和 9 张图。6 个机位下已有 49 个可见点的投影比对，最大坐标差小于 0.001 像素，仅说明几何和机位能对齐。灯具位置另存，实际打光、透明、人物、风、开门、导航和天气需要各自处理。两图的色温、阴影和玻璃表现仍有明显差异。

[32 个本地 GLB 的结构清单](asset-inventory.json)只列数据。大体积 Blender 工程和独立 GLB 未纳入这一批上传。两版游戏运行和构建所需的资产均随各自源码提供。旧金塔基座、旧塔顶与新版的 148 层不共用楼板。清单中的模型与本轮评审源文件也不保证一一对应。

## 下一次怎样试

挑新城大道朝金塔的一侧，截取一处雨棚、一楼门厅、楼上两间可见的房间和树池。固定人眼高度、同一构图，先用网页做一版，再用选定的引擎试同一块几何。按晴午、刚下过雨、日落后各拍一次。白天检查玻璃能否同时看见反射和里面的房间，夜间能否从光找到亮着灯的具体桌面。再验证同设备移动时的帧耗时、加载、内存和改一扇门的代价。

可优先试 [Unreal Engine 的 Lumen](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine) 对动态间接光和反射的改善，也可以用 [Godot 的 glTF 导入](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/available_formats.html) 试另一条管线。上面的 Godot 试验只覆盖住宅立面。两套方案在完整街角的实际移动成本还有待比较。
