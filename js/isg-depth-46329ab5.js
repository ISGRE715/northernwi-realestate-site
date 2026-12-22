(function(){var CSS=".isg-dm{border-top:2px solid #111;padding-top:14px;margin:0 0 40px;color:#111;font-family:Roboto,sans-serif} .isg-dm-frame{position:relative} .isg-dm-frame>svg{position:absolute;left:0;top:0;overflow:visible} .isg-dm-title{position:absolute;left:0;top:0;z-index:1;max-width:100%} .isg-dm-name{font:800 20px/28px Manrope,sans-serif} .isg-dm-sub{font-size:14px;line-height:20px;color:#333} .isg-dm-legend{position:absolute;z-index:1;display:flex;font-size:14px;line-height:20px;color:#111} .isg-dm-col{flex-direction:column;gap:6px;width:max-content} .isg-dm-row{flex-flow:row wrap;gap:4px 16px;width:max-content;max-width:100%} .isg-dm-key{display:flex;align-items:center;gap:8px;white-space:nowrap} .isg-dm-num{font:500 12px Roboto,sans-serif;fill:#111} .isg-dm-src{margin-top:16px;font-size:12px;line-height:18px;color:#686672}";
/* Lake depth map for a listing page. isgDepthMap(host, data, home)
   data: {name, at:[left, top] in EPSG:3071 metres, shore:[rings], lines:[[depth, ring]], max, src}; rings are metres from `at`, y down.
   home: optional [x, y] in the same metres; without it there is no marker and no "This property".
   The element picks its own arrangement: it tries every place for the title and the legend around this lake's shape,
   at the width it is given, and keeps the one that shows the lake largest without any text touching the water. */
function isgDepthMap(host, data, home) {
  var NS = 'http://www.w3.org/2000/svg';
  /* surveys differ in line spacing, so a pattern belongs to a line's place (shallowest first), never to a depth */
  var STYLE = [['', 1], ['7 3', 1.15], ['2.5 2.5', 1.3], ['0.1 4', 2], ['9 3 1.5 3', 1.3]];
  var DEPTHS = data.lines.map(function (l) { return l[0]; }).sort(function (a, b) { return a - b; })
    .filter(function (d, i, a) { return !i || d !== a[i - 1]; });
  var GAP = 18, EDGE = 3;

  function style(d) {
    var st = STYLE[DEPTHS.indexOf(d) % STYLE.length];
    return { 'stroke-width': st[1], 'stroke-dasharray': st[0], 'stroke-linecap': st[0] === '0.1 4' ? 'round' : 'butt' };
  }
  function area(r) {
    for (var i = 0, a = 0; i < r.length; i++) { var p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; }
    return Math.abs(a / 2);
  }
  function inside(p, r) {
    for (var i = 0, j = r.length - 1, c = false; i < r.length; j = i++)
      if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c;
    return c;
  }
  /* points along a ring no further apart than `step` */
  function dense(r, step) {
    var out = [];
    r.forEach(function (p, i) {
      var q = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
      for (var k = 0; k < n; k++) out.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]);
    });
    return out;
  }
  var water = [], islands = [];
  data.shore.forEach(function (r, i) {
    (data.shore.some(function (o, j) { return i !== j && area(o) > area(r) && inside(r[0], o); }) ? islands : water).push(r);
  });
  var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  water.forEach(function (r) {
    r.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  });
  if (home) { x0 = Math.min(x0, home[0]); x1 = Math.max(x1, home[0]); y0 = Math.min(y0, home[1]); y1 = Math.max(y1, home[1]); }
  var LW = x1 - x0, LH = y1 - y0;

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  function div(cls, parent, text) {
    var e = document.createElement('div');
    e.className = cls;
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  host.classList.add('isg-dm');
  host.textContent = '';
  var frame = div('isg-dm-frame', host), title = div('isg-dm-title', frame);
  div('isg-dm-name', title, data.name);
  div('isg-dm-sub', title, 'Depth in feet. Deepest point ' + data.max + ' ft.');
  var legend = div('isg-dm-legend', frame);
  function key(text, shape) {
    var d = div('isg-dm-key', legend), g = el('svg', { width: 26, height: 14, 'aria-hidden': 'true' }, d);
    shape(g);
    d.appendChild(document.createTextNode(text));
  }
  if (home) key('This property', function (g) { el('circle', { cx: 13, cy: 7, r: 5.5, fill: '#0C0F24' }, g); });
  DEPTHS.forEach(function (d) {
    key(d + ' ft', function (g) { el('path', Object.assign({ d: 'M1 7H25', stroke: '#000' }, style(d)), g); });
  });
  div('isg-dm-src', host, 'Source: ' + data.src + '. Not for navigation.');
  var svg = null, lastW = 0;

  /* outline points used for the room test, thinned to what a screen can show */
  var hull = [].concat.apply([], water.map(function (r) { return dense(r, Math.max(LW, LH) / 160); }));
  if (home) for (var a = 0; a < 6.2; a += .8) hull.push([home[0], home[1], 11 * Math.cos(a), 11 * Math.sin(a)]);

  function size(cls) {
    legend.className = 'isg-dm-legend ' + cls;
    return { w: Math.ceil(legend.offsetWidth), h: Math.ceil(legend.offsetHeight) };
  }

  function arrange(W) {
    var T = { w: Math.ceil(title.offsetWidth), h: Math.ceil(title.offsetHeight) };
    var row = size('isg-dm-row'), col = size('isg-dm-col'), narrow = W < 600;
    var maxH = narrow ? Math.min(W * 1.15, 440) : 420;
    var full = Math.min((W - 2 * EDGE) / LW, maxH / LH), best = null;
    var legends = ['under', 'bl', 'br', 'tr', 'row'];
    for (var step = 0; step < 14; step++) {
      var s = full * (1 - step * .04), w = LW * s, h = LH * s;
      ['mid', 'beside', 'right', 'left'].forEach(function (al) {
        var free = Math.max(T.w, col.w) + GAP;   /* beside: centred in the space next to the text */
        if (al === 'beside' && w + EDGE > W - free) return;
        var ox = al === 'mid' ? (W - w) / 2 : al === 'beside' ? (W + free - w) / 2 : al === 'right' ? W - w - EDGE : EDGE;
        /* highest and lowest water inside an x range, so a text block's distance is one look-up */
        function top(a, b) {
          var m = 1e9;
          hull.forEach(function (p) { var x = ox + (p[0] - x0) * s + (p[2] || 0); if (x > a - GAP && x < b + GAP) m = Math.min(m, (p[1] - y0) * s + (p[3] || 0)); });
          return m;
        }
        function bottom(a, b) {
          var m = -1e9;
          hull.forEach(function (p) { var x = ox + (p[0] - x0) * s + (p[2] || 0); if (x > a - GAP && x < b + GAP) m = Math.max(m, (p[1] - y0) * s + (p[3] || 0)); });
          return m;
        }
        legends.forEach(function (lg) {
          var under = lg === 'under', bw = under ? Math.max(T.w, col.w) : T.w, bh = under ? T.h + 16 + col.h : T.h;
          if (lg === 'tr' && T.w + col.w + 40 > W) return;
          var oy = Math.max(EDGE, bh + GAP - top(0, bw));
          if (lg === 'tr') oy = Math.max(oy, col.h + GAP - top(W - col.w, W));
          var H = Math.max(oy + h + EDGE, bh), lx = 0, ly = T.h + 16;
          if (lg === 'tr') { lx = W - col.w; ly = 0; H = Math.max(H, col.h); }
          if (lg === 'bl' || lg === 'br') {
            lx = lg === 'bl' ? 0 : W - col.w;
            ly = Math.max(oy + bottom(lx, lx + col.w) + GAP, H - col.h, lg === 'bl' ? T.h + 24 : 0);
            H = Math.max(H, ly + col.h);
          }
          if (lg === 'row') {
            ly = Math.max(oy + bottom(0, row.w) + GAP, H - row.h, T.h + 24);
            H = Math.max(H, ly + row.h);
          }
          var score = s / full - .55 * H / maxH - { mid: 0, beside: .02, right: .04, left: .05 }[al] - { under: 0, bl: .03, br: .03, tr: .05, row: narrow ? -.02 : .05 }[lg];
          if (!best || score > best.score) best = { score: score, s: s, ox: ox, oy: oy, H: Math.ceil(H), lg: lg, lx: lx, ly: ly, al: al };
        });
      });
    }
    return best;
  }

  function draw() {
    var W = frame.clientWidth;
    if (!W || W === lastW) return;
    lastW = W;
    if (svg) svg.remove();
    var L = arrange(W), s = L.s;
    legend.className = 'isg-dm-legend ' + (L.lg === 'row' ? 'isg-dm-row' : 'isg-dm-col');
    legend.style.left = L.lx + 'px';
    legend.style.top = L.ly + 'px';
    frame.style.height = L.H + 'px';
    host.setAttribute('data-arrange', L.lg + ' ' + L.al);
    function X(p) { return L.ox + (p[0] - x0) * s; }
    function Y(p) { return L.oy + (p[1] - y0) * s; }
    function path(r) { return 'M' + r.map(function (p) { return X(p).toFixed(1) + ' ' + Y(p).toFixed(1); }).join('L') + 'Z'; }
    svg = el('svg', { width: W, height: L.H, viewBox: '0 0 ' + W + ' ' + L.H, role: 'img',
      'aria-label': 'Depth map of ' + data.name + ', deepest point ' + data.max + ' feet' }, frame);
    /* a lake drawn very narrow gets a finer shore, so its two banks never merge */
    var per = 0, sum = 0;
    water.forEach(function (r) { sum += area(r); dense(r, 1e9).forEach(function (p, i, q) { var n = q[(i + 1) % q.length]; per += Math.hypot(n[0] - p[0], n[1] - p[1]); }); });
    var pen = 2 * sum / per * s < 16 ? 1.5 : 2.2;
    el('path', { d: water.map(path).join(''), fill: 'none', stroke: '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);
    /* land inside the lake is filled, so an island never reads as a depth line */
    var isl = islands.filter(function (r) { return Math.sqrt(area(r)) * s > 3; });
    if (isl.length) el('path', { d: isl.map(path).join(''), fill: '#d9d9d9', stroke: '#000', 'stroke-width': 1, 'stroke-linejoin': 'round' }, svg);

    var pts = data.lines.map(function (l) { return dense(l[1].map(function (p) { return [X(p), Y(p)]; }), 4); });
    var shore = data.shore.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); });
    var placed = [];
    function near(list, x, y, m) {
      for (var i = 0; i < list.length; i++) { var d = Math.hypot(list[i][0] - x, list[i][1] - y); if (d < m) m = d; }
      return m;
    }
    data.lines.forEach(function (line, k) {
      var p = el('path', Object.assign({ d: path(line[1]), fill: 'none', stroke: '#000', 'stroke-linejoin': 'round' }, style(line[0])), svg);
      var me = pts[k], n = me.length, best = null;
      if (n < 24) return;
      function others(x, y, m) {
        pts.forEach(function (o, i) { if (i !== k) m = near(o, x, y, m); });
        shore.forEach(function (o) { m = near(o, x, y, m); });
        placed.forEach(function (b) { m = Math.min(m, Math.hypot(b[0] - x, b[1] - y) - 14); });
        if (home) m = Math.min(m, Math.hypot(X(home) - x, Y(home) - y) - 12);
        return m;
      }
      for (var i = 0; i < n; i += 2) {
        var q = me[i], room = others(q[0], q[1], 60);
        for (var j = 0; j < n; j += 2) { var g = Math.abs(i - j); if (Math.min(g, n - g) > 11) room = Math.min(room, Math.hypot(me[j][0] - q[0], me[j][1] - q[1])); }
        if (!best || room > best.room) best = { x: q[0], y: q[1], room: room };
      }
      /* a small ring keeps its whole outline: its number sits beside it */
      if (n < 100) {
        var spot = null;
        for (var gx = best.x - 80; gx < best.x + 80; gx += 4) for (var gy = best.y - 80; gy < best.y + 80; gy += 4) {
          var own = near(me, gx, gy, 99);
          if (own < 11 || own > 15) continue;
          var r = others(gx, gy, 60);
          if (!spot || r > spot.room) spot = { x: gx, y: gy, room: r };
        }
        if (spot && spot.room > 9) {
          placed.push([spot.x, spot.y]);
          el('text', { x: spot.x, y: spot.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-num' }, svg, line[0]);
        }
        return;
      }
      if (best.room < 8) return;   /* no clear spot: the legend still names the line */
      placed.push([best.x, best.y]);
      /* open the line behind its number so the background can stay transparent */
      var id = 'dm' + Math.random().toString(36).slice(2), m = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: L.H }, svg);
      el('rect', { width: W, height: L.H, fill: '#fff' }, m);
      el('rect', { x: best.x - 10, y: best.y - 8, width: 20, height: 16, fill: '#000' }, m);
      p.setAttribute('mask', 'url(#' + id + ')');
      el('text', { x: best.x, y: best.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-num' }, svg, line[0]);
    });
    if (home) el('circle', { cx: X(home), cy: Y(home), r: 7, fill: '#0C0F24', stroke: '#fff', 'stroke-width': 2 }, svg);
  }
  draw();
  if (window.ResizeObserver) new ResizeObserver(draw).observe(frame); else addEventListener('resize', draw);
}
/* Listing and sold detail pages: find the lake from the listing's own location, draw its depth map above Key Details.
   A lake without a file, or a home not on it, leaves the page as it is. */
(function () {
  if (!/^[/](listing-detail|sold-listing[/]detail)[/]/.test(location.pathname)) return;
  var BASE = window.ISG_DEPTH_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'depth/')) || '';
  var ONSHORE = 80;   /* metres from the water's edge */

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
  function get(u) { return fetch(BASE + u).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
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
  function start() {
    var P = where();
    if (!P || document.querySelector('.isg-dm')) return;
    get('index.json').then(function (ix) {
      if (!ix) return;
      return Promise.all(Object.keys(ix).filter(function (k) {
        var b = ix[k];
        return P[0] > b[0] - ONSHORE && P[0] < b[0] + b[2] + ONSHORE && P[1] < b[1] + ONSHORE && P[1] > b[1] - b[3] - ONSHORE;
      }).map(function (k) { return get(k + '.json'); }));
    }).then(function (all) {
      var best = null;
      (all || []).forEach(function (d) {
        if (!d) return;
        var h = [P[0] - d.at[0], d.at[1] - P[1]], m = Math.min.apply(0, d.shore.map(function (r) { return toShore(h, r); }));
        if (m <= ONSHORE && (!best || m < best.m)) best = { m: m, d: d, h: h };
      });
      var key = spot();
      if (!best || !key || document.querySelector('.isg-dm')) return;
      var st = document.createElement('style'); st.id = 'isg-depth-css'; st.textContent = CSS; document.head.appendChild(st);
      var host = document.createElement('section'); host.style.gridColumn = '1 / -1';
      key.parentNode.insertBefore(host, key);
      isgDepthMap(host, best.d, best.h);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
})();
