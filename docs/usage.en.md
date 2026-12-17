# Folio Duo user guide

[Project home](../README_EN.md) · [中文手册](usage.md) · [General license](../LICENSE) · [Example asset terms](../ASSET-LICENSE.md) · [Credits](../NOTICE.md)

Each wallpaper loops every **30 seconds**. Scene A runs for 15 seconds, including the transition to B. Scene B takes the next 15 seconds and transitions back to A. Try a demo to see the whole loop, then start a blank project with your own artwork.

The editor uses Chinese labels. This guide gives the on-screen names alongside their English meanings.

## Open the studio

| What you have | How to start |
| --- | --- |
| `Folio-Duo-v1.0.0.html` | Open it in Edge or Chrome. It runs offline without Node.js or a local server. Allow the embedded layers to load on first launch. |
| `Folio-Duo-Manual.html` | Open the illustrated offline manual in your browser. |
| `Folio-Duo-Toolkit-v1.0.0.zip` | Extract the archive and open `Folio-Duo/Folio-Duo.html`. The same directory includes `Folio-Duo-Manual.html`, source code, tools and examples. |
| Source checkout or source archive | In the directory containing `build.cjs`, run `node build.cjs` with Node.js 18 or later. Open the resulting `Folio-Duo.html`. |

![Folio Duo studio with the preview and four timeline segments on the left and the inspector on the right](images/Preview.png)

The tabs at the top left are `<示例>水濑律` (Ritsu), `<示例>佐伯真纪` (Maki) and `空白项目` (blank project). Each keeps its own edits and undo history during the current session. **Before refreshing or closing the page, switch to each project you want to keep and click 保存工程 (Save project).**

### Explore the demos

Press Space to play or pause. Click a scene or transition thumbnail on the timeline to jump to it. Download the HTML examples below or open them locally from `examples/` in the toolkit. To edit one, click `打开工程` (Open project) in the studio and choose its JSON file or its standalone wallpaper HTML.

| Demo | Scenes A / B | A → B / B → A | Editable project |
| --- | --- | --- | --- |
| [Ritsu Minase](../examples/Ritsu.html) | 半拍之间 / 把这一圈留下 | SG-26 car blueprint / radio waveform with blue on the left and red on the right | [Ritsu.duo.json](../examples/Ritsu.duo.json) |
| [Maki Saeki](../examples/Maki.html) | 应答 / 笑话之后 | Headset and telemetry curves / radio on graph paper with red on the left and blue on the right | [Maki.duo.json](../examples/Maki.duo.json) |

## Make a wallpaper with your artwork

1. Choose `空白项目` (blank project). In `镜头 → 项目设置` (Scene → Project settings), enter a project name and select a layout. Click the pencil by the tab to rename it later. The name appears on the tab, in download names and in the wallpaper's browser title. Use `主题` (Theme) for text that appears on the canvas.
2. Select A in `镜头 → 双幕立绘` (Scene → Portraits) and drop in a transparent portrait. Dropping a file on the preview replaces the current scene's portrait. Dropping it on a particular upload slot changes only that asset. Drop one image at a time, or click an upload button to browse.
3. Drag the portrait to move it. Use `构图` (Composition) for scale, rotation, horizontal flip and breathing motion. Automatic framing ignores transparent margins. If an object covers the character, hide its layer under `场景图层` (Scene layers).
4. Switch to B and add a second image. To reuse A, go back to A, open `镜头信息` (Scene info) and click `将此幕立绘用于另一幕` (Copy portrait to other scene). This copies the portrait, blueprint, blink image and framing. You can then adjust B independently and use a different background.
5. Set text, logos and colors in `主题` (Theme). Sample colors from the portrait or enter five hex values. Both scenes share the theme.
6. Position effects in `特效` (Effects). Preview both transitions in `转场` (Transitions). Return to the start and press Space to check the entire loop.
7. Click `保存工程` to keep an editable project. Choose `导出壁纸 → 导出 HTML` (Export wallpaper → Export HTML) to make a playable file.

### Switch layouts in a blank project

Choose `镜头 → 项目设置 → 版式选择` (Scene → Project settings → Layout), or use the selector at the top of `转场`. A layout sets the composition and motion of both scenes and both transitions. All three start without portraits, text, numbers or logos.

[Compare the two character layouts](images/Blank-Layouts.png) · [Play blank Ritsu](../examples/Blank-Ritsu.html) · [Play blank Maki](../examples/Blank-Maki.html)

