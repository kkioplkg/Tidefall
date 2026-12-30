# 潮落城　TIDEFALL

如果住在那片灯火里，一个寻常的日子会是什么样？

![从旧港桥看见金塔和行星](docs/work/meridian/frames/bridge-blue.jpg)

**[金塔的落地窗 · 从旧港到 112 层](docs/work/meridian/)**　下载本分支后打开 `docs/work/meridian/index.html`，拖动分界线对比同一扇窗。可以在 148 层换梯去空中花园，或到东面的 Formia 公寓看看阳台。

**[两岸初灯 · 散步手记与本轮实机图](docs/work/)**　下载本分支后，双击 `docs/work/index.html` 可以直接走到店门前。

[桥上的一盏灯 · 同机位对照](docs/work/review-01/)　从学校巷二楼的花窗，到自家窗里的纸灯，再到晴午的金塔。下载后打开 `docs/work/review-01/index.html`，按 C 切换前后画面，按 Z 看细节。

[两岸初灯 · 放映室](docs/work/day/)　从旧港桥醒来，到柳岸 27 号亮灯。38 个镜头都能回到城里。下载后打开 `docs/work/day/index.html` 即可看图、选时刻和入城。[拍摄手记](docs/work/day/notes.md)里有逐帧渲染与短片合成方法，MP4 单独存放。

[世界观与创作方向](world/README.md) · [两版实机对照](docs/comparison.md) · [迁移评估](docs/migration.md) · [给 Claude 的阅读入口](CLAUDE.md)

## 两座可以走进去的城

| 版本 | 试玩文件 | 独立源码 | 值得先看 |
| --- | --- | --- | --- |
| 两岸初灯 · 河口草甸分支 | [current.html](play/current.html) | [current](current/) | 旧港桥、柳岸公寓、镜湖、金塔 112 层花园与 148 层环景厅、河口与西岬 |
| 旧港详细版 | [legacy.html](play/legacy.html) | [legacy](legacy/) | 河畔旅店、星见湖、金塔 62 层和 80 层、工坊、茶座和夜班故事 |

双击 [docs/work/index.html](docs/work/index.html) 查看正在更新的街区并直接进入试玩。最初一轮的 [index.html](index.html) 保留了 14 组实机图，按地点选取、填写意见，并把手记导出成 Markdown。笔记只留在本地。GitHub 上可直接读[图文版](docs/comparison.md)。

**试玩**　下载[两岸初灯分支 ZIP](https://github.com/kkioplkg/Tidefall/archive/refs/heads/codex/riverfront-life.zip)并解压，双击 `play/` 下任一 HTML。也可以单独下载任一 HTML，用支持 WebGL 2 的桌面浏览器打开。GitHub 的文件预览不会运行游戏。WASD 移动，M 地图，E 互动。两版都能离线打开。

**下次接着走**　在两岸初灯里按 `/` 打开指南，手动导出或载入[散步书签](docs/work/bookmarks/)。导出前先落地或靠岸。默认不会自动存档。

**从源码重建**　安装 Node.js 20 或更新版本，在根目录运行 `npm ci`，再运行 `npm run build`。单独重建用 `npm run build:current` 或 `npm run build:legacy`，输出写回对应的 `play/` 页面。本轮用 Node.js 24 以及 Chrome 验证。安装了桌面 Chrome 后可用 `npm run test:walk` 检查新版连续步行、升降、河口与控制。

两版并存，供选取场景和故事。当前版保留完整河口路线。旧版使用游戏内的星见湖画面与三首地区配乐，保留河畔旅店和街区互动。私人参考图、个人音乐和语音素材未收录。素材范围见[署名与许可](NOTICE.md)。

创作起点是 Tobias Roetsch 的数字绘画 [*Ordinary Morning*](https://www.behance.net/gallery/3798655/Personal-Wallpaper)。我们从桥边的这一眼出发，想象人能在这条河两岸过怎样的生活。
