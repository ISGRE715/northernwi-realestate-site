/* Homes for sale on a lake page's map (Alex 2026-12-23): each listing's price stands beside its spot, joined to it by a short line, and
   opens the listing. The listings are the page's own live feed, shown as the MLS sends them; nothing is stored.
   Solid blue is for sale, white is under contract; the card says the status in words. */
function isgLakeHomes(svg, map, wtm) {
  var NS = 'http://www.w3.org/2000/svg', box = svg.parentNode, me = { list: [], at: [] }, layer = null, card = null, off = 0;
  function money(n) { return n >= 999500 ? '$' + String(Math.round(n / 1e4) / 100) + 'M' : '$' + Math.round(n / 1000) + 'K'; }
  /* the homes and the filters are the shared ones (src/list-controls): the small map always shows what is for sale, the large one what its filters let through */
  var cond = null, every = [], base = [], shown = false;
  function read() { if (!cond && window.ISG && ISG.place) cond = ISG.place.cond; if (cond && !me.store) { me.store = isgHomeStore(cond); me.store.changed = function () { if (shown) { pickOut(); if (me.changed) me.changed(); } }; } return cond; }
  function feed() {
    if (!read()) return null;
    var F = window.__afFeedCache = window.__afFeedCache || {}, key = 'all-listing' + JSON.stringify(cond);
    if (!F[key]) F[key] = fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=' + encodeURIComponent('/search/realTimeListings') + '&condition=' + encodeURIComponent(JSON.stringify(cond)) +
      '&pageSize=100&page=1&currPage=1&listingSort=RELEVANCE&listingType=all-listing&timezone=GMT-0500', { credentials: 'same-origin' }).then(function (r) { return r.json(); });
    return F[key];
  }
  function spots(L) {
    var pj = map.pj, one = {}, agree = function (p, q) { return (!p.type || !q.type || p.type === q.type) && (!p.dir.length || !q.dir.length || p.dir.some(function (d) { return q.dir.indexOf(d) >= 0; })); };
    return L.filter(function (l) { return +l.latitude && +l.longitude; }).map(function (l) {
      var p = wtm(+l.latitude, +l.longitude), n = +(l.__sold && +l.soldPrice > 0 ? l.soldPrice : l.price);
      return { l: l, n: n, sold: !!l.__sold, p: [(p[0] - pj[0]) * pj[2], (pj[1] - p[1]) * pj[2]], text: (l.__sold ? 'Sold ' : '') + money(n), held: !l.__sold && /contingent|pending|contract|bump/i.test(l.listingStatus || '') };
    }).filter(function (h) {
      if (!(h.n > 0)) return false;
      /* one home entered twice (as a house and as a business, say) stands once, and its card shows both listings */
      var l = h.l, a = h.addr = isgAddr(l.streetAddress), k = a.num && a.name ? [a.num, a.name, a.unit, a.lot, h.n, h.held, h.sold].join('|') : '', same = k ? one[k] = one[k] || [] : [];
      var f = same.filter(function (o) { return agree(a, o.addr) && Math.abs(l.latitude - o.l.latitude) < .0006 && Math.abs(l.longitude - o.l.longitude) < .0009; })[0];
      if (f) { f.all.push(l); return false; }
      h.all = [l]; same.push(h);
      return true;
    });
  }
  me.ready = new Promise(function (done) {
    (function look(n) { var f = feed(); if (f) return done(f); if (!n) return done(null); setTimeout(function () { look(n - 1); }, 100); })(50);
  }).then(function (j) {
    return me.list = base = spots((j && j.data && j.data.listings || []).filter(function (l) { return +l.price > 0 && !/sold|closed/i.test(l.listingStatus || ''); }));
  }).catch(function () { return []; });
  /* the homes the filters leave; the ones the small map has stay the same ones, so their prices need not be drawn again */
  function pickOut() {
    if (!every.length) every = base.concat(spots(me.store.all.filter(function (l) { return !base.some(function (h) { return h.all.some(function (o) { return o.id === l.id; }); }); })));
    me.list = every.filter(function (h) { return h.all.some(me.store.pass); }); if (!me.list.length) me.at = [];
  }
  /* true: the large map, with its filters as they were left; false: the small map again */
  me.wide = function (on) {
    shown = on; if (!on) { me.list = base; return; }
    if (read() && me.store.ready) pickOut();
  };

  /* A price stands on open land near its home: clear of every other price, off the lake and the roads as far as it can. o.taken holds what may not be covered.
     Two lines never cross, and a line stays off the lake, so a price sits on its own home's side (Alex 2026-12-23: "Why the crisscross?"). */
  me.seat = function (px, W, H, o) {
    var seen = me.list.map(function (h) { return { h: h, a: px(h.p) }; }).filter(function (s) { return s.a[0] > 4 && s.a[0] < W - 4 && s.a[1] > 4 && s.a[1] < H - 4; });
    var size = W < 600 ? 11 : 12, tall = W < 600 ? 19 : 21, NONE = 400;
    me.missing = me.list.length - seen.length;
    function hit(r, q, gap) { return r[0] < q[2] + gap && r[2] > q[0] - gap && r[1] < q[3] + gap && r[3] > q[1] - gap; }
    function side(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    function meet(a, b, c, d) { return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0; }
    function over(a, b, r) {
      var x0 = r[0] - 2, y0 = r[1] - 2, x1 = r[2] + 2, y1 = r[3] + 2;
      return [a, b].some(function (p) { return p[0] > x0 && p[0] < x1 && p[1] > y0 && p[1] < y1; }) || meet(a, b, [x0, y0], [x1, y1]) || meet(a, b, [x1, y0], [x0, y1]);
    }
    function near(a, b, p) { var dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]); }
    function clash(p, q) { return hit(p.r, q.r, 4) || over(q.a, q.e, p.r) || over(p.a, p.e, q.r) || meet(p.a, p.e, q.a, q.e); }
    /* every place a price could stand, the best few in each direction */
    /* a home picked in the list (Alex 2026-12-25: "position the card center in the map area on screen with the point for the property directly below"): its card
       stands over its point, so its price goes straight under the point, before every other price */
    var pick = shown && seen.filter(function (s) { return s.h === me.picked; })[0];
    if (pick) {
      var pw = Math.round(pick.h.text.length * size * .6 + 13), py = pick.a[1] + 9;
      pick.at = { h: pick.h, a: pick.a, e: [pick.a[0], py], r: [pick.a[0] - pw / 2, py, pick.a[0] + pw / 2, py + tall], w: pw, t: tall, size: size, close: o.close, score: 0 }; pick.fix = true;
    }
    /* on the large map a price that still stands well keeps its place */
    (o.stay || []).forEach(function (q) { seen.forEach(function (s) { if (s.h === q.h && !s.fix && !(pick && clash(q, pick.at))) { s.at = q; s.fix = true; } }); });
    seen.forEach(function (s) {
      if (s.fix) return;
      var w = Math.round(s.h.text.length * size * .6 + 13);
      s.can = [];
      for (var k = 0; k < 24; k++) {
        var dx = Math.cos(k * Math.PI / 12), dy = Math.sin(k * Math.PI / 12), reach = Math.min(w / 2 / Math.max(1e-6, Math.abs(dx)), tall / 2 / Math.max(1e-6, Math.abs(dy))), some = [];
        /* zoomed in there is room to stand right at the home, with no line, and a price may cover a little water before it goes far (Alex 2026-12-24: "If we don't need the lines when zoomed in then let's not keep lines") */
        for (var far = o.close ? 4 : 9; far <= 84; far += 5) {
          var x = s.a[0] + dx * (far + reach), y = s.a[1] + dy * (far + reach), r = [x - w / 2, y - tall / 2, x + w / 2, y + tall / 2], edge = [s.a[0] + dx * far, s.a[1] + dy * far];
          if (r[0] < 5 || r[2] > W - 5 || r[1] < 5 || r[3] > H - 5) continue;
          if (seen.some(function (t) { return t !== s && (hit(r, [t.a[0], t.a[1], t.a[0], t.a[1]], 5) || Math.hypot(t.a[0] - s.a[0], t.a[1] - s.a[1]) > 9 && near(s.a, edge, t.a) < 6); })) continue;
          if (o.taken.some(function (t) { return hit(r, t, 3); })) continue;
          var wet = 0, sea = 0;
          for (var i = 0; i <= 4; i++) for (var j = 0; j <= 2; j++) { var X = r[0] - 2 + (w + 4) * i / 4, Y = r[1] - 2 + (tall + 4) * j / 2; wet += o.own(X, Y) ? 5 : o.wet(X, Y) ? 2.5 : 0; }
          for (i = 1; i <= 8; i++) if (o.own(s.a[0] + dx * far * i / 8, s.a[1] + dy * far * i / 8)) sea++;
          some.push({ h: s.h, a: s.a, e: edge, r: r, w: w, t: tall, size: size, close: o.close, score: far + wet * (o.close ? 1.5 : 6) + sea * far / 2 + (o.paved && o.paved(x, y, w, tall, 1) < 1 ? 14 : 0) + (o.shy ? 2 * Math.max(0, 26 - o.shy(x, y, w, tall, 26)) : 0) });
        }
        s.can = s.can.concat(some.sort(function (a, b) { return a.score - b.score; }).slice(0, seen.length > 30 ? 3 : 8));
      }
      s.can.sort(function (a, b) { return a.score - b.score; });
    });
    /* the most crowded homes choose first */
    seen.forEach(function (s) { s.n = seen.filter(function (t) { return Math.hypot(t.a[0] - s.a[0], t.a[1] - s.a[1]) < 60; }).length; });
    seen.sort(function (a, b) { return b.n - a.n || a.a[1] - b.a[1]; });
    function free(s, but) { for (var i = 0; i < s.can.length; i++) if (!seen.some(function (t) { return t !== s && t !== but && t.at && clash(s.can[i], t.at); })) return s.can[i]; return null; }
    function cost(s) { return s.at ? s.at.score : NONE; }
    seen.forEach(function (s) { if (!s.fix) s.at = free(s); });
    /* then each may move a neighbor along when the two do better together */
    for (var turn = 0, moved = true; moved && turn < 4; turn++) {
      moved = false;
      seen.forEach(function (s) {
        if (s.fix) return;
        for (var i = 0; i < s.can.length && s.can[i].score < cost(s) - 1; i++) {
          var c = s.can[i], foes = seen.filter(function (t) { return t !== s && t.at && clash(c, t.at); });
          if (foes.length > 1 || foes[0] && foes[0].fix) continue;
          var f = foes[0], was = s.at, old = f && f.at, before = cost(s) + (f ? cost(f) : 0);
          s.at = c;
          if (f) { f.at = null; f.at = free(f); }
          if (cost(s) + (f ? cost(f) : 0) < before - 1) { moved = true; break; }
          s.at = was; if (f) f.at = old;
        }
      });
    }
    /* no room for a price: the home keeps its dot, which opens the same card */
    me.at = seen.map(function (s) { return s.at || { h: s.h, a: s.a, e: s.a, r: [s.a[0] - 7, s.a[1] - 7, s.a[0] + 7, s.a[1] + 7], w: 14, t: 14, dot: true }; });
    return me.at;
  };

  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  /* a card too tall for the room it has gets a shorter photo */
  function trim(c, room) { var p = c.querySelector('.isg-mc__photo'), over = c.offsetHeight - room; if (p && over > 0) p.style.setProperty('height', Math.max(36, p.offsetHeight - over) + 'px', 'important'); }
  /* how tall this home's card will stand, in at most this much room */
  me.broad = function (l, room) { me.tall(l, room); return me.tall.wide || 0; };
  me.tall = function (l, room) {
    var h = me.list.filter(function (q) { return q.all.some(function (o) { return o.id === l.id; }); })[0]; if (!h || !window.ISG || !ISG.popCard) return 0;
    var c = el('div', 'isg-whc is-touch isg-fading', document.body), n; c.style.visibility = 'hidden'; c.style.left = c.style.top = 0; c.innerHTML = ISG.popCard(h.all); trim(c, room); n = c.offsetHeight; me.tall.wide = c.offsetWidth; c.remove(); return n;
  };
  function shut() { clearTimeout(off); if (card) { card.remove(); card = null; } [].forEach.call(layer ? layer.querySelectorAll('.is-on') : [], function (a) { a.classList.remove('is-on'); }); }
  me.shut = shut;
  /* spot: the home was picked in the list, { x, y, room }: x is the middle of the clear part of the map, y where the home's point stands on the screen, room how tall the card may be; the card goes centered at x, over the point */
  function open(a, s, touch, spot) {
    if (!window.ISG || !ISG.popCard) return;
    shut(); a.classList.add('is-on');
    /* on a phone the large map covers the whole screen (lake-big.js), and the card lies over it (Alex 2026-12-25: "no card comes up"; it opened behind the map) */
    var full = a.closest('.isg-lbfs');
    card = el('div', 'isg-whc' + (touch ? ' is-touch' : '') + (full ? ' is-over' : ''), document.body); card.innerHTML = ISG.popCard(s.h.all);
    if (spot) trim(card, spot.room);
    var b = a.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, head = document.querySelector('.sp-header'), low = me.floor && shown ? me.floor() : innerHeight, top = full ? layer.getBoundingClientRect().top : head && /fixed|sticky/.test(getComputedStyle(head).position) ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
    var x = Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, b.left + b.width / 2 - w / 2)), up = b.top - h - 10, down = b.bottom + 10;
    var y = up >= top + 4 ? up : down + h <= low - 4 ? down : null;
    /* no room above or below: beside the price */
    if (y === null) { y = Math.max(top + 4, Math.min(low - h - 4, b.top + b.height / 2 - h / 2)); x = b.left > w + 18 ? b.left - w - 10 : Math.min(document.documentElement.clientWidth - w - 8, b.right + 10); }
    if (spot) { x = Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, spot.x - w / 2)); y = Math.min(spot.y, b.top) - me.gap - h; }
    card.style.left = x + scrollX + 'px'; card.style.top = y + scrollY + 'px';
    card.addEventListener('mouseenter', function () { clearTimeout(off); }); card.addEventListener('mouseleave', shut);
  }
  /* a home picked in the list: its card opens at its price */
  me.show = function (l, room, mid) { var s = me.at.filter(function (q) { return q.el && q.h.all.some(function (o) { return o.id === l.id; }); })[0]; if (!s) return;
    var m = svg.getScreenCTM(), y = s.h.p[1] * m.d + m.f; open(s.el, s, true, { x: mid === undefined ? s.h.p[0] * m.a + m.e : mid, y: y, room: room || 1e4 }); };
  me.gap = 12;
  /* soft: on the large map a price that has not moved is left as it is, the others fade in and out where they stand */
  var out = [], drawn = [];
  me.draw = function (soft) {
    soft = (soft === true || me.soft) && box.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!layer) {
      layer = el('div', 'isg-whm', box); if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      document.addEventListener('pointerdown', function (e) { if (card && !card.contains(e.target) && !layer.contains(e.target)) shut(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
      window.addEventListener('resize', shut);
    }
    var ties = layer.querySelector('svg'), was = soft ? drawn : [], left = was.slice();
    if (!soft) { shut(); layer.textContent = ''; out = []; ties = document.createElementNS(NS, 'svg'); layer.appendChild(ties); }
    function shape(s) { return [s.dot ? 1 : 0, s.w, lined(s) ? 1 : 0].concat([s.r[0] - s.a[0], s.r[1] - s.a[1], s.e[0] - s.a[0], s.e[1] - s.a[1]].map(function (n) { return Math.round(n); })).join(); }
    function lined(s) { return !s.dot && Math.hypot(s.e[0] - s.a[0], s.e[1] - s.a[1]) >= (s.close ? 15 : 6); }
    function fade(q, on) { [q.g, q.el].forEach(function (e) { var a = e.animate([{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: on ? 260 : 200, easing: 'ease', fill: on ? 'none' : 'forwards' }); if (!on) a.onfinish = function () { e.remove(); out = out.filter(function (o) { return o !== q; }); }; }); }
    var fresh = [];
    me.at.forEach(function (s) {
      var b = was.filter(function (q) { return q.h === s.h; })[0], key = shape(s);
      if (b && b.key === key) { s.g = b.g; s.el = b.el; left.splice(left.indexOf(b), 1); fresh.push({ h: s.h, key: key, g: s.g, el: s.el, s: s }); return; }
      var g = s.g = document.createElementNS(NS, 'g'), a = s.el = el('a', 'isg-whp isg-bub' + (s.h.held ? ' is-held' : s.h.sold ? ' is-sold' : '') + (s.dot ? ' is-dot' : ''), layer), tap = false;
      if (!s.dot) g.innerHTML = (!lined(s) ? '' : '<path d="M0 0L' + (s.e[0] - s.a[0]).toFixed(1) + ' ' + (s.e[1] - s.a[1]).toFixed(1) + '"/>') + '<circle r="3.5"/>';
      if (s.h.held || s.h.sold) g.setAttribute('class', s.h.held ? 'is-held' : 'is-sold');
      ties.appendChild(g);
      a.href = s.h.l.detailUrl || (s.h.sold ? '/sold-listing/detail/' : '/listing-detail/') + s.h.l.id + '/';
      a.setAttribute('aria-label', s.h.text + ', ' + (s.h.l.streetAddress || '') + ', ' + (s.h.l.listingStatus || '') + (s.h.all.length > 1 ? ', ' + s.h.all.length + ' listings' : ''));
      if (!s.dot) { a.textContent = s.h.text; a.style.fontSize = s.size + 'px'; }
      a.style.width = s.w + 'px'; a.style.height = a.style.lineHeight = s.t + 'px';
      a.addEventListener('pointerdown', function (e) { tap = e.pointerType !== 'mouse'; });
      a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(a, s); });
      a.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { clearTimeout(off); off = setTimeout(shut, 300); } });
      a.addEventListener('focus', function () { if (!tap) open(a, s); });
      /* a finger sees the card first, and the card opens the listing */
      a.addEventListener('click', function (e) { if (tap || s.h.all.length > 1) { e.preventDefault(); if (!(tap && me.press && me.press(s.h.l))) open(a, s, true); } });
      var q = { h: s.h, key: key, g: g, el: a, s: s }; fresh.push(q); if (soft) fade(q, true);
    });
    left.forEach(function (q) { q.el.style.pointerEvents = 'none'; if (q.el.classList.contains('is-on')) shut(); out.push(Object.assign({}, q.s, { g: q.g, el: q.el })); fade(out[out.length - 1], false); });
    drawn = fresh;
    me.move();
  };
  /* a zoom or a new crop carries the prices along at their own size */
  me.move = function () {
    var m = svg.getScreenCTM(), b = box.getBoundingClientRect();
    if (!m || !layer) return;
    me.at.concat(out).forEach(function (s) {
      if (!s.g) return;   /* placed but not drawn yet: the map moved while it was still being laid out */
      var x = s.h.p[0] * m.a + m.e - b.left, y = s.h.p[1] * m.d + m.f - b.top, dx = (s.r[0] + s.r[2]) / 2 - s.a[0], dy = (s.r[1] + s.r[3]) / 2 - s.a[1];
      var past = x < 0 || y < 0 || x > b.width || y > b.height;
      s.g.style.display = s.el.style.display = past ? 'none' : '';
      s.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
      s.el.style.transform = 'translate(' + (x + dx - s.w / 2).toFixed(1) + 'px,' + (y + dy - s.t / 2).toFixed(1) + 'px)';
    });
  };
  /* while the map grows the prices are carried by the large map's own glide (lake-big.js), from the places they have in the finished frame */
  var pinned = false;
  me.pin = function (on) { if (on) me.move(); pinned = on; };
  new MutationObserver(function () { shut(); if (!pinned) me.move(); }).observe(svg, { attributes: true, attributeFilter: ['viewBox', 'preserveAspectRatio'] });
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
  svg.__isgArea = isgMapSwitch({ hm: hm, row: hm.closest('.cbl__row'), tabs: tabs, on: on, face: svg.parentNode, large: function () { return svg.__isgLarge; }, ground: '#eee', title: name.trim(),
    /* a phone: the Area Map is always full screen, inside the lake map's own (lake-big.js) */
    full: function () { return !!svg.__isgLarge && svg.__isgLarge.area(); }, page: function () { return !!svg.__isgLarge && svg.__isgLarge.grow(); }, area: { name: name.trim(), box: [0, 0, 0, 0], at: at, k: [1, 1], water: water() } });
  /* what the Area Map needs to know of the lake itself: how far it reaches, so it is never cut by the frame, and for a very large one its true shape and its neighbors',
     since the background map's own water is a rough, angular outline from that far out (Alex 2026-12-25, on the Chippewa Flowage) */
  function water() {
    function far(p) { var q = unwtm(map.pj[0] + p[0] / map.pj[2], map.pj[1] - p[1] / map.pj[2]); return [+q[1].toFixed(5), +q[0].toFixed(5)]; }
    var all = [].concat.apply([], map.mb.map(function (m) { return [].concat.apply([], isgRings(m[3])); })), x = all.map(function (p) { return p[0]; }), y = all.map(function (p) { return p[1]; });
    var a = far([Math.min.apply(0, x), Math.max.apply(0, y)]), b = far([Math.max.apply(0, x), Math.min.apply(0, y)]);
    return { box: [a, b], names: map.mb.map(function (m) { return m[0]; }), shape: function () {
      var w = svg.__isgWater; if (!w) return null;
      function shut(r) { var o = r.map(far); o.push(o[0]); return o; }
      /* from this far out a pond or an island is a speck: small ponds are marked 's' and wait for a closer view, islands under .08 sq km (two pixels) are left out */
      function km(r) { return isgSize(r) / 2e6 / map.pj[2] / map.pj[2]; }
      function fill(own) { return function (rs) {
        var gs = isgNest(rs).map(function (g) { return g.filter(function (r, i) { return !i || km(r) > .08; }); }), all = gs.reduce(function (n, g) { return n + km(g[0]); }, 0);
        return { type: 'Feature', properties: { k: own || all > .4 ? 'w' : 's' }, geometry: { type: 'MultiPolygon', coordinates: gs.map(function (g) { return g.map(shut); }) } };
      }; }
      var W = w.size[0], H = w.size[1];
      return { type: 'FeatureCollection', features: [{ type: 'Feature', properties: { k: 'g' }, geometry: { type: 'Polygon', coordinates: [shut([[0, 0], [W, 0], [W, H], [0, H]])] } }]
        .concat(w.others.map(fill(false)), w.lakes.map(fill(true)), { type: 'Feature', properties: { k: 'r' }, geometry: { type: 'MultiLineString', coordinates: [].concat.apply([], w.rivers).map(function (r) { return r.map(far); }) } }) };
    } };
  }
}
/* rings to polygons: a ring inside an odd number of others is a hole (an island) in the smallest of them */
function isgSize(r) { for (var i = 0, a = 0; i < r.length; i++) { var u = r[i], v = r[(i + 1) % r.length]; a += u[0] * v[1] - v[0] * u[1]; } return Math.abs(a); }
function isgNest(rs) {
  function within(p, r) { for (var i = 0, j = r.length - 1, c = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  var l = rs.filter(function (r) { return r.length > 2; }).map(function (r) { return { r: r, n: isgSize(r) }; }).sort(function (a, b) { return b.n - a.n; }), out = [];
  l.forEach(function (q, i) {
    var over = l.slice(0, i).filter(function (o) { return within(q.r[0], o.r); });
    if (over.length % 2) { var home = over[over.length - 1]; if (home.g) home.g.push(q.r); } else out.push(q.g = [q.r]);
  });
  return out;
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
