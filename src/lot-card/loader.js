/* Listing and sold pages on both sites: a home in one of our subdivisions gets the lot map above Key Details, beside the lake or river map when it has one, a button for each.
   PLACES (written by build.py): slug: [page, at, k, reach of its lots in metres, listing numbers, house number and street].
   Every other listing of our own gets a map of its parcel (Alex 2026-12-29): PARCELS (from parcels/): listing id: MLS number. On the water it goes into the lake or river map, else it stands alone. */
(function () {
  if (!/^[/](listing-detail|sold-listing[/]detail)[/]/.test(location.pathname)) return;
  var ROOT = document.currentScript ? document.currentScript.src.replace(/js[/][^/]*$/, '') : '', BASE = (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'community/')) || '';
  var ISG = /(^|[.])inter-state[.]realestate$/.test(location.hostname), HOME = ISG ? 'https://northernwi.realestate' : '';
  var H = document.documentElement, slug = decodeURIComponent(location.pathname.replace(/[/]+$/, '').split('/').pop()), files = {}, tries = 0, host = null;
  function get(s) { return files[s] || (files[s] = fetch(BASE + s + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })); }
  /* Land id maps put on a listing by hand (Alex 2027-01-01: "when I ask (and only when I specifically ask) landid maps get embedded for other listings"): data/landid-maps.json on main, {listing id: [share code, MLS number, a word of its road]}.
     Read at every visit, so a map goes on or comes off with no new build. No sold page shows a Land id map, ours included (Alex 2027-01-01: "lets suppress them on sales altogether. I dont want someone relying on a landid map as if it were a survey post-closing") */
  var SOLD = !/^[/]listing-detail[/]/.test(location.pathname), sent = window.fetch ? fetch('https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/main/data/landid-maps.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }) : Promise.resolve({});
  function page() { return (location.pathname.match(/[/]([0-9]{9,11})(?:[/]|$)/) || [])[1]; }
  function closed() { return SOLD || /^(sold|closed)/i.test(row('Status') || row('Listing Status')); }
  function asked(x) {
    var late = new Promise(function (done) { setTimeout(function () { done({}); }, 6000); });
    return Promise.race([sent, late]).then(function (j) {
      var m = j.maps || {}, e = m[page()] || Object.keys(m).map(function (k) { return m[k]; }).filter(function (v) { return v[1] && v[2] && x.ids.indexOf(String(v[1])) >= 0 && ('-' + slug.toLowerCase() + '-').indexOf('-' + v[2].toLowerCase() + '-') >= 0; })[0];
      if (!e || closed()) return '';
      return isgLandidAlive(e[0]).then(function (ok) { return ok ? e[0] : ''; });
    }).catch(function () { return ''; });
  }
  function sales() {
    function read(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
    return read('https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/claude/project-thread-ffulzj/community/sales.json').catch(function () { return read(BASE + 'sales.json'); }).then(function (j) { return j.sales || {}; }).catch(function () { return {}; });
  }
  function all(sel) { return [].slice.call(document.querySelectorAll(sel)); }
  function row(name) {
    var k = all(ISG ? '.info-title' : '.lofty-key').filter(function (e) { return e.textContent.trim() === name; })[0], v = k && (k.nextElementSibling || k.parentNode);
    return v ? v.textContent.trim() : '';
  }
  function where() {
    var hit = null;
    if (ISG) {
      all('.md-map iframe, iframe[src*="maps.google"], iframe[data-src*="maps.google"]').forEach(function (e) { var m = !hit && decodeURIComponent(e.getAttribute('src') || e.getAttribute('data-src') || '').match(/[?&]q=(-?[0-9.]+),(-?[0-9.]+)/); if (m) hit = [+m[1], +m[2]]; });
      /* a sold page's own data is a rough point up to a mile off, so there only its map counts */
      if (!hit && !/^[/]sold-listing/.test(location.pathname)) all('script[type="application/ld+json"]').forEach(function (e) { var m = !hit && e.textContent.match(/"latitude"[: "]*(-?[0-9.]+)"?[, ]*"longitude"[: "]*(-?[0-9.]+)/); if (m) hit = [+m[1], +m[2]]; });
      return hit;
    }
    all('input[type=hidden]').forEach(function (i) {
      if (hit || i.value.indexOf('mapCenter') < 0) return;
      try { var c = JSON.parse(i.value); c = c.mapCenter || (c.data && c.data.mapCenter); if (+c.lat && +c.lng) hit = [+c.lat, +c.lng]; } catch (e) {}
    });
    return hit;
  }
  function spot() {
    var t = all(ISG ? '.detail-info-group .detail-title' : '.lofty-info-title').filter(function (e) { return /^key details$/i.test(e.textContent.trim()); })[0];
    return ISG ? t && t.closest('.key-info') : t;
  }
  function acres() { var t = row('Lot Size').replace(/,/g, ''), n = parseFloat(t); return !n ? 0 : /acre/i.test(t) ? n : /sq/i.test(t) ? n / 43560 : 0; }
  function place(x) {
    var house = (x.slug.toLowerCase().match(/^([0-9]{4,6})-([a-z]+)/) || []).slice(1).join('');
    return Object.keys(PLACES).filter(function (s) {
      var q = PLACES[s], b = q[3], p = x.at && [(x.at[1] - q[1][1]) * q[2][0], (q[1][0] - x.at[0]) * q[2][1]];
      return p ? p[0] > b[0] - 130 && p[0] < b[2] + 130 && p[1] > b[1] - 130 && p[1] < b[3] + 130 : x.ids.some(function (i) { return q[4].indexOf(i) >= 0; }) || house && q[5].indexOf(house) >= 0;
    });
  }
  /* the height a visitor sees at once, as on the lake maps (src/depth/loader.js) */
  var probe;
  function room() {
    if (!probe) { probe = document.createElement('div'); probe.style.cssText = 'position:fixed;top:0;left:-9px;width:1px;height:100vh;height:100svh;visibility:hidden;pointer-events:none'; document.body.appendChild(probe); }
    function bar(sel, least) { return all(sel).reduce(function (m, e) { return /fixed|sticky/.test(getComputedStyle(e).position) ? Math.max(m, e.offsetHeight) : m; }, least); }
    var phone = ISG ? document.body.classList.contains('mobile') : innerWidth < 992;
    return Math.min(innerHeight, probe.offsetHeight || innerHeight) - 24 -
      (ISG ? bar('.pc-fixed-banner,.mobile-fixed-banner', phone ? 86 : 111) + bar('.detail-bottom-menu', phone ? 65 : 0) : bar('.sp-header', phone ? 88 : 164) + bar('.lofty-mobile-fix-bottom', phone ? 70 : 0));
  }
  /* the page already waits for its photo (html.isg-ldh); it waits for this map too, so nothing moves once it shows */
  var hold = document.createElement('style'); hold.textContent = 'html.isg-lth body{opacity:0 !important}html.isg-ltw .isg-dm{display:none!important}'; document.head.appendChild(hold);
  function show() { H.classList.remove('isg-lth'); H.classList.remove('isg-ltw'); }
  /* our own listing, and its parcel file: matched by hand for the ones in PARCELS; a newer one is looked up in the county's lines and drawn only when its house number and road agree.
     EVERY opens the look-up to everybody's listings */
  var EVERY = false;
  function ours() {
    /* the page's own line only: the cards of similar homes further down carry one too */
    var t = all(ISG ? '.mls-provided' : '.lofty-detail-info .lofty-mls-info').filter(function (e) { return !e.closest('.lofty-house-item,.house-item'); }).map(function (e) { return e.textContent.trim().toLowerCase(); }).filter(function (v) { return v.indexOf('listed by') === 0; })[0] || '';
    return /\bdempsey\b/.test(t) && /\bale/.test(t) || /\bshaffer\b/.test(t) && /\bdav/.test(t) || /\bsmith\b/.test(t) && /\bgis/.test(t);
  }
  function parcel(x) {
    var id = (location.pathname.match(/[/]([0-9]{9,11})(?:[/]|$)/) || [])[1];
    if (!PARCELS[id]) id = Object.keys(PARCELS).filter(function (k) { return x.ids.indexOf(PARCELS[k]) >= 0; })[0];
    if (id) return fetch(ROOT + 'parcels/' + id + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    return x.at && (EVERY || ours()) ? isgParcelPull({ id: 'new', at: x.at, slug: slug, acres: x.acres }).catch(function () { return null; }) : Promise.resolve(null);
  }
  /* whether the page has a lake or river map is known when src/depth/loader.js says so */
  function lakeKnown() { return new Promise(function (done) { var n = 0; (function look() { var v = H.getAttribute('data-isg-dm'); if (v || n++ > 60) return done(v === '1' ? document.querySelector('.isg-dm') : null); setTimeout(look, 50); })(); }); }
  function alone(x) {
    return parcel(x).then(function (d) {
      if (!d) return x.code ? guest(x) : land(x);
      if (x.code) d.landid = x.code; else if (closed()) delete d.landid;
      return Promise.resolve(d.landid ? isgLandidAlive(d.landid) : true).then(function (ok) { if (!ok) delete d.landid; return lakeKnown(); }).then(function (lake) {
        css(); var o = { acres: x.acres, road: d.road, room: room, no: x.ids[0], root: ROOT, place: isgLotPlace(ISG) };
        if (lake && lake.isgLand) return within(lake, d, o);
        host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (host.parentNode) keep(full(host, d, o, 1), 1);
      });
    });
  }
  /* a Land id map he asked for, on a listing we have no parcel file of: in place of the land map, or behind its own button on a lake or river map. When Land id fails the page is as it would have been without it */
  function bare(x) { return { land: 1, parcel: 1, slug: 'land', name: 'Parcel Map', lots: [], roads: [], box: [-1, -1, 1, 1], landid: x.code }; }
  function guest(x) {
    return lakeKnown().then(function (lake) {
      css(); var o = { acres: x.acres, room: room, no: x.ids[0], root: ROOT, place: isgLotPlace(ISG) };
      if (lake) return within(lake, bare(x), o, 1);
      host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (!host.parentNode) { host = null; return; }
      o.off = function () { var h = host, b = h.getBoundingClientRect(); host = null; h.remove(); x.code = ''; if (b.bottom < 0) scrollBy(0, -b.height); land(x); };
      keep(only(host, bare(x), o, 1), 1);
    });
  }
  /* the card when Land id's map is all there is to show */
  function only(el, d, o, foot) {
    var card = isgLotCard(el, d, o), say = document.createElement('div'); el.classList.add('isg-land'); say.className = 'isg-land__say'; say.textContent = isgLandSay(); el.querySelector('.isg-lt__top').insertBefore(say, o.tabs ? null : el.querySelector('.isg-lt__name').nextSibling);
    isgLandNotes(el.querySelector('.isg-lt__note'), o.no, 0, 1); if (foot && !SOLD) { var cta = document.createElement('div'); cta.id = 'isg-land-cta'; el.appendChild(cta); }
    card.draw(); return card;
  }
  /* one map section, a button for each map it has (Alex 2027-01-02: "let's make this a system that shows between two to three tabs whereas when there is a lake and community map it would be lake community ... and if it's a lake and community and I have a land ID map that would be lake community map").
     box: the lake or river card, which is then the first button, or an empty section. views: [{name, make(el, tabs, off)}], each drawn when it is first opened. on: the one open at the start */
  function deck(box, lake, views, on) {
    var title = lake && lake.querySelector('.isg-dm-name').parentNode, was = 0, gone = [];
    if (lake) views = [{ name: isgWater(lake) }].concat(views); else box.classList.add('isg-lt-two');
    var names = views.map(function (v) { return v.name; });
    views.forEach(function (v, i) { if (lake && !i) return; v.el = document.createElement('section'); v.el.hidden = true; box.appendChild(v.el); });
    if (lake) isgLotTabs(title, { names: names, on: 0, pick: pick }); if (lake && lake.isgLot) lake.isgLot([]); /* drawn again around the buttons */
    function trim() { [].forEach.call(box.querySelectorAll('.isg-lt__pair'), function (bar) { gone.forEach(function (i) { bar.children[i].hidden = true; }); if (names.length - gone.length < 2) bar.hidden = true; }); }
    function show(n) {
      on = n; if (lake) lake.classList.toggle('is-lot', n > 0);
      views.forEach(function (v, i) { if (v.el) v.el.hidden = i !== n; }); var v = views[n];
      if (v.el && !v.card) v.card = v.make(v.el, { names: names, on: n, pick: pick }, function () { if (gone.indexOf(n) < 0) gone.push(n); trim(); if (on === n) show(0); }); else if (v.el) v.card.draw();
      if (gone.length) trim();
    }
    function pick(n) {
      show(n); var f = (views[on].el || title).querySelector('.isg-lt__pair .is-on'); if (f) f.focus({ preventScroll: true });
      var t = box.getBoundingClientRect().top; if (t < 0) scrollBy(0, t - 100);
    }
    setInterval(function () { var w = box.clientWidth; if (was && w && w !== was && views[on].el) views[on].card.draw(); was = w || was; }, ISG ? 1000 : 400);
    show(on || 0);
  }
  function isgWater(lake) { return /river|creek|brook|branch|fork/i.test(lake.querySelector('.isg-dm-name').textContent) ? 'River' : 'Lake'; }
  /* the Land id map as one of those buttons */
  function third(x) { return { name: 'Map', make: function (el, tabs, off) { return only(el, bare(x), { acres: x.acres, room: room, no: x.ids[0], root: ROOT, place: isgLotPlace(ISG), tabs: tabs, off: off }); } }; }
  /* anybody's vacant land for sale in Wisconsin: the light wetland map (land.js), with the "Request a Map" panel at its foot (Alex 2026-12-29).
     Its room is kept from the start, so the page does not move when it is drawn; no answer from the map services, no map */
  function land(x) {
    if (!/^[/]listing-detail[/]/.test(location.pathname) || !x.at || !/land|lot/i.test(row('Property Type')) || !/^wi/i.test(row('State') || (document.title.match(/, (WI)\b/) || [])[1] || '')) return;
    css(); host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (!host.parentNode) { host = null; return; }
    var card = isgLotCard(host, { land: 1, parcel: 1, slug: 'land', name: 'Parcel Map', lots: [], roads: [], box: [-1, -1, 1, 1] }, { room: room }), say = document.createElement('div'), cta = document.createElement('div');
    host.classList.add('isg-land'); say.className = 'isg-land__say'; say.innerHTML = '&nbsp;'; host.querySelector('.isg-lt__top').appendChild(say); cta.id = 'isg-land-cta'; host.appendChild(cta);
    isgLandNotes(host.querySelector('.isg-lt__note'), x.ids[0]); card.draw(); keep(card, 1);
    function gone() { var h = host, b = h.getBoundingClientRect(); host = null; h.remove(); if (b.bottom < 0) scrollBy(0, -b.height); }
    var svg = host.querySelector('.isg-lt__map svg'), W = svg.clientWidth, H = svg.clientHeight;
    var q = { at: x.at, acres: x.acres, shape: Math.max(W, H) / (Math.min(W, H) - 52) }, over = 0, shown = 0, trying = null;
    function show(g) { if (!host) return; shown = 1; say.textContent = isgLandSay(g); host.querySelector('.isg-lt__note').firstChild.hidden = !g.own; card.fill(isgLandCard(g, slug)); }
    /* parcel lines slow to come: the wetlands and water are drawn without them around the pin, and the lines join when they arrive */
    var wait = setTimeout(function () { trying = isgLandPull({ at: q.at, acres: q.acres, shape: q.shape, bare: 1 }).then(function (g) { if (!over) show(g); }).catch(function () {}); }, 4500);
    isgLandPull(q).then(function (g) { over = 1; clearTimeout(wait); if (g) show(g); else if (host) gone(); }).catch(function () { clearTimeout(wait); (trying || Promise.resolve()).then(function () { if (!shown && host) gone(); }); });
  }
  /* our own listing's parcel: everything the land map shows, around the outline matched by hand (Alex 2026-12-30: "this is unacceptable there is basically fuck all on this map").
     The stored file is drawn at once in the same frame; wetlands, water and the neighbors' greys join it, and if the state never answers it stands as it is */
  function full(el, f, o, foot) {
    var d = isgLandOwn(f), say = document.createElement('div'), over = 0, lost = 0; o.lots = d.lots.map(function (l, i) { return l.own ? i : -1; }).filter(function (i) { return i >= 0; });
    var card = isgLotCard(el, d, o); el.classList.add('isg-land'); el.classList.add('is-ours'); say.className = 'isg-land__say'; say.innerHTML = '&nbsp;'; el.querySelector('.isg-lt__top').appendChild(say);
    if (foot && /^[/]listing-detail[/]/.test(location.pathname)) { var cta = document.createElement('div'); cta.id = 'isg-land-cta'; el.appendChild(cta); }
    var note = el.querySelector('.isg-lt__note'); if (d.landid) { isgLandNotes(note, o.no, 0, 1); say.textContent = isgLandSay(); } else isgLandNotes(note, o.no, d.bld.length);
    if (d.landid) { o.off = function () { isgLandNotes(note, o.no, d.bld.length); pull(); }; card.draw(); return card; }
    card.draw(); pull(); return card;
    function pull() {
    var svg = el.querySelector('.isg-lt__map svg'), W = svg.clientWidth || 1, H = svg.clientHeight || 1, q = isgLandAsk(d, Math.max(W, H) / Math.max(60, Math.min(W, H) - 52));
    /* never a map that reads as dry: when the state doesn't answer, it says so */
    function none() { if (++lost < 2) return; d.got = 1; say.textContent = 'Wetland data is not available right now.'; card.fill(d); }
    function show(g) { lost = -9; say.textContent = isgLandSay(g); card.fill(isgLandCard(g, slug, d)); }
    var wait = setTimeout(function () { var p = {}; for (var k in q) p[k] = q[k]; p.bare = 1; isgLandPull(p).then(function (g) { if (!over) show(g); }).catch(none); }, 4500);
    isgLandPull(q).then(function (g) { over = 1; clearTimeout(wait); show(g); }).catch(none);
    }
  }
  /* on the water: the land is outlined on the lake or river map, and a button turns the same card to the lot close up */
  function within(lake, d, o, alone_) {
    var name = lake.querySelector('.isg-dm-name'), title = name && name.parentNode; if (!title || lake.querySelector('.isg-lt')) return;
    if (!alone_) { var note = document.createElement('div'); note.className = 'isg-lt__note isg-lt-note'; note.textContent = 'Not a survey. Lot lines are approximate.'; lake.appendChild(note); }
    if (d.landid) deck(lake, lake, [{ name: 'Map', make: function (el, tabs, off) { o.tabs = tabs; if (alone_) o.off = off; return (alone_ ? only : full)(el, d, o); } }]);
    else {
      var b = document.createElement('button'), near = document.createElement('section'), card = null;
      b.type = 'button'; b.className = 'isg-dm-go isg-lt-turn'; b.textContent = 'Parcel Map'; title.appendChild(b); lake.appendChild(near); near.hidden = true; b.onclick = function () { turn(true); };
      o.back = [isgWater(lake) + ' Map', function () { turn(false); b.focus({ preventScroll: true }); }];
    }
    function turn(on) {
      lake.classList.toggle('is-lot', on); near.hidden = !on;
      if (on && !card) { card = full(near, d, o); keep(card); } else if (on) card.draw();
      if (on) { var f = near.querySelector('.isg-lt__go'); if (f) f.focus({ preventScroll: true }); }
      var top = lake.getBoundingClientRect().top; if (top < 0) scrollBy(0, top - 100);
    }
    if (!alone_) lake.isgLand(d.lots.filter(function (l) { return l.own; }).map(function (l) { for (var p = [], i = 0; i < l.r.length; i += 2) p.push([d.at[0] - l.r[i + 1] / d.k[1], d.at[1] + l.r[i] / d.k[0]]); return p; }));
  }
  /* the street for the full screen bar, as the page writes it */
  function isgLotPlace(idx) {
    var e = all(idx ? '.address .street, .address-container .street' : '.isg-ld-head .lofty-address-text').filter(function (e) { return e.textContent.trim(); })[0], t = e ? e.textContent.replace(/\s+/g, ' ').trim() : '';
    return t.split(',')[0].trim() || 'Parcel Map';
  }
  function css() { if (document.getElementById('isg-lot-css')) return; var st = document.createElement('style'); st.id = 'isg-lot-css'; st.textContent = ISG ? lofty(CSS) : CSS; document.head.appendChild(st); }
  function keep(card, put_) { var e = host, was = 0; setInterval(function () { if (put_) put(); var w = e ? e.clientWidth : innerWidth; if (was && w !== was) card.draw(); was = w; }, ISG ? 1000 : 400); }
  /* above Key Details */
  function put() {
    var key = spot(), lake = document.querySelector('.isg-dm'); if (!host || !key) return;
    var next = lake && lake.parentNode === key.parentNode ? lake : key;
    if (host.nextElementSibling !== next) key.parentNode.insertBefore(host, next);
  }
  /* Lofty's own names for the two typefaces, one name for each weight, and its white lifted panel */
  function lofty(css) {
    return css.replace(/font:([0-9]+) ([^;}]*?)(Roboto|Manrope),/g, 'font:400 $2font-$3-$1,$3,').replace('font-family:Roboto,', 'font-family:font-Roboto-400,Roboto,').replace('font-weight:700', 'font-family:font-Roboto-700,Roboto') +
      '.isg-lt-fs .isg-mbar__t{font-family:font-Manrope-800,Manrope,sans-serif!important;font-weight:400!important}.isg-lt{background:#fff;border-top:0;padding:24px;margin:0 0 32px;box-shadow:var(--isg-sh-2,0 8px 24px rgba(12,15,36,.12))}@media(max-width:767px){.isg-lt{padding:18px 15px}}' ;
  }
  function road(d) {
    return d.roads.map(function (r) { return r[0]; }).filter(function (n) { var w = n.toLowerCase().split(' '); if (w.length > 1) w.pop(); return ('-' + slug.toLowerCase() + '-').indexOf('-' + w.join('-') + '-') >= 0; }).sort(function (a, b) { return b.length - a.length; })[0];
  }
  function start() {
    var at = where();
    if ((!at || !spot()) && ISG && ++tries < 60) return setTimeout(start, 250); // Lofty draws the page after it loads
    if (!spot()) return;
    var id = (row('MLS Listing ID') + ' ' + document.title).match(/(?:LSA|MLS#?)[A-Z]*([0-9]{6,8})/), x = { ids: id ? [id[1]] : [], slug: slug, at: at, acres: acres() }, near = place(x);
    if (near.length) H.classList.add('isg-ltw'); if (H.classList.contains('isg-ldh')) { H.classList.add('isg-lth'); setTimeout(show, near.length ? 2500 : 1200); }
    asked(x).then(function (code) { x.code = code; begin(x, near); });
  }
  function begin(x, near) {
    if (!near.length) {
      if (H.classList.contains('isg-ldh') && (Object.keys(PARCELS).some(function (k) { return location.pathname.indexOf('/' + k) > 0; }) || ours())) { H.classList.add('isg-lth'); setTimeout(show, 2500); } else if (!x.code) show();
      return alone(x).then(show, show);
    }
    /* a lake map that is ready first waits for its buttons */
    H.classList.add('isg-ltw'); if (H.classList.contains('isg-ldh')) H.classList.add('isg-lth'); setTimeout(show, 2500);
    var money = sales();
    near.reduce(function (p, s) {
      return p.then(function (done) { return done || get(s).then(function (d) { var m = d && isgLotMatch(d, x); return m && { d: d, m: m, s: s }; }); });
    }, Promise.resolve(null)).then(function (hit) {
      return !hit ? alone(x) : money.then(function (sold) {
        css(); return lakeKnown().then(function (lake) {
          function lot(el, tabs) { return isgLotCard(el, hit.d, { lots: hit.m.lots, part: hit.m.part, unit: hit.m.unit, page: HOME + PLACES[hit.s][0], sales: sold, room: room, road: road(hit.d), tabs: tabs }); }
          function views() { return [{ name: 'Community', make: lot }].concat(x.code ? third(x) : []); }
          function ready(e) { return e && e.querySelector('.isg-dm-name'); }
          if (ready(lake)) return deck(lake, lake, views());
          host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (!host.parentNode) return;
          if (x.code) deck(host, null, views()); else keep(lot(host));
          /* a lake map that comes late joins it, and the map being looked at stays open */
          var n = 0, late = setInterval(function () { var e = document.querySelector('.isg-dm'); if (++n > 60) clearInterval(late); if (!ready(e)) return put(); clearInterval(late); var h = host; host = null; h.remove(); deck(e, e, views(), 1); }, 250);
          setInterval(put, ISG ? 1000 : 400);
        });
      });
    }).then(show, show);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
