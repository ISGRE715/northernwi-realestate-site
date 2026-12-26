/* Subdivision lots, full screen: in place on a computer, the whole screen on a phone or tablet (Alex 2026-12-25: "let all clickable maps go fullscreen like this";
   "The rules for a community and the rules for a lake map should be basically identical when it comes to their display"). The page's own lot map is moved
   into the large frame and back: src/map-bar holds the frame, its motion, the corner button and the top line. As on the lake maps the homes and their filters
   (src/list-controls) stand on the large lot map, never on the Area Map, and on a phone the Area Map takes the lot map's place under the same bar.
   store: the homes, null for a place with no search of its own; A: the page's Area Map (area-map.js). Gives back { area() } for a press on Area Map on a phone's page */
function isgCommunityFull(host, hm, map, d, tabs, store, A) {
  var K = window.isgMapDesk, box = null, st = null, spot = null, bar = null, lists = null, face = 'lots', ground = null, flip = 0, FADE = 160, me = { area: function () { return false; }, lots: function () { return false; } }, hand = null;
  function set() { K = window.isgMapDesk; if (host.querySelector('.isg-mgo')) return; hand = phones(); K.button(host, 'Full screen', function () { if (K.can()) grow(); else hand.open(); }); me.area = function () { return !K.can() && hand.open(true); }; me.lots = function () { return !K.can() && hand.open(); }; }
  function calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body.animate; }
  /* what both large maps put away on leaving */
  function small() { flip++; if (face === 'area') A.out(); face = 'lots'; ground = lists = null; if (store) store.changed = function () {}; map.large(null); }
  function home() {
    if (!box) return; small();
    box.removeEventListener('wheel', wheel); spot.replaceWith(host); map.pick(null); map.size(); map.sift(); box.remove(); box = spot = st = null;
    window.removeEventListener('popstate', bye); window.removeEventListener('resize', fit); document.removeEventListener('keydown', key);
  }
  function bye() { if (box) K.leave(box, home); }
  function close() { if (!box) return; if (history.state && history.state.isgMap) { history.back(); setTimeout(bye, 250); } else bye(); }
  function key(e) { if (e.key === 'Escape') close(); }
  function fit() { if (box && !K.fit(box)) { home(); K.drop(); } else if (box) room(); }
  function room() { if (st) st.style.setProperty('--lc-room', st.clientHeight + 'px'); }
  function wheel(e) { if (e.target.closest('.isg-cm__card,.isg-lc,.isg-areafs')) return; e.preventDefault(); var r = host.getBoundingClientRect(), n = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1); map.zoom(Math.exp(-Math.max(-240, Math.min(240, n)) * (e.ctrlKey ? .01 : .0022)), e.clientX - r.left, e.clientY - r.top); }
  /* the homes and their filters, along the bottom on a phone, in the lower left corner on a computer */
  function controls(phone) {
    if (!store) return;
    lists = isgListControls(phone ? box : st, store, { desk: !phone, name: d.name, pick: function (l) { map.find(l); }, moved: function () { map.shut(); } });
    if (phone) st.style.bottom = 'calc(env(safe-area-inset-bottom,0px) + ' + lists.el.offsetHeight + 'px)'; room();
    map.large({ pass: store.pass, corner: phone ? null : [300, 42], opened: function () { lists.close(); }, floor: function () { return host.clientHeight - (phone ? lists.high() : 0); }, left: function () { return !phone && lists.open() && host.clientWidth > 640 ? 300 : 0; } });
    store.changed = function () { if (box) map.sift(); };
  }
  /* the same fades as on the lake maps (src/depth/lake-big.js) */
  function fadeTo(e, v, ms) { var from = getComputedStyle(e).opacity; e.style.opacity = v; if (!calm() && ms) e.animate([{ opacity: from }, { opacity: v }], { duration: ms, easing: 'ease' }); }
  function toArea(now) {
    if (!box || face === 'area') return; var t = ++flip; face = 'area'; bar.mark('area', now); bar.moved(false); map.shut(); if (lists) { lists.close(); lists.el.inert = true; }
    if (!ground) { ground = document.createElement('div'); ground.className = 'isg-lbfs__area'; ground.style.top = bar.el.offsetHeight + 'px'; ground.style.opacity = 0; box.appendChild(ground); }
    fadeTo(ground, 1, now ? 0 : FADE); setTimeout(function () { if (t === flip && box) A.into(ground, function (b) { if (bar && face === 'area') bar.moved(b); }); }, now || calm() ? 0 : FADE);
  }
  function toLots() {
    if (!box || face !== 'area') return; var t = ++flip; face = 'lots'; bar.mark('lots'); bar.moved(true); if (lists) lists.el.inert = false; A.hide(calm() ? 0 : FADE);
    setTimeout(function () { if (t !== flip || !box) return; A.out(); fadeTo(ground, 0, 420); setTimeout(function () { if (t === flip && ground) { ground.remove(); ground = null; } }, calm() ? 0 : 430); }, calm() ? 0 : FADE);
  }
  /* on a computer the Area Map opens across the page's row instead */
  function across() { var step = history.state && history.state.isgMap; K.swap(box, function () { home(); tabs.querySelectorAll('button')[1].click(); return function () { return hm.classList.contains('is-thin'); }; }); if (step) history.back(); }
  function grow() {
    K.open({ names: true, host: hm, row: hm.closest('.cbl__row') || hm.parentNode, start: function () {
      box = document.createElement('div'); box.className = 'cmf isg-sec is-on is-alone'; document.body.appendChild(box); K.seat(box, close);
      bar = window.isgMapBar(box, { title: d.name, reset: function () { map.home(); }, close: close, modes: [['lots', 'Community Map'], ['area', 'Area Map']], cur: 'lots', go: function (w) { if (box && w === 'area') across(); } });
      st = document.createElement('div'); st.className = 'cmf__st'; box.appendChild(st); spot = document.createElement('div'); spot.className = 'isg-cmspot'; host.replaceWith(spot); st.appendChild(host);
      var zm = document.createElement('div'); zm.className = 'cmf__zm'; st.appendChild(zm);
      [['Zoom in', 'M12 5v14M5 12h14', 1.8], ['Zoom out', 'M5 12h14', 1 / 1.8]].forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.title = q[0]; b.setAttribute('aria-label', q[0]); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + q[1] + '"/></svg>'; b.addEventListener('click', function () { map.zoom(q[2]); }); zm.appendChild(b); });
      controls(false); map.size(); map.sift(); bar.moved(true); box.addEventListener('wheel', wheel, { passive: false });
      history.pushState({ isgMap: 1 }, ''); window.addEventListener('popstate', bye); window.addEventListener('resize', fit); document.addEventListener('keydown', key);
    } });
  }

  /* PHONES AND TABLETS. The map grows from its place on the page to the whole screen in one glide and back, with the lake maps' own times (src/depth/lake-big.js).
     Built in "Speed up page loading site-wide"; the look of the box is src/map-bar. open(true) opens it with the Area Map in front, which simply fades in */
  function phones() {
    var LONG = 460, EASE = 'cubic-bezier(.3,.7,.2,1)', back = null, gap = null, was = null, busy = false, queued = false, step = false;
    /* where the drawing stands in its box: across, down, size */
    function pose() { var m = host.querySelector('.isg-cm__svg > g').transform.baseVal.consolidate().matrix; return [m.e, m.f, m.a]; }
    function rect() { var a = gap.getBoundingClientRect(), b = st.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, W: b.width, H: b.height }; }
    /* the large drawing laid over the small one, and cut to the small one's box */
    function over(r) { var n = pose(), k = was.p[2] / n[2]; return { move: 'translate(' + (r.x + was.p[0] - n[0] * k).toFixed(2) + 'px,' + (r.y + was.p[1] - n[1] * k).toFixed(2) + 'px) scale(' + k.toFixed(5) + ')',
      cut: 'inset(' + [r.y, r.W - r.x - r.w, r.H - r.y - r.h, r.x].map(function (v) { return v.toFixed(1) + 'px'; }).join(' ') + ')' }; }
    function glide(out, then) {
      if (calm()) return then();
      busy = true; var o = over(rect()), far = out && Math.abs(was.p[2] / pose()[2] - 1) > .2, how = { duration: LONG, easing: EASE, fill: 'both' }, runs = [], end = false;
      function run(e, f, h) { if (e) runs.push(e.animate(out ? f.slice().reverse() : f, h || how)); }
      [].forEach.call(host.querySelectorAll('.isg-cm__svg, .isg-cm__pins'), function (e) { e.style.transformOrigin = '0 0'; e.style.overflow = 'visible'; run(e, [{ transform: o.move }, { transform: 'none' }]); });
      run(host, [{ clipPath: o.cut }, { clipPath: 'inset(0px 0px 0px 0px)' }]);
      run(back, [{ opacity: 0 }, { opacity: 1 }], { duration: out ? LONG : 260, easing: 'ease', fill: 'both' });
      if (lists) run(lists.el, [{ opacity: 0 }, { opacity: 1 }], { duration: out ? 160 : 260, easing: 'ease', fill: 'both' });
      /* (overflow: what a zoomed in map has off its edges is there again as it shrinks) the names are laid out anew for the large map: they come in as it settles, and step out first on the way back */
      [].forEach.call(host.querySelectorAll('.isg-cm__tags, .isg-cm__card' + (far ? ', .isg-cm__pins' : '')), function (e) { run(e, [{ opacity: 0 }, { opacity: 1 }], out ? { duration: 140, easing: 'ease', fill: 'both' } : { duration: 260, delay: 180, easing: 'ease', fill: 'both' }); });
      function done() { if (end) return; end = true; busy = false; then(); runs.forEach(function (a) { a.cancel(); }); [].forEach.call(host.querySelectorAll('.isg-cm__svg, .isg-cm__pins'), function (e) { e.style.overflow = ''; }); }
      runs[0].onfinish = done; setTimeout(done, LONG + 400);
    }
    function top() { st.style.top = bar.el.offsetHeight + 'px'; if (ground) ground.style.top = bar.el.offsetHeight + 'px'; if (lists) st.style.bottom = 'calc(env(safe-area-inset-bottom,0px) + ' + lists.el.offsetHeight + 'px)'; room(); }
    function open(area) {
      if (box || !window.isgMapBar || hm.classList.contains('is-veil') || !hm.classList.contains('isg-cmon')) return false;
      map.pick(null); map.size(); was = { p: pose(), across: hm.clientWidth };
      box = document.createElement('div'); box.className = 'cmf isg-sec is-on is-phone'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Map of ' + d.name);
      back = document.createElement('div'); back.className = 'cmf__bg'; st = document.createElement('div'); st.className = 'cmf__st'; box.appendChild(back); box.appendChild(st); document.body.appendChild(box);
      bar = window.isgMapBar(back, { title: d.name, reset: function () { if (face === 'area') A.reset(); else map.home(); }, close: close, modes: [['lots', 'Community Map'], ['area', 'Area Map']], cur: 'lots', go: function (w) { if (!box || busy) return; if (w === 'area') toArea(); else toLots(); } });
      gap = document.createElement('div'); gap.className = 'isg-cmspot'; gap.style.cssText = 'position:absolute;left:' + host.offsetLeft + 'px;top:' + host.offsetTop + 'px;width:' + host.offsetWidth + 'px;height:' + host.offsetHeight + 'px';
      host.replaceWith(gap); st.appendChild(host); document.documentElement.classList.add('isg-mapfs'); controls(true); top(); map.size(); map.sift(); bar.moved(true);
      ['touchmove', 'wheel'].forEach(function (n) { box.addEventListener(n, function (e) { if (e.cancelable && !e.target.closest('.isg-cm__past,.isg-lc,.isg-areafs')) e.preventDefault(); }, { passive: false }); });
      history.pushState({ isgMap: 1 }, ''); step = true; window.addEventListener('popstate', pop); window.addEventListener('resize', turn); document.addEventListener('keydown', esc);
      if (area) { toArea(true); fade(false); } else glide(false, function () { if (queued) { queued = false; setTimeout(close, 0); } });
      return true;
    }
    /* the whole screen at once: the way in and out with the Area Map in front */
    function fade(out, then) { if (calm()) return then && then(); box.animate([{ opacity: out ? 1 : 0 }, { opacity: out ? 0 : 1 }], { duration: 260, easing: 'ease', fill: out ? 'both' : 'none' }); if (then) { busy = true; setTimeout(function () { busy = false; then(); }, 260); } }
    function home() {
      if (!box) return; var leave = step; step = busy = queued = false; small();
      window.removeEventListener('popstate', pop); window.removeEventListener('resize', turn); document.removeEventListener('keydown', esc);
      gap.replaceWith(host); document.documentElement.classList.remove('isg-mapfs'); map.pick(null); map.size(); map.sift(); box.remove(); box = st = back = gap = bar = null;
      if (leave) history.back();
    }
    function close() {
      if (!box) return; if (busy) { queued = true; return; }
      if (step) { step = false; history.back(); } map.shut(); if (lists) lists.close();
      if (face === 'area') return fade(true, home);
      /* turned since it was opened: the small map is laid out for another width, so there is nothing to glide to */
      if (Math.abs(hm.clientWidth - was.across) > 2) return home();
      /* the small map's own prices, for the way back */
      if (store) store.changed = function () {}; map.large(null); map.sift();
      /* zoomed in, the prices would shrink to specks: they step out with the names and come back with them */
      var far = Math.abs(was.p[2] / pose()[2] - 1) > .2;
      glide(true, function () { home(); if (!calm()) { [].forEach.call(host.querySelectorAll('.isg-cm__tags' + (far ? ', .isg-cm__pins' : '')), function (e) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); }); } });
    }
    function pop() { step = false; close(); }
    function turn() { if (!box) return; if (K.can()) return home(); top(); }
    function esc(e) { if (e.key === 'Escape') close(); }
    return { open: open };
  }
  if (K) set(); else { window.addEventListener('isg-mapdesk', set, { once: true }); if (matchMedia('(hover: none), (any-pointer: coarse), (max-width: 991px)').matches) isgBarFile(); }
  /* a finger's tap on the small map opens it large, as on a lake map; a price keeps its own card and link */
  host.addEventListener('click', function (e) {
    if (!hand || box || K.can() || e.target.closest('a,button,.isg-cm__pop,.isg-cm__card')) return;
    e.preventDefault(); e.stopPropagation(); hand.open();
  }, true);
  return me;
}
