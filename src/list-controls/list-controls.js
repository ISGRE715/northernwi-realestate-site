/* THE LISTING CONTROLS of every clickable map: lakes, communities, and counties when they come (Alex 2026-12-25: "So lake map should have all the listing filters including
   for one like this where there are no active listings", "The rules for a community and the rules for a lake map should be basically identical when it comes to their display").
   The Area Map never has them: it shows what is around the place. Change a control here and every map gets it.
   isgHomeStore(cond)   the homes for sale and sold in one place, and the filters; the page's own two feeds, so nothing is asked for twice
     load()             reads both feeds once and gives back a promise
     all                every listing; a sold one has __sold
     pass(l)            is it on the map with the filters as they stand
     changed            called after every change
   isgListControls(parent, store, o)   the two menus along the bottom of a full screen map, or its lower left corner on a computer (o.desk)
     o.name, o.pick(l) a home was picked in the list, o.moved() a menu opened or closed
     gives back { el, close(), high() how much of the map an open menu covers, fill() } */
function isgHomeStore(cond) {
  var F = window.__afFeedCache = window.__afFeedCache || {}, me = { all: [], changed: function () {} }, job = null;
  var S = me.state = { active: true, held: true, sold: false, water: false, types: {}, price: [0, 0], beds: [0, 0], baths: [0, 0] };
  function feed(type) {
    var key = type + JSON.stringify(cond);
    if (!F[key]) F[key] = fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=' + encodeURIComponent('/search/realTimeListings') + '&condition=' + encodeURIComponent(JSON.stringify(cond)) +
      '&pageSize=100&page=1&currPage=1&listingSort=RELEVANCE&listingType=' + type + '&timezone=GMT-0500', { credentials: 'same-origin' }).then(function (r) { return r.json(); });
    return Promise.resolve(F[key]).then(function (j) { return j && j.data && j.data.listings || []; }).catch(function () { delete F[key]; me.short = true; return []; });
  }
  me.price = function (l) { return +(l.__sold && +l.soldPrice > 0 ? l.soldPrice : l.price) || 0; };
  me.kind = function (l) { return l.__sold ? 'sold' : /contingent|pending|contract|bump/i.test(l.listingStatus || '') ? 'held' : 'active'; };
  me.load = function () {
    if (job) return job; me.short = false;
    return job = Promise.all([feed('all-listing'), feed('sold-listing')]).then(function (q) {
      var had = {};
      me.all = q[0].filter(function (l) { return !/sold|closed/i.test(l.listingStatus || ''); })
        .concat(q[1].map(function (l) { return Object.assign({}, l, { __sold: true, listingStatus: /sold/i.test(l.listingStatus || '') ? l.listingStatus : 'Sold' }); }))
        .filter(function (l) { if (!+l.latitude || !+l.longitude || had[l.id]) return false; return had[l.id] = true; });
      kinds();
      if (me.short) job = null;   /* a feed that did not answer is asked again the next time the map opens */
      return me.all;
    });
  };
  function kinds() {
    var list = window.ISG && ISG.mapTypes ? ISG.mapTypes() : [];
    me.types = list.filter(function (t) { return t[0] !== 'waterfront' && me.all.some(t[2]); }); me.types.forEach(function (t) { if (S.types[t[0]] === undefined) S.types[t[0]] = true; });
    me.wet = list.filter(function (t) { return t[0] === 'waterfront' && me.all.some(t[2]); })[0];
  }
  /* a map that draws only some of what the search holds (a community's own lots) keeps just those */
  me.keep = function (f) { me.all = me.all.filter(f); kinds(); };
  function within(q, v, known) { return !q[0] && !q[1] || known && !(q[0] && v < q[0]) && !(q[1] && v > q[1]); }
  /* everything but the status */
  function fits(l) {
    if (me.types && me.types.length && !me.types.every(function (t) { return S.types[t[0]]; }) && !me.types.some(function (t) { return S.types[t[0]] && t[2](l); })) return false;
    if (S.water && me.wet && !me.wet[2](l)) return false;
    var p = me.price(l), b = +l.bedrooms, a = +l.bathrooms;
    return within(S.price, p, p > 0) && within(S.beds, b, b >= 0) && within(S.baths, a, a >= 0);
  }
  me.pass = function (l) { return S[me.kind(l)] && fits(l); };
  me.count = function (kind) { return me.all.filter(function (l) { return me.kind(l) === kind && fits(l); }).length; };
  /* how the map opens: homes for sale and under contract, sold ones off, nothing filtered */
  me.plain = function () { return S.active && S.held && !S.sold && !S.water && Object.keys(S.types).every(function (k) { return S.types[k]; }) && !S.price.concat(S.beds, S.baths).some(Boolean); };
  return me;
}
function isgListControls(parent, store, o) {
  var S = store.state, tabs = {}, now = '', rows = [], on = null, me = {};
  if (!document.getElementById('isg-lc-css')) { var st = document.createElement('style'); st.id = 'isg-lc-css'; st.textContent = LISTCSS; document.head.appendChild(st); }
  function el(tag, cls, p, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (p) p.appendChild(e); if (tag === 'button') e.type = 'button'; return e; }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function brief(n) { return '$' + (n >= 1e6 ? Math.round(n / 1e5) / 10 + 'M' : Math.round(n / 1e3) + 'K'); }
  var bar = me.el = el('div', 'isg-lc' + (o.desk ? ' is-desk' : ''), parent); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Homes on the map');
  function add(k, name) {
    var b = el('button', 'isg-lc__tab', bar, name), p = el('div', 'isg-lc__pn', bar); b.setAttribute('aria-expanded', 'false'); p.inert = true;
    b.addEventListener('click', function () { open(now === k ? '' : k); }); tabs[k] = { b: b, p: p };
  }
  add('list', 'For Sale'); add('filter', 'Filter');
  function open(k) {
    if (k === now) return; var a = document.activeElement; if (!k && a && a.tagName === 'INPUT' && bar.contains(a)) a.blur();
    now = k; Object.keys(tabs).forEach(function (q) { var t = tabs[q]; t.b.setAttribute('aria-expanded', q === k); t.p.classList.toggle('is-on', q === k); t.p.inert = q !== k; }); if (o.moved) o.moved(k);
  }
  me.close = function () { open(''); };
  me.open = function () { return now; };
  me.high = function () { return now ? tabs[now].p.offsetHeight : 0; };
  /* the first menu is named for what is on the map */
  function title() { tabs.list.b.textContent = S.sold ? S.active || S.held ? 'For Sale & Sold' : 'Sold' : 'For Sale'; bar.classList.toggle('is-set', !store.plain()); }
  function changed() { title(); fill(); marks(); store.changed(); }

  /* ---- the homes ---- */
  function fill() {
    var p = tabs.list.p, L = store.all.filter(store.pass).sort(function (a, b) { return !!a.__sold - !!b.__sold || (a.__sold ? String(b.soldDateStr || '').localeCompare(String(a.soldDateStr || '')) : store.price(b) - store.price(a)); });
    p.textContent = ''; rows = [];
    if (!L.length) {
      /* a place with nothing for sale still has its sold homes, one tap away */
      var none = !store.all.some(function (l) { return !l.__sold; }), sold = store.count('sold');
      el('div', 'isg-lc__no', p, !store.ready ? 'Loading' : none && !S.sold ? 'Nothing is for sale here right now.' : 'Nothing matches the filters.');
      if (store.ready && !S.sold && sold) { var go = el('button', 'isg-lc__go', p, 'Show sold homes (' + sold + ')'); go.addEventListener('click', function () { S.sold = true; changed(); }); }
      return;
    }
    L.forEach(function (l) {
      var b = el('button', 'isg-lc__r', p), s = el('span', '', b), fx, ac = +l.lotSize / 43560, t = String(l.listingStatus || '').trim(), day = l.__sold && /^(\d{4})-(\d\d)/.exec(l.soldDateStr || '');
      el('b', '', s, store.price(l) ? money(store.price(l)) : 'Price not listed'); fx = el('small', 'isg-facts', s);
      /* address, beds, baths and acres, each in a column of its own; every home wears its status in the map cards' own label. Both looks live in src/map-bar, shared with the town and county lists (Alex 2026-12-25) */
      [l.streetAddress || '', l.bedrooms > 0 ? l.bedrooms + ' bd' : '', l.bathrooms > 0 ? l.bathrooms + ' ba' : '', ac > 0 ? (ac >= 10 ? Math.round(ac) : Math.round(ac * 100) / 100) + ' ac' : ''].forEach(function (x) { el('span', '', fx, x); });
      if (l.__sold) el('em', 'isg-st is-sold', b, 'Sold' + (day ? ' ' + +day[2] + '/' + day[1] : '')); else if (store.kind(l) === 'held') el('em', 'isg-st is-held', b, /active/i.test(t) || !t ? 'Contingent' : t);
      else el('em', 'isg-st', b, /coming/i.test(t) ? 'Coming Soon' : 'Active');
      if (on && on === l.id) b.classList.add('is-on');
      b.addEventListener('click', function () { me.light(l); o.pick(l); }); rows.push([l, b]);
    });
  }
  /* show: the home was picked on the map, so an open list brings its row into view */
  me.light = function (l, show) {
    on = l && l.id;
    rows.forEach(function (r) {
      var b = r[1], mine = !!l && r[0].id === l.id, p = b.closest('.isg-lc__pn'); b.classList.toggle('is-on', mine);
      if (!mine || !show || !p || !p.classList.contains('is-on')) return;
      var q = b.getBoundingClientRect(), c = p.getBoundingClientRect(); if (q.top < c.top || q.bottom > c.bottom) p.scrollTop += (q.top + q.bottom - c.top - c.bottom) / 2;
    });
  };

  /* ---- the filters: the same ones, steps and words as the listings map has ---- */
  var checks = [], RANGE = { price: ['Price', [0, 25e3, 5e4, 75e3, 1e5, 15e4, 2e5, 25e4, 3e5, 4e5, 5e5, 75e4, 1e6, 15e5, 2e6, 0], brief], beds: ['Beds', [0, 1, 2, 3, 4, 5, 6, 0], String], baths: ['Baths', [0, 1, 2, 3, 4, 5, 0], String] };
  function read(k, t) {
    t = String(t || '').toLowerCase().replace(/[$, ]/g, ''); if (k !== 'price') return Math.max(0, parseInt(t, 10) || 0);
    var by = /k$/.test(t) ? 1e3 : /m$/.test(t) ? 1e6 : 1, n = parseFloat(t); return n > 0 ? Math.round(n * by) : 0;
  }
  function check(p, name, get, set, dot, kind) {
    var b = el('button', 'isg-lc__ck', p), i = el('i', dot ? 'is-dot ' + dot : '', b); b.setAttribute('role', 'checkbox'); i.setAttribute('aria-hidden', 'true'); el('span', '', b, name); var n = kind && el('em', '', b);
    b.addEventListener('click', function () { set(); changed(); }); checks.push(function () { b.setAttribute('aria-checked', !!get()); if (n) n.textContent = store.count(kind); });
  }
  function marks() { checks.forEach(function (f) { f(); }); }
  function range(p, k) {
    var R = RANGE[k], v = R[1], T = v.length - 1, low = R[0].toLowerCase(); el('h5', '', p, R[0]);
    var r = el('div', 'isg-lc__rg', p), fillIn = el('span', '', r), line = el('div', 'isg-lc__tx', p), ends = [0, 1].map(function (e) {
      var q = el('input', '', r); q.type = 'range'; q.min = 0; q.max = T; q.step = 1; q.value = e ? T : 0; q.setAttribute('aria-label', (e ? 'Maximum ' : 'Minimum ') + low); return q;
    }), text = [0, 1].map(function (e) { if (e) el('span', '', line, 'to'); var q = el('input', '', line); q.type = 'text'; if (k !== 'price') q.inputMode = 'numeric'; q.placeholder = e ? 'No max' : 'No min'; q.setAttribute('aria-label', (e ? 'Maximum ' : 'Minimum ') + low); return q; });
    function near(n, e) { if (!n) return e ? T : 0; var b = 1; for (var a = 1; a < T; a++) if (Math.abs(v[a] - n) < Math.abs(v[b] - n)) b = a; return b; }
    function show() { var a = +ends[0].value, b = +ends[1].value; fillIn.style.left = a / T * 100 + '%'; fillIn.style.width = (b - a) / T * 100 + '%'; [0, 1].forEach(function (e) { text[e].value = S[k][e] ? R[2](S[k][e]) : ''; }); }
    checks.push(function () { [0, 1].forEach(function (e) { if (ends[e] !== document.activeElement) ends[e].value = near(S[k][e], e); }); show(); });
    ends.forEach(function (q, e) {
      function slid() { if (+ends[1].value < 1) ends[1].value = 1; if (+ends[0].value > +ends[1].value) q.value = ends[1 - e].value; S[k] = [+ends[0].value ? v[+ends[0].value] : 0, +ends[1].value < T ? v[+ends[1].value] : 0]; show(); }
      q.addEventListener('input', slid); q.addEventListener('change', function () { slid(); changed(); });
    });
    text.forEach(function (q, e) {
      q.addEventListener('change', function () { S[k][e] = read(k, q.value); if (S[k][0] && S[k][1] && S[k][0] > S[k][1]) S[k].reverse(); ends[0].value = near(S[k][0], 0); ends[1].value = near(S[k][1], 1); changed(); });
      q.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); q.blur(); } });
    });
  }
  function build() {
    var p = tabs.filter.p; p.textContent = ''; checks = []; el('h5', '', p, 'Status');
    [['active', 'For sale', 'is-for'], ['held', 'Contingent or pending', 'is-held'], ['sold', 'Sold', 'is-sold']].forEach(function (q) { check(p, q[1], function () { return S[q[0]]; }, function () { S[q[0]] = !S[q[0]]; }, q[2], q[0]); });
    var types = store.types || [];
    if (types.length > 1 || store.wet) el('h5', '', p, 'Property type');
    if (types.length > 1) types.forEach(function (t) { check(p, t[1], function () { return S.types[t[0]]; }, function () { /* the last one stays on */ if (S.types[t[0]] && types.filter(function (q) { return S.types[q[0]]; }).length === 1) return; S.types[t[0]] = !S.types[t[0]]; }); });
    if (store.wet) check(p, 'Waterfront only', function () { return S.water; }, function () { S.water = !S.water; });
    ['price', 'beds', 'baths'].forEach(function (k) { range(p, k); }); marks();
  }
  me.fill = function () { title(); fill(); build(); };
  bar.addEventListener('keydown', function (e) { if (e.key === 'Escape' && now) { e.stopPropagation(); var b = tabs[now].b; open(''); b.focus(); } });
  /* a slide in a menu is the menu's own; the map under it never hears of it */
  ['pointerdown', 'wheel', 'touchstart', 'click', 'dblclick'].forEach(function (n) { bar.addEventListener(n, function (e) { e.stopPropagation(); }, { passive: true }); });
  me.fill(); store.load().then(function () { store.ready = true; me.fill(); });
  return me;
}
