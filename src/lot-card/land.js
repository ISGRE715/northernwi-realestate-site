/* Vacant land for sale: a light parcel map with mapped wetlands and open water, and the "Request a Map" panel at its foot (Alex 2026-12-29).
   It draws itself in the visitor's browser from free public services, so nothing is stored, scheduled or paid for:
   parcels: State Cartographer's statewide layer; wetlands and water: Wisconsin DNR; roads: US Census.
   The land is outlined when the parcel under the pin fits the listing's acres, or that parcel with same-owner parcels beside it does; else the map is centered on the pin and says so.
   A service that is down or changed means no map: the panel stays, the page is untouched. An owner's name only sorts the neighboring parcels into shades of grey (Alex 2026-12-29): it is never shown or written on the page. */
/* parcels: the DNR's copy of the statewide layer answers in under a second; the State Cartographer's own copy hung for Alex and in 10 of 10 tries (2026-12-30), so it is the second choice */
var DNP = 'https://dnrmaps.wi.gov/arcgis/rest/services/DW_Map_Dynamic/EN_County_Tax_Parcels_WTM_Ext_Dynamic_L16/MapServer/0', PAR = 'https://services3.arcgis.com/n6uYoouQZW75n5WI/arcgis/rest/services/Wisconsin_Statewide_Parcels_DB/FeatureServer/0',
  DNR = 'https://dnrmaps.wi.gov/arcgis/rest/services/', WET = DNR + 'DW_Map_Dynamic/WT_Wisconsin_Wetland_Inventory_NWI_WTM_Ext_Dynamic_L16/MapServer/',
  HYD = DNR + 'WT_SWDV/WY_INLAND_WATER_RESOURCES/MapServer/', CEN = 'https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Transportation/MapServer/';

