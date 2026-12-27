/* The river's name under the breadcrumb on listing pages always opens the search with that river's homes (Alex 2026-12-27: "why is flambeau river in
   the breadcrumb not clickable to go to the search page with flambeau river results?"). The MLS often leaves its water name blank, so a search by name
   misses most of them. Where the page left the name as plain text, the homes are found by the river's own line: a search ring round the river, river
   front only, and every home that is on another water taken out by its MLS number. Files: water-names/rivers, made by src/river-link/build.py. */
(function () {
  var IDX = !!window.ISG_LF || /(^|[.])idx[.]/.test(location.hostname), BASE = '@@BASE@@', state = {};
  if (!/^[/](listing-detail|sold-listing)[/]/.test(location.pathname)) return;
  function point() {
    var out = null;
    if (IDX) {
      [].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (e) {
        var m = !out && e.textContent.match(/"latitude"[: "]*(-?[0-9.]+)"?[, ]*"longitude"[: "]*(-?[0-9.]+)/); if (m) out = [+m[1], +m[2]];
      });
      return out;
    }
    [].forEach.call(document.querySelectorAll('input[type=hidden]'), function (i) {
      if (out || i.value.indexOf('mapCenter') < 0) return;
      var t = i.value.slice(i.value.indexOf('mapCenter')), a = t.match(/"lat"[: "]*(-?[0-9.]+)/), b = t.match(/"lng"[: "]*(-?[0-9.]+)/);
      if (a && b) out = [+a[1], +b[1]];
    });
    return out;
  }
  /* metres from a point to a line of [lat, lng ...] in 1/100000 degree */
  function away(p, l) {
    var kx = 1.1132 * Math.cos(p[0] * Math.PI / 180), ky = 1.1132, m = 1e9;
    for (var i = 0; i + 3 < l.length; i += 2) {
      var ax = (l[i + 1] - p[1] * 1e5) * kx, ay = (l[i] - p[0] * 1e5) * ky, dx = (l[i + 3] - l[i + 1]) * kx, dy = (l[i + 2] - l[i]) * ky, q = dx * dx + dy * dy;
      var t = q ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / q)) : 0;
      m = Math.min(m, Math.hypot(ax + dx * t, ay + dy * t));
    }
    return m;
  }
  function nearest(p, ls) { return ls.reduce(function (m, l) { return Math.min(m, away(p, l)); }, 1e9); }
  function plain(t) { return ' ' + String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' '; }
  function core(n) { return plain(n).replace(/ (north|south|east|west|middle|upper|lower|little|big|fork|branch|river|creek|brook|stream)(?= )/g, '').trim(); }
  function ask(c, page) {
    var q = encodeURIComponent(JSON.stringify(c));
    return fetch(IDX ? '/api-site/search/realTimeListings?page=' + page + '&pageSize=200&listingSource=all%20listings&condition=' + q
      : '/wp-admin/admin-ajax.php?action=lofty_idx_api&path=' + encodeURIComponent('/search/realTimeListings') + '&condition=' + q + '&pageSize=200&page=' + page + '&currPage=' + page + '&listingSort=RELEVANCE&listingType=all-listing', { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { j = j && j.data && !Array.isArray(j.data) ? j.data : j; if (!j || j.counts === undefined) throw 0; return j; });
  }
  function all(c) {
    return ask(c, 1).then(function (d) {
      var L = d.listings || d.list || [], n = +d.counts || 0;
      if (n > 600) throw 0;
      var more = []; for (var p = 2; L.length && (p - 1) * L.length < n; p++) more.push(ask(c, p));
      return Promise.all(more).then(function (r) { r.forEach(function (d) { L = L.concat(d.listings || d.list || []); }); if (L.length < n) throw 0; return L; });
    });
  }
  function find(name) {
    var at = point();
    if (!at) return Promise.resolve('');
    return fetch(BASE + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (rs) {
      var R = rs.slice().sort(function (a, b) { return nearest(at, a.m) - nearest(at, b.m); })[0];
      if (nearest(at, R.m) > 3000) return '';
      var ring = []; for (var i = 0; i < R.r.length; i += 2) ring.push({ lat: R.r[i] / 1e5, lng: R.r[i + 1] / 1e5 });
      ring.push(ring[0]);
      var c = { location: { mapPath: ring }, 'waterFrontY/N': ['Yes'] }, me = core(name), mq = plain(name).match(/ (north|south|east|west|middle|little|big|upper|lower)( fork| branch)? /), mine = mq ? new RegExp(mq[0].trim() + ' (of )?(the )?' + me) : /^$/;
      return all(c).then(function (L) {
        var keep = 0, drop = [];
        L.forEach(function (x) {
          var p = [+x.latitude, +x.longitude], d = nearest(p, R.m), words = plain(x.detailsDescribe), front = x.waterfrontDescription || '';
          var ok = /river|stream|creek/i.test(front), said = me && words.indexOf(' ' + me + ' ') >= 0;
          /* the remarks name one of its forks that is a river of its own (South Fork of the Flambeau) */
          var fork = R.s.some(function (n) { var q = plain(n).match(/ (north|south|east|west|middle|little|big|upper|lower)( fork| branch)? /); return q && new RegExp(q[0].trim() + ' (of )?(the )?' + me).test(words); }) && !mine.test(words);
          var closer = R.o.some(function (o) { return away(p, o[1]) < d; });
          var rival = R.o.some(function (o) { var k = core(o[0]); return k && k !== me && words.indexOf(' ' + k + ' river ') >= 0; });
          if (ok) ok = plain(x.waterBody || x.bodyOfWater) === plain(name) || d <= 150 && !fork || d <= 800 && !fork && (said || !closer && !rival) || d <= 1800 && said && !fork && !closer;
          if (ok) keep++; else if (x.mlsListingId) drop.push(String(x.mlsListingId));
        });
        if (!keep) return '';
        if (drop.length) c.excludeMlsListingID = drop;
        var q = encodeURIComponent(JSON.stringify(c));
        return IDX ? '/listing?listingSource=all%20listings&condition=' + q + '&page=1' : '/listing/?condition=' + q + '&water=' + encodeURIComponent(name);
      });
    });
  }
  function look() {
    var e = document.querySelector('.isg-crumbs .isg-water span.isg-river');
    if (!e) return;
    var name = e.textContent.replace(/ [(]Waterfront[)]$/, ''), k = location.pathname + '|' + name, s = state[k];
    /* the page's own link by MLS name comes a moment after the name; it goes first */
    if (!s) { state[k] = { at: Date.now() }; return; }
    if (!s.asked && Date.now() - s.at > 2500) { s.asked = 1; find(name).then(function (h) { s.href = h; look(); }).catch(function () {}); }
    if (!s.href) return;
    var a = document.createElement('a'); a.className = 'isg-river'; a.href = s.href; a.textContent = e.textContent; e.parentNode.replaceChild(a, e);
  }
  setInterval(look, 500);
})();
