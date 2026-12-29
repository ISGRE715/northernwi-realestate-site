/* Which place, and which of its lots, a listing is. x: {ids: [listing number], slug: address part of the page's address, at: [lat, lon] or null, acres}.
   Nothing is kept by hand. A lot is named only when the listing number, the house number, "Lot N" or the acreage says so;
   a home that only stands inside the place gets the map with no lot marked. Returns null, or {lots: [indexes], part: only part of that lot, unit: tax number of the condominium unit, when the listing names it}. */
function isgLotMatch(d, x) {
  function pts(r) { for (var q = [], i = 0; i < r.length; i += 2) q.push([r[i], r[i + 1]]); return q; }
  function away(p, q) {
    for (var i = 0, j = q.length - 1, m = 1e9, on = false; i < q.length; j = i++) {
      var a = q[j], b = q[i], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0;
      m = Math.min(m, Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]));
      if ((b[1] > p[1]) !== (a[1] > p[1]) && p[0] < (a[0] - b[0]) * (p[1] - b[1]) / (a[1] - b[1]) + b[0]) on = !on;
    }
    return on ? 0 : m;
  }
  var all = d.lots.map(function (l, i) { return { l: l, i: i, d: 1e9 }; }), slug = x.slug.toLowerCase();
  var said = slug.match(/(?:^|-)lots?-([0-9]+)(?:-|$)/) || slug.match(/^([0-9]{1,3})-[a-z]/);
  /* a lot that contradicts the listing's own lot number, or is much smaller than the land for sale, is not marked; one much larger (a unit on shared land) is marked without its size */
  function only(a) {
    var sum = a.reduce(function (t, n) { return t + (n.l.ac || 0); }, 0), shared = a.some(function (n) { return n.l.u; });
    if (said && a.every(function (n) { return n.l.n && n.l.n !== said[1]; })) return { lots: [] };
    if (!shared && x.acres && sum && x.acres > sum * 1.3) return { lots: [] };
    return { lots: a.map(function (n) { return n.i; }), unit: a.length === 1 ? unit(a[0].l) : null, part: !shared && !!x.acres && x.acres < sum * .6 };
  }
  /* a condominium unit: the listing number names it, else the address does (34590-Bay-View-Rd-801) */
  var words = slug.split('-').slice(1);
  function unit(l) {
    if (!l.u) return null;
    var s = (l.sales || []).filter(function (q) { return q[3] && x.ids.indexOf(String(q[2])) >= 0; })[0];
    return Object.keys(l.u).filter(function (k) { return s ? l.u[k] === s[3] : words.indexOf(l.u[k].toLowerCase()) >= 0; })[0] || null;
  }
  var known = all.filter(function (n) { return (n.l.sales || []).some(function (s) { return x.ids.indexOf(String(s[2])) >= 0; }) || (n.l.mls || []).some(function (m) { return x.ids.indexOf(String(m)) >= 0; }); });
  if (known.length) return only(known);
  if (x.at) { var p = [(x.at[1] - d.at[1]) * d.k[0], (d.at[0] - x.at[0]) * d.k[1]]; all.forEach(function (n) { n.d = away(p, pts(n.l.r)); }); }
  var near = all.filter(function (n) { return n.d < 130; }).sort(function (a, b) { return a.d - b.d; });
  var house = slug.match(/^([0-9]{4,6})-([a-z]+)/);
  if (house) {
    var h = (x.at ? near : all).filter(function (n) { return n.l.addr && n.l.addr.toLowerCase().replace(/[^a-z0-9]+/g, '').indexOf(house[1] + house[2]) === 0; });
    /* buildings that share a house number are told apart by the unit */
    var own = h.filter(function (n) { return unit(n.l); }); if (own.length) h = own;
    if (h.length) return only([h[0]]);
  }
  if (!near.length) return null;
  if (said) { var m = near.filter(function (n) { return n.l.n === said[1]; }); if (m.length && !/lots-/.test(slug)) return m[0].d < 60 || m.length === 1 ? only([m[0]]) : { lots: [] }; }
  if (x.acres) {
    var same = near.filter(function (n) { return n.d < 40 && Math.abs((n.l.ac || 0) - x.acres) < .025; });
    if (same.length && (same[0].d === 0 || same.length === 1)) return only([same[0]]);
    for (var i = 0; i < near.length; i++) for (var j = i + 1; j < near.length; j++) if (near[i].d < 60 && near[j].d < 60 && near[i].l.ac && near[j].l.ac && Math.abs(near[i].l.ac + near[j].l.ac - x.acres) < .015 && near[i].l.s === near[j].l.s) return only([near[i], near[j]]);
  }
  return near[0].d < 10 ? { lots: [] } : null;
}