/* q: {at: [lat, lon], acres} -> promise of {own, near, wet, water, stream, roads, pct, half}; metres from the middle, y down */
function isgLandPull(q) {
  var lat = q.at[0], lon = q.at[1], kx = q.k ? q.k[0] : 111320 * Math.cos(lat * Math.PI / 180), ky = q.k ? q.k[1] : 111132;
  function ask(u, half, fields, fine, where, from) {
    var p = new URLSearchParams({ f: 'json', geometry: [lon - half / kx, lat - half / ky, lon + half / kx, lat + half / ky].map(function (v) { return v.toFixed(5); }).join(','), geometryType: 'esriGeometryEnvelope', inSR: 4326, outSR: 4326,
      spatialRel: 'esriSpatialRelIntersects', outFields: fields, geometryPrecision: q.mine ? 6 : 5, maxAllowableOffset: (fine / 1e5).toFixed(6) }); if (where) p.set('where', where); if (from) p.set('resultOffset', from);
    var c = window.AbortController && new AbortController(), t = setTimeout(function () { if (c) c.abort(); }, 15000);
    return fetch(u + '/query?' + p, c ? { signal: c.signal } : {}).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(t); if (!j.features) throw new Error('no answer'); var g = j.features.filter(function (f) { return f.geometry; });
      /* a layer hands out 1,000 shapes at a time: in a town the rest are asked for too */
      return u === DNP && j.exceededTransferLimit && (from || 0) < 4000 ? ask(u, half, fields, fine, where, (from || 0) + j.features.length).then(function (n) { return g.concat(n); }) : g; });
  }
  function m(p) { return [(p[0] - lon) * kx, (lat - p[1]) * ky]; }
  function rings(f) { return (f.geometry.rings || f.geometry.paths).map(function (r) { return r.map(m); }); }
  var side = Math.sqrt((q.acres || 5) * 4046.86), shape = Math.max(1.1, q.shape || 1.62), half = Math.min(3000, q.mine ? Math.max(q.box[2], q.box[3]) * shape * 1.05 : Math.max(180, side * 1.75)), fine = half / 400;
  /* the first copy that answers counts; one that fails or holds nothing here leaves it to the next */
  function sure(half, fields, fine) {
    return new Promise(function (ok, no) {
      var left = 4, empty = 0, timers = [[DNP, 0], [DNP, 2000], [PAR, 2500], [PAR, 7000]].map(function (c) { return setTimeout(function () {
        ask(c[0], half, fields, fine).then(function (f) { if (f.length) { timers.forEach(clearTimeout); ok(f); } else { empty = 1; end(); } }, end);
      }, c[1]); });
      function end(e) { if (--left) return; if (empty) ok([]); else no(e); }
    });
  }
  function soft(p) { return p.catch(function () { return []; }); }
  /* no named road in the picture: it reaches to the nearest one, up to half a mile off */
  var ways = Promise.all([2, 6, 8].map(function (l) { return soft(ask(CEN + l, half + 800, 'NAME', fine)); })).then(function (g) { return g[0].concat(g[1], g[2]).map(function (f) { return { n: f.attributes.NAME, r: rings(f) }; }); });
  function go(last) { return Promise.all([q.bare ? [] : (q.mine ? soft : function (p) { return p; })(sure(half, 'OWNERNME1,GISACRES,DEEDACRES', fine)), ways]).then(function (f) {
    var roads = f[1], all = f[0].map(function (x) { var r = rings(x); return { r: r, ac: area(r) / 4046.86, deed: +x.attributes.DEEDACRES || +x.attributes.GISACRES || 0, who: String(x.attributes.OWNERNME1 || '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim() }; });
    if (!all.length && !q.bare && !q.mine) return null;
    /* a listing of ours: its outline was matched by hand and stays as it is; the state's copy of the same land is left out, and with no answer the stored neighbors stand in */
    if (q.mine) { all = all.filter(function (a) { return !isgLandSame(a.r, q.mine); }); if (!all.length) all = q.near.map(function (r) { return { r: r, ac: 0, deed: 0, who: '' }; }); }
    var hit = q.mine ? null : isgLandFit(all, q.acres), own = q.mine ? { all: q.mine.map(function (r) { return { r: r, ac: area(r) / 4046.86 }; }) } : hit ? { all: hit.i.map(function (i) { return all[i]; }) } : null; if (own) { own.r = [].concat.apply([], own.all.map(function (a) { return a.r; })); own.ac = own.all.reduce(function (s, a) { return s + a.ac; }, 0); }
    var b = own ? bounds([].concat.apply([], own.r)) : [0, 0, 0, 0];
    var pad = own ? Math.max(b[2] - b[0], b[3] - b[1]) * .08 + 12 : Math.max(120, side * .95), v = [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad], near = null, ins = Math.max(12, Math.min(45, (v[3] - v[1]) * .15));
    /* what the picture shows already: it is wider than it is tall */
    var wx = Math.max(0, ((v[3] - v[1]) * shape - (v[2] - v[0])) / 2), u = [v[0] - wx + ins, v[1] + ins, v[2] + wx - ins, v[3] - ins], named = roads.filter(function (w) { return w.n; });
    (named.length ? named : roads).forEach(function (w) { w.r.forEach(function (l) { l.forEach(function (p, i) {
      if (!i) return; var a = l[i - 1], n = Math.max(1, Math.ceil(Math.hypot(p[0] - a[0], p[1] - a[1]) / 25));
      for (var k = 0; k <= n; k++) { var x = a[0] + (p[0] - a[0]) * k / n, y = a[1] + (p[1] - a[1]) * k / n, d = Math.hypot(Math.max(u[0] - x, 0, x - u[2]), Math.max(u[1] - y, 0, y - u[3])); if (!near || d < near[0]) near = [d, x, y]; }
    }); }); });
    if (q.mine) v = q.box; else if (near && near[0] > 0 && near[0] < 800) v = [Math.min(v[0], near[1] - ins), Math.min(v[1], near[2] - ins), Math.max(v[2], near[1] + ins), Math.max(v[3], near[2] + ins)];
    var mid = [(v[0] + v[2]) / 2, (v[1] + v[3]) / 2], hx = (v[2] - v[0]) / 2, hy = (v[3] - v[1]) / 2, view = Math.max(hx, hy);
    /* a long parcel, a pin at its end or a road farther off reaches past the first look: one wider look */
    var need = view * shape + Math.max(Math.abs(mid[0]), Math.abs(mid[1])); if (!last && need > half && half < 3000) { half = Math.min(3000, need * 1.05); return go(1); }
    lon += mid[0] / kx; lat -= mid[1] / ky;
    function shift(l) { return l.map(function (r) { return r.map(function (p) { return [p[0] - mid[0], p[1] - mid[1]]; }); }); }
    all.forEach(function (a) { a.r = shift(a.r); }); if (own) own.r = [].concat.apply([], own.all.map(function (a) { return a.r; })); roads = roads.map(function (w) { return { n: w.n, r: shift(w.r) }; });
    var wide = view * shape * 1.03;
    /* wetlands are the point of the map: when the state's layer does not answer there is no map, never one that reads as dry */
    return Promise.all([ask(WET + 2, wide, 'OBJECTID', fine), ask(WET + 8, wide, 'OBJECTID', fine), ask(HYD + 3, wide, 'WATERBODY_ROW_NAME', fine), soft(ask(HYD + 2, wide, q.mine ? '*' : 'ROW_NAME', fine)),
      /* ponds, open water and ditches the wetland inventory holds and the lake layer leaves out, and dug ponds it marks with a point only (Alex 2026-12-30: "missing any surface water layers?") */
      soft(ask(WET + 12, wide, 'OBJECTID', fine)), soft(ask(WET + 11, wide, 'OBJECTID', fine)), soft(ask(WET + 5, wide, 'OBJECTID', fine, "WETLAND_SYMBOL_DESC LIKE '%pond%' AND WETLAND_SYMBOL_DESC NOT LIKE 'Filled%'"))]).then(function (g) {
      var d = { geo: [lat, lon], ponds: [], own: own && own.r, parts: own ? own.all.length : 0, near: all.filter(function (a) { return !own || own.all.indexOf(a) < 0; }), box: [-hx, -hy, hx, hy], at: [-mid[0], -mid[1]], roads: roads, half: view, acres: own ? own.ac : 0 };
      var edge = wide * 1.02; function cut(f) { return rings(f).map(function (l) { return isgLandCut(l, edge); }).filter(function (l) { return l.length > 2; }); }
      d.wet = g[0].concat(g[1]).map(cut); d.water = g[2].map(function (f) { return { n: f.attributes.WATERBODY_ROW_NAME, r: isgLandShore(cut(f)) }; });
      g[4].concat(g[5]).forEach(function (f) { var c = cut(f); if (c.length) d.water.push({ n: '', r: isgLandShore(c) }); });
      g[6].forEach(function (f) { d.ponds.push(m([f.geometry.x, f.geometry.y])); });
      d.stream = g[3].map(function (f) { return { n: q.mine && f.attributes.RIVER_SYS_NAME || f.attributes.ROW_NAME, r: rings(f) }; }); if (q.mine) d.parts = q.parts;
      d.pct = own ? isgLandWet(d) : null; return d;
    });
  }); }
  return go();
  function area(rs) { return Math.abs(rs.reduce(function (s, r) { for (var i = 0, a = 0; i < r.length; i++) { var n = r[(i + 1) % r.length]; a += r[i][0] * n[1] - n[0] * r[i][1]; } return s + a / 2; }, 0)); }
  function bounds(r) { return r.reduce(function (b, p) { return [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }, [1e9, 1e9, -1e9, -1e9]); }
}

/* within 10% of the listed acres and no more than 1 acre off (Alex 2026-12-29) */
/* which land is for sale: {i: [places in all], off}. One parcel under the pin that fits the listing's acres, or that parcel with the ones beside it
   held by the same owner when together they do (Alex 2026-12-30: a Brule listing of three forties showed only a pin). Never a guess: two ways to reach the acres means none */
function isgLandFit(all, acres) {
  if (!acres) return null;
  function fits(geo, deed) { var o = Math.min(Math.abs(geo - acres), deed ? Math.abs(deed - acres) : 1e9); return o <= 1 && o / acres <= .1 ? o / acres : -1; }
  function off(a) { return Math.min(Math.abs(a.ac - acres), a.deed ? Math.abs(a.deed - acres) : 1e9) / acres; }
  function on(rs) { return rs.reduce(function (c, r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > 0) !== (r[j][1] > 0) && 0 < (r[i][0] - r[j][0]) * -r[j][1] / (r[i][1] - r[j][1]) + r[j][0]) c = !c; return c; }, false); }
  var hits = all.map(function (a, i) { return { i: i, on: on(a.r), off: off(a) }; }), under = hits.filter(function (h) { return h.on; }), mine = under.filter(function (h) { return h.off <= .1 && h.off * acres <= 1; }).sort(function (a, b) { return a.off - b.off; })[0];
  function reach(a) { return Math.min.apply(0, a.r[0].map(function (p) { return Math.hypot(p[0], p[1]); })); }
  if (mine) return mine.off > .03 && hits.some(function (h) { return !h.on && h.off < .01 && reach(all[h.i]) < 120; }) ? null : { i: [mine.i], off: mine.off };
  var base = under.sort(function (a, b) { return all[a.i].ac - all[b.i].ac; })[0]; if (!base || !isgLandNamed(all[base.i].who) || all[base.i].ac > acres) return null;
  var kin = hits.filter(function (h) { return h !== base && all[h.i].who === all[base.i].who && all[h.i].ac > .02; }).map(function (h) { return h.i; }), set = [base.i];
  for (var k = 0; k < set.length; k++) kin = kin.filter(function (i) { if (!isgLandTouch(all[set[k]].r, all[i].r)) return true; set.push(i); return false; });
  if (set.length < 2 || set.length > 14) return null;
  function sum(l) { return l.reduce(function (s, i) { return [s[0] + all[i].ac, s[1] + (all[i].deed || all[i].ac)]; }, [0, 0]); }
  var t = sum(set), f = fits(t[0], t[1]); if (f >= 0) return { i: set, off: f };
  if (Math.max(t[0], t[1]) < acres) return null;
  /* the owner holds more than is for sale: only when one connected choice of parcels, and no other, comes to the acres */
  var link = set.map(function (a) { return set.reduce(function (m, b, n) { return a !== b && isgLandTouch(all[a].r, all[b].r) ? m | 1 << n : m; }, 0); }), good = [];
  for (var m = 3; m < 1 << set.length && good.length < 2; m += 2) {
    var l = set.filter(function (a, n) { return m >> n & 1; }), u = sum(l), g = fits(u[0], u[1]); if (g < 0 || g > .02) continue;
    for (var got = 1, was = 0; got !== was;) { was = got; for (var n = 0; n < set.length; n++) if (got >> n & 1) got |= link[n] & m; }
    if (got === m) good.push({ i: l, off: g, part: 1 });
  }
  return good.length === 1 ? good[0] : null;
}
function isgLandNamed(who) { return who && !/^(NOT AVAILABLE|UNKNOWN|N A|OWNER)/.test(who); }
/* side by side, or across a road: 25 metres apart at most */
function isgLandTouch(a, b) {
  function box(rs) { return rs.reduce(function (o, r) { r.forEach(function (p) { o = [Math.min(o[0], p[0]), Math.min(o[1], p[1]), Math.max(o[2], p[0]), Math.max(o[3], p[1])]; }); return o; }, [1e9, 1e9, -1e9, -1e9]); }
  var A = box(a), B = box(b), G = 25; if (A[0] - B[2] > G || B[0] - A[2] > G || A[1] - B[3] > G || B[1] - A[3] > G) return false;
  function near(x, y) { return x.some(function (r) { return r.some(function (p) { return y.some(function (s) { for (var i = 1; i < s.length; i++) { var u = s[i - 1], v = s[i], dx = v[0] - u[0], dy = v[1] - u[1], t = Math.max(0, Math.min(1, ((p[0] - u[0]) * dx + (p[1] - u[1]) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(u[0] + dx * t - p[0], u[1] + dy * t - p[1]) <= G) return true; } return false; }); }); }); }
  return near(a, b) || near(b, a);
}
/* a shape cut to the picture. The state answers with whole lakes: all of Lake Superior came back for a lot on Madeline Island and froze the page (2026-12-30) */
function isgLandCut(l, e) {
  [[0, 1], [0, -1], [1, 1], [1, -1]].forEach(function (s) {
    var o = [], k = s[0], g = s[1];
    for (var i = 0, j = l.length - 1; i < l.length; j = i++) {
      var a = l[j], b = l[i], da = e - g * a[k], db = e - g * b[k];
      if (da < 0 !== db < 0) { var t = da / (da - db), q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; q[k] = g * e; o.push(q); }
      if (db >= 0) o.push(b);
    }
    l = o;
  });
  return l;
}
/* islands are joined to their lake's outline by a line there and back, so every later step can take a lake one outline at a time and an island is never water */
function isgLandShore(rs) {
  function size(l) { for (var i = 0, a = 0; i < l.length; i++) { var n = l[(i + 1) % l.length]; a += l[i][0] * n[1] - n[0] * l[i][1]; } return a / 2; }
  function holds(l, p) { for (var i = 0, j = l.length - 1, c = false; i < l.length; j = i++) if ((l[i][1] > p[1]) !== (l[j][1] > p[1]) && p[0] < (l[j][0] - l[i][0]) * (p[1] - l[i][1]) / (l[j][1] - l[i][1]) + l[i][0]) c = !c; return c; }
  var all = rs.map(function (l) { return { l: l, a: size(l), left: Math.abs(size(l)) }; }).filter(function (x) { return x.left > 1; }).sort(function (a, b) { return b.left - a.left; });
  var lakes = [];
  all.forEach(function (x) {
    var home = lakes.filter(function (k) { return k.a > 0 !== x.a > 0 && k.left >= x.left - 1; }), at = home.filter(function (k) { return x.l.some(function (p, i) { return !(i % 5) && holds(k.l, p); }); })[0] || home.filter(function (k) { return Math.abs(k.left - x.left) < 1; })[0];
    if (!at) { lakes.push(x); return; }
    at.isles = (at.isles || []).concat([x.l]); at.left -= x.left;
  });
  return lakes.filter(function (k) { return k.left > 1; }).map(function (k) { return (k.isles || []).reduce(function (o, i) { return o.concat([k.l[0]], i, [i[0], k.l[0]]); }, k.l); });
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
/* the pull, as the file src/lot-card/lot-card.js draws */
function isgLandCard(g, slug, ours) {
  function flat(r) { return [].concat.apply([], r.map(function (p) { return [+p[0].toFixed(1), +p[1].toFixed(1)]; })); }
  function real(n) { return /unnamed/i.test(n || '') ? '' : n || ''; }
  function road(n) { return (n || '').replace(/^(County|Co) (Rd|Road|Hwy|Highway|Trunk Hwy) /i, 'County Hwy ').replace(/^State (Rte|Rd|Road|Highway|Trunk Hwy) /i, 'State Hwy ').replace(/^(National Forest Develop(ment)? Rd|National Forest Dev Rd|Forest Service Rd|Nf|Fr|Fs) /i, 'Forest Rd '); }
  var lots = [], roads = [], bare = [], lakes = {}, d = { land: 1, parcel: 1, slug: 'land', name: 'Parcel Map', box: g.box };
  if (!ours) (g.own || []).forEach(function (r) { lots.push({ own: 1, r: flat(r) }); }); isgLandShade(g.near).forEach(function (a) { a.r.forEach(function (r) { lots.push({ r: flat(r), tone: a.tone }); }); });
  if (ours) { lots = lots.concat(ours.lots.filter(function (l) { return l.own; })); d.ours = 1; d.bld = ours.bld; }
  g.roads.forEach(function (r) { var n = road(r.n); r.r.forEach(function (p) { (n ? roads : bare).push([n, 'Town', flat(p)]); }); });
  g.water.forEach(function (w, i) { var n = real(w.n), k = n || ' ' + i; (lakes[k] = lakes[k] || [n, []])[1].push.apply(lakes[k][1], w.r.map(flat)); });
  d.lots = lots; d.roads = bare.concat(isgRoadTidy(roads, slug)); d.lakes = Object.keys(lakes).map(function (k) { return lakes[k]; }); d.water = [].concat.apply([], d.lakes.map(function (l) { return l[1]; }));
  d.stream = isgStreamDry([].concat.apply([], g.stream.map(function (s) { return s.r.map(function (r) { return [real(s.n), flat(r)]; }); })), d.water);
  d.got = 1; d.geo = g.geo; d.ponds = g.ponds; d.wet = g.wet.map(function (rs) { return rs.map(flat); }); if (!g.own) d.pin = g.at;
  return d;
}
/* a parcel file of our own (parcels/) in the land map's look, its middle moved to the middle of the picture: what shows until the state has answered, and all that shows if it never does */
function isgLandOwn(f) {
  var b = f.box, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, hx = (b[2] - b[0]) / 2, hy = (b[3] - b[1]) / 2, o = {};
  function mv(r) { return r.map(function (v, i) { return +(v - (i % 2 ? cy : cx)).toFixed(1); }); }
  Object.keys(f).forEach(function (k) { o[k] = f[k]; });
  o.land = o.ours = 1; o.slug = 'land'; o.box = [-hx, -hy, hx, hy]; o.geo = [f.at[0] - cy / f.k[1], f.at[1] + cx / f.k[0]];
  o.lots = f.lots.filter(function (l) { return !l.own; }).map(function (l) { return { r: mv(l.r), tone: '#eeeeee' }; }).concat(f.lots.filter(function (l) { return l.own; }).map(function (l) { return { own: 1, pid: l.pid, r: mv(l.r), tone: '#eeeeee' }; }));
  o.roads = f.roads.map(function (r) { return [r[0], r[1], mv(r[2])]; }); o.stream = (f.stream || []).map(function (r) { return [r[0], mv(r[1])]; }); o.bld = (f.bld || []).map(mv);
  o.water = (f.water || []).map(mv); o.lakes = o.water.length ? [[f.waterName || '', o.water]] : []; o.wet = []; o.ponds = [];
  return o;
}
/* what isgLandPull asks for a file like that */
function isgLandAsk(o, shape) {
  function ring(l) { for (var q = [], i = 0; i < l.r.length; i += 2) q.push([l.r[i], l.r[i + 1]]); return [q]; }
  return { at: o.geo, k: o.k, box: o.box, shape: shape, parts: Math.max(1, o.pids.length), mine: o.lots.filter(function (l) { return l.own; }).map(ring), near: o.lots.filter(function (l) { return !l.own; }).map(ring) };
}
/* whether a parcel is the land in these outlines: more than half of it lies inside them */
function isgLandSame(rs, mine) {
  function on(rs, p) { return rs.reduce(function (c, r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }, false); }
  var b = [1e9, 1e9, -1e9, -1e9], n = 0, hit = 0; rs.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); });
  for (var i = .5; i < 14; i++) for (var j = .5; j < 14; j++) { var p = [b[0] + (b[2] - b[0]) * i / 14, b[1] + (b[3] - b[1]) * j / 14]; if (!on(rs, p)) continue; n++; if (mine.some(function (m) { return on(m, p); })) hit++; }
  return n > 0 && hit / n > .5;
}
/* neighboring parcels in quiet greys: one owner, one shade; owners side by side get different ones where the four shades allow */
function isgLandShade(near) {
  var by = {}, done = [];
  near.forEach(function (a, i) { var b = [1e9, 1e9, -1e9, -1e9]; a.r.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); }); a.b = b; var k = a.who && !/^(NOT AVAILABLE|UNKNOWN|N A|OWNER)/.test(a.who) ? a.who : ' ' + i; (by[k] = by[k] || []).push(a); });
  Object.keys(by).sort(function (x, y) { return by[y].length - by[x].length; }).forEach(function (k) {
    var full = [0, 0, 0, 0]; done.forEach(function (o) { by[k].forEach(function (a) { o.p.forEach(function (c) { if (a.b[0] < c.b[2] + 15 && a.b[2] > c.b[0] - 15 && a.b[1] < c.b[3] + 15 && a.b[3] > c.b[1] - 15) full[o.t] += 1; }); }); });
    var t = 0, first = done.length % 4; for (var i = 0; i < 4; i++) { var c = (first + i) % 4; if (!i || full[c] < full[t]) t = c; } done.push({ p: by[k], t: t }); by[k].forEach(function (a) { a.tone = ['#eeeeee', '#e4e4e7', '#dcdce1', '#cfcfd5'][t]; });
  });
  return near;
}
/* the line under the title */
function isgLandSay(g) {
  var it = g.parts > 1 ? 'these ' + g.parts + ' parcels' : 'this parcel';
  return !g.own ? 'Locations are approximate, not a survey.' : g.pct === null ? '' : g.pct < 1 ? 'No mapped wetland on ' + it + '.' : g.pct > 97 ? (g.parts > 1 ? 'These ' + g.parts + ' parcels are' : 'This parcel is') + ' almost entirely mapped wetland.' : 'Approximately ' + g.pct + '% of ' + it + ' is mapped wetland.';
}
function isgLandNotes(note, no, ours) {
  note.textContent = '';
  ['Not a survey. Lot lines are approximate.', 'Wetland boundaries and percentages are approximate and are not a wetland delineation.', 'Sources: Wisconsin DNR, Wisconsin State Cartographer\u2019s Office, U.S. Census Bureau, U.S. Geological Survey (elevation and imagery)' + (ours ? ', FEMA (buildings)' : '') + '. Not provided by the MLS. '].forEach(function (t) { var e = document.createElement('div'); e.textContent = t; note.appendChild(e); });
  var a = document.createElement('a'); a.textContent = 'Report an error'; a.href = 'mailto:ashland@northernwi.realestate?subject=' + encodeURIComponent('Parcel map on ' + (no ? 'MLS ' + no : document.title)); note.lastChild.appendChild(a);
}
