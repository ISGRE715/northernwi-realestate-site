/* node src/clickmap/test/test.js    Opens the built file on a bare page (no network) and checks mouse, finger, keyboard and full screen. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..', '..'), JS = fs.readdirSync(R + '/js').filter(f => /^isg-clickmap-/.test(f))[0];
const page = body => `<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><style>body{margin:0;padding:0 12px;font-family:sans-serif}</style></head><body><p style="height:120px">x</p>${body}<p style="height:900px">y</p><script src="/js/${JS}"></script></body></html>`;
let bad = 0, n = 0; const ok = (c, t) => { n++; if (!c) { bad++; console.log('FAIL', t); } };
async function open(b, w, h, touch, body, count) {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch }), p = await c.newPage(); p.errs = []; p.seen = [];
  p.on('pageerror', e => p.errs.push(e.message));
  await c.route('**/*', r => { const u = new URL(r.request().url());
    if (u.pathname === '/page/') return r.fulfill({ contentType: 'text/html', body: page(body) });
    if (/admin-ajax/.test(u.pathname)) { const q = JSON.parse(u.searchParams.get('condition')); p.seen.push(q); return count === 'down' ? r.abort() : r.fulfill({ contentType: 'application/json', body: JSON.stringify({ data: { counts: q.location.county[0].charCodeAt(0) === 82 ? 0 : 7 } }) }); }
    const f = R + u.pathname; if (/^\/(js|clickmap)\//.test(u.pathname) && fs.existsSync(f)) return r.fulfill({ contentType: /json$/.test(f) ? 'application/json' : 'text/javascript', body: fs.readFileSync(f) });
    if (r.request().resourceType() === 'document') { p.gone = u.pathname + u.search; return r.fulfill({ contentType: 'text/html', body: 'gone' }); } return r.abort(); });
  await p.goto('https://northernwi.realestate/page/'); if (count !== 'missing') { await p.waitForSelector('.isgcm.is-ready', { timeout: 8000 }); await p.waitForTimeout(250); }
  return p;
}
/* a spot on the screen that is inside the place and not under a lake with its own page */
const spot = (p, k) => p.evaluate(k => { const a = [...(document.querySelector('.isgcm-fs') || document).querySelectorAll('[data-k]')].filter(e => e.getAttribute('data-k') === k)[0], q = a.querySelector('path'), s = q.ownerSVGElement, m = q.getScreenCTM(), b = q.getBBox(), t = s.createSVGPoint();
  for (let g = 2; g < 60; g += g < 12 ? 1 : 7) for (let i = 1; i < g; i++) for (let j = 1; j < g; j++) { t.x = b.x + b.width * i / g; t.y = b.y + b.height * j / g; if (!q.isPointInFill(t)) continue; const c = t.matrixTransform(m), e = document.elementFromPoint(c.x, c.y); if (e && e.closest('[data-k]') === a) return [c.x, c.y]; } return null; }, k);
const keys = p => p.$$eval('.isgcm .isgcm__a', a => a.map(e => [e.getAttribute('data-k'), e.getAttribute('href')]));

