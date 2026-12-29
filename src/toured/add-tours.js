/* Turns ShowingTime mail into a tours list for build-data.js. Usage: node add-tours.js mail.json out.json [today yyyy-mm-dd]
   mail.json: [{box:'alex@... | giselle@... | dave@...', subject, received (ISO), id: MLS number or null}], each agent's own mailbox only, never a shared one.
   Kept: a confirmed showing, virtual showing, preview or walk-through whose day has passed and that was not cancelled or declined afterwards.
   A moved showing gets no cancellation for its old time (found 2026-12-29). So a time is dropped when another time for the same agent and address first shows up in the mail before it starts,
   unless a feedback request came within 14 days after it. Keep the REQUEST RECEIVED, REQUEST VIEWED and FEEDBACK REQUESTED mails in mail.json for that.
   Without "YOUR" in front it is another agent's showing of our listing, so it is left out. */
var fs = require('fs'), A = process.argv, M = JSON.parse(fs.readFileSync(A[2], 'utf8'));
var TODAY = A[4] || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' });
var CONF = /^YOUR (?:(?:2ND|3RD|\dTH|VIRTUAL|AGENT PREVIEW|WALK-THROUGH) ?)*(?:SHOWING )?CONFIRMED *\| *(.+?) +(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),? (\d+)\/(\d+) (\d+:\d\d [AP]M)/i;
var CANC = /^(?:CANCELLED|DECLINED|DECLINED: RESCHEDULE REQUIRED|NEW TIME PROPOSED)[^|]*\|[^|]*Showing[^|]*\| *(.+?) *\| *\w+,? (\d+)\/(\d+) (\d+:\d\d [AP]M)/i;
var REQ = /^YOUR .*?REQUEST (?:RECEIVED|VIEWED) *\| *(.+?) +(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),? (\d+)\/(\d+) (\d+:\d\d [AP]M)/i;
var FEED = /^FEEDBACK REQUESTED *\| *(.+)$/i;
function norm(a) { return a.toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim(); }
function start(d, t) { /* Central time, summer or winter */
  var h = t.match(/(\d+):(\d+) ([AP])/i), u = Date.parse(d + 'T00:00:00Z') + ((+h[1] % 12 + (/p/i.test(h[3]) ? 12 : 0)) * 60 + +h[2]) * 6e4;
  return u + (/CDT/.test(new Date(u + 216e5).toLocaleString('en-US', { timeZone: 'America/Chicago', timeZoneName: 'short' })) ? 18e6 : 216e5);
}
function plain(s) { for (var i = 0; i < 2; i++) s = s.replace(/&#x([0-9a-f]+);/gi, function (m, h) { return String.fromCharCode(parseInt(h, 16)); }).replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(d); }).replace(/&amp;/g, '&').replace(/&quot;/g, '"'); return s.replace(/\s+/g, ' ').trim(); }
function day(rec, mo, d) { /* the mail names no year: take the one nearest to when it came */
  var r = Date.parse(rec), y = new Date(r).getUTCFullYear(), best = [y - 1, y, y + 1].map(function (x) { return Date.UTC(x, mo - 1, d); }).sort(function (a, b) { return Math.abs(a - r) - Math.abs(b - r); })[0];
  return new Date(best).toISOString().slice(0, 10);
}
var ev = {}, out = [], fed = {}, slots = {}, moved = 0;
M.forEach(function (m) {
  var ag = m.box.charAt(0).toLowerCase(), s = plain(m.subject), c = s.match(CONF), n = c ? null : s.match(CANC), x = c || n || s.match(REQ), f = s.match(FEED); if ('agd'.indexOf(ag) < 0) return;
  if (f) { var fk = ag + '|' + norm(f[1]); (fed[fk] = fed[fk] || []).push(Date.parse(m.received)); }
  if (!x) return;
  var k = [ag, norm(x[1]), day(m.received, +x[2], +x[3]), x[4]].join('|'); (ev[k] = ev[k] || []).push({ at: Date.parse(m.received), ok: !!c, no: !!n, a: x[1], id: m.id || null });
});
Object.keys(ev).forEach(function (k) {
  var p = k.split('|'), w = p[0] + '|' + p[1]; ev[k].sort(function (a, b) { return a.at - b.at; }); (slots[w] = slots[w] || []).push({ k: k, first: ev[k][0].at });
});
Object.keys(ev).forEach(function (k) {
  var p = k.split('|'), w = p[0] + '|' + p[1], ok = ev[k].filter(function (e) { return e.ok; }), l = ev[k].filter(function (e) { return e.ok || e.no; }); if (!ok.length || !l[l.length - 1].ok || p[2] >= TODAY) return;
  var st = start(p[2], p[3]), first = ev[k][0].at, fb = (fed[w] || []).some(function (t) { return t >= st && t - st < 12096e5; });
  if (!fb && slots[w].some(function (o) { return o.k !== k && o.first > first && o.first < st; })) { moved++; return; }
  out.push({ ag: p[0], a: ok[0].a, id: (ok.filter(function (e) { return e.id; })[0] || {}).id || null });
});
fs.writeFileSync(A[3], JSON.stringify(out)); console.log('tours', out.length, 'moved to another time', moved);
console.log('no house number, look up the MLS number in the mail:', out.filter(function (t) { return !t.id && !/^[NSEW]?\d+[A-Z]? /i.test(t.a) || /^\d*x{2,}|^0+ /i.test(t.a) && !t.id; }).length);
