/* One property's parcel map file: its own parcel(s), the parcels around it, named roads, buildings and water, from public services that answer any page.
   isgParcelPull(q) -> promise of the file src/lot-card/lot-card.js draws, or null.
   q: {id, at: [lat, lon], con: 'BAYFIELD', pids: [parcel numbers]}  a listing matched by hand, or
      {id, at, slug: address part of the page's address, acres}      a new listing: only a sure match is drawn.
   No owner's name is ever asked for. */
function isgParcelPull(q) {
  var SW = 'https://services3.arcgis.com/n6uYoouQZW75n5WI/arcgis/rest/services/Wisconsin_Statewide_Parcels_DB/FeatureServer/0/query', TIGER = 'https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Transportation/MapServer/',
    HOMES = 'https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/USA_Structures_View/FeatureServer/0/query', DNR = 'https://dnrmaps.wi.gov/arcgis/rest/services/WT_SWDV/WY_INLAND_WATER_RESOURCES/MapServer/';
  var F = q.at[0] * Math.PI / 180, k = [111412.84 * Math.cos(F) - 93.5 * Math.cos(3 * F), 111132.92 - 559.82 * Math.cos(2 * F) + 1.175 * Math.cos(4 * F)], at = q.at;
  function ask(u, p, soft) {
    var s = new URLSearchParams(Object.assign({ f: 'json', where: '1=1', outSR: 4326, inSR: 4326, geometryPrecision: 6, spatialRel: 'esriSpatialRelIntersects' }, p));
    function go(n) { return fetch(u + (/query$/.test(u) ? '' : '/query'), { method: 'POST', body: s }).then(function (r) { return r.json(); }).then(function (j) { if (!j.features) throw new Error(u.slice(8, 40) + ' ' + JSON.stringify(j.error)); return j.features; }).catch(function (e) { if (n) return new Promise(function (d) { setTimeout(d, 700); }).then(function () { return go(n - 1); }); if (soft) return []; throw e; }); }
    return go(2);
  }
  function box(b) { return { geometryType: 'esriGeometryEnvelope', geometry: [at[1] + b[0] / k[0], at[0] - b[3] / k[1], at[1] + b[2] / k[0], at[0] - b[1] / k[1]].map(function (v) { return v.toFixed(6); }).join(',') }; }
  function m(p) { return [+((p[0] - at[1]) * k[0]).toFixed(1), +((at[0] - p[1]) * k[1]).toFixed(1)]; }
  function size(r) { for (var i = 0, a = 0; i < r.length; i++) { var p = r[i], n = r[(i + 1) % r.length]; a += p[0] * n[1] - n[0] * p[1]; } return Math.abs(a) / 2; }
  function bounds(rs) { var b = [1e9, 1e9, -1e9, -1e9]; rs.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); }); return b; }
  function flat(r) { return [].concat.apply([], r); }
  /* points that lie on the line between their neighbors say nothing */
  function thin(r, t) {
    if (r.length < 5) return r; var keep = r.map(function () { return 0; }); keep[0] = keep[r.length - 1] = 1;
    (function cut(a, b) { var w = 0, at = 0; for (var i = a + 1; i < b; i++) { var dx = r[b][0] - r[a][0], dy = r[b][1] - r[a][1], l = Math.hypot(dx, dy), d = l ? Math.abs((r[i][0] - r[a][0]) * dy - (r[i][1] - r[a][1]) * dx) / l : Math.hypot(r[i][0] - r[a][0], r[i][1] - r[a][1]); if (d > w) { w = d; at = i; } } if (w > t) { keep[at] = 1; cut(a, at); cut(at, b); } })(0, r.length - 1);
    return r.filter(function (p, i) { return keep[i]; });
  }
  function ring(r) { r = r.map(m); var a = r[0], z = r[r.length - 1]; if (Math.hypot(a[0] - z[0], a[1] - z[1]) < .3) r.pop(); return thin(r.concat([r[0]]), .4).slice(0, -1); }
  function within(p, r) { for (var i = 0, j = r.length - 1, c = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  /* a ring cut to a box */
  function clip(r, b) {
    [[0, b[0], 1], [0, b[2], -1], [1, b[1], 1], [1, b[3], -1]].forEach(function (s) { var o = []; r.forEach(function (z, i) { var a = r[(i + r.length - 1) % r.length], ia = (a[s[0]] - s[1]) * s[2] >= 0, iz = (z[s[0]] - s[1]) * s[2] >= 0; if (ia !== iz) { var t = (s[1] - a[s[0]]) / (z[s[0]] - a[s[0]]); o.push([+(a[0] + (z[0] - a[0]) * t).toFixed(1), +(a[1] + (z[1] - a[1]) * t).toFixed(1)]); } if (iz) o.push(z); }); r = o; }); return r;
  }
  /* road names as the lot map writes them */
  function named(n) { return (n || '').replace(/^(County|Co) (Rd|Road|Hwy|Highway|Trunk Hwy) /i, 'County Hwy ').replace(/^State (Rte|Rd|Road|Highway|Trunk Hwy) /i, 'State Hwy ').replace(/^(State|County|US) Hwy ([0-9]+|[A-Z]{1,2}) [NSEW]$/i, '$1 Hwy $2').replace(/^(National Forest Develop(ment)? Rd|National Forest Dev Rd|Forest Service Rd|Nf|Fr|Fs) /i, 'Forest Rd '); }
  var FIELDS = 'PARCELID,SITEADRESS,PLACENAME,CONAME,GISACRES,DEEDACRES,PROPCLASS,AUXCLASS';
  function key(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function mine() {
    if (q.pids) return ask(SW, { where: "CONAME='" + q.con + "' AND PARCELID IN ('" + q.pids.join("','") + "')", outFields: FIELDS }).then(function (f) { return f.length === q.pids.length ? f : null; });
    return ask(SW, { geometry: q.at[1] + ',' + q.at[0], geometryType: 'esriGeometryPoint', outFields: FIELDS }).then(function (f) {
      f = f.filter(function (p) { return p.geometry && p.attributes.PARCELID; }); if (f.length !== 1) return null;
      var a = f[0].attributes, big = f[0].geometry.rings.reduce(function (s, r) { return s + size(ring(r)); }, 0) / 4046.86, own = key(a.SITEADRESS).split(' '), said = key(q.slug).split(' ');
      var door = /^[0-9]{2,6}[nsew]?$/.test(said[0]) && own[0] === said[0] && own.slice(1, 4).some(function (w) { return w.length > 2 && said.indexOf(w) > 0; });
      var acres = +q.acres || 0, off = acres ? Math.min(Math.abs(big - acres), Math.abs((+a.DEEDACRES || 1e9) - acres)) / acres : 1;
      return (acres ? off < .1 && door || off < .03 && acres >= 1 : door) ? f : null;
    });
  }
  return mine().then(function (own) {
    if (!own) return null;
    var rings = [], a0 = own[0].attributes, b0 = bounds(flat(own.map(function (f) { return f.geometry.rings.map(function (r) { return r.map(m); }); })));
    at = [+(at[0] - (b0[1] + b0[3]) / 2 / k[1]).toFixed(6), +(at[1] + (b0[0] + b0[2]) / 2 / k[0]).toFixed(6)];
    own.forEach(function (f) { var rs = f.geometry.rings.map(ring), most = Math.max.apply(0, rs.map(size)); rs.forEach(function (r) { if (size(r) > Math.max(25, most * .002)) rings.push([f.attributes.PARCELID, r]); }); });
    var b = bounds(rings.map(function (r) { return r[1]; })), w = b[2] - b[0], h = b[3] - b[1], pad = Math.max(55, .4 * Math.max(w, h));
    var view = [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad], far = Math.max(view[2] - view[0], view[3] - view[1]), wide = [-1.15 * far - 40, -.85 * far - 40, 1.15 * far + 40, .85 * far + 40], reach = [wide[0] - 700, wide[1] - 700, wide[2] + 700, wide[3] + 700];
    var gen = { maxAllowableOffset: far > 900 ? .00001 : .000003 };
    return Promise.all([ask(SW, Object.assign(box(wide), gen, { outFields: 'PARCELID' })), Promise.all([2, 6, 8].map(function (l) { return ask(TIGER + l, Object.assign(box(reach), { outFields: 'NAME,MTFCC' })); })), ask(HOMES, Object.assign(box(wide), { outFields: 'OBJECTID' }), 1), ask(DNR + 3, Object.assign(box(wide), { outFields: 'WATERBODY_ROW_NAME,HYDROTYPE', maxAllowableOffset: .00001 }), 1), ask(DNR + 2, Object.assign(box(wide), { outFields: '*', maxAllowableOffset: .00001 }), 1)]).then(function (g) {
      var ids = own.map(function (f) { return f.attributes.PARCELID; }), lots = rings.map(function (r) { return { pid: r[0], own: 1, r: flat(r[1]) }; }), seen = {}, roads = [];
      g[0].forEach(function (f) { if (!f.geometry || ids.indexOf(f.attributes.PARCELID) >= 0) return; f.geometry.rings.forEach(function (r) { r = ring(r); if (r.length < 3 || size(r) < 20) return; r = clip(r, reach); if (r.length < 3) return; var s = flat(r); if (seen[s]) return; seen[s] = 1; lots.push({ r: s }); }); });
      flat(g[1]).forEach(function (f) { var n = named(f.attributes.NAME); if (!n || !f.geometry) return; f.geometry.paths.forEach(function (p) { p = flat(thin(p.map(m), .8)); if (seen[n + p]) return; seen[n + p] = 1; roads.push([n, f.attributes.MTFCC === 'S1740' ? 'Private' : 'Town', p]); }); });
      /* land with no road beside it: the picture reaches to the nearest one, up to half a mile off */
      var near = null; roads.forEach(function (r) { for (var i = 0; i < r[2].length - 3; i += 2) { var n = Math.max(1, Math.ceil(Math.hypot(r[2][i + 2] - r[2][i], r[2][i + 3] - r[2][i + 1]) / 25)); for (var j = 0; j <= n; j++) { var x = r[2][i] + (r[2][i + 2] - r[2][i]) * j / n, y = r[2][i + 1] + (r[2][i + 3] - r[2][i + 1]) * j / n, d = Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3])); if (!near || d < near[0]) near = [d, x, y]; } } });
      if (near && near[0] > pad - 25 && near[0] < 800) view = [Math.min(view[0], near[1] - 60), Math.min(view[1], near[2] - 60), Math.max(view[2], near[1] + 60), Math.max(view[3], near[2] + 60)];
      var bld = [], water = [], names = {}, stream = [];
      /* what no frame can show is left out: the picture is never wider than about one and a half times its height */
      var cx = (view[0] + view[2]) / 2, cy = (view[1] + view[3]) / 2, hw = Math.max((view[2] - view[0]) * .58, (view[3] - view[1]) * .75) + 25, hh = (view[3] - view[1]) * .6 + (view[2] - view[0]) * .06 + 25, edge = [cx - hw, cy - hh, cx + hw, cy + hh].map(Math.round);
      function shows(r) { var x = [1e9, 1e9, -1e9, -1e9]; for (var i = 0; i < r.length; i += 2) x = [Math.min(x[0], r[i]), Math.min(x[1], r[i + 1]), Math.max(x[2], r[i]), Math.max(x[3], r[i + 1])]; return x[0] < edge[2] && x[2] > edge[0] && x[1] < edge[3] && x[3] > edge[1]; }
      function pairs(r) { for (var o = [], i = 0; i < r.length; i += 2) o.push([r[i], r[i + 1]]); return o; }
      lots = lots.filter(function (l) { if (l.own) return true; if (!shows(l.r)) return false; l.r = flat(clip(pairs(l.r), edge)); return l.r.length > 5; });
      /* a road's far points go, never one between two that show */
      roads = roads.filter(function (r) { return shows(r[2]); }).map(function (r) { var p = pairs(r[2]), a = 0, z = p.length - 1; while (a < z - 1 && !shows(flat(p.slice(a, a + 2)))) a++; while (z > a + 1 && !shows(flat(p.slice(z - 1, z + 1)))) z--; return [r[0], r[1], flat(p.slice(a, z + 1))]; });
      g[2].forEach(function (f) { if (!f.geometry) return; var r = ring(f.geometry.rings[0]); if (size(r) >= 25 && shows(flat(r))) bld.push(flat(r)); });
      g[3].forEach(function (f) { if (!f.geometry) return; var n = f.attributes.WATERBODY_ROW_NAME; f.geometry.rings.forEach(function (r) { r = clip(ring(r), edge); if (r.length < 3 || size(r) < 120) return; water.push(flat(thin(r, 1))); if (n && !/unnamed/i.test(n)) names[n] = (names[n] || 0) + size(r); }); });
      g[4].forEach(function (f) { if (!f.geometry) return; var n = f.attributes.RIVER_SYS_NAME || f.attributes.ROW_NAME || f.attributes.STREAM_NAME || ''; f.geometry.paths.forEach(function (p) { if (shows(flat(p.map(m)))) stream.push([/unnamed/i.test(n) ? '' : n, flat(thin(p.map(m), 1))]); }); });
      var name = Object.keys(names).sort(function (x, y) { return names[y] - names[x]; })[0];
      return { slug: 'p' + q.id, name: 'Parcel Map', parcel: 1, at: at, k: k.map(function (v) { return +v.toFixed(2); }), town: own.map(function (f) { return f.attributes.PLACENAME; }).filter(Boolean)[0] || '', county: a0.CONAME || '', pids: ids, acres: +(rings.reduce(function (s, r) { return s + size(r[1]); }, 0) / 4046.86).toFixed(2), deeded: own.map(function (f) { return f.attributes.DEEDACRES; }), tax: own.map(function (f) { return f.attributes.AUXCLASS || ''; }), lots: lots, roads: roads, bld: bld, water: water, waterName: name || '', stream: stream, box: view.map(Math.round) };
    });
  });
}
