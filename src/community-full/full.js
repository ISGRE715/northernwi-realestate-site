
/* Subdivision lots, full screen: in place on a computer, the whole screen on a phone or tablet (Alex 2026-12-25: "let all clickable maps go fullscreen like this";
   "The rules for a community and the rules for a lake map should be basically identical when it comes to their display"). The page's own lot map is moved
   into the large frame and back: src/map-bar holds the frame, its motion, the corner button and the top line. */
function isgCommunityFull(host, hm, map, d, tabs) {
  var K = window.isgMapDesk, box = null, spot = null, bar = null;
  if (!K) { if (!isgCommunityFull.wait) { isgCommunityFull.wait = 1; window.addEventListener('isg-mapdesk', function () { isgCommunityFull(host, hm, map, d, tabs); }); } return; }
  if (host.querySelector('.isg-mgo')) return;
  /* phones and tablets: only in a browser that opened a page with #full (#full-off ends it), until Alex has seen it on a phone. Then: hand = true */
  var hand = false;
  try { if (location.hash === '#full') localStorage.setItem('isg-cmfull', '1'); if (location.hash === '#full-off') localStorage.removeItem('isg-cmfull'); hand = !!localStorage.getItem('isg-cmfull'); } catch (e) {}
  host.classList.toggle('is-hand', hand);
  function home() { if (!box) return; document.documentElement.classList.remove('isg-mapfs'); box.removeEventListener('wheel', wheel); spot.replaceWith(host); map.pick(null); map.size(); box.remove(); box = spot = null; window.removeEventListener('popstate', bye); window.removeEventListener('resize', fit); document.removeEventListener('keydown', key); }
  function bye() { if (box) K.leave(box, home); }
  function close() { if (!box) return; if (history.state && history.state.isgMap) { history.back(); setTimeout(bye, 250); } else bye(); }
  function key(e) { if (e.key === 'Escape') close(); }
  function fit() { if (box && !K.fit(box)) { home(); K.drop(); } }
  function wheel(e) { if (e.target.closest('.isg-cm__card')) return; e.preventDefault(); var r = host.getBoundingClientRect(), n = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1); map.zoom(Math.exp(-Math.max(-240, Math.min(240, n)) * (e.ctrlKey ? .01 : .0022)), e.clientX - r.left, e.clientY - r.top); }
  function grow() {
    if (!hand && !K.can()) return;
    K.open({ names: true, phone: true, host: hm, row: hm.closest('.cbl__row') || hm.parentNode, start: function () {
      box = document.createElement('div'); box.className = 'cmf is-on is-alone'; document.body.appendChild(box); K.seat(box, close); if (box.classList.contains('is-phone')) document.documentElement.classList.add('isg-mapfs');
      bar = window.isgMapBar(box, { title: d.name, reset: function () { map.home(); }, close: close, modes: [['lots', 'Community Map'], ['area', 'Area Map']], cur: 'lots', go: function (w) {
        if (w !== 'area' || !box) return; var step = history.state && history.state.isgMap; K.swap(box, function () { home(); tabs.querySelectorAll('button')[1].click(); return function () { return hm.classList.contains('is-thin'); }; }); if (step) history.back(); } });
      var st = document.createElement('div'); st.className = 'cmf__st'; box.appendChild(st); spot = document.createElement('div'); spot.className = 'isg-cmspot'; host.replaceWith(spot); st.appendChild(host);
      var zm = document.createElement('div'); zm.className = 'cmf__zm'; st.appendChild(zm);
      [['Zoom in', 'M12 5v14M5 12h14', 1.8], ['Zoom out', 'M5 12h14', 1 / 1.8]].forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.title = q[0]; b.setAttribute('aria-label', q[0]); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + q[1] + '"/></svg>'; b.addEventListener('click', function () { map.zoom(q[2]); }); zm.appendChild(b); });
      map.size(); bar.moved && bar.moved(true); box.addEventListener('wheel', wheel, { passive: false });
      history.pushState({ isgMap: 1 }, ''); window.addEventListener('popstate', bye); window.addEventListener('resize', fit); document.addEventListener('keydown', key);
    } });
  }
  K.button(host, 'Full screen', grow);
  /* a finger's tap on the small map opens it large, as on a lake map; a price keeps its own card and link */
  host.addEventListener('click', function (e) {
    if (box || !hand || K.can() || e.target.closest('a,button,.isg-cm__pop,.isg-cm__card')) return;
    e.preventDefault(); e.stopPropagation(); grow();
  }, true);
}
