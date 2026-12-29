/* One property, one set of keys, in the data file and on the page. Needs isgAddr from addr.js. No backslashes. */
function isgTourKeys(street, city, zip, mls) {
  var a = isgAddr(street), out = [], tail = [String(zip || '').slice(0, 5), String(city || '').toUpperCase().replace(/[^A-Z]/g, '')];
  /* '10 Acres Denver Rd' has no house number: only its MLS number counts */
  if (a.num && a.name && !/^(ACRES?|AC)( |$)/.test(a.name) && !/[0-9] *(acres?|ac)( |$)/i.test(String(street))) tail.forEach(function (t) { if (t) out.push({ k: isgTourHash(['a', a.num, a.name, a.unit, a.lot, t].join('|')), t: a.type, d: a.dir.join(''), n: /^[0-9]/.test(a.name) }); });
  var n = String(mls || '').replace(/[^0-9]/g, '');
  if (n.length > 4 && tail[0]) out.push({ k: isgTourHash(['m', n, tail[0]].join('|')), t: '', d: '' });
  return out;
}
function isgTourHash(s) { /* cyrb53 */
  var a = 0xdeadbeef, b = 0x41c6ce57, i, c;
  for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
/* map: key -> list of [agents, street type, directions]. Two streets that share a number and a name are told apart by type and direction. */
function isgTourFind(map, keys) {
  var got = '';
  keys.forEach(function (q) { (map[q.k] || []).forEach(function (v) {
    if (v[1] && q.t && v[1] !== q.t) return;
    if (q.n && v[1] && q.t && !v[2] !== !q.d) return; /* 13th Ave could be East or West: then only the MLS number counts */
    if (v[2] && q.d && !v[2].split('').some(function (x) { return q.d.indexOf(x) >= 0; })) return;
    v[0].split('').forEach(function (x) { if (got.indexOf(x) < 0) got += x; });
  }); });
  return got;
}
