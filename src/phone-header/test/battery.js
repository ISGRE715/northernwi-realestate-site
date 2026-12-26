#!/usr/bin/env node
// Runs the stored block and the new one on stored pages at several phone sizes, in Chromium and in Safari's engine,
// and writes one line per size saying whether the header ended up the same.
//   node exp/battery.js [--pages lake,hayward] [--chrome 320x568,375x664,...] [--safari 375x664,...] [--par 2] [--tag name] [--new fix/aph.new.js]
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const LAB = path.join(__dirname, '..');
const OUT = path.join(LAB, 'out');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const PAGES = opt('pages', 'lake,hayward').split(',').filter(Boolean);
const CH = opt('chrome', '320x568,360x740,375x664,390x664,412x720,430x740,529x977,600x900,767x1000,768x1000').split(',').filter(Boolean);
const SA = opt('safari', '320x568,375x664,412x720,529x977,767x1000').split(',').filter(Boolean);
const PAR = +opt('par', 2);
const TAG = opt('tag', 'bat');
const NEW = path.resolve(LAB, opt('new', 'fix/aph.new.js'));
const ONLY = opt('only', ''), OLDTAG = opt('oldtag', TAG); // --only new --oldtag b1: run the new block alone and compare with the stored block's runs of an earlier battery
const SECS = { chrome: { old: 15, new: 15 }, safari: { old: +opt('oldsecs', 60), new: +opt('newsecs', 25) } };

function run(job) {
  return new Promise((res) => {
    const [w, h] = job.size.split('x');
    const label = [TAG, job.page, job.engine, job.v, job.size].join('-');
    job.label = label;
    const a = ['wk.js', '--page', job.page, '--engine', job.engine, '--w', w, '--h', h, '--secs', String(SECS[job.engine][job.v]), '--overrides', 'fix/swap.json', '--after', 'exp/state.js', '--label', label];
    const log = fs.openSync(path.join(OUT, label + '.run.log'), 'w');
    const t0 = Date.now();
    const k = cp.spawn(process.execPath, a, { cwd: LAB, env: Object.assign({}, process.env, { APH: job.v === 'old' ? 'orig' : NEW }), stdio: ['ignore', log, log] });
    const lim = setTimeout(() => { try { k.kill('SIGKILL'); } catch (e) {} }, (SECS[job.engine][job.v] + 150) * 1000);
    k.on('exit', (code) => { clearTimeout(lim); fs.closeSync(log); job.code = code; job.took = Math.round((Date.now() - t0) / 1000); console.log(new Date().toISOString().slice(11, 19), label, 'exit', code, job.took + 's'); res(); });
  });
}
async function pool(jobs, n) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < jobs.length) await run(jobs[i++]); })); }

const num = (v) => (typeof v === 'string' && /^-?[0-9.]+px$/.test(v) ? parseFloat(v) : v);
function diff(a, b) {
  const out = [];
  (function walk(x, y, p) {
    if (x && y && typeof x === 'object' && typeof y === 'object') { for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) walk(x[k], y[k], p + '.' + k); return; }
    const m = num(x), n = num(y);
    if (typeof m === 'number' && typeof n === 'number') { if (Math.abs(m - n) > 0.02) out.push(p + ': ' + x + ' -> ' + y); return; }
    if (JSON.stringify(x) !== JSON.stringify(y)) out.push(p + ': ' + JSON.stringify(x) + ' -> ' + JSON.stringify(y));
  })(a, b, 'state');
  return out;
}
const read = (label) => { try { return JSON.parse(fs.readFileSync(path.join(OUT, label + '.json'), 'utf8')); } catch (e) { return null; } };

(async () => {
  const chrome = [], safari = [];
  for (const page of PAGES) for (const size of CH) for (const v of ['old', 'new']) if (!ONLY || v === ONLY) chrome.push({ page, engine: 'chrome', size, v });
  for (const page of PAGES) for (const size of SA) for (const v of ['new', 'old']) if (!ONLY || v === ONLY) safari.push({ page, engine: 'safari', size, v });
  await Promise.all([pool(chrome, PAR), pool(safari, 1)]);
  const lines = [];
  for (const [eng, sizes] of [['chrome', CH], ['safari', SA]]) for (const page of PAGES) for (const size of sizes) {
    const A = read([OLDTAG, page, eng, 'old', size].join('-')), B = read([TAG, page, eng, 'new', size].join('-'));
    if (!A || !B || !A.after || !B.after || A.after.error || B.after.error) { lines.push([page, eng, size, 'RUN FAILED', A ? (A.afterError || (A.after && A.after.error) || A.readError || 'old ok') : 'no old', B ? (B.afterError || (B.after && B.after.error) || B.readError || 'new ok') : 'no new'].join(' | ')); continue; }
    // the lettering inside the block after the title (a lake map's price bubbles) and the page's full height are not the header's: counted apart
    const all = diff(A.after.first, B.after.first), other = all.filter((x) => /^state[.](nx[.](text|tw|th)|docH)\b/.test(x)), d = all.filter((x) => other.indexOf(x) < 0);
    const one = (r) => 'load ' + r.load + ' stalled ' + r.blocked + ' longest ' + r.longest + ' rewrites ' + r.swN + ' pass ' + r.after.passMs + 'ms kept ' + r.after.same + ' n ' + JSON.stringify(r.after.n0 || '') + ' win ' + JSON.stringify(r.after.win);
    const st = B.after.first, kind = st.none ? 'no header' : ('k ' + (st.kt ? st.kt.fs : '-') + ' t ' + (st.h1 ? st.h1.fs + '/' + st.h1.fw : '-') + ' lines ' + (st.h1 ? Math.round(st.h1.h / parseFloat(st.h1.lh)) : '-') + (st.pho ? ' photo ' + st.pho.h : '') + (st.stats ? ' stats ' + st.stats.cls.replace(/isg-/g, '') : '') + (st.hm ? ' map ' + st.hm.h : ''));
    lines.push([page, eng, size, (d.length ? d.length + ' DIFFERENCES' : 'identical') + (other.length ? ' (+' + other.length + ' in other parts)' : ''), kind, 'OLD ' + one(A), 'NEW ' + one(B)].join(' | '));
    for (const x of d.slice(0, 25)) lines.push('      ' + x);
  }
  fs.writeFileSync(path.join(OUT, TAG + '-summary.txt'), lines.join('\n') + '\n');
  console.log(lines.join('\n'));
})();
