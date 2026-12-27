/* isg-team: Our Sales and our listings, on the site's one search page (/listing/ with team=1).
   Alex 2026-12-26: "Our-sales needs to follow the /listing/ design 1:1 up to including the switch to active to see our active team listings".
   Nothing here draws a page. The search app asks for listings; this narrows what it asks for to the team's, so every tool on the page
   (filters, sort, pages, map, draw, switch, the phone layout) is the search page's own.
   Sold: buyers/sold.json, written daily, is the list. This site's feed carries most of those sales; the rest (RANWW) come from the file.
   For sale: the feed ranks the team's own listings first; the ones whose listing agent or co-agent is on the team.
   Loads in the Head box right before isg-long-search, so it sees each request last, after the other blocks have changed it. No backslashes. */
(function () {
  if (window.__isgTeam || !/^[/]listing[/]?$/.test(location.pathname) || new URLSearchParams(location.search).get('team') !== '1') return;
  window.__isgTeam = 1;
  var D = document, SOLD = new URLSearchParams(location.search).get('status') === 'sold', FORM = 'application/x-www-form-urlencoded; charset=UTF-8';
  var FILE = 'https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@main/buyers/sold.json';
  var X = XMLHttpRequest.prototype, xo = X.open, xs = X.send, xa = X.abort, nf = window.fetch;
  function get(k) { return Object.getOwnPropertyDescriptor(X, k); }
  function each(o, f) { Object.keys(o).forEach(function (k) { f(k, o[k]); }); }

  /* ---- what is ours ---- */
  var file = null, active = null, near = {};
  function load() {
    if (!file) file = nf(FILE).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return nf(FILE + '?r=1').then(function (r) { return r.json(); }); }).then(function (f) {
      f.sales.forEach(function (s) { s.mlsOrg = s.mlsOrg || { id: s.mlsOrgId }; }); return f; /* the search app draws no map dots at all when one home lacks this */
    });
    return file;
  }
  function post(p) { var q = new URLSearchParams(); each(p, function (k, v) { q.set(k, v); }); return nf('/wp-admin/admin-ajax.php?action=lofty_idx_api', { method: 'POST', headers: { 'Content-Type': FORM }, body: q.toString(), credentials: 'same-origin' }).then(function (r) { return r.json(); }); }
  function base(o) { return Object.assign({ action: 'lofty_idx_api', path: '/search/realTimeListings', page: '1', currPage: '1', pageSize: '100', listingSort: 'RELEVANCE', listingType: 'all-listing', timezone: 'GMT-0600' }, o); }
  function listed() {
    if (!active) active = Promise.all([load(), post(base({ condition: '{"location":{"state":["WI"]}}' }))]).then(function (a) {
      var team = (a[0].team || []).map(String), l = ((a[1].data || {}).listings || []).filter(function (h) { return team.indexOf(String(h.agentId)) >= 0 || team.indexOf(String(h.coAgentId)) >= 0; });
      l.forEach(function (h) { near[h.id] = h; }); return l.map(function (h) { return h.mlsListingId; });
    });
    return active;
  }
  if (SOLD) load(); else listed().catch(function () {});

  /* ---- the search page's own filters, read against our sales the way the feed reads them (checked by count 2026-12-26) ---- */
  function range(v, n) { var p = String(v).split(','), lo = parseFloat(p[0]), hi = parseFloat(p[1]); return (isNaN(lo) || n >= lo) && (isNaN(hi) || n <= hi) && n >= 0; }
  function has(list, s) { return [].concat(list).some(function (v) { return String(v).toLowerCase() === String(s).toLowerCase(); }); }
  function inside(ring, s) {
    var y = +s.latitude, x = +s.longitude, c = false;
    for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) { var a = ring[i], b = ring[j]; if ((+a.lat > y) !== (+b.lat > y) && x < (b.lng - a.lng) * (y - a.lat) / (b.lat - a.lat) + +a.lng) c = !c; }
    return c;
  }
  /* a drawn shape goes to the server and comes back as a short name; the server gives the shape back for the name */
  var RING = {}; function ring(k) { if (typeof k !== 'string') return k; return RING[k]; }
  function shape(c) {
    var k = c.location && c.location.mapPath; if (typeof k !== 'string' || !k || RING[k]) return Promise.resolve();
    return nf(AJAX + '&path=' + encodeURIComponent('/search/mapPath') + '&regionId=' + encodeURIComponent(k), { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) { var l = j.data && j.data.pointList; if (l && l.length) RING[k] = l; }).catch(function () { });
  }
  function radius(v) { try { v = typeof v === 'string' ? JSON.parse(v) : v; return v && v.originPoint && +v.radius ? v : null; } catch (e) { return null; } }
  function miles(a, s) { var q = Math.PI / 180, x = Math.pow(Math.sin((s.latitude - a.lat) * q / 2), 2) + Math.cos(a.lat * q) * Math.cos(s.latitude * q) * Math.pow(Math.sin((s.longitude - a.lng) * q / 2), 2); return 7917.6 * Math.asin(Math.sqrt(x)); }
  var PLACE = {
    state: function (v, s) { return has(v, s.state); }, zipCode: function (v, s) { return has(v, s.zipCode); }, city: function (v, s) { return has(v, s.city + ', ' + s.state); },
    county: function (v, s) { var c = String(s.county).replace(/ County$/i, ''); return has(v, c + ', ' + s.state) || has(v, c + ' County, ' + s.state); },
    streetAddress: function (v, s) { return [].concat(v).some(function (t) { return String(t).toLowerCase().indexOf(String(s.streetAddress).toLowerCase()) >= 0; }); },
    mapPath: function (v, s) { return inside(ring(v), s); },
    mapRadius: function (v, s) { return [].concat(v).some(function (t) { t = radius(t); return miles(t.originPoint, s) <= t.radius * (/^k/i.test(t.unit) ? .621371 : 1); }); }
  };
  var TEST = {
    price: function (v, s) { return range(v, +s.price); }, beds: function (v, s) { return range(v, s.bedrooms); }, baths: function (v, s) { return range(v, s.bathrooms); },
    sqFt: function (v, s) { return range(v, s.sqft); }, lotSize: function (v, s) { return range(v, s.lotSize); },
    propertyType: function (v, s) { return String(s.propertyType).split(',').some(function (t) { return has(v, t.trim()); }); },
    mlsListingId: function (v, s) { return has(v, s.mlsListingId); }
  };
  function empty(v) { return v === null || v === undefined || v === '' || v === ',' || (typeof v === 'object' && !Object.keys(v).length); }
  /* true or false, or null when our file can't answer (keyword, water, a stored shape): the feed is asked instead */
  function fits(c, s) {
    var yes = true, sure = true;
    each(c, function (k, v) {
      if (empty(v)) return;
      if (k === 'location') {
        var any = false, some = false; each(v, function (p, t) { if (empty(t) || p === 'state') return; some = true; if (!PLACE[p] || (p === 'mapPath' && !(ring(t) && typeof ring(t)[0] === 'object')) || (p === 'mapRadius' && ![].concat(t).every(radius))) sure = false; else if (PLACE[p](t, s)) any = true; });
        if (some ? !any : v.state && !PLACE.state(v.state, s)) yes = false;
      } else if (!TEST[k]) sure = false; else if (!TEST[k](v, s)) yes = false;
    });
    return sure ? yes : null;
  }
  var asked = {};
  function ours(c) {
    return Promise.all([load(), shape(c)]).then(function (a) {
      var f = a[0], all = f.sales; if (all.length && fits(c, all[0]) !== null) return all.filter(function (s) { return fits(c, s); });
      var k = JSON.stringify(c);
      if (!asked[k]) asked[k] = post(base({ listingType: 'sold-listing', pageSize: '200', condition: JSON.stringify(Object.assign({}, c, { mlsListingId: all.map(function (s) { return s.mlsListingId; }) })) })).then(function (r) { return ((r.data || {}).listings || []).map(function (h) { return h.id; }); });
      return asked[k].then(function (ids) { return all.filter(function (s) { return ids.indexOf(s.id) >= 0; }); });
    });
  }
  var SORT = { PRICE_DESC: ['price', -1], PRICE_ASC: ['price', 1], BEDROOMS_DESC: ['bedrooms', -1], BATHS_DESC: ['bathrooms', -1], SQFT_DESC: ['sqft', -1] };
  function order(l, how) {
    var by = SORT[how]; return l.slice().sort(function (a, b) { return (by && (a[by[0]] - b[by[0]]) * by[1]) || (a.soldDateStr < b.soldDateStr ? 1 : a.soldDateStr > b.soldDateStr ? -1 : 0); });
  }

  /* year built and list date are not in our file: the feed ranks the sales it has, the rest follow by sale date */
  var ranks = {};
  function ranked(l, how) {
    var o = order(l, how); if (how !== 'BUILT_YEAR_DESC' && how !== 'MLS_LIST_DATE_L_DESC') return o;
    if (!ranks[how]) ranks[how] = load().then(function (f) { return post(base({ listingType: 'sold-listing', pageSize: '200', listingSort: how, condition: JSON.stringify({ mlsListingId: f.sales.map(function (s) { return s.mlsListingId; }) }) })); }).then(function (r) { return ((r.data || {}).listings || []).map(function (h) { return h.id; }); });
    return ranks[how].then(function (ids) { var at = function (s) { var i = ids.indexOf(s.id); return i < 0 ? 1e6 : i; }; return o.sort(function (a, b) { return at(a) - at(b); }); }).catch(function () { return o; });
  }

  /* a card for a sale the feed doesn't carry; the site's own card is drawn over it like over every other */
  function card(s) {
    var b = D.createElement('div'), e = D.createElement('div'); e.className = 'lofty-house-item lofty-reset-style'; e.setAttribute('house-id', s.id);
    e.innerHTML = '<div class="lofty-house-img"><a><img alt=""></a></div><p class="lofty-item-price"></p><p class="lofty-item-address"><a></a></p>';
    [].forEach.call(e.querySelectorAll('a'), function (a) { a.setAttribute('href', s.detailUrl); }); e.querySelector('img').setAttribute('src', s.previewPicture);
    e.querySelector('.lofty-item-price').textContent = '$' + Number(s.soldPrice || s.price).toLocaleString('en-US'); e.querySelectorAll('a')[1].textContent = s.streetAddress + ', ' + s.city + ', ' + s.state + ' ' + s.zipCode;
    b.appendChild(e); return b.innerHTML;
  }

  /* ---- one request in: what to send in its place, and what to make of the answer ---- */
  /* the page arrives with other people's homes already in it: they and their count stay out of sight until ours are in */
  var H = D.documentElement, ready = null, hold = D.createElement('style');
  /* a saved search would hold the whole state, not the team's homes: no Save Search here */
  hold.textContent = '.isg-teamwait .lofty-page-title,.isg-teamwait .lofty-house-item{visibility:hidden!important}.lofty-btn.save-search{display:none!important}'; H.classList.add('isg-teamwait'); (D.head || H).appendChild(hold);
  function got(l) { ready = { ids: l.map(function (h) { return String(h.id); }) }; }
  function show() {
    if (!ready || !H.classList.contains('isg-teamwait')) return; var e = [].slice.call(D.querySelectorAll('.lofty-house-item'));
    if (e.length !== ready.ids.length || e.some(function (x) { return ready.ids.indexOf(x.getAttribute('house-id')) < 0; })) return; H.classList.remove('isg-teamwait');
  }
  /* new dots stay blank until the map next redraws itself: after each map answer, move it by a hair until they are drawn */
  var waking = 0;
  function wake() {
    clearInterval(waking); var n = 0, s = 1;
    waking = setInterval(function () {
      var m = window.__lsp && window.__lsp.map && window.__lsp.map(); if (++n > 24) return clearInterval(waking); if (!m || !D.querySelector('.marker-dom:empty')) return;
      var c = m.getCenter(); s = -s; m.setCenter({ lat: c.lat + s * (n > 6 ? 1.4 : .1) / Math.pow(2, m.getZoom()), lng: c.lng }, false);
    }, 200);
  }
  var WIDE = '47.5,-93.5,42,-86';
  function plan(p) {
    var c = {}; try { c = JSON.parse(p.condition || '{}') || {}; } catch (e) { }
    if (SOLD) p = Object.assign({}, p, { listingType: 'sold-listing' }); /* whichever block sees the request first */
    if (!SOLD) return listed().catch(function () { return []; }).then(function (ids) {
      return { p: Object.assign({}, p, { condition: JSON.stringify(Object.assign({}, c, { mlsListingId: ids.length ? ids : ['0'] })) }, p.rect ? { rect: WIDE } : {}), fix: function (j) { if (p.mapSearch === 'true') wake(); else if (j && j.data) got(j.data.listings || []); return j; } };
    });
    return ours(c).catch(function () { return []; }).then(function (l) { return p.mapSearch === 'true' ? l : ranked(l, p.listingSort); }).then(function (l) {
      var map = p.mapSearch === 'true', size = +p.pageSize || 12, page = +p.currPage || +p.page || 1, some;
      if (map) {
        /* every one of them, not only the ones in view: the map asks before it moves to a drawn shape, and never again after a drag */
        some = l.filter(function (s) { return +s.latitude && +s.longitude; });
      } else some = l.slice((page - 1) * size, page * size);
      /* the map draws from our file; one home is asked for, so its answer keeps the feed's own shape */
      var ids = (map ? some.slice(0, 1) : some).map(function (s) { return s.mlsListingId; });
      return {
        p: Object.assign({}, p, { condition: JSON.stringify({ mlsListingId: ids.length ? ids : ['0'] }), listingSort: 'RELEVANCE' }, map ? (p.rect ? { rect: WIDE } : {}) : { page: '1', currPage: '1' }),
        fix: function (j) {
          var d = j && j.data; if (!d) return j;
          if (map) { wake(); d.house = some; d.aggregation = []; d.counts = d.currentCount = some.length; return j; }
          var full = {}, html = {}, box = D.implementation.createHTMLDocument('').createElement('div');
          (d.listings || []).forEach(function (h) { full[h.id] = h; }); box.innerHTML = d.html || '';
          [].forEach.call(box.querySelectorAll('[house-id]'), function (e) { html[e.getAttribute('house-id')] = e.outerHTML; });
          d.listings = some.map(function (s) { return full[s.id] || s; });
          if (typeof d.html === 'string' && some.length) d.html = some.map(function (s) { return html[s.id] || card(s); }).join('');
          d.counts = l.length; d.totalPage = Math.ceil(l.length / size); d.currentCount = some.length; got(d.listings); return j;
        }
      };
    });
  }

  /* ---- the search app's calls, and the other blocks' ---- */
  function read(q) { var o = {}; new URLSearchParams(q).forEach(function (v, k) { o[k] = v; }); return o; }
  function form(o) { var q = new URLSearchParams(); each(o, function (k, v) { q.set(k, v); }); return q.toString(); }
  function call(u) { u = String(u); return u.indexOf('action=lofty_idx_api') > 0 || (u.indexOf('admin-ajax.php') > 0 && u.indexOf('action=') < 0); }
  function wants(o) { return o.action === 'lofty_idx_api' && o.path === '/search/realTimeListings'; }
  var AJAX = '/wp-admin/admin-ajax.php?action=lofty_idx_api';
  X.open = function (m, u) {
    this.__tq = null; this.__tf = null; this.__tx = 0; this.__tb = null;
    if (call(u)) {
      var o = read(String(u).split('?')[1] || '');
      if (/^get$/i.test(m) && wants(o)) { this.__tq = o; this.__tg = 1; var a = [].slice.call(arguments); a[0] = 'POST'; a[1] = AJAX; return xo.apply(this, a); }
      if (/^post$/i.test(m)) { this.__tq = o; this.__tg = 0; }
      if (o.path === '/search/mapPath') { var x = this; x.addEventListener('load', function () { try { var d = JSON.parse(x.responseText).data; if (d.regionId && x.__tb) RING[d.regionId] = JSON.parse(x.__tb).mapPointList; } catch (e) { } }); }
    }
    return xo.apply(this, arguments);
  };
  X.send = function (b) {
    var x = this, o = x.__tq; if (!o) return xs.apply(x, arguments);
    /* a GET's body is never sent, and the search app does pass one */
    if (!x.__tg && b && (typeof b === 'string' || b instanceof URLSearchParams)) o = Object.assign({}, o, read(b));
    if (o.path === '/search/mapPath' && typeof b === 'string') x.__tb = b;
    if (!wants(o)) return xs.apply(x, arguments);
    if (x.__tg) x.setRequestHeader('Content-Type', FORM);
    plan(o).then(function (t) { if (x.__tx) return; x.__tf = t.fix; xs.call(x, form(t.p)); });
  };
  X.abort = function () { this.__tx = 1; return xa.apply(this, arguments); };
  ['responseText', 'response'].forEach(function (k) {
    var d = get(k); Object.defineProperty(X, k, {
      configurable: true, enumerable: true, get: function () {
        var r = d.get.call(this); if (!this.__tf || this.readyState !== 4 || !r) return r;
        var c = this.__tc && this.__tc.f === this.__tf ? this.__tc : (this.__tc = { f: this.__tf });
        if (k in c) return c[k];
        try { c[k] = typeof r === 'string' ? JSON.stringify(this.__tf(JSON.parse(r))) : this.responseType === 'json' ? this.__tf(r) : r; } catch (e) { c[k] = r; }
        return c[k];
      }
    });
  });
  window.fetch = function (i, n) {
    if (typeof i !== 'string' || !call(i)) return nf.apply(this, arguments);
    var o = read(i.split('?')[1] || ''), b = n && n.body; if (typeof b === 'string' || b instanceof URLSearchParams) Object.assign(o, read(b));
    if (!wants(o)) return nf.apply(this, arguments);
    return plan(o).then(function (t) { return post(t.p).then(function (j) { return new Response(JSON.stringify(t.fix(j)), { status: 200, headers: { 'Content-Type': 'application/json' } }); }); });
  };

  /* ---- the address keeps team=1, and so does the page's own switch ---- */
  ['pushState', 'replaceState'].forEach(function (k) { var f = history[k]; history[k] = function (s, t, u) { if (typeof u === 'string' && !/[?&]team=1/.test(u)) u += (u.indexOf('?') < 0 ? '?' : '&') + 'team=1'; return f.call(this, s, t, u); }; });
  var first = {}; try { first = JSON.parse(new URLSearchParams(location.search).get('condition') || '{}') || {}; } catch (e) { }
  window.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.isg-stsw,.isg-stsw-map')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var c = new URLSearchParams(location.search), q = new URLSearchParams(), k = {}; try { k = JSON.parse(c.get('condition') || '{}'); } catch (x) { }
    if (k.location && typeof k.location.mapPath === 'string' && first.location && Array.isArray(first.location.mapPath)) k.location.mapPath = first.location.mapPath;
    q.set('team', '1'); if (!SOLD) q.set('status', 'sold'); q.set('condition', JSON.stringify(k));
    ['listingSort', 'hideMap'].forEach(function (n) { if (c.get(n) !== null) q.set(n, c.get(n)); });
    location.href = '/listing/?' + q.toString();
  }, true);

  /* ---- the count above the cards says whose they are ---- */
  function name() {
    show();
    [].forEach.call(D.querySelectorAll('.lofty-page-title'), function (t) {
      var w = D.createTreeWalker(t, 4), n, all = []; while ((n = w.nextNode())) all.push(n);
      var s = all.map(function (x) { return x.nodeValue; }).join('').replace(/[ ]+/g, ' ').trim(), m = s.match(/^([0-9,]+) .*?Propert(y|ies)[^]*?( In (.+))?$/i); if (!m || / Our Team/.test(s)) return;
      var one = m[1] === '1', at = m[4] && m[4] !== 'WI' ? ' In ' + m[4] : '';
      all.forEach(function (x, i) { var v = i ? '' : m[1] + (one ? ' Property ' : ' Properties ') + (SOLD ? 'Sold' : 'Listed') + ' By Our Team' + at; if (x.nodeValue !== v) x.nodeValue = v; });
    });
    var h = (SOLD ? 'Our Sales' : 'Our Listings') + ' | northernwi.realestate'; if (D.title !== h) D.title = h;
  }

  /* ---- a computer opens on our homes too (phones do this for any whole state search) ---- */
  function fit() {
    var k = Object.keys(first.location || {}).filter(function (x) { return !empty(first.location[x]); }), n = 0;
    if (window.matchMedia('(max-width: 991px)').matches || k.some(function (x) { return x !== 'state'; })) return;
    var own = SOLD ? ours(first) : listed().then(function () { return Object.keys(near).map(function (i) { return near[i]; }); });
    own.then(function (l) {
      l = l.filter(function (s) { return +s.latitude && +s.longitude; }); if (!l.length) return;
      var t = setInterval(function () {
        var m = window.__lsp && window.__lsp.map && window.__lsp.map(), b = D.querySelector('.site-map .map-box'); if (++n > 80) clearInterval(t); if (!m || !b || b.getBoundingClientRect().width < 50) return; clearInterval(t);
        var r = b.getBoundingClientRect(), my = function (v) { return (1 - Math.log(Math.tan(v * Math.PI / 180) + 1 / Math.cos(v * Math.PI / 180)) / Math.PI) / 2; };
        /* a stray home far from the rest does not decide the view */
        var span = function (f) { var v = l.map(function (s) { return +s[f]; }).sort(function (a, b) { return a - b; }), at = function (q) { return v[Math.min(v.length - 1, Math.floor(v.length * q))]; }, lo = at(.1), hi = at(.9), out = Math.max((hi - lo) * .7, .05); v = v.filter(function (x) { return x >= lo - out && x <= hi + out; }); return [v[0], v[v.length - 1]]; };
        if (l.length < 12) span = function (f) { var v = l.map(function (s) { return +s[f]; }); return [Math.min.apply(0, v), Math.max.apply(0, v)]; };
        var la = span('latitude'), lo = span('longitude');
        var z = Math.min(Math.log((r.width - 80) / 256 / Math.max((lo[1] - lo[0]) / 360, 1e-7)) / Math.LN2, Math.log((r.height - 160) / 256 / Math.max(my(la[0]) - my(la[1]), 1e-7)) / Math.LN2, 13);
        m.getViewModel().setLookAtData({ position: { lat: (la[0] + la[1]) / 2, lng: (lo[0] + lo[1]) / 2 }, zoom: z }, false);
      }, 100);
    }).catch(function () { });
  }
  function start() { name(); new MutationObserver(name).observe(D.body, { childList: true, subtree: true, characterData: true }); fit(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  window.__isgTeamTest = { fits: fits, order: order, plan: plan };
})();
