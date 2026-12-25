(function(){var CSS=".isg-dm{border-top:2px solid #111;padding-top:14px;margin:0 0 28px;color:#111;font-family:Roboto,sans-serif} .isg-dm-frame{position:relative} .isg-dm-frame>svg{position:absolute;left:0;top:0;overflow:visible} .isg-dm-title{position:absolute;left:0;top:0;z-index:1;max-width:100%} .isg-dm-name{font:800 20px/28px Manrope,sans-serif;letter-spacing:-.01em} .isg-dm-legend{position:absolute;z-index:1;font-size:14px;line-height:20px;color:#111} .isg-dm-keys,.isg-dm-set{display:flex} .isg-dm-col{width:190px} .isg-dm-col .isg-dm-keys,.isg-dm-col .isg-dm-set{flex-direction:column;align-items:flex-start;gap:6px} .isg-dm-row{width:100%} .isg-dm-row .isg-dm-keys,.isg-dm-row .isg-dm-set{flex-flow:row wrap;gap:4px 14px} .isg-dm-key{display:flex;align-items:center;gap:8px;white-space:nowrap} .isg-dm-num{font:500 12px Roboto,sans-serif;fill:#111} .isg-dm-road{font:400 12px Roboto,sans-serif;fill:#686672;stroke:#fff;stroke-width:4px;paint-order:stroke;stroke-linejoin:round} .isg-dm-road--on{stroke:none} .isg-dm-by{font:400 12px Roboto,sans-serif;fill:#111} .isg-dm-next a:hover .isg-dm-by,.isg-dm-next a:focus-visible .isg-dm-by{fill:#000;text-decoration:underline} .isg-dm-go{display:inline-block;margin:12px 0 0;padding:9px 16px;border:1.5px solid #111;border-radius:0;background:#fff;color:#111;font:500 13px/18px Roboto,sans-serif;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;cursor:pointer} .isg-dm-go:hover,.isg-dm-go:focus-visible{background:#111;color:#fff} .isg-dm-info{position:absolute;z-index:1;font-size:14px;line-height:20px;color:#111} .isg-dm-head{font:800 14px/20px Manrope,sans-serif;padding-bottom:6px} /* the ISG grid: light lines between rows and columns that cross, never an outer border */ .isg-dm-fact{display:grid;grid-template-columns:104px 1fr} .isg-dm-fact>*{padding:7px 0} .isg-dm-fact>:last-child{padding-left:12px;border-left:1.5px solid #c4c4ca} .isg-dm-fact+.isg-dm-fact{border-top:1.5px solid #c4c4ca} .isg-dm-k{color:#333;font-size:12px;letter-spacing:.08em;text-transform:uppercase} .isg-dm-to .isg-dm-k,.isg-dm-pct .isg-dm-k{color:#111;font-size:14px;letter-spacing:0;text-transform:none} .isg-dm-to{grid-template-columns:1fr 92px} .isg-dm-pct{grid-template-columns:52px 1fr} .isg-dm-k a,.isg-dm-head a{color:#111;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px} .isg-dm-k a:hover,.isg-dm-k a:focus-visible,.isg-dm-head a:hover,.isg-dm-head a:focus-visible{text-decoration-thickness:2px} .isg-dm-group+.isg-dm-group,.isg-dm-side .isg-dm-part+.isg-dm-part,.isg-dm-fold .isg-dm-part+.isg-dm-part{margin-top:18px} .isg-dm-split .isg-dm-part:nth-child(2){position:absolute} .isg-dm-foot{display:grid;grid-template-columns:1fr 1fr;column-gap:28px} .isg-dm-more{display:none} .isg-dm-fold{display:block} .isg-dm-fold .isg-dm-more{display:block;width:100%;margin-top:14px} .isg-dm-tight .isg-dm-fact>*{padding:4px 0} .isg-dm-tight .isg-dm-fact>:last-child{padding-left:12px} .isg-dm-side .isg-dm-more{width:100%} .isg-dm-low .isg-dm-title{display:flex;align-items:center;gap:14px} .isg-dm-low .isg-dm-title .isg-dm-go{margin:0;padding:4px 10px;white-space:nowrap} .isg-dm-low .isg-dm-col .isg-dm-keys,.isg-dm-low .isg-dm-col .isg-dm-set{gap:1px} .isg-dm-low .isg-dm-key{line-height:18px}";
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
function isgRoadNames(list, o) {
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
  function go(sea) {
    for (var k = 0; k < 2 && (!best || cost(best) || k === 0); k++) {
      var got = isgRoadTry(list, o, first, sea);
      if (!best || cost(got) < cost(best)) best = got; else if (k) break;
      first = off(got).concat(first).filter(function (n, i, a) { return a.indexOf(n) === i; });
    }
  }
  go(false);
  off(best).forEach(function (n) {
    if (n === o.own || plain(n) === n || off(best).indexOf(n) < 0) return;
    var twin = list.filter(function (r) { return r.name !== n && r.name !== o.own && plain(r.name) !== r.name && plain(r.name) === plain(n) && meet(n, r.name); })[0];
    if (!twin) return;
    twin = twin.name;
    var was = [list, best, first, o.kept];
    o.kept = Object.assign({}, o.kept, { road: {} });
    list = list.map(function (r) { return r.name === n || r.name === twin ? Object.assign({}, r, { name: plain(n) }) : r; });
    first = [plain(n)].concat(first.filter(function (f) { return f !== n && f !== twin; }));
    best = null;
    go(false);
    if (cost(best) >= cost(was[1])) { list = was[0]; best = was[1]; first = was[2]; o.kept = was[3]; }
  });
  if (best.bare.length && o.over) go(1);
  /* then the thin line may pass over another road; last, it may meet its road close to where another one joins */
  if (best.bare.length) go(2);
  if (best.bare.length) go(3);
  /* and in the smaller type, the line a little longer */
  if (best.bare.length) go(4);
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
function isgRoadTry(list, o, first, sea) {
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
  var order = Object.keys(by).map(function (k) { return by[k]; }).filter(function (e) { return e.name && (e.len > 32 || (e.name === o.own && e.len > 0)); });
  var own = order.filter(function (e) { return e.name === o.own; })[0] || o.from && order.slice().sort(function (a, b) { return a.home - b.home; })[0];
  order.sort(function (a, b) { var i = first.indexOf(a.name), j = first.indexOf(b.name); return (b === own) - (a === own) || (i < 0 ? 99 : i) - (j < 0 ? 99 : j) || a.len / a.name.length - b.len / b.name.length; });
  var all = [];
  Object.keys(by).map(function (k) { return by[k]; }).forEach(function (e) { e.runs.forEach(function (p) { p.forEach(function (q) { if (q) all.push(q); }); }); });
  function gapTo(n, x, y) { return (K.road[n] || (K.road[n] = isgNearest([].concat.apply([], by[n].runs).filter(Boolean), 40, FW, FH)))(x, y); }
  var allNames = Object.keys(by), roadAt = K.all || (K.all = isgNearest(all, 24, FW, FH));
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
          if (line.some(function (q) { return on ? allNames.some(function (m) { return by[m] !== e && gapTo(m, q[0], q[1]) < hh + 2; }) : roadAt(q[0], q[1]) < hh + 2; })) return;
          var score = room - tight * 900 - Math.abs(uy) * 14 + (d < 0 ? 6 : 0) - 8 * (o.spots || []).filter(function (q) { return line.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < hh + 2; }); }).length;
          if (!best || score > best.score) best = { score: score, name: e.name, size: size, on: on, rows: [e.name], line: [line[0], line[line.length - 1]], path: longer(line), cells: line };
        });
      }
      function at(t) { return f[0] + t * (f[1] + t * (f[2] + t * f[3])); }
      function slope(t) { return (f[1] + t * (2 * f[2] + 3 * t * f[3])) * 2 / chord; }
    });
    return best;
  }
  order.forEach(function (e) {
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
            (on || !loose ? [1] : e === own ? [1, 1.6, 2.2, 2.8, 3.4] : [1, 1.4]).forEach(function (far) { (on ? [(lo + hi) / 2] : [lo - off * far, hi + off * far]).forEach(function (d, below) {
              var x = mx - uy * d, y = my + ux * d, cells = [];
              if (K.wet(x, y) || (!on && roadAt(x, y) < hh + 2)) return;
              rows.forEach(function (z, r) { var h = (r - split / 2) * 13; for (var t = 0; t <= steps; t++) { var k = (t / steps - .5) * w; cells.push([x + ux * k - uy * h, y + uy * k + ux * h]); } });
              var room = clear(cells, 34, loose, e === own, size);
              if (room < 0 || cells.some(function (q) { return on ? allNames.some(function (m) { return by[m] !== e && gapTo(m, q[0], q[1]) < size * .55 + 1; }) : roadAt(q[0], q[1]) < hh + 2; })) return;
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
            if (e !== own && !owns(e, c[0], c[1], ww)) return;
            best = { score: score, name: e.name, rows: rows, line: [[c[0] - ww / 2, c[1]], [c[0] + ww / 2, c[1]]], cells: cells };
          });
        });
      }); });
    }
    if (!best && (o.every || e === own)) {
      /* the property's own road always gets its name: with no land in reach, on this lake's own open water */
      [0, 1].forEach(function (last) { if (best || (last && (e !== own || sea < 3))) return; afloat = !!last;
      (sea > 3 ? [B, small] : [B]).forEach(function (type) { var hh = type * .55, gap = type === B ? 13 : 11.5;
      (sea ? [18, 24, 36, 50, 66, 84, 110, 140] : [18, 24, 36, 50, 66]).forEach(function (reach) { if (!best) forms.forEach(function (rows) {
        var ww = isgWide(rows, type) + 4, tall = hh + (rows.length - 1) * gap / 2;
        e.runs.forEach(function (p) { for (var i = 0; i < p.length; i += 5) if (p[i] && (sea > 2 || !allNames.some(function (n) { return by[n] !== e && gapTo(n, p[i][0], p[i][1]) < 12; }))) for (var a = 0; a < 16; a++) {
          var dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8), q = p[i], end = [q[0] + dx * reach, q[1] + dy * reach], cells = [];
          /* the line meets the middle of the name's nearest side */
          var flat = Math.abs(dx) > .5, x = end[0] + (flat ? (dx > 0 ? 1 : -1) * (ww / 2 + 2) : 0), y = end[1] + (flat ? 0 : (dy > 0 ? 1 : -1) * (tall + 2));
          if (x - ww / 2 < o.box[0] || x + ww / 2 > o.box[2] || y < o.box[1] + tall || y > o.box[3] - tall || (!afloat && K.wet(x, y)) || roadAt(x, y) < hh + 3 || (!sea && K.over && K.over(x, y))) continue;
          rows.forEach(function (z, k) { for (var t = -4; t <= 4; t++) cells.push([x + ww * t / 8, y + (k - (rows.length - 1) / 2) * gap]); });
          var room = clear(cells, 20, sea ? 1 : 0, true, type);
          if (room < 0 || cells.some(function (z) { return roadAt(z[0], z[1]) < hh + 3; })) continue;
          for (var t = 6, ok = true; ok && t < reach; t += 3) {
            var lx = q[0] + dx * t, ly = q[1] + dy * t;
            ok = (afloat || !K.wet(lx, ly)) && (sea || !(o.over && K.over(lx, ly))) && (sea > 1 || !allNames.some(function (n) { return by[n] !== e && gapTo(n, lx, ly) < 5; })) && !o.walls.some(function (r) { return lx > r[0] - 3 && lx < r[2] + 3 && ly > r[1] - 3 && ly < r[3] + 3; }) && named(lx, ly) >= hh + 3;
          }
          if (!ok || (best && room <= best.score)) continue;
          for (t = 6; t < reach; t += 5) cells.push([q[0] + dx * t, q[1] + dy * t]);
          best = { score: room, name: e.name, size: type, rows: rows, line: [[x - ww / 2, y], [x + ww / 2, y]], cells: cells, tie: [[q[0] + dx * 3, q[1] + dy * 3], end] };
        } });
      }); });
      }); }); afloat = false;
    }
    if (best) { out.push(best); best.cells.forEach(named.add); }
  });
  /* roads too short to read here: no name found and only a scrap showing */
  out.bare = order.filter(function (e) { return !out.some(function (t) { return t.name === e.name; }); }).map(function (e) { return e.name; });
  out.scraps = Object.keys(by).filter(function (k) { return by[k].len < 120 && !out.some(function (t) { return t.name === k; }); });
  return out;
}

/* Where a highway's sign stands, on both map styles. It never covers water (Alex 2026-12-22: a sign "can't go over where it's covering up important" geography): first a dry spot on its own road, then the same with a smaller sign, then dry land beside the road with a thin line to it.
   o: at (points on the road), w and h (the sign at full size), box (left, top, right, bottom it stays inside), taken (boxes to keep off), own and near (tests for this lake's water and any other's), score(x, y, w, h). Returns { x, y, w, h, s, tie } or null. */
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
    c = o.score(x, y, w, h) - (tie ? Math.hypot(x - tie[0], y - tie[1]) : 0);
    if (!best || c > best.score) best = { score: c, x: x, y: y, w: w, h: h, s: s, tie: tie && [tie, [x, y]] };
  }
  for (i = 0; i < 3 && !best; i++) { s = [1, .85, .72][i]; o.at.forEach(function (p) { offer(p[0], p[1]); }); }
  for (i = 0; i < 4 && !best; i++) {
    s = i % 2 ? .75 : 1;
    o.at.forEach(function (p, k) {
      if (k % 3 || p[0] < o.box[0] || p[0] > o.box[2] || p[1] < o.box[1] || p[1] > o.box[3]) return;
      (i < 2 ? [26, 36, 48, 62] : [18, 80, 100, 125, 150]).forEach(function (far) { for (var a = 0; a < 16; a++) {
        var dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8);
        for (var t = 3, ok = true; ok && t < far; t += 3) ok = !o.own(p[0] + dx * t, p[1] + dy * t) && !o.near(p[0] + dx * t, p[1] + dy * t);
        if (ok) offer(p[0] + dx * far, p[1] + dy * far, p);
      } });
    });
  }
  return best;
}
/* Lake depth map for a listing page. isgDepthMap(host, data, home, address)
   data: {name, at:[left, top] in EPSG:3071 metres, shore:[rings], lines:[[depth, ring]], max, src,
   land:[[x, y, 'r' ramp or 'c' carry-in]], road:[[name, 1 for a highway, [x, y, x, y ...], waterfront lots on it]] (one with fewer than two lots is drawn only for a listing on it), info:[[heading, [[label, value, link for the label]], 1 to stand on the left under the legend, link for the heading]],
   next:[[name, page, [x, y, x, y ...], edges it shares with this lake (none: a separate lake close by)]], open:[[ring, vertex]]: water that runs on into the next lake, where the outline is not a shore,
   page: the lake's own page}; rings and points are metres from `at`, y down.
   home: optional [x, y] in the same metres; without it there is no marker and no "This property".
   address: optional, the listing's own address; the road it names is always drawn and named, and the map reaches out to it.
   The element picks its own arrangement: it tries every place for the title and the legend around this lake's shape,
   at the width it is given, and keeps the one that shows the lake largest without any text touching the water. */
