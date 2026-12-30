/* River homes: the stretch of river around a home, cut from the river squares (depth/rivers/{column}_{row}.json, 4 km each, metres from the square's
   top left corner, y down) into the same record a lake file holds, so isgDepthMap draws it. How the squares are made: isgdev-bathymetry, scripts/rivers.
   v: {river: [name, miles, flows into, [landing x, y, carry-in ...], named landings [x, y, name]]}  w: water pieces [river, ring ...]  n: lakes close by [name, id, ring]
   a: what the state says of a stretch [flow, square miles, type, trout class, rating, wild, musky, sturgeon, species]  f: points down the river, 45 m apart [river, a, [x, y ...]]
   t: trout water [class, stream, name, line]  r: roads [name, highway, homes on it, line]  b: buildings  l: landings [x, y, kind, river]  k: lots [river, x, y, lots, built, feet, owners x 4, metres wide]
   d: depth lines [river, feet, line]  z: soundings, the deepest in every 200 m [river, x, y, feet]  s: fishing piers [x, y, name, river]  (the St. Louis River at Superior only) */
function isgRiver(get, P, reach, town) {
  var R = 1300, at = [Math.round(P[0] - R), Math.round(P[1] + R)], home = [P[0] - at[0], at[1] - P[1]];
  function each(a, f) { for (var i = 0; i < a.length; i += 2) f(a[i], a[i + 1], i); }
  function pairs(a, o) { var r = []; each(a, function (x, y) { r.push([x + o[0], y + o[1]]); }); return r; }
  function flat(r) { return [].concat.apply([], r.map(function (p) { return [Math.round(p[0]), Math.round(p[1])]; })); }
  function edge(p, r, open) {
    for (var i = 0, m = 1e9, n = r.length - (open ? 1 : 0); i < n; i++) {
      var a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy, t = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q)) : 0;
      m = Math.min(m, Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]));
    }
    return m;
  }
  function inside(p, r) {
    for (var i = 0, j = r.length - 1, on = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) on = !on;
    return on;
  }
  function area(r) { for (var i = 0, j = r.length - 1, s = 0; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return Math.abs(s) / 2; }
  /* a ring cut to the window */
  function cut(r) {
    [[0, 0, 1], [0, 2 * R, -1], [1, 0, 1], [1, 2 * R, -1]].forEach(function (s) {
      var out = [];
      r.forEach(function (b, i) {
        var a = r[(i + r.length - 1) % r.length], ia = (a[s[0]] - s[1]) * s[2] >= 0, ib = (b[s[0]] - s[1]) * s[2] >= 0;
        if (ia !== ib) { var t = (s[1] - a[s[0]]) / (b[s[0]] - a[s[0]]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
        if (ib) out.push(b);
      });
      r = out;
    });
    return r;
  }
  /* a line cut to a box: the pieces that stay */
  function trim(l, b) {
    var out = [], run = [];
    for (var i = 0; i + 1 < l.length; i++) {
      var p = l[i], q = l[i + 1], t0 = 0, t1 = 1, d = [q[0] - p[0], q[1] - p[1]], ok = true;
      [[-d[0], p[0] - b[0]], [d[0], b[2] - p[0]], [-d[1], p[1] - b[1]], [d[1], b[3] - p[1]]].forEach(function (e) {
        if (!e[0]) { if (e[1] < 0) ok = false; } else { var t = e[1] / e[0]; if (e[0] < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); }
      });
      if (!ok || t0 > t1) { if (run.length) out.push(run); run = []; continue; }
      if (!run.length || t0 > 0) { if (run.length) out.push(run); run = [[p[0] + d[0] * t0, p[1] + d[1] * t0]]; }
      run.push([p[0] + d[0] * t1, p[1] + d[1] * t1]);
      if (t1 < 1) { out.push(run); run = []; }
    }
    if (run.length) out.push(run);
    return out.filter(function (r) { return r.length > 1; });
  }
  /* lines of one kind that were cut where two squares meet are joined again; oneWay keeps the direction they run */
  function join(list, gap, oneWay) {
    for (var go = true; go;) {
      go = false;
      outer: for (var i = 0; i < list.length; i++) for (var j = 0; j < list.length; j++) {
        if (i === j) continue;
        var a = list[i], b = list[j], e = a[a.length - 1];
        if (!oneWay && Math.hypot(e[0] - b[0][0], e[1] - b[0][1]) > gap) {
          var z = b[b.length - 1];
          if (Math.hypot(e[0] - z[0], e[1] - z[1]) <= gap) b = b.slice().reverse(); else if (j > i && Math.hypot(a[0][0] - b[0][0], a[0][1] - b[0][1]) <= gap) { a = a.slice().reverse(); e = a[a.length - 1]; } else continue;
        }
        if (Math.hypot(e[0] - b[0][0], e[1] - b[0][1]) > gap) continue;
        list[i] = a.concat(b.slice(gap < 2 ? 1 : 0)); list.splice(j, 1); go = true; break outer;
      }
    }
    return list;
  }
  return get('rivers/index.json').then(function (ix) {
    if (!ix) return null;
    var want = [], C = ix.c, M = R + 400, near = false;
    for (var i = Math.floor((P[0] - M) / C); i <= Math.floor((P[0] + M) / C); i++) for (var j = Math.floor((P[1] - M) / C); j <= Math.floor((P[1] + M) / C); j++) {
      var has = (ix.r[j - ix.j] || '')[i - ix.i] || '0';
      if (has === '0') continue;
      want.push([i, j]); if (has === '2') near = true;
    }
    if (!near) return null;
    /* a home whose map was drawn by hand and approved keeps it */
    var own = (ix.h || []).filter(function (h) { return Math.hypot(h[0] - P[0], h[1] - P[1]) < 120; })[0];
    if (own) return get('rivers/' + own[2]).then(function (d) { return d && { own: 1, m: 24, h: [P[0] - d.at[0], d.at[1] - P[1]], d: d }; });
    return Promise.all(want.map(function (k) { return get('rivers/' + k[0] + '_' + k[1] + '.json'); })).then(function (all) {
      var T = []; all.forEach(function (t, n) { if (t) T.push({ t: t, o: [want[n][0] * C - at[0], at[1] - (want[n][1] + 1) * C] }); });
      function rows(k, f) { T.forEach(function (x) { (x.t[k] || []).forEach(function (r) { f(r, x.o, x.t); }); }); }
      /* the river the home is on: the one whose water is nearest */
      var W = {}, best = null, name = {};
      T.forEach(function (x) { for (var w in x.t.v || {}) name[w] = x.t.v[w]; });
      rows('w', function (r, o) {
        var rings = r.slice(1).map(function (q) { return pairs(q, o); }), m = Math.min.apply(0, rings.map(function (q) { return edge(home, q); }));
        if (inside(home, rings[0])) m = 0;
        (W[r[0]] = W[r[0]] || []).push({ rings: rings, m: m });
        if (!best || m < best.m || m === best.m && r[0] === 2843800) best = { m: m, w: r[0] };
      });
      if (!best || best.m > reach) return null;
      var w = best.w, V = name[w], seams = [[], []];
      T.forEach(function (x) { [0, 1].forEach(function (a) { [x.o[a], x.o[a] + C].forEach(function (v) { if (v > 1 && v < 2 * R - 1) seams[a].push(v); }); }); });
      seams = [seams[0].concat(0, 2 * R), seams[1].concat(0, 2 * R)];
      function onCut(a, b) { return seams.some(function (s, k) { return s.some(function (v) { return Math.abs(a[k] - v) < 1.5 && Math.abs(b[k] - v) < 1.5; }); }); }
      var ps = W[w].map(function (p) { var r = p.rings.map(cut).filter(function (q) { return q.length > 2 && area(q) > 4; }); return { r: r, m: !r.length ? 1e9 : inside(home, r[0]) ? 0 : Math.min.apply(0, r.map(function (q) { return edge(home, q); })), a: r.length ? area(r[0]) : 0 }; }).filter(function (p) { return p.r.length; });
      if (!ps.length) return null;
      /* pieces that meet at a seam are one stretch; a far loop that only clips a corner is left out */
      ps.forEach(function (p, i) { p.g = i; p.s = []; p.r.forEach(function (r) { r.forEach(function (a, i) { var b = r[(i + 1) % r.length]; if (onCut(a, b)) p.s.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); }); }); });
      ps.forEach(function (p) { ps.forEach(function (q) { if (p.g !== q.g && p.s.some(function (a) { return q.s.some(function (b) { return Math.hypot(a[0] - b[0], a[1] - b[1]) < 6; }); })) { var g = q.g; ps.forEach(function (z) { if (z.g === g) z.g = p.g; }); } }); });
      var by = {}; ps.forEach(function (p) { var g = by[p.g] = by[p.g] || { m: 1e9, a: 0 }; g.m = Math.min(g.m, p.m); g.a += p.a; });
      var least = Math.min.apply(0, ps.map(function (p) { return p.m; }));
      ps = ps.filter(function (p) { var g = by[p.g]; return g.m === least || g.m < R * .7 && g.a > 300; });
      var shore = [], open = [];
      ps.forEach(function (p) { p.r.forEach(function (r) { r.forEach(function (a, i) { if (onCut(a, r[(i + 1) % r.length])) open.push([shore.length, i]); }); shore.push(r.map(function (a) { return [+a[0].toFixed(1), +a[1].toFixed(1)]; })); }); });
      function shoreAway(p) { return Math.min.apply(0, shore.map(function (r) { return edge(p, r); })); }
      /* the way it runs, and what the state says about this stretch */
      var runs = [], A = null, ad = 1e9;
      rows('f', function (r, o, t) {
        if (r[0] !== w) return;
        var run = [];
        pairs(r[2], o).forEach(function (p) {
          var d = Math.hypot(p[0] - home[0], p[1] - home[1]); if (d < ad) { ad = d; A = t.a[r[1]]; }
          if (p[0] > 0 && p[0] < 2 * R && p[1] > 0 && p[1] < 2 * R) run.push(p); else if (run.length) { runs.push(run); run = []; }
        });
        if (run.length) runs.push(run);
      });
      var flow = [];
      join(runs, 75, true).forEach(function (r) {
        r.forEach(function (p, i) {
          var a = r[Math.max(0, i - 1)], b = r[Math.min(r.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (d > 15 && (shoreAway(p) < 14 || shore.some(function (s) { return inside(p, s); }))) flow.push([p[0], p[1], +((b[0] - a[0]) / d).toFixed(2), +((b[1] - a[1]) / d).toFixed(2)]);
        });
      });
      var lines = {}, box = [0, 0, 2 * R, 2 * R];
      rows('t', function (r, o) { var k = r[0] + '|' + r[1] + '|' + r[2]; trim(pairs(r[3], o), box).forEach(function (l) { (lines[k] = lines[k] || []).push(l); }); });
      var trout = [];
      Object.keys(lines).forEach(function (k) { var q = k.split('|'); join(lines[k], 1.9).forEach(function (l) { if (+q[1] !== w || l.some(function (p) { return shoreAway(p) < 14 || shore.some(function (s) { return inside(p, s); }); })) trout.push([+q[0], l, +q[1] === w ? 1 : 0, q[2]]); }); });
      /* a class with only a stub in view would put a line in the legend that nobody can find on the map */
      function span(l) { for (var i = 1, n = 0; i < l.length; i++) n += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); return n; }
      var x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0; shore.forEach(function (r) { r.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
      trout = trout.filter(function (t) { return trim(t[1], [x0 - 40, y0 - 40, x1 + 40, y1 + 40]).reduce(function (n, l) { return n + span(l); }, 0) >= 120; });
      /* one class from end to end: the line stays plain and the class goes under the river's name (grade); streams of that same class stay plain too. More than one stretch in view: every one is drawn (Alex 2026-12-24) */
      var sums = [0, 0, 0, 0]; trout.forEach(function (t) { if (t[2]) sums[t[0]] += span(t[1]); });
      var most = [1, 2, 3].reduce(function (a, b) { return sums[b] > sums[a] ? b : a; }), long = 0;
      flow.forEach(function (p, i) { var q = flow[i - 1], d = q ? Math.hypot(p[0] - q[0], p[1] - q[1]) : 0; if (d < 120) long += d; });
      var whole = sums[most] && sums[most] >= .85 * Math.max(long, sums[1] + sums[2] + sums[3]) ? most : 0;
      if (whole) trout = trout.filter(function (t) { return !(t[2] && t[0] === whole); }).map(function (t) { return t[0] === whole ? [0].concat(t.slice(1)) : t; });
      var ways = {}, wide = [x0 - 900, y0 - 900, x1 + 900, y1 + 900], road = [];
      rows('r', function (r, o) { var k = r[0] + '|' + r[1]; ways[k] = ways[k] || { n: 0, l: [] }; ways[k].n += r[2]; trim(pairs(r[3], o), wide).forEach(function (l) { ways[k].l.push(l); }); });
      Object.keys(ways).forEach(function (k) {
        var q = k.split('|');
        join(ways[k].l, 1.9).forEach(function (l) { road.push([q[0], +q[1], flat(l), +q[1] || l.some(function (p) { return shoreAway(p) < 550; }) ? ways[k].n : 0]); });   /* the far ones are not drawn unless a shown road needs them to reach the rest */
      });
      road.sort(function (a, b) { return b[1] - a[1] || b[3] - a[3]; });
      var next = [], bld = [], land = [], lots = null, ld = 1e9;
      rows('n', function (r, o) { var c = cut(pairs(r[2], o)); if (c.length > 2 && area(c) > 2000) next.push([r[0], '', flat(c), c.map(function (a, i) { return onCut(a, c[(i + 1) % c.length]) ? i : -1; }).filter(function (i) { return i >= 0; })]); });
      rows('b', function (r, o) { var p = pairs(r, o); if (p[0][0] > 0 && p[0][0] < 2 * R && p[0][1] > 0 && p[0][1] < 2 * R && p.some(function (q) { return shoreAway(q) < 75; })) bld.push(flat(p)); });
      rows('l', function (r, o) { var p = [r[0] + o[0], r[1] + o[1]]; if (r[3] === w && p[0] > 0 && p[0] < 2 * R && p[1] > 0 && p[1] < 2 * R) land.push([p[0], p[1], r[2]]); });
      rows('k', function (r, o) { var d = Math.hypot(r[1] + o[0] - home[0], r[2] + o[1] - home[1]); if (r[0] === w && d < 700 && d < ld) { ld = d; lots = r.slice(3); } });
      /* the facts */
      var depth = {}, dl = [], deep = 0;
      rows('d', function (r, o) { if (r[0] === w) trim(pairs(r[2], o), box).forEach(function (l) { (depth[r[1]] = depth[r[1]] || []).push(l); }); });
      Object.keys(depth).sort(function (a, b) { return a - b; }).forEach(function (f) { join(depth[f], 1.9).forEach(function (l) { var e = l[l.length - 1], shut = l.length > 4 && Math.hypot(e[0] - l[0][0], e[1] - l[0][1]) < 2; if (shut) l = l.slice(0, -1); dl.push(shut ? [+f, l] : [+f, l, 1]); }); });
      rows('z', function (r, o) { var p = [r[1] + o[0], r[2] + o[1]]; if (r[0] === w && p[0] > 0 && p[0] < 2 * R && p[1] > 0 && p[1] < 2 * R) deep = Math.max(deep, r[3]); });
      var num = function (n) { return Math.round(n).toLocaleString('en-US'); }, riv = [], fish = [], acc = [], info = [];
      A = A || [0, 0, '', 0, 0, 0, 0, 0, ''];
      var wd = lots && lots[7] ? lots[7] * 3.2808 : 0;
      if (deep) riv.push(['Max depth here', deep + ' ft']);
      if (wd > 30) riv.push(['Width here', 'About ' + num(wd < 300 ? Math.round(wd / 10) * 10 : Math.round(wd / 50) * 50) + ' ft']);
      if (A[0] >= 1) riv.push(['Avg flow', num(A[0]) + ' cubic ft a second']);
      if (V[1] >= 1) riv.push(['Length', (V[1] >= 10 ? Math.round(V[1]) : V[1].toFixed(1)) + ' miles']);
      if (flow.length && !dl.length) {
        var c = flow.reduce(function (a, p, i) { return Math.hypot(p[0] - home[0], p[1] - home[1]) < Math.hypot(flow[a][0] - home[0], flow[a][1] - home[1]) ? i : a; }, 0), e = [0, 0];
        for (var z = Math.max(0, c - 9); z <= Math.min(flow.length - 1, c + 9); z++) { e[0] += flow[z][2]; e[1] += flow[z][3]; }
        riv.push(['Flows', ['East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest', 'North', 'Northeast'][(Math.round(Math.atan2(e[1], e[0]) / Math.PI * 4) + 8) % 8]]);
      }
      if (V[2]) riv.push(['Flows into', V[2]]);
      if (A[1] >= 1 || w === 2843800) riv.push(['Drains', num(A[1] || 3634) + ' sq miles']);
      var kind = { 'Coldwater': 'Coldwater stream', 'Cool-Cold Headwater': 'Cool to cold headwater', 'Cool-Warm Headwater': 'Cool to warm headwater', 'Warm Headwater': 'Warm headwater', 'Cool-Cold Mainstem': 'Cool to cold river', 'Cool-Warm Mainstem': 'Cool to warm river', 'Warm Mainstem': 'Warmwater river', 'Large River': 'Large river' }[A[2]];
      if (kind) riv.push(['Type', kind]);
      if (A[4]) riv.push(['State rating', ['', 'Outstanding water', 'Exceptional water'][A[4]]]);
      if (A[5]) riv.push(['Protected as', 'National Wild and Scenic River']);
      if (!A[3] && whole) A = A.slice(0, 3).concat(whole, A.slice(4));
      if (A[3]) fish.push(['Trout', ['', 'Class 1, self-sustaining', 'Class 2, some stocking', 'Class 3, stocked'][A[3]]]);
      if (A[8]) fish.push(['Species', A[8]]);
      if (w === 2843800) fish.push(['Game fish', 'Walleye, musky, northern pike, smallmouth bass, lake sturgeon'], ['Panfish', 'Yellow perch, black crappie, rock bass, pumpkinseed'], ['Also', 'Channel catfish, burbot, redhorse']);
      else if (A[6]) fish.push(['Musky', A[6]]);
      if (A[7] && w !== 2843800) fish.push(['Sturgeon', 'Naturally reproducing']);
      var bl = null; for (i = 0; i < (V[3] || []).length; i += 3) { var mi = Math.hypot(V[3][i] - P[0], V[3][i + 1] - P[1]) / 1609.34; if (mi < 10 && (!bl || mi < bl[0])) bl = [mi, V[3][i + 2]]; }
      var called = bl && (V[4] || []).filter(function (n) { return Math.abs(Math.hypot(n[0] - P[0], n[1] - P[1]) / 1609.34 - bl[0]) < .001; })[0];
      if (bl) acc.push(['Boat landing', (called ? called[2] + ', ' : '') + bl[0].toFixed(1) + ' miles' + (bl[1] ? ', carry-in' : '')]);
      var pier = null; rows('s', function (r, o) { var m = Math.hypot(r[0] + o[0] - home[0], r[1] + o[1] - home[1]) / 1609.34; if (r[3] === w && m < 2 && (!pier || m < pier[0])) pier = [m, r[2]]; });
      if (pier) acc.push(['Shore fishing', pier[0].toFixed(1) + ' miles']);
      if (riv.length) info.push(['The river', riv]);
      if (fish.length) info.push(['Fish', fish]);
      if (acc.length) info.push(['Access', acc]);
      if (lots && lots[0] > 2) {
        info.push(['The shoreline here', [['Lots', 'About ' + num(lots[0]) + (lots[1] ? ', ' + num(lots[1]) + ' with buildings' : '')]].concat(lots[2] >= 30 ? [['Typical lot', 'About ' + num(Math.round(lots[2] / 5) * 5) + ' ft of frontage']] : []), 1]);
        var o4 = lots.slice(3, 7), sum = o4[0] + o4[1] + o4[2] + o4[3];
        if (sum >= 25) {
          var pc = o4.map(function (n) { return Math.floor(100 * n / sum); }), left = 100 - pc[0] - pc[1] - pc[2] - pc[3];
          [0, 1, 2, 3].sort(function (a, b) { return 100 * o4[b] % sum - 100 * o4[a] % sum; }).slice(0, left).forEach(function (i) { pc[i]++; });
          info.push(['Ownership here', ['Owner Occupant', 'Elsewhere in ' + (town || 'town'), 'Elsewhere in Wisconsin', 'Out of State'].map(function (t, i) { return [pc[i] + '%', t]; }).filter(function (r) { return r[0] !== '0%'; }), 1]);
        }
      }
      return { m: best.m, h: home, d: { name: V[0], wbic: 'river', at: at, shore: shore, lines: dl, max: 0, land: land, open: open, page: '', grade: whole, next: next, river: 1, size: 2 * R, trout: trout, flow: flow, span: wide, road: road, bld: bld, info: info } };
    });
  });
}
