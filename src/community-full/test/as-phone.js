/* Shows a subdivision page's map as a 412 wide phone has it, on the real page in a computer's window, with a build that is not live. Load it as a script once the page's own map stands;
   data-bar and data-map name the two built files beside it in js/. The homes are the page's own, handed over with no new request. The page around the map stays a computer's. */
(function () {
  var W = window, D = document, me = D.currentScript, root = me.src.replace(/src[/]community-full.*$/, 'js/'), w = 412, h = 855, real = W.matchMedia.bind(W), ask = W.fetch.bind(W);
  var hm = D.querySelector('.isg-cmhost').parentNode, live = [];
  W.ISG_COMMUNITY.lots.forEach(function (o) { (o.all || []).forEach(function (x) { if (live.indexOf(x) < 0) live.push(x); }); });
  W.fetch = function (u) { return /admin-ajax/.test(u) ? Promise.resolve(new Response(JSON.stringify({ data: { listings: /all-listing$/.test(u) ? live : [] } }))) : ask.apply(null, arguments); };
  W.matchMedia = function (q) {
    var ok = q.split(',').some(function (p) { return p.split(' and ').every(function (c) { var m = c.match(/(min|max)-(width|height): ?([0-9.]+)px/); if (m) { var v = m[2] === 'width' ? w : h; return m[1] === 'min' ? v >= +m[3] : v <= +m[3]; } return /hover: none|coarse/.test(c) || !/hover: hover|pointer: fine/.test(c) && real(c.trim()).matches; }); });
    return { matches: ok, media: q, addEventListener: function () {}, removeEventListener: function () {}, addListener: function () {}, removeListener: function () {} };
  };
  Object.defineProperty(W, 'innerWidth', { value: w, configurable: true });
  D.querySelectorAll('.isg-cmhost,.isg-cmtabs,#isg-community-css,#isg-mapbar-css').forEach(function (e) { e.remove(); }); hm.classList.remove('isg-cmon', 'isg-cmin'); delete W.isgMapBar; delete W.isgMapDesk;
  hm.style.cssText += ';width:382px!important;height:410px!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important';
  /* a phone's own style rules, taken out of their width question */
  function phoned(e) { e.textContent = e.textContent.replace(/@media ([^{]+)[{]/g, function (all, q) { return /width|hover|height/.test(q) ? '@media ' + (W.matchMedia(q).matches ? 'all' : 'not all') + '{' : all; }); }
  new MutationObserver(function (l) { l.forEach(function (m) { m.addedNodes.forEach(function (e) { if (/^isg-(community|mapbar)-css$/.test(e.id)) phoned(e); }); }); }).observe(D.head, { childList: true });
  var r = hm.getBoundingClientRect(), st = D.createElement('style'); st.textContent = '.cmf.is-on.is-phone{left:' + (r.left - 15) + 'px!important;width:' + w + 'px!important;height:' + h + 'px!important}'; D.head.appendChild(st);
  function put(name) { var s = D.createElement('script'); s.src = root + name; D.head.appendChild(s); return s; }
  put(me.dataset.bar).onload = function () { put(me.dataset.map); };
})();
