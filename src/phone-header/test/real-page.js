/* Try the new phone header block on a real page that is already open at phone size, without saving anything.
   Run in the page after it has settled (15 s or more after a normal load), with window.__aphNew holding the new block's text:
     __T.swap()   records the header as the stored block left it (A), takes the stored block's two style elements out,
                  runs the new block, and 13.5 s later records the header again (B)
     __T.check()  compares A and B, then: one forced pass, 30 plain calls, five resize events at the same width,
                  a forced pass asked for while scrolled down (the 2026-12-25 block holds it and makes it at the top) and the way back up;
                  each must leave the header as B
     __T.sum()    the result so far, short
   Nothing is sent anywhere. The stored block's own resize listener stays on the page, so do not change the window width here;
   widths are tried on stored copies (battery.js). */
(function () {
  var T = window.__T = { t0: Date.now() };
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
    if (sb) { var cell = sb.querySelector('.isg-x>*'); o.stats = { cls: sb.className.split(/\s+/).filter(function (c) { return c && !/^isg-p-|-c$/.test(c); }).sort().join(' '), mt: sb.style.marginTop, mb: sb.style.marginBottom, box: el(sb), pad: cell ? getComputedStyle(cell).padding : null }; }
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
  function num(v) { return (typeof v === 'string' && /^-?[0-9.]+px$/.test(v)) ? parseFloat(v) : v; }
  function diff(a, b, noScroll) {
    var out = [];
    (function walk(x, y, p) {
      if (x && y && typeof x === 'object' && typeof y === 'object') { var ks = {}, k; for (k in x) ks[k] = 1; for (k in y) ks[k] = 1; for (k in ks) walk(x[k], y[k], p + '.' + k); return; }
      var m = num(x), n = num(y);
      if (typeof m === 'number' && typeof n === 'number') { if (Math.abs(m - n) > 0.02) out.push(p + ': ' + x + ' -> ' + y); return; }
      if (JSON.stringify(x) !== JSON.stringify(y)) out.push(p + ': ' + JSON.stringify(x) + ' -> ' + JSON.stringify(y));
    })(a, b, 's');
    if (noScroll) out = out.filter(function (x) { return !/^s[.](scrollY|html|sq[.]tr)\b/.test(x); });
    return out;
  }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) { h = ((h << 5) + h) ^ s.charCodeAt(i); h = h >>> 0; } return h.toString(16); }
  function n() { return window.ISG_APH && window.ISG_APH.n ? JSON.stringify(window.ISG_APH.n) : 'stored block'; }
  function due() { var s = window.ISG_APH && window.ISG_APH.st; return s ? (s.due || 0) : null; }
  T.snap = snap; T.diff = diff;
  T.swap = function () {
    if (T.A) return 'already swapped';
    var src = window.__aphNew || '';
    if (!src) return 'no new block text';
    T.A = snap(); T.wasStored = !(window.ISG_APH && window.ISG_APH.n);
    var od = document.getElementById('isg-aph-dyn'), oc = document.getElementById('isg-aph-css');
    T.oldRules = od ? od.textContent.length : -1;
    if (od) od.parentNode.removeChild(od); if (oc) oc.parentNode.removeChild(oc);
    /* A development page: the stored block has moved the page's own map up between the text and the buttons and remembers
       where it came from only inside itself. A block swapped into the open page would not know the map was moved, would
       never put it back or size it, and the text beside it would be fitted around a map nobody owns (seen on Bolder Pointe:
       text 17px/1.5 against the stored 16px/1.6). So hand the map back to its place first, the way the stored block does
       before each pass; its mark is the comment node "isg-aph-hm". */
    T.mapBack = (function () {
      var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT), c, marks = [];
      while ((c = tw.nextNode())) if (c.data === 'isg-aph-hm') marks.push(c);
      if (marks.length !== 1 || !marks[0].__el) return marks.length ? 'mark without a map' : 'no moved map';
      var HM = marks[0], m = HM.__el;
      m.classList.remove('isg-aph-hm');
      if (HM.__st == null) m.removeAttribute('style'); else m.setAttribute('style', HM.__st);
      HM.parentNode.insertBefore(m, HM.nextSibling); HM.parentNode.removeChild(HM);
      return 'map handed back';
    })();
    var s = document.createElement('script'); s.textContent = src; document.head.appendChild(s);
    T.swapAt = Date.now();
    T.hb = { n: 0, max: 0, over: 0, last: performance.now() };
    setInterval(function () { var t = performance.now(), g = t - T.hb.last; T.hb.last = t; T.hb.n++; if (g > T.hb.max) T.hb.max = g; if (g > 300) T.hb.over++; }, 100);
    setTimeout(function () { T.B = snap(); T.nB = n(); T.dAB = diff(T.A, T.B); }, 13500);
    return { page: location.pathname, win: [innerWidth, innerHeight, document.documentElement.clientWidth], hidden: document.hidden, wasStored: T.wasStored, oldRules: T.oldRules, newHash: hash(src), newLen: src.length,
      A: T.A.none ? 'no header parts' : { k: T.A.kt && T.A.kt.fs, t: T.A.h1 && (T.A.h1.fs + '/' + T.A.h1.fw), lines: T.A.h1 && Math.round(T.A.h1.h / parseFloat(T.A.h1.lh)), rules: T.A.rules, pho: T.A.pho && T.A.pho.h, stats: T.A.stats && T.A.stats.cls, hm: T.A.hm && T.A.hm.h, html: T.A.html } };
  };
  T.check = function () {
    if (!T.B) return 'B not taken yet';
    if (T.o) return 'already checked';
    var o = T.o = { dAB: T.dAB, nB: T.nB }, t, i;
    t = performance.now(); try { window.ISG_APH.lay(true); } catch (e) { o.err1 = String(e); } o.forcedMs = r2(performance.now() - t); o.dForced = diff(T.B, snap());
    t = performance.now(); for (i = 0; i < 30; i++) { try { window.ISG_APH.lay(); } catch (e) { o.err2 = String(e); } } o.plain30Ms = r2(performance.now() - t); o.nPlain = n(); o.dPlain = diff(T.B, snap());
    for (i = 0; i < 5; i++) window.dispatchEvent(new Event('resize'));
    setTimeout(function () {
      o.nResize = n(); o.dResize = diff(T.B, snap());
      window.scrollTo({ top: 600, left: 0, behavior: 'instant' });
      setTimeout(function () {
        o.scrolledTo = window.scrollY;
        try { window.ISG_APH.lay(true); } catch (e) { o.err3 = String(e); }
        o.scrollAfterPass = window.scrollY; o.nHeld = n(); o.dueHeld = due(); o.dHeld = diff(T.B, snap(), 1);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        setTimeout(function () { o.nTop = n(); o.dueTop = due(); try { window.ISG_APH.lay(); } catch (e) {} o.nScroll = n(); o.dueEnd = due(); o.dScroll = diff(T.B, snap()); o.done = 1; o.doneAt = Date.now(); }, 1300);
      }, 1300);
    }, 2600);
    return 'started';
  };
  /* a minute or more after the swap: is the page still alive, does it scroll, what would a tap hit, has the header moved */
  T.late = function () {
    var o = { page: location.pathname, sinceSwapS: Math.round((Date.now() - T.swapAt) / 1000), n: n(), hb: T.hb && { beats: T.hb.n, maxGapMs: Math.round(T.hb.max), over300: T.hb.over }, docH: document.documentElement.scrollHeight };
    window.scrollTo({ top: 700, left: 0, behavior: 'instant' }); o.scrolledTo = window.scrollY;
    o.hit = [[187, 200], [187, 420], [187, 640]].map(function (p) { var e = document.elementFromPoint(p[0], p[1]); return e ? (e.tagName + '.' + String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className).split(/[ ]+/).slice(0, 2).join('.')) : 'none'; });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); o.backTo = window.scrollY;
    try { window.ISG_APH.lay(); } catch (e) { o.err = String(e); }
    var d = diff(T.B, snap()); o.header = d.length ? d.length + ' DIFFER: ' + d.slice(0, 10).join(' ; ') : 'same'; o.nAfter = n();
    return o;
  };
  /* scroll-back test, driven from outside: T.sb(1) scrolls down and marks; the screen is then made 56px taller by the tool; T.sb(2) calls the fit
     and goes back to the top; T.sb(3), a moment later, compares with B; the screen is then put back; T.sb(4) compares again */
  T.sb = function (step) {
    var q = T.q = T.q || {};
    if (step === 1) { window.scrollTo({ top: 600, left: 0, behavior: 'instant' }); q.y1 = window.scrollY; q.h1 = [innerHeight, document.documentElement.clientHeight, window.visualViewport ? Math.round(window.visualViewport.height) : null]; return q; }
    if (step === 2) { q.h2 = [innerHeight, document.documentElement.clientHeight, window.visualViewport ? Math.round(window.visualViewport.height) : null]; try { window.ISG_APH.lay(); window.ISG_APH.lay(true); } catch (e) { q.err = String(e); } q.n2 = n(); q.due2 = due(); q.d2 = diff(T.B, snap(), 1); window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); return { h1: q.h1, h2: q.h2, n: q.n2, due: q.due2, whileScrolled: q.d2.length ? q.d2.length + ' DIFFER: ' + q.d2.slice(0, 8).join(' ; ') : 'same' }; }
    var d = diff(T.B, snap());
    return { step: step, y: window.scrollY, h: [innerHeight, document.documentElement.clientHeight], n: n(), due: due(), header: d.length ? d.length + ' DIFFER: ' + d.slice(0, 10).join(' ; ') : 'same' };
  };
  T.sum = function () {
    var o = T.o || {}, f = function (d) { return d ? (d.length ? d.length + ' DIFFER: ' + d.slice(0, 10).join(' ; ') : 'same') : 'not yet'; };
    return { page: location.pathname, sinceSwapS: T.swapAt ? Math.round((Date.now() - T.swapAt) / 1000) : null, AvsB: f(T.dAB), nB: T.nB, forcedMs: o.forcedMs, afterForced: f(o.dForced), plain30Ms: o.plain30Ms, nPlain: o.nPlain, afterPlain: f(o.dPlain),
      nResize: o.nResize, afterResize: f(o.dResize), scrolledTo: o.scrolledTo, scrollAfterPass: o.scrollAfterPass, nHeld: o.nHeld, dueHeld: o.dueHeld, whileScrolled: f(o.dHeld), nTop: o.nTop, dueTop: o.dueTop, dueEnd: o.dueEnd, nScroll: o.nScroll, afterScroll: f(o.dScroll), done: o.done || 0, nNow: n(), errs: [o.err1, o.err2, o.err3].filter(Boolean) };
  };
})();
