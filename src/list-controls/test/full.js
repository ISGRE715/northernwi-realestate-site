/* Off the site: a lake page's full screen map with its listing controls and Area Map. Feeds, places and the Mapbox map are made up here; the lake map is the real drawing.
   J=js/isg-depth-XXXX.js node src/list-controls/test/full.js WIDTH HEIGHT /wi/grindstone-lake-2391200/ active|none     pictures in /tmp/off/out */
const { chromium } = require('playwright'), fs = require('fs');
const R = process.cwd() + '/', [, , W, H, path, mode] = process.argv, w = +W, h = +H, phone = w < 992, J = process.env.J;
/* COMM=bolder-pointe J=js/isg-community-XXXX.js: a subdivision's lot map instead; its lot files are read from CDATA (a copy of community/ on branch claude/project-thread-ffulzj) */
const comm = process.env.COMM, CD = process.env.CDATA || '/tmp/off/comm/', plat = comm && JSON.parse(fs.readFileSync(CD + comm + '.json'));
const at = (process.env.AT || '45.93,-91.42').split(',').map(Number);
const water = fs.readFileSync(R + fs.readFileSync(R + 'src/water/current.txt', 'utf8').trim(), 'utf8');
const std = process.env.STD ? fs.readFileSync(process.env.STD, 'utf8') : '';
const C = 'https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@local/';
const fold = fs.readFileSync(R + 'src/lake-fold/isg-lake-fold.html', 'utf8'), pinch = fs.readFileSync(R + 'src/wmap-pinch/isg-wmap-pinch.html', 'utf8') + fs.readFileSync(R + 'src/pinch/isg-pinch.html', 'utf8');
function home(i, sold) {
  if (comm) {
    const l = plat.lots[(i * 5 + (sold ? 2 : 0)) % plat.lots.length], xs = l.r.filter((_, k) => k % 2 === 0), ys = l.r.filter((_, k) => k % 2), m = a => (Math.min(...a) + Math.max(...a)) / 2;
    return { ...home0(i, sold), latitude: plat.at[0] - m(ys) / plat.k[1], longitude: plat.at[1] + m(xs) / plat.k[0], streetAddress: l.addr || 'Lot ' + l.n + ' Test Rd', lotSize: 43560 * l.ac, mlsListingId: '77' + i + (sold ? 5 : 1) };
  }
  return home0(i, sold);
}
function home0(i, sold) {
  const a = i * 2.4 + (sold ? 1 : 0);
  return { id: (sold ? 9000 : 100) + i, latitude: at[0] + Math.sin(a) * .017, longitude: at[1] + Math.cos(a) * .03, price: 250000 + i * 90000, soldPrice: sold ? 240000 + i * 61000 : undefined,
    listingStatus: sold ? 'Sold' : i % 3 === 2 ? 'Contingent' : 'Active', streetAddress: (100 + i * 7) + 'W Test Shore Rd', city: 'Hayward', state: 'WI', bedrooms: i % 5, bathrooms: i % 4,
    propertyType: i % 4 === 3 ? 'Vacant Land' : 'Single Family Home', lotSize: 43560 * (i + .4), waterfrontFlag: i % 2 ? 'true' : 'false', soldDateStr: '2026-0' + (1 + i % 8) + '-11' };
}
function feed(t) { return t === 'sold-listing' ? Array.from({ length: 14 }, (_, i) => home(i, 1)) : mode === 'none' ? [] : Array.from({ length: 7 }, (_, i) => home(i)); }

