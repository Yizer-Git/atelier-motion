# 09 · Liquid Glass Atelier / 液态玻璃工坊

**EN** — A 14-second study in touch. One glass lens travels around a porcelain thermostat, stretches across a four-icon dock, then separates into four coloured orbs. A WebGL2 shader refracts the live Canvas artwork using Snell’s law; a curved meniscus, Fresnel reflections and individual caustics shape the glass.

Open **index.html** directly in a WebGL2 browser. Everything runs offline. Click the speaker, then Replay for the complete mix. Drag the scale or press ± to change temperature; tap the dial face to enter the dock. Drag the pill or click an icon. Tap the selected pill to open the bloom; tap a sphere for feedback or **×** to return. **1 / 2 / 3** select acts, arrows adjust, **Space** pauses/resumes and **R** restarts. Reduced-motion mode starts paused.

**中文** — 14 秒的触感实验。一滴玻璃沿瓷白温控盘滑行，延展为四图标导航胶囊，再分裂成四颗彩色玻璃球。WebGL2 着色器按斯涅尔定律折射实时绘制的 Canvas 刻度与图标，并模拟弯月面、菲涅耳反射与各自的焦散光影。

用支持 WebGL2 的浏览器直接打开 **index.html**，可离线运行。点扬声器后重播，即可听到完整混音。拖动刻度盘或点 ± 调温；点表盘中央进入导航。拖动胶囊或点图标切换选项，点已选胶囊展开玻璃球。点球触发回弹，点 **×** 收起。**1 / 2 / 3** 切换场景，方向键微调，**空格**暂停或继续，**R** 重播。系统开启“减少动态效果”时，页面初始暂停。

| Time / 秒 | Frames / 帧 | Motion / 动作 |
|---|---:|---|
| 0–4.6 | 0–275 | Climate · 20.5° → 24.5° 温控旋钮 |
| 4.6–9.2 | 276–551 | Dock · 折射滑动与回弹 |
| 9.2–14 | 552–839 | Bloom · 分裂、展开与定格 |

**Capture / 逐帧采集** — Open `index.html?capture` for a paused 1440 × 1080 canvas with controls hidden. Call `window.atelier.frame(i)` for each integer **0…839**, then read `#stage` after each call. Time is exactly `i / 60` seconds, independent of refresh rate. `?frame=159` and `?t=2.65` select the same frame. `?demo=loop&clean` plays continuously without controls.

打开 `index.html?capture` 后，按顺序调用 `window.atelier.frame(i)` 并读取 `#stage`。每帧时间固定为 `i / 60` 秒，与屏幕刷新率无关。`?demo=loop&clean` 可隐藏控件并循环播放。

**Sound / 声音** — `timeline.json` lists the visual beats and 27 sound cues in seconds. Its embedded copy is `window.atelier.score`. The page includes the 14-second stereo mix: supplied `bgm-serene-moments.mp3` at −22 dB with fades, plus synthesized clicks, slides and droplet chimes. Canvas capture records pixels only; align the embedded `#mix` audio at 0 s.

`timeline.json` 以秒标记视觉节点与 27 个音效起点，页面内嵌同一份时间轴与 14 秒立体声混音。逐帧采集仅含画面；合成视频时将 `#mix` 中的音频从第 0 秒对齐。
