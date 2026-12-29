/* STEPS for full.js: a category with nothing in range is not on the Area Map. The stand-in answers have no marina, hospital or hardware store */
module.exports = async ({ g, pic, rest, tap, phone }) => {
  const bar = phone ? '.isg-areabar' : '.isg-amap__bar';
  const say = async n => console.log(n, JSON.stringify(await g.evaluate(b => {
    const see = e => e.getBoundingClientRect().width > 0, side = document.querySelector('.isg-areapages'), mid = innerWidth / 2;
    return { names: [...document.querySelectorAll(b + ' button')].filter(see).map(e => e.textContent + (e.classList.contains('is-on') ? '*' : '')).join(' '), dots: [...document.querySelectorAll('.isg-areadots i')].filter(see).map(e => e.classList.contains('is-on') ? '*' : '.').join(''),
      page: ([...document.querySelectorAll('.isg-areapage')].find(e => { const r = e.getBoundingClientRect(); return r.left < mid && r.right > mid; }) || document.querySelector('.isg-amap__side') || {}).innerText?.slice(0, 60).replace(/\n/g, '|'), errs: errs.join(';') };
  }, bar)));
  const area = await g.evaluateHandle(() => [...document.querySelectorAll('button,a')].find(e => /^area map$/i.test(e.textContent.trim()) && e.getBoundingClientRect().width));
  await tap(area.asElement()); await rest(3000); await say('open'); await pic('e0');
  for (let i = 0; i < 7; i++) {
    if (phone) await tap('.isg-areaarrow:last-child');
    else await tap(await g.evaluateHandle(b => { const L = [...document.querySelectorAll(b + ' button')].filter(e => e.offsetWidth); return L[(L.findIndex(e => e.classList.contains('is-on')) + 1) % L.length]; }, bar).then(h => h.asElement()));
    await rest(1500); await say('next ' + i); if (i === 4) await pic('e1');
  }
  if (phone) { await g.evaluate(() => { const s = document.querySelector('.isg-areapages'); s.scrollLeft = s.scrollWidth; }); await rest(1200); await say('swiped to the end'); }
};
