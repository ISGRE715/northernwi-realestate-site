/* isg-lsfit: a search with no place picked (and, on computers, a whole-state search) opens its map on the homes it found,
   not on one street in the woods. /listing/ and /sold-listing/. On phones isg-lsphone.js already does whole-state searches on /listing/.
   The search app opens such a search at street level on its first home. Our Sales (team=1) sets its own view. No backslashes. */
(function () {
  var here = location.pathname.replace(/[/]$/, '');
  if (window.__isgLsFit || (here !== '/listing' && here !== '/sold-listing')) return;
  window.__isgLsFit = 1;
  var small = window.matchMedia('(max-width: 991px)'), map = null, asked = 0, touched = 0;
  if (new URLSearchParams(location.search).get('team') === '1') return;
  ['pointerdown', 'wheel', 'touchstart'].forEach(function (k) { document.addEventListener(k, function (e) { if (e.target.closest && e.target.closest('.site-map')) touched = 1; }, { capture: true, passive: true }); });

  /* the search in the address, when it is one of ours: no place at all, or nothing but a state */
  function want() {
    var q = new URLSearchParams(location.search), c; if (q.get('rect')) return null;
    try { c = JSON.parse(q.get('condition') || '{}') || {}; } catch (e) { return null; }
    if (c.mlsListingId || c.radius || c.mapPath) return null;
    var l = c.location || {}, k = Object.keys(l).filter(function (x) { return l[x] && (l[x].length || (typeof l[x] === 'object' && Object.keys(l[x]).length)); });
    if (k.length && (k.length > 1 || k[0] !== 'state' || (small.matches && here === '/listing'))) return null;
    return { c: JSON.stringify(c), t: here === '/sold-listing' || q.get('status') === 'sold' ? 'sold-listing' : 'all-listing' };
  }
  function box() { var b = document.querySelector('.site-map .map-box') || document.querySelector('.site-map'); return b ? b.getBoundingClientRect() : { width: 0, height: 0 }; }

  function fit() {
    var w = want(); if (asked || !w) return; asked = 1;
    fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings&mobile=true&mapSearch=true&layoutType=map&listingSort=RELEVANCE&listingType=' + w.t + '&featureListingName=&zoom=10&rect=90,-180,-90,180&condition=' + encodeURIComponent(w.c) + '&timezone=GMT-0600').then(function (r) { return r.json(); }).then(function (j) {
      var d = j.data || {}, p = [], all = 0;
      function add(h, n) { var a = +h.latitude, o = +h.longitude; if (a && o) { p.push([a, o, n]); all += n; } }
      (d.house || []).forEach(function (h) { add(h, 1); }); (d.aggregation || []).forEach(function (g) { add(g, +g.count || 1); });
      if (!p.length) return;
      /* a few homes far from the rest do not decide the view */
      function edge(i, f) { var s = p.slice().sort(function (a, b) { return a[i] - b[i]; }), n = 0, k = 0; while (k < s.length - 1 && (n += s[k][2]) < all * f) k++; return s[k][i]; }
      var so = edge(0, .03), no = edge(0, .97), we = edge(1, .03), ea = edge(1, .97), n = 0;
      function go() {
        var k = box(), now = want(); if (touched || !now || now.c !== w.c || !map || k.width < 50) return;
        var y = function (v) { v = v * Math.PI / 180; return (1 - Math.log(Math.tan(v) + 1 / Math.cos(v)) / Math.PI) / 2; };
        var z = Math.min(Math.log((k.width - 60) / 256 / Math.max((ea - we) / 360, 1e-7)) / Math.LN2, Math.log((k.height - 100) / 256 / Math.max(y(so) - y(no), 1e-7)) / Math.LN2, 13);
        map.getViewModel().setLookAtData({ position: { lat: (no + so) / 2, lng: (we + ea) / 2 }, zoom: z }, false);
        return z;
      }
      var z = go();
      /* the search app sets its own street view when its first answer lands, sometimes after this */
      var t = setInterval(function () { if (touched || ++n > 16) return clearInterval(t); if (z == null || map.getZoom() > z + 1.5) z = go(); }, 250);
    }).catch(function () { });
  }
  function hook() {
    var P = window.H && window.H.Map && window.H.Map.prototype; if (!P || P.__lsfHook) return; P.__lsfHook = 1;
    ['getZoom', 'getViewPort', 'getViewModel'].forEach(function (k) { var f = P[k]; P[k] = function () { if (map !== this) { map = this; setTimeout(fit, 0); } return f.apply(this, arguments); }; });
  }
  hook();
  document.addEventListener('load', function (e) { if (e.target.tagName === 'SCRIPT') hook(); }, true);
})();
