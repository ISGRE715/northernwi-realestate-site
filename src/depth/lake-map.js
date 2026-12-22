/* Area guide lake pages (/wi/{lake}-{wbic}/): the page's own lake on the clickable map gets its depth lines, each with its depth in feet written on it.
   Lines are white on the navy lake, under every name, and take no taps, so hover, tap and pinch work as before.
   A lake without a depth file leaves the map as it is. */
function isgLakeMapDepth(get) {
  var NS = 'http://www.w3.org/2000/svg';
  /* by a line's place from shore, never by depth; none is solid */
  var STYLE = [['9 3', 1.1], ['4.5 2.5', 1.1], ['0.1 3.6', 1.9], ['8 2.5 1.5 2.5', 1.2], ['2 2.2', 1.2]];
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function pen(i) {
    var s = STYLE[i % STYLE.length];
    return { fill: 'none', stroke: '#fff', 'stroke-width': s[1], 'stroke-dasharray': s[0], 'stroke-linecap': s[0] === '0.1 3.6' ? 'round' : 'butt',
      'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' };
  }
  /* a file's metres to the map's own units */
  function ring(d, pts, pj) { return pts.map(function (p) { return [(d.at[0] + p[0] - pj[0]) * pj[2], (pj[1] - d.at[1] + p[1]) * pj[2]]; }); }
  function draw(svg, map, lakes) {
    var pj = map.pj, box = svg.parentNode, all = [], lines = [], walls = [], id = 'isg-wdm';
    lakes.forEach(function (d) { d.lines.forEach(function (l) { if (all.indexOf(l[0]) < 0) all.push(l[0]); }); });
    all.sort(function (a, b) { return a - b; });
    var g = el('g', { 'class': 'isg-wdl', 'pointer-events': 'none' }), mask = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -4000, y: -4000, width: 12000, height: 12000 }, g);
    var pens = el('g', { mask: 'url(#' + id + ')' }, g), nums = el('g', {}, g);
    lakes.forEach(function (d) {
      d.shore.forEach(function (r) { walls.push(ring(d, r, pj)); });
      d.lines.forEach(function (l) {
        var r = ring(d, l[1], pj);
        lines.push({ depth: l[0], ring: r });
        el('path', Object.assign({ d: 'M' + r.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z' }, pen(all.indexOf(l[0]))), pens);
      });
    });
    var own = svg.querySelectorAll('.isg-wmap__mb'), last = own[own.length - 1];
    while (last.parentNode !== svg) last = last.parentNode;
    svg.insertBefore(g, last.nextSibling);

    /* each depth is written once, in a gap in its own line, where it has the most room; the map has no legend (Alex 2026-12-21) */
    function place() {
      var b = svg.getBoundingClientRect(), ctm = svg.getScreenCTM();
      if (b.width < 100 || !ctm) return;
      var k = ctm.a, size = b.width < 600 ? 10 : 12, STEP = 3, taken = [];
      function px(r) {
        var o = [];
        for (var i = 0; i < r.length; i++) {
          var p = r[i], q = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) * k / STEP));
          for (var j = 0; j < n; j++) o.push([(p[0] + (q[0] - p[0]) * j / n) * k + ctm.e, (p[1] + (q[1] - p[1]) * j / n) * k + ctm.f]);
        }
        return o;
      }
      nums.textContent = ''; mask.textContent = '';
      el('rect', { x: -4000, y: -4000, width: 12000, height: 12000, fill: '#fff' }, mask);
      [].forEach.call(svg.querySelectorAll('text, g.isg-wb'), function (t) {
        var r = t.getBoundingClientRect(), c = getComputedStyle(t);
        if (r.width && c.visibility !== 'hidden' && c.display !== 'none') taken.push([r.left, r.top, r.right, r.bottom]);
      });
      var pts = lines.map(function (l) { return px(l.ring); }), shore = walls.map(px), hw = size * .62, hh = size * .5;
      /* free distance around a number's box */
      function gap(x, y, list, m) {
        for (var i = 0; i < list.length; i++) {
          var d = Math.hypot(Math.max(0, Math.abs(list[i][0] - x) - hw), Math.max(0, Math.abs(list[i][1] - y) - hh));
          if (d < m) m = d;
        }
        return m;
      }
      all.slice().reverse().forEach(function (v) {
        var best = null;
        lines.forEach(function (l, n) {
          if (l.depth !== v) return;
          var me = pts[n], N = me.length;
          if (N * STEP < 34) return;
          for (var i = 0; i < N; i += 2) {
            var x = me[i][0], y = me[i][1], room = 14;
            if (x < b.left + 12 || x > b.right - 12 || y < b.top + 12 || y > b.bottom - 12) continue;
            for (var t = 0; t < taken.length && room > 0; t++) {
              var r = taken[t], d = Math.hypot(Math.max(0, r[0] - x - hw, x - hw - r[2]), Math.max(0, r[1] - y - hh, y - hh - r[3]));
              room = Math.min(room, d);
            }
            for (var o = 0; o < pts.length && room > 0; o++) if (o !== n) room = gap(x, y, pts[o], room);
            for (o = 0; o < shore.length && room > 0; o++) room = gap(x, y, shore[o], room);
            /* the same line passing by again */
            for (var j = 0; j < N && room > 0; j++) {
              var a = Math.abs(i - j);
              if (Math.min(a, N - a) * STEP > 26) room = gap(x, y, [me[j]], room);
            }
            if (!best || room > best.room) best = { x: x, y: y, room: room };
          }
        });
        if (!best || best.room < 1) return;
        var X = (best.x - ctm.e) / k, Y = (best.y - ctm.f) / k, w = (hw + 1.5) / k, h = (hh + 1.5) / k;
        taken.push([best.x - hw - 6, best.y - hh - 6, best.x + hw + 6, best.y + hh + 6]);
        el('rect', { x: X - w, y: Y - h, width: 2 * w, height: 2 * h, fill: '#000' }, mask);
        el('text', { x: X, y: Y + size * .36 / k, 'font-size': size / k, 'font-weight': 500, 'font-family': 'Roboto, sans-serif', fill: '#fff', 'text-anchor': 'middle', 'class': 'isg-wdn' }, nums).textContent = v;
      });
    }
    var due = 0;
    function soon() { clearTimeout(due); due = setTimeout(place, 150); }
    place();
    /* the page finishes its names and crop a little later; a zoom or a new crop changes the view box */
    [600, 1500, 3500].forEach(function (t) { setTimeout(place, t); });
    new MutationObserver(soon).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
    if (window.ResizeObserver) new ResizeObserver(soon).observe(box);
  }
  function wait(n) {
    var W = window.ISG && window.ISG.water, rec = W && W.rec, svg = document.querySelector('.isg-wmap__svg');
    if (!rec || !rec.map || !rec.map.pj || !svg || !svg.querySelector('.isg-wmap__mb')) { if (n) setTimeout(function () { wait(n - 1); }, 100); return; }
    if (svg.querySelector('.isg-wdl')) return;
    get('index.json').then(function (ix) {
      return Promise.all(rec.map.mb.map(function (m) { return String(m[1]); }).filter(function (k, i, a) { return ix && ix[k] && a.indexOf(k) === i; })
        .map(function (k) { return get(k + '.json'); }));
    }).then(function (d) {
      d = d.filter(Boolean);
      if (!d.length || svg.querySelector('.isg-wdl')) return;
      draw(svg, rec.map, d);
    });
  }
  wait(200);
}

/* A lake on a chain that has its own page links up to it, right under the lake's name. */
function isgChainLink(id) {
  var c = CHAINS.filter(function (c) { return c[2].indexOf(id) >= 0; })[0];
  function put() {
    var h = document.querySelector('h1.cb-title'), box = h && h.closest('.cbl__widget');
    if (!box || document.querySelector('.isg-upchain')) return;
    var p = document.createElement('p'), a = document.createElement('a');
    p.className = 'isg-upchain';
    p.style.cssText = 'margin:0 0 14px;font:400 16px/24px Roboto,sans-serif;color:#111';
    a.href = c[1]; a.textContent = c[0]; a.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px';
    p.appendChild(document.createTextNode(/chain/i.test(c[0]) ? 'Part of the ' : 'See '));
    p.appendChild(a);
    box.parentNode.insertBefore(p, box.nextSibling);
  }
  if (!c) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
}
