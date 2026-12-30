"""Every road named and tied to its own road on a community map (Alex 2026-12-29: "it makes it hard to tell which one is meadow trail").
Runs on patch-walk.py's result (isg-community-b2d601b5.js). usage: patch-names.py IN.js OUTDIR. Acts only where the lot file has `paths` (Sawgrass)."""
import sys, hashlib
s = open(sys.argv[1], encoding='utf-8').read()
def swap(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)
# a name that runs along its road never lies on another road; one that finds no room gets a line and a dot instead
swap("var rest = data.show ? data.roads", "var rest = data.show || data.paths ? data.roads")
swap("if (away(g, [l[i - 1], l[i]]) < 9) return true;", "if (away(g, [l[i - 1], l[i]]) < (data.paths ? 13 : 9)) return true;")
swap("return pts(q[2]).map(at); }) : [];\n      function cross", "return pts(q[2]).map(at); }).concat((data.paths || []).map(function (q) { return pts(q[1]).map(at); })) : [];\n      function cross")
swap("d <= 60; d += 5", "d <= (dot ? 70 : 60); d += 5")
swap("          var cost = bow + over * 6 + cross(s) * 8", "          if (data.paths && !open && cross(s)) return;\n          var cost = bow + over * 6 + cross(s) * 8")
swap("used = used.concat(best.s); }\n    }\n  }", "used = used.concat(best.s); }\n      else if (data.paths && !open && ours()) shorts.push([t, r[2]]);\n    }\n  }")
swap("if (len < w) { if (data.paths && !open && lots.some(function (o) { return p.some(function (q) { return away(q, o.ring.map(at)) < 9 * k + 6; }); })) shorts.push([t, r[2]]); return; }",
     "if (len < w) { if (data.paths && !open && ours()) shorts.push([t, r[2]]); return; }\n      function ours() { return lots.some(function (o) { return p.some(function (q) { return away(q, o.ring.map(at)) < 9 * k + 6; }); }); }")