| Layout preview | Composition | Transitions | Blank project |
| --- | --- | --- | --- |
| [自由画布 · Free canvas](images/Blank-Project.png) | Plain paper color with optional geometry and foreground stripes | Diagonal sweep and circular radio | [Blank.duo.json](../examples/Blank.duo.json) |
| [水濑律 · Ritsu](images/Layout-Ritsu.png) | Portrait on the right, title on the left, mechanical dial, stripes and particles | Wireframe gauge and radio waveform | [Blank-Ritsu.duo.json](../examples/Blank-Ritsu.duo.json) |
| [佐伯真纪 · Maki](images/Layout-Maki.png) | Portrait on the left, title on the right, telemetry, waveforms and blank notes | Reverse diagonal wipe, acoustic dial and graph-paper radio | [Blank-Maki.duo.json](../examples/Blank-Maki.duo.json) |

- The project name, shared text, images, logos and custom palette follow you between layouts. If you are using a default palette, it changes to match the new layout.
- Each layout remembers its own text fields, foreground and equipment switches, effect positions, counts and waveform direction. You can undo and redo layout changes.
- The two character layouts show a moving gauge when the A → B insert is empty. Add a team crest to see it in the center of the return transition. A blank project's HTML export omits the demo asset packs and editor upload prompts.
- `重置为空白项目` (Reset blank project) clears both scenes and returns you to the free canvas. To compare layouts, use the selector directly.

## Text, race details and branding

[Text and logo controls](images/Brand-Panel.png) · [Edited text preview](images/Text-Preview.png)

In `主题 → 主视觉文字` (Theme → Display text), edit the title, local name, project label, number, model or job title, radio line and other fields. Longer text fits its allotted space by tightening letter spacing or scaling down. Clear a field to hide it. `恢复原文字` (Restore text) restores the demo's wording and keeps your uploaded logos. In blank projects the corresponding action is `清空文字` (Clear text).

### Team subtitle and race name

`车队副标` (Team subtitle), directly under `车队` (Team), controls the `GRAND PRIX` line beneath the team name. Both character layouts have separate fields below `赛道` (Track) for `国家缩写` (Country code), `大奖赛名称` (Grand Prix name) and `年份` (Year). Race details update in both scenes, blueprint views and both transitions. Extra captions that were absent from the original transitions appear when you supply new values.

| Demo | Track | Country code | Grand Prix name | Year |
| --- | --- | --- | --- | --- |
| [Ritsu](images/Race-Ritsu.png) | SUZUKA | JPN, vertical on the right | JAPANESE GRAND PRIX, to the right of the track | 2026 |
| [Maki](images/Race-Maki.png) | SILVERSTONE | GBR, vertical on the left | Empty by default. Appears between date and track when filled. | 2023 |

**Ritsu only.** `企业名称` (Company name) follows the team subtitle. It changes `白波精機` under the upper-right logo in A, B and the blueprint views. Clear this field to leave just the graphic. Re-enter the original name to restore the original lettering.

**Maki only.** `月日` (Day and month) and `赛段` (Session) follow the year. The defaults are `08 JUL` and `Q2`. In [this example](images/Session-Maki.png), setting the fields to `16 SEP` and `Q3` produces `16 SEP 2023 / Q3`. The changes appear in both scenes, their blueprint views and the A → B headset transition. Clearing the session also hides the slash. The return radio transition has no date line.

### Replace the logos

Upload three separate transparent images in `主题 → 品牌标志` (Theme → Brand marks). In a demo, use the curved arrow to restore one original logo. In a blank project, use the cross to remove an image. Uploaded marks retain their aspect ratio and colors. Check their contrast on both light and dark backgrounds.

| Upload slot | Where it appears in the demos |
| --- | --- |
| `队徽` · Team crest | Beside the team name, on the A → B team graphic, on the Ritsu car's sidepod and at the center of the radio transition. The center crest under `转场` uses the same image. |
| `企业标志` · Company logo | Shiranami's wing emblem, the Ritsu car's rear wing and the Maki headset's headband. |
| `视觉辅助标志` · Secondary mark | The three-line waveform near the radio quote, the car floor or headset earcup, and the lower-right waveform on Maki's return transition. |

Replacing the A → B insert removes the decals attached to the original car or headset. Prints painted directly onto clothing or equipment remain in the underlying artwork.

## Image preparation and effects

Use PNG, static WebP, JPG or JPEG. Each image is limited to **32 MiB and 32 million pixels**. Transparent PNG or WebP works well for portraits and logos. JPEG will show the entire rectangular background.

