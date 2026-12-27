/* The Area Map on listing and sold pages, under "What's Nearby". The map itself is the area guides' own (src/community/area-map.js, its full screen in map-switch.js, its look in
   area-map.css), built into this file, never copied: Alex 2026-12-26, "The area map on listing pages diverges from all the stuff we set up for the ones on area guides. They should
   be the same". So a town, a rule, a color or a gesture is changed there and nowhere else; here is only what a listing page adds: where the home stands, where the map goes in
   the page, when it starts, each site's look, and Similar Properties.
   On a computer the panel is always open in the page. On a phone the same map, names and cards stand in the page and any touch opens them full screen (same day: "it looks like an
   interactive element but tapping anything should transition it into fullscreen mode"). Nothing is asked for until the visitor scrolls near it.
   Built by build.py into one function with AREA_CSS, isgAreaMap, isgAreaScreen and isgBarFile in reach */
(function () {
  if (!/^\/(listing-detail|sold-listing\/detail)\//.test(location.pathname) || window.__isgNear) return;
  window.__isgNear = 1;
  /* The same file runs on idx.inter-state.realestate (Alex 2026-12-22), where Lofty's own page takes the place of the plugin's: only
     where things are read from, and that site's look (gray page, white panels, soft shadows), differ. */
  var IDX = /(^|[.])idx[.]inter-state[.]realestate$/.test(location.hostname);
  function mapStyle() { return (window.ISG && ISG.MAP_STYLE) || (IDX ? 'mapbox://styles/adempseyre/cmo4qdxei000v01qu1nq2go1k' : ''); }
  function mapToken() { return window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN); }
  var BOT = navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent);
  function calm(a) { return a && a === a.toUpperCase() ? a.replace(/[A-Z]{3,}/g, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); }) : a; }
  /* a street as a reader writes it: 13080 N Red Deer Rd */
  function street1(a) { return String(calm(a) || '').replace(/ (RD|LN|DR|ST|AVE|CT|TRL|BLVD|PL|CIR|WAY|HWY)(?= |$)/g, function (w) { return w.slice(0, 2) + w.slice(2).toLowerCase(); }); }
  var CSS = AREA_CSS + '.isg-near{color:#0C0F24;font-family:Roboto,Arial,sans-serif}.isg-near-off{display:none!important}' +
    /* the room the map stands in, kept from the start so nothing below it moves: on a phone what is left of the screen between the header and the bottom bar (fit()), to both edges */
    '.isg-near__at0{position:relative;min-height:600px;background:#eee}' +
    '@media (max-width:991px){.isg-near__at0{min-height:0;height:var(--near-h,640px);margin:0 calc(var(--out,0px)*-1);background:none}.isg-near__at0:before{content:"";position:absolute;left:var(--out,0px);right:var(--out,0px);top:0;bottom:54%;background:#e4e4e8}.isg-near .is-rest .isg-areafs__map,.isg-near .is-still .isg-areafs__map{left:var(--out,0px);right:var(--out,0px)}.isg-near .is-rest .isg-areahead,.isg-near .is-still .isg-areahead{padding-left:var(--out,0px);padding-right:var(--out,0px)}.isg-near .isg-areafs{background:none}}' +
    /* Similar Properties: the site's own listing card laid on its side; three across, two on a tablet, a row the thumb slides on a phone */
    '.isg-alike{margin:34px 0 0}.isg-alike[hidden]{display:none!important}.isg-alike__l{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:16px}' +
    '.isg-alike a.isg-near__home{display:flex;gap:14px;align-items:stretch;min-height:117px;background:#eee;color:#0C0F24;text-align:left;text-decoration:none!important;letter-spacing:0}' +
    '.isg-near__pic{position:relative;flex:0 0 42%;background:#dcdce0;overflow:hidden}.isg-near__pic img{position:absolute;inset:0;display:block;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:0}.isg-near__pic em{position:absolute;left:6px;top:6px;padding:4px 7px;background:#0C0F24;color:#fff;font:500 10px/1.2 Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase}' +
    '.isg-near__txt{display:block;flex:1 1 0;min-width:0;padding:14px 12px 14px 0}.isg-near__txt b{display:block;margin:-3px 0 5px;font:800 20px/1.2 Manrope,Arial,sans-serif;letter-spacing:-.01em;color:#0C0F24}.isg-near__txt i{display:block;font:400 14px/1.4 Roboto,Arial,sans-serif;color:#444}.isg-near__txt i.isg-near__at{color:#0C0F24}' +
    '.isg-near__home:hover .isg-near__at{text-decoration:underline;text-underline-offset:3px}.isg-near__txt i.isg-near__facts{margin:4px 0 4px -17px;clip-path:inset(0 0 0 17px)}.isg-near__facts span{display:inline-block;white-space:nowrap}.isg-near__facts span::before{content:"";display:inline-block;width:1px;height:11px;margin:0 8px;background:#8b8a96}' +
    '.isg-near__txt i.isg-near__by{font-size:12px;color:#55545f}' +
    '@media (max-width:1199px){.isg-alike__l{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    '@media (max-width:767px){.isg-alike__l{display:flex;gap:10px;margin:12px calc(var(--out,0px)*-1) 0;padding:0 var(--out,0px) 2px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 var(--out,0px);scrollbar-width:none}.isg-alike__l::-webkit-scrollbar{display:none}.isg-alike a.isg-near__home{flex:0 0 min(340px,88%);scroll-snap-align:start}}' +
    '.isg-near :focus-visible{outline:2px solid #0C0F24;outline-offset:2px}';
  /* idx: its own font names, white panels with soft shadows on the gray page, white round arrows (Alex 2026-12-23: "Perfect. Good job"). site.css hides this section on phones,
     where Lofty's own map was no use */
  if (IDX) CSS = CSS.replace(/font:(400|800) ([^;}]*?)(Roboto|Manrope),/g, 'font:400 $2font-$3-$1,$3,').replace(/font:(500) ([^;}]*?)Roboto,/g, 'font:400 $2font-Roboto-500,Roboto,') +
    /* the full screen bar, in this site's own name for the typeface */ '.isg-mbar .isg-mbar__t{font-family:font-Manrope-800,Manrope,sans-serif!important;font-weight:400!important}' +
    '.md-map[data-isg-near][data-isg-near]{display:block!important}.md-map[data-isg-near]>.mg-container>*:not(.isg-near):not(.mg-title){display:none!important}' +
    '.isg-near{padding-bottom:10px}.md-map[data-isg-near] .mg-title{margin-bottom:0!important}.isg-amap__row b.isg-amap__min{font-family:font-Roboto-700,Roboto,sans-serif;font-weight:400}' +
    '.isg-near__at0,.isg-near .isg-areafs,.isg-near .isg-areafoot,.isg-areafull .isg-areafoot{background:none}.isg-areafull .isg-areafs{background:#eee}.isg-amap.is-dock{background:none}.is-dock .isg-amap__side{background:#fff}.is-dock .isg-amap__side,.is-dock .isg-amap__map{box-shadow:var(--isg-sh-2)}' +
    'body .isg-sec .isg-amap__find input{background:#eee}.isg-areapage{background:#fff;box-shadow:var(--isg-sh-2)}.isg-areapages{padding:14px 0 26px;margin:-14px 0 -14px}' +
    'body .isg-sec .isg-areahead button.isg-areaarrow{flex:0 0 40px;width:40px;height:40px;border-radius:50%;background:#fff;color:#111;box-shadow:var(--isg-sh-1)}.isg-areaarrow svg{width:20px;height:20px}.isg-areafull .isg-areahead{padding-left:12px;padding-right:12px}' +
    '.isg-alike a.isg-near__home{background:#fff;box-shadow:var(--isg-sh-2)}@media (max-width:767px){.isg-alike__l{padding-top:4px;padding-bottom:26px}.md-map[data-isg-near]>.mg-container{padding-left:15px!important;padding-right:15px!important;box-sizing:border-box}}';

  function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function keyOf(name) {
    var out = '';
    if (IDX) { document.querySelectorAll('.info-content').forEach(function (r) { var k = r.querySelector('.info-title'), v = r.querySelector('.info-data'); if (!out && k && v && k.textContent.trim().toLowerCase() === name) out = v.textContent.trim(); }); return out; }
    document.querySelectorAll('.lofty-listing-detail-page .lofty-detail-key-detail-item').forEach(function (r) {
      var k = r.querySelector('.lofty-key'), v = r.querySelector('.lofty-value'); if (!out && k && v && k.textContent.trim().toLowerCase() === name) out = v.textContent.trim(); }); return out;
  }
  function here(p) { return p[1] > 41 && p[1] < 50 && p[0] < -84 && p[0] > -98 ? p : null; }
  function spot() {
    if (IDX) {
      /* the address of the page's own map frame, on active and sold pages alike */
      var f = document.querySelector('.md-map iframe[src*="maps.google"]'), q = f && decodeURIComponent(f.src).match(/[?&]q=(-?[0-9.]+),[ +]?(-?[0-9.]+)/);
      return q ? here([Number(q[2]), Number(q[1])]) : null;
    }
    /* the plugin writes the home's own coordinates into the page for its map */
    var h = document.documentElement.innerHTML, i = h.indexOf('mapCenter'); if (i < 0) return null;
    var s = h.slice(i, i + 220).split('&quot;').join('"');
    function n(k) { var m = s.match(new RegExp('"' + k + '"\\s*:\\s*"?(-?[0-9.]+)')); return m ? parseFloat(m[1]) : NaN; }
    var p = [n('lng'), n('lat')]; return p[1] > 41 && p[1] < 50 && p[0] < -84 && p[0] > -98 ? p : null;
  }
  function detailSpot() {
    var id = (location.pathname.match(/detail\/([0-9]+)/) || [])[1]; if (!id) return Promise.resolve(null);
    return fetch('/wp-admin/admin-ajax.php?action=lofty_idx&path=' + encodeURIComponent('/listing/detail') + '&listingId=' + id + '&isSold=' + (location.pathname.indexOf('/sold') === 0), { credentials: 'same-origin' })
      .then(function (r) { return r.json(); }).then(function (j) { var d = j && j.data && j.data.info || {}, p = [Number(d.longitude), Number(d.latitude)]; return p[1] > 41 && p[1] < 50 && p[0] < -84 && p[0] > -98 ? p : null; }).catch(function () { return null; });
  }

  function build(host, home) {
    var token = mapToken(); if (!token || !mapStyle()) return;
    var city = IDX ? [].filter.call(document.querySelectorAll('.detail-info-header .city, .md-sold-detail h1.address .city'), function (e) { return e.textContent.trim(); })[0] : document.querySelector('.isg-ld-head .lofty-city-address'), line = city ? city.textContent.trim() : '', st = (line.match(/,\s*([A-Z]{2})\b/) || [, 'WI'])[1], zip = (line.match(/[0-9]{5}/) || [''])[0];
    var town = line.split(',')[0].replace(/^town of |,? (town|township|village|city)$/i, '').replace(/^la ?pointe$/i, 'La Pointe'), street = place(line);
    var cos = Math.cos(home[1] * Math.PI / 180), started = 0, big = matchMedia('(min-width: 992px)');
    function flat(p) { return Math.hypot((p[0] - home[0]) * 69.17 * cos, (p[1] - home[1]) * 69.05); }
    function miles(m) { m /= 1609.344; var t = m < 10 ? m.toFixed(1) : String(Math.round(m)); return t + (t === '1.0' ? ' mile' : ' miles'); }
    if (!document.getElementById('isg-near-css')) { var css = mk('style', '', document.head, CSS); css.id = 'isg-near-css'; }
    if (!IDX) [].forEach.call(host.children, function (c) { if (!c.classList.contains('lofty-detail-title')) c.classList.add('isg-near-off'); });
    var title = host.querySelector('.lofty-detail-title'); if (title) title.textContent = 'What’s Nearby';
    /* isg-sec: the area guides' own section class, which the shared look hangs on */
    var box = mk('div', 'isg-near isg-sec', host), slot = mk('div', 'isg-near__at0', box); if (IDX) hold1(host, box);
    /* the full address for the full screen bar: the street as the page writes it */
    function place(line) {
      var e = [].filter.call(document.querySelectorAll(IDX ? '.address .street, .address-container .street' : '.isg-ld-head .lofty-address-text'), function (e) { return e.textContent.trim(); })[0], one = function (t) { return t.replace(/\s+/g, ' ').trim(); }, s = e ? one(e.textContent) : '', c = one(line);
      if (c && s.slice(-c.length) === c) s = s.slice(0, -c.length); return street1(s.replace(/[, ]+$/, '')) || 'What’s Nearby';
    }

    /* ---- similar listings for sale nearby (Alex 2026-12-22): the same product first (type, water, price, then size), then the closest ---- */
    function num(v) { v = parseFloat(String(v == null ? '' : v).replace(/[^0-9.]/g, '')); return v > 0 ? v : 0; }
    function sort() { var t = keyOf('property type'); return { type: t, word: /land|lot|acre/i.test(t) ? 'Land' : /single|condo|town|multi|manufactured|mobile|residential|home|cabin/i.test(t) ? 'Homes' : 'Listings' }; }
    function subject() {
      var p = document.querySelector(IDX ? '.detail-info-header .price-number, .md-sold-detail .first-price' : '.isg-ld-head .lofty-mls-price'), lot = keyOf('acres'), m = p && p.textContent.match(/[$][0-9,]+/);
      var wet = keyOf('waterfront description') || (/^yes|^true/i.test(keyOf('water front y/n') || keyOf('waterfront')) ? 'Yes' : '');
      return { price: num(m && m[0]), secondaryType: keyOf('sub type'), sqft: num(keyOf('square footage')), acres: num(lot), bedrooms: num(keyOf('bedrooms')), wet: wet && !/^none|^no$/i.test(wet), big: /superior/i.test(keyOf('body of water') + wet), zip: zip };
    }
    function shape(x) {
      var wet = /^yes/i.test(x.waterfrontFlag || '') || (x.waterfrontDescription && !/^none|^no$/i.test(x.waterfrontDescription));
      return { price: num(x.price), secondaryType: x.secondaryType || '', sqft: num(x.sqft), acres: num(x.lotSize) / 43560, bedrooms: num(x.bedrooms), wet: !!wet, big: /superior/i.test((x.waterfrontDescription || '') + (x.waterBody || '')), zip: String(x.zipCode || '') };
    }
    function apart(a, b, most) { return a && b ? Math.min(most, Math.abs(Math.log(a / b))) : .3; }
    function unlike(a, b, land, far) {
      return 2 * apart(a.price, b.price, 3) + (land ? .8 * apart(a.acres, b.acres, 2) : .8 * apart(a.sqft, b.sqft, 2) + .15 * Math.min(4, Math.abs(a.bedrooms - b.bedrooms))) +
        (a.wet !== b.wet ? 1.2 : a.wet && a.big !== b.big ? .8 : 0) + (a.secondaryType && b.secondaryType && a.secondaryType !== b.secondaryType ? .6 : 0) + ((a.zip === '54850') !== (b.zip === '54850') ? 1 : 0) + far / 25;
    }
    function forSale(type, r) {
      var ring = []; for (var d = 0; d <= 360; d += 20) ring.push({ lat: +(home[1] + Math.sin(d * Math.PI / 180) * r / 69.05).toFixed(5), lng: +(home[0] + Math.cos(d * Math.PI / 180) * r / (69.17 * cos)).toFixed(5) });
      var c = encodeURIComponent(JSON.stringify({ location: { mapPath: ring }, propertyType: [type] }));
      function page(n) {
        return fetch(IDX ? '/api-site/search/realTimeListings?page=' + n + '&pageSize=50&listingSource=all%20listings&condition=' + c :
          '/wp-admin/admin-ajax.php?action=lofty_idx_api&path=' + encodeURIComponent('/search/realTimeListings') + '&condition=' + c + '&pageSize=50&page=' + n + '&currPage=' + n + '&listingSort=RELEVANCE&listingType=all-listing', { credentials: 'same-origin' })
          .then(function (x) { if (!x.ok) throw Error(x.status); return x.json(); }).then(function (j) { j = j.data && !Array.isArray(j.data) ? j.data : j; return { L: j.listings || [], n: Number(j.counts) || 0 }; });
      }
      return page(1).then(function (a) {
        if (a.n <= 50) return a.L;
        return Promise.all([2, 3, 4].filter(function (n) { return (n - 1) * 50 < a.n; }).map(function (n) { return page(n).then(function (b) { return b.L; }).catch(function () { return []; }); })).then(function (q) { return [].concat.apply(a.L, q); });
      });
    }
    var alike = null;
    /* this home entered in a second MLS has another number but the same address */
    function slug(u) { return ((String(u || '').match(/detail[/][0-9]+[/]([^/?#]+)/) || [])[1] || String(u)).toLowerCase().replace(/[^a-z0-9]/g, ''); }
    function similar() {
      if (alike) return alike;
      var me = (location.pathname.match(/detail[/]([0-9]+)/) || [])[1], kind = sort(), land = kind.word === 'Land', a = subject();
      if (!kind.type || !a.price) return Promise.resolve([]);
      function look(rs) {
        return forSale(kind.type, rs[0]).then(function (L) {
          var had = {}, mine = L.filter(function (x) { return String(x.id) === me; })[0]; if (mine) { mine = shape(mine); if (!mine.acres) mine.acres = a.acres; a = mine; }
          var out = L.filter(function (x) {
            /* one home entered in two MLSs is one home */ var k = String(x.streetAddress + '|' + x.city).toLowerCase().replace(/[^a-z0-9|]/g, ''); if (String(x.id) === me || slug(x.detailUrl) === slug(location.pathname) || (flat([Number(x.longitude), Number(x.latitude)]) < .03 && num(x.price) === a.price) || had[k] || !/^(active|coming|back|price|reactivated|offer show)/i.test(x.listingStatus || 'Active') || /under contract/i.test(x.listingStatus || '') || String(x.detailUrl).indexOf('/listing-detail/') !== 0 || !Number(x.longitude)) return false;
            var q = num(x.price) / a.price, b = shape(x); had[k] = 1; if (!(q > .55 && q < 1.8)) return false;
            /* a 40 acre parcel is not a 10 acre lot, whatever it costs */
            return land ? apart(a.acres, b.acres, 9) < Math.log(3) : apart(a.sqft, b.sqft, 9) < Math.log(2.2);
          }).map(function (x) {
            var at = [Number(x.longitude), Number(x.latitude)], b = shape(x), far = flat(at);
            var facts = land ? [b.acres ? (b.acres < 10 ? +b.acres.toFixed(2) : Math.round(b.acres)) + ' Acres' : ''] : [b.bedrooms ? b.bedrooms + (b.bedrooms === 1 ? ' Bed' : ' Beds') : '', num(x.bathrooms) ? num(x.bathrooms) + (num(x.bathrooms) === 1 ? ' Bath' : ' Baths') : '', b.sqft ? b.sqft.toLocaleString('en-US') + ' SqFt' : ''];
            if (b.wet) facts.push('Waterfront');
            return { name: street1(x.streetAddress) || 'Address not given', at: at, far1: far, score: unlike(a, b, land, far), url: x.detailUrl, price: '$' + b.price.toLocaleString('en-US'), facts: facts.filter(Boolean), soon: /^coming/i.test(x.listingStatus || ''), town: x.city, pic: /^https:/.test(x.previewPicture || '') ? x.previewPicture.replace('/original_', '/w300_original_') : '', by: [x.agentName, x.agentOrganizationName].filter(Boolean).join(' of ') };
          }).sort(function (p, q) { return p.score - q.score; });
          var good = out.filter(function (p) { return p.score < 2.1; });
          if (good.length < 4 && rs.length > 1) return look(rs.slice(1));
          return (good.length > 2 ? good : out.filter(function (p) { return p.score < 3; })).slice(0, 6).sort(function (p, q) { return p.far1 - q.far1; });
        });
      }
      alike = look([10, 22, 45]); alike.catch(function () { alike = null; }); return alike;
    }
    /* the site's own listing card, laid on its side: photo, price, address, facts, who lists it (Alex 2026-12-23). They stand under the map, not on it: the Area Map never has a
       listing or a price (Alex 2026-12-25) */
    function homeCard(p, list) {
      var a = mk('a', 'isg-near__home', list), ph = mk('span', 'isg-near__pic', a), t = mk('span', 'isg-near__txt', a); a.href = p.url;
      if (p.pic) { var im = mk('img', '', ph); im.alt = ''; im.loading = 'lazy'; im.onerror = function () { if (im.src.indexOf('/w300_original_') > 0) im.src = im.src.replace('/w300_original_', '/original_'); else im.remove(); }; im.src = p.pic; }
      if (p.soon) mk('em', '', ph, 'Coming Soon');
      mk('b', '', t, p.price); mk('i', 'isg-near__at', t, p.name); mk('i', '', t, [p.town, miles(p.far1 * 1609.344)].filter(Boolean).join(', '));
      if (p.facts.length) { var f = mk('i', 'isg-near__facts', t); p.facts.forEach(function (x) { mk('span', '', f, x); }); }
      if (p.by) mk('i', 'isg-near__by', t, 'Listed by ' + p.by);
    }
    function homes() {
      similar().then(function (L) {
        if (!L.length) return; var w = mk('div', 'isg-alike', box), h = title ? title.cloneNode(false) : mk('h2', ''); h.removeAttribute('id'); h.textContent = 'Similar Properties for Sale'; if (IDX) { var o = mk('div', 'mg-title', w); o.appendChild(h); } else w.appendChild(h);
        var list = mk('div', 'isg-alike__l', w); L.forEach(function (p) { homeCard(p, list); }); fit();
      }).catch(function () { });
    }
    /* what the site keeps fixed over the top and bottom of a phone screen: its header, and the Get in Touch bar */
    function covered(top) {
      var most = 0; [40, innerWidth / 2].forEach(function (x) {
        document.elementsFromPoint(x, top ? 3 : innerHeight - 3).forEach(function (e) {
          for (; e && e !== document.body && !box.contains(e); e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) { [e].concat([].slice.call(e.querySelectorAll('img,a,div'), 0, 60)).forEach(function (c) { var q = c.getBoundingClientRect(), h = top ? q.bottom : innerHeight - q.top; if (q.width && q.height && h < innerHeight * .3) most = Math.max(most, h); }); }
        });
      }); return Math.round(most);
    }
    function fit() {
      box.style.setProperty('--out', (big.matches ? 0 : Math.max(0, Math.round(box.getBoundingClientRect().left))) + 'px');
      if (!big.matches) box.style.setProperty('--near-h', 'clamp(400px,calc(100svh - ' + (covered(true) + covered(false) + 20) + 'px),860px)');
    }
    var turned = 0, wide = innerWidth; window.addEventListener('resize', function () { if (innerWidth === wide) return; wide = innerWidth; clearTimeout(turned); turned = setTimeout(fit, 150); });
    /* the site's own copy of the map library, loaded the way the bundle loads it */
    function gl(cb) {
      if (window.__isgGL) return cb(); var was = window.mapboxgl, v = 'https://api.mapbox.com/mapbox-gl-js/v3.27.0/mapbox-gl', n = 0;
      if (!document.querySelector('link[href*="v3.27.0/mapbox-gl.css"]')) { var l = mk('link', '', document.head); l.rel = 'stylesheet'; l.href = v + '.css'; }
      if (!document.querySelector('script[src*="v3.27.0/mapbox-gl.js"]')) { var s = document.createElement('script'); s.src = v + '.js'; document.head.appendChild(s); }
      var t = setInterval(function () { n++; if (window.mapboxgl && mapboxgl.Map && mapboxgl !== was) { window.__isgGL = mapboxgl; if (was) window.mapboxgl = was; clearInterval(t); cb(); } else if (n > 100) clearInterval(t); }, 150);
    }
    var area, screen, keyOfDistrict = keyOf('school district');
    /* the map in its place: open beside its list on a computer, at rest on a phone */
    function stand() { if (screen.on()) return; fit(); if (big.matches) area.dock(slot); else area.rest(slot, function (then) { screen.open(then); }); }
    function start() {
      if (started) return; started = 1; isgBarFile(); gl(function () { });
      area = isgAreaMap(slot, { home: home, name: 'This property', say: street, town: town, wi: st === 'WI', island: zip === '54850', keep: true, /* amber is northernwi.realestate's alone (Alex 2026-12-23) */ route: IDX ? '#0C0F24' : '', style: mapStyle(), gl: function () { return window.__isgGL; }, district: keyOfDistrict ? 'School district: ' + keyOfDistrict : '' }, function () { });
      screen = isgAreaScreen(area, { title: street, guard: true, gone: stand }); stand(); setTimeout(fit, 1200);
      big.addEventListener('change', function () { stand(); });
    }
    fit();
    function look() {
      if (BOT) return; var r = slot.getBoundingClientRect(); if (r.top > innerHeight + 900 || r.bottom < -900) return;
      if (!look.near) { look.near = 1; if (IDX) homes(); /* northernwi.realestate has its own section of regular listing cards further down (isg-listing-detail, .isg-ld-similar): never a second row (Alex 2026-12-27) */ } if (r.top < innerHeight + 250 && r.bottom > -250) { window.removeEventListener('scroll', look); start(); }
    }
    window.addEventListener('scroll', look, { passive: true });
  }

  /* Lofty redraws its page: put the section and its heading back whenever that drops them */
  function hold1(host, box) {
    function keep() {
      var sec = document.querySelector('.md-map'), at = sec && sec.querySelector(':scope > .mg-container'); if (!at) return;
      if (!sec.hasAttribute('data-isg-near')) sec.setAttribute('data-isg-near', '');
      if (box.parentNode !== at) at.appendChild(box);
      var t = at.querySelector(':scope > .mg-title'); if (!t) { t = document.createElement('div'); t.className = 'mg-title'; at.insertBefore(t, at.firstChild); }
      var h = t.querySelector('h2') || mk('h2', '', t); if (h.textContent !== 'What’s Nearby') h.textContent = 'What’s Nearby';
    }
    keep(); setInterval(keep, 1000);
  }
  var tries = 0, asked = 0;
  (function find() {
    if (IDX) {
      var at = document.querySelector('.md-map > .mg-container'), c = at && mapToken() && spot(); if (c) return build(at, c);
      if (++tries < 120) setTimeout(find, 250); return;
    }
    var host = document.querySelector('.lofty-listing-detail-page .lofty-detail-map');
    if (host && host.querySelector('.isg-near')) return;
    if (host && mapStyle() && host.querySelector('.lofty-school-map-container')) {
      var p = spot(); if (p) return build(host, p);
      if (!asked) { asked = 1; detailSpot().then(function (q) { if (q) build(host, q); }); } return;
    }
    if (++tries < 80) setTimeout(find, 250);
  })();
})();
