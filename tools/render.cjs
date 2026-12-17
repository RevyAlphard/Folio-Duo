#!/usr/bin/env node
'use strict';
// 用固定帧号驱动网页，浏览器渲染速度不影响 MP4 的帧间距。
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { once } = require('node:events');
const { randomBytes } = require('node:crypto');
const { spawn, spawnSync } = require('node:child_process');

const help = `斜映 · 双场景壁纸  ｜  离线导出 MP4

  node tools/render.cjs "壁纸.html" "成片.mp4" [选项]

  --fps 60            输出帧率，可选 30 或 60，默认 60
  --frames 12         仅输出开头 12 帧用于测试，省略时输出完整一轮
  --ffmpeg "路径"     FFmpeg 可执行文件，默认读取 FFMPEG_PATH 或 PATH
  --browser "路径"    浏览器可执行文件，默认尝试 Windows 的 Edge 和 Playwright 的 Chromium
  --help              显示帮助

请使用本工作室导出的独立 HTML，先在工作室选好画布分辨率。
依赖 Node.js 18+、Playwright（npm install playwright）及含 libx264 的 FFmpeg。
如没有 Edge，可用 npx playwright install chromium 安装浏览器。
输出 H.264 High、YUV 4:2:0、BT.709、无声。已有文件不会被覆盖。
例如要导出 30 秒的 1800 帧，请使用 --fps 60 并省略 --frames。`;

function parse(argv) {
  if (argv.length < 2) throw Error('请指定输入 HTML 和输出 MP4。运行 --help 查看用法。');
  const input = path.resolve(argv[0]), target = path.resolve(argv[1]);
  const opts = { fps: 60, ffmpeg: process.env.FFMPEG_PATH || 'ffmpeg' };
  for (let i = 2; i < argv.length; i += 2) {
    const key = argv[i], value = argv[i + 1];
    if (!['--fps', '--frames', '--ffmpeg', '--browser'].includes(key) || !value)
      throw Error('选项错误或缺少参数 ' + key);
    opts[key.slice(2)] = ['--fps', '--frames'].includes(key) ? Number(value) : value;
  }
  if (![30, 60].includes(opts.fps)) throw Error('--fps 只支持 30 或 60。');
  if (opts.frames !== undefined && !(Number.isSafeInteger(opts.frames) && opts.frames > 0))
    throw Error('--frames 应为正整数。');
  if (!/\.html?$/i.test(input) || !fs.existsSync(input)) throw Error('找不到输入 HTML ' + input);
  if (!/\.mp4$/i.test(target)) throw Error('输出文件应以 .mp4 结尾。');
  if (fs.existsSync(target)) throw Error('输出已存在，请换一个文件名 ' + target);
  if (!fs.existsSync(path.dirname(target))) throw Error('输出文件夹不存在 ' + path.dirname(target));
  return { ...opts, input, target };
}

async function launch(executablePath) {
  let chromium;
  try { ({ chromium } = require('playwright')); }
  catch { throw Error('未找到 Playwright。请在工程目录运行 npm install playwright。'); }
  const opts = { headless: true, args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] };
  if (executablePath) return chromium.launch({ ...opts, executablePath });
  if (process.platform === 'win32') {
    try { return await chromium.launch({ ...opts, channel: 'msedge' }); }
    catch { console.log('Edge 不可用，尝试 Chromium。'); }
  }
  return chromium.launch(opts);
}

function encoderArgs(w, h, fps, duration, scratch) {
  return [
    '-hide_banner', '-nostdin', '-nostats', '-loglevel', 'error', '-n',
    '-f', 'rawvideo', '-pix_fmt', 'rgba', '-video_size', w + 'x' + h,
    '-framerate', String(fps), '-i', 'pipe:0', '-an', '-filter_threads', '4',
    '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd+full_chroma_inp,format=yuv420p,setsar=1',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-profile:v', 'high',
    '-threads', '12', '-pix_fmt', 'yuv420p', '-g', String(fps * 2),
    '-x264-params', 'min-keyint=1:scenecut=45:aq-mode=3:aq-strength=0.8:deblock=-1,-1',
    '-force_key_frames', '0,' + duration / 2, '-color_range', 'tv', '-colorspace', 'bt709',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-video_track_timescale', '60000',
    '-tag:v', 'avc1', '-movflags', '+faststart', scratch,
  ];
}

