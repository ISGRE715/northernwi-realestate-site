/* Where road names go, shared by the listing map and the clickable lake map. list: [{name, big, lots, p:[[x, y] px]}] -> [{name, x, y, a}]
   o: size (font px), box, walls [[left, top, right, bottom]], shore points, reach (px from shore, or 0), max, from (the property), wet(x, y).
   A name lies along the straightest open stretch of its own road, once. With no such stretch it stands level beside the road.
   The property's own road goes first, then the roads with the most waterfront lots. */
function isgRoadNames(list, o) {
  var by = {}, out = [], hh = o.size * .55;
  function toShore(x, y) { for (var i = 0, m = 1e9; i < o.shore.length; i++) m = Math.min(m, Math.hypot(o.shore[i][0] - x, o.shore[i][1] - y)); return m; }
  /* how far a name's cells stay from the shore, or -1 when one is off the frame, on water, on text or beyond the reach */
  function clear(cells, room) {
    for (var t = 0; t < cells.length; t++) {
      var x = cells[t][0], y = cells[t][1];
      if (x < o.box[0] + hh || x > o.box[2] - hh || y < o.box[1] + hh || y > o.box[3] - hh || o.wet(x, y) ||
        o.walls.some(function (r) { return x > r[0] - hh && x < r[2] + hh && y > r[1] - hh && y < r[3] + hh; }) ||
        out.some(function (q) { return q.cells.some(function (z) { return Math.hypot(z[0] - x, z[1] - y) < 2.2 * hh + 6; }); })) return -1;
      var d = toShore(x, y);
      if (d < hh + 3 || (o.reach && d > o.reach + 60)) return -1;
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
        !o.walls.some(function (r) { return q[0] > r[0] && q[0] < r[2] && q[1] > r[1] && q[1] < r[3]; }) && (!o.reach || toShore(q[0], q[1]) <= o.reach);
      if (ok && o.from) e.home = Math.min(e.home, Math.hypot(q[0] - o.from[0], q[1] - o.from[1]));
      if (ok) e.len += 4;
      return ok ? q : null;
    });
    e.runs.push(pts);
  });
  var order = Object.keys(by).map(function (k) { return by[k]; }).filter(function (e) { return e.len > 32; });
  var own = o.from && order.slice().sort(function (a, b) { return a.home - b.home; })[0];
  order.sort(function (a, b) { return (b === own) - (a === own) || b.lots - a.lots || b.len - a.len; });
  var all = [];
  order.forEach(function (e) { e.runs.forEach(function (p) { p.forEach(function (q) { if (q) all.push(q); }); }); });
  order.forEach(function (e) {
    if (out.length >= o.max) return;
    var w = e.name.length * o.size * .54 + 4, n = Math.ceil(w / 4), best = null;
    e.runs.forEach(function (p) {
      for (var i = 0; i + n < p.length; i += 2) {
        var a = p[i], b = p[i + n], mid = p[i + (n >> 1)];
        if (!a || !b || !mid) continue;
        var chord = Math.hypot(b[0] - a[0], b[1] - a[1]), bend = 0;
        for (var k = i; k <= i + n; k += 2) {
          if (!p[k]) { bend = 99; break; }
          bend = Math.max(bend, Math.abs((b[0] - a[0]) * (a[1] - p[k][1]) - (a[0] - p[k][0]) * (b[1] - a[1])) / (chord || 1));
        }
        if (bend > 5) continue;
        var c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], room, cells = [];
        for (var t = -4; t <= 4; t++) cells.push([c[0] + (b[0] - a[0]) / chord * w * t / 8, c[1] + (b[1] - a[1]) / chord * w * t / 8]);
        room = clear(cells, 30);
        if (room < 0) continue;
        var score = room - bend * 3;
        if (!best || score > best.score) {
          var g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
          if (g > 90) g -= 180; else if (g < -90) g += 180;
          best = { score: score, name: e.name, x: +c[0].toFixed(1), y: +c[1].toFixed(1), a: +g.toFixed(1), cells: cells };
        }
      }
    });
    if (!best) e.runs.forEach(function (p) {
      for (var i = 0; i < p.length; i += 3) if (p[i]) [-1, 1].forEach(function (side) {
        var c = [p[i][0] + side * (w / 2 + 5), p[i][1]], cells = [];
        for (var t = -4; t <= 4; t++) cells.push([c[0] + w * t / 8, c[1]]);
        var room = clear(cells, 20);
        if (room < 0 || all.some(function (q) { return Math.abs(q[0] - c[0]) < w / 2 + 1 && Math.abs(q[1] - c[1]) < hh + 1; })) return;
        if (!best || room > best.score) best = { score: room, name: e.name, x: +c[0].toFixed(1), y: +c[1].toFixed(1), a: 0, cells: cells };
      });
    });
    if (best) out.push(best);
  });
  /* roads too short to read here: no name found and only a scrap showing */
  out.scraps = Object.keys(by).filter(function (k) { return by[k].len < 120 && !out.some(function (t) { return t.name === k; }); });
  return out;
}
