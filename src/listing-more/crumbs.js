/* Listing search breadcrumb from any search, and the breadcrumb data Google reads.
   Search pages: /listing/ and /sold-listing/. Follows the search as it changes without a reload.
   Backslash-free on purpose. */
(function () {
  if (window.__isgCrumbs) { return; }
  window.__isgCrumbs = 1;
  var P = location.pathname;
  var isSearch = P === '/listing' || P === '/listing/' || P === '/sold-listing' || P === '/sold-listing/';
  var isDetail = P.indexOf('/listing-detail/') === 0 || P.indexOf('/sold-listing/detail/') === 0;
  var isArea = P.indexOf('/wi/') === 0;

  function I() { return window.ISG || {}; }
  function slug(n) { return n.toLowerCase().split('.').join('').split("'").join('').split(' ').join('-'); }
  function esc(s) { return String(s).split('&').join('&amp;').split('<').join('&lt;').split('"').join('&quot;'); }
  function isZip(s) { return s.length === 5 && String(Number(s)) === s; }
  function title(s) { return s.toLowerCase().split(' ').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' '); }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function hasPage(u) { return (I().ENABLED || []).indexOf(u) >= 0; }

  /* every [zip, town, county slug] the site knows */
  var rows = null;
  function table() {
    if (rows) { return rows; }
    var S = I();
    if (!S.COUNTIES || !S.zsOf) { return null; }
    rows = [];
    Object.keys(S.COUNTIES).forEach(function (c) {
      S.zsOf(c).forEach(function (z) { rows.push([z[0], z[1], c]); });
    });
    return rows;
  }
  function canon(name) {
    var n = name.trim().toLowerCase(), T = I().TOWNS || {}, k, hit = '';
    for (k in T) {
      if (slug(n) === k || (T[k].city || []).some(function (c) { return c.toLowerCase() === n; })) { hit = k; break; }
    }
    if (hit) {
      var t = table().filter(function (r) { return slug(r[1]) === hit; })[0];
      return t ? t[1] : title(hit.split('-').join(' '));
    }
    var r = table().filter(function (x) { return x[1].toLowerCase() === n; })[0];
    return r ? r[1] : '';
  }
  function countyOf(name) {
    var n = name.trim().toLowerCase(), c = slug(n.split(' county').join('')) + '-county';
    return (I().COUNTIES || {})[c] ? c : '';
  }

  function read() {
    var L = null;
    try { L = (JSON.parse(new URLSearchParams(location.search).get('condition') || 'null') || {}).location; } catch (e) { L = null; }
    var o = { zips: [], towns: [], counties: [] };
    if (!L) { return o; }
    function town(s) {
      var n = canon(s.split(',')[0]);
      if (n) { o.towns.push(n); }
    }
    (L.zipCode || []).forEach(function (z) { o.zips.push(String(z)); });
    (L.city || []).forEach(function (c) { town(String(c)); });
    (L.county || []).forEach(function (c) { var k = countyOf(String(c).split(',')[0]); if (k) { o.counties.push(k); } });
    (L.none || []).forEach(function (s) {
      s = String(s).trim();
      if (isZip(s)) { o.zips.push(s); return; }
      var one = s.split(',')[0];
      if (one.toLowerCase().indexOf(' county') > 0) { var k = countyOf(one); if (k) { o.counties.push(k); } } else { town(one); }
    });
    o.zips = uniq(o.zips); o.towns = uniq(o.towns); o.counties = uniq(o.counties);
    return o;
  }

  /* a search opened from a river's name on a listing page (src/river-link) is a ring with no place in it: the river's name stands in the breadcrumb
     until the visitor searches somewhere else */
  function ringAt() {
    try { var m = JSON.parse(new URLSearchParams(location.search).get('condition')).location.mapPath; return JSON.stringify(typeof m === 'string' ? m : m[0]); } catch (e) { return ''; }
  }
  var WATER = null;
  try { var wn = new URLSearchParams(location.search).get('water'); if (isSearch && wn && wn.length < 60 && ringAt()) { WATER = [wn, ringAt()]; } } catch (e) { WATER = null; }

  /* the plugin soon swaps the ring in the address for its own short code: the first such swap is still the same search */
  function onWater() {
    var r = WATER && ringAt();
    if (r && r !== WATER[1] && WATER[1].charAt(0) === '{' && r.charAt(0) === '"') { WATER[1] = r; }
    return !!r && r === WATER[1];
  }

  function link(t, u) { return u ? '<a href="' + u + '">' + esc(t) + '</a>' : '<span>' + esc(t) + '</span>'; }
  function cName(c) { return title(c.split('-').join(' ')); }

  function build() {
    var s = read(), T = table();
    var named = s.towns.slice(), cs = s.counties.slice();
    s.zips.forEach(function (z) {
      var here = T.filter(function (r) { return r[0] === z; });
      var picked = here.filter(function (r) { return named.indexOf(r[1]) >= 0; });
      (picked.length ? picked : here).forEach(function (r) {
        if (s.towns.indexOf(r[1]) < 0) { s.towns.push(r[1]); }
        if (!s.counties.length) { cs.push(r[2]); }
      });
    });
    if (!s.counties.length) {
      named.forEach(function (n) { T.forEach(function (r) { if (r[1] === n) { cs.push(r[2]); } }); });
    }
    cs = uniq(cs).sort();
    if (!cs.length && !s.towns.length && !s.zips.length) { return onWater() ? link('WI', '/wi/') + '<span class="sep">›</span>' + link(WATER[0], '') : ''; }
    var out = [link('WI', '/wi/')];
    if (cs.length > 1 && cs.length < 4) {
      out.push('<span class="isg-crumb__stack">' + cs.map(function (c) { return link(cName(c), '/wi/' + c + '/'); }).join('') + '</span>');
    } else if (cs.length === 1) { out.push(link(cName(cs[0]), '/wi/' + cs[0] + '/')); }
    var tw = s.towns.slice(0, 3).map(function (n) {
      var u = '/wi/' + slug(n) + '/';
      return link(n, hasPage(u) ? u : '');
    }).join('<span class="isg-crumb__and">, </span>');
    if (s.towns.length > 3) { tw += '<span class="isg-crumb__and"> and ' + (s.towns.length - 3) + ' more</span>'; }
    /* a zip is shown beside its own town or towns only, never after a list of other places */
    var zipTowns = T.filter(function (r) { return r[0] === s.zips[0]; }).map(function (r) { return r[1]; });
    if (s.zips.length === 1 && s.towns.every(function (n) { return zipTowns.indexOf(n) >= 0; })) {
      var own = s.towns.length === 1 && hasPage('/wi/' + slug(s.towns[0]) + '/') ? '/wi/' + slug(s.towns[0]) + '/' : '/wi/' + s.zips[0] + '/';
      tw += (tw ? '<span class="sep">/</span>' : '') + link(s.zips[0], T.some(function (r) { return r[0] === s.zips[0]; }) ? own : '');
    }
    if (tw) { out.push(tw); }
    return out.join('<span class="sep">›</span>');
  }

  var last = null;
  function paint() {
    var top = document.querySelector('.lofty-listing-top');
    if (!top || !table()) { return; }
    var next = top.nextElementSibling;
    var nav = next && next.classList.contains('isg-crumb') ? next : null;
    var html = build();
    if (!html && !nav) { return; }
    if (!html) { html = link('WI', '/wi/'); }
    if (nav && nav.__isgHtml === html) { return; }
    if (!nav) {
      nav = document.createElement('nav');
      nav.className = 'isg-crumb';
      nav.setAttribute('aria-label', 'Breadcrumb');
      top.parentNode.insertBefore(nav, top.nextSibling);
    }
    /* the water name and the sold switch live in this row too: leave them */
    var keep = [].filter.call(nav.children, function (c) {
      return c.classList.contains('isg-wcrumb') || c.classList.contains('isg-stsw-map');
    });
    if (last !== null && last !== location.search) {
      keep = keep.filter(function (c) { return !c.classList.contains('isg-wcrumb'); });
      nav.removeAttribute('data-wk');
    }
    nav.innerHTML = html;
    keep.forEach(function (c) { nav.appendChild(c); });
    nav.__isgHtml = html;
    last = location.search;
  }

  function css() {
    if (document.getElementById('isg-crumb-more-css')) { return; }
    var s = document.createElement('style');
    s.id = 'isg-crumb-more-css';
    s.textContent = '.isg-crumb__stack{display:inline-flex;flex-direction:column;line-height:1.35;}' +
      '.isg-crumb{display:flex;flex-wrap:wrap;align-items:center;row-gap:4px;margin:2px 0 16px;font:400 14px/1.4 Roboto,sans-serif;letter-spacing:.5px;color:#333;}' +
      '.isg-crumb .sep{margin:0 8px;color:#333;}.isg-crumb a{color:#111 !important;text-decoration:none !important;}' +
      '.isg-crumb a:hover{text-decoration:underline !important;}.isg-crumb__and{white-space:pre;}';
    document.head.appendChild(s);
  }

  /* breadcrumb data for search engines: only places that have a page */
  function data(list) {
    var o = {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: list.map(function (x, i) {
        var e = { '@type': 'ListItem', position: i + 1, name: x[0] };
        if (x[1]) { e.item = x[1]; }
        return e;
      })
    };
    var t = JSON.stringify(o), s = document.getElementById('isg-crumb-ld');
    if (!s) {
      s = document.createElement('script');
      s.type = 'application/ld+json'; s.id = 'isg-crumb-ld';
      document.head.appendChild(s);
    }
    if (s.textContent !== t) { s.textContent = t; }
  }
  function abs(u) { return new URL(u, location.origin).href.split('?')[0].split('#')[0]; }
  function here() { return location.origin + P; }
  function text(e) { return e ? e.textContent.split(String.fromCharCode(10)).join(' ').trim() : ''; }

  function areaData() {
    var h = text(document.querySelector('h1'));
    if (!h) { return false; }
    var list = [['Wisconsin', location.origin + '/wi/']];
    if (P !== '/wi/') {
      var k = [].filter.call(document.querySelectorAll('.isg-kicker a.isg-kick'), function (a) { return abs(a.href) !== list[0][1]; });
      if (k.length === 1) {
        var n = text(k[0]).split(',')[0], c = uniq((table() || []).filter(function (r) { return '/wi/' + slug(r[1]) + '/' === new URL(k[0].href).pathname; }).map(function (r) { return r[2]; }));
        if (c.length === 1) { list.push([cName(c[0]), location.origin + '/wi/' + c[0] + '/']); }
        list.push([n, abs(k[0].href)]);
      }
      list.push([h, here()]);
    }
    if (list.length > 1) { data(list); }
    return true;
  }
  function detailData() {
    var nav = document.querySelector('nav.isg-crumbs');
    if (!nav) { return false; }
    var list = [];
    [].forEach.call(nav.querySelectorAll('a[href]'), function (a) {
      var t = text(a);
      if (t && a.getAttribute('href').indexOf('#') !== 0) { list.push([t === 'WI' ? 'Wisconsin' : t, abs(a.href)]); }
    });
    if (!list.length) { return false; }
    var name = text(document.querySelector('.isg-ld-street')) || P.split('/').filter(Boolean).pop().split('-').join(' ');
    list.push([name, here()]);
    data(list);
    return true;
  }

  function go() {
    if (isSearch) { css(); paint(); setInterval(paint, 700); return; }
    var f = isDetail ? detailData : isArea ? areaData : null;
    if (!f) { return; }
    /* the page's own crumbs gain their links a moment after load */
    [300, 1500, 4000, 8000].forEach(function (t) { setTimeout(f, t); });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();