| Asset | Recommended preparation |
| --- | --- |
| Portraits | Half or full body, with a visible height of 1800–3200 pixels. A and B can use different portraits. |
| Blueprint | Optional transparent line art matching the portrait's canvas and position. An empty slot generates cyan lines from the silhouette and brightness edges. |
| Blink | Optional full portrait with the eyes closed. Match the main canvas and silhouette exactly for the brief overlay. |
| Background | One per scene. Use a 16∶9 image, ideally 3840 × 2160. The image scales to cover the canvas. |
| Central glow / flying particles / floating stars | Suggested frame sizes of 512 × 512, 256 × 64 and 256 × 256, respectively. Point flying particles to the right. |
| A → B insert / crest | Transparent PNG. A wide insert suits the car layout. A square image suits the headset and crest slots. |

**Set the main portrait before adding a blueprint or blink image.** These slots appear after you import a portrait. Replacing it clears that scene's old blueprint and blink image and resets its framing. Custom portraits support breathing, sway, impact echoes and scanning. The demos use artwork-specific masks and control points for details such as hair and handheld equipment.

In `特效`, select the scene, enable an effect and click `在画面中定位` (Position on canvas). Click a palm, headset or prop to anchor the effect. The anchor uses canvas coordinates, so check it again after moving the portrait. Both scenes share effect images, with separate switches, sizes, counts and anchors. `复制到另一幕` (Copy to other scene) copies the effect settings and anchor. Maki starts with equipment waveforms enabled and the three general effects disabled.

For a sprite sheet, arrange equal-width frames in a single row from left to right. Set `横向序列帧数` to 1–32. The sheet plays six times per scene. Uploading a new effect texture resets the frame count to 1 for both scenes.

## Transitions, timeline and export

In the [Transitions panel](images/Transitions.png), set each duration between 1 and 2.4 seconds. Both default to 1.8 seconds. `查看定格` shows the midpoint. `观看去程` and `观看回程` play the transitions. Changing the durations preserves the 30-second loop.

| Event | Default timing |
| --- | --- |
| A → B | 13.18–14.98 seconds |
| B → A | 28.18–29.98 seconds |
| Impact, forward blueprint scan, partial shutter and reverse scan | 2.58, 6.72, 9.90 and 12.95 seconds from the start of each scene |

Click an event name under `每幕动效` (Scene motion) to preview that moment. Both scenes share the motion switches and camera impact intensity. You can swap the primary and secondary waveform colors on the return transition.

### Save, export and reopen

| Goal | Action |
| --- | --- |
| Keep editing | `保存工程` downloads a `.duo.json` containing the settings and imported images. Reopen it with `打开工程`. |
| Play or share | `导出壁纸 → 导出 HTML` creates a self-contained wallpaper with its player and editable settings. You can reopen it in the studio. |
| Save a still | `导出壁纸 → 当前帧 PNG` captures the selected time and blueprint preview state. |
| Produce a fixed-frame-rate video | Export the standalone wallpaper HTML first. Run `tools/render.cjs` from the toolkit. |

The preview canvas is 1920 × 1080. Export at 720p, 1080p, 1440p or 4K, with playback capped at 30 or 60 FPS. Demo-based wallpapers use high-resolution assets and WebGL 2 for 1440p and 4K. Browser hardware acceleration is recommended. Actual frame rate depends on the device. Preview speed and the blueprint toggle leave the exported HTML's normal playback sequence intact.

Project files and standalone wallpapers contain your imported images. Check their contents, filenames and redistribution permissions before sharing.

When using a bundled example, share the composed wallpaper under the [example asset terms](../ASSET-LICENSE.md). Retain the credits and terms. Do not distribute the portrait, logo or other demo layers separately.

### Keyboard shortcuts

| Action | Keys |
| --- | --- |
| Play or pause, fullscreen, step a frame | Space, `F`, `←` / `→` |
| Jump to A / B | `1` / `2` |
| Studio blueprint preview, save | `B`, `Ctrl + S` |
| Studio undo, redo | `Ctrl + Z`, `Ctrl + Y` |
| Standalone player controls, particles | `H` or click the canvas, `P` |

## Build from source and automate exports

Run the following commands from the project root containing `build.cjs`. Building and packing need only Node.js 18 or later. Keep the full `src/` and `assets/` directories in place. The builder reads several renderers and asset packs at startup.

### Build the studio or a standalone wallpaper

