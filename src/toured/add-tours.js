/* Turns ShowingTime mail into a tours list for build-data.js. Usage: node add-tours.js mail.json out.json [today yyyy-mm-dd]
   mail.json: [{box:'alex@... | giselle@... | dave@...', subject, received (ISO), id: MLS number or null}], each agent's own mailbox only, never a shared one.
   Kept: a confirmed showing, virtual showing, preview or walk-through whose day has passed and that was not cancelled or declined afterwards.
   Without "YOUR" in front it is another agent's showing of our listing, so it is left out. */
var fs = require('fs'), A = process.argv, M = JSON.parse(fs.readFileSync(A[2], 'utf8'));
var TODAY = A[4] || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' });
var CONF = /^YOUR (?:(?:2ND|3RD|\dTH|VIRTUAL|AGENT PREVIEW|WALK-THROUGH) ?)*(?:SHOWING )?CONFIRMED *\| *(.+?) +(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),? (\d+)\/(\d+) (\d+:\d\d [AP]M)/i;
var CANC = /^(?:CANCELLED|DECLINED|DECLINED: RESCHEDULE REQUIRED|NEW TIME PROPOSED)[^|]*\|[^|]*Showing[^|]*\| *(.+?) *\| *\w+,? (\d+)\/(\d+) (\d+:\d\d [AP]M)/i;
function plain(s) { for (var i = 0; i < 2; i++) s = s.replace(/&#x([0-9a-f]+);/gi, function (m, h) { return String.fromCharCode(parseInt(h, 16)); }).replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(d); }).replace(/&amp;/g, '&').replace(/&quot;/g, '"'); return s.replace(/\s+/g, ' ').trim(); }
function day(rec, mo, d) { /* the mail names no year: take the one nearest to when it came */
  var r = Date.parse(rec), y = new Date(r).getUTCFullYear(), best = [y - 1, y, y + 1].map(function (x) { return Date.UTC(x, mo - 1, d); }).sort(function (a, b) { return Math.abs(a - r) - Math.abs(b - r); })[0];
  return new Date(best).toISOString().slice(0, 10);
}
var ev = {}, out = [];
M.forEach(function (m) {
  var ag = m.box.charAt(0).toLowerCase(), s = plain(m.subject), c = s.match(CONF), x = c || s.match(CANC); if (!x || 'agd'.indexOf(ag) < 0) return;
  var k = [ag, x[1].toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim(), day(m.received, +x[2], +x[3]), x[4]].join('|'); (ev[k] = ev[k] || []).push({ at: Date.parse(m.received), ok: !!c, a: x[1], id: m.id || null });
});
Object.keys(ev).forEach(function (k) {
  var l = ev[k].sort(function (a, b) { return a.at - b.at; }), p = k.split('|'), ok = l.filter(function (e) { return e.ok; }); if (!ok.length || !l[l.length - 1].ok || p[2] >= TODAY) return;
  out.push({ ag: p[0], a: ok[0].a, id: (ok.filter(function (e) { return e.id; })[0] || {}).id || null });
});
fs.writeFileSync(A[3], JSON.stringify(out)); console.log('tours', out.length);
console.log('no house number, look up the MLS number in the mail:', out.filter(function (t) { return !t.id && !/^[NSEW]?\d+[A-Z]? /i.test(t.a) || /^\d*x{2,}|^0+ /i.test(t.a) && !t.id; }).length);