// 由 Playwright 在页面内执行。每次 seek 和读回像素处于同一轮事件循环。
async function renderFrames({ fps, count, route }) {
  const { canvas } = window.duo, { width, height } = canvas;
  const copy = Object.assign(document.createElement('canvas'), { width, height });
  const g = copy.getContext('2d', { alpha: false, willReadFrequently: true });
  let lost = false;
  canvas.addEventListener('contextlost', () => { lost = true; });
  function frame(seconds) {
    window.duo.seek(seconds);
    if (lost || canvas.width !== width || canvas.height !== height)
      throw Error('画布丢失或尺寸改变，停止于 ' + seconds + ' 秒。');
    g.drawImage(canvas, 0, 0);
    return g.getImageData(0, 0, width, height).data;
  }
  // 同时最多传输一帧并准备下一帧，避免浏览器缓存整段原始视频。
  let first, previous = Promise.resolve();
  for (let i = 0; i < count; i++) {
    const data = frame(i / fps);
    if (i === 0) first = data;
    const body = new Blob([data.buffer], { type: 'application/octet-stream' });
    await previous;
    previous = fetch(route + i, { method: 'POST', body, cache: 'no-store' }).then(r => {
      if (r.status !== 204) throw Error('第 ' + i + ' 帧传输失败，HTTP ' + r.status);
    });
  }
  await previous;
  const repeat = frame(0);
  let delta = 0;
  for (let i = 0; i < first.length; i++) delta += Math.abs(first[i] - repeat[i]);
  return delta / first.length;
}

