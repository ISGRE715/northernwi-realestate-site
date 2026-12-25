/* Home page holds still, trial (2026-12-25). Runs only at the home address ending in #steady, so Alex can try it on the tablet.
   1. The header's early colour switch no longer gives false answers to the code that measures the top photo area. Those answers made
      the page grow by about 225px (tablet) or 330px (computer) when the measuring ran after a scroll, and everything under it jumped.
   2. A height-only resize from the address bar sliding does not rebuild the review tiles.
   3. On phones the same late measuring after a scroll left the page 270px longer; the phone layout is put back at once.
   The footer half of the trial is the rootMargin line in ISG_HDRFOOT. */
(function ISG_HOMESTEADY() {
  var P = window.SVGGeometryElement && SVGGeometryElement.prototype;
  if (location.hash !== '#steady' || window.__isgSteadyHome || !P || !P.isPointInFill) { return; }
  window.__isgSteadyHome = 1;
  function start() {
    var orig = P.isPointInFill;
    if (orig.__isg) {
      var fr = document.createElement('iframe');
      fr.style.display = 'none';
      document.body.appendChild(fr);
      var FP = fr.contentWindow && fr.contentWindow.SVGGeometryElement;
      if (!FP) { return; }
      orig = FP.prototype.isPointInFill;
    }
    /* the header asks about points on the screen's top edge (1px down); nothing else does */
    function edge(el, p) {
      var s = p && el.ownerSVGElement, m = s && s.getScreenCTM();
      return !!m && Math.abs(p.x * m.b + p.y * m.d + m.f - 1) < 0.02;
    }
    var f = function (p) {
      if (window.__isgEarlyHdr && edge(this, p)) {
        if (this.classList.contains('isg-wi__sup2')) { return false; }
        if (this.closest('#isgwi-wib')) { return true; }
      }
      return orig.apply(this, arguments);
    };
    f.__isg = 1;
    P.isPointInFill = f;
    function chk() {
      var row = document.querySelector('.isg-wi.is-home .isg-hx__row'), h = document.querySelector('.sp-header');
      if (row && h) { window.__isgEarlyHdr = row.getBoundingClientRect().top <= h.getBoundingClientRect().bottom + 24; }
    }
    window.addEventListener('scroll', chk, { passive: true });
    window.addEventListener('resize', chk);
    chk();
    var w = window.innerWidth, h = window.innerHeight;
    window.addEventListener('resize', function (e) {
      var same = window.innerWidth === w && Math.abs(window.innerHeight - h) <= 170;
      if (same && e.isTrusted && navigator.maxTouchPoints > 0) { e.stopImmediatePropagation(); return; }
      w = window.innerWidth;
      h = window.innerHeight;
    }, true);
  }
  /* phones: the phone layout skips itself once the page is scrolled, even when the measuring has just undone it */
  var n = 0;
  function phone() {
    var t = window.ISG, q = window.ISG_HOMEPHONE, c = t && t.homePanelLay;
    if (!c || !c.ph || !q || !q.lay) { if (++n < 100) { setTimeout(phone, 150); } return; }
    var g = function () {
      c.apply(this, arguments);
      var e = document.querySelector('.isg-wi.is-home');
      if (e && document.documentElement.classList.contains('isg-ph') && e.style.paddingTop !== '0px') {
        q.lay.vw = 0;
        try { q.lay(); } catch (x) {}
      }
    };
    g.ph = 1;
    if (c.hx) { g.hx = c.hx; }
    t.homePanelLay = g;
  }
  phone();
  if (document.body) { start(); } else { document.addEventListener('DOMContentLoaded', start); }
})();
