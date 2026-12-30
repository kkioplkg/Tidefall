# 两岸初灯 · 拍摄手记

[进放映室](index.html)　[去旧港桥](../../../play/current.html?seed=331&at=329#origin)　[翻开散步手记](../index.html)

第一次看这座城，桥头的灯还亮着，金塔后面的天已经有些发白。过了十几个小时，最后一盏要亮的灯就在自己家里。

![旧港桥上的清晨](frames/bridge.jpg)

全片 2 分 47 秒，38 个镜头。按方向键前后翻，或点清晨、街坊、镜湖、阵雨、原野、新城、星台、回家。点「从这里入城」就能在新标签里接着走。要留住这段散步，进城后按 / 导出书签。

## 可以多停一会儿的地方

- 第 5 幕 [铃响之前](index.html#court-hop)。上午八点十一分，球场旁有人跳房子。
- 第 15 幕 [湖心划船](index.html#boat)。落点在栈桥，亲手借一条船。按 O 打开声音，桨过水面有两种不同的声音。
- 第 31 幕 [夜航](index.html#orbital)。拍摄时镜头飞到了天上。进城后站在金塔顶部，向东北看一会儿，等客轮经过行星的弧线。
- 第 35 幕 [桥下的九秒](index.html#homeward)。六秒的穿桥镜头里响起的是潮汐档案室收藏的一段九秒录音，尾声延续到下一镜。进城后按 W 从拱下穿过，按 F 回到桥上。

![从白榆长桥下望出去](frames/homeward.jpg)

## 拍摄与重访

影片由[这版游戏](https://github.com/kkioplkg/Tidefall/tree/7897ca6a2f7d698ec12bf20d55357f1af3852fb0)的三维场景逐帧渲染，天气种子为 331。镜头在一天中跳选时刻，环境声由游戏的混音器生成，未加配乐。玻璃、室内灯火、行人和水面都在场景里。现在的入口指向分支里更新的游戏，部分街角已经有了变化。

仓库内保留 38 张取自影片的画面、时刻、地点和[拍摄脚本](../../../tools/one-day.mjs)。离线打开即可看图和入城。两份 MP4 单独存放。有影片时点「载入本地影片」，选择完整的 167 秒版本。文件在本机播放。

在仓库根目录安装锁定依赖，准备可用的 Chrome、WebGL 2 和带 libx264 的 FFmpeg。用 `FFMPEG` 指定可执行文件的绝对路径，或把它加入 PATH。可以先看单个镜头的构图。

```sh
npm ci
node tools/one-day.mjs list
node tools/one-day.mjs preview bridge,homeward
```

按当前分支重新拍一遍会包含近期的场景变化。脚本在 `qa/riverday/two-shores/` 下保留单个镜头和混音数据，同名输出会更新。需要保留已有影片时先另存一份。

```sh
node tools/one-day.mjs render
node tools/one-day.mjs join
node tools/one-day.mjs light
```

`tour.mp4` 为 3840 × 2400，`light.mp4` 为 1920 × 1200。均为 16∶10，30 帧每秒，含章节和立体声。首次拍摄两版逐帧解码均为 5010 帧，片中没有黑帧，音轨峰值约为 −1.56 dBFS。

在西庭开放后的 [a6d5c71](https://github.com/kkioplkg/Tidefall/commit/a6d5c712bb64980d0add344a426b266353b6b8ea) 上用离线 Chrome 逐一点击 38 个入口，检查落点、时间和游戏状态。第 31 镜抵达露天星台，第 35 镜抵达桥前的低空，其余镜头从步行开始。两种分辨率都能在暂停处切换。放映室在 320 至 1440 像素宽的页面上检查过，游戏实走用桌面浏览器复核。
