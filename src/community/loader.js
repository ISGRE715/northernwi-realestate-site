/* Subdivision pages: the hero map gets two views, Community Map (the lots) and Area Map (the page's own Mapbox map).
   PAGES names the pages that have a lot file in community/. LIVE false keeps it to browsers that opened a page with #cmap (#cmap-off ends it). */
(function () {
  var LIVE = false, PAGES = { '/wi/bayfield/bolder-pointe': 'bolder-pointe' };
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
    var host = document.createElement('div'); host.className = 'isg-cmhost'; hm.appendChild(host);
    var tabs = document.createElement('div'); tabs.className = 'isg-wtabs isg-cmtabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Map view');
    var on = [['Community Map', true], ['Area Map', false]].map(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t[0];
      b.addEventListener('click', function () { show(t[1]); }); tabs.appendChild(b); return b;
    });
    function show(lots) {
      host.style.display = lots ? '' : 'none';
      on.forEach(function (b, i) { b.classList.toggle('is-on', !i === lots); b.setAttribute('aria-pressed', !i === lots); });
      if (!lots) window.dispatchEvent(new Event('resize'));
    }
    /* the page's phone fit moves the map between the text and the buttons; the names go with it */
    function seat() {
      var phone = matchMedia('(max-width: 767px)').matches;
      if (phone ? tabs.parentNode !== hm : hm.nextSibling !== tabs) { if (phone) hm.appendChild(tabs); else hm.parentNode.insertBefore(tabs, hm.nextSibling); }
    }
    seat(); window.addEventListener('resize', seat);
    new MutationObserver(seat).observe(document.getElementById('isg-sec-hero') || hm.parentNode, { childList: true, subtree: true });
    show(true);
    window.ISG_COMMUNITY = isgCommunityMap(host, d, listings());
  }
  function start() {
    var n = 0;
    data.then(function (d) {
      if (!d) return;
      (function look() {
        var hm = document.querySelector('#isg-sec-hero .isg-heromap');
        if (hm) return build(d, hm);
        if (++n < 100) setTimeout(look, 100);
      })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
