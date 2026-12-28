/* Area guide lake pages (/wi/{lake}-{wbic}/): the page's own lake on the clickable map gets its depth lines, each with its depth in feet written on it.
   Lines are white on the navy lake, under every name, and take no taps, so hover, tap and pinch work as before.
   A lake file with roads also gets the area guide style of the listing map (Alex 2026-12-22): the view closes in on the lake, roads in white with their names, buildings by the shore, and every lake name inside its own lake or right beside it.
   A lake without a depth file leaves the map as it is. */
/* A page that shows several lakes (a chain) passes its own name: the roads and homes come from one file for the whole page, the depth lines from each lake's file. */
/* wtm: latitude and longitude to the files' metres, for the homes for sale */
function isgLakeMapDepth(get, chain, wtm) {
  var NS = 'http://www.w3.org/2000/svg';
  /* by a line's place from shore, never by depth; none is solid */
  var STYLE = [['9 3', 1.1], ['4.5 2.5', 1.1], ['0.1 3.6', 1.9], ['8 2.5 1.5 2.5', 1.2], ['2 2.2', 1.2]];
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  /* county names: each stands on its own side of the county line, wherever this view has room for it. The page kept one fixed spot for every pair, and a crop, a phone
     or another name in that spot dropped both (Alex 2026-12-23, Red Cedar Lake: "no label for Washburn county"). Middles of the counties, in the map's own metres: */
  var COUNTY = { Barron: [375261, 551273], Rusk: [431670, 555785], Sawyer: [431537, 601347], Washburn: [381147, 604495], Burnett: [336025, 601224], Douglas: [372487, 663616], Bayfield: [429673, 684725], Ashland: [468420, 649821], Iron: [501503, 642964], Price: [491964, 578557], Vilas: [557908, 619720] };
  /* o: map, px (map to screen), W, H, taken (boxes to keep off, added to), own and near (on this lake, on another), put(rows, x, y, turn). Returns the counties left without a name */
  function countyNames(o) {
    var W = o.W, H = o.H, pj = o.map.pj, wide = 8.5, off = 12, step = 3, named = o.named || {}, all = [];
    (o.map.cl || []).forEach(function (c) {
      var at = COUNTY[c[0].replace(' County', '')];
      if (!c[1] || !at) return;
      var runs = rings(c[1]).map(function (l) { return fine(l.map(o.px), step, true); });
      if (!o.zips) all.push({ name: c[0], runs: runs, mid: o.px([(at[0] - pj[0]) * pj[2], (pj[1] - at[1]) * pj[2]]), seen: [].concat.apply([], runs).filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; }) });
    });
    /* the ZIP code areas are named the same way along their own lines */
    if (o.zips) o.zips.forEach(function (z) {
      var runs = z.lines.map(function (l) { return fine(l.map(o.px), step, true); });
      all.push({ name: z.name, runs: runs, holds: z.holds, town: z.town, seen: [].concat.apply([], runs).filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; }) });
    });
    else if (o.places) outer();
    /* the far side of an outer county line, where the record knows no county */
    function outer() {
      var by = {}, m = 2500 * pj[2] * Math.hypot(o.px([1, 0])[0] - o.px([0, 0])[0], 0), ks = o.px([1, 0])[0] - o.px([0, 0])[0], zero = o.px([0, 0]), had = isgSpots(all.map(function (c) { return c.seen; }));
      all.forEach(function (c, n) { c.runs.forEach(function (l) {
        var run = null, was = null;
        l.forEach(function (p, i) {
          if (p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H) { run = null; return; }
          var q = l[Math.min(l.length - 1, i + 4)], a = l[Math.max(0, i - 4)], d = Math.hypot(q[0] - a[0], q[1] - a[1]) || 1, x = -(q[1] - a[1]) / d, y = (q[0] - a[0]) / d;
          if ((c.mid[0] - p[0]) * x + (c.mid[1] - p[1]) * y > 0) { x = -x; y = -y; }
          var far = had(p[0], p[1], 0, 0, 7, n) < 6 ? null : o.places.outer([(p[0] + x * m - zero[0]) / ks, (p[1] + y * m - zero[1]) / ks]);
          if (!far) { run = null; return; }
          if (!run || was !== far[0]) { was = far[0]; by[was] = by[was] || { name: was, runs: [], at: far }; by[was].runs.push(run = []); }
          run.push(p);
        });
      }); });
      Object.keys(by).forEach(function (n) { var c = by[n], f = c.at; all.push({ name: n, runs: c.runs, mid: o.px([((f[1] + f[3]) / 2 - pj[0]) * pj[2], (pj[1] - (f[2] + f[4]) / 2) * pj[2]]), seen: [].concat.apply([], c.runs) }); });
    }
    if (!all.length) return [];
    /* the county on either side, looked up. A county's middle only guesses it: where Ashland and Iron counties jog, both middles lie on the same side.
       1: c is ahead, -1: behind, 0: not known */
    var ks0 = o.px([1, 0])[0] - o.px([0, 0])[0], at0 = o.px([0, 0]), known = {};
    function county(x, y) { var k = Math.round(x) + ' ' + Math.round(y); return k in known ? known[k] : known[k] = o.places.county([(x - at0[0]) / ks0, (y - at0[1]) / ks0]); }
    function truth(c, x, y, nx, ny) {
      if (c.holds || !o.places) return 0;
      var f = county(x + nx * 10, y + ny * 10), b = county(x - nx * 10, y - ny * 10);
      return f === b ? 0 : f === c.name ? 1 : b === c.name ? -1 : f && !b ? -1 : b && !f ? 1 : 0;
    }
    /* on which side of its line an area lies */
    function toward(c, x, y, nx, ny) { var t = truth(c, x, y, nx, ny); return t ? t > 0 : c.holds ? c.holds(x + nx * 10, y + ny * 10) : (c.mid[0] - x) * nx + (c.mid[1] - y) * ny > 0; }
    var line = isgSpots(all.map(function (c) { return c.seen; }));
    /* fair: off rivers, creeks and other lakes. Only a county with no such spot anywhere may stand on one (Minong: "Washburn County" lay on the Totagatic River) */
    var fair = true, flow = isgSpots([[].concat.apply([], (o.map.st || []).map(function (s) { return [].concat.apply([], rings(s[1]).map(function (l) { return fine(l.map(o.px), step, true); })); })).filter(function (p) { return p[0] > -9 && p[0] < W + 9 && p[1] > -9 && p[1] < H + 9; })]);
    function wet(x, y, w, h) { return fair && (flow(x, y, w - ink * 6, h - ink * 5, 4) < 3 - ink * 2 || over(x, y, w - ink * 6, h - ink * 5, o.near)); }
    /* clean 2: off every road too. 1: off the highways. 0: neither, when a name has no other place (the coordinator's list of 2026-12-27: "Park Falls 54552" lay on Highway 182) */
    var clean = 2, ink = 0; /* ink 1: measured on the letters alone, for a county among many small lakes */
    function road(x, y, w, h) { return clean > 0 && !!o.paved && ((clean > 1 ? o.paved : o.main)(x, y, w, h, 4) < 3); }
    /* tight: a county that is only a strip at the edge of the view may stand closer to the frame and the line */
    function open(x, y, w, h, tight) {
      var rim = tight ? 2 : 6;
      return x - w / 2 > rim && x + w / 2 < W - rim && y - h / 2 > rim && y + h / 2 < H - rim && !o.taken.some(function (r) { return x + w / 2 > r[0] - 4 && x - w / 2 < r[2] + 4 && y + h / 2 > r[1] - 4 && y - h / 2 < r[3] + 4; });
    }
    function over(x, y, w, h, on) { var a = Math.ceil(w / 5), b = Math.ceil(h / 5); for (var i = 0; i <= a; i++) for (var j = 0; j <= b; j++) if (on(x + w * (i / a - .5), y + h * (j / b - .5))) return true; return false; }
    /* how good a spot is: open ground, off the lake, away from the frame and from what is there already */
    function rate(x, y, w, h) {
      var room = Math.min(40, x - w / 2, W - x - w / 2, y - h / 2, H - y - h / 2);
      o.taken.forEach(function (r) { room = Math.min(room, Math.hypot(Math.max(0, r[0] - x - w / 2, x - w / 2 - r[2]), Math.max(0, r[1] - y - h / 2, y - h / 2 - r[3]))); });
      return room - (over(x, y, w, h, o.near) ? 30 : 0);
    }
    /* where the line jogs, two counties' middles can lie on the same side of it, and the side is then a guess: no name goes there */
    function unsure(c, x, y, nx, ny) {
      if (c.holds) return toward(c, x, y, nx, ny) === toward(c, x, y, -nx, -ny);
      if (truth(c, x, y, nx, ny)) return false;
      var side = (c.mid[0] - x) * nx + (c.mid[1] - y) * ny > 0;
      return all.some(function (b) { return b !== c && (b.mid[0] - x) * nx + (b.mid[1] - y) * ny > 0 === side && b.seen.some(function (p) { return Math.hypot(p[0] - x, p[1] - y) < 6; }); });
    }
    /* along the line: names is one county, or two back to back */
    function along(c, names, tight, only) {
      var len = Math.max.apply(0, names.map(function (n) { return n.name.length; })) * wide, half = Math.ceil(len / 2 / step), best = null;
      (only || c.runs).forEach(function (run) {
        for (var i = half; i < run.length - half; i += 2) {
          var a = run[i - half], z = run[i + half], long = Math.hypot(z[0] - a[0], z[1] - a[1]);
          if (long < len * .94) continue;
          var ux = (z[0] - a[0]) / long, uy = (z[1] - a[1]) / long, cx = (a[0] + z[0]) / 2, cy = (a[1] + z[1]) / 2, bent = false;
          for (var j = i - half; j <= i + half && !bent; j += 2) bent = Math.abs((run[j][0] - cx) * uy - (run[j][1] - cy) * ux) > 4;
          if (bent) continue;
          if (names[1]) { var m = line(cx, cy, 0, 0, 9, all.indexOf(c)); if (m > 4 || !names[1].seen.some(function (p) { return Math.hypot(p[0] - cx, p[1] - cy) < 6; })) continue; }
          if (unsure(c, cx, cy, -uy, ux)) continue;
          var turn = Math.atan2(uy, ux) * 180 / Math.PI; if (turn > 88) turn -= 180; if (turn < -92) turn += 180;
          var score = 0, spots = names.map(function (n) {
            var side = toward(n, cx, cy, -uy, ux) ? 1 : -1, x = cx - uy * side * (tight ? 10 : off), y = cy + ux * side * (tight ? 10 : off), l = n.name.length * wide;
            var w = l * Math.abs(ux) + 12 * Math.abs(uy), h = l * Math.abs(uy) + 12 * Math.abs(ux);
            if (!open(x, y, w, h, tight) || over(x, y, w, h, o.own) || wet(x, y, w, h)) return null;
            /* no border runs through a border's name, its own or another */
            for (var q = -l / 2; q <= l / 2; q += 6) if (line(x + ux * q, y + uy * q, 0, 0, 7) < 5 || o.bars && o.bars(x + ux * q, y + uy * q, 0, 0, 8) < 7 || road(x + ux * q, y + uy * q, 8, 8)) return null;
            score += rate(x, y, w, h);
            return { rows: [n.name], x: x, y: y, w: w, h: h, turn: turn };
          });
          if (spots.indexOf(null) >= 0) continue;
          if (!best || score > best.score) best = { spots: spots, score: score };
        }
      });
      return best;
    }
    /* no straight stretch long enough: level, in its own county, close to the line and never across one */
    function level(c, tight, only, short) {
      /* a ZIP area whose town has its own point on the map is not named a second time out in the open, only along its line */
      if (c.town && !short) return null;
      var best = null, seen = only || c.seen, words = c.holds ? [c.name.slice(0, -6), c.name.slice(-5)] : c.name.split(' ');
      [[c.name], words].concat(short ? [[words[0]]] : []).forEach(function (rows, two) {
        var w = Math.max.apply(0, rows.map(function (r) { return r.length; })) * wide, h = rows.length * 13;
        seen.forEach(function (p, i) {
          var q = seen[Math.min(seen.length - 1, i + 3)], r = seen[Math.max(0, i - 3)], long = Math.hypot(q[0] - r[0], q[1] - r[1]);
          if (i % 2 || !long || long > step * 9) return;
          var nx = -(q[1] - r[1]) / long, ny = (q[0] - r[0]) / long;
          if (!toward(c, p[0], p[1], nx, ny)) { nx = -nx; ny = -ny; }
          if (unsure(c, p[0], p[1], nx, ny)) return;
          (c.holds ? tight ? [3, 28] : [5, 9, 14, 20] : tight ? [3, 50, 70, 95, 125] : [5, 12, 22, 34]).forEach(function (gap) {
            var far = Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2 + gap, x = p[0] + nx * far, y = p[1] + ny * far;
            if (!open(x, y, w, h, tight) || line(x, y, w, h, 4) < (tight ? 2.5 : 4) || o.bars && o.bars(x, y, w, h, 4) < 3 || over(x, y, w, h, o.own) || wet(x, y, w, h) || road(x, y, w, h)) return;
            for (var s = 8; s < gap; s += 3) if (line(p[0] + nx * s, p[1] + ny * s, 0, 0, 4) < 4) return;
            if (c.holds && !c.holds(x, y)) return;
            var score = rate(x, y, w, h) - gap - two * 4 - (!fair && flow(x, y, w, h, 4) < 3 ? 25 : 0) - (c.holds && flow(p[0], p[1], 0, 0, 5) < 4 ? 40 : 0);
            if (!best || score > best.score) best = { spots: [{ rows: rows, x: x, y: y, w: w, h: h, turn: 0 }], score: score };
          });
        });
      });
      return best;
    }
    /* no spot beside the line itself: the nearest clear ground in its own county, a little way in */
    function inland(c) {
      if (c.holds || !o.places || !c.seen.length) return null;
      var best = null, seen = isgSpots([c.seen]), b = [1e9, 1e9, -1e9, -1e9];
      c.seen.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; });
      [[c.name], c.name.split(' ')].forEach(function (rows, two) {
        var w = Math.max.apply(0, rows.map(function (r) { return r.length; })) * wide, h = rows.length * 13;
        for (var x = Math.max(w / 2 + 3, b[0] - w / 2 - 80); x <= Math.min(W - w / 2 - 3, b[2] + w / 2 + 80); x += 6) for (var y = Math.max(h / 2 + 3, b[1] - h / 2 - 80); y <= Math.min(H - h / 2 - 3, b[3] + h / 2 + 80); y += 5) {
          if (!open(x, y, w, h, true) || road(x, y, w, h) || line(x, y, w, h, 4) < 3 || o.bars && o.bars(x, y, w, h, 4) < 3) continue;
          var gap = seen(x, y, w, h, 80); if (gap > 79 || best && -gap - two * 4 <= best.score) continue;
          var side = county(x, y), f = side ? side === c.name : (o.places.outer([(x - at0[0]) / ks0, (y - at0[1]) / ks0]) || [])[0] === c.name;
          if (!f || over(x, y, w, h, o.own) || wet(x, y, w, h)) continue;
          best = { spots: [{ rows: rows, x: x, y: y, w: w, h: h, turn: 0 }], score: -gap - two * 4 };
        }
      });
      return best;
    }
    function set(at, names) {
      if (!at) return;
      at.spots.forEach(function (s, i) { o.put(s.rows.map(function (r) { return r.toUpperCase(); }), s.x, s.y, s.turn); o.taken.push([s.x - s.w / 2, s.y - s.h / 2, s.x + s.w / 2, s.y + s.h / 2]); named[names[i].name] = 1; if (o.posts) o.posts.push([names[i].name, s.x, s.y]); });
    }
    all.sort(function (a, b) { return b.seen.length - a.seen.length; });
    line = isgSpots(all.map(function (c) { return c.seen; }));
    all.forEach(function (a, i) { all.slice(i + 1).forEach(function (b) {
      if (o.only && (o.only.indexOf(a.name) < 0 || o.only.indexOf(b.name) < 0)) return;
      /* a small map names each county once */
      if (W < 600 ? named[a.name] || named[b.name] : named[a.name] && named[b.name] && (o.posts && !o.only || a.seen.length + b.seen.length < 300)) return;
      set(along(a, [a, b]), [a, b]);
    }); });
    /* full screen sets its names again after every drag, so it takes the short way there */
    (o.paved && o.big ? [[true, 1, 0], [true, 0, 0], [false, 0, 0]] : o.paved ? [[true, 2, 0], [true, 1, 0], [true, 2, 1], [true, 1, 1], [true, 0, 0], [false, 1, 0], [false, 0, 0]] : [[true, 0, 0], [false, 0, 0]]).forEach(function (f) {
      fair = f[0]; clean = f[1]; ink = f[2];
      /* on the small map a county with no clear spot left asks for its place ahead of the other names in the next try; an area named along its line never stands on a highway */
      if (o.paved && (!fair || !clean || ink) && (o.zips || o.again)) return;
      all.forEach(function (c) { if (!named[c.name] && (!o.only || o.only.indexOf(c.name) >= 0)) set(along(c, [c]) || level(c) || along(c, [c], true) || level(c, true) || !o.big && inland(c), [c]); });
    });
    if (o.posts && !o.only) stretches();
    /* a border can run into the view more than once, or a long way: every stretch says what lies on both its sides (Alex 2026-12-27: "the dotted line on the map is not
       labeled. this goes for all maps"). Only what a stretch still lacks is added, off rivers and lakes */
    function stretches() {
      var most = W < 600 ? 700 : 420, apart = 260, near1 = all.map(function (c) { return isgSpots([c.seen]); });
      fair = true; clean = 2; ink = 0;
      function lacks(c, seg, far) { return !o.posts.some(function (t) { return t[0] === c.name && seg.some(function (p) { return Math.hypot(p[0] - t[1], p[1] - t[2]) < (far || 45); }); }); }
      /* never the same name twice side by side */
      function fresh(at, names, apart1) { return at && at.spots.every(function (s, i) { return !o.posts.some(function (t) { return t[0] === names[i].name && Math.hypot(s.x - t[1], s.y - t[2]) < (apart1 || apart); }); }) ? at : null; }
      all.forEach(function (a, i) { all.forEach(function (b, j) {
        if (j <= i) return;
        var segs = [], seg = null;
        a.runs.forEach(function (run) { seg = null; run.forEach(function (p) {
          /* under the lake itself a line is not seen: each piece of it on land is a line of its own (the ZIP line through Turtle-Flambeau was named only past its far end) */
          if (p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H || o.zips && o.own(p[0], p[1]) || near1[j](p[0], p[1], 0, 0, 5) > 4) { seg = null; return; }
          /* a border that turns a corner is two lines to the eye */
          var n = seg ? seg.length : 0, u = n > 16 && seg[n - 9], v = n > 16 && seg[n - 17];
          if (u && ((p[0] - u[0]) * (u[0] - v[0]) + (p[1] - u[1]) * (u[1] - v[1])) / (Math.hypot(p[0] - u[0], p[1] - u[1]) * Math.hypot(u[0] - v[0], u[1] - v[1]) || 1) < .35) seg = null;
          if (!seg) segs.push(seg = []); seg.push(p);
        }); });
        segs.forEach(function (l) {
          if (l.length * step < (o.zips ? 15 : 40)) return;
          var n = Math.max(1, Math.round(l.length * step / most)), size = Math.ceil(l.length / n);
          for (var q = 0; q < n; q++) {
            var part = l.slice(q * size, (q + 1) * size), left = [a, b].filter(function (c) { return lacks(c, part); });
            if (left.length === 2) { var two = fresh(along(a, [a, b], false, [part]), [a, b]); if (two) { set(two, [a, b]); continue; } }
            (o.paved ? o.big ? [1] : [2, 1] : [0]).forEach(function (f) {
              clean = f;
              left.forEach(function (c) { if (lacks(c, part)) set(fresh(along(c, [c], false, [part]), [c]) || fresh(level(c, false, part), [c]) || fresh(along(c, [c], true, [part]), [c]) || fresh(level(c, true, part), [c]), [c]); });
            });
            /* a straight piece still bare on a side, often between two arms of the lake: a name that stands near another piece may come again, or the town alone */
            if (o.paved) clean = 1;
            if (o.zips && n < 2 && Math.hypot(l[0][0] - l[l.length - 1][0], l[0][1] - l[l.length - 1][1]) > l.length * step * .9) [a, b].forEach(function (c) { if (lacks(c, part)) set(fresh(level(c, false, part, true) || level(c, true, part, true), [c], 110), [c]); });
            /* no room for any name on either side: that piece is left out of the drawing until the visitor zooms in. A piece along a creek reads as the creek and stays */
            if (o.zips && o.bare) {
              var dry = [], cut = null; part.forEach(function (p) { if (flow(p[0], p[1], 0, 0, 6) < 5) cut = null; else { if (!cut) dry.push(cut = []); cut.push(p); } });
              if (dry.length < 2 && dry[0] && dry[0].length > part.length * .7) dry = [part];
              dry.forEach(function (d) {
                if (d.length * step < 15) return;
                var far = d.length * step < 100 ? 65 : 85;
                if (!lacks(a, d, far) || !lacks(b, d, far)) return;
                /* only a long straight piece earns a name here: a short one, or one that wanders, would leave the name out in the open (Alex: "just kind of out there randomly") */
                if (d.length * step > 90 && Math.hypot(d[0][0] - d[d.length - 1][0], d[0][1] - d[d.length - 1][1]) > d.length * step * .9) [a, b].forEach(function (c) { if (lacks(c, d)) set(fresh(along(c, [c], true, [d]) || level(c, false, d, true) || level(c, true, d, true), [c], 110), [c]); });
                if (lacks(a, d, far) && lacks(b, d, far)) o.bare(d);
              });
            }
            clean = 2;
          }
        });
      }); });
    }
    return all.filter(function (c) { return !named[c.name] && (!o.only || o.only.indexOf(c.name) >= 0) && c.seen.length * step > 60; }).map(function (c) { return c.name; });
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
  /* skip(p, q): this edge is left out. Always one list that grows: joining a new list per edge stood still for a second on a large lake zoomed in (Chippewa, 2026-12-26) */
  function fine(r, step, open, skip) {
    var o = [];
    for (var i = 0; i < r.length - (open ? 1 : 0); i++) {
      var p = r[i], q = r[(i + 1) % r.length]; if (skip && skip(p, q)) continue;
      var n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
      for (var j = 0; j < n; j++) o.push([p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]);
    }
    return o;
  }
  /* the height a phone's map needs, from the lake's outline alone */
  function least(map, many) {
    var q = [].concat.apply([], [].concat.apply([], map.mb.map(function (m) { return rings(m[3]); }))), span = function (k) { var v = q.map(function (p) { return p[k]; }); return Math.max.apply(0, v) - Math.min.apply(0, v); }, r = span(1) / span(0);
    return function (w) { return Math.round(many ? Math.max(w * .72, Math.min(w * 1.2, w * r / 1.3)) : Math.max(w * .5, Math.min(Math.max(w * .74, 340), w * r / 1.75))); };
  }
  /* The surroundings: view, roads, buildings and names. Returns the function that sets the view and places the names for the size on screen. */
  /* many: the page shows several lakes (a chain), so each of them is named on its own water */
  function around(svg, map, lakes, many, homes) {
    var pj = map.pj, own = [], home = null, lastW = 0, lastH = 0, lastT = 0, lastN = 0;
    /* the state's list adds a number to some flowages, and still carries one name nobody should read on a map */
    function tidy(n) { return /^negro /i.test(n || '') ? '' : (n || '').replace(/ \d{3}$/, ''); }
    var crew = map.mb.map(function (m) { return { name: tidy(m[0]), rings: rings(m[3]), own: true }; });
    crew.forEach(function (m) { own = own.concat(m.rings); });
    /* land inside a lake (its rings run the other way round). A border can cross a large island and is named there: Turtle-Flambeau's arms close round some 2,300 acres */
    var isles = [].concat.apply([], crew.map(function (m) {
      var a = m.rings.map(function (r) { for (var i = 0, j = r.length - 1, t = 0; i < r.length; j = i++) t += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return t; }), big = a.reduce(function (p, q) { return Math.abs(q) > Math.abs(p) ? q : p; }, 0);
      return m.rings.filter(function (r, i) { return a[i] * big < 0; });
    }));
    var next = [].concat.apply([], lakes.map(function (d) { return (d.next || []).map(function (n) {
      for (var i = 0, p = []; i < n[2].length; i += 2) p.push([n[2][i], n[2][i + 1]]);
      return { name: n[0], ring: ring(d, p, pj) };
    }); }));
    function mid(r) { return r.reduce(function (a, p) { return [a[0] + p[0] / r.length, a[1] + p[1] / r.length]; }, [0, 0]); }
    /* a lake the page's record leaves unnamed takes the name the lake file has for it */
    var others = map.ow.map(function (o) {
      var rs = rings(o[2]), name = tidy(o[0]);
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
    var names = el('g', { 'class': 'isg-wnm', 'pointer-events': 'none' }, svg), ref = 1;   /* ref: the width of the view the names were laid out for */
    [].forEach.call(svg.querySelectorAll('g.isg-wcn'), function (g) { g.remove(); });
    /* the page's own scripts show their lake names again on phones; one replaced here stays hidden */
    el('style', {}, svg).textContent = '.isg-wl[data-isgoff],.isg-wb[data-isgoff],.isg-wzl[data-isgoff]{visibility:hidden!important}.isg-wzd{display:none!important}';
    [].forEach.call(svg.querySelectorAll('text.isg-wl--ow,text.isg-wl--mb'), function (t) { t.setAttribute('data-isgoff', ''); });
    var badges = [].map.call(svg.querySelectorAll('g.isg-wb'), function (g, i) { return { g: g, kids: [].map.call(g.children, function (c) { var z = {}; ['width', 'height', 'rx', 'font-size'].forEach(function (n) { if (c.getAttribute(n)) z[n] = +c.getAttribute(n); }); return [c, +c.getAttribute('x'), +c.getAttribute('y'), z]; }), x: +g.getAttribute('data-x'), y: +g.getAttribute('data-y'), line: g.__line || rings((map.rd.filter(function (r) { return String(r[1]).length < 4; })[i] || ['', '', ''])[2]) }; });

    /* the lake fills the view, with room around it for its neighbors */
    function view(b, out, loose) {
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
      /* never past the edge of what the page's map holds, the large map included: it used to show more and blur the gap (Alex 2026-12-25, his phone: "these maps
         still fade out at the bottom") */
      if (loose) return [w, h];
      var most = Math.min(1, map.W / w, map.HH / h); w *= most; h *= most;
      function seat() { return [Math.max(0, Math.min(map.W - w, (x0 + x1 - w) / 2)), Math.max(0, Math.min(map.HH - h, (y0 + y1 - h) / 2)), w, h]; }
      var at = seat(), rim = 14 / b.width * w;
      /* a home for sale just past the edge is taken in, as long as the lake keeps most of its size */
      var past = homes.list.filter(function (o) { return o.p[0] < at[0] + rim || o.p[0] > at[0] + w - rim || o.p[1] < at[1] + rim || o.p[1] > at[1] + h - rim; });
      if (past.length) {
        var X0 = x0, Y0 = y0, X1 = x1, Y1 = y1, room = Math.max(w, h) * .3;
        past.forEach(function (o) {
          if (o.p[0] < at[0] - room || o.p[0] > at[0] + w + room || o.p[1] < at[1] - room || o.p[1] > at[1] + h + room) return;
          x0 = Math.min(x0, o.p[0] - rim * 2); x1 = Math.max(x1, o.p[0] + rim * 2); y0 = Math.min(y0, o.p[1] - rim * 2); y1 = Math.max(y1, o.p[1] + rim * 2);
        });
        var H = Math.max(h, y1 - y0, (x1 - x0) * b.height / b.width), grow = Math.min(H / h, 1.3, map.W / w, map.HH / h);
        if (H / h > 1.3) { x0 = X0; y0 = Y0; x1 = X1; y1 = Y1; } else { w *= grow; h *= grow; }
        at = seat();
      }
      return at;
    }
    var vast = lakes.some(function (d) { return d.far; }), places = isgPlaces(svg, map, wtm);
    map.W = map.W || map.w; map.HH = map.HH || map.h;
    /* phones: a tall lake asks the first-screen fit for a taller map, so it is not drawn small in a low strip */
    (function () {
      svg.__isgLeast = least(map, many);
      if (window.isgLakeFit) window.isgLakeFit();
    })();
    var shy = [], first = [], lined = (map.cl || []).some(function (c) { return c[1]; });
    var ids = 0, turn = 0, busy = false, next1 = [], cover = null, best = null;
    /* a hard lake is laid out several times. Each try runs on its own so the page never locks up, under a still copy of the last finished map; `done` runs once the map stands */
    run.view = function (w, h) { return view({ width: w, height: h }, 1); };
    /* how wide the large map can be at this height with the whole lake in it and ground right to its sides */
    run.span = function (w, h) { var v = view({ width: w, height: h }, 1, true); return v[0] > map.W ? Math.round(w * map.W / v[0]) : w; };
    /* everyone who asked while the map was being laid out hears when it stands */
    function after(done) { if (done && next1.indexOf(done) < 0) next1.push(done); }
    /* the small map and the large one each stay as they were laid out, names, signs, prices and all, so going back to one is not laid out again */
    run.keep = function () {
      return busy ? null : { names: names, ref: ref, was: [lastW, lastH, lastT, lastN, home.slice(), best, shy, first, map.w, map.h], at: homes.at, full: svg.__isgFull, pins: badges.map(function (q) { return q.pin; }),
        all: [].map.call(svg.querySelectorAll('*'), function (e) { return [e, [].map.call(e.attributes, function (a) { return [a.name, a.value]; }), [].slice.call(e.childNodes).filter(function (c) { return !c.classList || !c.classList.contains('isg-wgone'); })]; }) };
    };
    run.back = function (k) {
      turn++; busy = false; next1 = []; if (cover) { cover.remove(); cover = null; }
      near.drop(); ref = k.ref;
      /* the names laid out for a zoomed view give way to the ones kept */
      if (names !== k.names) { names.remove(); names = k.names; svg.appendChild(names); names.getAnimations().forEach(function (a) { a.cancel(); }); }
      var w = k.was; lastW = w[0]; lastH = w[1]; lastT = w[2]; lastN = w[3]; home = w[4].slice(); best = w[5]; shy = w[6]; first = w[7]; map.w = w[8]; map.h = w[9]; svg.__isgFull = k.full; badges.forEach(function (q, i) { q.pin = k.pins[i]; });
      k.all.forEach(function (q) {
        var e = q[0], had = {};
        q[1].forEach(function (a) { had[a[0]] = 1; if (e.getAttribute(a[0]) !== a[1]) e.setAttribute(a[0], a[1]); });
        [].slice.call(e.attributes).forEach(function (a) { if (!had[a.name]) e.removeAttribute(a.name); });
        if (e.childNodes.length !== q[2].length || q[2].some(function (c, i) { return e.childNodes[i] !== c; })) e.replaceChildren.apply(e, q[2]);
      });
      if (svg.__isgSetF) svg.__isgSetF(home);
      homes.at = k.at; homes.draw();
    };
    /* the other size starts from no earlier result */
    run.fresh = function () { best = null; shy = []; first = []; };
    run.ref = function () { return ref; };
    /* The large map on the move. What is written on it is pinned to its spot on the ground and rides along at its own size; as the map zooms, more names fade in and
       crowded ones fade out, and none slides across the map (Alex 2026-12-25: "the moving of every single element when the scope readjusts is a little weird. Can you make
       it a bit smoother ore like Google maps"). What needed a line from far away stands on its own road or lake up close (2026-12-24: "when you zoom in there might not be
       a need for those road names and stuff to still have lines coming off of them"). Each view is worked out in short slices beside the names on show; `placed` runs
       once they are in, before the change shows */
    var zoomed = null;
    function near(v, placed, whole) {
      near.drop();
      var me = ++turn, old = names, rest = home, at = homes.at, b = svg.getBoundingClientRect(), z = zoomed = { whole: whole, v: v.slice(), b: b, then: [], old: old };
      names = z.names = el('g', { 'class': 'isg-wnew', 'pointer-events': 'none', style: 'visibility:hidden' }, svg);
      z.undo = function () { names = old; home = rest; homes.at = at; z.names.remove(); };
      isgSteps(lay(b, 1, 12, z), function () {
        var was = stands(old), signs = badges.map(ghost);
        zoomed = null; home = rest; old.__ref = ref; ref = v[2];
        z.then.forEach(function (f) { f(); });
        gone(old); names.setAttribute('class', 'isg-wnm'); names.style.visibility = ''; homes.draw(!whole);
        placed(old); change(was, old, signs);
      }, function () { return me === turn; }, 9);
    }
    near.drop = function () { if (zoomed) { turn++; zoomed.undo(); zoomed = null; } };
    /* the large map's own frame, before its names are placed for it */
    run.wide = function (v) {
      turn++; busy = false; if (cover) { cover.remove(); cover = null; } home = v.slice(0, 4); map.w = home[2]; map.h = home[3]; svg.__isgFull = home.slice();
      run.fresh(); var b = svg.getBoundingClientRect(); lastW = b.width; lastH = b.height;
      if (window.ISG && ISG.water && ISG.water.labels) ISG.water.labels();
    };
    run.near = near; run.drop = near.drop;
    /* back to the whole view: the names it had */
    run.home = function (k, placed) { near.drop(); var old = names, was = stands(old), signs = badges.map(ghost); old.__ref = ref; homes.soft = true; run.back(k); homes.soft = false; svg.appendChild(old); gone(old); placed(old); change(was, old, signs); };
    function gone(g) { g.setAttribute('class', 'isg-wgone'); }
    function spot(e) { var r = e.getBoundingClientRect(); return [(r.left + r.right) / 2, (r.top + r.bottom) / 2]; }
    /* where every name on show stands */
    function stands(g) {
      var o = {};
      [].forEach.call(g.querySelectorAll('text'), function (t) { var a = /rotate\((-?[\d.]+)/.exec(t.getAttribute('transform') || ''); o[t.__pin ? t.__pin.key : t.textContent] = { e: t, at: spot(t), turn: a ? +a[1] : 0, tie: t.__tie }; });
      return o;
    }
    /* a sign is one piece that is moved: a copy of it fades out where it stood */
    function ghost(q) {
      if (q.g.hasAttribute('data-isgoff') || getComputedStyle(q.g).visibility === 'hidden') return null;
      var c = q.g.cloneNode(true); c.setAttribute('class', 'isg-wbg'); return { c: c, at: spot(q.g) };
    }
    /* what has not moved stays as it is; the rest fades in and out where it stands */
    function change(was, old, signs) {
      if (!svg.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { old.remove(); return; }
      function come(e) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' }); }
      function still(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.6; }
      var now = stands(names), ties = [];
      Object.keys(now).forEach(function (key) {
        var n = now[key], w = was[key], same = w && still(w.at, n.at) && Math.abs(w.turn - n.turn) < 1;
        if (same) w.e.style.display = 'none'; else come(n.e);
        if (n.tie) { ties.push(n.tie); if (same && w.tie) w.tie.style.display = 'none'; else come(n.tie); }
      });
      [].forEach.call(names.querySelectorAll('.isg-wtie'), function (t) { if (ties.indexOf(t) < 0) come(t); });
      badges.forEach(function (q, i) {
        var w = signs[i], on = !q.g.hasAttribute('data-isgoff') && getComputedStyle(q.g).visibility !== 'hidden';
        if (w && on && still(w.at, spot(q.g))) return;
        if (w) old.appendChild(w.c);
        if (on) come(q.g);
      });
      old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease', fill: 'forwards' }); setTimeout(function () { if (old !== names) old.remove(); }, 220);
    }
    return run;
    function run(done) {
      var b = svg.getBoundingClientRect();
      if (b.width < 100) return;
      /* the page adds its town names late, once its own data is in */
      var towns = svg.querySelectorAll('text.isg-wl--zn').length + places.load().count();
      if (Math.abs(b.width - lastW) < 2 && Math.abs(b.height - lastH) < 2 && towns === lastT && homes.list.length === lastN && home) { if (busy) after(done); else if (done) done(); return; }
      lastW = b.width; lastH = b.height; lastT = towns; lastN = homes.list.length;
      /* as close as every road and lake can still be named; each step back shows a little more land; on a small screen road names go a size down last */
      var tries = [[1, 12], [1.07, 12], [1.15, 12], [1.24, 12], [1, 10.5], [1.07, 10.5], [1.15, 10.5], [1.24, 10.5]];
      /* several lakes at once: the frame is theirs, and one layout is slow enough on a phone */
      many && (tries = [[1, 12], [1, 10.5]]);
      /* the large map keeps the view it grew to, and has room for its names */
      if (svg.__isgBig) tries = [[1, 12]];
      /* the order they are tried in: most likely winner first, measured on eight lakes at phone and computer size. A slow phone stops once it has spent half a second
         and keeps the best so far, since eight layouts held the finished map back about four seconds there (Alex 2026-12-23: "the load times on these lake maps are
         insanely long"). A map laid out before starts from what won last time and stops if it names as much */
      var order = svg.__isgBig ? [0] : many ? [0, 1] : [0, 2, 1, 4, 5, 6, 3, 7], began = performance.now(), last = -1;
      if (best) { order.splice(order.indexOf(best[0]), 1); order.unshift(best[0]); }
      var left = tries.map(function () { return 1e9; }), asks = [[]], wants = [best ? best[2] : []], keep = [], kept = [], me = ++turn, still = cover || svg.cloneNode(true);
      busy = true; after(done);
      /* while the large map is up the visitor is already using the page: the work goes in slices, so nothing stops */
      function pass(t, then) { var job = lay(b, t[0], t[1]); if (svg.__isgBig) isgSteps(job, then, function () { return me === turn; }); else then(isgSteps(job)); }
      function step(i) {
        if (me !== turn) return;
        var n = order[i], enough = i > 1 && performance.now() - began > 500 || i === 1 && best && left[last] <= best[1];
        if (i < tries.length && !enough) {
          shy = asks[i]; first = wants[i];
          pass(tries[n], function (short) {
            left[n] = short; last = n; keep[n] = shy; kept[n] = first;
            wants[i + 1] = first.concat((svg.getAttribute('data-lone') || '').split(', ').filter(function (n) { return n && first.indexOf(n) < 0; }));
            /* the next try keeps the prices away from every road this one could not name */
            asks[i + 1] = shy.concat((svg.getAttribute('data-bare') || '').split(', ').filter(function (n) { return n && shy.indexOf(n) < 0; }));
            if (!short) return stand();
            if (!svg.__isgBig) lid();
            setTimeout(function () { step(i + 1); }, 0);
          });
        } else {
          var win = left.indexOf(Math.min.apply(0, left)), t = tries[win];
          if (win === last) stand(); else { shy = keep[win]; first = kept[win]; pass(t, stand); }
        }
      }
      function stand() {
        var n = left.indexOf(Math.min.apply(0, left)); best = [n, left[n], kept[n]];
        /* the phone page crops its map from this view each time it fits the first screen */
        svg.__isgFull = home.slice();
        homes.draw();
        busy = false;
        var go = next1; next1 = [];
        if (cover) { lift(cover); cover = null; }
        go.forEach(function (f) { f(); });
      }
      /* the picture the visitor has been looking at stays on top while the names are worked out */
      function lid() {
        if (cover) return;
        cover = still; cover.setAttribute('aria-hidden', 'true'); cover.style.cssText += ';position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;background:#eee';
        isgOwnIds(cover);
        svg.parentNode.insertBefore(cover, svg.nextSibling);
      }
      if (seen() && !svg.__isgBig) lid();
      step(0);
    }
    function seen() { return !document.hidden && !document.documentElement.classList.contains('isg-area-hold') && !svg.closest('.isg-hmw,.isg-lkv'); }
    /* the finished map takes over without a jump: the picture on top glides to the new view as it fades, so the lake is one lake all the way
       (Alex dislikes a map that shifts after it shows). Only the picture moves; the map under it is being measured and stands still */
    function lift(old) {
      var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!seen() || calm || !old.animate) { old.remove(); return; }
      var a = (old.getAttribute('viewBox') || '').split(' ').map(Number), v = (svg.getAttribute('viewBox') || '').split(' ').map(Number), b = svg.getBoundingClientRect(), k = a[2] / v[2], to = 'none';
      if (k > .5 && k < 2 && Math.abs(a[2] / a[3] / (v[2] / v[3]) - 1) < .03) to = 'translate(' + ((a[0] - v[0]) / v[2] * b.width).toFixed(2) + 'px,' + ((a[1] - v[1]) / v[3] * b.height).toFixed(2) + 'px) scale(' + k.toFixed(4) + ')';
      old.style.transformOrigin = '0 0';
      var run = old.animate([{ transform: to === 'none' ? 'none' : 'translate(0px,0px) scale(1)', opacity: 1 }, { transform: to, opacity: 0 }], { duration: 420, easing: 'ease', fill: 'forwards' });
      run.onfinish = run.oncancel = function () { old.remove(); };
      [].forEach.call(svg.parentNode.querySelectorAll('.isg-whm'), function (t) { t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease' }); });
    }
    /* the map's own buttons (lake-big.js) keep their corners */
    function corners(W, H) { return svg.__isgBig && !window.matchMedia('(min-width: 992px)').matches ? [] : [[W - 46, 0, W, svg.__isgBig ? 162 : 46]].concat(svg.__isgBig ? [[0, H - 42, 300, H]] : []); }
    /* Z: the view the large map is zoomed to (see near); nothing on show changes until that layout is whole */
    function* lay(b, out, type, Z) {
      /* `into`: zoomed in. The large map's whole view is worked out beside the names on show too, by the rules of a map at rest */
      var into = Z && !Z.whole;
      home = Z ? Z.v.slice() : view(b, out);
      if (!Z) { map.w = home[2]; map.h = home[3]; ref = home[2]; }
      var shown = homes.at;
      if (Z); else if (svg.__isgSetF) svg.__isgSetF(home); else svg.setAttribute('viewBox', home.map(function (q) { return Math.round(q * 10) / 10; }).join(' '));
      var k = b.width / home[2], W = b.width, H = b.height;
      function px(p) { return [(p[0] - home[0]) * k, (p[1] - home[1]) * k]; }
      function all(rs) { return rs.map(function (r) { return r.map(px); }); }
      /* zoomed in, only what is in or near the frame is gone through */
      function off(p, q) { return p[0] < -60 && q[0] < -60 || p[1] < -60 && q[1] < -60 || p[0] > W + 60 && q[0] > W + 60 || p[1] > H + 60 && q[1] > H + 60; }
      function dots(r, step, open) { return fine(r, step, open, into && off); }
      function runs(l) {
        if (!into) return [l];
        for (var i = 1, o = [], c = null; i < l.length; i++) { if (off(l[i - 1], l[i])) c = null; else if (c) c.push(l[i]); else o.push(c = [l[i - 1], l[i]]); }
        return o;
      }
      var mine = all(own), near = others.map(function (o) { return { name: o.name, rings: all(o.rings) }; }), taken = corners(W, H), put1 = {}, posts = [];
      var mineWet = isgWithin(mine, W, H), nearWet = isgWithin([].concat.apply([], near.map(function (o) { return o.rings; })), W, H);
      function wet(x, y) { return mineWet(x, y) || nearWet(x, y); }
      var onIsle = isles.length && isgWithin(all(isles), W, H);
      function openWet(x, y) { return mineWet(x, y) && !(onIsle && onIsle(x, y)); }
      names.textContent = '';
      /* the map may be on the move while a view is worked out: where something on show will stand in that view. Its size on screen stays; `grow` for what is drawn in the map's own units */
      var live = svg.getScreenCTM(), corner = svg.getBoundingClientRect();
      function seat(e, grow) {
        var r = e.getBoundingClientRect(); if (!r.width) return null;
        if (!Z) return [r.left - corner.left, r.top - corner.top, r.right - corner.left, r.bottom - corner.top];
        live = svg.getScreenCTM();
        var c = px([((r.left + r.right) / 2 - live.e) / live.a, ((r.top + r.bottom) / 2 - live.f) / live.d]), g = grow ? k / live.a / 2 : .5;
        return [c[0] - r.width * g, c[1] - r.height * g, c[0] + r.width * g, c[1] + r.height * g];
      }
      /* county lines and ZIP code lines: no name lies across one (Alex 2026-12-27: "hay lake's label has a line through it") */
      places.load();
      var borders = [].concat.apply([], (map.cl || []).filter(function (c) { return c[1]; }).map(function (c) { return [].concat.apply([], rings(c[1]).map(function (l) { return dots(l.map(px), 4, true); })); })), dashes = [].concat.apply([], places.pts.map(function (l) { return dots(l.map(px), 4, true); })), lax = false;
      var rim = isgSpots([borders]), zipRim = isgSpots([dashes]);
      function crossed(x, y, w, h) { return rim(x, y, w, h, 3) < 2 || zipRim(x, y, w, h, 3) < 2; }
      function free(x, y, w, h) { return (lax || !crossed(x, y, w, h)) && x - w / 2 > 6 && x + w / 2 < W - 6 && y - h / 2 > 6 && y + h / 2 < H - 6 && !taken.some(function (r) { return x + w / 2 > r[0] - 4 && x - w / 2 < r[2] + 4 && y + h / 2 > r[1] - 4 && y - h / 2 < r[3] + 4; }); }
      function edge(x, y, w, h) { for (var i = 0, o = []; i <= 6; i++) { var t = i / 6 - .5; o.push([x + w * t, y - h / 2], [x + w * t, y + h / 2], [x - w / 2, y + h * t], [x + w / 2, y + h * t]); } return o; }
      function rowsOf(name) { var w = name.split(' '), f = [[name]]; for (var i = 1; i < w.length; i++) f.push([w.slice(0, i).join(' '), w.slice(i).join(' ')]); return f; }
      /* every river and creek: a name that has to lie over one breaks the line behind its letters (Alex 2026-12-27: a lake's "label has a line through it") */
      var streams = null;
      function creek(x, y, w, h) {
        if (!streams) streams = isgSpots([[].concat.apply([], (map.st || []).map(function (s) { return [].concat.apply([], rings(s[1]).map(function (l) { return dots(l.map(px), 4, true); })); }))]);
        return streams(x, y, w, h, 1) < 1;
      }
      function write(rows, x, y, size, attrs) {
        if (!attrs.stroke && !/^#fff/.test(attrs.fill) && creek(x, y, isgWide(rows, size) * (attrs['letter-spacing'] ? 1.25 : 1), rows.length * size)) attrs = Object.assign({}, attrs, { stroke: '#eeeeee', 'paint-order': 'stroke', 'stroke-linejoin': 'round', 'stroke-width': 6 / k });
        /* Safari paints spaced letters one by one, so a letter's halo bites into the letter before it ("Second" read "Seccnd"). Names with a halo are not spaced, and spaced county names get a thin one */
        if (attrs['paint-order']) { if (attrs['letter-spacing']) attrs['stroke-width'] = 2.5 / k; else attrs = Object.assign({}, attrs, { 'class': ((attrs['class'] || '') + ' isg-whl').trim() }); }
        var t = el('text', Object.assign({ 'text-anchor': 'middle', 'font-family': 'Roboto, sans-serif', 'font-size': size / k, x: x / k + home[0], y: y / k + home[1] }, attrs), names);
        rows.forEach(function (r, i) { el('tspan', { x: x / k + home[0], dy: (i ? 1.1 : .35 - (rows.length - 1) * .55) + 'em' }, t).textContent = r; });
        /* what the pinch zoom scales from */
        t.__isgb = [size / k, attrs['stroke-width'] ? +attrs['stroke-width'] : 0];
        return t;
      }
      /* `at` is the middle of the name the line leads to: the pinch zoom shrinks the name and keeps that end of the line on it */
      var ties = [];
      function tie(l, at, kept) {
        ties.push(l);
        /* zoomed in, a name a step away from its road or lake needs no line (Alex 2026-12-24) */
        if (into && !kept && l.reduce(function (n, p, i) { return i ? n + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0; }, 0) < 20) return null;
        var on = l.map(function (p) { return [p[0] / k + home[0], p[1] / k + home[1]]; });
        var t = el('path', { d: 'M' + on.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#686672', 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke', fill: 'none', 'class': 'isg-wtie' }, names);
        if (!at) return t;
        var far = [l[0], l[l.length - 1]].map(function (p) { return Math.hypot(p[0] - at[0], p[1] - at[1]); });
        t.__isgtie = { l: on, end: far[0] < far[1] ? 0 : l.length - 1, at: [at[0] / k + home[0], at[1] / k + home[1]] };
        /* on the large map the whole line keeps its size, from the spot it leads to */
        if (svg.__isgBig) t.__isgtie.a = on[far[0] < far[1] ? l.length - 1 : 0];
        return t;
      }
      /* the large map: every name keeps the spot on the ground it speaks for (a) and how far it stands from it on screen (off), so it can ride along and be put back as it was */
      var used = {}, held = {};
      function nearest(pts, x, y) { var b = null, m = 1e9; pts.forEach(function (p) { var d = Math.hypot(p[0] - x, p[1] - y); if (d < m) { m = d; b = p; } }); return b; }
      function strip(x, y, w, turn, rows) { var c = Math.cos(turn * Math.PI / 180), z = Math.sin(turn * Math.PI / 180), n = Math.ceil(w / 12), o = []; for (var j = 0; j < (rows || 1); j++) for (var i = 0; i <= n; i++) { var u = (i / n - .5) * w, v = (j - ((rows || 1) - 1) / 2) * 13; o.push([x + c * u - z * v, y + z * u + c * v]); } return o; }
      function pin(t, o) {
        if (!svg.__isgBig) return;
        function rel(l) { return l && l.map(function (p) { return [p[0] - o.a[0], p[1] - o.a[1]]; }); }
        used[o.key] = 1; t.__tie = o.line || null;
        t.__pin = Object.assign({}, o, { g: [o.a[0] / k + home[0], o.a[1] / k + home[1]], off: [o.at[0] - o.a[0], o.at[1] - o.a[1]], shift: [(o.at[0] - o.a[0]) / k, (o.at[1] - o.a[1]) / k], cells: rel(o.cells), tie: rel(o.tie), path: rel(o.path), vw: o.vw || home[2], line: null });
      }
      /* a name that stands: the same words, shape and line at the same spot on the ground */
      function put(key) {
        var h = held[key], p = h.p, line = p.tie ? tie(h.tie, h.at, true) : null, t;
        if (p.path) t = onRoad(p.rows[0], h.path, p.size, h.at);
        else { t = (p.kind === 'town' ? townText : write)(p.rows, h.at[0], h.at[1], p.size, p.attrs); if (p.turn) t.setAttribute('transform', 'rotate(' + p.turn + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')'); }
        pin(t, Object.assign({}, p, { a: h.a, at: h.at, cells: h.cells, tie: h.tie, path: h.path, line: line }));
      }
      /* a name along its road's own curve */
      function onRoad(name, path, size, at) {
        var pid = 'isgrn' + (++ids), g = path.map(function (p) { return [p[0] / k + home[0], p[1] / k + home[1]]; }), row = el('text', { 'text-anchor': 'middle', 'font-family': 'Roboto, sans-serif', 'font-size': size / k, dy: '.35em', fill: '#686672', 'class': 'isg-wrn' }, names);
        row.__curve = [el('path', { id: pid, fill: 'none', d: 'M' + g.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join('L') }, names), at ? [at[0] / k + home[0], at[1] / k + home[1]] : null];
        el('textPath', { href: '#' + pid, startOffset: '50%' }, row).textContent = name;
        row.__isgb = [size / k, 0];
        return row;
      }
      /* best spot fully inside a lake: the roomiest, one line before two */
      function inside(rs, forms, size, least) {
        var best = null, pts = [].concat.apply([], rs.map(function (r) { return dots(r, 4); })).filter(function (p) { return p[0] > -20 && p[0] < W + 20 && p[1] > -20 && p[1] < H + 20; });
        if (!pts.length && !into) return null;
        var own = isgWithin(rs, W, H), bank = isgSpots([pts]), step = size > 12 || into ? 6 : 4;
        var x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
        pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
        /* the lake may run on past the frame */
        if (into) { x0 = y0 = 0; x1 = W; y1 = H; }
        x0 = 8 + step * Math.max(0, Math.floor((x0 - 8) / step)); y0 = 8 + step * Math.max(0, Math.floor((y0 - 8) / step));
        forms.forEach(function (rows, two) {
          var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * size * .56, h = rows.length * size * 1.1;
          for (var x = x0; x < Math.min(W, x1); x += step) for (var y = y0; y < Math.min(H, y1); y += step) {
            if (!own(x, y) || !free(x, y, w, h) || !edge(x, y, w, h).every(function (p) { return own(p[0], p[1]); })) continue;
            var room = bank(x, y, w, h, into ? 40 : 16) - (into ? Math.hypot(x - W / 2, y - H / 2) / 60 : 0);
            if ((room >= least || into && bank(x, y, w, h, 16) >= least) && (!best || room - (two ? 3 : 0) > best.room)) best = { rows: rows, x: x, y: y, w: w, h: h, room: room - (two ? 3 : 0) };
          }
        });
        return best;
      }
      /* a long narrow lake takes its name along its length: the roomiest straight spot at any slant */
      function along(rs, forms, size) {
        var own = isgWithin(rs, W, H), pts = [].concat.apply([], rs.map(function (r) { return dots(r, 4); })), bank = isgSpots([pts]), best = null, x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
        pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
        forms.forEach(function (rows, two) {
          var w = isgWide(rows, size) + 4, h = rows.length * size * 1.1;
          for (var x = Math.max(8, x0); x < Math.min(W - 8, x1); x += 4) for (var y = Math.max(8, y0); y < Math.min(H - 8, y1); y += 4) {
            if (!own(x, y) || bank(x, y, 0, 0, h / 2 + 1) < h / 2 + 1) continue;
            for (var a = -80; a <= 90; a += 10) {
              var c = Math.cos(a * Math.PI / 180), z = Math.sin(a * Math.PI / 180), room = 9;
              for (var t = -w / 2, ok = true; ok && t <= w / 2 + 3; t += 5) {
                var u = Math.min(t, w / 2), qx = x + c * u, qy = y + z * u;
                ok = own(qx, qy) && (lax || !crossed(qx, qy, h, h)) && qx > 6 && qx < W - 6 && qy > 6 && qy < H - 6;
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
      var lines = [].concat.apply([], roads.map(function (r) { return r.p; }).concat([].concat.apply([], badges.map(function (g) { return g.line; }))).map(function (l) { return dots(l.map(px), 5, true); })), paved = isgSpots([lines]), main = [].concat.apply([], [].concat.apply([], map.rd.map(function (r) { return rings(r[2]); })).map(function (l) { return dots(l.map(px), 5, true); })), every1 = isgSpots([lines, main]); main = isgSpots([main]);
      /* the page writes its town names in the middle of each ZIP code area; here a town is named at its own point and an area along its line */
      function tuck() { [].forEach.call(svg.querySelectorAll('text.isg-wl--zn'), function (t) { t.setAttribute('data-isgoff', ''); }); }
      if (Z) Z.then.push(tuck); else tuck();
      if (into) { hold(); yield; }
      /* what still stands well in this view stays: prices, then signs, then names. A line is let go once the map is half again as close, for a spot with no line */
      function hold() {
        var walls = taken.slice(), stay = held.homes = [];
        function clear(r, gap) { return !walls.some(function (b) { return r[2] > b[0] - gap && r[0] < b[2] + gap && r[3] > b[1] - gap && r[1] < b[3] + gap; }); }
        function closer(p) { return p.vw / Z.v[2]; }
        function dryBox(x, y, w, h) { for (var i = 0; i <= 6; i++) for (var j = 0; j <= 2; j++) if (wet(x + w * (i / 6 - .5), y + h * (j / 2 - .5))) return false; return true; }
        shown.forEach(function (s) {
          var a = px(s.h.p), d = [a[0] - s.a[0], a[1] - s.a[1]], r = [s.r[0] + d[0], s.r[1] + d[1], s.r[2] + d[0], s.r[3] + d[1]], x = (r[0] + r[2]) / 2, y = (r[1] + r[3]) / 2, far = Math.hypot(s.e[0] - s.a[0], s.e[1] - s.a[1]);
          if (s.dot || !s.vw || a[0] < 5 || a[0] > W - 5 || a[1] < 5 || a[1] > H - 5 || x < 8 || x > W - 8 || y < 8 || y > H - 8 || far > 14 && closer(s) > 1.5 || !clear(r, 3)) return;
          if (homes.list.some(function (o) { if (o === s.h) return false; var q = px(o.p); return q[0] > r[0] - 4 && q[0] < r[2] + 4 && q[1] > r[1] - 4 && q[1] < r[3] + 4; })) return;
          walls.push(r); stay.push({ h: s.h, a: a, e: [s.e[0] + d[0], s.e[1] + d[1]], r: r, w: s.w, t: s.t, size: s.size, close: true, score: s.score, vw: s.vw });
        });
        badges.forEach(function (q, i) {
          var p = q.pin; if (!p) return;
          var a = px(p.g), x = a[0] + p.off[0], y = a[1] + p.off[1], r = [x - p.w / 2, y - p.h / 2, x + p.w / 2, y + p.h / 2];
          if (p.tie && closer(p) > 1.5 || a[0] < 0 || a[0] > W || a[1] < 0 || a[1] > H || x < 12 || x > W - 12 || y < 12 || y > H - 12 || !clear(r, 3) || !dryBox(x, y, p.w + 4, p.h + 4)) return;
          walls.push(r); taken.push(r); held['sign ' + i] = { x: x, y: y, w: p.w, h: p.h, s: p.s, tie: p.tie && [a, [x, y]], vw: p.vw };
        });
        var lanes = null, laneNo = {}, inner = {};
        function lane(name) {
          if (!lanes) { var by = {}; roads.forEach(function (r) { (by[r.name] = by[r.name] || []).push(r); }); var list = Object.keys(by); list.forEach(function (n, i) { laneNo[n] = i; }); lanes = isgSpots(list.map(function (n) { return [].concat.apply([], by[n].map(function (r) { return dots(r.p.map(px), 4, true); })); }).concat([[].concat.apply([], [].concat.apply([], badges.map(function (g) { return g.line; })).map(function (l) { return dots(l.map(px), 5, true); }))])); }
          return laneNo[name];
        }
        [].forEach.call(Z.old.querySelectorAll('text'), function (t) {
          var p = t.__pin; if (!p || held[p.key]) return;
          var a = px(p.g), at = [a[0] + p.off[0], a[1] + p.off[1]], z = closer(p);
          function abs(l) { return l && l.map(function (q) { return [q[0] + a[0], q[1] + a[1]]; }); }
          if (at[0] < 6 || at[0] > W - 6 || at[1] < 8 || at[1] > H - 8 || p.tie && (z > 1.5 || a[0] < 0 || a[0] > W || a[1] < 0 || a[1] > H) || !p.within && !p.on && z > 2.6) return;
          var cells = abs(p.cells), hh = p.size * .55, rs = p.w ? [[at[0] - p.w / 2, at[1] - p.h / 2, at[0] + p.w / 2, at[1] + p.h / 2]] : cells.filter(function (q, i) { return i % (p.skip || 1) === 0 || i === cells.length - 1; }).map(function (q) { return [q[0] - hh, q[1] - hh, q[0] + hh, q[1] + hh]; });
          /* a name the frame would cut is let go, and set again where it is whole */
          if (rs.some(function (r) { return r[0] < 2 || r[2] > W - 2 || r[1] < 2 || r[3] > H - 2; })) return;
          if (!rs.every(function (r) { return clear(r, 2); })) return;
          if (p.kind !== 'road' && p.kind !== 'county' && !(many && p.within && p.no < crew.length) && rs.some(function (r) { return crossed((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, r[2] - r[0], r[3] - r[1]); })) return;
          if (p.kind === 'lake') {
            if (p.within) {
              var o = every0()[p.no], own = inner[p.no] = inner[p.no] || isgWithin(all(o.rings), W, H);
              if (!(p.turn ? cells : edge(at[0], at[1], p.w, p.h)).every(function (q) { return q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H || own(q[0], q[1]); })) return;
            } else if (!dryBox(at[0], at[1], p.w, p.h) || paved(at[0], at[1], p.w + 4, p.h + 4, 1) < 1) return;
          } else if (p.kind === 'road') {
            var no = lane(p.road);
            if (!p.afloat && cells.some(function (q) { return wet(q[0], q[1]); })) return;
            if (p.on ? cells.some(function (q) { return lanes(q[0], q[1], 0, 0, hh + 1, no) < hh + 1; }) || p.road && cells.some(function (q) { return own1(q) > 5; }) : cells.some(function (q) { return paved(q[0], q[1], 0, 0, hh + 2) < hh; })) return;
          } else if (cells.some(function (q) { return wet(q[0], q[1]); }) || p.kind === 'county' && !p.over && rs.some(function (r) { return every1((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 8, 8, 4) < 2; })) return;
          function own1(q) { var m = 9; roads.forEach(function (r) { if (r.name !== p.road && r.name.replace(/^[NSEW] /, '') !== p.road) return; for (var i = 1; i < r.p.length && m > 5; i++) { var u = px(r.p[i - 1]), v = px(r.p[i]), dx = v[0] - u[0], dy = v[1] - u[1], f = Math.max(0, Math.min(1, ((q[0] - u[0]) * dx + (q[1] - u[1]) * dy) / (dx * dx + dy * dy || 1))); m = Math.min(m, Math.hypot(u[0] + dx * f - q[0], u[1] + dy * f - q[1])); } }); return m; }
          rs.forEach(function (r) { walls.push(r); taken.push(r); });
          held[p.key] = { p: p, a: a, at: at, cells: cells, tie: abs(p.tie), path: abs(p.path) };
        });
      }
      function every0() { return (many ? crew : []).concat(others); }
      /* homes for sale first: every name and sign keeps off their prices */
      if (homes.list.length) homes.seat(px, W, H, { stay: held.homes, close: !!into, taken: corners(W, H), wet: nearWet, own: mineWet, shy: shy.length && isgSpots([[].concat.apply([], roads.filter(function (r) { return shy.indexOf(r.name) >= 0; }).map(function (r) { return dots(r.p.map(px), 5, true); }))]), paved: isgSpots([[].concat.apply([], roads.map(function (r) { return r.p; }).concat([].concat.apply([], badges.map(function (g) { return g.line; }))).map(function (l) { return dots(l.map(px), 5, true); }))]) })
        .forEach(function (s) { s.vw = s.vw || home[2]; taken.push(s.r); if (!s.dot) for (var t = 0; t <= 1; t += .25) { var x = s.a[0] + (s.e[0] - s.a[0]) * t, y = s.a[1] + (s.e[1] - s.a[1]) * t; taken.push([x - 4, y - 4, x + 4, y + 4]); } });
      if (Z) { var seated = homes.at; homes.at = shown; Z.then.push(function () { homes.at = seated; }); }
      /* a county the last try had no room for goes in ahead of the roads; the rest take what the other names leave (see the end) */
      if (window.ISG && ISG.water && ISG.water.labels && !Z) ISG.water.labels();
      townNames();
      if (first.length && !Z) counties(first);
      function counties(only, kind) {
        if (kind ? !places.zips.length : !lined) return [];
        var walls = taken.slice(), before;
        function box(t, grow) { var r = seat(t, grow); if (r) walls.push(r); }
        [].forEach.call(svg.querySelectorAll('text.isg-wl--co'), function (t) { if (!Z) t.style.display = ''; box(t); });
        if (!only) {
          [].forEach.call(names.querySelectorAll('text.isg-wrn'), function (t) { box(t, true); });
          ties.forEach(function (l) { for (var i = 1; i < l.length; i++) for (var s = 0; s <= 1; s += .05) { var x = l[i - 1][0] + (l[i][0] - l[i - 1][0]) * s, y = l[i - 1][1] + (l[i][1] - l[i - 1][1]) * s; walls.push([x - 1, y - 1, x + 1, y + 1]); } });
        }
        before = walls.length;
        var zips = kind === 'zip' ? places.zips.map(function (z) { return { name: z.name, town: places.towns.some(function (t) { var q = px(t.p); return t.zip && t.name + ' ' + t.zip === z.name && q[0] > 4 && q[0] < W - 4 && q[1] > 4 && q[1] < H - 4; }), lines: z.lines, holds: function (x, y) { return z.holds([x / k + home[0], y / k + home[1]]); } }; }) : null;
        var bare = [];
        var none = countyNames({ bare: zips && function (l) { bare.push(l.map(function (p) { return [p[0] / k + home[0], p[1] / k + home[1]]; })); }, map: map, px: px, W: W, H: H, taken: walls, own: kind ? openWet : mineWet, near: nearWet, paved: every1, main: main, big: !!svg.__isgBig, again: !svg.__isgBig && !only, only: only, named: put1, posts: posts, places: places, zips: zips, bars: zips ? rim : zipRim, put: function (rows, x, y, turn) {
          var t = write(rows, x, y, 10.5, { fill: '#686672', 'letter-spacing': '.14em', 'class': 'isg-wnc' });
          if (turn) t.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')');
          if (!svg.__isgBig) return;
          var who = rows.join(' '), n = 0, line = nearest(kind ? dashes : borders, x, y);
          while (used['county ' + who + n]) n++;
          pin(t, { key: 'county ' + who + n, kind: 'county', name1: (kind ? places.zips.map(function (z) { return z.name; }) : (map.cl || []).concat(ISG_OUTER).map(function (c) { return c[0]; })).filter(function (n) { return n.toUpperCase() === who; })[0] || who, at: [x, y], a: line || [x, y], turn: turn || 0, rows: rows, over: strip(x, y, Math.max.apply(0, rows.map(function (q) { return q.length; })) * 8.5, turn || 0, rows.length).some(function (q) { return every1(q[0], q[1], 8, 8, 4) < 2; }), size: 10.5, attrs: { fill: '#686672', 'letter-spacing': '.14em', 'class': 'isg-wnc' }, cells: strip(x, y, Math.max.apply(0, rows.map(function (q) { return q.length; })) * 8.5, turn || 0, rows.length) });
        } });
        if (zips) { var hide = function () { places.draw(bare, 3 / k); }; if (Z) Z.then.push(hide); else hide(); }
        taken = taken.concat(walls.slice(before));
        return none;
      }
      /* the dashed line is drawn only where it says what it parts */
      function zipLines() {
        if (!places.zips.length) return;
        counties(null, 'zip');
        var named = places.zips.some(function (z) { return put1[z.name]; });
        function show() { [].forEach.call(svg.querySelectorAll('.isg-wzl'), function (e) { if (named) e.removeAttribute('data-isgoff'); else e.setAttribute('data-isgoff', ''); }); }
        if (Z) Z.then.push(show); else show();
        if (!named) { dashes = []; zipRim = isgSpots([[]]); }
      }
      /* a town in view: its point, and its name beside it, clear of water and borders and of roads where there is room */
      function townNames() {
        var size = svg.__isgBig || W > 599 ? 14 : 12.5;
        places.towns.forEach(function (t) {
          var p = px(t.p), key = 'town ' + t.name; if (p[0] < 4 || p[0] > W - 4 || p[1] < 4 || p[1] > H - 4) return;
          ['#eeeeee', '#000'].forEach(function (c, i) { el('path', { d: 'M' + t.p[0].toFixed(1) + ' ' + t.p[1].toFixed(1) + 'h.01', stroke: c, 'stroke-width': i ? 8 : 12, 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke', fill: 'none', 'class': 'isg-wtd' }, names); });
          taken.push([p[0] - 6, p[1] - 6, p[0] + 6, p[1] + 6]);
          if (held[key]) return put(key);
          var w = Math.max(t.name.length * size * .56, t.zip ? 34 : 0), h = size * (t.zip ? 1.95 : 1.1), best = null;
          for (var hard = 1; hard >= 0 && !best; hard--) [9, 14, 20, 28].forEach(function (gap) {
            [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (d, n) {
              var x = p[0] + d[0] * (w / 2 + gap), y = p[1] + d[1] * (h / 2 + (d[0] ? gap / 2 : gap - 2));
              if (!free(x, y, w, h) || edge(x, y, w, h).concat([[x, y]]).some(function (q) { return hard ? wet(q[0], q[1]) : mineWet(q[0], q[1]); })) return;
              var score = Math.min(8, paved(x, y, w, h, 8)) * 3 - gap - n * .5;
              if (!best || score > best.score) best = { x: x, y: y, score: score };
            });
          });
          if (!best) return;
          var how = { fill: '#000', stroke: '#eeeeee', 'paint-order': 'stroke', 'stroke-linejoin': 'round', 'font-weight': 500, 'class': 'isg-wtn' }, e = townText(t.zip ? [t.name, t.zip] : [t.name], best.x, best.y, size, how);
          pin(e, { key: key, kind: 'town', at: [best.x, best.y], a: p, w: w, h: h, rows: t.zip ? [t.name, t.zip] : [t.name], size: size, attrs: how, cells: strip(best.x, best.y, w, 0, t.zip ? 2 : 1) });
          taken.push([best.x - w / 2, best.y - h / 2, best.x + w / 2, best.y + h / 2]);
        });
      }
      function townText(rows, x, y, size, attrs) {
        var e = write(rows, x, y, size, Object.assign({}, attrs, { 'stroke-width': 3.5 / k }));
        if (rows[1]) { var z = e.lastChild; z.setAttribute('font-size', '.72em'); z.setAttribute('font-weight', 400); z.setAttribute('fill', '#686672'); z.setAttribute('dy', '1.35em'); }
        return e;
      }
      /* highway badges: on their own road, in view, never over water */
      var lost = [];
      badges.forEach(function (g, no) {
        var kept = held['sign ' + no], at = [].concat.apply([], g.line.map(function (r) { return dots(r.map(px), 4, true); })).filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; });
        var trim = vast && W < 600 && !svg.__isgBig ? .78 : 1, full = (g.kids[0][3].width || 64) * .42 * trim;
        var best = kept || isgSignSpot({ noLine: svg.__isgBig || vast, at: at, w: full, h: 24 * trim, box: [6, 6, W - 6, H - 6], taken: taken.map(function (r) { return [r[0] - 4, r[1] - 4, r[2] + 4, r[3] + 4]; }), own: mineWet, near: nearWet,
          score: function (x, y) { return Math.min(x, W - x, y, H - y, 60) - Math.abs(y - H / 2) * .05; } });
        if (best && !kept && trim < 1) best.s = trim;
        /* an attribute, not a style: the page's own scripts clear a sign's style and would bring back one that has no room */
        if (Z) Z.then.push(show); else show();
        function show() { g.pin = best && svg.__isgBig ? { g: ground(best.tie ? best.tie[0] : [best.x, best.y]), off: best.tie ? [best.x - best.tie[0][0], best.y - best.tie[0][1]] : [0, 0], w: best.w, h: best.h, s: best.s, tie: !!best.tie, vw: best.vw || (Z ? Z.v : home)[2] } : null; if (best) { g.g.removeAttribute('data-isgoff'); stand(); } else g.g.setAttribute('data-isgoff', ''); }
        if (!best) { if (at.length > 15) lost.push('Hwy ' + g.g.textContent); return; }
        function ground(p) { return [p[0] / k + (Z ? Z.v : home)[0], p[1] / k + (Z ? Z.v : home)[1]]; }
        function stand() {
          var X = best.x / k + (Z ? Z.v : home)[0], Y = best.y / k + (Z ? Z.v : home)[1];
          g.kids.forEach(function (c) {
            c[0].setAttribute('x', (c[1] - g.x) * best.s + X); c[0].setAttribute('y', (c[2] - g.y) * best.s + Y);
            for (var a in c[3]) c[0].setAttribute(a, c[3][a] * best.s);
          });
          g.g.setAttribute('data-x', X); g.g.setAttribute('data-y', Y);
          if (Z) g.g.setAttribute('transform', 'translate(' + X + ' ' + Y + ') scale(' + .42 * map.w / W + ') translate(' + -X + ' ' + -Y + ')');
        }
        taken.push([best.x - best.w / 2 - 2, best.y - best.h / 2 - 2, best.x + best.w / 2 + 2, best.y + best.h / 2 + 2]);
        /* the line to a sign standing off its road stops at the sign's edge, never across its letters */
        if (best.tie) {
          var dx = best.tie[0][0] - best.x, dy = best.tie[0][1] - best.y, cut = Math.min(1, Math.min((best.w / 2 + 1) / (Math.abs(dx) || .01), (best.h / 2 + 1) / (Math.abs(dy) || .01)));
          tie([best.tie[0], [best.x + dx * cut, best.y + dy * cut]], [best.x, best.y]);
        }
      });
      if (window.ISG && ISG.water && ISG.water.labels && !Z) ISG.water.labels();
      /* town and county names belong to the page and stay put: every other name keeps off them */
      [].forEach.call(svg.querySelectorAll('text.isg-wl--cn,text.isg-wl--co,g.isg-wcn'), function (t) {
        var r = seat(t);
        if (r && getComputedStyle(t).visibility !== 'hidden') taken.push(r);
      });
      /* the large map has room: its borders are named before the lakes and roads, which have many places to stand */
      if (svg.__isgBig) { borderNames(); counties(); zipLines(); yield; }
      function borderNames() { Object.keys(held).forEach(function (q) { if (/^county /.test(q)) { put(q); put1[held[q].p.name1] = 1; posts.push([held[q].p.name1].concat(held[q].at)); } }); }
      var missed = [];
      /* rivers and creeks are drawn as thin lines: a name lies across one, its own aside, only when it has no other place */
      var flows = (map.st || []).concat((map.cl || []).filter(function (c) { return c[1]; }).map(function (c) { return ['', c[1]]; })).map(function (s) { return { name: s[0], pts: [].concat.apply([], rings(s[1]).map(function (l) { return dots(l.map(px), 4, true); })) }; }).concat([{ name: '', pts: dashes }]);
      function dry(name) { return isgSpots([[].concat.apply([], flows.filter(function (s) { return s.name !== name; }).map(function (s) { return s.pts; }))]); }
      /* other lakes: inside when it fits, else right beside their own shore and far from any other */
      var named = many ? crew.map(function (m) { return { name: m.name, rings: all(m.rings), own: true }; }) : [], every = named.concat(near);
      /* among several lakes, the ones between them are named before the ones at the edges */
      if (many && !into) { var bank = [].concat.apply([], mine).filter(function (p, i) { return i % 6 === 0; }); near.forEach(function (o) { o.far = Math.floor(Math.min.apply(0, [].concat.apply([], o.rings).filter(function (p, i) { return i % 4 === 0; }).map(function (p) { return bank.reduce(function (m, q) { return Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1])); }, 1e9); })) / 60); }); }
      every.forEach(function (o) { o.pts = [].concat.apply([], o.rings.map(function (r) { return dots(r, 5); })); o.seen = o.pts.filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; }); o.fills = into && !o.seen.length && isgWithin(o.rings, W, H)(W / 2, H / 2); });
      var shores = isgSpots(every.map(function (o) { return o.pts; }).concat(many ? [] : [[].concat.apply([], mine.map(function (r) { return dots(r, 5); }))]));
      yield;
      every.filter(function (o) { return o.name && (o.seen.length > 8 || o.fills); }).sort(function (a, b) { return (b.own ? 1 : 0) - (a.own ? 1 : 0) || (a.far || 0) - (b.far || 0) || b.seen.length - a.seen.length; }).forEach(function (o) {
          var no = every.indexOf(o); if (held['lake ' + no]) return put('lake ' + no);
          var forms = rowsOf(o.name), line = null, at = inside(o.rings, forms, 12, 3), me = every.indexOf(o), calm = dry(o.name), seen = isgSpots([o.seen]), c = mid(o.seen);
          if (!at && o.own) at = inside(o.rings, forms, 12, 1) || along(o.rings, forms, 12) || along(o.rings, forms, 10.5);
          /* only the page's own lake may be named across a border, when it has no other place */
          if (!at && o.own) { lax = true; at = inside(o.rings, forms, 12, 1) || along(o.rings, forms, 12) || along(o.rings, forms, 10.5); lax = false; }
          var wetName = !!at;
          /* clear of every creek first, its own included; over one only when nothing else is left */
          function beside(any) { [0, 1].forEach(function (tight) { if (!at) forms.forEach(function (rows, two) {
            var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.7, h = rows.length * 13.2;
            o.seen.forEach(function (q) { [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (d) {
              var x = q[0] + d[0] * (w / 2 + 5), y = q[1] + d[1] * (h / 2 + 5);
              if (!free(x, y, w, h) || edge(x, y, w, h).some(function (p) { return wet(p[0], p[1]); }) || paved(x, y, w + 6, h + 6, 1) < 1) return;
              var gap = seen(x, y, w, h, 13);
              if (gap < 3 || gap > 12) return;
              var far = shores(x, y, w, h, 30, me);
              if (far < gap * 2 + (tight ? 1 : 4) || (!any && (creek(x, y, w + 2, h + 2) || calm(x, y, w + 2, h + 2, 1) < 1))) return;
              var score = 30 - gap - Math.abs(d[0] ? y - c[1] : x - c[0]) * .4 + (d[1] ? 4 : 0) - (two ? 4 : 0) - (calm(x, y, w + 2, h + 2, 1) < 1 ? 60 : 0);
              if (!at || score > at.score) at = { rows: rows, x: x, y: y, w: w, h: h, score: score };
            }); });
          }); }); }
          beside(false); beside(true);
          if (!at) { at = inside(o.rings, forms, 12, 1); wetName = !!at; }
          /* a small lake hemmed in by roads: its name stands in the nearest open land, tied to the lake by a thin line, like a road's */
          /* zoomed in, a lake that only shows a corner takes no line */
          if (!at && !svg.__isgBig && !vast && !(into && o.rings.some(function (r) { return r.some(function (p) { return p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H; }); }))) {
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
              line = tie(at.tie, [at.x, at.y]);
              for (var t = 0; t <= 1; t += .1) { var lx = at.tie[0][0] + (at.tie[1][0] - at.tie[0][0]) * t, ly = at.tie[0][1] + (at.tie[1][1] - at.tie[0][1]) * t; taken.push([lx - 2, ly - 2, lx + 2, ly + 2]); }
            }
          }
          if (!at) missed.push(o.name);
          if (!at) return;
          var how = { fill: o.own && wetName ? '#fff' : '#0C0F24', 'class': o.own && wetName ? 'isg-wln' : 'isg-wnb', 'font-weight': o.own ? 700 : 400 }, label = write(at.rows, at.x, at.y, at.size || 12, how);
          if (at.turn) label.setAttribute('transform', 'rotate(' + at.turn + ' ' + label.getAttribute('x') + ' ' + label.getAttribute('y') + ')');
          pin(label, { key: 'lake ' + no, kind: 'lake', no: no, within: wetName, at: [at.x, at.y], a: wetName ? [at.x, at.y] : line ? at.tie[0] : nearest(o.seen, at.x, at.y) || [at.x, at.y], w: at.w, h: at.h, turn: at.turn || 0, rows: at.rows, size: at.size || 12, attrs: how, cells: strip(at.x, at.y, isgWide(at.rows, at.size || 12) + 4, at.turn || 0, at.rows.length), tie: line && at.tie, line: line });
          taken.push([at.x - at.w / 2, at.y - at.h / 2, at.x + at.w / 2, at.y + at.h / 2]);
        });
      /* roads: every one drawn is named, by the same rules as the listing map; a road is never dropped for want of room */
      var cut = into ? {} : null, list = [].concat.apply([], roads.map(function (r) {
        var p = r.p.map(px);
        if (into && p.some(function (q) { return q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H; })) cut[r.name] = 1;
        /* one whose name stands only keeps the others off */
        if (held['road ' + r.name] || held['road ' + r.name.replace(/^[NSEW] /, '')]) { if (Z) Z.then.push(function () { r.pen.style.display = ''; }); return runs(p).map(function (l) { return { name: '', big: 1, lots: 0, p: l }; }); }
        return runs(p).map(function (l) { return { name: r.name, big: 0, lots: r.lots, p: l, pen: r.pen }; });
      }));
      /* highways carry a badge; here they only keep names and lines off them */
      badges.forEach(function (g) { g.line.forEach(function (l) { runs(l.map(px)).forEach(function (p) { list.push({ name: '', big: 1, lots: 0, p: p }); }); }); });
      yield;
      var got = yield* isgRoadSteps(list, { noLine: svg.__isgBig || vast, cut: cut, size: type, box: [4, 4, W - 4, H - 4], walls: taken.map(function (r) { return [r[0] - 3, r[1] - 4, r[2] + 3, r[3] + 4]; }), shore: [].concat.apply([], mine.map(function (r) { return dots(r, 4); })), reach: 0, every: true, filled: true, rule: borders.concat(dashes), spots: spots.map(function (b) { return px(mid(b)); }), max: 99, stretch: [],
        wet: mineWet, over: nearWet,
        banks: [].concat.apply([], near.concat(flows).map(function (o) { return o.pts; })) });
      /* the large map has no lines from a name to its road (Alex 2026-12-25, in full screen on his phone: "It looks like a bunch of static arcs like they're constantly moving";
         "You just don't show the name of the road until you zoom in just like Google maps"): every road is drawn, and its name comes in once it fits there */
      var out = svg.__isgBig || vast ? [] : isgLeaveOut(list, got.scraps.filter(function (n) { return !(cut && cut[n]); }));
      function pens() { list.forEach(function (r) { if (r.pen) r.pen.style.display = r.name && out.indexOf(r.name) >= 0 ? 'none' : ''; }); }
      if (Z) Z.then.push(pens); else pens();
      got.forEach(function (n) {
        var a = n.line[0], z = n.line[1], x = (a[0] + z[0]) / 2, y = (a[1] + z[1]) / 2;
        var line = n.tie ? tie(n.tie, [x, y]) : null, t, turn = 0, how = { fill: wet(x, y) ? '#33343f' : '#686672', 'class': 'isg-wrn' }, size = n.size || type, end = n.tie && (Math.hypot(n.tie[0][0] - x, n.tie[0][1] - y) > Math.hypot(n.tie[1][0] - x, n.tie[1][1] - y) ? n.tie[0] : n.tie[1]);
        if (n.path) { var m = n.cells[n.cells.length >> 1]; x = m[0]; y = m[1]; t = onRoad(n.name, n.path, n.size, m); }
        else {
          t = write(n.rows || [n.name], x, y, size, how); turn = (Math.atan2(z[1] - a[1], z[0] - a[0]) * 180 / Math.PI).toFixed(1);
          t.setAttribute('transform', 'rotate(' + turn + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')');
        }
        if (!svg.__isgBig) return;
        var road = roads.filter(function (r) { return r.name === n.name || r.name.replace(/^[NSEW] /, '') === n.name; });
        pin(t, { key: 'road ' + n.name, kind: 'road', road: n.name, on: !!(n.path || n.on), afloat: n.cells.some(function (q) { return wet(q[0], q[1]); }), at: [x, y], a: n.path || n.on ? [x, y] : line ? end : nearest([].concat.apply([], road.map(function (r) { return dots(r.p.map(px), 4, true); })), x, y) || [x, y],
          turn: +turn, rows: n.rows || [n.name], size: size, attrs: how, cells: n.cells, skip: n.path ? 3 : 2, path: n.path, tie: line && n.tie, line: line });
      });
      Object.keys(held).forEach(function (q) { if (/^road /.test(q)) put(q); });
      var lone = counties(); if (!svg.__isgBig) zipLines();
      if (Z) return 0;
      svg.setAttribute('data-lone', lone.join(', '));
      svg.setAttribute('data-bare', got.bare.concat(missed, lost).join(', '));
      /* a county that would not fit on an empty map is only a sliver of this view, and is let go */
      var slim = lone.length ? countyNames({ map: map, px: px, W: W, H: H, taken: [], own: mineWet, near: nearWet, only: lone, put: function () {} }) : [];
      return got.bare.length * 2 + missed.length + lost.length + (lone.length - slim.length) * 40;
    }
  }
  /* a lake page with no depth map yet, or no roads: the homes stand on the page's own map, clear of its names and signs */
  function plain(svg, map, homes) {
    var lastW = 0, lastV = '', n = 0, names = null, wasW = 0, wasH = 0, wasT = -1;
    return function (done) { counties(); put(); if (typeof done === 'function') done(); };
    /* placed on the view at rest only: a pinch zoom scales them where they stand */
    function counties() {
      var b = svg.getBoundingClientRect(), m = svg.getScreenCTM(), reset = svg.parentNode.querySelector('.isg-wi__reset'), towns = svg.querySelectorAll('text.isg-wl--zn').length;
      if (b.width < 100 || !m || !(map.cl || []).some(function (c) { return c[1]; }) || (reset && reset.style.display !== 'none') || (Math.abs(b.width - wasW) < 2 && Math.abs(b.height - wasH) < 2 && towns === wasT)) return;
      wasW = b.width; wasH = b.height; wasT = towns;
      [].forEach.call(svg.querySelectorAll('g.isg-wcn'), function (g) { g.remove(); });
      if (!names) names = el('g', { 'pointer-events': 'none' }, svg);
      names.textContent = '';
      if (window.ISG && ISG.water && ISG.water.labels) ISG.water.labels();
      function px(p) { return [p[0] * m.a + m.e - b.left, p[1] * m.d + m.f - b.top]; }
      function on(list, at) { return isgWithin([].concat.apply([], list.map(function (o) { return rings(o[at]); })).map(function (r) { return r.map(px); }), b.width, b.height); }
      var lone = countyNames({ map: map, px: px, W: b.width, H: b.height, own: on(map.mb, 3), near: on(map.ow, 2),
        taken: [].map.call(svg.querySelectorAll('text, g.isg-wb'), function (t) { var r = t.getBoundingClientRect(); return [r.left - b.left, r.top - b.top, r.right - b.left, r.bottom - b.top]; }).filter(function (r) { return r[2] > r[0]; }),
        put: function (rows, x, y, turn) {
          var X = (x + b.left - m.e) / m.a, Y = (y + b.top - m.f) / m.d, t = el('text', { x: X, y: Y, 'text-anchor': 'middle', 'font-family': 'Roboto, sans-serif', 'font-size': 10.5 / m.a, fill: '#686672', 'letter-spacing': '.14em', 'class': 'isg-wnc' }, names);
          rows.forEach(function (r, i) { el('tspan', { x: X, dy: (i ? 1.1 : .35 - (rows.length - 1) * .55) + 'em' }, t).textContent = r; });
          t.__isgb = [10.5 / m.a, 0];
          if (turn) t.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + X + ' ' + Y + ')');
        } });
      svg.setAttribute('data-lone', lone.join(', '));
    }
    function put() {
      var b = svg.getBoundingClientRect(), m = svg.getScreenCTM(), v = svg.getAttribute('viewBox');
      if (b.width < 100 || !m || !homes.list.length || (Math.abs(b.width - lastW) < 2 && v === lastV && n === homes.list.length)) return;
      lastW = b.width; lastV = v; n = homes.list.length;
      function px(p) { return [p[0] * m.a + m.e - b.left, p[1] * m.d + m.f - b.top]; }
      var wet = isgWithin([].concat.apply([], map.mb.map(function (o) { return rings(o[3]); }).concat(map.ow.map(function (o) { return rings(o[2]); }))).map(function (r) { return r.map(px); }), b.width, b.height);
      var taken = [].filter.call(svg.querySelectorAll('text, g.isg-wb'), function (t) { return getComputedStyle(t).visibility !== 'hidden'; }).map(function (t) { var r = t.getBoundingClientRect(); return [r.left - b.left, r.top - b.top, r.right - b.left, r.bottom - b.top]; }).filter(function (r) { return r[2] > r[0]; });
      homes.seat(px, b.width, b.height, { taken: taken, wet: function () { return false; }, own: wet }); homes.draw();
    }
  }
  function draw(svg, map, lakes, chain, homes) {
    var set = chain ? around(svg, map, [chain], true, homes) : lakes.some(function (d) { return d.road; }) ? around(svg, map, lakes, false, homes) : plain(svg, map, homes);
    set();
    var pj = map.pj, box = svg.parentNode, all = [], lines = [], walls = [], id = 'isg-wdm';
    lakes.forEach(function (d) { d.lines.forEach(function (l) { if (all.indexOf(l[0]) < 0) all.push(l[0]); }); });
    all.sort(function (a, b) { return a - b; });
    var g = el('g', { 'class': 'isg-wdl', 'pointer-events': 'none' }), mask = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -4000, y: -4000, width: 12000, height: 12000 }, g);
    /* The map on the page shades its lakes, light at the shore and darker with every line, and the dashed lines and numbers come in on the large
       map (Alex 2026-12-24, on the Pike chain: "the bathymetry just looks bad ... It's all too small"; the same evening, for single lakes too: "I thought you
       were going to make all area guide lake pages look like this"), at every screen size (2026-12-25, on his phone: "Totally unupgraded"). On a phone the lines
       and numbers come in once the map is pinched larger. A lake with no survey has nothing to shade */
    var soft = all.length > 0, tint = null, shapes = [], specks = [];
    if (lakes.some(function (d) { return d.far; })) {
      specks = [].filter.call(svg.querySelectorAll('.isg-wmap__ow'), function (e) { return !e.closest('a'); }).map(function (e) { return [e, rings(e.getAttribute('d')).reduce(function (n, r) { return n + size2(r)[0]; }, 0)]; });
      /* its creeks are as pale as the lakes they join, and thin: drawn darker than both, they were the loudest thing on the map */
      var flow = svg.__isgFlow, ponds = svg.querySelectorAll('.isg-wmap__ow'), end = ponds[ponds.length - 1];
      if (flow) {
        flow.setAttribute('stroke', '#afb0b5'); flow.setAttribute('stroke-opacity', '1'); flow.setAttribute('pointer-events', 'none'); flow.style.cssText = 'stroke-width:1.5px;vector-effect:non-scaling-stroke';
        if (end) { while (end.parentNode !== svg) end = end.parentNode; svg.insertBefore(flow, end.nextSibling); }
      }
      /* the Area Map takes the true water from here (area-map.js) */
      svg.__isgWater = { lakes: lakes.filter(function (d) { return d.far; }).map(function (d) { return rings2(d); }), others: map.ow.map(function (o) { return rings(o[2]); }), rivers: map.st.filter(function (s) { return /river$/i.test(s[0]); }).map(function (s) { return rings(s[1]); }), size: [map.W, map.HH] };
    }
    /* a very large lake with many arms has a calmer shape for the view of the whole of it (far.py) */
    function shape(d, m, steps, edge, bands, hole) {
      var face = svg.querySelector('path[data-wb="' + m[1] + '"]'), calm = [flat(d, d.far.shore)].concat(steps.map(function (v) { return flat(d, d.far.lines.filter(function (l) { return l[0] === v; }).map(function (l) { return l[1]; })); }));
      if (face) shapes.push({ m: d.far.m, face: face, set: function (far) {
        var e = far ? calm : edge;
        [face, hole].forEach(function (p) { if (p) p.setAttribute('d', e[0]); });
        bands.forEach(function (p, i) { p.setAttribute('d', e[i] + e[i + 1]); });
      } });
    }
    function rings2(d) { return d.far.shore.map(function (r) { for (var i = 0, p = []; i < r.length; i += 2) p.push([r[i], r[i + 1]]); return ring(d, p, pj); }); }
    function flat(d, rs) { return rs.map(function (r) { for (var i = 0, o = 'M'; i < r.length; i += 2) o += (i ? 'L' : '') + ((d.at[0] + r[i] - pj[0]) * pj[2]).toFixed(1) + ' ' + ((pj[1] - d.at[1] + r[i + 1]) * pj[2]).toFixed(1); return o + 'Z'; }).join(''); }
    /* the shape for this distance; which one is on is read off the map itself, since a kept view puts its own back */
    function dress(k) {
      if (!shapes.length) return false;
      var far = 1 / (k * pj[2]) > shapes[0].m * .6;
      /* specks: ponds under 5 px across, and the buildings, wait for a closer view */
      specks.forEach(function (s) { s[0].style.display = far && s[1] * k * k < 25 ? 'none' : ''; });
      [].forEach.call(svg.querySelectorAll('.isg-wbd'), function (e) { e.style.display = far ? 'none' : ''; });
      if (shapes[0].face.getAttribute('data-far') !== String(+far)) { shapes.forEach(function (s) { s.set(far); }); shapes[0].face.setAttribute('data-far', +far); }
      /* its dashed lines and numbers wait until they have room, closer still */
      return 1 / (k * pj[2]) > shapes[0].m * .3;
    }
    if (soft) {
      var cp = el('clipPath', { id: id + '-c' }, g);
      map.mb.forEach(function (m) { el('path', { d: m[3], 'clip-rule': 'evenodd' }, cp); });
      tint = el('g', { 'class': 'isg-wds', 'clip-path': 'url(#' + id + '-c)' }, g);
      /* every lake's deepest water is the site's own navy, #0C0F24, and each step toward the shore is lighter (Alex 2026-12-24: "make sure that the starting color for
         the lake is 0c0f24"). Each band lies over the lake's own shape, which keeps its color, so a lake that opens a page still lights up under the mouse */
      map.mb.forEach(function (m) {
        var d = lakes.filter(function (d) { return String(d.wbic) === String(m[1]); })[0]; if (!d) return;
        var steps = all.filter(function (v) { return d.lines.some(function (l) { return l[0] === v; }); }), edge = [m[3]].concat(steps.map(function (v) {
          return d.lines.filter(function (l) { return l[0] === v; }).map(function (l) { return 'M' + ring(d, l[1], pj).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z'; }).join('');
        }));
        var bands = steps.map(function (v, i) { return el('path', { d: edge[i] + edge[i + 1], fill: '#8fa6e8', 'fill-opacity': +(.42 * (1 - i / steps.length)).toFixed(3), 'fill-rule': 'evenodd' }, tint); });
        if (d.far) shape(d, m, steps, edge, bands, cp.children[map.mb.indexOf(m)]);
      });
    }
    /* one with no survey has the shape too, with nothing to shade */
    if (!soft) lakes.forEach(function (d) { map.mb.forEach(function (m) { if (d.far && String(d.wbic) === String(m[1])) shape(d, m, [], [m[3]], [], null); }); });
    var pens = el('g', { mask: 'url(#' + id + ')', 'class': 'isg-wdp' }, g), nums = el('g', {}, g);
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
    function place() { set(number); }
    /* on a computer the map comes up once, finished */
    var up = false;
    function number() { write(); if (!up) { up = true; isgLakeShow(); } }
    function write() {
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
      var far = dress(k);
      thin(k);
      var lite = far || soft && !svg.__isgBig && !(set.ref && +svg.getAttribute('viewBox').split(' ')[2] < set.ref() * .9);
      pens.style.display = lite ? 'none' : '';
      var had = svg.__isgBig && !lite ? [].map.call(nums.children, function (t) { return t.__at; }).filter(Boolean) : [], shown = nums.children.length > 0;
      nums.textContent = ''; mask.textContent = '';
      el('rect', { x: -4000, y: -4000, width: 12000, height: 12000, fill: '#fff' }, mask);
      [].forEach.call(svg.querySelectorAll('text, g.isg-wb'), function (t) {
        if (t.closest('.isg-wgone')) return;
        var r = t.getBoundingClientRect(), c = getComputedStyle(t);
        if (r.width && c.visibility !== 'hidden' && c.display !== 'none') taken.push([r.left, r.top, r.right, r.bottom]);
        /* depth lines stop short of a lake's own name */
        if (r.width && t.classList.contains('isg-wln')) {
          var q = t.getBBox(), hole = el('rect', { x: q.x - 2 / k, y: q.y, width: q.width + 4 / k, height: q.height, fill: '#000' }, mask);
          if (t.getAttribute('transform')) hole.setAttribute('transform', t.getAttribute('transform'));
        }
      });
      [].forEach.call(box.querySelectorAll('.isg-whp'), function (t) { var r = t.getBoundingClientRect(); if (r.width) taken.push([r.left, r.top, r.right, r.bottom]); });
      var pts = lines.map(function (l) { return px(l.ring); }), shore = walls.map(function (w) { return px(w.ring); }), hw = size * .62, hh = size * .5;
      if (lite) return;
      /* free distance around a number's box */
      var round = lakes.map(function (d, lake) {
        return isgSpots(pts.map(function (p, n) { return !lines[n].off && lines[n].lake === lake ? p : []; }).concat([[].concat.apply([], shore.filter(function (w, n) { return walls[n].lake === lake; }))]));
      });
      var jobs = [];
      lakes.forEach(function (d, lake) { all.slice().reverse().forEach(function (v) { jobs.push([v, lake]); }); });
      jobs.forEach(function (job) {
        var v = job[0], best = null, stay = false;
        /* a number that still has room stays in its spot */
        had.forEach(function (q) { if (!best && q.v === v && q.lake === job[1] && !lines[q.n].off) test(lines[q.n], q.n, function (x, y) { return Math.hypot(x - q.at[0] * k - ctm.e, y - q.at[1] * k - ctm.f) < 3; }); });
        if (best && best.room >= 2) stay = true; else {
          best = null;
          lines.forEach(function (l, n) { test(l, n); });
        }
        function test(l, n, only) {
          if (l.off || l.depth !== v || l.lake !== job[1]) return;
          var me = pts[n], N = me.length;
          if (N * STEP < 34) return;
          for (var i = 0; i < N; i += only ? 1 : 2) {
            var x = me[i][0], y = me[i][1], room = 14;
            if (only && !only(x, y)) continue;
            if (x < b.left + 12 || x > b.right - 12 || y < b.top + 12 || y > b.bottom - 12) continue;
            for (var t = 0; t < taken.length && room > 0; t++) {
              var r = taken[t], d = Math.hypot(Math.max(0, r[0] - x - hw, x - hw - r[2]), Math.max(0, r[1] - y - hh, y - hh - r[3]));
              room = Math.min(room, d);
            }
            /* the lake's shore, its other lines, and this same line passing by again */
            if (room > 0) room = round[l.lake](x, y, 2 * hw, 2 * hh, room, n, function (j) { var a = Math.abs(i - j); return Math.min(a, N - a) * STEP > 26; });
            if (!best || room > best.room) best = { x: x, y: y, room: room, n: n };
          }
        }
        if (!best || best.room < 1) return;
        var X = (best.x - ctm.e) / k, Y = (best.y - ctm.f) / k, w = (hw + 1.5) / k, h = (hh + 1.5) / k;
        taken.push([best.x - hw - 6, best.y - hh - 6, best.x + hw + 6, best.y + hh + 6]);
        el('rect', { x: X - w, y: Y - h, width: 2 * w, height: 2 * h, fill: '#000' }, mask);
        var num = el('text', { x: X, y: Y + size * .36 / k, 'font-size': size / k, 'font-weight': 500, 'font-family': 'Roboto, sans-serif', fill: '#fff', 'text-anchor': 'middle', 'class': 'isg-wdn', 'data-w': svg.getAttribute('viewBox').split(' ')[2] }, nums);
        num.textContent = v; num.__at = { v: v, lake: job[1], n: best.n, at: [X, Y] };
        if (svg.__isgBig && shown && !stay && num.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) num.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
      });
    }
    /* what the layout depends on: the same picture as last time is left as it is, since placing every name again costs a slow computer up to a second */
    function look() {
      var b = svg.getBoundingClientRect(), n = [svg.getAttribute('viewBox'), Math.round(b.width), Math.round(b.height), document.fonts ? document.fonts.status : ''];
      [].forEach.call(svg.querySelectorAll('text, g.isg-wb'), function (t) { if (t.parentNode === nums || t.closest('.isg-wgone')) return; var r = t.getBoundingClientRect(); n.push(Math.round(r.left - b.left), Math.round(r.top - b.top), Math.round(r.width), t.style.visibility + t.style.display); });
      [].forEach.call(box.querySelectorAll('.isg-whp'), function (t) { n.push(t.textContent); });
      return n.join();
    }
    var due = 0, seen = '';
    function again() { if (svg.__isgHold || look() === seen) return; if (svg.__isgBig) place(); else softly(place); seen = look(); }
    function soon() { clearTimeout(due); due = setTimeout(again, 150); }
    place(); seen = look();
    /* the page finishes its names and crop a little later; a zoom or a new crop changes the view box */
    [600, 1500, 3500, 6000, 10000].forEach(function (t) { setTimeout(again, t); });
    homes.ready.then(function () { place(); seen = look(); });
    /* depth lines and numbers the small map leaves out come in softly */
    function come() { if (svg.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) [pens, nums].forEach(function (g) { g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease' }); }); }
    function softly(draw, first) { var hid = pens.style.display === 'none'; draw(); if (hid) come(); else if (first && nums.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) nums.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); }
    /* the large map on computers (lake-big.js) */
    if (set.view) isgLakeBig(svg, {
      keep: function () { var k = set.keep(); if (k) k.seen = seen; return k; }, back: function (k) { set.back(k); seen = k.seen; }, fresh: set.fresh, ref: set.ref, drop: set.drop,
      near: function (v, then, whole) { set.near(v, then, whole); }, numbers: function (first) { softly(number, first); seen = look(); }, home: function (k, then) { var hid = pens.style.display === 'none'; set.home(k, function (old) { then(old); if (hid) come(); seen = k.seen; }); },
      pin: homes.pin, shut: homes.shut, homes: homes,
      name: ((document.querySelector('#isg-sec-hero h1') || {}).textContent || map.mb[0][0]).trim(), view: set.view, span: set.span, wide: set.wide, prices: function () { return homes.at; }, relay: function (done) { set(function () { if (look() !== seen) { number(); seen = look(); } done(); }); } });
    new MutationObserver(soon).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
    if (window.ResizeObserver) new ResizeObserver(soon).observe(box);
  }
  function wait(n) {
    var W = window.ISG && window.ISG.water, rec = W && W.rec, svg = document.querySelector('.isg-wmap__svg');
    if (!rec || !rec.map || !rec.map.pj || !svg || !svg.querySelector('.isg-wmap__mb')) { if (n) setTimeout(function () { wait(n - 1); }, 50); return; }
    if (svg.querySelector('.isg-wdl')) return;
    isgLakeVeil();
    var whole = null, homes = isgLakeHomes(svg, rec.map, wtm);
    /* the loading icon keeps the map's space, so the map waits for late prices: coming in after the map, they dropped in on it and moved a road name (2026-12-24) */
    var soon = Promise.race([homes.ready, new Promise(function (go) { setTimeout(go, window.ISG_WAIT ? 5000 : 2500); })]);
    var look = document.createElement('style'); look.id = 'isg-homes-css'; look.textContent = HOMECSS; document.head.appendChild(look);
    isgLakeArea(svg, rec.map, wtm);
    /* the index lists lakes with depth lines only; a lake with no survey still has a file here, with its roads and buildings (2026-12-24) */
    (chain ? get('chain-' + chain + '.json') : Promise.resolve(null)).then(function (c) { whole = c; return get('index.json'); }).then(function (ix) {
      return Promise.all(rec.map.mb.map(function (m) { return String(m[1]); }).filter(function (k, i, a) { return (!chain || ix && ix[k]) && a.indexOf(k) === i; })
        .map(function (k) { return get(k + '.json'); }));
    }).then(function (d) {
      /* phones: the map's height is settled now, before the wait for homes and town names, so a slow phone never shows the page and then grows the map (2026-12-24) */
      var got = d.filter(Boolean);
      if (got.length && (chain ? whole : got.some(function (x) { return x.road; }))) svg.__isgLeast = least(rec.map, !!chain);
      svg.__isgSized = 1;
      return soon.then(function () { return d; });
    }).then(function (d) {
      /* the page picks the place for its town names from the map as it stands: they go on before the depth map changes the view, or they land in odd places */
      /* many lakes have no town name in view: once the page has been through its list there is nothing left to wait for (it cost 1.2 s, 2026-12-24) */
      return new Promise(function (go) {
        var asked = false, over = false;
        (function named(n) {
          if (W.__tw && !asked && window.ISG.mapData) { asked = true; window.ISG.mapData(function () { over = true; }); }
          if (n < 1 || over || svg.querySelector('text.isg-wl--zn')) go(d); else setTimeout(function () { named(n - 1); }, 40);
        })(30);
      });
    }).then(function (d) {
      d = d.filter(Boolean);
      if (svg.querySelector('.isg-wdl')) return;
      isgCleanBase(svg, rec.map, whole ? [whole].concat(d) : d);
      if (!d.length || (chain && !whole)) {
        var put = plain(svg, rec.map, homes); homes.ready.then(put); new MutationObserver(put).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
        [0, 600, 1500, 3500, 6000, 10000].forEach(function (t) { setTimeout(put, t); }); setTimeout(isgLakeShow, 0); window.addEventListener('resize', function () { setTimeout(put, 200); }); return;
      }
      /* the map shows itself once its names stand; the timer is only for a drawing that never gets there */
      function go() { setTimeout(isgLakeShow, 8000); draw(svg, rec.map, d, whole, homes); }
      /* the page has just come up: let the visitor's first picture of it land before the names are worked out, which holds a slow phone still for up to a second */
      function held() { return document.documentElement.classList.contains('isg-area-hold'); }
      function soft() { requestAnimationFrame(function () { requestAnimationFrame(function () { setTimeout(go, 0); }); }); }
      /* the words never wait for the map (Alex 2026-12-24): the page shows first, the loading icon keeps the map's space, then the names are worked out */
      if (document.hidden) go();
      else (function out(n) { if (held() && n) setTimeout(function () { out(n - 1); }, 50); else soft(); })(80);
    });
  }
  wait(400);
  isgSteadyCounty();
}

/* On computers the site keeps everything in the map's place hidden until the listings map has its homes and has stood still, up to 12 seconds.
   That map lies unseen under the lake map, and a lake with no homes for sale always waited the full 12 (Alex 2026-12-23: "the load times on these
   lake maps are insanely long"). The lake map shows as soon as it is drawn. */
function isgLakeShow() {
  var box = document.querySelector('.isg-sec-hero .isg-heromap'), lake = box && box.querySelector('.isg-wmap');
  if (!lake) return;
  box.__isgShown = true;
  if ((box.classList.contains('isg-hmw') || box.classList.contains('isg-lkv')) && lake.animate) {
    /* the street map underneath stays out of sight until the lake map covers it, or it shows through the fade */
    box.classList.add('isg-lkf'); setTimeout(function () { box.classList.remove('isg-lkf'); }, 400);
    lake.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' });
  }
  box.classList.remove('isg-hmw', 'isg-lkv');
  /* the site's own timer adds the class once, when it first finds the map */
  setTimeout(function () { box.classList.remove('isg-hmw'); }, 200);
}
/* The site's own hold (computers) ends as soon as the street map underneath has its homes, which can be before the lake map is finished. The plain map then showed,
   and changed to the finished one with a zoom and a fade (Alex 2026-12-24, Lake Millicent: "looks bad"). So the lake map has its own hold, ended only by isgLakeShow. */
function isgLakeVeil() {
  var box = document.querySelector('.isg-sec-hero .isg-heromap'), css = document.createElement('style');
  css.id = 'isg-lakeveil-css';
  css.textContent = '.isg-heromap.isg-lkv>*:not(.isg-wait):not(.isg-wtabs){opacity:0!important;transition:none!important}.isg-heromap.isg-lkf>.isg-maplist-map{opacity:0!important;transition:none!important}' +
    /* a lake answers the mouse only when it opens a page (Alex 2026-12-24: "why the Lost Lake and Pike Lake tint when I hover over them when they're not clickable"); linked lakes sit inside an <a> */
    '.isg-wmap__svg>path.isg-wmap__ow{pointer-events:none}' +
    /* nor does the page's own lake, which opens nothing (Alex 2026-12-24: "i see no reason why the subject lake needs to highlight on hover") */
    '.isg-wmap__svg>path.isg-wmap__mb{pointer-events:none}';
  document.head.appendChild(css);
  if (!box) return;
  box.classList.add('isg-lkv'); window.ISG_LAKE_BUSY = 1; /* read by the loading icon's own limit as well (src/wait) */
  /* the box stands at its final size meanwhile, with the ISG grid loading icon in it (Alex 2026-12-24); src/wait */
  if (window.ISG_WAIT) window.ISG_WAIT.on(box);
  /* a missing lake file ends the wait at once (above); a slow phone gets the time it needs, up to 40 s,
     or its half-made map shows and then changes (seen on the Pike Chain on Google's slow phone, 2026-12-24) */
  setTimeout(function late(n) { if (!box.classList.contains('isg-lkv')) return; if (window.ISG_LAKE_BUSY && n !== 0) return setTimeout(function () { late((n || 30) - 1); }, 1000); isgLakeShow(); }, window.ISG_WAIT ? 12000 : 8000);
}

/* Phones: two of the site's scripts take turns on the county line over the lake's name, one writing it on one line and one letting it wrap, and the whole page
   moved up and down with it while loading. The header block sizes the line to fit beside the logo square, so one line is held. */
function isgSteadyCounty() {
  (function look(n) {
    var line = document.querySelector('#isg-sec-hero .isg-kicker');
    if (!line) { if (n) setTimeout(function () { look(n - 1); }, 50); return; }
    var told = 0;
    function hold() {
      if (window.innerWidth > 767 || !document.documentElement.classList.contains('isg-aph')) return;
      if (line.style.getPropertyValue('white-space') !== 'nowrap' || !line.style.getPropertyPriority('white-space')) line.style.setProperty('white-space', 'nowrap', 'important');
      /* sized while it still wrapped, the line can be too long for one: the header lays itself out again at once, not seconds later in front of the visitor */
      if (told === window.innerWidth || !window.ISG_APH || !window.ISG_APH.lay) return;
      told = window.innerWidth; window.ISG_APH.lay();
      var r = document.createRange(); r.selectNodeContents(line);
      if (r.getBoundingClientRect().right > document.documentElement.clientWidth) told = 0;
    }
    window.addEventListener('resize', hold);
    hold(); new MutationObserver(hold).observe(line, { attributes: true, attributeFilter: ['style'] });
  })(400);
}

/* A lake on a chain that has its own page links up to it, right under the lake's name.
   Two lakes that share a page are not a chain: each already links the other on its own map, so neither gets the line (Alex 2026-12-23). */
function isgChainLink(id) {
  var c = CHAINS.filter(function (c) { return /chain/i.test(c[0]) && c[2].indexOf(id) >= 0; })[0];
  function put() {
    var h = document.querySelector('h1.cb-title'), box = h && h.closest('.cbl__widget');
    if (!box || document.querySelector('.isg-upchain')) return;
    var p = document.createElement('p'), a = document.createElement('a');
    p.className = 'isg-upchain';
    p.style.cssText = 'margin:0 0 14px;font:400 16px/24px Roboto,sans-serif;color:#111';
    a.href = c[1]; a.textContent = c[0]; a.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px';
    p.appendChild(document.createTextNode('Part of the '));
    p.appendChild(a);
    box.parentNode.insertBefore(p, box.nextSibling);
  }
  /* the page hold (src/area-hold) waits for this line, or its words would show and then move down */
  function done() { if (c) put(); window.__isgLakeTop = 1; document.dispatchEvent(new Event('isg-lake-top')); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', done); else done();
}

/* a copy of a map keeps its own clips and masks: with the same ids twice on a page, Safari may lose the depths of the one that stays */
function isgOwnIds(copy) {
  [].forEach.call(copy.querySelectorAll('[id]'), function (e) { var old = 'url(#' + e.id + ')'; e.id += '-still'; [].forEach.call(copy.querySelectorAll('[mask],[clip-path],[fill]'), function (u) { ['mask', 'clip-path', 'fill'].forEach(function (k) { if (u.getAttribute(k) === old) u.setAttribute(k, 'url(#' + e.id + ')'); }); }); });
}
