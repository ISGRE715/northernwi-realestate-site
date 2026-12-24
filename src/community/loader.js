/* Subdivision pages: the hero map gets two views, Community Map (the lots) and Area Map (the page's own Mapbox map).
   PAGES names the pages that have a lot file in community/. LIVE names the ones visitors see; the rest show only in browsers
   that opened a page with #cmap (#cmap-off ends it). */
(function () {
  var KIN = '.isg-kin{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}.isg-kin a{position:relative;display:block;height:260px;overflow:hidden;background:#0c0f24}'
    + '.isg-kin__img{position:absolute;inset:0;background-size:cover;background-position:center;transition:transform .4s ease}.isg-kin a:hover .isg-kin__img{transform:scale(1.03)}'
    + '.isg-kin__name{position:absolute;left:0;right:0;bottom:0;padding:40px 20px 18px;background:linear-gradient(rgba(12,15,36,0),rgba(12,15,36,.82));color:#fff;font:600 19px/1.25 Manrope,sans-serif;letter-spacing:.3px}'
    + '@media (max-width:767px){.isg-kin{grid-template-columns:repeat(2,minmax(0,1fr))}.isg-kin a{height:170px}.isg-kin a:last-child:nth-child(odd){grid-column:span 2}.isg-kin__name{font-size:15px;padding:30px 12px 12px}}';
  var LIVE = { 'bolder-pointe': 1, 'apostle-highlands': 1, 'brickyard-creek': 1, 'sawgrass': 1, 'telemark-village': 1, 'port-superior': 1 }, PAGES = { '/wi/bayfield/bolder-pointe': 'bolder-pointe', '/wi/bayfield/apostle-highlands': 'apostle-highlands', '/wi/bayfield/brickyard-creek': 'brickyard-creek', '/wi/cornucopia/sawgrass': 'sawgrass', '/wi/cable/telemark-village': 'telemark-village', '/wi/bayfield/port-superior': 'port-superior', '/wi/cable/lakewoods': 'lakewoods' };
  var here = location.pathname.replace(/[/]+$/, ''), slug = PAGES[here];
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

  function listings() {
    var place = ((window.ISG && ISG.PLACES) || {})[here + '/'];
    if (!place || !place.ring) return Promise.resolve([]);
    var q = '&condition=' + encodeURIComponent(JSON.stringify({ location: { mapPath: place.ring } })) + '&pageSize=100&page=1&currPage=1&listingSort=RELEVANCE&timezone=GMT-0500&listingType=';
    return Promise.all(['all-listing', 'sold-listing'].map(function (t) {
      return fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings' + q + t).then(function (r) { return r.json(); }).then(function (r) { var d = r.data || r; return (d.data || d).listings || []; }).catch(function () { return []; });
    })).then(function (a) { return a[0].concat(a[1]); });
  }

  function build(d, hm) {
    var st = document.createElement('style'); st.id = 'isg-community-css'; st.textContent = CSS; document.head.appendChild(st);
    /* a section, because the page stays hidden until its sections, headings and images hold still */
    var host = document.createElement('section'); host.className = 'isg-cmhost'; hm.appendChild(host);
    var tabs = document.createElement('div'); tabs.className = 'isg-wtabs isg-cmtabs is-slide'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Map view');
    var bare = !hm.classList.contains('isg-heromap'), row = hm.closest('.cbl__row') || hm.parentNode, wide = matchMedia('(min-width: 992px)');
    /* the switch is the lake pages' own (Alex 2026-12-23: "make the community map area map behave more like the lake map area map"): the two words never
       move and their line glides; the lots stay whole over the area map until that one has drawn, then one fades into the other, and back
       before it closes. The same steps as isgLakeArea in src/depth/homes.js: change both together */
    var turn = 0, since = 0, ripe = null;
    function swap(out) { hm.classList.toggle('is-thin', out); row.classList.toggle('is-area', out); }
    function thin(t) { if (t === turn) swap(true); }
    function veil() { var t = ++turn; since = Date.now(); ripe = null; swap(false); hm.classList.remove('is-back'); hm.classList.add('is-veil'); tabs.classList.add('is-over'); setTimeout(function () { thin(t); }, 1400); }
    function drawn() { if (ripe === turn || !hm.classList.contains('is-veil')) return; var t = ripe = turn; setTimeout(function () { thin(t); }, Math.max(0, 480 - (Date.now() - since))); }
    function done() { turn++; swap(false); hm.classList.remove('is-veil', 'is-back'); tabs.classList.remove('is-over'); }
    /* the live map's pins and key sit above anything laid over them, so they are out of sight while the lots show */
    var on = ['Community Map', 'Area Map'].map(function (t, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t;
      b.addEventListener('click', i ? around : lots); tabs.appendChild(b); return b;
    });
    function slide() { var b = tabs.querySelector('.is-on'); if (!b || !b.offsetWidth) return; tabs.style.setProperty('--x', b.offsetLeft + 'px'); tabs.style.setProperty('--w', b.offsetWidth + 'px'); }
    function mark(i) { on.forEach(function (b, j) { b.classList.toggle('is-on', i === j); b.setAttribute('aria-pressed', i === j); }); slide(); }
    var area = isgAreaMap(hm, Object.assign({}, d, { tabs: tabs, inset: bare ? 28 : 0, drawn: drawn, gone: done, veiled: function () { return hm.classList.contains('is-veil') && !hm.classList.contains('is-thin'); } }),
      function () { if (hm.classList.contains('isg-cmarea')) return home(true); turn++; swap(false); mark(0); on[0].focus({ preventScroll: true }); });
    function around() {
      if (on[1].classList.contains('is-on')) return; veil(); mark(1);
      if (wide.matches) area.open(); else { host.style.height = host.offsetHeight + 'px'; host.style.bottom = 'auto'; hm.classList.remove('isg-cmon'); area.open(); } // the box grows for the lists; the lots keep their size
    }
    function home(quick) {
      host.style.height = host.style.bottom = ''; hm.classList.remove('isg-cmarea'); hm.classList.add('isg-cmon'); mark(0); done();
      if (!quick && window.ISG_COMMUNITY) ISG_COMMUNITY.size();
    }
    function lots() {
      if (on[0].classList.contains('is-on')) return;
      if (!hm.classList.contains('isg-cmarea')) return area.close();
      var t = ++turn; mark(0); hm.classList.add('is-back'); hm.classList.remove('is-thin'); setTimeout(function () { if (t === turn) home(); }, 340);
    }
    /* the page's phone fit moves the map between the text and the buttons; the names go with it */
    function seat() {
      var phone = bare || matchMedia('(max-width: 767px)').matches; hm.classList.toggle('isg-cmin', phone);
      if (phone ? tabs.parentNode !== hm : hm.nextSibling !== tabs) { if (phone) hm.appendChild(tabs); else hm.parentNode.insertBefore(tabs, hm.nextSibling); }
      slide();
    }
    seat(); window.addEventListener('resize', seat); if (window.ResizeObserver) new ResizeObserver(slide).observe(tabs);
    new MutationObserver(seat).observe(hm.parentNode, { childList: true });
    hm.classList.add('isg-cmon'); mark(0);
    /* the aerial comes in whole, then the map opens on it; without it the flat drawing stands in */
    var feed = listings(), go = function () { window.ISG_COMMUNITY = isgCommunityMap(host, d, feed, sold); }; facts(d);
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
