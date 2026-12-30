/* Where road names go, shared by the listing map and the clickable lake map. list: [{name, big, lots, p:[[x, y] px]}] -> [{name, line:[[x, y]]}], the straight line the middle of the letters sits on
   o: size (font px), box, walls [[left, top, right, bottom]], shore points, reach (px from shore, or 0), max, from (the property), own (the name of the road its address is on), stretch (the part of it nearest the property), wet(x, y), over(x, y) and banks (points) for the next lake's water, spots (building points to keep off).
   A name runs beside its own road in one straight line, never bent letter by letter, once. With no open stretch it is left out; only the property's own road then gets a level name beside it.
   The property's own road (the one in its address, else the nearest) goes first, then the roads with the most waterfront lots. */
/* the road in the lake file that a listing's address names, or '' */
function isgOwnRoad(road, address) {
  function plain(t) {
    t = ' ' + String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';
    [['(county|co|cty) (highway|hwy|road|rd|trunk)|cth', 'cohwy'], ['(state|st|wi|us|u s) (highway|hwy|road|rd|route|rte)|sth|highway|hwy', 'hwy'], ['road', 'rd'], ['drive', 'dr'], ['lane', 'ln'], ['trail', 'trl'], ['street', 'st'], ['avenue', 'ave'], ['court', 'ct'],
      ['point', 'pt'], ['north', 'n'], ['south', 's'], ['east', 'e'], ['west', 'w']].forEach(function (w) { t = t.replace(new RegExp(' (' + w[0] + ')(?= )', 'g'), ' ' + w[1]); });
    return t;
  }
  var at = plain(address), names = (road || []).map(function (r) { return r[0]; }).filter(function (n, i, a) { return a.indexOf(n) === i; });
  function find(cut) {
    var hit = names.filter(function (n) { var t = cut(plain(n)); return t.length > 4 && at.indexOf(t) >= 0; }).sort(function (a, b) { return b.length - a.length; });
    return hit;
  }
  var full = find(function (t) { return t; });
  if (full.length) return full[0];
  /* the same road without N, S, E or W, when only one fits */
  var loose = find(function (t) { return t.replace(/^ [nsew] /, ' '); });
  return loose.length === 1 ? loose[0] : '';
}
/* the work comes in steps, one road at a time, so a page that is already in use can take them between frames (isgSteps); isgRoadNames does it in one go */
function isgRoadNames(list, o) { return isgSteps(isgRoadSteps(list, o)); }
/* runs a stepped job: in one go and returns its result, or, with `then`, in slices of about 40 ms with the page free in between. `still` false drops the job */
function isgSteps(job, then, still) {
  var s;
  if (!then) { do s = job.next(); while (!s.done); return s.value; }
  (function on() {
    if (still && !still()) return;
    var t = performance.now();
    do s = job.next(); while (!s.done && performance.now() - t < 40);
    if (s.done) then(s.value); else setTimeout(on, 0);
  })();
}
function* isgRoadSteps(list, o) {
  /* every road drawn must end up named. In turn: names over land; the ones left without room placed first; one shared name for two roads that meet and differ only by N, S, E or W (Pinecrest Rd); names out over the next lake's water */
  function plain(n) { return n.replace(/^[NSEW] /, ''); }
  function meet(a, b) {
    return list.some(function (r) { return r.name === a && r.p.some(function (q) { return list.some(function (t) { return t.name === b && t.p.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < 3; }); }); }); });
  }
  var first = [], best = null;
  /* a name on a thin line is the last resort: it counts against a layout, a road without a name counts more (Alex 2026-12-22: names go on the road wherever there is room) */
  /* a name that has to cross the next lake's shore is half as bad as one on a line */
  function cost(g) { return g.bare.length * 10 + g.reduce(function (n, t) { return n + (t.tie ? 1 : t.rough ? .5 : 0); }, 0); }
  function off(g) { return g.bare.concat(g.filter(function (t) { return t.tie || t.rough; }).map(function (t) { return t.name; })); }
  function* go(sea) {
    for (var k = 0; k < 2 && (!best || cost(best) || k === 0); k++) {
      var got = yield* isgRoadTry(list, o, first, sea);
      if (!best || cost(got) < cost(best)) best = got; else if (k) break;
      first = off(got).concat(first).filter(function (n, i, a) { return a.indexOf(n) === i; });
    }
  }
  yield* go(false);
  for (var bad = off(best), at = 0; at < bad.length; at++) {
    var n = bad[at];
    if (n === o.own || plain(n) === n || off(best).indexOf(n) < 0) continue;
    var twin = list.filter(function (r) { return r.name !== n && r.name !== o.own && plain(r.name) !== r.name && plain(r.name) === plain(n) && meet(n, r.name); })[0];
    if (!twin) continue;
    twin = twin.name;
    var was = [list, best, first, o.kept];
    o.kept = Object.assign({}, o.kept, { road: {} });
    list = list.map(function (r) { return r.name === n || r.name === twin ? Object.assign({}, r, { name: plain(n) }) : r; });
    first = [plain(n)].concat(first.filter(function (f) { return f !== n && f !== twin; }));
    best = null;
    yield* go(false);
    if (cost(best) >= cost(was[1])) { list = was[0]; best = was[1]; first = was[2]; o.kept = was[3]; }
  }
  if (best.bare.length && o.over) yield* go(1);
  /* then the thin line may pass over another road; last, it may meet its road close to where another one joins */
  if (best.bare.length) yield* go(2);
  if (best.bare.length) yield* go(3);
  /* and in the smaller type, the line a little longer */
  if (best.bare.length) yield* go(4);
  if (o.strict && best.bare.indexOf(o.own) >= 0) { o.strict = false; yield* go(4); }
  return best;
}
/* the county data cuts one road into short pieces: pieces of the same name that meet end to end are one line again, the straightest pair first, so a name may run across the cuts */
function isgJoin(list) {
  var by = {}, out = [];
  list.forEach(function (r) { if (r.p.length > 1) (by[r.name] || (by[r.name] = [])).push({ r: r, p: r.p.slice() }); });
  function way(p, end) { /* the direction the line leaves its end in, read a little way back */
    var q = end ? p.slice().reverse() : p, a = q[0], b = q[1], i = 1;
    while (i + 1 < q.length && Math.hypot(b[0] - a[0], b[1] - a[1]) < 10) b = q[++i];
    var l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  }
  Object.keys(by).forEach(function (name) {
    var set = by[name];
    while (name) {
      var best = null;
      for (var i = 0; i < set.length; i++) for (var j = i + 1; j < set.length; j++) [0, 1].forEach(function (a) { [0, 1].forEach(function (b) {
        var p = set[i].p, q = set[j].p, u = a ? p[p.length - 1] : p[0], v = b ? q[q.length - 1] : q[0];
        if (Math.hypot(u[0] - v[0], u[1] - v[1]) > 3) return;
        var m = way(p, a), n = way(q, b), turn = m[0] * n[0] + m[1] * n[1];
        if (turn < .5 && (!best || turn < best.turn)) best = { turn: turn, i: i, j: j, a: a, b: b };
      }); });
      if (!best) break;
      var one = set[best.i].p, two = set[best.j].p;
      if (!best.a) one.reverse();
      if (best.b) two.reverse();
      set[best.i].p = one.concat(two.slice(1));
      set[best.i].r = Object.assign({}, set[best.i].r, { lots: (set[best.i].r.lots || 0) + (set[best.j].r.lots || 0) });
      set.splice(best.j, 1);
    }
    set.forEach(function (t) { out.push({ name: name, big: t.r.big, lots: t.r.lots, p: t.p }); });
  });
  return out;
}
/* where roads meet: an end that lies on another road, or two roads that cross. L: lines of [x, y], near: how close counts. Returns [line, segment, part of it, line, segment, part, point] rows */
function isgMeets(L, near) {
  var cell = 0, G = {}, out = [], n = 0;
  L.forEach(function (p) { for (var i = 1; i < p.length; i++) { cell += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); n++; } });
  cell = Math.max(near * 4, 2 * cell / (n || 1));
  function cells(a, b, f) {
    for (var x = Math.floor((Math.min(a[0], b[0]) - near) / cell), x1 = Math.floor((Math.max(a[0], b[0]) + near) / cell); x <= x1; x++)
      for (var y = Math.floor((Math.min(a[1], b[1]) - near) / cell), y1 = Math.floor((Math.max(a[1], b[1]) + near) / cell); y <= y1; y++) f(x + '_' + y);
  }
  L.forEach(function (p, i) { for (var k = 1; k < p.length; k++) cells(p[k - 1], p[k], function (c) { (G[c] || (G[c] = [])).push([i, k]); }); });
  /* ends on lines */
  L.forEach(function (p, i) { [0, p.length - 1].forEach(function (e) {
    var q = p[e], hit = {};
    (G[Math.floor(q[0] / cell) + '_' + Math.floor(q[1] / cell)] || []).forEach(function (s) {
      if (s[0] === i) return;
      var a = L[s[0]][s[1] - 1], b = L[s[0]][s[1]], x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * x + (q[1] - a[1]) * y) / (x * x + y * y || 1))), m = Math.hypot(a[0] + x * t - q[0], a[1] + y * t - q[1]);
      if (m < near && (!hit[s[0]] || m < hit[s[0]][0])) hit[s[0]] = [m, s, t];
    });
    Object.keys(hit).forEach(function (j) { out.push([i, e || 1, e ? 1 : 0, +j, hit[j][1][1], hit[j][2], q]); });
  }); });
  /* crossings */
  var seen = {};
  Object.keys(G).forEach(function (c) { var g = G[c]; for (var u = 0; u < g.length; u++) for (var v = 0; v < u; v++) {
    var r = g[u], s = g[v]; if (r[0] === s[0]) continue;
    var a = L[r[0]][r[1] - 1], b = L[r[0]][r[1]], p = L[s[0]][s[1] - 1], q = L[s[0]][s[1]], d = (b[0] - a[0]) * (q[1] - p[1]) - (b[1] - a[1]) * (q[0] - p[0]);
    if (!d) continue;
    var t = ((p[0] - a[0]) * (q[1] - p[1]) - (p[1] - a[1]) * (q[0] - p[0])) / d, w = ((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / d, k = r + '|' + s;
    if (t < 0 || t > 1 || w < 0 || w > 1 || seen[k]) continue;
    seen[k] = 1; out.push([r[0], r[1], t, s[0], s[1], w, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]]);
  } });
  return out;
}
/* No road on a map is an island (Alex 2026-12-25 "Look at that floating road", 2026-12-29 "The road the property is on is once again an island. I want this to stop").
   Every shown road joins, over real roads, a road that runs off the map. all: every road row of the file, shown: the rows to be drawn, Returns a function of box (past it a road has left the map; the net is built once, a map tries many frames) that gives { link: [rows [name, 0, [x, y ...], 0]] the stretches that have to be drawn too, loose: [shown rows no road reaches] } */
