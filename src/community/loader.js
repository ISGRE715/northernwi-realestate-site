/* Subdivision pages: the hero map gets two views, Community Map (the lots) and Area Map (the page's own Mapbox map).
   PAGES names the pages that have a lot file in community/. LIVE false keeps it to browsers that opened a page with #cmap (#cmap-off ends it). */
(function () {
  var LIVE = false, PAGES = { '/wi/bayfield/bolder-pointe': 'bolder-pointe', '/wi/bayfield/apostle-highlands': 'apostle-highlands', '/wi/bayfield/brickyard-creek': 'brickyard-creek', '/wi/cornucopia/sawgrass': 'sawgrass' };
  var here = location.pathname.replace(/[/]+$/, ''), slug = PAGES[here];
  if (!slug) return;
  try {
    if (location.hash === '#cmap') localStorage.setItem('isg-cmap', '1');
    if (location.hash === '#cmap-off') localStorage.removeItem('isg-cmap');
    if (!LIVE && !localStorage.getItem('isg-cmap')) return;
  } catch (e) { if (!LIVE) return; }
  var BASE = window.ISG_COMMUNITY_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'community/')) || '';
  var data = fetch(BASE + slug + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });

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
    var el = hm.classList.contains('mapboxgl-map') ? hm : hm.querySelector('.mapboxgl-map') || hm, area = isgAreaMap(hm, el, d);
    /* a section, because the page stays hidden until its sections, headings and images hold still */
    var host = document.createElement('section'); host.className = 'isg-cmhost'; hm.appendChild(host);
    var tabs = document.createElement('div'); tabs.className = 'isg-wtabs isg-cmtabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Map view');
    /* the live map's pins and key sit above anything laid over them, so they are out of sight while the lots show */
    var on = [['Community Map', true], ['Area Map', false]].map(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t[0];
      b.addEventListener('click', function () { show(t[1]); }); tabs.appendChild(b); return b;
    });
    function show(lots) {
      host.style.display = lots ? '' : 'none'; hm.classList.toggle('isg-cmon', lots);
      on.forEach(function (b, i) { b.classList.toggle('is-on', !i === lots); b.setAttribute('aria-pressed', !i === lots); });
      if (lots) hm.classList.remove('isg-cmarea'); else area.open();
    }
    var bare = !hm.classList.contains('isg-heromap');
    /* the page's phone fit moves the map between the text and the buttons; the names go with it */
    function seat() {
      var phone = bare || matchMedia('(max-width: 767px)').matches; hm.classList.toggle('isg-cmin', phone);
      if (phone ? tabs.parentNode !== hm : hm.nextSibling !== tabs) { if (phone) hm.appendChild(tabs); else hm.parentNode.insertBefore(tabs, hm.nextSibling); }
    }
    seat(); window.addEventListener('resize', seat);
    new MutationObserver(seat).observe(hm.parentNode, { childList: true });
    show(true);
    var map = window.ISG_COMMUNITY = isgCommunityMap(host, d, listings()), sec = lotList(d, map, function (i) {
      show(true); map.pick(i); hm.scrollIntoView({ block: 'center' });
    });
    if (sec) host.addEventListener('isg-cm-ready', sec);
  }
  /* the same lots as a list, with what the recorded documents say about owning there */
  function lotList(d, map, go) {
    var after = document.querySelector('.isg-sec-forsale') || document.querySelector('.isg-sec-nav'); if (!after) return null;
    function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
    function comma(n) { return String(n).replace(/([0-9])(?=([0-9]{3})+(?![0-9]))/g, '$1,'); }
    var sec = mk('div', 'isg-sec isg-cmlots cbl cbl__block'), box = mk('div', 'cbl__container container', sec); sec.id = 'isg-sec-lots';
    mk('h2', 'cb-title h2', box, (d.heading || 'Lots') + ' in ' + d.name).setAttribute('aria-level', '2');
    if (d.facts) { var g = mk('div', 'isg-cmfacts', box); d.facts.forEach(function (f) { var c = mk('div', 'isg-cmfact', g); if (d.facts.length < 4) g.classList.add('is-rows'); mk('div', 'isg-cm__k', c, f[0]); mk('div', 'isg-cm__v', c, f[1]); }); }
    var built = d.lots.some(function (l) { return l.ba; }), up = d.lots.some(function (l) { return l.up; });
    var tb = mk('table', 'isg-cmtable', box), hr = mk('tr', '', mk('thead', '', tb)), body = mk('tbody', '', tb);
    [[d.lots.some(function (l) { return l.n; }) ? 'Lot' : 'Address', ''], ['Lot size', ''], built ? ['Building area', ''] : null, up ? ['Above lake', 'is-wide'] : null, ['Status', '']].forEach(function (h) { if (h) mk('th', h[1], hr, h[0]).setAttribute('scope', 'col'); });
    var rows = map.lots.map(function (o, i) {
      var l = o.l, tr = mk('tr', '', body), c = mk('td', 'isg-cmlot', tr), b = mk('button', '', c, o.name); b.type = 'button';
      var sub = [l.n ? l.addr : '', l.s ? (/^[0-9]+$/.test(l.s) ? (l.addr ? '' : 'Survey map ' + l.s) : l.s) : ''].filter(Boolean).join(', '); if (sub) mk('span', '', c, sub);
      mk('td', '', tr, l.ac.toFixed(2) + ' ac'); if (built) mk('td', '', tr, l.ba ? comma(l.ba) + ' sq ft' : ''); if (up) mk('td', 'is-wide', tr, l.up ? comma(l.up) + ' ft' : '');
      var st = mk('td', 'isg-cmst', tr); tr.addEventListener('click', function () { go(i); }); return { o: o, tr: tr, st: st, i: i };
    });
    /* a long plat opens on what is for sale and what sold last, the rest behind one button */
    var MOST = 30, FIRST = 12, all = rows.length <= MOST;
    if (!all) { var more = mk('button', 'isg-cmmore', box, 'Show All ' + rows.length + ' Lots'); more.type = 'button'; more.addEventListener('click', function () { all = true; more.remove(); order(); }); }
    after.parentNode.insertBefore(sec, after.nextSibling);
    function order() {
      function last(r) { return r.o.sold[0] ? String(r.o.sold[0].on) : ''; }
      /* for sale first, then the order on the map */
      rows.slice().sort(function (a, b) { return !!b.o.live - !!a.o.live || (all ? 0 : last(b) > last(a) ? 1 : last(b) < last(a) ? -1 : 0) || a.i - b.i; }).forEach(function (r, n) { r.st.textContent = map.status(r.o); r.tr.classList.toggle('is-live', !!r.o.live); r.tr.style.display = all || n < FIRST ? '' : 'none'; body.appendChild(r.tr); });
    }
    return order;
  }
  function start() {
    var n = 0;
    data.then(function (d) {
      if (!d) return;
      (function look() {
        /* the older pages keep their map in its own section, and phones lift it into the hero */
        var hm = document.querySelector('.isg-sec-hero .isg-heromap') || document.querySelector('.isg-sec .isg-maplist-map.mapboxgl-map');
        if (hm) return build(d, hm);
        if (++n < 100) setTimeout(look, 100);
      })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
