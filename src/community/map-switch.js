/* The one switch between a page's own map and its Area Map, for lake and subdivision pages alike, so change the look and timing here and nowhere else.
   On a computer (Alex 2026-12-24: "can we begin by fading to or from eeeeee so the map element doesnt hand out off to the side while the rest shirinks and grows?"):
   the open map first fades to its plain ground, the plain sheet then grows or shrinks by itself, and the other map fades in as the sheet settles. The steps run into
   each other with no pause between them, and the page's words step out before the sheet passes over them. No map is in view while a size visibly changes. On a phone the Area Map only exists full screen.
   The two words never move; one line glides from word to word.
   o: hm the map's box, row the row it opens across, tabs and on the two words, area what isgAreaMap needs, and what differs by page:
   face (the element whose contents are the page's map; it carries the ground color itself), large (gives the page's map grown over the top, once there is one: see isgLakeBig),
   ground (the color the page's map stands on), grow (ease the page below down when the row is short), title (the place, for the full screen bar),
   full (a phone: opens the Area Map inside the page's own full screen map; false when that is not ready), page (a phone: opens that map from the Area Map's own full screen; false while it is not ready) */
/* the shared top bar (src/map-bar), fetched from beside this file the first time a phone needs it */
var isgBarFrom = (document.currentScript && document.currentScript.src) || '';
function isgBarFile() {
  if (window.isgMapBar || document.getElementById('isg-lbbar')) return;
  var f = document.createElement('script'); f.id = 'isg-lbbar'; f.async = true; f.src = isgBarFrom.replace(/[^/]*$/, 'isg-mapbar-0434895f.js'); document.head.appendChild(f);
}
/* THE SMALL MAP ON A PHONE only opens the full screen one: a finger anywhere on it, prices and lakes too, so the page's words "Tap for full screen" are true
   (Alex 2026-12-25: "on the lake page it says pinch to zoom. Bad, it should only say tap for full screen"). A mouse on a computer keeps every link.
   el: the small map; can(): it stands on the page and can open; go(): open it. The buttons on the map stay buttons */
function isgWholeTap(el, can, go) {
  var finger = matchMedia('(hover: none)').matches;
  function mine(e) { return e.target.closest && el.contains(e.target) && !e.target.closest('button') && can(); }
  window.addEventListener('pointerdown', function (e) { finger = e.pointerType !== 'mouse' || matchMedia('(hover: none)').matches; }, true);
  ['pointerdown', 'pointerup', 'pointerover', 'pointerenter', 'mouseover', 'mouseenter', 'mousedown', 'mouseup', 'click'].forEach(function (n) {
    window.addEventListener(n, function (e) {
      if (!finger || !mine(e)) return; e.stopPropagation(); if (n === 'mousedown' || n === 'click') e.preventDefault();
      if (n === 'click') { isgNoPrompt(el); go(); }
    }, true);
  });
}
/* the page's prompt (isg-pinch) does not come along into the full screen map */
function isgNoPrompt(el) { [].forEach.call(el.querySelectorAll('.isg-pinch'), function (p) { p.remove(); }); }
/* THE AREA MAP FULL SCREEN, on a phone, over whatever page it belongs to: the shared top bar, then the map, its names and its cards. Used by the switch below and by
   listing pages (src/listing-more/area.js). o: title; bar what else the top bar gets (the map names); gone() the screen has closed and the map is free again.
   open(then): then() runs once it stands. Back, Escape, the X and a turn to computer width all close it */
