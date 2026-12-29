/* Listing and sold pages on both sites: a home in one of our subdivisions gets the lot map above Key Details, with the lake map folded under it when it has one.
   PLACES (written by build.py): slug: [page, at, k, reach of its lots in metres, listing numbers, house number and street]. */
(function () {
  if (!/^[/](listing-detail|sold-listing[/]detail)[/]/.test(location.pathname)) return;
  var BASE = (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'community/')) || '';
  var ISG = /(^|[.])inter-state[.]realestate$/.test(location.hostname), HOME = ISG ? 'https://northernwi.realestate' : '';
  var H = document.documentElement, slug = decodeURIComponent(location.pathname.replace(/[/]+$/, '').split('/').pop()), files = {}, tries = 0, host = null;
  function get(s) { return files[s] || (files[s] = fetch(BASE + s + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })); }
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
  /* above Key Details. The lot map shows the water too, so a lake or river map stands under it, folded to one line (Alex 2026-12-29) */
  function put() {
    var key = spot(), lake = document.querySelector('.isg-dm'); if (!host || !key) return;
    var next = lake && lake.parentNode === key.parentNode ? lake : key;
    if (host.nextElementSibling !== next) key.parentNode.insertBefore(host, next);
    if (lake) fold(lake);
  }
  function fold(lake) {
    var name = lake.querySelector('.isg-dm-name'); if (!name || lake.querySelector('.isg-lt-fold')) return;
    var b = document.createElement('button'), kind = /river|creek|brook/i.test(name.textContent) ? ' river map' : ' lake map'; b.type = 'button'; b.className = 'isg-lt-fold';
    b.innerHTML = '<span></span><span class="isg-lt-fold__do"></span><svg width="14" height="9" viewBox="0 0 14 9" aria-hidden="true"><path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; b.firstChild.textContent = name.textContent;
    function set(on) { lake.classList.toggle('is-shut', !on); b.setAttribute('aria-expanded', String(on)); b.children[1].textContent = (on ? 'Hide' : 'Show') + kind; }
    b.onclick = function () { set(lake.classList.contains('is-shut')); };
    lake.insertBefore(b, lake.firstChild); set(false);
  }
  /* Lofty's own names for the two typefaces, one name for each weight, and its white lifted panel */
  function lofty(css) {
    return css.replace(/font:([0-9]+) ([^;}]*?)(Roboto|Manrope),/g, 'font:400 $2font-$3-$1,$3,').replace('font-family:Roboto,', 'font-family:font-Roboto-400,Roboto,').replace('font-weight:700', 'font-family:font-Roboto-700,Roboto') +
      '.isg-lt{background:#fff;border-top:0;padding:24px;margin:0 0 32px;box-shadow:var(--isg-sh-2,0 8px 24px rgba(12,15,36,.12))}@media(max-width:767px){.isg-lt{padding:18px 15px}}' ;
  }
  function road(d) {
    return d.roads.map(function (r) { return r[0]; }).filter(function (n) { var w = n.toLowerCase().split(' '); if (w.length > 1) w.pop(); return ('-' + slug.toLowerCase() + '-').indexOf('-' + w.join('-') + '-') >= 0; }).sort(function (a, b) { return b.length - a.length; })[0];
  }
  function start() {
    var at = where();
    if ((!at || !spot()) && ISG && ++tries < 60) return setTimeout(start, 250); // Lofty draws the page after it loads
    if (!spot()) return;
    var id = (row('MLS Listing ID') + ' ' + document.title).match(/(?:LSA|MLS#?)[A-Z]*([0-9]{6,8})/), x = { ids: id ? [id[1]] : [], slug: slug, at: at, acres: acres() }, near = place(x);
    if (!near.length) return;
    /* a lake map that is ready first waits, so it never opens and then folds */
    H.classList.add('isg-ltw'); if (H.classList.contains('isg-ldh')) H.classList.add('isg-lth'); setTimeout(show, 2500);
    var money = sales();
    near.reduce(function (p, s) {
      return p.then(function (done) { return done || get(s).then(function (d) { var m = d && isgLotMatch(d, x); return m && { d: d, m: m, s: s }; }); });
    }, Promise.resolve(null)).then(function (hit) {
      return hit && money.then(function (sold) {
        var st = document.createElement('style'); st.id = 'isg-lot-css'; st.textContent = ISG ? lofty(CSS) : CSS; document.head.appendChild(st);
        host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (!host.parentNode) return;
        var card = isgLotCard(host, hit.d, { lots: hit.m.lots, part: hit.m.part, unit: hit.m.unit, page: HOME + PLACES[hit.s][0], sales: sold, room: room, road: road(hit.d) });
        var was = host.clientWidth, n = 0;
        setInterval(function () { put(); if (host.clientWidth !== was) { was = host.clientWidth; card.draw(); } }, ISG ? 1000 : 400);
        /* the lake map comes at its own time and is folded as it does */
        if (window.MutationObserver) { var ob = new MutationObserver(put); ob.observe(spot().parentNode, { childList: true }); setTimeout(function () { ob.disconnect(); }, 15000); }
      });
    }).then(show, show);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