function isgWhole(all, shown) {
  var rest = all.filter(function (r) { return shown.indexOf(r) < 0; }), rows = shown.concat(rest), L = rows.map(function (r) { for (var i = 0, p = []; i < r[2].length; i += 2) p.push([r[2][i], r[2][i + 1]]); return p; }), S = shown.length;
  if (!S) return function () { return { link: [], loose: [] }; };
  /* the roads cut at every meeting point into one net: node = point, edge = stretch */
  var cuts = L.map(function (p) { return [[0, p[0]], [p.length - 1, p[p.length - 1]]]; }), id = [], up = [];
  function top(i) { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }
  function add(i, at, p) { for (var c = cuts[i], k = 0; k < c.length; k++) if (Math.abs(c[k][0] - at) < 1e-6) return c[k]; var n = [at, p]; c.push(n); return n; }
  function num(n) { if (n[2] === undefined) { n[2] = up.length; up.push(n[2]); } return n[2]; }
  isgMeets(L, 4).forEach(function (m) { up[top(num(add(m[0], m[1] - 1 + m[2], m[6])))] = top(num(add(m[3], m[4] - 1 + m[5], m[6]))); });
  cuts.forEach(function (c) { c.forEach(num); });
  var N = {}, E = [], OFF = -1;   /* OFF: the world past the map */
  cuts.forEach(function (c, i) {
    c.sort(function (a, b) { return a[0] - b[0]; });
    for (var k = 1; k < c.length; k++) {
      var a = c[k - 1], b = c[k], line = [a[1]], j, n = 0;
      for (j = Math.floor(a[0]) + 1; j < b[0]; j++) line.push(L[i][j]);
      line.push(b[1]);
      for (j = 1; j < line.length; j++) n += Math.hypot(line[j][0] - line[j - 1][0], line[j][1] - line[j - 1][1]);
      var e = { r: i, a: top(a[2]), b: top(b[2]), n: n * (rows[i][0] ? 1 : 1.3), line: line, bb: line.reduce(function (b, p) { return [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }, [1e9, 1e9, -1e9, -1e9]) };
      E.push(e); (N[e.a] || (N[e.a] = [])).push(e); (N[e.b] || (N[e.b] = [])).push(e);
    }
  });
  function parts() {
    var no = {}, P = [];
    E.forEach(function (e) {
      if (!e.on || no[e.a] !== undefined) return;
      var q = [e.a], g = { at: q, len: 0, away: false, rows: {} }; no[e.a] = P.length;
      for (var k = 0; k < q.length; k++) { N[q[k]].forEach(function (f) { if (!f.on) return; if (f.away) g.away = true; g.len += f.n / 2; g.rows[f.r] = 1; var o = f.a === q[k] ? f.b : f.a; if (no[o] === undefined) { no[o] = P.length; q.push(o); } }); }
      P.push(g);
    });
    return P;
  }
  return function (box) {
  E.forEach(function (e) { e.on = e.r < S; e.away = e.bb[0] <= box[0] || e.bb[1] <= box[1] || e.bb[2] >= box[2] || e.bb[3] >= box[3]; });
  var stuck = {}, link = [], P, main;
  for (var turn = 0; turn < 200; turn++) {
    P = parts(); P.sort(function (a, b) { return b.len - a.len; }); main = P.some(function (g) { return g.away; }) ? null : P[0];
    var g = P.filter(function (g) { return !g.away && !g.at.some(function (n) { return stuck[n]; }); }).pop();
    if (!g) break;
    /* the shortest way over roads not drawn yet, to a road that is, or off the map */
    var D = {}, from = {}, open = g.at.slice(), done = {}, hit = null, own1 = {};
    g.at.forEach(function (n) { D[n] = 0; own1[n] = 1; });
    var shownAt = {}; P.forEach(function (o) { if (o !== g) o.at.forEach(function (n) { shownAt[n] = 1; }); });
    while (open.length) {
      var bi = 0; for (var k = 1; k < open.length; k++) if (D[open[k]] < D[open[bi]]) bi = k;
      var u = open.splice(bi, 1)[0]; if (done[u]) continue; done[u] = 1;
      if (u === OFF || !own1[u] && shownAt[u]) { hit = u; break; }
      N[u].forEach(function (e) { var v = e.a === u ? e.b : e.a, d = D[u] + e.n; if (e.away) v = OFF; if (!done[v] && (D[v] === undefined || d < D[v])) { D[v] = d; from[v] = [u, e]; open.push(v); } });
    }
    if (hit === null) { g.at.forEach(function (n) { stuck[n] = 1; }); continue; }
    for (; from[hit]; hit = from[hit][0]) { from[hit][1].on = true; link.push(from[hit][1]); }
  }
  /* stretches of one road in a row are one line */
  var by = {}, res = [];
  link.forEach(function (e) { (by[e.r] || (by[e.r] = [])).push(e); });
  Object.keys(by).forEach(function (r) {
    var run = null; E.forEach(function (e) { if (e.r !== +r) return; if (by[r].indexOf(e) < 0) { run = null; return; } if (!run) res.push([rows[r][0], 0, run = [], 0]); run.push.apply(run, [].concat.apply([], run.length ? e.line.slice(1) : e.line)); });
  });
  var bad = []; P.forEach(function (g) { if (!g.away && g !== main) Object.keys(g.rows).forEach(function (r) { if (+r < S) bad.push(rows[r]); }); });
  return { link: res, loose: bad };
  };
}
/* A road too short here for its name is left out, unless that would leave another drawn road joined to nothing (Lake Nancy, Karling Ct, Alex 2026-12-25).
   list: [{name, p:[[x, y] px]}], names: the roads to leave out, box: the map; roads that run off it count as joined out there. Returns those that can really go. */
function isgLeaveOut(list, names, box) {
  var gone = {};
  names.forEach(function (n) { if (n) gone[n] = true; });
  if (!Object.keys(gone).length) return [];
  var L = list.filter(function (r) { return r.p.length > 1; }), to = L.map(function () { return []; });
  isgMeets(L.map(function (r) { return r.p; }), 1.5).forEach(function (m) { to[m[0]].push(m[3]); to[m[3]].push(m[0]); });
  if (box) { var off = L.length; L.push({ name: '', p: [[0, 0], [1e9, 0]] }); to.push([]); L.forEach(function (r, i) { if (i < off && r.p.some(function (q) { return q[0] < box[0] || q[1] < box[1] || q[0] > box[2] || q[1] > box[3]; })) { to[i].push(off); to[off].push(i); } }); }
  /* from the longest drawn stretch outwards: the fewest left-out roads that still reach every other one come back */
  function parts() {
    var no = L.map(function () { return -1; }), out = [];
    L.forEach(function (r, i) {
      if (gone[r.name] || no[i] >= 0) return;
      for (var set = [i], k = 0; k < set.length; k++) { no[set[k]] = out.length; to[set[k]].forEach(function (j) { if (!gone[L[j].name] && set.indexOf(j) < 0) set.push(j); }); }
      out.push(set);
    });
    return out;
  }
  function size(set) { return set.reduce(function (n, i) { return n + L[i].p.reduce(function (m, q, k, a) { return k ? m + Math.hypot(q[0] - a[k - 1][0], q[1] - a[k - 1][1]) : 0; }, 0); }, 0); }
  for (var turn = 0; turn < 60; turn++) {
    var P = parts().sort(function (a, b) { return size(b) - size(a); }), back = null;
    for (var c = 1; c < P.length && !back; c++) {
      var from = {}, q = P[c].slice(), hit = -1;
      q.forEach(function (i) { from[i] = -1; });
      for (var k = 0; k < q.length && hit < 0; k++) to[q[k]].forEach(function (j) {
        if (hit >= 0 || from[j] !== undefined) return;
        from[j] = q[k];
        if (gone[L[j].name]) q.push(j); else hit = q[k];
      });
      if (hit >= 0) for (back = []; hit >= 0; hit = from[hit]) if (gone[L[hit].name]) back.push(L[hit].name);
    }
    if (!back || !back.length) break;
    back.forEach(function (n) { delete gone[n]; });
  }
  return Object.keys(gone);
}
/* Beside the facts of a river map a road stops in white, not at the edge of the map. A separate piece whose only way off is one side of the facts still looks like an island (Chelmo Dr, Yellow River; Sweitzers Rd, East Fork Chippewa), so it is not drawn.
   The same goes for words that lie on the map (its name, the legend): they are not the edge of the map either, so a piece they cut from the rest is not drawn (Hwy 169 under the legend, Bad River, on a phone), nor a scrap at the edge under `short` px.
   What stays: the longest piece that runs off the map, the home's own road, a road that runs across from one side to the other, and anything that reaches the frame in the open.
   list: [{name, p: [[x, y] px]}], box: the open part of the map, sides: which of its left and right are facts (the last 6 px before them and before the frame are faded, so what happens there nobody sees), words: boxes [left, top, right, bottom, and for a block of facts what a road that reaches it counts as]. halves: count a road the words break in two as well. Its .runs: every piece the eye sees, {i: which road, p}. Its .lost: how many px the words cost, .own: whether they cut off the home's own road. Returns for each road null (drawn as it is) or the runs of it that stay */
function isgAside(list, own, box, sides, words, short, halves) {
  var R = [];
  words = words || []; short = short || 0;
  box = [box[0] + 6, box[1] + 6, box[2] - 6, box[3] - 6];
  list.forEach(function (r, i) {
    var run = null;
    for (var k = 1; k < r.p.length; k++) {
      var a = r.p[k - 1], b = r.p[k], x = b[0] - a[0], y = b[1] - a[1], t = 0, u = 1;
      [[-x, a[0] - box[0]], [x, box[2] - a[0]], [-y, a[1] - box[1]], [y, box[3] - a[1]]].forEach(function (c) {
        if (!c[0]) { if (c[1] < 0) t = 2; } else if (c[0] < 0) t = Math.max(t, c[1] / c[0]); else u = Math.min(u, c[1] / c[0]);
      });
      if (t >= u) { run = null; continue; }
      /* what is left of this stretch beside the words */
      var open = [[t, u]];
      words.forEach(function (w) {
        var v = 0, z = 1;
        [[-x, a[0] - w[0]], [x, w[2] - a[0]], [-y, a[1] - w[1]], [y, w[3] - a[1]]].forEach(function (c) {
          if (!c[0]) { if (c[1] < 0) v = 2; } else if (c[0] < 0) v = Math.max(v, c[1] / c[0]); else z = Math.min(z, c[1] / c[0]);
        });
        if (v < z) open = [].concat.apply([], open.map(function (o) { return [[o[0], Math.min(o[1], v)], [Math.max(o[0], z), o[1]]].filter(function (n) { return n[1] - n[0] > 1e-9; }); }));
      });
      if (!open.length) run = null;
      open.forEach(function (o) {
        if (o[0] > 0 || !run) R.push(run = { i: i, p: [[a[0] + x * o[0], a[1] + y * o[0]]] });
        run.p.push([a[0] + x * o[1], a[1] + y * o[1]]);
        if (o[1] < 1) run = null;
      });
    }
  });
  var up = R.map(function (r, i) { return i; }), P = {}, all = [];
  function top(i) { while (up[i] !== i) i = up[i]; return i; }
  isgMeets(R.map(function (r) { return r.p; }), 1.5).forEach(function (m) { up[top(m[0])] = top(m[3]); });
  R.forEach(function (r, i) {
    var g = P[top(i)]; if (!g) all.push(g = P[top(i)] = { len: 0, seen: 0 });
    r.g = g; if (own && list[r.i].name === own) g.own = true;
    r.p.forEach(function (q, k) {
      if (k) {
        var o = r.p[k - 1], l = Math.hypot(q[0] - o[0], q[1] - o[1]), n = Math.ceil(l / 4) || 1;
        g.len += l;
        /* the last 16 px before the frame are faded */
        for (var j = 0; j < n; j++) { var X = o[0] + (q[0] - o[0]) * (j + .5) / n, Y = o[1] + (q[1] - o[1]) * (j + .5) / n; if (X > box[0] + 10 && X < box[2] - 10 && Y > box[1] + 10 && Y < box[3] - 10) g.seen += l / n; }
      }
      if (!k || k === r.p.length - 1) words.forEach(function (w) { if (q[0] > w[0] - 1 && q[0] < w[2] + 1 && q[1] > w[1] - 1 && q[1] < w[3] + 1) g[w[4] || 'cut'] = true; });
      if (q[0] < box[0] + 1) g[sides[0] ? 'left' : 'stay'] = true;
      if (q[0] > box[2] - 1) g[sides[1] ? 'right' : 'stay'] = true;
      if (q[1] < box[1] + 1 || q[1] > box[3] - 1) g.stay = true;
    });
  });
  /* the main piece: the longest that runs off the map, or the longest when none does */
  all.forEach(function (g) { g.off = !!(g.stay || g.left && g.right); });
  all.sort(function (a, b) { return b.off - a.off || b.len - a.len; });
  var lost = 0, out = [];
  all.forEach(function (g, n) {
    var off = g.off;
    /* a road the words break in two, both halves running off the map, is drawn, but another place for the words is better */
    if (halves && n && off && g.cut) lost += Math.min(g.seen, 100);
    if (n && !off && !(g.left || g.right)) { lost += g.seen; if (g.own && g.seen > 8) out.own = true; }
    /* the home's own road stops in white beside the facts: another place for them is better */
    if (n && !off && g.own && (g.left || g.right) && g.seen > 45) { lost += g.seen; out.own = true; }
    g.go = n > 0 && !g.own && (!off || g.seen < short);
  });
  list.forEach(function (r, i) { var o = R.filter(function (q) { return q.i === i; }); out.push(!o.length && r.name !== own || o.some(function (q) { return q.g.go; }) ? o.filter(function (q) { return !q.g.go; }).map(function (q) { return q.p; }) : null); });
  out.lost = lost;
  out.runs = R;
  return out;
}
/* the site's typeface, Roboto 400: width of each character from space to ~, in hundredths of the type size. Written down rather than measured,
   because a page measured before its typeface arrives lays the names out differently from one load to the next */
var ISG_WIDTHS = [25, 26, 32, 62, 56, 73, 62, 17, 34, 35, 43, 57, 20, 28, 26, 41, 56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 24, 21, 51, 55, 52, 47, 90, 65, 62, 65, 66, 57, 55, 68, 71, 27, 55, 63, 54, 87, 71, 69, 63, 69, 62, 59, 60, 65, 64, 89, 63, 60, 60, 27, 41, 27, 42, 45, 31, 54, 56, 52, 56, 53, 35, 56, 55, 24, 24, 51, 24, 88, 55, 57, 56, 57, 34, 52, 33, 55, 48, 75, 50, 47, 50, 34, 24, 34, 68];
function isgWide(rows, size) {
  return Math.max.apply(0, rows.map(function (t) {
    return t.split('').reduce(function (sum, c) { return sum + (ISG_WIDTHS[c.charCodeAt(0) - 32] || 60); }, 0) * size / 100;
  }));
}
/* distance to the nearest of many points, up to `most`, at every 2 px spot of a frame W by H (and 40 px around it): each point is painted into a table once, so a look-up costs nothing and a phone can afford it */
function isgNearest(points, most, W, H) {
  var P = 40, w = Math.ceil((W + 2 * P) / 2) + 1, h = Math.ceil((H + 2 * P) / 2) + 1, far = most * most, t = new Float32Array(w * h).fill(far), r = Math.ceil(most / 2);
  function add(p) {
    var x = (p[0] + P) / 2, y = (p[1] + P) / 2, a = Math.max(0, Math.ceil(x - r)), b = Math.min(w - 1, Math.floor(x + r)), c = Math.max(0, Math.ceil(y - r)), d = Math.min(h - 1, Math.floor(y + r));
    for (var j = c; j <= d; j++) for (var i = a, dy = (j - y) * (j - y), k = j * w + a; i <= b; i++, k++) { var m = 4 * ((i - x) * (i - x) + dy); if (m < t[k]) t[k] = m; }
  }
  /* a big lake has thousands of points on top of each other at this size: one within a couple of px of a painted one adds nothing */
  if (points.length < 3000) points.forEach(add);
  else points.forEach(function (p) { var i = Math.round((p[0] + P) / 2), j = Math.round((p[1] + P) / 2); if (i < 0 || j < 0 || i >= w || j >= h || t[j * w + i] > 2) add(p); });
  function at(x, y) {
    var i = Math.round((x + P) / 2), j = Math.round((y + P) / 2);
    return i < 0 || j < 0 || i >= w || j >= h ? most : Math.sqrt(t[j * w + i]);
  }
  at.add = add;
  return at;
}
/* the same table for several sets of points at once (up to `most`): at(x, y, no) is how far the nearest point outside set `no` is */
function isgTwoNearest(sets, most, W, H) {
  var P = 40, w = Math.ceil((W + 2 * P) / 2) + 1, h = Math.ceil((H + 2 * P) / 2) + 1, far = most * most, one = new Float32Array(w * h).fill(far), two = new Float32Array(w * h).fill(far), who = new Int16Array(w * h).fill(-1), r = Math.ceil(most / 2);
  sets.forEach(function (runs, n) { runs.forEach(function (pts) { pts.forEach(function (p) {
    if (!p) return;
    var x = (p[0] + P) / 2, y = (p[1] + P) / 2, a = Math.max(0, Math.ceil(x - r)), b = Math.min(w - 1, Math.floor(x + r)), c = Math.max(0, Math.ceil(y - r)), d = Math.min(h - 1, Math.floor(y + r));
    for (var j = c; j <= d; j++) for (var i = a, dy = (j - y) * (j - y), k = j * w + a; i <= b; i++, k++) {
      var m = 4 * ((i - x) * (i - x) + dy);
      if (m < one[k]) { if (who[k] !== n) { two[k] = one[k]; who[k] = n; } one[k] = m; } else if (m < two[k] && who[k] !== n) two[k] = m;
    }
  }); }); });
  return function (x, y, no) {
    var i = Math.round((x + P) / 2), j = Math.round((y + P) / 2), k = j * w + i;
    return i < 0 || j < 0 || i >= w || j >= h ? most : Math.sqrt(who[k] === no ? two[k] : one[k]);
  };
}
/* free distance around a box (centre, width, height), up to `most`, to lists of points sorted into 16 px squares, so only the few beside the box are read.
   skip: the list left out, unless `but` says its point at that place counts all the same */
function isgSpots(lists) {
  var S = 16, bin = {};
  lists.forEach(function (l, n) { for (var i = 0; i < l.length; i++) { var k = Math.floor(l[i][0] / S) + 4096 + 8192 * (Math.floor(l[i][1] / S) + 4096); (bin[k] || (bin[k] = [])).push([l[i][0], l[i][1], n, i]); } });
  /* least: stops as soon as the distance is known to be no better than this */
  return function (x, y, w, h, most, skip, but, least) {
    var a = Math.floor((x - w / 2 - most) / S) + 4096, b = Math.floor((x + w / 2 + most) / S) + 4096, c = Math.floor((y - h / 2 - most) / S) + 4096, d = Math.floor((y + h / 2 + most) / S) + 4096, m = most;
    for (var j = c; j <= d; j++) for (var i = a; i <= b; i++) {
      var q = bin[i + 8192 * j];
      if (q) for (var n = 0; n < q.length; n++) {
        if (q[n][2] === skip && !(but && but(q[n][3]))) continue;
        var g = Math.hypot(Math.max(0, Math.abs(q[n][0] - x) - w / 2), Math.max(0, Math.abs(q[n][1] - y) - h / 2));
        if (g < m) { m = g; if (!m || m <= least) return m; }
      }
    }
    return m;
  };
}
/* is a spot inside any of these outlines (px), on the same kind of table */
function isgWithin(rings, W, H) {
  var P = 40, w = Math.ceil((W + 2 * P) / 2) + 1, h = Math.ceil((H + 2 * P) / 2) + 1, t = new Uint8Array(w * h);
  rings.forEach(function (r) {
    for (var j = 0; j < h; j++) {
      var y = j * 2 - P + .01, cut = [];
      for (var i = 0, k = r.length - 1; i < r.length; k = i++) if ((r[i][1] > y) !== (r[k][1] > y)) cut.push((r[k][0] - r[i][0]) * (y - r[i][1]) / (r[k][1] - r[i][1]) + r[i][0]);
      cut.sort(function (a, b) { return a - b; });
      for (var c = 0; c + 1 < cut.length; c += 2) for (var x = Math.max(0, Math.ceil((cut[c] + P) / 2)), e = Math.min(w - 1, Math.floor((cut[c + 1] + P) / 2)); x <= e; x++) t[j * w + x] = 1;
    }
  });
  return function (x, y) { var i = Math.round((x + P) / 2), j = Math.round((y + P) / 2); return i >= 0 && j >= 0 && i < w && j < h && t[j * w + i] === 1; };
}
/* least squares cubic through points [t, y], t from -1 to 1 */
function isgCurve(pts) {
  var A = [0, 1, 2, 3].map(function (i) {
    return [0, 1, 2, 3].map(function (j) { return pts.reduce(function (s, p) { return s + Math.pow(p[0], i + j); }, 0); }).concat(pts.reduce(function (s, p) { return s + p[1] * Math.pow(p[0], i); }, 0));
  });
  for (var c = 0; c < 4; c++) {
    if (Math.abs(A[c][c]) < 1e-9) return null;
    for (var r = 0; r < 4; r++) if (r !== c) for (var k = 4, m = A[r][c] / A[c][c]; k >= c; k--) A[r][k] -= m * A[c][k];
  }
  return A.map(function (v, i) { return v[4] / v[i]; });
}
function* isgRoadTry(list, o, first, sea) {
  var FW = o.box[2], FH = o.box[3];
  if (!o.kept) o.kept = { shore: isgNearest(o.shore, o.reach ? o.reach + 62 : 48, FW, FH), bank: isgNearest(o.banks || [], 24, FW, FH), wet: o.wet, over: o.over, road: {} };
  var K = o.kept, named = isgNearest([], 24, FW, FH);   /* named: how far the names already placed are */
  var SIDES = [];
  [1, 1.6, 2.4, 3.2].forEach(function (far) { [[-1, 0], [1, 0], [0, -1], [0, 1], [-.5, -1], [.5, -1], [-.5, 1], [.5, 1], [-.9, -.7], [.9, -.7], [-.9, .7], [.9, .7]].forEach(function (d) { SIDES.push([d[0] * (d[1] ? 1 : 1 + (far - 1) / 4), d[1] * far, far]); }); });
  var by = {}, out = [], hh = o.size * .55, afloat = false;
  var toShore = K.shore;
  /* how far a name's cells stay from the shore, or -1 when one is off the frame, on water, on text or beyond the reach */
  function clear(cells, room, loose, far, size, snug) {
    /* a name on its road may stand closer to a shore, as the road itself does; its letters still never touch one */
    var hh = (size || o.size) * .55, air = snug ? 0 : 3;
    for (var t = 0; t < cells.length; t++) {
      var x = cells[t][0], y = cells[t][1];
      if (x < o.box[0] + hh || x > o.box[2] - hh || y < o.box[1] + hh || y > o.box[3] - hh || (!afloat && K.wet(x, y)) || (o.over && (loose > 1 ? false : loose ? K.bank(x, y) < hh + 1 : K.over(x, y) || K.bank(x, y) < hh - (snug ? 1 : 0))) ||
        o.walls.some(function (r) { return x > r[0] - hh && x < r[2] + hh && y > r[1] - hh && y < r[3] + hh; }) ||
        named(x, y) < 2.2 * hh + 6) return -1;
      var d = toShore(x, y);
      if (d < hh + air || (o.reach && !far && d > o.reach + 60)) return -1;
      room = Math.min(room, d);
    }
    return room;
  }
  isgJoin(list).forEach(function (r) {
    var e = by[r.name] || (by[r.name] = { name: r.name, lots: r.lots || 0, runs: [], len: 0, home: 1e9 }), pts = [];
    for (var i = 0; i + 1 < r.p.length; i++) {
      var a = r.p[i], b = r.p[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / 4));
      for (var k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    pts = pts.map(function (q) {
      /* only the part of the road that is drawn counts */
      var ok = q[0] > o.box[0] && q[0] < o.box[2] && q[1] > o.box[1] && q[1] < o.box[3] && !K.wet(q[0], q[1]) &&
        (r.name === o.own || !o.walls.some(function (r) { return q[0] > r[0] && q[0] < r[2] && q[1] > r[1] && q[1] < r[3]; })) && (!o.reach || toShore(q[0], q[1]) <= o.reach || (r.name === o.own && o.stretch.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < 12; })));
      if (ok && o.from) e.home = Math.min(e.home, Math.hypot(q[0] - o.from[0], q[1] - o.from[1]));
      if (ok) e.len += 4;
      return ok ? q : null;
    });
    e.runs.push(pts);
  });
  function scrap(e) { return !!o.cut && o.cut[e.name] && e.len < 260; }
  var order = Object.keys(by).map(function (k) { return by[k]; }).filter(function (e) { return e.name && (e.len > (o.least || 32) || (e.name === o.own && e.len > 0)); });
  var own = order.filter(function (e) { return e.name === o.own; })[0] || o.from && order.slice().sort(function (a, b) { return a.home - b.home; })[0];
  order.sort(function (a, b) { var i = first.indexOf(a.name), j = first.indexOf(b.name); return (b === own) - (a === own) || (i < 0 ? 99 : i) - (j < 0 ? 99 : j) || a.len / a.name.length - b.len / b.name.length; });
  var all = [];
  Object.keys(by).map(function (k) { return by[k]; }).forEach(function (e) { e.runs.forEach(function (p) { p.forEach(function (q) { if (q) all.push(q); }); }); });
  /* near another road: one table for all of them, holding for every spot its nearest road and the nearest one with another name (this took most of a large map's time road by road) */
  function other(e, x, y, lim) {
    var T = K.road[' two'] || (K.road[' two'] = isgTwoNearest(Object.keys(by).map(function (k) { return by[k].runs; }), 16, FW, FH));
    return T(x, y, e.no) < lim;
  }
  Object.keys(by).forEach(function (k, i) { by[k].no = i; });
  var roadAt = K.all || (K.all = isgNearest(all, 24, FW, FH));
  /* is a spot clearly nearer to this road than to any other */
  function owns(e, x, y, w) {
    function gap(q) { return Math.hypot(Math.max(0, Math.abs(q[0] - x) - w / 2), q[1] - y); }
    var me = 1e9, other = 1e9;
    order.forEach(function (f) { f.runs.forEach(function (p) { p.forEach(function (q) { if (q) { if (f === e) me = Math.min(me, gap(q)); else other = Math.min(other, gap(q)); } }); }); });
    return me < 32 && other > me + 6;
  }
  /* a name set along its road: the stretch it stands on is smoothed to one gentle curve, so the letters stay evenly spaced and never jump at a corner in the data */
  function longer(l) { /* the drawn curve runs on a little, so a wider fallback typeface loses no letter */
    function on(a, b) { var d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [b[0] + (b[0] - a[0]) / d * 14, b[1] + (b[1] - a[1]) / d * 14]; }
    return [on(l[2], l[0])].concat(l, [on(l[l.length - 3], l[l.length - 1])]);
  }
  function bend(e, on, size) {
    var w = isgWide([e.name], size) + 4, n = Math.ceil(w / 4), hh = size * .55, best = null;
    e.runs.forEach(function (p) {
      for (var i = 0; i + n < p.length; i += 2) {
        if (!p[i] || !p[i + n]) continue;
        var c = p.slice(i, i + n + 1);
        if (c.some(function (q) { return !q; })) continue;
        if (c[n][0] < c[0][0]) c.reverse();
        var a = c[0], ux = c[n][0] - a[0], uy = c[n][1] - a[1], chord = Math.hypot(ux, uy);
        if (chord < w * .84) continue;
        ux /= chord; uy /= chord;
        var pts = c.map(function (q) { return [((q[0] - a[0]) * ux + (q[1] - a[1]) * uy) / chord * 2 - 1, (q[1] - a[1]) * ux - (q[0] - a[0]) * uy]; }), f = isgCurve(pts);
        if (!f || pts.some(function (q) { return Math.abs(at(q[0]) - q[1]) > (on ? 2.2 : 4); })) continue;
        var tight = 0;
        for (var t = -1; t <= 1; t += .1) { var s1 = slope(t); tight = Math.max(tight, Math.abs(2 * f[2] + 6 * f[3] * t) * 4 / chord / chord / Math.pow(1 + s1 * s1, 1.5)); }
        if (tight > 1 / (size * 4.5)) continue;
        (on ? [0] : [-(hh + 6.5), hh + 6.5]).forEach(function (d) {
          var line = [], lean = 0;
          for (var t = -1; t <= 1.001; t += .05) {
            var m = slope(t), l = Math.hypot(1, m), x = (t + 1) / 2 * chord - m / l * d, y = at(t) + d / l;
            line.push([a[0] + ux * x - uy * y, a[1] + uy * x + ux * y]);
          }
          var room = clear(line, 34, 0, e === own, size, on);
          if (room < 0) return;
          /* never upside down, never over another road */
          for (var z = 1; z < line.length; z++) if (line[z][0] < line[z - 1][0] - 1.5) return;
          if (line.some(function (q) { return on ? other(e, q[0], q[1], hh + 2) : roadAt(q[0], q[1]) < hh + 2; })) return;
          var score = room - tight * 900 - Math.abs(uy) * 14 + (d < 0 ? 6 : 0) - 8 * (o.spots || []).filter(function (q) { return line.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < hh + 2; }); }).length;
          if (!best || score > best.score) best = { score: score, name: e.name, size: size, on: on, rows: [e.name], line: [line[0], line[line.length - 1]], path: longer(line), cells: line };
        });
      }
      function at(t) { return f[0] + t * (f[1] + t * (f[2] + t * f[3])); }
      function slope(t) { return (f[1] + t * (2 * f[2] + 3 * t * f[3])) * 2 / chord; }
    });
    return best;
  }
  for (var turn = 0; turn < order.length; turn++) { yield; place(order[turn]); }
  function place(e) {
    if (out.length >= o.max || out.some(function (t) { return t.name === e.name; })) return;
    var best = null, words = e.name.split(' '), forms = [[e.name]];
    /* two lines, never a lone Dr, Rd or N on one of them */
    if (o.every) for (var z = 1; z < words.length; z++) { var two = [words.slice(0, z).join(' '), words.slice(z).join(' ')]; if (two[0].length > 3 && two[1].length > 3 && !/^(Trail|Lane|Road|Drive|Court|Street|Avenue|Circle)$/.test(two[1])) forms.push(two); }
    /* always straight lines of letters, along the road. In turn: the whole name beside a stretch as long as itself; then longer than the stretch it stands on, or in two lines; then in the next lake's water, clear of its shore. Only the property's own road may cross that thin shore */
    /* [rows from, rows to, on the road itself, looseness]: whole name beside the road, whole name on the road, two lines beside it; then the same beside it over the next lake's thin shore or water */
    var small = Math.min(o.size, 10.5), B = o.size;
    /* where the next lake is a grey fill, a name half on and half off it reads badly: every spot fully on land or fully on water goes first */
    /* 'on': along the road's own gentle curve, the road showing through under the letters; 'by': the same curve beside the road */
    (o.filled ? [[0, 1, 0, 0, B], ['on', B], [0, 1, 1, 0, B], [1, 9, 0, 0, B], [0, 1, 0, 1, B], [1, 9, 0, 1, B], [0, 1, 0, 0, small], ['on', small], [0, 1, 1, 0, small], [1, 9, 0, 0, small], [1, 9, 0, 1, small], [0, 1, 1, 1, small], [0, 1, 1, 2, small]] :
      [[0, 1, 0, 0, B, 0, 1], ['on', B], ['by', B], [0, 1, 0, 0, B], [1, 9, 0, 0, B], ['on', small], ['by', small], [0, 1, 0, 1, B], [1, 9, 0, 1, B], [0, 1, 1, 0, B], [0, 1, 1, 2, B], [0, 1, 0, 0, small], [0, 1, 1, 2, small], [1, 9, 0, 0, small], [1, 9, 0, 1, small], [1, 9, 0, 2, small, 1], [0, 9, 0, 2, B]]).forEach(function (way) {
      if (typeof way[0] === 'string') { if (!best) best = bend(e, way[0] === 'on', way[1]); return; }
      var on = way[2], loose = way[3], size = way[4];
      if (best || (loose && !o.over) || (loose > 1 && !on && !way[5] && e !== own)) return;
      (on ? [1, .85, .65, .45, .33] : way[6] ? [1, .85] : [1, .85, .65, .45]).forEach(function (part) { if (!best) forms.slice(way[0], way[1]).forEach(function (rows) {
        var split = rows.length - 1, w = isgWide(rows, size) + 4, tall = split * 6.5, off = hh + 6.5 + tall, steps = Math.ceil(w / 6), n = Math.max(5, Math.ceil(w * part / 4));
        e.runs.forEach(function (p) {
          for (var i = 0; i + n < p.length; i += 2) {
            if (!p[i] || !p[i + n]) continue;
            var c = p.slice(i, i + n + 1);
            if (c.some(function (q) { return !q; })) continue;
            if (c[n][0] < c[0][0]) c.reverse();
            var ux = c[n][0] - c[0][0], uy = c[n][1] - c[0][1], chord = Math.hypot(ux, uy);
            if (chord < n * 4 * .86) continue;
            ux /= chord; uy /= chord;
            var mx = (c[0][0] + c[n][0]) / 2, my = (c[0][1] + c[n][1]) / 2;
            /* how far the road bows to each side of that straight line */
            var bow = c.map(function (q) { return (q[1] - my) * ux - (q[0] - mx) * uy; }), lo = Math.min.apply(0, bow), hi = Math.max.apply(0, bow);
            if (hi - lo > (on ? 12 : 16)) continue;
            (on || !loose || o.strict ? [1] : e === own ? [1, 1.6, 2.2, 2.8, 3.4] : [1, 1.4]).forEach(function (far) { (on ? [(lo + hi) / 2] : [lo - off * far, hi + off * far]).forEach(function (d, below) {
              var x = mx - uy * d, y = my + ux * d, cells = [];
              if (K.wet(x, y) || (!on && roadAt(x, y) < hh + 2)) return;
              rows.forEach(function (z, r) { var h = (r - split / 2) * 13; for (var t = 0; t <= steps; t++) { var k = (t / steps - .5) * w; cells.push([x + ux * k - uy * h, y + uy * k + ux * h]); } });
              var room = clear(cells, 34, loose, e === own, size);
              if (room < 0 || cells.some(function (q) { return on ? other(e, q[0], q[1], size * .55 + 1) : roadAt(q[0], q[1]) < hh + 2; })) return;
              /* level and above the line reads best; buildings under the letters read worst */
              var score = room - (hi - lo) * 2 - Math.abs(uy) * 14 + (below ? 0 : 6) - (far - 1) * 30 - split * 10 - 8 * (o.spots || []).filter(function (q) { return cells.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < hh + 2; }); }).length;
              if (!best || score > best.score) best = { score: score, name: e.name, size: size, on: on, rough: loose > 1, rows: rows, line: [[x - ux * w / 2, y - uy * w / 2], [x + ux * w / 2, y + uy * w / 2]], cells: cells };
            }); });
          }
        });
      }); });
    });
    /* no stretch of the road takes its name: the name stands level in the nearest open land and a thin line ties it to its own road, so it can only be read as that road's. A road is never dropped because its name is hard to place (Alex 2026-12-22, Millicent Point Dr) */
    if (!best && e === own) {
      [0, 1].forEach(function (cross) { if (!best && (!cross || e === own)) forms.forEach(function (rows) {
        var ww = isgWide(rows, o.size) + 4, tall = hh + (rows.length - 1) * 6.5;
        e.runs.forEach(function (p) {
          for (var i = 0; i < p.length; i += 3) if (p[i]) SIDES.forEach(function (side) {
            var c = [p[i][0] + side[0] * (ww / 2 + 6), p[i][1] + side[1] * (tall + 8)], cells = [];
            rows.forEach(function (z, k) { for (var t = -4; t <= 4; t++) cells.push([c[0] + ww * t / 8, c[1] + (k - (rows.length - 1) / 2) * 13]); });
            /* on land before the next lake's water, where it could be read as that lake's name */
            var fee = side[2] * 12 + (rows.length - 1) * 8 + (o.over && cells.some(function (q) { return o.over(q[0], q[1]); }) ? 45 : 0);
            if (best && 20 - fee <= best.score) return;
            var room = clear(cells, 20, 2, e === own);
            if (room < 0 || (best && room - fee <= best.score) || (cross ? e.runs[0].concat.apply([], e.runs) : all).some(function (q) { return q && Math.abs(q[0] - c[0]) < ww / 2 + 1 && Math.abs(q[1] - c[1]) < tall + 1; })) return;
            var score = room - fee;
            if (o.banks && o.banks.some(function (q) { return Math.abs(q[0] - c[0]) < ww / 2 + 2 && Math.abs(q[1] - c[1]) < tall + 2; })) score -= 60;
            if (best && score <= best.score) return;
            if ((e !== own || o.strict) && !owns(e, c[0], c[1], ww)) return;
            best = { score: score, name: e.name, rows: rows, line: [[c[0] - ww / 2, c[1]], [c[0] + ww / 2, c[1]]], cells: cells };
          });
        });
      }); });
    }
    /* on a view zoomed in on the large lake map a road that only passes the corner of the frame stays without a name there: no line for a scrap (Alex 2026-12-24) */
    if (!best && (o.every && !scrap(e) || e === own)) {
      /* the property's own road always gets its name: with no land in reach, on this lake's own open water */
      [0, 1].forEach(function (last) { if (best || (last && (e !== own || sea < 3))) return; afloat = !!last;
      (sea > 3 ? [B, small] : [B]).forEach(function (type) { var hh = type * .55, gap = type === B ? 13 : 11.5;
      (sea ? [18, 24, 36, 50, 66, 84, 110, 140] : [18, 24, 36, 50, 66]).forEach(function (reach) { if (!best) forms.forEach(function (rows) {
        var ww = isgWide(rows, type) + 4, tall = hh + (rows.length - 1) * gap / 2;
        e.runs.forEach(function (p) { for (var i = 0; i < p.length; i += e === own && o.strict !== undefined ? 1 : 5) if (p[i] && (sea > 2 || !other(e, p[i][0], p[i][1], 12))) for (var a = 0; a < 16; a++) {
          var dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8), q = p[i], end = [q[0] + dx * reach, q[1] + dy * reach], cells = [];
          /* the line meets the middle of the name's nearest side */
          var flat = Math.abs(dx) > .5, x = end[0] + (flat ? (dx > 0 ? 1 : -1) * (ww / 2 + 2) : 0), y = end[1] + (flat ? 0 : (dy > 0 ? 1 : -1) * (tall + 2));
          if (x - ww / 2 < o.box[0] || x + ww / 2 > o.box[2] || y < o.box[1] + tall || y > o.box[3] - tall || (!afloat && K.wet(x, y)) || roadAt(x, y) < hh + 3 || (!sea && K.over && K.over(x, y))) continue;
          rows.forEach(function (z, k) { for (var t = -4; t <= 4; t++) cells.push([x + ww * t / 8, y + (k - (rows.length - 1) / 2) * gap]); });
          var room = clear(cells, 20, sea ? 1 : 0, true, type);
          if (room < 0 || cells.some(function (z) { return roadAt(z[0], z[1]) < hh + 3; })) continue;
          for (var t = 6, ok = true; ok && t < reach; t += 3) {
            var lx = q[0] + dx * t, ly = q[1] + dy * t;
            ok = (afloat || !K.wet(lx, ly)) && (sea || !(o.over && K.over(lx, ly))) && (sea > 1 || !other(e, lx, ly, 5)) && (e === own && o.strict && t < 20 || !o.walls.some(function (r) { return lx > r[0] - 3 && lx < r[2] + 3 && ly > r[1] - 3 && ly < r[3] + 3; })) && named(lx, ly) >= hh + 3;
          }
          if (!ok || (best && room <= best.score)) continue;
          for (t = 6; t < reach; t += 5) cells.push([q[0] + dx * t, q[1] + dy * t]);
          best = { score: room, name: e.name, size: type, rows: rows, line: [[x - ww / 2, y], [x + ww / 2, y]], cells: cells, tie: [[q[0] + dx * 3, q[1] + dy * 3], end] };
        } });
      }); });
      }); }); afloat = false;
    }
    if (best) { out.push(best); best.cells.forEach(named.add); }
  }
  /* roads too short to read here: no name found and only a scrap showing */
  out.bare = order.filter(function (e) { return !scrap(e) && !out.some(function (t) { return t.name === e.name; }); }).map(function (e) { return e.name; });
  out.scraps = Object.keys(by).filter(function (k) { return by[k].len < 120 && !out.some(function (t) { return t.name === k; }); });
  return out;
}

