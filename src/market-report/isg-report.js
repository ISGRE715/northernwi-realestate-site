/* ISG market report pages: /wi/{place}/report/ and /wi/{place}/{land|condos}/report/. One script draws every one of them.
   The page holds only <div id="isg-report" data-county="bayfield-county"></div>. Place and type come from the address;
   data-path="/wi/bayfield/report/" stands in for it on an unpublished draft, whose preview address names no place.
   Figures: closed sales from the site's own sold feed, medians only (live rule 153), counted once when two MLSs carry a sale.
   Days to sell = list date to closing. The feed's own daysOnList runs to TODAY for a sold home, so it is never used.
   Sign-up: a registration, sent through isg-lead-capture's "isg:lead" event. data-auto="1" on the div only once the
   Lofty Market Snapshot really starts by itself after a sign-up; without it the thank-you promises nothing more. Backslash free. */
(function () {
  var W = window, D = document, host = D.getElementById('isg-report');
  if (!host || host.dataset.on) { return; }
  var I = W.ISG = W.ISG || {}, DAY = 864e5, MIN = 5, CAP = 10;
  var seg = (host.dataset.path || location.pathname).split('/').filter(Boolean), slug = (seg[1] || '').toLowerCase(), kind = seg.length > 3 ? seg[2].toLowerCase() : 'homes';
  var K = {
    homes: { t: ['Single Family Home', 'Condo', 'Townhouse', 'Multi-Family', 'Mobile Home', 'Manufactured Home'], is: /./, no: /land|commercial|business/i, one: 'a home', many: 'homes', cap: 'Homes', h: '' },
    land: { t: ['Vacant Land'], is: /land/i, one: 'land', many: 'parcels', cap: 'Parcels', h: 'Land ' },
    condos: { t: ['Condo', 'Townhouse'], is: /condo|townho/i, one: 'a condo', many: 'condos', cap: 'Condos', h: 'Condo ' }
  };
  var k = K[kind] || K.homes, cap = function (s) { return s.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' '); };
  var county = host.dataset.county || '', isCounty = slug.slice(-7) === '-county', name = host.dataset.name || cap(slug), scope = name;
  var css = [
    '#isg-report{box-sizing:border-box;padding:0 var(--isgr-r,16px) 72px var(--isgr-l,16px);background:#fff;color:#000}',
    '#isg-report *{box-sizing:border-box}',
    '.isgr__top{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:56px;align-items:start}',
    '#isg-report .isg-kicker{margin:0 !important;font-size:34px !important;letter-spacing:4px !important;line-height:1.2 !important;color:#686672 !important;text-transform:uppercase !important;text-align:left !important}',
    '#isg-report .isg-kicker a{color:inherit !important;text-decoration:none}#isg-report .isg-kicker a:hover,#isg-report .isg-kicker a:focus-visible{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}',
    '#isg-report h1.cb-title{margin:0 0 20px -3px !important;text-align:left !important}',
    '#isg-report h2.cb-title{margin:0 0 20px !important;text-align:left !important}',
    '.isgr__p{font:400 17px/1.7 Roboto,sans-serif;margin:0;color:#000;text-align:left;hyphens:none}',
    '.isgr__st{display:grid;grid-template-columns:repeat(3,minmax(0,auto));justify-content:start;margin:32px 0 0}',
    '.isgr__st div{padding:8px 32px;border-left:2.4px solid #000}.isgr__st div:first-child{border-left:0;padding-left:0}',
    '.isgr__st span{display:block;font:500 12px/1.3 Roboto,sans-serif;letter-spacing:.11em;text-transform:uppercase;margin:0 0 10px;white-space:nowrap}',
    '.isgr__st b{display:block;font-family:Manrope,sans-serif;font-weight:700;font-size:36px;line-height:1.1;letter-spacing:1px;min-width:2ch}',
    '.isgr__note{font:400 14px/1.6 Roboto,sans-serif;margin:16px 0 0;color:#000;min-height:44px}',
    '.isgr__form{background:#eee;padding:36px 40px 40px}',
    '#isg-report .isgr__form h2{font-family:Manrope,sans-serif !important;font-size:30px !important;font-weight:800 !important;letter-spacing:1px !important;line-height:1.2 !important;text-transform:none !important;color:#000 !important;margin:0 0 10px !important;text-align:left !important}',
    '.isgr__form .isgr__p{font-size:16px;line-height:1.6}',
    '.isgr__f{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:22px 0 0}',
    '.isgr__f label{display:block;margin:0;font:500 12px/1.3 Roboto,sans-serif;letter-spacing:.11em;text-transform:uppercase;color:#000}.isgr__f .w{grid-column:1/-1}',
    '#isg-report .isgr__f input{display:block;width:100%;height:50px;margin:7px 0 0;padding:0 14px;border:0;border-radius:0;background:#fff;box-shadow:none;outline:0;font:400 16px Roboto,sans-serif;letter-spacing:0;color:#000;-webkit-appearance:none}',
    '#isg-report .isgr__f input:focus-visible{box-shadow:inset 0 -2px 0 #0c0f24}#isg-report .isgr__f input.bad{box-shadow:inset 0 -3px 0 #b3261e}',
    '.isgr__er{grid-column:1/-1;font:400 14px/1.4 Roboto,sans-serif;color:#b3261e;margin:0}.isgr__er:empty{display:none}',
    '#isg-report .isgr__f .btn{grid-column:1/-1;width:100%;height:58px;margin:4px 0 0;padding:0 !important;border:0 !important;border-radius:0 !important;background:#0c0f24 !important;color:#fff !important;font-size:14px;display:flex;align-items:center;justify-content:center;text-align:center;cursor:pointer}',
    '#isg-report .isgr__f .btn:hover,#isg-report .isgr__f .btn:focus-visible{background:#283362 !important}#isg-report .isgr__f .btn:before,#isg-report .isgr__f .btn:after{display:none !important}',
    '.isgr__hp{position:absolute;left:-9999px}',
    '.isgr__yr{margin:64px 0 0}.isgr__bars{display:grid;gap:14px;max-width:1100px}',
    '.isgr__bar{display:grid;grid-template-columns:120px minmax(0,1fr) 110px;gap:20px;align-items:center;font:400 16px/1.3 Roboto,sans-serif}',
    '.isgr__bar>b{font:700 18px/1.2 Manrope,sans-serif}.isgr__bar>span:last-child{text-align:right;white-space:nowrap}',
    '.isgr__tr{display:flex;align-items:center;gap:12px;height:30px}.isgr__tr i{display:block;height:22px;background:#283362;border-radius:0 4px 4px 0;flex:0 0 auto}.isgr__tr em{font:700 18px/1 Manrope,sans-serif;font-style:normal;white-space:nowrap}',
    '#isg-report .isgr__go{display:grid;grid-template-columns:repeat(2,minmax(0,320px));gap:14px;margin:48px 0 0}#isg-report .isgr__go .btn{margin:0;padding:20px 8px !important;text-align:center;justify-content:center;font-size:14px;border-radius:0 !important}',
    '#isg-report .isgr__go .isg-ghost{background:transparent !important;border:2px solid #0c0f24 !important}#isg-report .isgr__go .isg-ghost:before,#isg-report .isgr__go .isg-ghost:after{display:none !important}',
    '@media(max-width:1279px){.isgr__top{gap:36px}.isgr__st div{padding:8px 18px}.isgr__st b{font-size:28px}.isgr__form{padding:28px}#isg-report .isg-kicker{font-size:24px !important;letter-spacing:3px !important}}',
    '@media(max-width:991px){.isgr__top{grid-template-columns:minmax(0,1fr)}}',
    '@media(max-width:767px){#isg-report{padding-top:18px;padding-bottom:44px}.isgr__top{gap:24px}#isg-report .isg-kicker{font-size:18px !important;letter-spacing:2.5px !important}#isg-report h1.cb-title{margin:0 0 10px -2px !important;font-size:36px !important;line-height:1.15 !important}.isgr__p{font-size:16px;line-height:1.55}' +
      '.isgr__st{grid-template-columns:auto auto auto;justify-content:space-between;margin-top:20px}.isgr__st div{padding:4px 0 4px 12px}.isgr__st span{font-size:10.5px;letter-spacing:.04em;margin-bottom:7px}.isgr__st b{font-size:24px;letter-spacing:.5px}.isgr__note{font-size:13px;margin-top:12px;min-height:42px}' +
      '.isgr__form{margin:0 calc(-1*var(--isgr-r,16px)) 0 calc(-1*var(--isgr-l,16px));padding:26px var(--isgr-r,16px) 30px var(--isgr-l,16px)}#isg-report .isgr__form h2{font-size:25px !important}.isgr__f{gap:12px;margin-top:16px}' +
      '.isgr__yr{margin-top:40px}.isgr__bar{grid-template-columns:82px minmax(0,1fr) 62px;gap:10px;font-size:14px}.isgr__bar>b{font-size:15px}.isgr__tr em{font-size:15px}#isg-report .isgr__go{grid-template-columns:1fr;margin-top:32px}}'
  ].join('');
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var med = function (a) { a = a.slice().sort(function (x, y) { return x - y; }); var n = a.length; return n ? (n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2) : null; };
  var at = function (l) { return Date.parse(String(l.soldDateStr || '').slice(0, 10)); };
  var $ = function (s) { return host.querySelector(s); };
  var condFor = function (path) { var p = I.placeFor(path); if (!p || !p.cond) { return null; } var c = JSON.parse(JSON.stringify(p.cond)); c.propertyType = k.t; return c; };
  var page = function (c, p) {
    return fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings&condition=' + encodeURIComponent(JSON.stringify(c)) + '&pageSize=100&page=' + p + '&currPage=' + p + '&listingSort=SOLD_DATE_L_DESC&listingType=sold-listing&timezone=GMT-0500')
      .then(function (r) { if (!r.ok) { throw new Error('feed ' + r.status); } return r.json(); }).then(function (j) { if (!j.data) { throw new Error('feed empty'); } return j.data; });
  };
  /* one sale filed in two MLSs, or twice in one, counts once: same price, same street number, closed within two weeks */
  var once = function (L) {
    var seen = {}, out = [];
    L.forEach(function (l) {
      if (!k.is.test(String(l.propertyType || '')) || (k.no && k.no.test(String(l.propertyType || '')))) { return; }
      if (!(Number(l.soldPrice) > 0) || isNaN(at(l))) { return; }
      var no = parseInt(l.streetAddress, 10) || 0, key = l.soldPrice + '|' + (no || Math.round(l.latitude * 200) + ',' + Math.round(l.longitude * 200)), g = seen[key] = seen[key] || [];
      if (g.some(function (o) { return Math.abs(o - at(l)) <= 14 * DAY; })) { return; } g.push(at(l)); out.push(l);
    });
    return out;
  };
  var since = function (L, m) { var f = Date.now() - m * 365.25 / 12 * DAY; return L.filter(function (l) { return at(l) >= f; }); };
  /* newest first, one page at a time, until five calendar years or CAP pages are in; the numbers show as soon as their own window is whole */
  var load = function (c, early) {
    var all = [], stop = Date.UTC(new Date().getFullYear() - 4, 0, 1), told = 0;
    var go = function (p) {
      return page(c, p).then(function (d) {
        var L = d.listings || []; all = all.concat(L);
        var last = L.length ? at(L[L.length - 1]) : 0, end = L.length < 100, from = end ? 0 : last;
        if (!told && (end || last < Date.now() - 366 * DAY)) { var u = once(all); if (since(u, 12).length >= MIN || end || last < Date.now() - 1097 * DAY) { told = 1; early(u); } }
        return end || last < stop || p >= CAP ? { L: once(all), from: from } : go(p + 1);
      });
    };
    return go(1).then(function (r) { if (!told) { early(r.L); } return r; });
  };
  var numbers = function (L) {
    var m = [12, 24, 36].filter(function (x) { return since(L, x).length >= MIN; })[0]; if (!m) { return false; }
    var S = since(L, m), days = S.filter(function (l) { return Number(l.mlsListDateL) > 0; }).map(function (l) { return Math.round((at(l) - l.mlsListDateL * 1000) / DAY); }).filter(function (d) { return d >= 0; });
    $('[data-s=n]').textContent = S.length.toLocaleString('en-US'); $('[data-s=p]').textContent = money(med(S.map(function (l) { return Number(l.soldPrice); }))); $('[data-s=d]').textContent = days.length ? String(Math.round(med(days))) : '-';
    $('.isgr__note').textContent = (scope !== name ? 'Too few ' + k.many + ' have sold in ' + name + ' for a fair median, so these figures cover ' + scope + '. ' : '') + 'Closed MLS sales in the last ' + m + ' months. Median price is the middle one. Days to sell run from listing to closing.';
    return true;
  };
  var bars = function (r) {
    var now = new Date(), y = now.getFullYear(), rows = [], add = function (label, a, b) {
      if (r.from > a) { return; } var S = r.L.filter(function (l) { return at(l) >= a && at(l) < b; }); if (S.length >= 3) { rows.push([label, med(S.map(function (l) { return Number(l.soldPrice); })), S.length]); } };
    for (var i = 4; i >= 0; i--) { add(i ? String(y - i) : 'This year', Date.UTC(y - i, 0, 1), Date.UTC(y - i + 1, 0, 1)); }
    if (rows.length < 3) { rows = []; var q = Math.floor(now.getMonth() / 3), n = ['Jan to Mar', 'Apr to Jun', 'Jul to Sep', 'Oct to Dec'];
      for (var j = 5; j >= 0; j--) { var a = new Date(Date.UTC(y, (q - j) * 3, 1)), b = new Date(Date.UTC(y, (q - j + 1) * 3, 1)); add(n[Math.floor(a.getUTCMonth() / 3)] + ' ' + a.getUTCFullYear(), a.getTime(), b.getTime()); } }
    var box = $('.isgr__yr'); if (rows.length < 2) { box.remove(); return; }
    var top = Math.max.apply(null, rows.map(function (x) { return x[1]; }));
    box.querySelector('.isgr__bars').innerHTML = rows.map(function (x) {
      return '<div class="isgr__bar" title="' + esc(x[0] + ': median ' + money(x[1]) + ', ' + x[2] + ' sold') + '"><b>' + x[0] + '</b><span class="isgr__tr"><i style="width:calc((100% - 96px)*' + (x[1] / top).toFixed(3) + ')"></i><em>' + money(x[1]) + '</em></span><span>' + x[2].toLocaleString('en-US') + ' sold</span></div>';
    }).join('');
    box.style.visibility = '';
  };
  var edges = function () {
    var h = D.documentElement, w = h.clientWidth, i = [].slice.call(D.querySelectorAll('header img, .sp-header img')).filter(function (g) { var b = g.getBoundingClientRect(); return b.width > 150 && b.width / b.height > 3; })[0]; if (!i) { return; }
    var r = i.getBoundingClientRect(), l = r.left + r.width / 32, R = l;
    if (W.innerWidth >= 992) { [].forEach.call(D.querySelectorAll('header img, header svg, .sp-header img, .sp-header svg'), function (g) { var b = g.getBoundingClientRect(); if (b.width > 60 && b.width < 220 && b.left > w / 2) { R = w - b.right; } }); }
    if (l > 0 && l < w / 3) { h.style.setProperty('--isgr-l', l + 'px'); h.style.setProperty('--isgr-r', Math.max(R, 8) + 'px'); }
  };
  var form = function (c) {
    var f = $('form'), er = $('.isgr__er'), v = function (n) { return f.elements[n].value.trim(); };
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); if (v('website') || f.dataset.busy) { return; }
      var bad = [], em = v('email'), a = em.indexOf('@');
      if (!v('first')) { bad.push('first'); } if (!v('last')) { bad.push('last'); } if (a < 1 || em.indexOf('.', a) < a + 2 || em.indexOf(' ') > -1 || em.slice(-1) === '.') { bad.push('email'); }
      ['first', 'last', 'email'].forEach(function (n) { f.elements[n].classList.toggle('bad', bad.indexOf(n) > -1); });
      if (bad.length) { er.textContent = bad[0] === 'email' ? 'Please check the email address.' : 'Please fill in your name.'; f.elements[bad[0]].focus(); return; }
      f.dataset.busy = 1; er.textContent = '';
      var fail = function () { delete f.dataset.busy; er.textContent = 'That did not go through. Please try again.'; };
      var d = { kind: 'registration', formName: 'Market report: ' + scope + ', ' + k.cap, endpoint: '/isg/market-report', visitor: { firstName: v('first'), lastName: v('last'), account: em, phoneNumber: v('phone') },
        payload: { firstName: v('first'), lastName: v('last'), email: em, phone: v('phone'), question: 'Form: Market report sign-up; Area: ' + scope + '; Type: ' + k.cap, report: { place: slug, area: scope, type: kind, condition: c.c } } };
      D.dispatchEvent(new CustomEvent('isg:lead', { detail: d }));
      if (!d.sent) { fail(); return; }
      d.sent.then(function () {
        var b = $('.isgr__form');
        b.innerHTML = '<div role="status" tabindex="-1" style="outline:0"><h2>You are signed up</h2><p class="isgr__p">' + (host.dataset.auto ? 'The next time ' + k.one + ' sells in ' + esc(scope) + ', it will be in your report. It goes to ' + esc(em) + '.' : 'We have your sign-up for the ' + esc(scope) + ' report. It goes to ' + esc(em) + '.') + '</p></div>'; b.firstChild.focus({ preventScroll: true });
        if (W.innerWidth < 992) { b.scrollIntoView({ block: 'center' }); }
      }).catch(fail);
    });
  };
  var draw = function () {
    var s = D.createElement('style'); s.id = 'isgr-css'; s.textContent = css; D.head.appendChild(s);
    var up = isCounty ? ['/wi/', 'Northern Wisconsin'] : county ? ['/wi/' + county + '/', cap(county) + ', WI'] : ['/wi/' + slug + '/', name + ', WI'];
    host.innerHTML = '<div class="isgr__top"><div><p class="cb-title h2 isg-kicker"><a href="' + up[0] + '">' + up[1] + '</a></p><h1 class="cb-title h1">' + esc(name) + ' ' + k.h + 'Market Report</h1>' +
      '<p class="isgr__p">What ' + (kind === 'land' ? 'land is' : k.many + ' are') + ' selling for in ' + esc(name) + ', from recorded MLS sales.</p>' +
      '<div class="isgr__st"><div><span>' + k.cap + ' sold</span><b data-s="n">&nbsp;</b></div><div><span>Median price</span><b data-s="p">&nbsp;</b></div><div><span>Days to sell</span><b data-s="d">&nbsp;</b></div></div><p class="isgr__note"></p></div>' +
      '<div class="isgr__form"><h2>Get this report by email</h2><p class="isgr__p">When ' + k.one + ' sells in <span class="isgr__ar">' + esc(name) + '</span>, we will email you the price and the details. Once a month at most, and only when something has sold.</p>' +
      '<form class="isgr__f" novalidate><label>First name<input name="first" autocomplete="given-name"></label><label>Last name<input name="last" autocomplete="family-name"></label><label class="w">Email<input name="email" type="email" inputmode="email" autocomplete="email"></label><label class="w">Phone (optional)<input name="phone" type="tel" autocomplete="tel"></label>' +
      '<input class="isgr__hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="isgr__er" role="alert"></p><button type="submit" class="btn btn-spark btn-spark--square isg-noarrow">Email Me the Report</button></form></div></div>' +
      '<div class="isgr__yr" style="visibility:hidden"><h2 class="cb-title h2">Median Sale Price</h2><div class="isgr__bars" style="min-height:206px"></div></div>' +
      '<div class="isgr__go"><a class="btn btn-spark btn-spark--square" data-sold href="#">See What Sold</a><a class="btn btn-spark btn-spark--square isg-ghost isg-noarrow" href="/evaluation/">See What Yours Could Sell For</a></div>';
    edges(); W.addEventListener('resize', edges); [300, 1500, 4000].forEach(function (t) { setTimeout(edges, t); });
  };
  var run = function (c, back) {
    $('[data-sold]').href = '/listing/?status=sold&condition=' + encodeURIComponent(JSON.stringify(c)) + '&hideMap=0';
    var ok = true;
    return load(c, function (L) { ok = numbers(L); }).then(function (r) {
      if (!ok && back) { scope = cap(county); var ar = $('.isgr__ar'); if (ar) { ar.textContent = scope; } return run(condFor('/wi/' + county + '/'), false); }
      if (!ok) { throw new Error('too few'); }
      bars(r); return c;
    });
  };
  var boot = function () {
    if (!I.placeFor || !D.getElementById('page-container')) { return false; }
    host.dataset.on = 1; var m = D.getElementById('page-container'), c = condFor('/wi/' + slug + '/'); m.innerHTML = ''; m.appendChild(host); draw();
    var live = { c: c }; form(live);
    run(c, !!county && !isCounty).then(function (u) { live.c = u; }).catch(function () { $('.isgr__st').style.display = 'none'; $('.isgr__note').textContent = 'The sales figures could not be loaded just now. You can still sign up for the report.'; var y = $('.isgr__yr'); if (y) { y.remove(); } });
    return true;
  };
  if (!boot()) { var n = 0, iv = setInterval(function () { if (boot() || ++n > 200) { clearInterval(iv); } }, 50); }
})();
