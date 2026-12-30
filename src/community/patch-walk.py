"""The recorded walking path, the public beach and short road names on a community map (Alex 2026-12-29).
Works on the live file, like patch-survey.py. usage: patch-walk.py IN.js OUTDIR. Acts only where the lot file has `paths` or `beach` (Sawgrass)."""
import sys, hashlib
s = open(sys.argv[1], encoding='utf-8').read()
def swap(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)
swap(".isg-cm__water{fill:#0C0F24;stroke:none}", ".isg-cm__water{fill:#0C0F24;stroke:none} .isg-cm__con path.isg-cm__sand{stroke:none} .isg-cm__walk path{fill:none;stroke:#0C0F24;stroke-width:2;stroke-dasharray:.1 4.6;stroke-linecap:round;stroke-linejoin:round} .isg-cm__walk{pointer-events:none} .isg-cm__reach{stroke:#686672;stroke-width:1;fill:none}")
swap("'class': 'isg-cm__water' }, gCon); });", """'class': 'isg-cm__water' }, gCon); });
  /* a public beach is dots, never a color alone; a recorded walking path is a dotted line */
  if (data.beach) {
    var sand = el('pattern', { id: uid + 's', width: 7, height: 7, patternUnits: 'userSpaceOnUse' }, defs); [[1.5, 1.5], [5, 5]].forEach(function (q) { el('circle', { cx: q[0], cy: q[1], r: .9, fill: '#686672' }, sand); });
    data.beach[1].forEach(function (r) { el('path', { d: path(r, 1), 'class': 'isg-cm__sand', style: 'fill:url(#' + uid + 's)' }, gCon); }); gCon.insertBefore(gCon.lastChild, gCon.firstChild);
    (data.water || []).forEach(function (w) { el('path', { d: path(w, 1), 'class': 'isg-cm__water' }, gCon); });
  }
  if (data.paths) { var gWalk = el('g', { 'class': 'isg-cm__walk' }); geo.insertBefore(gWalk, gHit); data.paths.forEach(function (r) { el('path', { d: path(r[1]) }, gWalk); }); }""")
swap("if (data.waterName) lake();", "if (data.waterName) lake(); if (data.beach) beach();")
swap("    function brink(p, r) {", """    /* the beach's name on its dots, on white; then the path's, then names of roads too short to carry their own, each tied to its road by a thin line */
    function beach() {
      var t = data.beach[0], w = wide(t, '500 12px Roboto') + 12, best = null, rings = data.beach[1].map(function (r) { return pts(r).map(at); }), wet = (data.water || []).map(function (r) { return pts(r).map(at); });
      [9, 4, 0].forEach(function (gap) { if (best) return;
      for (var x = w / 2 + 4; x < W - w / 2 - 4; x += 8) for (var y = 12; y < H - 10; y += 6) {
        var p = [x, y], s = [-1, -.5, 0, .5, 1].map(function (q) { return [x + q * w / 2, y]; }); if (s.some(function (q) { return wet.some(function (r) { return gap ? away(q, r) < gap : inside(q, r); }); }) || !free(p, w, 16) || onroad([x - w / 2, y - 7, x + w / 2, y + 7])) continue;
        var on = s.filter(function (q) { return rings.some(function (r) { return inside(q, r); }); }).length; if (!on) continue;
        if (!best || on > best.on) best = { on: on, p: p };
      } });
      if (!best) return tieName(t, [].concat.apply([], data.beach[1]), 1); used.push(free(best.p, w, 16)); el('rect', { x: (best.p[0] - w / 2 + 2).toFixed(1), y: (best.p[1] - 8).toFixed(1), width: w - 4, height: 16, fill: '#fff' }, tags); text(best.p, t, 'isg-cm__r', 0).setAttribute('style', 'fill:#0C0F24;font-weight:500');
    }
    /* a long side is cut into short ones, so a name can hang from any part of it */
    function fine(a) { var o = [a[0]]; for (var i = 1; i < a.length; i++) for (var n = Math.ceil(Math.hypot(a[i][0] - a[i - 1][0], a[i][1] - a[i - 1][1]) / 12) || 1, q = 1; q <= n; q++) o.push([a[i - 1][0] + (a[i][0] - a[i - 1][0]) * q / n, a[i - 1][1] + (a[i][1] - a[i - 1][1]) * q / n]); return o; }
    function tieName(t, line, dark) {
      var p = fine(pts(line).map(at)), w = wide(t, '400 12px Roboto') + 6, best = null, walks = (data.paths || []).map(function (r) { return pts(r[1]).map(at); });
      var wet = (data.water || []).concat(data.beach ? data.beach[1] : []).map(function (r) { return pts(r).map(at); });
      function soak(b) { return [0, .25, .5, .75, 1].some(function (f) { return [b[1], b[3]].some(function (y) { return wet.some(function (r) { return inside([b[0] + f * (b[2] - b[0]), y], r); }); }); }); }
      function near(b) { return walks.some(function (l) { for (var i = 1; i < l.length; i++) for (var n = Math.ceil(Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]) / 5) || 1, q = 0; q <= n; q++) { var x = l[i - 1][0] + (l[i][0] - l[i - 1][0]) * q / n, y = l[i - 1][1] + (l[i][1] - l[i - 1][1]) * q / n; if (x > b[0] - 3 && x < b[2] + 3 && y > b[1] - 3 && y < b[3] + 3) return true; } return false; }); }
      p.forEach(function (a, i) { if (!i) return; var z = [(a[0] + p[i - 1][0]) / 2, (a[1] + p[i - 1][1]) / 2]; if (z[0] < 4 || z[1] < 4 || z[0] > W - 4 || z[1] > H - 20) return;
        for (var d = 10; d <= 60; d += 5) for (var j = 0; j < 16; j++) {
          var cs = Math.cos(j * Math.PI / 8), sn = Math.sin(j * Math.PI / 8), c = [z[0] + cs * (d + w / 2 * Math.abs(cs)), z[1] + sn * d], b = free(c, w, 15); if (!b || onroad(b) || near(b) || soak(b)) continue;
          if (lots.some(function (o) { return o.live && away(c, o.ring.map(at)) < 6; })) continue;
          var e = [Math.max(b[0] + 3, Math.min(b[2] - 3, z[0])), Math.max(b[1] + 2, Math.min(b[3] - 2, z[1]))], m = d + ([.35, .55, .75, .95].some(function (f) { var x = z[0] + (e[0] - z[0]) * f, y = z[1] + (e[1] - z[1]) * f; return Math.hypot(x - z[0], y - z[1]) > 7 && onroad([x, y, x, y]); }) ? 40 : 0); if (!best || m < best.d) best = { d: m, z: z, c: c, b: b };
        } });
      if (!best) return; used.push(best.b); var e = [Math.max(best.b[0] + 3, Math.min(best.b[2] - 3, best.z[0])), Math.max(best.b[1] + 2, Math.min(best.b[3] - 2, best.z[1]))];
      tags.insertBefore(el('path', { d: 'M' + best.z.map(function (q) { return q.toFixed(1); }).join(' ') + 'L' + e.map(function (q) { return q.toFixed(1); }).join(' '), 'class': 'isg-cm__reach' }, tags), tags.firstChild); var e2 = text(best.c, t, 'isg-cm__r', 0); if (dark) e2.setAttribute('style', 'fill:#0C0F24;font-weight:500');
    }
    function brink(p, r) {""")
