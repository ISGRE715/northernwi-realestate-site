/* Listing and sold detail pages: find the lake from the listing's own location, draw its depth map above Key Details.
   A lake without a file, or a home not on it, leaves the page as it is. */
(function () {
  var BASE = window.ISG_DEPTH_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'depth/')) || '';
  /* the ISG site (Lofty) shows the same maps on its listing pages; the lake pages they link to are on northernwi.realestate */
  var ISG = /(^|[.])inter-state[.]realestate$/.test(location.hostname), HOME = 'https://northernwi.realestate';
  var early = {};
  function get(u) { return early[u] || load(u); }
  function load(u) { return fetch(BASE + u).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { return ISG && d && d.shore ? abroad(d) : d; }).catch(function () { return null; }); }
  function abroad(d) {
    function to(p) { return p && p.charAt(0) === '/' ? HOME + p : p; }
    if (d.page) d.page = to(d.page);
    (d.next || []).forEach(function (n) { n[1] = to(n[1]); n[0] = n[0].replace(/ \d{3}$/, ''); });
    (d.info || []).forEach(function (g) { if (g[3]) g[3] = to(g[3]); g[1].forEach(function (f) { if (f[2]) f[2] = to(f[2]); }); });
    return d;
  }
  /* a lake page's own lake is the only one filled in navy, so its name is left off the map; its neighbors keep theirs (Alex 2026-12-22). Lake Superior is not a numbered page and keeps its own */
  if (/^[/]wi[/].*[0-9]{7}[/]?$/.test(location.pathname)) {
    var bare = document.createElement('style');
    bare.textContent = '.isg-wmap text.isg-wl--mb{visibility:hidden!important}'; document.head.appendChild(bare);
    /* the lake's files are asked for now, not once the page's own map is up */
    ['index.json', location.pathname.match(/([0-9]{7})[/]?$/)[1] + '.json'].forEach(function (u) { early[u] = load(u); });
    isgChainLink(+location.pathname.match(/([0-9]{7})[/]?$/)[1]); return isgLakeMapDepth(get, null, wtm);
  }
  /* a page that shows several lakes together keeps every name */
  var here = location.pathname.replace(/[/]*$/, '/'), chain = CHAINS.filter(function (c) { return c[1] === here; })[0];
  if (chain) { ['index.json', 'chain-' + here.split('/').slice(-2)[0] + '.json'].forEach(function (u) { early[u] = load(u); }); var src = document.createElement('style'); src.textContent = '.isg-wsrc{display:none!important}'; document.head.appendChild(src); return isgLakeMapDepth(get, here.split('/').slice(-2)[0], wtm); }
  if (here === '/wi/lake-superior/') { (function look(n) { if (document.querySelector('.isg-heromap .isg-wmap__svg')) isgLakeShow(); else if (n) setTimeout(function () { look(n - 1); }, 50); })(400); return; }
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
  function show() { H.classList.remove('isg-dmh'); if (!H.hasAttribute('data-isg-dm') || document.querySelector('.isg-dm')) H.setAttribute('data-isg-dm', document.querySelector('.isg-dm') ? '1' : '0'); }
  setTimeout(function () { H.classList.remove('isg-dmh'); }, 2500);
  function where() {
    var hit = null;
    if (ISG) {   /* the listing's structured data; a sold page's is a rough point up to a mile off, so there only its map frame counts */
      if (!/^[/]sold-listing/.test(location.pathname)) [].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (e) {
        var m = !hit && e.textContent.match(/"latitude"[: "]*(-?[0-9.]+)"?[, ]*"longitude"[: "]*(-?[0-9.]+)/);
        if (m) { where.at = [+m[1], +m[2]]; hit = wtm(+m[1], +m[2]); }
      });
      [].forEach.call(document.querySelectorAll('.md-map iframe, iframe[src*="maps.google"]'), function (e) {
        var m = !hit && decodeURIComponent(e.getAttribute('src') || e.getAttribute('data-src') || '').match(/[?&]q=(-?[0-9.]+),(-?[0-9.]+)/);
        if (m) { where.at = [+m[1], +m[2]]; hit = wtm(+m[1], +m[2]); }
      });
      return hit;
    }
    [].forEach.call(document.querySelectorAll('input[type=hidden]'), function (i) {
      if (hit || i.value.indexOf('mapCenter') < 0) return;
      try { var c = JSON.parse(i.value); c = c.mapCenter || (c.data && c.data.mapCenter); if (+c.lat && +c.lng) hit = wtm(+c.lat, +c.lng); } catch (e) {}
    });
    return hit;
  }
  function spot() {
    if (ISG) {
      var t = [].filter.call(document.querySelectorAll('.detail-info-group .detail-title'), function (e) { return /^key details$/i.test(e.textContent.trim()); })[0];
      return t && t.closest('.key-info');
    }
    return [].filter.call(document.querySelectorAll('.lofty-info-title'), function (e) { return /^key details$/i.test(e.textContent.trim()); })[0];
  }
  /* Lake Superior is kept as many overlapping maps under ten-digit town codes, each cut so the homes it is for see their whole town or four miles of shore
     each way, whichever is more: a home gets the map cut for the shore nearest it, its own town's first */
  function stretch(keys, ix, P) {
    var sup = keys.filter(function (k) { return k.length > 7; }), rest = keys.filter(function (k) { return k.length === 7; });
    if (!sup.length) return Promise.resolve(rest);
    return get('superior.json').then(function (S) {
      if (!S) return rest.concat(sup.slice(0, 1));
      function within(code) {
        var h = false;
        (S.town[code] || []).forEach(function (r) {
          for (var i = 0, j = r.length - 2; i < r.length; j = i, i += 2)
            if ((r[i + 1] > P[1]) !== (r[j + 1] > P[1]) && P[0] < (r[j] - r[i]) * (P[1] - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) h = !h;
        });
        return h;
      }
      function far(k) {
        var n = 1e9; (S.spots[k] || []).forEach(function (v, i, a) { if (i % 2 === 0) n = Math.min(n, Math.hypot(v - P[0], a[i + 1] - P[1])); });
        return n + (within(k.slice(0, 10)) ? 0 : 5e3);
      }
      return rest.concat(sup.map(function (k) { return [far(k), k]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 1).map(function (x) { return x[1]; }));
    });
  }
  /* the lake the listing names, from the lake link under the breadcrumb; the page draws that link itself, so it is given a moment */
  function named(ix, sup) {
    if (ISG) {
      var row = [].filter.call(document.querySelectorAll('.info-content'), function (r) { var t = r.querySelector('.info-title'); return t && /^body of water$/i.test(t.textContent.trim()); })[0];
      var said = row && row.querySelector('.info-data');
      if (sup && said && /^lake superior/i.test(said.textContent.trim())) return Promise.resolve(sup);
      var at = said && window.ISGWaterName && where.at;
      if (!at) return Promise.resolve(null);
      return window.ISGWaterName.resolve(BASE.replace(/depth[/]$/, 'water-names/tiles/'), said.textContent.trim(), '', at[0], at[1]).then(function (w) { return w.wbic && ix[w.wbic] ? String(w.wbic) : null; });
    }
    return new Promise(function (done) {
      var n = 0;
      (function look() {
        var a = document.querySelector('.isg-crumbs .isg-water a[href]'), m = a && a.getAttribute('href').match(/-([0-9]{7})[/]?$/);
        if (m) return done(ix[m[1]] ? m[1] : null);
        if (sup && a && /lake-superior/.test(a.getAttribute('href'))) return done(sup);
        if (++n > 15) return done(null);
        setTimeout(look, 100);
      })();
    });
  }
  /* the ISG site: a white lifted panel on its gray page, and Lofty's own names for the two typefaces (one name per weight) */
  function lofty(css) {
    return css.replace(/font:([0-9]+) ([^;}]*?)(Roboto|Manrope),/g, 'font:400 $2font-$3-$1,$3,').replace('font-family:Roboto,', 'font-family:font-Roboto-400,Roboto,') +
      '.isg-dm svg text[style*="700"]{font-family:font-Roboto-700,Roboto!important;font-weight:400!important}' +
      '.isg-dm{box-sizing:border-box;background:#fff;border-top:0;padding:24px;margin:0 0 32px;box-shadow:var(--isg-sh-2,0 8px 24px rgba(12,15,36,.12))}' +
      '@media(max-width:767px){.isg-dm{padding:18px 15px}}';
  }
  /* the height a visitor sees at once: the screen (a phone's with its address bar showing) less the site's sticky header and bottom bar, and a little air */
  var probe;
  function room() {
    if (!probe) { probe = document.createElement('div'); probe.style.cssText = 'position:fixed;top:0;left:-9px;width:1px;height:100vh;height:100svh;visibility:hidden;pointer-events:none'; document.body.appendChild(probe); }
    function bar(sel, least) {
      return [].reduce.call(document.querySelectorAll(sel), function (m, e) { return /fixed|sticky/.test(getComputedStyle(e).position) ? Math.max(m, e.offsetHeight) : m; }, least);
    }
    var phone = ISG ? document.body.classList.contains('mobile') : innerWidth < 992;
    return Math.min(innerHeight, probe.offsetHeight || innerHeight) - 24 -
      (ISG ? bar('.pc-fixed-banner,.mobile-fixed-banner', phone ? 86 : 111) + bar('.detail-bottom-menu', phone ? 65 : 0)
        : bar('.sp-header', phone ? 88 : 164) + bar('.lofty-mobile-fix-bottom', phone ? 70 : 0));
  }
  /* the town in the page's title (14615 Cranberry River Rd, Herbster, WI 54844) */
  function town() { var m = document.title.match(/, *([^,]+), *WI\b/); return m ? m[1].trim() : ''; }
  /* the listing itself names the river, not only a road called after it */
  function says(n) {
    var t = (document.querySelector(ISG ? '#main, main, body' : 'main, body') || document.body).textContent;
    return new RegExp('\\b' + n.replace(/^(St[.]|East|West|North|South)( Fork)? /, '').replace(/[.*+?^$(){}|]/g, '.') + '\\b(?! *(?:Rd|Road|Dr|Drive|Ln|Lane|Trl|Trail|St|Street|Ave|Avenue|Ct|Way|Cir|Pl)\\b)', 'i').test(t);
  }
  /* The river under the breadcrumb comes from the river section itself, on both sites, so a page never has one without the other (Alex 2026-12-24: "address
     the root cause"). The sites' own line reads the MLS Body of Water, which is often blank, and stays away when no other home shares it. If the MLS names a
     different water, such as a lake the river runs into, the site's link to it stays beside the river */
  function riverLine(name) {
    var raw = null, link = '', asked = 0, began = Date.now(), sold = /^[/]sold-listing/.test(location.pathname);
    function row(k) {
      var v = '';
      [].forEach.call(document.querySelectorAll(ISG ? '.info-content' : '.lofty-detail-key-detail-item'), function (e) {
        var t = e.querySelector(ISG ? '.info-title' : '.lofty-key'), d = e.querySelector(ISG ? '.info-data' : '.lofty-value');
        if (!v && t && d && t.textContent.trim().toLowerCase() === k) v = d.textContent.trim();
      });
      return v;
    }
    function words(t) { return t.toLowerCase().replace(/[^a-z]+/g, ' ').split(' ').filter(function (w) { return w.length > 1 && !/^(river|creek|brook|stream|fork|frk|fk|br|branch|north|south|east|west|middle|upper|lower|little|big|st|saint|the|of)$/.test(w); }); }
    var mine = words(name);
    function same(t) { var w = words(t); return !/\b(lake|flowage|pond|bay)\b/i.test(t) && (t.trim().toLowerCase() === name.toLowerCase() || w.some(function (x) { return mine.indexOf(x) >= 0; }) || !mine.length && !w.length && t.trim().toLowerCase().split(' ')[0] === name.toLowerCase().split(' ')[0]); }
    function put() {
      var crumbs = document.querySelector('.isg-crumbs:not(.isg-scrumbs)'), county = row('county').replace(/ +county$/i, '');
      if (!crumbs || !county && Date.now() - began < 6000) return;
      if (raw === null) raw = row('body of water');
      var parts = raw.split(','), also = raw && !parts.some(same) && !/^(other|named|unnamed|none|unknown|no|n[/]?a|not applicable|river|creek|lake|pond)\b *([(-]|river|creek|lake|or\b|see\b|$)/i.test(raw.trim());
      var line = crumbs.querySelector(':scope > .isg-water');
      if (line && line.querySelector('.isg-river')) return;
      /* the site draws its link to the other water a moment later; it is waited for, then the river goes up alone */
      if (!line && also && Date.now() - began < 2500) return;
      if (!line) { line = document.createElement('div'); line.className = 'isg-water'; crumbs.appendChild(line); }
      if (!also) line.textContent = '';
      var place = [].some.call(crumbs.querySelectorAll('a, span'), function (e) { return !e.closest('.isg-water') && e.textContent.trim().toLowerCase() === name.toLowerCase(); });
      var a = document.createElement(link ? 'a' : 'span'); a.className = 'isg-river'; a.textContent = place ? name + ' (Waterfront)' : name; if (link) a.href = link;
      if (line.firstChild) { var sep = document.createElement('span'); sep.textContent = '/'; sep.style.margin = '0 8px'; line.insertBefore(sep, line.firstChild); }
      line.insertBefore(a, line.firstChild);
      if (!asked && county) { asked = 1; others(county, also ? [name] : [name].concat(raw && raw.toLowerCase() !== name.toLowerCase() ? [raw] : []), raw && !also && !sold ? 1 : 0); }
    }
    /* the name links to the other homes the MLS puts on this river, when there are any */
    function others(county, waters, own) {
      var c = { location: { county: [county + ', WI', county + ' County, WI'] } }; c[ISG ? 'waterbody' : 'waterBody'] = waters;
      var q = encodeURIComponent(JSON.stringify(c));
      fetch(ISG ? '/api-site/search/realTimeListings?page=1&pageSize=1&listingSource=all%20listings&condition=' + q
        : '/wp-admin/admin-ajax.php?action=lofty_idx_api&path=' + encodeURIComponent('/search/realTimeListings') + '&condition=' + q + '&pageSize=1&page=1&currPage=1&listingSort=RELEVANCE&listingType=all-listing', { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
          j = j && j.data && !Array.isArray(j.data) ? j.data : j;
          if (!j || (Number(j.counts) || 0) - own < 1) return;
          link = ISG ? '/listing?listingSource=all%20listings&condition=' + q + '&page=1' : '/listing/?condition=' + q;
          var e = document.querySelector('.isg-crumbs .isg-river'); if (!e || e.href) return;
          var a = document.createElement('a'); a.className = 'isg-river'; a.href = link; a.textContent = e.textContent; e.parentNode.replaceChild(a, e);
        }).catch(function () {});
    }
    put(); setInterval(put, 500);
  }
  var index = get('index.json');
  var tries = 0;
  function start() {
    var P = where();
    if (ISG && (!P || !spot())) { if (++tries < 80) setTimeout(start, 250); return; }   /* Lofty draws the page after it loads */
    if (!P || document.querySelector('.isg-dm')) return show();
    function inside(p, r) {
      for (var i = 0, j = r.length - 1, on = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) on = !on;
      return on;
    }
    function near(keys, reach) {
      return Promise.all(keys.map(function (k) { return get(k + '.json'); })).then(function (all) {
        var hits = [];
        all.forEach(function (d) {
          if (!d) return;
          var h = [P[0] - d.at[0], d.at[1] - P[1]], m = Math.min.apply(0, d.shore.map(function (r) { return toShore(h, r); }));
          /* every home on a named island is on its map, however far from the water */
          if ((d.isle || []).some(function (n) { return inside(h, d.shore[n[1]]); })) m = 0;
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
        if (hits[1] && hits[1].m <= SECOND && !best.d.city && !hits[1].d.city) best.d.twin = hits[1].d;
        return best;
      });
    }
    /* asked for at once, beside the lake files, so a river home's map is there when the page shows */
    var river = isgRiver(get, P, NAMED, town()).catch(function () { return null; });
    var lake = index.then(function (ix) {
      if (!ix) return null;
      return stretch(Object.keys(ix).filter(function (k) {
        var b = ix[k];
        return P[0] > b[0] - SECOND && P[0] < b[0] + b[2] + SECOND && P[1] < b[1] + SECOND && P[1] > b[1] - b[3] - SECOND;
      }), ix, P).then(function (keys) {
        return near(keys, ONSHORE).then(function (best) {
          if (best) return best;
          /* the listing's own words are waited for only when a lake is close enough for them to matter */
          var close = Object.keys(ix).filter(function (k) { var b = ix[k]; return k.length === 7 && P[0] > b[0] - NAMED && P[0] < b[0] + b[2] + NAMED && P[1] < b[1] + NAMED && P[1] > b[1] - b[3] - NAMED; }).concat(keys.filter(function (k) { return k.length > 7; }));
          return Promise.all(close.map(function (k) { return near([k], NAMED); })).then(function (h) { return h.some(Boolean) ? named(ix, keys.filter(function (k) { return k.length > 7; })[0]).then(function (k) { return k ? near([k], NAMED) : null; }) : null; });
        });
      });
    });
    /* a home with an approved river map of its own does not wait for the lakes */
    river.then(function (r) { return r && r.own ? null : lake; }).then(function (best) {
      /* no lake: a home on a named river gets the stretch of river around it */
      return best || river.then(function (r) { return r && (r.m <= ONSHORE || says(r.d.name)) ? r : null; });
    }).then(function (best) {
      var key = spot();
      if (!best || !key || document.querySelector('.isg-dm')) return;
      var st = document.createElement('style'); st.id = 'isg-depth-css'; st.textContent = ISG ? lofty(CSS) : CSS;
      /* the map names and links the lake (and its chain), so the lake line under the breadcrumb goes: the MLS can also name the lake next door. A river map links nowhere, so a river home keeps its line (Alex 2026-12-24) */
      if (!best.d.river) st.textContent += '.isg-crumbs .isg-water{display:none!important}';
      document.head.appendChild(st);
      var host = document.createElement('section'); host.style.gridColumn = '1 / -1';
      key.parentNode.insertBefore(host, key);
      isgDepthMap(host, best.d, best.h, decodeURIComponent(location.pathname.replace(/[/]$/, '').split('/').pop()), room);
      /* the lot card hands over the property's land as [[lat, lon], ...] rings */
      host.isgLand = function (rings) { host.isgLot(rings.map(function (r) { return r.map(function (p) { var q = wtm(p[0], p[1]); return [q[0] - best.d.at[0], best.d.at[1] - q[1]]; }); })); };
      if (best.d.river) riverLine(best.d.name);
      /* Lofty redraws parts of the page as it goes: the map is put back where it was */
      if (ISG) setInterval(function () { var k = spot(); if (k && host.nextElementSibling !== k) k.parentNode.insertBefore(host, k); }, 1000);
    }).then(show, show);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
