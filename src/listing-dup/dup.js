/* ISG: "This may be a duplicate listing" on listing pages of both sites (Alex 2026-12-23). When the same property is for sale
   under a second MLS number, the page says so beside the status, marks each detail that differs with what the other listing says, and
   links to the other listing. MLS values are never touched: everything here is added beside them and names its source.
   If anything fails to load, the page stays as it was. */
(function () {
  if (!/^[/]listing-detail[/]/.test(location.pathname) || window.isgDup) return;
  window.isgDup = 1;
  var IDX = /^idx[.]/.test(location.hostname), ID = (location.pathname.match(/listing-detail[/]([0-9]+)/) || [])[1], state = null, t0 = Date.now();
  if (!ID) return;

  function mk(tag, cls, par, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (par) par.appendChild(e); return e; }
  function tidy(s) { return String(s == null ? '' : s).split(String.fromCharCode(160)).join(' ').split(String.fromCharCode(10)).join(' ').replace(/ +/g, ' ').trim(); }
  function get(u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r; }); }

  /* ---- reading the two sites ---- */
  var ROW = IDX ? { row: '.key-info .info-content', k: '.info-title', v: '.info-data' } : { row: '.lofty-listing-detail-page .lofty-detail-key-detail-item', k: '.lofty-key', v: '.lofty-value' };
  /* the page's sections: Key Details, Interior, Exterior and so on */
  var SEC = IDX ? '.key-info' : '.lofty-key-detail';
  function heading(sec) { var h = sec && (IDX ? sec.querySelector('.detail-title') : sec.previousElementSibling); return tidy(h && h.textContent).toLowerCase(); }
  function rows(root) {
    return [].map.call(root.querySelectorAll(ROW.row), function (r) {
      var k = r.querySelector(ROW.k), v = r.querySelector(ROW.v);
      return { el: r, k: tidy(k && k.textContent).replace(/:$/, ''), v: tidy(v && v.textContent), s: heading(r.closest(SEC)) };
    }).filter(function (x) { return x.k && x.v && !SKIP.test(x.k); });
  }
  function search(cond) {
    var q = 'pageSize=50&page=1&condition=' + encodeURIComponent(JSON.stringify(cond));
    return get(IDX ? '/api-site/search/realTimeListings?listingSource=all%20listings&' + q : '/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings&currPage=1&listingSort=RELEVANCE&listingType=all-listing&' + q)
      .then(function (r) { return r.json(); }).then(function (j) { var d = j.data || j; return d.listings || []; });
  }
  function own() {
    if (!IDX) return get('/wp-admin/admin-ajax.php?action=lofty_idx&path=/listing/detail&isSold=false&listingId=' + ID).then(function (r) { return r.json(); }).then(function (j) { return j.data && j.data.info; });
    return new Promise(function (ok, no) {
      (function look() {
        var got = null;
        try { window.$pinia.state._rawValue.page.moduleData.forEach(function (m) { var d = m && m.data && m.data.listingDetail; if (d && d.info && String(d.info.id) === ID) got = d.info; }); } catch (e) { got = null; }
        if (got) ok(got); else if (Date.now() - t0 > 20000) no(); else setTimeout(look, 150);
      })();
    });
  }
  function other(l) {
    var path = tidy(l.detailUrl).replace(/^https?:[/][/][^/]+/, '') || '/listing-detail/' + l.id + '/';
    return get(path + (IDX ? '?isPopup=0' : '')).then(function (r) { return r.text(); }).then(function (h) {
      return { l: l, url: path, no: tidy(l.mlsListingId), rows: rows(new DOMParser().parseFromString(h, 'text/html')) };
    });
  }

  /* ---- comparing ---- */
  var SKIP = /^(mls.*(id|number|#)|price per.*|property sub-type|days on.*|virtual tour.*|.*updated.*|source.*)$/i;
  var NUM = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 }, FILL = /^(well|system|residence|home|property|type|street|road|feet|ft|sqft|acres?|the|and|a|of)$/;
  /* Each MLS has its own words for the same thing. These say so, field by field, so that only a real difference is marked. */
  var MEANS = [
    [/status/, [[/active under contract|offer bump/g, 'contingent'], [/back on market/g, 'active']]],
    [/type|style/, [[/single family.*/g, 'single family'], [/condominium/g, 'condo'], [/^(one|two|three|[0-9]+)$/g, '']]],
    [/body of water/, [[/[(].*?[)]/g, ''], [/(^| )(lake|river|flowage)( |$)/g, ' ']]],
    [/school/, [[/[(].*?[)]/g, ''], [/#.*/g, ''], [/(^| )(area|school|schools|district|dist)( |$)/g, ' ']]],
    [/^view y|^waterfront y/, [[/^(?!no|false|n$|none).+/g, 'yes'], [/^none$/g, 'no']]],
    [/sewer/, [[/.*(city|public|municipal).*/g, 'public'], [/.*(septic|private sewer|drainage field|mound|conventional).*/g, 'septic'], [/see remarks|other/g, '']]],
    [/^water( source)?$/, [[/.*(city|public|municipal).*/g, 'public'], [/.*(sand ?point|driven).*/g, 'sandpoint'], [/^(drilled well|drilled|private|private well|well)$/g, 'private']]],
    [/waterfront desc/, [[/.*lake.*/g, 'lake'], [/.*river.*/g, 'river'], [/.*(creek|stream).*/g, 'creek']]],
    [/appliance/, [[/electric (oven|range)/g, '$1'], [/^other$/g, '']]],
    [/parking/, [[/.*(attached|detached).*/g, '$1'], [/^(garage|driveway|parking lot|other)$/g, '']]],
    [/roof/, [[/asphalt shingles?|shingles?/g, 'asphalt']]],
    [/dining/, [[/eat-in/g, 'eat in'], [/separate[/]formal/g, 'formal']]]
  ];
  function canon(k, v) {
    k = k.toLowerCase(); var set = {}, how = MEANS.filter(function (m) { return m[0].test(k); });
    tidy(v).toLowerCase().split(/sewer|dining|parking|^water/.test(k) ? /[,;]/ : /[,;/]/).forEach(function (p) {
      p = p.trim(); how.forEach(function (m) { m[1].forEach(function (x) { p = p.replace(x[0], x[1]).trim(); }); });
      p = p.replace(/[$]/g, '').replace(/[^a-z0-9. ]+/g, ' ').trim().split(' ').map(function (w) { return w === 'true' || w === 'y' ? 'yes' : w === 'false' || w === 'n' ? 'no' : NUM[w] != null ? String(NUM[w]) : /^[0-9]*[.]?[0-9]+$/.test(w) ? String(Number(w)) : w.replace(/[.]/g, ''); })
        .filter(function (w) { return w && !FILL.test(w); }).join(' ').replace(/windows/g, 'window');
      if (p && p !== 'other' && p !== 'see remarks') set[p] = 1;
    });
    return Object.keys(set).sort().join('|');
  }
  function same(k, a, b) {
    var num = /^[$]?[0-9][0-9,]*([.][0-9]+)?( *(sq ?ft|acres?|ac))?$/i, n = function (s) { return Number(s.replace(/[^0-9.]/g, '')); };
    var p = num.test(a), q = num.test(b), digits = function (s) { return s.replace(/[^0-9]+/g, ' ').trim(); };
    if (/tax id|parcel/i.test(k)) return digits(a).replace(/ /g, '') === digits(b).replace(/ /g, '');
    if (/dimension/i.test(k)) return digits(a) === digits(b);
    /* thousands separators are commas too, so a plain number is compared whole */
    if (p && q) return n(a) === n(b) || (/tax amount/i.test(k) && Math.abs(n(a) - n(b)) <= 2) || (/lot|acre|area|footage/i.test(k) && Math.abs(n(a) - n(b)) <= 0.005 * Math.max(n(a), n(b)));
    if (/foundation/i.test(k) && p !== q) return true; /* one MLS keeps the foundation's size here, another its material */
    var x = canon(k, a), y = canon(k, b); if (x === y || !x || !y) return true;
    /* driving directions typed twice are the same directions in slightly different words */
    if (!/direction/i.test(k)) return false;
    x = x.split(/[| ]+/); y = y.split(/[| ]+/); var hit = x.filter(function (w) { return y.indexOf(w) >= 0; }).length;
    return hit >= 0.8 * Math.max(x.length, y.length);
  }
  var TWICE = [['style', 'architectural style'], ['other rooms', 'additional building'], ['acres', 'lot size'], ['story', 'stories', 'level or stories', 'levels']];
  function compare(mine, him, me) {
    var map = {}, seen = {}, d = { diff: {}, n: 0, only: [], price: '' };
    him.rows.forEach(function (r) { var k = r.k.toLowerCase(); if (!map[k]) map[k] = r; });
    mine.forEach(function (r) {
      var k = r.k.toLowerCase(), o = map[k]; if (seen[k]) return; seen[k] = 1;
      if (o && !same(r.k, r.v, o.v)) { d.diff[k] = o.v; d.n++; }
    });
    him.rows.forEach(function (r) {
      var k = r.k.toLowerCase(), g = TWICE.filter(function (t) { return t.indexOf(k) >= 0; })[0]; if (seen[k]) return; seen[k] = 1;
      /* one fact that an MLS keeps under two names is shown once */
      if (g && mine.concat(d.only).some(function (o) { return g.indexOf(o.k.toLowerCase()) >= 0 && same(r.k, o.v, r.v); })) return;
      d.only.push(r);
    });
    var p = Number(him.l.price), q = Number(me.price); if (p && q && p !== q) { d.price = '$' + p.toLocaleString('en-US'); d.n++; }
    return d;
  }

  /* ---- showing ---- */
  /* A mouse opens the box by resting on the i, and it closes when the mouse leaves. A click or tap keeps it open until the next one. */
  var held = false, later = 0;
  function info(par, rec) {
    var b = mk('button', 'isg-dup-i', par); b.type = 'button'; if (rec) b.setAttribute('data-rec', '1'); b.setAttribute('aria-label', rec ? 'About public records' : 'About duplicate listings'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="currentColor"/><path d="M8 7v5" stroke="#fff" stroke-width="2"/><circle cx="8" cy="4.4" r="1.2" fill="#fff"/></svg>';
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (held && b.getAttribute('aria-expanded') === 'true') { shut(); return; }
      pop(b); held = true;
    });
    b.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(later); if (!held) pop(b); });
    b.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') leave(); });
    return b;
  }
  function leave() { clearTimeout(later); if (!held) later = setTimeout(shut, 250); }
  function shut() { held = false; clearTimeout(later); var p = document.querySelector('.isg-dup-pop'); if (!p) return; p.remove(); [].forEach.call(document.querySelectorAll('.isg-dup-i'), function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  function pop(b) {
    if (b.getAttribute('aria-expanded') === 'true') return; shut();
    b.setAttribute('aria-expanded', 'true');
    var p = mk('div', 'isg-dup-pop', document.body); p.addEventListener('pointerenter', function () { clearTimeout(later); }); p.addEventListener('pointerleave', leave); p.setAttribute('role', 'dialog'); var rec = b.hasAttribute('data-rec'); p.setAttribute('aria-label', b.getAttribute('aria-label'));
    if (rec) {
      mk('strong', '', p, 'We check listings against public records');
      mk('p', '', p, 'Listing details are entered in the MLS by the listing brokerage, and mistakes happen. We do not change them.');
      mk('p', '', p, 'When county records say something different, Inter-State Group shows you both. Public records can be out of date too. If a detail here matters to you, ask us and we will look into it.');
    } else {
    mk('strong', '', p, 'We check for duplicate listings');
    mk('p', '', p, 'The same property is sometimes entered in the MLS more than once, and the entries do not always agree. MLS data can also be incomplete.');
    mk('p', '', p, 'Inter-State Group finds likely duplicates, compares them detail by detail and shows you every difference, so you have the most complete information available. If a detail here matters to you, ask us and we will look into it.');
    }
    var r = b.getBoundingClientRect(), w = Math.min(340, document.documentElement.clientWidth - 32), x = Math.max(16, Math.min(r.left - 24, document.documentElement.clientWidth - w - 16));
    p.style.width = w + 'px'; p.style.left = x + window.scrollX + 'px'; p.style.top = r.bottom + window.scrollY + 10 + 'px';
  }
  document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.isg-dup-pop')) shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });

  function count(n) { return n ? n + (n === 1 ? ' detail differs' : ' details differ') : 'No details differ'; }
  function jump(a, id) { a.href = '#' + id; a.addEventListener('click', function (e) { e.preventDefault(); var p = document.getElementById(id); if (p) window.scrollTo({ top: p.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' }); }); }
  function tag(host) {
    var w = mk('span', 'isg-dup-tags', host);
    if (state.others.length) dupTag(w);
    if (state.rec) { var t = mk('span', 'isg-dup-tag', w); jump(mk('a', '', t, 'May have incorrect information'), 'isg-rec'); info(t, 1); }
  }
  function dupTag(host) {
    var n = state.cmp[0].n, t = mk('span', 'isg-dup-tag'), a = mk('a', '', t, 'May be a duplicate'); if (state.cmp.length === 1) mk('span', '', a, ' · ' + (n ? n + (n === 1 ? ' difference' : ' differences') : 'no differences')); jump(a, 'isg-dup');
    info(t); host.appendChild(t);
  }
  function panel(first) {
    var S = state, box = mk('div', 'isg-dup'); box.id = 'isg-dup';
    if (S.others.length) { var h = mk('div', 'isg-dup-h', box); mk('strong', '', h, 'This may be a duplicate listing'); info(h); }
    S.others.forEach(function (o, i) {
      var c = S.cmp[i], who = tidy(o.l.agentOrganizationName), p = mk('p', '', box);
      p.textContent = 'The same property appears to be listed as MLS ' + o.no + (who ? ', by ' + who : '') + '. ' + count(c.n) + ' between the two listings' + (c.n ? ', marked below with what the other one says.' : '.');
      if (c.price) { var pr = mk('p', 'isg-dup-price', box); mk('span', '', pr, 'MLS ' + o.no + ' price'); mk('b', '', pr, c.price); }
      var act = mk('div', 'isg-dup-a', box), a = mk('a', '', act, 'View MLS ' + o.no); a.href = o.url + (/isPopup=0/.test(location.search) ? '?isPopup=0' : '');
    });
    if (S.rec) records(box);
    if (IDX) { first.insertBefore(box, first.firstElementChild.nextSibling); return; }
    /* northernwi.realestate: above the first detail, at the full width of the details even when they sit in two columns */
    var at = first.querySelector(ROW.row);
    while (at.parentNode !== first && at.parentNode.offsetWidth < first.offsetWidth * 0.9) at = at.parentNode;
    at.parentNode.insertBefore(box, at);
  }
  /* what only the other listing says goes at the foot of the section it sits in there, named as the other listing's.
     A section this page does not have: the foot of Key Details. */
  function extras(list) {
    var secs = {}, S = state, home = list[0].el.closest(SEC);
    list.forEach(function (r) { if (!secs[r.s]) secs[r.s] = r.el.closest(SEC); });
    S.others.forEach(function (o, i) {
      var by = [];
      S.cmp[i].only.forEach(function (r) {
        var at = secs[r.s] || home, g = by.filter(function (x) { return x.at === at; })[0]; if (!g) by.push(g = { at: at, rows: [] }); g.rows.push(r);
      });
      by.forEach(function (g) {
        var there = g.at.querySelector('.isg-dup-more[data-n="' + i + '"]'); if (there) { line2(there); return; } /* the page still settles after the first draw */
        var box = mk('div', 'isg-dup-more', g.at), l; box.setAttribute('data-n', i); mk('strong', '', box, 'Only on MLS ' + o.no);
        l = mk('dl', '', box); g.rows.forEach(function (r) { var q = mk('div', '', l); mk('dt', '', q, r.k); mk('dd', '', q, r.v); });
        line2(box);
      });
    });
  }
  /* its labels, values and second column start where the section's own do */
  function line2(box) {
    var sec = box.parentNode, own = [].slice.call(sec.querySelectorAll(ROW.row)).filter(function (e) { return e.offsetWidth && !e.classList.contains('isg-dup-row'); }), l = box.querySelector('dl');
    if (!own.length) own = [].slice.call(sec.querySelectorAll(ROW.row)).filter(function (e) { return e.offsetWidth; });
    if (!own.length) return;
    var L = function (e) { return e.getBoundingClientRect().left; }, a = own[0], right = 0, x2 = 0, v = a.querySelector(ROW.v), k = a.querySelector(ROW.k), x = L(v) + (parseFloat(getComputedStyle(v).paddingLeft) || 0) - L(l);
    own.forEach(function (e) {
      if (L(e) <= L(a) + 40) return;
      var k2 = e.querySelector(ROW.k), v2 = e.querySelector(ROW.v); right = L(k2) - L(l); x2 = L(v2) + (parseFloat(getComputedStyle(v2).paddingLeft) || 0) - L(k2);
    });
    var to = Math.max(90, Math.round(x)) + ' ' + Math.round(right) + ' ' + Math.round(x2); if (l.getAttribute('data-x') === to) return; l.setAttribute('data-x', to);
    l.style.setProperty('--isg-dup-x', Math.max(90, Math.round(x)) + 'px'); l.classList.toggle('isg-dup-two', !!right); l.style.setProperty('--isg-dup-c', Math.round(right) + 'px'); l.style.setProperty('--isg-dup-x2', Math.max(90, Math.round(x2)) + 'px');
  }
  /* the public records part: its own block with its own source, apart from anything the MLS says */
  function theirs(o, d) {
    if (d.id === 'zip') return String(o.l.zipCode || '').slice(0, 5);
    var r = o.rows.filter(function (x) { return /^school district$/i.test(x.k); })[0]; return r ? r.v.replace(/ *[(].*| *#.*/g, '') : '';
  }
  function records(box) {
    var S = state, R = S.rec, sec = mk('div', 'isg-rec', box), n = R.diffs.length; sec.id = 'isg-rec';
    var h = mk('div', 'isg-dup-h', sec); mk('strong', '', h, 'This listing may have incorrect information'); info(h, 1);
    mk('p', '', sec, n + (n === 1 ? ' detail differs' : ' details differ') + ' from public records.');
    var also = S.others.filter(function (o) { return R.diffs.some(function (d) { return theirs(o, d); }); });
    var t = mk('table', '', sec), hr = mk('tr', '', mk('thead', '', t)), tb = mk('tbody', '', t);
    ['', 'This listing'].concat(also.map(function (o) { return S.others.length > 1 ? 'MLS ' + o.no : 'Other listing'; }), 'Public records').forEach(function (x) { mk('th', '', hr, x).scope = 'col'; });
    R.diffs.forEach(function (d) {
      var tr = mk('tr', '', tb); mk('th', '', tr, d.k).scope = 'row'; mk('td', '', tr, d.mine);
      also.forEach(function (o) { mk('td', '', tr, theirs(o, d) || '–'); }); mk('b', '', mk('td', '', tr), d.rec);
    });
    source(sec);
  }
  function source(sec) {
    var S = state, s = mk('p', 'isg-rec-s', sec, 'Public records: ' + S.rec.src + '. Compared by Inter-State Group, not part of the MLS listing. ');
    var a = mk('a', '', s, 'Report a mistake in this note'); a.href = 'mailto:ashland@northernwi.realestate?subject=' + encodeURIComponent('Public records note on MLS ' + S.no);
  }
  /* in a list, only the entries this listing does not have are bold */
  function said(r, v, par) {
    var parts = v.split(/, */), mine = '|' + canon(r.k, r.v) + '|';
    if ((parts.length < 2 && r.v.indexOf(',') < 0) || /[0-9],[0-9]/.test(v)) { mk('b', '', par, v); return; }
    parts.forEach(function (p, i) { var c = canon(r.k, p); mk(c && mine.indexOf('|' + c + '|') < 0 ? 'b' : 'span', '', par, p); if (i < parts.length - 1) par.appendChild(document.createTextNode(', ')); });
  }
  /* the other listing's value starts at this one's left edge, with its label in the space to the left: the row keeps the column widths it had before it was marked */
  var wide = 0;
  function line(row) {
    var v = row.querySelector(ROW.v); row.classList.remove('isg-dup-row');
    row.style.setProperty('--isg-dup-x', Math.round(v.getBoundingClientRect().left + (parseFloat(getComputedStyle(v).paddingLeft) || 0) - row.getBoundingClientRect().left) + 'px');
    row.classList.add('isg-dup-row');
  }
  /* the first column of the records table ends where the page's own values start, when there is room for that */
  function lay(list) {
    var t = document.querySelector('.isg-rec table'), v = list.length && list[0].el.querySelector(ROW.v); if (!t || !v) return;
    var x = v.getBoundingClientRect().left + (parseFloat(getComputedStyle(v).paddingLeft) || 0) - t.getBoundingClientRect().left;
    t.style.setProperty('--isg-rec-x', (t.parentNode.offsetWidth > 480 && x > 90 && x < 260 ? Math.round(x) : 96) + 'px');
  }
  /* northernwi.realestate: Save and Share share the status line on phones, and the tour box sits beside the column on tablets; tags that would run under either move to the line below, and the line grows by that much */
  function below(h, w) {
    var all = [].slice.call(h.parentNode.children), a = h.getBoundingClientRect(), lim = Math.min(document.documentElement.clientWidth - 12, h.parentNode.getBoundingClientRect().right + 1), mates = [];
    all.forEach(function (e) { e.classList.remove('isg-dup-grow'); }); w.classList.remove('isg-dup-below');
    if (!a.width) return;
    all.forEach(function (e) {
      if (e === h) return; var b = e.getBoundingClientRect();
      if (b.width && b.left > a.left + 4 && b.top < a.bottom && b.bottom > a.top) { mates.push(e); lim = Math.min(lim, b.left - 8); }
    });
    if (w.getBoundingClientRect().right <= lim) return;
    w.style.setProperty('--isg-dup-w', h.parentNode.clientWidth + 'px'); w.classList.add('isg-dup-below');
    mates.concat(h).forEach(function (e) { e.style.setProperty('--isg-dup-g', w.offsetHeight + 18 + 'px'); e.classList.add('isg-dup-grow'); });
  }
  /* narrow screens: the records tag takes its own line under the status when the line is too short for it */
  function fit(h) {
    var w = h.querySelector('.isg-dup-tags'), t = w.lastElementChild; if (!IDX) { below(h, w); return; } if (!state.rec || !t) return;
    h.classList.remove('isg-dup-low'); h.style.setProperty('--isg-dup-w', Math.round(t.getBoundingClientRect().left - h.getBoundingClientRect().left - 10) + 'px');
    if (t.getBoundingClientRect().right > document.documentElement.clientWidth - 12) h.classList.add('isg-dup-low');
  }
  /* an address ending #isg-rec opens at the records part */
  var came = location.hash === '#isg-rec';
  function arrive() { var p = document.getElementById('isg-rec'); if (came && p) { came = false; window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 110); } }
  function draw() {
    if (!state) return;
    if (!IDX) document.documentElement.classList.add('isg-dup-nw');
    if (!isgDupStyle.isConnected) document.head.appendChild(isgDupStyle); /* Inter-State clears styles it did not add while the page starts up */
    var list = rows(document), first = list.length && list[0].el.closest(IDX ? '.key-info' : '.lofty-key-detail');
    if (first && first.firstElementChild && !document.querySelector('.isg-dup')) { panel(first); lay(list); arrive(); }
    if (first) extras(list);
    [].forEach.call(document.querySelectorAll(IDX ? '.detail-info-header .house-status' : '.isg-ld-status'), function (h) {
      if (!h.querySelector('.isg-dup-tags')) { tag(h); fit(h); }
    });
    if (wide !== window.innerWidth) { wide = window.innerWidth; [].forEach.call(document.querySelectorAll('.isg-dup-row'), line); lay(list); [].forEach.call(document.querySelectorAll('.isg-dup-more'), line2); [].forEach.call(document.querySelectorAll('.isg-dup-tags'), function (w) { fit(w.parentNode); }); }
    list.forEach(function (r) {
      state.others.forEach(function (o, i) {
        var v = state.cmp[i].diff[r.k.toLowerCase()]; if (v == null || r.el.querySelector('.isg-dup-v[data-n="' + i + '"]')) return;
        if (!r.el.classList.contains('isg-dup-row')) line(r.el);
        var e = mk('span', 'isg-dup-v', r.el); e.setAttribute('data-n', i); mk('small', '', e, (state.others.length > 1 ? 'MLS ' + o.no : 'Other listing') + ': '); said(r, v, mk('span', '', e));
      });
    });
  }

  window.isgDup = { compare: compare, other: other, record: isgRec }; /* for checking many pairs at once from the console */
  /* one entry can carry a wrong zip code, so the search is by zip and also by county at this exact price */
  function twins(me) {
    var p = Number(me.price), c = tidy(me.county).replace(/ county$/i, ''); if (!me.zipCode || !p) return Promise.resolve([]);
    return Promise.all([
      search({ location: { zipCode: [String(me.zipCode).slice(0, 5)] }, price: Math.floor(p * 0.84) + ',' + Math.ceil(p * 1.19) }),
      c ? search({ location: { county: [c + ', WI', c + ' County, WI'] }, price: p + ',' + p }).catch(function () { return []; }) : []
    ]).then(function (r) {
      var seen = {}, list = r[0].concat(r[1]).filter(function (l) { if (seen[l.id]) return false; seen[l.id] = 1; return true; });
      return Promise.all(isgTwins(me, list).slice(0, 2).map(other)).then(function (o) { return o.filter(function (x) { return x.rows.length; }); });
    });
  }
  own().then(function (me) {
    if (!me) return;
    var slow = new Promise(function (ok) { setTimeout(function () { ok(null); }, 8000); });
    return Promise.all([twins(me).catch(function () { return []; }), Promise.race([isgRec(me), slow])]).then(function (got) {
      var o = got[0], rec = got[1]; if (!o.length && !rec) return;
      (function ready() {
        var mine = rows(document); if (!mine.length) { if (Date.now() - t0 < 30000) setTimeout(ready, 200); return; }
        state = { others: o, rec: rec, no: tidy(me.mlsListingId), cmp: o.map(function (x) {
          var d = compare(mine, x, me);
          /* a district already in the records table is not marked a second time */
          if (rec && d.diff['school district'] != null && rec.diffs.some(function (q) { return q.id === 'school'; })) { delete d.diff['school district']; d.n--; }
          return d;
        }) };
        window.isgDup.state = state; draw(); setInterval(draw, 1000); /* the site redraws parts of this page */
      })();
    });
  }).catch(function () {});
})();