async function mouse(b) {
  let p = await open(b, 1280, 860, false, '<div class="isg-clickmap" data-area="all"></div>');
  let ks = await keys(p); ok(ks.length === 10, 'ten counties'); ok(ks.every(k => k[1] === '/wi/' + k[0] + '/'), 'county links');
  for (const [k] of ks) { const s = await spot(p, k); await p.mouse.move(s[0], s[1]); ok(await p.evaluate(k => { const e = document.querySelectorAll('.isgcm__a.is-on'); return e.length === 1 && e[0].getAttribute('data-k') === k; }, k), 'hover lights ' + k); }
  ok(!(await p.$('.isgcm__card.is-on')), 'a mouse gets no card'); await p.mouse.move(5, 5); ok(!(await p.$('.isgcm__a.is-on')), 'leaving clears');
  const box = await p.$eval('.isgcm__st', e => { const r = e.getBoundingClientRect(); return [r.width, r.height]; }); ok(box[1] <= 860, 'never taller than the screen');
  await p.keyboard.press('Tab'); ok(await p.evaluate(() => document.activeElement.closest('.isgcm__svg') && document.querySelectorAll('.isgcm__a.is-on').length === 1), 'keyboard focus lights the county: ' + await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90) + document.querySelectorAll('.isgcm__a.is-on').length));
  const s = await spot(p, 'sawyer-county'); await p.mouse.click(s[0], s[1]); await p.waitForTimeout(150); ok(p.gone === '/wi/sawyer-county/', 'click opens the page: ' + p.gone); ok(!p.errs.length, 'no errors ' + p.errs); await p.context().close();
}
async function search(b) {
  let p = await open(b, 1280, 860, false, `<div class="isg-clickmap" data-word="waterfront" data-counts data-search='{"waterFrontY/N":["Yes"]}'></div>`); await p.waitForTimeout(700);
  ok(p.seen.length === 10, 'one count a county: ' + p.seen.length); ok(p.seen.every(q => q.location.county.length === 2 && q['waterFrontY/N'][0] === 'Yes'), 'count asks both county spellings');
  const h = await p.$$eval('.isgcm__a', a => a.map(e => [e.getAttribute('data-k'), e.getAttribute('href'), e.getAttribute('aria-label')]));
  for (const [k, u, t] of h) { if (k === 'rusk-county') { ok(!u && /None for sale/.test(t), 'no homes, no link'); continue; } const c = JSON.parse(new URL(u, 'https://x').searchParams.get('condition')); ok(p.seen.some(q => JSON.stringify(q) === JSON.stringify(c)), 'link equals its count ' + k); ok(/7 for sale/.test(t), 'number said ' + k); }
  await p.context().close();
  p = await open(b, 1280, 860, false, `<div class="isg-clickmap" data-counts data-search='{"waterFrontY/N":["Yes"]}'></div>`, 'down'); await p.waitForTimeout(500);
  ok(await p.$$eval('.isgcm__a', a => a.every(e => e.getAttribute('href') && !/for sale/.test(e.getAttribute('aria-label')))), 'counts down: links stay, no number'); await p.context().close();
  p = await open(b, 1280, 860, false, '<div class="isg-clickmap" data-area="nowhere-county"></div>', 'missing'); await p.waitForTimeout(400); ok(await p.$eval('.isg-clickmap', e => e.offsetHeight === 0), 'a map that cannot load leaves no gap'); await p.context().close();
}
async function finger(b, w, h) {
  let p = await open(b, w, h, true, '<div class="isg-clickmap" data-area="all"></div>'), T = w + ' ';
  await p.$eval('.isgcm', e => e.scrollIntoView({ block: 'center' }));
  for (const [k] of await keys(p)) { const s = await spot(p, k); if (!s) { ok(false, T + 'no free spot ' + k); continue; } await p.touchscreen.tap(s[0], s[1]); await p.waitForTimeout(30);
    const q = await p.evaluate(k => { const c = document.querySelector('.isgcm__card.is-on'), a = c && c.querySelector('a'), r = c && c.getBoundingClientRect(), m = document.querySelector('.isgcm__st').getBoundingClientRect(), on = document.querySelector('.isgcm__a.is-on'); return { u: a && a.getAttribute('href'), h: a && a.offsetHeight, on: on && on.getAttribute('data-k'), inn: r && r.left >= m.left - 1 && r.right <= m.right + 1 && r.top >= m.top - 1 && r.bottom <= m.bottom + 1 }; }, k);
    ok(q.u === '/wi/' + k + '/' && q.on === k, T + 'tap shows ' + k + ' ' + JSON.stringify(q)); ok(q.inn && q.h >= 40, T + 'card inside the map, button big enough ' + k + ' ' + q.h + q.inn); await p.touchscreen.tap(w - 5, 5); await p.waitForTimeout(20); ok(!(await p.$('.isgcm__card.is-on')), T + 'tap outside clears ' + k); }
  ok(!p.gone, T + 'no tap left the page by itself'); const s = await spot(p, 'price-county'); await p.touchscreen.tap(s[0], s[1]); await p.waitForTimeout(250); await p.tap('.isgcm__go'); await p.waitForTimeout(150); ok(p.gone === '/wi/price-county/', T + 'button opens the page ' + p.gone); ok(!p.errs.length, T + 'errors ' + p.errs); await p.context().close();
}
async function full(b, w, h) {
  const p = await open(b, w, h, true, '<div class="isg-clickmap" data-area="all" data-by="town"></div>'), T = w + ' full '; await p.$eval('.isgcm', e => e.scrollIntoView({ block: 'center' })); const y0 = await p.evaluate(() => scrollY);
  ok(await p.$eval('.isgcm__svg', s => s.__isgtapfs === 1 && /pan-x/.test(s.style.touchAction)), T + 'marked for the site prompt');
  const m = await p.$eval('.isgcm__st', e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await p.touchscreen.tap(m[0], m[1]); await p.waitForTimeout(400); ok(await p.$('.isgcm-fs'), T + 'opens');
  const c = await p.context().newCDPSession(p), touch = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q, i) => ({ x: q[0], y: q[1], id: i })) }), vb = () => p.$eval('.isgcm-fs .isgcm__svg', s => s.getAttribute('viewBox').split(' ').map(Number)), size = () => p.evaluate(() => [...document.querySelectorAll('.isgcm-fs .is-t1')].map(e => e.getBoundingClientRect().height));
  const a = await vb(), f0 = await size(), X = w / 2, Y = h / 2; await touch('touchStart', [[X - 30, Y], [X + 30, Y]]); for (let i = 1; i <= 12; i++) { await touch('touchMove', [[X - 30 - i * 9, Y], [X + 30 + i * 9, Y]]); await p.waitForTimeout(16); } const mid = await vb(); await touch('touchEnd', []); await p.waitForTimeout(300);
  const z = await vb(); ok(mid[2] < a[2] * .5, T + 'pinch zooms while fingers are down'); ok(z[2] < a[2] * .5, T + 'zoom holds'); ok(Math.abs((await size())[0] - f0[0]) < 1, T + 'names keep their size');
  await touch('touchStart', [[X, Y]]); for (let i = 1; i <= 8; i++) { await touch('touchMove', [[X + i * 10, Y]]); await p.waitForTimeout(16); } await touch('touchEnd', []); await p.waitForTimeout(900); ok((await vb())[0] < z[0] - 5, T + 'one finger moves the map'); ok(await p.evaluate(() => scrollY) === y0, T + 'page behind stays');
  const over = await p.evaluate(() => { const r = [...document.querySelectorAll('.isgcm-fs .isgcm__g:not(.is-h)')].map(g => g.getBoundingClientRect()); let n = 0; r.forEach((a, i) => r.slice(i + 1).forEach(b => { if (a.left < b.right - 4 && a.right > b.left + 4 && a.top < b.bottom - 6 && a.bottom > b.top + 6) n++; })); return n; }); ok(over === 0, T + 'names overlap: ' + over);
  await p.tap('.isgcm__bt'); await p.waitForTimeout(700); ok(Math.abs((await vb())[2] - a[2]) < 1, T + 'reset');
  for (const k of ['54847|iron-river', '54843|hayward', '54850|la-pointe', '54868|rice-lake']) { const s = await spot(p, k); if (!s) { ok(false, T + 'no spot ' + k); continue; } await p.touchscreen.tap(s[0], s[1]); await p.waitForTimeout(550); const u = await p.evaluate(() => { const a = document.querySelector('.isgcm-fs .isgcm__card.is-on a'); return a && a.getAttribute('href'); }); ok(u === '/wi/' + k.split('|')[1] + '/', T + k + ' -> ' + u); }
  await p.goBack(); await p.waitForTimeout(150); ok(!(await p.$('.isgcm-fs')) && !p.gone, T + 'Back closes only the map'); ok(!p.errs.length, T + 'errors ' + p.errs);
  await p.touchscreen.tap(m[0], m[1]); await p.waitForTimeout(300); await (await p.$$('.isgcm__bt'))[1].tap(); await p.waitForTimeout(400); ok(!(await p.$('.isgcm-fs')) && await p.evaluate(() => scrollY) === y0, T + 'Close returns to the same spot'); await p.context().close();
}
async function each(b, f) {
  const p = await open(b, 1024, 768, false, `<div class="isg-clickmap" data-area="${f}"></div>`), ks = await keys(p), d = JSON.parse(fs.readFileSync(`${R}/clickmap/${f}.json`)); ok(ks.length === d.a.length, f + ' areas'); await p.$eval('.isgcm', e => e.scrollIntoView({ block: 'center' }));
  for (const [k] of ks) { const s = await spot(p, k); ok(s, f + ' can be pointed at: ' + k); if (s) { await p.mouse.move(s[0], s[1]); const t = await p.evaluate(k => { const e = document.querySelector('.isgcm__a.is-on'); return e && e.getAttribute('data-k') === k && (document.querySelector('.isgcm__tip.is-on') || document.querySelector('.isgcm__g.is-sel:not(.is-h)')) ? 1 : 0; }, k); ok(t, f + ' says its name: ' + k); } }
  ok(!p.errs.length, f + ' errors ' + p.errs); await p.context().close();
}
(async () => { const b = await chromium.launch(), C = fs.readdirSync(R + '/clickmap').map(f => f.replace('.json', '')).filter(f => /-county$/.test(f)), t = Date.now();
  await Promise.all([mouse(b), search(b), finger(b, 412, 760), finger(b, 375, 548), finger(b, 529, 977)]); await Promise.all([full(b, 412, 760), full(b, 529, 977), full(b, 820, 1180)]); for (let i = 0; i < C.length; i += 4) await Promise.all(C.slice(i, i + 4).map(f => each(b, f)));
  console.log(n - bad + ' of ' + n + ' passed in ' + ((Date.now() - t) / 1000).toFixed(0) + ' s'); await b.close(); process.exit(bad ? 1 : 0); })();
