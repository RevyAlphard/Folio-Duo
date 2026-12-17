# 参与改进 · Contributing

## 报告问题

请注明工作室版本、操作系统、浏览器、使用的版式、输出尺寸、复现步骤，以及预期和实际画面。动画问题请尽量写明时间点和是否处于蓝图预览。优先使用空白项目或公开示例复现。工程和导出的 HTML 可能收录导入图片、原始文件名及元数据，请先检查分享范围。

## 本地开发

使用 Node.js 18 或以上版本。`npm test` 会重建根目录的 `Folio-Duo.html`，并验证工程、示例、版式切换及署名。无需安装依赖。请编辑 `src/` 中的源文件，保留上游署名。`assets/` 是构建输入，包含两套分辨率的画面图层。只改图包时也请验证这两套分辨率。

```sh
node build.cjs
npm test
```

浏览器回归检查另需 Playwright。Windows 检查默认使用 Edge，其他平台可安装 Playwright 的 Chromium。首次安装依赖或浏览器时需要联网。

```sh
npm install --no-save playwright
# 非 Windows 平台 / On other platforms
npx playwright install chromium
npm run test:browser
npm run test:4k
```

涉及动作或渲染的改动，请对比 A、B 两幕、两段转场和首尾帧。`tools/check.cjs` 对首尾帧做严格逐像素比较。若受设备舍入影响，报告差异像素数、最大通道差与复测结果。修改现有示例时，请用 `node build.cjs` 的对应参数在新目录重建后再更新 `examples/`，命令见[开发说明](docs/usage.md)。

## 提交改动

一次聚焦一个问题，说明改动影响的版式、检查方式和结果。涉及画面时可附同一时间点的对比图。请勿提交本地私有素材、凭据、个人工程、依赖目录和根目录生成的完整工作室。

**分层授权**　提交通用代码、模板、动效、转场、工具、文档文字或空白版式前，请确认有权按 [CC BY-NC 4.0](LICENSE) 分享。示例立绘、角色设定、《APEX GHOST》世界观的具体表达、车队标志及相关原创视觉适用[示例素材条款](ASSET-LICENSE.md)。修改示例时请保留署名和条款，可随 Folio Duo 原版或修改版项目非商业再分发。请勿把图层单独发布为素材包或用作品牌标识。第三方及导入素材沿用各自授权，请在 [NOTICE.md](NOTICE.md) 记录来源与许可。示例条款不限制上游 CC 内容。

**AI 辅助创作声明**　创作者依据项目设定，用 OpenAI 图像生成工具辅助制作水濑律、佐伯真纪的立绘和 SHIRANAMI 车队视觉，并进行筛选、分层、调色和标志矢量整理。人物与车队均为虚构，与 Formula 1、FIA 及现实车队或赞助商无官方关联，也未获其背书。若改动涉及 AI 辅助创作，请说明涉及的素材和所做的修改。

## English

For bug reports, include the version, OS, browser, layout, resolution, steps, expected result and actual result. For motion issues, include the timestamp and blueprint state. Use a blank project or a bundled example when possible. Inspect files before sharing. Projects and HTML wallpapers can carry original filenames, image data and metadata.

Use Node.js 18 or later. Run the first command block above to build and test offline. `npm test` regenerates the root studio and verifies the project format, examples, layout switching and credits. Edit `src/` and keep attribution intact. The `assets/` directory contains required layers for both resolutions.

The second block is optional. Installing Playwright or Chromium requires a network connection. The browser tests use Edge on Windows and Playwright Chromium elsewhere. Check both scenes, both transitions and loop endpoints. The loop checker compares every pixel. If small rounding differences appear, report the pixel count, maximum channel error and repeat result. See the [English guide](docs/usage.en.md) for generating examples in a fresh output directory.

Keep changes focused. Describe affected layouts and checks. For visual changes, compare the same timestamp. Exclude credentials, private media, personal projects, dependencies and generated root builds.

**Licensing**　Contribute general code, templates, motion, transitions, tools, documentation text and blank layouts only if you may share them under [CC BY-NC 4.0](LICENSE). The [example asset terms](ASSET-LICENSE.md) cover the portraits, character designs, the specific expression of the APEX GHOST setting, team marks and related original artwork. Keep credits and terms when editing examples or redistributing them noncommercially with the original or a modified Folio Duo project. Do not publish the layers as a separate asset pack or use them as branding. Imported and third-party material retains its own terms. Document sources and licenses in [NOTICE.md](NOTICE.md). The asset terms do not restrict upstream CC material.

**AI-assisted artwork**　The creator used OpenAI image generation tools to develop the Ritsu Minase and Maki Saeki portraits and the SHIRANAMI team artwork from the project’s designs, then selected, layered and color-graded the artwork and prepared vector marks. The characters and team are fictional. The project has no official affiliation with or endorsement from Formula 1, the FIA, or any real team or sponsor. If you use AI tools for artwork, identify the assets involved and describe your edits.