/* stands in for the site's own script and for Mapbox; runs in the page */
function stubs() {
  window.errs = []; addEventListener('error', e => errs.push(e.message));
  window.saw = []; setInterval(() => document.querySelectorAll('.isg-pinch').forEach(e => { if (!saw.includes(e.textContent)) saw.push(e.textContent); }), 50);
  window.ISG = { water: {}, WIX: {}, PLACES: {}, TOWNS: {}, COUNTIES: {}, MAP_STYLE: 'x', MAP_TOKEN: 't', place: { cond: { location: { waterBody: ['x'] } } } };
  ISG.mapTypes = () => [['waterfront', 'Waterfront', t => /true/.test(t.waterfrontFlag)], ['homes', 'Homes', t => /Home/.test(t.propertyType)], ['land', 'Land', t => /Land/.test(t.propertyType)]];
  ISG.popCard = l => { l = [].concat(l)[0]; return '<a class="isg-pc isg-mc" href="/x/"><span class="isg-mc__photo"><span class="isg-pc__st isg-chip ' + (l.__sold ? 'is-sold' : '') + '">' + l.listingStatus + '</span></span><span class="isg-mc__body"><span class="isg-mc__price">$' + (l.soldPrice || l.price).toLocaleString() + '</span><span class="isg-mc__street">' + l.streetAddress + '</span></span><span class="isg-mc__go">View Listing</span></a>'; };
  window.maps = [];
  class M {
    constructor(o) { this.c = o.container; this.s = {}; this.n = {}; this.c.classList.add('mapboxgl-map'); this.b = document.createElement('i'); this.b.textContent = 'street map stand-in'; this.b.style.cssText = 'position:absolute;inset:0;background:#dfe6dc;font:12px Arial;padding:20px'; this.c.appendChild(this.b); this.touchZoomRotate = { disableRotation() {} }; maps.push(this); }
    getContainer() { return this.c; } getCanvas() { return this.c; } on(n, a, b) { (this.n[n] = this.n[n] || []).push(b || a); return this; } once(n, f) { setTimeout(f, 350); return this; }
    addControl() {} triggerRepaint() {} resize() {} hasImage() { return false; } addImage() {} addLayer() {} getStyle() { return { layers: [] }; } getSource(i) { return this.s[i]; }
    addSource(i) { this.s[i] = { setData: d => { if (i === 'isg-area-pts') this.b.textContent = 'places on the map: ' + d.features.map(f => f.properties.name.split('\n')[0]).join(', '); } }; }
    fitBounds() { (this.n.moveend || []).forEach(f => f({})); }
  }
  window.mapboxgl = { Map: M, NavigationControl: class {}, LngLatBounds: class { extend() { return this; } } };
}
const prompt = fs.readFileSync(R + 'src/pinch/isg-pinch.html', 'utf8');
const css = `html{overflow-x:clip}.isg-heromap{max-width:100%}*{box-sizing:border-box}body{margin:0;font-family:Montserrat,Arial,sans-serif;color:#0C0F24}.cbl__row{display:flex;gap:40px;padding:40px;max-width:1500px;margin:auto}.cbl__column{flex:1;min-width:0}
#isg-sec-hero .cbl__row .isg-heromap{position:relative;height:620px!important;min-height:620px!important;max-height:none!important}.isg-wmap,.isg-wmap__svg{width:100%;height:100%}
@media(max-width:991px){.cbl__row{display:block;padding:12px}#isg-sec-hero .cbl__row .isg-heromap{height:560px!important;min-height:0!important}}
button{background:#c33;border:3px solid #c33;padding:20px}`;   /* the site's own button look, loud on purpose: any of it showing on a control is a miss */
const html = `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><style>${css}</style>${fold}${pinch}${process.env.GO ? fs.readFileSync(process.env.GO, "utf8") : ""}
<header style="height:80px;background:#fff"></header><div id="isg-sec-hero" class="isg-sec isg-sec-hero afe-block"><div class="cbl__row"><div class="cbl__column"><div class="cbl__column-box"><div class="cbl__widget cbl__widget--heading"><p class="isg-kicker"></p><h1 class="cb-title">${process.env.NAME || 'Grindstone Lake'}</h1></div><div class="cbl__widget cbl__widget--text"><div class="cbl__text"></div></div></div></div><div class="cbl__column"><div class="cbl__column-box"></div></div></div></div><div style="height:900px"></div>
<script>(${stubs})()</script><script>${std}</script>${process.env.BAR ? `<script src="${C}${process.env.BAR}"></script>` : ""}<script src="${C}water.js"></script><script src="${C}${J}"></script>`;