```powershell
node build.cjs
node build.cjs r4 Ritsu-4K.html
node build.cjs m4 Maki-4K.html
node build.cjs br Blank-Ritsu.html
node build.cjs bm4 Blank-Maki-4K.html
node build.cjs my-work.duo.json new-wallpaper.html
```

Without arguments, the builder creates or updates `Folio-Duo.html` in the root directory. Each of the other commands creates one standalone wallpaper. Give it a new output filename. The first argument can be a saved project path, an exported HTML path or one of these preset codes.

| Code | Output |
| --- | --- |
| `r`, `m` | Full Ritsu or Maki demo |
| `b`, `br`, `bm` | Free canvas, blank Ritsu or blank Maki |
| Suffix `4` | Append to a preset code for 3840 × 2160 output |

### Pack an asset directory

Copy [starter](../starter/) to `my-art`, edit [theme.json](../starter/theme.json) and add the files you need. Names are case-insensitive. You may use any supported image extension. Keep one file per stem.

```text
my-art/
  theme.json
  heroA.png  heroB.png
  wireA.png  wireB.png
  blinkA.png blinkB.png
  bgA.png    bgB.png
  arc.png    spark.png    star.png
  logo.png   corporate.png   auxiliary.png   insert.png
```

Use `hero` for a portrait, `wire` for its blueprint, `blink` for the closed-eye pose and `bg` for a background. If only `heroA` exists, the packer reuses it for B and copies its blueprint and blink image unless B has its own. `arc`, `spark` and `star` are the three effects. `logo`, `corporate`, `auxiliary` and `insert` correspond to the team crest, company logo, secondary mark and A → B insert.

To start with a blank Maki layout, replace the contents of `theme.json` with the following configuration.

```json
{
  "design": "b",
  "layout": "m",
  "name": "Race weekend",
  "text": {
    "track": "MONZA",
    "country": "ITA",
    "grandPrix": "ITALIAN GRAND PRIX",
    "year": "2031",
    "date": "16 SEP",
    "session": "Q3"
  }
}
```

- Set `design` to `r` for Ritsu, `m` for Maki or `b` for a blank project. Only blank projects use `layout`. Choose `b` for free canvas, `r` for Ritsu or `m` for Maki.
- Use strings for every `text` value, including the number and year. `teamLine` controls the team subtitle. `corporateName` is exclusive to Ritsu. `date` and `session` are exclusive to Maki. Empty strings hide the corresponding text.
- `colors` lists paper, ink, primary, highlight and secondary in that order. Setting `wave` to `true` puts the primary color on the left and the secondary on the right. Both `scenes` and `cut` follow A, B order. Coordinates use a 1920 × 1080 design canvas.

```powershell
node tools/pack.cjs my-art result
```

The packer writes `result/wallpaper.duo.json` and `result/wallpaper.html`. Choose a new directory if either file already exists. Run `node tools/pack.cjs --help` to see the options.

### Render a 30-second MP4

Install Playwright, Edge or Chromium, and FFmpeg with `libx264`. Run `npm install playwright` in the project directory. If you need Chromium, run `npx playwright install chromium`. Try 12 frames before rendering a full loop. Use a trusted standalone wallpaper HTML file and an existing output directory.

```powershell
node tools/render.cjs examples/Ritsu.html test.mp4 --fps 60 --frames 12
node tools/render.cjs examples/Maki.html Maki-30s.mp4 --fps 60
```

- Use `--fps 30` or `--fps 60`. The default is 60. Omit `--frames` to render a complete loop. At 60 FPS this yields 1800 frames, ending at about 29.9833 seconds.
- On Windows, the renderer tries Edge first, then Playwright's Chromium. Use `--browser` or `--ffmpeg` to specify executable paths. You can also set `FFMPEG_PATH` or put FFmpeg on your `PATH`.
- A temporary server transfers frames over the local loopback interface and shuts down after rendering. The silent H.264 High output uses YUV 4:2:0, BT.709 and the HTML canvas resolution. The renderer preserves existing MP4 files.

### Check loops and editing behavior

The checks require Playwright and use Edge on Windows or Playwright's Chromium elsewhere. Run `node build.cjs` first to refresh the studio.

```powershell
node tools/check.cjs examples/Ritsu.html examples/Maki.html
node tools/check-text.cjs
node tools/check-text.cjs --4k
node tools/check-brand.cjs
node tools/check-brand.cjs --4k
node tools/check-layout.cjs
```

