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
  /* a home the listing service places miles from its own road: the lake file says where it stands (put: [[number, street, x, y]]) */
  (data.put || []).forEach(function (p) { if (home && String(address || '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').indexOf(p[0] + ' ' + p[1] + ' ') === 0) home = [p[2], p[3]]; });
  /* a very large, many-armed lake is only ever seen whole here: the calm outline made for that distance (far.py) and two of its depths, or its lines merge into a black tangle. Black and white linework like every listing map, never shaded (Alex 2026-12-27) */
  var CALM = data.far && data.far.shore.length ? 1 : 0;
  if (CALM) {
    var ring = function (f) { var r = []; for (var i = 0; i < f.length; i += 2) r.push([f[i], f[i + 1]]); return r; };
    data = Object.assign({}, data, { shore: data.far.shore.map(ring), lines: data.far.lines.filter(function (l) { return l[0] === 10 || l[0] === 20; }).map(function (l) { return [l[0], ring(l[1])]; }), open: [], bld: [] });
  }
  /* surveys differ in line spacing, so a pattern belongs to a line's place (shallowest first), never to a depth */
  /* never a solid one: only the shoreline is solid */
  var STYLE = CALM ? [['4 2.4', .9], ['0.1 3.4', 1.6]] : [['11 4', 1.1], ['5 3', 1.2], ['2 2.5', 1.4], ['0.1 4.5', 2.2], ['9 3 1.5 3', 1.3]];
  var DEPTHS = data.lines.map(function (l) { return l[0]; }).sort(function (a, b) { return a - b; })
    .filter(function (d, i, a) { return !i || d !== a[i - 1]; });
  var GAP = 14, EDGE = 3, RIM = 30,   /* land shown above and below a lake that fills the height of the facts */
     LAND = data.land || [];
  /* room each marker needs around its point, px: left, top, right, bottom. The pin stands on its point. */
  var PIN = [14, 38, 14, 3], BADGE = [10, 10, 10, 10];
  var marks = LAND.map(function (p) { return [p, BADGE]; });
  if (home) marks.push([home, PIN]);
  /* the property's own road, and the stretch of it nearest the property: the map always has room for both */
  var OWN = isgOwnRoad((data.road || []).filter(function (r) { return data.city || !r[4]; }), address), stretch = [], WAY = OWN && data.way && data.way[OWN] || [],
    ROADS = (data.road || []).filter(function (r) { return r[0] === OWN && (OWN || !data.city) || !r[4] && (r[1] || r[3] > 1); })
      .concat(WAY.map(function (p) { return ['', 0, p, 0]; }));   /* r[4]: on Lake Superior a highway that is neither a main road nor a way to the lake (superior-roads.py); on other lakes a far piece, drawn only as a join (roads4.py) */
  /* no road is an island: the real roads that join a shown one to the rest are drawn too, and one that nothing reaches is left out. win: the piece of land the map shows */
  var SHOWN = ROADS, NET = data.city ? null : isgWhole(data.road || [], SHOWN);
  function whole(win) {
    if (data.city) return;
    var net = NET(win);
    ROADS = SHOWN.filter(function (r) { return net.loose.indexOf(r) < 0; }).concat(net.link.map(function (r) { return ['', r[1], r[2], 0, 0, r[0] || ' ']; }));   /* r[5]: a joining stretch and its name */
  }
  if (home && OWN) stretch = nearestStretch(data.road.filter(function (r) { return r[0] === OWN; }), home, 160, 700);
  var HANG = [];
  var stay = marks.concat(stretch.map(function (p) { return [p, [18, 26, 18, 18]]; }));
  /* when its name finds no room, the map is laid out again with room kept above, below or beside that stretch, one after the other */
  var WIDE = OWN.length * 6.6 + 22, ROOMS = stretch.length ? [null, [18, 46, 18, 18], [18, 26, 18, 40], [18, 26, WIDE, 18], [WIDE, 26, 18, 18]] : [null],
    SKIRTS = [[0, 0, 84, 50], [0, 0, 0, 44], [0, 60, 0, 60], [0, 0, 60, 0], [40, 30, 60, 60]];

  function wayIn() {
    if (!home || !data.city) return [];
    function off(p, i) { return Math.hypot(p[i] - home[0], p[i + 1] - home[1]); }
    var p = WAY.slice().sort(function (a, b) { return Math.min(off(a, 0), off(a, a.length - 2)) - Math.min(off(b, 0), off(b, b.length - 2)); })[0] || [], out = [];
    /* its road is not known: the highway nearest the home */
    if (!p.length) p = [].concat.apply([], nearestStretch(ROADS.filter(function (r) { return /^(US )?Hwy /.test(r[0]); }), home, 160, 1e9));
    for (var i = 0; i < p.length; i += 2) out.push([[p[i], p[i + 1]], [18, 12, 18, 26]]);
    /* a highway miles inland would leave the shore too small to read: there the road runs off the edge of the map */
    var far = out.reduce(function (m, q) { return Math.max(m, x0 - q[0][0], q[0][0] - x1, y0 - q[0][1], q[0][1] - y1); }, 0);
    return far > .35 * Math.max(x1 - x0, y1 - y0) ? [] : out;
  }

  function style(d) {
    var st = STYLE[DEPTHS.indexOf(d) % STYLE.length];
    return { 'stroke-width': st[1], 'stroke-dasharray': st[0], 'stroke-linecap': st[0].indexOf('0.1 ') === 0 ? 'round' : 'butt' };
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
  function dense(r, step, cut) {   /* cut: a line that runs off the map, so its two ends are not joined */
    var out = [];
    r.forEach(function (p, i) {
      if (cut && i === r.length - 1) { out.push(p); return; }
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
  /* Lake Superior: how the home's road reaches the highway stays in the picture, so no road there hangs loose (superior-links.py) */
  var LINK = wayIn();
  if (data.city) HANG = signRoom();
  stay = HANG.concat(LINK, stay);
  stay.forEach(function (m) { var p = m[0]; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  var LW = x1 - x0, LH = y1 - y0;
  /* Lake Superior: land kept free for highway signs. One that only just enters the map hangs from the road it leaves; one that joins two towns stands midway between them, off the shore */
  function signRoom() {
    var out = [], runs = {}, towns = data.city.filter(function (c) { return c[0] > x0 && c[0] < x1 && c[1] > y0 - 500 && c[1] < y1 + 500; });
    function wet(x, y) { return water.some(function (r) { return inside([x, y], r); }) && !islands.some(function (r) { return inside([x, y], r); }); }
    ROADS.forEach(function (r) { if (/^(US )?Hwy /.test(r[0])) (runs[r[0]] = runs[r[0]] || []).push(r[2]); });
    Object.keys(runs).forEach(function (k) {
      var pts = [], p = runs[k][0], n = p.length, best = null;
      if (runs[k].length === 1 && Math.hypot(p[0] - p[n - 2], p[1] - p[n - 1]) < 2500) { out.push([p[1] < p[n - 1] ? [p[0], p[1]] : [p[n - 2], p[n - 1]], [20, 0, 20, 46], k]); return; }
      runs[k].forEach(function (p) { for (var i = 0; i < p.length; i += 2) pts.push([p[i], p[i + 1]]); });
      towns.forEach(function (a, i) { towns.slice(i + 1).forEach(function (b) {
        var d = Math.hypot(a[0] - b[0], a[1] - b[1]), far = home ? Math.hypot((a[0] + b[0]) / 2 - home[0], (a[1] + b[1]) / 2 - home[1]) : 0;
        if (![a, b].every(function (t) { return pts.some(function (q) { return Math.hypot(q[0] - t[0], q[1] - t[1]) < 1500; }); })) return;
        pts.forEach(function (q) {
          var m = Math.hypot(a[0] - q[0], a[1] - q[1]), o = Math.hypot(b[0] - q[0], b[1] - q[1]), v = Math.abs(m - o) / d + far / 1e5;
          if (m + o < d * 1.7 && (!best || v < best.v)) best = { v: v, q: q };
        });
      }); });
      if (!best) return;
      var q = best.q, west = wet(q[0] - 900, q[1]), east = wet(q[0] + 900, q[1]);
      if (west !== east) out.push([q, west ? [0, 12, 56, 12] : [56, 12, 0, 12], k]);
    });
    return out;
  }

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

  /* classified trout water: the river itself in a solid blue, darker for the better class; the class is always written beside it too */
  var TROUT = data.trout || [], TONE = { 0: '#0C0F24', 1: '#1F4A98', 2: '#3F79CB', 3: '#86B2E8' };

  host.classList.add('isg-dm');
  host.textContent = '';
  var frame = div('isg-dm-frame', host), title = div('isg-dm-title', frame);
  div('isg-dm-name', title, data.name);
  /* a river that is one trout class from end to end says so right under its name; the line itself stays plain */
  if (data.grade) div('isg-dm-grade', title, 'Class ' + data.grade + ' trout water');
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
  /* a class only a side stream has is written with that stream's name, or it reads as the river's own */
  function troutKey(k) {
    var all = TROUT.filter(function (t) { return t[0] === k; }), names = all.map(function (t) { return t[3]; }).filter(function (n, i, a) { return n && a.indexOf(n) === i; });
    if (all.some(function (t) { return t[2]; })) return 'Class ' + k + ' trout water';
    return names.length === 1 ? names[0] + ', Class ' + k + ' trout' : 'Side streams, Class ' + k + ' trout';
  }
  [1, 2, 3].forEach(function (k) { if (TROUT.some(function (t) { return t[0] === k; })) key(troutKey(k), function (g) { el('path', { d: 'M0 10H26', fill: 'none', stroke: TONE[k], 'stroke-width': 6 }, g); }, 20); });
  if (!who.firstChild) who.remove();
  DEPTHS.forEach(function (d) {
    key(d + ' ft', function (g) { el('path', Object.assign({ d: 'M1 7H25', stroke: '#000' }, style(d)), g); });
  });
  /* the deepest point is a row in the lake facts; a lake without facts yet has it under its depth lines */
  var facts = (data.info || []).map(function (g) {
    return g[0] === 'The lake' && !data.city ? [g[0], [].concat(g[1].slice(0, 1), [['Max depth', data.max + ' ft']], g[1].slice(1))].concat(g.slice(2)) : g;
  });
  if (!facts.length && !data.river) div('isg-dm-key', deep, 'Deepest point ' + data.max + ' ft');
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
  var svg = null, drawn = null, most = 1e9, SIZES = {}, drawnAt = 0, firstAt = 0, lastW = 0, nameBoxes = [], isleBoxes = [], written = [], unnamed = [];
  var next = (data.next || []).map(function (n) {
    for (var i = 0, p = []; i < n[2].length; i += 2) p.push([n[2][i], n[2][i + 1]]);
    return { name: n[0], page: n[1], ring: p, open: n[3] };
  });

  /* outline points used for the room test, thinned to what a screen can show */
  var hull;
  /* land kept clear past the lake's farthest points, px: left, top, right, bottom, so short roads close to the shore have room for their names */
  function keepRoom(pad, skirt) {
    if (pad) stay = HANG.concat(marks, LINK, stretch.map(function (p, i) { return [p, i === stretch.length >> 1 ? pad : [18, 26, 18, 18]]; }));
    else stay = HANG.concat(marks, LINK, stretch.map(function (p) { return [p, [18, 26, 18, 18]]; }));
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
    var id = [cls, w, o.tight, o.rows, o.fit].join(), fold = cls === 'foot' && w < 600, few = fold && data.river && facts.reduce(function (n, g) { return n + g[1].length; }, 0) < 5;   /* a small river's few facts all show, with no button */
    info.className = 'isg-dm-info isg-dm-' + cls + (fold ? ' isg-dm-fold' : '') + (o.tight ? ' isg-dm-tight' : '');
    info.style.width = w + 'px';
    var last = cols[1], out = { cls: cls, w: w, o: o };
    if (cls !== 'split') last.style.cssText = '';
    if (o.fit) out.pages = SIZES[id] ? SIZES[id].pages : pagesOf(o.fit);
    show(few ? null : o.fit ? out.pages[page] || out.pages[0] : fold ? groups.map(function (d, i) { return i || !o.rows ? null : [0, o.rows - 1]; }) : null, !few && fold || (o.fit && out.pages.length > 1));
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
    var maxH = narrow ? Math.min(W, 480) : info ? 500 : 420, best = null, by = {};
    var legends = ['under', 'bl', 'br', 'tr', 'row'].concat('low');   /* low: the legend in a row under the map and the name above it, both clear of the roads; only for a road they would cut off */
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
          var low1 = lg === 'low', ask = lg;
          if (low1) lg = 'row';
          if (lg === 'tr' && T.w + col.w + 40 > W) return;
          var oy = Math.max(EDGE + over[1], bh + GAP - top(0, bw));
          if (low1) oy = Math.max(oy, T.h + 40);
          if (lg === 'tr') oy = Math.max(oy, col.h + GAP - top(W - col.w, W));
          var H = Math.max(oy + h + over[3] + EDGE, bh), lx = 0, ly = T.h + 16;
          if (lg === 'tr') { lx = W - col.w; ly = 0; H = Math.max(H, col.h); }
          if (lg === 'bl' || lg === 'br') {
            lx = lg === 'bl' ? 0 : W - col.w;
            ly = Math.max(oy + bottom(lx, lx + col.w) + GAP, H - col.h, lg === 'bl' ? T.h + 24 : 0);
            H = Math.max(H, ly + col.h);
          }
          if (lg === 'row') {
            ly = low1 ? H + 30 : Math.max(oy + bottom(0, row.w) + GAP, H - row.h, T.h + 24);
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
          var one = { M: iy ? iy - 22 : Math.ceil(H), open: split && top(0, side.w) > 1e8, score: score, s: s, ox: ox, oy: oy, H: Math.ceil(H), lg: lg, lx: lx, ly: ly, al: side ? 'side' : al, info: side || foot, iy: iy, low: low }, k = ask + (side ? side.cls + side.w : al);
          if (!by[k] || score > by[k].score) by[k] = one;
          if (!low1 && (!best || score > best.score)) best = one;
        });
      });
    }
    /* the other places for the words, best first */
    if (best) best.other = Object.keys(by).map(function (k) { return by[k]; }).filter(function (o) { return o !== best; }).sort(function (a, b) { return b.score - a.score; });
    return best;
  }
  /* where the map ends for a road: the frame, and the facts beside it. Never the end of the ground whose roads were read: a road that stops there, in the open, is cut off (Chelmo Rd, Yellow River) */
  function setOff(W, L) {
    var s = L.s, side = L.al === 'side';
    L.off = data.span && side ? [L.open ? L.info.w + 8 : 0, 0, W - L.info.w - 8, L.M] : [0, 0, W, L.M];
    L.seen = side ? [L.open ? L.info.w + 8 : 0, 0, W - L.info.w - 8, L.M] : L.off;
    whole([x0 + (L.off[0] - L.ox) / s, y0 + (L.off[1] - L.oy) / s, x0 + (L.off[2] - L.ox) / s, y0 + (L.off[3] - L.oy) / s]);
  }
  function setLegend(L) {
    legend.className = 'isg-dm-legend ' + (L.lg === 'row' ? 'isg-dm-row' : 'isg-dm-col');
    legend.style.left = L.lx + 'px';
    legend.style.top = L.ly + 'px';
  }
  function wordBoxes(L) {
    var f = frame.getBoundingClientRect();
    return [title].concat([].slice.call(legend.querySelectorAll('.isg-dm-key'))).filter(function (e) { return e.offsetHeight; }).map(function (e) { var r = e.getBoundingClientRect(); return [r.left - f.left - 11, r.top - f.top - 9, r.right - f.left + 11, r.bottom - f.top + 9]; }).concat(L.low && !L.open ? [[-9, L.low - 6, L.info.w + 8, L.low + L.info.low + 6, data.span ? 'left' : 'stay']] : []);   /* facts at the lower left, with the map above them: a road that runs in behind them leaves the map there, as it does behind those on the right */
  }
  /* a highway's own name moves to its sign (hwy), so both are read here */
  function aside(list, L) { return isgAside(list.map(function (r) { return { name: r.hwy || r.name, p: r.p }; }), OWN, L.seen, data.span && L.al === 'side' ? [L.open, true] : [false, false], wordBoxes(L), 60, !!data.span); }
  /* the words go where they cut no road from the rest of the map (Hwy 169, Bad River, on a phone), when that costs the water little of its size */
  function clear(W, L) {
    if (!data.road || !L.other) return L;
    function worth(o) {
      setLegend(o); setOff(W, o);
      var all = aside(ROADS.map(function (r) { for (var i = 0, p = []; i < r[2].length; i += 2) p.push([o.ox + (r[2][i] - x0) * o.s, o.oy + (r[2][i + 1] - y0) * o.s]); return { name: r[0], p: p }; }), o), cut = all.lost;
      return [cut, o.score - (all.own ? 1.5 : Math.min(1.4, cut / (data.span ? 250 : 1000))), all.own];
    }
    var best = L, top = worth(L);
    if (top[0] < 12) return L;
    /* a lake map, with roads all round it, moves its words less readily, and no map shrinks for this; for the home's own road they go anywhere */
    var least = L.score - (top[2] ? 1.5 : data.span ? .3 : .12), tall = Math.max(most, L.H) + 1, other = L.other.filter(function (o) { return o.H <= tall; });
    /* no map grows past the height a visitor sees at once for this: where the freer places are too tall, the same places with closer rows, then with fewer facts */
    if (other.length < L.other.length) [1, 2].forEach(function (k) { var o = layout(W, tall - 1, k); if (o) other = other.concat(o, o.other); });
    other.sort(function (a, b) { return b.score - a.score; }).some(function (o) { if (o.score <= Math.max(top[1], least)) return true; if (o.s < L.s * (top[2] ? .7 : .9)) return false; var v = worth(o); if (v[1] > top[1]) { top = v; best = o; } return false; });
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
    el('path', { d: lake, fill: '#000', 'fill-rule': data.city ? 'evenodd' : 'nonzero', stroke: '#000', 'stroke-width': 3 }, m);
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
    var id = 'dn' + Math.random().toString(36).slice(2), g = el('g', { 'class': 'isg-dm-next' }, svg), walls = fade(id, W, L.M, COAST.map(path).join(''), 0, g, '', L.cols);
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
  /* on Lake Superior an island is land like the mainland, with its own roads and towns (Madeline Island); elsewhere islands are left out of the search for room */
  var COAST = data.city ? water.concat(islands) : water;
  var onIsle = !!home && (data.isle || []).some(function (n) {
    for (var r = data.shore[n[1]], i = 0, j = r.length - 1, on = false; i < r.length; j = i++) if ((r[i][1] > home[1]) !== (r[j][1] > home[1]) && home[0] < (r[j][0] - r[i][0]) * (home[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) on = !on;
    return on || isgToRing(home, r) < 80;
  });
  function inLake(X, Y, W, M) {
    function pixels(r) { return r.map(function (p) { return [X(p), Y(p)]; }); }
    var wet = isgWithin(water.map(pixels), W, M), dry = COAST === water ? null : isgWithin(islands.map(pixels), W, M);
    /* for a home on an island the water goes on past the edge of the frame as it is at the edge, so no road is named out there */
    if (!dry || !onIsle) return dry ? function (x, y) { return wet(x, y) && !dry(x, y); } : wet;
    var l = X([x0, 0]) + 3, r = X([x1, 0]) - 3, t = Y([0, y0]) + 3, b = Y([0, y1]) - 3;
    return function (x, y) { x = Math.max(l, Math.min(r, x)); y = Math.max(t, Math.min(b, y)); return wet(x, y) && !dry(x, y); };
  }
  /* a map that shows only a stretch of shore (Lake Superior) marks the towns on it: a black dot and the name, clear of the water where there is room */
  function cities(W, L, X, Y) {
    if (!data.city) return;
    var g = el('g', {}, svg), shore = [].concat.apply([], COAST.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); }));
    var wet = inLake(X, Y, W, L.M);
    var taken = L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; }));
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); taken.push([x - b[0], y - b[1], x + b[2], y + b[3]]); });
    data.city.forEach(function (c) {
      var x = X(c), y = Y(c), w = c[2].length * 6.6 + 4, h = 13, best = null;
      /* a town beyond the stretch drawn, or under the title, is on another map */
      if (c[0] < x0 || c[0] > x1 || c[1] < y0 || c[1] > y1 + 12 / L.s || y > L.M - 5 || taken.slice(L.cols.length, L.cols.length + 2).some(function (r) { return x > r[0] && x < r[2] && y > r[1] && y < r[3]; }) || L.cols.some(function (r) { return x > r[0] && x < r[2] && y > r[1] && y < r[3]; })) return;
      [6, 12, 20, 28].forEach(function (d) { for (var a = 0; a < 16; a++) {
        var dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8), cx = x + dx * (w / 2 + d), cy = y + dy * (h / 2 + d);
        if (cx < w / 2 + 2 || cx > W - w / 2 - 2 || cy < h / 2 + 2 || cy > L.M - h / 2 - 2) continue;
        if (taken.some(function (r) { return cx + w / 2 > r[0] && cx - w / 2 < r[2] && cy + h / 2 > r[1] && cy - h / 2 < r[3]; })) continue;
        var hit = shore.filter(function (p) { return Math.abs(p[0] - cx) < w / 2 + 1 && Math.abs(p[1] - cy) < h / 2 + 1; }).length;
        var score = (hit ? 40 + hit * 6 : 0) + d / 2 + (wet(cx, cy) ? 30 : 0) + Math.abs(dy) * 2;
        if (!best || score < best.score) best = { score: score, x: cx, y: cy, hit: hit };
      } });
      if (best && best.hit && c[2] !== data.town) return;   /* another town whose name would lie across the shore: it is on its own map */
      el('circle', { cx: x, cy: y, r: 3.4, fill: '#111' }, g);
      nameBoxes.push([x - 5, y - 5, x + 5, y + 5]); taken.push([x - 5, y - 5, x + 5, y + 5]);
      if (!best) { unnamed.push(c[2]); return; }
      el('text', { x: best.x, y: best.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-city' }, g, c[2]);
      var b = [best.x - w / 2 - 2, best.y - h / 2 - 1, best.x + w / 2 + 2, best.y + h / 2 + 1]; nameBoxes.push(b); taken.push(b);
    });
    return g;
  }
  /* an island on a Lake Superior map is named on its own land, where it is widest, clear of its shore, towns, roads and the pin, in one or two rows;
     one too small for its name has it in the water beside it, nearer to it than to any other shore, and over a depth line only when nothing else is left */
  function isles(W, L, X, Y) {
    if (!data.isle) return;
    var g = el('g', {}, svg), sea = null, wet = inLake(X, Y, W, L.M), boxes = L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; }), nameBoxes);
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); boxes.push([x - b[0], y - b[1], x + b[2], y + b[3]]); });
    var ways = [].concat.apply([], ROADS.map(function (r) {
      for (var i = 0, p = [], o = []; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]);
      p.forEach(function (a, i) { var b = p[i + 1] || a, n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5) || 1; for (var k = 0; k < n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); });
      return o;
    }));
    data.isle.forEach(function (n) {
      var ring = dense(data.shore[n[1]].map(function (p) { return [X(p), Y(p)]; }), 5), on = isgWithin([ring], W, L.M), best = null;
      var xs = ring.map(function (p) { return p[0]; }), ys = ring.map(function (p) { return p[1]; });
      function gap(list, x, y, w, h, most) { for (var i = 0; i < list.length; i++) most = Math.min(most, Math.hypot(Math.max(0, Math.abs(list[i][0] - x) - w / 2), Math.max(0, Math.abs(list[i][1] - y) - h / 2))); return most; }
      [[n[0]], n[0].split(' ')].forEach(function (rows) {
        var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.8 + 2, h = rows.length * 14 - 2;
        for (var x = Math.max(w / 2 + 2, Math.min.apply(0, xs)); x < Math.min(W - w / 2 - 2, Math.max.apply(0, xs)); x += 4) for (var y = Math.max(h / 2 + 2, Math.min.apply(0, ys)); y < Math.min(L.M - h / 2 - 2, Math.max.apply(0, ys)); y += 4) {
          if (!on(x, y) || !on(x - w / 2, y) || !on(x + w / 2, y)) continue;
          if (boxes.some(function (r) { return x + w / 2 + 3 > r[0] && x - w / 2 - 3 < r[2] && y + h / 2 + 2 > r[1] && y - h / 2 - 2 < r[3]; })) continue;
          var bank = gap(ring, x, y, w, h, 16);
          if (bank < 2) continue;
          /* the land round the pin is left for the name of the home's own road */
          var score = bank + gap(ways, x, y, w, h, 12) * 2 - (rows.length > 1 ? 4 : 0) - (home ? Math.max(0, 70 - gap([[X(home), Y(home)]], x, y, w, h, 70)) : 0);
          if (!best || score > best.score) best = { score: score, x: x, y: y, w: w, h: h, rows: rows };
        }
      });
      if (!best) {
        if (!sea) sea = [].concat.apply([], data.lines.map(function (l) { return dense(l[1].map(function (p) { return [X(p), Y(p)]; }), 5, l[2]); }));
        var others = [].concat.apply([], data.shore.filter(function (r, i) { return i !== n[1]; }).map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); }));
        [[n[0]], n[0].split(' ')].forEach(function (rows) {
          var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.8 + 2, h = rows.length * 14 - 2;
          for (var x = Math.max(w / 2 + 2, X([x0, 0]) + w / 2); x < Math.min(W, X([x1, 0])) - w / 2 - 2; x += 4) for (var y = Y([0, y0]) + h / 2 + 4; y < L.M - h / 2 - 2; y += 4) {
            if (!wet(x, y) || !wet(x - w / 2, y) || !wet(x + w / 2, y)) continue;
            var own = gap(ring, x, y, w, h, 45);
            if (own > 44 || own < 4 || gap(others, x, y, w, h, own + 9) < own + 8) continue;
            if (boxes.some(function (r) { return x + w / 2 + 3 > r[0] && x - w / 2 - 3 < r[2] && y + h / 2 + 2 > r[1] && y - h / 2 - 2 < r[3]; })) continue;
            var room = gap(sea, x, y, w, h, 10);
            var over = room < 4 ? sea.filter(function (p) { return Math.abs(p[0] - x) < w / 2 + 3 && Math.abs(p[1] - y) < h / 2 + 3; }).length : 0;
            var score = room - own - (rows.length > 1 ? 2 : 0) - (room < 4 ? 40 + over * 2 : 0);
            if (!best || score > best.score) best = { score: score, x: x, y: y, w: w, h: h, rows: rows };
          }
        });
      }
      if (!best) { unnamed.push(n[0]); return; }
      best.rows.forEach(function (t, i) { el('text', { x: best.x, y: best.y + 4 + (i - (best.rows.length - 1) / 2) * 14, 'text-anchor': 'middle', 'class': 'isg-dm-isle' }, g, t); });
      var b = [best.x - best.w / 2 - 2, best.y - best.h / 2 - 1, best.x + best.w / 2 + 2, best.y + best.h / 2 + 1]; nameBoxes.push(b); boxes.push(b); isleBoxes.push(b);
    });
    return g;
  }
  function isgToRing(p, r) {
    for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) {
      var a = r[j], b = r[i], dx = b[0] - a[0], dy = b[1] - a[1], q = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      m = Math.min(m, Math.hypot(p[0] - a[0] - q * dx, p[1] - a[1] - q * dy));
    }
    return m;
  }
  function roads(W, L, X, Y, path, s) {
    if (!data.road) return 0;
    var g = el('g', { 'class': 'isg-dm-roads' }, svg), id = 'dr' + Math.random().toString(36).slice(2);
    /* on Lake Superior a highway that runs in under the legend does not come out below it as a scrap */
    var walls = fade(id, W, L.M, COAST.map(path).join(''), 0, g, '', data.city && L.lg === 'row' ? L.cols.concat([[-9, L.ly - 4, W + 9, L.H + 9]]) : L.cols);
    var pens = el('g', { mask: 'url(#' + id + ')', fill: 'none', stroke: '#eee', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
    var list = ROADS.map(function (r) {
      for (var i = 0, p = []; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]);
      return { name: r[0], big: r[1], pen: el('path', { d: curve(p), 'stroke-width': r[1] ? 5 : 4 }, pens), lots: r[3] || 0, p: p, link: r[5] === 1 ? '' : r[5] };   /* 1: a stretch superior-links.py put back, a road like any other */
    });
    /* what the words, the facts and the frame cut off is not drawn */
    function trim() {
      var cut = aside(list, L);
      list = [].concat.apply([], list.map(function (r, i) {
        var n = r.pen;
        if (!cut[i]) return [r];
        var out = cut[i].map(function (p) { var q = n.cloneNode(false); q.setAttribute('d', curve(p)); pens.insertBefore(q, n); return Object.assign({}, r, { p: p, pen: q }); });
        n.remove();
        return out;
      }));
    }
    trim();
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); walls.push([x - b[0] - 3, y - b[1] - 3, x + b[2] + 3, y + b[3] + 3]); });
    walls = walls.concat(nameBoxes);
    var shore = [].concat.apply([], COAST.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 4); }));
    var rims = [].concat.apply([], next.map(function (n) { return dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 5); }))
      .concat([].concat.apply([], TROUT.filter(function (t) { return !t[2]; }).map(function (t) { return dense(t[1].map(function (p) { return [X(p), Y(p)]; }), 5, true); })));   /* and the trout streams beside a river */
    function pixels(r) { return r.map(function (p) { return [X(p), Y(p)]; }); }
    /* a numbered or lettered highway carries its sign, the same as on the area guide maps: a box for a county highway, a pill for a state or US one (Alex 2026-12-22) */
    /* the layout that won was worked out once already: its names and signs are taken over, not looked for again */
    var held = KEPT[KEY], keep = {}, signs = [], spare = [], ownWet = inLake(X, Y, W, L.M), nextWet = isgWithin(next.map(function (n) { return pixels(n.ring); }), W, L.M);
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
    /* on Lake Superior the land just behind the home is kept for the name of its own road, so that name is never read as the next road's */
    var yard = data.city && home && OWN && !/Hwy/.test(OWN) ? [[X(home) - 40, Y(home) - 40, X(home) + 40, Y(home) + 62]] : [];
    /* the sign with the least road to stand on goes first */
    function short(r) { return data.city && HANG.some(function (h) { return h[2] === r.hwy && h[1][3] > 40; }) ? 0 : 1; }
    list.filter(function (r, i) { return r.sign && list.every(function (q, j) { return j >= i || q.hwy !== r.hwy; }); }).sort(function (a, b) { return short(a) - short(b); }).forEach(function (r) {
      var bw = r.sign[1] ? 26 : 34, at = [];
      var others = [].concat.apply([], list.filter(function (q) { return (q.hwy || q.name) !== r.hwy; }).map(function (q) { return dense(q.p, 6); }));
      list.filter(function (q) { return q.hwy === r.hwy; }).forEach(function (q) { drawn(q.pen).forEach(function (p) {
        if (p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < L.M && !walls.some(function (b) { return p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]; })) at.push(p);
      }); });
      /* on Lake Superior a highway's sign stands midway between two towns it joins, nearest the home first, so it reads as the road from one to the other */
      var ends = (data.city || []).filter(function (c) {   /* the road passes within a mile of the town */
        return ROADS.some(function (q) { for (var i = 0; q[0] === r.hwy && i < q[2].length; i += 2) if (Math.hypot(q[2][i] - c[0], q[2][i + 1] - c[1]) < 1500) return true; return false; });
      }).map(function (c) { return [X([c[0], 0]), Y([0, c[1]])]; }).filter(function (c) { return c[0] > 0 && c[0] < W && c[1] > 0 && c[1] < L.M; });
      function along(x, y) {
        var top = 0;
        ends.forEach(function (a, i) { ends.slice(i + 1).forEach(function (b) {
          var d = Math.hypot(a[0] - b[0], a[1] - b[1]), p = Math.hypot(a[0] - x, a[1] - y), q = Math.hypot(b[0] - x, b[1] - y);
          if (d < 60 || p + q > d * 1.7) return;
          top = Math.max(top, 160 - 120 * Math.abs(p - q) / d - (home ? Math.min(60, Math.hypot((a[0] + b[0]) / 2 - X(home), (a[1] + b[1]) / 2 - Y(home)) * .15) : 0));
        }); });
        return top;
      }
      var best = held && held[r.hwy] !== undefined ? held[r.hwy] : isgSignSpot({ beside: !!data.city, at: at, w: bw, h: 22, box: [12, 12, W - 12, L.M - 12], taken: walls.map(function (b) { var m = data.city ? 6 : 24; return [b[0] - m, b[1] - 6, b[2] + m, b[3] + 6]; }).concat(yard), own: ownWet, near: nextWet,
        score: function (x, y, w, h) {
          function gap(pts, most) { return pts.reduce(function (n, z) { return Math.min(n, Math.hypot(Math.max(0, Math.abs(z[0] - x) - w / 2), Math.max(0, Math.abs(z[1] - y) - h / 2))); }, most); }
          /* in the open middle of its stretch, not where the map fades into the text beside it */
          var edge = Math.min(x, W - x, y, L.M - y);
          walls.forEach(function (b) { edge = Math.min(edge, Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3]))); });
          return along(x, y) + Math.min(edge, 60) * 1.5 + gap(shore, 20) + gap(others, 16) * 2 + gap(rims, 10) * 2 - Math.abs(y - L.M / 2) * .04 - (home && r.hwy === OWN ? Math.hypot(x - X(home), y - Y(home)) * .3 : 0);
        } });
      keep[r.hwy] = best;
      if (best) { signs.push([r, best]); walls.push([best.x - best.w / 2 - 5, best.y - best.h / 2 - 5, best.x + best.w / 2 + 5, best.y + best.h / 2 + 5]); }
      else if (at.length > 12) spare.push(r.hwy);
    });
    list.forEach(function (r) { if (r.sign) r.name = ''; });
    var names = held ? held[' names'] : isgRoadNames(list, {
      size: 12, box: [2, 2, W - 2, L.M - 2], walls: walls, shore: shore, reach: 0, every: true, strict: data.city ? true : undefined, spots: (data.bld || []).map(function (b) { return [X([b[0], 0]), Y([0, b[1]])]; }), max: 99, from: home && [X(home), Y(home)], own: OWN, stretch: stretch.map(function (p) { return [X(p), Y(p)]; }),
      wet: inLake(X, Y, W, L.M),
      over: isgWithin(next.map(function (n) { return pixels(n.ring); }), W, L.M),
      banks: rims
    });
    keep[' names'] = names; KEPT[KEY] = held || keep;
    written = [].concat.apply([], names.map(function (t) { return t.cells; }));
    /* what may go: a road too short for its name, a loose stub of a road that is drawn elsewhere, a joining stretch nobody needs any more. None goes that would leave another road cut off */
    function run(p) { return p.reduce(function (n, q, i) { return i ? n + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0; }, 0); }
    list.forEach(function (r, i) {
      r.key = r.link ? '#' + i : r.name && names.scraps.indexOf(r.name) < 0 && run(r.p) < 18 && list.some(function (o) { return o !== r && o.name === r.name && run(o.p) >= 18; }) ? '#' + i : r.name;
    });
    /* roads join only where the eye sees them join: never under the words or behind the facts */
    var eye = aside(list, L).runs.map(function (q) { return { name: list[q.i].key, p: q.p }; }),
      rim = [data.span && L.open ? -1e9 : L.seen[0] + 7, 7, data.span && L.al === 'side' ? 1e9 : L.seen[2] - 7, L.M - 7];   /* behind the facts of a river map is not off the map: see isgAside */
    var out = isgLeaveOut(eye, names.scraps.filter(function (n) { return n !== OWN; }).concat(list.map(function (r) { return r.key; }).filter(function (k) { return k.charAt(0) === '#'; })), rim);
    list = list.filter(function (r) { if (!r.key || out.indexOf(r.key) < 0) return true; r.pen.remove(); return false; });
    trim();
    /* no sign stands where its road is no longer drawn */
    signs = signs.filter(function (t) { return list.some(function (r) { return r.hwy === t[0].hwy; }); });
    /* a short road kept only because another one hangs on it gets its name last, in the room the other names left; none of them moves */
    var kept = held ? names.scraps.filter(function (n) { return n && out.indexOf(n) < 0; }) : [];
    if (held) list.forEach(function (r) { if (r.link && r.link !== ' ' && kept.indexOf(r.link) < 0 && !names.some(function (t) { return t.name === r.link; }) && !list.some(function (o) { return o.name === r.link; })) kept.push(r.link); });
    if (kept.length) {
      var late = isgRoadNames(list.map(function (r) { return Object.assign({}, r, { name: kept.indexOf(r.name || r.link) >= 0 ? r.name || r.link : '' }); }), {
        size: 12, least: 12, box: [2, 2, W - 2, L.M - 2], walls: walls.concat(written.map(function (c) { return [c[0] - 5, c[1] - 5, c[0] + 5, c[1] + 5]; })), shore: shore, reach: 0, every: true, max: 99, stretch: [],
        wet: inLake(X, Y, W, L.M), over: nextWet, banks: rims
      });
      late.forEach(function (t) { names.push(t); });
      written = [].concat.apply([], names.map(function (t) { return t.cells; }));
    }
    host.setAttribute('data-bare', names.bare.concat(spare, unnamed).join(', '));
    signs.forEach(function (t) {
      var x = t[1].x, y = t[1].y, w = t[1].w, h = t[1].h;
      if (t[1].tie) el('path', { d: 'M' + t[1].tie.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#8e8e96', 'stroke-width': 1, 'class': 'isg-dm-tie' }, g);
      nameBoxes.push([x - w / 2 - 2, y - h / 2 - 2, x + w / 2 + 2, y + h / 2 + 2]);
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

  /* the property's own land, from src/lot-card: isgLot(rings in metres from `at`). It is drawn on every layout, under the names, unless it would be a speck under the pin */
  var MINE = [];
  host.isgLot = function (rings) { MINE = rings; lastW = 0; draw(); };
  function parcel(W, L, X, Y) {
    host.removeAttribute('data-lot'); if (!MINE.length) return;
    var all = [].concat.apply([], MINE), xs = all.map(X), ys = all.map(Y), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
    if (Math.max(x1 - x0, y1 - y0) < 8 || x1 < 0 || y1 < 0 || x0 > W || y0 > L.M) return;
    var id = 'isg-dm-lot' + Math.random().toString(36).slice(2), g = el('g', { 'class': 'isg-dm-lot' }, svg), m = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: L.M }, g), d = MINE.map(function (r) { return 'M' + r.map(function (p) { return X(p).toFixed(1) + ' ' + Y(p).toFixed(1); }).join('L') + 'Z'; });
    el('rect', { width: W, height: L.M, fill: '#fff' }, m);
    d.forEach(function (p) { el('path', { d: p, fill: '#000', stroke: '#000', 'stroke-width': .8 }, m); });
    L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; })).forEach(function (b) { el('rect', { x: b[0], y: b[1], width: b[2] - b[0], height: b[3] - b[1], fill: '#000' }, m); });
    el('path', { d: d.join(''), fill: 'none', stroke: '#283362', 'stroke-width': 4.8, 'stroke-linejoin': 'round', mask: 'url(#' + id + ')' }, g);
    var words = svg.querySelector('.isg-dm-roads text') || [].filter.call(svg.children, function (e) { return e !== g && (e.tagName === 'text' || e.querySelector('text')); })[0]; if (words) words.parentNode.insertBefore(g, words); host.setAttribute('data-lot', '1');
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
    var L = drawn = clear(W, arrange(W)), s = drawnAt = L.s;
    setLegend(L);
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
    setOff(W, L);
    function path(r, cut) { return 'M' + r.map(function (p) { return X(p).toFixed(1) + ' ' + Y(p).toFixed(1); }).join('L') + (cut === true ? '' : 'Z'); }
    svg = el('svg', { width: W, height: L.H, viewBox: '0 0 ' + W + ' ' + L.H, role: 'img',
      'aria-label': data.river ? 'Map of the ' + data.name + ' at this property' : 'Depth map of ' + data.name + ', deepest point ' + data.max + ' feet' }, frame);
    /* nothing of the map runs between the blocks of a text column */
    L.cols = L.al === 'side' ? [[W - L.info.w - 8, -9, W + 9, L.H + 9]].concat(L.open ? [[-9, -9, L.info.w + 8, L.H + 9]] : []) : [];
    nameBoxes = [];
    isleBoxes = [];
    unnamed = [];
    written = [];
    var towns = cities(W, L, X, Y), names = isles(W, L, X, Y);
    onward(W, L, X, Y, path, s);
    buildings(X, Y, s, L.M, L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; })));
    var miss = roads(W, L, X, Y, path, s);
    if (towns) svg.appendChild(towns);   /* over the roads */
    if (names) svg.appendChild(names);
    if (test) return miss;
    var solid = data.river && !data.lines.length && river(W, L, X, Y, s);
    if (TROUT.length) streams(W, L, X, Y);
    /* a lake drawn very narrow gets a finer shore, so its two banks never merge */
    var per = 0, sum = 0;
    water.forEach(function (r) { sum += area(r); dense(r, 1e9).forEach(function (p, i, q) { var n = q[(i + 1) % q.length]; per += Math.hypot(n[0] - p[0], n[1] - p[1]); }); });
    var pen = CALM ? 1.4 : 2 * sum / per * s < 16 ? 1.5 : 2.2;
    if (!solid) el('path', { d: water.map(function (r) {
      var i = data.shore.indexOf(r);
      return banks(r, (data.open || []).filter(function (o) { return o[0] === i; }).map(function (o) { return o[1]; }), X, Y);
    }).join(''), fill: 'none', stroke: '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);
    /* an island is white like the land around the lake, with the same bold shore, so it never reads as a depth line */
    var isl = islands.filter(function (r) { return Math.sqrt(area(r)) * s > 3; });
    if (isl.length && !solid) el('path', { d: isl.map(path).join(''), fill: data.city ? 'none' : '#fff', stroke: data.river ? 'none' : '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);

    /* on a river an island can run off the map, so its shore is left open there like the banks */
    if (isl.length && data.river && !solid) el('path', { d: isl.map(function (r) { var i = data.shore.indexOf(r); return banks(r, (data.open || []).filter(function (o) { return o[0] === i; }).map(function (o) { return o[1]; }), X, Y); }).join(''), fill: 'none', stroke: '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);
    var pts = data.lines.map(function (l) { return dense(l[1].map(function (p) { return [X(p), Y(p)]; }), 4, l[2]); });
    var shore = data.shore.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); });
    var texts = [title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; });
    var placed = [], spots = isgSpots(pts.concat(shore)), wet = data.city || data.river ? inLake(X, Y, W, L.M) : null;
    function len(i) { return pts[i].reduce(function (t, p, j, a) { var n = a[(j + 1) % a.length]; return t + Math.hypot(n[0] - p[0], n[1] - p[1]); }, 0); }
    function near(list, x, y, m) {
      for (var i = 0; i < list.length; i++) { var d = Math.hypot(list[i][0] - x, list[i][1] - y); if (d < m) m = d; }
      return m;
    }
    data.lines.forEach(function (line, k) {
      /* a speck too small to read is left out, unless it is that depth's only line */
      var speck = CALM ? 64 : 48;
      if (len(k) < speck && data.lines.some(function (o, i) { return o[0] === line[0] && len(i) >= speck; })) return;
      var p = el('path', Object.assign({ d: CALM ? 'M' + even(line[1].map(function (p) { return [X(p), Y(p)]; }), 2).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z' : path(line[1], !!line[2]), fill: 'none', stroke: '#000', 'stroke-linejoin': 'round' }, style(line[0])), svg);
      var me = pts[k], n = me.length, best = null;
      if (n < 24) return;
      function others(x, y, m, least) {
        /* never a number behind the title, its button or the legend */
        if (texts.some(function (e) { return x > e[0] - 12 && x < e[2] + 12 && y > e[1] - 10 && y < e[3] + 10; })) return 0;
        /* nor on land: a Lake Superior map has islands and a mainland beside its lines */
        if (wet && !(wet(x, y) && wet(x - 8, y) && wet(x + 8, y))) return 0;
        if (isleBoxes.some(function (b) { return x > b[0] - 10 && x < b[2] + 10 && y > b[1] - 8 && y < b[3] + 8; })) return 0;
        m = spots(x, y, 0, 0, m, k, null, least);
        placed.forEach(function (b) { m = Math.min(m, Math.hypot(b[0] - x, b[1] - y) - 14); });
        written.forEach(function (b) { m = Math.min(m, Math.hypot(b[0] - x, b[1] - y) - 10); });
        marks.forEach(function (k) { var b = k[1]; m = Math.min(m, Math.hypot(X(k[0]) - x, Y(k[0]) + (b[3] - b[1]) / 2 - y) - (b[1] + b[3]) / 2 - 4); });
        return m;
      }
      for (var i = 0; i < n; i += 2) {
        if (line[2] && off(me[i][0], me[i][1])) continue;
        var q = me[i], room = others(q[0], q[1], 60, best ? best.room : -1);
        if (best && room <= best.room) continue;
        for (var j = 0; j < n; j += 2) { var g = Math.abs(i - j); if (Math.min(g, n - g) > 11) room = Math.min(room, Math.hypot(me[j][0] - q[0], me[j][1] - q[1])); }
        if (!best || room > best.room) best = { x: q[0], y: q[1], room: room };
      }
      /* a line that runs off the map: its number stays on the map, clear of the towns and signs */
      function off(x, y) { return x < X([x0, 0]) + 10 || x > X([x1, 0]) - 10 || y < Y([0, y0]) + 9 || y > Y([0, y1]) - 9 || nameBoxes.some(function (b) { return x > b[0] - 10 && x < b[2] + 10 && y > b[1] - 6 && y < b[3] + 6; }); }
      if (!best) return;
      /* a small ring keeps its whole outline: its number sits beside it */
      if (n < 100) {
        if (CALM) return;   /* so many rings that a number beside one reads as another's: the legend names them */
        var spot = null;
        for (var gx = best.x - 80; gx < best.x + 80; gx += 4) for (var gy = best.y - 80; gy < best.y + 80; gy += 4) {
          var own = near(me, gx, gy, 99);
          if (own < 11 || own > 15 || (line[2] && off(gx, gy))) continue;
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
      var wide = line[0] > 99 ? 13 : 10; el('rect', { x: best.x - wide, y: best.y - 8, width: 2 * wide, height: 16, fill: '#000' }, m);
      p.setAttribute('mask', 'url(#' + id + ')');
      el('text', { x: best.x, y: best.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-num' }, svg, line[0]);
    });
    if (names) svg.appendChild(names);   /* over the depth lines */
    LAND.forEach(function (p) {
      var x = X(p), y = Y(p);
      /* a landing beside the property sits clear of the pin */
      if (home && Math.abs(x - X(home)) < 24 && y < Y(home) + 11 && y > Y(home) - 48) x = X(home) + (x < X(home) ? -24 : 24);
      badge(svg, x, y, p[2]);
    });
    if (data.flow) classes(W, L, X, Y);
    parcel(W, L, X, Y);
    if (home) pin(svg, X(home), Y(home));
    return miss;
  }
  /* a drawn line with its small corners evened out: points every 3 px, each the average of the n before and after it */
  function even(r, n, open) {
    var a = dense(r, 3, open);
    for (var pass = 0; pass < 2; pass++) a = a.map(function (p, i) {
      var k = open ? Math.min(n, i, a.length - 1 - i) : Math.min(n, a.length >> 3), x = 0, y = 0;
      for (var j = i - k; j <= i + k; j++) { var q = a[(j + a.length) % a.length]; x += q[0]; y += q[1]; }
      return [x / (2 * k + 1), y / (2 * k + 1)];
    });
    return a;
  }
  /* the river itself: a wide one as its water, a narrow one as a line of one even width; a classified stretch in its own blue. It fades out at the edge of the map like the roads */
  function river(W, L, X, Y, s) {
    function px(p) { return [X(p), Y(p)]; }
    function line(a, shut) { return 'M' + a.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + (shut ? 'Z' : ''); }
    var id = 'isg-dm-r' + Math.random().toString(36).slice(2), across = channel(X, Y), mine = TROUT.filter(function (t) { return t[2] && t[0]; }), g = el('g', { 'class': 'isg-dm-river' }, svg);
    var end = el('mask', { id: id + 'e', maskUnits: 'userSpaceOnUse', x: -40, y: -40, width: W + 80, height: L.M + 80 }, g), soft = el('filter', { id: id + 'f', filterUnits: 'userSpaceOnUse', x: -80, y: -80, width: W + 160, height: L.M + 160 }, g);
    el('feGaussianBlur', { stdDeviation: 7 }, soft);
    el('path', { d: 'M-40 -40H' + (W + 40) + 'V' + (L.M + 40) + 'H-40Z', fill: '#fff' }, end);
    var n = data.size || 2600, x0 = Math.max(0, X([0, 0])), x1 = Math.min(W, X([n, 0])), y0 = Math.max(0, Y([0, 0])), y1 = Math.min(L.M, Y([0, n]));
    el('path', { d: 'M' + x0 + ' ' + y0 + 'H' + x1 + 'V' + y1 + 'H' + x0 + 'Z', fill: 'none', stroke: '#000', 'stroke-width': 26, filter: 'url(#' + id + 'f)' }, end);
    g = el('g', { mask: 'url(#' + id + 'e)' }, g);
    /* the middle line, whole pieces only */
    var runs = [], near = 0; data.flow.forEach(function (f, i) { var b = data.flow[i - 1]; if (!b || Math.hypot(f[0] - b[0], f[1] - b[1]) > 120) runs.push([]); runs[runs.length - 1].push(f); });
    runs = runs.filter(function (q) { return q.length > 1; });
    /* the points stop up to 45 m short of where the river itself does */
    var tips = [].concat.apply([], water);
    runs = runs.map(function (q) {
      function tip(e, b) {
        var c = Math.hypot(e[0] - b[0], e[1] - b[1]) || 1, best = null, far = 8;
        tips.forEach(function (p) { var x = p[0] - e[0], y = p[1] - e[1], d = Math.hypot(x, y); if (d < 110 && d > far && x * (e[0] - b[0]) / c + y * (e[1] - b[1]) / c > .8 * d) { far = d; best = p; } });
        return best ? [best] : [];
      }
      return tip(q[0], q[1]).concat(q, tip(q[q.length - 1], q[q.length - 2]));
    });
    var ways = mine.map(function (t) { return [t[0], dense(t[1], 15, true)]; }), length = 0, half = 0;
    runs.forEach(function (q) { q.forEach(function (p, i) { if (i) length += Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]); }); });
    water.forEach(function (q) { dense(q, 1e9).forEach(function (p, i, a) { var b = a[(i + 1) % a.length]; half += Math.hypot(b[0] - p[0], b[1] - p[1]) / 2; }); });
    /* a flowage the river runs through is wide water: its shore is drawn, not a line down its middle through its name */
    function within(r, p) { for (var i = 0, j = r.length - 1, on = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) on = !on; return on; }
    var ponds = next.filter(function (n) { return data.flow.some(function (f) { return within(n.ring, f); }); }).map(function (n) { return n.ring.map(px); });
    ponds.forEach(function (r) { el('path', { d: line(even(r, 2), true), fill: 'none', stroke: '#000', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g); });
    if (across < 9 && length > .7 * half) {
      var pen = 4.5, left = runs.map(function (q) { return q.map(px); }), whole = [];
      /* the state's line has small breaks, at a road or a pool; the river does not */
      while (left.length) {
        var q = left.shift(), joined = true;
        while (joined) {
          joined = false;
          for (var j = 0; j < left.length && !joined; j++) {
            var o = left[j], a = q[q.length - 1], b = o[o.length - 1];
            if (Math.hypot(a[0] - o[0][0], a[1] - o[0][1]) < 34) q = q.concat(o); else if (Math.hypot(b[0] - q[0][0], b[1] - q[0][1]) < 34) q = o.concat(q); else continue;
            left.splice(j, 1); joined = true;
          }
        }
        whole.push(q);
      }
      whole.forEach(function (q) {
        var a = even(q, 4, true), kind = a.map(function (p) {
          if (ponds.some(function (r) { return within(r, p); })) return -1;
          var best = 14, k = 0; ways.forEach(function (w) { w[1].forEach(function (c) { var d = Math.hypot(X(c) - p[0], Y(c) - p[1]); if (d < best) { best = d; k = w[0]; } }); }); return k;
        });
        for (var i = 0; i < a.length - 1;) { var j = i; while (j < a.length - 1 && kind[j] === kind[i]) j++; if (kind[i] >= 0) el('path', { d: line(a.slice(i, j + 1)), fill: 'none', stroke: TONE[kind[i]], 'stroke-width': pen, 'stroke-linejoin': 'round', 'stroke-linecap': i && j < a.length - 1 ? 'butt' : 'round' }, g); i = j; }
      });
      return true;
    }
    /* a bank is evened out from cut to cut, so pieces of river that meet still meet */
    var out = across >= 9, banked = '', d = data.shore.map(function (r, i) {
      var cuts = (data.open || []).filter(function (o) { return o[0] === i; }).map(function (o) { return o[1]; }).sort(function (a, b) { return a - b; }), n = r.length, k = water.indexOf(r) >= 0 ? 3 : 1;
      if (k === 1 && Math.sqrt(area(r)) * s <= 6) return '';
      if (!cuts.length) { var w = line(even(r.map(px), k), true); banked += w; return w; }
      var all = [];
      cuts.forEach(function (c, j) {
        var to = cuts[(j + 1) % cuts.length], part = []; for (var q = (c + 1) % n, g = 0; g <= n; g++, q = (q + 1) % n) { part.push(px(r[q])); if (q === to) break; }
        if (part.length > 1) { part = even(part, k, true); banked += line(part); }
        all = all.concat(part);
      });
      return line(all, true);
    }).join('');
    if (!out) el('path', { d: d, 'fill-rule': 'evenodd', fill: TONE[0], stroke: TONE[0], 'stroke-width': across < 9 ? 2 : .6, 'stroke-linejoin': 'round' }, g);
    if (mine.length) {
      var m = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -40, y: -40, width: W + 80, height: L.M + 80 }, g);
      el('path', { d: d, 'fill-rule': 'evenodd', fill: '#fff', stroke: '#fff', 'stroke-width': across < 9 ? 2.4 : 1, 'stroke-linejoin': 'round' }, m);
      var c = el('g', { mask: 'url(#' + id + ')' }, g);
      mine.forEach(function (t) { el('path', { d: line(t[1].map(px)), fill: 'none', stroke: TONE[t[0]], 'stroke-width': Math.max(11, across * 2 + 8), 'stroke-linejoin': 'round', 'stroke-linecap': 'square' }, c); });
    }
    if (out) el('path', { d: banked, fill: 'none', stroke: '#000', 'stroke-width': across < 16 ? 1.5 : 2.2, 'stroke-linejoin': 'round' }, g);
    return true;
  }
  /* the streams that join it: a thin line, in its class's blue */
  function streams(W, L, X, Y) {
    var full = L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft - 6, e.offsetTop - 6, e.offsetLeft + e.offsetWidth + 6, e.offsetTop + e.offsetHeight + 6]; })), g = el('g', { 'class': 'isg-dm-trout' }, svg);
    TROUT.forEach(function (t) {
      if (t[2]) return;
      var runs = [[]];
      even(t[1].map(function (p) { return [X(p), Y(p)]; }), 2, true).forEach(function (p) {
        var out = p[0] < 2 || p[0] > W - 2 || p[1] < 2 || p[1] > L.M - 2 || full.some(function (b) { return p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]; });
        if (out) { if (runs[runs.length - 1].length) runs.push([]); } else runs[runs.length - 1].push(p);
      });
      var d = runs.filter(function (r) { return r.length > 12; }).map(function (r) { return 'M' + r.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); }).join('');
      if (d) el('path', { d: d, fill: 'none', stroke: t[0] ? TONE[t[0]] : '#555', 'stroke-width': t[0] ? 2 : 1.2, 'stroke-linejoin': 'round' }, g);
    });
  }
  /* where a line square to the river at x, y meets its banks: distances along the normal, up to 45 px each way */
  function hits(X, Y, x, y, n) {
    var out = [];
    data.shore.forEach(function (r) {
      for (var i = 0; i < r.length; i++) {
        var p = r[i], q = r[(i + 1) % r.length], ax = X(p) - x, ay = Y(p) - y, bx = X(q) - x, by = Y(q) - y, a = ax * -n[1] + ay * n[0], b = bx * -n[1] + by * n[0];
        if (a * b > 0 || a === b) continue;
        var t = a / (a - b), h = (ax + (bx - ax) * t) * n[0] + (ay + (by - ay) * t) * n[1];
        if (Math.abs(h) < 45) out.push(h);
      }
    });
    return out;
  }
  /* the river's usual width on this map, in px; 0 for a stream drawn as one line */
  function channel(X, Y) {
    var w = [];
    data.flow.forEach(function (f, i) {
      if (i % 3) return;
      var h = hits(X, Y, X(f), Y(f), [-f[3], f[2]]), a = Math.max.apply(null, [-99].concat(h.filter(function (v) { return v < 0; }))), b = Math.min.apply(null, [99].concat(h.filter(function (v) { return v >= 0; })));
      if (a > -99 && b < 99) w.push(b - a);
    });
    return w.length ? w.sort(function (a, b) { return a - b; })[w.length >> 1] : 0;
  }
  /* the river's words: its trout classes and the streams that join it. No arrows; the facts say which way it runs (Alex 2026-12-24) */
  function classes(W, L, X, Y) {
    var o = frame.getBoundingClientRect(), full = L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; }));
    [].forEach.call(svg.querySelectorAll('text,rect'), function (e) {
      if (e.closest('mask')) return;
      var b = e.getBoundingClientRect(); if (b.width) full.push([b.left - o.left, b.top - o.top, b.right - o.left, b.bottom - o.top]);
    });
    if (home) full.push([X(home) - 14, Y(home) - 40, X(home) + 14, Y(home) + 5]);
    var ways = [].concat.apply([], ROADS.map(function (r) { var p = []; for (var i = 0; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]); return dense(p, 6, true); })), shores = [].concat.apply([], data.shore.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); }));
    function path(t) { return dense(t[1].map(function (p) { return [X(p), Y(p)]; }), 6, true); }
    /* a level name beside a stretch, as near the middle of the map as it fits */
    function write(line, text, style) {
      var w = text.length * 5.7 / 2 + 4, best = null;
      line.forEach(function (p, i) {
        [[w + 7, 0], [-w - 7, 0], [0, 16], [0, -16], [w + 13, 0], [-w - 13, 0]].forEach(function (d) {
          var x = p[0] + d[0], y = p[1] + d[1], b = [x - w, y - 7, x + w, y + 7];
          if (b[0] < 2 || b[2] > W - 2 || b[1] < 2 || b[3] > L.M - 2 || full.some(function (o) { return b[0] < o[2] + 3 && b[2] > o[0] - 3 && b[1] < o[3] + 3 && b[3] > o[1] - 3; })) return;
          if (line.concat(ways, shores).some(function (q) { return q[0] > b[0] - 2 && q[0] < b[2] + 2 && q[1] > b[1] - 1 && q[1] < b[3] + 1; })) return;
          var v = Math.hypot(x - W / 2, y - L.M / 2) + (Math.abs(i - line.length / 2) / line.length) * 120; if (!best || v < best.v) best = { x: x, y: y, v: v, b: b };
        });
      });
      if (best) { full.push(best.b); el('text', { x: best.x, y: best.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-num', style: style }, svg, text); }
      return best;
    }
    /* the river's own trout stretches: each says its class, and a short bar marks where one ends */
    var mine = TROUT.filter(function (t) { return t[2] && t[0]; });
    [1, 2, 3].forEach(function (k) {
      var all = mine.filter(function (t) { return t[0] === k; }).map(path).sort(function (a, b) { return b.length - a.length; });
      if (all.length) write([].concat.apply([], all), 'Class ' + k, 'font-size:12px;font-weight:700;fill:#111');
    });
    /* the trout streams that join it */
    var told = {};
    TROUT.forEach(function (t) {
      if (t[2] || !t[3] || told[t[3]]) return;
      if (write(path(t), t[3] + (t[0] ? ', Class ' + t[0] : ''), 'font-size:11px;fill:#444;font-style:italic')) told[t[3]] = 1;
    });
  }
  draw();
  if (window.ResizeObserver) new ResizeObserver(draw).observe(frame);
  var later; addEventListener('resize', function () { clearTimeout(later); later = setTimeout(draw, 120); });
}
