// The parcel count in a lake page's text comes from src/water/parcels.json, the same count the lake maps show. Run from the repo root.
//   node src/water/counts.js check [js/isg-water-{hash}.min.js]   stops with a list when the page text, the maps and parcels.json disagree
//   node src/water/counts.js write js/isg-water-{hash}.min.js     writes a new water file with the counts from parcels.json
// Row 9 is the count (it also ranks search results). Row 11 is 1 when the count can't be trusted (tagged frontage outside 0.7 to 1.6 of the shoreline, as on the maps): the page then says nothing.
const fs = require('fs'), vm = require('vm'), crypto = require('crypto');
const T = JSON.parse(fs.readFileSync('src/water/parcels.json')).lakes, OLD = 'if(u[9]>0){', NEW = 'if(u[9]>0&&!u[11]){';
const newest = () => fs.readFileSync('src/water/current.txt', 'utf8').trim();
const PAGES = Object.assign({}, ...fs.readdirSync('.').filter(f => /^isg-waters-.*\.json$/.test(f)).map(f => JSON.parse(fs.readFileSync(f))));
const mode = process.argv[2], file = process.argv[3] || newest(), s = fs.readFileSync(file, 'utf8');
/* the end of the bracket that opens at i, strings skipped; at(k, j) hears each comma of the first level */
function end(i, at) { let d = 0, q = 0, k = 0; for (let j = i; ; j++) { const c = s[j]; if (q) { if (c === '\\') j++; else if (c === '"') q = 0; } else if (c === '"') q = 1; else if (c === '[' || c === '{') d++; else if (c === ']' || c === '}') { if (!--d) return j; } else if (c === ',' && d === 1 && at) at(++k, j); } }
function want(row) {
  const t = row[2].map(w => T[w] || [0, 0]), n = t.reduce((a, x) => a + x[0], 0), feet = t.reduce((a, x) => a + x[1], 0), p = PAGES[row[0]], share = p && p.shore_mi ? feet / 5280 / p.shore_mi : 0;
  return [n, share < .7 || share > 1.6 ? 1 : 0];
}
const mark = 'ISG.water.index([', from = s.indexOf(mark) + mark.length - 1, to = end(from), bad = []; let out = s.slice(0, from + 1), n = 0;
for (let i = from + 1; i < to;) {
  if (s[i] !== '[') { out += s[i++]; continue; }
  const cut = []; const e = end(i, (k, j) => { cut[k] = j; }), row = vm.runInNewContext('(' + s.slice(i, e + 1) + ')'), w = want(row); n++;
  if (row[9] !== w[0] || (row[11] || 0) !== w[1]) bad.push(`${row[0]}  page ${row[9]}${row[11] ? ' (unsure)' : ''}, parcels.json ${w[0]}${w[1] ? ' (unsure)' : ''}`);
  if (row[2].length === 1) { /* the map of this lake must say the same */
    const f = `depth/${row[2][0]}.json`, m = fs.existsSync(f) && /"Lots","About ([\d,]+)/.exec(JSON.stringify(JSON.parse(fs.readFileSync(f)).info || ''));
    if (m && +m[1].replace(/,/g, '') !== w[0]) bad.push(`${row[0]}  its map says ${m[1]}, parcels.json ${w[0]}`);
    if (m && w[1]) bad.push(`${row[0]}  its map shows a count that parcels.json calls unsure`);
  }
  out += s.slice(i, cut[9] + 1) + w[0] + s.slice(cut[10], cut[11] || e) + (w[1] ? ',1' : '') + ']'; i = e + 1;
}
if (n < 200) throw 'lake index not found in ' + file;
if (mode === 'write') {
  out += s.slice(to); if (!out.includes(NEW)) { if (out.split(OLD).length !== 2) throw 'the sentence was not found'; out = out.replace(OLD, NEW); }
  const f = `js/isg-water-${crypto.createHash('md5').update(out).digest('hex').slice(0, 8)}.min.js`; fs.writeFileSync(f, out); fs.writeFileSync('src/water/current.txt', f + '\n'); console.log(f, n, 'lakes,', bad.length, 'differences fixed or listed:'); console.log(bad.filter(b => b.includes('its map')).join('\n'));
} else { if (!s.includes(NEW)) bad.push('the sentence ignores the unsure mark'); if (bad.length) { console.error(bad.join('\n')); console.error(bad.length + ' wrong in ' + file); process.exit(1); } console.log('counts agree:', n, 'lakes,', file); }
