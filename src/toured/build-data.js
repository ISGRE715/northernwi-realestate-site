/* Writes data/toured.json. Usage: node build-data.js tours.json sold.json our-sales.json old-toured.json|- out.json
   tours.json: [{ag:'a|g|d', a:'street, City, ST zip', id:MLS number or null}] made outside this repo from ShowingTime confirmations.
   The file holds hashed property keys and agent letters only: never a client, a date, a time or a plain address of a tour. */
var fs = require('fs'), vm = require('vm'), path = require('path');
['addr.js', 'keys.js'].forEach(function (f) { vm.runInThisContext(fs.readFileSync(path.join(__dirname, f), 'utf8')); });
var A = process.argv, rd = function (f) { return JSON.parse(fs.readFileSync(f, 'utf8')); };
var IDS = { a: ['147043864', 'ADEMPSEY', '43455', '218725', 'LSAADempsey'], g: ['LSAgsmith931'], d: ['DAVSHA'] };
function put(map, q, ag, day) {
  var l = map[q.k] = map[q.k] || [], h = l.filter(function (v) { return v[1] === q.t && v[2] === q.d && v[3] === day; })[0];
  if (!h) { h = ['', q.t, q.d]; if (day) h.push(day); l.push(h); }
  ag.split('').forEach(function (x) { if (h[0].indexOf(x) < 0) h[0] = (h[0] + x).split('').sort().join(''); });
}
var old = A[5] !== '-' ? rd(A[5]) : { toured: {} }, toured = old.toured, sold = {}, skip = 0;
rd(A[2]).forEach(function (t) {
  var m = t.a.match(/^(.*), *([^,]+), *([A-Za-z ]+?)[.]? *([0-9]{5})/); if (!m) { skip++; return; }
  if (!/^(WI|WISCONSIN)$/i.test(m[3])) { skip++; return; } /* only the state all of us are licensed in */
  isgTourKeys(m[1], m[2], m[4], t.id).forEach(function (q) { put(toured, q, t.ag); });
});
rd(A[3]).sales.forEach(function (s) {
  var ag = Object.keys(IDS).filter(function (k) { return [s.agentId, s.coAgentId, s.sellingAgentId, s.coSellingAgentId].some(function (i) { return IDS[k].indexOf(String(i)) >= 0; }); }).join('');
  if (ag) isgTourKeys(s.streetAddress, s.city, s.zipCode, s.mlsListingId).forEach(function (q) { put(sold, q, ag, s.soldDateStr.slice(0, 10)); });
});
var ours = {}, o = rd(A[4]); Object.keys(o).forEach(function (k) { ours[isgTourHash('s|' + k)] = o[k]; });
var srt = function (m) { var r = {}; Object.keys(m).sort().forEach(function (k) { r[k] = m[k]; }); return r; };
fs.writeFileSync(A[6], JSON.stringify({ v: 1, toured: srt(toured), sold: srt(sold), ours: srt(ours) }));
console.log('toured keys', Object.keys(toured).length, 'sold keys', Object.keys(sold).length, 'ours', Object.keys(ours).length, 'skipped', skip);