swap("shorts.forEach(function (r) { tieName(r[0], r[1]); });", "shorts.sort(function (a, b) { return a[1].length - b[1].length; }).forEach(function (r) { tieName(r[0], r[1], 0, 1); });")
# the line starts at a dot on the road, away from where it meets another, and never runs through a name
swap("function tieName(t, line, dark) {", "function tieName(t, line, dark, dot) {\n      var others = dot ? data.roads.filter(function (q) { return q[2] !== line; }).map(function (q) { return pts(q[2]).map(at); }) : [];\n      function apart(q) { return others.reduce(function (m, l) { for (var i = 1; i < l.length; i++) m = Math.min(m, away(q, [l[i - 1], l[i]])); return m; }, 1e9); }\n      function beads(a, b) { for (var o = [], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) || 1, i = 0; i <= n; i++) { var x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; o.push([x - 2, y - 2, x + 2, y + 2]); } return o; }")
swap("if (z[0] < 4 || z[1] < 4 || z[0] > W - 4 || z[1] > H - 20) return;", "if (z[0] < 4 || z[1] < 4 || z[0] > W - 4 || z[1] > H - 20) return; var shy = dot ? Math.max(0, 14 - apart(z)) * 3 : 0; if (dot && hits([z[0] - 3, z[1] - 3, z[0] + 3, z[1] + 3])) return;")
swap("&& onroad([x, y, x, y]); }) ? 40 : 0);", "&& onroad([x, y, x, y]); }) ? 40 : 0) + shy; if (dot && beads(z, e).some(hits)) continue;")
swap("      if (!best) return; used.push(best.b); var e = [", "      if (!best) return; if (dot) { el('circle', { cx: best.z[0].toFixed(1), cy: best.z[1].toFixed(1), r: 2.6, fill: '#fff', stroke: '#686672' }, tags); used.push([best.z[0] - 4, best.z[1] - 4, best.z[0] + 4, best.z[1] + 4]); } used.push(best.b); var e = [")
swap("'class': 'isg-cm__reach' }, tags), tags.firstChild);", "'class': 'isg-cm__reach' }, tags), tags.firstChild); if (dot) used = used.concat(beads(best.z, e));")
# a name lies close beside its own road or gets a line; the names with lines are laid out in several orders and the best one is drawn
swap("        [-1, 1, -2, 2, -3, 3].forEach(function (step) {", "        (data.paths && !open ? [-1, 1] : [-1, 1, -2, 2, -3, 3]).forEach(function (step) {")
swap("function tieName(t, line, dark, dot) {", "function tieName(t, line, dark, dot, dry) {")
swap("      if (!best) return; if (dot) {", "      if (dry) { if (!best) return 400; used.push(best.b, [best.z[0] - 4, best.z[1] - 4, best.z[0] + 4, best.z[1] + 4]); used = used.concat(beads(best.z, [Math.max(best.b[0] + 3, Math.min(best.b[2] - 3, best.z[0])), Math.max(best.b[1] + 2, Math.min(best.b[3] - 2, best.z[1]))])); return best.d; }\n      if (!best) return; if (dot) {")
swap("shorts.sort(function (a, b) { return a[1].length - b[1].length; }).forEach(function (r) { tieName(r[0], r[1], 0, 1); });", "order(shorts).forEach(function (r) { tieName(r[0], r[1], 0, 1); });")
swap("    /* a long side is cut", "    function order(a) {\n      var key = [W, H, view.x, view.y, view.s, a.length, used.length].join(); if (order.key === key) return order.got; var keep = used, best = null; a.sort(function (x, y) { return x[1].length - y[1].length; });\n      a.concat([0]).forEach(function (x, i) { var o = i < a.length ? [a[i]].concat(a.slice(0, i), a.slice(i + 1)) : a.slice().reverse(), sum = 0; used = keep.slice(); o.forEach(function (r) { sum += tieName(r[0], r[1], 0, 1, 1); }); if (!best || sum < best.sum) best = { sum: sum, o: o }; });\n      used = keep; order.key = key; return order.got = best.o;\n    }\n    /* a long side is cut")
# the same answer with far less work: roads are measured once a draw, and a spot that can't beat the best one is not looked at
swap("function onroad(b) {   // does a road run through this box\n      return (data.roads", "function onroad(b) {   // does a road run through this box\n      if (data.paths) { var g = onroad.g || (onroad.g = dots(data.roads.map(function (r) { return r[2]; }), 6)); for (var h = 0; h < g.length; h++) { var u = g[h]; if (u[0] > b[0] - 3 && u[0] < b[2] + 3 && u[1] > b[1] - 3 && u[1] < b[3] + 3) return true; } return false; }\n      return (data.roads")
swap("    function links() {", "    function dots(ls, gap) { var o = []; ls.forEach(function (l) { var p = pts(l).map(at); for (var i = 1; i < p.length; i++) for (var n = Math.ceil(Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) / gap) || 1, k = 0; k <= n; k++) { var x = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k / n, y = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k / n; if (x > -20 && y > -20 && x < W + 20 && y < H + 20) o.push([x, y]); } }); return o; }\n    function links() {")
a = s.index("      function near(b) { return walks.some"); b = s.index("\n", a)
s = s[:a] + "      var steps = near.g || (near.g = dots((data.paths || []).map(function (r) { return r[1]; }), 5)); function near(b) { return steps.some(function (u) { return u[0] > b[0] - 3 && u[0] < b[2] + 3 && u[1] > b[1] - 3 && u[1] < b[3] + 3; }); }" + s[b:]
swap("walks = (data.paths || []).map(function (r) { return pts(r[1]).map(at); });\n", "faces = tieName.f || (tieName.f = lots.filter(function (o) { return o.live; }).map(function (o) { return o.ring.map(at); }));\n")
swap("if (lots.some(function (o) { return o.live && away(c, o.ring.map(at)) < 6; })) continue;", "if (faces.some(function (f) { return away(c, f) < 6; })) continue;")
swap("var shy = dot ? Math.max(0, 14 - apart(z)) * 3 : 0;", "var gone = dot ? apart(z) : 99, shy = Math.max(0, 14 - gone) * 3; if (gone < 8) return;")
swap("d += 5) for (var j = 0; j < 16; j++) {", "d += 5) if (!best || d + shy < best.d) for (var j = 0; j < 16; j++) {")
# the beach's name never covers the path that leads to it
swap("rings = data.beach[1].map(function (r) { return pts(r).map(at); }), wet", "walk = dots((data.paths || []).map(function (r) { return r[1]; }), 5), rings = data.beach[1].map(function (r) { return pts(r).map(at); }), wet")
swap("|| !free(p, w, 16) || onroad(", "|| !free(p, w, 16) || walk.some(function (u) { return Math.abs(u[0] - x) < w / 2 + 2 && Math.abs(u[1] - y) < 11; }) || onroad(")
# on the large map the survey line stands beside the For Sale and Filter buttons: names keep off where it really is
swap("[[0, H - note.offsetHeight - 2, note.offsetWidth + 3, H]]", "[[0, H - note.offsetHeight - 2 - (data.paths ? Math.max(0, H - note.offsetTop - note.offsetHeight) : 0), note.offsetWidth + 3 + (data.paths ? note.offsetLeft : 0), H]]")
n = hashlib.sha256(s.encode()).hexdigest()[:8]
open(sys.argv[2] + '/isg-community-' + n + '.js', 'w', encoding='utf-8').write(s); print(n)
