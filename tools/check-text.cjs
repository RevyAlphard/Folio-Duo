#!/usr/bin/env node
'use strict';
// node tools/check-text.cjs [--4k]
// 本地离线逐字段回归。除当前字段占用的区域外，画面应保持不变。
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const core = ['project', 'paint', 'lettering', 'fx', 'runtime'].map(s => read('src/' + s + '.js')).join('\n');

async function inspect({ design, id, scale }) {
  const r = design === 'r', width = 1920 * scale, height = 1080 * scale;
  const project = newProject(design);
  project.width = width;
  const canvas = makeCanvas(width, height);
  const pack = JSON.parse(document.getElementById('pack').textContent);
  const app = await mountDuo(canvas, project, window['engine_' + id], pack);
  const copy = makeCanvas(width, height).getContext('2d', { alpha: false, willReadFrequently: true });
  const defaults = { ...project.text };
  const replacements = {
    title: 'NOVA', surname: 'KATO', local: '北原 望', project: 'STUDIO',
    number: '84', team: 'ORBIT', role: 'PILOT', quote: 'Stand by.', track: 'MONZA',
    country:'ITA', grandPrix:'ITALIAN GRAND PRIX', year:'2031',
    ...(r ? { corporateName: '星海精密工业株式会社' } : {date:'SAT 16 SEP',session:'RACE'})
  };
  // 以默认成片的设计坐标为准。斜向小字另限于 x+y 对应的印刷带。
  const diagonal = [1510, 642, 1920, 1070, 2550, 2625];
  const trackTiles = Array.from({length:4}, (_,i)=>{
    const shift=403*i/Math.sqrt(2);
    return [591+shift,981-shift,647+shift,1038-shift,1615,1643]
  });
  const main = r ? {
    corporateName: [[1709, 106, 1835, 135]],
    title: [[69, 307, 687, 466]],
    surname: [[74, 471, 466, 540], [430, 87, 489, 114], [595, 808, 1920, 1076], [1013, 321, 1066, 336]],
    local: [[448, 240, 686, 304]], project: [[0, 90, 1903, 298]],
    number: [[489, 87, 560, 114], [1710, 866, 1870, 966], [915, 338, 1156, 463]],
    team: [[148, 37, 413, 89], diagonal], role: [[450, 479, 688, 536], diagonal],
    quote: [[94, 737, 292, 781]], track: [[74, 557, 201, 609],[1862,58,1892,182],...trackTiles],
    country:[[1862,199,1892,262]], grandPrix:[[224,561,595,595]], year:[[601,561,675,595]]
  } : {
    title: [[1146, 215, 1855, 400]],
    surname: [[1144, 410, 1515, 486], [1136, 76, 1191, 103]],
    local: [[1486, 140, 1854, 212]], project: [[1142, 146, 1428, 209]],
    number: [[1204, 76, 1296, 103], [31, 121, 940, 620]],
    team: [[1580, 38, 1868, 94]], role: [[1508, 416, 1855, 489]],
    quote: [[1432, 638, 1851, 697]], track: [[1664, 507, 1850, 558]],
    country:[[14,154,39,190]], grandPrix:[[1463,513,1664,555]], year:[[1339,516,1405,549]],
    date:[[1256,516,1340,550]], session:[[1424,516,1464,550]]
  };
  // 分开检查复合行。改赛道时国别不动，改姓名时斜杠及另一半姓名不动。
  function span(str, size, tracking) {
    copy.font = '900 ' + size + 'px Arial';
    return [...str].reduce((w, c) => w + copy.measureText(c).width + tracking, -tracking);
  }
  const surnameX = (r ? 1809 : 1812) - span(defaults.surname, r ? 21 : 23, r ? 4.3 : 4);
  const teamEnd = (r ? 111 : 112) + span('SHIRANAMI', r ? 21 : 22, 4.3);
  const countryX = (r ? 1685 : 1650) - span(r ? '•  JPN' : '•    GBR', r ? 24 : 23, r ? 5.5 : 4.2);
  const radio = {
    title: [[1160, 49, surnameX - 40, 107]], surname: [[surnameX - 20, 49, 1834, 107]],
    team: [[95, 976, teamEnd + 21, 1028]], number: [[teamEnd + 40, 977, 455, 1028]],
    track: [[1040, 975, countryX - 3, 1029]],
    country: [r?[1610,975,1690,1021]:[1580,982,1655,1023]],
    grandPrix: [[r?1203:1168,1021,r?1598:1563,1050]],
    year: [[r?1613:1578,1021,r?1688:1653,1050]]
  };
  const outbound = r ? {
    team: [[180, 55, 647, 115]], surname: [[85, 195, 653, 250]],
    number: [[0, 254, 922, 777]], role: [[776, 951, 1050, 1022]],
    track: [[1460, 960, 1817 - span('/    J P N', 18, 3.5) - 3, 1001]],
    country: [[1745,970,1820,1001]], grandPrix: [[1488,1001,1752,1025]], year: [[1761,1001,1820,1025]]
  } : {
    team: [[1513, 50, 1890, 116]], surname: [[996, 102, 1382, 152]],
    number: [[971, 203, 1901, 667], [1003, 741, 1126, 799]], track: [[60, 996, 439, 1059]],
    country: [[76,1043,164,1070]], grandPrix: [[180,1043,627,1070]], year: [[1048,1009,1112,1042]],
    date: [[888,1009,1039,1042]], session: [[1177,1009,1244,1044]]
  };
  const failures = [];
  let checks = 0, maxOutsideDelta = 0;
  function pixels(t, blue) {
    app.draw(t, blue);
    copy.drawImage(canvas, 0, 0);
    return copy.getImageData(0, 0, width, height).data;
  }
  function compare(t, blue, key, before, after, boxes) {
    let changed = 0, outside = 0, minX = 1920, minY = 1080, maxX = 0, maxY = 0;
    for (let j = 0; j < before.length; j += 4) {
      const delta = Math.max(Math.abs(before[j] - after[j]), Math.abs(before[j + 1] - after[j + 1]),
        Math.abs(before[j + 2] - after[j + 2]));
      if (!delta) continue;
      const x = ((j >>> 2) % width) / scale, y = Math.floor((j >>> 2) / width) / scale;
      if (boxes?.some(([l, u, h, v, lo = 0, hi = 3000]) =>
        x >= l && x <= h && y >= u && y <= v && x + y >= lo && x + y <= hi)) {
        if (delta > 4) changed++;
      } else {
        maxOutsideDelta = Math.max(maxOutsideDelta, delta);
        if (delta <= 4) continue; // 忽略显卡抗锯齿的轻微舍入误差。
        outside++;
        minX = Math.min(minX, x); minY = Math.min(minY, y);
        maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
      }
    }
    checks++;
    if (outside || (boxes && !changed)) {
      failures.push({ t, blue, key, changed, outside, bounds: outside ? [minX, minY, maxX, maxY] : null });
    }
  }
  const keys = Object.keys(replacements);
  const corner = ['country','grandPrix','year',...(r?['corporateName']:['date','session'])];
  const hits = { ...main, title: r ? [[51, 301, 703, 471]] : [[1125, 209, 1863, 409]] };
  for (const [t, blue, areas, fields] of [
    [0, false, main, keys], [14.08, false, outbound, keys],
    [15, false, main, keys], [29.08, false, radio, keys],
    [2.58, false, hits, ['title', 'quote']], [17.58, false, hits, ['title', 'local']],
    [0, true, main, ['title', 'quote', 'local', 'track', ...corner]],
    [15, true, main, ['title', 'team', 'local', 'track', ...corner]]
  ]) {
    // 固定镜头仅用于冲击测试，保留字标的色偏、切片和残影。
    project.motion.camera = areas === hits ? 0 : 1;
    const before = pixels(t, blue);
    for (const key of fields) {
      project.text[key] = replacements[key];
      const changed = pixels(t, blue);
      compare(t, blue, key, before, changed, areas[key]);
      if (areas[key] && ['country','grandPrix','year','date','session'].includes(key)) {
        project.text[key] = '';
        const boxes = [...areas[key]];
        // A missing country / GP also hides its own slash or bullet.
        if (key === 'country') {
          if (areas === main) boxes.push(r?[1862,180,1892,200]:[14,189,39,203]);
          if (areas === radio) boxes.push([countryX-3,976,r?1610:1580,1023]);
          if (areas === outbound && r) boxes.push([1817-span('/    J P N',18,3.5)-4,967,1745,1001]);
        }
        if (r && key === 'grandPrix' && areas === main) boxes.push([199,561,219,595]);
        if (key === 'session') boxes.push(areas === main ? [1403,516,1424,550] : [1151,1010,1170,1041]);
        compare(t, blue, 'hide '+key, changed, pixels(t, blue), boxes);
      }
      if (key === 'corporateName' && areas === main) {
        project.text[key] = '';
        compare(t, blue, 'hide caption', before, pixels(t, blue), [[1756, 110, 1832, 133]]);
      }
      project.text[key] = defaults[key];
    }
    compare(t, blue, 'restore', before, pixels(t, blue));
  }
  return { design, width, checks, maxOutsideDelta, failed: failures.length, failures };
}

(async () => {
  const scale = process.argv.includes('--4k') ? 2 : 1;
  const browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: 'msedge' } : {}) });
  try {
    for (const design of ['r', 'm']) {
      const id = design + (scale === 2 ? '4' : '');
      const page = await browser.newPage({ offline: true, serviceWorkers: 'block' });
      const url = 'http://duo.test/';
      await page.route(url, route => route.fulfill({
        contentType: 'text/html;charset=utf-8',
        body: '<!doctype html><script type="application/json" id="pack">' + read('assets/' + id + '.json') +
          '</script><script>\n"use strict";\n' + core + '\n' + read('src/engine-' + id + '.js') + '\n</script>'
      }));
      await page.goto(url, { timeout: 60000 });
      const result = await page.evaluate(inspect, { design, id, scale });
      console.log(JSON.stringify(result));
      if (result.failed) process.exitCode = 1;
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
