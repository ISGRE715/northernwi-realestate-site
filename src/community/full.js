/* Subdivision lots, full screen: in place on a computer, the whole screen on a phone or tablet (Alex 2026-12-25: "let all clickable maps go fullscreen like this";
   "The rules for a community and the rules for a lake map should be basically identical when it comes to their display"). The page's own lot map is moved
   into the large frame and back: src/map-bar holds the frame, its motion, the corner button and the top line. As on the lake maps the homes and their filters
   (src/list-controls) stand on the large lot map, never on the Area Map, and on a phone the Area Map takes the lot map's place under the same bar.
   store: the homes, null for a place with no search of its own; A: the page's Area Map (area-map.js). Gives back { area() } for a press on Area Map on a phone's page */
function isgCommunityFull(host, hm, map, d, tabs, store, A) {
  var K = window.isgMapDesk, box = null, st = null, spot = null, bar = null, lists = null, face = 'lots', ground = null, flip = 0, FADE = 160, me = { area: function () { return false; } };
  function set() { K = window.isgMapDesk; if (host.querySelector('.isg-mgo')) return; K.button(host, 'Full screen', function () { grow(); }); me.area = function () { if (K.on || K.can()) return false; grow(true); return true; }; }
  function calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body.animate; }
  function home() {
    if (!box) return; flip++; if (face === 'area') A.out(); face = 'lots'; ground = lists = null; if (store) store.changed = function () {}; map.large(null);
    document.documentElement.classList.remove('isg-mapfs'); box.removeEventListener('wheel', wheel); spot.replaceWith(host); map.pick(null); map.size(); map.sift(); box.remove(); box = spot = st = null;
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
    if (phone) st.style.marginBottom = lists.el.offsetHeight + 'px'; room();
    map.large({ pass: store.pass, corner: phone ? null : [300, 42], opened: function () { lists.close(); }, floor: function () { return host.clientHeight - (phone ? lists.high() : 0); } });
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
  function grow(area) {
    K.open({ names: true, phone: true, quick: !!area, host: hm, row: hm.closest('.cbl__row') || hm.parentNode, start: function () {
      box = document.createElement('div'); box.className = 'cmf isg-sec is-on is-alone'; document.body.appendChild(box); K.seat(box, close); var phone = box.classList.contains('is-phone'); if (phone) document.documentElement.classList.add('isg-mapfs');
      bar = window.isgMapBar(box, { title: d.name, reset: function () { if (face === 'area') A.reset(); else map.home(); }, close: close, modes: [['lots', 'Community Map'], ['area', 'Area Map']], cur: 'lots', go: function (w) { if (!box) return; if (w !== 'area') toLots(); else if (phone) toArea(); else across(); } });
      st = document.createElement('div'); st.className = 'cmf__st'; box.appendChild(st); spot = document.createElement('div'); spot.className = 'isg-cmspot'; host.replaceWith(spot); st.appendChild(host);
      var zm = document.createElement('div'); zm.className = 'cmf__zm'; st.appendChild(zm);
      [['Zoom in', 'M12 5v14M5 12h14', 1.8], ['Zoom out', 'M5 12h14', 1 / 1.8]].forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.title = q[0]; b.setAttribute('aria-label', q[0]); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + q[1] + '"/></svg>'; b.addEventListener('click', function () { map.zoom(q[2]); }); zm.appendChild(b); });
      controls(phone); map.size(); map.sift(); bar.moved(true); box.addEventListener('wheel', wheel, { passive: false });
      history.pushState({ isgMap: 1 }, ''); window.addEventListener('popstate', bye); window.addEventListener('resize', fit); document.addEventListener('keydown', key);
      if (area) toArea(true);
    } });
  }
  if (K) set(); else window.addEventListener('isg-mapdesk', set, { once: true });
  /* a finger's tap on the small map opens it large, as on a lake map; a price keeps its own card and link */
  host.addEventListener('click', function (e) {
    if (!K || box || K.can() || e.target.closest('a,button,.isg-cm__pop,.isg-cm__card')) return;
    e.preventDefault(); e.stopPropagation(); grow();
  }, true);
  return me;
}
