# 素材与许可
建筑、模板缝、孔洞、地面、岩石、HDR 灯箱环境、尘、水体、云、雨、鲸、鱼群、楼梯、人像、金属树与星系均由本项目代码生成。未下载外部模型、图片、音频、视频或字体。屏幕文字由操作系统 Arial、Microsoft YaHei 或本机无衬线后备字体显示。网页运行时只读本机打包文件。音频由 Web Audio 及离线数字合成生成。

|软件|用法|来源与许可记录|
|---|---|---|
|three 0.180.0|WebGL2、几何、反射器、材质|npm three，MIT，见 node_modules/three/LICENSE|
|simplex-noise 4.0.3|表面分形|npm simplex-noise，MIT，见 node_modules/simplex-noise/LICENSE|
|TypeScript、Vite|检查与打包|npm typescript、vite，版本和校验值见 package-lock.json|
|Playwright、sharp|控制已安装浏览器、输出联系表|npm playwright、sharp，开发依赖|
|FFmpeg|仅离线编码与抽帧|npm @ffmpeg-installer/win32-x64 4.1.0，见该包 README、package.json 和 ffmpeg.exe -L。使用 libx264 与 AAC，程序不打入 dist。|
