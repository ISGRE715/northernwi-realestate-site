
/* Subdivision lots, full screen: in place on a computer (Alex 2026-12-25: "let all clickable maps go fullscreen like this"), the whole screen on a phone or tablet,
   the lake maps' way (the same day: "The rules for a community and the rules for a lake map should be basically identical when it comes to their display"). The page's own lot map is moved
   into the large frame and back: src/map-bar holds the frame, its motion, the corner button and the top line. */
function isgCommunityFull(host, hm, map, d, tabs) {
  var K = window.isgMapDesk, box = null, spot = null, bar = null;
  if (!K) { if (!isgCommunityFull.wait) { isgCommunityFull.wait = 1; window.addEventListener('isg-mapdesk', function () { isgCommunityFull(host, hm, map, d, tabs); }); } return; }
  if (host.querySelector('.isg-mgo')) return;
  function home() { if (!box) return; box.removeEventListener('wheel', wheel); spot.replaceWith(host); map.pick(null); map.size(); box.remove(); box = spot = null; window.removeEventListener('popstate', bye); window.removeEventListener('resize', fit); document.removeEventListener('keydown', key); }
  function bye() { if (box) K.leave(box, home); }
  function close() { if (!box) return; if (history.state && history.state.isgMap) { history.back(); setTimeout(bye, 250); } else bye(); }
  function key(e) { if (e.key === 'Escape') close(); }
  function fit() { if (box && !K.fit(box)) { home(); K.drop(); } }
  function wheel(e) { if (e.target.closest('.isg-cm__card')) return; e.preventDefault(); var r = host.getBoundingClientRect(), n = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1); map.zoom(Math.exp(-Math.max(-240, Math.min(240, n)) * (e.ctrlKey ? .01 : .0022)), e.clientX - r.left, e.clientY - r.top); }
  K.button(host, 'Full screen', function () { if (K.can()) wide(); else hand.open(); });
  function wide() {
    K.open({ names: true, host: hm, row: hm.closest('.cbl__row') || hm.parentNode, start: function () {
      box = document.createElement('div'); box.className = 'cmf is-on is-alone'; document.body.appendChild(box); K.seat(box, close);
      bar = window.isgMapBar(box, { title: d.name, reset: function () { map.home(); }, close: close, modes: [['lots', 'Community Map'], ['area', 'Area Map']], cur: 'lots', go: function (w) {
        if (w !== 'area' || !box) return; if (history.state && history.state.isgMap) history.replaceState(null, ''); K.swap(box, function () { home(); tabs.querySelectorAll('button')[1].click(); return function () { return hm.classList.contains('is-thin'); }; }); } });
      var st = document.createElement('div'); st.className = 'cmf__st'; box.appendChild(st); spot = document.createElement('div'); spot.className = 'isg-cmspot'; host.replaceWith(spot); st.appendChild(host);
      var zm = document.createElement('div'); zm.className = 'cmf__zm'; st.appendChild(zm);
      [['Zoom in', 'M12 5v14M5 12h14', 1.8], ['Zoom out', 'M5 12h14', 1 / 1.8]].forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.title = q[0]; b.setAttribute('aria-label', q[0]); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + q[1] + '"/></svg>'; b.addEventListener('click', function () { map.zoom(q[2]); }); zm.appendChild(b); });
      map.size(); bar.moved && bar.moved(true); box.addEventListener('wheel', wheel, { passive: false });
      history.pushState({ isgMap: 1 }, ''); window.addEventListener('popstate', bye); window.addEventListener('resize', fit); document.addEventListener('keydown', key);
    } });
  }

  /* PHONES AND TABLETS. The map grows from its place on the page to the whole screen in one glide and back, with the lake maps' own times (src/depth/lake-big.js). */
  var hand = (function () {
    var LONG = 460, EASE = 'cubic-bezier(.3,.7,.2,1)', big = null, back = null, stage = null, gap = null, line = null, small = null, busy = false, queued = false, step = false;
    function calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches || !host.animate; }
    /* where the drawing stands in its box: across, down, size */
    function pose() { var m = host.querySelector('.isg-cm__svg > g').transform.baseVal.consolidate().matrix; return [m.e, m.f, m.a]; }
    function rect() { var a = gap.getBoundingClientRect(), b = stage.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, W: b.width, H: b.height }; }
    /* the large drawing laid over the small one, and cut to the small one's box */
    function over(r) { var n = pose(), k = small.p[2] / n[2]; return { move: 'translate(' + (r.x + small.p[0] - n[0] * k).toFixed(2) + 'px,' + (r.y + small.p[1] - n[1] * k).toFixed(2) + 'px) scale(' + k.toFixed(5) + ')',
      cut: 'inset(' + [r.y, r.W - r.x - r.w, r.H - r.y - r.h, r.x].map(function (v) { return v.toFixed(1) + 'px'; }).join(' ') + ')' }; }
    function glide(out, then) {
      if (calm()) return then();
      busy = true; var o = over(rect()), how = { duration: LONG, easing: EASE, fill: 'both' }, runs = [], end = false;
      function run(e, f, h) { if (e) runs.push(e.animate(out ? f.slice().reverse() : f, h || how)); }
      [].forEach.call(host.querySelectorAll('.isg-cm__svg, .isg-cm__pins'), function (e) { e.style.transformOrigin = '0 0'; run(e, [{ transform: o.move }, { transform: 'none' }]); });
      run(host, [{ clipPath: o.cut }, { clipPath: 'inset(0px 0px 0px 0px)' }]);
      run(back, [{ opacity: 0 }, { opacity: 1 }], { duration: out ? LONG : 260, easing: 'ease', fill: 'both' });
      /* the names are laid out anew for the large map: they come in as it settles, and step out first on the way back */
      [].forEach.call(host.querySelectorAll('.isg-cm__tags, .isg-cm__card'), function (e) { run(e, [{ opacity: 0 }, { opacity: 1 }], out ? { duration: 140, easing: 'ease', fill: 'both' } : { duration: 260, delay: 180, easing: 'ease', fill: 'both' }); });
      function done() { if (end) return; end = true; busy = false; then(); runs.forEach(function (a) { a.cancel(); }); }
      runs[0].onfinish = done; setTimeout(done, LONG + 400);
    }
    function top() { stage.style.top = line.el.offsetHeight + 'px'; }
    function open() {
      if (big || !window.isgMapBar || hm.classList.contains('is-veil') || !hm.classList.contains('isg-cmon')) return;
      map.pick(null); map.size(); var b = host.getBoundingClientRect(); small = { p: pose(), across: hm.clientWidth };
      big = document.createElement('div'); big.className = 'cmf is-on is-phone'; big.setAttribute('role', 'dialog'); big.setAttribute('aria-label', 'Map of ' + d.name);
      back = document.createElement('div'); back.className = 'cmf__bg'; stage = document.createElement('div'); stage.className = 'cmf__st'; big.appendChild(back); big.appendChild(stage); document.body.appendChild(big);
      line = window.isgMapBar(back, { title: d.name, reset: function () { map.home(); }, close: close, modes: [['lots', 'Community Map'], ['area', 'Area Map']], cur: 'lots', go: function (w) { if (w === 'area' && big && !busy) { home(); tabs.querySelectorAll('button')[1].click(); } } });
      top(); line.moved(true);
      gap = document.createElement('div'); gap.className = 'isg-cmspot'; gap.style.cssText = 'position:absolute;left:' + host.offsetLeft + 'px;top:' + host.offsetTop + 'px;width:' + host.offsetWidth + 'px;height:' + host.offsetHeight + 'px';
      host.replaceWith(gap); stage.appendChild(host); map.size(); document.documentElement.classList.add('isg-mapfs');
      ['touchmove', 'wheel'].forEach(function (n) { big.addEventListener(n, function (e) { if (e.cancelable && !e.target.closest('.isg-cm__past')) e.preventDefault(); }, { passive: false }); });
      history.pushState({ isgMap: 1 }, ''); step = true; window.addEventListener('popstate', pop); window.addEventListener('resize', turn); document.addEventListener('keydown', esc);
      glide(false, function () { if (queued) { queued = false; setTimeout(close, 0); } });
    }
    function home() {
      if (!big) return; var leave = step; step = busy = queued = false;
      window.removeEventListener('popstate', pop); window.removeEventListener('resize', turn); document.removeEventListener('keydown', esc);
      gap.replaceWith(host); document.documentElement.classList.remove('isg-mapfs'); map.pick(null); map.size(); big.remove(); big = back = stage = gap = line = null;
      if (leave) history.back();
    }
    function close() {
      if (!big) return; if (busy) { queued = true; return; }
      if (step) { step = false; history.back(); }
      /* turned since it was opened: the small map is laid out for another width, so there is nothing to glide to */
      if (Math.abs(hm.clientWidth - small.across) > 2) return home();
      glide(true, function () { home(); if (!calm()) { var t = host.querySelector('.isg-cm__tags'); if (t) t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); } });
    }
    function pop() { step = false; close(); }
    function turn() { if (!big) return; if (K.can()) return home(); top(); }
    function esc(e) { if (e.key === 'Escape') close(); }
    return { open: open };
  })();
  /* a finger's tap on the small map opens it large, as on a lake map; a price keeps its own card and link */
  host.addEventListener('click', function (e) {
    if (K.can() || host.closest('.cmf') || e.target.closest('a,button,.isg-cm__pop,.isg-cm__card')) return;
    e.preventDefault(); e.stopPropagation(); hand.open();
  }, true);
}
