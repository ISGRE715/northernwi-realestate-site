/* The lake map grown over the top of the page (Alex 2026-12-24, on the Pike chain: "on desktop we should allow a full screen button just like a little icon ...
   cause it to grow like the area map does to cover up the hero and everything ... allow somebody to scroll in on it").
   It is the page's own map, moved to a larger frame and back, never a second one: scroll or the two buttons zoom, a drag moves it, X, Esc or the same corner icon
   puts it back. Under 992px it fills the screen under the top bar every full screen map shares (isg-mapbar): two fingers zoom, one moves, X or the phone's own back
   button closes (Alex 2026-12-25: "make it work on mobile too"). `o`: name, view(w, h) the resting view for a frame, relay(done) lays the names out again */
function isgLakeBig(svg, o) {
  var box = svg.parentNode, hm = svg.closest('.isg-heromap'), row = hm && hm.closest('.cbl__row'), tabs = document.querySelector('.isg-wtabs'), wide = window.matchMedia('(min-width: 992px)');
  if (!row || !tabs || box.querySelector('.isg-lbgo')) return;
  var st = document.createElement('style'); st.id = 'isg-lbig-css'; st.textContent = BIGCSS; document.head.appendChild(st);
  var GROW = ['M9 4H4v5', 'M15 4h5v5', 'M9 20H4v-5', 'M15 20h5v-5'].map(function (d) { return '<path d="' + d + '"/>'; }).join(''), SHRINK = '<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>', EASE = 'cubic-bezier(.3,.7,.2,1)', LONG = 460;
  function icon(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function button(cls, label, d, parent) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = icon(d); parent.appendChild(b); return b; }
  var go = button('isg-lbgo', 'Full screen', GROW, box), tools = document.createElement('div'); tools.className = 'isg-lbzoom'; box.appendChild(tools);
  var plus = button('', 'Zoom in', '<path d="M12 5v14M5 12h14"/>', tools), minus = button('', 'Zoom out', '<path d="M5 12h14"/>', tools), back = button('isg-lbback', 'Reset the view', '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4h4"/>', tools);
  var panel = document.createElement('div'), side = panel; panel.className = 'isg-lbig'; panel.setAttribute('role', 'group'); panel.setAttribute('aria-label', 'Map of ' + o.name);
  var shut = button('isg-lbx', 'Close the large map', '<path d="M5 5l14 14M19 5L5 19"/>', panel), title = document.createElement('span'); title.textContent = o.name; panel.appendChild(title);
  /* the rest of the page stands back under an even white while the map is open, the header left clear (Alex 2026-12-24: "a transparent white overlay on the rest of the
     page beneath it aside from the header", "no gradient"); a click there closes the map */
  var dim = document.createElement('div'); dim.className = 'isg-lbdim'; dim.addEventListener('click', function () { close(); });
  /* phones: the whole screen, over everything. The map itself is moved in here (stage) and back to its place (spot) */
  var phone = false, layer = null, stage = null, bar = null, spot = document.createElement('div'), said = false;
  if (!wide.matches) setTimeout(isgBarFile, 1500);
  function lift() {
    layer = document.createElement('div'); layer.className = 'isg-sec isg-lbfs'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-label', 'Map of ' + o.name);
    panel = document.createElement('div'); panel.className = 'isg-lbfs__bg'; layer.appendChild(panel);
    stage = document.createElement('div'); stage.className = 'isg-lbfs__map'; layer.appendChild(stage); document.body.appendChild(layer);
    var words = tabs.querySelectorAll('button');
    bar = window.isgMapBar(panel, { title: o.name, reset: function () { if (face === 'area') svg.__isgArea.area.reset(); else if (open && !moving) to(full.slice()); }, close: function () { close(); }, cur: 'lake',
      modes: words.length > 1 ? [['lake', words[0].textContent.trim()], ['area', words[1].textContent.trim()]] : [], go: function (k) { if (k === 'area') toArea(); else toLake(); } });
    stage.style.top = bar.el.offsetHeight + 'px'; controls(layer); stage.style.bottom = lists ? lists.el.offsetHeight + 'px' : '0';
    ['touchmove', 'wheel'].forEach(function (n) { layer.addEventListener(n, function (e) { if (e.cancelable && !e.target.closest('.isg-lc__pn,.isg-areafs')) e.preventDefault(); }, { passive: false }); });
    /* the phones' own two-finger zoom stays out of the large map */
    layer.addEventListener('touchstart', function (e) { if (box.contains(e.target)) e.stopPropagation(); }, { capture: true, passive: true });
  }
  /* The homes and their filters (src/list-controls), on the large map only. A change lays the prices and names out again where the map stands */
  var lists = null;
  function controls(parent) {
    if (!o.homes || !o.homes.store) { lists = null; return; }
    lists = isgListControls(parent, o.homes.store, { desk: !phone, name: o.name, pick: find, moved: function () { o.shut(); } });
    o.homes.floor = function () { var q = lists && lists.el.getBoundingClientRect(); return q && (phone || lists.high()) ? q.top - (phone ? lists.high() : 0) : innerHeight; };
    o.homes.changed = function () { if (!open || moving) return; o.shut(); large = null; laid = counted = null; o.drop(); asked = null; clearTimeout(rest); rest = setTimeout(stir, 30); };
  }
  /* the part of the large map nothing lies over, on the screen: above the open list on a phone, beside it on a computer */
  function clear4() {
    var b = box.getBoundingClientRect(), q = lists && lists.el.getBoundingClientRect(), side = !phone && lists && lists.open() && b.right - q.right > 340;
    return { l: side ? q.right : b.left, r: b.right, mid: (b.left + b.right) / 2, t: Math.max(0, b.top), b: Math.min(phone && lists ? o.homes.floor() : b.bottom, innerHeight), x: b.left, y: b.top };
  }
  /* A home picked in the list (Alex 2026-12-25: "position the card center in the map area on screen with the point for the property directly below. Same for all listings.
     Move the map to fit"): the map goes to it, close enough for its price to stand; card, point and price together stand in the middle of the clear part.
     Near the map's side edge the map stops at its edge instead of showing empty ground: the card stays centered and the point falls to one side under it (Alex 2026-12-25:
     "all of the point to fall on either side of it so long as the card is centered"). stay: a price pressed on the map, which keeps the zoom it was pressed at */
  function find(l, stay) {
    var h = o.homes.list.filter(function (q) { return q.all.some(function (s) { return s.id === l.id; }); })[0], me = ++find.n; if (!h || moving) return;
    o.shut(); o.homes.picked = h;
    var w = stay ? (goal || cur)[2] : Math.min((goal || cur)[2], full[2] / 2.4), k = full.h / (w * full[3] / full[2]), c = clear4(), across = c.mid, under = 34, room = c.b - c.t - under - o.homes.gap - 12, tall = o.homes.tall(l, room);
    var y = c.t + Math.max(6, (c.b - c.t - tall - o.homes.gap - under) / 2) + tall + o.homes.gap;
    /* the middle is the middle of the whole map wherever the card clears the open list there, which it does on any computer screen of ordinary width; only on a narrow
       one is it the middle of what the list leaves (Alex 2026-12-27: "selecting the listings in the for sale tab still does not center them despite having ample room") */
    if (c.mid - o.homes.broad(l, room) / 2 - 12 < c.l) across = (c.l + c.r) / 2;
    /* the view's left side: the point centered, then no ground past the map's sides in the clear part, then the point and its price whole on the screen */
    var L = (c.l - c.x) / k, R = (c.r - c.x) / k, side = 40 / k, x = Math.max(full[0] - (across === c.mid ? 0 : L), Math.min(full[0] + full[2] - R, h.p[0] - (across - c.x) / k));
    x = Math.max(h.p[0] - R + side, Math.min(h.p[0] - L - side, x));
    to([x, h.p[1] - (y - c.y) / k, w, 0], true);
    /* the price of a home picked where the map already stands moves under its point too */
    if (goal && same(goal, laid)) { laid = null; }
    /* a slow phone may need longer for the way there: the card waits for the map to stand, then up to 3.6 s for the prices */
    (function look(n) { if (!open || me !== find.n || face !== 'lake') return; if (raf || goal) return setTimeout(function () { look(n); }, 60); if (n && (asked || !same(cur, laid))) return setTimeout(function () { look(n - 1); }, 60); o.homes.show(l, room, across); })(60);
  }
  find.n = 0;
  if (o.homes) o.homes.press = function (l) { if (!open || moving || !lists) return false; lists.light(l, true); find(l, true); return true; };
  /* THE AREA MAP ON A PHONE is always full screen: pressed on the page it opens there at once, and pressed on the full screen lake map it takes that map's place under the same
     bar (Alex 2026-12-25: "There should be no non-full screen area map on mobile", "I don't want it to take me out of full screen. I just want it to go straight into the other full
     screen version so make sure we have transitions"). The open map fades to plain gray, the other fades in: the times of map-switch.js. One press of the phone's back closes it all */
  var face = 'lake', ground = null, flip = 0;
  function fadeTo(e, v, ms) { var from = getComputedStyle(e).opacity; e.style.opacity = v; if (!calm() && e.animate) e.animate([{ opacity: from }, { opacity: v }], { duration: ms, easing: 'ease' }); }
  function toArea(now) {
    var A = svg.__isgArea && svg.__isgArea.area; if (!A || !layer || face === 'area') return;
    var t = ++flip; face = 'area'; bar.mark('area', now); bar.moved(false); o.shut(); if (lists) { lists.close(); lists.el.inert = true; }
    if (!ground) { ground = document.createElement('div'); ground.className = 'isg-lbfs__area'; ground.style.top = stage.style.top; ground.style.opacity = 0; layer.appendChild(ground); }
    fadeTo(ground, 1, now ? 0 : FADE); if (now) ground.getAnimations().forEach(function (a) { a.cancel(); });
    setTimeout(function () { if (t === flip && layer) A.into(ground, function (b) { if (bar && face === 'area') bar.moved(b); }); }, now || calm() ? 0 : FADE);
  }
  function toLake() {
    if (face !== 'area' || !ground) return;
    var t = ++flip, from = Date.now(); face = 'lake'; bar.mark('lake'); bar.moved(!resting(cur)); if (lists) lists.el.inert = false; svg.__isgArea.area.hide(calm() ? 0 : FADE); stir();
    /* the lake map's names are worked out behind the gray, so it comes in whole */
    (function look() {
      if (t !== flip || !layer) return;
      if (Date.now() - from < FADE || (asked || !laid) && Date.now() - from < 1500) return setTimeout(look, 40);
      svg.__isgArea.area.out(); fadeTo(ground, 0, 420); setTimeout(function () { if (t === flip && ground) { ground.remove(); ground = null; } }, calm() ? 0 : 430);
    })();
  }
  /* straight from the page: the lake map is made large under the gray, ready for the way back */
  function openArea() {
    if (open || moving || busy) return false; if (!window.isgMapBar) { grow.next = openArea; grow(); return true; }
    phone = true; settleSmall();
    /* the page keeps its picture of the lake while the Area Map fades in over it */
    var still = calm() ? null : box.cloneNode(true); if (still) isgOwnIds(still); lay(); stand();
    if (still) { still.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;margin:0'; still.inert = true; spot.appendChild(still); setTimeout(function () { still.remove(); }, 300); }
    toArea(true); if (!calm()) layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' }); return true;
  }
  function settleSmall() { if (svg.__isgFull) { var mine = box.querySelector('.isg-wi__reset'); if (mine && mine.style.display !== 'none') mine.click(); } }
  function onBack() { if (open && phone) { said = false; close(); } }
  /* moving: the map is on its way */
  var open = false, moving = 0, full = null, cur = null, goal = null, raf = 0, small = null, large = null;
  function calm() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches || !box.animate; }
  function nums() { return svg.getAttribute('viewBox').split(' ').map(Number); }
  function write(v) { cur = v; svg.setAttribute('viewBox', v.map(function (n) { return Math.round(n * 100) / 100; }).join(' ')); }
  function css(e, m) { Object.keys(m).forEach(function (k) { if (m[k] === null) e.style.removeProperty(k); else e.style.setProperty(k, m[k], 'important'); }); }

  /* everything written on the map keeps its size on screen; z is how much of the resting view is showing */
  var fit = 1;
  function by() { return open ? cur[2] / o.ref() * fit : 1; }
  function sizes(z) {
    /* names stand at the size of the view they were laid out for, which may be a zoomed one (o.near) or, until the large map's own names are in, one in the small frame (fit) */
    var z1 = by(), own = svg.querySelector('g.isg-wnm');
    /* names on their way out keep their size too, from the view they were made for */
    function of(e) { var g = e.closest('.isg-wgone'); return !g ? z1 : g.__ref ? cur[2] / g.__ref * (g.__fit || 1) : 0; }
    [].forEach.call(svg.querySelectorAll('g.isg-wb'), function (g) {
      var x = g.getAttribute('data-x'), y = g.getAttribute('data-y'), t = g.getAttribute('transform') || '';
      if (g.__lbz === undefined || t !== g.__lbz) g.__lbt = t;
      g.__lbz = z < .995 ? 'translate(' + x + ' ' + y + ') scale(' + z + ') translate(' + -x + ' ' + -y + ') ' + g.__lbt : g.__lbt;
      if (t !== g.__lbz) g.setAttribute('transform', g.__lbz);
    });
    [].forEach.call(svg.querySelectorAll('.isg-wtie'), function (p) {
      var q = p.__isgtie, zr = of(p); if (!q || !zr || p.closest('.isg-wnew')) return;
      if (q.a) { p.setAttribute('d', 'M' + q.l.map(function (e) { return (q.a[0] + (e[0] - q.a[0]) * zr).toFixed(1) + ' ' + (q.a[1] + (e[1] - q.a[1]) * zr).toFixed(1); }).join('L')); return; }
      p.setAttribute('d', 'M' + q.l.map(function (e, i) { return i === q.end ? [q.at[0] + (e[0] - q.at[0]) * zr, q.at[1] + (e[1] - q.at[1]) * zr] : e; }).map(function (e) { return e[0].toFixed(1) + ' ' + e[1].toFixed(1); }).join('L'));
    });
    [].forEach.call(svg.querySelectorAll('text'), function (t) {
      if (/^isg-wb/.test(t.parentNode.getAttribute('class')) || t.closest('.isg-wnew')) return;
      var out = t.closest('.isg-wgone'), zr = of(t); if (out && !zr) return;
      /* a depth's number is written for the zoom it was placed at */
      if (t.classList.contains('isg-wdn')) { if (!t.__lbk) t.__lbk = [parseFloat(t.getAttribute('font-size')), +t.getAttribute('data-w')]; t.style.fontSize = t.__lbk[0] * cur[2] / t.__lbk[1] * fit + 'px'; return; }
      if (!t.__isgb) { var c = getComputedStyle(t); t.__isgb = [parseFloat(c.fontSize) || 0, parseFloat(c.strokeWidth) || 0]; }
      var b = t.__isgb, s = out || own && own.contains(t) ? zr : z;
      /* each stands off its own spot on the ground by the same distance on screen, at every zoom */
      if (t.__pin) t.style.translate = Math.abs(zr - 1) > .002 && (t.__pin.shift[0] || t.__pin.shift[1]) ? (t.__pin.shift[0] * (zr - 1)).toFixed(2) + 'px ' + (t.__pin.shift[1] * (zr - 1)).toFixed(2) + 'px' : '';
      if (t.__curve && t.__curve[1]) { var c1 = t.__curve[1]; t.__curve[0].setAttribute('transform', Math.abs(zr - 1) > .002 ? 'translate(' + c1[0] + ' ' + c1[1] + ') scale(' + zr.toFixed(4) + ') translate(' + -c1[0] + ' ' + -c1[1] + ')' : ''); }
      if (Math.abs(s - 1) > .005) { if (b[0]) t.style.fontSize = b[0] * s + 'px'; if (b[1]) t.style.strokeWidth = b[1] * s + 'px'; }
      else { t.style.fontSize = ''; t.style.strokeWidth = ''; if (s === z) t.__isgb = null; }
    });
  }
  /* loose: a home at the map's edge may bring the view past it. From there a drag or a zoom never jumps: the view may stay as far out as it is, less as it widens, and only comes back */
  function clamp(v, loose) {
    var w = Math.max(full[2] / 8, Math.min(full[2], v[2])), h = w * full[3] / full[2]; if (loose) return [v[0], v[1], w, h];
    var by = Math.max(0, Math.min(1, (full[2] - w) / Math.max(1e-6, full[2] - cur[2])));
    function keep(i, size) { var a = full[i], z = full[i] + full[i + 2], under = Math.max(0, a - cur[i]) * by, over = Math.max(0, cur[i] + cur[i + 2] - z) * by; return Math.max(a - under, Math.min(z + over - size, v[i])); }
    return [keep(0, w), keep(1, h), w, h];
  }
  /* sizes follow the zoom alone: a plain move leaves every name as it is */
  var earth = isgGround(svg), sized = 0;
  function show(v) {
    var from = cur && cur.slice(0, 4); write(v); var z = v[2] / full[2]; if (Math.abs(sized / cur[2] - 1) > 1e-5) { sizes(z); sized = cur[2]; }
    if (!moving && from && from.join() !== v.slice(0, 4).join() && !calm()) earth.go(v, !!raf);
    var off = !resting(v); box.classList.toggle('is-in', off); if (phone && bar) bar.moved(off); minus.disabled = z > .995; plus.disabled = z < .126;
    if (!moving) { svg.__isgHold = true; stir(); }
  }
  /* While the map moves, the names for where it is going are already being worked out, one view after another; each set fades in as soon as it is ready.
     asked: the view being worked out, laid: the one the names on show were made for, counted: the one the depth numbers were */
  var rest = 0, riding = [], asked = null, laid = null, counted = null;
  function same(a, b) { return !!a && !!b && Math.abs(a[2] - b[2]) + Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < full[2] * .0008; }
  /* the resting view: all of the map, where it belongs. A price pressed at that zoom moves the map off it, without coming closer */
  function resting(v) { return v[2] > full[2] * .995 && Math.abs(v[0] - full[0]) + Math.abs(v[1] - full[1]) < full[2] * .01; }
  function stir() {
    if (!open || moving || asked || face === 'area') return;
    clearTimeout(rest);
    var want = (goal || cur).slice(0, 4), whole = resting(want);
    if (same(want, laid)) {
      if (goal || same(cur, counted)) return;
      /* at rest */
      counted = cur.slice(0, 4);
      if (!whole || !large) o.numbers(!large);
      if (whole && !large) { var k = o.keep(); large = k && { w: full.w, h: full.h, k: k }; }
      earth.take(cur);
      return;
    }
    asked = want;
    function on(old) { if (old) old.__fit = fit; fit = 1; asked = null; laid = want; write(at); sizes(cur[2] / full[2]); sized = cur[2]; rest = setTimeout(stir, 50); }
    var at = cur;
    if (whole && large) o.home(large.k, on); else o.near(want, function (old) { at = cur; on(old); }, whole);
  }
  /* a wheel's steps run together into one glide */
  function glide() {
    if (!open || moving || !goal) { raf = 0; return; }
    var d = goal.map(function (g, i) { return g - cur[i]; }), near = Math.abs(d[2]) < goal[2] * .002 && Math.abs(d[0]) + Math.abs(d[1]) < goal[2] * .002;
    if (trip && !calm()) {
      var t = Math.min(1, (performance.now() - trip.on) / 600); if (t >= 1) { trip = null; show(goal); goal = null; raf = 0; stir(); return; }
      show(between(trip.from, goal, t)); raf = requestAnimationFrame(glide); return;
    }
    show(near || calm() ? goal : cur.map(function (c, i) { return c + d[i] * .3; }));
    if (near || calm()) { goal = null; raf = 0; stir(); } else raf = requestAnimationFrame(glide);
  }
  function to(v, loose) { goal = clamp(v, loose); trip = loose ? { from: cur.slice(0, 4), on: performance.now() } : null; if (!raf) raf = requestAnimationFrame(glide); }
  /* the way to a home picked in the list: one even zoom and move together, slow at both ends, in the town map's time */
  var trip = null;
  function between(a, b, t) {
    var e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, w = a[2] * Math.pow(b[2] / a[2], e), h = w * full[3] / full[2], u = Math.abs(a[2] / b[2] - 1) < .02 ? e : (w - a[2]) / (b[2] - a[2]);
    function mid(i) { var p = a[i] + a[i + 2] / 2, q = b[i] + b[i + 2] / 2; return p + (q - p) * u; }
    return [mid(0) - w / 2, mid(1) - h / 2, w, h];
  }
  /* by: how many times closer; fx, fy: the spot that stays put, as a share of the frame */
  function zoom(by, fx, fy) {
    var v = goal || cur, w = Math.max(full[2] / 8, Math.min(full[2], v[2] / by)), h = w * full[3] / full[2];
    to([v[0] + (v[2] - w) * fx, v[1] + (v[3] - h) * fy, w, h]);
  }

  /* where the large map stands: across the whole top section, never leaving part of it showing, and as tall as the screen has room for */
  function room() {
    if (phone) { var q = stage.getBoundingClientRect(); return { x: 0, y: 0, w: q.width, h: q.height, strip: 0, all: 0, shift: 0, alone: false }; }
    var r = row.getBoundingClientRect(), m = hm.getBoundingClientRect(), strip = Math.max(30, Math.round(m.top - r.top)), head = document.querySelector('.sp-header'), under = 12;
    if (head && /fixed|sticky/.test(getComputedStyle(head).position)) under = Math.max(12, head.getBoundingClientRect().bottom + 12);
    var tall = innerHeight - Math.max(under, r.top) - strip - 20, shift = 0, most = Math.min(innerHeight - 12 - strip - 20, r.width * .9), alone = most - tall > 50;
    /* scrolled too far down, or an ordinary monitor, where the page's header would cost the map a good part of its height: the page comes along and the
       header steps out while the map is open, so the map has the whole window and all of it is in view (Alex 2026-12-24: "consider whether or not that aspect ratio is actually going to fit on most monitors") */
    if (alone) under = 12;
    if (r.top < under || alone) { shift = r.top - under; tall = innerHeight - under - strip - 20; }
    /* a tall lake gets a slightly narrower map, in the middle, so the map runs solid to its sides */
    var h = Math.round(Math.max(360, Math.min(tall, r.width * .9))), w = o.span(r.width, h);
    return { x: r.left - m.left + (r.width - w) / 2, y: r.top - m.top + strip, w: w, h: h, strip: strip, all: r.height, shift: shift, alone: alone };
  }
  /* the header is out of the way only while the map is what the visitor is looking at */
  var solo = false, gone = false;
  function alone(on) { solo = on; header(); }
  function header() {
    var out = solo && row.getBoundingClientRect().bottom > 160, bar = document.querySelector('.sp-header'), root = document.documentElement.classList;
    if (out === gone) return;
    gone = out;
    if (!bar || calm()) return root.toggle('isg-lbalone', out);
    if (!out) root.remove('isg-lbalone');   /* it comes back once the map is nearly home, never over it */
    var run = bar.animate([{ opacity: out ? 1 : 0 }, { opacity: out ? 0 : 1 }], { duration: out ? 180 : 220, delay: out ? 0 : 240, easing: 'ease', fill: 'both' });
    run.onfinish = function () { if (out && gone) root.add('isg-lbalone'); run.cancel(); };
  }
  window.addEventListener('scroll', function () { if (solo) header(); }, { passive: true });
  function seat(at) {
    css(box, { left: at.x + 'px', top: at.y + 'px', right: 'auto', bottom: 'auto', width: at.w + 'px', height: at.h + 'px', 'min-height': '0', 'max-height': 'none', 'aspect-ratio': 'auto', margin: '0' });
    if (phone) return;
    /* the whole map fits the window; what is left of the top section under it is covered too */
    css(panel, { height: Math.max(at.strip + at.h + (at.alone ? 24 : 0), at.all) + 'px' }); panel.style.setProperty('--strip', at.strip + 'px');
  }
  function unseat() { box.style.cssText = small.css; }
  /* from one look of the map to another in one glide. The map is drawn once, for the large frame, and only moved */
  function glideBox(from, end, then, more) {
    var me = ++moving, B = { duration: LONG, easing: EASE, fill: 'both' };
    function map(s) { var k = s.r.w / s.v[2], K = full.w / full[2]; return 'translate(' + (s.r.x + (full[0] - s.v[0]) * k).toFixed(2) + 'px,' + (s.r.y + (full[1] - s.v[1]) * k).toFixed(2) + 'px) scale(' + (k / K).toFixed(5) + ')'; }
    function cut(s) { return 'inset(' + [s.r.y, full.w - s.r.x - s.r.w, full.h - s.r.y - s.r.h, s.r.x].map(function (n) { return n.toFixed(1) + 'px'; }).join(' ') + ')'; }
    function foot(s) { return phone ? 'none' : 'inset(-7px -7px ' + (s.r.big ? 0 : Math.max(0, panel.offsetHeight - parseFloat(panel.style.getPropertyValue('--strip')) - s.r.y - s.r.h)).toFixed(1) + 'px -7px)'; }
    svg.style.transformOrigin = '0 0';
    var runs = [svg.animate([{ transform: map(from) }, { transform: map(end) }], B), box.animate([{ clipPath: cut(from) }, { clipPath: cut(end) }], B),
      panel.animate([{ opacity: end.r.big ? 0 : 1 }, { opacity: end.r.big ? 1 : 0 }], { duration: end.r.big ? 260 : LONG, easing: 'ease', fill: 'both' }),
      /* the white behind the map ends where the map ends, so no second edge runs across the photos below */
      panel.animate([{ clipPath: foot(from) }, { clipPath: foot(end) }], B),
      dim.animate([{ opacity: end.r.big ? 0 : 1 }, { opacity: end.r.big ? 1 : 0 }], { duration: LONG, easing: 'ease', fill: 'both' })].slice(0, phone ? 3 : 5).concat(more ? more(from) : []), did = false;
    function done() { if (did || me !== moving) return; did = true; runs.forEach(function (a) { a.cancel(); }); then(); }
    runs[0].onfinish = done; setTimeout(done, LONG + 400);
  }
  function names(on) { box.classList.toggle('is-lbmove', !on); }
  /* The map grew as a bare picture and everything on it then snapped into place (Alex 2026-12-24: "the opening of the map is kind of a hard flash"). So the small map's
     names, signs and prices ride along at their own size while it grows, and glide to their new places once those are worked out. `s0`: how small the map starts */
  function ride(from) {
    var k = from.r.w / from.v[2], K = full.w / full[2], s0 = k / K, tx = from.r.x + (full[0] - from.v[0]) * k, ty = from.r.y + (full[1] - from.v[1]) * k, N = 12, how = { duration: LONG, easing: EASE, fill: 'both' }, runs = [], off = [];
    function at(n) { return 1 / (s0 + (1 - s0) * n / N); }
    function frames(f) { for (var n = 0, o = []; n <= N; n++) o.push(f(at(n))); return o; }
    [].forEach.call(svg.querySelectorAll('.isg-wnm text, g.isg-wb, text.isg-wl--zn, text.isg-wl--cn, text.isg-wl--co, text.isg-wdn, g.isg-wcn'), function (e) {
      if (e.closest('g.isg-wb, g.isg-wcn') !== (e.localName === 'g' ? e : null)) return;
      var q = e.getBBox(), m = e.transform.baseVal.consolidate(), t = m ? m.matrix : { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }, x = q.x + q.width / 2, y = q.y + q.height / 2;
      if (!q.width) return;
      x = [t.a * x + t.c * y + t.e, t.b * x + t.d * y + t.f]; y = x[1]; x = x[0];
      /* a name the large frame would cut (a phone's is narrower than its small map) fades out on the way instead */
      if (e.localName === 'text' && e.closest('.isg-wnm')) {
        var turned = Math.abs(t.b) > .02, hw = (turned ? Math.abs(t.a) * q.width + Math.abs(t.c) * q.height : q.width) / 2 * K, sx = (x - full[0]) * K;
        if (sx - hw < 0 || sx + hw > full.w) { off.push([x, y, q.width]); e.style.opacity = 0; runs.push(e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease', fill: 'both' })); }
      }
      runs.push(e.animate(frames(function (c) { return { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + c + ') translate(' + -x + 'px,' + -y + 'px) matrix(' + [t.a, t.b, t.c, t.d, t.e, t.f].join(',') + ')' }; }), how));
    });
    /* each line ends where its name is */
    [].forEach.call(svg.querySelectorAll('.isg-wtie'), function (p) {
      var q = p.__isgtie, zr = by(); if (!q) return;
      if (off.some(function (n) { return Math.abs(n[0] - q.at[0]) < n[2] * .55 && Math.abs(n[1] - q.at[1]) < 12 / K; })) { p.style.opacity = 0; runs.push(p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease', fill: 'both' })); }
      runs.push(p.animate(frames(function (c) { return { d: 'path("M' + q.l.map(function (e, i) { return i === q.end ? [q.at[0] + (e[0] - q.at[0]) * zr * c, q.at[1] + (e[1] - q.at[1]) * zr * c] : e; }).map(function (e) { return e[0].toFixed(2) + ' ' + e[1].toFixed(2); }).join('L') + '")' }; }), how));
    });
    /* prices lie over the map, not in it: each keeps to its own home */
    o.prices().forEach(function (s) {
      if (!s.g) return;
      var X = (s.h.p[0] - full[0]) * K, Y = (s.h.p[1] - full[1]) * K, off = [{ translate: (tx + X * s0 - X).toFixed(1) + 'px ' + (ty + Y * s0 - Y).toFixed(1) + 'px' }, { translate: '0px 0px' }];
      runs.push(s.g.animate(off, how), s.el.animate(off, how));
    });
    return riding = runs;
  }
  /* back on the small map: its names were taken off and put back in one go, so the style sheet's own fade never runs for them */
  function settle() {
    var me = ++moving; goal = null; svg.__isgHold = false;
    o.relay(function () {
      if (me !== moving) return;
      moving = 0; names(true); if (calm()) return;
      [].forEach.call(box.querySelectorAll('.isg-wnm, .isg-wdp, .isg-wdn, g.isg-wb, g.isg-wcn, text.isg-wl--zn, text.isg-wl--cn, text.isg-wl--co, .isg-whm'), function (e) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); });
    });
  }
  /* On a computer the small map and the large one trade places the way the Lake Map and the Area Map do (Alex 2026-12-25: "what about lake to fullscreen", "ditto"):
     the open one fades to plain gray, the plain sheet alone grows or shrinks, the other fades in as it settles. Same times as map-switch.js. busy: the change under way */
  var FADE = 160, SHEET = 560, NEAR = 400, busy = null;
  function later(f, ms) { var b = busy; b.t.push(setTimeout(function () { if (busy === b) f(); }, ms)); }
  function run(e, f, o) { var a = e.animate(f, Object.assign({ fill: 'both', easing: 'ease' }, o)); busy.a.push(a); return a; }
  function spotOf(e) { var a = e.getBoundingClientRect(), r = row.getBoundingClientRect(); return { left: a.left - r.left + 'px', top: a.top - r.top + 'px', width: a.width + 'px', height: a.height + 'px' }; }
  function begin(at, z) { var e = document.createElement('div'); e.className = 'isg-lbsheet'; Object.assign(e.style, at, { right: 'auto', zIndex: z }); row.appendChild(e); busy = { t: [], a: [], sheet: e, next: null }; }
  function finishFade() { if (!busy) return; var b = busy; busy = null; b.t.forEach(clearTimeout); b.a.forEach(function (a) { a.cancel(); }); b.sheet.remove(); if (!open) dim.remove(); if (b.next && open) b.next(); }
  /* the page's own street map sits under the lake map: it must not show through while the lake map is faded out */
  function under() { return [].filter.call(hm.children, function (e) { return e !== box; }).map(function (e) { return run(e, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 }); }); }
  function slideSheet(from, to) { Object.assign(busy.sheet.style, to); run(busy.sheet, [from, to], { duration: SHEET, easing: 'cubic-bezier(.45,.05,.1,1)' }); }
  function fadeOpen(lay) {
    var from = spotOf(box); begin(from, 86); row.appendChild(dim);
    run(busy.sheet, [{ opacity: 0 }, { opacity: 1 }], { duration: FADE }); run(dim, [{ opacity: 0 }, { opacity: 1 }], { duration: FADE + 120 });
    later(function () {
      under(); var hide = [box, panel].map(function (e) { return run(e, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 }); });
      lay(); busy.sheet.style.zIndex = 84; slideSheet(from, spotOf(box)); stand();
      /* its names are worked out behind the sheet, so the map comes in whole */
      var since = Date.now(); later(function look() {
        if ((asked || !laid) && Date.now() - since < NEAR + 700) return later(look, 40);
        hide.forEach(function (a) { a.cancel(); }); [box, panel].forEach(function (e) { run(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 420 }); });
        later(finishFade, Math.max(430, SHEET - (Date.now() - since) + 20));
      }, NEAR);
    }, FADE);
  }
  function fadeClose(home) {
    var from = spotOf(box); begin(from, 84); under();
    [box, panel].forEach(function (e) { run(e, [{ opacity: 1 }, { opacity: 0 }], { duration: FADE }); });
    later(function () {
      home(); put(); row.appendChild(dim); busy.sheet.style.zIndex = 86; busy.a.splice(0).forEach(function (a) { a.cancel(); });
      slideSheet(from, spotOf(box)); run(busy.sheet, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: NEAR }); run(dim, [{ opacity: 1 }, { opacity: 0 }], { duration: 340, delay: 380 });
      later(finishFade, NEAR + 440);
    }, FADE);
  }
  /* the large map stands: it can be used at once, while the places for its names are worked out */
  function stand() { if (o.homes) { o.homes.picked = null; o.homes.wide(true); } o.pin(false); moving = 0; goal = null; names(true); asked = laid = counted = null; sized = 0; show(full.slice()); }
  function grow() {
    if (open || moving || leaving || busy) return;
    if (!wide.matches && !window.isgMapBar) { isgBarFile(); if (!grow.wait) { grow.wait = setInterval(function () { if (window.isgMapBar || wide.matches) { clearInterval(grow.wait); grow.wait = 0; var f = grow.next || grow; grow.next = null; f(); } }, 60); setTimeout(function () { clearInterval(grow.wait); grow.wait = 0; }, 6000); } return; }
    if (hm.classList.contains('is-veil') || row.classList.contains('is-area')) return;
    phone = !wide.matches; isgNoPrompt(box);
    /* a phone's own pinch may have the small map zoomed: it starts from the whole view */
    if (phone) settleSmall();
    if (!phone && !calm()) return fadeOpen(lay);
    lay();
    if (calm()) { stand(); return; }
    o.pin(true);
    glideBox({ r: small.r, v: small.v }, { r: { x: 0, y: 0, w: full.w, h: full.h, big: 1 }, v: full }, stand, ride);
  }
  /* the map's place on the page keeps its plain ground while the map is away, or the listings map under it shows for a moment */
  function hold() { spot.textContent = ''; spot.style.cssText = 'position:absolute;background:#eee;overflow:hidden;left:' + box.offsetLeft + 'px;top:' + box.offsetTop + 'px;width:' + box.offsetWidth + 'px;height:' + box.offsetHeight + 'px;z-index:' + getComputedStyle(box).zIndex; }
  /* the frame, the page around it and the map's own view, all at once */
  function lay() {
    var b = box.getBoundingClientRect(), m = hm.getBoundingClientRect(), at;
    if (phone) { lift(); m = stage.getBoundingClientRect(); }
    at = room();
    small = { css: box.style.cssText, v: nums(), r: { x: b.left - m.left - at.x, y: b.top - m.top - at.y, w: b.width, h: b.height } };
    small.k = o.keep(); alone(at.alone);
    open = true; svg.__isgHold = true; svg.__isgBig = true;
    if (phone) { hold(); box.replaceWith(spot); stage.appendChild(box); document.documentElement.classList.add('isg-mapfs'); history.pushState({ isgMap: 1 }, ''); said = true; }
    else { controls(box); if (lists) lists.el.style.setProperty('--lc-room', at.h + 'px'); panel = side; row.appendChild(dim); row.appendChild(panel); hm.classList.add('is-lbig'); tabs.classList.add('is-over'); }
    box.classList.add('is-big'); seat(at);
    full = Object.assign(o.view(at.w, at.h), { w: at.w, h: at.h }); if (large && (large.w !== at.w || large.h !== at.h)) large = null;
    fit = b.width / at.w; write(full.slice()); o.wide(full); sizes(1);
    go.innerHTML = icon(SHRINK); go.setAttribute('aria-label', 'Close the large map'); go.title = 'Close'; box.classList.remove('is-in'); minus.disabled = true; plus.disabled = false;
    small.y = Math.abs(at.shift) > 2 ? [scrollY, scrollY + at.shift] : null;
    if (small.y) window.scrollBy({ top: at.shift, behavior: calm() ? 'auto' : 'smooth' });
  }
  /* a tapped lake's "View ..." button goes when the large map does, and on a tap elsewhere; a home's card (o.shut) goes with the map too (Alex 2026-12-25: "that button remains on the screen and it can't be dismissed") */
  function disarm() {
    [].forEach.call(box.querySelectorAll('a.is-arm'), function (a) { a.classList.remove('is-arm'); });
    [].forEach.call(box.querySelectorAll('.isg-wgo.is-on'), function (a) { a.classList.remove('is-on'); });
    if (window.ISG && ISG.water) ISG.water.__arm = null;
  }
  function put() {
    disarm(); o.shut(); if (o.homes) o.homes.wide(false); if (lists) { lists.el.remove(); lists = null; } open = false; fit = 1; svg.__isgBig = false; side.classList.remove('is-bare'); hm.classList.remove('is-lbig'); tabs.classList.remove('is-over'); box.classList.remove('is-big', 'is-in'); if (layer) { spot.replaceWith(box); clear(layer); layer = stage = bar = ground = null; face = 'lake'; flip++; document.documentElement.classList.remove('isg-mapfs'); } else { panel.remove(); dim.remove(); } unseat(); if (small.k) o.back(small.k); else o.fresh();
    write(small.v.slice()); sizes(1); go.innerHTML = icon(GROW); go.setAttribute('aria-label', 'Full screen'); go.title = 'Full screen'; settle();
  }
  /* closed from the Area Map: that map fades away over the page, whose own map is back in its place */
  function clear(l) {
    if (face !== 'area') return l.remove();
    function end() { if (!layer) svg.__isgArea.area.out(); l.remove(); } l.style.pointerEvents = 'none'; if (calm()) return end();
    fadeTo(l, 0, 260); setTimeout(end, 270);
  }
  function close(now) {
    if (busy) { if (now) { busy.next = null; finishFade(); } else { busy.next = close; return; } }
    clearTimeout(rest); earth.off(); o.drop(); asked = null; disarm(); o.shut();
    /* the step added for the phone's back button goes with the map */
    if (open && said) { said = false; history.back(); }
    if (!open || moving) { if (open && now) { moving++; o.pin(false); svg.getAnimations().concat(box.getAnimations(), panel.getAnimations(), dim.getAnimations(), riding).forEach(function (a) { a.cancel(); }); alone(false); if (small.y) window.scrollTo({ top: small.y[0], behavior: 'auto' }); put(); } return; }
    function home() { alone(false); /* the page goes back to where it was, unless the visitor has moved it since */
      if (small.y && Math.abs(scrollY - small.y[1]) < 4) window.scrollTo({ top: small.y[0], behavior: now || calm() ? 'auto' : 'smooth' }); }
    svg.__isgHold = true; goal = null;
    if (!phone && !now && !calm()) return fadeClose(home);
    names(false); home();
    if (now || calm() || face === 'area') return put();
    var was = cur.slice(); write(full.slice()); sizes(1);
    glideBox({ r: { x: 0, y: 0, w: full.w, h: full.h, big: 1 }, v: was }, { r: small.r, v: small.v }, put);
  }
  go.addEventListener('click', function () { if (open) close(); else grow(); });
  shut.addEventListener('click', function () { close(); go.focus({ preventScroll: true }); });
  plus.addEventListener('click', function () { zoom(1.7, .5, .5); }); minus.addEventListener('click', function () { zoom(1 / 1.7, .5, .5); }); back.addEventListener('click', function () { to(full.slice()); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open && !leaving) close(); });
  window.addEventListener('popstate', onBack);
  /* the two words above the map: Area Map puts this one away first, Lake Map closes it */
  document.addEventListener('click', function (e) {
    var t = open && e.target.closest && e.target.closest('.isg-wtabs button'); if (!t) return;
    if (t === tabs.querySelector('button') && !leaving) close();   /* Area Map: leave(), called by the switch */
  }, true);
  /* Area Map pressed while the large map is open: its picture has faded to plain gray (map-switch.js); the gray sheet eases to the height of the area map's own,
     which already lies under it, and the small map is laid out again only after that, out of sight, so nothing stutters */
  var leaving = null;
  function finish() { if (!leaving) return; var l = leaving; leaving = null; clearTimeout(l.t); l.home(); l.sheet.remove(); moving++; svg.getAnimations().concat(box.getAnimations(), panel.getAnimations(), riding).forEach(function (a) { a.cancel(); }); o.pin(false); put(); tabs.classList.add('is-over'); }
  function leave(fade, grow, then) {
    var l = leaving = { t: 0, sheet: document.createElement('div') }, from = Date.now(), was = small.y;
    /* the header comes back and the page returns to where it was, once, also when the visitor turns back at once */
    l.home = function () { l.home = function () {}; alone(false); if (was && (moving || Math.abs(scrollY - was[1]) < 4)) window.scrollTo({ top: was[0], behavior: calm() ? 'auto' : 'smooth' }); };
    clearTimeout(rest); earth.off(); o.drop(); asked = null; panel.classList.add('is-bare');
    (function go() {
      if (leaving !== l) return;
      /* still growing: it gets there first */
      if (moving || busy || Date.now() - from < fade) { l.t = setTimeout(go, moving || busy ? 30 : fade - (Date.now() - from)); return; }
      var strip = parseFloat(panel.style.getPropertyValue('--strip')), end = row.getBoundingClientRect().height - strip, how = { duration: grow, easing: 'cubic-bezier(.45,.05,.1,1)', fill: 'both' };
      l.home(); moving++; svg.__isgHold = true; goal = null; clearTimeout(rest);
      l.sheet.className = 'isg-lbsheet'; l.sheet.style.top = strip + 'px'; l.sheet.style.height = end + 'px'; row.appendChild(l.sheet); panel.remove(); then();
      if (calm()) return finish();
      l.sheet.animate([{ height: full.h + 'px' }, { height: end + 'px' }], how); dim.animate([{ opacity: 1 }, { opacity: 0 }], how);
      /* the area map underneath shows through as the sheet settles */
      l.sheet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: grow * .28, delay: grow * .72, easing: 'ease', fill: 'both' });
      l.t = setTimeout(function () { l.sheet.remove(); dim.remove(); l.t = setTimeout(finish, 700); }, grow + 10);
    })();
  }
  svg.__isgLarge = { area: openArea, grow: function () { if (open || moving || busy) return false; grow(); return true; }, open: function () { return open ? parseFloat(panel.style.getPropertyValue('--strip')) + full.h : 0; }, leave: leave, finish: finish };
  var late = 0;
  window.addEventListener('resize', function () {
    if (!open || leaving) return;
    if (wide.matches === phone) return close(true);
    clearTimeout(late); late = setTimeout(function () { if (!open || moving) return; svg.__isgHold = true; earth.off(); box.style.cssText = small.css; alone(false); var at = room(); alone(at.alone); seat(at); fit *= full.w / at.w; full = Object.assign(o.view(at.w, at.h), { w: at.w, h: at.h }); write(full.slice()); o.wide(full); sizes(1); large = null; stand(); }, 160);
  });

  box.addEventListener('wheel', function (e) {
    if (e.target.closest('.isg-lc')) return;
    if (!open || e.ctrlKey && !e.deltaY) return;
    e.preventDefault(); if (moving) return;
    var b = svg.getBoundingClientRect(), d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
    zoom(Math.exp(-Math.max(-240, Math.min(240, d)) * (e.ctrlKey ? .01 : .0022)), (e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
  }, { passive: false });
  isgWholeTap(box, function () { return !open; }, function () { grow(); });
  /* one finger or the mouse moves the map, two fingers zoom it; a press that moved is not a click on a lake or a price */
  var on = {}, was = null, dragged = false;
  function held() { return Object.keys(on).map(function (k) { return on[k]; }); }
  function grab() { var p = held(); was = p.length ? { v: (goal || cur).slice(), x: p.reduce(function (a, q) { return a + q[0]; }, 0) / p.length, y: p.reduce(function (a, q) { return a + q[1]; }, 0) / p.length, d: p[1] ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) || 1 : 0 } : null; }
  box.addEventListener('pointerdown', function (e) {
    if (!Object.keys(on).length) dragged = false;
    if (open && lists && lists.open() === 'filter' && !e.target.closest('.isg-lc')) lists.close();
    if (!open || moving || e.button > 0 || e.target.closest('button,.isg-lc')) return;
    on[e.pointerId] = [e.clientX, e.clientY]; grab();
  });
  window.addEventListener('pointermove', function (e) {
    if (!on[e.pointerId] || !was || !open) return;
    on[e.pointerId] = [e.clientX, e.clientY];
    var p = held(), x = p.reduce(function (a, q) { return a + q[0]; }, 0) / p.length, y = p.reduce(function (a, q) { return a + q[1]; }, 0) / p.length;
    if (!dragged && p.length < 2 && Math.hypot(x - was.x, y - was.y) < 5) return;
    dragged = true; box.classList.add('is-drag');
    var b = svg.getBoundingClientRect(), by = p[1] && was.d ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / was.d : 1, w = Math.max(full[2] / 8, Math.min(full[2], was.v[2] / by)), h = w * full[3] / full[2];
    goal = null; show(clamp([was.v[0] + was.v[2] * (was.x - b.left) / b.width - w * (x - b.left) / b.width, was.v[1] + was.v[3] * (was.y - b.top) / b.height - h * (y - b.top) / b.height, w, h]));
  });
  /* the page opens a lake as the mouse button comes up (isg-water), before any click: heard first here, so the end of a drag never reaches it */
  ['pointerup', 'pointercancel'].forEach(function (n) { window.addEventListener(n, function (e) { if (!on[e.pointerId]) return; delete on[e.pointerId]; box.classList.remove('is-drag'); grab(); if (dragged) e.stopPropagation(); }, true); });
  box.addEventListener('dragstart', function (e) { if (open) e.preventDefault(); });
  box.addEventListener('click', function (e) {
    if (dragged) { dragged = false; e.preventDefault(); e.stopPropagation(); return; }
    if (open && !e.target.closest('a,button')) disarm();
    /* open ground on the small map opens the large one; a lake or a price keeps its own link */
    if (!open && !e.target.closest('a,button,[data-wb],.isg-wgo')) grow();
  }, true);
  /* the phones' own two-finger zoom stays out of the large map */
  hm.addEventListener('touchstart', function (e) { if (open && box.contains(e.target)) e.stopPropagation(); }, { capture: true, passive: true });
}
