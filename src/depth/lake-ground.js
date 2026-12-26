/* What makes a detailed map (Chippewa Flowage, Turtle-Flambeau) heavy to move is its ground: thousands of shore points, shaded depths and dashed lines, painted
   anew for every step of a drag or zoom (Alex 2026-12-26: "its laggy as fuck"). So the large map keeps a finished picture of the ground under itself, a third of
   a frame wider on every side. While the map moves, that picture is only shifted and scaled, which the graphics chip does, and the map itself draws just its names and
   signs; the moment it stands, the real ground is back, sharp. Nothing is left out of either. */
function isgGround(svg) {
  var box = svg.parentNode, pic = null, base = null, on = false, end = 0, late = 0, me = {}, M = .3;
  var LETTERS = 'text,g.isg-wb,.isg-wbg,.isg-wnm,.isg-wnew,.isg-wgone,.isg-wtie,g.isg-wcn';
  function lettered(e) { return e.matches(LETTERS) || !!e.querySelector(LETTERS); }
  function ground(e) { return !/^(defs|clipPath|mask|style|title|pattern)$/.test(e.localName) && !lettered(e); }
  function frame(v) {
    base = v.slice(0, 4); pic.setAttribute('viewBox', [v[0] - v[2] * M, v[1] - v[3] * M, v[2] * (1 + 2 * M), v[3] * (1 + 2 * M)].map(function (n) { return n.toFixed(2); }).join(' ')); pic.style.transform = 'none';
  }
  /* the part of the ground the picture holds. It is drawn afresh before a zoom has stretched it enough to look soft (Alex turned that down on /wi/);
     one turn of the wheel is over in a fifth of a second, so it may stretch further than a pinch, which can be held */
  function holds(v, quick) {
    var k = base[2] / v[2];
    return k < (quick ? 1.75 : 1.35) && k > .7 && v[0] >= base[0] - base[2] * M && v[1] >= base[1] - base[3] * M && v[0] + v[2] <= base[0] + base[2] * (1 + M) && v[1] + v[3] <= base[1] + base[3] * (1 + M);
  }
  function still() { clearTimeout(end); end = 0; if (on) { on = isgSteps.easy = false; box.classList.remove('is-glide'); } }
  /* the map stands at v: a new picture, once the names and numbers have come in */
  me.take = function (v) {
    clearTimeout(late); late = setTimeout(function () {
      if (on) return me.take(v);
      var n = svg.cloneNode(false), ids = {}; n.removeAttribute('role'); n.removeAttribute('aria-label'); n.setAttribute('aria-hidden', 'true'); n.setAttribute('class', 'isg-wgp');
      [].forEach.call(svg.children, function (e) {
        /* the depths: their shading and lines are ground, the numbers in them are lettering */
        if (e.classList.contains('isg-wdl')) { var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll('g:not(.isg-wds):not(.isg-wdp)'), function (q) { q.remove(); }); n.appendChild(c); [].forEach.call(e.querySelectorAll('.isg-wds,.isg-wdp'), function (q) { q.setAttribute('data-gd', ''); }); return; }
        var g = ground(e); if (g !== e.hasAttribute('data-gd')) e.toggleAttribute('data-gd', g);
        if (g || !lettered(e)) n.appendChild(e.cloneNode(true));
      });
      [].forEach.call(n.querySelectorAll('[id]'), function (e) { ids['url(#' + e.id + ')'] = 'url(#' + e.id + '-pic)'; e.id += '-pic'; });
      [].forEach.call(n.querySelectorAll('[mask],[clip-path],[fill]'), function (e) { ['mask', 'clip-path', 'fill'].forEach(function (k) { var to = ids[e.getAttribute(k)]; if (to) e.setAttribute(k, to); }); });
      [].forEach.call(n.querySelectorAll('a'), function (e) { e.removeAttribute('href'); });
      n.style.cssText = ''; if (pic) pic.remove(); pic = n; frame(v); box.insertBefore(pic, svg);
    }, 380);
  };
  /* the map is on its way through v */
  me.go = function (v, quick) {
    if (!pic) return;
    clearTimeout(late);
    if (!holds(v, quick)) frame(v);
    var K = box.clientWidth / v[2];
    pic.style.transform = 'translate(' + ((base[0] - v[0]) * K).toFixed(2) + 'px,' + ((base[1] - v[1]) * K).toFixed(2) + 'px) scale(' + (base[2] / v[2]).toFixed(5) + ')';
    if (!on) { on = isgSteps.easy = true; box.classList.add('is-glide'); }
    clearTimeout(end); end = setTimeout(still, 160);
  };
  me.off = function () { clearTimeout(late); still(); if (pic) pic.remove(); pic = base = null; };
  return me;
}