async function main({ input, target, fps, frames, ffmpeg, browser: executable }) {
  const check = spawnSync(ffmpeg, ['-hide_banner', '-encoders'], { encoding: 'utf8', windowsHide: true });
  if (check.error) throw Error('无法启动 FFmpeg，请用 --ffmpeg 指定可执行文件。' + check.error.message);
  if (check.status !== 0 || !/\blibx264\b/.test(check.stdout)) throw Error('所选 FFmpeg 缺少 libx264 编码器。');
  const html = fs.readFileSync(input);
  const route = '/' + randomBytes(24).toString('hex') + '/';
  let host, browser, encoder, done, count, size, error, scratch, started;
  let received = 0, busy = false, log = '';
  // 仅绑定回环地址。浏览器没有目录访问权限，逐帧校验来源、顺序和字节数。
  const server = http.createServer((req, res) => {
    function finish(status) { res.writeHead(status); res.end(); }
    if (req.headers.host !== host) return finish(403);
    if (req.method === 'GET' && req.url === route + '?paused=1') {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
        'Referrer-Policy': 'no-referrer', 'Content-Length': html.length,
        'Content-Security-Policy': "default-src 'none'; connect-src 'self'; img-src data: blob:; font-src data: blob:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; worker-src blob:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      });
      return res.end(html);
    }
    if (req.url === '/favicon.ico') return finish(204);
    if (!encoder || error || busy || req.method !== 'POST' || req.headers.origin !== 'http://' + host ||
        req.url !== route + received || received >= count || Number(req.headers['content-length']) !== size)
      return finish(400);
    busy = true;
    const frame = Buffer.allocUnsafe(size);
    let n = 0;
    req.on('data', chunk => { chunk.copy(frame, n); n += chunk.length; });
    req.on('error', e => { error ||= e; finish(500); });
    req.on('end', () => {
      if (n !== size || error) return finish(400);
      encoder.stdin.write(frame, e => {
        if (e) { error ||= e; return finish(500); }
        busy = false;
        received++;
        if (received === 1 || received % (fps * 2) === 0 || received === count)
          console.log(received + ' / ' + count + ' 帧，耗时 ' + ((Date.now() - started) / 1000).toFixed(1) + ' 秒');
        finish(204);
      });
    });
  });
  const stop = () => {
    error = Error('已中止导出。');
    if (encoder) encoder.kill();
    if (browser) browser.close().catch(() => {});
  };
  process.once('SIGINT', stop);
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    host = '127.0.0.1:' + server.address().port;
    browser = await launch(executable);
    const page = await browser.newPage({ serviceWorkers: 'block', deviceScaleFactor: 1 });
    page.on('pageerror', e => { error ||= e; });
    page.on('console', msg => { if (msg.type() === 'error') console.error(msg.text().slice(0, 230)); });
    await page.goto('http://' + host + route + '?paused=1', { timeout: 90000 });
    await page.waitForFunction(() => window.duo?.canvas && typeof window.duo.seek === 'function',
      undefined, { timeout: 90000 }).catch(() => { throw error || Error('加载超时，请确认输入是工作室导出的独立壁纸。'); });
    if (error) throw error;
    const [w, h, duration] = await page.evaluate(() =>
      [window.duo.canvas.width, window.duo.canvas.height, window.duo.duration]);
    if (![w, h].every(d => Number.isSafeInteger(d) && d > 0 && d <= 8192 && d % 2 === 0) ||
        !Number.isFinite(duration) || duration <= 0 || duration > 3600) throw Error('画布分辨率或时长无效。');
    const total = Math.round(duration * fps);
    count = frames ?? total;
    if (count > total) throw Error('--frames 不能超过完整循环的 ' + total + ' 帧。');
    size = w * h * 4;
    console.log(w + ' × ' + h + '  /  ' + fps + ' fps  /  ' + count + ' 帧  /  H.264');
    scratch = path.join(fs.mkdtempSync(path.join(path.dirname(target), '.folio-')), 'video.mp4');
    encoder = spawn(ffmpeg, encoderArgs(w, h, fps, duration, scratch),
      { windowsHide: true, stdio: ['pipe', 'ignore', 'pipe'] });
    encoder.stderr.on('data', data => { log = (log + data).slice(-1300); });
    encoder.stdin.on('error', e => { error ||= e; });
    encoder.on('error', e => { error ||= e; });
    done = new Promise(resolve => encoder.once('close', resolve));
    started = Date.now();
    const diff = await page.evaluate(renderFrames, { fps, count, route });
    encoder.stdin.end();
    const code = await done;
    if (error) throw error;
    if (code !== 0 || received !== count) throw Error('编码未完成，FFmpeg 退出码 ' + code);
    if (diff > 0) console.warn('回到首帧时平均通道差值为 ' + diff.toFixed(5) + ' / 255，请检查动态素材。');
    // 文件全部写完才发布。跨平台使用独占创建，避免覆盖导出期间出现的同名文件。
    try { fs.linkSync(scratch, target); }
    catch (e) {
      if (e.code === 'EEXIST') throw e;
      fs.copyFileSync(scratch, target, fs.constants.COPYFILE_EXCL);
    }
    console.log('已导出 ' + target);
  } catch (e) {
    if (log) console.error(log);
    throw error || e;
  } finally {
    process.removeListener('SIGINT', stop);
    server.close();
    server.closeAllConnections?.();
    if (encoder && encoder.exitCode === null) {
      encoder.stdin.destroy();
      encoder.kill();
      await done;
    }
    if (browser) await browser.close().catch(() => {});
    if (scratch) {
      fs.rmSync(scratch, { force: true });
      fs.rmdirSync(path.dirname(scratch));
    }
  }
}

(async () => {
  const argv = process.argv.slice(2);
  if (!argv.length || argv.includes('--help') || argv.includes('-h')) return console.log(help);
  await main(parse(argv));
})().catch(e => { console.error('导出失败，' + e.message.slice(0, 750)); process.exitCode = 1; });
