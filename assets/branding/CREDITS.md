# 仕途人生 · 应用图标

A 版现代极简图标：红底 `#E60012`、白色打开的书册、浅红阶梯，全部矢量文本，无位图素材。

- 网页标识、favicon、顶栏品牌图：`assets/branding/app-icon.svg`（同一文件）。
- Android 自适应图标：背景色 `@color/ic_launcher_background`（`#E60012`），前景矢量 `platform/android/app/src/main/res/drawable/ic_launcher_foreground.xml`，入口 `mipmap-anydpi-v26/ic_launcher.xml`。minSdk 26，不再需要各密度 PNG 兜底。
- 图标改版只改上述两个文本文件，连接器可直接推送，不再有二进制图标推不上去的问题。