/* room: gives the height in px the whole section may take, so it is seen at once with no scrolling (left out: no limit) */
function isgDepthMap(host, data, home, address, room) {
  var NS = 'http://www.w3.org/2000/svg';
  /* surveys differ in line spacing, so a pattern belongs to a line's place (shallowest first), never to a depth */
  /* never a solid one: only the shoreline is solid */
  var STYLE = [['11 4', 1.1], ['5 3', 1.2], ['2 2.5', 1.4], ['0.1 4.5', 2.2], ['9 3 1.5 3', 1.3]];
  var DEPTHS = data.lines.map(function (l) { return l[0]; }).sort(function (a, b) { return a - b; })
    .filter(function (d, i, a) { return !i || d !== a[i - 1]; });
  var GAP = 14, EDGE = 3, RIM = 30,   /* land shown above and below a lake that fills the height of the facts */
     LAND = data.land || [];
  /* room each marker needs around its point, px: left, top, right, bottom. The pin stands on its point. */
  var PIN = [14, 38, 14, 3], BADGE = [10, 10, 10, 10];
  var marks = LAND.map(function (p) { return [p, BADGE]; });
  if (home) marks.push([home, PIN]);
  /* the property's own road, and the stretch of it nearest the property: the map always has room for both */
  var OWN = isgOwnRoad(data.road, address), stretch = [], ROADS = (data.road || []).filter(function (r) { return r[1] || r[3] > 1 || r[0] === OWN; });
  if (home && OWN) stretch = nearestStretch(data.road.filter(function (r) { return r[0] === OWN; }), home, 160, 700);
  var stay = marks.concat(stretch.map(function (p) { return [p, [18, 26, 18, 18]]; }));
  /* when its name finds no room, the map is laid out again with room kept above, below or beside that stretch, one after the other */
  var WIDE = OWN.length * 6.6 + 22, ROOMS = stretch.length ? [null, [18, 46, 18, 18], [18, 26, 18, 40], [18, 26, WIDE, 18], [WIDE, 26, 18, 18]] : [null],
    SKIRTS = [[0, 0, 84, 50], [0, 0, 0, 44], [0, 60, 0, 60], [0, 0, 60, 0], [40, 30, 60, 60]];

  function style(d) {
    var st = STYLE[DEPTHS.indexOf(d) % STYLE.length];
    return { 'stroke-width': st[1], 'stroke-dasharray': st[0], 'stroke-linecap': st[0] === '0.1 4.5' ? 'round' : 'butt' };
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
  /* the part of a road within `half` metres either way of its point nearest p, or nothing when that point is over `most` metres off */
  function nearestStretch(runs, p, half, most) {
    var best = null;
    runs.forEach(function (r) {
      for (var i = 0, q = []; i + 3 < r[2].length; i += 2) {
        var a = [r[2][i], r[2][i + 1]], b = [r[2][i + 2], r[2][i + 3]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20));
        for (var k = 0; k < n; k++) q.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
      }
      q.forEach(function (c, i) { var d = Math.hypot(c[0] - p[0], c[1] - p[1]); if (!best || d < best.d) best = { d: d, q: q, i: i }; });
    });
    if (!best || best.d > most) return [];
    return best.q.filter(function (c, i) { return Math.abs(i - best.i) * 20 <= half; });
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
  stay.forEach(function (m) { var p = m[0]; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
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

  /* the property is an open pin drawn with the shore's own line and a landing a small square badge, so they differ by shape and size, not color */
  function pin(g, x, y) {
    var d = 'M0 0L-10.1 -18.8A11.5 11.5 0 1 1 10.1 -18.8Z', at = 'translate(' + x + ' ' + (y - 1) + ')';
    /* solid brand blue, no outline: only black and white things are outlined */
    el('path', { d: d, transform: at, fill: '#283362' }, g);
    el('circle', { cx: x, cy: y - 25.3, r: 5, fill: '#fff' }, g);
  }
  function badge(g, x, y, kind) {
    var b = el('g', { transform: 'translate(' + (x - 9) + ' ' + (y - 9) + ')' }, g), ramp = kind !== 'c';
    el('rect', { x: -1, y: -1, width: 20, height: 20, rx: 4, fill: '#fff' }, b);
    el('rect', { x: .75, y: .75, width: 16.5, height: 16.5, rx: 3, fill: ramp ? '#111' : '#fff', stroke: '#111', 'stroke-width': 1.5 }, b);
    el('path', { d: ramp ? 'M3.5 9.5H14.5L12.5 13.5H5.5ZM6 8.5V5H9.5L11.5 8.5Z' : 'M3 7Q9 15 15 7Q9 10 3 7Z', fill: ramp ? '#fff' : '#111' }, b);
  }

  host.classList.add('isg-dm');
  host.textContent = '';
  var frame = div('isg-dm-frame', host), title = div('isg-dm-title', frame);
  div('isg-dm-name', title, data.name);
  if (data.page) {
    var go = document.createElement('a');
    go.className = 'isg-dm-go'; go.href = data.page; go.textContent = 'See More'; go.setAttribute('aria-label', 'See more about ' + data.name);
    title.appendChild(go);
  }
  var legend = div('isg-dm-legend', frame);
  var keys = div('isg-dm-keys', legend), who = div('isg-dm-set', keys), deep = div('isg-dm-set', keys);
  function key(text, shape, tall) {
    var d = div('isg-dm-key', tall ? who : deep), g = el('svg', { width: 26, height: tall || 14, 'aria-hidden': 'true' }, d);
    shape(g);
    d.appendChild(document.createTextNode(text));
  }
  if (home) key('This property', function (g) { g.setAttribute('viewBox', '-18 -38 36 40'); pin(g, 0, 0); }, 28);
  [['r', 'Public boat landing'], ['c', 'Public carry-in']].forEach(function (k) {
    if (LAND.some(function (p) { return (p[2] === 'c') === (k[0] === 'c'); })) key(k[1], function (g) { badge(g, 13, 10, k[0]); }, 20);
  });
  if (!who.firstChild) who.remove();
  DEPTHS.forEach(function (d) {
    key(d + ' ft', function (g) { el('path', Object.assign({ d: 'M1 7H25', stroke: '#000' }, style(d)), g); });
  });
  /* the deepest point is a row in the lake facts; a lake without facts yet has it under its depth lines */
  var facts = (data.info || []).map(function (g) {
    return g[0] === 'The lake' ? [g[0], [].concat(g[1].slice(0, 1), [['Max depth', data.max + ' ft']], g[1].slice(1))].concat(g.slice(2)) : g;
  });
  if (!facts.length) div('isg-dm-key', deep, 'Deepest point ' + data.max + ' ft');
  /* lake and shoreline facts, in the space the lake's shape leaves empty. On a phone the first few show and a button opens the rest. */
  var info = null, cols = [], page = 0, PAGES = [], groups = facts.map(function (g) {
    if (!info) { info = div('isg-dm-info', frame); cols = [div('isg-dm-part', info), div('isg-dm-part', info)]; }
    var d = div('isg-dm-group', cols[g[2] ? 1 : 0]);
    var top = div('isg-dm-head', d, g[3] ? '' : g[0]);
    if (g[3]) { var up = document.createElement('a'); up.href = g[3]; up.textContent = g[0]; top.appendChild(up); }
    g[1].forEach(function (r) { var f = div('isg-dm-fact' + (r[2] ? ' isg-dm-to' : /%$/.test(r[0]) ? ' isg-dm-pct' : ''), d); var k = div('isg-dm-k', f, r[2] ? '' : r[0]);
      if (r[2]) { var a = document.createElement('a'); a.href = r[2]; a.textContent = r[0]; k.appendChild(a); }
      div('isg-dm-v', f, r[1]); });
    return d;
  });
  if (info) {
    var more = document.createElement('button');
    more.type = 'button'; more.className = 'isg-dm-go isg-dm-more'; more.textContent = 'More facts';
    more.addEventListener('click', function () { page = (page + 1) % PAGES.length; turn(); });
    info.appendChild(more);
  }
  var TALL = .45;   /* on a phone the lake comes first: a taller map costs less than a smaller lake */
  var svg = null, drawn = null, most = 1e9, SIZES = {}, drawnAt = 0, firstAt = 0, lastW = 0, nameBoxes = [], written = [], unnamed = [];
  var next = (data.next || []).map(function (n) {
    for (var i = 0, p = []; i < n[2].length; i += 2) p.push([n[2][i], n[2][i + 1]]);
    return { name: n[0], page: n[1], ring: p, open: n[3] };
  });

  /* outline points used for the room test, thinned to what a screen can show */
  var hull;
  /* land kept clear past the lake's farthest points, px: left, top, right, bottom, so short roads close to the shore have room for their names */
  function keepRoom(pad, skirt) {
    if (pad) stay = marks.concat(stretch.map(function (p, i) { return [p, i === stretch.length >> 1 ? pad : [18, 26, 18, 18]]; }));
    else stay = marks.concat(stretch.map(function (p) { return [p, [18, 26, 18, 18]]; }));
    hull = [].concat.apply([], water.map(function (r) { return dense(r, Math.max(LW, LH) / 160); }));
    if (skirt) {
      var q = [].concat.apply([], water), end = function (k, d) { return q.reduce(function (a, b) { return (b[k] - a[k]) * d > 0 ? b : a; }); };
      stay = stay.concat([[end(0, -1), [skirt[0], 0, 0, 0]], [end(1, -1), [0, skirt[1], 0, 0]], [end(0, 1), [0, 0, skirt[2], 0]], [end(1, 1), [0, 0, 0, skirt[3]]]]);
    }
    stay.forEach(function (m) { var p = m[0], b = m[1]; [-b[0], 0, b[2]].forEach(function (x) { [-b[1], b[3]].forEach(function (y) { hull.push([p[0], p[1], x, y]); }); }); });
  }

  function size(cls) {
    legend.className = 'isg-dm-legend ' + cls;
    return { w: Math.ceil(legend.offsetWidth), h: Math.ceil(legend.offsetHeight) };
  }

  /* what the facts block shows: `rows` holds, for each group, the first and last fact shown, or null for a group left out */
  function show(rows, button) {
    var first = true;
    cols.forEach(function (c, k) {
      var any = false;
      [].forEach.call(c.children, function (d) {
        var i = groups.indexOf(d), r = rows ? rows[i] : [0, 1e9];
        d.style.display = r ? '' : 'none';
        d.style.marginTop = r && rows ? (first ? 0 : 18) + 'px' : '';
        if (r) { any = true; first = false; }
        [].forEach.call(d.children, function (f, n) {
          f.style.display = !n || (r && n - 1 >= r[0] && n - 1 <= r[1]) ? '' : 'none';
          f.style.borderTop = n && r && n - 1 === r[0] ? '0' : '';
        });
      });
      c.style.display = any ? '' : 'none';
      c.style.marginTop = rows ? '0' : '';
    });
    more.style.display = button ? 'block' : 'none';
  }
  /* the facts block as it would stand: cls side (everything down the right), split (the lake's facts right, the shoreline's under the legend) or foot.
     o.tight: rows closer together. o.rows: on a phone, how many facts show under the map. o.fit: facts beside the map turn in pages of this height. */
  function infoSize(cls, w, o) {
    o = o || {};
    var id = [cls, w, o.tight, o.rows, o.fit].join(), fold = cls === 'foot' && w < 600;
    info.className = 'isg-dm-info isg-dm-' + cls + (fold ? ' isg-dm-fold' : '') + (o.tight ? ' isg-dm-tight' : '');
    info.style.width = w + 'px';
    var last = cols[1], out = { cls: cls, w: w, o: o };
    if (cls !== 'split') last.style.cssText = '';
    if (o.fit) out.pages = SIZES[id] ? SIZES[id].pages : pagesOf(o.fit);
    show(o.fit ? out.pages[page] || out.pages[0] : fold ? groups.map(function (d, i) { return i || !o.rows ? null : [0, o.rows - 1]; }) : null, fold || (o.fit && out.pages.length > 1));
    if (!SIZES[id]) SIZES[id] = Object.assign(out, { h: o.fit || Math.ceil(info.offsetHeight), low: cls === 'split' ? Math.ceil(last.offsetHeight) : 0 });
    return SIZES[id];
  }
  /* the facts cut into pages no taller than `most`: a group stays whole when it can, and its heading is repeated when it can't */
  function pagesOf(most) {
    show(null, true);
    var free = most - more.offsetHeight - 14, pages = [], rows = null, used = 0;
    function fresh() { rows = groups.map(function () { return null; }); pages.push(rows); used = 0; }
    fresh();
    groups.forEach(function (d, i) {
      var hs = [].map.call(d.children, function (f) { return f.offsetHeight; }), all = hs.reduce(function (a, b) { return a + b; });
      if (used && used + 18 + all > free) fresh();
      used += (used ? 18 : 0) + hs[0];
      for (var n = 1; n < hs.length; n++) {
        if (rows[i] && used + hs[n] > free) { fresh(); used = hs[0]; }
        rows[i] = [rows[i] ? rows[i][0] : n - 1, n - 1];
        used += hs[n];
      }
    });
    return pages;
  }
  /* the button turns the pages: beside the map only the facts change; on a phone the facts take the map's place, in a section of the same height */
  function turn() {
    var L = drawn, W = lastW, fold = L.al !== 'side' && W < 600, on = fold && page > 0;
    legend.style.visibility = svg.style.visibility = on ? 'hidden' : '';
    if (on) {
      show(PAGES[page], true);
      info.style.top = title.offsetHeight + 18 + 'px';
      more.style.marginTop = '14px';
      more.style.marginTop = Math.max(14, L.H - title.offsetHeight - 18 - info.offsetHeight + 14) + 'px';
    } else {
      more.style.marginTop = '';
      infoSize(L.info.cls, L.info.w, L.info.o);
      info.style.top = L.iy + 'px';
      if (L.al === 'side') spread(L, W);
    }
    more.textContent = PAGES.length > 1 && page === PAGES.length - 1 ? 'Fewer facts' : 'More facts';
    more.setAttribute('aria-expanded', String(page > 0));
  }

  /* the roomiest layout that fits the height: first as it is, then with closer rows, then with some of the facts behind the button.
     A lake is not drawn more than a fifth smaller only to keep every fact in view. */
  function arrange(W) {
    var best = layout(W, 1e9, 0);
    if (best.H <= most) return best;
    for (var cap = most, all = []; !all.length; cap += 40) all = [0, 1, 2].map(function (k) { return layout(W, cap, k); }).filter(Boolean);
    var top = Math.max.apply(0, all.map(function (L) { return L.s; }));
    return all.filter(function (L) { return L.s >= top * .8; })[0];
  }
  function layout(W, cap, step) {
    var T = { w: Math.ceil(title.offsetWidth), h: Math.ceil(title.offsetHeight) };
    var row = size('isg-dm-row'), col = size('isg-dm-col'), narrow = W < 600;
    /* the lake is drawn as large as its space allows: with facts beside it, as tall as they are; else up to this height */
    var maxH = narrow ? Math.min(W, 480) : info ? 500 : 420, best = null;
    var legends = ['under', 'bl', 'br', 'tr', 'row'];
    var sides = [];
    if (info && W >= 600) [300, 260, 230].forEach(function (w) { 
      var o = { tight: step > 0 };
      if (step > 1) return sides.push(infoSize('side', w, { tight: true, fit: cap }));
      sides.push(infoSize('side', w, o)); if (cols[1].firstChild) sides.push(infoSize('split', w, o));
    });
    /* under the map: on a phone the first facts, fewer when the height is short */
    var feet = !info ? [null] : W >= 600 ? [infoSize('foot', W, { tight: step > 0 })] : [[3], [2, 1], [0]][step].map(function (n) { return infoSize('foot', W, { rows: n, tight: step > 0 }); });
    var tall = sides.reduce(function (m, d) { return Math.max(m, d.h - 2 * RIM); }, maxH), full = Math.min((W - 2 * EDGE) / LW, Math.min(tall, cap) / LH);
    for (var cut = 0; cut < 27; cut++) {
      var s = full * (1 - cut * .035), w = LW * s, h = LH * s, over = [0, 0, 0, 0];
      stay.forEach(function (m) {
        var x = (m[0][0] - x0) * s, y = (m[0][1] - y0) * s, b = m[1];
        over = [Math.max(over[0], b[0] - x), Math.max(over[1], b[1] - y), Math.max(over[2], x + b[2] - w), Math.max(over[3], y + b[3] - h)];
      });
      if (w + over[0] + over[2] + 2 * EDGE > W + .5) continue;
      ['mid', 'beside', 'right', 'left'].concat(sides).forEach(function (al) {
        var side = al.cls ? al : null;
        if (h > (side ? Math.max(maxH, side.h - 2 * RIM) : maxH) + 1) return;
        var split = side && side.low, free = Math.max(T.w, col.w, split ? side.w : 0) + GAP;   /* beside: centred in the space next to the text */
        if (al === 'beside' && w + EDGE > W - free) return;
        if (side && w > W - side.w - 2 * GAP - (split ? side.w + RIM : 0)) return;
        /* facts down the right side: the lake sits in the middle of what is left, or tight against them */
        var ox = side ? Math.max(EDGE, (Math.min(free, W - side.w - GAP - w) + W - side.w - GAP - w) / 2) : al === 'mid' ? (W - w) / 2 : al === 'beside' ? (W + free - w) / 2 : al === 'right' ? W - w - EDGE : EDGE;
        ox = Math.max(EDGE + over[0], Math.min(ox, W - w - over[2] - (side ? side.w + GAP : EDGE)));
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
          if (side && lg !== 'under' && (lg !== 'bl' || split)) return;
          var under = lg === 'under', bw = under ? Math.max(T.w, col.w) : T.w, bh = under ? T.h + 16 + col.h : T.h;
          if (lg === 'tr' && T.w + col.w + 40 > W) return;
          var oy = Math.max(EDGE + over[1], bh + GAP - top(0, bw));
          if (lg === 'tr') oy = Math.max(oy, col.h + GAP - top(W - col.w, W));
          var H = Math.max(oy + h + over[3] + EDGE, bh), lx = 0, ly = T.h + 16;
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
          var iy = 0;
          var low = 0;
          if (side) {
            if (ox + w + over[2] + GAP > W - side.w) return;
            H = Math.max(H, side.h);
            /* a column under the title can be the tallest thing here: its height counts before the lake is centred */
            if (split) H = Math.max(H, bh + 24 + side.low);
            /* spare height is shared above and below the lake */
            oy += Math.max(0, (H - oy - h - over[3] - EDGE) / 2);
            /* the legend under the lake moves down with it */
            if (lg === 'bl') { ly = Math.max(ly, oy + bottom(0, col.w) + GAP); H = Math.max(H, ly + col.h); }
            if (split) {
              low = Math.max(bh + 24, oy + bottom(0, side.w) + GAP);
              H = Math.max(H, low + side.low);
              low = Math.min(low, H - side.low);
            }
          }
          else {
            var M = H, foot = feet.filter(function (f) { return !f || M + 22 + f.h <= cap; })[0];
            if (foot) { iy = H + 22; H = iy + foot.h; }
          }
          if (H > cap || (!side && !foot && info)) return;
          var score = s / full - (narrow ? TALL : .8) * H / maxH - (side ? (split ? 0 : .04) + (300 - side.w) / 1500 : { mid: .02, beside: 0, right: .04, left: .05 }[al]) - { under: 0, bl: .03, br: .03, tr: .05, row: narrow ? -.02 : .05 }[lg];
          if (!best || score > best.score) best = { M: iy ? iy - 22 : Math.ceil(H), open: split && top(0, side.w) > 1e8, score: score, s: s, ox: ox, oy: oy, H: Math.ceil(H), lg: lg, lx: lx, ly: ly, al: side ? 'side' : al, info: side || foot, iy: iy, low: low };
        });
      });
    }
    return best;
  }

  /* the roads the waterfront lots are on, and highways (chosen when the lake file is built): a thick pale grey line without edges, so never mistaken for a shore (one black line) or a dashed depth line.
     They only use space the lake leaves free: none runs under text, across the water or past the frame. */
  /* an outline without the edges that are open water */
  function banks(r, open, X, Y) {
    for (var i = 0, n = r.length, d = '', on = false, first = open.length ? open[0] + 1 : 0; i < n; i++) {
      var k = (first + i) % n, p = r[k], q = r[(k + 1) % n];
      if (open.indexOf(k) >= 0) { on = false; continue; }
      if (!on) d += 'M' + X(p).toFixed(1) + ' ' + Y(p).toFixed(1);
      on = true;
      d += 'L' + X(q).toFixed(1) + ' ' + Y(q).toFixed(1);
    }
    return d + (open.length ? '' : 'Z');
  }
  /* what a line outside the lake may cover: it fades with distance from this lake and before it reaches any text; `whole` is a path that shows at any distance. Returns the text boxes. */
  function fade(id, W, H, lake, reach, g, whole, col) {   /* reach 0: no limit, only the frame and the text end it */
    var m = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, g);
    [['f', 9], ['w', 3]].forEach(function (b) { el('feGaussianBlur', { stdDeviation: b[1] }, el('filter', { id: id + b[0], filterUnits: 'userSpaceOnUse', x: -60, y: -60, width: W + 120, height: H + 120 }, g)); });
    if (reach) el('path', { d: lake, fill: '#fff', stroke: '#fff', 'stroke-width': 2 * reach, 'stroke-linejoin': 'round', filter: 'url(#' + id + 'f)' }, m);
    else el('path', { d: 'M0 0H' + W + 'V' + H + 'H0Z', fill: '#fff' }, m);
    if (whole) el('path', { d: whole, fill: 'none', stroke: '#fff', 'stroke-width': 24, 'stroke-linecap': 'round', filter: 'url(#' + id + 'w)' }, m);
    el('path', { d: lake, fill: '#000', stroke: '#000', 'stroke-width': 3 }, m);
    var f = frame.getBoundingClientRect(), t = el('g', { filter: 'url(#' + id + 'w)' }, m);
    el('path', { d: 'M0 0H' + W + 'V' + H + 'H0Z', fill: 'none', stroke: '#000', 'stroke-width': reach ? 12 : 22 }, reach ? t : el('g', { filter: 'url(#' + id + 'f)' }, m));
    return [title].concat([].slice.call(legend.querySelectorAll('.isg-dm-key')), groups, info ? [more] : [], col).filter(function (e) { return e.length || e.offsetHeight; }).map(function (e) {
      var r = e.length ? null : e.getBoundingClientRect(), b = r ? [r.left - f.left - 8, r.top - f.top - 6, r.right - f.left + 8, r.bottom - f.top + 6] : e;
      el('rect', { x: b[0], y: b[1], width: b[2] - b[0], height: b[3] - b[1], fill: '#000' }, t);
      return b;
    });
  }
  /* where the water runs on into another lake, or a separate lake lies close by, that lake shows as a fine grey shoreline with its name, linked to its page.
     It takes all the space the frame leaves free, and fades only at the frame and before text. */
  /* a neighboring shore as the pieces that lie in the frame, in points about 5 px apart; open edges and scraps under about 45 px are left out */
  function strands(n, X, Y, W, H) {
    var out = [], run = [], N = n.ring.length, first = n.open.length ? n.open[0] + 1 : 0;
    function end() { if (run.length) out.push(run); run = []; }
    function add(p) { if (p[0] > -2 && p[0] < W + 2 && p[1] > -2 && p[1] < H + 2) run.push(p); else end(); }
    for (var i = 0; i < N; i++) {
      var k = (first + i) % N, a = n.ring[k], b = n.ring[(k + 1) % N];
      if (n.open.indexOf(k) >= 0) { end(); continue; }
      a = [X(a), Y(a)]; b = [X(b), Y(b)];
      if (!run.length) add(a);
      for (var t = 1, m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); t <= m; t++) add([a[0] + (b[0] - a[0]) * t / m, a[1] + (b[1] - a[1]) * t / m]);
    }
    end();
    return out;
  }
  function onward(W, L, X, Y, path, s) {
    if (!next.length) return;
    var id = 'dn' + Math.random().toString(36).slice(2), g = el('g', { 'class': 'isg-dm-next' }, svg), walls = fade(id, W, L.M, water.map(path).join(''), 0, g, '', L.cols);
    var shore = [].concat.apply([], water.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); }));
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); walls.push([x - b[0] - 2, y - b[1] - 2, x + b[2] + 2, y + b[3] + 2]); });
    /* what a name beside a lake keeps off: the drawn roads and every shore */
    var lines = shore.slice();
    next.forEach(function (n) { lines = lines.concat(dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 6)); });
    ROADS.forEach(function (r) { for (var i = 0, p = []; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]); lines = lines.concat(dense(p.concat(p.slice(1, -1).reverse()), 6)); });
    function shows(p) { return p[0] > -9 && p[0] < W + 9 && p[1] > -9 && p[1] < L.M + 9; }
    lines = lines.filter(shows);
    function pixels(r) { return r.map(function (p) { return [X(p), Y(p)]; }); }
    var lakes = isgWithin(next.map(function (n) { return pixels(n.ring); }).concat(water.map(pixels)), W, L.M), toShore = isgNearest(shore, 160, W, L.M), line = isgNearest(lines, 8, W, L.M);
    function small(n) { return !n.open.length && area(n.ring) < 250000; }
    next.forEach(function (n) {
      /* the part of its shore that shows. A separate lake cut down to a scrap by the frame or the text is left out */
      var ways = strands(n, X, Y, W, L.M), full = dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 5).length;
      ways = ways.filter(function (w) { return w.length > 9; });
      var seen = [].concat.apply([], ways).filter(function (p) { return !walls.some(function (r) { return p[0] > r[0] && p[0] < r[2] && p[1] > r[1] && p[1] < r[3]; }); });
      if (small(n) ? seen.length < full * .6 : seen.length < 16) return;
      /* near the frame its shore has faded: a name goes by the part that can be seen, and an arc that is all fade is left out */
      var clear = seen.filter(function (p) { return p[0] > 12 && p[0] < W - 12 && p[1] > 12 && p[1] < L.M - 12; });
      if (clear.length < 8) return;
/* a home between two lakes: the second one gets the same bold shore and its own depth lines, as far as it shows */
      var twin = data.twin && n.page && data.twin.page === n.page ? data.twin : null;
      el('path', { d: ways.map(function (w) { return 'M' + w.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); }).join(''), fill: 'none', stroke: twin ? '#000' : '#a3a3aa', 'stroke-width': twin ? 2.2 : 1.2, 'stroke-linejoin': 'round', mask: 'url(#' + id + ')' }, g);
      if (twin) twin.lines.forEach(function (l) {
        if (DEPTHS.indexOf(l[0]) < 0) return;   /* only depths the legend names */
        el('path', Object.assign({ d: path(l[1].map(function (p) { return [p[0] + twin.at[0] - data.at[0], p[1] + data.at[1] - twin.at[1]]; })), fill: 'none', stroke: '#000', 'stroke-linejoin': 'round', mask: 'url(#' + id + ')' }, style(l[0])), g);
      });
      var words = n.name.split(' '), sets = [[n.name]].concat(words.length > 1 ? [words] : []), px = dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 5), best = null;
      if (!n.name) return;
      var mine = isgWithin([pixels(n.ring)], W, L.M);
      var others = shore.concat.apply(shore, next.filter(function (o) { return o !== n; }).map(function (o) { return dense(o.ring.map(function (p) { return [X(p), Y(p)]; }), 6).filter(shows); }));
      function within(rows, snug) {
        if (best) return;
        var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * (snug ? 5.7 : 6.1) + (snug ? 0 : 2), h = rows.length * (snug ? 11.5 : 13);
        for (var x = w / 2 + 2; x < W - w / 2 - 2; x += 5) for (var y = h / 2 + 2; y < L.M - h / 2 - 2; y += 5) {
          if ([[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]].some(function (c) {
            var a = x + c[0] * w / 2, b = y + c[1] * h / 2;
            return !mine(a, b) || walls.some(function (r) { return a > r[0] && a < r[2] && b > r[1] && b < r[3]; });
          })) continue;
          /* never out in blank space: some of its drawn shore has to stand by the name */
          var bank = 40, own = toShore(x, y);
          if (best && 12 - own / 12 <= best.score) continue;
          if (!clear.some(function (p) { return Math.max(0, Math.abs(p[0] - x) - w / 2) < 40 && Math.max(0, Math.abs(p[1] - y) - h / 2) < 40; })) continue;
          px.forEach(function (p) { bank = Math.min(bank, Math.hypot(Math.max(0, Math.abs(p[0] - x) - w / 2), Math.max(0, Math.abs(p[1] - y) - h / 2))); });
          if (bank < (snug ? 1.2 : 3)) continue;
          var score = Math.min(bank, 12) - own / 12;
          if (!best || score > best.score) best = { score: score, x: x, y: y, rows: rows };
        }
      }
      sets.forEach(function (rows) { within(rows, false); });
      /* no room inside for its name: the name stands beside it on open land, level with its middle or centred over or under it, and always clearly nearer to it than to any other shore */
      if (!best && clear.length >= 10) sets.forEach(function (rows) {
        var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.3 + 4, h = rows.length * 13 - 1;
        var bx = seen.map(function (p) { return p[0]; }), by = seen.map(function (p) { return p[1]; });
        var cx = (Math.min.apply(0, bx) + Math.max.apply(0, bx)) / 2, cy = (Math.min.apply(0, by) + Math.max.apply(0, by)) / 2;
        function gap(list, x, y) { return list.reduce(function (m, p) { return Math.min(m, Math.hypot(Math.max(0, Math.abs(p[0] - x) - w / 2), Math.max(0, Math.abs(p[1] - y) - h / 2))); }, 99); }
        var near = isgNearest(clear, w / 2 + h / 2 + 16, W, L.M);
        for (var x = w / 2 + 2; x < W - w / 2 - 2; x += 4) for (var y = h / 2 + 3; y < L.M - h / 2 - 3; y += 4) {
          if (near(x, y) >= w / 2 + h / 2 + 15) continue;
          if (nameBoxes.some(function (r) { return x + w / 2 > r[0] && x - w / 2 < r[2] && y + h / 2 > r[1] && y - h / 2 < r[3]; })) continue;
          var shut = false;
          for (var k = -4; k <= 4 && !shut; k++) for (var v = -1; v <= 1 && !shut; v++) {
            var a = x + k * w / 8, b = y + v * h / 2;
            shut = lakes(a, b) || line(a, b) < 3 || walls.some(function (r) { return a > r[0] && a < r[2] && b > r[1] && b < r[3]; });
          }
          if (shut) continue;
          var off = gap(clear, x, y);
          if (off < 4 || off > 13 || gap(lines, x, y) < 4) continue;
          var other = gap(others, x, y);
          if (other < 2 * off + 4) continue;
          var score = -off - Math.min(Math.abs(x - cx), Math.abs(y - cy)) / 3 + Math.min(other, 40) / 4 - (rows.length > 1 ? 3 : 0);
          if (!best || score > best.score) best = { score: score, x: x, y: y, rows: rows };
        }
      });
      /* last, a snug fit inside: the letters clear the shore, only the space around them is less */
      within(sets[sets.length - 1], true);
      if (!best) best = tied(mine, lakes, sets, walls, lines, W, L);
      if (!best) { unnamed.push(n.name); return; }
      if (best.tie) {
        el('path', { d: 'M' + best.tie.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#8e8e96', 'stroke-width': 1, 'class': 'isg-dm-tie' }, g);
        for (var t = 0; t <= 1; t += .1) { var lx = best.tie[0][0] + (best.tie[1][0] - best.tie[0][0]) * t, ly = best.tie[0][1] + (best.tie[1][1] - best.tie[0][1]) * t; nameBoxes.push([lx - 2, ly - 2, lx + 2, ly + 2]); }
      }
      var to = n.page ? el('a', { href: n.page }, g) : g;
      best.rows.forEach(function (t, i) { el('text', { x: best.x, y: best.y + 4 + (i - (best.rows.length - 1) / 2) * 13, 'text-anchor': 'middle', 'class': 'isg-dm-by' }, to, t); });
      var half = Math.max.apply(0, best.rows.map(function (t) { return t.length; })) * 3.2 + 4, tall = best.rows.length * 7 + 2;
      nameBoxes.push([best.x - half, best.y - tall, best.x + half, best.y + tall]);
    });
  }
  /* a lake hemmed in by roads and shores: its name stands in the nearest open land, tied to it by a thin line, as on the area guide map */
  function tied(mine, lakes, sets, walls, lines, W, L) {
    var close = isgNearest(lines, 24, W, L.M);
    function blocked(x, y, pad) { return walls.concat(nameBoxes).some(function (r) { return x > r[0] - pad && x < r[2] + pad && y > r[1] - pad && y < r[3] + pad; }); }
    var vis = [], best = null;
    for (var x = 14; x < W - 12; x += 4) for (var y = 14; y < L.M - 12; y += 4) if (mine(x, y) && !blocked(x, y, 0)) vis.push([x, y]);
    if (!vis.length) return null;
    var cx = vis.reduce(function (m, p) { return m + p[0]; }, 0) / vis.length, cy = vis.reduce(function (m, p) { return m + p[1]; }, 0) / vis.length;
    var heart = vis.reduce(function (a, p) { return Math.hypot(p[0] - cx, p[1] - cy) < Math.hypot(a[0] - cx, a[1] - cy) ? p : a; });
    [20, 28, 38, 50, 64, 80].forEach(function (far) { if (!best) sets.forEach(function (rows, two) {
      var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.3 + 4, h = rows.length * 13 - 1;
      for (var a = 0; a < 24; a++) {
        var dx = Math.cos(a * Math.PI / 12), dy = Math.sin(a * Math.PI / 12), ex = heart[0] + dx * far, ey = heart[1] + dy * far, flat = Math.abs(dx) > .5;
        var x = ex + (flat ? (dx > 0 ? 1 : -1) * (w / 2 + 2) : 0), y = ey + (flat ? 0 : (dy > 0 ? 1 : -1) * (h / 2 + 2)), ok = true;
        if (x < w / 2 + 2 || x > W - w / 2 - 2 || y < h / 2 + 3 || y > L.M - h / 2 - 3) continue;
        for (var k = -4; k <= 4 && ok; k++) for (var v = -1; v <= 1 && ok; v++) {
          var u = x + k * w / 8, z = y + v * h / 2;
          ok = !lakes(u, z) && close(u, z) >= 3 && !blocked(u, z, 2);
        }
        if (!ok) continue;
        var room = lines.reduce(function (m, p) { return Math.min(m, Math.hypot(Math.max(0, Math.abs(p[0] - x) - w / 2), Math.max(0, Math.abs(p[1] - y) - h / 2))); }, 99);
        if (room < 4) continue;
        for (var t = 0; ok && t < far; t += 3) { var q = [heart[0] + dx * t, heart[1] + dy * t]; ok = (mine(q[0], q[1]) || !lakes(q[0], q[1])) && !blocked(q[0], q[1], 3); }
        var score = Math.min(16, room) - (two ? 2 : 0);
        if (ok && (!best || score > best.score)) best = { score: score, x: x, y: y, rows: rows, tie: [heart, [ex, ey]] };
      }
    }); });
    return best;
  }
  /* a line through the points with its corners rounded */
  function curve(p) {
    function at(x, y) { return x.toFixed(1) + ' ' + y.toFixed(1); }
    for (var i = 1, d = 'M' + at(p[0][0], p[0][1]); i + 1 < p.length; i++) {
      var a = p[i - 1], b = p[i], c = p[i + 1];
      function toward(q) { var l = Math.hypot(q[0] - b[0], q[1] - b[1]) || 1, k = Math.min(9, l / 2) / l; return at(b[0] + (q[0] - b[0]) * k, b[1] + (q[1] - b[1]) * k); }
      d += 'L' + toward(a) + 'Q' + at(b[0], b[1]) + ' ' + toward(c);
    }
    return d + 'L' + at(p[p.length - 1][0], p[p.length - 1][1]);
  }
  /* buildings near the shore, true to shape: small solid grey, no outline, so they read as texture behind the lines */
  function buildings(X, Y, s, H, blocks) {
    if (!data.bld) return;
    el('path', { 'class': 'isg-dm-bld', fill: '#8e8e96', d: data.bld.filter(function (b) {
      var y = Y([0, b[1]]), x = X([b[0], 0]);
      /* never under a text column, the title or the legend */
      return y > 5 && y < H - 5 && !blocks.some(function (r) { return x > r[0] - 10 && x < r[2] + 10 && y > r[1] - 10 && y < r[3] + 10; });
    }).map(function (b) {
      for (var i = 0, d = ''; i < b.length; i += 2) d += (i ? 'L' : 'M') + X([b[i], 0]).toFixed(1) + ' ' + Y([0, b[i + 1]]).toFixed(1);
      return d + 'Z';
    }).join('') }, svg);
  }
  function twoLines(rows, x) {
    return rows.map(function (t, i) { var e = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); e.setAttribute('x', i ? x : +x + 1.6); /* the space after the first line counts in its width */ e.setAttribute('dy', i ? '13' : '-2.3'); e.textContent = t + (i ? '' : ' '); return e; });
  }
  function roads(W, L, X, Y, path, s) {
    if (!data.road) return 0;
    var g = el('g', { 'class': 'isg-dm-roads' }, svg), id = 'dr' + Math.random().toString(36).slice(2);
    var walls = fade(id, W, L.M, water.map(path).join(''), 0, g, '', L.cols);
    var pens = el('g', { mask: 'url(#' + id + ')', fill: 'none', stroke: '#eee', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
    var list = ROADS.map(function (r) {
      for (var i = 0, p = []; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]);
      return { name: r[0], big: r[1], pen: el('path', { d: curve(p), 'stroke-width': r[1] ? 5 : 4 }, pens), lots: r[3] || 0, p: p };
    });
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); walls.push([x - b[0] - 3, y - b[1] - 3, x + b[2] + 3, y + b[3] + 3]); });
    walls = walls.concat(nameBoxes);
    var shore = [].concat.apply([], water.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 4); }));
    var rims = [].concat.apply([], next.map(function (n) { return dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 5); }));
    function pixels(r) { return r.map(function (p) { return [X(p), Y(p)]; }); }
    /* a numbered or lettered highway carries its sign, the same as on the area guide maps: a box for a county highway, a pill for a state or US one (Alex 2026-12-22) */
    /* the layout that won was worked out once already: its names and signs are taken over, not looked for again */
    var held = KEPT[KEY], keep = {}, signs = [], spare = [], ownWet = isgWithin(water.map(pixels), W, L.M), nextWet = isgWithin(next.map(function (n) { return pixels(n.ring); }), W, L.M);
    /* points on the line as it is drawn, which is smoothed */
    function drawn(pen) {
      /* walked along by arithmetic: asking the browser for each point of a long road took seconds on a big lake */
      var way = [], o = [], left = 0;
      (pen.getAttribute('d').match(/[MLQ][^MLQ]*/g) || []).forEach(function (c) {
        var v = c.slice(1).trim().split(/[ ,]+/).map(Number), a = way[way.length - 1];
        if (c[0] !== 'Q') { way.push([v[0], v[1]]); return; }
        for (var i = 1; i <= 8; i++) { var t = i / 8, u = 1 - t; way.push([u * u * a[0] + 2 * u * t * v[0] + t * t * v[2], u * u * a[1] + 2 * u * t * v[1] + t * t * v[3]]); }
      });
      way.forEach(function (p, i) {
        if (!i) { o.push(p); left = 5; return; }
        var a = way[i - 1], l = Math.hypot(p[0] - a[0], p[1] - a[1]);
        for (; left <= l && l; left += 5) o.push([a[0] + (p[0] - a[0]) * left / l, a[1] + (p[1] - a[1]) * left / l]);
        left -= l;
      });
      return o;
    }
    list.forEach(function (r) {
      var m = r.big && r.name.match(/^(?:(County) |US )?Hwy ([A-Z0-9]{1,3})$/);
      if (m) { r.hwy = r.name; r.sign = [m[2], !!m[1]]; }
    });
    list.filter(function (r, i) { return r.sign && list.every(function (q, j) { return j >= i || q.hwy !== r.hwy; }); }).forEach(function (r) {
      var bw = r.sign[1] ? 26 : 34, at = [];
      var others = [].concat.apply([], list.filter(function (q) { return (q.hwy || q.name) !== r.hwy; }).map(function (q) { return dense(q.p, 6); }));
      list.filter(function (q) { return q.hwy === r.hwy; }).forEach(function (q) { drawn(q.pen).forEach(function (p) {
        if (p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < L.M && !walls.some(function (b) { return p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]; })) at.push(p);
      }); });
      var best = held && held[r.hwy] !== undefined ? held[r.hwy] : isgSignSpot({ at: at, w: bw, h: 22, box: [12, 12, W - 12, L.M - 12], taken: walls.map(function (b) { return [b[0] - 24, b[1] - 6, b[2] + 24, b[3] + 6]; }), own: ownWet, near: nextWet,
        score: function (x, y, w, h) {
          function gap(pts, most) { return pts.reduce(function (n, z) { return Math.min(n, Math.hypot(Math.max(0, Math.abs(z[0] - x) - w / 2), Math.max(0, Math.abs(z[1] - y) - h / 2))); }, most); }
          /* in the open middle of its stretch, not where the map fades into the text beside it */
          var edge = Math.min(x, W - x, y, L.M - y);
          walls.forEach(function (b) { edge = Math.min(edge, Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3]))); });
          return Math.min(edge, 60) * 1.5 + gap(shore, 20) + gap(others, 16) * 2 + gap(rims, 10) * 2 - Math.abs(y - L.M / 2) * .04 - (home && r.hwy === OWN ? Math.hypot(x - X(home), y - Y(home)) * .3 : 0);
        } });
      keep[r.hwy] = best;
      if (best) { signs.push([r, best]); walls.push([best.x - best.w / 2 - 5, best.y - best.h / 2 - 5, best.x + best.w / 2 + 5, best.y + best.h / 2 + 5]); }
      else if (at.length > 12) spare.push(r.hwy);
    });
    list.forEach(function (r) { if (r.sign) r.name = ''; });
    var names = held ? held[' names'] : isgRoadNames(list, {
      size: 12, box: [2, 2, W - 2, L.M - 2], walls: walls, shore: shore, reach: 0, every: true, spots: (data.bld || []).map(function (b) { return [X([b[0], 0]), Y([0, b[1]])]; }), max: 99, from: home && [X(home), Y(home)], own: OWN, stretch: stretch.map(function (p) { return [X(p), Y(p)]; }),
      wet: isgWithin(water.map(pixels), W, L.M),
      over: isgWithin(next.map(function (n) { return pixels(n.ring); }), W, L.M),
      banks: rims
    });
    keep[' names'] = names; KEPT[KEY] = held || keep;
    written = [].concat.apply([], names.map(function (t) { return t.cells; }));
    list.forEach(function (r) { if (r.name && names.scraps.indexOf(r.name) >= 0) r.pen.remove(); });
    host.setAttribute('data-bare', names.bare.concat(spare, unnamed).join(', '));
    /* a loose stub of a road that is drawn elsewhere says nothing */
    list.forEach(function (r) {
      function run(p) { return p.reduce(function (n, q, i) { return i ? n + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0; }, 0); }
      if (r.name && run(r.p) < 18 && list.some(function (o) { return o !== r && o.name === r.name && run(o.p) >= 18; })) r.pen.remove();
    });
    signs.forEach(function (t) {
      var x = t[1].x, y = t[1].y, w = t[1].w, h = t[1].h;
      if (t[1].tie) el('path', { d: 'M' + t[1].tie.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#8e8e96', 'stroke-width': 1, 'class': 'isg-dm-tie' }, g);
      var b = el('g', { 'class': 'isg-dm-sign', 'data-road': t[0].hwy }, g);
      el('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: t[0].sign[1] ? 0 : h / 2, fill: '#fff', stroke: '#0C0F24', 'stroke-width': 1.6 }, b);
      el('text', { x: x, y: y, dy: '.35em', 'text-anchor': 'middle', fill: '#0C0F24', style: 'font:700 ' + 13 * t[1].s + 'px Roboto,sans-serif' }, b, t[0].sign[0]);
    });
    /* letters set along a path would each paint a white edge over the letter before, so those carry none */
    names.forEach(function (t) {
      if (t.tie) el('path', { d: 'M' + t.tie.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#8e8e96', 'stroke-width': 1, 'class': 'isg-dm-tie' }, g);
      if (t.path) {
        var pid = id + 'n' + names.indexOf(t), tx = el('text', { dy: '.35em', 'text-anchor': 'middle', 'class': 'isg-dm-road isg-dm-road--on', style: 'font-size:' + t.size + 'px' }, g);
        el('path', { id: pid, fill: 'none', d: 'M' + t.path.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') }, g);
        el('textPath', { href: '#' + pid, startOffset: '50%' }, tx, t.name);
        return;
      }
      var a = t.line[0], b = t.line[1], x = ((a[0] + b[0]) / 2).toFixed(1), y = ((a[1] + b[1]) / 2).toFixed(1);
      el('text', { x: x, y: y, dy: '.35em', 'text-anchor': 'middle', transform: 'rotate(' + (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI).toFixed(1) + ' ' + x + ' ' + y + ')', 'class': 'isg-dm-road' + (t.on && !t.rough ? ' isg-dm-road--on' : ''), style: 'font-size:' + (t.size || 12) + 'px' }, g, t.rows && t.rows.length > 1 ? '' : t.name).append(...(t.rows && t.rows.length > 1 ? twoLines(t.rows, x) : []));
    });
    return names.bare.length + spare.length + unnamed.length + names.filter(function (t) { return t.tie; }).length / 20 + (OWN && !names.some(function (t) { return t.name === OWN; }) && !signs.some(function (t) { return t[0].hwy === OWN; }) ? 100 : 0);
  }

  var KEPT = {}, KEY = '';
  function draw() {
    var W = frame.clientWidth, cap = room ? room() - (host.offsetHeight - frame.offsetHeight) : 1e9;
    if (!W || (W === lastW && Math.abs(cap - most) < 2)) return;
    lastW = W;
    most = cap;
    host.classList.toggle('isg-dm-low', cap < 320);   /* a phone on its side: the name and its button share a line */
    SIZES = {};
    page = 0;
    KEPT = {};
    /* the first layout that names the property's own road and every other road on the road itself; else the one that names the most, with the fewest names on a thin line */
    var tries = ROOMS.map(function (p) { return [p, null]; }), best = null, set = false;
    var began = Date.now();
    for (var i = 0; i < tries.length; i++) {
      /* a slow phone never waits: after about a second the best layout so far stands */
      if (i && Date.now() - began > 900) break;
      var miss = render(W, tries[i][0], tries[i][1], true);
      /* room for names never comes at the price of a small lake: a fifth smaller weighs as much as one name */
      if (!i) firstAt = drawnAt;
      var lost = Math.max(0, 1 - drawnAt / firstAt);
      miss += lost * 5 + Math.max(0, lost - .25) * 20;   /* past a quarter smaller, no number of names makes up for it */
      if (!best || miss < best.miss) best = { miss: miss, i: i };
      if (!miss) break;
      /* its own road is named: from here on only land around the lake is added */
      if (miss < 100 && !set) { set = true; var good = tries[i][0]; tries = tries.slice(0, i + 1).concat(SKIRTS.map(function (k) { return [good, k]; })); }
    }
    i = best.i;
    render(W, tries[i][0], tries[i][1]);
    if (info) {
      PAGES = drawn.info.pages || [null];
      if (drawn.al !== 'side' && W < 600) { infoSize('foot', W, drawn.info.o); PAGES = [null].concat(pagesOf(drawn.H - title.offsetHeight - 18)); }
      turn();
    }
    host.setAttribute('data-try', i);
  }
  /* columns beside the lake run the full height: first block at the top edge, last at the bottom edge, even space between, so all four corners are marked */
  function spread(L, W) {
    function fall(list, from, least) {   /* list: blocks under the first one; returns the space between blocks */
      var sum = list.reduce(function (n, e) { return n + e.offsetHeight; }, from);
      return Math.max(least, (L.H - sum) / list.length);
    }
    function seen(e) { return e.offsetHeight; }
    var right = [].slice.call(cols[0].children).concat(L.low ? [] : [].slice.call(cols[1].children)).filter(seen);
    if (L.info.o.fit) {   /* a page of facts: its button is the last block */
      if (seen(more)) right.push(more);
      var gap = right.length > 1 ? fall(right.slice(1), right[0].offsetHeight, 14) : 0;
      right.slice(1).forEach(function (e) { e.style.marginTop = gap + 'px'; });
      return;
    }
    if (right.length > 1) { var a = fall(right.slice(1), right[0].offsetHeight, 18); right.slice(1).forEach(function (e) { e.style.marginTop = a + 'px'; }); if (!L.low && cols[1].firstChild) { cols[1].firstChild.style.marginTop = (a - 18) + 'px'; } }
    if (!L.open) return;
    var left = [].slice.call(cols[1].children), t = title.offsetHeight, b = fall([legend].concat(left), t, 16);
    legend.style.top = t + b + 'px';
    cols[1].style.top = t + 2 * b + legend.offsetHeight + 'px';
    left.slice(1).forEach(function (e) { e.style.marginTop = b + 'px'; });
  }
  /* draws the map; with `test`, stops after the roads and returns how many went without a name, the property's own counting for 100 and a name on a thin line for a twentieth */
  function render(W, pad, skirt, test) {
    KEY = W + '|' + pad + '|' + skirt;
    keepRoom(pad, skirt);
    if (svg) svg.remove();
    var L = drawn = arrange(W), s = drawnAt = L.s;
    legend.className = 'isg-dm-legend ' + (L.lg === 'row' ? 'isg-dm-row' : 'isg-dm-col');
    legend.style.left = L.lx + 'px';
    legend.style.top = L.ly + 'px';
    if (info) {
      infoSize(L.info.cls, L.info.w, L.info.o);
      info.style.left = (W - L.info.w) + 'px';
      info.style.top = L.iy + 'px';
      if (L.low) cols[1].style.cssText = 'left:' + (L.info.w - W) + 'px;top:' + L.low + 'px;width:' + L.info.w + 'px';
      if (L.al === 'side') spread(L, W);
    }
    frame.style.height = L.H + 'px';
    host.setAttribute('data-arrange', L.lg + ' ' + L.al);
    function X(p) { return L.ox + (p[0] - x0) * s; }
    function Y(p) { return L.oy + (p[1] - y0) * s; }
    function path(r) { return 'M' + r.map(function (p) { return X(p).toFixed(1) + ' ' + Y(p).toFixed(1); }).join('L') + 'Z'; }
    svg = el('svg', { width: W, height: L.H, viewBox: '0 0 ' + W + ' ' + L.H, role: 'img',
      'aria-label': 'Depth map of ' + data.name + ', deepest point ' + data.max + ' feet' }, frame);
    /* nothing of the map runs between the blocks of a text column */
    L.cols = L.al === 'side' ? [[W - L.info.w - 8, -9, W + 9, L.H + 9]].concat(L.open ? [[-9, -9, L.info.w + 8, L.H + 9]] : []) : [];
    nameBoxes = [];
    unnamed = [];
    written = [];
    onward(W, L, X, Y, path, s);
    buildings(X, Y, s, L.M, L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; })));
    var miss = roads(W, L, X, Y, path, s);
    if (test) return miss;
    /* a lake drawn very narrow gets a finer shore, so its two banks never merge */
    var per = 0, sum = 0;
    water.forEach(function (r) { sum += area(r); dense(r, 1e9).forEach(function (p, i, q) { var n = q[(i + 1) % q.length]; per += Math.hypot(n[0] - p[0], n[1] - p[1]); }); });
    var pen = 2 * sum / per * s < 16 ? 1.5 : 2.2;
    el('path', { d: water.map(function (r) {
      var i = data.shore.indexOf(r);
      return banks(r, (data.open || []).filter(function (o) { return o[0] === i; }).map(function (o) { return o[1]; }), X, Y);
    }).join(''), fill: 'none', stroke: '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);
    /* an island is white like the land around the lake, with the same bold shore, so it never reads as a depth line */
    var isl = islands.filter(function (r) { return Math.sqrt(area(r)) * s > 3; });
    if (isl.length) el('path', { d: isl.map(path).join(''), fill: '#fff', stroke: '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);

    var pts = data.lines.map(function (l) { return dense(l[1].map(function (p) { return [X(p), Y(p)]; }), 4); });
    var shore = data.shore.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); });
    var texts = [title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; });
    var placed = [], spots = isgSpots(pts.concat(shore));
    function len(i) { return pts[i].reduce(function (t, p, j, a) { var n = a[(j + 1) % a.length]; return t + Math.hypot(n[0] - p[0], n[1] - p[1]); }, 0); }
    function near(list, x, y, m) {
      for (var i = 0; i < list.length; i++) { var d = Math.hypot(list[i][0] - x, list[i][1] - y); if (d < m) m = d; }
      return m;
    }
    data.lines.forEach(function (line, k) {
      /* a speck too small to read is left out, unless it is that depth's only line */
      if (len(k) < 48 && data.lines.some(function (o, i) { return o[0] === line[0] && len(i) >= 48; })) return;
      var p = el('path', Object.assign({ d: path(line[1]), fill: 'none', stroke: '#000', 'stroke-linejoin': 'round' }, style(line[0])), svg);
      var me = pts[k], n = me.length, best = null;
      if (n < 24) return;
      function others(x, y, m, least) {
        /* never a number behind the title, its button or the legend */
        if (texts.some(function (e) { return x > e[0] - 12 && x < e[2] + 12 && y > e[1] - 10 && y < e[3] + 10; })) return 0;
        m = spots(x, y, 0, 0, m, k, null, least);
        placed.forEach(function (b) { m = Math.min(m, Math.hypot(b[0] - x, b[1] - y) - 14); });
        written.forEach(function (b) { m = Math.min(m, Math.hypot(b[0] - x, b[1] - y) - 10); });
        marks.forEach(function (k) { var b = k[1]; m = Math.min(m, Math.hypot(X(k[0]) - x, Y(k[0]) + (b[3] - b[1]) / 2 - y) - (b[1] + b[3]) / 2 - 4); });
        return m;
      }
      for (var i = 0; i < n; i += 2) {
        var q = me[i], room = others(q[0], q[1], 60, best ? best.room : -1);
        if (best && room <= best.room) continue;
        for (var j = 0; j < n; j += 2) { var g = Math.abs(i - j); if (Math.min(g, n - g) > 11) room = Math.min(room, Math.hypot(me[j][0] - q[0], me[j][1] - q[1])); }
        if (!best || room > best.room) best = { x: q[0], y: q[1], room: room };
      }
      /* a small ring keeps its whole outline: its number sits beside it */
      if (n < 100) {
        var spot = null;
        for (var gx = best.x - 80; gx < best.x + 80; gx += 4) for (var gy = best.y - 80; gy < best.y + 80; gy += 4) {
          var own = near(me, gx, gy, 99);
          if (own < 11 || own > 15) continue;
          var r = others(gx, gy, 60, spot ? spot.room : -1);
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
    LAND.forEach(function (p) {
      var x = X(p), y = Y(p);
      /* a landing beside the property sits clear of the pin */
      if (home && Math.abs(x - X(home)) < 24 && y < Y(home) + 11 && y > Y(home) - 48) x = X(home) + (x < X(home) ? -24 : 24);
      badge(svg, x, y, p[2]);
    });
    if (home) pin(svg, X(home), Y(home));
    return miss;
  }
  draw();
  if (window.ResizeObserver) new ResizeObserver(draw).observe(frame);
  var later; addEventListener('resize', function () { clearTimeout(later); later = setTimeout(draw, 120); });
}
var CHAINS=[["Eau Claire Chain of Lakes","/wi/barnes/eau-claire-chain/",[2742700,2742100,2741600]],["Pike Chain of Lakes","/wi/iron-river/pike-chain/",[2903200,2903700,2902900,2903100,2903800,2903600,2902800]],["Butternut Lake & Schnur Lake","/wi/butternut/butternut-schnur-lakes/",[2283300,2284000]],["Phillips Chain of Lakes","/wi/phillips/phillips-chain/",[2239300,2240100,2239400,2240000]],["Pike Lake Chain","/wi/park-falls/pike-lake-chain/",[2267800,2268300,2268500,2268600]],["Chetek Chain of Lakes","/wi/chetek/chetek-chain/",[2094100,2094000,2094300,2094600,2089500,2089700]],["Big Chetac and Birch Lakes","/wi/birchwood/big-chetac-birch-lakes/",[2113300,2113000]],["Red Cedar Chain of Lakes","/wi/birchwood/red-cedar-chain/",[2109600,2109800,2112800]],["Lost Land and Teal Lakes","/wi/hayward/lost-land-teal-lakes/",[2418600,2417000]],["Round and Little Round Lakes","/wi/hayward/round-little-round-lakes/",[2395600,2395500]],["Island Chain of Lakes","/wi/weyerhaeuser/island-chain/",[2350200,2350500,2350400,2350600]]];
/* Area guide lake pages (/wi/{lake}-{wbic}/): the page's own lake on the clickable map gets its depth lines, each with its depth in feet written on it.
   Lines are white on the navy lake, under every name, and take no taps, so hover, tap and pinch work as before.
   A lake file with roads also gets the area guide style of the listing map (Alex 2026-12-22): the view closes in on the lake, roads in white with their names, buildings by the shore, and every lake name inside its own lake or right beside it.
   A lake without a depth file leaves the map as it is. */
/* A page that shows several lakes (a chain) passes its own name: the roads and homes come from one file for the whole page, the depth lines from each lake's file. */
function isgLakeMapDepth(get, chain) {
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
  /* the page's own path data (absolute M, relative l) as rings */
  function rings(d) {
    return d.split('M').slice(1).map(function (t) {
      var n = t.replace(/[lz]/g, ' ').replace(/-/g, ' -').trim().split(/[ ,]+/).map(Number), x = 0, y = 0, o = [];
      for (var i = 0; i + 1 < n.length; i += 2) { x += n[i]; y += n[i + 1]; o.push([x, y]); }
      return o;
    });
  }
  function within(x, y, rs) {
    var c = false;
    rs.forEach(function (r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; });
    return c;
  }
  function fine(r, step, open) {
    var o = [];
    for (var i = 0; i < r.length - (open ? 1 : 0); i++) {
      var p = r[i], q = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
      for (var j = 0; j < n; j++) o.push([p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]);
    }
    return o;
  }
  /* The surroundings: view, roads, buildings and names. Returns the function that sets the view and places the names for the size on screen. */
  /* many: the page shows several lakes (a chain), so each of them is named on its own water */
  function around(svg, map, lakes, many) {
    var pj = map.pj, own = [], home = null, lastW = 0, lastH = 0, lastT = 0;
    var crew = map.mb.map(function (m) { return { name: m[0], rings: rings(m[3]), own: true }; });
    crew.forEach(function (m) { own = own.concat(m.rings); });
    var next = [].concat.apply([], lakes.map(function (d) { return (d.next || []).map(function (n) {
      for (var i = 0, p = []; i < n[2].length; i += 2) p.push([n[2][i], n[2][i + 1]]);
      return { name: n[0], ring: ring(d, p, pj) };
    }); }));
    function mid(r) { return r.reduce(function (a, p) { return [a[0] + p[0] / r.length, a[1] + p[1] / r.length]; }, [0, 0]); }
    /* a lake the page's record leaves unnamed takes the name the lake file has for it */
    var others = map.ow.map(function (o) {
      var rs = rings(o[2]), name = o[0];
      if (/^un(named)? (spring|lake|pond)$/i.test(name)) name = '';
      return { name: name, rings: rs };
    });
    next.forEach(function (n) {
      if (/^un(named)? /i.test(n.name) || others.some(function (o) { return o.name === n.name; }) || crew.some(function (o) { return o.name === n.name; })) return;
      var m = mid(n.ring), best = null;
      others.forEach(function (o) { if (o.name || !o.rings[0]) return; var c = mid(o.rings[0]), d = Math.hypot(m[0] - c[0], m[1] - c[1]); if (d < 40 && (!best || d < best.d)) best = { d: d, o: o }; });
      if (best) best.o.name = n.name;
    });
    var roads = [], refs = map.rd.map(function (r) { return String(r[1]); }), extra = {};
    lakes.forEach(function (d) { (d.road || []).forEach(function (r) {
      for (var i = 0, p = []; i < r[2].length; i += 2) p.push([r[2][i], r[2][i + 1]]);
      /* highways are on the page's map already, with their badges */
      if (/(Hwy|Highway) /.test(r[0]) && !/\bOld\b/.test(r[0]) && refs.indexOf(r[0].split(' ').pop()) >= 0) return;
      if (!r[1] && !(r[3] >= 2)) return;
      /* one the page's map lacks gets the same sign as the rest, never its name written out */
      var hw = r[1] && r[0].match(/^(?:(County) |US )?Hwy ([A-Z0-9]{1,3})$/);
      if (hw) { (extra[r[0]] = extra[r[0]] || { ref: hw[2], cty: !!hw[1], line: [] }).line.push(ring(d, p, pj)); return; }
      roads.push({ name: r[0], lots: r[3] || 0, p: ring(d, p, pj) });
    }); });
    var under = el('g', { 'class': 'isg-wrd', 'pointer-events': 'none', fill: 'none', stroke: '#fff', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    roads.forEach(function (r) { r.pen = el('path', { d: 'M' + r.p.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), 'vector-effect': 'non-scaling-stroke' }, under); });
    svg.insertBefore(under, svg.querySelector('a, .isg-wmap__ow, .isg-wmap__mb'));
    var spots = [];
    lakes.forEach(function (d) { (d.bld || []).forEach(function (b) { for (var i = 0, q = []; i < b.length; i += 2) q.push([b[i], b[i + 1]]); spots.push(ring(d, q, pj)); }); });
    el('path', { 'class': 'isg-wbd', fill: '#8e8e96', 'pointer-events': 'none', d: spots.map(function (b) {
      /* true footprints, drawn half again as large so they can be seen */
      var c = mid(b);
      return 'M' + b.map(function (p) { return (c[0] + (p[0] - c[0]) * 1.5).toFixed(1) + ' ' + (c[1] + (p[1] - c[1]) * 1.5).toFixed(1); }).join('L') + 'z';
    }).join('') }, under).setAttribute('stroke', 'none');
    Object.keys(extra).forEach(function (n) {
      var h = extra[n], at = h.line[0][h.line[0].length >> 1], x = Math.round(at[0]), y = Math.round(at[1]), w = h.cty ? 64 : 88;
      h.line.forEach(function (l) { el('path', { d: 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), 'stroke-width': h.cty ? 11 : 16 }, under); });
      var g = el('g', { 'class': 'isg-wb', 'data-x': x, 'data-y': y, 'pointer-events': 'none' }, svg);
      el('rect', { x: x - w / 2, y: y - 28, width: w, height: 56, rx: h.cty ? 0 : 28, fill: '#fff', stroke: '#0C0F24', 'stroke-width': 4 }, g);
      el('text', { x: x, y: y + 12, 'font-size': 34, 'font-weight': 700, fill: '#0C0F24', 'text-anchor': 'middle' }, g).textContent = h.ref;
      g.__line = h.line;
    });
    var names = el('g', { 'class': 'isg-wnm', 'pointer-events': 'none' }, svg);
    /* the page's own scripts show their lake names again on phones; one replaced here stays hidden */
    el('style', {}, svg).textContent = '.isg-wl[data-isgoff]{visibility:hidden!important}';
    [].forEach.call(svg.querySelectorAll('text.isg-wl--ow,text.isg-wl--mb'), function (t) { t.setAttribute('data-isgoff', ''); });
    var badges = [].map.call(svg.querySelectorAll('g.isg-wb'), function (g, i) { return { g: g, kids: [].map.call(g.children, function (c) { var z = {}; ['width', 'height', 'rx', 'font-size'].forEach(function (n) { if (c.getAttribute(n)) z[n] = +c.getAttribute(n); }); return [c, +c.getAttribute('x'), +c.getAttribute('y'), z]; }), x: +g.getAttribute('data-x'), y: +g.getAttribute('data-y'), line: g.__line || rings((map.rd.filter(function (r) { return String(r[1]).length < 4; })[i] || ['', '', ''])[2]) }; });

    /* the lake fills the view, with room around it for its neighbors */
    function view(b, out) {
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      own.forEach(function (r) { r.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
      /* a small lake right beside this one is taken in whole, never cut to a scrap at the edge */
      var tall = y1 - y0, wide = x1 - x0, bx = [x0, y0, x1, y1];
      others.forEach(function (o) {
        if (!o.name) return;
        var q = [1e9, 1e9, -1e9, -1e9];
        o.rings.forEach(function (r) { r.forEach(function (p) { q = [Math.min(q[0], p[0]), Math.min(q[1], p[1]), Math.max(q[2], p[0]), Math.max(q[3], p[1])]; }); });
        if (q[0] < bx[2] && q[2] > bx[0] && (q[3] - q[1]) < tall * .4 && q[1] < bx[3] + tall * .13 && q[3] > bx[1] - tall * .13) { y0 = Math.min(y0, Math.max(q[1], bx[1] - tall * .3)); y1 = Math.max(y1, Math.min(q[3], bx[3] + tall * .3)); }
      });
      /* a short frame, as on phones, goes to the lake itself */
      var low = b.height < 400;
      if (low || many) { y0 = bx[1]; y1 = bx[3]; }
      var h = Math.max(tall * (many ? 1.07 : low ? 1.12 : 1.2), (y1 - y0) * 1.1, wide * (many ? 1.12 : 1.26) * b.height / b.width), w = h * b.width / b.height;
      w *= out; h *= out;
      /* never past the edge of what the page's map holds */
      var most = Math.min(1, map.W / w, map.HH / h); w *= most; h *= most;
      return [Math.max(0, Math.min(map.W - w, (x0 + x1 - w) / 2)), Math.max(0, Math.min(map.HH - h, (y0 + y1 - h) / 2)), w, h];
    }
    map.W = map.W || map.w; map.HH = map.HH || map.h;
    /* phones: a tall lake asks the first-screen fit for a taller map, so it is not drawn small in a low strip */
    (function () {
      var q = [].concat.apply([], own), span = function (k) { var v = q.map(function (p) { return p[k]; }); return Math.max.apply(0, v) - Math.min.apply(0, v); };
      svg.__isgLeast = function (w) { return Math.round(many ? Math.max(w * .72, Math.min(w * 1.2, w * span(1) / span(0) / 1.3)) : Math.max(w * .5, Math.min(Math.max(w * .74, 340), w * span(1) / span(0) / 1.75))); };
      if (window.isgLakeFit) window.isgLakeFit();
    })();
    return function () {
      var b = svg.getBoundingClientRect();
      if (b.width < 100) return;
      /* the page adds its town names late, once its own data is in */
      var towns = svg.querySelectorAll('text.isg-wl--zn').length;
      if (Math.abs(b.width - lastW) < 2 && Math.abs(b.height - lastH) < 2 && towns === lastT && home) return;
      lastW = b.width; lastH = b.height; lastT = towns;
      /* as close as every road and lake can still be named; each step back shows a little more land; on a small screen road names go a size down last */
      var tries = [[1, 12], [1.07, 12], [1.15, 12], [1.24, 12], [1, 10.5], [1.07, 10.5], [1.15, 10.5], [1.24, 10.5]];
      /* several lakes at once: the frame is theirs, and one layout is slow enough on a phone */
      many && (tries = [[1, 12], [1, 10.5]]);
      var left = tries.map(function () { return 1e9; });
      for (var i = 0; i < tries.length; i++) { left[i] = lay(b, tries[i][0], tries[i][1]); if (!left[i]) break; }
      if (i === tries.length) { var t = tries[left.indexOf(Math.min.apply(0, left))]; lay(b, t[0], t[1]); }
      /* the phone page crops its map from this view each time it fits the first screen */
      svg.__isgFull = home.slice();
    };
    function lay(b, out, type) {
      home = view(b, out);
      map.w = home[2]; map.h = home[3];
      if (svg.__isgSetF) svg.__isgSetF(home); else svg.setAttribute('viewBox', home.map(function (q) { return Math.round(q * 10) / 10; }).join(' '));
      var k = b.width / home[2], W = b.width, H = b.height;
      function px(p) { return [(p[0] - home[0]) * k, (p[1] - home[1]) * k]; }
      function all(rs) { return rs.map(function (r) { return r.map(px); }); }
      var mine = all(own), near = others.map(function (o) { return { name: o.name, rings: all(o.rings) }; }), taken = [];
      var mineWet = isgWithin(mine, W, H), nearWet = isgWithin([].concat.apply([], near.map(function (o) { return o.rings; })), W, H);
      function wet(x, y) { return mineWet(x, y) || nearWet(x, y); }
      names.textContent = '';
      function free(x, y, w, h) { return x - w / 2 > 6 && x + w / 2 < W - 6 && y - h / 2 > 6 && y + h / 2 < H - 6 && !taken.some(function (r) { return x + w / 2 > r[0] - 4 && x - w / 2 < r[2] + 4 && y + h / 2 > r[1] - 4 && y - h / 2 < r[3] + 4; }); }
      function edge(x, y, w, h) { for (var i = 0, o = []; i <= 6; i++) { var t = i / 6 - .5; o.push([x + w * t, y - h / 2], [x + w * t, y + h / 2], [x - w / 2, y + h * t], [x + w / 2, y + h * t]); } return o; }
      function rowsOf(name) { var w = name.split(' '), f = [[name]]; for (var i = 1; i < w.length; i++) f.push([w.slice(0, i).join(' '), w.slice(i).join(' ')]); return f; }
      function write(rows, x, y, size, attrs) {
        var t = el('text', Object.assign({ 'text-anchor': 'middle', 'font-family': 'Roboto, sans-serif', 'font-size': size / k, x: x / k + home[0], y: y / k + home[1] }, attrs), names);
        rows.forEach(function (r, i) { el('tspan', { x: x / k + home[0], dy: (i ? 1.1 : .35 - (rows.length - 1) * .55) + 'em' }, t).textContent = r; });
        /* what the pinch zoom scales from */
        t.__isgb = [size / k, attrs['stroke-width'] ? +attrs['stroke-width'] : 0];
        return t;
      }
      function tie(l) { el('path', { d: 'M' + l.map(function (p) { return (p[0] / k + home[0]).toFixed(1) + ' ' + (p[1] / k + home[1]).toFixed(1); }).join('L'), stroke: '#686672', 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke', fill: 'none', 'class': 'isg-wtie' }, names); }
      /* best spot fully inside a lake: the roomiest, one line before two */
      function inside(rs, forms, size, least) {
        var best = null, pts = [].concat.apply([], rs.map(function (r) { return fine(r, 4); })).filter(function (p) { return p[0] > -20 && p[0] < W + 20 && p[1] > -20 && p[1] < H + 20; });
        if (!pts.length) return null;
        var own = isgWithin(rs, W, H), bank = isgSpots([pts]), step = size > 12 ? 6 : 4;
        var x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
        pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
        x0 = 8 + step * Math.max(0, Math.floor((x0 - 8) / step)); y0 = 8 + step * Math.max(0, Math.floor((y0 - 8) / step));
        forms.forEach(function (rows, two) {
          var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * size * .56, h = rows.length * size * 1.1;
          for (var x = x0; x < Math.min(W, x1); x += step) for (var y = y0; y < Math.min(H, y1); y += step) {
            if (!own(x, y) || !free(x, y, w, h) || !edge(x, y, w, h).every(function (p) { return own(p[0], p[1]); })) continue;
            var room = bank(x, y, w, h, 16);
            if (room >= least && (!best || room - (two ? 3 : 0) > best.room)) best = { rows: rows, x: x, y: y, w: w, h: h, room: room - (two ? 3 : 0) };
          }
        });
        return best;
      }
      /* a long narrow lake takes its name along its length: the roomiest straight spot at any slant */
      function along(rs, forms, size) {
        var own = isgWithin(rs, W, H), pts = [].concat.apply([], rs.map(function (r) { return fine(r, 4); })), bank = isgSpots([pts]), best = null, x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
        pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
        forms.forEach(function (rows, two) {
          var w = isgWide(rows, size) + 4, h = rows.length * size * 1.1;
          for (var x = Math.max(8, x0); x < Math.min(W - 8, x1); x += 4) for (var y = Math.max(8, y0); y < Math.min(H - 8, y1); y += 4) {
            if (!own(x, y) || bank(x, y, 0, 0, h / 2 + 1) < h / 2 + 1) continue;
            for (var a = -80; a <= 90; a += 10) {
              var c = Math.cos(a * Math.PI / 180), z = Math.sin(a * Math.PI / 180), room = 9;
              for (var t = -w / 2, ok = true; ok && t <= w / 2 + 3; t += 5) {
                var u = Math.min(t, w / 2), qx = x + c * u, qy = y + z * u;
                ok = own(qx, qy) && qx > 6 && qx < W - 6 && qy > 6 && qy < H - 6;
                if (ok) { room = Math.min(room, bank(qx, qy, 0, 0, h / 2 + 9) - h / 2); ok = room > 0; }
              }
              if (!ok) continue;
              var score = room - Math.abs(a) * .04 - (two ? 2 : 0);
              if (!best || score > best.score) best = { rows: rows, x: x, y: y, w: w * Math.abs(c) + h * Math.abs(z), h: w * Math.abs(z) + h * Math.abs(c), turn: a, score: score, size: size };
            }
          }
        });
        return best;
      }
      /* highway badges: on their own road, in view, never over water */
      var lost = [];
      badges.forEach(function (g) {
        var at = [].concat.apply([], g.line.map(function (r) { return fine(r.map(px), 4, true); })).filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; });
        var full = (g.kids[0][3].width || 64) * .42;
        var best = isgSignSpot({ at: at, w: full, h: 24, box: [6, 6, W - 6, H - 6], taken: taken.map(function (r) { return [r[0] - 4, r[1] - 4, r[2] + 4, r[3] + 4]; }), own: mineWet, near: nearWet,
          score: function (x, y) { return Math.min(x, W - x, y, H - y, 60) - Math.abs(y - H / 2) * .05; } });
        g.g.style.visibility = best ? '' : 'hidden';
        if (!best) { if (at.length > 15) lost.push('Hwy ' + g.g.textContent); return; }
        var X = best.x / k + home[0], Y = best.y / k + home[1];
        g.kids.forEach(function (c) {
          c[0].setAttribute('x', (c[1] - g.x) * best.s + X); c[0].setAttribute('y', (c[2] - g.y) * best.s + Y);
          for (var a in c[3]) c[0].setAttribute(a, c[3][a] * best.s);
        });
        g.g.setAttribute('data-x', X); g.g.setAttribute('data-y', Y);
        taken.push([best.x - best.w / 2 - 2, best.y - best.h / 2 - 2, best.x + best.w / 2 + 2, best.y + best.h / 2 + 2]);
        if (best.tie) tie(best.tie);
      });
      if (window.ISG && ISG.water && ISG.water.labels) ISG.water.labels();
      /* town and county names belong to the page and stay put: every other name keeps off them */
      var at0 = svg.getBoundingClientRect();
      [].forEach.call(svg.querySelectorAll('text.isg-wl--zn,text.isg-wl--cn,text.isg-wl--co,g.isg-wcn'), function (t) {
        var r = t.getBoundingClientRect();
        if (r.width && getComputedStyle(t).visibility !== 'hidden') taken.push([r.left - at0.left, r.top - at0.top, r.right - at0.left, r.bottom - at0.top]);
      });
      var missed = [], lines = [].concat.apply([], roads.map(function (r) { return r.p; }).concat([].concat.apply([], badges.map(function (g) { return g.line; }))).map(function (l) { return fine(l.map(px), 5, true); })), paved = isgSpots([lines]);
      /* rivers and creeks are drawn as thin lines: a name lies across one, its own aside, only when it has no other place */
      var flows = (map.st || []).map(function (s) { return { name: s[0], pts: [].concat.apply([], rings(s[1]).map(function (l) { return fine(l.map(px), 4, true); })) }; });
      function dry(name) { return isgSpots([[].concat.apply([], flows.filter(function (s) { return s.name !== name; }).map(function (s) { return s.pts; }))]); }
      /* other lakes: inside when it fits, else right beside their own shore and far from any other */
      var named = many ? crew.map(function (m) { return { name: m.name, rings: all(m.rings), own: true }; }) : [], every = named.concat(near);
      /* among several lakes, the ones between them are named before the ones at the edges */
      if (many) { var bank = [].concat.apply([], mine).filter(function (p, i) { return i % 6 === 0; }); near.forEach(function (o) { o.far = Math.floor(Math.min.apply(0, [].concat.apply([], o.rings).filter(function (p, i) { return i % 4 === 0; }).map(function (p) { return bank.reduce(function (m, q) { return Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1])); }, 1e9); })) / 60); }); }
      every.forEach(function (o) { o.pts = [].concat.apply([], o.rings.map(function (r) { return fine(r, 5); })); o.seen = o.pts.filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; }); });
      var shores = isgSpots(every.map(function (o) { return o.pts; }).concat(many ? [] : [[].concat.apply([], mine.map(function (r) { return fine(r, 5); }))]));
      every.filter(function (o) { return o.name && o.seen.length > 8; }).sort(function (a, b) { return (b.own ? 1 : 0) - (a.own ? 1 : 0) || (a.far || 0) - (b.far || 0) || b.seen.length - a.seen.length; }).forEach(function (o) {
          var forms = rowsOf(o.name), at = inside(o.rings, forms, 12, 3), me = every.indexOf(o), calm = dry(o.name), seen = isgSpots([o.seen]), c = mid(o.seen);
          if (!at && o.own) at = inside(o.rings, forms, 12, 1) || along(o.rings, forms, 12) || along(o.rings, forms, 10.5);
          var wetName = !!at;
          [0, 1].forEach(function (tight) { if (!at) forms.forEach(function (rows, two) {
            var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.7, h = rows.length * 13.2;
            o.seen.forEach(function (q) { [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (d) {
              var x = q[0] + d[0] * (w / 2 + 5), y = q[1] + d[1] * (h / 2 + 5);
              if (!free(x, y, w, h) || edge(x, y, w, h).some(function (p) { return wet(p[0], p[1]); }) || paved(x, y, w + 6, h + 6, 1) < 1) return;
              var gap = seen(x, y, w, h, 13);
              if (gap < 3 || gap > 12) return;
              var far = shores(x, y, w, h, 30, me);
              if (far < gap * 2 + (tight ? 1 : 4)) return;
              var score = 30 - gap - Math.abs(d[0] ? y - c[1] : x - c[0]) * .4 + (d[1] ? 4 : 0) - (two ? 4 : 0) - (calm(x, y, w + 2, h + 2, 1) < 1 ? 60 : 0);
              if (!at || score > at.score) at = { rows: rows, x: x, y: y, w: w, h: h, score: score };
            }); });
          }); });
          if (!at) { at = inside(o.rings, forms, 12, 1); wetName = !!at; }
          /* a small lake hemmed in by roads: its name stands in the nearest open land, tied to the lake by a thin line, like a road's */
          if (!at) {
            var vis = [], self = isgWithin(o.rings, W, H);
            for (var gx = 6; gx < W; gx += 6) for (var gy = 6; gy < H; gy += 6) if (self(gx, gy)) vis.push([gx, gy]);
            var heart = vis.length ? mid(vis) : null;
            if (heart) [24, 34, 46, 60, 78, 96].forEach(function (far) { if (!at) forms.forEach(function (rows, two) {
              var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.7, h = rows.length * 13.2;
              for (var a = 0; a < 24; a++) {
                var dx = Math.cos(a * Math.PI / 12), dy = Math.sin(a * Math.PI / 12), ex = heart[0] + dx * far, ey = heart[1] + dy * far, flat = Math.abs(dx) > .5;
                var x = ex + (flat ? (dx > 0 ? 1 : -1) * (w / 2 + 3) : 0), y = ey + (flat ? 0 : (dy > 0 ? 1 : -1) * (h / 2 + 3));
                if (!free(x, y, w, h) || edge(x, y, w, h).some(function (p) { return wet(p[0], p[1]); }) || paved(x, y, w + 6, h + 6, 1) < 1) continue;
                for (var t = 0, ok = true; ok && t < far; t += 3) {
                  var lx = heart[0] + dx * t, ly = heart[1] + dy * t;
                  ok = (self(lx, ly) || !wet(lx, ly)) && !taken.some(function (b) { return lx > b[0] - 3 && lx < b[2] + 3 && ly > b[1] - 3 && ly < b[3] + 3; });
                }
                var score = paved(x, y, w, h, 16) - (two ? 2 : 0) - (calm(x, y, w + 2, h + 2, 1) < 1 ? 30 : 0);
                if (ok && (!at || score > at.score)) at = { rows: rows, x: x, y: y, w: w, h: h, score: score, tie: [heart, [ex, ey]] };
              }
            }); });
            if (at) {
              /* the line stops just inside the shore, clear of the lake's depth lines and numbers */
              var from = at.tie[0], to = at.tie[1], long = Math.hypot(to[0] - from[0], to[1] - from[1]);
              for (var t = long; t > 0 && !self(from[0] + (to[0] - from[0]) * t / long, from[1] + (to[1] - from[1]) * t / long); t -= 1);
              t = Math.max(0, t - 5) / long;
              at.tie = [[from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t], to];
              tie(at.tie);
              for (var t = 0; t <= 1; t += .1) { var lx = at.tie[0][0] + (at.tie[1][0] - at.tie[0][0]) * t, ly = at.tie[0][1] + (at.tie[1][1] - at.tie[0][1]) * t; taken.push([lx - 2, ly - 2, lx + 2, ly + 2]); }
            }
          }
          if (!at) missed.push(o.name);
          if (!at) return;
          var label = write(at.rows, at.x, at.y, at.size || 12, { fill: o.own && wetName ? '#fff' : '#0C0F24', 'class': o.own && wetName ? 'isg-wln' : 'isg-wnb', 'font-weight': o.own ? 700 : 400 });
          if (at.turn) label.setAttribute('transform', 'rotate(' + at.turn + ' ' + label.getAttribute('x') + ' ' + label.getAttribute('y') + ')');
          taken.push([at.x - at.w / 2, at.y - at.h / 2, at.x + at.w / 2, at.y + at.h / 2]);
        });
      /* roads: every one drawn is named, by the same rules as the listing map; a road is never dropped for want of room */
      var list = roads.map(function (r) { return { name: r.name, big: 0, lots: r.lots, p: r.p.map(px), pen: r.pen }; });
      /* highways carry a badge; here they only keep names and lines off them */
      badges.forEach(function (g) { g.line.forEach(function (l) { list.push({ name: '', big: 1, lots: 0, p: l.map(px) }); }); });
      var got = isgRoadNames(list, { size: type, box: [4, 4, W - 4, H - 4], walls: taken.map(function (r) { return [r[0] - 3, r[1] - 4, r[2] + 3, r[3] + 4]; }), shore: [].concat.apply([], mine.map(function (r) { return fine(r, 4); })), reach: 0, every: true, filled: true, spots: spots.map(function (b) { return px(mid(b)); }), max: 99, stretch: [],
        wet: mineWet, over: nearWet,
        banks: [].concat.apply([], near.concat(flows).map(function (o) { return o.pts; })) });
      list.forEach(function (r) { if (r.pen) r.pen.style.display = r.name && got.scraps.indexOf(r.name) >= 0 ? 'none' : ''; });
      got.forEach(function (n) {
        var a = n.line[0], z = n.line[1], x = (a[0] + z[0]) / 2, y = (a[1] + z[1]) / 2;
        if (n.tie) tie(n.tie);
        if (n.path) {
          var pid = 'isgrn' + got.indexOf(n) + 'x' + Math.round(W), row = el('text', { 'text-anchor': 'middle', 'font-family': 'Roboto, sans-serif', 'font-size': n.size / k, dy: '.35em', fill: '#686672', 'class': 'isg-wrn' }, names);
          el('path', { id: pid, fill: 'none', d: 'M' + n.path.map(function (p) { return (p[0] / k + home[0]).toFixed(2) + ' ' + (p[1] / k + home[1]).toFixed(2); }).join('L') }, names);
          el('textPath', { href: '#' + pid, startOffset: '50%' }, row).textContent = n.name;
          row.__isgb = [n.size / k, 0];
          return;
        }
        var t = write(n.rows || [n.name], x, y, n.size || type, { fill: wet(x, y) ? '#33343f' : '#686672', 'class': 'isg-wrn' });
        t.setAttribute('transform', 'rotate(' + (Math.atan2(z[1] - a[1], z[0] - a[0]) * 180 / Math.PI).toFixed(1) + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')');
      });
      svg.setAttribute('data-bare', got.bare.concat(missed, lost).join(', '));
      return got.bare.length * 2 + missed.length + lost.length;
    }
  }
  function draw(svg, map, lakes, chain) {
    var set = chain ? around(svg, map, [chain], true) : lakes.some(function (d) { return d.road; }) ? around(svg, map, lakes) : function () {};
    set();
    var pj = map.pj, box = svg.parentNode, all = [], lines = [], walls = [], id = 'isg-wdm';
    lakes.forEach(function (d) { d.lines.forEach(function (l) { if (all.indexOf(l[0]) < 0) all.push(l[0]); }); });
    all.sort(function (a, b) { return a - b; });
    var g = el('g', { 'class': 'isg-wdl', 'pointer-events': 'none' }), mask = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -4000, y: -4000, width: 12000, height: 12000 }, g);
    var pens = el('g', { mask: 'url(#' + id + ')' }, g), nums = el('g', {}, g);
    lakes.forEach(function (d, lake) {
      d.shore.forEach(function (r) { walls.push({ lake: lake, ring: ring(d, r, pj) }); });
      d.lines.forEach(function (l) {
        var r = ring(d, l[1], pj);
        lines.push({ lake: lake, depth: l[0], ring: r, pen: el('path', Object.assign({ d: 'M' + r.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z' }, pen(all.indexOf(l[0]))), pens) });
      });
    });
    var own = svg.querySelectorAll('.isg-wmap__mb'), last = own[own.length - 1];
    while (last.parentNode !== svg) last = last.parentNode;
    svg.insertBefore(g, last.nextSibling);

    /* each depth is written once, in a gap in its own line, where it has the most room; the map has no legend (Alex 2026-12-21) */
    function size2(r) { for (var i = 0, a = 0, p = 0; i < r.length; i++) { var u = r[i], v = r[(i + 1) % r.length]; a += u[0] * v[1] - v[0] * u[1]; p += Math.hypot(v[0] - u[0], v[1] - u[1]); } return [Math.abs(a) / 2, p]; }
    /* several lakes at once are drawn small: a depth whose line would stand under 5 px from the last one drawn waits until the visitor zooms in */
    function thin(k) {
      if (!chain) return;
      lakes.forEach(function (d, lake) {
        function sum(list) { return list.map(function (x) { return size2(x.ring); }).reduce(function (a, b) { return [a[0] + b[0], a[1] + b[1]]; }, [0, 0]); }
        var last = size2(walls.filter(function (w) { return w.lake === lake; })[0].ring);
        all.forEach(function (v) {
          var mine = lines.filter(function (l) { return l.lake === lake && l.depth === v; }), m = sum(mine);
          if (!mine.length) return;
          var off = (last[0] - m[0]) / ((last[1] + m[1]) / 2) * k < 5 || m[0] * k * k < 120;
          /* a ring too small to read as a line looks like a stray letter; it goes unless it is all that depth has */
          var most = Math.max.apply(0, mine.map(function (l) { return size2(l.ring)[1] * k; }).concat(0));
          mine.forEach(function (l) { l.off = off || (most > 48 && size2(l.ring)[1] * k < 48); l.pen.style.display = l.off ? 'none' : ''; });
          if (!off) last = m;
        });
      });
    }
    function place() {
      set();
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
      thin(k);
      nums.textContent = ''; mask.textContent = '';
      el('rect', { x: -4000, y: -4000, width: 12000, height: 12000, fill: '#fff' }, mask);
      [].forEach.call(svg.querySelectorAll('text, g.isg-wb'), function (t) {
        var r = t.getBoundingClientRect(), c = getComputedStyle(t);
        if (r.width && c.visibility !== 'hidden' && c.display !== 'none') taken.push([r.left, r.top, r.right, r.bottom]);
        /* depth lines stop short of a lake's own name */
        if (r.width && t.classList.contains('isg-wln')) {
          var q = t.getBBox(), hole = el('rect', { x: q.x - 2 / k, y: q.y, width: q.width + 4 / k, height: q.height, fill: '#000' }, mask);
          if (t.getAttribute('transform')) hole.setAttribute('transform', t.getAttribute('transform'));
        }
      });
      var pts = lines.map(function (l) { return px(l.ring); }), shore = walls.map(function (w) { return px(w.ring); }), hw = size * .62, hh = size * .5;
      /* free distance around a number's box */
      var round = lakes.map(function (d, lake) {
        return isgSpots(pts.map(function (p, n) { return !lines[n].off && lines[n].lake === lake ? p : []; }).concat([[].concat.apply([], shore.filter(function (w, n) { return walls[n].lake === lake; }))]));
      });
      var jobs = [];
      lakes.forEach(function (d, lake) { all.slice().reverse().forEach(function (v) { jobs.push([v, lake]); }); });
      jobs.forEach(function (job) {
        var v = job[0], best = null;
        lines.forEach(function (l, n) {
          if (l.off || l.depth !== v || l.lake !== job[1]) return;
          var me = pts[n], N = me.length;
          if (N * STEP < 34) return;
          for (var i = 0; i < N; i += 2) {
            var x = me[i][0], y = me[i][1], room = 14;
            if (x < b.left + 12 || x > b.right - 12 || y < b.top + 12 || y > b.bottom - 12) continue;
            for (var t = 0; t < taken.length && room > 0; t++) {
              var r = taken[t], d = Math.hypot(Math.max(0, r[0] - x - hw, x - hw - r[2]), Math.max(0, r[1] - y - hh, y - hh - r[3]));
              room = Math.min(room, d);
            }
            /* the lake's shore, its other lines, and this same line passing by again */
            if (room > 0) room = round[l.lake](x, y, 2 * hw, 2 * hh, room, n, function (j) { var a = Math.abs(i - j); return Math.min(a, N - a) * STEP > 26; });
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
    [600, 1500, 3500, 6000, 10000].forEach(function (t) { setTimeout(place, t); });
    new MutationObserver(soon).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
    if (window.ResizeObserver) new ResizeObserver(soon).observe(box);
  }
  function wait(n) {
    var W = window.ISG && window.ISG.water, rec = W && W.rec, svg = document.querySelector('.isg-wmap__svg');
    if (!rec || !rec.map || !rec.map.pj || !svg || !svg.querySelector('.isg-wmap__mb')) { if (n) setTimeout(function () { wait(n - 1); }, 100); return; }
    if (svg.querySelector('.isg-wdl')) return;
    var whole = null;
    (chain ? get('chain-' + chain + '.json') : Promise.resolve(null)).then(function (c) { whole = c; return get('index.json'); }).then(function (ix) {
      return Promise.all(rec.map.mb.map(function (m) { return String(m[1]); }).filter(function (k, i, a) { return ix && ix[k] && a.indexOf(k) === i; })
        .map(function (k) { return get(k + '.json'); }));
    }).then(function (d) {
      d = d.filter(Boolean);
      if (!d.length || (chain && !whole) || svg.querySelector('.isg-wdl')) return;
      draw(svg, rec.map, d, whole);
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
/* Listing and sold detail pages: find the lake from the listing's own location, draw its depth map above Key Details.
   A lake without a file, or a home not on it, leaves the page as it is. */
(function () {
  var BASE = window.ISG_DEPTH_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'depth/')) || '';
  /* the ISG site (Lofty) shows the same maps on its listing pages; the lake pages they link to are on northernwi.realestate */
  var ISG = /(^|[.])inter-state[.]realestate$/.test(location.hostname), HOME = 'https://northernwi.realestate';
  function get(u) { return fetch(BASE + u).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { return ISG && d && d.shore ? abroad(d) : d; }).catch(function () { return null; }); }
  function abroad(d) {
    function to(p) { return p && p.charAt(0) === '/' ? HOME + p : p; }
    if (d.page) d.page = to(d.page);
    (d.next || []).forEach(function (n) { n[1] = to(n[1]); });
    (d.info || []).forEach(function (g) { if (g[3]) g[3] = to(g[3]); g[1].forEach(function (f) { if (f[2]) f[2] = to(f[2]); }); });
    return d;
  }
  /* a lake page's own lake is the only one filled in navy, so its name is left off the map; its neighbors keep theirs (Alex 2026-12-22). Lake Superior is not a numbered page and keeps its own */
  if (/^[/]wi[/].*[0-9]{7}[/]?$/.test(location.pathname)) {
    var bare = document.createElement('style');
    bare.textContent = '.isg-wmap text.isg-wl--mb{visibility:hidden!important}'; document.head.appendChild(bare);
    isgChainLink(+location.pathname.match(/([0-9]{7})[/]?$/)[1]); return isgLakeMapDepth(get);
  }
  /* a page that shows several lakes together keeps every name */
  var here = location.pathname.replace(/[/]*$/, '/'), chain = CHAINS.filter(function (c) { return c[1] === here; })[0];
  if (chain) { var src = document.createElement('style'); src.textContent = '.isg-wsrc{display:none!important}'; document.head.appendChild(src); return isgLakeMapDepth(get, here.split('/').slice(-2)[0]); }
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
    if (ISG) {   /* the listing's structured data; a sold page has only its map frame */
      [].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (e) {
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
  /* the lake the listing names, from the lake link under the breadcrumb; the page draws that link itself, so it is given a moment */
  function named(ix) {
    if (ISG) {
      var row = [].filter.call(document.querySelectorAll('.info-content'), function (r) { var t = r.querySelector('.info-title'); return t && /^body of water$/i.test(t.textContent.trim()); })[0];
      var said = row && row.querySelector('.info-data'), at = said && window.ISGWaterName && where.at;
      if (!at) return Promise.resolve(null);
      return window.ISGWaterName.resolve(BASE.replace(/depth[/]$/, 'water-names/tiles/'), said.textContent.trim(), '', at[0], at[1]).then(function (w) { return w.wbic && ix[w.wbic] ? String(w.wbic) : null; });
    }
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
  var index = get('index.json');
  var tries = 0;
  function start() {
    var P = where();
    if (ISG && (!P || !spot())) { if (++tries < 40) setTimeout(start, 250); return; }   /* Lofty draws the page after it loads */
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
      var st = document.createElement('style'); st.id = 'isg-depth-css'; st.textContent = ISG ? lofty(CSS) : CSS;
      /* the map names and links the lake (and its chain), so the lake line under the breadcrumb goes: the MLS can also name the lake next door */
      st.textContent += '.isg-crumbs .isg-water{display:none!important}';
      document.head.appendChild(st);
      var host = document.createElement('section'); host.style.gridColumn = '1 / -1';
      key.parentNode.insertBefore(host, key);
      isgDepthMap(host, best.d, best.h, decodeURIComponent(location.pathname.replace(/[/]$/, '').split('/').pop()), room);
      /* Lofty redraws parts of the page as it goes: the map is put back where it was */
      if (ISG) setInterval(function () { var k = spot(); if (k && host.nextElementSibling !== k) k.parentNode.insertBefore(host, k); }, 1000);
    }).then(show, show);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
})();
