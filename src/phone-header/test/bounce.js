#!/usr/bin/env node
// A pass asked for while the page is not exactly at the top (scrolled down, or pulled past the top as an iPhone's bounce does)
// must wait, and be made by the first scroll or call that finds the page exactly at the top.
//   APH=/home/claude/work/lab/fix/aph.new.js node exp/bounce.js hayward 375 664
const { open } = require('./lib');
const [pageName = 'hayward', w = '375', h = '664'] = process.argv.slice(2);
(async () => {
  const S = await open({ page: pageName, w: +w, h: +h, label: 'bounce-' + pageName });
  await S.at(14000);
  await S.harness();
  const n = () => S.ev('JSON.stringify([window.ISG_APH.n, window.ISG_APH.st.due || 0, window.scrollY])');
  const frame = () => S.ev('new Promise(function(r){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ r(1); }); }); })');
  const fake = (v) => S.page.evaluate((v) => {
    const keep = window.__keep = window.__keep || { scrollY: Object.getOwnPropertyDescriptor(window, 'scrollY'), pageYOffset: Object.getOwnPropertyDescriptor(window, 'pageYOffset') };
    if (v === null) { Object.defineProperty(window, 'scrollY', keep.scrollY); Object.defineProperty(window, 'pageYOffset', keep.pageYOffset); return window.scrollY; }
    Object.defineProperty(window, 'scrollY', { get: () => v, configurable: true }); Object.defineProperty(window, 'pageYOffset', { get: () => v, configurable: true }); return window.scrollY;
  }, v);
  const snap0 = await S.snap();
  const same = async () => { const a = await S.page.evaluate((s0) => window.__T.diff(s0, window.__T.snap()), snap0).catch((e) => [String(e).slice(0, 200)]); return a.length ? a.length + ' DIFFER: ' + a.slice(0, 6).join(' ; ') : 'same'; };
  const out = [];
  const step = async (name, expect) => { out.push([name, await n(), expect]); };
  await step('settled', 'run r, held 0, due 0');

  // 1. pulled past the top: a forced call waits, a scroll event there does nothing, the page back at the top makes it
  out.push(['fake scroll', await fake(-40)]);
  await S.ev('window.ISG_APH.lay(true); 1');
  await step('pulled 40 past the top, forced call', 'held +1, due 2, run same');
  await S.ev('window.dispatchEvent(new Event("scroll")); 1'); await frame();
  await step('scroll event while still pulled', 'run same, due 2');
  out.push(['real scroll', await fake(null)]);
  await S.ev('window.dispatchEvent(new Event("scroll")); 1'); await frame();
  await step('scroll event exactly at the top', 'run +1, due 0');
  out.push(['first screen', await same()]);

  // 2. scrolled down, plain call waits; back at the top it is checked and skipped
  await S.scroll(600); await frame();
  await S.ev('window.ISG_APH.lay(); 1');
  await step('scrolled 600, plain call', 'held +1, due 1');
  await S.scroll(0); await frame(); await frame();
  await step('back at the top', 'skip +1, due 0, run same');
  out.push(['first screen', await same()]);

  // 3. no scroll event at all: a forced call that waited is made by the next plain call at the top
  out.push(['fake scroll', await fake(-25)]);
  await S.ev('window.ISG_APH.lay(true); 1');
  await step('pulled 25 past the top, forced call', 'held +1, due 2');
  out.push(['real scroll', await fake(null)]);
  await S.ev('window.ISG_APH.lay(); 1');
  await step('plain call exactly at the top, no scroll event', 'run +1, due 0');
  out.push(['first screen', await same()]);

  // 4. five forced calls at the top give the same first screen
  await S.ev('for (var i = 0; i < 5; i++) window.ISG_APH.lay(true); 1');
  await step('five forced calls at the top', 'run +5');
  out.push(['first screen', await same()]);
  for (const o of out) console.log(o.map((x) => typeof x === 'string' ? x : JSON.stringify(x)).join('  |  '));
  await S.close();
  process.exit(0);
})();
