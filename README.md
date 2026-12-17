# 斜映 · Folio Duo

**双幕动态壁纸工作室**　/　v1.0.0　/　离线 HTML　/　[通用模板 CC BY-NC 4.0](LICENSE) · [示例素材另行授权](ASSET-LICENSE.md)

[English](README_EN.md) · [使用手册](docs/usage.md) · [下载与版本说明](docs/releases/v1.0.0.md) · [参与改进](CONTRIBUTING.md) · [署名和许可](NOTICE.md)

把两张立绘做成一段 30 秒的循环壁纸。选好构图，拖入人物，编辑标题与标志，再设计从 A 到 B、从 B 回到 A 的两次转场。整个过程在本机浏览器中完成。

| 水濑律 · 赛车蓝图 | 佐伯真纪 · 耳机遥测 |
| :--- | :--- |
| ![水濑律的赛车与无线电双幕动效](docs/images/ritsu-preview.gif) | ![佐伯真纪的遥测、耳机与电台双幕动效](docs/images/maki-preview.gif) |
| 半拍之间 → 把这一圈留下 | 应答 → 笑话之后 |

两段 GIF 均为 7.28 秒剪辑预览。完整示例在工作室左上角的两个「&lt;示例&gt;」标签中，按空格播放。

**AI 辅助创作声明**　创作者依据项目设定，使用 OpenAI 图像生成工具辅助制作水濑律、佐伯真纪的立绘及 SHIRANAMI 车队视觉，随后筛选图稿、分层、调色并整理标志矢量稿。人物与车队均为虚构，与 Formula 1、FIA 及任何现实车队或赞助商无官方关联，也未获其背书。

## 下载与使用

在本仓库的 **Releases → v1.0.0 → Assets** 中选择文件。只想制作壁纸，下载第一项即可。

| 文件 | 适用场景 |
| --- | --- |
| `Folio-Duo-v1.0.0.html` | 用 Edge 或 Chrome 打开，工作室和示例均已内嵌。 |
| `Folio-Duo-Manual.html` | 离线图文教程。与工作室放在同一文件夹，可从教程直接打开工作室。 |
| `Folio-Duo-Toolkit-v1.0.0.zip` | 一次下载工作室、手册、示例、图层、源码与制作工具。解压后打开 `Folio-Duo/Folio-Duo.html`。 |
| `SHA256SUMS.txt` | 上述三份文件的 SHA-256 校验值。 |

GitHub 自动提供的 Source code 压缩包需要本地构建。浏览器初次读取内嵌图层可能需要几秒。

## 制作第一段循环

1. 选「空白项目」，在「镜头 → 项目设置」选择自由画布、律版或真纪版。两套空白版式提供原有的构图、动效和转场，人物、文案与标志由你添加。
2. 按 **1** 和 **2** 切换两幕，拖入透明 PNG 或 WebP。可补充闭眼图与蓝图，也可将同一张立绘用于两幕。
3. 在「主题」里填写文字、调整配色、替换三种标志。在「特效」里定位粒子，在「转场」里调整时长和主图。
4. 按 **空格** 预览，按 **B** 检查蓝图。点击「保存工程」保留 `.duo.json`，再从「导出壁纸」生成独立 HTML 或当前帧 PNG。

**关闭页面前分别保存要保留的项目。** 工程及导出的 HTML 会包含导入的图片，分享前请核对图片、原文件名和分发权限。

![斜映工作室的镜头、画面预览与时间轴](docs/images/Preview.png)

两幕各占 15 秒，转场包含在每幕内。可选 720p 到 4K，播放上限为 30 或 60 FPS。使用高清示例时建议开启硬件加速。固定帧率 MP4 通过[命令行工具](docs/usage.md)生成，需要 Playwright、浏览器和带 libx264 的 FFmpeg。

## 从源码构建

安装 Node.js 18 或以上版本，在仓库根目录执行以下命令。构建仅使用 Node.js 内置模块。

```sh
node build.cjs
```

双击生成的 `Folio-Duo.html`。也可运行 `npm test` 检查构建与工程兼容性。更多命令见[使用手册](docs/usage.md)和[贡献指南](CONTRIBUTING.md)。

| 目录 | 内容 |
| --- | --- |
| [src/](src/) | 编辑器、工程协议、动效、转场和独立播放器 |
| [assets/](assets/) | 内嵌示例所需的标准及高清图包 |
| [examples/](examples/) | 两套成品与三种空白工程 |
| [starter/](starter/) · [tools/](tools/) | 批量制作模板、渲染和回归检查工具 |

## 分层授权与署名

动作和部分代码改编自 [ricedebucat-glitch 的 PROJECT ARGON // GEMINI](https://github.com/ricedebucat-glitch/h5-wallpapers/tree/1c19b3f58f8e7ca4644cd461eae17190ec4c3247/argon-gemini)。来源、改动和推荐署名见 [NOTICE.md](NOTICE.md)。

| 内容 | 可以怎样使用 |
| --- | --- |
| 通用代码、模板、动效、转场、工具、文档文字和空白版式 | 适用 [CC BY-NC 4.0](LICENSE)。可非商业使用、修改和分享。请保留署名、来源及许可链接，并注明改动。 |
| 示例立绘、角色设定、《APEX GHOST》世界观的具体表达、车队标志及相关原创视觉 | 适用[示例素材条款](ASSET-LICENSE.md)。允许个人非商业使用、编辑、展示和分享导出的合成作品。可随 Folio Duo 原版或修改版项目非商业再分发。请保留署名、AI 辅助说明和条款，注明改动。未授权单独分发素材、图层或用作品牌标识。 |

以上授权仅限发布者有权许可的部分。示例素材条款不限制上游 CC 许可的内容。第三方内容与自行导入的素材沿用各自的授权。

[更新记录](CHANGELOG.md) · [CC BY-NC 4.0 中文说明](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)
