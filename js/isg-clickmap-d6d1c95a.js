/* ISG CLICKABLE MAP. One map for any page: put an empty element on the page and this file draws it.
     <div class="isg-clickmap" data-area="all" data-by="county"></div>
   Options are in README.md. The look is the county maps' own: grey land, white lines between places, navy water, #2f4b62 under the
   pointer, Manrope names. A mouse hovers and clicks through. A finger's first tap shades the place and shows a card with its View button;
   a map whose places are too small for a finger opens full screen instead. Leaves every other map on the site alone. */
(function () {
'use strict';
if (window.ISG_CLICKMAP) { return; }
var D = document, W = window, NS = 'http://www.w3.org/2000/svg';
var RATIO = {"ashland-county":2.0385,"barron-county":1.0026,"bayfield-county":1.496,"burnett-county":0.8719,"counties":0.927,"douglas-county":1.3712,"iron-county":1.4358,"price-county":1.3527,"rusk-county":0.5773,"sawyer-county":0.8567,"towns":0.927,"washburn-county":1.4542};
var BASE = W.ISG_CLICKMAP_DATA || (D.currentScript && D.currentScript.src || '').replace(/js\/[^\/]*$/, 'clickmap/');
var CSS = ".isgcm{position:relative;width:100%;}.isgcm.is-off{display:none;}.isgcm *,.isgcm-fs *{box-sizing:border-box;}.isgcm__st{position:relative;margin:0 auto;opacity:0;transition:opacity .25s ease;-webkit-tap-highlight-color:transparent;}.is-ready>.isgcm__st{opacity:1;}.isgcm__svg{display:block;position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;}.isgcm__w{fill:#0C0F24;}.isgcm__land{fill:#eeeeee;}.isgcm__still{pointer-events:none;}.isgcm__a{cursor:pointer;outline:0;-webkit-tap-highlight-color:transparent;}.isgcm__a path{fill:#eeeeee;transition:fill .12s;}.isgcm__a.is-here path{fill:#506caa;}.isgcm__a.is-on path{fill:#2f4b62;}.isgcm__a.is-none{cursor:default;}.isgcm__b,.isgcm__b2{fill:none;stroke:#fff;stroke-width:2.5px;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke;pointer-events:none;}.isgcm__b2{stroke-width:1.2px;}.isgcm__b.is-major{stroke-width:3.5px;}.isgcm__r{fill:none;stroke:#9fb0c4;stroke-width:1.3px;vector-effect:non-scaling-stroke;pointer-events:none;}.isgcm__lk{cursor:pointer;outline:0;-webkit-tap-highlight-color:transparent;}.isgcm__lk path{fill:#0C0F24;stroke:transparent;stroke-width:6px;vector-effect:non-scaling-stroke;transition:fill .12s;}.isgcm__lk.is-on path{fill:#3d6a9e;}.isgcm__lay{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;display:block;}.isgcm__lay text{text-anchor:middle;stroke:#eeeeee;stroke-width:4px;stroke-linejoin:round;paint-order:stroke;fill:#0C0F24;}.isgcm__lay .isgcm__c{font:800 12px Manrope,sans-serif;letter-spacing:1.3px;}.isgcm__lay .isgcm__t{font:600 13px Manrope,sans-serif;}.isgcm__lay .is-t1{font-weight:800;font-size:15px;}.isgcm__lay .is-t2{font-weight:800;}.isgcm__lay .is-t3{font-size:12.5px;}.isgcm__lay .isgcm__n{font:400 12px Roboto,Arial,sans-serif;fill:#55535f;}.isgcm__lay .isgcm__s{font:500 13px Manrope,sans-serif;fill:#fff;stroke:#0C0F24;}.isgcm__lay .isgcm__l{font:400 12px Roboto,Arial,sans-serif;fill:#14304A;}.isgcm__g{transition:opacity .2s ease;}.isgcm__g.is-h{opacity:0;}.isgcm__g.is-bare .isgcm__n{display:none;}.isgcm__g.is-none text{fill:#686672;}.isgcm__g.is-sel text{fill:#fff;stroke:#2f4b62;}.isgcm__g.is-here text{fill:#fff;stroke:#506caa;}.isgcm__g.is-sel .isgcm__l{fill:#000;stroke:#fff;font-weight:600;}.isgcm__pin{fill:#506caa;stroke:#fff;stroke-width:1.5px;}.isgcm__tip{position:absolute;z-index:3;background:#0C0F24;color:#fff;padding:6px 10px;font:600 13px/1.2 Manrope,sans-serif;white-space:nowrap;pointer-events:none;visibility:hidden;}.isgcm__tip.is-on{visibility:visible;}.isgcm__card{position:absolute;z-index:4;width:max-content;min-width:170px;max-width:min(280px,100%);background:#0C0F24;color:#fff;padding:12px 14px;font:400 13px/1.35 Roboto,Arial,sans-serif;visibility:hidden;opacity:0;transition:opacity .18s ease;text-align:left;}.isgcm__card.is-on{visibility:visible;opacity:1;}.isgcm__cs{font-size:12px;opacity:.75;}.isgcm__ch{font:600 18px/1.25 Manrope,sans-serif;}.isgcm__cn{padding-top:2px;}.isgcm__cr{display:flex;justify-content:space-between;gap:18px;padding-top:4px;}.isgcm__cr b{font:600 13px/1.35 Manrope,sans-serif;}.isgcm__card a.isgcm__go{display:block;margin-top:10px;background:#fff;color:#000;padding:13px 14px;font:500 13px/1.2 Roboto,Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-align:center;text-decoration:none;}.isgcm-fs{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;display:flex;flex-direction:column;background:#fff;color:#000;overflow:hidden;overscroll-behavior:none;touch-action:none;outline:0;animation:isgcmin .18s ease;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-text-size-adjust:100%;text-size-adjust:100%;}@keyframes isgcmin{from{opacity:0}to{opacity:1}}.isgcm__top{flex:none;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) 10px 8px 16px;}.isgcm__ti{flex:1 1 auto;min-width:0;font:800 18px/1.2 Manrope,sans-serif;}.isgcm__top button.isgcm__bt{flex:none;margin:0;border:0;border-radius:0;box-shadow:none;background:#0C0F24;color:#fff;font:500 12px/1 Roboto,sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:16px;cursor:pointer;}.isgcm__fst{flex:1 1 0;min-height:0;position:relative;overflow:hidden;touch-action:none;margin-bottom:env(safe-area-inset-bottom,0px);}.isgcm__fst>.isgcm__card{left:10px;bottom:10px;}html.isg-mapfs{overflow:hidden;}html.isg-mapfs a.isg-ham,html.isg-mapfs .mdp-readabler-trigger-button-box,html.isg-mapfs .rev_cta_container,html.isg-mapfs .awesome-frontend-nav{display:none !important;}@media (prefers-reduced-motion:reduce){.isgcm__st,.isgcm__g,.isgcm__a path,.isgcm__card{transition:none;}.isgcm-fs{animation:none;}}";
var files = {}, counts = {}, ctx = D.createElement('canvas').getContext('2d'), ptr = 'mouse';
var API = W.ISG_CLICKMAP = { mount: mount, count: siteCount };

function el(t, c, p, x) { var e = D.createElement(t); if (c) { e.className = c; } if (x != null) { e.textContent = x; } if (p) { p.appendChild(e); } return e; }
function sv(t, a, p, x) { var e = D.createElementNS(NS, t), k; for (k in a) { if (a[k] != null) { e.setAttribute(k, a[k]); } } if (x != null) { e.textContent = x; } if (p) { p.appendChild(e); } return e; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function num(n) { return Number(n).toLocaleString('en-US'); }
function wide(s, font, sp) { ctx.font = font; return ctx.measureText(s).width + (sp || 0) * s.length; }
function load(n) { if (!files[n]) { files[n] = fetch(BASE + n + '.json').then(function (r) { if (!r.ok) { throw new Error(n); } return r.json(); }).catch(function (e) { delete files[n]; throw e; }); } return files[n]; }
function json(s) { try { return s ? JSON.parse(s) : null; } catch (e) { if (W.console) { console.warn('isg-clickmap: cannot read', s); } return null; } }

/* The site's own search: the number beside a place is always the total of the search its link opens. */
function condOf(a, extra) {
  var name = a.n.replace(/ County$/, ''), loc;
  if (!a.zip) { loc = { county: [name + ' County, WI', name + ', WI'] }; }
  else {
    var S = W.ISG, slug = a.n.toLowerCase().split(' ').join('-');
    if (S && S.TOWNS && S.TOWNS[slug] && S.townCond) { return Object.assign({}, S.townCond(slug), extra); }
    loc = { zipCode: [a.zip] };
  }
  return Object.assign({ location: loc }, extra);
}
function searchUrl(c) { return '/listing/?condition=' + encodeURIComponent(JSON.stringify(c)) + '&listingSort=RELEVANCE&hideMap=0'; }
function siteCount(c) {
  var k = JSON.stringify(c);
  if (!counts[k]) {
    counts[k] = fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings&condition=' + encodeURIComponent(k) + '&pageSize=1&page=1&currPage=1&listingSort=RELEVANCE&listingType=all-listing&timezone=GMT-0500')
      .then(function (r) { return r.json(); }).then(function (j) { if (!j.data || typeof j.data.counts !== 'number') { throw new Error('no count'); } return j.data.counts; })
      .catch(function (e) { delete counts[k]; throw e; });
  }
  return counts[k];
}

/* NAMES keep one size on screen at every zoom. Each is placed once per resting view and only moves with the map in between. */
function Names(host, m, full) {
  var L = sv('svg', { 'class': 'isgcm__lay', 'aria-hidden': 'true' }, host), items = [];
  function add(k, x, y, pr, o) { o.g = sv('g', { 'class': 'isgcm__g is-h' }, L); items.push(Object.assign({ k: k, x: x, y: y, pr: pr, dx: 0, dy: 0, on: false, oy: 0 }, o)); return o.g; }
  var small = false;
  m.pins.forEach(function (p, i) {
    var w = p.label ? wide(p.label, '600 13px Manrope') + 4 : 0, g = add('p' + i, p.x, p.y, 100, { w: 24, h: 30, oy: -13, pin: 1, must: 1 });
    sv('path', { d: 'M0 0C-3-6-9-9.5-9-16.5A9 9 0 0 1 9-16.5C9-9.5 3-6 0 0Z', 'class': 'isgcm__pin' }, g); sv('circle', { cx: 0, cy: -16.5, r: 3.4, fill: '#fff' }, g);
    if (p.label) { sv('text', { 'class': 'isgcm__t' }, add('p' + i, p.x, p.y, 99, { w: w, h: 16, oy: 10, pinName: 1, c: [[0, 0], [w / 2 + 14, -24], [-w / 2 - 14, -24]] }), p.label).setAttribute('dy', '4.5'); }
  });
  if (m.d.supl) { sv('text', { 'class': 'isgcm__s', dy: '4.5' }, add('sup', m.d.supl[0], m.d.supl[1], 80, { w: wide('Lake Superior', '500 13px Manrope') + 6, h: 18, c: [[0, 0], [0, -14], [0, 14], [-30, 0], [30, 0]] }), 'Lake Superior'); }
  m.areas.forEach(function (a) {
    var cty = !a.zip, tc = cty ? 'isgcm__c' : 'isgcm__t is-t' + a.tier, f = cty ? '800 12px Manrope' : ['', '800 15px', '800 13px', '600 12.5px'][a.tier] + ' Manrope', t = cty && m.all ? a.n.replace(/ County$/, '').toUpperCase() : a.n;
    var g = add(a.k, a.x, a.y, 60 + Math.min(9, a.w * a.h / 4000) + (3 - a.tier) * 10, { w: 0, h: 0, area: a, c: [[0, 0], [0, -12], [0, 12], [0, -22], [0, 22], [-18, 0], [18, 0], [-22, -14], [22, -14], [-22, 14], [22, 14], [0, -32], [0, 32], [34, 0], [-34, 0]] });
    var it = items[items.length - 1]; it.nm = sv('text', { 'class': tc }, g, t); it.sub = sv('text', { 'class': 'isgcm__n' }, g, ''); it.nw = wide(t, f, cty ? 1.3 : 0) + 4;
  });
  if (!m.all) { m.lakes.forEach(function (l) { sv('text', { 'class': 'isgcm__l', dy: '4' }, add(l.k, l.x, l.b[3], 30 + Math.min(20, Math.sqrt(l.ac) / 3), { w: wide(l.n, '400 12px Roboto') + 4, h: 14, oy: 9, lake: l }), l.n); }); }
  function text(o, v) { var s = o.area.sub(full && (!m.all || v.s >= 1.1)); if (s !== o.st) { o.st = s; o.sub.textContent = s; } var two = !!s; o.w = Math.max(o.nw, s ? wide(s, '400 12px Roboto') + 4 : 0); o.h = two ? 30 : 16; o.two = two; }
  function move(v) { for (var i = 0; i < items.length; i++) { var o = items[i]; if (o.on || o.was) { o.g.setAttribute('transform', 'translate(' + ((o.x - v.x) * v.s + o.dx).toFixed(1) + ' ' + ((o.y - v.y) * v.s + o.dy).toFixed(1) + ')'); } } }
  var land = null, pt = null;
  function dry(r, v) {
    land = land || host.querySelector('.isgcm__land');
    return [[0, 0], [1, 0], [0, 1], [1, 1]].every(function (q) { pt.x = v.x + (q[0] ? r[2] - 3 : r[0] + 3) / v.s; pt.y = v.y + (q[1] ? r[3] - 3 : r[1] + 3) / v.s; return land.isPointInFill(pt); }); }
  function own(a, r, v) { pt = pt || host.querySelector('svg').createSVGPoint(); a.el = a.el && host.contains(a.el) ? a.el : shapes(host, a.k)[0].firstChild; pt.x = (r[0] + r[2]) / 2 / v.s + v.x; pt.y = (r[1] + r[3]) / 2 / v.s + v.y; return a.el.isPointInFill(pt); }
  function wet(r, v) { return m.water.some(function (l) { var b = l.b; return b && (r[0] / v.s + v.x) < b[2] && (r[2] / v.s + v.x) > b[0] && (r[1] / v.s + v.y) < b[3] && (r[3] / v.s + v.y) > b[1]; }); }
  function place(v, sel, keep) {
    var air = m.all && m.areas.length > 20 ? 10 : 2;
    var B = keep ? [keep] : [];
    function hit(r) { return B.some(function (b) { return r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]; }); }
    items.slice().sort(function (a, b) { return (b.must || 0) - (a.must || 0) || (b.k === sel) - (a.k === sel) || b.pr - a.pr; }).forEach(function (o) {
      var me = o.k === sel || (o.area && o.area.here), px = (o.x - v.x) * v.s, py = (o.y - v.y) * v.s + o.oy, got = null, bare = false, c = o.c || [[0, 0]], ps, i, r, w, h;
      if (o.area) { text(o, v); }
      var want = !(o.lake && !me && Math.max(o.lake.b[2] - o.lake.b[0], o.lake.b[3] - o.lake.b[1]) * v.s < 26);
      /* a town or county name goes on open land of its own first, then beside a lake; only a city or a county may hang over the edge */
      var tries = o.area ? (me ? [[0, 2]] : [[0, 0], [0, 1]].concat(o.two ? [[1, 0], [1, 1]] : [], o.area.tier < 3 ? [[1, 2]] : [])) : [[0, 2]], gap = o.area && !me ? air : 0;
      for (ps = 0; want && !got && ps < tries.length; ps++) {
        bare = !!tries[ps][0]; w = bare ? o.nw : o.w; h = bare || !o.two ? 16 : o.h;
        for (i = 0; i < c.length && !got; i++) {
          var x = px + c[i][0], y = py + c[i][1], ex = 0; r = [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
          if (!o.pin && !o.lake) { ex = Math.max(0, 2 - r[0]) - Math.max(0, r[2] - v.w + 2); if (Math.abs(ex) <= 40) { r[0] += ex; r[2] += ex; } else { ex = 0; } }
          if (!o.must && (r[0] < 1 || r[2] > v.w - 1 || r[1] < 1 || r[3] > v.h - 1)) { continue; }
          if (!o.must && !me && hit([r[0] - gap, r[1] - gap / 3, r[2] + gap, r[3] + gap / 3])) { continue; }
          if (tries[ps][1] < 2 && !(own(o.area, r, v) && dry(r, v))) { continue; }
          if (tries[ps][1] < 1 && wet(r, v)) { continue; }
          got = [c[i][0] + ex, c[i][1]]; B.push(r);
        }
      }
      o.on = !!got; o.was = true; if (got) { o.dx = got[0]; o.dy = got[1] + o.oy; o.r = r; }
      if (o.area) { o.nm.setAttribute('dy', o.two && !bare ? '-3' : '4.5'); o.sub.setAttribute('dy', '12'); }
      o.g.setAttribute('class', 'isgcm__g' + (got ? '' : ' is-h') + (o.area && me ? ' is-sel' : '') + (o.area && o.area.here ? ' is-here' : '') + (o.lake && me ? ' is-sel' : '') + (bare ? ' is-bare' : '') + (o.area && o.area.none ? ' is-none' : ''));
      if (me && got) { L.appendChild(o.g); }
    });
    move(v);
  }
  return { place: place, move: move, items: items, el: L };
}

/* THE DRAWING, used on the page and, with the links taken off, in full screen */
function drawMap(m, host, links) {
  var d = m.d, s = sv('svg', { viewBox: '0 0 ' + d.W + ' ' + d.H, 'class': 'isgcm__svg', role: links ? 'group' : 'img', 'aria-label': m.title }, host);
  if (d.sup) { sv('path', { d: d.sup, 'class': 'isgcm__w' }, s); }
  sv('path', { d: d.land, 'class': 'isgcm__land', 'fill-rule': 'evenodd' }, s);
  var g = sv('g', { 'class': 'isgcm__as' }, s);
  m.areas.forEach(function (a) {
    var h = links && !a.none ? a.url : null, e = sv('a', { 'data-k': a.k, 'class': 'isgcm__a' + (a.here ? ' is-here' : '') + (a.none ? ' is-none' : ''), href: h, 'aria-label': a.say() }, g);
    sv('path', { d: a.p, 'fill-rule': 'evenodd' }, e);
  });
  if (d.b2) { sv('path', { d: d.b2, 'class': 'isgcm__b2' }, s); }
  sv('path', { d: d.b, 'class': 'isgcm__b' + (d.b2 ? ' is-major' : '') }, s);
  g = sv('g', { 'class': 'isgcm__ws' }, s);
  d.rv.forEach(function (r) { sv('path', { d: r[1], 'class': 'isgcm__r' }, g); });
  m.water.forEach(function (l) {
    if (l.url) { sv('path', { d: l.p }, sv('a', { 'data-k': l.k, 'class': 'isgcm__lk', href: links ? l.url : null, 'aria-label': l.n, tabindex: '-1' }, g)); } else { sv('path', { d: l.p, 'class': 'isgcm__w isgcm__still' }, g); }
  });
  return s;
}
function shapes(s, k) { return [].filter.call(s.querySelectorAll('[data-k]'), function (e) { return e.getAttribute('data-k') === k; }); }
function light(s, k) { [].forEach.call(s.querySelectorAll('.is-on'), function (e) { e.classList.remove('is-on'); }); if (k) { shapes(s, k).forEach(function (e) { e.classList.add('is-on'); }); } }
function thing(m, k) { return m.areas.concat(m.lakes).filter(function (a) { return a.k === k; })[0] || null; }

function card(box, m, o) {
  box.textContent = '';
  if (o.over) { el('div', 'isgcm__cs', box, o.over); }
  el('div', 'isgcm__ch', box, o.n);
  if (o.zip) { el('div', 'isgcm__cs', box, o.zip); }
  if (o.ac) { var r = el('div', 'isgcm__cr', box); el('span', '', r, 'Acres'); el('b', '', r, num(o.ac)); }
  if (o.count != null) { el('div', 'isgcm__cn', box, o.sub(true)); }
  if (o.url && !o.none) { el('a', 'isgcm__go', box, 'View ' + (m.word && !o.ac ? m.word : o.n)).href = o.url; }
  box.classList.add('is-on');
}

function mount(host, opt) {
  if (host.__isgcm) { return host.__isgcm; }
  opt = Object.assign({ area: host.dataset.area || 'all', by: host.dataset.by || 'county', search: json(host.dataset.search), word: host.dataset.word || '', counts: host.hasAttribute('data-counts'),
    here: host.dataset.here || '', pins: json(host.dataset.pins) || [], title: host.dataset.title || '', links: json(host.dataset.links), max: +host.dataset.max || 0, base: host.dataset.base || '' }, opt || {});
  var all = opt.area === 'all', file = all ? (opt.by === 'town' ? 'towns' : 'counties') : opt.area;
  style(); host.classList.add('isgcm'); host.textContent = '';
  var st = el('div', 'isgcm__st', host), R = RATIO[file] || 1, box = el('div', 'isgcm__card', st), M = { host: host, ready: null };
  box.setAttribute('aria-live', 'polite'); host.__isgcm = M;

  /* the whole map always shows, never taller than the screen under the header */
  function fit() {
    var h = D.querySelector('.sp-header'), hh = h && /fixed|sticky/.test(getComputedStyle(h).position) ? h.offsetHeight : 0, cw = host.clientWidth; if (!cw) { return false; }
    var w = Math.floor(Math.min(cw, opt.max || 1e9, Math.max(300, W.innerHeight - hh - 48) / R)); st.style.width = w + 'px'; st.style.height = Math.round(w * R) + 'px'; return true;
  }
  fit();
  M.ready = Promise.all([load(file), D.fonts && D.fonts.load ? Promise.all(['800 12px Manrope', '600 13px Manrope', '500 13px Manrope', '400 12px Roboto'].map(function (f) { return D.fonts.load(f).catch(function () {}); })) : 0]).then(function (q) { build(q[0]); }).catch(function (e) {
    host.classList.add('is-off'); st.remove(); if (W.console) { console.warn('isg-clickmap', e); } });

  function build(d) {
    var m = { d: d, all: all, word: opt.word, title: opt.title || ('Map of ' + d.n + ' by ' + (opt.by === 'town' || !all ? 'town' : 'county')) }, full = null, sel = '';
    var toUrl = function (u) { return u && u.charAt(0) === '/' ? opt.base + u : u; };
    m.areas = d.a.map(function (a) {
      var o = { k: a[0], n: a[1], zip: a[2], p: a[3], x: a[4], y: a[5], count: null, none: false };
      o.cond = condOf(o, opt.search); o.over = a[7]; o.tier = a[8];
      o.url = toUrl(opt.links && (opt.links[a[0]] || opt.links[a[1]] || opt.links[a[2]]) || (opt.search ? searchUrl(o.cond) : a[6]));
      o.here = !!opt.here && (opt.here === a[0] || opt.here === a[1] || opt.here === a[2]);
      o.sub = function (f) { return o.count != null ? (o.count ? num(o.count) + ' for sale' : 'None for sale') : (o.zip && f ? o.zip : ''); };
      o.say = function () { return o.n + (o.zip ? ' ' + o.zip : '') + (o.count != null ? ', ' + o.sub(true) : ''); };
      return o;
    });
    m.water = d.lk.map(function (l, i) { return { k: 'l' + i, n: l[0], ac: l[1], p: l[2], url: toUrl(l[3]), over: d.n }; }); m.lakes = m.water.filter(function (l) { return l.url; });
    m.pins = opt.pins.map(function (p) { var P = d.pj; return { x: (p.lng - P[0]) * P[2] * P[3] + P[4], y: (P[1] - p.lat) * P[3] + P[5], label: p.label || '', url: p.url || '' }; });
    var s = drawMap(m, st, true); st.insertBefore(s, box);
    [].forEach.call(s.querySelectorAll('.isgcm__still'), function (e, i) { var b = e.getBBox(); m.water.filter(function (l) { return !l.url; })[i].b = [b.x, b.y, b.x + b.width, b.y + b.height]; });
    m.areas.concat(m.lakes).forEach(function (o) { var b = shapes(s, o.k)[0].getBBox(); o.w = b.width; o.h = b.height; o.b = [b.x, b.y, b.x + b.width, b.y + b.height]; if (o.ac) { o.x = b.x + b.width / 2; } });
    var names = Names(st, m, false); st.insertBefore(names.el, box);
    M.map = m; M.svg = s;
    function view() { var w = st.clientWidth, h = st.clientHeight; return { x: 0, y: 0, s: w / d.W, w: w, h: h }; }
    function draw() { if (full || !fit()) { return; } names.place(view(), sel); }
    /* one test for the prompt and for the tap: places a finger can hit stay on the page, smaller ones open full screen */
    function small() { var v = view(), a = m.areas.map(function (o) { return Math.min(o.w, o.h) * v.s; }).sort(function (x, y) { return x - y; }); return a[Math.floor(a.length / 5)] < 44; }
    function mark() { if (!W.matchMedia('(hover: none), (pointer: coarse)').matches) { return; } var f = small(); s.__isgtapfs = f ? 1 : 0; s.style.touchAction = f ? 'pan-x pan-y' : ''; }
    draw(); mark(); host.classList.add('is-ready');
    var lw = host.clientWidth; new ResizeObserver(function () { if (host.clientWidth !== lw) { lw = host.clientWidth; pick(''); draw(); mark(); } }).observe(host);
    W.addEventListener('resize', function () { if (ptr === 'mouse') { draw(); mark(); } });
    if (D.fonts && D.fonts.ready) { D.fonts.ready.then(draw); }

    if (opt.counts) {
      var left = m.areas.slice(), go = function () { var a = left.shift(); if (!a) { return; }
        return Promise.resolve((opt.count || API.count)(a.cond, a)).then(function (n) {
          a.count = n; a.none = !n; [s].concat(full ? [full.svg] : []).forEach(function (q) { shapes(q, a.k).forEach(function (e) { e.classList.toggle('is-none', a.none); e.setAttribute('aria-label', a.say()); if (a.none) { e.removeAttribute('href'); } }); });
        }, function () { /* no number is better than a wrong one: the place keeps its link */ }).then(go); };
      M.counted = Promise.all([go(), go(), go()]).then(function () { draw(); if (full) { full.settle(); } });
    }

    function pick(k) {
      sel = k; light(s, k); var o = k && thing(m, k);
      if (!o) { box.classList.remove('is-on'); names.place(view(), ''); return; }
      card(box, m, o);
      /* the card takes the corner that covers least of the place it names */
      var v = view(), cw = box.offsetWidth, ch = box.offsetHeight, b = o.b.map(function (n) { return n * v.s; }), best = null;
      [['l', 'b'], ['r', 'b'], ['l', 't'], ['r', 't']].forEach(function (c) { var x = c[0] === 'l' ? 0 : v.w - cw, y = c[1] === 't' ? 0 : v.h - ch, a = Math.max(0, Math.min(x + cw, b[2]) - Math.max(x, b[0])) * Math.max(0, Math.min(y + ch, b[3]) - Math.max(y, b[1])); if (!best || a < best.a - 1) { best = { a: a, x: x, y: y }; } });
      box.style.left = best.x + 'px'; box.style.top = best.y + 'px';
      names.place(v, k, [best.x - 3, best.y - 3, best.x + cw + 3, best.y + ch + 3]);
    }
    function hover(k) { if (k === sel) { return; } sel = k; light(s, k); names.items.forEach(function (o) { if (o.area || o.lake) { var on = o.k === k; if (o.lake && !o.on) { return; } o.g.classList.toggle('is-sel', on || !!(o.area && o.area.here)); if (on) { names.el.appendChild(o.g); } } }); tip(k); }
    /* a place too small for its name on the page still says what it is under the pointer */
    var tp = el('div', 'isgcm__tip', st);
    function tip(k) { var o = k && thing(m, k), it = o && names.items.filter(function (q) { return q.k === k; })[0]; if (!o || (it && it.on && !it.g.classList.contains('is-bare'))) { tp.classList.remove('is-on'); return; }
      tp.textContent = o.n + (o.ac ? '' : o.sub(true) ? ', ' + o.sub(true) : ''); var v = view(); tp.classList.add('is-on'); tp.style.left = clamp((o.b[0] + o.b[2]) / 2 * v.s - tp.offsetWidth / 2, 0, v.w - tp.offsetWidth) + 'px'; var y = o.b[1] * v.s - tp.offsetHeight - 6; tp.style.top = (y < 0 ? o.b[3] * v.s + 6 : y) + 'px'; }
    function key(t) { var a = t && t.closest && t.closest('[data-k]'); return a && s.contains(a) && !a.classList.contains('is-none') ? a.getAttribute('data-k') : ''; }
    s.addEventListener('pointerover', function (e) { if (e.pointerType === 'mouse') { hover(key(e.target)); } });
    s.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hover(''); } });
    st.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { hover(key(e.target)); } }); st.addEventListener('focusout', function () { if (!box.classList.contains('is-on')) { hover(''); } });
    /* a finger never follows a link straight off the map; the finger decides, not the phone's word on hover support */
    M.tap = function (e) {
      if (full) { return; } var on = st.contains(e.target);
      if (box.contains(e.target)) { return; }
      if (!on) { if (box.classList.contains('is-on')) { pick(''); } return; }
      e.preventDefault(); e.stopPropagation();
      if (small()) { pick(''); full = fullScreen(m, function () { full = null; draw(); }, st); return; }
      var k = key(e.target); pick(k && k !== sel ? k : '');
    };
    maps.push(M);
    M.open = function (k) { if (!full) { full = fullScreen(m, function () { full = null; draw(); }, st, k); } return full; };
  }
  return M;
}

