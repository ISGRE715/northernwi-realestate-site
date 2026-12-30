/* Vacant land for sale: a light parcel map with mapped wetlands and open water, and the "Request a Map" panel at its foot (Alex 2026-12-29).
   It draws itself in the visitor's browser from free public services, so nothing is stored, scheduled or paid for:
   parcels: State Cartographer's statewide layer; wetlands and water: Wisconsin DNR; roads: US Census.
   The parcel is outlined only when one under the pin fits the listing's acres; else the map is centered on the pin and says so.
   A service that is down or changed means no map: the panel stays, the page is untouched. No owner's name is asked for. */
var PAR = 'https://services3.arcgis.com/n6uYoouQZW75n5WI/arcgis/rest/services/Wisconsin_Statewide_Parcels_DB/FeatureServer/0',
  DNR = 'https://dnrmaps.wi.gov/arcgis/rest/services/', WET = DNR + 'DW_Map_Dynamic/WT_Wisconsin_Wetland_Inventory_NWI_WTM_Ext_Dynamic_L16/MapServer/',
  HYD = DNR + 'WT_SWDV/WY_INLAND_WATER_RESOURCES/MapServer/', CEN = 'https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Transportation/MapServer/';

/* q: {at: [lat, lon], acres} -> promise of {own, near, wet, water, stream, roads, pct, half}; metres from the middle, y down */
function isgLandPull(q) {
  var lat = q.at[0], lon = q.at[1], kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 111132;
  function ask(u, half, fields, fine) {
    var p = new URLSearchParams({ f: 'json', geometry: [lon - half / kx, lat - half / ky, lon + half / kx, lat + half / ky].map(function (v) { return v.toFixed(5); }).join(','), geometryType: 'esriGeometryEnvelope', inSR: 4326, outSR: 4326,
      spatialRel: 'esriSpatialRelIntersects', outFields: fields, geometryPrecision: 5, maxAllowableOffset: (fine / 1e5).toFixed(6) });
    var c = window.AbortController && new AbortController(), t = setTimeout(function () { if (c) c.abort(); }, 15000);
    return fetch(u + '/query?' + p, c ? { signal: c.signal } : {}).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(t); if (!j.features) throw new Error('no answer'); return j.features.filter(function (f) { return f.geometry; }); });
  }
  function m(p) { return [(p[0] - lon) * kx, (lat - p[1]) * ky]; }
  function rings(f) { return (f.geometry.rings || f.geometry.paths).map(function (r) { return r.map(m); }); }
  var side = Math.sqrt((q.acres || 5) * 4046.86), shape = Math.max(1, q.shape || 1.62), half = Math.min(3000, Math.max(180, side * 1.75)), fine = half / 400;
  function go(last) { return ask(PAR, half, 'PARCELID,GISACRES,DEEDACRES', fine).then(function (f) {
    var all = f.map(function (x) { var r = rings(x); return { r: r, ac: area(r) / 4046.86, deed: +x.attributes.DEEDACRES || +x.attributes.GISACRES || 0 }; });
    if (!all.length) return null;
    var hit = isgLandFit(all, q.acres), own = hit ? all[hit.i] : null, b = own ? bounds([].concat.apply([], own.r)) : [0, 0, 0, 0];
    var mid = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], view = own ? Math.max((b[2] - b[0]) / 2, (b[3] - b[1]) / 2) * 1.32 + 12 : Math.max(120, side * .95);
    /* a long parcel, or a pin at its end, reaches past the first look: one wider look */
    var need = view * shape + Math.max(Math.abs(mid[0]), Math.abs(mid[1])); if (!last && need > half && half < 3000) { half = Math.min(3000, need * 1.05); return go(1); }
    lon += mid[0] / kx; lat -= mid[1] / ky;
    function shift(l) { return l.map(function (r) { return r.map(function (p) { return [p[0] - mid[0], p[1] - mid[1]]; }); }); }
    all.forEach(function (a) { a.r = shift(a.r); });
    var wide = view * shape * 1.03;
    function soft(p) { return p.catch(function () { return []; }); }
    /* wetlands are the point of the map: when the state's layer does not answer there is no map, never one that reads as dry */
    return Promise.all([ask(WET + 2, wide, 'OBJECTID', fine), ask(WET + 8, wide, 'OBJECTID', fine), ask(HYD + 3, wide, 'WATERBODY_ROW_NAME', fine), soft(ask(HYD + 2, wide, 'ROW_NAME', fine)),
      soft(ask(CEN + 2, wide, 'NAME', fine)), soft(ask(CEN + 6, wide, 'NAME', fine)), soft(ask(CEN + 8, wide, 'NAME', fine))]).then(function (g) {
      var d = { own: own && own.r, near: all.filter(function (a) { return a !== own; }).map(function (a) { return a.r; }), half: view, acres: own ? own.ac : 0 };
      d.wet = g[0].concat(g[1]).map(rings); d.water = g[2].map(function (f) { return { n: f.attributes.WATERBODY_ROW_NAME, r: rings(f) }; });
      d.stream = g[3].map(function (f) { return { n: f.attributes.ROW_NAME, r: rings(f) }; });
      d.roads = g[4].concat(g[5], g[6]).map(function (f) { return { n: f.attributes.NAME, r: rings(f) }; });
      d.pct = own ? isgLandWet(d) : null; return d;
    });
  }); }
  return go();
  function area(rs) { return Math.abs(rs.reduce(function (s, r) { for (var i = 0, a = 0; i < r.length; i++) { var n = r[(i + 1) % r.length]; a += r[i][0] * n[1] - n[0] * r[i][1]; } return s + a / 2; }, 0)); }
  function bounds(r) { return r.reduce(function (b, p) { return [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }, [1e9, 1e9, -1e9, -1e9]); }
}

