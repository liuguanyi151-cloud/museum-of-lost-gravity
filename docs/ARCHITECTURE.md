# 第二版技术结构

Vite 编译 TypeScript，Three.js 使用 WebGL2。所有造型、光纹、反射环境与声音在本地生成。[许可与依赖](SOURCES.md) 随运行包在 dist/licenses 保留运行库许可。

- src/main.ts 管理首页、入场、步行、摄影、穿越、电影与白室出入。src/ui.ts 与 style.css 负责排版和控制。声音由 src/sound.ts 在首次交互后建立，复用混响、母线、声像和距离衰减。离线声轨由 scripts/score.mjs 生成。
- src/art.ts 统一半宽、半深、高度、廊长、曝光、画质、种子。src/core.ts 定义 Hall、Exhibit、Frame 和镜头数据。src/world.ts 进行横截面碰撞和门洞约束。行走局部坐标朝负 Z 进入下一厅，穿过通道中段后按中心差重定位，世界视点连续。白室经发现条件独立进入。
- src/architecture/hall.ts 构造空间，threshold.ts 生成门槛与长廊，material.ts 负责矿物细节及摄影棚环境，pool.ts 负责平面反射和涟漪。展厅脚本打入主包，场景按需实例化。保留序厅及当前厅附近实例，绘制当前厅和临近门洞可见的邻厅，离开范围时释放独占几何、材质、反射器、灯光和离屏资源。
- src/atelier.worker.ts 在后台使用 ocean/whale.ts、ocean/light.ts、carving.ts 和 hand.ts 构造鲸体、焦散、人物与抬手。src/atelier.ts 接收可转移的数组，只保留当前画质，换档时终止旧任务。快速跳转时同步使用同一组生成函数。场景独立持有 GPU 对象。world.ts 先提交邻厅和双厅的材质变体以减少过门停顿。
- src/render.ts 用半浮点画面与深度纹理处理邻域遮蔽、焦散之外的光束、焦外、曝光与颗粒。High 和 Ultra 在像素预算允许时启用多重采样。动态分辨率调整实时绘制尺寸。电影叠化另存上一镜末帧。屏幕空间边缘、薄几何的局部阴影和反射都有精度限制。
- src/exhibitions 按 art.ts 的文件名创建各厅。entrance、fault、rock、secret 与 film 共享断层造型。silver 通过实例顶点变形驱动群体，High 为 32600 个。ocean 将独立水下场景绘至纹理供有厚度的界面采样。staircase 在遮蔽段换接步高。liquid 沿曲线输送椭圆截面并收缩液桥。rain 用实例与径向时间变化控制雨幕。sculpture 将连续面与厚片结合，颜色与阴影共用变形。universe 计算视线与暗月球面交点，按深度遮星。
- src/film.ts 管理 140 秒时间轴。[镜头表](SHOT_LIST.md) 列出各段。仅加 ?qa=1 时提供脚本步进和测试镜头。普通页面由 requestAnimationFrame 推进。review/index.html 使用静态本地相对路径，审片素材不进入生产版的实时渲染。

继续开发时先保留 review/source、review/lenses.json、review/final 和 captures。参照 [使用说明](../README.md) 在新目录复拍。角色优先处理手腕、横臂和脸部轮廓，树体优先检查分枝交接，性能优先处理首次 GPU 上传与远处结构合批。
