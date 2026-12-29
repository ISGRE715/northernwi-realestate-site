/* ISG: one count for a home that two listings show. ISG_ONCE(list) drops the second for-sale copy, ISG_ONCE(list, 1) the second record of one sale.
   Counts and medians only: cards and map dots keep every listing. The pair test is src/listing-dup/match.js, unchanged. */
window.ISG_ONCE = (function () {
  //MATCH
  function live(l) { return /^active$|coming/i.test(String(l.listingStatus || 'Active').trim()) ? 0 : 1; }
  function at(l) { return Date.parse(String(l.soldDateStr || '').slice(0, 10)); }
  function sold(list) {
    var seen = {};
    return list.filter(function (l) {
      var no = parseInt(l.streetAddress, 10) || 0, k = l.soldPrice + '|' + (no || Math.round(l.latitude * 200) + ',' + Math.round(l.longitude * 200)), g = seen[k] = seen[k] || [];
      if (g.some(function (o) { return Math.abs(o - at(l)) <= 14 * 864e5; })) return false;
      g.push(at(l)); return true;
    });
  }
  return function (list, isSold) {
    try {
      if (!list || list.length < 2) return list || [];
      if (isSold) return sold(list);
      var by = {}, gone = {};
      list.forEach(function (l) {
        var c = {}, k = isgAddr(l.streetAddress).name, x;
        for (x in l) c[x] = l[x];
        c.secondaryType = (l.secondaryType || '') + ' ' + (l.primaryType || ''); /* the Northwest Wisconsin MLS sends Other Types as the type */
        if (k) (by[k] = by[k] || []).push(c);
      });
      Object.keys(by).forEach(function (k) {
        var g = by[k].sort(function (a, b) { return live(a) - live(b); });
        if (g.length < 2) return;
        g.forEach(function (l) { if (!gone[l.id]) isgTwins(l, g).forEach(function (t) { gone[t.id] = 1; }); });
      });
      return list.filter(function (l) { return !gone[l.id]; });
    } catch (e) { return list; }
  };
})();
