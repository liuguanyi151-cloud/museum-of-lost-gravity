# MUSEUM OF LOST GRAVITY
## 失去重力的博物馆　/　第二版《倒悬的地层》

![九个空间的实际渲染](captures/overview.jpg)

[Windows 运行包](https://github.com/liuguanyi151-cloud/museum-of-lost-gravity/releases/download/v2.0.0/Museum-Edition02-Windows.zip) · [完整工程与离线审查页](https://github.com/liuguanyi151-cloud/museum-of-lost-gravity/releases/download/v2.0.0/Museum-Edition02-Complete.zip) · [1080p 电影下载](https://github.com/liuguanyi151-cloud/museum-of-lost-gravity/releases/download/v2.0.0/Museum-of-Lost-Gravity.mp4) · [九厅同机位对比](review/before-after.jpg)

Git 仓库包含可直接启动的第二版、源码、45 幅摄影、评分与部分审片联图。下文中离线审查页、走馆影片、试拍原图和测试大图的相对路径对应完整工程包。使用完整审查页请下载并解压完整工程包，打开 review/index.html。直接克隆仓库即可游览三维展览。

**Windows 本地运行**　请在本目录双击 **启动博物馆.cmd**。使用自带的 dist，要求有 Node.js 22.12 或更高的兼容版本，建议开启硬件加速的 Chrome 或 Edge，支持 WebGL2。保持命令窗口打开，退出用 Ctrl+C。浏览器未自动出现时打开窗口中给出的本机地址。默认 http://127.0.0.1:4182/，端口冲突时选择空闲端口。运行时无需联网。不要直接打开 dist/index.html。

本地制作时保留了上一级原版，仓库仅发布第二版。第二版单独使用自己的端口，浏览器按站点保存发现进度。安装在同一台电脑上的两个浏览器也不共用进度。

### 从哪里看

- [离线视觉审查页](review/index.html) 可双击打开。左侧九空间，左右键切机位，上下键切展厅。拖动中线或选并排。往下是十项评分、被淘汰的设计方向、制作过程、展览摄影、实走和分章。右上角“作品图集”可浏览全部 45 幅。请保留 review 和 captures 的相对位置。
- [九张主镜头](captures/overview.jpg)　[九组同机位对照](review/before-after.jpg)　[独立审片与评分](docs/CRITIQUE.md)　[实测与限制](docs/QA_REPORT.md)
- [电影漫游](https://github.com/liuguanyi151-cloud/museum-of-lost-gravity/releases/download/v2.0.0/Museum-of-Lost-Gravity.mp4) 共 140 秒，包含隐藏白室。想自己发现结尾，建议先走一遍。另有 [原版走馆](review/source/walk.mp4) 和 [第二版走馆](review/final/walk.mp4)，两者均为程序控制路线的无声画布记录。
- [美术与参考](docs/DIRECTION.md)　[技术结构](docs/ARCHITECTURE.md)　[镜头表](docs/SHOT_LIST.md)　[资源许可](docs/SOURCES.md)　[制作记录](docs/PROGRESS.md)

### 操作

选择 ENTER THE MUSEUM，从狭长甬道往前走。每厅的低门洞可通往下一厅。回头可沿原路返回。电影入口是 CINEMATIC TOUR。

|键位|操作|
|---|---|
|W A S D、鼠标、Shift|移动、观察、加快。未锁定时点击画面，或拖动观察|
|左键、E|点击或按住与当前装置互动|
|Esc|暂停、释放指针。设置内可调画质、动态分辨率、音量、全屏、视角、灵敏度、镜头起伏及舒适模式|
|M、数字 0–7|地图与快速到访。0 返回序厅|
|R、H、I|回本厅安全位置、隐藏界面、开关性能面板|
|F|切换摄影模式，退出恢复步行机位|
|空格、Esc|电影暂停或继续、退出。步行穿环时均可跳过穿越|

摄影时按住鼠标拖动，WASD 移动，Q 下降，E 上升。可冻结装置，设垂直视角、画幅、曝光、景深、对焦距离和辅助线。H 隐藏面板，P 导出不含 UI 的 PNG，长边 2048 或 3840 像素。自由摄影允许穿越局部建筑。大图导出占显存，资源紧张时请选 2K。

<details><summary>七个发现和白室的触发方法，含剧透</summary>

1. 走入银色群体，点击一次或在靠近中心处静候三秒。
2. 沿水壁右侧走近海水，或转身持续凝视水面。
3. 从主楼梯起步，沿弧线持续上行。回到原处后可绕外侧走出。
4. 在树冠的投影附近按住左键约两秒，等液滴被吸引再放开。
5. 站到雨中按住 E 两秒以上，停雨时行走，再松开。
6. 靠近雕像的侧前方，停留到碎片剥开。
7. 沿中心穿环。回到圆厅后走到水池中央的开口边，按 E 进入白室。靠近掌心石按 E，等它落下，出现文字后再按 E 返回。

地图可检查遗漏的展厅。电影与摄影不会代替步行取得发现。
</details>

### 开发和复拍

开发和导出面向 Windows x64。使用 PowerShell，在 Edition-02 根目录执行。完整离线包已带生产版，安装开发依赖时需有 npm 缓存或网络。

```powershell
npm ci
npm run dev
npm run build
npm start
```

开发服务器与生产服务器使用各自端口。改完源码先重新构建再运行以下工具。复拍默认使用系统标准路径的 Chrome，双浏览器测试还要有 Edge。工具各自监听临时本机端口，结束后关闭。请为对照图和走馆记录取新目录名，原始证据在 review/source。

```powershell
node scripts/contact.mjs anotherTake 012345678 all 1440
node scripts/visit.mjs anotherWalk
node scripts/rushes.mjs anotherEdit
node scripts/plates.mjs anotherAlbum 2560
node scripts/check-review.mjs
node scripts/verify.mjs
node scripts/controls.mjs
node scripts/walk-metrics.mjs
```

后四个脚本会更新 docs 中的对应测试结果和 captures/validation。制作脚本 scripts/catalog.mjs 从 review/notes.js 及原版、定稿文件重制报告和对照图。试镜资料保留真实拍摄版本，已淘汰的造型没有全部保留为运行时分支。

### 导出影片

`node scripts/export.mjs` 把新片直接写入 captures/Museum-of-Lost-Gravity.mp4，会覆盖同名文件。在现有成片之外输出序列，可预留数 GB 空间，使用以下命令。声音是独立创作的立体声轨。画面按三十分之一秒采样。

```powershell
node scripts/export.mjs --frames
.\node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe -framerate 30 -i "captures/frames/%05d.jpg" -i captures/frames/score.wav -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart captures/sequence.mp4
```

### 分发

Museum-Edition02-Windows.zip 是最小本机运行包。Museum-Edition02-Complete.zip 包含运行版、可编辑源码、审查页、试拍、图集、视频和文档。请解压后打开。完整包不含 node_modules。根目录中已安装的依赖可直接用于继续制作。

