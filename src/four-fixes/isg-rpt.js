/* isg-rpt: the market report. /report/ is the site's one search page (/listing/) with a report drawn between its filters and its cards.
   Alex 2026-12-28: "add a listing grid at the bottom containing the lisitngs used for the report / the same grid as /listing/ / and as filters and whatnot
   are added let it adjust the report page"; "if someone in that listing element changes it from bayfield to elsehwere let it change the hero accordingly".
   The filters, sort, cards, pages and map are the search page's own. This answers its requests with exactly the sales the figures use, and draws the figures.
   Figures: closed sales in the site's own sold feed, medians only (live rule 153), one sale filed twice counts once. Days to sell = list date to closing
   (the feed's daysOnList runs to TODAY for a sold home, so it is never used).
   Loads in the Head box right before isg-long-search, so it sees each request last, after the other blocks have changed it. */
(function () {
  var W = window, D = document, H = D.documentElement, Q = new URLSearchParams(location.search);
  if (W.__isgRpt || !/^[/]listing[/]?$/.test(location.pathname) || Q.get('report') !== '1') return;
  W.__isgRpt = 1; H.classList.add('isg-rpt', 'isg-rptwait');
  var DAY = 864e5, MIN = 5, CAP = 10, FORM = 'application/x-www-form-urlencoded; charset=UTF-8', AJAX = '/wp-admin/admin-ajax.php?action=lofty_idx_api';
  var X = XMLHttpRequest.prototype, xo = X.open, xs = X.send, xa = X.abort, nf = W.fetch;
  function each(o, f) { Object.keys(o || {}).forEach(function (k) { f(k, o[k]); }); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function num(n) { return n.toLocaleString('en-US'); }
  function med(a) { a = a.slice().sort(function (x, y) { return x - y; }); var n = a.length; return n ? (n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2) : null; }
  function at(l) { return Date.parse(String(l.soldDateStr || '').slice(0, 10)); }
  function empty(v) { return v === null || v === undefined || v === '' || v === ',' || (typeof v === 'object' && !Object.keys(v).length); }
  function json(s) { try { return JSON.parse(s || '{}') || {}; } catch (e) { return {}; } }
  function caps(s) { return s.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' '); }

  /* ---- a town address arrives as place and kind: turn it into the search it stands for, before the search app reads the address ---- */
  var HOMES = ['Single Family Home', 'Condo', 'Townhouse', 'Multi-Family', 'Mobile Home', 'Manufactured Home'];
  var KIND = { homes: HOMES, land: ['Vacant Land'], condos: ['Condo', 'Townhouse'] };
  function condOf(place) {
    var I = W.ISG, p = I && I.placeFor && I.placeFor('/wi/' + place + '/'); if (p && p.cond) return JSON.parse(JSON.stringify(p.cond));
    if (place.slice(-7) === '-county') return { location: { county: [caps(place) + ', WI', caps(place.slice(0, -7)) + ', WI'] } };
    return String(Number(place)) === place ? { location: { zipCode: [place] } } : { location: { city: [caps(place) + ', WI'] } };
  }
  /* the town list sits in the site's main script, further down the page: start from the plain name, and take the town's full search (its zips,
     the spellings the MLS uses, the neighbors it leaves out) as soon as that script is in, which is before the search app starts */
  var first = json(Q.get('condition')), PLACE = (Q.get('place') || '').replace(/[^a-z0-9-]/g, ''), KD = KIND[Q.get('kind')];
  function settle() {
    first = condOf(PLACE); if (KD) first.propertyType = KD;
    var q = new URLSearchParams(location.search); q.set('condition', JSON.stringify(first)); history.replaceState(history.state, '', location.pathname + '?' + q.toString().split('+').join('%20'));
  }
  if (PLACE) settle();
  /* a town's search leaves its neighbors out (Bayfield's leaves out Washburn). Once the visitor picks another place that list would hide the very place they picked */
  function flat(l) { var a = []; each(l, function (k, v) { if (!empty(v)) [].concat(v).forEach(function (x) { a.push(k + '|' + (typeof x === 'object' ? JSON.stringify(x) : x)); }); }); return a.sort().join('~'); }
  function tidy(c) { if (c.excludeLocation && flat(c.location) !== flat(first.location)) delete c.excludeLocation; return c; }
  function town() {
    if (!PLACE || !W.ISG || !W.ISG.placeFor) return; settle(); PLACE = '';
    var q = new URLSearchParams(location.search); q.delete('place'); q.delete('kind'); history.replaceState(history.state, '', location.pathname + '?' + q.toString().split('+').join('%20'));
    if (!now.turn) { now.c = first; if (host) hero(); }
  }

  /* the search app reads hideMap=1 as a number, compares it with text and so opens the map it was told to keep closed. Four parts of it read the address at
     their own moments, so every read gets the text; a 0 written back (the visitor opens the map) goes through */
  var fe = Object.fromEntries;
  Object.fromEntries = function (x) {
    var o = fe.call(Object, x), v = '1';
    if (o && o.hideMap === '1') Object.defineProperty(o, 'hideMap', { enumerable: true, configurable: true, get: function () { return v; }, set: function (n) { if (n !== 1) v = n; } }); return o;
  };
  if (Q.get('hideMap') === '1') {
    H.classList.add('isg-rptnomap'); var n0 = 0, iv = setInterval(function () { var e = D.querySelector('.lofty-result-listing'); if ((e && !e.classList.contains('has-map')) || ++n0 > 200) { clearInterval(iv); H.classList.remove('isg-rptnomap'); } }, 50);
  }

  /* ---- the sales ---- */
  function post(p) { var q = new URLSearchParams(); each(p, function (k, v) { q.set(k, v); }); return nf(AJAX, { method: 'POST', headers: { 'Content-Type': FORM }, body: q.toString(), credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('feed ' + r.status); return r.json(); }); }
  function once(L) {
    var seen = {}, out = [];
    L.forEach(function (l) {
      if (!(Number(l.soldPrice) > 0) || isNaN(at(l)) || (+l.price > 0 && l.soldPrice > 20 * l.price)) return; /* a price typed with three zeros too many: $49,000 lot, "sold" at $25,000,000 */
      var no = parseInt(l.streetAddress, 10) || 0, key = l.soldPrice + '|' + (no || Math.round(l.latitude * 200) + ',' + Math.round(l.longitude * 200)), g = seen[key] = seen[key] || [];
      if (g.some(function (o) { return Math.abs(o - at(l)) <= 14 * DAY; })) return; g.push(at(l)); out.push(l);
    });
    return out;
  }
  function since(L, m) { var f = Date.now() - m * 365.25 / 12 * DAY; return L.filter(function (l) { return at(l) >= f; }); }
  /* newest first, a page at a time: the report's own window first (now), then back to five calendar years for the chart (all) */
  var asked = {};
  function sales(c) {
    var k = JSON.stringify(c), a = asked[k]; if (a) return a;
    a = asked[k] = {}; var raw = [], stop = Date.UTC(new Date().getFullYear() - 4, 0, 1), told = 0, tell, no;
    a.now = new Promise(function (y, n) { tell = y; no = n; });
    /* where the feed stops short, only the stretch it covers whole is counted: our own older sales come first in it and would tilt every figure */
    function whole(L, from) { return from ? L.filter(function (l) { return at(l) >= from; }) : L; }
    function window_(L, from) {
      L = whole(L, from);
      var m = [12, 24, 36].filter(function (x) { return since(L, x).length >= MIN; })[0] || 36, S = since(L, m);
      return { S: S, months: m, short: from > Date.now() - m * 365.25 / 12 * DAY ? from : 0 };
    }
    /* one page after another took about 14 seconds to reach the charts (seen live 2026-12-28): the first page's dates say about how many are needed, so up to four more are asked for together */
    var got = {};
    function get(p) { return got[p] || (got[p] = post({ action: 'lofty_idx_api', path: '/search/realTimeListings', condition: k, pageSize: '100', page: String(p), currPage: String(p), listingSort: 'SOLD_DATE_L_DESC', listingType: 'sold-listing', timezone: 'GMT-0600' })); }
    function ahead(last, p) { var n = Math.min(p + 4, CAP, p - 1 + Math.ceil((Date.now() - stop) / Math.max(DAY, Date.now() - last))), i; for (i = p + 1; i <= n; i++) get(i).catch(function () { }); }
    /* the feed puts our own sales first, newest to oldest, and only then everyone else's, newest to oldest. Until the dates jump back up, an old date may only be the end
       of ours: a search with 100 or more of them on its first page (all of Wisconsin) stopped there and read 42 sales (2026-12-29). So the next page is looked at first */
    var past = 0;
    function jump(L, d) { return L.some(function (l) { var t = at(l), up = d && t > d + DAY; if (!isNaN(t)) d = t; return up; }); }
    function go(p, was) {
      return get(p).then(function (j) {
        if (!j.data) throw new Error('feed empty');
        var L = j.data.listings || []; if (!L.__in) { L.__in = 1; raw = raw.concat(L); } L.forEach(function (h) { h.mlsOrg = h.mlsOrg || { id: h.mlsOrgId }; });
        var last = L.length ? at(L[L.length - 1]) : 0, end = L.length < 100, from = end ? 0 : last, over = end || p >= CAP, u = once(raw);
        var up = !past && jump(L, was); if (up) past = 1;
        if (!past && !over && last < Date.now() - 366 * DAY) return get(p + 1).then(function (n) { if (jump((n.data || {}).listings || [], last)) return go(p + 1, last); past = 1; return go(p, was); });
        if (!told && (over || (last < Date.now() - 366 * DAY && since(u, 12).length >= MIN) || last < Date.now() - 1097 * DAY)) { told = 1; tell(window_(u, from)); }
        if ((p === 1 || up) && !over && last >= stop) ahead(last, p);
        return over || last < stop ? { L: whole(u, from), from: from } : go(p + 1, last);
      });
    }
    a.all = go(1); a.all.catch(function (e) { delete asked[k]; no(e); }); a.now.catch(function () { });
    return a;
  }

  /* ---- sorting, over the whole report and not one page of it ---- */
  var SORT = { PRICE_DESC: ['soldPrice', -1], PRICE_ASC: ['soldPrice', 1], BEDROOMS_DESC: ['bedrooms', -1], BATHS_DESC: ['bathrooms', -1], SQFT_DESC: ['sqft', -1], BUILT_YEAR_DESC: ['builtYear', -1], MLS_LIST_DATE_L_DESC: ['mlsListDateL', -1] };
  function order(l, how) { var by = SORT[how]; return l.slice().sort(function (a, b) { return (by && ((+a[by[0]] || 0) - (+b[by[0]] || 0)) * by[1]) || at(b) - at(a); }); }

  /* ---- the search app's requests: a page of cards becomes that page of the report; the map gets all of it ---- */
  var ready = null, turn = 0, waking = 0;
  function show() {
    if (!ready || !H.classList.contains('isg-rptwait')) return; var e = [].slice.call(D.querySelectorAll('.lofty-house-item'));
    if (e.length !== ready.length || e.some(function (x) { return ready.indexOf(x.getAttribute('house-id')) < 0; })) return; H.classList.remove('isg-rptwait');
  }
  /* new dots stay blank until the map next redraws itself (Our Sales, 2026-12-26): move it by a hair until they are drawn */
  function wake() {
    clearInterval(waking); var n = 0, s = 1;
    waking = setInterval(function () {
      var m = W.__lsp && W.__lsp.map && W.__lsp.map(); if (++n > 24) return clearInterval(waking); if (!m || !D.querySelector('.marker-dom:empty')) return;
      var c = m.getCenter(); s = -s; m.setCenter({ lat: c.lat + s * (n > 6 ? 1.4 : .1) / Math.pow(2, m.getZoom()), lng: c.lng }, false);
    }, 200);
  }
  function plan(p) {
    var c = tidy(json(p.condition)), map = p.mapSearch === 'true', me; p = Object.assign({}, p, { listingType: 'sold-listing' });
    each(c, function (k, v) { if (empty(v)) delete c[k]; });
    if (!map) { me = ++turn; report(c, me); }
    return sales(c).now.then(function (r) {
      var size = +p.pageSize || 24, page = +p.currPage || +p.page || 1, all = r.S, l = map ? all.filter(function (s) { return +s.latitude && +s.longitude; }) : order(all, p.listingSort).slice((page - 1) * size, page * size);
      var ids = (map ? l.slice(0, 1) : l).map(function (s) { return s.mlsListingId; });
      return {
        p: Object.assign({}, p, { condition: JSON.stringify({ mlsListingId: ids.length ? ids : ['0'] }), listingSort: 'RELEVANCE' }, map ? (p.rect ? { rect: '47.5,-93.5,42,-86' } : {}) : { page: '1', currPage: '1' }),
        fix: function (j) {
          var d = j && j.data; if (!d) return j;
          if (map) { wake(); d.house = l; d.aggregation = []; d.counts = d.currentCount = l.length; return j; }
          var full = {}, html = {}, box = D.implementation.createHTMLDocument('').createElement('div');
          (d.listings || []).forEach(function (h) { full[h.id] = h; }); box.innerHTML = d.html || '';
          [].forEach.call(box.querySelectorAll('[house-id]'), function (e) { html[e.getAttribute('house-id')] = e.outerHTML; });
          var own = l.filter(function (s) { return html[s.id]; });
          d.listings = own.map(function (s) { return full[s.id] || s; }); if (own.length) d.html = own.map(function (s) { return html[s.id]; }).join('');
          d.counts = all.length; d.totalPage = Math.ceil(all.length / size); d.currentCount = own.length; ready = own.map(function (s) { return String(s.id); }); if (!own.length) H.classList.remove('isg-rptwait'); return j;
        }
      };
    }).catch(function () { H.classList.remove('isg-rptwait'); return { p: p, fix: function (j) { return j; } }; });
  }
  function read(q) { var o = {}; new URLSearchParams(q).forEach(function (v, k) { o[k] = v; }); return o; }
  function form(o) { var q = new URLSearchParams(); each(o, function (k, v) { q.set(k, v); }); return q.toString(); }
  function call(u) { u = String(u); return u.indexOf('action=lofty_idx_api') > 0 || (u.indexOf('admin-ajax.php') > 0 && u.indexOf('action=') < 0); }
  function wants(o) { return o.action === 'lofty_idx_api' && o.path === '/search/realTimeListings'; }
  X.open = function (m, u) {
    this.__rq = null; this.__rf = null; this.__rx = 0;
    if (call(u)) {
      var o = read(String(u).split('?')[1] || '');
      if (/^get$/i.test(m) && wants(o)) { this.__rq = o; this.__rg = 1; var a = [].slice.call(arguments); a[0] = 'POST'; a[1] = AJAX; return xo.apply(this, a); }
      if (/^post$/i.test(m)) { this.__rq = o; this.__rg = 0; }
    }
    return xo.apply(this, arguments);
  };
  X.send = function (b) {
    var x = this, o = x.__rq; if (!o) return xs.apply(x, arguments);
    if (!x.__rg && b && (typeof b === 'string' || b instanceof URLSearchParams)) o = Object.assign({}, o, read(b));
    if (!wants(o)) return xs.apply(x, arguments);
    if (x.__rg) x.setRequestHeader('Content-Type', FORM);
    plan(o).then(function (t) { if (x.__rx) return; x.__rf = t.fix; xs.call(x, form(t.p)); });
  };
  X.abort = function () { this.__rx = 1; return xa.apply(this, arguments); };
  ['responseText', 'response'].forEach(function (k) {
    var d = Object.getOwnPropertyDescriptor(X, k); Object.defineProperty(X, k, {
      configurable: true, enumerable: true, get: function () {
        var r = d.get.call(this); if (!this.__rf || this.readyState !== 4 || !r) return r;
        var c = this.__rc && this.__rc.f === this.__rf ? this.__rc : (this.__rc = { f: this.__rf });
        if (k in c) return c[k];
        try { c[k] = typeof r === 'string' ? JSON.stringify(this.__rf(JSON.parse(r))) : this.responseType === 'json' ? this.__rf(r) : r; } catch (e) { c[k] = r; }
        return c[k];
      }
    });
  });
  W.fetch = function (i, n) {
    if (typeof i !== 'string' || !call(i)) return nf.apply(this, arguments);
    var o = read(i.split('?')[1] || ''), b = n && n.body; if (typeof b === 'string' || b instanceof URLSearchParams) Object.assign(o, read(b));
    if (!wants(o)) return nf.apply(this, arguments);
    return plan(o).then(function (t) { return post(t.p).then(function (j) { return new Response(JSON.stringify(t.fix(j)), { status: 200, headers: { 'Content-Type': 'application/json' } }); }); });
  };

  /* ---- the address reads /report/ with the same names /listing/ uses. Only once the page's scripts have started, because they look for /listing/ ---- */
  var live = false;
  function mine(u) { if (!live || typeof u !== 'string') return u; var p = u.split('?'), q = new URLSearchParams(p[1] || ''); if (!/[/]?(listing|report)[/]?$/.test(p[0])) return u; q.delete('report'); if (q.get('condition')) q.set('condition', JSON.stringify(tidy(json(q.get('condition'))))); return '/report/?' + q.toString().split('+').join('%20'); }
  ['pushState', 'replaceState'].forEach(function (k) { var f = history[k]; history[k] = function (s, t, u) { return f.call(this, s, t, mine(u)); }; });
  W.addEventListener('load', function () { setTimeout(function () { live = true; history.replaceState(history.state, '', '/listing/' + location.search); }, 0); });

  /* ---- whose report it is: read from the search itself, so it follows the filters ---- */
  function same(a, b) { return JSON.stringify([].concat(a || []).map(String).sort()) === JSON.stringify([].concat(b || []).map(String).sort()); }
  function where(c) {
    var l = {}, I = W.ISG || {}, S = new URLSearchParams(location.search); each(c.location, function (k, v) { if (!empty(v) && k !== 'state') l[k] = [].concat(v); });
    var k = Object.keys(l); if (!k.length) return { name: 'Wisconsin', href: '/wi/', area: 'Wisconsin' };
    if (k.indexOf('mapPath') >= 0 || k.indexOf('mapRadius') >= 0) { var n = (S.get('in') || '').split('|')[1]; return { name: n ? n + ', WI' : 'This Map Area', area: n || 'this map area' }; }
    var town = I.TOWNS && I.townCond && Object.keys(I.TOWNS).filter(function (t) { var q = I.townCond(t).location; return ['zipCode', 'city'].every(function (f) { return same(q[f], l[f]); }) && k.every(function (f) { return q[f]; }); })[0];
    if (town) return { name: caps(town) + ', WI', href: '/wi/' + town + '/', area: caps(town) };
    if (k.length === 1) {
      var f = k[0], v = l[f], u = {};
      if (f === 'county') v.forEach(function (x) { u[x.replace(/( County)?, WI$/i, '')] = 1; });
      else if (f === 'city') v.forEach(function (x) { u[x.replace(/, WI$/i, '')] = 1; });
      else v.forEach(function (x) { u[x] = 1; });
      var names = Object.keys(u), slug = function (x) { return x.toLowerCase().split(' ').join('-'); }, one = names[0] + (f === 'county' ? ' County' : '');
      if (names.length === 1) return f === 'county' || f === 'city' || f === 'zipCode' ? { name: f === 'city' && / WI$|,/.test(one) ? one : one + (f === 'zipCode' ? '' : ', WI'), href: '/wi/' + slug(one) + '/', area: one } : { name: String(one), area: String(one) };
      if (names.length === 2 && f !== 'streetAddress') { var two = names.join(' and ') + (f === 'county' ? ' Counties' : ''); return { name: two + (f === 'zipCode' ? '' : ', WI'), area: two }; }
    }
    return { name: 'Several Areas', area: 'these areas' };
  }
  function kindOf(c) {
    var t = [].concat(empty(c.propertyType) ? [] : c.propertyType).map(String); if (!t.length) return 'all';
    if (t.every(function (x) { return /land/i.test(x); })) return 'land'; if (t.every(function (x) { return /condo|townho/i.test(x); })) return 'condos';
    return t.every(function (x) { return HOMES.indexOf(x) >= 0; }) ? 'homes' : 'other';
  }
  var WORD = { all: ['Property', 'property is', 'a property', 'All Property'], homes: ['Homes', 'homes are', 'a home', 'Homes'], land: ['Land', 'land is', 'land', 'Land'], condos: ['Condos', 'condos are', 'a condo', 'Condos'], other: ['Property', 'property is', 'a property', 'Property'] };
  function group(l) { var t = String(l.propertyType || ''); return /commercial|business/i.test(t) ? 'other' : /land/i.test(t) ? 'land' : 'homes'; }
  function price(L) { return med(L.map(function (l) { return Number(l.soldPrice); })); }

  /* land is told by the acre, never by the whole sale (Alex 2026-12-28); the feed gives lotSize in square feet, and a sale without it is left out */
  function acres(l) { return Number(l.lotSize) / 43560; }
  function sized(L) { return L.filter(function (l) { return acres(l) > 0.01; }); }
  function acre(L) { return Math.round(med(L.map(function (l) { return Number(l.soldPrice) / acres(l); }))); }

  /* ---- the report itself: words change in place, so nothing a visitor has typed in the form is lost ---- */
  var host = null, now = { c: first, place: null, kind: 'all' };
  function $(s) { return host.querySelector(s); }
  function put(s, v) { var e = $(s); if (e && e.textContent !== v) e.textContent = v; }
  function hero() {
    var p = now.place = where(now.c), k = now.kind = kindOf(now.c), w = WORD[k], a = $('.isg-kicker');
    var h = p.href ? '<a href="' + esc(p.href) + '">' + esc(p.name) + '</a>' : '<span>' + esc(p.name) + '</span>'; if (a.__h !== h) { a.__h = h; a.innerHTML = h; }
    put('.isgr__lead', 'What ' + w[1] + ' selling for in ' + p.area + ', from recorded MLS sales.');
    put('.isgr__ask', 'When ' + w[2] + ' sells in ' + p.area + ', we will email you the price and the details. Once a month at most, and only when something has sold.');
    title();
  }
  function title() { if (!host) return; var t = (now.place ? now.place.name + ' ' : '') + 'Market Report | northernwi.realestate'; if (D.title !== t) D.title = t; }
  function cells(l) { var e = $('.isgr__st'); e.style.setProperty('--n', l.length); e.innerHTML = l.map(function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join(''); }
  function figures(r) {
    var S = r.S, k = now.kind, note = $('.isgr__note'), H1 = S.filter(function (l) { return group(l) === 'homes'; }), L1 = S.filter(function (l) { return group(l) === 'land'; });
    var span = r.short ? 'since ' + new Date(r.short).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : 'in the last ' + r.months + ' months';
    if (S.length < MIN) {
      cells([['Sold', num(S.length)]]); var co = S[0] && String(S[0].county || '').replace(/ County$/i, '');
      note.innerHTML = (S.length ? 'Only ' + S.length + ' closed ' + (S.length === 1 ? 'sale fits' : 'sales fit') : 'No closed sales fit') + ' this search in the last three years, too few for a fair median. ' + (co && !(now.c.location || {}).county ? '<a href="#" data-county="' + esc(co) + '">See all of ' + esc(co) + ' County</a>' : 'Try a wider area or fewer filters.'); return;
    }
    var row = [['Sold', num(S.length)]];
    if (k === 'all') { if (H1.length >= MIN) row.push(['Median home', money(price(H1))]); }
    if ((k === 'all' || k === 'land') && sized(L1).length >= MIN) row.push(['Land per acre', money(acre(sized(L1)))]);
    if (row.length === 1) row.push(['Median price', money(price(S))]);
    var days = S.filter(function (l) { return Number(l.mlsListDateL) > 0; }).map(function (l) { return Math.round((at(l) - l.mlsListDateL * 1000) / DAY); }).filter(function (d) { return d >= 0; });
    if (days.length) row.push(['Days to sell', num(Math.round(med(days)))]);
    cells(row); note.innerHTML = 'Closed MLS sales ' + span + ', every one of them listed below.<span class="isgr__def"> The median is the middle price. Days to sell run from listing to closing.</span>'; fit();
  }
  function rows(L, from, land) {
    if (land) L = sized(L);
    var d = new Date(), y = d.getFullYear(), out = [];
    function add(label, a, b) { if (from > a) return; var S = L.filter(function (l) { return at(l) >= a && at(l) < b; }); if (S.length >= 3) out.push([label, land ? acre(S) : price(S), S.length]); }
    for (var i = 4; i >= 0; i--) add(i ? String(y - i) : 'This year', Date.UTC(y - i, 0, 1), Date.UTC(y - i + 1, 0, 1));
    if (out.length < 3) { out = []; var q = Math.floor(d.getMonth() / 3), n = ['Jan to Mar', 'Apr to Jun', 'Jul to Sep', 'Oct to Dec'];
      for (var j = 5; j >= 0; j--) { var a = new Date(Date.UTC(y, (q - j) * 3, 1)), b = new Date(Date.UTC(y, (q - j + 1) * 3, 1)); add(n[Math.floor(a.getUTCMonth() / 3)] + ' ' + a.getUTCFullYear(), a.getTime(), b.getTime()); } }
    return out.length < 2 ? [] : out;
  }
  function charts(r) {
    var k = now.kind, sets = [], by = function (g) { return r.L.filter(function (l) { return group(l) === g; }); };
    if (k === 'all') sets = [['Median Home Price', rows(by('homes'), r.from)], ['Land Price Per Acre', rows(by('land'), r.from, 1)]]; else if (k === 'land') sets = [['Land Price Per Acre', rows(r.L, r.from, 1)]]; else sets = [['Median Price', rows(r.L, r.from)]];
    graphs = sets.filter(function (s) { return s[1].length; });
    /* too few sales for a yearly chart: the latest sales themselves stand in its place */
    if (!graphs.length && r.L.length) graphs = [['Latest Sales', r.L.slice().sort(function (x, y) { return at(y) - at(x); }).slice(0, 8).map(function (l) { return [l.streetAddress || l.city || 'Address not given', Number(l.soldPrice), new Date(at(l)).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })]; }), 1]];
    fit();
  }
  function chart(s) {
    if (s[2]) return '<section><h2 class="cb-title h2">' + s[0] + '</h2><div class="isgr__li" style="--k:' + s[1].length + '">' + s[1].map(function (x) { return '<div><b>' + esc(x[0]) + '</b><span>' + x[2] + '</span><em>' + money(x[1]) + '</em></div>'; }).join('') + '</div></section>';
    var top = Math.max.apply(null, s[1].map(function (x) { return x[1]; }));
    return '<section><h2 class="cb-title h2">' + s[0] + '</h2><div class="isgr__bars' + (s[1][0][0].length > 9 ? ' q' : '') + '">' + s[1].map(function (x) {
      return '<div class="isgr__bar" title="' + esc(x[0] + ': median ' + money(x[1]) + ', ' + num(x[2]) + ' sold') + '"><b>' + x[0] + '</b><span class="isgr__tr"><i style="width:calc((100% - 104px)*' + (x[1] / top).toFixed(3) + ')"></i><em>' + money(x[1]) + '</em></span><span>' + num(x[2]) + ' sold</span></div>';
    }).join('') + '</div></section>';
  }
  /* ---- the first screen is one finished picture at every size (Alex 2026-12-28: "Everything always above the fold needs to be a nice complete image").
     Computers: figures and charts on the left, the form on the right, both ending at the bottom of the window. Phones and upright tablets: figures, charts and
     one button to the form, which starts the next screen. A chart that does not fit whole goes below; it is never cut. ---- */
  var graphs = [], wide = 0, drawn = '';
  /* a window taller than the report: whole rows of sales fill the rest on computers, the whole form on tablets */
  function tallest(h, two, pic) {
    var f = $('.isgr__form'), top = $('.isgr__top'), c, card, gap, row, x;
    if (!two) { x = h - f.offsetHeight - Math.max(0, f.getBoundingClientRect().top - pic.getBoundingClientRect().bottom); return Math.min(x >= 620 ? x : h, 1100); }
    if (h <= 1000) return h;
    /* before the site restyles them (class isgx) the cards are taller: work with the finished size, so the page never jumps */
    c = [].filter.call(document.querySelectorAll('.lofty-house-item.isgx'), function (e) { return e.offsetHeight > 100; }).map(function (e) { return e.getBoundingClientRect(); });
    card = c.length ? c[0].height : (top.offsetWidth - 60) / 4 * .7 + 90; gap = c.length ? c[0].top - top.getBoundingClientRect().bottom : 104; row = card + 20; x = h + 12 - gap - card;
    while (x > 1000) x -= row;
    return Math.max(600, x);
  }
  function fit() {
    if (!host || !host.offsetWidth) return; var w = wide = W.innerWidth, two = w >= 1100, ph = !two, top = $('.isgr__top'), pic = $('.isgr__pic'), a = $('.isgr__a');
    var h = Math.round(W.innerHeight - (top.getBoundingClientRect().top + W.pageYOffset) - (ph ? 16 : 28)); if (h < 200) return; h = tallest(h, two, pic);
    host.style.setProperty('--h', h + 'px'); host.classList.toggle('tight', two && h < 440); host.classList.toggle('tall', two && h >= 600); host.classList.toggle('stack', two && h >= 780); host.classList.toggle('roomy', h >= (two ? 600 : 800)); host.classList.remove('slim', 'side', 'few'); pill();
    var gap = ph ? 18 : 24, room = h - a.offsetHeight - gap - (ph ? $('.isgr__go').offsetHeight + gap : 0), side = pic.offsetWidth >= 600, need = function (g) { return w < 768 ? 28 + g[1].length * 19 : 34 + g[1].length * 21; }, n = 0, used = 0, show = graphs;
    if (graphs[0] && graphs[0][2]) { n = Math.min(graphs[0][1].length, Math.floor((room - 34) / 46)); show = n > 0 ? [[graphs[0][0], graphs[0][1].slice(0, n), 1]] : []; n = show.length; }
    else if (side && ph && graphs.reduce(function (t, g) { return t + need(g) + 22; }, -22) <= room) { side = false; n = graphs.length; }
    else if (side) n = graphs.length && room >= Math.max.apply(null, graphs.map(need)) ? graphs.length : 0;
    else graphs.every(function (g) { used += need(g) + (n ? 18 : 0); if (used > room) return false; n++; return true; });
    var put_ = function (box, l) { box.hidden = !l.length; box.classList.toggle('two', l.length > 1); box.innerHTML = l.map(chart).join(''); }, key = [n, w, h, a.offsetHeight].join() + JSON.stringify(show); host.classList.toggle('side', ph && side); host.classList.toggle('few', !graphs.length || !!(ph && graphs[0][2] && n && show[0][1].length < 8 && a.offsetHeight + 40 + show[0][1].length * 60 + 34 + $('.isgr__form').offsetHeight <= h)); if (key === drawn) { host.classList.toggle('slim', $('.isgr__in').hidden); return; }
    for (;; n = side ? 0 : n - 1) { host.classList.toggle('slim', !n); put_($('.isgr__in'), show.slice(0, n)); put_($('.isgr__more'), show.slice(n)); if (!n || (two ? top : pic).offsetHeight <= h + 2) break; }
    drawn = key;
  }
  /* the phone's Map button floats over the cards it belongs to, never over the report */
  function pill() { if (host) H.classList.toggle('isg-rpttop', host.getBoundingClientRect().bottom > W.innerHeight - 40); }
  function report(c, me) {
    now.c = c; now.turn = me; if (!host) return; hero();
    var a = sales(c), mine_ = function () { return me === now.turn; }; host.classList.add('busy');
    a.now.then(function (r) { if (mine_()) { figures(r); host.classList.remove('busy'); } }).catch(function () { if (mine_()) { cells([]); $('.isgr__note').textContent = 'The sales figures could not be loaded just now. You can still sign up for the report.'; graphs = []; fit(); host.classList.remove('busy'); } });
    a.all.then(function (r) { if (mine_()) charts(r); }).catch(function () { });
  }

  var css = [
    '.isg-rptwait .lofty-page-title,.isg-rptwait .lofty-house-item{visibility:hidden!important}',
    '.isg-rpt .lofty-btn.save-search,.isg-rpt .isg-stsw,.isg-rpt .isg-stsw-row,.isg-rpt .isg-crumb{display:none!important}',
    'html.isg-rpt .lofty-listing-top .lofty-sort-filter{margin-left:auto!important}',
    'html.isg-rptnomap .lofty-result-listing.has-map>div:first-child{display:none!important}html.isg-rptnomap .lofty-result-listing.has-map>div:last-child{display:block!important;flex:1 1 100%!important;width:100%!important;max-width:none!important}',
    '#isg-rpt{box-sizing:border-box;padding:28px var(--isgr-r,var(--isgr-d,0px)) 28px var(--isgr-l,var(--isgr-d,0px));background:#fff;color:#000}#isg-rpt *{box-sizing:border-box}',
    '.isgr__top{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:56px;min-height:var(--h,0)}.isgr__pic,.isgr__form,.isgr__f{display:flex;flex-direction:column}.isgr__a{flex:0 0 auto}#isg-rpt .isgr__go{display:none}',
    '#isg-rpt .isg-kicker{margin:0!important;font-size:34px!important;letter-spacing:4px!important;line-height:1.2!important;color:#686672!important;text-transform:uppercase!important;text-align:left!important}',
    '#isg-rpt .isg-kicker a{color:inherit!important;text-decoration:none}#isg-rpt .isg-kicker a:hover,#isg-rpt .isg-kicker a:focus-visible{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}',
    '#isg-rpt h1.cb-title{margin:0 0 20px -3px!important;text-align:left!important}#isg-rpt h2.cb-title{margin:0 0 20px!important;text-align:left!important}',
    '.isgr__p{font:400 17px/1.7 Roboto,sans-serif;margin:0;color:#000;text-align:left;hyphens:none}',
    '.isgr__st{display:grid;grid-template-columns:repeat(var(--n,4),auto);justify-content:start;margin:32px 0 0;min-height:75px;transition:opacity .2s}',
    '.isgr__st div{padding:8px 26px;border-left:2.4px solid #000}.isgr__st div:first-child{border-left:0;padding-left:0}.isgr__st div:last-child{padding-right:0}',
    '.isgr__st span{display:block;font:500 12px/1.3 Roboto,sans-serif;letter-spacing:.11em;text-transform:uppercase;margin:0 0 10px;white-space:nowrap}',
    '.isgr__st b{display:block;font-family:Manrope,sans-serif;font-weight:700;font-size:32px;line-height:1.1;letter-spacing:1px}',
    '#isg-rpt .isgr__note{font:400 14px/1.6 Roboto,sans-serif;margin:16px 0 0!important;color:#000;min-height:45px;transition:opacity .2s}.isgr__note a{color:#000;text-decoration:underline;text-underline-offset:3px}',
    '.busy .isgr__st,.busy .isgr__note,.busy .isgr__yr{opacity:.35}.isgr__yr{transition:opacity .2s}',
    '.isgr__form{background:#eee;padding:32px 36px 36px}',
    '#isg-rpt .isgr__form h2{font-family:Manrope,sans-serif!important;font-size:30px!important;font-weight:800!important;letter-spacing:1px!important;line-height:1.2!important;text-transform:none!important;color:#000!important;margin:0 0 10px!important;text-align:left!important}',
    '.isgr__form .isgr__p{font-size:16px;line-height:1.6}',
    '.isgr__f{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:20px 0 0;flex:1 1 auto;align-content:space-between}',
    '.isgr__f label{display:block;margin:0;font:500 12px/1.3 Roboto,sans-serif;letter-spacing:.11em;text-transform:uppercase;color:#000}',
    '#isg-rpt .isgr__f input{display:block;width:100%;height:var(--in,48px);margin:7px 0 0;padding:0 14px;border:0;border-radius:0;background:#fff;box-shadow:none;outline:0;font:400 16px Roboto,sans-serif;letter-spacing:0;color:#000;-webkit-appearance:none;appearance:none}',
    '#isg-rpt .isgr__f input:focus-visible{box-shadow:inset 0 -2px 0 #0c0f24}#isg-rpt .isgr__f input.bad{box-shadow:inset 0 -3px 0 #b3261e}',
    '.isgr__er{grid-column:1/-1;font:400 14px/1.4 Roboto,sans-serif;color:#b3261e;margin:0}.isgr__er:empty{display:none}',
    '#isg-rpt .isgr__f .btn{grid-column:1/-1;width:100%;height:56px;margin:4px 0 0;padding:0!important;border:0!important;border-radius:0!important;background:#0c0f24!important;color:#fff!important;font-size:14px;display:flex;align-items:center;justify-content:center;text-align:center;cursor:pointer;-webkit-appearance:none;appearance:none}',
    '#isg-rpt .isgr__f .btn:hover,#isg-rpt .isgr__f .btn:focus-visible{background:#283362!important}#isg-rpt .isgr__f .btn:before,#isg-rpt .isgr__f .btn:after{display:none!important}',
    '#isg-rpt .isgr__f .isgr__hp{position:absolute;left:-9999px;width:1px}',
    '.isgr__yr{display:grid;grid-template-columns:minmax(0,1fr);gap:56px;margin:40px 0 0}.isgr__yr[hidden]{display:none}.isgr__yr.two{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#isg-rpt .isgr__more h2{font-size:30px!important}.isgr__bars{display:grid;gap:14px}',
    '.isgr__bar{display:grid;grid-template-columns:96px minmax(0,1fr) 84px;gap:16px;align-items:center;font:400 16px/1.3 Roboto,sans-serif}',
    '.isgr__bar>b{font:700 17px/1.2 Manrope,sans-serif}.isgr__bar>span:last-child{text-align:right;white-space:nowrap}',
    '.isgr__tr{display:flex;align-items:center;gap:12px;height:30px}.isgr__tr i{display:block;height:22px;background:#283362;border-radius:0 4px 4px 0;flex:0 0 auto}.isgr__tr em{font:700 17px/1 Manrope,sans-serif;font-style:normal;white-space:nowrap}',
    /* on a phone the map takes the whole screen: the report steps aside while it is open, and Type and Price share the row the switch had */
    'html.isg-rpt.lsp-on #isg-rpt{display:none}html.isg-rpt.lsp-on body .lofty-result-listing.has-map{margin-top:60px!important}',
    'html.isg-rpt.lsp-on body .site-map .lsp-type,html.isg-rpt.lsp-on body .site-map .lsp-price{width:calc((100vw - 2*var(--lsp-x) - 8px)/2)!important}html.isg-rpt.lsp-on body .site-map .lsp-type{left:0!important}html.isg-rpt.lsp-on body .site-map .lsp-price{left:calc((100vw - 2*var(--lsp-x) + 8px)/2)!important}',
    '.isgr__in{flex:1 1 auto;margin:24px 0 0;gap:36px}.isgr__in section{display:flex;flex-direction:column;min-height:0}.isgr__in .isgr__bars{flex:1 1 auto;gap:0;grid-auto-rows:1fr;max-height:320px}#isg-rpt .isgr__in h2{font-size:20px!important;margin:0 0 8px!important;line-height:1.3!important}.isgr__in .isgr__bar{grid-template-columns:76px minmax(0,1fr);gap:10px}.isgr__in .isgr__bar>b{font-size:15px;white-space:nowrap}.isgr__in .isgr__bar>span:last-child{display:none}.isgr__in .isgr__tr{height:100%;min-height:21px}.isgr__in .isgr__tr i{height:72%;min-height:15px;max-height:38px}.isgr__in .isgr__tr em{font-size:15px}',
    '.isgr__li{max-height:calc(var(--k)*var(--row,96px));flex:1 1 auto;display:grid;grid-auto-rows:minmax(46px,1fr);border-top:1px solid #000}.isgr__li div{display:grid;grid-template-columns:minmax(0,1fr) auto;align-content:center;column-gap:16px;border-bottom:1px solid #000}.isgr__li b{font:700 16px/1.25 Manrope,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.isgr__li span{grid-row:2;font:400 13px/1.3 Roboto,sans-serif}.isgr__li em{grid-column:2;grid-row:1/3;align-self:center;font:700 18px/1 Manrope,sans-serif}',
    '@media(max-width:1399px){.isgr__top{gap:36px}.isgr__st div{padding:8px 16px}.isgr__st b{font-size:26px}.isgr__form{padding:28px}#isg-rpt .isg-kicker{font-size:24px!important;letter-spacing:3px!important}.isgr__yr{gap:36px}}',
    /* computers: the fields grow with the window; with no room for a chart the figures take the space */
    '@media(min-width:1100px){#isg-rpt.stack .isgr__in.two{grid-template-columns:minmax(0,1fr)!important}#isg-rpt{--in:clamp(42px,calc((var(--h,0px) - 300px)/3),72px)}#isg-rpt.tall{--in:clamp(46px,calc((var(--h,0px) - 242px)/4 - 40px),64px)}.tall .isgr__f{grid-template-columns:minmax(0,1fr)}}',
    '@media(min-width:768px){#isg-rpt:not(.slim):not(.roomy) .isgr__lead{display:none}#isg-rpt.side .isgr__in.two{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}.slim .isgr__a{flex:1 1 auto;display:flex;flex-direction:column}.slim .isgr__st{margin:auto 0;padding:12px 0}.slim .isgr__st b{font-size:clamp(26px,2.7vw,46px)}.slim .isgr__st span{font-size:13px}.slim .isgr__st div{padding:12px clamp(14px,1.5vw,28px)}.slim .isgr__st div:first-child{padding-left:0}#isg-rpt.slim .isgr__note{font-size:16px;margin:0!important}}',
    '@media(min-width:1100px){.tight .isgr__form{padding:20px 26px 22px}#isg-rpt.tight .isgr__form h2{font-size:24px!important;margin-bottom:6px!important}.tight .isgr__form .isgr__p{font-size:14.5px;line-height:1.5}.tight .isgr__f{gap:9px 14px;margin-top:10px}#isg-rpt.tight{padding-top:18px}#isg-rpt.tight .isgr__f .btn{height:48px;margin-top:2px}#isg-rpt.tight .isgr__f input{height:40px;margin-top:5px}}',
    '@media(max-width:1099px){.isgr__top{display:block;min-height:0}.isgr__pic{min-height:var(--h,0)}.isgr__form{margin-top:34px}.isgr__in{padding-right:30px;gap:22px}.isgr__in.two{grid-template-columns:minmax(0,1fr)!important}.isgr__in .isgr__bars{max-height:none}#isg-rpt .isgr__note{min-height:0;padding-right:30px}',
    '#isg-rpt .isgr__go{display:flex;align-items:center;justify-content:center;width:100%;height:52px;flex:0 0 auto;margin:auto 0 0!important;padding:0!important;border:0!important;border-radius:0!important;background:#0c0f24!important;color:#fff!important;font-size:14px;-webkit-appearance:none;appearance:none}#isg-rpt .isgr__go:before,#isg-rpt .isgr__go:after{display:none!important}#isg-rpt.slim .isgr__go,#isg-rpt .isgr__in:not([hidden])+.isgr__go{margin-top:18px!important}#isg-rpt.few .isgr__pic{min-height:0}#isg-rpt.few .isgr__go{display:none}}',
    /* an upright tablet: the place box is too narrow for its two names, so it takes its own row */
    '@media(min-width:768px) and (max-width:1099px){.isgr__li{--row:180px}}@media(min-width:768px) and (max-width:991px){html.isg-rpt body .lofty-listing-search{flex-wrap:wrap;row-gap:10px}html.isg-rpt body .lofty-listing-search .location-suggestion{flex:1 1 100%;max-width:none;width:100%;margin-right:0}}',
    'html.isg-rpt.isg-rpttop:not(.lsp-on) .lofty-map-mobile-btn{display:none!important}html.isg-rpt.isg-menushut .sp-menu-mobile{box-shadow:none!important}',
    /* the open filters pane: Save Search and the count belong to a home search (Alex 2026-12-28), one button closes it on the report */
    'html.isg-rpt .lofty-mobile-search-wrapper .lofty-mobile-search-btn:not(.more-search){display:none!important}html.isg-rpt .lofty-mobile-search-wrapper{height:auto!important;padding:12px 15px 16px!important}html.isg-rpt .lofty-mobile-search-wrapper .more-search{font-size:0!important;height:52px!important;background:#0c0f24!important;border:0!important;border-radius:0!important;color:#fff!important;display:flex!important;align-items:center;justify-content:center}html.isg-rpt .lofty-mobile-search-wrapper .more-search i{display:none!important}html.isg-rpt .lofty-mobile-search-wrapper .more-search:after{content:"Show Report";font:500 14px/1 Roboto,sans-serif;letter-spacing:.12em;text-transform:uppercase}',
    '@media(max-width:600px){html.isg-rpt body #lofty-listing-search{padding-left:15px!important;padding-right:15px!important;box-sizing:border-box!important}html.isg-rpt body .lofty-listing-search .location-suggestion{flex:1 1 0!important;min-width:0!important;width:auto!important}}@media(max-width:767px){html.isg-rpt .lofty-listing-search .lofty-input-tags{flex-wrap:nowrap!important;overflow:hidden!important}html.isg-rpt .lofty-listing-search .lofty-suggestion-tag{flex:0 0 auto}html.isg-rpt .lofty-listing-search .lofty-search-input{min-width:0!important}#isg-rpt{padding-top:14px;padding-bottom:28px}#isg-rpt .isg-kicker{font-size:20px!important;letter-spacing:3.5px!important}#isg-rpt h1.cb-title{margin:0 0 0 -2px!important;font-size:min(40px,10.2vw)!important;letter-spacing:.125em!important;line-height:1.2!important}.isgr__p{font-size:16px;line-height:1.55}.isgr__lead,.isgr__def{display:none}.slim .isgr__a{flex:1 1 auto;display:flex;flex-direction:column}.slim .isgr__st{flex:1 1 auto;grid-auto-rows:minmax(0,1fr);max-height:220px}.slim .isgr__st div{display:flex;flex-direction:column;justify-content:center}.slim .isgr__st b{font-size:28px}',
    '.isgr__st{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:12px;gap:12px 0;min-height:0;padding-right:22px}.isgr__st div,.isgr__st div:first-child{padding:2px 0 2px 14px;border-left:2.4px solid #000}.isgr__st span{font-size:11px;letter-spacing:.08em;margin-bottom:5px}.isgr__st b{font-size:25px;letter-spacing:.3px}#isg-rpt .isgr__note{font-size:14px;line-height:1.45;margin-top:12px!important;min-height:0;padding-right:26px}',
    '.isgr__in{margin-top:18px;gap:18px;padding-right:26px}#isg-rpt .isgr__in h2{font-size:18px!important;margin-bottom:4px!important}.isgr__in.two{grid-template-columns:minmax(0,1fr)!important}.isgr__in .isgr__bar{grid-template-columns:72px minmax(0,1fr)}.isgr__in .isgr__bars{max-height:none}.isgr__in .isgr__tr{min-height:19px}.isgr__in .isgr__tr i{max-height:34px}',
    '.isgr__form{padding:24px 20px 26px}#isg-rpt .isgr__form h2{font-size:25px!important}.isgr__f{gap:12px;margin-top:16px}.isgr__f .w{grid-column:1/-1}',
    '.isgr__more{margin-top:34px;gap:32px}.isgr__more.two{grid-template-columns:minmax(0,1fr)!important}#isg-rpt .isgr__more h2{font-size:25px!important;margin-bottom:14px!important}.isgr__more .isgr__bar{grid-template-columns:78px minmax(0,1fr) 62px;gap:10px;font-size:14px}.isgr__bar>b,.isgr__tr em{font-size:15px}}',
    /* three-month labels ("Jul to Sep 2025") need a wider column than years, at every size */
    '#isg-rpt .q .isgr__bar{grid-template-columns:122px minmax(0,1fr) 84px}#isg-rpt .q .isgr__bar>b{font-size:14.5px;white-space:nowrap}#isg-rpt .isgr__in .q .isgr__bar{grid-template-columns:112px minmax(0,1fr)}#isg-rpt .isgr__in .q .isgr__bar>b{font-size:14px}@media(max-width:767px){#isg-rpt .isgr__more .q .isgr__bar{grid-template-columns:112px minmax(0,1fr) 62px}}',
    '@media(max-width:600px){#isg-rpt{--isgr-d:12px}}'
  ].join('');

  /* the report's edges are the cards' own edges, whatever the window */
  function edges() {
    if (!host) return; var pg = host.getBoundingClientRect(), r = null; ['.lofty-listing-top', '#lofty-listing-search'].some(function (s) { var t = D.querySelector(s); r = t && t.getBoundingClientRect(); return r && r.width >= 200; }); if (!r || r.width < 200) return;
    var w = H.clientWidth; /* never nearer than 12 px to the window's own edge */
    host.style.setProperty('--isgr-l', Math.max(0, 12 - pg.left, r.left - pg.left) + 'px'); host.style.setProperty('--isgr-r', Math.max(0, pg.right - w + 12, pg.right - r.right) + 'px');
  }
  function signup() {
    var f = $('form'), er = $('.isgr__er'), v = function (n) { return f.elements[n].value.trim(); };
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); if (v('website') || f.dataset.busy) return;
      var bad = [], em = v('email'), a = em.indexOf('@');
      if (!v('first')) bad.push('first'); if (!v('last')) bad.push('last'); if (a < 1 || em.indexOf('.', a) < a + 2 || em.indexOf(' ') > -1 || em.slice(-1) === '.') bad.push('email');
      ['first', 'last', 'email'].forEach(function (n) { f.elements[n].classList.toggle('bad', bad.indexOf(n) > -1); });
      if (bad.length) { er.textContent = bad[0] === 'email' ? 'Please check the email address.' : 'Please fill in your name.'; f.elements[bad[0]].focus(); return; }
      f.dataset.busy = 1; er.textContent = '';
      var fail = function () { delete f.dataset.busy; er.textContent = 'That did not go through. Please try again.'; }, area = now.place.area, type = WORD[now.kind][3], c = JSON.parse(JSON.stringify(now.c));
      var d = { kind: 'registration', formName: 'Market report: ' + area + ', ' + type, endpoint: '/isg/market-report', visitor: { firstName: v('first'), lastName: v('last'), account: em, phoneNumber: v('phone') },
        payload: { firstName: v('first'), lastName: v('last'), email: em, phone: v('phone'), question: 'Form: Market report sign-up; Area: ' + area + '; Type: ' + type, report: { place: now.place.name, area: area, type: now.kind, condition: c } } };
      D.dispatchEvent(new CustomEvent('isg:lead', { detail: d })); if (!d.sent) return fail();
      d.sent.then(function () {
        var b = $('.isgr__form'); b.innerHTML = '<div role="status" tabindex="-1" style="outline:0"><h2>You are signed up</h2><p class="isgr__p">We have your sign-up for the ' + esc(area) + ' report.</p></div>'; b.firstChild.focus({ preventScroll: true });
        if (W.innerWidth < 1100) b.scrollIntoView({ block: 'center' });
      }).catch(fail);
    });
  }
  /* the closed side menu casts no shadow on the page's right edge, as on /buyers/ */
  var mm = setInterval(function () { var m = D.querySelector('.sp-menu-mobile'); if (!m || !W.IntersectionObserver) return; clearInterval(mm); new IntersectionObserver(function (e) { H.classList.toggle('isg-menushut', !(e[e.length - 1].intersectionRatio > 0)); }, { threshold: [0, .01] }).observe(m); }, 200);
  function draw() {
    var bar = D.getElementById('lofty_filter_container'); if (host || !bar) return !!host;
    host = D.createElement('div'); host.id = 'isg-rpt';
    host.innerHTML = '<div class="isgr__top"><div class="isgr__pic"><div class="isgr__a"><p class="cb-title h2 isg-kicker"></p><h1 class="cb-title h1">Market Report</h1><p class="isgr__p isgr__lead"></p><div class="isgr__st"></div><p class="isgr__note"></p></div><div class="isgr__yr isgr__in" hidden></div><button type="button" class="btn btn-spark btn-spark--square isg-noarrow isgr__go">Email Me This Report</button></div>' +
      '<div class="isgr__form"><h2>Get this report by email</h2><p class="isgr__p isgr__ask"></p><form class="isgr__f" novalidate><label>First name<input name="first" autocomplete="given-name"></label><label>Last name<input name="last" autocomplete="family-name"></label><label class="w">Email<input name="email" type="email" inputmode="email" autocomplete="email"></label><label class="w">Phone (optional)<input name="phone" type="tel" autocomplete="tel"></label>' +
      '<input class="isgr__hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="isgr__er" role="alert"></p><button type="submit" class="btn btn-spark btn-spark--square isg-noarrow">Email Me the Report</button></form></div></div><div class="isgr__yr isgr__more" hidden></div>';
    bar.parentNode.insertBefore(host, bar); signup(); hero(); fit(); $('.isgr__go').addEventListener('click', function () { var y = $('.isgr__form').getBoundingClientRect().top + W.pageYOffset - 84; W.scrollTo({ top: y, behavior: 'smooth' }); });
    (function again(n) { edges(); if ((n < 12 || W.innerWidth >= 1100) && W.pageYOffset < 5) fit(); if (n < 40) setTimeout(function () { again(n + 1); }, n < 10 ? 300 : 1500); })(0); /* a slow phone draws the cards well after 4 seconds */ W.addEventListener('resize', function () { edges(); if (W.innerWidth !== wide || W.innerWidth >= 1100) fit(); }); W.addEventListener('scroll', pill, { passive: true }); pill();
    host.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-county]'); if (!a) return; e.preventDefault(); var c = JSON.parse(JSON.stringify(now.c)), n = a.getAttribute('data-county'); delete c.excludeLocation; c.location = { county: [n + ' County, WI', n + ', WI'] }; var q = new URLSearchParams(location.search); q.delete('in'); q.set('condition', JSON.stringify(c)); q.set('currPage', '1'); q.set('report', '1'); q.set('status', 'sold'); location.href = '/listing/?' + q.toString(); });
    if (now.turn) report(now.c, now.turn); return true;
  }

  /* ---- the count above the cards says what they are ---- */
  function name() {
    town(); draw(); show(); title(); if (!ready) return; /* the feed is down: the search's own count stays, it is not this report's */
    [].forEach.call(D.querySelectorAll('.lofty-page-title'), function (t) {
      var w = D.createTreeWalker(t, 4), n, all = []; while ((n = w.nextNode())) all.push(n);
      var s = all.map(function (x) { return x.nodeValue; }).join('').replace(/[ ]+/g, ' ').trim(), m = s.match(/^([0-9,]+) (.*?Propert(y|ies)|Sales? In This Report.)/i); if (!m) return;
      all.forEach(function (x, i) { var v = i ? '' : m[1] + (m[1] === '1' ? ' Sale' : ' Sales') + ' In This Report'; if (x.nodeValue !== v) x.nodeValue = v; });
    });
  }
  var st = D.createElement('style'); st.id = 'isg-rpt-css'; st.textContent = css; (D.head || H).appendChild(st);
  setTimeout(function () { H.classList.remove('isg-rptwait'); }, 15000);
  /* the report stays out of Google (Alex 2026-12-28: "this is not really a page I care to rank"), on the page itself too */
  if (!D.querySelector('meta[name="robots"][content*="noindex"]')) { var rb = D.createElement('meta'); rb.name = 'robots'; rb.content = 'noindex'; (D.head || H).appendChild(rb); }
  /* when the server does keep a link's utm_ tags in this cookie, client.js never replaces them, so an old card would hide the next one's: once read, they go. Card links carry isg_ names instead (fwd.html) */
  function untag() { D.cookie = '_af_lm_utm=; path=/; max-age=0'; }
  if (D.readyState === 'complete') untag(); else W.addEventListener('load', function () { setTimeout(untag, 500); });
  /* never on pagehide: that runs after the next page's answer has set its own cookie, and would delete the new card's tags */
  new MutationObserver(name).observe(H, { childList: true, subtree: true, characterData: true });
})();
