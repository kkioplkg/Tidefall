# 是否要换引擎

**建议先保留两版，等评审选定一个金塔街角再做渲染对比。** 外部空间已经值得保留。临街入口的比例、每间房的用途、灯具装在哪里，都需要先有设计判断。单靠更换渲染器很难补上这些细节。

## 从旧版选择什么

| 内容 | 有什么可用 | 若迁入当前版需要重新做什么 |
| --- | --- | --- |
| 河岸书店、面包店与茶座 | [临街模型](../legacy/src/aurora-shops.js)、[邮车与窗边餐桌](../legacy/src/river-stops.js) | 以柳岸街面重新定檐高、地面标高和门洞。试走座椅、送货与路人共用的通道 |
| 星见湖 | [船木长廊与月藤花廊](../legacy/src/landmark-sites.js)、[风弦亭](../legacy/src/wind-stage.js) | 先在[镜湖岸线](../current/experiments/riverday/reserve.js)选侧湾，重新贴水、对齐步道、处理碰撞和声音 |
| 金塔与 Downtown | 旧版的日蚀仪、空中庭院、织坊和商铺。新版的[塔群](../current/experiments/riverday/spires.js)、[幕墙](../current/experiments/riverday/spirekit.js)和[前庭](../current/experiments/riverday/parvis.js) | 两版高程和坐标不同。保留可辨识的用途，选择几扇近窗加入可见室内，按新建筑重新排布 |
| 郊区住宅与农场 | [公寓](../current/migration/Homes/Willow/Willow.mjs)、[旧版晴棚](../legacy/src/north-plan.js)、[平原](../current/experiments/riverday/lowlands.js) | 新做低密度屋型、地块边界与农田排水。保留草甸回望城市的角度。尚未施工 |

## 现有迁移证据

| 网页原景 | Blender 回读 |
| --- | --- |
| ![檐廊](frames/transfer-quay-web.jpg) | ![檐廊](frames/transfer-quay-blender.png) |
| ![书架](frames/transfer-books-web.jpg) | ![书架](frames/transfer-books-blender.png) |

本地河岸切片约 24.5 × 18.5 米。GLB 含 45 个模型节点、151,247 个三角面、23 个材质和 9 张图。6 个机位下已有 49 个可见点的投影比对，最大坐标差小于 0.001 像素，仅说明几何和机位能对齐。灯具位置另存，实际打光、透明、人物、风、开门、导航和天气需要各自处理。两图的色温、阴影和玻璃表现仍有明显差异。

[32 个本地 GLB 的结构清单](asset-inventory.json)只列数据。大体积 Blender 工程和独立 GLB 未纳入这一批上传。两版游戏运行和构建所需的资产均随各自源码提供。旧金塔基座、旧塔顶与新版的 148 层不共用楼板。清单中的模型与本轮评审源文件也不保证一一对应。

## 下一次怎样试

挑新城大道朝金塔的一侧，截取一处雨棚、一楼门厅、楼上两间可见的房间和树池。固定人眼高度、同一构图，先用网页做一版，再用选定的引擎试同一块几何。按晴午、刚下过雨、日落后各拍一次。白天检查玻璃能否同时看见反射和里面的房间，夜间能否从光找到亮着灯的具体桌面。再验证同设备移动时的帧耗时、加载、内存和改一扇门的代价。

可优先试 [Unreal Engine 的 Lumen](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine) 对动态间接光和反射的改善，也可以用 [Godot 的 glTF 导入](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/available_formats.html) 试另一条管线。目前能验证的是网页和 Blender。尚未在正式引擎里做同场景实测。
