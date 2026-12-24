/* ISG: one card per home on the search page. Lofty draws that page twelve homes at a time and counts them on its own server, so this works
   only from the homes the visitor has already been sent: a copy is hidden when the other one is on this page or was on an earlier page of
   the same search. It asks the site for nothing, and never hides a home whose other copy the visitor has not been shown.
   The number of results and the page buttons are Lofty's and keep counting both copies. */
(function () {
  if (!/^[/]listing[/]?$/.test(location.pathname)) return;
  var css = document.createElement('style'); css.id = 'isg-one-css'; css.textContent = '.lofty-house-item.isg-one-off{display:none !important}'; document.head.appendChild(css);
  var key = null, kept = {}, off = {}, timer = 0, first = 0;
  function idOf(card) {
    var a = card.querySelector('a[href*="/listing-detail/"]'), m = a && String(a.getAttribute('href')).match(/detail[/]([0-9]+)/);
    return m ? m[1] : null;
  }
  function run() {
    timer = 0;
    var q = new URLSearchParams(location.search), now = ['condition', 'listingSort', 'listingType', 'status'].map(function (k) { return q.get(k) || ''; }).join('|');
    if (now !== key) { key = now; kept = {}; off = {}; first = Date.now(); }
    var data = window.__ISG_LST || {}, cards = [].slice.call(document.querySelectorAll('.lofty-house-item')), ids = cards.map(idOf);
    if (ids.some(function (i) { return i && !data[i]; }) && Date.now() - first < 4000) { later(400); return; }
    var fresh = ids.filter(function (i) { return i && data[i] && !kept[i] && !off[i]; }).map(function (i) { return data[i]; });
    if (fresh.length) {
      var old = Object.keys(kept).map(function (i) { return kept[i]; });
      var all = old.concat(fresh), gone = {};
      isgPairs(all).forEach(function (p) {
        var a = p[0], b = p[1]; if (gone[a] || gone[b]) return;
        /* the copy already shown stays, whatever its rank */
        if (a < old.length && b < old.length) return;
        gone[a < old.length || (b >= old.length && isgBetter(all[a], all[b])) ? b : a] = 1;
      });
      all.forEach(function (l, i) { if (gone[i]) off[l.id] = 1; else kept[l.id] = l; });
    }
    /* Lofty reuses card elements between pages, so every card is set again each time */
    cards.forEach(function (c, i) { var hide = !!off[ids[i]]; if (c.classList.contains('isg-one-off') !== hide) c.classList.toggle('isg-one-off', hide); });
  }
  function later(ms) { if (!timer) timer = setTimeout(function () { try { run(); } catch (e) { timer = 0; } }, ms); }
  new MutationObserver(function () { later(60); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  later(0);
})();
