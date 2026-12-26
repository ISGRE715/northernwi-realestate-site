// Patch a built (minified) site module by exact text swaps, and name the result by its content.
//   node fix/patch-min.js <in file> <out dir> <patch module .js> [--name isg-water]
// The patch module exports an array of { why, find, put, times } (times defaults to 1: how often `find` must occur).
// Every swap must find its text exactly that many times, or nothing is written.
// The new file is <name>-<first 8 hex of sha256>.min.js, the same naming the site's modules use.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [inFile, outDir, patchFile] = process.argv.slice(2);
const nameAt = process.argv.indexOf('--name');
if (!inFile || !outDir || !patchFile) { console.error('usage: node patch-min.js <in> <out dir> <patch.js> [--name base]'); process.exit(2); }
const src = fs.readFileSync(inFile, 'utf8');
const patches = require(path.resolve(patchFile));
const count = (s, f) => { let n = 0, i = -1; while ((i = s.indexOf(f, i + 1)) > -1) { n++; } return n; };
let out = src, bad = 0;
patches.forEach((p, k) => {
  const want = p.times || 1, got = count(out, p.find);
  if (got !== want) { console.error('swap ' + (k + 1) + ' (' + p.why + '): found ' + got + ' times, wanted ' + want); bad++; return; }
  out = out.split(p.find).join(p.put);
  console.log('swap ' + (k + 1) + ' ok x' + got + ': ' + p.why + ' (' + (p.put.length - p.find.length >= 0 ? '+' : '') + (p.put.length - p.find.length) * got + ' chars)');
});
if (bad) { console.error('nothing written'); process.exit(1); }
try { new Function(out); } catch (e) { console.error('the patched file does not parse: ' + e.message); process.exit(1); }
const sha = crypto.createHash('sha256').update(Buffer.from(out, 'utf8')).digest('hex').slice(0, 8);
const base = nameAt > -1 ? process.argv[nameAt + 1] : path.basename(inFile).replace(/-[0-9a-f]{8}(\.min)?\.js$/, '');
const ext = /\.min\.js$/.test(inFile) ? '.min.js' : '.js';
const outFile = path.join(outDir, base + '-' + sha + ext);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, out);
console.log('in  ' + path.basename(inFile) + ' ' + src.length + ' chars');
console.log('out ' + outFile + ' ' + out.length + ' chars');
