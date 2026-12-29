/* Every length of beds, baths, square feet and acres on the card: one line, inside the card. node test-facts.js js/isg-mapstd-<hash>.js  (needs Playwright) */
const { chromium } = require('playwright'), fs = require('fs'), file = process.argv[2];
const rows = ['5 bd · 4 ba · 4,240 sq ft · 1.74 acres', '3 bd · 2 ba · 1,200 sq ft · 0.35 acres', '1 bd · 1 ba · 1 acres', '12 bd · 10 ba · 12,240 sq ft · 160.25 acres', '40 acres', '5 bd · 3.5 ba · 14,240 sq ft · 1,374.55 acres'];
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const w of [280, 320, 360, 412, 1707]) for (const big of [1, 1.3, 1.6]) for (const calm of [0, 1]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: calm ? 'reduce' : null }), p = await c.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setContent('<!doctype html><meta name=viewport content="width=device-width"><body style="margin:12px">');
    await p.evaluate(() => { window.ISG = { popCard: t => '<a class="isg-pc" href="/x"><span class="isg-pc__p"></span><span class="isg-pc__st">Active</span><span class="isg-pc__pr">$899,000</span><span class="isg-pc__ad">N16898 CTH B</span><span class="isg-pc__r2"><span>Butternut, WI 54514</span></span><span class="isg-pc__sp">' + t + '</span></a>' }; });
    await p.addScriptTag({ content: fs.readFileSync(file, 'utf8') });
    await p.addStyleTag({ content: `.isg-mc__facts.isg-mc__facts{font-size:calc(${13 * big}px*var(--isg-fit,1))}.isg-mc__facts .isg-mc__fact b{font-size:calc(${14 * big}px*var(--isg-fit,1))}` });
    await p.waitForFunction(() => ISG.popCard.__std);
    await p.evaluate(r => { document.body.innerHTML = r.map(t => '<div style="display:inline-block;margin:0 8px 8px 0">' + ISG.popCard(t) + '</div>').join(''); }, rows);
    await p.waitForTimeout(400);
    const out = await p.evaluate(() => [...document.querySelectorAll('.isg-mc__facts')].map(e => { const f = [...e.children].map(x => x.getBoundingClientRect()), r = e.getBoundingClientRect();
      return { t: e.innerText.replace(/\s+/g, ' '), px: parseFloat(getComputedStyle(e).fontSize), h: Math.round(e.closest('.isg-mc').offsetHeight), ok: f.every(q => Math.abs(q.top - f[0].top) < 2 && q.right <= r.right + 1) }; }));
    bad += out.filter(o => !o.ok).length + errs.length;
    if (!calm) console.log(w, 'x' + big, out.map(o => (o.ok ? '' : 'BAD ') + o.t + ' [' + o.px.toFixed(1) + ']').join(' | '), errs.join());
    if (!calm && w === 412 || w === 1707 && !calm) await p.screenshot({ path: `/tmp/facts${w}-${big}.png`, fullPage: true });
    await c.close();
  }
  console.log(bad ? bad + ' BAD' : 'all on one line'); await b.close();
})();
