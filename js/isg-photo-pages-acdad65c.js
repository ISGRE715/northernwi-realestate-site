/* ISG listing photo paging, ONE file for northernwi.realestate and the Inter-State Group Portal (Alex 2026-12-28: "dont fork what need
   not be forked between the two"). How a page turns lives in pager() and is the same on both sites; each site only says, at the bottom,
   where its photos are and how they are put on screen. No backslashes: AgentFire strips them.
   A press moves the goal one page and the photos walk there one page at a time, each page loaded before it moves, so no press is lost,
   no page is skipped and nothing flashes. */
(function () {
  if (window.__isgLdPage) return; window.__isgLdPage = 1;

  /* what the photo count says on both sites: how many there are on the first page, then which ones are showing */
  function words(first, n, of) { return first > 0 ? (first + 1) + '-' + (first + n) + ' of ' + of + ' photos' : of + ' photos'; }
  window.isgPhotoWords = words; document.dispatchEvent(new Event('isg-photo-words'));

  /* A.box, A.arrow: selectors. A.back(arrow): is it the left one. A.at(m), A.last(m): page numbers from 0. A.load(m, p): resolves when page p
     can be painted. A.move(m, p, dir, ms, ease): shows page p, resolves when it has stopped. A.warm(m, p): start loading page p. */
  function pager(A) {
    function turn(m, dir) {
      var to = (m.__isgGoal == null ? A.at(m) : m.__isgGoal) + dir;
      if (to < 0 || to > A.last(m)) return;
      m.__isgGoal = to;
      A.warm(m, to);
      if (!m.__isgBusy) walk(m);
    }
    function stop(m) { m.__isgBusy = false; m.__isgGoal = null; }
    function walk(m) {
      var at = A.at(m), goal = m.__isgGoal;
      if (goal == null || goal === at) { stop(m); return; }
      m.__isgBusy = true;
      var dir = goal > at ? 1 : -1, to = at + dir;
      var cap = new Promise(function (r) { setTimeout(r, 5000); });
      Promise.race([A.load(m, to), cap]).then(function () {
        var more = m.__isgGoal !== to, still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var gone = A.move(m, to, dir, still ? 0 : more ? 200 : 450, more ? 'linear' : 'cubic-bezier(.22,.61,.36,1)');
        near(m, to, [1, -1, 2]);
        return gone;
      }).then(function () { if (A.at(m) === to) walk(m); else stop(m); }, function () { stop(m); });
    }
    function near(m, p, by) { by.forEach(function (d) { if (p + d >= 0 && p + d <= A.last(m)) A.warm(m, p + d); }); }

    var pressed = null; /* where and when an arrow was last pressed: at the last page it goes away, and one more press there must not open a photo */
    document.addEventListener('click', function (e) {
      var t = e.target, b = t.closest && t.closest(A.arrow);
      if (!b) {
        if (pressed && e.detail && Date.now() - pressed.t < 1000 && Math.abs(e.clientX - pressed.x) < 40 && Math.abs(e.clientY - pressed.y) < 40 && t.closest && t.closest(A.box)) { pressed.t = Date.now(); e.stopImmediatePropagation(); e.preventDefault(); }
        return;
      }
      if (e.detail) pressed = { x: e.clientX, y: e.clientY, t: Date.now() };
      e.stopImmediatePropagation(); e.preventDefault();
      turn(b.closest(A.box), A.back(b) ? -1 : 1);
    }, true);

    var st = document.createElement('style'); st.textContent = A.css; document.head.appendChild(st);

    if (A.swipe) { /* tablets: a sideways swipe turns the page too; up and down still scrolls (Alex 2026-12-22) */
      var sx = 0, sy = 0, on = null;
      document.addEventListener('touchstart', function (e) { var m = e.target.closest && e.target.closest(A.box); on = m && e.touches.length === 1 ? m : null; if (on) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
      document.addEventListener('touchend', function (e) {
        if (!on || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy, m = on; on = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(m, dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    /* the next page loads early, the one after it once the page is done, so quick presses have nothing to wait for */
    var tries = 0, iv = setInterval(function () {
      var m = document.querySelector(A.box); tries++;
      if (m && A.ready(m)) {
        clearInterval(iv); near(m, 0, [1]);
        var rest = function () { setTimeout(function () { near(m, 0, [2]); }, 1500); };
        if (document.readyState === 'complete') rest(); else window.addEventListener('load', rest);
        m.addEventListener('pointerenter', function () { near(m, A.at(m), [1, 2]); }, { passive: true });
      }
      else if (tries > 120) clearInterval(iv);
    }, 250);
  }

  /* ---- northernwi.realestate: our own mosaic, five tiles built from the plugin's photo list ---- */
  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function shots(m) {
    return Array.prototype.slice.call(m.parentElement.querySelectorAll('swiper-slide img')).map(function (i) {
      return { img: i, src: i.currentSrc || i.src || i.getAttribute('data-src') || '' };
    });
  }
  function five(list, p) { var a = Math.max(0, Math.min(p * 5, list.length - 5)); return list.slice(a, a + 5); } /* the last page backs up so it is always full */
  function tile(s, ims) {
    var t = el('div', 'isg-ld-tile'), im = el('img'); im.alt = ''; im.decoding = 'sync'; im.src = s.src;
    t.appendChild(im); t.addEventListener('click', function () { s.img.click(); }); ims.push(im); return t;
  }
  var kept = {};
  var mosaic = {
    box: '.isg-ld-mosaic', arrow: '.isg-ld-mosaic .isg-ld-all', swipe: true,
    css: '.isg-ld-mosaic{touch-action:pan-y pinch-zoom}.isg-ld-mosaic .isg-ld-mosaic.isg-ld-out{position:absolute !important;left:0;top:0;width:100% !important;height:100% !important;margin:0 !important;z-index:1;pointer-events:none}.isg-ld-mosaic .isg-ld-all::after{content:"";position:absolute;top:-20px;bottom:-20px;left:-20px;right:0}.isg-ld-mosaic .isg-ld-prev::after{left:0;right:-20px}',
    ready: function () { return true; },
    back: function (b) { return b.classList.contains('isg-ld-prev'); },
    at: function (m) {
      var c = m.querySelector('.isg-ld-count'), x = /^([0-9]+)-/.exec(c ? c.textContent : '');
      return x ? Math.ceil((parseInt(x[1], 10) - 1) / 5) : 0;
    },
    last: function (m) { return Math.ceil(shots(m).length / 5) - 1; },
    warm: function (m, p) { five(shots(m), p).forEach(function (s) { if (!s.src || kept[s.src]) return; var i = new Image(); i.decoding = 'async'; i.src = s.src; kept[s.src] = i; }); },
    load: function (m, p) {
      var list = shots(m), set = five(list, p), ims = [], N = { first: tile(set[0], ims), right: null, n: set.length, a: list.indexOf(set[0]), of: list.length };
      if (N.n > 1) { N.right = el('div', 'isg-ld-right'); for (var k = 1; k < N.n; k++) N.right.appendChild(tile(set[k], ims)); }
      m.__isgNext = N;
      return Promise.all(ims.map(function (i) { return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); }));
    },
    move: function (m, p, dir, ms, ease) {
      var N = m.__isgNext, last = mosaic.last(m), w = m.clientWidth + 4;
      var old = Array.prototype.slice.call(m.children).filter(function (c) { return c.classList.contains('isg-ld-tile') || c.classList.contains('isg-ld-right'); });
      /* the old five move into a layer of the same shape and slide out while the new five slide in beside them */
      var out = el('div', m.className + ' isg-ld-out');
      old.forEach(function (c) { out.appendChild(c); });
      m.className = 'isg-ld-mosaic isg-n' + N.n;
      m.insertBefore(N.first, m.firstChild);
      if (N.right) m.insertBefore(N.right, N.first.nextSibling);
      var nb = m.querySelector('.isg-ld-all:not(.isg-ld-prev)'), pb = m.querySelector('.isg-ld-prev'), cnt = m.querySelector('.isg-ld-count');
      if (nb) nb.hidden = p >= last;
      if (pb) pb.hidden = p <= 0;
      if (cnt) cnt.textContent = words(N.a, N.n, N.of);
      if (!ms || !N.first.animate) return;
      m.appendChild(out);
      var o = { duration: ms, easing: ease, fill: 'both' };
      var go = [out.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + (-dir * w) + 'px)' }], o)];
      Array.prototype.forEach.call(m.querySelectorAll(':scope > .isg-ld-tile, :scope > .isg-ld-right > .isg-ld-tile'), function (t) {
        go.push(t.animate([{ transform: 'translateX(' + (dir * w) + 'px)' }, { transform: 'translateX(0)' }], o));
      });
      return new Promise(function (r) { go[0].onfinish = r; setTimeout(r, ms + 300); }).then(function () {
        go.forEach(function (x) { x.cancel(); });
        if (out.parentNode) out.parentNode.removeChild(out);
      });
    }
  };

  /* ---- Inter-State Group Portal: Lofty's own slider, told which page to go to. site.js says which photo files each page needs (box.isgLoad) ---- */
  var B = '.listing-detail-banner .swiper-pc';
  var lofty = {
    box: B, arrow: B + ' .swiper-button-next, ' + B + ' .swiper-button-prev', swipe: false, /* Lofty's slider has its own swipe */
    css: B + ' .swiper-button-next::after,' + B + ' .swiper-button-prev::after{content:"" !important;position:absolute;top:-20px;bottom:-20px;left:-20px;right:-20px}',
    ready: function (m) { return !!(m.swiper && m.isgLoad); },
    back: function (b) { return b.classList.contains('swiper-button-prev'); },
    at: function (m) { return m.swiper.activeIndex || 0; },
    last: function (m) { var v = m.swiper.virtual, n = v && v.slides && v.slides.length; return (n || m.swiper.slides.length) - 1; },
    warm: function (m, p) { if (m.isgLoad) m.isgLoad(p); },
    load: function (m, p) {
      return Promise.resolve(m.isgLoad && m.isgLoad(p)).then(function (files) {
        return new Promise(function (r) {
          var t0 = Date.now();
          (function look() { /* the slider makes the next page a moment after it stops */
            var all = m.querySelectorAll('.swiper-slide'), s = m.querySelector('.swiper-slide[data-swiper-slide-index="' + p + '"]') || (all.length > lofty.last(m) ? all[p] : null);
            var i = s ? Array.prototype.slice.call(s.querySelectorAll('.swiper-img img')) : [];
            /* Lofty starts each photo at a guessed size: put in the loaded one instead of waiting for a second download */
            if (files && files.length === i.length) i.forEach(function (x, n) { if (files[n] && !(x.complete && x.naturalWidth) && x.src !== files[n]) x.src = files[n]; });
            if (i.length && i.every(function (x) { return x.complete && x.naturalWidth; }) || Date.now() - t0 > 6000) r(); else setTimeout(look, 16);
          })();
        });
      });
    },
    move: function (m, p, dir, ms, ease) {
      var w = m.swiper, row = w.wrapperEl;
      row.style.transitionTimingFunction = ease;
      return new Promise(function (r) {
        if (ms) w.once('transitionEnd', r);
        setTimeout(r, ms ? ms + 300 : 30);
        w.slideTo(p, ms);
      }).then(function () { row.style.transitionTimingFunction = ''; });
    }
  };

  pager(/(^|[.])northernwi[.]realestate$/.test(location.hostname) && !/^idx[.]/.test(location.hostname) ? mosaic : lofty);
})();