/* the parcel under the pin, when its size agrees with the listing's within a tenth, and no parcel beside it agrees far better; never a guess */
function isgLandFit(all, acres) {
  if (!acres) return null;
  function off(a) { return Math.min(Math.abs(a.ac - acres), a.deed ? Math.abs(a.deed - acres) : 1e9) / acres; }
  function on(rs) { return rs.reduce(function (c, r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > 0) !== (r[j][1] > 0) && 0 < (r[i][0] - r[j][0]) * -r[j][1] / (r[i][1] - r[j][1]) + r[j][0]) c = !c; return c; }, false); }
  var hits = all.map(function (a, i) { return { i: i, on: on(a.r), off: off(a) }; }), mine = hits.filter(function (h) { return h.on && h.off <= .1; }).sort(function (a, b) { return a.off - b.off; })[0];
  if (!mine) return null;
  function reach(a) { return Math.min.apply(0, a.r[0].map(function (p) { return Math.hypot(p[0], p[1]); })); }
  if (mine.off > .03 && hits.some(function (h) { return !h.on && h.off < .01 && reach(all[h.i]) < 120; })) return null;
  return mine;
}
/* how much of the parcel is mapped wetland, open water left out: counted on a small hidden picture, so two layers that overlap count once */
function isgLandWet(d) {
  var N = 200, c = document.createElement('canvas'); c.width = c.height = N; var x = c.getContext('2d', { willReadFrequently: true }); if (!x) return null;
  function fill(rs, color) { x.fillStyle = color; x.beginPath(); rs.forEach(function (r) { r.forEach(function (p, i) { x[i ? 'lineTo' : 'moveTo']((p[0] / d.half + 1) * N / 2, (p[1] / d.half + 1) * N / 2); }); x.closePath(); }); x.fill('evenodd'); }
  function count(at) { for (var p = x.getImageData(0, 0, N, N).data, n = 0, i = 0; i < p.length; i += 4) if (p[i + 3] > 127 && p[i + at] > 127) n++; return n; }
  fill(d.own, '#f00'); var all = count(0); if (!all) return null;
  x.globalCompositeOperation = 'source-atop'; d.wet.forEach(function (r) { fill(r, '#0f0'); }); d.water.forEach(function (w) { fill(w.r, '#00f'); });
  return Math.round(100 * count(1) / all);
}
/* the picture: wetland is a slanted hatch, open water solid navy, the parcel a heavy black line, so nothing rests on color alone */
function isgLandDraw(box, d) {
  var NS = 'http://www.w3.org/2000/svg', W = Math.round(box.clientWidth), H = isgLandTall(W), s = Math.min(W, H) / 2 / d.half, took = [];
  if (!W) return;
  function el(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function X(p) { return [W / 2 + p[0] * s, H / 2 + p[1] * s]; }
  function path(rs, shut) { return rs.map(function (r) { return 'M' + r.map(function (p) { p = X(p); return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + (shut ? 'Z' : ''); }).join(''); }
  var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img', 'aria-label': (d.own ? 'Map of this parcel' : 'Map of the area around this listing') + ' with mapped wetlands and open water' });
  var h = el('pattern', { id: 'isg-ld-wet', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, el('defs', {}, svg)); el('rect', { width: 7, height: 7, fill: '#dfe4ee' }, h); el('rect', { width: 2.2, height: 7, fill: '#5d6b95' }, h);
  el('rect', { width: W, height: H, fill: '#fff' }, svg);
  if (d.wet.length) el('path', { d: d.wet.map(function (r) { return path(r, 1); }).join(''), fill: 'url(#isg-ld-wet)' }, svg);
  d.stream.forEach(function (r) { el('path', { d: path(r.r), fill: 'none', stroke: '#0c0f24', 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg); });
  d.water.forEach(function (w) { el('path', { d: path(w.r, 1), fill: '#0c0f24', 'fill-rule': 'evenodd' }, svg); });
  el('path', { d: d.near.map(function (r) { return path(r, 1); }).join(''), fill: 'none', stroke: '#77777f', 'stroke-width': 1, 'stroke-linejoin': 'round' }, svg);
  [['#8a8a92', 6], ['#fff', 4]].forEach(function (c) { el('path', { d: d.roads.map(function (r) { return path(r.r); }).join(''), fill: 'none', stroke: c[0], 'stroke-width': c[1], 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg); });
  if (d.own) [['#fff', 8], ['#111', 4.5]].forEach(function (c) { el('path', { d: path(d.own, 1), fill: 'none', stroke: c[0], 'stroke-width': c[1], 'stroke-linejoin': 'round' }, svg); });
  else { var g = el('g', { transform: 'translate(' + W / 2 + ' ' + H / 2 + ') scale(1.5)' }, svg); el('path', { d: 'M0 0C-3-6-9-10-9-17A9 9 0 1 1 9-17C9-10 3-6 0 0Z', fill: '#111', stroke: '#fff', 'stroke-width': 1.5 }, g); el('circle', { cx: 0, cy: -17, r: 3.4, fill: '#fff' }, g); took.push([W / 2 - 18, H / 2 - 44, W / 2 + 18, H / 2 + 6]); }
  /* no name stands on the parcel's own line */
  var line = []; (d.own || []).forEach(function (r) { r.map(X).forEach(function (p, i, a) { var n = a[(i + 1) % a.length], c = Math.max(1, Math.ceil(Math.hypot(n[0] - p[0], n[1] - p[1]) / 6)); for (var k = 0; k < c; k++) line.push([p[0] + (n[0] - p[0]) * k / c, p[1] + (n[1] - p[1]) * k / c]); }); });
  function free(b) { if (line.some(function (p) { return p[0] > b[0] - 2 && p[0] < b[2] + 2 && p[1] > b[1] - 1 && p[1] < b[3] + 1; })) return false; return b[0] > 4 && b[1] > 4 && b[2] < W - 4 && b[3] < H - 4 && !took.some(function (t) { return b[0] < t[2] + 6 && b[2] > t[0] - 6 && b[1] < t[3] + 4 && b[3] > t[1] - 4; }); }
  function word(t, x, y, a, light) { var e = el('text', { x: x.toFixed(1), y: (y + 4.5).toFixed(1), 'text-anchor': 'middle', transform: 'rotate(' + a.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')', 'class': 'isg-land__name' + (light ? ' is-water' : '') }, svg); e.textContent = t; }
  /* a name lies on the straightest stretch that has room for it */
  function along(list, tidy) {
    var by = {}; list.forEach(function (l) { var n = tidy(l.n); if (n) (by[n] = by[n] || []).push.apply(by[n], l.r); });
    Object.keys(by).forEach(function (n) {
      var w = n.length * 6.6 + 8, best = null;
      by[n].forEach(function (r) { r = r.map(X); for (var i = 0; i < r.length - 1; i++) for (var j = i + 1; j < Math.min(r.length, i + 9); j++) {
        var a = r[i], b = r[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < w * .8) continue;
        var bend = r.slice(i + 1, j).reduce(function (m, p) { return Math.max(m, Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / l); }, 0); if (bend > 4) continue;
        for (var k = 1; k < 10; k++) { var x = a[0] + (b[0] - a[0]) * k / 10, y = a[1] + (b[1] - a[1]) * k / 10, t = Math.atan2(b[1] - a[1], b[0] - a[0]), cx = Math.abs(Math.cos(t)) * w / 2 + 6, cy = Math.abs(Math.sin(t)) * w / 2 + 8, q = [x - cx, y - cy, x + cx, y + cy]; if (!free(q)) continue; var score = Math.hypot(x - W / 2, y - H / 2) + bend * 20; if (!best || score < best[0]) best = [score, x, y, t * 180 / Math.PI, q]; }
      } });
      if (best) { took.push(best[4]); var a = best[3]; word(n, best[1], best[2], a > 90 ? a - 180 : a < -90 ? a + 180 : a); }
    });
  }
  /* a lake's name stands in its widest open part that shows */
  var lakes = {}; d.water.forEach(function (w) { if (w.n && !/unnamed/i.test(w.n)) (lakes[w.n] = lakes[w.n] || []).push(w.r); });
  Object.keys(lakes).forEach(function (n) {
    var c = document.createElement('canvas'), f = 4; c.width = Math.ceil(W / f); c.height = Math.ceil(H / f); var x = c.getContext('2d'); if (!x) return; x.beginPath();
    lakes[n].forEach(function (rs) { rs.forEach(function (r) { r.forEach(function (p, i) { p = X(p); x[i ? 'lineTo' : 'moveTo'](p[0] / f, p[1] / f); }); x.closePath(); }); }); x.fill('evenodd');
    var px = x.getImageData(0, 0, c.width, c.height).data, w = Math.ceil((n.length * 7.2 + 12) / f / 2), best = null;
    for (var j = 4; j < c.height - 4; j += 2) for (var i = w + 1; i < c.width - w - 1; i += 2) { var room = 0; for (var k = -w; k <= w; k += 2) if (px[((j - 2) * c.width + i + k) * 4 + 3] > 127 && px[((j + 2) * c.width + i + k) * 4 + 3] > 127) room++; else { room = 0; break; } if (!room) continue; var q = [(i - w) * f, j * f - 9, (i + w) * f, j * f + 9], far = Math.hypot(i * f - W / 2, j * f - H / 2); if (free(q) && (!best || far < best[0])) best = [far, i * f, j * f, q]; }
    if (best) { took.push(best[3]); word(n, best[1], best[2], 0, 1); }
  });
  along(d.roads, function (n) { return (n || '').replace(/^(Co|County) (Rd|Hwy|Road|Highway) /i, 'County Hwy ').replace(/^State (Rte|Rd|Highway) /i, 'State Hwy '); });
  along(d.stream, function (n) { return /unnamed/i.test(n || '') ? '' : n || ''; });
  box.innerHTML = ''; box.appendChild(svg);
}
function isgLandTall(W) { return Math.round(Math.min(W < 600 ? W * .95 : W * .62, 520, Math.max(300, innerHeight - 250))); }
/* the line under the title, the key and the notes */
function isgLandSay(host, d, no) {
  function mk(c, p, t) { var e = document.createElement('div'); if (c) e.className = c; if (t) e.textContent = t; p.appendChild(e); return e; }
  var say = host.querySelector('.isg-land__say'), key = host.querySelector('.isg-lt__key'), note = host.querySelector('.isg-lt__note'), wet = d.wet.length;
  say.textContent = !d.own ? 'Approximate location, from the listing\u2019s map pin.' : d.pct === null ? '' : d.pct < 1 ? 'No wetland is mapped on this parcel.' : d.pct > 97 ? 'All or nearly all of this parcel is mapped as wetland.' : 'About ' + d.pct + '% of this parcel is mapped as wetland.';
  key.innerHTML = '';
  [[1, d.own ? 'This parcel' : 'Listing pin', d.own ? '<path d="M3 3H27V19H3Z" fill="#fff" stroke="#111" stroke-width="3.5"/>' : '<path d="M15 20C13 17 8 13 8 9A7 7 0 1 1 22 9C22 13 17 17 15 20Z" fill="#111"/><circle cx="15" cy="9" r="2.6" fill="#fff"/>'],
   [1, wet ? 'Mapped wetland' : 'Mapped wetland (none here)', '<path d="M1 1H29V21H1Z" fill="#dfe4ee"/><path d="M1 8L8 1M1 17L17 1M6 21L26 1M15 21L29 7M24 21L29 16" stroke="#5d6b95" stroke-width="2.2"/>'],
   [d.water.length || d.stream.length, 'Open water', '<path d="M1 1H29V21H1Z" fill="#0c0f24"/>']].forEach(function (k) { if (!k[0]) return; var s = document.createElement('span'); s.innerHTML = '<svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true">' + k[2] + '</svg>'; s.appendChild(document.createTextNode(k[1])); key.appendChild(s); });
  note.textContent = '';
  mk('', note, 'Not a survey. Lot lines are approximate.'); mk('', note, 'Wetlands' + (d.own ? ' and the percent' : '') + ' are approximate, from the state\u2019s map. This is not a wetland delineation.');
  var from = mk('', note, 'From public records, not the MLS: Wisconsin DNR, State Cartographer\u2019s Office, US Census. '), a = document.createElement('a');
  a.textContent = 'Report a mistake on this map'; a.href = 'mailto:ashland@northernwi.realestate?subject=' + encodeURIComponent('Parcel map on ' + (no ? 'MLS ' + no : document.title)); from.appendChild(a);
}
