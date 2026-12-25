/* The one switch between a page's own map and its Area Map, for lake and subdivision pages alike, so change the look and timing here and nowhere else.
   On a computer (Alex 2026-12-24: "can we begin by fading to or from eeeeee so the map element doesnt hand out off to the side while the rest shirinks and grows?"):
   the open map first fades to its plain ground, the plain sheet then grows or shrinks by itself, and the other map fades in as the sheet settles. The steps run into
   each other with no pause between them, and the page's words step out before the sheet passes over them. No map is in view while a size visibly changes. On a phone nothing changes size and one map fades into the other.
   The two words never move; one line glides from word to word.
   o: hm the map's box, row the row it opens across, tabs and on the two words, area what isgAreaMap needs, and what differs by page:
   face (the element whose contents are the page's map; it carries the ground color itself), large (gives the page's map grown over the top, once there is one: see isgLakeBig),
   ground (the color the page's map stands on), grow (ease the page below down when the row is short), marks (false when the page marks its own words on phones),
   enter and leave (what else a phone page does when the area map comes and when it has gone) */
function isgMapSwitch(o) {
  var hm = o.hm, row = o.row, tabs = o.tabs, on = o.on, big = matchMedia('(min-width: 992px)'), turn = 0, since = 0, ripe = null, me = {};
  function mark(i) { [].forEach.call(on, function (b, j) { b.classList.toggle('is-on', i === j); b.setAttribute('aria-pressed', i === j); }); slide(); }
  function slide() { var b = tabs.querySelector('.is-on') || on[0]; if (!b.offsetWidth) return; tabs.style.setProperty('--x', b.offsetLeft + 'px'); tabs.style.setProperty('--w', b.offsetWidth + 'px'); tabs.classList.add('is-slide'); }
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, face = o.face || hm, FADE = calm ? 0 : 160, GROW = calm ? 0 : 560, NEAR = calm ? 0 : 400, late = 0, large = null, back = -1;
  function swap(out) { hm.classList.toggle('is-thin', out); row.classList.toggle('is-area', out); }
  /* everything else that stands in the row */
  function words(out) {
    for (var n = hm; n && n !== row; n = n.parentElement) [].forEach.call(n.parentElement.children, function (k) {
      if (k === n || k.contains(tabs) || k.localName === 'style' || /(^| )isg-(amap|lb)/.test(k.className)) return;
      k.classList.add('isg-mwords'); k.classList.toggle('is-out', out);
    });
  }
  function thin(t) { if (t === turn) swap(true); }
  function flat(yes) { face.classList.add('isg-mease'); face.classList.toggle('isg-mflat', yes); }
  function veil() { var t = ++turn, wide = big.matches; clearTimeout(late); since = Date.now(); ripe = null; swap(false); hm.classList.remove('is-back'); hm.classList.add('is-veil'); tabs.classList.add('is-over'); setTimeout(function () { thin(t); }, wide ? 1600 : 1400); }
  function drawn() { if (ripe === turn || !hm.classList.contains('is-veil')) return; var t = ripe = turn; setTimeout(function () { thin(t); }, Math.max(0, (big.matches ? FADE + NEAR : 480) - (Date.now() - since))); }
  function bare() { turn++; words(false); swap(false); hm.classList.remove('is-veil', 'is-back', 'is-gone'); face.classList.remove('isg-mease', 'isg-mflat'); tabs.classList.remove('is-over'); }
  /* the panel is back on the map's own place, plain on plain: the page's map takes over there and fades in */
  function home() {
    if (back === turn) return;
    if (!hm.classList.contains('is-gone') && !face.classList.contains('isg-mflat')) return bare();
    var t = back = ++turn; hm.classList.remove('is-gone'); face.offsetWidth; flat(false); late = setTimeout(function () { if (t === turn) bare(); }, calm ? 0 : 420);
  }
  function out() { hm.classList.remove('isg-cmarea'); if (o.leave) o.leave(); bare(); }
  var area = isgAreaMap(hm, Object.assign({ tabs: tabs, ground: o.ground, grow: o.grow, drawn: drawn, gone: home, near: home, fade: FADE, veiled: function () { return hm.classList.contains('is-veil') && !hm.classList.contains('is-thin'); } }, o.area),
    function () { if (hm.classList.contains('isg-cmarea')) { mark(0); return out(); } turn++; if (large) large.finish(); swap(false); words(false); mark(0); on[0].focus({ preventScroll: true }); });
  on[1].addEventListener('click', function (e) {
    /* on a computer it opens across the row; on a phone the two trade places in one box */
    if (big.matches) {
      e.stopImmediatePropagation(); if (on[1].classList.contains('is-on')) return; veil(); flat(true); words(true); mark(1);
      var t = turn, tall = (large = o.large && o.large()) && large.open();
      area.open(tall);
      if (tall) large.leave(FADE, GROW, function () { if (t === turn) hm.classList.add('is-gone'); });
      else setTimeout(function () { if (t === turn) hm.classList.add('is-gone'); }, FADE + 70);
    }
    else if (!hm.classList.contains('isg-cmarea')) { veil(); var t = turn; if (o.marks !== false) mark(1); setTimeout(function () { if (t !== turn) return; if (o.enter) o.enter(); area.open(); slide(); }, 60); }
  }, true);
  on[0].addEventListener('click', function () {
    area.close(); if (big.matches) return;
    if (!hm.classList.contains('isg-cmarea')) { if (o.marks !== false && hm.classList.contains('is-veil')) { mark(0); bare(); } return; }
    var t = ++turn; if (o.marks !== false) mark(0); hm.classList.add('is-veil', 'is-thin', 'is-back'); hm.offsetWidth; hm.classList.remove('is-thin'); setTimeout(slide, 0);
    setTimeout(function () { hm.classList.remove('is-back'); if (t === turn) out(); }, 260);
  });
  slide(); if (window.ResizeObserver) new ResizeObserver(slide).observe(tabs);
  me.slide = slide; me.mark = mark; return me;
}
