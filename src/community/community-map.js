/* The community map: a subdivision's own lots, drawn from its recorded surveys and the county's parcels.
   isgCommunityMap(host, data, feed) draws it into host and keeps it fitted to host's size.
   data is community/{slug}.json (metres from data.at, y down). feed is a promise of the page's listings.
   Overview: every lot with its number, its building area and where no building may go; a lot for sale is filled navy with its price.
   A tap on a lot closes in on it: side lengths, each zone named, and a card with its facts, its listing and every past sale.
   A community drafted from its surveys (data.hatch) looks like the clickable map on a lake page, its lots light, height lines
   over all of it and navy kept for water (Alex 2026-12-23): it opens as nothing but its lots, their names and what is for sale; acres, no-build zones, no-cutting lines, wells and
   the key to them come with the tap. Never a satellite picture, a third dimension, a shade or a gradient.
   Zones differ by pattern and label, never by color alone. Names keep their size at every zoom. */
function isgCommunityMap(host, data, feed, state_sales) {
  var NS = 'http://www.w3.org/2000/svg', FT = 0.3048, uid = 'cm' + Math.random().toString(36).slice(2, 7);
  var W = 0, H = 0, view = null, full = null, open = null, lots = data.lots.map(function (l) { return { l: l, live: null, now: null, sold: [], all: [], then: [] }; });
  var css = getComputedStyle(document.documentElement), meas = document.createElement('canvas').getContext('2d');
  function el(tag, at, parent) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  function div(cls, parent, text) { var e = document.createElement('div'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function pts(a) { for (var o = [], i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }
  /* a height line bends through the middle of each of its steps, never in corners */
  function curve(a) {
    var p = pts(a), n = p.length, f = function (q, r) { return ((q[0] + r[0]) / 2).toFixed(1) + ' ' + ((q[1] + r[1]) / 2).toFixed(1); };
    if (Math.hypot(p[0][0] - p[n - 1][0], p[0][1] - p[n - 1][1]) < 15) {
      p.pop(); n--; var o = 'M' + f(p[n - 1], p[0]); p.forEach(function (q, i) { o += 'Q' + q.join(' ') + ' ' + f(q, p[(i + 1) % n]); }); return o + 'z';
    }
    var d = 'M' + p[0].join(' '); for (var i = 1; i < n - 1; i++) d += 'Q' + p[i].join(' ') + ' ' + (i === n - 2 ? p[n - 1].join(' ') : f(p[i], p[i + 1])); return d;
  }
  function path(a, shut) { var d = 'M'; for (var i = 0; i < a.length; i += 2) d += (i ? 'L' : '') + a[i] + ' ' + a[i + 1]; return d + (shut ? 'z' : ''); }
  function box(a) { var b = [1e9, 1e9, -1e9, -1e9]; for (var i = 0; i < a.length; i += 2) { b[0] = Math.min(b[0], a[i]); b[2] = Math.max(b[2], a[i]); b[1] = Math.min(b[1], a[i + 1]); b[3] = Math.max(b[3], a[i + 1]); } return b; }
  function inside(p, r) { for (var c = false, i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  function away(p, r) { if (inside(p, r)) return 0; for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) { var a = r[j], b = r[i], x = b[0] - a[0], y = b[1] - a[1], q = x * x + y * y, t = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / q)) : 0; m = Math.min(m, Math.hypot(a[0] + x * t - p[0], a[1] + y * t - p[1])); } return m; }
  function heart(r) { var a = 0, x = 0, y = 0; for (var i = 0, j = r.length - 1; i < r.length; j = i++) { var f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; a += f; x += (r[j][0] + r[i][0]) * f; y += (r[j][1] + r[i][1]) * f; } return a ? [x / 3 / a, y / 3 / a] : r[0]; }
  function acres(n) { return (Math.round(n * 100) / 100).toFixed(2) + (n === 1 ? ' acre' : ' acres'); }
  function comma(n) { return String(Math.round(n)).replace(/([0-9])(?=([0-9]{3})+(?![0-9]))/g, '$1,'); }
  function short(n) { return n >= 1e6 ? '$' + (n / 1e6).toFixed(2).replace(/0$/, '') + 'M' : '$' + Math.round(n / 1000) + 'K'; }
  function day(s) { var d = String(s).slice(0, 10).split('-'); return +d[1] + '/' + +d[2] + '/' + d[0]; }
  function wide(t, font) { meas.font = font; return meas.measureText(t).width; }

  /* the spot in a lot with the most room around it, clear of its lines and buildings */
  function roomy(o) {
    var r = o.ring, b = o.box, mine = (data.bld || []).map(pts).filter(function (q) { return inside(heart(q), r); }), best = null, c = heart(r);
    function rim(p, q) { for (var m = 1e9, i = 0, j = q.length - 1; i < q.length; j = i++) m = Math.min(m, away(p, [q[j], q[i]])); return m; }
    for (var i = 1; i < 14; i++) for (var j = 1; j < 14; j++) {
      var p = [b[0] + (b[2] - b[0]) * i / 14, b[1] + (b[3] - b[1]) * j / 14]; if (!inside(p, r) || mine.some(function (q) { return inside(p, q); })) continue;
      var m = Math.min.apply(0, [rim(p, r)].concat(mine.map(function (q) { return rim(p, q); }))) - Math.hypot(p[0] - c[0], p[1] - c[1]) * .15; if (!best || m > best.m) best = { m: m, p: p };
    }
    return best ? best.p : c;
  }
  /* where the surveys start over at 1, a lot number tells no lot from another, so the overview writes each lot's acres instead */
  var twice = lots.filter(function (o) { return o.l.n && /^[0-9]+$/.test(o.l.s || ''); }).length === lots.length;
  lots.forEach(function (o) {
    var z = (o.l.z || []).filter(function (q) { return q[0] === 'B'; })[0];
    o.ring = pts(o.l.r); o.geo = o.ring; o.box = box(o.l.r); o.mid = z ? heart(pts(z[1])) : roomy(o); o.name = o.l.n ? (o.l.t || (/&/.test(o.l.n) ? 'Lots' : 'Lot')) + ' ' + o.l.n : o.l.addr || 'Unnumbered lot';
  });

  /* a condominium building is one shape; u holds its homes, tax ID to unit number. part: its tax bills are shares of a unit, so no count is given */
  function units(l) { return l.u ? Object.keys(l.u) : l.pid ? [l.pid] : []; }
  /* the state's sales of a lot, or of each home in a building: [date, price, parcels on the deed, unit] */
  function deeds(state, l) {
    var had = {}, o = [];
    units(l).forEach(function (id) {
      ((state || {})[id] || []).forEach(function (q) {
        /* two units on one deed are one sale */
        if (l.u && q[2] > 1 && had[q[0] + q[1]]) return;
        had[q[0] + q[1]] = 1; o.push([q[0], q[1], q[2], l.u && l.u[id]]);
      });
    });
    return o;
  }
  function unit_of(x) { var m = String(x.streetAddress || '').match(/(?:unit|apt|#)[ #]*([0-9]*[a-z]?[0-9]*)[ ]*$/i); return m ? m[1].toUpperCase() : ''; }
  function much(l) { return l.part ? 'Condominiums' : l.u ? units(l).length + (units(l).length === 1 ? ' unit' : ' units') : acres(l.ac); }

  /* listings onto lots. The survey lots carry recorded acres, so size decides between neighbors; nothing here is kept by hand. */
  function match(x) {
    var p = [(+x.longitude - data.at[1]) * data.k[0], (data.at[0] - +x.latitude) * data.k[1]], ac = +x.lotSize > 0 ? +x.lotSize / 43560 : 0;
    var id = String(x.mlsListingId || '').replace(/[^0-9]/g, ''), known = lots.filter(function (o) { return (o.l.sales || []).some(function (s) { return s[2] === id; }) || (o.l.mls || []).indexOf(id) >= 0; });
    if (known.length) return known;
    if (!isFinite(p[0]) || !+x.latitude) return [];
    var near = lots.map(function (o) { return { o: o, d: away(p, o.geo) }; }).filter(function (n) { return n.d < 130; }).sort(function (a, b) { return a.d - b.d; });
    if (!near.length) return [];
    var num = String(x.streetAddress || '').match(/Lots?[ ]+([0-9]+)/i), house = String(x.streetAddress || '').match(/^([0-9]{4,6})[ ]/);
    if (house) { var h = near.filter(function (n) { return n.o.l.addr && n.o.l.addr.indexOf(house[1] + ' ') === 0; }); if (h.length) return [h[0].o]; }
    if (num) { var m = near.filter(function (n) { return n.o.l.n === num[1]; }); if (m.length) near = m; }
    if (ac) {
      var same = near.filter(function (n) { return Math.abs(n.o.l.ac - ac) < .025; });
      if (same.length) return [same[0].o];
      /* two neighbors sold as one */
      for (var i = 0; i < near.length; i++) for (var j = i + 1; j < near.length; j++) if (near[i].d < 60 && near[j].d < 90 && Math.abs(near[i].o.l.ac + near[j].o.l.ac - ac) < .03) return [near[i].o, near[j].o];
    }
    return near[0].d < 40 ? [near[0].o] : [];
  }
  function state_of(x) { var s = String(x.listingStatus || ''); return /pending/i.test(s) ? 'Pending' : /contract|contingen/i.test(s) ? 'Contingent' : /coming/i.test(s) ? 'Coming soon' : 'For sale'; }

  host.classList.add('isg-cm');
  host.innerHTML = '';
  /* slick-slide: the site's section spacing measures every shape on the page, off the edge of the frame too, and skips these */
  var svg = el('svg', { 'class': 'isg-cm__svg slick-slide', role: 'group', 'aria-label': 'Map of the lots at ' + data.name }, host), defs = el('defs', {}, svg);
  if (matchMedia('(pointer: coarse)').matches) svg.style.touchAction = 'pan-x pan-y';
  var note = div('isg-cm__osm', host); note.textContent = 'Not a survey. Lot lines are approximate.';
  var geo = el('g', {}, svg);
  function layer(cls) { return el('g', { 'class': cls }, geo); }
  var draft = true, gCon = layer('isg-cm__con'), gHigh = layer('isg-cm__high'), gLot = layer(''), gSale = layer(''), gGolf = layer('isg-cm__golf'), gZone = layer('isg-cm__zone'), gWave = layer('isg-cm__wave'), gRoad = layer('isg-cm__road'), gNear = layer('isg-cm__near'), gLine = layer(''), gOut = layer(''), gPipe = layer('isg-cm__pipe'), gBld = layer('isg-cm__bld'), gHit = layer(''), tags = el('g', { 'class': 'isg-cm__tags' }, svg);
  (data.water || []).forEach(function (w) { el('path', { d: path(w, 1), 'class': 'isg-cm__water' }, gCon); });
  var homes = (data.bld || []).map(function (b) { return heart(pts(b)); });
  (data.roads || []).forEach(function (r) { el('path', { d: draft && r[2].length > 4 ? curve(r[2]) : path(r[2]), 'class': /highway|hwy/i.test(r[0]) ? 'is-hwy' : '' }, gRoad); });
  (data.near || []).forEach(function (r) { el('path', { d: path(r) }, gNear); });
  lots.forEach(function (o) {
    o.g = el('g', { 'class': 'isg-cm__lot' }, gLot); o.lines = el('g', { 'class': 'isg-cm__lines' }, gLine);
    el('path', { d: path(o.l.f || o.l.r, 1), 'class': 'isg-cm__face' }, o.g);
    el('path', { d: path(o.l.f || o.l.r, 1), 'class': 'isg-cm__edge' }, o.lines);
    (o.l.z || []).forEach(function (z) { if (z[0] === 'B') el('path', { d: path(z[1], 1), 'class': 'isg-cm__build' }, o.lines); });
    (o.l.q || []).forEach(function (z) { el('path', { d: path(z[1], 1), 'class': z[0] === 'E' ? 'isg-cm__ease' : 'isg-cm__keep' }, o.lines); });
  });
  /* what the recorded surveys show on a lot, clipped to the open one */
  if (draft) {
    (data.con || []).forEach(function (c) { if (c[1].length > 8) el('path', { d: curve(c[1]), 'class': c[0] % 100 ? '' : 'is-hundred' }, gHigh); });
    host.classList.add('is-sheet'); var shape = el('path', {}, el('clipPath', { id: uid }, defs)); [gZone, gWave].forEach(function (g) { g.setAttribute('clip-path', 'url(#' + uid + ')'); });
    el('path', { d: (data.zone || []).map(function (q) { return path(q, 1); }).join(''), 'class': 'is-rim' }, gZone);
    el('path', { d: (data.ease || []).map(function (q) { return path(q); }).join(''), 'class': 'is-ease' }, gZone);
    lots.forEach(function (o) { o.wave = el('path', { d: (o.l.w || []).map(function (q) { return path(q); }).join('') }, gWave); });
    ['is-well', 'is-wellin', 'is-wellhole'].forEach(function (c) { lots.forEach(function (o) { if (o.l.wp) (o.pipe = o.pipe || []).push(el('path', { d: 'M' + o.l.wp[0] + ' ' + o.l.wp[1] + 'h0', 'class': c }, gPipe)); }); });
  }
  if (data.out && data.out.length > 6) gOut.classList.add('is-many');
  (data.out || []).forEach(function (p) { el('path', { d: p.map(function (q) { return path(q, 1); }).join(''), 'class': 'isg-cm__out' }, gOut); });
  (data.keep || []).forEach(function (r) { el('path', { d: path(r, 1), 'class': 'isg-cm__keep is-all' }, gLine); });
  /* the gaps are drawn half on each side of a true lot line; the open lot fills to its own lines, and its neighbors give up the gap */
  var full = el('path', { 'class': 'isg-cm__full' }, gLine), pickd = el('path', { 'class': 'isg-cm__out is-pick' }, gOut);
  if (draft) geo.insertBefore(gLine, gZone);
  /* every building the county maps, as two paths: near the lots, and the rest of the frame (Alex 2026-12-23: "more building footprints") */
  [data.bld, data.bld2].forEach(function (a) { if (a && a.length) el('path', { d: a.map(function (b) { return path(b, 1); }).join('') }, gBld); });
  /* the golf course beside the lots, hole by hole: mown stripes on the fairways, a flag on each green (Alex 2026-12-23: "holes of the golf course too") */
  var golf = data.golf || null, greens = golf ? golf.g.map(function (g) { return heart(pts(g)); }) : [];
  if (golf) {
    var mow = el('pattern', { id: uid + 'm', width: 14, height: 14, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(35)' }, defs); el('rect', { width: 14, height: 14, 'class': 'is-mow' }, mow); el('rect', { width: 7, height: 14, 'class': 'is-mown' }, mow);
    ['f', 'g', 'b', 'w'].forEach(function (k) { var e = el('path', { d: (golf[k] || []).map(function (q) { return path(q, 1); }).join(''), 'class': 'is-' + k }, gGolf); if (k === 'f') e.style.fill = 'url(#' + uid + 'm)'; });
    /* the course runs over the lots themselves: under their lines on the whole map, and again on the open lot, which is painted white */
    gGolf.id = uid + 'g'; var again = el('g', { 'clip-path': 'url(#' + uid + ')', 'class': 'isg-cm__golf is-again' }); geo.insertBefore(again, gZone); el('use', { href: '#' + uid + 'g' }, again);
    note.innerHTML += '<br>Golf course <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
  }
  lots.forEach(function (o) {
    o.hit = el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__hit', tabindex: 0, role: 'button', 'aria-label': o.name + ', ' + much(o.l) }, gHit);
    o.hit.addEventListener('click', function (e) { if (moved) return; e.stopPropagation(); if (held && !mouse) return peek(null); pick(open === o ? null : o); });
    o.hit.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(open === o ? null : o); } if (e.key === 'Escape') pick(null); });
    if (matchMedia('(hover: hover)').matches) {
      o.hit.addEventListener('mouseenter', function () { flag(o); });
      o.hit.addEventListener('mouseleave', function () { flag(null); });
    }
  });
  svg.addEventListener('click', function () { if (held) peek(null); if (!moved && open) pick(null); });
  var tip = div('isg-cm__flag', host), card = div('isg-cm__card', host), moved = false, pins = div('isg-cm__pins', host), pop = div('isg-cm__pop', host);

  /* the county maps' layer buttons; each carries a sample of its own line, so the map needs no legend */
  var sw = div('isg-cm__sw', host);
  function button(name, cls, on, line) {
    var b = document.createElement('button'); b.type = 'button'; b.innerHTML = line ? '<svg viewBox="0 0 24 4" width="24" height="4"><path d="M0 2H24" class="' + line + '"/></svg>' : '<i></i>'; b.appendChild(document.createTextNode(name));
    function set() { b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); host.classList.toggle(cls, on); draw(); }
    b.addEventListener('click', function (e) { e.stopPropagation(); on = !on; set(); }); sw.appendChild(b); set();
  }
  if (!draft && lots.some(function (o) { return o.l.ba; })) button('Building Areas', 'has-build', host.clientWidth >= 560, 'isg-cm__build');
  if (data.keep && !draft) button('No-Build Zones', 'has-keep', false, 'isg-cm__keep');
  if (!draft && sw.children.length) button('Lot Sizes', 'has-size', true); else sw.remove(), sw = null;

  function status(o) {
    var a = o.live; if (a) return o.all.length > 1 ? o.all.length + ' for sale' : state_of(a) + ' $' + comma(a.price);
    var s = o.sold[0]; return s ? 'Sold ' + day(s.on) + ', $' + comma(s.price) : '';
  }
  function flag(o) {
    if (open) o = null;   // the map moves under a still mouse once a lot is open, and a neighbor's name would stand on it
    lots.forEach(function (q) { q.g.classList.toggle('is-over', q === o); q.lines.classList.toggle('is-over', q === o); if (q.tag) q.tag.classList.toggle('is-over', q === o); });
    tip.classList.toggle('is-on', !!o && open !== o);
    if (!o || open === o) return;
    tip.innerHTML = ''; var b = document.createElement('b'); b.textContent = o.name; tip.appendChild(b);
    var t = document.createElement('span'); t.textContent = [much(o.l), status(o)].filter(Boolean).join(' \u00b7 '); tip.appendChild(t);
    var p = at([(o.box[0] + o.box[2]) / 2, o.box[1]]), w = tip.offsetWidth, h = tip.offsetHeight, q = at([0, o.box[3]]);
    var y = p[1] - h - 8; if (y < 6) y = Math.min(H - h - 6, q[1] + 8);
    tip.style.transform = 'translate(' + Math.round(Math.max(6, Math.min(W - w - 6, p[0] - w / 2))) + 'px,' + Math.round(y) + 'px)';
  }
  /* a listing on the map is the site's own price bubble and hover card (ISG.popCard), as on every listing map. A mouse sees the card on
     hover and a click opens the listing; a finger's first tap shows the card, a tap on the card opens it. The lot itself opens the lot view */
  var held = null, bye = 0, mouse = matchMedia('(hover: hover)').matches;
  function peek(b, room, mid) {
    clearTimeout(bye); if (b === held) return; held = b; pop.classList.toggle('is-on', !!b); if (!b) return;
    flag(null); pop.innerHTML = window.ISG && ISG.popCard ? ISG.popCard(b.all.length > 1 ? b.all : b.x) : ''; if (!pop.firstChild) { held = null; return pop.classList.remove('is-on'); } if (room) trim(room);
    /* a map shorter than the card (small phones) shows the whole card a little smaller, never cut off */
    var low = large && large.floor ? large.floor() : H, k = Math.min(1, (low - 8) / pop.offsetHeight), edge = k < 1 ? 4 : 8;
    var w = pop.offsetWidth * k, h = pop.offsetHeight * k, up = b.at[1] - 21 - h, down = b.at[1] + 21, y = up >= 8 ? up : down + h <= low - 8 ? down : null, x = (mid === undefined ? b.at[0] : mid) - w / 2;
    if (y === null) { y = Math.max(edge, Math.min(low - h - edge, b.at[1] - h / 2)); x = b.at[0] + (b.at[0] < W / 2 ? 38 : -38 - w); }
    pop.style.transform = 'translate(' + Math.round(Math.max(8, Math.min(W - w - 8, x))) + 'px,' + Math.round(y) + 'px)' + (k < 1 ? ' scale(' + k.toFixed(3) + ')' : '');
  }
  /* the card has its own View Listing button, so the pointer gets time to cross to it and the card stays while the pointer is on it */
  function leave() { clearTimeout(bye); bye = setTimeout(function () { peek(null); }, 300); }
  if (mouse) { pop.addEventListener('mouseenter', function () { clearTimeout(bye); }); pop.addEventListener('mouseleave', leave); }
  pop.addEventListener('focusout', function (v) { if (mouse && !pop.contains(v.relatedTarget)) leave(); });
  /* what a lot shows: small, the home for sale on it; large, what the listing controls let through (src/list-controls), its sold ones included */
  var large = null, seen = [];
  function sift() {
    lots.forEach(function (o) {
      var L = large ? o.all.filter(large.pass) : []; o.now = large ? L.filter(function (x) { return state_of(x) === 'For sale'; }).pop() || L[0] || null : o.live;
      o.then = large && !o.now ? o.sold.filter(function (s) { return s.x && large.pass(s.x); }).map(function (s) { return s.x; }) : [];
    });
  }
  function bubbles() {
    var by = [], stand = []; seen = []; peek(null); pins.innerHTML = ''; if (open) return;
    lots.forEach(function (o) { var x = o.now || o.then[0]; if (!x) return; var b = by.filter(function (q) { return q.x === x; })[0]; if (b) b.lots.push(o); else by.push({ x: x, sold: !o.now, all: o.now ? [x] : o.then, lots: [o] }); });
    by.sort(function (a, b) { return a.sold - b.sold || (a.sold ? String(b.x.soldDateStr || '').localeCompare(String(a.x.soldDateStr || '')) : 0); });
    by.forEach(function (b) {
      var c = b.lots.map(function (o) { return at(heart(o.ring)); }), n = c.length, e = document.createElement('a');
      b.at = [c.reduce(function (t, q) { return t + q[0]; }, 0) / n, c.reduce(function (t, q) { return t + q[1]; }, 0) / n];
      if (b.at[0] < 20 || b.at[1] < 10 || b.at[0] > W - 20 || b.at[1] > H - 10) return;
      var cost = b.sold && +b.x.soldPrice > 0 ? +b.x.soldPrice : +b.x.price, say = (b.sold ? 'Sold ' : '') + short(cost), half = wide(say, '700 13px Roboto') / 2 + 9;
      /* a sold price with no room is a dot until the map is closer; it opens the same card */
      var full = b.sold && stand.some(function (q) { return Math.abs(q[0] - b.at[0]) < q[2] + half + 2 && Math.abs(q[1] - b.at[1]) < 24; }); stand.push([b.at[0], b.at[1], full ? 6 : half]); seen.push(b);
      e.className = 'isg-cm__pin isg-bub' + (/Pending|Contingent/.test(state_of(b.x)) ? ' is-held' : '') + (b.sold ? ' is-sold' : '') + (full ? ' is-dot' : ''); e.href = b.x.detailUrl || '/listing-detail/' + b.x.id + '/'; e.textContent = full ? '' : say;
      e.setAttribute('aria-label', (b.sold ? 'Sold' : state_of(b.x)) + ', $' + comma(cost) + ', ' + b.lots.map(function (o) { return o.name; }).join(' and ')); e.style.left = b.at[0].toFixed(1) + 'px'; e.style.top = b.at[1].toFixed(1) + 'px';
      if (mouse) { e.addEventListener('mouseenter', function () { peek(b); }); e.addEventListener('mouseleave', leave); }
      e.addEventListener('focus', function () { if (mouse) peek(b); }); e.addEventListener('blur', function (v) { if (mouse && !pop.contains(v.relatedTarget)) peek(null); });
      e.addEventListener('click', function (v) { v.stopPropagation(); if (!mouse) { v.preventDefault(); if (held !== b && large && large.floor) { if (large.light) large.light(b.x); find(b.x, true); } else peek(held === b ? null : b); } });
      pins.appendChild(e);
    });
  }
  /* the usual lot, across: a plat of small lots gets narrower gaps and roads, so the lots stay the shapes one sees */
  var usual = lots.map(function (o) { return Math.min(o.box[2] - o.box[0], o.box[3] - o.box[1]); }).sort(function (a, b) { return a - b; })[lots.length >> 1];
  function gap(k) { return open ? 6 : Math.max(1.5, Math.min(5, usual * k * .13)); }
  function roadw(k) { if (draft) return open ? Math.min(7, 6 * k) : Math.max(1.75, Math.min(3, usual * k * .1)); return Math.max(3, Math.min(open ? 12 : 6, 9 * k)); }
  function at(p) { return [(p[0] - view.x) * view.s + W / 2, (p[1] - view.y) * view.s + H / 2]; }

  function fit(b, l, t, r, m) { var s = Math.min((W - l - r) / (b[2] - b[0]), (H - t - m) / (b[3] - b[1])); return { s: s, x: (b[0] + b[2]) / 2 - (l - r) / 2 / s, y: (b[1] + b[3]) / 2 - (t - m) / 2 / s }; }
  function home() {
    var p = Math.max(12, Math.min(W, H) * .035); var r = p + (draft ? 40 : 0), v = fit(data.show || data.box, p, p, r, p + (sw && W < 560 ? 38 : 0));
    /* a place whose way in matters more than the land behind it: spare width goes to the west, as far as the drawing reaches */
    if (data.show) v.x = Math.min(v.x, Math.max(data.west + W / 2 / v.s, data.show[2] + r / v.s - W / 2 / v.s));
    return v; }
  /* the view glides: one zoom about a fixed point, the names wait until it lands */
  var still = true, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function place(v) {
    geo.setAttribute('transform', 'translate(' + (W / 2 - v.x * v.s) + ' ' + (H / 2 - v.y * v.s) + ') scale(' + v.s + ')');
  }
  function pose(from, to, t) {
    var e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, s = from.s * Math.pow(to.s / from.s, e), u = Math.abs(from.s / to.s - 1) < .02 ? e : (1 / from.s - 1 / s) / (1 / from.s - 1 / to.s);
    return { s: s, x: from.x + (to.x - from.x) * u, y: from.y + (to.y - from.y) * u };
  }
  /* one drawing, moved every frame: a real zoom in or out, and a straight pan between lots. Two pictures fading into each other
     looked bad (Alex 2026-12-23); the drawing is light enough now to redraw each frame */
  var trip = null;
  function where() { return pose(trip.from, trip.to, Math.min(1, (performance.now() - trip.on) / trip.ms)); }
  function halt() { if (!trip) return; view = where(); cancelAnimationFrame(trip.id); trip = null; host.classList.remove('is-fly'); }
  function glide(to) {
    halt(); var from = view, wide0 = parseFloat(svg.style.getPropertyValue('--road')) || roadw(to.s), wide1 = roadw(to.s);
    function land_at() { trip = null; view = to; draw(); host.classList.remove('is-fly'); }
    if (still || calm || !from || (Math.abs(from.s / to.s - 1) < .001 && Math.hypot(from.x - to.x, from.y - to.y) * to.s < 1)) return land_at();
    var pan = Math.abs(from.s / to.s - 1) < .02, far = Math.hypot(from.x - to.x, from.y - to.y) * to.s;
    trip = { from: from, to: to, on: performance.now(), ms: pan ? Math.max(380, Math.min(800, 300 + far * .7)) : 850 }; host.classList.add('is-fly');
    (function step() {
      var t = (performance.now() - trip.on) / trip.ms; if (t >= 1) return land_at();
      place(where()); svg.style.setProperty('--road', (wide0 + (wide1 - wide0) * Math.max(0, t)).toFixed(2) + 'px'); trip.id = requestAnimationFrame(step);
    })();
  }
  function pick(o) {
    var near = open && o && !still && view; open = o; [pickd, full].forEach(function (e) { e.setAttribute('d', o ? path(o.l.f || o.l.r, 1) : ''); }); if (draft && o) shape.setAttribute('d', path(o.l.f || o.l.r, 1)); tip.classList.remove('is-on');
    host.classList.toggle('is-open', !!o);
    lots.forEach(function (q) { q.g.classList.toggle('is-on', q === o); q.lines.classList.toggle('is-on', q === o); if (q.wave) q.wave.classList.toggle('is-on', q === o); (q.pipe || []).forEach(function (e) { e.style.display = q === o ? '' : 'none'; }); q.hit.setAttribute('aria-pressed', q === o); });
    fill(o); if (o && large && large.opened) large.opened();
    if (!o) return glide(home());
    var c = card.offsetHeight, m = Math.min(W, H) < 460 ? 26 : 44;
    var to = fit(o.box, m, m, m, c + m);
    /* from one lot to the next the zoom stays put, unless the new lot would not fit or would stand tiny */
    if (near) { var s0 = trip ? trip.to.s : view.s, s1 = Math.max(to.s / 1.6, Math.min(to.s, s0)); to = { s: s1, x: (o.box[0] + o.box[2]) / 2, y: (o.box[1] + o.box[3]) / 2 + c / 2 / s1 }; }
    glide(to);
  }

  /* the card: the lot's facts in the site's grid, then its listing or its last sales */
  function fill(o) {
    card.innerHTML = ''; card.classList.toggle('is-on', !!o); if (!o) return;
    var l = o.l, slim = l.ba && W < 560, top = div('isg-cm__top', card), name = div('isg-cm__name', top, o.name);
    var sub = [l.n ? l.addr : '', /^[0-9]+$/.test(l.s || '') ? (l.addr ? '' : 'Survey map ' + l.s) : l.s || l.where, slim && l.pid ? 'Tax ID ' + l.pid : ''].filter(Boolean).join(', '); if (sub) div('isg-cm__addr', top, sub);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'isg-cm__x'; x.setAttribute('aria-label', 'Show every lot'); x.innerHTML = '<svg viewBox="0 0 14 14" width="14" height="14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="1.6"/></svg>';
    x.addEventListener('click', function (e) { e.stopPropagation(); pick(null); }); top.appendChild(x);
    var g = div('isg-cm__grid', card);
    [l.part ? null : l.u ? ['In this building', much(l)] : ['Lot size', acres(l.ac)], l.ba ? ['Building area', comma(l.ba) + ' sq ft'] : null, l.up ? [W < (l.ba ? 900 : 440) ? 'Above lake' : 'Above ' + (data.waterName || 'Lake Superior'), comma(l.up) + ' ft'] : null, l.pid && !slim ? ['Tax ID', String(l.pid)] : null].filter(Boolean).forEach(function (f) {
      var c = div('isg-cm__cell', g); div('isg-cm__k', c, f[0]); div('isg-cm__v', c, f[1]);
    });
    if (draft) {
      var has = function (t) { return (l.z || []).some(function (z) { return t.indexOf(z[0]) >= 0; }); }, keys = div('isg-cm__keys', card);
      if (has('VN')) keyed(keys, W < 560 ? 'No-build' : 'No-build zone', '<path class="is-zone" d="M0 7H30"/>');
      if ((l.w || []).length) keyed(keys, 'No cutting, 25 ft', '<path class="is-cut" d="M0 7H30"/>');
      if (has('E')) keyed(keys, W < 560 ? 'Easement' : 'Landscape easement', '<path class="is-ease" d="M0 7H30"/>');
      if (l.wl) keyed(keys, W < 560 ? l.wl : l.wl + ', approximate spot', '<path class="is-well" d="M15 7h0"/><path class="is-wellin" d="M15 7h0"/><path class="is-wellhole" d="M15 7h0"/>');
      if (!keys.firstChild) keys.remove();
    }
    if (data.pages && data.pages[l.s]) { var kin = div('isg-cm__row', card), go = document.createElement('a'); div('isg-cm__say', kin, l.s); go.className = 'isg-cm__go'; go.href = data.pages[l.s]; go.textContent = 'View Condo Page'; kin.appendChild(go); }
    var a = o.live, s = o.sold;
    (l.u ? o.all : a ? [a] : []).forEach(function (x) { var row = div('isg-cm__row is-live', card); div('isg-cm__say', row, (l.u && unit_of(x) ? 'Unit ' + unit_of(x) + ', ' : '') + state_of(x) + ', $' + comma(x.price)); link(row, x, 'View Listing'); });
    if (s.length) past(s);
    div('isg-cm__svy', card, 'Not a survey. Lot lines are approximate.');
  }
  function past(s) { var list = div('isg-cm__past', card); list.style.maxHeight = (H < 420 ? 86 : 144) + 'px';
    s.forEach(function (q) { var row = div('isg-cm__row', list); div('isg-cm__say', row, (q.unit ? 'Unit ' + q.unit + ' sold ' : 'Sold ') + day(q.on) + ' for $' + comma(q.price) + (q.lots > 1 ? ', with ' + (q.lots - 1) + ' other ' + (q.deed ? 'parcel' : 'lot') + (q.lots > 2 ? 's' : '') : '')); if (q.x) link(row, q.x, 'View Sale'); });
  }
  /* what each line on the open lot means, drawn as it is on the lot */
  function keyed(p, name, art) { var k = div('isg-cm__line', p); k.innerHTML = '<svg viewBox="0 0 30 14" width="30" height="14">' + art + '</svg>'; k.appendChild(document.createTextNode(name)); }
  function link(p, x, t) { var a = document.createElement('a'); a.className = 'isg-cm__go'; a.href = x.detailUrl; a.textContent = t; p.appendChild(a); }

  /* names: whole straight lines, never bent, never over one another */
  function draw() {
    if (!view) return;
    var k = view.s; place(view);
    svg.style.setProperty('--road', roadw(k) + 'px'); svg.style.setProperty('--gap', gap(k) + 'px'); host.classList.toggle('is-far', k < .65);
    var roadside = draft ? (data.roads || []).map(function (r) { return pts(r[2]).map(at); }) : [];
    if (draft) lots.forEach(function (o) { o.face = pts(o.l.f || o.l.r).map(at); });
    tags.innerHTML = ''; lots.forEach(function (o) { o.tag = null; }); var used = (sw && !open ? [[W - sw.offsetWidth - 8, H - sw.offsetHeight - 8, W, H]] : large && large.corner ? [[0, H - large.corner[1], large.corner[0], H]] : []).concat(!open && note.offsetWidth ? [[0, H - note.offsetHeight - 2, note.offsetWidth + 3, H]] : []), built = host.classList.contains('has-build'), rims = (data.out || []).map(function (q) { return pts(q[0]).map(at); });
    function hits(b) { return used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }); }
    function text(p, t, cls, turn) { var e = el('text', { x: p[0].toFixed(1), y: p[1].toFixed(1), 'class': cls, 'text-anchor': 'middle', dy: '.35em' }, tags); if (turn) e.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'); e.textContent = t; return e; }
    function spans(p, w, h, turn) { var a = turn * Math.PI / 180, n = Math.max(1, Math.round(w / h)), o = []; for (var i = 0; i < n; i++) { var f = (i + .5) / n * w - w / 2, x = p[0] + f * Math.cos(a), y = p[1] + f * Math.sin(a); o.push([x - h / 2, y - h / 2, x + h / 2, y + h / 2]); } return o; }

    /* where most lots are too small for a number, none shows one and each part of the plat carries its name instead */
    var tight = !open && lots.filter(function (o) { return o.l.n; }).length && lots.filter(function (o) { return o.l.n && Math.min(o.box[2] - o.box[0], o.box[3] - o.box[1]) * k >= 19; }).length < lots.length * .6;
    var tags2 = []; if (draft) { bubbles(); [].forEach.call(pins.children, function (e) { var x = parseFloat(e.style.left), y = parseFloat(e.style.top), w = wide(e.textContent, '700 13px Roboto') / 2 + 9; used.push([x - w, y - 13, x + w, y + 13]); }); } // names keep clear of the bubbles
    if (golf) flags();
    /* each hole flies its number on its green, the clubhouse is the one dark building beside its name (Alex 2026-12-23: "Can you number the golf holes?", "Mark the clubhouse"); a course with no numbered source flies plain flags */
    function flags() {
      (golf.n || greens.map(function (g) { return ['', g[0], g[1]]; })).forEach(function (h) {
        var p = at([h[1], h[2]]), t = String(h[0]), w = t ? (t.length > 1 ? 18 : 14) : 8; if (p[0] < 20 || p[1] < 28 || p[0] > W - 20 || p[1] > H - 4) return;
        var way = [1, -1].filter(function (d) { var x = p[0] + (d < 0 ? -w : 0); return !hits([x - 1, p[1] - 23, x + w + 1, p[1]]); })[0]; if (!way) { if (open || !t) return; way = 1; }
        var x = p[0] + (way < 0 ? -w : 0), y = p[1] - 22; el('path', { d: 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'V' + y.toFixed(1), 'class': 'isg-cm__pole' }, tags);
        el('rect', { x: x.toFixed(1), y: y.toFixed(1), width: w, height: t ? 13 : 7, 'class': 'isg-cm__hole-no' }, tags); if (t) text([x + w / 2, y + 6.5], t, 'isg-cm__hole');
        used.push([x - 2, y - 2, x + w + 2, p[1] + 2]);
      });
      if (!golf.c) return; var r = pts(golf.c).map(at), c = heart(r), lo = Math.max.apply(0, r.map(function (q) { return q[1]; })), hi = Math.min.apply(0, r.map(function (q) { return q[1]; })), le = Math.min.apply(0, r.map(function (q) { return q[0]; })), ri = Math.max.apply(0, r.map(function (q) { return q[0]; })), w = wide('Clubhouse', '700 12px Roboto') + 8;
      el('path', { d: 'M' + r.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + 'Z', 'class': 'isg-cm__club' }, tags); used.push([le, hi, ri, lo]);
      var q = [[c[0], hi - 9], [le - w / 2 - 2, c[1]], [ri + w / 2 + 2, c[1]], [c[0], lo + 9]].filter(clear)[0], tie = false;
      function clear(q) { var b = [q[0] - w / 2, q[1] - 7, q[0] + w / 2, q[1] + 7]; return b[0] > 2 && b[1] > 2 && b[2] < W - 2 && b[3] < H - 2 && !hits(b); }
      /* on a phone the flags fill the ground around it, so the name stands off and a thin line ties it to the building */
      for (var d = 20; !q && d <= 130; d += 10) for (var i = 0; !q && i < 16; i++) { var t = [c[0] + Math.sin(i * Math.PI / 8) * (d + w / 2), c[1] - Math.cos(i * Math.PI / 8) * d]; if (clear(t)) q = t, tie = true; }
      if (!q) return; used.push([q[0] - w / 2, q[1] - 7, q[0] + w / 2, q[1] + 7]); text(q, 'Clubhouse', 'isg-cm__clubname');
      if (tie) { var ex = Math.max(q[0] - w / 2 + 2, Math.min(q[0] + w / 2 - 2, c[0])), ey = q[1] + (c[1] > q[1] + 7 ? 8 : c[1] < q[1] - 7 ? -8 : 0); tags.insertBefore(el('path', { d: 'M' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + 'L' + ex.toFixed(1) + ' ' + ey.toFixed(1), 'class': 'isg-cm__tie' }, tags), tags.firstChild); }
    }
    lots.forEach(function (o) {
      if (open === o) return;
      var p = at(o.mid), a = o.now, st = a && state_of(a);
      if (draft) (a && st === 'For sale' ? gSale : gLot).appendChild(o.g); // height lines stop at a lot for sale
      o.g.classList.toggle('is-live', !!a && st === 'For sale'); o.lines.classList.toggle('is-live', !!a && st === 'For sale'); o.g.classList.toggle('is-hold', !!a && st !== 'For sale');
      if (p[0] < 8 || p[1] < 8 || p[0] > W - 8 || p[1] > H - 8) return;
      if (tight && a) return tags2.push(o);
      var room = Math.min((o.box[2] - o.box[0]), (o.box[3] - o.box[1])) * k; if (room < 15 && !a) return; if (tight && !a) return;
      if (draft) return; if (twice && open) return; if (twice && !a) return size_of(o); var t = a && !open ? short(a.price) : o.l.n, bs = (k * 12 < 6 ? [] : homes).filter(function (b) { return inside(b, o.ring); }).map(at);
      /* a price sits on solid navy that hides the house, so only a lot number steps aside for one */
      if (bs.length && (!a || open)) { var dy = bs.some(function (q) { return Math.abs(q[0] - p[0]) < 16 && Math.abs(q[1] - p[1]) < 14; }); if (dy) { var side = [[0, 20], [0, -20], [22, 0], [-22, 0]].map(function (q) { return [p[0] + q[0], p[1] + q[1]]; }).filter(function (q) { return inside(q, o.ring.map(at)) && !bs.some(function (c) { return Math.hypot(c[0] - q[0], c[1] - q[1]) < 15; }); }); if (side.length) p = side[0]; } }
      /* a price that is wider than its lot turns to run along the lot */
      var w = wide(t, '800 13px Manrope') + 2, deg = 0, ring = o.ring.map(at);
      function fits(c) { return [-1, 1].every(function (q) { return [-6, 6].every(function (h) { return inside([c[0] + q * (w / 2 + 5), c[1] + h], ring); }); }); }
      if (a && !open && fits(at(heart(o.ring)))) p = at(heart(o.ring));
      if (a && !open && !fits(p)) {
        var far = 0; ring.forEach(function (q, i) { var n = ring[(i + 1) % ring.length], d = Math.hypot(n[0] - q[0], n[1] - q[1]); if (d > far) { far = d; deg = Math.atan2(n[1] - q[1], n[0] - q[0]) * 180 / Math.PI; } });
        if (deg > 90) deg -= 180; if (deg < -90) deg += 180; p = at(heart(o.ring));
      }
      var s = deg ? spans(p, w, 12, deg) : [[p[0] - w / 2, p[1] - 6, p[0] + w / 2, p[1] + 6]];
      if (s.some(hits) && !a) return; used = used.concat(s); text(p, t, 'isg-cm__n' + (a ? ' is-live' : ''), deg);
    });
    if (!open && !draft) key();
    if (!draft) tags2.forEach(price); if (open) zones(open); else if (tight) sections(); if (data.waterName) lake();
    if (draft) heights(); if (golf) links();
    function onroad(b) {   // does a road run through this box
      return (data.roads || []).some(function (r) { var p = pts(r[2]).map(at); for (var i = 1; i < p.length; i++) for (var n = Math.ceil(Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) / 6), k = 0; k <= n; k++) { var x = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k / (n || 1), y = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k / (n || 1); if (x > b[0] - 3 && x < b[2] + 3 && y > b[1] - 3 && y < b[3] + 3) return true; } return false; });
    }
    function links() {
      if (open) return; var w = wide(golf.name, '500 12px Roboto') + 8, c = greens.reduce(function (a, g) { return [a[0] + g[0] / greens.length, a[1] + g[1] / greens.length]; }, [0, 0]), m = at(c), best = null;
      for (var x = -160; x <= 160; x += 16) for (var y = -110; y <= 110; y += 10) { var q = [m[0] + x, m[1] + y], b = [q[0] - w / 2, q[1] - 8, q[0] + w / 2, q[1] + 8], far = Math.hypot(x, y * 1.5); if (b[0] < 4 || b[1] < 4 || b[2] > W - 4 || b[3] > H - 4 || hits(b) || (best && far >= best[1]) || onroad(b)) continue; best = [q, far, b]; }
      if (best) { used.push(best[2]); text(best[0], golf.name, 'isg-cm__course'); }
    }
    (data.roads || []).forEach(function (r) { road(r); });

    function zones(o) {
      o.g.classList.remove('is-live', 'is-hold'); o.lines.classList.remove('is-live');
      var l = o.l, c = l.c ? pts(l.c).map(at) : null;
      if (c && l.d) [[0, 1, l.d[0]], [1, 2, l.d[1]], [2, 3, l.d[2]], [3, 0, l.d[3]]].forEach(function (e) {
        var a = c[e[0]], b = c[e[1]], t = e[2] + ' ft', w = wide(t, '400 12px Roboto') + 8, len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < w + 4) return;
        var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2], nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
        if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
        var turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (turn > 90) turn -= 180; if (turn < -90) turn += 180;
        var off = draft ? 14 : 11, p = [m[0] + nx * off, m[1] + ny * off];
        /* on the road's side the length stands inside the lot, clear of the road */
        var paved = draft && (data.roads || []).some(function (r) { var q = pts(r[2]).map(at); return q.some(function (v, i) { return i && Math.min(away(p, [q[i - 1], v]), away(m, [q[i - 1], v])) < roadw(k) / 2 + 24; }); });
        if (paved) {
          var face = pts(o.l.f || o.l.r).map(at), th = turn * Math.PI / 180, deep = 14;
          function clear(v) { return [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(function (z) { return inside([v[0] + Math.cos(th) * z[0] * w / 2 - Math.sin(th) * z[1] * 12, v[1] + Math.sin(th) * z[0] * w / 2 + Math.cos(th) * z[1] * 12], face); }); }
          while (deep < 80 && !clear([m[0] - nx * deep, m[1] - ny * deep])) deep += 3;
          if (deep >= 80) return; p = [m[0] - nx * deep, m[1] - ny * deep];
        }
        /* black letters never stand on a neighbor that is for sale: they move inside (the plat's tints are pale enough for them) */
        var blue = !paved && lots.some(function (n) { return n !== o && n.live && inside(p, n.ring.map(at)); });
        if (!draft && blue) p = [m[0] - nx * 11, m[1] - ny * 11];
        text(p, t, 'isg-cm__d' + (paved ? ' is-in' : ''), turn); used = used.concat(spans(p, w, 14, turn));
      });
      var turn = c ? Math.atan2(c[1][1] - c[0][1], c[1][0] - c[0][0]) * 180 / Math.PI : 0, tries = c ? [turn, turn + 90, 0] : [0];
      function put(r, lines, cls, ways) {
        for (var n = lines.length; n > 0; n--) {
          var t = lines.slice(0, n), w = Math.max.apply(0, t.map(function (s) { return wide(s, '400 12px Roboto'); })) + 6, h = n * 15 + 2, c0 = heart(r);
          for (var i = 0; i < ways.length; i++) for (var j = 0; j < 7; j++) {
            var rot = ways[i]; while (rot > 90) rot -= 180; while (rot <= -90) rot += 180;
            var a = rot * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), f = [0, 6, -6, 12, -12, 20, -20][j], m = [c0[0] + ux * f, c0[1] + uy * f];
            if (![[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1]].every(function (q) { return inside([m[0] + ux * q[0] * w / 2 - uy * q[1] * h / 2, m[1] + uy * q[0] * w / 2 + ux * q[1] * h / 2], r); })) continue;
            var took = []; t.forEach(function (line, k) { var e = (k - (n - 1) / 2) * 15; took = took.concat(spans([m[0] - uy * e, m[1] + ux * e], w - 6, 11, rot)); });
            if (took.some(hits)) continue;
            t.forEach(function (line, k) { var e = (k - (n - 1) / 2) * 15; text([m[0] - uy * e, m[1] + ux * e], line, cls, rot); });
            used = used.concat(took); return;
          }
        }
      }
      if (draft) (l.z || []).forEach(function (z) { if (z[0] === 'B') put(pts(z[1]).map(at), ['Building area'], 'isg-cm__z', tries); });
      if (!draft) (l.z || []).forEach(function (z) {
        var say = { B: ['Building area', comma(l.ba) + ' sq ft'], V: ['View corridor', 'no buildings'], N: ['Clear zone', 'no buildings'], E: ['Landscape easement'] }[z[0]];
        if (say) put(pts(z[1]).map(at), say, 'isg-cm__z' + (z[0] === 'B' ? ' is-build' : ''), z[0] === 'E' ? [turn + 90, turn] : tries);
      });
      if (!draft) (l.nc || []).forEach(function (t) { put(pts(t).map(at), ['25 ft, no cutting'], 'isg-cm__z', [turn]); });
    }
    /* every height line runs off the right side, so its height stands there, all in one column (Alex 2026-12-23) */
    function heights() {
      function paves(b) { return roadside.some(function (q) { return q.some(function (v, i) { return i && [0, .25, .5, .75, 1].some(function (f) { return away([b[0] + (b[2] - b[0]) * f, (b[1] + b[3]) / 2], [q[i - 1], v]) < 9; }); }); }); }
      /* down the right side, as Alex asked; where water or a road leaves no height lines there, the left side, then the first clear column in from the right */
      var right = W - (W < 460 ? 22 : 30), tries = [right, 44], best = null; for (var c = right - 20; c > W * .7; c -= 20) tries.push(c);
      for (var i = 0; i < tries.length; i++) { var got = column(tries[i]); if (!best || got.took.length > best.took.length) best = got; if (best.took.length > 3) break; }
      var x = best.x;
      best.took.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (h, i) {
        text([x, h[0]], comma(h[1]), 'isg-cm__ht' + (h[1] % 100 ? '' : ' is-hundred')).setAttribute('text-anchor', 'end'); used.push([x - 32, h[0] - 7, x + 4, h[0] + 7]);
        if (!i) text([x + 4, h[0]], 'ft', 'isg-cm__ht').setAttribute('text-anchor', 'start');
      });
      function column(x) {
      /* a computer's full screen button, or the zoom buttons of the full screen map, stand in the top right corner */
      var low = H - (open ? card.offsetHeight : 0) - 9, all = [], took = [], top = x > W - 52 && host.querySelector('.isg-mgo') ? host.closest('.is-phone') ? 10 : host.closest('.cmf') ? 92 : 50 : 10;
      (data.con || []).forEach(function (c) {
        var q = pts(c[1]), m = q.slice(1).map(function (v, i) { return at([(v[0] + q[i][0]) / 2, (v[1] + q[i][1]) / 2]); });
        m.forEach(function (v, i) { var u = m[i - 1]; if (!i || (u[0] < x - 12) === (v[0] < x - 12)) return; var y = u[1] + (v[1] - u[1]) * (x - 12 - u[0]) / (v[0] - u[0]); if (y > top && y < low) all.push([y, c[0]]); });
      });
      /* round hundreds first, then whatever has room */
      all.sort(function (a, b) { return (a[1] % 100 ? 1 : 0) - (b[1] % 100 ? 1 : 0) || a[0] - b[0]; }).forEach(function (h) {
        if (took.some(function (t) { return Math.abs(t[0] - h[0]) < 11 || (t[1] === h[1] && Math.abs(t[0] - h[0]) < H / 2); }) || paves([x - 32, h[0] - 7, x + 4, h[0] + 7]) || hits([x - 30, h[0] - 6, x + 4, h[0] + 6]) || lots.some(function (o) { return [-32, -14, 2].some(function (e) { return inside([x + e, h[0]], o.face); }); })) return;
        took.push(h);
      });
      return { x: x, took: took };
      }
    }
    function free(p, w, h) { var b = [p[0] - w / 2, p[1] - h / 2, p[0] + w / 2, p[1] + h / 2]; return b[0] > 3 && b[1] > 3 && b[2] < W - 3 && b[3] < H - (open ? card.offsetHeight : 0) - 3 && !hits(b) ? b : null; }
    /* on the tight overview a price sits level in its own tag, touching its lot */
    function price(o) {
      var t = short(o.live.price), w = wide(t, '800 13px Manrope') + 12, h = 19, r = o.ring.map(at), b = box([].concat.apply([], r)), c = at(o.mid), best = null;
      [[c[0], c[1]], [c[0], b[1] - h / 2 + 2], [c[0], b[3] + h / 2 - 2], [b[2] + w / 2 - 2, c[1]], [b[0] - w / 2 + 2, c[1]], [b[2] + w / 2 - 2, b[1]], [b[0] - w / 2 + 2, b[1]], [b[2] + w / 2 - 2, b[3]], [b[0] - w / 2 + 2, b[3]]].forEach(function (p, i) {
        var f = free(p, w + 4, h + 4); if (!f) return;
        var on = tags2.filter(function (q) { var e = at(q.mid); return q !== o && e[0] > f[0] && e[0] < f[2] && e[1] > f[1] && e[1] < f[3]; }).length, cost = i + on * 20;
        if (!best || cost < best.cost) best = { cost: cost, p: p, f: f };
      });
      if (!best) return; used.push(best.f);
      el('rect', { x: (best.p[0] - w / 2).toFixed(1), y: (best.p[1] - h / 2).toFixed(1), width: w.toFixed(1), height: h, 'class': 'isg-cm__tag' }, tags); text(best.p, t, 'isg-cm__n is-tag');
    }
    /* how far a stretch of the map is, in whichever corner the lots leave open */
    function key() {
      var ft = [2000, 1000, 500, 200, 100].filter(function (f) { return f * FT * k <= 110; })[0]; if (!ft) return;
      var bar = ft * FT * k, w = bar + 62, h = 16, g = 14;
      var spot = [[W - w - g, H - h - g], [g, H - h - g], [W - w - g, g], [g, g]].filter(function (c) {
        var b = [c[0] - 6, c[1] - 6, c[0] + w + 6, c[1] + h + 6];
        for (var x = b[0]; x <= b[2]; x += 12) for (var y = b[1]; y <= b[3]; y += 9) if (lots.some(function (o) { return inside([x, y], o.ring.map(at)); })) return false;
        return dip(c) % 6 === 0 && !hits(b);
      })[0];
      /* on the lake or on the land, never half of each */
      function dip(c) { return [0, .5, 1].reduce(function (n, f) { return n + [0, 1].filter(function (v) { return (data.water || []).some(function (q) { return inside([c[0] + f * w, c[1] + v * h], pts(q).map(at)); }); }).length; }, 0); }
      if (!spot) return;
      var x = spot[0], y = spot[1], wet = dip(spot) === 6, on = 'isg-cm__key' + (wet ? ' is-wet' : '');
      var by = y + h - 6; el('path', { d: 'M' + x + ' ' + (by - 5) + 'v5h' + bar.toFixed(1) + 'v-5', 'class': 'isg-cm__bar' + (wet ? ' is-wet' : '') }, tags);
      text([x + bar + 8, by - 3], comma(ft) + ' ft', on).setAttribute('text-anchor', 'start');
      used.push([x - 6, y - 6, x + w + 6, y + h + 6]);
    }
    function reach(ring, m, r) { for (var t = 0; t < 400 && inside([m[0] + t * Math.cos(r), m[1] + t * Math.sin(r)], ring); t += 2); return t; }
    /* each lot's name and acres, set along the lot inside its building area, as the surveys letter them */
    /* acres, along the lot, beside its house */
    function size_of(o) {
      var t = (Math.round(o.l.ac * 10) / 10).toFixed(1) + ' ac', w = wide(t, '400 12px Roboto') + 6, b = (o.l.z || []).filter(function (z) { return z[0] === 'B'; })[0], lot = o.ring.map(at), near = homes.filter(function (h) { return inside(h, o.ring); }).map(at);
      /* inside the building area first, along it, then across it, then anywhere in the lot clear of its lines */
      var area = built && b && pts(b[1]).map(at), far = 0, deg = 0;
      lot.forEach(function (q, i) { var n = lot[(i + 1) % lot.length], d = Math.hypot(n[0] - q[0], n[1] - q[1]); if (d > far) { far = d; deg = Math.atan2(n[1] - q[1], n[0] - q[0]) * 180 / Math.PI; } });
      if (deg > 90) deg -= 180; if (deg <= -90) deg += 180;
      (area && W < 560 ? [area] : [area, lot]).filter(Boolean).some(function (ring) {
        var c = heart(ring), rad = deg * Math.PI / 180, ux = Math.cos(rad), uy = Math.sin(rad);
        return [0, 12, -12, 24, -24, 36, -36, 50, -50, 65, -65, 80, -80].some(function (f) {
          var p = [c[0] + ux * f, c[1] + uy * f], box4 = [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].map(function (q) { return [p[0] + ux * q[0] * w / 2 - uy * q[1] * 7, p[1] + uy * q[0] * w / 2 + ux * q[1] * 7]; });
          if (!box4.every(function (q) { return inside(q, ring) && !(ring === lot && area && inside(q, area)); })) return false;
          if (near.some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) < w / 2 + 8; })) return false;
          var s = spans(p, w, 12, deg); if (s.some(hits)) return false; used = used.concat(s); o.tag = text(p, t, 'isg-cm__ac', deg); return true;
        });
      });
    }
    function sections() {
      var by = {}; lots.forEach(function (o) { if (o.l.s) (by[o.l.s] = by[o.l.s] || []).push(at(o.mid)); });
      Object.keys(by).forEach(function (s) {
        var a = by[s], c = [a.reduce(function (t, p) { return t + p[0]; }, 0) / a.length, a.reduce(function (t, p) { return t + p[1]; }, 0) / a.length], w = wide(s, '800 13px Manrope') + 14;
        for (var i = 0; i < 15; i++) { var p = [c[0], c[1] + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 7], b = free(p, w, 16); if (b) { used.push(b); text(p, s, 'isg-cm__n is-part'); return; } }
      });
    }
    function lake() {
      var t = data.waterName, w = wide(t, '500 13px Roboto') + 26, best = null, rings = data.water.map(function (q) { return pts(q).map(at); }), shore = lots.map(function (o) { return o.ring.map(at); });
      for (var x = w / 2 + 8; x < W - w / 2 - 6; x += 14) for (var y = 16; y < H - 14; y += 14) {
        if (!rings.some(function (r) { return [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].every(function (q) { return inside([x + q[0] * w / 2, y + q[1] * 13], r); }); }) || !free([x, y], w, 20) || onlot(x, y)) continue;
        var m = Math.min(x, W - x, y, H - y); if (!best || m > best.m) best = { m: m, p: [x, y] };
      }
      if (best) { used.push(free(best.p, w, 20)); text(best.p, t, 'isg-cm__w'); }
      /* a point of land can reach under the middle of the name while its corners stay on water */
      function onlot(x, y) { for (var i = -4; i <= 4; i++) for (var j = -1; j <= 1; j++) { var q = [x + i * w / 8, y + j * 11]; if (shore.some(function (r) { return inside(q, r); }) || !rings.some(function (r) { return inside(q, r); })) return true; } return false; }
    }
    function brink(p, r) { for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) m = Math.min(m, away(p, [r[j], r[i]])); return m; }
    function road(r) {
      if (!r[0]) return;
      var p = pts(r[2]).map(at), t = r[0].replace(/^South County/, 'County').replace(/^State Highway/, 'Highway').replace(/^County Highway/, 'County Hwy').replace(/ (Road|Lane|Trail|Drive|Avenue|Boulevard|Circle)$/, function (m, w) { return ' ' + { Road: 'Rd', Lane: 'Ln', Trail: 'Trl', Drive: 'Dr', Avenue: 'Ave', Boulevard: 'Blvd', Circle: 'Cir' }[w]; }), w = wide(t, '400 12px Roboto')  + 6, best = null, seg = [0];
      for (var i = 1; i < p.length; i++) seg.push(seg[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      var len = seg[seg.length - 1]; if (len < w) return;
      function on(d) { for (var i = 1; i < seg.length - 1 && seg[i] < d; i++); var f = (d - seg[i - 1]) / (seg[i] - seg[i - 1] || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f]; }
      /* on a map that is there to show where roads meet, a name keeps off the other roads */
      var rest = data.show ? data.roads.filter(function (q) { return q !== r; }).map(function (q) { return pts(q[2]).map(at); }) : [];
      function cross(s) { return s.filter(function (b) { var g = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return rest.some(function (l) { for (var i = 1; i < l.length; i++) if (away(g, [l[i - 1], l[i]]) < 9) return true; return false; }); }).length; }
      for (var d = w / 2; d <= len - w / 2; d += 8) {
        var a = on(d - w / 2), b = on(d + w / 2), ch = Math.hypot(b[0] - a[0], b[1] - a[1]), turn = Math.atan2(b[1] - a[1], b[0] - a[0]), bow = 0;
        for (var q = 1; q < 6; q++) { var m = on(d - w / 2 + w * q / 6); bow = Math.max(bow, Math.abs(-(m[0] - a[0]) * Math.sin(turn) + (m[1] - a[1]) * Math.cos(turn))); }
        if (bow > 11) continue;
        [-1, 1, -2, 2, -3, 3].forEach(function (step) {
          var side = step < 0 ? -1 : 1, more = Math.abs(step) - 1, off = side * (9 + more * 8 + bow + Math.min(12, 9 * k) / 2), c = [(a[0] + b[0]) / 2 - Math.sin(turn) * off, (a[1] + b[1]) / 2 + Math.cos(turn) * off], deg = turn * 180 / Math.PI; if (deg > 90) deg -= 180; if (deg < -90) deg += 180;
          var s = spans(c, w, 14, deg); if (s.some(function (b) { return b[0] < 3 || b[1] < 3 || b[2] > W - 3 || b[3] > H - (open ? card.offsetHeight : 0) - 3 || hits(b); })) return;
          if (lots.some(function (o) { return o !== open && o.live && s.some(function (b) { return inside([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], o.ring.map(at)); }); })) return;
          var over = s.filter(function (b) { var g = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return lots.some(function (o) { return inside(g, o.ring.map(at)); }); }).length;
          if (rims.some(function (q) { return s.some(function (b) { return away([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], q) < 9 && brink([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], q) < 8; }); })) return;
          var cost = bow + over * 6 + cross(s) * 8 + more * 5 + Math.abs(d - len / 2) / len * 3; if (!best || cost < best.cost) best = { cost: cost, c: c, deg: deg, s: s };
        });
      }
      if (best && !(best.cost > 14 && (open || tight))) { text(best.c, t, 'isg-cm__r', best.deg); used = used.concat(best.s); }
    }
  }

  function size() {
    var r = host.getBoundingClientRect(); if (r.width < 40 || r.height < 40 || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
    W = r.width; H = r.height; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); host.classList.toggle('is-low', H < 420); host.classList.toggle('is-slim', W < 560);
    still = true; pick(open); still = false;
  }
  if (window.ResizeObserver) new ResizeObserver(size).observe(host); window.addEventListener('resize', size); size();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

  /* two fingers zoom, the names keep their size; one finger scrolls the page, or moves the map once it is zoomed in */
  var touch = {}, start = null;
  function mids() { var a = Object.keys(touch).map(function (i) { return touch[i]; }), r = svg.getBoundingClientRect(); return { n: a.length, x: a.reduce(function (s, p) { return s + p.x; }, 0) / a.length - r.left, y: a.reduce(function (s, p) { return s + p.y; }, 0) / a.length - r.top, d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0 }; }
  svg.addEventListener('pointerdown', function (e) { if (trip) { halt(); draw(); } touch[e.pointerId] = { x: e.clientX, y: e.clientY }; var m = mids(); if (m.n === 1) moved = false; start = { m: m, v: view }; });
  svg.addEventListener('pointermove', function (e) {
    if (!touch[e.pointerId] || !start) return; touch[e.pointerId] = { x: e.clientX, y: e.clientY };
    var m = mids(), h = home(), zoomed = view.s > h.s * 1.03;
    if (m.n < 2 && (e.pointerType === 'touch' && !host.closest('.is-phone') || !zoomed)) return; // full screen on a phone, one finger moves the map
    if (m.n < 2 && Math.hypot(m.x - start.m.x, m.y - start.m.y) < 4) return;
    moved = true; flag(null);
    var s = m.n > 1 && start.m.d ? Math.max(h.s, Math.min(h.s * 12, start.v.s * m.d / start.m.d)) : start.v.s;
    var g = [start.v.x + (start.m.x - W / 2) / start.v.s, start.v.y + (start.m.y - H / 2) / start.v.s];
    view = { s: s, x: g[0] - (m.x - W / 2) / s, y: g[1] - (m.y - H / 2) / s };
    var hx = W / 2 / h.s, hy = H / 2 / h.s, vx = W / 2 / s, vy = H / 2 / s;
    view.x = Math.max(h.x - hx + vx, Math.min(h.x + hx - vx, view.x)); view.y = Math.max(h.y - hy + vy, Math.min(h.y + hy - vy, view.y));
    draw();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { svg.addEventListener(n, function (e) { delete touch[e.pointerId]; start = Object.keys(touch).length ? { m: mids(), v: view } : null; if (n !== 'pointerup') setTimeout(function () { moved = false; }, 0); }); });

  /* full screen on a computer (full.js): the wheel and the two buttons zoom, a drag moves; the whole view is as far out as it goes */
  var aim = null, roll = 0;
  function bound(v) { var h = home(), hx = W / 2 / h.s, hy = H / 2 / h.s, vx = W / 2 / v.s, vy = H / 2 / v.s; v.x = Math.max(h.x - hx + vx, Math.min(h.x + hx - vx, v.x)); v.y = Math.max(h.y - hy + vy, Math.min(h.y + hy - vy, v.y)); return v; }
  function zoom(k, x, y) {
    if (trip) halt(); var h = home(), v = aim || view, s = Math.max(h.s, Math.min(h.s * 12, v.s * k)), px = (x == null ? W / 2 : x) - W / 2, py = (y == null ? H / 2 : y) - H / 2;
    aim = bound({ s: s, x: v.x + px / v.s - px / s, y: v.y + py / v.s - py / s }); flag(null); host.classList.add('is-fly'); if (!roll) roll = requestAnimationFrame(step);
  }
  function step() {
    roll = 0; if (!aim) return; var q = 1 / view.s + (1 / aim.s - 1 / view.s) * .32, near = Math.abs(aim.s / view.s - 1) < .004 && Math.hypot(aim.x - view.x, aim.y - view.y) * view.s < .6;
    if (near || calm) { view = aim; aim = null; host.classList.remove('is-fly'); svg.style.setProperty('--road', roadw(view.s) + 'px'); draw(); return; }
    view = { s: 1 / q, x: view.x + (aim.x - view.x) * .32, y: view.y + (aim.y - view.y) * .32 }; place(view); roll = requestAnimationFrame(step);
  }
  svg.addEventListener('pointerdown', function () { if (aim) { aim = null; host.classList.remove('is-fly'); draw(); } }, true);
  /* Three sources, one line per sale: the page's sold listings, the sales kept in the lot file, and the state's transfer returns, which
     also hold what never came to market. A state sale within 10 days of a listed one, or 75 days and 3 percent, is that same sale. */
  function take(list, state) {
    var past = {}; lots.forEach(function (o) { o.sold = []; o.all = []; });
    lots.forEach(function (o) { (o.l.sales || []).forEach(function (s) { (past[s[2]] = past[s[2]] || []).push(o); o.sold.push({ on: s[0], price: s[1], id: s[2], unit: s[3] }); }); });
    (list || []).forEach(function (x) {
      var to = match(x), sold = /sold|closed/i.test(x.listingStatus || ''), id = String(x.mlsListingId || '').replace(/[^0-9]/g, '');
      /* the deed says which lot sold; the listing's point on the map can sit on a neighbor */
      if (sold && +x.soldPrice > 0) {
        var deed = lots.filter(function (o) { return deeds(state, o.l).some(function (q) { return Math.abs(new Date(String(x.soldDateStr).slice(0, 10)) - new Date(q[0])) <= 10 * 864e5 && Math.abs(q[1] - x.soldPrice) <= q[1] * .03; }); });
        if (deed.length && !deed.some(function (o) { return to.indexOf(o) >= 0; })) to = deed;
      }
      to.forEach(function (o) {
        if (!sold) { o.all.push(x); if (!o.live || state_of(x) === 'For sale') o.live = x; return; }
        var old = o.sold.filter(function (s) { return s.id === id; })[0], s = old || { id: id, unit: o.l.u && unit_of(x) };
        s.on = String(x.soldDateStr || s.on || '').slice(0, 10); s.price = +x.soldPrice > 0 ? +x.soldPrice : s.price || +x.price; s.x = x; s.lots = to.length;
        if (!old) o.sold.push(s);
      });
    });
    lots.forEach(function (o) {
      o.sold.forEach(function (s) { if (past[s.id]) s.lots = past[s.id].length; });
      deeds(state, o.l).forEach(function (q) {
        var twin = o.sold.filter(function (s) { var days = Math.abs(new Date(s.on) - new Date(q[0])) / 864e5; return !(s.deed && s.unit !== q[3]) && (days <= 10 || days < 75 && (Math.abs(s.price - q[1]) <= q[1] * .03 || (q[2] > 1 && s.price <= q[1]))); })[0];
        if (!twin) o.sold.push({ on: q[0], price: q[1], lots: q[2] || 1, deed: 1, unit: q[3] });
      });
      o.sold.sort(function (a, b) { return a.on < b.on ? 1 : -1; });
    });
    sift(); draw(); if (open) pick(open);
    host.dispatchEvent(new CustomEvent('isg-cm-ready', { bubbles: true }));
  }
  /* a home picked in the list (Alex 2026-12-25: "position the card center in the map area on screen with the point for the property directly below"): the map goes to it, and card
     and price stand together in the middle of the part of the map the list leaves clear. Where the drawing ends at the side the map stops: the card stays centered and
     the point falls to one side under it (Alex 2026-12-25: "all of the point to fall on either side of it so long as the card is centered"). stay: a price pressed on
     the map, which keeps the zoom it was pressed at */
  function find(l, stay) {
    var o = holds(l)[0], n = 0, me = ++find.n; if (!o) return; if (open) pick(null); peek(null);
    var c = heart(o.ring), h = home(), low = large && large.floor ? large.floor() : H, left = large && large.left ? large.left() : 0, room = low - 21 - 12 - 12, s = Math.max(aim ? aim.s : view.s, stay ? 0 : h.s * 2.4); aim = null;
    var b = holders(l, o); pop.innerHTML = window.ISG && ISG.popCard ? ISG.popCard(b) : ''; trim(room); var tall = Math.min(room, pop.offsetHeight), y = Math.max(8, (low - tall - 33) / 2) + tall + 21;
    var L = (left - W / 2) / s, R = W / 2 / s, side = 40 / s, r = data.relief || [0, 0, 0, 0];
    /* the map may move as far as its hills are drawn, not only as far as the resting view shows */
    var x = Math.max(Math.min(h.x - W / 2 / h.s, r[0]) - L, Math.min(Math.max(h.x + W / 2 / h.s, r[0] + r[2]) - R, c[0] - (L + R) / 2));
    x = Math.max(c[0] - R + side, Math.min(c[0] - L - side, x));
    glide({ s: s, x: x, y: c[1] - (y - H / 2) / s });
    (function look() { if (me !== find.n || open || n++ > 60) return; if (trip) return setTimeout(look, 40); var b = seen.filter(function (q) { return q.lots.indexOf(o) >= 0; })[0]; if (b) peek(b, room, (left + W) / 2); })();
  }
  function holders(l, o) { return o.now ? [o.now] : o.then.length ? o.then : [l]; }
  /* a card too tall for the room it has gets a shorter photo */
  function trim(room) { var p = pop.querySelector('.isg-mc__photo'), over = pop.offsetHeight - room; if (p && over > 0) p.style.setProperty('height', Math.max(36, p.offsetHeight - over) + 'px', 'important'); }
  find.n = 0;
  function holds(l) { return lots.filter(function (o) { return o.all.concat(o.sold.map(function (s) { return s.x || {}; })).some(function (x) { return x.id === l.id; }); }); }
  take([]);
  var ready = Promise.all([Promise.resolve(feed).catch(function () { return []; }), Promise.resolve(state_sales).catch(function () { return {}; })]).then(function (q) { take(q[0], q[1]); });
  return { lots: lots, ready: ready, pick: function (i) { pick(i == null ? null : lots[i]); }, size: size, status: status, zoom: zoom, find: find, has: function (l) { return holds(l).length > 0; }, shut: function () { peek(null); },
    /* q: {pass(l), floor(), corner [w, h], opened()} while the map is large, null when it is small again */
    large: function (q) { large = q; sift(); }, sift: function () { sift(); draw(); }, home: function () { aim = null; if (open) pick(null); else glide(home()); } };
}
