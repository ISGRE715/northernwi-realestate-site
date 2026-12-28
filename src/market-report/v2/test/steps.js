/* What a visitor does, with real clicks: page 2, sort, a price, a type, the place taken off, the map on and off, a reload. */
module.exports = async (g, asks, state, shot) => {
  const out = {}, w = t => g.waitForTimeout(t), see = async k => { const s = await g.evaluate(state); out[k] = [s.kicker, s.href, s.st, s.note.slice(0, 40), s.count, 'cards ' + s.cards, 'bars ' + s.bars, 'wait ' + s.wait, 'over ' + s.over, s.title, s.url.slice(0, 24) + ' ' + (s.url.match(/currPage=\d+|hideMap=\d|listingSort=\w+|"price":"[^"]*"|"propertyType":\[[^\]]*\]/g) || []).join(' ')].join(' | '); };
  const drop = n => g.locator('.lofty-multi-filter .lofty-dropdown').filter({ has: g.locator('.lofty-show-name', { hasText: n }) }).first();
  const tryit = async (k, f) => { try { await f(); await w(1600); await see(k); } catch (e) { out[k] = 'FAIL ' + e.message.split('\n')[0]; } };
  g.setDefaultTimeout(4000);
  await see('open');
  await g.locator('.isgr__f input[name=first]').fill('Kept');
  await tryit('page2', () => g.locator('#lofty_pagination_container li.page-num a', { hasText: /^2$/ }).click());
  await tryit('sort', async () => { await g.locator('.lofty-sort-filter .trigger').click(); await g.locator('.lofty-sort-list li').nth(1).click(); });
  out.firstCards = await g.evaluate(() => [...document.querySelectorAll('.lofty-house-item')].slice(0, 3).map(e => e.innerText.match(/\$[\d,]+/) + ''));
  await tryit('from400k', async () => { const p = drop('Price'); await p.locator('.trigger').click(); await p.locator('input').first().fill('400000'); await p.locator('input').first().press('Enter'); await g.mouse.click(5, 5); });
  await tryit('land', async () => { const p = g.locator('.lofty-multi-filter .lofty-dropdown').nth(3); await p.locator('.trigger').click(); await w(900); await p.locator('li.lofty-result-item', { hasText: 'Vacant Land' }).click(); await g.mouse.click(5, 5); });
  await tryit('clearPrice', async () => { const p = g.locator('.lofty-multi-filter .lofty-dropdown').first(); await p.locator('.trigger').click(); await p.locator('input').first().fill(''); await p.locator('input').first().press('Enter'); await g.mouse.click(5, 5); });
  await tryit('cityOff', () => g.locator('.lofty-suggestion-tag i').first().click());
  await tryit('zipOff', () => g.locator('.lofty-suggestion-tag i').first().click());
  await tryit('mapOn', () => g.locator('.lofty-listing-top > span.lofty-map-filter').click());
  out.typed = await g.evaluate(() => document.querySelector('.isgr__f input[name=first]').value);
  if (shot) await g.screenshot({ path: shot.replace('.png', '-map.png') });
  await tryit('mapOff', () => g.locator('.lofty-listing-top > span.lofty-map-filter').click());
  await tryit('washburn', async () => { await g.evaluate(() => { const q = new URLSearchParams(location.search), c = JSON.parse(q.get('condition') || '{}'); c.location = { city: ['Washburn, WI'] }; delete c.propertyType; delete c.price; q.set('condition', JSON.stringify(c)); location.href = '/report/?' + q; }); await w(3500); });
    await g.reload({ waitUntil: 'load' }); await w(3000); await see('reload');
  await tryit('mapOnReload', async () => { await g.locator('.lofty-listing-top > span.lofty-map-filter').click(); await w(1500); await g.reload({ waitUntil: 'load' }); await w(3000); });
  await g.goBack(); await w(2500); await see('back');
  return out;
};
