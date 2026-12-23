/* The community map: a subdivision's own lots, drawn from its recorded surveys and the county's parcels.
   isgCommunityMap(host, data, feed) draws it into host and keeps it fitted to host's size.
   data is community/{slug}.json (metres from data.at, y down). feed is a promise of the page's listings.
   Overview: every lot with its number, its building area and where no building may go; a lot for sale is filled navy with its price.
   A tap on a lot closes in on it: side lengths, each zone named, and a card with its facts, its listing and every past sale.
   Drawn like the lake maps on the lake pages: flat #eee ground, white roads, navy water, no shading and no height lines.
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
    o.ring = pts(o.l.r); o.box = box(o.l.r); o.mid = z ? heart(pts(z[1])) : roomy(o); o.name = o.l.n ? (o.l.t || (/&/.test(o.l.n) ? 'Lots' : 'Lot')) + ' ' + o.l.n : o.l.addr || 'Unnumbered lot';
  });

  /* listings onto lots. The survey lots carry recorded acres, so size decides between neighbors; nothing here is kept by hand. */
  function match(x) {
    var p = [(+x.longitude - data.at[1]) * data.k[0], (data.at[0] - +x.latitude) * data.k[1]], ac = +x.lotSize > 0 ? +x.lotSize / 43560 : 0;
    var id = String(x.mlsListingId || '').replace(/[^0-9]/g, ''), known = lots.filter(function (o) { return (o.l.sales || []).some(function (s) { return s[2] === id; }) || (o.l.mls || []).indexOf(id) >= 0; });
    if (known.length) return known;
    if (!isFinite(p[0]) || !+x.latitude) return [];
    var near = lots.map(function (o) { return { o: o, d: away(p, o.ring) }; }).filter(function (n) { return n.d < 130; }).sort(function (a, b) { return a.d - b.d; });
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
  function pattern(name, size, turn, draw) { var p = el('pattern', { id: uid + name, width: size, height: size, patternUnits: 'userSpaceOnUse' }, defs); p.turn = turn; draw(p); return p; }
  var pats = [
    pattern('view', 7, 45, function (p) { el('path', { d: 'M0 0V7', stroke: '#9a9aa3', 'stroke-width': 1.3 }, p); }),
    pattern('clear', 7, 135, function (p) { el('path', { d: 'M0 0V3.5', stroke: '#9a9aa3', 'stroke-width': 1.3 }, p); }),
    pattern('land', 5, 0, function (p) { el('circle', { cx: 1.5, cy: 1.5, r: 1, fill: '#77777f' }, p); }),
    pattern('hold', 8, 45, function (p) { el('rect', { width: 8, height: 8, fill: '#0C0F24' }, p); el('path', { d: 'M1.2 0V8', stroke: '#fff', 'stroke-width': 2 }, p); })
  ];
  pats.slice(0, 3).forEach(function (p) { var c = p.cloneNode(true); c.id = p.id + 'K'; c.setAttribute('patternTransform', 'rotate(' + p.turn + ')'); defs.appendChild(c); });
  var geo = el('g', {}, svg), gCon = el('g', { 'class': 'isg-cm__con' }, geo), gRoad = el('g', { 'class': 'isg-cm__road' }, geo), gLot = el('g', {}, geo), gBld = el('g', { 'class': 'isg-cm__bld' }, geo), gHit = el('g', {}, geo), tags = el('g', { 'class': 'isg-cm__tags' }, svg);
  (data.water || []).forEach(function (w) { el('path', { d: path(w, 1), 'class': 'isg-cm__water' }, gCon); });
  var homes = (data.bld || []).map(function (b) { return heart(pts(b)); });
  var FILL = { V: 'view', N: 'clear', E: 'land' };
  lots.forEach(function (o) {
    o.g = el('g', { 'class': 'isg-cm__lot' }, gLot);
    el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__face' }, o.g);
    (o.l.z || []).forEach(function (z) {
      if (z[0] === 'B') el('path', { d: path(z[1], 1), 'class': 'isg-cm__build' }, o.g);
      else if (FILL[z[0]]) el('path', { d: path(z[1], 1), fill: 'url(#' + uid + FILL[z[0]] + ')' }, o.g);
    });
    (o.l.nc || []).forEach(function (t) { el('path', { d: path(t, 1), 'class': 'isg-cm__keep' }, o.g); });
  });
  lots.forEach(function (o) { el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__edge' }, gLot); });
  var pickd = el('path', { 'class': 'isg-cm__out is-pick' });
  /* a road is one solid line, highways a little wider: white on the ground, the ground's own grey across the white lots */
  geo.insertBefore(gRoad, gBld);
  var hole = el('clipPath', { id: uid + 'in' }, defs), gIn = el('g', { 'class': 'isg-cm__in' });
  (data.out || []).forEach(function (p) { el('path', { d: p.map(function (q) { return path(q, 1); }).join(''), 'clip-rule': 'evenodd' }, hole); });
  [gRoad, gIn].forEach(function (g) { (data.roads || []).forEach(function (r) { el('path', { d: path(r[2]), 'class': /highway|hwy/i.test(r[0]) ? 'is-hwy' : '' }, g); }); });
  gIn.setAttribute('clip-path', 'url(#' + uid + 'in)'); gRoad.appendChild(gIn);
  if (data.out && data.out.length > 6) gRoad.classList.add('is-many');
  (data.out || []).forEach(function (p) { el('path', { d: p.map(function (q) { return path(q, 1); }).join(''), 'class': 'isg-cm__out' }, gRoad); });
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
  geo.insertBefore(pickd, gHit);
  svg.addEventListener('click', function () { if (!moved && open) pick(null); });
  var tip = div('isg-cm__flag', host), card = div('isg-cm__card', host), moved = false;

  function status(o) {
    var a = o.live; if (a) return state_of(a) + ' $' + comma(a.price);
    var s = o.sold[0]; return s ? 'Sold ' + day(s.on) + ', $' + comma(s.price) : '';
  }
  function flag(o) {
    if (open) o = null;   // the map moves under a still mouse once a lot is open, and a neighbor's name would stand on it
    tip.classList.toggle('is-on', !!o && open !== o);
    if (!o || open === o) return;
    tip.innerHTML = ''; var b = document.createElement('b'); b.textContent = o.name; tip.appendChild(b);
    var t = document.createElement('span'); t.textContent = [acres(o.l.ac), status(o)].filter(Boolean).join(' \u00b7 '); tip.appendChild(t);
    var w = tip.offsetWidth, h = tip.offsetHeight, r = air && air.ring(o), p, q;
    if (r) { var b2 = box([].concat.apply([], r)); p = [(b2[0] + b2[2]) / 2, b2[1]]; q = [0, b2[3]]; }
    else { p = at([(o.box[0] + o.box[2]) / 2, o.box[1]]); q = at([0, o.box[3]]); }
    var y = p[1] - h - 8; if (y < 6) y = Math.min(H - h - 6, q[1] + 8);
    tip.style.transform = 'translate(' + Math.round(Math.max(6, Math.min(W - w - 6, p[0] - w / 2))) + 'px,' + Math.round(y) + 'px)';
  }
  function at(p) { return [(p[0] - view.x) * view.s + W / 2, (p[1] - view.y) * view.s + H / 2]; }

  function fit(b, l, t, r, m) { var s = Math.min((W - l - r) / (b[2] - b[0]), (H - t - m) / (b[3] - b[1])); return { s: s, x: (b[0] + b[2]) / 2 - (l - r) / 2 / s, y: (b[1] + b[3]) / 2 - (t - m) / 2 / s }; }
  function home() { var p = Math.max(12, Math.min(W, H) * .035); return fit(data.box, p, p, p, p); }
  var still = true, air = null;
  function pick(o) {
    open = o; pickd.setAttribute('d', o ? path(o.l.r, 1) : ''); tip.classList.remove('is-on');
    host.classList.toggle('is-open', !!o);
    lots.forEach(function (q) { q.g.classList.toggle('is-on', q === o); q.hit.setAttribute('aria-pressed', q === o); });
    fill(o);
    if (data.cam && !flat) { if (air) air.fly(o); return; }
    if (!o) { view = home(); return draw(); }
    var c = card.offsetHeight, m = Math.min(W, H) < 460 ? 26 : 44;
    view = fit(o.box, m, m, m, c + m);
    draw();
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
    if (data.cam && !flat) { if (air) air.paint(); return; }
    if (!view) return;
    var k = view.s; geo.setAttribute('transform', 'translate(' + (W / 2 - view.x * k) + ' ' + (H / 2 - view.y * k) + ') scale(' + k + ')');
    pats.forEach(function (p) { p.setAttribute('patternTransform', 'scale(' + 1 / k + ') rotate(' + p.turn + ')'); });
    svg.style.setProperty('--road', Math.max(3, Math.min(open ? 12 : 6, 9 * k)) + 'px');
    gBld.style.display = k * 12 < 6 ? 'none' : '';
    tags.innerHTML = ''; var used = [], rims = (data.out || []).map(function (q) { return pts(q[0]).map(at); });
    function hits(b) { return used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }); }
    function text(p, t, cls, turn) { var e = el('text', { x: p[0].toFixed(1), y: p[1].toFixed(1), 'class': cls, 'text-anchor': 'middle', dy: '.35em' }, tags); if (turn) e.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'); e.textContent = t; return e; }
    function spans(p, w, h, turn) { var a = turn * Math.PI / 180, n = Math.max(1, Math.round(w / h)), o = []; for (var i = 0; i < n; i++) { var f = (i + .5) / n * w - w / 2, x = p[0] + f * Math.cos(a), y = p[1] + f * Math.sin(a); o.push([x - h / 2, y - h / 2, x + h / 2, y + h / 2]); } return o; }

    /* where most lots are too small for a number, none shows one and each part of the plat carries its name instead */
    var tight = !open && lots.filter(function (o) { return o.l.n; }).length && lots.filter(function (o) { return o.l.n && Math.min(o.box[2] - o.box[0], o.box[3] - o.box[1]) * k >= 19; }).length < lots.length * .6;
    var tags2 = [];
    lots.forEach(function (o) {
      if (open === o) return;
      var p = at(o.mid), a = o.live, st = a && state_of(a);
      o.g.classList.toggle('is-live', !!a && st === 'For sale'); o.g.classList.toggle('is-hold', !!a && st !== 'For sale');
      if (p[0] < 8 || p[1] < 8 || p[0] > W - 8 || p[1] > H - 8) return;
      if (tight && a) return tags2.push(o);
      var room = Math.min((o.box[2] - o.box[0]), (o.box[3] - o.box[1])) * k; if (room < 15 && !a) return; if (tight && !a) return;
      if (twice && open) return; if (twice && !a) return size_of(o); var t = a && !open ? short(a.price) : o.l.n, bs = (k * 12 < 6 ? [] : homes).filter(function (b) { return inside(b, o.ring); }).map(at);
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
    if (!open) key();
    tags2.forEach(price); if (open) zones(open); else if (tight) sections(); if (data.waterName) lake();
    (data.roads || []).forEach(function (r) { road(r); });

    function zones(o) {
      o.g.classList.remove('is-live', 'is-hold');
      var l = o.l, c = l.c ? pts(l.c).map(at) : null;
      if (c && l.d) [[0, 1, l.d[0]], [1, 2, l.d[1]], [2, 3, l.d[2]], [3, 0, l.d[3]]].forEach(function (e) {
        var a = c[e[0]], b = c[e[1]], t = e[2] + ' ft', w = wide(t, '400 12px Roboto') + 8, len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < w + 4) return;
        var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2], nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
        if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
        var turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (turn > 90) turn -= 180; if (turn < -90) turn += 180;
        var p = [m[0] + nx * 11, m[1] + ny * 11]; text(p, t, 'isg-cm__d', turn); used = used.concat(spans(p, w, 14, turn));
      });
      var turn = c ? Math.atan2(c[1][1] - c[0][1], c[1][0] - c[0][0]) * 180 / Math.PI : 0, tries = c ? [turn, turn + 90, 0] : [0];
      function put(r, lines, cls, ways) {
        for (var n = lines.length; n > 0; n--) {
          var t = lines.slice(0, n), w = Math.max.apply(0, t.map(function (s) { return wide(s, '500 12px Roboto'); })) + 6, h = n * 15 + 2, m = heart(r);
          for (var i = 0; i < ways.length; i++) {
            var rot = ways[i]; while (rot > 90) rot -= 180; while (rot <= -90) rot += 180;
            var a = rot * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
            if (![[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1]].every(function (q) { return inside([m[0] + ux * q[0] * w / 2 - uy * q[1] * h / 2, m[1] + uy * q[0] * w / 2 + ux * q[1] * h / 2], r); })) continue;
            t.forEach(function (line, j) { var f = (j - (n - 1) / 2) * 15; text([m[0] - uy * f, m[1] + ux * f], line, cls, rot); });
            used = used.concat(spans(m, w, h, rot)); return;
          }
        }
      }
      (l.z || []).forEach(function (z) {
        var say = { B: ['Building area', comma(l.ba) + ' sq ft'], V: ['View corridor', 'no buildings'], N: ['Clear zone', 'no buildings'], E: ['Landscape easement'] }[z[0]];
        if (say) put(pts(z[1]).map(at), say, 'isg-cm__z' + (z[0] === 'B' ? ' is-build' : ''), z[0] === 'E' ? [turn + 90, turn] : tries);
      });
      (l.nc || []).forEach(function (t) { put(pts(t).map(at), ['25 ft, no cutting'], 'isg-cm__z', [turn]); });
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
        return dip(c) % 6 === 0;
      })[0];
      /* on the lake or on the land, never half of each */
      function dip(c) { return [0, .5, 1].reduce(function (n, f) { return n + [0, 1].filter(function (v) { return (data.water || []).some(function (q) { return inside([c[0] + f * w, c[1] + v * h], pts(q).map(at)); }); }).length; }, 0); }
      if (!spot) return;
      var x = spot[0], y = spot[1], wet = dip(spot) === 6, on = 'isg-cm__key' + (wet ? ' is-wet' : '');
      var by = y + h - 6; el('path', { d: 'M' + x + ' ' + (by - 5) + 'v5h' + bar.toFixed(1) + 'v-5', 'class': 'isg-cm__bar' + (wet ? ' is-wet' : '') }, tags);
      text([x + bar + 8, by - 3], comma(ft) + ' ft', on).setAttribute('text-anchor', 'start');
      used.push([x - 6, y - 6, x + w + 6, y + h + 6]);
    }
    /* acres, along the lot, beside its house */
    function size_of(o) {
      var t = (Math.round(o.l.ac * 10) / 10).toFixed(1) + ' ac', w = wide(t, '500 12px Roboto') + 4, ring = o.ring.map(at), far = 0, deg = 0, c = at(heart(o.ring));
      ring.forEach(function (q, i) { var n = ring[(i + 1) % ring.length], d = Math.hypot(n[0] - q[0], n[1] - q[1]); if (d > far) { far = d; deg = Math.atan2(n[1] - q[1], n[0] - q[0]) * 180 / Math.PI; } });
      if (deg > 90) deg -= 180; if (deg <= -90) deg += 180;
      var a = deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), near = homes.filter(function (b) { return inside(b, o.ring); }).map(at);
      [0, 30, -30, 55, -55, 80, -80].some(function (f) {
        var p = [c[0] + ux * f, c[1] + uy * f];
        if (![[-1, -1], [1, -1], [1, 1], [-1, 1]].every(function (q) { return inside([p[0] + ux * q[0] * w / 2 - uy * q[1] * 6, p[1] + uy * q[0] * w / 2 + ux * q[1] * 6], ring); })) return false;
        if (near.some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) < w / 2 + 8; })) return false;
        var s = spans(p, w, 12, deg); if (s.some(hits)) return false; used = used.concat(s); text(p, t, 'isg-cm__ac', deg); return true;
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
      var p = pts(r[2]).map(at), t = r[0].replace(/^South County/, 'County').replace(/^State Highway/, 'Highway').replace(/^County Highway/, 'County Hwy').replace(/ (Road|Lane|Trail|Drive|Avenue|Boulevard|Circle)$/, function (m, w) { return ' ' + { Road: 'Rd', Lane: 'Ln', Trail: 'Trl', Drive: 'Dr', Avenue: 'Ave', Boulevard: 'Blvd', Circle: 'Cir' }[w]; }), w = wide(t, '400 12px Roboto') + 6, best = null, seg = [0];
      for (var i = 1; i < p.length; i++) seg.push(seg[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      var len = seg[seg.length - 1]; if (len < w) return;
      function on(d) { for (var i = 1; i < seg.length - 1 && seg[i] < d; i++); var f = (d - seg[i - 1]) / (seg[i] - seg[i - 1] || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f]; }
      for (var d = w / 2; d <= len - w / 2; d += 8) {
        var a = on(d - w / 2), b = on(d + w / 2), ch = Math.hypot(b[0] - a[0], b[1] - a[1]), turn = Math.atan2(b[1] - a[1], b[0] - a[0]), bow = 0;
        for (var q = 1; q < 6; q++) { var m = on(d - w / 2 + w * q / 6); bow = Math.max(bow, Math.abs(-(m[0] - a[0]) * Math.sin(turn) + (m[1] - a[1]) * Math.cos(turn))); }
        if (bow > 5) continue;
        [-1, 1].forEach(function (side) {
          var off = side * (9 + bow + Math.min(12, 9 * k) / 2), c = [(a[0] + b[0]) / 2 - Math.sin(turn) * off, (a[1] + b[1]) / 2 + Math.cos(turn) * off], deg = turn * 180 / Math.PI; if (deg > 90) deg -= 180; if (deg < -90) deg += 180;
          var s = spans(c, w, 14, deg); if (s.some(function (b) { return b[0] < 3 || b[1] < 3 || b[2] > W - 3 || b[3] > H - (open ? card.offsetHeight : 0) - 3 || hits(b); })) return;
          var over = s.filter(function (b) { var g = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return lots.some(function (o) { return inside(g, o.ring.map(at)); }); }).length;
          if (rims.some(function (q) { return s.some(function (b) { return away([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], q) < 9 && brink([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], q) < 8; }); })) return;
          var cost = bow + over * 6 + Math.abs(d - len / 2) / len * 3; if (!best || cost < best.cost) best = { cost: cost, c: c, deg: deg, s: s };
        });
      }
      if (best && !(best.cost > 14 && (open || tight))) { text(best.c, t, 'isg-cm__r', best.deg); used = used.concat(best.s); }
    }
  }

  function size() {
    var r = host.getBoundingClientRect(); if (r.width < 40 || r.height < 40 || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
    W = r.width; H = r.height; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); host.classList.toggle('is-low', H < 420);
    still = true; pick(open); still = false;
  }
  /* The aerial look (data.cam): the real land in 3D from Mapbox, the lots laid over it in white, for sale in navy with its price.
     A tap flies into the lot and the X flies back out. Where the browser cannot draw it, the flat drawing takes its place. */
  var flat = !data.cam;
  function sky(map) {
    var F = function (g, p) { return { type: 'Feature', geometry: g, properties: p || {} }; }, FC = function (f) { return { type: 'FeatureCollection', features: f }; };
    function ll(p) { return [data.at[1] + p[0] / data.k[0], data.at[0] - p[1] / data.k[1]]; }
    function area(a) { var r = pts(a).map(ll); return { type: 'Polygon', coordinates: [r.concat([r[0]])] }; }
    function spot(p) { return { type: 'Point', coordinates: ll(p) }; }
    var bold = ['DIN Pro Bold', 'Arial Unicode MS Bold'], mid = ['DIN Pro Medium', 'Arial Unicode MS Regular'], calm = matchMedia('(prefers-reduced-motion: reduce)').matches, over = null;
    function shape() {
      return FC(lots.map(function (o, i) { var a = o.live, st = a && state_of(a); return F(area(o.l.r), { i: i, live: st === 'For sale' ? 1 : 0, hold: a && st !== 'For sale' ? 1 : 0, on: open === o ? 1 : 0 }); }));
    }
    function names() {
      if (open) return FC([]);
      return FC(lots.filter(function (o) { return o.live; }).map(function (o) { return F(spot(heart(o.ring)), { t: state_of(o.live) === 'For sale' ? short(o.live.price) : state_of(o.live) }); }));
    }
    /* what the survey says about the open lot: where a house may go, where none may, what may not be cut, and its side lengths */
    function inner() {
      if (!open) return FC([]); var l = open.l, f = [];
      (l.z || []).forEach(function (z) {
        var say = { B: 'Building area\n' + comma(l.ba) + ' sq ft', V: 'View corridor\nno buildings', N: 'Clear zone\nno buildings', E: 'Landscape easement' }[z[0]]; if (!say) return;
        f.push(F(area(z[1]), { k: z[0] === 'B' ? 'build' : 'zone' })); f.push(F(spot(heart(pts(z[1]))), { k: 'say', t: say, o: z[0] === 'B' ? 0 : 1 }));
      });
      (l.nc || []).forEach(function (t) { f.push(F(area(t), { k: 'keep' })); });
      if (l.c && l.d) { var c = pts(l.c), m = heart(c); [0, 1, 2, 3].forEach(function (i) { var a = c[i], b = c[(i + 1) % 4], q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = Math.hypot(q[0] - m[0], q[1] - m[1]) || 1; f.push(F(spot([q[0] + (q[0] - m[0]) / n * 7, q[1] + (q[1] - m[1]) / n * 7]), { k: 'side', t: l.d[i] + ' ft' })); }); }
      return FC(f);
    }
    var none = FC([]);
    map.addSource('cm-dem', { type: 'raster-dem', url: 'mapbox://mapbox.mapbox-terrain-dem-v1', tileSize: 512, maxzoom: 14 });
    map.setTerrain({ source: 'cm-dem', exaggeration: 1.4 });
    map.setFog({ range: [3, 16], color: '#d9e4ec', 'high-color': '#8fb3cf', 'horizon-blend': .06, 'space-color': '#9cc0dc', 'star-intensity': 0 });
    map.getStyle().layers.forEach(function (l) { if (l.type === 'raster') { map.setPaintProperty(l.id, 'raster-brightness-min', .06); map.setPaintProperty(l.id, 'raster-saturation', -.1); } });
    [['cm-lots', shape()], ['cm-in', none], ['cm-names', none], ['cm-out', FC((data.out || []).map(function (o) { return F(area(o[0])); }))], ['cm-place', FC((data.cam.names || []).map(function (n) { return F({ type: 'Point', coordinates: [n[1], n[2]] }, { t: n[0] }); }))]].forEach(function (q) { map.addSource(q[0], { type: 'geojson', data: q[1] }); });
    function add(id, type, src, filter, paint, layout) { var l = { id: id, type: type, source: src, paint: paint, layout: layout || {} }; if (filter) l.filter = filter; map.addLayer(l); }
    var kind = function (k) { return ['==', ['get', 'k'], k]; }, halo = { 'text-color': '#fff', 'text-halo-color': 'rgba(12,15,36,.8)', 'text-halo-width': 1.4 };
    add('cm-face', 'fill', 'cm-lots', null, { 'fill-color': '#fff', 'fill-opacity': ['case', ['==', ['get', 'on'], 1], .12, .22] });
    add('cm-over', 'fill', 'cm-lots', ['==', ['get', 'i'], -1], { 'fill-color': '#fff', 'fill-opacity': .3 });
    add('cm-live', 'fill', 'cm-lots', ['all', ['any', ['==', ['get', 'live'], 1], ['==', ['get', 'hold'], 1]], ['==', ['get', 'on'], 0]], { 'fill-color': '#283362', 'fill-opacity': .94 });
    add('cm-build', 'fill', 'cm-in', kind('build'), { 'fill-color': '#fff', 'fill-opacity': .38 });
    add('cm-keep', 'line', 'cm-in', ['any', kind('keep'), kind('build')], { 'line-color': '#fff', 'line-width': 1.5, 'line-dasharray': [3, 2] });
    add('cm-line', 'line', 'cm-lots', null, { 'line-color': '#fff', 'line-width': 1.5 }, { 'line-join': 'round' });
    add('cm-edge', 'line', 'cm-out', null, { 'line-color': '#fff', 'line-width': 3.5 }, { 'line-join': 'round' });
    add('cm-pick', 'line', 'cm-lots', ['==', ['get', 'on'], 1], { 'line-color': '#fff', 'line-width': 5 }, { 'line-join': 'round' });
    add('cm-place', 'symbol', 'cm-place', null, { 'text-color': '#fff', 'text-halo-color': 'rgba(12,15,36,.55)', 'text-halo-width': 1 }, { 'text-field': ['get', 't'], 'text-font': mid, 'text-size': 14, 'text-letter-spacing': .05 });
    add('cm-side', 'symbol', 'cm-in', kind('side'), halo, { 'text-field': ['get', 't'], 'text-font': mid, 'text-size': 13, 'text-padding': 1 });
    add('cm-say', 'symbol', 'cm-in', kind('say'), halo, { 'text-field': ['get', 't'], 'text-font': bold, 'text-size': W < 480 ? 12 : 13, 'text-padding': 3, 'symbol-sort-key': ['get', 'o'] });
    add('cm-price', 'symbol', 'cm-names', null, { 'text-color': '#fff', 'text-halo-color': '#283362', 'text-halo-width': 1.5 }, { 'text-field': ['get', 't'], 'text-font': bold, 'text-size': W < 480 ? 13 : 16, 'text-allow-overlap': true });
    function camera(o) {
      var c = data.cam, px = Math.min(W / 692, H / 660);
      if (!o) return { center: c.center, zoom: c.zoom + Math.log(px) / Math.LN2 + (W < 480 ? .2 : 0), pitch: c.pitch, bearing: c.bearing, padding: { top: 0, right: 0, bottom: 0, left: 0 } };
      var far = 0; o.ring.forEach(function (a) { o.ring.forEach(function (b) { far = Math.max(far, Math.hypot(a[0] - b[0], a[1] - b[1])); }); });
      var deep = card.offsetHeight, room = Math.min(W * (W < 480 ? 1.12 : 1), (H - deep) * 1.45);
      return { center: ll(heart(o.ring)), zoom: Math.log(78271.5 * Math.cos(data.at[0] * Math.PI / 180) * room * .74 / far) / Math.LN2, pitch: 52, bearing: c.bearing, padding: { top: 0, right: 0, bottom: deep, left: 0 } };
    }
    function hover(o) { if (o === over) return; over = o; map.getCanvas().style.cursor = o ? 'pointer' : ''; map.setFilter('cm-over', ['==', ['get', 'i'], o && !open ? lots.indexOf(o) : -1]); flag(o); }
    function under(e) { var f = map.queryRenderedFeatures(e.point, { layers: ['cm-face'] })[0]; return f ? lots[f.properties.i] : null; }
    map.on('click', function (e) { var o = under(e); hover(null); pick(o && o !== open ? o : null); });
    if (matchMedia('(hover: hover)').matches) { map.on('mousemove', function (e) { if (!map.isMoving()) hover(under(e)); }); map.on('mouseout', function () { hover(null); }); }
    map.on('movestart', function () { hover(null); });
    return {
      ring: function (o) { return o.ring.map(function (p) { var q = map.project(ll(p)); return [q.x, q.y]; }); },
      paint: function () { map.getSource('cm-lots').setData(shape()); map.getSource('cm-names').setData(names()); map.getSource('cm-in').setData(inner()); },
      fly: function (o) {
        this.paint(); var to = camera(o); host.style.setProperty('--card', (o ? card.offsetHeight : 0) + 'px');
        if (still) { map.resize(); return map.jumpTo(to); }
        if (calm) return map.jumpTo(to);
        to.duration = 1500; to.essential = true; to.easing = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }; map.easeTo(to);
      }
    };
  }
  function ground() { flat = true; air = null; host.classList.remove('is-air'); if (W) { still = true; pick(open); still = false; } }
  function lift(n) {
    var key = window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN) || (window.mapboxgl && mapboxgl.accessToken);
    if (!window.mapboxgl || !key || !W) return n < 80 ? setTimeout(function () { lift(n + 1); }, 100) : ground();
    try {
      var land = div('isg-cm__air', null); host.insertBefore(land, svg); mapboxgl.accessToken = key;
      var c = data.cam, map = new mapboxgl.Map({ container: land, style: 'mapbox://styles/mapbox/satellite-v9', projection: 'mercator', center: c.center, zoom: c.zoom, pitch: c.pitch, bearing: c.bearing, minZoom: 12, maxZoom: 18, maxPitch: 75, scrollZoom: false, dragPan: !matchMedia('(pointer: coarse)').matches, doubleClickZoom: false, attributionControl: false });
      map.addControl(new mapboxgl.AttributionControl({ compact: true }), 'bottom-right');
      var up = false, wait = setTimeout(function () { if (!up) { map.remove(); land.remove(); ground(); } }, 15000);
      map.on('load', function () { up = true; clearTimeout(wait); air = sky(map); still = true; pick(open); still = false; map.once('idle', show); setTimeout(show, 4000); });
      var show = function () { land.classList.add('is-in'); };
      host._map = map;
    } catch (e) { ground(); }
  }
  if (data.cam) { host.classList.add('is-air'); lift(0); }
  if (window.ResizeObserver) new ResizeObserver(size).observe(host); window.addEventListener('resize', size); size();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

  /* two fingers zoom, the names keep their size; one finger scrolls the page, or moves the map once it is zoomed in */
  var touch = {}, start = null;
  function mids() { var a = Object.keys(touch).map(function (i) { return touch[i]; }), r = svg.getBoundingClientRect(); return { n: a.length, x: a.reduce(function (s, p) { return s + p.x; }, 0) / a.length - r.left, y: a.reduce(function (s, p) { return s + p.y; }, 0) / a.length - r.top, d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0 }; }
  svg.addEventListener('pointerdown', function (e) { touch[e.pointerId] = { x: e.clientX, y: e.clientY }; var m = mids(); if (m.n === 1) moved = false; start = { m: m, v: view }; });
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
