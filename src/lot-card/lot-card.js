/* The lot map on listing and sold pages: the lake card's sister for a home in one of our subdivisions (Alex 2026-12-29).
   Black and white linework, the home's own lot in the bold line, and only what the lot files hold.
   isgLotCard(host, data, {lots: [index], at: [x, y], page: address, sales: state sales by tax number, room: function})  */
function isgLotCard(host, d, o) {
  var NS = 'http://www.w3.org/2000/svg', mine = (o.lots || []).map(function (i) { return d.lots[i]; }), own = mine[0] || null;
  function is(l) { return mine.indexOf(l) >= 0; }
  function join(a) { a = a.filter(function (v, i) { return v && a.indexOf(v) === i; }); return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || ''; }
  function mk(c, p, t, tag) { var e = document.createElement(tag || 'div'); if (c) e.className = c; if (t != null) e.textContent = t; if (p) p.appendChild(e); return e; }
  function el(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function pts(r) { for (var q = [], i = 0; i < r.length; i += 2) q.push([r[i], r[i + 1]]); return q; }
  function comma(n) { return Math.round(n).toLocaleString('en-US'); }
  host.className = 'isg-lt'; host.innerHTML = '';
  var top = mk('isg-lt__top', host); mk('isg-lt__name', top, d.name);
  var go = o.page ? mk('isg-lt__go', top, 'See More', 'a') : o.back ? mk('isg-lt__go', top, o.back[0], 'button') : null;
  if (go && o.page) { go.href = o.page; go.setAttribute('aria-label', 'See more of ' + d.name); } else if (go) { go.type = 'button'; go.onclick = o.back[1]; }
  if (o.tabs) isgLotTabs(top, o.tabs);
  var box = mk('isg-lt__map', host), svg = el('svg', { role: 'img', 'aria-label': d.parcel ? 'Map of this property and the parcels around it' : 'Map of the lots at ' + d.name }, box), key = mk('isg-lt__key', box), keyRoom = [];
  mk('isg-lt__note', box, 'Not a survey. Lot lines are approximate.');
  var facts = mk('isg-lt__facts', host);
  function part(h, rows) { rows = rows.filter(function (r) { return r[1]; }); if (!rows.length) return; var p = mk('isg-lt__part', facts); mk('isg-lt__head', p, h); rows.forEach(function (r) { var f = mk('isg-lt__fact', p); mk('isg-lt__k', f, r[0]); var v = mk('', f, r[2] ? null : r[1]); if (r[2]) { mk('isg-lt__ask', v, r[1], 'a').href = (o.page || '').split('/wi/')[0] + r[2]; } }); }
  var water = d.waterName || 'Lake Superior', hi = function (f) { return /above/i.test(f[0]); };
  var plat = own && !/^[0-9]*$/.test(own.s || '') && own.s !== d.name ? own.s : '', acres = mine.reduce(function (a, l) { return a + (l.ac || 0); }, 0);
  /* a condominium has no lot of its own: its unit is marked where the county draws the units apart (ur), else its building */
  var home = own && own.ur && own.ur[o.unit] || null, plan = null;
  if (d.land && !d.ours) facts.style.display = 'none'; else if (d.parcel) part('This property', land());
  else if (own) part('This property', own.u ? [['Unit', own.u[o.unit]], ['Condo', plat], ['Last sold', o.unit && !own.part && last(own, own.u[o.unit])]] : [[mine.length > 1 ? 'Lots' : 'Lot', join(mine.map(function (l) { return l.n; }))], ['Plat', plat], ['Lot size', !o.part && acres && acres.toFixed(2) + ' acres'], ['Elevation', own.up && comma(own.up) + ' ft above ' + water], ['Last sold', mine.length === 1 && !o.part && last(own)]]);
  if (own && own.ur) { plan = el('svg', { 'class': 'isg-lt__plan', role: 'img', 'aria-label': home ? 'Unit ' + own.u[o.unit] + ' in its building' : 'The units in this building' }, facts.lastChild); }
  if (!d.parcel) part('The subdivision', [['Built on', built()]].concat(d.facts || []).sort(function (a, b) { return +/^(lots|homes)/i.test(b[0]) - +/^(lots|homes)/i.test(a[0]); }).map(function (f) { return hi(f) ? ['Elevation', f[1] + ' above ' + water] : f; }));
  if (!d.parcel) part('Sales, last five years', tally());
  var more = mk('isg-lt__more', facts, 'More facts', 'button'); more.type = 'button'; if (d.parcel) more.style.display = 'none';
  more.onclick = function () { var on = host.classList.toggle('is-open'); more.textContent = on ? 'Fewer facts' : 'More facts'; if (!on) draw(); };

  /* a parcel outside our subdivisions (src/parcels): the listing's own acres, then what the county calls the land. Nobody's name is in the file */
  function land() {
    var place = d.town.match(/^(TOWN|CITY|VILLAGE) OF (.+)$/i) || [0, 'Town', d.town], a = o.acres || d.acres;
    return [['Lot size', a && (+a.toFixed(2)).toLocaleString('en-US') + (a === 1 ? ' acre' : ' acres')], ['Dimensions', across()], [name(place[1]), name(place[2])], ['County', name(d.county)], [d.pids.length > 1 ? 'Parcels' : 'Parcel', d.pids.join('\n')]];
  }
  function name(t) { return t.toLowerCase().replace(/(^|[ -])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  /* a lot that is a plain rectangle says how long and wide it is, to the nearest 5 ft */
  function across() {
    if (mine.length !== 1) return ''; var q = pts(own.r), best = null;
    q.forEach(function (p, i) {
      var n = q[(i + 1) % q.length], l = Math.hypot(n[0] - p[0], n[1] - p[1]); if (l < 5) return; var c = (n[0] - p[0]) / l, e = (n[1] - p[1]) / l;
      var u = q.map(function (v) { return v[0] * c + v[1] * e; }), w = q.map(function (v) { return v[1] * c - v[0] * e; }), a = Math.max.apply(0, u) - Math.min.apply(0, u), b = Math.max.apply(0, w) - Math.min.apply(0, w);
      if (!best || a * b < best[0] * best[1]) best = [a, b];
    });
    var area = Math.abs(q.reduce(function (t, p, i) { var n = q[(i + 1) % q.length]; return t + p[0] * n[1] - n[0] * p[1]; }, 0)) / 2;
    if (!best || area < .97 * best[0] * best[1]) return '';
    best = best.map(function (m) { return Math.round(m * 3.28084 / 5) * 5; }).sort(function (a, b) { return a - b; }); return 'About ' + comma(best[0]) + ' by ' + comma(best[1]) + ' ft';
  }
  /* a condominium building's sales sit under each unit's own tax number (l.u) */
  function sold(l) {
    var a = (l.sales || []).map(function (s) { return [s[0], s[1], s[3] || l.pid]; }), units = Object.keys(l.u || {});
    [l.pid].concat(units.filter(function (u) { return u !== l.pid; })).forEach(function (id) { ((o.sales || {})[id] || []).forEach(function (q) { if (!a.some(function (s) { return Math.abs(new Date(s[0]) - new Date(q[0])) <= 75 * 864e5 && Math.abs(s[1] - q[1]) <= q[1] * .03; })) a.push([q[0], q[1], l.u && l.u[id] || l.pid]); }); });
    return a.sort(function (x, y) { return x[0] < y[0] ? 1 : -1; });
  }
  function when(s) { return 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[+s.slice(5, 7) - 1] + ' ' + s.slice(0, 4); }
  function last(l, unit) { var s = sold(l).filter(function (s) { return !unit || s[2] === unit; })[0]; return s && '$' + comma(s[1]) + ', ' + when(s[0]); }
  /* one deed for several lots is one sale, and so are two deeds for one lot in the same days */
  function tally() {
    var from = new Date(); from.setFullYear(from.getFullYear() - 5); from = from.toISOString().slice(0, 10); var seen = [], days = function (a, b) { return Math.abs(new Date(a) - new Date(b)) / 864e5; };
    d.lots.forEach(function (l) { sold(l).forEach(function (s) { if (s[0] >= from && !seen.some(function (q) { return (q[1] === s[1] || q[2] === l.pid + '/' + s[2]) && days(q[0], s[0]) <= 10; })) seen.push([s[0], s[1], l.pid + '/' + s[2]]); }); });
    if (seen.length < 3) return []; seen.sort(function (a, b) { return a[1] - b[1]; });
    var n = seen.length, late = seen.reduce(function (a, b) { return a[0] > b[0] ? a : b; });
    return [['Sold', String(n)], ['Most recent', when(late[0])]];
  }

  /* lots with a building of house size on them, from the county's outlines */
  function built() {
    var n = d.lots.filter(function (l) { var q = pts(l.r); return (d.bld || []).some(function (b) { var p = pts(b), a = 0, c = [0, 0]; p.forEach(function (u, i) { var v = p[(i + 1) % p.length]; a += u[0] * v[1] - v[0] * u[1]; c[0] += u[0] / p.length; c[1] += u[1] / p.length; }); return Math.abs(a) / 2 > 60 && inside(c, q); }); }).length;
    return n && !d.lots.some(function (l) { return l.u; }) ? n + ' of ' + d.lots.length + ' lots' : '';
  }

  /* the building close up, its units numbered as the county has them, the home's own in black. Two that stand on each other share a shape and both numbers */
  function units() {
    if (!plan) return;
    var W = plan.parentNode.clientWidth, H = host.clientWidth < 680 ? 112 : 150, ids = Object.keys(own.ur), R = {}, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    ids.forEach(function (k) { R[k] = pts(own.ur[k]); R[k].forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
    var s = Math.min((W - 4) / (x1 - x0), (H - 4) / (y1 - y0)), h = Math.ceil((y1 - y0) * s + 4); plan.innerHTML = ''; plan.setAttribute('viewBox', '0 0 ' + W + ' ' + h); plan.style.height = h + 'px';
    function X(p) { return [2 + (p[0] - x0) * s, 2 + (p[1] - y0) * s]; }
    function size(k) { return R[k].reduce(function (a, p, i, r) { var q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0); }
    function mid(k) { return center(R[k]); }
    /* units too small for their numbers (townhouses strung along a drive) stay on the map alone */
    var least = Math.min.apply(0, ids.map(function (k) { return Math.abs(size(k)) / 2 * s * s; }).sort(function (a, b) { return a - b; }).slice(Math.floor(ids.length / 2)));
    plan.style.display = least < 420 ? 'none' : ''; if (least < 420) return;
    var stacks = [], put = [];
    ids.forEach(function (k) { var m = mid(k), t = stacks.filter(function (t) { var c = mid(t[0]); return Math.hypot(c[0] - m[0], c[1] - m[1]) < 2 && Math.abs(size(k) / size(t[0]) - 1) < .2; })[0]; if (t) t.push(k); else stacks.push([k]); });
    /* one drawn across several others is left out unless it is the home itself */
    stacks = stacks.filter(function (t) { return t.indexOf(o.unit) >= 0 || stacks.filter(function (v) { return v !== t && inside(mid(v[0]), R[t[0]]); }).length < 2; });
    /* the home's own shape on top, its number placed first; a number that would touch another is left out */
    stacks.sort(function (a, b) { return (a.indexOf(o.unit) >= 0) - (b.indexOf(o.unit) >= 0); }).forEach(function (t) {
      var on = t.indexOf(o.unit) >= 0;
      el('path', { d: R[on ? o.unit : t[0]].map(function (p, i) { p = X(p); return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + 'Z', fill: on ? '#111' : '#fff', stroke: '#111', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, plan);
    });
    stacks.reverse().forEach(function (t, i) {
      var on = t.indexOf(o.unit) >= 0, c = X(middle(R[on ? o.unit : t[0]])), say = on ? own.u[o.unit] : t.map(function (q) { return own.u[q]; }).join('/'), w = say.length * 3.2 + 1, q = [c[0] - w, c[1] - 6, c[0] + w, c[1] + 6];
      if (!on && home && [[q[0], q[1]], [q[2], q[1]], [q[0], q[3]], [q[2], q[3]]].some(function (v) { return inside(v, pts(home).map(X)); }) || put.some(function (v) { return q[0] < v[2] && q[2] > v[0] && q[1] < v[3] && q[3] > v[1]; })) return;
      put.push(q); el('text', { x: c[0].toFixed(1), y: (c[1] + 4).toFixed(1), 'text-anchor': 'middle', fill: on ? '#fff' : '#111', 'class': on ? 'is-own' : '' }, plan).textContent = say;
    });
  }
  /* a condominium's map stands on the home's building and the ones around it, close enough to tell the units apart */
  function frame() {
    if (!home) return d.box;
    var b = [1e9, 1e9, -1e9, -1e9], at = center(pts(home)), reach = host.clientWidth < 680 ? 90 : 140;
    function add(r) { pts(r).forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); }
    d.lots.forEach(function (l) {
      if (!l.ur || l.s !== own.s) return; var k = Object.keys(l.ur), close = k.filter(function (u) { var c = center(pts(l.ur[u])); return Math.hypot(c[0] - at[0], c[1] - at[1]) < reach; });
      (k.length > 9 ? close : close.length ? k : []).forEach(function (u) { add(l.ur[u]); });
    });
    var more = Math.max(12, (150 - (b[2] - b[0])) / 2), up = Math.max(12, (110 - (b[3] - b[1])) / 2); return [b[0] - more, b[1] - up, b[2] + more, b[3] + up];
  }

  /* the land map two ways, plain or over an aerial photo, with contour lines as a light layer on both (Alex 2026-12-30: "topo should just be a layer on both").
     The photo is fetched when its button is pressed, and goes back to the plain map when it can't be had. The map never waits for the contours */
  /* the outline over the photo: amber is northernwi.realestate's alone, the Inter-State Group site takes white */
  var RIM = /inter-state/.test(location.hostname) ? '#ffffff' : '#EF9F27';
  var look = 'map', sky = {}, topo = {}, bar = null, tabs = {}, WAYS = { map: 'Map', sky: 'Satellite' };
  if (d.land) {
    bar = mk('isg-lt__ways', top); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Map view'); bar.style.visibility = 'hidden';
    Object.keys(WAYS).forEach(function (k) { var b = tabs[k] = mk('isg-lt__way', bar, null, 'button'); b.type = 'button'; mk('', b, WAYS[k], 'span');
      /* the look of the home page's Search and Map pair (Alex 2026-12-30) */
      el('path', { d: k === 'map' ? 'M9 4 3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5ZM9 4v13.5M15 6.5V20' : 'M10 6 6.5 2.5 2.5 6.5 6 10M14 18l3.5 3.5 4-4L18 14M6.5 9.5l5-5 8 8-5 5ZM4 15.5A4.5 4.5 0 0 0 8.5 20M9.7 14.3 7 17' }, el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, b)); b.onclick = function () { if (look !== k) { look = k; sky.no = 0; draw(); } }; });
  }
  function whole() { return !!(d.land && d.landid && !sky.off); }
  function ways() {
    bar.style.display = whole() ? 'none' : '';
    bar.style.visibility = d.geo ? '' : 'hidden';
    Object.keys(WAYS).forEach(function (k) { var b = tabs[k], it = k === 'sky' ? sky : {}; b.classList.toggle('is-on', look === k); b.setAttribute('aria-pressed', String(look === k)); b.firstChild.textContent = look === k && it.wait ? 'Loading' : it.no ? 'Try again' : WAYS[k]; b.setAttribute('aria-label', it.no ? WAYS[k] + ' did not load, try again' : WAYS[k]); });
  }
  /* the ground the frame covers: its middle, half its width and height in metres, and its corners as latitude and longitude */
  function ground(W, H, s) { var a = d.geo[0], n = d.geo[1], hw = W / 2 / s, hh = H / 2 / s, kx = 111320 * Math.cos(a * Math.PI / 180); return { id: [a, n, Math.round(hw), Math.round(hh)].join(), at: a + ',' + n + ',', hw: hw, hh: hh, kx: kx, w: n - hw / kx, e: n + hw / kx, s: a - hh / 111132, n: a + hh / 111132 }; }
  function late(it, id, way, ok) { if (it.wait !== id) return; it.wait = null; if (ok) it.id = id; else { it.no = 1; if (look === way) look = 'map'; } draw(); }
  function ready(it, q) { return it.id && it.id.indexOf(q.at) === 0; }
  function aerial(W, H, s) {
    if (look !== 'sky' || !d.geo) return null; var q = ground(W, H, s), id = q.id;
    function merc(la, lo) { return [lo * 111319.4908, Math.log(Math.tan((90 + la) * Math.PI / 360)) * 6378137]; }
    if (sky.ask !== id || sky.no) {
      var p = merc(q.s, q.w), t = merc(q.n, q.e), w = Math.min(2000, Math.round(W * Math.min(2, window.devicePixelRatio || 1))), left = 2;
      var tail = '&bboxSR=102100&imageSR=102100&bbox=' + p.concat(t).map(function (v) { return v.toFixed(1); }).join(',') + '&size=' + w + ',' + Math.round(w * (t[1] - p[1]) / (t[0] - p[0]));
      sky.ask = sky.wait = id; sky.no = 0;
      /* the U.S. photo comes in about a second, the state's far sharper one in about five and is laid over it; clear where the state has none, past its border */
      [['far', 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?f=image&format=jpg', 20000], ['near', 'https://dnrmaps.wi.gov/arcgis_image/rest/services/DW_Imagery/EN_Image_Basemap_Latest_Leaf_Off/ImageServer/exportImage?f=image&format=jpgpng', 30000]].forEach(function (k) {
        var pic = new Image(), over = 0, clock = setTimeout(function () { end(0); }, k[2]);
        function end(ok) {
          if (over) return; over = 1; clearTimeout(clock); left--; if (sky.ask !== id) return;
          if (ok) { if (sky.id !== id) { sky.far = sky.near = null; sky.box = [-q.hw, -q.hh, 2 * q.hw, 2 * q.hh]; } sky[k[0]] = pic.src; sky.id = id; sky.wait = null; draw(); } else if (!left && sky.id !== id) { sky.ask = null; late(sky, id, 'sky', 0); }
        }
        pic.onload = function () { end(1); }; pic.onerror = function () { end(0); }; pic.src = k[1] + tail;
      });
    }
    return ready(sky, q) ? sky : null;
  }
  /* our own listing with a finished Land id map whose outline agrees with ours: that map is the whole map, no Map or Satellite picker (Alex 2026-12-30: "when we have a landid map on our listing there should be
     no map vs satellite picker. the totality of our custom mapping will be the embedded landid map"). When it can't be had our own map takes its place */
  var live = null, LINES = { way: ['Trail or drive', 2.4, '#111', '0 5', 'round'], power: ['Power line', 1.8, '#0c0f24', '9 3 2 3'], fiber: ['Fiber line', 1.8, '#0c0f24', '3 3'], easement: ['Easement', 2.2, '#686672', '12 5'] };
  function landid() {
    var on = whole(); key.style.display = on ? 'none' : ''; svg.style.visibility = on ? 'hidden' : ''; box.classList.toggle('is-live', on); if (!on) return;
    if (!live) {
      var at = 'https://id.land/maps/' + d.landid + '/embed/unbranded/minimal/1', clock = 0, tap = mk('isg-lt__tap', box, null, 'button');
      live = mk('isg-lt__live', null, null, 'iframe'); live.title = 'Map of this property, by Land id'; live.setAttribute('allowfullscreen', ''); box.insertBefore(live, tap);
      tap.type = 'button'; tap.setAttribute('aria-label', 'Open the map full screen'); tap.isgSay = isgLotSay(tap);
      isgLotFull(tap, at, o.place || d.name, o.root);
      /* a frame that was refused still says it loaded, so a refused fetch wins over it */
      var none = function (sure) { if (!live || (live.isgIn && !sure)) return; clearTimeout(clock); live.remove(); tap.remove(); live = null; sky.off = 1; draw(); if (o.off) o.off(); };
      var go = function () {
        /* a map deleted in Land id: our own takes its place before Land id's error page can show */
        isgLandidAlive(d.landid).then(function (ok) { if (ok) load(); else none(true); });
      };
      var load = function () {
        clock = setTimeout(function () { none(); }, 20000); live.onload = function () { if (!live) return; clearTimeout(clock); live.isgIn = 1; }; live.src = at;
        if (window.fetch) fetch(at, { mode: 'no-cors' }).catch(function () { none(true); });
      };
      /* asked for when the visitor comes near it, so the top of the page loads as before */
      if (window.IntersectionObserver) { var eye = new IntersectionObserver(function (e) { if (e.some(function (v) { return v.isIntersecting; })) { eye.disconnect(); go(); } }, { rootMargin: '700px 0px' }); eye.observe(box); } else go();
    }
    /* the picture's own height: the small print stands under it in the same box */
    [live, live.nextSibling].forEach(function (e) { e.style.height = svg.clientHeight + 'px'; });
    setTimeout(live.nextSibling.isgSay, 60);
  }
  /* that service leaves about one ask in four hanging (12/30/2026): ask again, each time at a new address so the browser does not wait on the first, and take the first answer */
  function again(ask, all) {
    return new Promise(function (yes, no) {
      var kill = [], clocks = [], done = 0, bad = 0, gaps = [0, 900, 2000, 3400, 5200, 7600];
      function end(f, v, k) { if (done) return; done = 1; clocks.forEach(clearTimeout); kill.forEach(function (c, i) { if (c && i !== k) c.abort(); }); f(v); }
      if (all) all.signal.addEventListener('abort', function () { end(no, 0, -1); });
      gaps.forEach(function (ms, k) { clocks.push(setTimeout(function () { var c = kill[k] = window.AbortController ? new AbortController() : null; ask(k, c && c.signal).then(function (v) { if (!v || !v.features) throw 0; end(yes, v, k); }).catch(function () { if (++bad === gaps.length) end(no, 0, -1); }); }, ms)); });
    });
  }
  /* the U.S. Geological Survey's own contour lines: the heavier ones carry their height, hollows carry ticks. A wide view keeps the heavier ones alone */
  function contours(W, H, s) {
    if (!d.geo) return null; var q = ground(W, H, s), id = q.id;
    if (topo.id !== id && topo.wait !== id && topo.bad !== id) {
      var stop = window.AbortController ? new AbortController() : null, last = topo.stop, clock = setTimeout(function () { if (stop) stop.abort(); none(); }, 15000), wide = q.hw > 2600 || q.hh > 2600;
      topo.wait = id; topo.stop = stop; if (last) last.abort();
      var none = function () { if (topo.wait === id) { topo.wait = null; topo.bad = id; } };
      Promise.all((wide ? [25, 33] : [25, 33, 26, 34, 27, 35]).map(function (n) {
        return again(function (k, sig) { return fetch('https://carto.nationalmap.gov/arcgis/rest/services/contours/MapServer/' + n + '/query?f=json&where=' + (k + 1) + '%3D' + (k + 1) + '&outFields=contourelevation,contourinterval&returnGeometry=true&inSR=4326&outSR=4326&geometryType=esriGeometryEnvelope&spatialRel=esriSpatialRelIntersects&geometryPrecision=6&maxAllowableOffset=0.00001&geometry=' + [q.w, q.s, q.e, q.n].map(function (v) { return v.toFixed(6); }).join(','), sig ? { signal: sig } : {}).then(function (r) { return r.json(); }); }, stop)
          .then(function (j) { if (!j.features || j.exceededTransferLimit) throw 0; return j.features.map(function (f) { return { bold: n === 25 || n === 33, low: n > 32, ft: +f.attributes.contourelevation, by: +f.attributes.contourinterval, l: (f.geometry && f.geometry.paths || []).map(function (p) { return p.map(function (c) { return [(c[0] - d.geo[1]) * q.kx, (d.geo[0] - c[1]) * 111132]; }); }) }; }); });
      })).then(function (r) { clearTimeout(clock); if (topo.wait !== id) return; topo.wait = null; topo.id = id; topo.stop = null; topo.lines = [].concat.apply([], r); topo.by = wide ? 0 : topo.lines.reduce(function (m, l) { return m || l.by; }, 0); draw(); }).catch(function () { clearTimeout(clock); none(); });
    }
    return ready(topo, q) ? topo : null;
  }
  /* a subdivision's map wears the area guide map's look (Alex 2026-12-30: "this just seems so plain compared to the area guide one"): height lines to the frame's edge, solid #eee lots parted by white gaps, dark roads, navy water, the home's lot in the for sale blue */
  var sheet = !d.land && !d.parcel; if (sheet) host.classList.add('is-sheet');
  function draw() {
    if (host.classList.contains('is-open')) return;
    var all = host.clientWidth, wide = all >= 680 && !d.land; host.classList.toggle('is-wide', wide);
    var W = box.clientWidth; if (!W) return; units();
    var b = frame(), spare = 26, most = Math.max(home ? 170 : sheet && all < 680 ? 280 : 220, (o.room ? o.room() : 700) - 16 - top.offsetHeight - 12 - (wide ? 0 : facts.offsetHeight + 12) - 56);
    host.classList.toggle('is-low', (o.room ? o.room() : 700) < 320);
    var tall = Math.min(most, wide ? 560 : d.land ? Math.max(340, W * .6) : 480);
    /* the way in from the main road shows wherever the lots stay large enough to read */
    if (sheet && !home && d.show && Math.min((W - 2 * spare) / (d.show[2] - d.show[0]), (tall - 2 * spare) / (d.show[3] - d.show[1])) >= .42) b = d.show;
    var s = Math.min((W - 2 * spare) / (b[2] - b[0]), (tall - 2 * spare) / (b[3] - b[1])), H = Math.round(Math.min(tall, (b[3] - b[1]) * s + 2 * spare));
    /* the ground is drawn only so far to each side: on a wide frame the map comes closer and shifts, so no edge stands empty and no road stops short */
    var side = null, wideEnough = false; if (sheet) {
      side = d.slug === 'lakewoods' ? [-980, 895] : (d.con || []).map(function (l) { return l[1]; }).concat(d.water || []).reduce(function (c, l) { for (var i = 0; i < l.length; i += 2) c = [Math.min(c[0], l[i]), Math.max(c[1], l[i])]; return c; }, [1e9, -1e9]);
      if (W / s > side[1] - side[0]) { var y0 = 1e9, y1 = -1e9; d.lots.forEach(function (l) { pts(l.r).forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); }); var near = Math.min(W / (side[1] - side[0]) * 1.002, (tall - 16) / (y1 - y0)); if (near > s) { s = near; b = [b[0], y0, b[2], y1]; H = Math.round(Math.min(tall, (y1 - y0) * s + 2 * spare)); } }
      wideEnough = W / s <= side[1] - side[0];
    }
    /* beside a taller facts column the map takes the column's height, as far as its ground reaches, so nothing stands empty above or below it */
    var deep = null; if (sheet && wide && (d.con || []).length) {
      deep = d.con.reduce(function (c, l) { l = l[1]; for (var i = 1; i < l.length; i += 2) c = [Math.min(c[0], l[i]), Math.max(c[1], l[i])]; return c; }, [1e9, -1e9]);
      var column = [].reduce.call(facts.children, function (c, k) { return c + (k.offsetHeight ? k.offsetHeight + 20 : 0); }, -20) - top.offsetHeight - 12 - Math.max(20, key.offsetHeight) - 30;
      H = Math.max(H, Math.round(Math.min(column, (deep[1] - deep[0]) * s)));
    }
    var ox = W / 2 - (b[0] + b[2]) / 2 * s, oy = H / 2 - (b[1] + b[3]) / 2 * s;
    if (deep && H <= (deep[1] - deep[0]) * s) oy = Math.min(-deep[0] * s, Math.max(H - deep[1] * s, oy));
    if (wideEnough) ox = Math.min(-side[0] * s, Math.max(W - side[1] * s, ox));
    function X(p) { return [p[0] * s + ox, p[1] * s + oy]; }
    /* height lines as smooth curves */
    function curve(a) {
      var p = pts(a).map(X), n = p.length, f = function (q, r) { return ((q[0] + r[0]) / 2).toFixed(1) + ' ' + ((q[1] + r[1]) / 2).toFixed(1); }, k = function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); };
      if (Math.hypot(a[0] - a[a.length - 2], a[1] - a[a.length - 1]) < 15) { p.pop(); n--; var o = 'M' + f(p[n - 1], p[0]); p.forEach(function (q, i) { o += 'Q' + k(q) + ' ' + f(q, p[(i + 1) % n]); }); return o + 'z'; }
      var c = 'M' + k(p[0]); for (var i = 1; i < n - 1; i++) c += 'Q' + k(p[i]) + ' ' + (i === n - 2 ? k(p[n - 1]) : f(p[i], p[i + 1])); return c;
    }
    function path(r, z) { return pts(r).map(function (p, i) { p = X(p); return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + (z ? 'Z' : ''); }
    svg.innerHTML = ''; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.style.height = H + 'px';
    var id = 'isg-lt-' + (d.slug || 'm'), defs = el('defs', {}, svg), fade = 22;
    /* everything thins out at the frame, never a cut edge */
    [['x', W], ['y', H]].forEach(function (q) { var g = el('linearGradient', q[0] === 'x' ? { id: id + 'x' } : { id: id + 'y', x2: 0, y2: 1 }, defs); [[0, 0], [fade / q[1], 1], [1 - fade / q[1], 1], [1, 0]].forEach(function (c) { el('stop', { offset: c[0], 'stop-color': '#fff', 'stop-opacity': c[1] }, g); }); });
    var m1 = el('mask', { id: id + 'mx' }, defs), m2 = el('mask', { id: id + 'my' }, defs); el('rect', { width: W, height: H, fill: 'url(#' + id + 'x)' }, m1); el('rect', { width: W, height: H, fill: 'url(#' + id + 'y)' }, m2);
    if (d.golf) mow(defs, id + 'g');
    var land = d.land || sheet ? el('g', {}, svg) : el('g', { mask: 'url(#' + id + 'my)' }, el('g', { mask: 'url(#' + id + 'mx)' }, svg));
    var g = d.golf;
    /* only roads that reach the lots by road inside the frame: a loose stub at the edge is left out */
    function joined() {
      var bits = [], kept = [], more = true;
      d.roads.forEach(function (r) {
        var p = pts(r[2]), run = [];
        function end() { if (run.length > 1) bits.push([r[0], r[1], [].concat.apply([], run), run.filter(clear)]); run = []; }
        p.forEach(function (b, i) {
          if (!i) return; var a = p[i - 1], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6));
          for (var j = i > 1 ? 1 : 0; j <= k; j++) { var q = [a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k], x = X(q); if (x[0] > -4 && x[0] < W + 4 && x[1] > -4 && x[1] < H + 4) run.push(q); else end(); }
        });
        end();
      });
      /* a join at the very edge can't be seen, so it doesn't count */
      function clear(q) { var x = X(q); return x[0] > 8 && x[0] < W - 8 && x[1] > 8 && x[1] < H - 8; }
      function near(a, b, m) { return a.some(function (p) { return b.some(function (q) { return Math.abs(p[0] - q[0]) < m && Math.abs(p[1] - q[1]) < m; }); }); }
      if (d.land && !d.lots.length) return bits;
      var lots = d.lots.map(function (l) { return pts(l.r); });
      bits = bits.filter(function (b) { if (lots.some(function (l) { return near(b[3], l, 30); })) { kept.push(b); return false; } return true; });
      while (more) { more = false; bits = bits.filter(function (b) { if (kept.some(function (k) { return near(b[3], k[3], 8); })) { kept.push(b); more = true; return false; } return true; }); }
      /* a highway carries its sign, and the home's own road its name, so they stay */
      return kept.concat(bits.filter(function (b) { return hwy(b[0]) || ours(b[0]); }));
    }
    if (sheet) (d.con || []).forEach(function (c) { if (c[1].length > 8 && (s > .24 || !(c[0] % 40) || !(c[0] % 100))) el('path', { d: curve(c[1]), fill: 'none', stroke: c[0] % 100 ? '#e3e3e7' : '#d6d6db', 'stroke-width': c[0] % 100 ? 1 : 1.75, 'stroke-linejoin': 'round' }, land); });
    /* anybody's vacant land (land.js), in the look of the lake pages: flat #eee land with solid edges, plain white roads, navy water */
    var air = d.land && aerial(W, H, s), hills = d.land && contours(W, H, s); if (d.land) ways();
    if (d.land) {
      el('rect', { width: W, height: H, fill: '#eee' }, land);
      if (air) { var o0 = X(air.box); ['far', 'near'].forEach(function (k) { if (air[k]) el('image', { href: air[k], x: o0[0], y: o0[1], width: air.box[2] * s, height: air.box[3] * s, preserveAspectRatio: 'none' }, land); }); }
      /* over the photo nothing is tinted, so the ground stays plain to see (Alex 2026-12-30: "satellite is impossible to see"): no owner shades, and wetland is its edge and a few pale tufts */
      if (!air) d.lots.forEach(function (l) { if (l.tone) el('path', { d: path(l.r, 1), fill: l.tone }, land); });
      /* wetland is a pattern over the owners' shades, with its name on it, so it never rests on color alone. One mask holds every piece, so no seam shows between them */
      if ((d.wet || []).length) {
        var bog = el('mask', { id: id + 'm', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs); d.wet.forEach(function (f) { el('path', { d: f.map(function (r) { return path(r, 1); }).join(''), fill: '#fff', 'fill-rule': 'evenodd', stroke: '#fff', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, bog); });
        marsh(defs, id + 'q', air); var wetBox = el('g', { mask: 'url(#' + id + 'm)' }, land); if (!air) el('rect', { width: W, height: H, fill: '#434e76', 'fill-opacity': .16 }, wetBox);
        if (air) {
          var rim = el('mask', { id: id + 'e', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs); [['#fff', 5.2], ['#000', 2.6]].forEach(function (c) { d.wet.forEach(function (f) { el('path', { d: f.map(function (r) { return path(r, 1); }).join(''), fill: c[0], 'fill-rule': 'evenodd', stroke: c[0], 'stroke-width': c[1], 'stroke-linejoin': 'round' }, rim); }); });
          /* the edge is dotted, so it never reads as a contour line, and the legend box is dotted the same */
          var dots = el('g', { mask: 'url(#' + id + 'e)' }, land); d.wet.forEach(function (f) { el('path', { d: f.map(function (r) { return path(r, 1); }).join(''), fill: 'none', stroke: '#fff', 'stroke-width': 5.2, 'stroke-dasharray': '2.2 4.4', 'stroke-opacity': .9 }, dots); });
        }
        /* whole tufts are left out under the name, never cut through */
        var tuftGap = el('mask', { id: id + 'n', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs); el('rect', { width: W, height: H, fill: '#fff' }, tuftGap);
        el('rect', { width: W, height: H, fill: 'url(#' + id + 'q)', mask: 'url(#' + id + 'n)' }, wetBox);
      }
    }
    if (hills) hills.lines.forEach(function (c) {
      c.l.forEach(function (l) {
        var q = l.map(X), way = q.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('');
        if (air) el('path', { d: way, fill: 'none', stroke: '#0c0f24', 'stroke-opacity': .4, 'stroke-width': c.bold ? 3.4 : 2.6, 'stroke-linejoin': 'round' }, land);
        el('path', { d: way, fill: 'none', stroke: air ? '#fff' : '#686672', 'stroke-opacity': air ? .85 : .6, 'stroke-width': air ? (c.bold ? 1.8 : 1.1) : c.bold ? 1.3 : .7, 'stroke-linejoin': 'round' }, land);
        if (!c.low || Math.hypot(q[0][0] - q[q.length - 1][0], q[0][1] - q[q.length - 1][1]) > 2) return;
        var run = walk(q), turn = q.reduce(function (a, p, i) { var n = q[(i + 1) % q.length]; return a + p[0] * n[1] - n[0] * p[1]; }, 0) > 0 ? 1 : -1, tick = '';
        for (var at = 5; at < run.long - 1; at += 14) { var m = run.at(at), n = run.at(at + 1), k = Math.hypot(n[0] - m[0], n[1] - m[1]) || 1; tick += 'M' + m[0].toFixed(1) + ' ' + m[1].toFixed(1) + 'l' + (-(n[1] - m[1]) / k * 4 * turn).toFixed(1) + ' ' + ((n[0] - m[0]) / k * 4 * turn).toFixed(1); }
        el('path', { d: tick, fill: 'none', stroke: air ? '#fff' : '#686672', 'stroke-opacity': air ? .85 : .6, 'stroke-width': 1 }, land);
      });
    });
    /* the water side of a shore carries thin lines that follow it, so water never reads as empty paper */
    if (!d.parcel && !sheet && (d.water || []).length) {
      var sea = d.water.map(function (r) { return path(r, 1); }).join(''); el('path', { d: sea, 'clip-rule': 'evenodd' }, el('clipPath', { id: id + 'w' }, defs));
      var tide = el('g', { 'clip-path': 'url(#' + id + 'w)' }, land); [[17, '#cfcfd5'], [11, '#b4b4bb'], [5.5, '#8a8a92']].forEach(function (c) { [[2 * c[0] + 1, c[1]], [2 * c[0] - 1, '#fff']].forEach(function (q) { el('path', { d: sea, fill: 'none', stroke: q[1], 'stroke-width': q[0], 'stroke-linejoin': 'round' }, tide); }); });
    }
    if (d.beach) { stipple(defs, id + 'b'); d.beach[1].forEach(function (r) { el('path', { d: path(r, 1), fill: 'url(#' + id + 'b)' }, land); }); }
    (d.land ? [] : d.water || []).forEach(function (r) { el('path', sheet ? { d: path(r, 1), fill: '#0c0f24' } : { d: path(r, 1), fill: 'none', stroke: '#111', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, land); });
    if (air) (d.stream || []).forEach(function (r) { el('path', { d: path(r[1]), fill: 'none', stroke: '#fff', 'stroke-width': 4.5, 'stroke-opacity': .75, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, land); });
    (d.stream || []).forEach(function (r) { el('path', { d: path(r[1]), fill: 'none', stroke: d.land ? '#0c0f24' : '#111', 'stroke-width': d.land ? 2 : 1.3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, land); });
    var lakeBox = el('g', { opacity: air ? .6 : 1 }, land); (d.lakes || []).forEach(function (l) { el('path', { d: l[1].map(function (r) { return path(r, 1); }).join(''), fill: '#0c0f24', 'fill-rule': 'evenodd' }, lakeBox); });
    var dug = (d.ponds || []).map(X).filter(function (p) { return p[0] > 16 && p[0] < W - 16 && p[1] > 12 && p[1] < H - 12; });
    /* golf ponds and hole numbers stay out: beside a marked lot they read as other lots */
    /* each road once, in one weight, then the lots over it */
    function hwy(n) { return /highway|hwy/i.test(n) && !/^old /i.test(n); }
    var part = Math.max(1.2, Math.min(5, s * 7)).toFixed(1);
    /* our own outline can differ from the county's (a survey): no neighbor's line runs through it */
    var fence = land; if (d.ours && own) { var off = el('mask', { id: id + 'f', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs); el('rect', { width: W, height: H, fill: '#fff' }, off); mine.forEach(function (l) { el('path', { d: path(l.r, 1), fill: '#000' }, off); }); fence = el('g', { mask: 'url(#' + id + 'f)' }, land); }
    if (sheet) {
      d.lots.forEach(function (l) { if (!(home && l.ur)) el('path', { d: path(l.f || l.r, 1), fill: is(l) && !home ? '#94a6cd' : '#eee', stroke: '#fff', 'stroke-width': part, 'stroke-linejoin': 'round' }, land); });
      if (g) [['f', 'url(#' + id + 'g)'], ['g', '#9ca8a0'], ['b', '#fff'], ['w', '#0c0f24']].forEach(function (k) { el('path', { d: (g[k[0]] || []).map(function (r) { return path(r, 1); }).join(''), fill: k[1] }, land); });
    } else d.lots.forEach(function (l) { if (!is(l) && !(home && l.ur)) el('path', { d: path(l.f || l.r, 1), fill: 'none', stroke: d.land ? '#fff' : '#a3a3aa', 'stroke-width': W < 500 ? .8 : 1, 'stroke-linejoin': 'round' }, fence); });
    function ours(n) { return !!o.road && (n.toLowerCase() === o.road.toLowerCase() || shot(n).toLowerCase() === o.road.toLowerCase()); }
    var drawn = joined();
    drawn.forEach(function (r) { el('path', { d: path(r[2]), fill: 'none', stroke: d.land ? '#fff' : sheet ? '#31303f' : '#dcdce1', 'stroke-width': d.land ? hwy(r[0]) ? 7 : r[0] ? 5 : 3 : sheet ? (hwy(r[0]) ? 1 : 0) + Math.max(1.8, Math.min(3.4, 1 + s * 4)) : hwy(r[0]) ? 5 : 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, land); });
    /* close up, a condominium building is its units */
    var split = home ? d.lots.filter(function (l) { return l.ur; }) : [];
    (air ? [] : d.bld || []).forEach(function (r) { var q = split.length && pts(r); if (!split.some(function (l) { return inside(center(q), pts(l.r)) || Object.keys(l.ur).some(function (k) { return inside(center(pts(l.ur[k])), q); }); })) el('path', { d: path(r, 1), fill: '#a3a3aa' }, land); });
    split.forEach(function (l) { Object.keys(l.ur).forEach(function (k) { if (k !== o.unit) el('path', { d: path(l.ur[k], 1), fill: '#e4e4e7', stroke: '#8a8a92', 'stroke-width': .9, 'stroke-linejoin': 'round' }, land); }); });
    if (home && sheet) el('path', { d: path(home, 1), fill: '#fff', stroke: '#fff', 'stroke-width': 5, 'stroke-linejoin': 'round' }, svg);
    if (home) el('path', { d: path(home, 1), fill: '#111', stroke: '#111', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, svg);
    if (d.parcel) outline(); else if (!home) mine.forEach(function (own) { el('path', { d: path(own.f || own.r, 1), fill: 'none', stroke: '#31303f', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, svg); });
    if (own && !home && !d.parcel) (d.bld || []).forEach(function (r) { var c = center(pts(r)); if (mine.some(function (l) { return inside(c, pts(l.r)); })) el('path', { d: path(r, 1), fill: '#686672' }, svg); });

    /* what we drew on our own Land id map: trails and drives, lines and places (its parcel lines are never copied) */
    var said = {}, spots = [];
    (d.marks || []).forEach(function (m) {
      var k = LINES[m[0]]; if (!k) { var c = X(m[2]); if (c[0] > 14 && c[0] < W - 14 && c[1] > 12 && c[1] < H - 12) spots.push([m[1], c]); return; }
      if (!pts(m[2]).map(X).some(function (c) { return c[0] > 0 && c[0] < W && c[1] > 0 && c[1] < H; })) return; said[m[0]] = 1; stroke(svg, path(m[2]), k);
    });

    /* recorded walking paths, dotted as on any trail map, over the lots they cross */
    var walks = (d.paths || []).map(function (r) { return pts(r[1]).map(X); }), trail = el('g', { mask: 'url(#' + id + 'my)' }, el('g', { mask: 'url(#' + id + 'mx)' }, svg));
    (d.paths || []).forEach(function (r) { [['#fff', 5], ['#111', 2.4]].forEach(function (c, i) { el('path', { d: path(r[1]), fill: 'none', stroke: c[0], 'stroke-width': c[1], 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': i ? '0 5' : 'none' }, trail); }); });

    /* one bold line around everything for sale; where it is several parcels, the lines between them stay thin. What lies on the land shows through */
    function outline() {
      var rim = el('mask', { id: id + 'o', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs), all = mine.map(function (l) { return path(l.r, 1); });
      el('rect', { width: W, height: H, fill: '#fff' }, rim); all.forEach(function (p) { el('path', { d: p, fill: '#000', stroke: '#000', 'stroke-width': .8 }, rim); });
      if (d.land) el('path', { d: all.join(''), fill: 'none', stroke: air ? '#0c0f24' : '#fff', 'stroke-width': air ? 14 : 10, 'stroke-linejoin': 'round', mask: 'url(#' + id + 'o)' }, svg);
      if (all.length > 1) all.forEach(function (p) { el('path', { d: p, fill: 'none', stroke: air ? RIM : '#777', 'stroke-width': air ? 1.5 : 1 }, svg); });
      el('path', { d: all.join(''), fill: 'none', stroke: air ? RIM : d.land ? '#0c0f24' : '#111', 'stroke-width': air ? 9 : d.land ? 6 : 5.4, 'stroke-linejoin': 'round', mask: 'url(#' + id + 'o)' }, svg);
    }

    /* names: nothing may stand on the pin, the lot, another name or out of the frame */
    var took = [], names = el('g', {}, svg), pin = null, edges = d.parcel ? mine.map(function (l) { var q = pts(l.r).map(X); return q.concat([q[0]]); }) : [];
    if (!d.parcel) mine.forEach(function (own) { var q = pts(own.f || own.r).map(X), xs = q.map(function (p) { return p[0]; }), ys = q.map(function (p) { return p[1]; }); took.push([Math.min.apply(0, xs) - 3, Math.min.apply(0, ys) - 3, Math.max.apply(0, xs) + 3, Math.max.apply(0, ys) + 3]); });
    split.forEach(function (l) { Object.keys(l.ur).forEach(function (k) { var q = pts(l.ur[k]).map(X), x = q.map(function (p) { return p[0]; }), y = q.map(function (p) { return p[1]; }); took.push([Math.min.apply(0, x), Math.min.apply(0, y), Math.max.apply(0, x), Math.max.apply(0, y)]); }); });
    /* an outlined parcel needs no pin (Alex 2026-12-30) */
    if (own && d.parcel) pin = null; else if (own) pin = middle(pts(home || own.f || own.r)); else if (d.pin) pin = d.pin;
    var bare = took.length;
    if (pin) { pin = X(pin); took.push([pin[0] - 10, pin[1] - 27, pin[0] + 10, pin[1] + 2]); }
    var bogs = d.land ? (d.wet || []).map(function (f) { return f.map(function (r) { return pts(r).map(X); }); }) : [];
    dug.forEach(function (p) { pond(land, p[0], p[1], 1); took.push([p[0] - 13, p[1] - 9, p[0] + 13, p[1] + 9]); });
    if (pin) marker(svg, pin[0], pin[1], 1);
    spots.forEach(function (c) { el('circle', { cx: c[1][0], cy: c[1][1], r: 5, fill: '#283362', stroke: '#fff', 'stroke-width': 2 }, svg); took.push([c[1][0] - 7, c[1][1] - 7, c[1][0] + 7, c[1][1] + 7]); });
    function free(b) { return b[0] > 4 && b[1] > 4 && b[2] < W - 4 && b[3] < H - 4 && !took.some(function (t) { return b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]; }) && !edges.some(function (l) { return cross(l, [b[0] - 2, b[1] - 2, b[2] + 2, b[3] + 2]); }); }
    function soaked(p) { return bogs.some(function (f) { return f.reduce(function (c, r) { return inside(p, r) ? !c : c; }, false); }) && !(d.water || []).some(function (r) { return inside(p, pts(r).map(X)); }); }
    var meter = document.createElement('canvas').getContext('2d');
    function shot(n) { return n.replace(/ Avenue$/, ' Ave').replace(/ Boulevard$/, ' Blvd').replace(/ Drive$/, ' Dr').replace(/ Road$/, ' Rd').replace(/ Lane$/, ' Ln').replace(/ Street$/, ' St').replace(/ Trail$/, ' Trl').replace(/ Circle$/, ' Cir'); }
    spots.forEach(function (c) {
      meter.font = '500 12px Roboto, sans-serif'; var w = meter.measureText(c[0]).width, x = c[1][0], y = c[1][1];
      [[x + 10, y], [x - 10 - w, y], [x - w / 2, y - 15], [x - w / 2, y + 15], [x + 7, y - 13], [x + 7, y + 13], [x - 7 - w, y - 13], [x - 7 - w, y + 13]].some(function (q) {
        var b = [q[0] - 1, q[1] - 7, q[0] + w + 1, q[1] + 7]; if (!free(b)) return false; took.push(b); el('text', { x: q[0], y: q[1] + 4, 'class': 'isg-lt__road', style: 'font-weight:500;fill:#0c0f24;stroke:#fff' }, names).textContent = c[0]; return true;
      });
    });
    /* the water by name, where it is widest: larger than a road's name, on two lines when that lets it be larger still */
    (d.lakes ? d.lakes.filter(function (l) { return l[0]; }) : [[d.waterName, d.water]]).forEach(function (lake) {
      if (!lake[0]) return; var best = null, lakes = (lake[1] || []).map(function (q) { return pts(q).map(X); }), two = lake[0].split(' ');
      two = two.length > 1 ? [two.slice(0, -1).join(' '), two[two.length - 1]] : [lake[0]];
      [[17, two], [15, two], [15, [lake[0]]], [13, two], [12, [lake[0]]], [12, two]].forEach(function (f) {
        if (best) return; meter.font = '500 ' + f[0] + 'px Roboto, sans-serif'; var w = Math.max.apply(0, f[1].map(function (t) { return meter.measureText(t).width; })), h = f[1].length * f[0] * 1.2;
        for (var y = h / 2 + 8; y < H - h / 2 - 8; y += 6) for (var x = w / 2 + 6; x < W - w / 2 - 6; x += 6) {
          var box = [x - w / 2 - 5, y - h / 2 - 2, x + w / 2 + 5, y + h / 2 + 2]; if (!free(box)) continue;
          lakes.forEach(function (l) { if (!inside([x, y], l) || cross(l.concat([l[0]]), box)) return; var g = Math.min(gap(l, [x - w / 2, y]), gap(l, [x + w / 2, y]), 60) - Math.hypot(x - W / 2, y - H / 2) / 40; if (!best || g > best[0]) best = [g, x, y, box, f]; });
        }
      });
      if (!best) return; took.push(best[3]); var f = best[4]; f[1].forEach(function (t, i) { el('text', { 'class': 'isg-lt__road isg-lt__water', 'text-anchor': 'middle', x: best[1].toFixed(1), y: (best[2] + (i - (f[1].length - 1) / 2) * f[0] * 1.2 + f[0] * .35).toFixed(1), style: 'font-size:' + f[0] + 'px' + (d.land || sheet ? ';fill:#fff;stroke:#0c0f24' : '') }, names).textContent = t; });
    });
    var rows = {}; d.roads.forEach(function (r) { if (r[0]) (rows[r[0]] = rows[r[0]] || []).push(pts(r[2])); });
    var brooks = {}; (d.stream || []).forEach(function (r) { if (!r[0]) return; brooks[r[0]] = 1; (rows[r[0]] = rows[r[0]] || []).push(pts(r[1])); });
    function serves(n) { return rows[n].reduce(function (c, line) { return c + d.lots.filter(function (l) { return !is(l) && line.some(function (p) { return pts(l.r).some(function (q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 30; }); }); }).length; }, 0) || (d.lots.some(function (l) { var q = pts(l.r); return rows[n].some(function (line) { return line.some(function (p) { return inside(p, q) || gap(q.concat([q[0]]), p) < 30; }); }); }) ? .5 : 0); }
    var road = o.road ? Object.keys(rows).filter(function (n) { return shot(n).toLowerCase() === o.road.toLowerCase() || n.toLowerCase() === o.road.toLowerCase(); })[0] : null;
    var list = Object.keys(rows).map(function (n) { return [n, n === road ? 1e6 : serves(n)]; }).filter(function (r) { return (r[1] > 0 || hwy(r[0]) || d.parcel || sheet && drawn.some(function (q) { return q[0] === r[0] && walk(pts(q[2]).map(X)).long > 90; })) && (brooks[r[0]] || drawn.some(function (q) { return q[0] === r[0]; })); }).sort(function (a, b) { return b[1] - a[1]; });
    var missed = [], lines = d.roads.map(function (r) { return [r[0], pts(r[2]).map(X)]; }).concat((d.stream || []).map(function (r) { return [r[0], pts(r[1]).map(X)]; }));
    /* a level name never lies across another road, where it would read as that road's */
    function others(n, q) { return lines.some(function (r) { return r[0] !== n && cross(r[1], q); }); }
    /* a name that covers most of its own short road reads as the next road's */
    function hides(run, cells) { for (var j = 0, c = 0; j <= 20; j++) { var p = run.at(run.long * j / 20); if (cells.some(function (q) { return p[0] > q[0] && p[0] < q[2] && p[1] > q[1] && p[1] < q[3]; })) c++; } return c > 10; }
    function gap(l, m) { for (var i = 1, g = 1e9; i < l.length; i++) { var a = l[i - 1], b = l[i], x = b[0] - a[0], y = b[1] - a[1], q = x * x + y * y, t = q ? Math.max(0, Math.min(1, ((m[0] - a[0]) * x + (m[1] - a[1]) * y) / q)) : 0; g = Math.min(g, Math.hypot(a[0] + x * t - m[0], a[1] + y * t - m[1])); } return g; }
    /* the line from a name to its road may not cross another road */
    function leads(n, a, b) { var far = Math.hypot(b[0] - a[0], b[1] - a[1]), walked = strict ? 6 : far / 4, end = strict ? far : far * .7; for (var i = walked; i < end; i += 4) { var x = a[0] + (b[0] - a[0]) * i / far, y = a[1] + (b[1] - a[1]) * i / far, q = [x - 2, y - 2, x + 2, y + 2]; if (others(n, q) || walks.some(function (l) { return cross(l, q); })) return true; } return false; }
    function clears(b) { return !took.slice(bare).some(function (t) { return b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]; }); }
    /* where that line meets the name, and the ground it takes: it never runs through another name, and no name is set on it */
    function meets(m, w, c) { return [Math.max(m[0] - w / 2 - 2, Math.min(m[0] + w / 2 + 2, c[0])), Math.max(m[1] - 6, Math.min(m[1] + 6, c[1]))]; }
    function string(m, w, c) { var a = meets(m, w, c), far = Math.hypot(a[0] - c[0], a[1] - c[1]), k = Math.max(1, Math.ceil(far / 4)), q = []; for (var i = 0; i <= k; i++) { var x = c[0] + (a[0] - c[0]) * i / k, y = c[1] + (a[1] - c[1]) * i / k; q.push([x - 2.5, y - 2.5, x + 2.5, y + 2.5]); } return q; }
    function nearest(n, m) { var mineAt = 1e9, near = 1e9; lines.forEach(function (r) { var g = gap(r[1], m); if (r[0] === n) mineAt = Math.min(mineAt, g); else near = Math.min(near, g); }); return mineAt < near; }
    function cross(l, q) { for (var i = 1; i < l.length; i++) { var a = l[i - 1], b = l[i]; if (a[0] <= q[0] && b[0] <= q[0] || a[0] >= q[2] && b[0] >= q[2] || a[1] <= q[1] && b[1] <= q[1] || a[1] >= q[3] && b[1] >= q[3]) continue; var k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)); for (var j = 0; j <= k; j++) { var x = a[0] + (b[0] - a[0]) * j / k, y = a[1] + (b[1] - a[1]) * j / k; if (x > q[0] && x < q[2] && y > q[1] && y < q[3]) return true; } } return false; }
    list.filter(function (r) { return hwy(r[0]); }).forEach(function (r) { sign(r[0]); });
    /* the public beach by name, level on it or just off it, never on the path or the shore line */
    (function () {
      if (!d.beach) return; meter.font = '500 12px Roboto, sans-serif'; var w = meter.measureText(d.beach[0]).width, best = null, sand = d.beach[1].map(function (r) { return pts(r).map(X); }), end = walks[0] ? walks[0][walks[0].length - 1] : [W / 2, H / 2];
      for (var y = 14; y < H - 10; y += 4) for (var x = w / 2 + 6; x < W - w / 2 - 6; x += 4) {
        var box = [x - w / 2 - 3, y - 8, x + w / 2 + 3, y + 8]; if (!free(box) || (d.water || []).some(function (l) { l = pts(l).map(X); return inside([x, y], l) || cross(l, box); }) || walks.some(function (l) { return cross(l, box); })) continue;
        var g = Math.min.apply(0, sand.map(function (l) { return inside([x, y], l) ? 0 : gap(l, [x, y]); })); if (g > 16) continue;
        var c = g * 2 + (others('', box) ? 30 : 0) + Math.hypot(x - end[0], y - end[1]) / 4; if (!best || c < best[0]) best = [c, x, y, box];
      }
      if (!best) return; took.push(best[3]); el('text', { 'class': 'isg-lt__road isg-lt__water', 'text-anchor': 'middle', x: best[1].toFixed(1), y: best[2] + 4, style: 'font-size:12px' }, names).textContent = d.beach[0];
    })();
    /* where the highway leaves the map, the town it goes to */
    (d.toward || []).forEach(function (r) {
      var text = 'To ' + r[0], best = null, at = X([r[1], r[2]]); meter.font = '400 12px Roboto, sans-serif'; var w = meter.measureText(text).width + 16;
      for (var y = 12; y < H - 8; y += 4) for (var x = w / 2 + 6; x < W - w / 2 - 6; x += 4) { if (Math.hypot(x - w / 2 - at[0], y - at[1]) > 70) continue; var q = [x - w / 2 - 2, y - 8, x + w / 2 + 2, y + 8]; if (!free(q) || others('', q) || walks.some(function (l) { return cross(l, q); }) || (d.water || []).some(function (l) { return cross(pts(l).map(X), q); }) || inside([x, y], pts(d.water[0]).map(X))) continue; var c = Math.hypot(x - w / 2 - at[0], y - at[1]) + ((d.bld || []).some(function (l) { return cross(pts(l).map(X), q); }) ? 25 : 0) + (d.lots.some(function (l) { return cross(pts(l.r).map(X), q) || inside([x, y], pts(l.r).map(X)); }) ? 200 : 0); if (!best || c < best[0]) best = [c, x, y, q]; }
      if (!best || best[0] > 70) return; took.push(best[3]); var x = best[1] - w / 2, y = best[2];
      el('path', { d: 'M' + (x + 10) + ' ' + (y - 4) + 'L' + (x + 2) + ' ' + (y + 4) + 'M' + (x + 2) + ' ' + (y - 2) + 'V' + (y + 4) + 'H' + (x + 8), fill: 'none', stroke: '#686672', 'stroke-width': 1.4 }, names);
      el('text', { 'class': 'isg-lt__road', x: (x + 16).toFixed(1), y: y + 4, style: 'font-size:12px' }, names).textContent = text;
    });
    /* a road left without a name goes first in the next try; the try that names the most roads is drawn */
    var seas = [], wade = false, began = 0; if (sheet && (d.water || []).length) { var pool = document.createElement('canvas'), ink; pool.width = Math.ceil(W); pool.height = Math.ceil(H); ink = pool.getContext('2d'); d.water.forEach(function (r) { ink.beginPath(); pts(r).map(X).forEach(function (p) { ink.lineTo(p[0], p[1]); }); ink.fill(); }); seas = ink.getImageData(0, 0, pool.width, pool.height).data; }
    var tries = 0, base = took, pick = null, turn = list.filter(function (r) { return !hwy(r[0]); }), strict = true, small = 0, dry = true;
    for (var trial = 0; trial < (d.parcel ? 1 : walks.length ? 30 : sheet ? 12 : 6); trial++) {
      /* the last tries let a name nearer the path or the next road, before a road goes without its name */
      strict = walks.length && trial < 17; dry = walks.length && trial < 27; small = trial > 4 && trial < 27 ? (trial > 10 && trial < 17 || trial > 21 ? 9.5 : 10.5) : 0;
      if (!trial) began = Date.now(); else if (sheet && !walks.length && trial > 5 && Date.now() - began > 600) break;
      wade = sheet && !walks.length && trial > 6; tries = trial; took = base.slice(); missed = []; var set = []; turn.forEach(function (r) { place(r, set); });
      var score = (!walks.length || strict ? 0 : dry ? 300 : 500) + missed.reduce(function (c, n) { return c + (n === road ? 1e6 : sheet && !serves(n) ? 40 : 1000) + serves(n); }, 0) + set.reduce(function (c, b) { return c + b[1].c / 100; }, 0);
      if (!pick || score < pick[0]) pick = [score, set, missed, took, walks.length && (dry ? strict ? 0 : 1 : 2)];
      if (!missed.length) break; turn = turn.filter(function (r) { return missed.indexOf(r[0]) >= 0 && (!sheet || r[1]); }).concat(turn.filter(function (r) { return missed.indexOf(r[0]) < 0 && (!sheet || r[1]); }), sheet ? turn.filter(function (r) { return !r[1]; }) : []);
    }
    took = pick[3]; missed = pick[2]; var shoal = null;
    pick[1].forEach(function (q) {
      var b = q[1]; if (b.on) tie(b);
      if (d.land && !b.on) beside(b, q[0]);
      /* a name that has to cross the shore is dark on the land and white on the water */
      (b.wet === 2 ? [0, 1] : [b.wet]).forEach(function (wet, twice) {
      if (twice && !shoal) { shoal = el('clipPath', { id: id + 'w' }, defs); d.water.forEach(function (r) { el('path', { d: path(r, 1) }, shoal); }); }
      el('text', { 'class': 'isg-lt__road' + (soaked(b.m) ? ' is-wet' : ''), 'text-anchor': 'middle', transform: 'translate(' + b.m[0].toFixed(1) + ' ' + b.m[1].toFixed(1) + ') rotate(' + (b.t * 180 / Math.PI).toFixed(1) + ')', dy: 4, style: 'font-size:' + b.s + 'px' + (wet ? ';fill:#fff;stroke:#0c0f24' : '') }, twice ? el('g', { 'clip-path': 'url(#' + id + 'w)' }, names) : names).textContent = q[0];
      });
    });
    /* as on the lake maps, a name stands beside its road or river, on one ground, clear of the outline */
    function beside(b, text) {
      meter.font = '400 ' + b.s + 'px Roboto, sans-serif'; var w = meter.measureText(text).width / 2 + 3, c = Math.cos(b.t), n = Math.sin(b.t), edge = own ? pts(own.r).map(X) : [], best = null;
      [-13, 13, -17, 17, -22, 22].forEach(function (o) {
        var m = [b.m[0] - n * o, b.m[1] + c * o], cost = Math.abs(o) / 10, wet = 0;
        [-1, -.5, 0, .5, 1].forEach(function (k) { var x = m[0] + c * w * k, y = m[1] + n * w * k; if (x < 6 || x > W - 6 || y < 9 || y > H - 9) cost += 50; if (soaked([x, y])) wet++;
          edge.forEach(function (e, i) { var f = edge[(i + 1) % edge.length], dx = f[0] - e[0], dy = f[1] - e[1], u = Math.max(0, Math.min(1, ((x - e[0]) * dx + (y - e[1]) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(e[0] + u * dx - x, e[1] + u * dy - y) < 9) cost += 8; }); });
        if (wet && wet < 5) cost += 6;
        [-1, -.5, 0, .5, 1].forEach(function (k) { var x = m[0] + c * w * k, y = m[1] + n * w * k; if (lines.some(function (r) { return cross(r[1], [x - 5, y - 6, x + 5, y + 6]); })) cost += 5; });
        if (others('', [m[0] - Math.abs(c) * w, m[1] - Math.abs(n) * w - 6, m[0] + Math.abs(c) * w, m[1] + Math.abs(n) * w + 6])) cost += 10;
        if (!best || cost < best[0]) best = [cost, m];
      });
      if (best[0] < 50) b.m = best[1];
      for (var k = -1; k <= 1; k += .25) took.push([b.m[0] + c * w * k - 6, b.m[1] + n * w * k - 9, b.m[0] + c * w * k + 6, b.m[1] + n * w * k + 9]);
    }
    /* a name never stands on the walking path */
    function onWalk(cells) { return dry && walks.some(function (l) { return cells.some(function (q) { return cross(l, [q[0], q[1] + 1, q[2], q[3] - 1]); }); }); }
    /* a name lies wholly on land, or wholly on the water, where it is white: never across the shore. 0 land, 1 water, 2 across */
    function afloat(cells) { var n = 0, all = 0; cells.forEach(function (q) { [[0, 1], [2, 1], [0, 3], [2, 3]].forEach(function (k) { all++; if (seas[(Math.round(q[k[1]]) * Math.ceil(W) + Math.round(q[k[0]])) * 4 + 3] > 99) n++; }); }); return !n ? 0 : n === all ? 1 : 2; }
    function place(r, set) {
      var n = r[0], text = shot(n), size = 12, best = null;
      (small ? (n === road ? [[12, 1], [10.5, 1], [12, 2], [10.5, 2], [small, 3]] : [[small, 1], [small, 2]]) : W < 500 && n !== road ? [[12, 1], [10.5, 1]] : [[12, 1], [10.5, 1], [12, 2], [10.5, 2], [12, 3], [10.5, 3]].slice(0, n === road ? 6 : 4)).forEach(function (trial) { if (best) return; size = trial[0]; var pass = trial[1];
      meter.font = '400 ' + size + 'px Roboto, sans-serif'; var w = meter.measureText(text).width;
      rows[n].forEach(function (line) {
        var px = line.map(X), run = walk(px);
        for (var at = w / 2; at <= run.long - w / 2; at += 6) {
          var a = run.at(at - w / 2), z = run.at(at + w / 2), c = run.at(at), t = Math.atan2(z[1] - a[1], z[0] - a[0]);
          var bow = 0; for (var k = 0; k <= 8; k++) { var p = run.at(at - w / 2 + w * k / 8); bow = Math.max(bow, Math.abs((p[0] - a[0]) * Math.sin(t) - (p[1] - a[1]) * Math.cos(t))); }
          if (bow > 5) continue; if (t > Math.PI / 2) t -= Math.PI; if (t < -Math.PI / 2) t += Math.PI;
          /* a stream is a dark line, so its name stands beside it */
          (brooks[n] ? [10, -10] : sheet ? [11, -11] : [0]).forEach(function (off) {
            var mid = [(a[0] + z[0]) / 2 - off * Math.sin(t), (a[1] + z[1]) / 2 + off * Math.cos(t)], cells = tiles(mid, t, w); if (!cells.every(free) || onWalk(cells) || seas.length && !wade && afloat(cells) || off && cells.some(function (q) { return others('', [q[0] + 4, q[1] + 4, q[2] - 4, q[3] - 4]); })) return;
            var cost = bow * 2 + Math.abs(t) * 4 + Math.abs(at - run.long / 2) / run.long * 6; if (!best || cost < best.c) best = { c: cost, m: mid, t: t, k: cells, s: size };
          });
        }
      });
      /* too short or too bent to carry its name: level beside it */
      if (!best) rows[n].forEach(function (line) {
        var px = line.map(X), run = walk(px);
        for (var at = 0; at <= run.long; at += 5) {
          var c = run.at(at), stub = Math.abs(at - run.long / 2) / run.long * 14 + (others(n, [c[0] - 7, c[1] - 7, c[0] + 7, c[1] + 7]) ? 30 : 0);
          /* the dot stands well clear of the next road, so it can't be read as that one's */
          var clear = n === road ? 11 : 8; if (strict && pass < 3 && others(n, [c[0] - clear, c[1] - clear, c[0] + clear, c[1] + clear])) continue;
          /* close by first, then a little way off, where only the line to the road says whose name it is */
          [[w / 2 + 6, 0], [-w / 2 - 6, 0], [0, -11], [0, 11], [w / 2 + 16, 0], [-w / 2 - 16, 0], [w / 2 + 12, -14], [w / 2 + 12, 14], [-w / 2 - 12, -14], [-w / 2 - 12, 14], [0, -22], [0, 22]].concat(n === road || walks.length || tries > 2 ? [[w / 2 + 30, 0], [-w / 2 - 30, 0], [w / 2 + 46, 0], [-w / 2 - 46, 0], [0, 38], [0, 54], [w / 2 + 12, 24], [-w / 2 - 12, 24], [w / 2 + 12, -24], [-w / 2 - 12, -24], [0, 30], [0, -30]] : []).concat(tries > 2 ? [[0, -38], [0, -54], [w / 2 + 12, 40], [-w / 2 - 12, 40], [w / 2 + 12, -40], [-w / 2 - 12, -40], [w / 2 + 24, 32], [-w / 2 - 24, 32], [w / 2 + 24, -32], [-w / 2 - 24, -32], [w / 2 - 6, 24], [6 - w / 2, 24], [w / 2 - 6, -24], [6 - w / 2, -24]] : []).concat(n === road && tries > 2 ? [[w / 2 + 64, 0], [-w / 2 - 64, 0], [w / 2 + 40, 40], [-w / 2 - 40, 40], [w / 2 + 40, -40], [-w / 2 - 40, -40], [0, 70], [0, -70], [w / 2 + 14, 56], [-w / 2 - 14, 56], [w / 2 + 14, -56], [-w / 2 - 14, -56]] : []).forEach(function (v, i) {
            var far = i > 3, mid = [c[0] + v[0], c[1] + v[1]], cost = 40 + i + stub + (far ? 25 : 0) + (i > 11 ? 20 : 0), cells = tiles(mid, 0, w), wet = seas.length ? afloat(cells) : 0; if (wet) cost += wet > 1 ? 60 : 12; if (wet > 1 && !wade || best && cost >= best.c || !cells.every(free) || onWalk(cells)) return;
            if (brooks[n] && cells.some(function (q) { return others('', q); })) return;
            var room = far && strict ? 4 : 0, over = cells.some(function (q) { return others(n, [q[0] - room, q[1] - room, q[2] + room, q[3] + room]); }); if (far ? over || leads(n, c, mid) : pass < 3 && (!nearest(n, mid) || over && pass < 2)) return;
            if (n !== road && hides(run, cells) || !string(mid, w, c).every(clears)) return; best = { c: cost, m: mid, t: 0, k: cells, s: size, w: w, on: c, wet: wet };
          });
        }
      });
      });
      if (!best) { missed.push(n); return; }
      took = took.concat(best.k, best.on ? string(best.m, best.w, best.on) : []); set.push([text, best]);
    }
    /* a name beside its road is tied to it: a thin line from the name to a dot on the road */
    function tie(b) {
      var at = meets(b.m, b.w, b.on), x = at[0], y = at[1];
      el('path', { d: 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + b.on[0].toFixed(1) + ' ' + b.on[1].toFixed(1), fill: 'none', stroke: '#686672', 'stroke-width': 1 }, names); el('circle', { cx: b.on[0].toFixed(1), cy: b.on[1].toFixed(1), r: 2, fill: '#686672' }, names);
    }
    /* a pond the state marks only as a point says what it is */
    dug.forEach(function (p) { meter.font = '500 12px Roboto, sans-serif'; var w = meter.measureText('Pond').width / 2 + 3; [[0, 20], [0, -18], [16 + w, 0], [-16 - w, 0]].some(function (o) { var x = p[0] + o[0], y = p[1] + o[1], q = [x - w, y - 7, x + w, y + 7]; if (!free(q) || others('', q)) return false; el('text', { 'class': 'isg-lt__road isg-lt__water', 'text-anchor': 'middle', x: x.toFixed(1), y: (y + 4.2).toFixed(1) }, names).textContent = 'Pond'; took.push(q); return true; }); });
    if (d.land) bogName();
    /* the height on a heavy contour line, along it, on the straightest free stretch: one to a line, and a second far off on a long one */
    if (hills) hills.lines.forEach(function (c) {
      if (!c.bold || !(c.ft > 0)) return; var text = c.ft.toLocaleString('en-US') + ' ft'; meter.font = '500 11px Roboto, sans-serif'; var w = meter.measureText(text).width + 6;
      c.l.forEach(function (l) {
        var run = walk(l.map(X)), set = [];
        for (var turns = 0; turns < 2; turns++) {
          var best = null;
          for (var at = w / 2; at <= run.long - w / 2; at += 8) {
            var a = run.at(at - w / 2), z = run.at(at + w / 2), m = run.at(at), t = Math.atan2(z[1] - a[1], z[0] - a[0]), bow = 0; if (set.some(function (u) { return Math.hypot(u[0] - m[0], u[1] - m[1]) < 420; })) continue;
            for (var k = 1; k < 6; k++) { var p = run.at(at - w / 2 + w * k / 6); bow = Math.max(bow, Math.abs((p[0] - a[0]) * Math.sin(t) - (p[1] - a[1]) * Math.cos(t))); }
            if (bow > 5) continue; if (t > Math.PI / 2) t -= Math.PI; if (t < -Math.PI / 2) t += Math.PI;
            var cost = bow + Math.abs(t) * 3; if (best && cost >= best[0]) continue; var cells = tiles(m, t, w); if (!cells.every(free) || cells.some(function (q) { return others('', q) || (d.water || []).some(function (l) { l = pts(l).map(X); return inside([(q[0] + q[2]) / 2, (q[1] + q[3]) / 2], l) || cross(l, q); }); })) continue; best = [cost, m, t, cells];
          }
          if (!best) break; set.push(best[1]); took = took.concat(best[3]);
          el('text', { 'class': 'isg-lt__road isg-lt__feet' + (soaked(best[1]) ? ' is-wet' : ''), 'text-anchor': 'middle', transform: 'translate(' + best[1][0].toFixed(1) + ' ' + best[1][1].toFixed(1) + ') rotate(' + (best[2] * 180 / Math.PI).toFixed(1) + ')', dy: 4 }, names).textContent = text;
        }
      });
    });
    function bogName() {
      var c = own ? X(middle(pts(own.r))) : [W / 2, H / 2], w, at = []; meter.font = '500 13px Roboto, sans-serif'; w = meter.measureText('Wetland').width / 2 + 8;
      for (var y = 16; y < H - 16; y += 14) for (var x = w + 6; x < W - w - 6; x += 14) at.push([x, y, Math.hypot(x - c[0], y - c[1] - 34) + (own && !mine.some(function (l) { return inside([x, y], pts(l.r).map(X)); }) ? 1e4 : 0)]);
      at.sort(function (a, b) { return a[2] - b[2]; });
      at.some(function (p) {
        var q = [p[0] - w, p[1] - 13, p[0] + w, p[1] + 13]; if (!free(q) || others('', q)) return false;
        if (![[0, 1], [0, 3], [2, 1], [2, 3]].every(function (k) { return soaked([q[k[0]], q[k[1]]]); }) || !soaked(p)) return false;
        el('text', { 'class': 'isg-lt__road is-wet', 'text-anchor': 'middle', x: p[0].toFixed(1), y: (p[1] + 4.5).toFixed(1), style: 'font-size:13px;font-weight:500;stroke-width:4px;fill:#0c0f24' }, names).textContent = 'Wetland'; took.push(q);
        for (var j = -1; j * 32 < H; j++) for (var i = -1; i * 40 < W; i++) [[10, 8], [30, 24]].forEach(function (c) { var x = c[0] + i * 40, y = c[1] + j * 32; if (x + 8 > q[0] && x - 8 < q[2] && y + 5 > q[1] + 2 && y - 6 < q[3] - 2) el('rect', { x: x - 9, y: y - 7, width: 18, height: 13, fill: '#000' }, tuftGap); });
        return true;
      });
    }
    svg.setAttribute('data-missed', missed.join(', ')); svg.setAttribute('data-loose', pick[4] || 0);
    function sign(n) {
      var t = (n.match(/([A-Z]{1,2}|[0-9]+)$/) || [])[1]; if (!t) return; var b = null, w = t.length > 1 ? 24 : 18;
      rows[n].forEach(function (line) { var run = walk(line.map(X)); for (var at = 20; at < run.long - 20; at += 8) { var c = run.at(at), q = [c[0] - w / 2 - 3, c[1] - 12, c[0] + w / 2 + 3, c[1] + 12]; if (!b && c[0] > 26 && c[0] < W - 26 && c[1] > 15 && c[1] < H - 15 && free(q)) { b = c; took.push(q); } } });
      if (!b) return; if (d.land) el('rect', { x: b[0] - w / 2 - 2, y: b[1] - 10, width: w + 4, height: 20, rx: /county|^co /i.test(n) ? 0 : 10, fill: '#fff', stroke: '#0c0f24', 'stroke-width': 1.6 }, names); else el('rect', { x: b[0] - w / 2, y: b[1] - 9, width: w, height: 18, fill: '#0c0f24' }, names); var e = el('text', { x: b[0], y: b[1] + 4, 'text-anchor': 'middle', fill: d.land ? '#0c0f24' : '#fff', style: 'font:700 12px Roboto,sans-serif' }, names); e.textContent = t;
    }
    /* the shorter list under the photo keeps the longer one's room, so the page never moves on a switch */
    if (d.land) key.style.minHeight = air && key.offsetHeight ? key.offsetHeight + 'px' : '';
    if (sheet && W >= 400) heights();
    /* each line's height once, down the right side, round hundreds first, as on the subdivision's own page */
    function heights() {
      var x = W - 22, all = [], put = [];
      (d.con || []).forEach(function (c) { var q = pts(c[1]).map(X); q.forEach(function (v, i) { var u = q[i - 1]; if (!i || (u[0] < x - 12) === (v[0] < x - 12)) return; var y = u[1] + (v[1] - u[1]) * (x - 12 - u[0]) / (v[0] - u[0]); if (y > 10 && y < H - 10) all.push([y, c[0]]); }); });
      all.sort(function (a, b) { return (a[1] % 100 ? 1 : 0) - (b[1] % 100 ? 1 : 0) || a[0] - b[0]; }).forEach(function (h) {
        var q = [x - 32, h[0] - 7, x + 4, h[0] + 7];
        if (put.some(function (t) { return Math.abs(t[0] - h[0]) < 13 || t[1] === h[1] && Math.abs(t[0] - h[0]) < H / 2; }) || !free(q) || others('', q) || (d.bld || []).concat(d.bld2 || []).some(function (r) { return cross(pts(r).map(X), q); })) return;
        if (d.lots.some(function (l) { var r = pts(l.r).map(X); return [-32, -14, 2].some(function (e) { return inside([x + e, h[0]], r); }); }) || (d.water || []).some(function (r) { r = pts(r).map(X); return inside([x - 14, h[0]], r) || cross(r, q); })) return;
        put.push(h);
      });
      if (put.length > 1) put.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (h, i) {
        var at = { 'class': 'isg-lt__road', y: (h[0] + 4).toFixed(1), style: 'font-size:11px;' + (h[1] % 100 ? '' : 'font-weight:700') }; at.x = x; at['text-anchor'] = 'end'; el('text', at, names).textContent = comma(h[1]);
        if (!i) { at.x = x + 4; at['text-anchor'] = 'start'; at.style = 'font-size:11px'; el('text', at, names).textContent = 'ft'; }
      });
    }
    key.innerHTML = ''; key.style.minHeight = '';
    if (d.land) {
      /* only what is on the picture is named; until the data comes everything is, and that room is kept */
      var seen = function (f) { var q = pts(f[0] || []).map(X), u = q.map(function (t) { return t[0]; }), v = q.map(function (t) { return t[1]; }); return q.length > 2 && Math.min.apply(0, u) < W && Math.max.apply(0, u) > 0 && Math.min.apply(0, v) < H && Math.max.apply(0, v) > 0; }, wetHere = !d.got || (d.wet || []).some(seen), blueHere = !d.got || (d.lakes || []).some(function (l) { return seen(l[1]); });
      if (d.pin) legend('Approximate location', function (v) { marker(v, 9, 23, .82); }, 18, 24); else legend('This property', function (v) { if (air) el('rect', { x: 2, y: 3, width: 24, height: 16, fill: '#686672', stroke: '#0c0f24', 'stroke-width': 4 }, v); el('rect', { x: 2, y: 3, width: 24, height: 16, fill: 'none', stroke: air ? RIM : '#0c0f24', 'stroke-width': air ? 2.5 : 3 }, v); }, 28, 22);
      if (!air && d.lots.some(function (l) { return l.tone; })) legend('Neighbors shaded by owner', function (v) { ['#e4e4e7', '#dcdce1', '#cfcfd5'].forEach(function (c, i) { el('rect', { x: i * 9.33, y: 2, width: 9.34, height: 18, fill: c }, v); }); }, 28, 22);
      if (wetHere) legend('Mapped wetland', function (v) { el('rect', { x: 0, y: 2, width: 28, height: 18, fill: air ? '#686672' : '#eee' }, v); el('rect', air ? { x: 1.5, y: 3.5, width: 25, height: 15, fill: 'none', stroke: '#fff', 'stroke-width': 1.5, 'stroke-dasharray': '1.6 2.4' } : { x: 0, y: 2, width: 28, height: 18, fill: '#434e76', 'fill-opacity': .16 }, v); tuft(v, 14, 11.5, air); }, 28, 22);
      if (blueHere) legend('Open water', function (v) { el('rect', { x: 0, y: 2, width: 28, height: 18, fill: '#0c0f24' }, v); }, 28, 22);
      /* its place is kept from the start, so nothing moves when the lines arrive */
      legend(hills && !hills.by ? 'Contour lines' : 'Contour lines, every ' + (hills && hills.by || 10) + ' ft', function (v) { [[6, .8], [11, 1.5], [16, .8]].forEach(function (c) { el('path', { d: 'M0 ' + c[0] + 'q7-5 14 0t14 0', fill: 'none', stroke: '#686672', 'stroke-width': c[1] }, v); }); }, 28, 22);
      var hill = key.lastChild; if (!hills || !hills.lines.length) hill.style.visibility = 'hidden';
      Object.keys(LINES).forEach(function (k) { if (said[k]) legend(LINES[k][0], function (v) { stroke(v, 'M2 11H28', LINES[k]); }, 30, 22); });
      if (dug.length) legend('Small pond', function (v) { pond(v, 14, 11, 1); }, 28, 22);
      if (!air && (d.bld || []).length) legend('Buildings', function (v) { el('rect', { x: 5, y: 5, width: 11, height: 11, fill: '#a3a3aa' }, v); }, 20, 22);
      key.appendChild(hill);
      if (!d.got) keyRoom = [W, key.offsetHeight]; else if (keyRoom[0] === W) key.style.minHeight = keyRoom[1] + 'px';
      landid();
    } else if (pin) legend('This property', function (v) { marker(v, 9, 23, .82); }, 18, 24);
    if (d.paths) legend(d.paths[0][0], function (v) { el('path', { d: 'M3 11H27', fill: 'none', stroke: '#111', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-dasharray': '0 5' }, v); }, 30, 22);
    if (g) { legend('Golf course © OpenStreetMap', function (v) { mow(el('defs', {}, v), id + 'k'); el('path', { d: 'M3 12C3 4 25 2 27 9S20 20 12 19 3 18 3 12Z', fill: 'url(#' + id + 'k)' }, v); }, 30, 22); }
  }
  function stroke(p, line, k) { [['#fff', k[1] + 2.6, 'none'], [k[2], k[1], k[3]]].forEach(function (c) { el('path', { d: line, fill: 'none', stroke: c[0], 'stroke-width': c[1], 'stroke-dasharray': c[2], 'stroke-linejoin': 'round', 'stroke-linecap': k[4] || 'butt' }, p); }); }
  /* mown stripes, as on the subdivision's own page, so the course never reads as a lot or a road */
  function mow(p, n) { var h = el('pattern', { id: n, width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, p); el('rect', { width: 8, height: 8, fill: '#c3cbc6' }, h); el('rect', { width: 4, height: 8, fill: '#b7c0ba' }, h); }
  /* wetland carries the marsh grass of a topo map (Alex 2026-12-30) */
  function tuft(p, x, y, pale) { el('path', { transform: 'translate(' + x + ' ' + y + ')', d: 'M-7 4H7M0 1.5V-5M-2.6 1.5L-4.6-3.4M2.6 1.5L4.6-3.4', fill: 'none', stroke: pale ? '#fff' : '#434e76', 'stroke-width': 1.3, 'stroke-linecap': 'round' }, p); }
  /* a pond the state knows only as a point: one drawn size, the shape of a pond, with ripples */
  function pond(p, x, y, k) { var m = el('g', { transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + k + ')' }, p); el('path', { d: 'M-11 1C-12-4-6-7-1-6S6-8 10-4 11 5 5 6-1 5-5 7-10 5-11 1Z', fill: '#0c0f24', stroke: '#fff', 'stroke-width': 1.5 }, m); el('path', { d: 'M-6-.8q2-1.6 4 0t4 0M-2 2.8q2-1.6 4 0t4 0', fill: 'none', stroke: '#fff', 'stroke-width': 1, 'stroke-linecap': 'round' }, m); }
  function marsh(p, n, pale) {
    var k = pale ? 2 : 1, h = el('pattern', { id: n, width: 40 * k, height: 32 * k, patternUnits: 'userSpaceOnUse' }, p);
    [[10, 8], [30, 24]].forEach(function (c) { tuft(h, c[0] * k, c[1] * k, pale); });
  }
  /* the beach is dotted, as sand is on a survey map */
  function stipple(p, n) { var h = el('pattern', { id: n, width: 5, height: 5, patternUnits: 'userSpaceOnUse' }, p); [[1.2, 1.2], [3.7, 3.7]].forEach(function (c) { el('circle', { cx: c[0], cy: c[1], r: .75, fill: '#77777f' }, h); }); }
  function legend(t, f, w, h) { var s = document.createElement('span'), v = el('svg', { width: w, height: h, style: 'width:' + w + 'px;flex:none', 'aria-hidden': 'true' }, s); f(v); s.appendChild(document.createTextNode(t)); key.appendChild(s); }
  /* on a community map the pin is amber with a hole for its dot, as on the Just Sold cards (Alex 2027-01-02: "don't put a brand blue pointer on a Navy blue shaded parcel") */
  function marker(p, x, y, k, pale) { var m = el('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + k + ')' }, p); el('path', { d: 'M0 0C-3-6-9-10-9-17A9 9 0 1 1 9-17C9-10 3-6 0 0Z' + (d.land ? '' : 'M-3.4-17a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0-6.8 0Z'), 'fill-rule': 'evenodd', fill: pale ? '#fff' : d.land ? '#283362' : '#EF9F27' }, m); if (d.land) el('circle', { cx: 0, cy: -17, r: 3.4, fill: pale ? '#0c0f24' : '#fff' }, m); }
  function center(p) { return p.reduce(function (a, q) { return [a[0] + q[0] / p.length, a[1] + q[1] / p.length]; }, [0, 0]); }
  function inside(p, r) { for (var i = 0, j = r.length - 1, c = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  /* the roomiest point of a lot, so the pin never stands on its line */
  function middle(r) {
    var xs = r.map(function (p) { return p[0]; }), ys = r.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), best = [-1];
    for (var i = 1; i < 16; i++) for (var j = 1; j < 16; j++) { var p = [x0 + (x1 - x0) * i / 16, y0 + (y1 - y0) * j / 16]; if (!inside(p, r)) continue;
      for (var m = 1e9, a = 0; a < r.length; a++) { var u = r[a], v = r[(a + 1) % r.length], dx = v[0] - u[0], dy = v[1] - u[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - u[0]) * dx + (p[1] - u[1]) * dy) / l)) : 0; m = Math.min(m, Math.hypot(u[0] + dx * t - p[0], u[1] + dy * t - p[1])); }
      if (m > best[0]) best = [m, p]; }
    return best[1] || r[0];
  }
  function walk(p) { var L = [0]; for (var i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { long: L[L.length - 1], at: function (d) { for (var i = 1; i < L.length - 1 && L[i] < d; i++); var t = L[i] > L[i - 1] ? (d - L[i - 1]) / (L[i] - L[i - 1]) : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; } }; }
  function tiles(m, t, w) { for (var a = [], n = Math.max(1, Math.ceil(w / 12)), i = 0; i < n; i++) { var u = -w / 2 + w * (i + .5) / n, c = [m[0] + u * Math.cos(t), m[1] + u * Math.sin(t)], h = 8; a.push([c[0] - h, c[1] - h, c[0] + h, c[1] + h]); } return a; }
  draw(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  var was = innerWidth; window.addEventListener('resize', function () { if (innerWidth !== was) { was = innerWidth; draw(); } });
  /* the land map keeps its room first and gets its data later */
  return { draw: draw, fill: function (n) { d = n; mine = d.lots.filter(function (l) { return l.own; }); own = mine[0] || null; draw(); } };
}

/* whether Land id still has the map (Alex 2027-01-01: "if a landid map ever gets deleted make sure the site does not break in its absense"). Its public record answers 404, or carries the day it was deleted.
   No answer at all is not a no: then the frame's own checks decide */
function isgLandidAlive(code) {
  var all = isgLandidAlive.all = isgLandidAlive.all || {};
  return all[code] || (all[code] = new Promise(function (done) {
    if (!/^[0-9a-f]{32}$/.test(code)) return done(false);
    if (!window.fetch) return done(true);
    setTimeout(function () { done(true); }, 3000);
    fetch('https://gateway.id.land/api/maps/' + code + '/share.json').then(function (r) {
      if (r.status === 404 || r.status === 410 || r.status === 401 || r.status === 403) return done(false);
      return r.ok ? r.json().then(function (j) { done(!j.deleted_at); }) : done(true);
    }).catch(function () { done(true); });
  }));
}
/* two maps of one home behind a pair of buttons, as Map and Satellite: {names: [first, second], on: 0 or 1, pick: function (n)} */
function isgLotTabs(into, t) {
  var bar = document.createElement('div'); bar.className = 'isg-lt__ways isg-lt__pair'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Which map');
  t.names.forEach(function (n, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'isg-lt__way' + (i === t.on ? ' is-on' : ''); b.textContent = n; b.setAttribute('aria-pressed', String(i === t.on));
    b.onclick = function () { if (i !== t.on) t.pick(i); }; bar.appendChild(b);
  });
  into.insertBefore(bar, into.querySelector('.isg-dm-go,.isg-lt__go')); if (into.classList.contains('isg-lt__top')) { into.classList.add('has-tabs'); var nm = into.querySelector('.isg-lt__name'); if (nm && nm.textContent.length > 30) nm.classList.add('is-long'); } return bar;
}

/* "Tap for full screen", as every other map on the site says it (isg-pinch): it fades in once the whole map is on the screen, goes after 2.5 seconds or when the map opens, and comes once a visit
   (Alex 2027-01-02: "This needs to dismiss itself after a moment like the others do"; then, at 4 seconds, "takes a little too long"). The map still opens on a tap after it has gone */
function isgLotSay(tap) {
  var said = 0;
  function look() {
    if (said) return; var b = tap.getBoundingClientRect(); if (!b.width || !b.height) return;
    var h = document.querySelector('.sp-header'), p = h && getComputedStyle(h).position, r = h && h.getBoundingClientRect(), t = r && (p === 'fixed' || p === 'sticky') && r.top <= 0 ? Math.max(0, r.bottom) : 0;
    var from = Math.max(b.top, t), to = Math.min(b.bottom, window.innerHeight), room = window.innerHeight - t;
    if (to - from < (b.height > room ? room * .9 : b.height * .95)) return;
    said = 1; window.removeEventListener('scroll', look); window.removeEventListener('resize', look);
    var s = document.createElement('span'); s.setAttribute('aria-hidden', 'true'); s.style.top = Math.round((from + to) / 2 - b.top) + 'px';
    s.innerHTML = '<svg viewBox="0 0 28 28"><circle class="isg-lt-p0" cx="14" cy="14" r="3.5" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="2.5"><path class="isg-lt-p1" d="M2 8V2H8"/><path class="isg-lt-p2" d="M20 2H26V8"/><path class="isg-lt-p3" d="M26 20V26H20"/><path class="isg-lt-p4" d="M8 26H2V20"/></g></svg>Tap for full screen';
    tap.appendChild(s); setTimeout(function () { s.classList.add('is-on'); }, 30);
    function off() { s.classList.remove('is-on'); setTimeout(function () { s.remove(); }, 300); }
    setTimeout(off, 2500); tap.addEventListener('click', off);
  }
  window.addEventListener('scroll', look, { passive: true }); window.addEventListener('resize', look); return look;
}

/* a phone or tablet: the map on the page only opens full screen, under the shared top bar (Alex 2026-12-26: "Any map on a scrollable page should behave that way"). An up or down swipe scrolls the page;
   a tap, a long press, a sideways drag or two fingers opens it; the X, Escape and the phone's Back close it on the same spot */
function isgLotFull(tap, at, title, root) {
  var layer = null, said = 0, x0 = 0, y0 = 0, hold = 0, tries = 0;
  function bar() { if (window.isgMapBar || document.getElementById('isg-lbbar')) return; var f = document.createElement('script'); f.id = 'isg-lbbar'; f.async = true; f.src = root + 'js/isg-mapbar-0434895f.js'; document.head.appendChild(f); }
  function open() {
    clearTimeout(hold); if (layer || tries) return; bar(); tries = 100;
    (function wait() { if (window.isgMapBar) { tries = 0; return build(); } if (--tries) setTimeout(wait, 60); })();
  }
  function build() {
    layer = document.createElement('div'); layer.className = 'isg-lt-fs'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-label', 'Map of ' + title); document.body.appendChild(layer);
    window.isgMapBar(layer, { title: title, reset: function () {}, close: shut });
    var f = document.createElement('iframe'); f.title = 'Map of ' + title + ', by Land id'; f.src = at; layer.appendChild(f);
    var n = document.createElement('div'); n.className = 'isg-lt-fs__say'; n.textContent = 'Not a survey. Lot lines are approximate.'; layer.appendChild(n);
    document.documentElement.classList.add('isg-lt-big'); history.pushState({ isgMap: 1 }, ''); said = 1;
    var x = layer.querySelector('.is-close'); if (x) x.focus({ preventScroll: true });
  }
  function shut() { if (!layer) return; var l = layer; layer = null; document.documentElement.classList.remove('isg-lt-big'); if (said) { said = 0; history.back(); } l.remove(); tap.focus({ preventScroll: true }); }
  window.addEventListener('popstate', function () { if (layer) { said = 0; shut(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  tap.addEventListener('click', open); tap.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  tap.addEventListener('touchstart', function (e) { bar(); if (e.touches.length > 1) return open(); x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; clearTimeout(hold); hold = setTimeout(open, 550); }, { passive: true });
  tap.addEventListener('touchmove', function (e) { var a = Math.abs(e.touches[0].clientX - x0), b = Math.abs(e.touches[0].clientY - y0); if (a > 8 || b > 8) clearTimeout(hold); if (a > 24 && a > 2 * b) open(); }, { passive: true });
  ['touchend', 'touchcancel'].forEach(function (n) { tap.addEventListener(n, function () { clearTimeout(hold); }, { passive: true }); });
}
