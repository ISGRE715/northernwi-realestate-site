/* STEPS for full.js: the page's prompt says "Tap for full screen", and a finger on a price or a lake of the small map opens the large one, nothing else */
module.exports = async ({ g, st, pic, rest, phone }) => {
  const say = () => g.evaluate(() => [...document.querySelectorAll('.isg-pinch')].map(e => e.textContent + (e.classList.contains('is-on') ? ' on' : '')).join('|')), big = () => g.evaluate(() => [document.querySelectorAll('.isg-lbfs,.cmf.is-on').length, document.querySelectorAll('.isg-whp-pop,.isg-pc,.isg-wgo.is-on').length, document.querySelectorAll('.isg-pinch').length, location.pathname, errs.join(';')]);
  await g.evaluate(() => (document.querySelector('.isg-wmap > svg') || document.querySelector('.isg-cm svg')).scrollIntoView({ block: 'center' })); await rest(1200); await pic('w0');
  console.log('seen so far', JSON.stringify(await g.evaluate(() => window.saw)), 'now', await say());
  const spots = await g.evaluate(() => { const q = s => [...document.querySelectorAll(s)].map(e => { const r = e.getBoundingClientRect(); return [s, r.x + r.width / 2, r.y + r.height / 2]; }).filter(p => p[1] > 5 && p[2] > 5 && p[1] < innerWidth && p[2] < innerHeight).slice(0, 2); return [].concat(q('.isg-wmap a.isg-whp'), q('.isg-wmap a > path'), q('.isg-wmap__mb'), q('a.isg-cm__pin'), q('.isg-cm__hit')); });
  for (const p of spots) {
    await g.touchscreen.tap(p[1], p[2]); await rest(1800); console.log(p[0], JSON.stringify(await big())); if (p === spots[0]) await pic('w1');
    await g.goBack().catch(() => {}); await rest(1500); console.log('  back', JSON.stringify(await big()));
  }
};