const lots = `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><style>${css}.isg-maplist-map{position:absolute;inset:0;background:#dfe6dc}</style>${prompt}<header class="sp-header" style="height:80px"></header>
<div id="isg-sec-hero" class="isg-sec isg-sec-hero"><div class="cbl__row" style="position:relative"><div class="cbl__column"><h1 class="cb-title">${plat && plat.name}</h1><p>Words</p></div><div class="cbl__column"><div class="isg-heromap"><div class="isg-maplist-map"></div></div></div></div></div><div style="height:900px"></div>
<script>(${stubs})();ISG.PLACES[location.pathname]={ring:[{lat:1,lng:1}]}</script><script>${std}</script><script src="${C}${process.env.BAR}"></script><script>window.ISG_COMMUNITY_BASE='${C}community/'</script><script src="${C}${J}"></script>`;
function answer(r) {
  const q = r.request(), u = q.url(), json = o => r.fulfill({ json: o });
  if (u.startsWith('https://northernwi.realestate/wi/') && q.resourceType() === 'document') return r.fulfill({ contentType: 'text/html', body: comm ? lots : html });
  if (u.includes('lofty_idx_api')) return setTimeout(() => json({ data: { listings: feed(/listingType=([a-z-]+)/.exec(u)[1]) } }), 300);
  if (u.includes('/directions/')) {
    const m = u.match(/driving\/([-\d.]+),([-\d.]+);([-\d.]+),([-\d.]+)/).slice(1).map(Number), d = Math.hypot((m[0] - m[2]) * 77e3, (m[1] - m[3]) * 111e3) * 1.25;
    return json({ routes: [{ duration: d / 22, distance: d, geometry: { type: 'LineString', coordinates: [[m[0], m[1]], [m[2], m[3]]] } }] });
  }
  if (u.includes('/category/')) return json({ features: [1, 2, 3, 4].map(i => ({ geometry: { coordinates: [at[1] + i * .03, at[0] + .05] }, properties: { name: 'Hayward Place ' + i, address: i + '00 Main St', place_formatted: 'Hayward, Wisconsin 54843', poi_category: ['x'] } })) });
  if (u.includes('arcgis')) return json({ features: [{ attributes: { DISTRICT: 'Hayward Community', SDID: '1', SCHOOL: 'Hayward High', SCHOOLTYPE: 'High', GRADE_RANGE: '09-12', CITY: 'Hayward', LAT: 46, LON: -91.4 } }] });
  if (u.endsWith('/water.js')) return r.fulfill({ contentType: 'text/javascript', body: water });
  const q2 = comm && u.match(/community\/([a-z-]+\.\w+)/); if (q2 && fs.existsSync(CD + q2[1])) return r.fulfill({ path: CD + q2[1], headers: { 'access-control-allow-origin': '*' } });
  const m = u.match(/northernwi-realestate-site@[^/]+\/([^?]+)/);
  if (m && fs.existsSync(R + m[1]) && fs.statSync(R + m[1]).isFile()) return r.fulfill({ path: R + m[1], headers: { 'access-control-allow-origin': '*' } });
  return r.abort();
}
/* the state in one line */
function look() {
  const q = s => document.querySelector(s), t = e => e ? e.textContent.trim() : '-', v = e => !!e && e.getBoundingClientRect().width > 0 && +getComputedStyle(e).opacity > .5;
  return JSON.stringify({ full: !!q('.isg-lbfs,.isg-areafull,.cmf.is-phone'), big: !!q('.isg-wmap.is-big,.cmf .isg-cmhost'), area: v(q('.isg-areafs')), lists: v(q('.isg-lc')), on: t(q('.isg-mbar__m.is-on')), page: t(q('.isg-wtabs .is-on')),
    prices: [].map.call(document.querySelectorAll('.isg-whp,.isg-cm__pin'), e => e.textContent || 'dot').join(' '), card: t(q('.isg-whc .isg-mc__price,.isg-cm__pop.is-on .isg-mc__price')), steps: history.length, cls: document.documentElement.className, maps: maps.length, errs: errs.join(';') });
}
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone }), g = await c.newPage();
  g.on('pageerror', e => console.log('ERR', String(e.stack).slice(0, 400)));
  await g.route('**/*', answer); await g.goto('https://northernwi.realestate' + path, { waitUntil: 'domcontentloaded' });
  const tag = (process.env.TAG || mode) + w, rest = t => g.waitForTimeout(t), pic = n => g.screenshot({ path: '/tmp/off/out/' + tag + '-' + n + '.png' }), st = async n => console.log(n, await g.evaluate(look));
  const tap = async s => {
    const e = typeof s === 'string' ? await g.$(s) : s; if (!e) return console.log('MISSING', s);
    await (phone ? e.tap({ timeout: 3000 }) : e.click({ timeout: 3000 })).catch(x => console.log('NOT PRESSED', typeof s === 'string' ? s : '', String(x).slice(0, 300)));
  };
  await rest(6500); await st('page'); await pic('0page');
  await require(process.env.STEPS || './steps.js')({ g, st, pic, rest, tap, phone, mode }); await b.close();
})();