function isgAreaScreen(area, o) {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, layer = null, said = false, tries = 0, me = {};
  me.on = function () { return !!layer; };
  me.open = function (then) {
    if (layer || tries) return; if (window.isgMapBar) return build(then); isgBarFile(); tries = 100;
    (function wait() { if (window.isgMapBar) { tries = 0; return build(then); } if (--tries) setTimeout(wait, 60); else if (o.gone) o.gone(); })();
  };
  function build(then) {
    layer = document.createElement('div'); layer.className = 'isg-sec isg-areafull'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-label', 'Area map of ' + o.title);
    document.body.appendChild(layer); var stage = document.createElement('div'); stage.className = 'isg-areafull__map';
    var bar = window.isgMapBar(layer, Object.assign({ title: o.title, reset: area.reset, close: function () { me.shut(); } }, o.bar));
    layer.appendChild(stage); document.documentElement.classList.add('isg-mapfs'); history.pushState({ isgMap: 1 }, ''); said = true;
    layer.addEventListener('touchmove', function (e) { if (e.cancelable && !e.target.closest('.isg-areafs')) e.preventDefault(); }, { passive: false });
    area.into(stage, function (b) { bar.moved(b); }); if (then) then(); if (!calm) layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
    /* a second tap, or the finger that opened it, never presses something in the map that has just come up */
    if (o.guard) { var g = document.createElement('div'); g.className = 'isg-areaguard'; layer.appendChild(g); setTimeout(function () { g.remove(); }, 450); }
  }
  me.shut = function () {
    if (!layer) return; var l = layer; layer = null; if (said) { said = false; history.back(); }
    document.documentElement.classList.remove('isg-mapfs'); l.style.pointerEvents = 'none'; function end() { if (!layer) { area.out(); if (o.gone) o.gone(); } l.remove(); }
    if (calm) return end(); l.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease', fill: 'both' }); setTimeout(end, 270);
  };
  window.addEventListener('popstate', function () { if (layer) { said = false; me.shut(); } }); matchMedia('(min-width: 992px)').addEventListener('change', function () { me.shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') me.shut(); });
  return me;
}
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
  function veil() { var t = ++turn; clearTimeout(late); since = Date.now(); ripe = null; swap(false); hm.classList.remove('is-back'); hm.classList.add('is-veil'); tabs.classList.add('is-over'); setTimeout(function () { thin(t); }, 1600); }
  function drawn() { if (ripe === turn || !hm.classList.contains('is-veil')) return; var t = ripe = turn; setTimeout(function () { thin(t); }, Math.max(0, (FADE + NEAR) - (Date.now() - since))); }
  function bare() { turn++; words(false); swap(false); hm.classList.remove('is-veil', 'is-back', 'is-gone'); face.classList.remove('isg-mease', 'isg-mflat'); tabs.classList.remove('is-over'); }
  /* the panel is back on the map's own place, plain on plain: the page's map takes over there and fades in */
  function home() {
    if (back === turn) return;
    if (!hm.classList.contains('is-gone') && !face.classList.contains('isg-mflat')) return bare();
    var t = back = ++turn; hm.classList.remove('is-gone'); face.offsetWidth; flat(false); late = setTimeout(function () { if (t === turn) bare(); }, calm ? 0 : 420);
  }
  var area = isgAreaMap(hm, Object.assign({ tabs: tabs, ground: o.ground, grow: o.grow, drawn: drawn, gone: home, fade: FADE, veiled: function () { return hm.classList.contains('is-veil') && !hm.classList.contains('is-thin'); } }, o.area, { near: home /* last: a community's own data also has a "near", its neighbors' lots */ }),
    function () { turn++; if (large) large.finish(); swap(false); words(false); mark(0); on[0].focus({ preventScroll: true }); });
  on[1].addEventListener('click', function (e) {
    /* on a computer it opens across the row; on a phone it is always full screen (Alex 2026-12-25), in the page's own full screen map where that is ready (o.full), else in one of its own */
    if (big.matches) {
      e.stopImmediatePropagation(); if (on[1].classList.contains('is-on')) return; veil(); flat(true); words(true); mark(1);
      var t = turn, tall = (large = o.large && o.large()) && large.open();
      area.open(tall);
      if (tall) large.leave(FADE, GROW, function () { if (t === turn) hm.classList.add('is-gone'); });
      else setTimeout(function () { if (t === turn) hm.classList.add('is-gone'); }, FADE + 70);
    }
    else { e.stopImmediatePropagation(); if (!o.full || !o.full()) screen.open(); }
  }, true);
  on[0].addEventListener('click', function () { area.close(); });
  /* the Area Map in a full screen of its own */
  var screen = isgAreaScreen(area, { title: o.title, bar: { cur: 'area', modes: [['page', on[0].textContent.trim()], ['area', on[1].textContent.trim()]], go: function (k) { if (k === 'page') { screen.shut(); if (o.page) onward(); } } } });
  /* on to the page's own map, full screen too: once this one's step back is done, or that step would close the new one; the map may still be getting ready */
  function onward() {
    var n = 0, off = false; function go() { if (off) return; off = true; window.removeEventListener('popstate', go); setTimeout(look, 0); }
    function look() { if (screen.on() || big.matches || o.page() || n++ > 40) return; setTimeout(look, 100); }
    window.addEventListener('popstate', go); setTimeout(go, 350);
  }
  slide(); if (window.ResizeObserver) new ResizeObserver(slide).observe(tabs);
  me.slide = slide; me.mark = mark; me.area = area; return me;
}