/* Two listeners for the whole page, however many maps it holds */
var maps = [];
W.addEventListener('pointerdown', function (e) { ptr = e.pointerType || 'mouse'; }, { capture: true, passive: true });
W.addEventListener('click', function (e) { var t = e.pointerType || ptr; if (t === 'mouse' || !t || (e.detail === 0 && !e.pointerType)) { return; } maps.slice().forEach(function (M) { M.tap(e); }); }, true);

/* FULL SCREEN: one finger moves, two zoom, a tap shows a card. Same frame, buttons and card as the county maps. */
function fullScreen(m, done, from, start) {
  var d = m.d, sy = W.pageYOffset, foc = D.activeElement, box = el('div', 'isgcm-fs', D.body), top = el('div', 'isgcm__top', box);
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', m.title); box.tabIndex = -1;
  el('div', 'isgcm__ti', top, d.n); var bR = el('button', 'isgcm__bt', top, 'Reset'), bC = el('button', 'isgcm__bt', top, 'Close'); bR.type = bC.type = 'button';
  var st = el('div', 'isgcm__fst', box), s = drawMap(m, st, false), names = Names(st, m, true), cd = el('div', 'isgcm__card', st); s.setAttribute('preserveAspectRatio', 'none'); cd.setAttribute('aria-live', 'polite');
  D.documentElement.classList.add('isg-mapfs');
  var V = { x: 0, y: 0, s: 1, w: 0, h: 0 }, rest = 1, sel = '', an = 0, fr = 0, inset = 0, open = true, MAX = 12;
  function restV() { V.w = st.clientWidth; V.h = st.clientHeight; rest = Math.min((V.w - 20) / d.W, (V.h - 20) / d.H); return { s: rest, x: d.W / 2 - V.w / rest / 2, y: d.H / 2 - V.h / rest / 2 }; }
  function lim(o) { var w = V.w / o.s, h = (V.h - inset) / o.s, q = 8 / o.s; o.x = w >= d.W + 2 * q ? d.W / 2 - w / 2 : clamp(o.x, -q, d.W + q - w); o.y = h >= d.H + 2 * q ? d.H / 2 - (inset ? h : V.h / o.s) / 2 : clamp(o.y, -q, d.H + q - h); return o; }
  function draw() { fr = 0; s.setAttribute('viewBox', V.x.toFixed(2) + ' ' + V.y.toFixed(2) + ' ' + (V.w / V.s).toFixed(2) + ' ' + (V.h / V.s).toFixed(2)); names.move(V); }
  function put(o) { V.x = o.x; V.y = o.y; V.s = o.s; if (!fr) { fr = requestAnimationFrame(draw); } }
  function settle() { if (!open) { return; } if (fr) { cancelAnimationFrame(fr); } draw(); names.place(V, sel, cd.classList.contains('is-on') ? [0, V.h - cd.offsetHeight - 14, cd.offsetWidth + 14, V.h] : null); }
  function stop() { if (an) { cancelAnimationFrame(an); an = 0; } }
  function glide(to, ms) {
    stop(); var a = { s: V.s, cx: V.x + V.w / V.s / 2, cy: V.y + V.h / V.s / 2 }, b = { s: to.s, cx: to.x + V.w / to.s / 2, cy: to.y + V.h / to.s / 2 }, t0 = 0;
    if (W.matchMedia('(prefers-reduced-motion:reduce)').matches) { V.x = to.x; V.y = to.y; V.s = to.s; settle(); return; }
    (function step(t) {
      if (t) { if (!t0) { t0 = t; } var k = Math.min(1, (t - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, sc = a.s * Math.pow(b.s / a.s, e), p = Math.abs(b.s - a.s) < 1e-4 ? e : (1 / sc - 1 / a.s) / (1 / b.s - 1 / a.s);
        V.s = sc; V.x = a.cx + (b.cx - a.cx) * p - V.w / sc / 2; V.y = a.cy + (b.cy - a.cy) * p - V.h / sc / 2; if (k >= 1) { an = 0; V.s = to.s; V.x = to.x; V.y = to.y; settle(); return; } draw(); }
      an = requestAnimationFrame(step); })(); }
  function shut0() { sel = ''; light(s, ''); cd.classList.remove('is-on'); inset = 0; }
  function pick(k, zoom) {
    var o = thing(m, k); if (!o || o.none) { shut0(); settle(); return; } hint(true, true); sel = k; light(s, k); card(cd, m, o); inset = Math.min(cd.offsetHeight + 20, V.h * .5);
    var b = o.b, w = b[2] - b[0], h = b[3] - b[1], room = V.h - inset, sc = V.s, cx = ((b[0] + b[2]) / 2 - V.x) * V.s, cy = ((b[1] + b[3]) / 2 - V.y) * V.s;
    if (zoom) { sc = clamp(Math.min(V.w / (Math.max(w, d.W / 9) * 1.4), room / (Math.max(h, d.H / 9) * 1.4)), rest, rest * MAX); }
    /* a place tapped on the map only moves if its card would cover it */
    if (zoom || (cy > room - 8 && cx < cd.offsetWidth + 40)) { glide(lim({ s: sc, x: (b[0] + b[2]) / 2 - V.w / sc / 2, y: (b[1] + b[3]) / 2 - room / sc / 2 }), zoom ? 600 : 400); } else { settle(); }
  }
  var PR = [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7], [12, 0], [-12, 0], [0, 12], [0, -12]];
  function at(px, py, q) { var e = D.elementFromPoint(px, py), a = e && e.closest && e.closest(q); return a && s.contains(a) ? a.getAttribute('data-k') : ''; }
  function tap(px, py) {
    var r = st.getBoundingClientRect(), k = '', i, o, X = px + r.left, Y = py + r.top;
    /* a name on the map answers for its place, then a lake with its own page, then the place under the finger */
    for (i = 0; i < names.items.length && !k; i++) { o = names.items[i]; if (o.on && o.lake && o.r && px > o.r[0] && px < o.r[2] && py > o.r[1] - 4 && py < o.r[3] + 4) { k = o.k; } }
    for (i = 0; i < PR.length && !k; i++) { k = at(X + PR[i][0], Y + PR[i][1], '.isgcm__lk'); }
    for (i = 0; i < PR.length && !k; i++) { k = at(X + PR[i][0], Y + PR[i][1], '.isgcm__a'); }
    if (k && k !== sel) { pick(k); } else { shut0(); glide(lim({ s: V.s, x: V.x, y: V.y }), 200); }
  }
  var g = null, vel = [0, 0], tm = 0;
  function pts(e) { var r = st.getBoundingClientRect(); return [].map.call(e.touches, function (t) { return [t.clientX - r.left, t.clientY - r.top]; }); }
  function mid(p) { return p.length > 1 ? [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2] : p[0]; }
  function base(p) { var c = mid(p); g = Object.assign(g || { mv: false, x0: c[0], y0: c[1] }, { d: p.length > 1 ? Math.max(20, Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1])) : 0, s: V.s, mx: V.x + c[0] / V.s, my: V.y + c[1] / V.s }); }
  function ctl(e) { return e.target.closest && e.target.closest('.isgcm__card'); }
  st.addEventListener('touchstart', function (e) { if (ctl(e)) { return; } stop(); var p = pts(e); vel = [0, 0]; if (p.length === 1) { g = null; } base(p); if (p.length > 1) { g.mv = true; hint(true); } }, { passive: true });
  st.addEventListener('touchmove', function (e) {
    if (e.cancelable) { e.preventDefault(); } if (!g) { return; } var p = pts(e);
    if (!g.mv) { if (Math.hypot(p[0][0] - g.x0, p[0][1] - g.y0) < 8) { return; } g.mv = true; base(p); }
    var c = mid(p), sc = p.length > 1 && g.d ? clamp(g.s * Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / g.d, rest, rest * MAX) : V.s, n = performance.now(), o = lim({ s: sc, x: g.mx - c[0] / sc, y: g.my - c[1] / sc }), dt = Math.max(1, n - tm);
    if (p.length === 1 && tm) { vel = [vel[0] * .6 + (V.x - o.x) * V.s / dt * .4, vel[1] * .6 + (V.y - o.y) * V.s / dt * .4]; } tm = n; put(o); }, { passive: false });
  function up(e) {
    if (!g) { return; } if (e.touches.length) { base(pts(e)); vel = [0, 0]; return; } var was = g; g = null; if (ctl(e)) { return; } if (e.cancelable) { e.preventDefault(); }
    if (!was.mv) { if (e.type === 'touchend') { tap(was.x0, was.y0); } return; }
    if (performance.now() - tm > 60 || Math.hypot(vel[0], vel[1]) < .15) { settle(); return; }
    var l = 0; (function fl(t) { if (t) { var dt = l ? Math.min(32, t - l) : 16, o = lim({ s: V.s, x: V.x - vel[0] * dt / V.s, y: V.y - vel[1] * dt / V.s }), q = Math.pow(.996, dt); l = t; V.x = o.x; V.y = o.y; draw(); vel = [vel[0] * q, vel[1] * q]; if (Math.hypot(vel[0], vel[1]) < .03) { an = 0; settle(); return; } } an = requestAnimationFrame(fl); })(); }
  st.addEventListener('touchend', up, { passive: false }); st.addEventListener('touchcancel', up, { passive: false });
  st.addEventListener('click', function (e) { if (ctl(e)) { return; } var r = st.getBoundingClientRect(); tap(e.clientX - r.left, e.clientY - r.top); });
  st.addEventListener('wheel', function (e) { e.preventDefault(); stop(); var r = st.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, sc = clamp(V.s * Math.pow(1.0015, -e.deltaY), rest, rest * MAX); put(lim({ s: sc, x: V.x + px / V.s - px / sc, y: V.y + py / V.s - py / sc })); clearTimeout(st.__w); st.__w = setTimeout(settle, 120); }, { passive: false });

  /* the site's own "Pinch to zoom" box, until the visitor has pinched */
  var hi = null;
  function hint(off, soft) {
    if (off) { if (!soft) { fullScreen.pinched = 1; } if (hi) { var q = hi; hi = null; q.classList.remove('is-on'); setTimeout(function () { q.remove(); }, 300); } return; }
    if (fullScreen.pinched || start || !D.getElementById('isg-pinch-css')) { return; }
    hi = el('span', 'isg-pinch isg-pinch--lt', st); hi.setAttribute('aria-hidden', 'true');
    hi.innerHTML = '<svg viewBox="0 0 28 28"><circle class="isg-pf1" cx="14" cy="14" r="3.5" fill="currentColor"/><circle class="isg-pf2" cx="14" cy="14" r="3.5" fill="currentColor"/></svg><span>Pinch to zoom</span>';
    setTimeout(function () { if (hi) { hi.classList.add('is-on'); } }, 350); setTimeout(function () { hint(true, true); }, 4350); }

  var lw = 0, lh = 0;
  function size() { if (st.clientWidth === lw && st.clientHeight === lh) { return; } var first = !lw, k = V.s / rest, cx = V.x + V.w / V.s / 2, cy = V.y + V.h / V.s / 2; lw = st.clientWidth; lh = st.clientHeight; stop(); var o = restV(); if (!first && k > 1.02) { o = lim({ s: rest * k, x: cx - V.w / (rest * k) / 2, y: cy - V.h / (rest * k) / 2 }); } V.x = o.x; V.y = o.y; V.s = o.s; settle(); }
  function onKey(e) { if (e.key === 'Escape') { close(); } else if (e.key === 'Tab') { var f = [].filter.call(box.querySelectorAll('button,a[href]'), function (x) { return getComputedStyle(x).visibility !== 'hidden'; }), i = f.indexOf(D.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } }
  function shut() {
    if (!open) { return; } open = false; stop(); W.removeEventListener('resize', size); W.removeEventListener('popstate', shut); D.removeEventListener('keydown', onKey); box.remove(); D.documentElement.classList.remove('isg-mapfs');
    if (Math.abs(W.pageYOffset - sy) > 1) { W.scrollTo(0, sy); } if (foc && foc.focus && foc !== D.body) { foc.focus({ preventScroll: true }); } done(); }
  function close() { if (!open) { return; } if (history.state && history.state.isgMap) { history.back(); setTimeout(shut, 250); } else { shut(); } }
  bR.addEventListener('click', function () { shut0(); glide(restV(), 450); }); bC.addEventListener('click', close);
  try { history.pushState({ isgMap: 1 }, ''); } catch (e) { /* a preview frame may refuse; Close still works */ }
  W.addEventListener('popstate', shut); W.addEventListener('resize', size); D.addEventListener('keydown', onKey);
  size(); box.focus({ preventScroll: true }); hint(); if (start) { setTimeout(function () { if (open) { pick(start, true); } }, 200); }
  return { svg: s, settle: settle, close: close, pick: pick, view: V, names: names };
}

function style() { if (!D.getElementById('isg-clickmap-css')) { var e = el('style'); e.id = 'isg-clickmap-css'; e.textContent = CSS; D.head.appendChild(e); } }
function scan() { [].forEach.call(D.querySelectorAll('.isg-clickmap'), function (h) { mount(h); }); }
if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', scan); } else { scan(); }
API.scan = scan;
})();