swap("var len = seg[seg.length - 1]; if (len < w) return;", "var len = seg[seg.length - 1]; if (len < w) { if (data.paths && !open && lots.some(function (o) { return p.some(function (q) { return away(q, o.ring.map(at)) < 9 * k + 6; }); })) shorts.push([t, r[2]]); return; }")
swap("    if (golf) flags();\n", "    if (golf) flags(); var shorts = [];\n")
swap("(data.roads || []).forEach(function (r) { road(r); });", "(data.roads || []).forEach(function (r) { road(r); }); if (data.paths && !open) { tieName('Walking path easement', data.paths[0][1]); shorts.forEach(function (r) { tieName(r[0], r[1]); }); } if (data.beach) document.getElementById(uid + 's').setAttribute('patternTransform', 'scale(' + (1 / k).toFixed(4) + ')');")
swap("      if (best) { used.push(free(best.p, w, 20)); text(best.p, t, 'isg-cm__w'); }\n", """      if (best) { used.push(free(best.p, w, 20)); text(best.p, t, 'isg-cm__w'); }
      else if (/ /.test(t) && !open) two();
      /* narrow water, as on a phone: the name on two lines */
      function two() {
        var a = t.split(' '), z = Math.max(wide(a[0], '500 13px Roboto'), wide(a.slice(1).join(' '), '500 13px Roboto')) * 1.08 + 8;
        for (var x = z / 2 + 3; x < W - z / 2 - 3; x += 5) for (var y = 20; y < H - 20; y += 8) {
          if (!free([x, y], z, 36) || ![-1, -.5, 0, .5, 1].every(function (f) { return [-17, 0, 17].every(function (g) { var q = [x + f * z / 2, y + g]; return rings.some(function (r) { return inside(q, r); }) && !shore.some(function (r) { return inside(q, r); }); }); })) continue;
          var m = Math.min(x, y, H - y); if (!best || m > best.m) best = { m: m, p: [x, y] };
        }
        if (best) { used.push(free(best.p, z, 36)); text([best.p[0], best.p[1] - 8], a[0], 'isg-cm__w'); text([best.p[0], best.p[1] + 8], a.slice(1).join(' '), 'isg-cm__w'); }
      }
""")
n = hashlib.sha256(s.encode()).hexdigest()[:8]
open(sys.argv[2] + '/isg-community-' + n + '.js', 'w', encoding='utf-8').write(s); print(n)
