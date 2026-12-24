/* ISG: one card per home. The same home entered in two MLSs comes back from the feed as two listings; this keeps one.
   ISG_ONE(list) returns the list in its own order without the extra copies. Nothing in a listing is changed. If a pair is not
   certain (see match.js) both stay. No backslashes: the northernwi.realestate script boxes strip them. */
var ISG_OURS = ['147043864', '113728', 'ADEMPSEY', '43455', '218725', 'LSAADempsey', 'DAVSHA', '498503020', '113958', 'LSAgsmith931'];

/* Which copy stays: ours, then the one a real member entered, then the one already under contract (the fresher status),
   then the fuller one, then the lower id, so every page and every visit keeps the same copy. */
function isgRank(l) {
  var ours = [l.agentId, l.coAgentId].some(function (a) { return ISG_OURS.indexOf(String(a)) >= 0; });
  var member = !/non-?member/i.test((l.agentName || '') + ' ' + (l.agentOrganizationName || ''));
  var open = /^(|active|new|coming soon.*|price change.*|back on market.*|reactivated)$/i.test(String(l.listingStatus || '').trim());
  var full = [l.sqft, l.bedrooms, l.bathrooms, l.lotSize, l.latitude].filter(function (v) { return Math.abs(Number(v)) > 0 && Number(v) !== -1; }).length + (l.previewPicture ? 3 : 0);
  return [ours ? 0 : 1, member ? 0 : 1, open ? 1 : 0, -full, Number(l.id) || 0];
}
function isgBetter(a, b) {
  var p = isgRank(a), q = isgRank(b), i;
  for (i = 0; i < p.length; i++) if (p[i] !== q[i]) return p[i] < q[i];
  return true;
}
function isgSold(l) { return l.__sold || Number(l.soldPrice) > 0 || /sold|closed/i.test(String(l.listingStatus || '')); }

/* Pairs [i, j] of positions that are one home. A sold copy pairs only with a sale of the same month: a home resold later is a second sale. */
function isgPairs(list) {
  var by = {}, pairs = [];
  var facts = list.map(function (l, i) { var f = isgFacts(l); f.i = i; f.sold = isgSold(l); f.day = Date.parse(String(l.soldDateStr || '').slice(0, 10)) || 0; (by[f.zip] = by[f.zip] || []).push(f); return f; });
  var fits = function (a, b) { return a.id !== b.id && a.sold === b.sold && (!a.sold || (a.day && b.day && Math.abs(a.day - b.day) <= 31 * 864e5)) && isgSame(a, b); };
  var twins = {}, twinsOf = function (f) {
    if (!twins[f.i]) {
      /* only the homes that match, and this one's neighbors that match them too, can settle it */
      var same = by[f.zip].filter(function (g) { return g.sold === f.sold && isgSame(f, g); });
      var near = by[f.zip].filter(function (g) { return same.indexOf(g) >= 0 || (g.sold === f.sold && g.mls === f.mls && same.some(function (h) { return isgSame(g, h); })); }).map(function (g) { return list[g.i]; });
      twins[f.i] = isgTwins(list[f.i], near).map(function (l) { return list.indexOf(l); });
    }
    return twins[f.i];
  };
  Object.keys(by).forEach(function (z) {
    if (!z) return;
    by[z].forEach(function (a, n) {
      by[z].slice(n + 1).forEach(function (b) {
        if (fits(a, b) && twinsOf(a).indexOf(b.i) >= 0 && twinsOf(b).indexOf(a.i) >= 0) pairs.push([a.i, b.i]);
      });
    });
  });
  return pairs;
}

function ISG_ONE(list) {
  try {
    var seen = {}, all = list.filter(function (l) { var k = l && l.id; if (k == null) return true; if (seen[k]) return false; seen[k] = 1; return true; });
    var drop = {};
    isgPairs(all).forEach(function (p) {
      if (drop[p[0]] || drop[p[1]]) return;
      drop[isgBetter(all[p[0]], all[p[1]]) ? p[1] : p[0]] = 1;
    });
    return all.filter(function (l, i) { return !drop[i]; });
  } catch (e) { return list; }
}
