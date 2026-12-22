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
  var SIDES = [];
  [1, 1.6, 2.4, 3.2].forEach(function (far) { [[-1, 0], [1, 0], [0, -1], [0, 1], [-.5, -1], [.5, -1], [-.5, 1], [.5, 1], [-.9, -.7], [.9, -.7], [-.9, .7], [.9, .7]].forEach(function (d) { SIDES.push([d[0] * (d[1] ? 1 : 1 + (far - 1) / 4), d[1] * far, far]); }); });
  var by = {}, out = [], hh = o.size * .55;
  function toShore(x, y) { for (var i = 0, m = 1e9; i < o.shore.length; i++) m = Math.min(m, Math.hypot(o.shore[i][0] - x, o.shore[i][1] - y)); return m; }
  /* how far a name's cells stay from the shore, or -1 when one is off the frame, on water, on text or beyond the reach */
  function clear(cells, room, loose, far) {
    for (var t = 0; t < cells.length; t++) {
      var x = cells[t][0], y = cells[t][1];
      if (x < o.box[0] + hh || x > o.box[2] - hh || y < o.box[1] + hh || y > o.box[3] - hh || o.wet(x, y) || (o.over && (loose > 1 ? false : loose ? o.banks.some(function (q) { return Math.hypot(q[0] - x, q[1] - y) < hh + 1; }) : o.over(x, y))) ||
        o.walls.some(function (r) { return x > r[0] - hh && x < r[2] + hh && y > r[1] - hh && y < r[3] + hh; }) ||
        out.some(function (q) { return q.cells.some(function (z) { return Math.hypot(z[0] - x, z[1] - y) < 2.2 * hh + 6; }); })) return -1;
      var d = toShore(x, y);
      if (d < hh + 3 || (o.reach && !far && d > o.reach + 60)) return -1;
      room = Math.min(room, d);
    }
    return room;
  }
  list.forEach(function (r) {
    var e = by[r.name] || (by[r.name] = { name: r.name, lots: r.lots || 0, runs: [], len: 0, home: 1e9 }), pts = [];
    for (var i = 0; i + 1 < r.p.length; i++) {
      var a = r.p[i], b = r.p[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / 4));
      for (var k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    pts = pts.map(function (q) {
      /* only the part of the road that is drawn counts */
      var ok = q[0] > o.box[0] && q[0] < o.box[2] && q[1] > o.box[1] && q[1] < o.box[3] && !o.wet(q[0], q[1]) &&
        !o.walls.some(function (r) { return q[0] > r[0] && q[0] < r[2] && q[1] > r[1] && q[1] < r[3]; }) && (!o.reach || toShore(q[0], q[1]) <= o.reach || (r.name === o.own && o.stretch.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < 12; })));
      if (ok && o.from) e.home = Math.min(e.home, Math.hypot(q[0] - o.from[0], q[1] - o.from[1]));
      if (ok) e.len += 4;
      return ok ? q : null;
    });
    e.runs.push(pts);
  });
  var order = Object.keys(by).map(function (k) { return by[k]; }).filter(function (e) { return e.len > 32 || (e.name === o.own && e.len > 0); });
  var own = order.filter(function (e) { return e.name === o.own; })[0] || o.from && order.slice().sort(function (a, b) { return a.home - b.home; })[0];
  order.sort(function (a, b) { return (b === own) - (a === own) || b.lots - a.lots || b.len - a.len; });
  var all = [];
  order.forEach(function (e) { e.runs.forEach(function (p) { p.forEach(function (q) { if (q) all.push(q); }); }); });
  /* is a spot clearly nearer to this road than to any other */
  function owns(e, x, y, w) {
    function gap(q) { return Math.hypot(Math.max(0, Math.abs(q[0] - x) - w / 2), q[1] - y); }
    var me = 1e9, other = 1e9;
    order.forEach(function (f) { f.runs.forEach(function (p) { p.forEach(function (q) { if (q) { if (f === e) me = Math.min(me, gap(q)); else other = Math.min(other, gap(q)); } }); }); });
    return me < 32 && other > me + 6;
  }
  /* two rounds: names along their roads, then, where the map asks for every road's name (o.every), whatever still has none */
  (o.every ? [0, 1] : [0]).forEach(function (last) { order.forEach(function (e) {
    if (out.length >= o.max || out.some(function (t) { return t.name === e.name; })) return;
    var w = e.name.length * o.size * .54 + 4, best = null, off = hh + 6.5, steps = Math.ceil(w / 6);
    /* always one straight line of letters. On land first; with no room there, a name may stand in the next lake's water, clear of its shore; only the property's own road may cross that thin shore */
    (last ? [2] : [0, 1, 2]).forEach(function (loose) { if (!best && (!loose || o.over) && (loose < 2 || e === own || last)) [1, .75].forEach(function (part) {
      var n = Math.ceil(w * part / 4);
      if (!best) e.runs.forEach(function (p) {
        for (var i = 0; i + n < p.length; i += 2) {
          var c = p.slice(i, i + n + 1);
          if (c.some(function (q) { return !q; })) continue;
          if (c[n][0] < c[0][0]) c.reverse();
          var ux = c[n][0] - c[0][0], uy = c[n][1] - c[0][1], chord = Math.hypot(ux, uy);
          if (chord < n * 4 * .93) continue;
          ux /= chord; uy /= chord;
          var mx = (c[0][0] + c[n][0]) / 2, my = (c[0][1] + c[n][1]) / 2;
          /* how far the road bows to each side of that straight line */
          var bow = c.map(function (q) { return (q[1] - my) * ux - (q[0] - mx) * uy; }), lo = Math.min.apply(0, bow), hi = Math.max.apply(0, bow);
          if (hi - lo > 14) continue;
          (loose ? [1, 1.6, 2.2, 2.8, 3.4] : [1]).forEach(function (far) { [lo - off * far, hi + off * far].forEach(function (d, below) {
            var x = mx - uy * d, y = my + ux * d, cells = [];
            for (var t = 0; t <= steps; t++) { var k = (t / steps - .5) * w; cells.push([x + ux * k, y + uy * k]); }
            var room = clear(cells, 34, loose, e === own);
            if (room < 0 || all.some(function (q) { var g = (q[0] - x) * ux + (q[1] - y) * uy, f = (q[1] - y) * ux - (q[0] - x) * uy; return Math.abs(g) < w / 2 + 3 && Math.abs(f) < hh + 2; })) return;
            /* level and above the line reads best; buildings under the letters read worst */
            var score = room - (hi - lo) * 2 - Math.abs(uy) * 14 + (below ? 0 : 6) - (far - 1) * 30 - 8 * (o.spots || []).filter(function (q) { return cells.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < hh + 2; }); }).length;
            if (!best || score > best.score) best = { score: score, name: e.name, line: [[x - ux * w / 2, y - uy * w / 2], [x + ux * w / 2, y + uy * w / 2]], cells: cells };
          }); });
        }
      });
    }); });
    /* level beside the road, in one line or two: off every road first, then (its own road only) over another road's pale line. Across a neighboring shore only when nothing else is left */
    if (e === own || last) {
      var words = e.name.split(' '), forms = [[e.name]];
      /* never a lone Dr, Rd or N on its own line */
      if (o.every) for (var z = 1; z < words.length; z++) { var two = [words.slice(0, z).join(' '), words.slice(z).join(' ')]; if (two[0].length > 3 && two[1].length > 3) forms.push(two); }
      [0, 1].forEach(function (cross) { if (!best && (!cross || e === own)) forms.forEach(function (rows) {
        var ww = Math.max.apply(0, rows.map(function (t) { return t.length; })) * o.size * .54 + 4, tall = hh + (rows.length - 1) * 6.5;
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
    if (best) out.push(best);
  }); });
  /* roads too short to read here: no name found and only a scrap showing */
  out.bare = order.filter(function (e) { return !out.some(function (t) { return t.name === e.name; }); }).map(function (e) { return e.name; });
  out.scraps = Object.keys(by).filter(function (k) { return by[k].len < 120 && !out.some(function (t) { return t.name === k; }); });
  return out;
}
