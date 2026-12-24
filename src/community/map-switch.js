/* The one switch between a page's own map and its Area Map, for lake and subdivision pages alike. The look and timing are the lake pages'
   (Alex 2026-12-23: "again why is this not 1:1 with lake map/area map?"), so change them here and nowhere else.
   The page's map is never cut away: it lies over the area map until that one has drawn, then one fades into the other, and back before
   the area map closes. The two words never move; one line glides from word to word.
   o: hm the map's box, row the row it opens across, tabs and on the two words, area what isgAreaMap needs, and what differs by page:
   ground (the color the page's map stands on), grow (ease the page below down when the row is short), marks (false when the page marks its own words on phones),
   enter and leave (what else a phone page does when the area map comes and when it has gone) */
function isgMapSwitch(o) {
  var hm = o.hm, row = o.row, tabs = o.tabs, on = o.on, big = matchMedia('(min-width: 992px)'), turn = 0, since = 0, ripe = null, me = {};
  function mark(i) { [].forEach.call(on, function (b, j) { b.classList.toggle('is-on', i === j); b.setAttribute('aria-pressed', i === j); }); slide(); }
  function slide() { var b = tabs.querySelector('.is-on') || on[0]; if (!b.offsetWidth) return; tabs.style.setProperty('--x', b.offsetLeft + 'px'); tabs.style.setProperty('--w', b.offsetWidth + 'px'); tabs.classList.add('is-slide'); }
  /* the page's map goes out and the whole area map comes in together, never one half beside the other */
  function swap(out) { hm.classList.toggle('is-thin', out); row.classList.toggle('is-area', out); }
  function thin(t) { if (t === turn) swap(true); }
  function veil() { var t = ++turn; since = Date.now(); ripe = null; swap(false); hm.classList.remove('is-back'); hm.classList.add('is-veil'); tabs.classList.add('is-over'); setTimeout(function () { thin(t); }, 1400); }
  function drawn() { if (ripe === turn || !hm.classList.contains('is-veil')) return; var t = ripe = turn; setTimeout(function () { thin(t); }, Math.max(0, 480 - (Date.now() - since))); }
  function bare() { turn++; swap(false); hm.classList.remove('is-veil', 'is-back'); tabs.classList.remove('is-over'); }
  function out() { hm.classList.remove('isg-cmarea'); if (o.leave) o.leave(); bare(); }
  var area = isgAreaMap(hm, Object.assign({ tabs: tabs, ground: o.ground, grow: o.grow, drawn: drawn, gone: bare, veiled: function () { return hm.classList.contains('is-veil') && !hm.classList.contains('is-thin'); } }, o.area),
    function () { if (hm.classList.contains('isg-cmarea')) { mark(0); return out(); } turn++; swap(false); mark(0); on[0].focus({ preventScroll: true }); });
  on[1].addEventListener('click', function (e) {
    /* on a computer it opens across the row and the page's map stays where it is; on a phone the two trade places in one box */
    if (big.matches) { e.stopImmediatePropagation(); if (on[1].classList.contains('is-on')) return; veil(); area.open(); mark(1); }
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
