/* Homes for sale on a lake page's map (Alex 2026-12-23): each listing's price stands beside its spot, joined to it by a short line, and
   opens the listing. The listings are the page's own live feed, shown as the MLS sends them; nothing is stored.
   Solid blue is for sale, white is under contract; the card says the status in words. */
function isgLakeHomes(svg, map, wtm) {
  var NS = 'http://www.w3.org/2000/svg', box = svg.parentNode, me = { list: [], at: [] }, layer = null, card = null, off = 0;
  function money(n) { return n >= 999500 ? '$' + String(Math.round(n / 1e4) / 100) + 'M' : '$' + Math.round(n / 1000) + 'K'; }
  function feed() {
    var P = window.ISG && ISG.place, cond = P && P.cond, F = window.__afFeedCache = window.__afFeedCache || {}, key;
    if (!cond) return null;
    key = 'all-listing' + JSON.stringify(cond);
    if (!F[key]) F[key] = fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=' + encodeURIComponent('/search/realTimeListings') + '&condition=' + encodeURIComponent(JSON.stringify(cond)) +
      '&pageSize=100&page=1&currPage=1&listingSort=RELEVANCE&listingType=all-listing&timezone=GMT-0500', { credentials: 'same-origin' }).then(function (r) { return r.json(); });
    return F[key];
  }
  me.ready = new Promise(function (done) {
    (function look(n) { var f = feed(); if (f) return done(f); if (!n) return done(null); setTimeout(function () { look(n - 1); }, 100); })(50);
  }).then(function (j) {
    var pj = map.pj;
    me.list = (j && j.data && j.data.listings || []).filter(function (l) { return +l.latitude && +l.longitude && +l.price > 0 && !/sold|closed/i.test(l.listingStatus || ''); }).map(function (l) {
      var p = wtm(+l.latitude, +l.longitude);
      return { l: l, p: [(p[0] - pj[0]) * pj[2], (pj[1] - p[1]) * pj[2]], text: money(+l.price), held: /contingent|pending|contract|bump/i.test(l.listingStatus || '') };
    });
    return me.list;
  }).catch(function () { return []; });

  /* A price stands on open land near its home: clear of every other price, off the lake and the roads as far as it can. o.taken holds what may not be covered. */
  me.seat = function (px, W, H, o) {
    var seen = me.list.map(function (h) { return { h: h, a: px(h.p) }; }).filter(function (s) { return s.a[0] > 4 && s.a[0] < W - 4 && s.a[1] > 4 && s.a[1] < H - 4; });
    var size = W < 600 ? 11 : 12, tall = W < 600 ? 19 : 21, set = [];
    me.missing = me.list.length - seen.length;
    function hit(r, q, gap) { return r[0] < q[2] + gap && r[2] > q[0] - gap && r[1] < q[3] + gap && r[3] > q[1] - gap; }
    function cross(a, b, r) { for (var t = 0; t <= 1; t += .1) { var x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; if (x > r[0] - 2 && x < r[2] + 2 && y > r[1] - 2 && y < r[3] + 2) return true; } return false; }
    /* the most crowded homes choose first */
    seen.forEach(function (s) { s.n = seen.filter(function (t) { return Math.hypot(t.a[0] - s.a[0], t.a[1] - s.a[1]) < 60; }).length; });
    seen.sort(function (a, b) { return b.n - a.n || a.a[1] - b.a[1]; });
    seen.forEach(function (s) {
      var w = Math.round(s.h.text.length * size * .6 + 13), best = null;
      for (var far = 9; far <= 84; far += 5) for (var k = 0; k < 24; k++) {
        var dx = Math.cos(k * Math.PI / 12), dy = Math.sin(k * Math.PI / 12), reach = Math.min(w / 2 / Math.max(1e-6, Math.abs(dx)), tall / 2 / Math.max(1e-6, Math.abs(dy)));
        var x = s.a[0] + dx * (far + reach), y = s.a[1] + dy * (far + reach), r = [x - w / 2, y - tall / 2, x + w / 2, y + tall / 2], edge = [s.a[0] + dx * far, s.a[1] + dy * far];
        if (r[0] < 5 || r[2] > W - 5 || r[1] < 5 || r[3] > H - 5) continue;
        if (set.some(function (t) { return hit(r, t.r, 4) || cross(t.a, t.e, r) || cross(s.a, edge, t.r); })) continue;
        if (seen.some(function (t) { return t !== s && hit(r, [t.a[0], t.a[1], t.a[0], t.a[1]], 5); })) continue;
        if (o.taken.some(function (t) { return hit(r, t, 3); })) continue;
        var wet = 0;
        for (var i = 0; i <= 4; i++) for (var j = 0; j <= 2; j++) { var X = r[0] - 2 + (w + 4) * i / 4, Y = r[1] - 2 + (tall + 4) * j / 2; wet += o.own(X, Y) ? 5 : o.wet(X, Y) ? 1 : 0; }
        var score = far + wet * 6 + (o.paved && o.paved(x, y, w, tall, 1) < 1 ? 14 : 0);
        if (!best || score < best.score) best = { h: s.h, a: s.a, e: edge, r: r, w: w, t: tall, size: size, score: score };
      }
      /* no room for a price: the home keeps its dot, which opens the same card */
      set.push(best || { h: s.h, a: s.a, e: s.a, r: [s.a[0] - 7, s.a[1] - 7, s.a[0] + 7, s.a[1] + 7], w: 14, t: 14, dot: true });
    });
    me.at = set;
    return set;
  };

  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  function shut() { clearTimeout(off); if (card) { card.remove(); card = null; } [].forEach.call(layer ? layer.querySelectorAll('.is-on') : [], function (a) { a.classList.remove('is-on'); }); }
  function open(a, s, touch) {
    if (!window.ISG || !ISG.popCard) return;
    shut(); a.classList.add('is-on');
    card = el('div', 'isg-whc' + (touch ? ' is-touch' : ''), document.body); card.innerHTML = ISG.popCard([s.h.l]);
    var b = a.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, head = document.querySelector('.sp-header'), top = head && /fixed|sticky/.test(getComputedStyle(head).position) ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
    var x = Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, b.left + b.width / 2 - w / 2)), up = b.top - h - 10, down = b.bottom + 10;
    var y = up >= top + 4 ? up : down + h <= innerHeight - 4 ? down : null;
    /* no room above or below: beside the price */
    if (y === null) { y = Math.max(top + 4, Math.min(innerHeight - h - 4, b.top + b.height / 2 - h / 2)); x = b.left > w + 18 ? b.left - w - 10 : Math.min(document.documentElement.clientWidth - w - 8, b.right + 10); }
    card.style.left = x + scrollX + 'px'; card.style.top = y + scrollY + 'px';
    card.addEventListener('mouseenter', function () { clearTimeout(off); }); card.addEventListener('mouseleave', shut);
  }
  me.draw = function () {
    if (!layer) {
      layer = el('div', 'isg-whm', box); if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      document.addEventListener('pointerdown', function (e) { if (card && !card.contains(e.target) && !layer.contains(e.target)) shut(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
      window.addEventListener('resize', shut);
    }
    shut(); layer.textContent = '';
    var ties = document.createElementNS(NS, 'svg'); layer.appendChild(ties);
    me.at.forEach(function (s) {
      var g = s.g = document.createElementNS(NS, 'g'), a = s.el = el('a', 'isg-whp' + (s.h.held ? ' is-held' : '') + (s.dot ? ' is-dot' : ''), layer), tap = false;
      if (!s.dot) g.innerHTML = '<path d="M0 0L' + (s.e[0] - s.a[0]).toFixed(1) + ' ' + (s.e[1] - s.a[1]).toFixed(1) + '"/><circle r="3.5"/>';
      ties.appendChild(g);
      a.href = s.h.l.detailUrl || '/listing-detail/' + s.h.l.id + '/';
      a.setAttribute('aria-label', s.h.text + ', ' + (s.h.l.streetAddress || '') + ', ' + (s.h.l.listingStatus || ''));
      if (!s.dot) { a.textContent = s.h.text; a.style.fontSize = s.size + 'px'; }
      a.style.width = s.w + 'px'; a.style.height = a.style.lineHeight = s.t + 'px';
      a.addEventListener('pointerdown', function (e) { tap = e.pointerType !== 'mouse'; });
      a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(a, s); });
      a.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { clearTimeout(off); off = setTimeout(shut, 180); } });
      a.addEventListener('focus', function () { if (!tap) open(a, s); });
      /* a finger sees the card first, and the card opens the listing */
      a.addEventListener('click', function (e) { if (tap) { e.preventDefault(); open(a, s, true); } });
    });
    me.move();
  };
  /* a zoom or a new crop carries the prices along at their own size */
  me.move = function () {
    var m = svg.getScreenCTM(), b = box.getBoundingClientRect();
    if (!m || !layer) return;
    me.at.forEach(function (s) {
      var x = s.h.p[0] * m.a + m.e - b.left, y = s.h.p[1] * m.d + m.f - b.top, dx = (s.r[0] + s.r[2]) / 2 - s.a[0], dy = (s.r[1] + s.r[3]) / 2 - s.a[1];
      var out = x < 0 || y < 0 || x > b.width || y > b.height;
      s.g.style.display = s.el.style.display = out ? 'none' : '';
      s.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
      s.el.style.transform = 'translate(' + (x + dx - s.w / 2).toFixed(1) + 'px,' + (y + dy - s.t / 2).toFixed(1) + 'px)';
    });
  };
  new MutationObserver(function () { shut(); me.move(); }).observe(svg, { attributes: true, attributeFilter: ['viewBox', 'preserveAspectRatio'] });
  return me;
}
/* The second view of a lake page's map: the Area Map (drive times, schools, stores), the same one subdivision pages have. */
function isgLakeArea(svg, map, wtm) {
  /* metres back to latitude and longitude, by closing in on the answer */
  function unwtm(x, y) {
    for (var i = 0, a = 45.5, o = -90; i < 6; i++) { var p = wtm(a, o); a += (y - p[1]) / 111150; o += (x - p[0]) / (111320 * Math.cos(a * Math.PI / 180)); }
    return [a, o];
  }
  var hm = svg.closest('.isg-heromap'), tabs = document.querySelector('.isg-wtabs'), on = tabs && tabs.querySelectorAll('button');
  if (!hm || !on || on.length < 2 || !hm.closest('.cbl__row')) return;
  var st = document.createElement('style'); st.id = 'isg-area-css'; st.textContent = AREACSS; document.head.appendChild(st);
  on[1].textContent = 'Area map';
  /* the middle of the largest lake on the page */
  var d = map.mb.map(function (m) { return m[3]; }).sort(function (a, b) { return b.length - a.length; })[0], big = isgRings(d).sort(function (a, b) { return b.length - a.length; })[0];
  var x = big.map(function (p) { return p[0]; }), y = big.map(function (p) { return p[1]; }), c = isgMiddle(big, Math.min.apply(0, x), Math.min.apply(0, y), Math.max.apply(0, x), Math.max.apply(0, y));
  var at = unwtm(map.pj[0] + c[0] / map.pj[2], map.pj[1] - c[1] / map.pj[2]);
  var name = (document.querySelector('h1.cb-title') || {}).textContent || map.mb[0][0];
  function mark(i) { [].forEach.call(on, function (b, j) { b.classList.toggle('is-on', i === j); b.setAttribute('aria-pressed', i === j); }); slide(); }
  /* one line under the two words, which moves from one to the other */
  function slide() { var b = tabs.querySelector('.is-on') || on[0]; if (!b.offsetWidth) return; tabs.style.setProperty('--x', b.offsetLeft + 'px'); tabs.style.setProperty('--w', b.offsetWidth + 'px'); tabs.classList.add('is-slide'); }
  slide(); if (window.ResizeObserver) new ResizeObserver(slide).observe(tabs);
  /* the lake map is never cut away: it lies over the area map until that one has drawn, then fades, and fades back in before the area map goes
     (Alex 2026-12-23: "the title buttons move and shift and wash over each other ... make it a little bit more polished") */
  var turn = 0, since = 0, ripe = null;
  function veil() { var t = ++turn; since = Date.now(); ripe = null; hm.classList.remove('is-thin'); hm.classList.add('is-veil'); tabs.classList.add('is-over'); setTimeout(function () { thin(t); }, 1400); }
  function thin(t) { if (t === turn) hm.classList.add('is-thin'); }
  function drawn() { if (ripe === turn || !hm.classList.contains('is-veil')) return; var t = ripe = turn; setTimeout(function () { thin(t); }, Math.max(0, 480 - (Date.now() - since))); }
  function bare() { turn++; hm.classList.remove('is-veil', 'is-thin'); tabs.classList.remove('is-over'); }
  var area = isgAreaMap(hm, { name: name.trim(), box: [0, 0, 0, 0], at: at, k: [1, 1], tabs: tabs, drawn: drawn, gone: bare, veiled: function () { return hm.classList.contains('is-veil') && !hm.classList.contains('is-thin'); } },
    function () { turn++; hm.classList.remove('is-thin'); mark(0); on[0].focus({ preventScroll: true }); });
  on[1].addEventListener('click', function (e) {
    /* on a computer it opens across the row and the lake map stays where it is; on a phone the page swaps the two itself */
    if (matchMedia('(min-width: 992px)').matches) { e.stopImmediatePropagation(); if (on[1].classList.contains('is-on')) return; veil(); area.open(); mark(1); }
    else if (!hm.classList.contains('isg-cmarea')) { veil(); setTimeout(function () { hold(true); area.open(); slide(); }, 60); }
  }, true);
  on[0].addEventListener('click', function () {
    area.close(); if (!hm.classList.contains('isg-cmarea')) return;
    var t = ++turn; hm.classList.add('is-veil', 'is-thin', 'is-back'); hm.offsetWidth; hm.classList.remove('is-thin'); setTimeout(slide, 0);
    setTimeout(function () { hm.classList.remove('is-back'); if (t !== turn) return; hm.classList.remove('isg-cmarea'); hold(false); bare(); }, 260);
  });
  /* the lake pages' own phone fit writes heights on the box and its map, which no style sheet can beat: while the area map is open
     they give way to the area map's one screen, and they come back with the lake map */
  var held = null, inner = hm.querySelector('.isg-maplist-map');
  function hold(open) {
    var s = hm.style, m = inner && inner.style;
    if (open) {
      if (!held) {
        held = [s.getPropertyValue('min-height'), s.getPropertyPriority('min-height'), m && m.getPropertyValue('height'), m && m.getPropertyPriority('height')];
        hold.eye = new MutationObserver(function () { if (hm.classList.contains('isg-cmarea') && !matchMedia('(min-width: 992px)').matches) hold(true); });
        hold.eye.observe(hm, { attributes: true, attributeFilter: ['style'] }); if (inner) hold.eye.observe(inner, { attributes: true, attributeFilter: ['style'] });
      }
      if (s.getPropertyValue('min-height').indexOf('--area-h') < 0) s.setProperty('min-height', 'var(--area-h,560px)', 'important');
      if (m && m.getPropertyValue('height') !== '100%') m.setProperty('height', '100%', 'important');
    } else if (held) {
      hold.eye.disconnect(); s.setProperty('min-height', held[0], held[1]); if (m) m.setProperty('height', held[2], held[3]); held = null;
    }
  }
}
function isgRings(d) {
  return d.split('M').slice(1).map(function (t) {
    var n = t.replace(/[lz]/g, ' ').replace(/-/g, ' -').trim().split(/[ ,]+/).map(Number), x = 0, y = 0, o = [];
    for (var i = 0; i + 1 < n.length; i += 2) { x += n[i]; y += n[i + 1]; o.push([x, y]); }
    return o;
  });
}
/* the spot farthest from any shore: always on the water, whatever the lake's shape */
function isgMiddle(r, x0, y0, x1, y1) {
  var best = null;
  for (var i = 1; i < 24; i++) for (var j = 1; j < 24; j++) {
    var x = x0 + (x1 - x0) * i / 24, y = y0 + (y1 - y0) * j / 24, c = false, m = 1e9;
    for (var a = 0, b = r.length - 1; a < r.length; b = a++) { if ((r[a][1] > y) !== (r[b][1] > y) && x < (r[b][0] - r[a][0]) * (y - r[a][1]) / (r[b][1] - r[a][1]) + r[a][0]) c = !c; m = Math.min(m, Math.hypot(r[a][0] - x, r[a][1] - y)); }
    if (c && (!best || m > best[2])) best = [x, y, m];
  }
  return best || [(x0 + x1) / 2, (y0 + y1) / 2];
}
