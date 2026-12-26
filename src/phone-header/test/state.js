/* Run in the page after the wait (wk.js --after): what the phone header ended up as, in plain numbers, so the stored
   block and a new one can be compared line by line. Works on both. */
var R = {};
var WI = /^[/]wi[/]?$/.test(location.pathname);
function r2(v) { return Math.round(v * 100) / 100; }
function parts() {
  if (WI) { var wt = document.querySelector('.isg-wi-head h1.isg-wi-title'), wx = document.querySelector('.isg-wi-head .isg-wi-intro'); return wt && wx ? { x: wx, k: null, t: wt, h1: wt, kt: null } : null; }
  var x = document.querySelector('#isg-sec-hero .widget_15l60fd5esio'); if (!x) return null;
  var col = x.parentNode, k = null, t = null, c = col.children;
  for (var i = 0; i < c.length; i++) { if (c[i].querySelector('h1')) t = c[i]; }
  if (!t) return null;
  if (c[0] && c[0] !== t && c[0].querySelector('.isg-kicker')) k = c[0];
  return { x: x, k: k, t: t, h1: t.querySelector('h1'), kt: k && k.querySelector('.isg-kicker'), col: col };
}
function el(e) {
  if (!e) return null;
  var c = getComputedStyle(e), b = e.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(e); var tb = rg.getBoundingClientRect();
  return { fs: c.fontSize, fw: c.fontWeight, ls: c.letterSpacing, ws: c.whiteSpace, lh: c.lineHeight, mt: c.marginTop, ml: c.marginLeft, mb: c.marginBottom, pt: c.paddingTop,
    x: r2(b.left), y: r2(b.top + scrollY), w: r2(b.width), h: r2(b.height), tw: r2(tb.width), th: r2(tb.height), text: (e.textContent || '').trim().slice(0, 60) };
}
function snap() {
  var P = parts(), o = {};
  if (!P) return { none: 1 };
  o.k = el(P.k); o.t = el(P.t); o.x = el(P.x); o.kt = el(P.kt); o.h1 = el(P.h1); o.nx = el(P.t.nextElementSibling);
  var sq = document.querySelector('.isg-aph-sq');
  o.sq = sq ? { w: sq.style.width, h: sq.style.height, l: sq.style.left, t: sq.style.top, tr: sq.style.transform, ml: sq.firstChild && sq.firstChild.style.marginLeft } : null;
  var st = window.ISG_APH && window.ISG_APH.st;
  o.st = st ? { ok: st.ok, s: st.s, S: st.S, T: r2(st.T), wb: st.wb, th: r2(st.th), v: st.v } : null;
  var hd = document.querySelector('header .sp-header');
  o.wb = hd ? hd.style.getPropertyValue('--isg-aph-wb') : null;
  var sb = document.querySelector('#isg-sec-hero .isg-stats');
  if (sb) { var cell = sb.querySelector('.isg-x>*'); o.stats = { cls: sb.className.split(/\s+/).filter(function (c) { return !/^isg-p-|-c$/.test(c); }).sort().join(' '), mt: sb.style.marginTop, mb: sb.style.marginBottom, box: el(sb), pad: cell ? getComputedStyle(cell).padding : null }; }
  var ph = document.querySelector('#isg-sec-hero .isg-aph-pho'), hm = document.querySelector('.isg-aph-hm'), bt = document.querySelector('#isg-sec-hero .isg-afb');
  o.pho = ph ? { box: el(ph), h: ph.style.height, mt: ph.style.marginTop, mb: ph.style.marginBottom } : null;
  o.hm = hm ? { box: el(hm), h: hm.style.height } : null;
  o.bt = bt ? el(bt) : null;
  if (P.col) { var cs = P.col.style, vv = {}; ['fs', 'lh', 'tm', 'xm', 'pg', 'sp', 'kp', 'bh', 'bg'].forEach(function (n) { vv[n] = cs.getPropertyValue('--isg-' + n); }); o.fold = vv; o.colcls = P.col.className.split(/\s+/).sort().join(' '); }
  o.html = document.documentElement.className.split(/\s+/).filter(function (c) { return /isg-aph|isg-af|isg-ready|isg-area-hold/.test(c); }).sort().join(' ');
  var dyn = document.getElementById('isg-aph-dyn');
  o.rules = dyn ? dyn.textContent.replace(/-c([{ .])/g, '$1').replace(/isg-aph-cp /, 'isg-aph-st ').split('}').filter(Boolean).map(function (s) { return s.replace('@media (max-width:767px){', ''); }).sort() : null;
  o.docH = document.documentElement.scrollHeight; o.scrollY = scrollY;
  return o;
}
R.win = [innerWidth, innerHeight, document.documentElement.clientWidth];
R.first = snap();
R.n0 = window.ISG_APH && window.ISG_APH.n || null;
R.sw0 = window.__Q && window.__Q.swN;
R.log = (window.__aphLog || []).map(function (e) { var a = e.had.split('|'), b = e.now.split('|'), d = []; for (var i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d.push(i + ':' + String(a[i]).slice(0, 14) + '>' + String(b[i]).slice(0, 14)); return { t: e.t, force: e.force, pass: e.pass, diff: e.had ? d.slice(0, 8) : 'first', who: e.who.replace(/https?:[/][/][^ )]*[/]/g, '').slice(0, 160) }; });
/* one more pass, timed, forced on a block that can be forced; the result must not move */
var t0 = performance.now();
try { window.ISG_APH.lay(true); } catch (e) { R.layError = String(e); }
R.passMs = r2(performance.now() - t0);
R.again = snap();
R.same = JSON.stringify(R.first) === JSON.stringify(R.again);
R.sw1 = window.__Q && window.__Q.swN;
/* plain calls, as other scripts make them: 20 on a block that counts its passes; one on the stored block, where each is a whole pass */
var t1 = performance.now(), calls = R.n0 ? 20 : 1;
for (var i = 0; i < calls; i++) { try { window.ISG_APH.lay(); } catch (e) {} }
R.plain20Ms = r2((performance.now() - t1) * 20 / calls);
R.n1 = window.ISG_APH && window.ISG_APH.n || null;
R.sw2 = window.__Q && window.__Q.swN;
R.q = window.__Q ? { beat: window.__Q.beat, blocked: Math.round(window.__Q.blocked), longest: Math.round(window.__Q.longest), classes: window.__Q.classes } : null;
return R;
