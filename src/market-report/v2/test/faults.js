/* Few sales, a wrong form, a form that can't be sent, one that is. No lead leaves the page: the site's own sender is swapped for a stand-in. */
module.exports = async (g, asks, state, shot) => {
  const o = {}, w = t => g.waitForTimeout(t), er = () => g.evaluate(() => (document.querySelector('.isgr__er') || {}).textContent), press = async () => { await g.locator('.isgr__f .btn').click(); await w(300); };
  const s = await g.evaluate(state); o.open = [s.kicker, s.st, s.note, s.count, 'cards ' + s.cards, 'bars ' + s.bars];
  await press(); o.blank = await er();
  await g.locator('input[name=first]').fill('Test'); await g.locator('input[name=last]').fill('Person'); await g.locator('input[name=email]').fill('test@nowhere'); await press(); o.badEmail = await er();
  await g.evaluate(() => { window.__n = 0; document.addEventListener('isg:lead', e => { e.stopImmediatePropagation(); window.__n++; window.__d = e.detail; e.detail.sent = window.__n === 1 ? Promise.reject(1) : Promise.resolve(1); }, true); });
  await g.locator('input[name=email]').fill('test@example.com'); await press(); o.refused = await er(); await press();
  o.sent = await g.evaluate(() => [document.querySelector('.isgr__form').innerText, window.__n, JSON.stringify(window.__d).slice(0, 700)]);
  return o;
};
