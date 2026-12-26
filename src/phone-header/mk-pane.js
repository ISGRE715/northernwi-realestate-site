// Build the whole new text of the "ISG header code" JS pane of header 1877: the stored pane with only the phone header block swapped.
//   node fix/mk-pane.js <stored pane> <stored block> <new block> <out dir>
// Refuses unless the stored block sits in the pane exactly once and everything outside it stays byte for byte the same.
const fs = require('fs'), path = require('path');
const [paneF, oldF, newF, outDir] = process.argv.slice(2);
const dj = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = (((h << 5) + h) ^ s.charCodeAt(i)) >>> 0; return h.toString(16).padStart(8, '0'); };
const pane = fs.readFileSync(paneF, 'utf8');
const oldB = fs.readFileSync(oldF, 'utf8').replace(/\s+$/, ''), newB = fs.readFileSync(newF, 'utf8').replace(/\s+$/, '');
const die = (m) => { console.error('REFUSED: ' + m); process.exit(1); };
const i = pane.indexOf(oldB);
if (i < 0) die('the stored block is not in the pane');
if (pane.indexOf(oldB, i + 1) >= 0) die('the stored block is in the pane more than once');
if (!/^\(function\(\)\{\n  \/\* ISG area guides, phone header \(Alex 2026-12-13\)\./.test(oldB) || !/\}\)\(\);$/.test(oldB)) die('the stored block does not start and end as expected');
if (!/^\(function\(\)\{\n  \/\* ISG area guides, phone header \(Alex 2026-12-13\)\./.test(newB) || !/\}\)\(\);$/.test(newB)) die('the new block does not start and end as expected');
const before = pane.slice(0, i), after = pane.slice(i + oldB.length);
const out = before + newB + after;
for (const [name, t] of [['new block', newB], ['new pane', out]]) {
  if (/\\/.test(t) !== /\\/.test(name === 'new block' ? '' : pane)) die(name + ': backslash count changed');
  if (/\{#|\{\{|\{%/.test(t)) die(name + ': holds a template mark');
  if (/\r/.test(t)) die(name + ': holds a carriage return');
  if (/[^\x09\x0a\x20-\x7e]/.test(t) && !/[^\x09\x0a\x20-\x7e]/.test(name === 'new block' ? '' : pane)) die(name + ': holds a character outside plain ASCII');
  if (/<\/script/i.test(t)) die(name + ': holds a closing script tag');
  try { new Function(t); } catch (e) { die(name + ' does not parse: ' + e.message); }
}
if (out.slice(0, i) !== before || out.slice(i + newB.length) !== after) die('text outside the block changed');
if ((out.match(/ISG area guides, phone header \(Alex 2026-12-13\)/g) || []).length !== 1) die('the block marker is not there exactly once');
fs.mkdirSync(outDir, { recursive: true });
const files = { 'header-1877-js-pane-stored.js': pane, 'header-1877-js-pane-new.js': out, 'phone-header-block-stored.js': oldB, 'phone-header-block-new.js': newB };
for (const [n, t] of Object.entries(files)) { fs.writeFileSync(path.join(outDir, n), t); console.log(n.padEnd(34), String(t.length).padStart(6), 'chars', dj(t), '| lines', t.split('\n').length, '| backslashes', (t.match(/\\/g) || []).length, '| non-ASCII', (t.match(/[^\x09\x0a\x20-\x7e]/g) || []).length); }
console.log('block starts at char', i, 'of the pane; before it', before.length, 'chars (' + dj(before) + '), after it', after.length, 'chars (' + dj(after) + ')');
console.log('what comes right before:', JSON.stringify(before.slice(-70)));
console.log('what comes right after: ', JSON.stringify(after.slice(0, 90)));
