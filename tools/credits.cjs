'use strict';
// Keep the studio, exported wallpapers and illustrated manual in sync with ASSET-LICENSE.md.
// The asset terms use only level 1/2 headings and plain paragraphs. Escape every block.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8').replace(/\r/g, '');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const terms = read('ASSET-LICENSE.md').trim().split(/\n\s*\n/).map(block => {
  const prefix = block.match(/^#{1,2} /)?.[0] || '';
  const tag = prefix === '# ' ? 'h3' : prefix === '## ' ? 'h4' : 'p';
  return '<' + tag + '>' + escape(block.slice(prefix.length)) + '</' + tag + '>';
}).join('\n');
const dialog = read('src/credits.html').replace('<!--ASSET-LICENSE-->', () => terms);
function withCredits(html) {
  if (!html.includes('<!--CREDITS-->') || !html.includes('/*CREDITS*/')) throw Error('Missing credits placeholder');
  return html.replace('<!--CREDITS-->', () => dialog).replace('/*CREDITS*/', () => read('src/credits.css'));
}
module.exports = {terms, withCredits};
