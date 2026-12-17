# Folio Duo · 斜映

**Dual-scene wallpaper studio**　/　v1.0.0　/　Offline HTML　/　[Templates · CC BY-NC 4.0](LICENSE) · [Separate terms for demo assets](ASSET-LICENSE.md)

[中文](README.md) · [User guide](docs/usage.en.md) · [Downloads and release notes](docs/releases/v1.0.0.md) · [Contributing](CONTRIBUTING.md) · [Credits](NOTICE.md)

Turn two portraits into a 30-second looping wallpaper. Choose a composition, drop in artwork, edit text and marks, then tune the transition in each direction. Editing runs locally in your browser. The interface is in Simplified Chinese. The [English guide](docs/usage.en.md) includes the original control labels.

| Ritsu Minase · Racing blueprint | Maki Saeki · Headset telemetry |
| :--- | :--- |
| ![Ritsu, racing blueprint and radio return](docs/images/ritsu-preview.gif) | ![Maki, headset telemetry and radio return](docs/images/maki-preview.gif) |
| Two scenes with a right-aligned portrait | Two scenes with a left-aligned portrait |

Each GIF is a 7.28-second edited preview. Select either tab marked “&lt;示例&gt;” in the studio and press Space to play the full loop.

**AI-assisted artwork**　The creator used OpenAI image generation tools to develop the Ritsu Minase and Maki Saeki portraits and SHIRANAMI team artwork from the project’s character and team designs. The creator then selected, layered and color-graded the artwork and prepared vector versions of the marks. The characters and team are fictional. Folio Duo has no official affiliation with or endorsement from Formula 1, the FIA, or any real team or sponsor.

## Downloads

Open **Releases → v1.0.0 → Assets** in this repository. The first file is all you need to start editing.

| File | Contents |
| --- | --- |
| `Folio-Duo-v1.0.0.html` | Standalone studio with both examples. Open in Edge or Chrome. |
| `Folio-Duo-Manual.html` | Illustrated offline guide in Chinese. Keep it beside the studio to use its launch button. |
| `Folio-Duo-Toolkit-v1.0.0.zip` | Studio, manual, bilingual Markdown guides, source, art packs, examples and tools. Extract it and open `Folio-Duo/Folio-Duo.html`. |
| `SHA256SUMS.txt` | SHA-256 checksums of the three downloads. |

GitHub’s automatic source archives require a local build. Allow a few seconds for the browser to decode the embedded layers.

## Your first loop

1. Select the blank project (空白项目). Choose the free canvas or either character layout in 镜头 → 项目设置. Blank layouts keep the motion and transitions and start with empty portrait, copy and logo slots.
2. Press **1** and **2** to switch scenes. Drop a transparent PNG or WebP into each. You can reuse a portrait and optionally supply blueprint and blink layers.
3. Set your palette, titles and three marks under 主题. Position particles under 特效. Adjust the transition artwork and duration under 转场.
4. Press **Space** to preview and **B** to inspect the blueprint. Save the editable `.duo.json` with 保存工程. Use 导出壁纸 for a standalone HTML wallpaper or a PNG still.

**Save each project before closing the page.** Project and wallpaper files can contain your imported images and original filenames. Check them and your permissions before sharing.

![Studio viewport, timeline and scene inspector](docs/images/Preview.png)

Each 15-second scene includes its outgoing transition. Choose 720p through 4K and a playback cap of 30 or 60 FPS. Hardware acceleration is recommended for high-resolution examples. The optional [MP4 workflow](docs/usage.en.md) uses Playwright, a browser and FFmpeg with libx264.

## Build from source

Use Node.js 18 or newer. Run the following in the repository root. Building uses only the Node.js standard library.

```sh
node build.cjs
```

Open the generated `Folio-Duo.html`. Run `npm test` for offline build and project checks. See the [guide](docs/usage.en.md) and [contributing notes](CONTRIBUTING.md) for more commands.

| Directory | Contents |
| --- | --- |
| [src/](src/) | Editor, project format, animation, transitions and player |
| [assets/](assets/) | Standard and high-resolution layers for the bundled examples |
| [examples/](examples/) | Two finished examples and three blank project files |
| [starter/](starter/) · [tools/](tools/) | Batch template, renderer and regression checks |

## Licenses and credits

Motion and portions of the code adapt [PROJECT ARGON // GEMINI by ricedebucat-glitch](https://github.com/ricedebucat-glitch/h5-wallpapers/tree/1c19b3f58f8e7ca4644cd461eae17190ec4c3247/argon-gemini). See [NOTICE.md](NOTICE.md) for sources, changes and suggested credits.

| Material | Permitted use |
| --- | --- |
| General code, templates, motion, transitions, tools, documentation text and blank layouts | [CC BY-NC 4.0](LICENSE) permits noncommercial use, adaptation and sharing. Retain credits, source and license links, and identify changes. |
| Example portraits, character designs, the specific expression of the APEX GHOST setting, team marks and related original artwork | The [example asset terms](ASSET-LICENSE.md) allow personal, noncommercial use, editing, display and sharing of exported compositions. You may redistribute the assets noncommercially with the original or a modified Folio Duo project. Retain credits, the AI disclosure and applicable terms, and identify changes. The terms do not authorize standalone redistribution of assets or layers, or use as branding. |

These permissions cover only rights the publisher can grant. The asset terms do not restrict upstream CC material. Third-party content and imported media keep their own terms.

[Changelog](CHANGELOG.md) · [License summary](https://creativecommons.org/licenses/by-nc/4.0/)
