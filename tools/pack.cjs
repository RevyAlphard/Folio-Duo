#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const help = `斜映 · 从素材文件夹生成双幕工程与独立壁纸

  node tools/pack.cjs "素材目录" "输出目录"

仅需 Node.js 18+。生成 wallpaper.duo.json 和 wallpaper.html，已有文件不会被覆盖。
文件名不区分大小写，图片可用 PNG、JPG、JPEG、WebP。单张上限 32 MB、3200 万像素。

  heroA / heroB      两幕立绘，推荐透明 PNG。只放 heroA 时，第二幕沿用第一幕立绘
  wireA / wireB      蓝图，留空则自动生成。请与对应立绘保持相同的构图
  blinkA / blinkB    可选闭眼立绘，画布和位置与立绘相同
  bgA / bgB          两幕背景
  logo / corporate / auxiliary    队徽、企业标志、视觉辅助标志
  insert             去程转场主图
  arc / spark / star 两幕共享的中心、飞散、悬浮素材，放入即启用

可再放一个 UTF-8 的 theme.json。所有字段均可省略，未设置的部分使用原方案。
design 选 "r"（律）、"m"（真纪）或 "b"（空白）。空白工程的 layout 选 "b"（自由）、"r"（律）或 "m"（真纪）。
name 是工程名，text.teamLine 是车队副标，text.corporateName 是律版右上角的企业名称。
text.track、text.country、text.grandPrix 和 text.year 分别设置赛道、国家缩写、大奖赛名称和年份，均使用字符串。
真纪版还可用 text.date 设置月日，用 text.session 设置赛段。
scenes、cut 按 A、B 排列，colors 按色板顺序。
例
{
  "design":"m", "width":1920, "fps":60,
  "text":{"title":"NAGI","number":"28"},
  "colors":["#f1ebde","#0b1c2b","#fa5248","#9af5e8","#125266"],
  "cut":[1.8,1.8], "wave":true, "signal":true, "motion":{"camera":0.9},
  "scenes":[{"name":"收讯","fxX":415,"fxY":325},{"name":"回声","flip":true}]
}`;

// 仅运行工具包自带的工程协议。素材目录中只读取 JSON 数据与已知图片。
const api = vm.runInNewContext(
  fs.readFileSync(path.join(root, 'src/project.js'), 'utf8') + '\n({ newProject, validate, SLOTS })',
  Object.create(null), { filename: 'project.js' }
);

// 仅接受默认工程中已有的字段和类型，数组按索引合并，允许用 null 跳过一项。
function override(base, patch, key = 'theme') {
  if (!patch || typeof patch !== 'object' || Array.isArray(base) !== Array.isArray(patch))
    throw Error(key + ' 格式不正确。');
  for (const [k, value] of Object.entries(patch)) {
    const field = key + '.' + k;
    if (!Object.hasOwn(base, k) || (key === 'theme' && ['format', 'assets'].includes(k)))
      throw Error('未知的主题字段 ' + field);
    if (value === null && Array.isArray(base)) continue;
    const type = typeof base[k];
    if (type === 'object') override(base[k], value, field);
    else {
      if (typeof value !== type || (type === 'number' && !Number.isFinite(value)))
        throw Error(field + ' 类型错误。');
      base[k] = value;
    }
  }
}

// 只解析识别格式和尺寸所需的文件头，实际解码由浏览器完成。
function dimensions(data, mime) {
  if (data.length < 24) return;
  const tag = n => data.toString('latin1', n, n + 4);
  if (mime === 'png' && data.toString('hex', 0, 8) === '89504e470d0a1a0a' && tag(12) === 'IHDR')
    return [data.readUInt32BE(16), data.readUInt32BE(20)];
  if (mime === 'webp' && tag(0) === 'RIFF' && tag(8) === 'WEBP' && data.length >= 30) {
    if (tag(12) === 'VP8X') return [1 + data.readUIntLE(24, 3), 1 + data.readUIntLE(27, 3)];
    if (tag(12) === 'VP8 ') return [data.readUInt16LE(26) & 16383, data.readUInt16LE(28) & 16383];
    if (tag(12) === 'VP8L' && data[20] === 47) {
      const bits = data.readUInt32LE(21);
      return [1 + (bits & 16383), 1 + ((bits >>> 14) & 16383)];
    }
  }
  if (mime === 'jpeg' && data.readUInt16BE(0) === 0xffd8) {
    let i = 2;
    while (i + 9 <= data.length && data[i] === 255) {
      if (data[i + 1] === 255) { i++; continue; }
      const marker = data[i + 1], size = data.readUInt16BE(i + 2);
      if (size < 2 || marker === 0xda || marker === 0xd9) return;
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
        return [data.readUInt16BE(i + 7), data.readUInt16BE(i + 5)];
      i += size + 2;
    }
  }
}

function readArt(dir) {
  const assets = Object.create(null);
  let theme = {};
  const seen = new Set();
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const name = entry.name, file = path.join(dir, name);
    const match = /^(hero[ab]|wire[ab]|blink[ab]|bg[ab]|logo|corporate|auxiliary|insert|arc|spark|star)\.(png|webp|jpe?g)$/i.exec(name);
    if (!match && name.toLowerCase() !== 'theme.json') continue;
    const stem = match ? match[1].toLowerCase() : 'theme';
    if (seen.has(stem)) throw Error('素材名重复，请只保留一个 ' + stem + ' 文件。');
    seen.add(stem);
    const size = fs.statSync(file).size;
    if (!match) {
      if (size > 1024 * 1024) throw Error('theme.json 应小于 1 MB。');
      try { theme = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')); }
      catch { throw Error('无法读取 theme.json，请检查 UTF-8 编码和 JSON 语法。'); }
      continue;
    }
    if (size > 32 * 1024 * 1024) throw Error(name + ' 超过 32 MB。');
    const key = stem.replace(/([ab])$/, c => c === 'a' ? '0' : '1');
    const mime = match[2].toLowerCase().replace(/^jpg$/, 'jpeg');
    const data = fs.readFileSync(file), [w, h] = dimensions(data, mime) || [];
    if (!w || !h) throw Error(name + ' 的图片格式不正确，请检查扩展名和文件内容。');
    if (w * h > 32000000) throw Error(name + ' 超过 3200 万像素。');
    assets[key] = { name, url: 'data:image/' + mime + ';base64,' + data.toString('base64') };
  }
  if (!seen.size) throw Error('未找到素材或 theme.json，请运行 --help 查看文件名。');
  if (assets.hero0 && !assets.hero1) {
    for (const k of ['hero', 'wire', 'blink']) if (assets[k + '0']) assets[k + '1'] ??= assets[k + '0'];
  }
  for (let i = 0; i < 2; i++) {
    if ((assets['wire' + i] || assets['blink' + i]) && !assets['hero' + i])
      throw Error('蓝图或闭眼图缺少对应立绘 hero' + 'AB'[i] + '。');
  }
  const design = theme?.design ?? 'r';
  if (!['r', 'm', 'b'].includes(design)) throw Error('design 应为 "r"、"m" 或 "b"。');
  const project = api.newProject(design, theme.layout);
  for (const slot of api.SLOTS) if (assets[slot])
    for (const scene of project.scenes) scene.fx[slot].enabled = true;
  override(project, theme);
  project.assets = assets;
  return api.validate(project);
}

function pack(dir, out) {
  const json = path.join(out, 'wallpaper.duo.json'), html = path.join(out, 'wallpaper.html');
  for (const file of [json, html]) if (fs.existsSync(file)) throw Error('文件已存在，请换一个输出目录 ' + file);
  const project = readArt(dir);
  fs.mkdirSync(out, { recursive: true });
  const work = fs.mkdtempSync(path.join(out, '.pack-'));
  const tempJson = path.join(work, 'project.json'), tempHtml = path.join(work, 'wallpaper.html');
  try {
    fs.writeFileSync(tempJson, JSON.stringify(project), { flag: 'wx' });
    const result = spawnSync(process.execPath, [path.join(root, 'build.cjs'), tempJson, tempHtml],
      { windowsHide: true, encoding: 'utf8' });
    if (result.error) throw result.error;
    if (result.status !== 0) throw Error('生成 HTML 失败。' + result.stderr.slice(-800));
    fs.copyFileSync(tempJson, json, fs.constants.COPYFILE_EXCL);
    fs.copyFileSync(tempHtml, html, fs.constants.COPYFILE_EXCL);
    console.log('工程 ' + json + '\n壁纸 ' + html);
  } finally {
    for (const f of [tempJson, tempHtml]) fs.rmSync(f, { force: true });
    fs.rmdirSync(work);
  }
}

try {
  const args = process.argv.slice(2);
  if (!args.length || args.includes('--help') || args.includes('-h')) console.log(help);
  else if (args.length !== 2) throw Error('请指定素材和输出两个目录。运行 --help 查看用法。');
  else pack(path.resolve(args[0]), path.resolve(args[1]));
} catch (e) {
  console.error('打包失败，' + e.message.slice(0, 900));
  process.exitCode = 1;
}
