/* what full.js does on the page, in order */
module.exports = async ({ g, st, pic, rest, tap, phone, mode }) => {
  const nth = async (s, i) => tap((await g.$$(s))[i]);
  const tab = i => nth('.isg-lc__tab', i), map = i => nth('.isg-mbar__m', i), area = '.isg-wtabs button:nth-child(2)';
  const GO = '.isg-lbgo,.isg-mgo';
  if (phone) {
    await tap(area); await rest(150); await pic('1area150'); await rest(2500); await st('page to area'); await pic('1area');
    await map(0); await rest(3500); await st('area to lake'); await pic('2lake');
    await map(1); await rest(2500); await st('lake to area'); await map(0); await rest(1500);
    await g.goBack(); await rest(1500); await st('phone back');
    await tap(GO); await rest(4000); await st('lake full');
  } else { await tap(GO); await rest(5000); await st('lake full'); await pic('2lake'); }
  await tab(0); await rest(600); await pic('3list');
  if (mode === 'none') { await tap('.isg-lc__go'); await rest(3500); await st('sold shown'); await pic('4sold'); }
  await nth('.isg-lc__pn.is-on .isg-lc__r', 1); await rest(4500); await st('picked'); await pic('5picked');
  await tab(1); await rest(600); await pic('6filter');
  await nth('.isg-lc__ck', 2); await rest(3500); await st('sold toggled'); await tab(1); await rest(800); await pic('7toggled');
  if (phone) await g.goBack(); else await g.keyboard.press('Escape');
  await rest(2500); await st('closed'); await pic('8closed');
  await tap(GO); await rest(4000); await st('again');
  if (phone) { await map(1); await rest(2000); await tap('.isg-mbar .is-close'); await rest(1500); await st('X from area'); await pic('9end'); }
};
