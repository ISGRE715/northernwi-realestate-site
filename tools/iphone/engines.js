// node engines.js save|play : "save" visits each page once and keeps every file it loaded; "play" repeats from those files, without touching the site.
const { webkit, chromium, devices } = require('playwright'), fs = require('fs'), probe = require('./probe.js'), work = require('./work.js');
const run = require('./run.json'), mode = process.argv[2], wait = ms => new Promise(r => setTimeout(r, ms));
const slug = p => p.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home', H = 'https://northernwi.realestate';
const tag = process.argv[3] || '';
(async () => {
  fs.mkdirSync('out', { recursive: true }); fs.mkdirSync('har', { recursive: true });
  const out = [], file = 'out/' + mode + tag + '.json';
  const all = mode === 'save' ? [['safari', webkit, devices['iPhone 14']]] : [['safari', webkit, devices['iPhone 14']], ['chrome', chromium, devices['Pixel 7']]], B = {};
  for (const [n, e] of all) B[n] = await e.launch();
  let stop = false;
  for (const p of run.pages) for (const [n, , dev] of all) {
    if (stop) break; const har = 'har/' + slug(p) + '.zip'; if (mode === 'play' && !fs.existsSync(har)) continue;
    const ctx = await B[n].newContext({ ...dev, serviceWorkers: 'block', ...(mode === 'save' ? { recordHar: { path: har, mode: 'full' } } : {}) });
    if (mode === 'play') await ctx.routeFromHAR(har, { notFound: 'abort' });
    const pg = await ctx.newPage(), f = 'out/' + mode + tag + '-' + n + '-' + slug(p), o = { engine: n, page: p, version: B[n].version(), steps: {} };
    await ctx.addInitScript(() => { try { localStorage.setItem('isg_internal', '1'); } catch (e) {} });   // our own visit, kept out of the visitor numbers
    await ctx.addInitScript({ content: 'window.__raf=window.requestAnimationFrame;(' + probe.toString() + ')();(' + work.toString() + ')()' });
    const shot = s => pg.screenshot({ path: f + '-' + s + '.jpg', type: 'jpeg', quality: 45, timeout: 15000 }).catch(() => {});
    const watch = async (k, act, ms) => { try { const w = pg.evaluate('(' + work.watch.toString() + ')(' + ms + ')'); if (act) await act(); o.steps[k] = await w; } catch (e) { o.steps[k] = String(e).slice(0, 200); } };
    try {
      const t0 = Date.now(), nav = pg.goto(H + p, { waitUntil: 'commit', timeout: 60000 }).then(r => { o.status = r.status(); o.headers = r.headers(); }).catch(e => { o.navError = String(e).slice(0, 300); });
      for (const s of [2, 5, 12]) { await wait(Math.max(0, s * 1000 - (Date.now() - t0))); await shot(s + 's'); }
      await nav; if (await pg.evaluate(probe.human)) { stop = true; o.human = true; }
      await wait(4000); Object.assign(o, await pg.evaluate(probe.read));
      if (mode === 'save') { fs.writeFileSync(f + '.html', await pg.content()); await wait(2000); }
      await watch('still, top of page', null, 4000);
      await watch('scrolling', async () => { for (let i = 0; i < 25; i++) { await pg.evaluate(() => scrollBy(0, 260)); await wait(100); } }, 3000);
      await pg.evaluate(() => scrollTo(0, 0)); await wait(1200);
      await watch('side menu opening', async () => { await wait(200); await pg.evaluate(() => { const a = document.querySelector('a.isg-ham'); a && a.click(); }); }, 1800); await shot('menu');
      await pg.keyboard.press('Escape').catch(() => {});
      if (mode === 'play') {
        const again = await ctx.newPage(); await again.goto(H + p, { waitUntil: 'commit' }).catch(() => {}); await wait(14000);
        const sel = '.isg-wi__svg, .isg-cmap__stage, .isg-wmap__svg, .isg-heromap svg, .mapboxgl-canvas';
        const box = await again.evaluate(s => { const e = [].find.call(document.querySelectorAll(s), x => x.getBoundingClientRect().width > 200); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: Math.min(innerHeight - 80, Math.max(120, r.top + r.height / 2)), what: e.getAttribute('class') }; }, sel);
        o.map = box; const w2 = async (k, act, ms) => { try { const w = again.evaluate('(' + work.watch.toString() + ')(' + ms + ')'); await act(); o.steps[k] = await w; } catch (e) { o.steps[k] = String(e).slice(0, 200); } };
        if (box) { await wait(500); await w2('map opening full screen', async () => { await wait(200); await again.touchscreen.tap(box.x, box.y); }, 2500); await again.screenshot({ path: f + '-map.jpg', type: 'jpeg', quality: 45 }).catch(() => {}); await w2('still, map open', async () => {}, 3000); }
        await again.close();
      }
    } catch (e) { o.error = String(e).slice(0, 400); }
    out.push(o); fs.writeFileSync(file, JSON.stringify(out, null, 1)); await ctx.close(); if (mode === 'save') { if (stop) fs.rmSync(har, { force: true }); await wait(run.pause); }
  }
  for (const n in B) await B[n].close();
})();