| Script | What it checks |
| --- | --- |
| `check.cjs` | Samples 17 frames per HTML, checks dimensions, black frames and script errors, and compares pixels at 0 and 30 seconds. Add motion to a plain free canvas before checking it. |
| `check-text.cjs` | Changes and restores individual fields, checks adjacent labels and separators, and compares pixels outside the intended regions. Allows four levels of antialiasing variance per channel. |
| `check-brand.cjs` | Checks the three marks, team subtitle, blueprint, transitions and replacement insert. |
| `check-layout.cjs` | Exercises blank layouts, retained assets, undo and redo, 4K export, reopening projects and HTML files, and legacy project compatibility. |

### Source files

- The [editor shell](../src/studio.html), `studio.css` and [editor.js](../src/editor.js) control the interface.
- [project.js](../src/project.js) handles validation, layout state, portrait bounds and blueprint generation. [runtime.js](../src/runtime.js), `fx.js`, `paint.js` and `lettering.js` handle rendering, effects, color and text.
- `src/engine-b.js` renders the free canvas. `src/layout-*.js` supplies the two blank layouts and their transitions. The remaining `src/engine-*.js` and `assets/*.json` hold the demo renderers, layers and thumbnails.
- [package.js](../src/package.js), `wall.html` and [player.js](../src/player.js) build and play standalone wallpapers. For automation, append `?paused=1` to the wallpaper URL, wait for `window.duo`, call `window.duo.seek(seconds)` and read `window.duo.canvas`.

## Troubleshooting

| Symptom | What to try |
| --- | --- |
| Only the paper color is visible | The free canvas starts empty. Add a picture or text, or switch to another blank layout. |
| A portrait has a white rectangle or the eyes overlap during a blink | Use transparent artwork. Match the canvas dimensions and character position of the closed-eye image to the main portrait. |
| 4K playback stalls or fails | Check hardware acceleration and WebGL 2. Try exporting at 1080p or capping playback at 30 FPS. |
| An old HTML file still shows the previous effects | Use 「打开工程」 to import the wallpaper into the new studio, then export a fresh HTML file. Older blank projects without layout data open on the free canvas. |
| The packer reports an unknown field | Check `design` and `layout`, remove keys specific to other layouts and verify the types of numbers and strings. |

## AI-assisted artwork, credits and sharing

Select **AI 辅助创作 · 署名与许可** below the studio preview. In a standalone HTML wallpaper, click the canvas or press `H` to reveal the controls and select **署名与许可** (Credits). Blank projects include the general template and upstream notices. Example exports also include the full asset terms. Keep these notices when sharing. For a PNG or video, include credits, changes and a copy of or link to the relevant terms in your description or an accompanying file.

**AI-assisted artwork**　The creator used OpenAI image generation tools to develop portraits of Ritsu Minase and Maki Saeki and artwork for SHIRANAMI from the project’s own designs. Subsequent work included selecting and layering images, color grading and preparing vector marks. The characters and team are fictional. The project has no official affiliation with or endorsement from Formula 1, the FIA, or any real team or sponsor.

The motion design adapts [PROJECT ARGON // GEMINI](https://github.com/ricedebucat-glitch/h5-wallpapers/tree/1c19b3f58f8e7ca4644cd461eae17190ec4c3247/argon-gemini) by ricedebucat-glitch (ricedebucat). Folio Duo builds on Folio and SHIRANAMI 37 with a two-scene timeline, layered characters, motion effects and transitions, editable typography, theme colors and offline packaging.

**Using the templates**　[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) covers general code, templates, motion, transitions, tools, documentation text and blank layouts. You may use, adapt and share them noncommercially. Keep the credits, link to the source and license, and describe your changes. See [LICENSE](../LICENSE) for the offline text.

**Keeping demo characters or team marks**　The [example asset terms](../ASSET-LICENSE.md) cover the portraits, character designs, the specific expression of the APEX GHOST setting, team marks and related original artwork. For personal, noncommercial purposes you may use and edit these assets and display or share exported compositions as HTML wallpapers, PNG images or videos. You may also redistribute the assets noncommercially with the original or a modified Folio Duo project. Retain credits, the AI disclosure and applicable terms, and identify changes. The terms do not authorize distribution of separate assets or layers, or use as branding.

When sharing standalone HTML containing example assets, keep the embedded credits and terms. For stills or video using example assets, include credits and either a copy of or link to the example asset terms in the description or an accompanying file. See [NOTICE.md](../NOTICE.md) for suggested wording.

**Adding your own artwork**　Imported media and third-party material retain their own terms. These permissions cover only rights the publisher can grant. The example asset terms do not limit upstream CC material.
