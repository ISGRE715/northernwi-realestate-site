/* ISG: are two listings the same property? One test for every place that needs it (listing pages, lake maps).
   isgSame(a, b) answers for two; isgTwins(own, list) picks the ones to show for a listing.
   Written with no backslashes: the northernwi.realestate script boxes strip them. */
var isgAddr = (function () {
  var WORDS = { STREET: 'ST', AVENUE: 'AVE', ROAD: 'RD', DRIVE: 'DR', LANE: 'LN', COURT: 'CT', BOULEVARD: 'BLVD', PLACE: 'PL', TRAIL: 'TRL', CIRCLE: 'CIR', PARKWAY: 'PKWY',
    HIGHWAY: 'HWY', TERRACE: 'TER', NORTH: 'N', SOUTH: 'S', EAST: 'E', WEST: 'W', FIRST: '1ST', SECOND: '2ND', THIRD: '3RD', FOURTH: '4TH', FIFTH: '5TH', SIXTH: '6TH', SEVENTH: '7TH',
    EIGHTH: '8TH', NINTH: '9TH', TENTH: '10TH', SAINT: 'ST', MOUNT: 'MT', LK: 'LAKE', RIV: 'RIVER', STATE: 'HWY', STH: 'HWY', US: 'HWY', USH: 'HWY', CTH: 'COUNTY', CTY: 'COUNTY', CO: 'COUNTY', CR: 'COUNTY', AV: 'AVE', TR: 'TRL' };
  var TYPES = { ST: 1, AVE: 1, RD: 1, DR: 1, LN: 1, CT: 1, BLVD: 1, PL: 1, TRL: 1, CIR: 1, PKWY: 1, TER: 1, WAY: 1 }, DIR = { N: 1, S: 1, E: 1, W: 1, NE: 1, NW: 1, SE: 1, SW: 1 };
  var NONE = { TBD: 1, XXX: 1, XXXX: 1, XX: 1, ON: 1, OFF: 1, '0': 1, '00': 1, '000': 1, LT: 1 };
  return function (s) {
    var t = String(s || '').toUpperCase().replace(/#/g, ' UNIT ').replace(/[^A-Z0-9 ]+/g, ' ').split(' ').filter(Boolean).map(function (w) { return WORDS[w] || w; });
    var o = { num: '', dir: [], type: '', unit: '', lot: '', name: '' }, rest = [], i, w, m;
    for (i = 0; i < t.length; i++) {
      w = t[i];
      if (/^(UNIT|APT|SUITE|STE|LOT|LT|LOTS)$/.test(w) && t[i + 1]) { o[/^L/.test(w) ? 'lot' : 'unit'] = t[++i]; continue; }
      if (!rest.length && !o.num && (m = w.match(/^([NSEW]?)([0-9]+)([A-Z]?)$/)) && Number(m[2]) && t.length > 1) { o.num = m[2] + m[3]; if (m[1]) o.dir.push(m[1]); continue; }
      if (NONE[w]) continue;
      if (DIR[w] && !(rest.length && rest[rest.length - 1] === 'COUNTY')) { o.dir.push(w); continue; }
      if (w === rest[rest.length - 1]) continue; /* STATE HWY and US HWY are both HWY now */
      rest.push(w);
    }
    /* COUNTY HWY A, COUNTY RD A and CTH A are one road */
    if (rest[0] === 'COUNTY') rest = rest.filter(function (x, n) { return n === 0 || (x !== 'HWY' && x !== 'RD'); });
    else if (rest[0] === 'HWY') rest = rest.filter(function (x) { return x !== 'RD'; });
    if (rest.length > 1 && TYPES[rest[rest.length - 1]]) o.type = rest.pop();
    o.name = rest.join(' ');
    return o;
  };
})();

function isgFacts(l) {
  var n = function (v) { return Math.max(0, Number(String(v == null ? '' : v).replace(/[^0-9.-]/g, '')) || 0); }; /* the feed sends -1 for unknown */
  var kind = (l.propertyType || '') + ' ' + (l.secondaryType || '');
  return { id: String(l.id || l.listingId || ''), mls: String(l.mlsOrgId || ''), no: String(l.mlsListingId || ''), price: n(l.price), lot: n(l.lotSize), sqft: n(l.sqft), zip: String(l.zipCode || '').slice(0, 5),
    lat: Number(l.latitude) || 0, lng: Number(l.longitude) || 0, kind: kind.toUpperCase().trim(), land: /land|lot/i.test(kind) && !n(l.sqft), lease: /lease|rent/i.test(l.purchaseType || ''), a: isgAddr(l.streetAddress) };
}

function isgSame(x, y) {
  var a = x.a ? x : isgFacts(x), b = y.a ? y : isgFacts(y), near = function (p, q, by) { return p && q ? Math.abs(p - q) <= by * Math.max(p, q) : null; };
  if (!a.id || a.id === b.id || !a.price || !b.price || a.lease !== b.lease) return false;
  var P = a.a, Q = b.a, price = a.price === b.price, lot = near(a.lot, b.lot, 0.05), one = a.mls === b.mls;
  if (!P.name || P.name !== Q.name || (P.type && Q.type && P.type !== Q.type)) return false;
  if (P.dir.length && Q.dir.length && !P.dir.some(function (d) { return Q.dir.indexOf(d) >= 0; })) return false;
  if ((P.unit && Q.unit && P.unit !== Q.unit) || (P.lot && Q.lot && P.lot !== Q.lot)) return false;
  /* one of the two may carry a wrong zip code: then the house number, the exact price and the map point all have to agree */
  if (a.zip !== b.zip && !(P.num && P.num === Q.num && price && lot !== false && a.lat && b.lat && Math.abs(a.lat - b.lat) < 0.02 && Math.abs(a.lng - b.lng) < 0.03)) return false;
  if (P.num && Q.num) {
    if (P.num !== Q.num || P.unit !== Q.unit && !price) return false;
    if (one) return price && lot !== false && a.kind !== b.kind; /* one MLS: only a second entry under another type */
    if (price) return true;
    return !!near(a.price, b.price, 0.15) && a.land === b.land && (lot === true || (lot === null && !!near(a.sqft, b.sqft, 0.02)));
  }
  if (P.num || Q.num || one || !price || !near(a.lot, b.lot, 0.03)) return false;
  if (!a.lat || !b.lat) return !!P.lot && P.lot === Q.lot;
  var k = 111.2, dy = (a.lat - b.lat) * k, dx = (a.lng - b.lng) * k * Math.cos(a.lat * Math.PI / 180);
  return Math.sqrt(dx * dx + dy * dy) < 0.7;
}

/* The listings to show beside this one. When two in the same MLS both fit, the property is not certain, so neither is shown
   unless the lot size singles one out; the same goes when a neighbor of this listing in its own MLS fits just as well. */
function isgTwins(own, list) {
  var me = isgFacts(own), all = list.map(function (l) { var f = isgFacts(l); f.l = l; return f; }).filter(function (f) { return f.id !== me.id; }), by = {}, out = [];
  all.forEach(function (f) { if (isgSame(me, f)) (by[f.mls] = by[f.mls] || []).push(f); });
  Object.keys(by).forEach(function (m) {
    var c = by[m], lotIs = function (p, q) { return p.lot && q.lot && Math.abs(p.lot - q.lot) <= 0.01 * Math.max(p.lot, q.lot); };
    if (c.length > 1) c = c.filter(function (f) { return lotIs(me, f); });
    if (c.length > 1) c = c.filter(function (f) { return f.kind === me.kind; });
    if (c.length !== 1) return;
    if (m !== me.mls && all.some(function (s) { return s.mls === me.mls && !isgSame(me, s) && isgSame(s, c[0]) && (!lotIs(me, c[0]) || lotIs(s, c[0])); })) return;
    out.push(c[0].l);
  });
  return out;
}