/* Where a highway's sign stands, on both map styles. It never covers water (Alex 2026-12-22: a sign "can't go over where it's covering up important" geography): first a dry spot on its own road, then the same with a smaller sign, then dry land beside the road with a thin line to it.
   o: beside (also just off the road, for Lake Superior), at (points on the road), w and h (the sign at full size), box (left, top, right, bottom it stays inside), taken (boxes to keep off), own and near (tests for this lake's water and any other's), score(x, y, w, h). Returns { x, y, w, h, s, tie } or null. */
function isgSignSpot(o) {
  function free(x, y, w, h) {
    return x - w / 2 >= o.box[0] && x + w / 2 <= o.box[2] && y - h / 2 >= o.box[1] && y + h / 2 <= o.box[3]
      && !o.taken.some(function (b) { return x + w / 2 > b[0] && x - w / 2 < b[2] && y + h / 2 > b[1] && y - h / 2 < b[3]; });
  }
  function dry(x, y, w, h) {
    for (var i = 0, nx = Math.ceil(w / 4), ny = Math.ceil(h / 4); i <= nx; i++) for (var j = 0; j <= ny; j++) {
      var px = x + w * (i / nx - .5), py = y + h * (j / ny - .5);
      if (o.own(px, py) || o.near(px, py)) return false;
    }
    return true;
  }
  var best = null, s, i;
  function offer(x, y, tie) {
    var w = o.w * s, h = o.h * s, c;
    if (!free(x, y, w, h) || !dry(x, y, w + 4, h + 4)) return;
    c = o.score(x, y, w, h) - (tie ? Math.hypot(x - tie[0], y - tie[1]) + (o.beside ? 25 : 0) : 0);
    if (!best || c > best.score) best = { score: c, x: x, y: y, w: w, h: h, s: s, tie: tie && [tie, [x, y]] };
  }
  for (i = 0; i < 3 && !best; i++) {
    s = [1, .85, .72][i];
    o.at.forEach(function (p, k) {
      offer(p[0], p[1]);
      /* beside: a road close along the shore has no room for its sign on the line, so just beside it counts too, touching it or on a short line */
      if (o.beside && k % 2 === 0) for (var a = 0; a < 8; a++) [8, 14, 20, 27, 34].forEach(function (far) {
        var dx = Math.cos(a * Math.PI / 4), dy = Math.sin(a * Math.PI / 4), touch = Math.abs(dx * far) < o.w * s / 2 && Math.abs(dy * far) < o.h * s / 2;
        for (var t = 3; t < far; t += 3) if (o.own(p[0] + dx * t, p[1] + dy * t) || o.near(p[0] + dx * t, p[1] + dy * t)) return;
        offer(p[0] + dx * far, p[1] + dy * far, touch ? null : p);
      });
    });
  }
  for (i = 0; i < 4 && !best; i++) {
    s = i % 2 ? .75 : 1;
    o.at.forEach(function (p, k) {
      if (k % 3 || p[0] < o.box[0] || p[0] > o.box[2] || p[1] < o.box[1] || p[1] > o.box[3]) return;
      (o.beside ? [26, 36, 48, 62].slice(0, i < 2 ? 3 : 4) : i < 2 ? [26, 36, 48, 62] : [18, 80, 100, 125, 150]).forEach(function (far) { for (var a = 0; a < 16; a++) {
        var dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8);
        for (var t = 3, ok = true; ok && t < far; t += 3) ok = !o.own(p[0] + dx * t, p[1] + dy * t) && !o.near(p[0] + dx * t, p[1] + dy * t);
        if (ok) offer(p[0] + dx * far, p[1] + dy * far, p);
      } });
    });
  }
  return best;
}
