/* STEPS=./pick.js for full.js: every home in the list is picked in turn. sideways: the card's middle against the clear part's middle; price: the price's middle against
   the card's, and the space between them; over and under: the space over the card and under the price; front: the card lies on top */
function measure(phone) {
  const R = e => e.getBoundingClientRect(), c = document.querySelector('.isg-whc,.isg-cm__pop.is-on'), p = document.querySelector('.isg-whp.is-on,.isg-cm__pin.is-on');
  if (!c) return 'NO CARD';
  const box = R(document.querySelector('.isg-wmap.is-big,.cmf__st')), lc = document.querySelector('.isg-lc'), pn = document.querySelector('.isg-lc__pn.is-on');
  const l = !phone && pn ? R(lc).right : box.left, b = phone && pn ? R(pn).top : Math.min(innerHeight, box.bottom), r = R(c), q = p && R(p), t = Math.max(0, box.top);
  const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return JSON.stringify({
    card: [r.left, r.top, r.width, r.height].map(Math.round), sideways: Math.round((r.left + r.right) / 2 - (l + box.right) / 2),
    price: q && [Math.round((q.left + q.right) / 2 - (r.left + r.right) / 2), Math.round(q.top - r.bottom)],
    over: Math.round(r.top - t), under: q && Math.round(b - q.bottom), front: c.contains(top), text: p && p.textContent, row: (document.querySelector('.isg-lc__r.is-on') || {}).textContent
  });
}
module.exports = async ({ g, pic, rest, tap, phone }) => {
  await tap('.isg-lbgo,.isg-mgo'); await rest(4500);
  await tap((await g.$$('.isg-lc__tab'))[0]); await rest(600);
  const n = Math.min((await g.$$('.isg-lc__pn.is-on .isg-lc__r')).length, +(process.env.N || 9));
  for (let i = 0; i < n; i++) {
    await g.evaluate(k => document.querySelectorAll('.isg-lc__pn.is-on .isg-lc__r')[k].click(), i);
    await rest(+(process.env.WAIT || 3200));
    console.log(i, await g.evaluate(measure, phone));
    if (i < 4) await pic('pick' + i);
  }
  /* TAP=1: then every price on the map is pressed with a finger, at the zoom of the whole map */
  if (process.env.TAP) {
    const home = () => g.evaluate(() => { const e = document.querySelector('[aria-label="Reset the view"],[aria-label="Show the whole map"]'); if (e) e.click(); });
    await home(); await rest(2600);
    const q = '.isg-whp,.isg-cm__pin', m = (await g.$$(q)).length;
    for (let i = 0; i < m; i++) {
      await home();
      await rest(2600);
      const b = await g.evaluate(([k, q]) => {
        const e = document.querySelectorAll(q)[k], r = e && e.getBoundingClientRect(), x = r && r.left + r.width / 2, y = r && r.top + r.height / 2;
        return r && e.contains(document.elementFromPoint(x, y)) ? [x, y] : null;
      }, [i, q]);
      if (!b) { console.log('tap', i, 'under something'); continue; }
      await g.touchscreen.tap(b[0], b[1]); await rest(+(process.env.WAIT || 3200));
      console.log('tap', i, await g.evaluate(measure, phone));
      if (i < 4) await pic('tap' + i);
    }
  }
};
