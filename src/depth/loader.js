/* Listing and sold detail pages: find the lake from the listing's own location, draw its depth map above Key Details.
   A lake without a file, or a home not on it, leaves the page as it is. */
(function () {
  var BASE = window.ISG_DEPTH_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'depth/')) || '';
  function get(u) { return fetch(BASE + u).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  /* a lake page's own lake is the only one filled in navy, so its name is left off the map; its neighbors keep theirs (Alex 2026-12-22). Lake Superior is not a numbered page and keeps its own */
  if (/^[/]wi[/].*[0-9]{7}[/]?$/.test(location.pathname)) {
    var bare = document.createElement('style');
    bare.textContent = '.isg-wmap text.isg-wl--mb{visibility:hidden!important}'; document.head.appendChild(bare);
    isgChainLink(+location.pathname.match(/([0-9]{7})[/]?$/)[1]); return isgLakeMapDepth(get);
  }
  /* a page that shows several lakes together keeps every name */
  var here = location.pathname.replace(/[/]*$/, '/'), chain = CHAINS.filter(function (c) { return c[1] === here; })[0];
  if (chain) return isgLakeMapDepth(get, here.split('/').slice(-2)[0]);
  if (!/^[/](listing-detail|sold-listing[/]detail)[/]/.test(location.pathname)) return;
  var ONSHORE = 80;   /* metres from the water's edge */
  var NAMED = 300;    /* the same, when the listing itself names the lake: a lot set back from the water */

  var SECOND = 100;   /* a second lake this close is drawn with its own depths too: the home stands between two lakes */

  /* WGS84 to Wisconsin Transverse Mercator (EPSG:3071), metres */
  function wtm(lat, lon) {
    var R = Math.PI / 180, a = 6378137, f = 1 / 298.257222101, e = f * (2 - f), p = lat * R, A = (lon + 90) * R * Math.cos(p);
    var n = a / Math.sqrt(1 - e * Math.pow(Math.sin(p), 2)), T = Math.pow(Math.tan(p), 2), g = e / (1 - e), C = g * Math.pow(Math.cos(p), 2);
    var M = a * ((1 - e / 4 - 3 * e * e / 64 - 5 * e * e * e / 256) * p - (3 * e / 8 + 3 * e * e / 32 + 45 * e * e * e / 1024) * Math.sin(2 * p) +
      (15 * e * e / 256 + 45 * e * e * e / 1024) * Math.sin(4 * p) - 35 * e * e * e / 3072 * Math.sin(6 * p));
    return [520000 + .9996 * n * (A + (1 - T + C) * Math.pow(A, 3) / 6 + (5 - 18 * T + T * T + 72 * C - 58 * g) * Math.pow(A, 5) / 120),
      -4480000 + .9996 * (M + n * Math.tan(p) * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4) / 24 + (61 - 58 * T + T * T + 600 * C - 330 * g) * Math.pow(A, 6) / 720))];
  }
  function toShore(p, r) {
    for (var i = 0, m = 1e9; i < r.length; i++) {
      var a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy;
      var t = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q)) : 0;
      m = Math.min(m, Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]));
    }
    return m;
  }
  /* the page already waits for its photo (html.isg-ldh, about 2 s); this keeps it waiting for the map too, so nothing moves once it shows */
  var H = document.documentElement, hold = document.createElement('style');
  hold.textContent = 'html.isg-dmh body{opacity:0 !important}'; document.head.appendChild(hold);
  if (H.classList.contains('isg-ldh')) H.classList.add('isg-dmh');
  function show() { H.classList.remove('isg-dmh'); }
  setTimeout(show, 2500);
  function where() {
    var hit = null;
    [].forEach.call(document.querySelectorAll('input[type=hidden]'), function (i) {
      if (hit || i.value.indexOf('mapCenter') < 0) return;
      try { var c = JSON.parse(i.value); c = c.mapCenter || (c.data && c.data.mapCenter); if (+c.lat && +c.lng) hit = wtm(+c.lat, +c.lng); } catch (e) {}
    });
    return hit;
  }
  function spot() {
    return [].filter.call(document.querySelectorAll('.lofty-info-title'), function (e) { return /^key details$/i.test(e.textContent.trim()); })[0];
  }
  /* the lake the listing names, from the lake link under the breadcrumb; the page draws that link itself, so it is given a moment */
  function named(ix) {
    return new Promise(function (done) {
      var n = 0;
      (function look() {
        var a = document.querySelector('.isg-crumbs .isg-water a[href]'), m = a && a.getAttribute('href').match(/-([0-9]{7})[/]?$/);
        if (m) return done(ix[m[1]] ? m[1] : null);
        if (++n > 15) return done(null);
        setTimeout(look, 100);
      })();
    });
  }
  var index = get('index.json');
  function start() {
    var P = where();
    if (!P || document.querySelector('.isg-dm')) return show();
    function near(keys, reach) {
      return Promise.all(keys.map(function (k) { return get(k + '.json'); })).then(function (all) {
        var hits = [];
        all.forEach(function (d) {
          if (!d) return;
          var h = [P[0] - d.at[0], d.at[1] - P[1]], m = Math.min.apply(0, d.shore.map(function (r) { return toShore(h, r); }));
          if (m <= Math.max(reach, SECOND)) hits.push({ m: m, d: d, h: h });
        });
        hits.sort(function (a, b) { return a.m - b.m; });
        var best = hits[0];
        if (!best || best.m > reach) return null;
        /* the water beside the home is a lake we have a page for but no depth map: the lake next door is never shown in its place */
        if ((best.d.next || []).some(function (n) {
          for (var i = 0, r = []; i < n[2].length; i += 2) r.push([n[2][i], n[2][i + 1]]);
          return n[1] && !hits.some(function (o) { return o.d.page === n[1]; }) && toShore(best.h, r) < Math.min(best.m, ONSHORE);
        })) return null;
        if (hits[1] && hits[1].m <= SECOND) best.d.twin = hits[1].d;
        return best;
      });
    }
    index.then(function (ix) {
      if (!ix) return null;
      return near(Object.keys(ix).filter(function (k) {
        var b = ix[k];
        return P[0] > b[0] - SECOND && P[0] < b[0] + b[2] + SECOND && P[1] < b[1] + SECOND && P[1] > b[1] - b[3] - SECOND;
      }), ONSHORE).then(function (best) {
        return best || named(ix).then(function (k) { return k ? near([k], NAMED) : null; });
      });
    }).then(function (best) {
      var key = spot();
      if (!best || !key || document.querySelector('.isg-dm')) return;
      var st = document.createElement('style'); st.id = 'isg-depth-css'; st.textContent = CSS;
      /* the map's button goes to the lake's page, so the same link under the breadcrumb goes */
      if (best.d.page) st.textContent += '.isg-crumbs .isg-water a[href*="' + best.d.page + '"],.isg-crumbs .isg-water:not(:has(a:not([href*="' + best.d.page + '"]))){display:none}';
      document.head.appendChild(st);
      var host = document.createElement('section'); host.style.gridColumn = '1 / -1';
      key.parentNode.insertBefore(host, key);
      isgDepthMap(host, best.d, best.h, decodeURIComponent(location.pathname.replace(/[/]$/, '').split('/').pop()));
    }).then(show, show);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
