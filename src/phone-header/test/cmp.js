#!/usr/bin/env node
// Compares what the phone header ended up as in two runs (wk.js --after exp/state.js): prints every number that differs.
//   node exp/cmp.js out/a.json out/b.json [tolerance in px, default 0.02]
const fs = require('fs');
const [fa, fb] = process.argv.slice(2);
const tol = +(process.argv[4] || 0.02);
const A = JSON.parse(fs.readFileSync(fa, 'utf8')), B = JSON.parse(fs.readFileSync(fb, 'utf8'));
const num = (v) => (typeof v === 'string' && /^-?[0-9.]+px$/.test(v) ? parseFloat(v) : v);
const diffs = [];
function walk(a, b, p) {
  if (a && b && typeof a === 'object' && typeof b === 'object') { for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) walk(a[k], b[k], p + '.' + k); return; }
  const x = num(a), y = num(b);
  if (typeof x === 'number' && typeof y === 'number') { if (Math.abs(x - y) > tol) diffs.push(p + ': ' + a + ' -> ' + b); return; }
  if (JSON.stringify(a) !== JSON.stringify(b)) diffs.push(p + ': ' + JSON.stringify(a) + ' -> ' + JSON.stringify(b));
}
const a = A.after || {}, b = B.after || {};
walk(a.first, b.first, 'state');
console.log(A.label + '  vs  ' + B.label + '   window ' + JSON.stringify(a.win) + ' / ' + JSON.stringify(b.win));
console.log(diffs.length ? diffs.length + ' differences:\n  ' + diffs.slice(0, 60).join('\n  ') : 'identical: every size, weight, spacing, position and rule');
for (const [n, r, f] of [['A', a, A], ['B', b, B]]) {
  console.log(n + ' ' + f.label + ': rewrites of style blocks ' + f.swN + ' | passes ' + JSON.stringify(r.n0) + ' | one forced pass ' + r.passMs + ' ms, state kept ' + r.same + ' | 20 plain calls ' + r.plain20Ms + ' ms | load ' + f.load + ' DCL ' + f.dcl + ' | stalled ' + f.blocked + ' ms, longest ' + f.longest + ' | beats ' + f.beat);
}
