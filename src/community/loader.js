/* Subdivision pages: the hero map gets two views, Community Map (the lots) and Area Map (the page's own Mapbox map).
   PAGES names the pages that have a lot file in community/. LIVE names the ones visitors see; the rest show only in browsers
   that opened a page with #cmap (#cmap-off ends it). */
(function () {
  var KIN = '.isg-kin{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}.isg-kin a{position:relative;display:block;height:260px;overflow:hidden;background:#0c0f24}'
    + '.isg-kin__img{position:absolute;inset:0;background-size:cover;background-position:center;transition:transform .4s ease}.isg-kin a:hover .isg-kin__img{transform:scale(1.03)}'
    + '.isg-kin__name{position:absolute;left:0;right:0;bottom:0;padding:40px 20px 18px;background:linear-gradient(rgba(12,15,36,0),rgba(12,15,36,.82));color:#fff;font:600 19px/1.25 Manrope,sans-serif;letter-spacing:.3px}'
    + '@media (max-width:767px){.isg-kin{grid-template-columns:repeat(2,minmax(0,1fr))}.isg-kin a{height:170px}.isg-kin a:last-child:nth-child(odd){grid-column:span 2}.isg-kin__name{font-size:15px;padding:30px 12px 12px}}';
  var LIVE = { 'bolder-pointe': 1, 'apostle-highlands': 1, 'brickyard-creek': 1, 'sawgrass': 1, 'telemark-village': 1, 'port-superior': 1, 'lakewoods': 1 }, PAGES = { '/wi/bayfield/bolder-pointe': 'bolder-pointe', '/wi/bayfield/apostle-highlands': 'apostle-highlands', '/wi/bayfield/brickyard-creek': 'brickyard-creek', '/wi/cornucopia/sawgrass': 'sawgrass', '/wi/cable/telemark-village': 'telemark-village', '/wi/bayfield/port-superior': 'port-superior', '/wi/cable/lakewoods': 'lakewoods' };
  var here = location.pathname.replace(/[/]+$/, ''), slug = PAGES[here];
  window.isgPlaceNumbers = null; // no numbers of its own, so the numbers row doesn't wait for them
  cards(); part(); kin();
  if (!slug) return;
  try {
    if (location.hash === '#cmap') localStorage.setItem('isg-cmap', '1');
    if (location.hash === '#cmap-off') localStorage.removeItem('isg-cmap');
    if (!LIVE[slug] && !localStorage.getItem('isg-cmap')) return;
  } catch (e) { if (!LIVE[slug]) return; }
  var BASE = window.ISG_COMMUNITY_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'community/')) || '';
  var data = fetch(BASE + slug + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });

  /* the state's transfer returns by parcel, date, price and lots in the sale, never a name: added to every month by a scheduled task, so
     it is read from the branch and not from the fixed version; the fixed copy stands in when that fails */
  function read(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  var sold = read('https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/claude/project-thread-ffulzj/community/sales.json').catch(function () { return read(BASE + 'sales.json'); }).then(function (j) { return j.sales || {}; }).catch(function () { return {}; });

  /* what the numbers row under the opening words shows when the MLS has fewer than 3 sales in a year (src/stats-row): the sales a visitor
     can open on this map, each once, and the lot counts */
  var tell; window.isgPlaceNumbers = new Promise(function (r) { tell = r; });
  function numbers(d, map) {
    var from = new Date(); from.setFullYear(from.getFullYear() - 5); from = from.toISOString().slice(0, 10); // the last five years, moving on by itself
    var seen = {}, sales = [], money = function (v) { return '$' + (v >= 999500 ? (v / 1e6).toFixed(2).replace(/0$/, '') + 'M' : Math.round(v / 1e3) + 'K'); };
    map.lots.forEach(function (o, i) {
      (o.sold || []).forEach(function (s) {
        var key = s.id ? 'm' + s.id : s.on + '|' + s.price + (s.lots > 1 ? '' : '|' + i + '|' + (s.unit || ''));
        if (seen[key] || !(s.price > 0) || !(s.on >= from)) return; seen[key] = 1; sales.push(s);
      });
    });
    sales = sales.filter(function (s) { return s.id || !sales.some(function (q) { return q.id && q.price === s.price && Math.abs(new Date(q.on) - new Date(s.on)) <= 10 * 864e5; }); });
    sales.sort(function (a, b) { return a.on < b.on ? 1 : -1; });
    var out = [], n = sales.length, by = sales.map(function (s) { return s.price; }).sort(function (a, b) { return a - b; });
    if (n > 2) out.push(['5-year sales', String(n)], ['Median sale', money(n % 2 ? by[(n - 1) / 2] : (by[n / 2 - 1] + by[n / 2]) / 2)]);
    if (n) out.push(['Last sale', money(sales[0].price)], ['Last sold', 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[+sales[0].on.slice(5, 7) - 1] + ' ' + sales[0].on.slice(0, 4)]);
    var count = (d.facts || []).filter(function (f) { return /^[0-9,]+$/.test(f[1]); });
    return { boxes: out.concat(count).slice(0, 6), note: (n ? 'Sales in the last 5 years, from state transfer records and the MLS.' : '') + (count.length ? (n ? ' ' : '') + 'Property counts from county records.' : '') };
  }

  /* the homes and their filters are the lake maps' own (src/list-controls) */
  var store = null;
  function listings() {
    var place = ((window.ISG && ISG.PLACES) || {})[here + '/'];
    if (!place || !place.ring) return Promise.resolve([]);
    store = isgHomeStore({ location: { mapPath: place.ring } }); return store.load();
  }

  function build(d, hm) {
    var st = document.createElement('style'); st.id = 'isg-community-css'; st.textContent = CSS; document.head.appendChild(st);
    /* a section, because the page stays hidden until its sections, headings and images hold still */
    var grown = null, host = document.createElement('section'); host.className = 'isg-cmhost'; hm.appendChild(host);
    var tabs = document.createElement('div'); tabs.className = 'isg-wtabs isg-cmtabs is-slide'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Map view');
    var bare = !hm.classList.contains('isg-heromap'), row = hm.closest('.cbl__row') || hm.parentNode;
    /* the live map's pins and key sit above anything laid over them, so they are out of sight while the lots show */
    var on = ['Community Map', 'Area Map'].map(function (t, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t;
      tabs.appendChild(b); return b;
    });
    /* the switch itself is the lake pages' own, one file for both: map-switch.js */
    var turn = isgMapSwitch({
      title: d.name, full: function () { return !!grown && grown.area(); }, page: function () { return !!grown && grown.lots(); },
      hm: hm, row: row, tabs: tabs, on: on, ground: '#fff', grow: 1, area: Object.assign({}, d, { inset: bare ? 28 : 0, town: here.split('/')[2] }),
      enter: function () { host.style.height = host.offsetHeight + 'px'; host.style.bottom = 'auto'; hm.classList.remove('isg-cmon'); }, // the box grows for the lists; the lots keep their size
      leave: function () { host.style.height = host.style.bottom = ''; hm.classList.add('isg-cmon'); if (window.ISG_COMMUNITY) ISG_COMMUNITY.size(); }
    }), slide = turn.slide;
    /* the page's phone fit moves the map between the text and the buttons; the names go with it */
    function seat() {
      var phone = bare || matchMedia('(max-width: 767px)').matches; hm.classList.toggle('isg-cmin', phone);
      if (phone ? tabs.parentNode !== hm : hm.nextSibling !== tabs) { if (phone) hm.appendChild(tabs); else hm.parentNode.insertBefore(tabs, hm.nextSibling); }
      slide();
    }
    seat(); window.addEventListener('resize', seat);
    new MutationObserver(seat).observe(hm.parentNode, { childList: true });
    hm.classList.add('isg-cmon'); turn.mark(0);
    /* the aerial comes in whole, then the map opens on it; without it the flat drawing stands in */
    var feed = listings(), go = function () { var map = window.ISG_COMMUNITY = isgCommunityMap(host, d, feed, sold); 
      /* only homes on one of the lots drawn here are listed and counted */
      if (store) { var got = map.ready.then(function () { store.keep(map.has); return store.all; }); store.load = function () { return got; }; }
      grown = isgCommunityFull(host, hm, map, d, tabs, store, turn.area); map.ready.then(function () { tell(numbers(d, map)); }, function () { tell(null); }); }; facts(d);
    go();
  }
  /* the server can keep an old copy of a town's page list that has no photo for a new community; its card then gets the photo here */
  function cards() {
    var PHOTO = { '/wi/cornucopia/sawgrass/': 'https://assets.agentfire3.com/uploads/sites/2744/2026/12/sawgrass-cornucopia-wi-aerial-view-768x384.fit.jpg' };
    if (!Object.keys(PHOTO).some(function (k) { return k.indexOf(here + '/') === 0 && k !== here + '/'; })) return;
    function put() {
      [].forEach.call(document.querySelectorAll('.isg-place'), function (a) {
        var src = PHOTO[a.pathname], box = a.querySelector('.isg-place__img--ring'); if (!src || !box) return;
        box.className = 'isg-place__img'; box.innerHTML = ''; box.style.backgroundImage = 'url("' + src + '")';
        a.classList.remove('isg-place--text'); a.classList.add('isg-place--photo');
      });
    }
    var eye = new MutationObserver(put); eye.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { eye.disconnect(); }, 20000); put();
  }
  /* a condominium inside a community names it, with a link, in its own grid of facts */
  function part() {
    var OF = { '/wi/bayfield/condos/port-superior': 1, '/wi/bayfield/condos/waterford-on-the-bay': 1, '/wi/bayfield/condos/brookside-hideaway': 1 }; if (!OF[here]) return;
    var n = 0; (function look() {
      var box = document.querySelector('.isg-condox__facts'); if (!box) { if (++n < 150) setTimeout(look, 100); return; }
      var f = document.createElement('div'), k = document.createElement('span'), v = document.createElement('span'), a = document.createElement('a'); f.className = 'isg-fact'; k.textContent = 'Part of';
      a.href = '/wi/bayfield/port-superior/'; a.textContent = 'Port Superior'; a.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:3px'; v.appendChild(a); f.appendChild(k); f.appendChild(v); box.appendChild(f);
    })();
  }
  /* the condominiums inside a community, as the photo cards town pages use, right above the homes for sale (Alex 2026-12-23, on a row of text
     links: "why not use cards for the condo pages. you basically hid it in there"). A condominium's own page shows the community and its neighbors */
  function kin() {
    var A = 'https://assets.agentfire3.com/uploads/sites/2744/2026/', C = '/wi/bayfield/condos/', ALL = [
      ['/wi/bayfield/port-superior', 'Port Superior', A + '12/port-superior-wi-aerial-view-768x384.fit.jpg'],
      [C + 'port-superior', 'Port Superior Village', A + '11/port-superior-bayfield-condominium-768x768.fit.jpg'],
      [C + 'waterford-on-the-bay', 'Waterford on the Bay', A + '11/waterford-on-the-bay-bayfield-condominium-color-768x768.fit.jpg'],
      [C + 'brookside-hideaway', 'Brookside Hideaway', A + '11/brookside-hideaway-bayfield-condominium-768x768.fit.jpg']];
    if (!ALL.some(function (c) { return c[0] === here; })) return;
    var n = 0; (function look() {
      var at = document.querySelector('.isg-sec-forsale'); if (!at) { if (++n < 150) setTimeout(look, 100); return; }
      var st = document.createElement('style'), sec = document.createElement('div'), box = document.createElement('div'), h = document.createElement('h2'), g = document.createElement('div');
      st.textContent = KIN; document.head.appendChild(st); sec.className = 'isg-sec cbl cbl__block'; sec.id = 'isg-sec-kin'; box.className = 'cbl__container container'; h.className = 'cb-title h2'; g.className = 'isg-kin';
      h.textContent = here === ALL[0][0] ? 'Condominiums In Port Superior' : 'More In Port Superior';
      ALL.forEach(function (c) {
        if (c[0] === here) return; var a = document.createElement('a'), i = document.createElement('span'), t = document.createElement('span');
        a.href = c[0] + '/'; i.className = 'isg-kin__img'; i.style.backgroundImage = 'url("' + c[2] + '")'; t.className = 'isg-kin__name'; t.textContent = c[1]; a.appendChild(i); a.appendChild(t); g.appendChild(a);
      });
      box.appendChild(h); box.appendChild(g); sec.appendChild(box); at.parentNode.insertBefore(sec, at);
    })();
  }
  /* a few facts about the community in the site's grid. No table of lots: the map is the list (Alex 2026-12-22) */
  function facts(d) {
    var after = document.querySelector('.isg-sec-forsale') || document.querySelector('.isg-sec-nav'); if (!after || !d.facts) return;
    function mk(cls, parent, text) { var e = document.createElement('div'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
    var sec = mk('isg-sec isg-cmlots cbl cbl__block'), box = mk('cbl__container container', sec), h = document.createElement('h2'); sec.id = 'isg-sec-lots';
    h.className = 'cb-title h2'; h.textContent = 'About ' + d.name; box.appendChild(h);
    var g = mk('isg-cmfacts', box); if (d.facts.length < 4) g.classList.add('is-rows');
    d.facts.forEach(function (f) { var c = mk('isg-cmfact', g); mk('isg-cm__k', c, f[0]); mk('isg-cm__v', c, f[1]); });
    after.parentNode.insertBefore(sec, after.nextSibling);
  }
  /* a page whose opening holds a photo beside the words keeps its map full width further down; these get the map in the photo's place, the
     two columns every other community page has (Alex 2026-12-23 on Apostle Highlands: "regular two column placement it does not need to be full width") */
  var PAIR = { '/wi/bayfield/apostle-highlands': 1 };
  function pair() {
    if (document.querySelector('.isg-sec-hero .isg-heromap .isg-maplist-map')) return true;
    var map = document.querySelector('.isg-maplist-map'), box = document.querySelector('.isg-sec-hero .cbl__widget--image'), sec = document.getElementById('isg-sec-map'); if (!map || !box) return false;
    [].forEach.call(box.children, function (e) { e.style.display = 'none'; }); box.classList.add('isg-heromap'); box.appendChild(map); if (sec) sec.style.display = 'none';
    [].forEach.call(document.querySelectorAll('.isg-jump a[href$="#isg-sec-map"]'), function (a) { a.style.display = 'none'; });
    window.dispatchEvent(new Event('resize')); return true;
  }
  function start() {
    var n = 0;
    data.then(function (d) {
      if (!d) return;
      (function look() {
        /* the older pages keep their map in its own section, and phones lift it into the hero */
        if (PAIR[here] && !pair()) { if (++n < 100) setTimeout(look, 100); return; }
        var hm = document.querySelector('.isg-sec-hero .isg-heromap') || document.querySelector('.isg-sec .isg-maplist-map.mapboxgl-map');
        if (hm) return build(d, hm);
        if (++n < 100) setTimeout(look, 100);
      })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
