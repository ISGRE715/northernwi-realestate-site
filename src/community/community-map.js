/* The community map: a subdivision's own lots, drawn from its recorded surveys and the county's parcels.
   isgCommunityMap(host, data, feed) draws it into host and keeps it fitted to host's size.
   data is community/{slug}.json (metres from data.at, y down). feed is a promise of the page's listings.
   Overview: every lot with its number, its building area and where no building may go; a lot for sale is filled navy with its price.
   A tap on a lot closes in on it: side lengths, each zone named, and a card with its facts, its listing and every past sale.
   The linework is the listing pages' lake maps (Alex 2026-12-22): white ground, the community's edge the one bold black line, lot lines
   and neighbors' lines light grey, the building area a dashed line and a no-build zone a dotted one, roads solid #eee. Never a satellite
   picture, a third dimension, a shade or a gradient. It answers like the county maps: a lot lights up under the pointer, buttons
   switch each layer.
   Zones differ by pattern and label, never by color alone. Names keep their size at every zoom. */
function isgCommunityMap(host, data, feed, state_sales) {
  var NS = 'http://www.w3.org/2000/svg', FT = 0.3048, uid = 'cm' + Math.random().toString(36).slice(2, 7);
  var W = 0, H = 0, view = null, full = null, open = null, lots = data.lots.map(function (l) { return { l: l, live: null, sold: [] }; });
  var css = getComputedStyle(document.documentElement), meas = document.createElement('canvas').getContext('2d');
  function el(tag, at, parent) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  function div(cls, parent, text) { var e = document.createElement('div'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function pts(a) { for (var o = [], i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }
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
  function state_of(x) { var s = String(x.listingStatus || ''); return /contract|contingen|pending/i.test(s) ? 'Under contract' : /coming/i.test(s) ? 'Coming soon' : 'For sale'; }

  host.classList.add('isg-cm');
  host.innerHTML = '';
  /* slick-slide: the site's section spacing measures every shape on the page, off the edge of the frame too, and skips these */
  var svg = el('svg', { 'class': 'isg-cm__svg slick-slide', role: 'group', 'aria-label': 'Map of the lots at ' + data.name }, host), defs = el('defs', {}, svg);
  if (matchMedia('(pointer: coarse)').matches) svg.style.touchAction = 'pan-x pan-y';
  var geo = el('g', {}, svg);
  function layer(cls) { return el('g', { 'class': cls }, geo); }
  var draft = data.hatch, gCon = layer('isg-cm__con'), gZone = layer('isg-cm__zone'), gLot = layer(''), gWave = layer('isg-cm__wave'), gRoad = layer('isg-cm__road'), gNear = layer('isg-cm__near'), gLine = layer(''), gOut = layer(''), gPipe = layer('isg-cm__pipe'), gBld = layer('isg-cm__bld'), gHit = layer(''), tags = el('g', { 'class': 'isg-cm__tags' }, svg);
  (data.water || []).forEach(function (w) { el('path', { d: path(w, 1), 'class': 'isg-cm__water' }, gCon); });
  var homes = (data.bld || []).map(function (b) { return heart(pts(b)); });
  (draft ? data.center.map(function (q) { return ['', '', q]; }) : data.roads || []).forEach(function (r) { el('path', { d: path(r[2]), 'class': /highway|hwy/i.test(r[0]) ? 'is-hwy' : '' }, gRoad); });
  (data.near || []).forEach(function (r) { el('path', { d: path(r) }, gNear); });
  lots.forEach(function (o) {
    o.g = el('g', { 'class': 'isg-cm__lot' }, gLot); o.lines = el('g', { 'class': 'isg-cm__lines' }, gLine);
    el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__face' }, o.g);
    el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__edge' }, o.lines);
    (o.l.z || []).forEach(function (z) { if (z[0] === 'B') el('path', { d: path(z[1], 1), 'class': 'isg-cm__build' }, o.lines); });
    (o.l.q || []).forEach(function (z) { el('path', { d: path(z[1], 1), 'class': z[0] === 'E' ? 'isg-cm__ease' : 'isg-cm__keep' }, o.lines); });
  });
  /* the survey sheets' own drafting: a hatched no-build zone, a dotted easement, a wavy no-cutting line, a pipe at each corner */
  if (draft) {
    host.classList.add('is-sheet');
    el('path', { d: data.hatch.map(function (q) { return path(q); }).join(''), 'class': 'is-hatch' }, gZone);
    el('path', { d: data.zone.concat(data.ease).map(function (q) { return path(q, 1); }).join(''), 'class': 'is-rim' }, gZone);
    [0, 1].forEach(function (more) { el('path', { d: pts(data.dots).filter(function (q, i) { return (i % 4 > 0) == more; }).map(function (q) { return 'M' + q[0] + ' ' + q[1] + 'h0'; }).join(''), 'class': 'is-dots' + (more ? ' is-more' : '') }, gZone); });
    lots.forEach(function (o) { o.wave = el('path', { d: (o.l.w || []).map(wavy).join('') }, gWave); });
    (data.edge || []).forEach(function (q) { el('path', { d: path(q), 'class': 'is-side' }, gRoad); });
    ['is-ring', 'is-core'].forEach(function (c) { el('path', { d: pts(data.pipe).map(function (q) { return 'M' + q[0] + ' ' + q[1] + 'h0'; }).join(''), 'class': c }, gPipe); });
  }
  function wavy(q) {
    var x = q[2] - q[0], y = q[3] - q[1], len = Math.hypot(x, y), n = Math.max(2, Math.round(len / 4.4)), ux = x / n, uy = y / n, a = 1.5, o = 'M' + q[0] + ' ' + q[1];
    for (var i = 0; i < n; i++) o += 'q' + [ux / 2 - y / len * a * (i % 2 ? 1 : -1), uy / 2 + x / len * a * (i % 2 ? 1 : -1), ux, uy].map(function (v) { return v.toFixed(2); }).join(' ');
    return o;
  }
  if (data.out && data.out.length > 6) gOut.classList.add('is-many');
  (data.out || []).forEach(function (p) { el('path', { d: p.map(function (q) { return path(q, 1); }).join(''), 'class': 'isg-cm__out' }, gOut); });
  (data.keep || []).forEach(function (r) { el('path', { d: path(r, 1), 'class': 'isg-cm__keep is-all' }, gLine); });
  var pickd = el('path', { 'class': 'isg-cm__out is-pick' }, gOut);
  (data.bld || []).forEach(function (b) { el('path', { d: path(b, 1) }, gBld); });
  lots.forEach(function (o) {
    o.hit = el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__hit', tabindex: 0, role: 'button', 'aria-label': o.name + ', ' + acres(o.l.ac) }, gHit);
    o.hit.addEventListener('click', function (e) { if (moved) return; e.stopPropagation(); pick(open === o ? null : o); });
    o.hit.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(open === o ? null : o); } if (e.key === 'Escape') pick(null); });
    if (matchMedia('(hover: hover)').matches) {
      o.hit.addEventListener('mouseenter', function () { flag(o); });
      o.hit.addEventListener('mouseleave', function () { flag(null); });
    }
  });
  svg.addEventListener('click', function () { if (!moved && open) pick(null); });
  var tip = div('isg-cm__flag', host), card = div('isg-cm__card', host), moved = false;

  /* the county maps' layer buttons; each carries a sample of its own line, so the map needs no legend */
  var sw = div('isg-cm__sw', host);
  function button(name, cls, on, line) {
    var b = document.createElement('button'); b.type = 'button'; b.innerHTML = line ? '<svg viewBox="0 0 24 4" width="24" height="4"><path d="M0 2H24" class="' + line + '"/></svg>' : '<i></i>'; b.appendChild(document.createTextNode(name));
    function set() { b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); host.classList.toggle(cls, on); draw(); }
    b.addEventListener('click', function (e) { e.stopPropagation(); on = !on; set(); }); sw.appendChild(b); set();
  }
  if (draft) {
    legend('No-build zone', 'has-hatch', '<rect x=".5" y=".5" width="29" height="13"/><path d="M5 13L8 1M11 13L14 1M17 13L20 1M23 13L26 1"/>');
    legend('No cutting, 25 ft', 'has-wave', '<path d="M0 7q2.5-7 5 0t5 0t5 0t5 0t5 0t5 0"/>');
    if (data.dots.length) legend('Landscape easement', 'has-dots', '<rect x=".5" y=".5" width="29" height="13"/><path class="is-dots" d="M5 4h0M10 9h0M14 4h0M19 10h0M22 5h0M26 9h0M6 10h0"/>');
  }
  function legend(name, cls, art) {
    button(name, cls, true); var b = sw.lastChild; b.firstChild.remove(); b.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 30 14" width="30" height="14">' + art + '</svg>');
  }
  if (draft) ; else if (lots.some(function (o) { return o.l.ba; })) button('Building Areas', 'has-build', host.clientWidth >= 560, 'isg-cm__build');
  if (data.keep && !draft) button('No-Build Zones', 'has-keep', false, 'isg-cm__keep');
  if (draft) ; else if (sw.children.length) button('Lot Sizes', 'has-size', true); else sw.remove(), sw = null;

  function status(o) {
    var a = o.live; if (a) return state_of(a) + ' $' + comma(a.price);
    var s = o.sold[0]; return s ? 'Sold ' + day(s.on) + ', $' + comma(s.price) : '';
  }
  function flag(o) {
    if (open) o = null;   // the map moves under a still mouse once a lot is open, and a neighbor's name would stand on it
    lots.forEach(function (q) { q.g.classList.toggle('is-over', q === o); q.lines.classList.toggle('is-over', q === o); if (q.tag) q.tag.classList.toggle('is-over', q === o); if (q.halo) q.halo.style.display = q === o ? 'none' : ''; if (q.wave) q.wave.classList.toggle('is-over', q === o); });
    tip.classList.toggle('is-on', !!o && open !== o);
    if (!o || open === o) return;
    tip.innerHTML = ''; var b = document.createElement('b'); b.textContent = o.name; tip.appendChild(b);
    var t = document.createElement('span'); t.textContent = [acres(o.l.ac), status(o)].filter(Boolean).join(' \u00b7 '); tip.appendChild(t);
    var p = at([(o.box[0] + o.box[2]) / 2, o.box[1]]), w = tip.offsetWidth, h = tip.offsetHeight, q = at([0, o.box[3]]);
    var y = p[1] - h - 8; if (y < 6) y = Math.min(H - h - 6, q[1] + 8);
    tip.style.transform = 'translate(' + Math.round(Math.max(6, Math.min(W - w - 6, p[0] - w / 2))) + 'px,' + Math.round(y) + 'px)';
  }
  function roadw(k) { return Math.max(3, Math.min(open ? 12 : 6, 9 * k)); }
  function at(p) { return [(p[0] - view.x) * view.s + W / 2, (p[1] - view.y) * view.s + H / 2]; }

  function fit(b, l, t, r, m) { var s = Math.min((W - l - r) / (b[2] - b[0]), (H - t - m) / (b[3] - b[1])); return { s: s, x: (b[0] + b[2]) / 2 - (l - r) / 2 / s, y: (b[1] + b[3]) / 2 - (t - m) / 2 / s }; }
  function home() {
    var p = Math.max(12, Math.min(W, H) * .035); return fit(data.box, p, p, p, p + (sw && W < 560 ? 38 : 0)); }
  /* the view glides: one zoom about a fixed point, the names wait until it lands */
  var still = true, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function place(v) {
    geo.setAttribute('transform', 'translate(' + (W / 2 - v.x * v.s) + ' ' + (H / 2 - v.y * v.s) + ') scale(' + v.s + ')');
  }
  function pose(from, to, t) {
    var e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, s = from.s * Math.pow(to.s / from.s, e), u = Math.abs(from.s / to.s - 1) < .02 ? e : (1 / from.s - 1 / s) / (1 / from.s - 1 / to.s);
    return { s: s, x: from.x + (to.x - from.x) * u, y: from.y + (to.y - from.y) * u };
  }
  /* the browser flies two finished drawings, the map as it looks at the start and as it looks at the end, the first fading into the
     second. Redrawing the lines every frame ran at 14 a second on his computer; this runs at full speed */
  var air = null, trip = null;
  function sheet(v) {
    var s = svg.cloneNode(false), g = geo.cloneNode(true); s.removeAttribute('role'); s.removeAttribute('aria-label'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'isg-cm__sheet slick-slide');
    g.lastChild.remove();   // the tap targets stay on the real map
    s.setAttribute('viewBox', '0 0 ' + 2 * W + ' ' + 2 * H); g.setAttribute('transform', 'translate(' + (W - v.x * v.s) + ' ' + (H - v.y * v.s) + ') scale(' + v.s + ')');
    s.style.setProperty('--road', roadw(v.s) + 'px'); s.appendChild(g); return air.appendChild(s);
  }
  function ground() { if (air) air.remove(); air = null; trip = null; host.classList.remove('is-fly'); }
  function glide(to) {
    var from = view, ms = 900; if (trip) from = pose(trip.from, trip.to, Math.min(1, (trip.run.currentTime || 0) / ms)); ground();
    function land_at() { view = to; draw(); ground(); }
    if (still || calm || !from || !host.animate || (Math.abs(from.s / to.s - 1) < .001 && Math.hypot(from.x - to.x, from.y - to.y) * to.s < 1)) return land_at();
    air = div('isg-cm__air'); host.insertBefore(air, svg);
    var one = sheet(from), two = sheet(to), r = Math.abs(Math.log(to.s / from.s)), n = 45, sets = [[], []];
    for (var i = 0; i <= n; i++) {
      var v = pose(from, to, i / n), done = r < .05 ? i / n : Math.abs(Math.log(v.s / from.s)) / r, f = Math.max(0, Math.min(1, (done - .35) / .4));
      [from, to].forEach(function (q, h) { sets[h].push({ transform: 'translate(' + (q.x - v.x) * v.s + 'px,' + (q.y - v.y) * v.s + 'px) scale(' + v.s / q.s + ')', opacity: h ? f : 1 - f }); });
    }
    var run = two.animate(sets[1], { duration: ms, fill: 'both' }); one.animate(sets[0], { duration: ms, fill: 'both' });
    trip = { from: from, to: to, run: run }; host.classList.add('is-fly'); run.onfinish = land_at;
  }
  function pick(o) {
    open = o; pickd.setAttribute('d', o ? path(o.l.r, 1) : ''); tip.classList.remove('is-on');
    host.classList.toggle('is-open', !!o);
    lots.forEach(function (q) { q.g.classList.toggle('is-on', q === o); q.lines.classList.toggle('is-on', q === o); q.hit.setAttribute('aria-pressed', q === o); });
    fill(o);
    if (!o) return glide(home());
    var c = card.offsetHeight, m = Math.min(W, H) < 460 ? 26 : 44;
    var to = fit(o.box, m, m, m, c + m); glide(to);
  }

  /* the card: the lot's facts in the site's grid, then its listing or its last sales */
  function fill(o) {
    card.innerHTML = ''; card.classList.toggle('is-on', !!o); if (!o) return;
    var l = o.l, slim = l.ba && W < 560, top = div('isg-cm__top', card), name = div('isg-cm__name', top, o.name);
    var sub = [l.n ? l.addr : '', /^[0-9]+$/.test(l.s || '') ? (l.addr ? '' : 'Survey map ' + l.s) : l.s || l.where, slim && l.pid ? 'Tax ID ' + l.pid : ''].filter(Boolean).join(', '); if (sub) div('isg-cm__addr', top, sub);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'isg-cm__x'; x.setAttribute('aria-label', 'Show every lot'); x.innerHTML = '<svg viewBox="0 0 14 14" width="14" height="14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="1.6"/></svg>';
    x.addEventListener('click', function (e) { e.stopPropagation(); pick(null); }); top.appendChild(x);
    var g = div('isg-cm__grid', card);
    [['Lot size', acres(l.ac)], l.ba ? ['Building area', comma(l.ba) + ' sq ft'] : null, l.up ? [W < (l.ba ? 900 : 440) ? 'Above lake' : 'Above Lake Superior', comma(l.up) + ' ft'] : null, l.pid && !slim ? ['Tax ID', String(l.pid)] : null].filter(Boolean).forEach(function (f) {
      var c = div('isg-cm__cell', g); div('isg-cm__k', c, f[0]); div('isg-cm__v', c, f[1]);
    });
    var a = o.live, s = o.sold;
    if (a) { var row = div('isg-cm__row is-live', card); div('isg-cm__say', row, state_of(a) + ', $' + comma(a.price)); link(row, a, 'View Listing'); }
    if (!s.length) return; var list = div('isg-cm__past', card); list.style.maxHeight = (H < 420 ? 86 : 144) + 'px';
    s.forEach(function (q) { var row = div('isg-cm__row', list); div('isg-cm__say', row, 'Sold ' + day(q.on) + ' for $' + comma(q.price) + (q.lots > 1 ? ', with ' + (q.lots - 1) + ' other ' + (q.deed ? 'parcel' : 'lot') + (q.lots > 2 ? 's' : '') : '')); if (q.x) link(row, q.x, 'View Sale'); });
  }
  function link(p, x, t) { var a = document.createElement('a'); a.className = 'isg-cm__go'; a.href = x.detailUrl; a.textContent = t; p.appendChild(a); }

  /* names: whole straight lines, never bent, never over one another */
  function draw() {
    if (!view) return;
    var k = view.s; place(view);
    svg.style.setProperty('--road', roadw(k) + 'px'); host.classList.toggle('is-far', k < .65);
    gBld.style.display = k * 12 < 6 ? 'none' : '';
    tags.innerHTML = ''; lots.forEach(function (o) { o.tag = o.halo = null; }); var used = sw && !open ? [draft ? [sw.offsetLeft - 6, sw.offsetTop - 6, W, sw.offsetTop + sw.offsetHeight + 6] : [W - sw.offsetWidth - 8, H - sw.offsetHeight - 8, W, H]] : [], built = host.classList.contains('has-build'), rims = (data.out || []).map(function (q) { return pts(q[0]).map(at); });
    function hits(b) { return used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }); }
    function text(p, t, cls, turn) { var e = el('text', { x: p[0].toFixed(1), y: p[1].toFixed(1), 'class': cls, 'text-anchor': 'middle', dy: '.35em' }, tags); if (turn) e.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'); e.textContent = t; return e; }
    function spans(p, w, h, turn) { var a = turn * Math.PI / 180, n = Math.max(1, Math.round(w / h)), o = []; for (var i = 0; i < n; i++) { var f = (i + .5) / n * w - w / 2, x = p[0] + f * Math.cos(a), y = p[1] + f * Math.sin(a); o.push([x - h / 2, y - h / 2, x + h / 2, y + h / 2]); } return o; }

    /* where most lots are too small for a number, none shows one and each part of the plat carries its name instead */
    var tight = !open && lots.filter(function (o) { return o.l.n; }).length && lots.filter(function (o) { return o.l.n && Math.min(o.box[2] - o.box[0], o.box[3] - o.box[1]) * k >= 19; }).length < lots.length * .6;
    var tags2 = [];
    var halo = draft && el('g', { 'class': 'isg-cm__halo' }, tags);
    lots.forEach(function (o) {
      if (open === o) return;
      var p = at(o.mid), a = o.live, st = a && state_of(a);
      o.g.classList.toggle('is-live', !!a && st === 'For sale'); o.lines.classList.toggle('is-live', !!a && st === 'For sale'); o.g.classList.toggle('is-hold', !!a && st !== 'For sale');
      if (p[0] < 8 || p[1] < 8 || p[0] > W - 8 || p[1] > H - 8) return;
      if (tight && a) return tags2.push(o);
      var room = Math.min((o.box[2] - o.box[0]), (o.box[3] - o.box[1])) * k; if (room < 15 && !a) return; if (tight && !a) return;
      if (draft) { if (!open) label(o); return; } if (twice && open) return; if (twice && !a) return size_of(o); var t = a && !open ? short(a.price) : o.l.n, bs = (k * 12 < 6 ? [] : homes).filter(function (b) { return inside(b, o.ring); }).map(at);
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
    if (!open) { if (draft) { rimwise(); plate(); } else key(); }
    tags2.forEach(price); if (open) zones(open); else if (tight) sections(); if (data.waterName) lake();
    (data.roads || []).forEach(function (r) { road(r); });

    function zones(o) {
      o.g.classList.remove('is-live', 'is-hold'); o.lines.classList.remove('is-live');
      var l = o.l, c = l.c ? pts(l.c).map(at) : null;
      if (c && l.d) [[0, 1, l.d[0]], [1, 2, l.d[1]], [2, 3, l.d[2]], [3, 0, l.d[3]]].forEach(function (e) {
        var a = c[e[0]], b = c[e[1]], t = e[2] + (draft ? '\u2032' : ' ft'), w = wide(t, '400 12px Roboto') + 8, len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < w + 4) return;
        var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2], nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
        if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
        var turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (turn > 90) turn -= 180; if (turn < -90) turn += 180;
        var p = [m[0] + nx * 11, m[1] + ny * 11];
        /* black letters never stand on a neighbor that is for sale */
        if (lots.some(function (n) { return n !== o && n.live && inside(p, n.ring.map(at)); })) p = [m[0] - nx * 11, m[1] - ny * 11];
        text(p, t, 'isg-cm__d', turn); used = used.concat(spans(p, w, 14, turn));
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
      (l.z || []).forEach(function (z) {
        var say = { B: ['Building area', comma(l.ba) + ' sq ft'], V: ['View corridor', 'no buildings'], N: ['Clear zone', 'no buildings'], E: ['Landscape easement'] }[z[0]]; if (draft && say) say = say.map(function (t) { return t.toUpperCase(); });
        if (say) put(pts(z[1]).map(at), say, 'isg-cm__z' + (z[0] === 'B' ? ' is-build' : ''), z[0] === 'E' ? [turn + 90, turn] : tries);
      });
      (l.nc || []).forEach(function (t) { put(pts(t).map(at), [draft ? 'NO CUTTING, 25 FT' : '25 ft, no cutting'], 'isg-cm__z', [turn]); });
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
    function label(o) {
      var a = o.live && state_of(o.live) === 'For sale' ? o.live : null; o.wave.style.display = a ? 'none' : ''; var z = (o.l.z || []).filter(function (q) { return q[0] === 'B'; })[0], lot = o.ring.map(at), c = pts(o.l.c).map(at);
      var ring = a || !z ? lot : pts(z[1]).map(at), deg = Math.atan2(c[1][1] - c[0][1], c[1][0] - c[0][0]) * 180 / Math.PI, m = heart(ring), thick = Math.hypot(c[3][0] - c[0][0], c[3][1] - c[0][1]);
      if (deg > 90) deg -= 180; if (deg <= -90) deg += 180; var r = deg * Math.PI / 180, nx = -Math.sin(r), ny = Math.cos(r);
      var two = W >= 560, ac = o.l.ac.toFixed(two ? 2 : 1) + ' AC', say = two ? [o.name.toUpperCase(), a ? short(a.price) : ac] : [a ? short(a.price) : ac], big = two && thick > 60;
      var house = homes.filter(function (h) { return inside(h, o.ring); }).map(at), gap = big ? 9 : 6.2;
      var g = el('g', {}, tags); o.tag = g;
      var tw = wide(say[say.length - 1], '400 12px Roboto'), room = a || !z ? 1e3 : reach(ring, m, r) * 2, in0 = Math.max(0, tw / 2 + 5 - room / 2) * ((c[1][0] - c[0][0]) * Math.cos(r) + (c[1][1] - c[0][1]) * Math.sin(r) < 0 ? -1 : 1) * (o.l.z[0][0] === 'R' ? 0 : 1);
      var f = [in0, 14, -14, 24, -24, 34, -34, 44].filter(function (f) { var q = [m[0] + f * Math.cos(r), m[1] + f * Math.sin(r)]; return k * 12 < 6 || !house.some(function (h) { return Math.hypot(h[0] - q[0], h[1] - q[1]) < 34; }); })[0] || 0;
      say.forEach(function (t, i) { var e = two ? (i ? gap : -gap) : 0, q = [m[0] + f * Math.cos(r) + nx * e, m[1] + f * Math.sin(r) + ny * e], n = text(q, t, (i || !two ? 'isg-cm__acre' : 'isg-cm__lotn') + (big ? ' is-big' : '') + (a ? ' is-live' : ''), deg); if (!a) (o.halo = o.halo || el('g', {}, halo)).appendChild(n.cloneNode(true)); g.appendChild(n); used = used.concat(spans(q, wide(t, '500 12px Roboto'), 12, deg)); });
    }
    function road_near(m, q) { var d = Math.hypot(m[0] - q[0], m[1] - q[1]), p = [m[0] + (m[0] - q[0]) / d * 11, m[1] + (m[1] - q[1]) / d * 11]; return data.edge.some(function (e) { return e.length > 2 && far(p, pts(e).map(at)) < 9; }); }
    function far(p, r) { for (var m = 1e9, i = 1; i < r.length; i++) m = Math.min(m, away(p, [r[i - 1], r[i]])); return m; }
    /* the length of every lot line on the outside of the plat */
    function rimwise() {
      lots.forEach(function (o) {
        var c = pts(o.l.c).map(at), q = [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2];
        [0, 1, 2, 3].forEach(function (i) {
          if (k > 0 && road_near([(c[i][0] + c[(i + 1) % 4][0]) / 2, (c[i][1] + c[(i + 1) % 4][1]) / 2], q)) return;
          var a = c[i], b = c[(i + 1) % 4], t = o.l.d[i] + '\u2032', len = Math.hypot(b[0] - a[0], b[1] - a[1]), w = wide(t, '400 12px Roboto'); if (len < w + 10) return;
          var nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
          var p = [m[0] + nx * 10, m[1] + ny * 10]; if (lots.some(function (n) { return inside(p, n.ring.map(at)); })) return;
          var turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (turn > 90) turn -= 180; if (turn <= -90) turn += 180;
          var s = spans(p, w, 11, turn); if (s.some(hits)) return; used = used.concat(s); text(p, t, 'isg-cm__d', turn);
        });
      });
    }
    /* the sheet's plate: north arrow, where the land lies, a surveyor's scale */
    function plate() {
      var ft = [800, 400, 200].filter(function (f) { return f * FT * k <= (W < 560 ? 90 : 190); })[0] || 100, len = ft * FT * k, x = 16, y = H - (W < 560 ? 56 : 18), g = el('g', { 'class': 'isg-cm__plate' }, tags), h = 5;
      [0, 1].forEach(function (row) { for (var i = 0; i < 4; i++) el('rect', { x: (x + len * i / 4).toFixed(1), y: y - 20 + row * h, width: (len / 4).toFixed(1), height: h, 'class': (i + row) % 2 ? '' : 'is-ink' }, g); });
      (W < 560 ? [0, 1] : [0, .5, 1]).forEach(function (f) { var n = text([x + len * f, y - 1], comma(ft * f) + (f === 1 ? ' ft' : ''), 'isg-cm__key'); n.setAttribute('text-anchor', f ? 'middle' : 'start'); });
      used.push([x, y - 24, x + len + 20, y + 8]);
      if (W >= 560 && data.sheet) data.sheet.forEach(function (t, i) { var n = text([x, y - 52 + i * 17], t.toUpperCase(), 'isg-cm__loc'); n.setAttribute('text-anchor', 'start'); used.push([x, y - 60 + i * 17, x + 250, y - 44 + i * 17]); });
      var nx = W - (W < 560 ? 22 : 38), s = W < 560 ? .72 : 1, ny = W < 560 ? 12 : H - 104; el('path', { d: 'M0 0V62M-7 40L0 0L7 40L0 33z', transform: 'translate(' + nx + ' ' + ny + ') scale(' + s + ')', 'class': 'isg-cm__north' }, g); el('path', { d: 'M0 0L0 33L-7 40z', transform: 'translate(' + nx + ' ' + ny + ') scale(' + s + ')', 'class': 'isg-cm__north is-ink' }, g);
      text([nx, ny + 62 * s + 10], 'N', 'isg-cm__lotn is-big'); used.push([nx - 14, ny, nx + 14, ny + 90 * s]);
    }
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
      var t = data.waterName, w = wide(t, '500 13px Roboto') + 26, best = null, rings = data.water.map(function (q) { return pts(q).map(at); });
      for (var x = w / 2 + 8; x < W - w / 2 - 6; x += 14) for (var y = 16; y < H - 14; y += 14) {
        if (!rings.some(function (r) { return [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].every(function (q) { return inside([x + q[0] * w / 2, y + q[1] * 13], r); }); }) || !free([x, y], w, 20)) continue;
        var m = Math.min(x, W - x, y, H - y); if (!best || m > best.m) best = { m: m, p: [x, y] };
      }
      if (best) { used.push(free(best.p, w, 20)); text(best.p, t, 'isg-cm__w'); }
    }
    function brink(p, r) { for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) m = Math.min(m, away(p, [r[j], r[i]])); return m; }
    function road(r) {
      if (!r[0]) return;
      var p = pts(r[2]).map(at), t = r[0].replace(/^South County/, 'County').replace(/^State Highway/, 'Highway').replace(/^County Highway/, 'County Hwy').replace(/ (Road|Lane|Trail|Drive|Avenue|Boulevard|Circle)$/, function (m, w) { return ' ' + { Road: 'Rd', Lane: 'Ln', Trail: 'Trl', Drive: 'Dr', Avenue: 'Ave', Boulevard: 'Blvd', Circle: 'Cir' }[w]; }), w = wide(t, '400 12px Roboto') * (draft ? 1.22 : 1) + 6, best = null, seg = [0];
      for (var i = 1; i < p.length; i++) seg.push(seg[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      var len = seg[seg.length - 1]; if (len < w) return;
      function on(d) { for (var i = 1; i < seg.length - 1 && seg[i] < d; i++); var f = (d - seg[i - 1]) / (seg[i] - seg[i - 1] || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f]; }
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
          var cost = bow + over * 6 + more * 5 + Math.abs(d - len / 2) / len * 3; if (!best || cost < best.cost) best = { cost: cost, c: c, deg: deg, s: s };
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
  svg.addEventListener('pointerdown', function (e) { if (trip) { var t = trip.to; ground(); view = t; draw(); } touch[e.pointerId] = { x: e.clientX, y: e.clientY }; var m = mids(); if (m.n === 1) moved = false; start = { m: m, v: view }; });
  svg.addEventListener('pointermove', function (e) {
    if (!touch[e.pointerId] || !start) return; touch[e.pointerId] = { x: e.clientX, y: e.clientY };
    var m = mids(), h = home(), zoomed = view.s > h.s * 1.03;
    if (m.n < 2 && (e.pointerType === 'touch' || !zoomed)) return;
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

  /* Three sources, one line per sale: the page's sold listings, the sales kept in the lot file, and the state's transfer returns, which
     also hold what never came to market. A state sale within 10 days of a listed one, or 75 days and 3 percent, is that same sale. */
  function take(list, state) {
    var past = {}; lots.forEach(function (o) { o.sold = []; });
    lots.forEach(function (o) { (o.l.sales || []).forEach(function (s) { (past[s[2]] = past[s[2]] || []).push(o); o.sold.push({ on: s[0], price: s[1], id: s[2] }); }); });
    (list || []).forEach(function (x) {
      var to = match(x), sold = /sold|closed/i.test(x.listingStatus || ''), id = String(x.mlsListingId || '').replace(/[^0-9]/g, '');
      /* the deed says which lot sold; the listing's point on the map can sit on a neighbor */
      if (sold && +x.soldPrice > 0) {
        var deed = lots.filter(function (o) { return ((state || {})[o.l.pid] || []).some(function (q) { return Math.abs(new Date(String(x.soldDateStr).slice(0, 10)) - new Date(q[0])) <= 10 * 864e5 && Math.abs(q[1] - x.soldPrice) <= q[1] * .03; }); });
        if (deed.length && !deed.some(function (o) { return to.indexOf(o) >= 0; })) to = deed;
      }
      to.forEach(function (o) {
        if (!sold) { if (!o.live || state_of(x) === 'For sale') o.live = x; return; }
        var old = o.sold.filter(function (s) { return s.id === id; })[0], s = old || { id: id };
        s.on = String(x.soldDateStr || s.on || '').slice(0, 10); s.price = +x.soldPrice > 0 ? +x.soldPrice : s.price || +x.price; s.x = x; s.lots = to.length;
        if (!old) o.sold.push(s);
      });
    });
    lots.forEach(function (o) {
      o.sold.forEach(function (s) { if (past[s.id]) s.lots = past[s.id].length; });
      ((state || {})[o.l.pid] || []).forEach(function (q) {
        var twin = o.sold.filter(function (s) { var days = Math.abs(new Date(s.on) - new Date(q[0])) / 864e5; return days <= 10 || days < 75 && (Math.abs(s.price - q[1]) <= q[1] * .03 || (q[2] > 1 && s.price <= q[1])); })[0];
        if (!twin) o.sold.push({ on: q[0], price: q[1], lots: q[2] || 1, deed: 1 });
      });
      o.sold.sort(function (a, b) { return a.on < b.on ? 1 : -1; });
    });
    draw(); if (open) pick(open);
    host.dispatchEvent(new CustomEvent('isg-cm-ready', { bubbles: true }));
  }
  take([]);
  Promise.all([Promise.resolve(feed).catch(function () { return []; }), Promise.resolve(state_sales).catch(function () { return {}; })]).then(function (q) { take(q[0], q[1]); });
  return { lots: lots, pick: function (i) { pick(i == null ? null : lots[i]); }, size: size, status: status };
}
