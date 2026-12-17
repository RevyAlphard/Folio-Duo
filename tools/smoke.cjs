#!/usr/bin/env node
// Offline checks using the Node.js standard library. No browser or npm install.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const cwd = path.resolve(__dirname, '..');
const {terms} = require('./credits.cjs');
const read = file => fs.readFileSync(path.join(cwd, file), 'utf8');
const api = vm.runInNewContext(read('src/project.js') + '\n({ newProject, readDuo, switchLayout })');
const defs = [
  ['Ritsu', 'r'], ['Maki', 'm'], ['Blank', 'b', 'b'],
  ['Blank-Ritsu', 'b', 'r'], ['Blank-Maki', 'b', 'm']
];
for (const [name, design, layout] of defs) {
  const file = 'examples/' + name;
  const sample = api.readDuo(read(file + '.duo.json'));
  assert.equal(JSON.stringify(sample), JSON.stringify(api.newProject(design, layout)), name);
  if (name === 'Blank') continue;
  const wall = read(file + '.html');
  assert.equal(JSON.stringify(api.readDuo(wall)), JSON.stringify(sample), name);
  assert.ok(wall.includes('CC BY-NC 4.0'), name + ' credit');
  assert.ok(wall.includes('id="duo-credits"'), name + ' license dialog');
  assert.equal(wall.includes(terms), design !== 'b', name + ' example asset terms');
  if (design === 'b') assert.ok(!wall.includes('BEGIN-ASSET-TERMS') && !wall.includes('APEX GHOST'));
  if (design === 'b') assert.ok(!wall.includes('data:image/'), name + ' contains example art');
}
const blank = api.newProject('b', 'm');
blank.text.date = '16 SEP';
blank.text.session = 'Q3';
blank.text.year = '2031';
api.switchLayout(blank, 'r');
assert.equal(blank.text.year, '2031');
assert.ok(!('session' in blank.text));
blank.text.corporateName = 'North';
const copy = api.readDuo(JSON.stringify(blank));
api.switchLayout(copy, 'm');
assert.equal(copy.text.date, '16 SEP');
assert.equal(copy.text.session, 'Q3');
assert.ok(!('corporateName' in copy.text));
api.switchLayout(copy, 'r');
assert.equal(copy.text.corporateName, 'North');
execFileSync(process.execPath, ['build.cjs'], {cwd});
const studio = read('Folio-Duo.html');
for (const marker of ['&lt;示例&gt;水濑律','&lt;示例&gt;佐伯真纪','空白项目','CC BY-NC 4.0',
  'id="engine-br"', 'id="engine-bm"', 'id="pack-r4"', 'id="pack-m4"']) {
  assert.ok(studio.includes(marker), marker);
}
assert.ok(!studio.includes('<!--SCRIPTS-->'));
assert.ok(studio.includes(terms) && !studio.includes('<!--ASSET-LICENSE-->'));
console.log('OK: offline build, 5 projects, 4 players, layout round trip and credits.');
