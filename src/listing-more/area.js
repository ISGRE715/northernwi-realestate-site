/* What's Nearby on listing and sold pages (Alex 2026-11-05: replace the plugin's map and school block with amenities, real school data,
   and drive times). Takes the place of the plugin's "Nearby schools" block, which shows "No School Data" for most rural homes.
   Places and drive times come live from Mapbox with the same calls, filters and rounding as the Area Map on subdivision pages
   (project folder community-map/area-data). Schools come live from the Wisconsin Department of Public Instruction: the district the
   home sits in, then that district's schools. Nothing is stored past the visit, and nothing is asked for until the visitor scrolls to it.
   Backslash-free is not needed here: this file is served from the site repo, never pasted into a script box. */
(function () {
  if (!/^\/(listing-detail|sold-listing\/detail)\//.test(location.pathname) || window.__isgNear) return;
  window.__isgNear = 1;
  /* The same file runs on idx.inter-state.realestate (Alex 2026-12-22), where Lofty's own page takes the place of the plugin's: only
     where things are read from, and that site's look (gray page, white panels, soft shadows), differ. */
  var IDX = /(^|[.])idx[.]inter-state[.]realestate$/.test(location.hostname);
  function mapStyle() { return (window.ISG && ISG.MAP_STYLE) || (IDX ? 'mapbox://styles/adempseyre/cmo4qdxei000v01qu1nq2go1k' : ''); }
  function mapToken() { return window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN); }
  var BOT = navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent);
  /* name, lng, lat, people-of-note: 1 = a city of 25,000 or more */
  var TOWNS = [['Bayfield', -90.8182, 46.8108], ['Washburn', -90.8948, 46.6733], ['Ashland', -90.8838, 46.5924], ['Duluth', -92.1005, 46.7867, 1],
    ['Superior', -92.1041, 46.7208], ['Hayward', -91.4846, 46.0130], ['Spooner', -91.8893, 45.8225], ['Rice Lake', -91.7382, 45.5061], ['Barron', -91.8491, 45.4013],
    ['Cumberland', -92.0194, 45.5322], ['Chetek', -91.6510, 45.3141], ['Ladysmith', -91.1040, 45.4630], ['Park Falls', -90.4416, 45.9344], ['Phillips', -90.4005, 45.6966],
    ['Ironwood', -90.1710, 46.4547], ['Medford', -90.3401, 45.1386], ['Minocqua', -89.7112, 45.8713], ['Eagle River', -89.2443, 45.9172], ['Rhinelander', -89.4121, 45.6366],
    ['Tomahawk', -89.7293, 45.4711], ['Merrill', -89.6835, 45.1805], ['Antigo', -89.1523, 45.1402], ['Crandon', -88.9029, 45.5719], ['Grantsburg', -92.6824, 45.7763],
    ['Siren', -92.3810, 45.7858], ['St. Croix Falls', -92.6402, 45.4099], ['Amery', -92.3621, 45.3069], ['Menomonie', -91.9193, 44.8755], ['Chippewa Falls', -91.3929, 44.9369],
    ['Eau Claire', -91.4985, 44.8113, 1], ['Wausau', -89.6301, 44.9591, 1], ['Marshfield', -90.1718, 44.6688], ['Stevens Point', -89.5746, 44.5236, 1], ['Green Bay', -88.0133, 44.5133, 1], ['Minneapolis', -93.2650, 44.9778, 1]];
  /* airports with airline flights, checked 2026-12-22 (Alex: "how about airports too under travel time"). Points are the terminals.
     The two nearest show, then Minneapolis, which nearly everyone here flies from. */
  var AIR = [['Duluth (DLH)', -92.1801, 46.8380], ['Ironwood (IWD)', -90.1350, 46.5246], ['Rhinelander (RHI)', -89.4602, 45.6253],
    ['Eau Claire (EAU)', -91.4812, 44.8606], ['Wausau, Mosinee (CWA)', -89.6718, 44.7843], ['Green Bay (GRB)', -88.1241, 44.4933], ['Minneapolis (MSP)', -93.2107, 44.8831]];
  /* Mapbox files BP and Amoco gas stations that take Kroger fuel points as Kroger supermarkets; Kroger's own stores here are Pick 'n Save and Metro Market */
  /* label, Mapbox category, farthest miles, names to keep, names to drop: the Area Map's own table */
  var KINDS = [['Drive Times'], ['Schools'],
    ['Groceries', 'supermarket', 32, null, /dollar|garden|tastes of|^kroger|ice machine|salsa|farm stand|produce stand/i],
    ['Hardware', 'hardware_store', 45, /hardware|hank|true value|do it best|fleet|lumber|building center|home center|harbor freight|northern tool/i, /bissell|rug doctor|menards|home depot|lowe.?s|re-?builders/i],
    ['Dining', 'restaurant', 18, null, null],
    ['Hospital', 'hospital', 45, /hospital|medical center/i, /emergency|animal|veterinar|pet |bayfield county memorial|urgent care|:| md$|stroke|sleep|pathology|behavioral|trauma/i],
    ['Gas', 'gas_station', 25, null, null],
    ['Marinas', 'marina', 20, /marina/i, /park|association|storage/i],
    ['Golf', 'golf_course', 30, null, null], ['Similar Properties']];
  function kind(name) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i][0] === name) return i; }
  /* pins Mapbox drops far from the store's own address, by street number and town. Found 2026-12-23 by checking all 1,042 addresses these lists can show
     in our area against Mapbox's own address lookup; only these three were off. How to run it again: README. */
  var MOVED = { '5159n|winter': [-91.0117, 45.8217], '11602|presque isle': [-89.7290, 46.2441], '11679|grantsburg': [-92.5835, 45.7714] };
  /* never shown, whatever list they turn up in (Alex 2026-12-22) */
  var NEVER = /smoke ?shop|tobacco|vape|vapor|cigar|liquor/i;
  /* the big home stores, however far, as long as the drive is under two hours (Alex 2026-12-22) */
  var BIG = [['Menards', /^menards/i], ['The Home Depot', /^the home depot/i], ["Lowe's", /^lowe.?s( home improvement)?$/i]], BIGMAX = 7200;
  function calm(a) { return a && a === a.toUpperCase() ? a.replace(/[A-Z]{3,}/g, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); }) : a; }
  var DPI = 'https://services8.arcgis.com/o4NJgD3NfeHnWy06/arcgis/rest/services/';
  var CSS = '.isg-near{color:#0C0F24;font-family:Roboto,Arial,sans-serif}' +
    '.isg-near__bar{display:flex;flex-wrap:wrap;gap:8px 26px;margin:0 0 18px}' +
    '.isg-near__bar button.isg-near__k{flex:0 0 auto;width:auto;height:auto;min-height:0;margin:0;padding:6px 0 7px;border:0;border-radius:0;background:none;color:#686672;font:400 14px/1.2 Roboto,Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase;box-shadow:none;cursor:pointer}' +
    '.isg-near__bar button.isg-near__k:hover{color:#000;background:none}.isg-near__bar button.isg-near__k.is-on{color:#000;background:none;box-shadow:inset 0 -2px 0 #000}' +
    '.isg-near__body{display:grid;grid-template-columns:380px minmax(0,1fr);height:560px}' +
    /* Drive Times never scrolls: one line a row, and the panel grows with the visitor's own places (Alex 2026-12-23) */
    '.isg-near__body.is-free{height:auto;min-height:560px}.is-free .isg-near__list button.isg-near__row{min-height:44px;padding:6px 0}.is-free .isg-near__list>button.isg-near__row span+span{display:flex;align-items:baseline}.is-free .isg-near__list>button.isg-near__row b{white-space:nowrap}.is-free .isg-near__list>button.isg-near__row span+span i{width:70px}' +
    '.isg-near__list{background:#eee;overflow-y:auto;padding:6px 22px 14px;box-sizing:border-box}' +
    '.isg-near__map{position:relative;background:#e4e4e8;min-width:0}.isg-near__map .mapboxgl-map{position:absolute;inset:0}' +
    '.isg-near__side{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0;background:#eee}.isg-near__side .isg-near__list{flex:1 1 auto;min-height:0}' +
    '.isg-near__find{position:relative;flex:0 0 auto;padding:16px 22px 4px}.isg-near__find[hidden],.isg-near__opts[hidden]{display:none!important}' +
    '.isg-near__find label{display:block;margin:0 0 6px;font:800 16px/1.3 Manrope,Arial,sans-serif;letter-spacing:0;text-transform:none;color:#0C0F24}' +
    '.isg-near__find input.isg-near__q{display:block;box-sizing:border-box;width:100%;height:44px;margin:0;padding:0 12px;border:1.5px solid #8b8a96;border-radius:0;background:#fff;color:#0C0F24;font:400 16px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;text-transform:none;box-shadow:none;-webkit-appearance:none;appearance:none}' +
    '.isg-near__find input.isg-near__q::placeholder{color:#686672;opacity:1}.isg-near__find input.isg-near__q::-webkit-search-cancel-button{cursor:pointer}' +
    '.isg-near__opts{position:absolute;z-index:5;left:22px;right:22px;top:100%;margin:-4px 0 0;padding:0;list-style:none;background:#fff;border:1.5px solid #0C0F24;box-sizing:border-box;max-height:330px;overflow-y:auto}' +
    '.isg-near__opts li{display:block;margin:0;padding:9px 12px;min-height:44px;box-sizing:border-box;border-top:1px solid #dcdce0;cursor:pointer;list-style:none;letter-spacing:0;color:#0C0F24}.isg-near__opts li:first-child{border-top:0}.isg-near__opts li::before{display:none}' +
    '.isg-near__opts li b{display:block;font:500 15px/1.3 Roboto,Arial,sans-serif}.isg-near__opts li i{display:block;font:400 13px/1.35 Roboto,Arial,sans-serif;color:#444}.isg-near__opts li.is-on,.isg-near__opts li:not(.is-none):hover{background:#eee}.isg-near__opts li.is-none{cursor:default}' +
    '.isg-near__mine{display:flex;align-items:stretch;border-top:1.5px solid #dcdce0}.isg-near__mine.is-first{border-top:0}.isg-near__list .isg-near__mine button.isg-near__row{flex:1 1 auto;width:auto;min-width:0;border-top:0}' +
    '.isg-near__list button.isg-near__x{flex:0 0 40px;width:40px;height:auto;min-height:44px;margin:0 -12px 0 0;padding:0;border:0;border-radius:0;background:none;color:#444;font:400 22px/1 Arial,sans-serif;box-shadow:none;cursor:pointer}.isg-near__list button.isg-near__x:hover{color:#000;background:none}' +
    '.isg-near__list h4{margin:16px 0 2px;font:800 16px/1.3 Manrope,Arial,sans-serif;letter-spacing:0;color:#0C0F24}' +
    '.isg-near__list p{margin:0 0 6px;font:400 13px/1.45 Roboto,Arial,sans-serif;letter-spacing:0;color:#333;text-align:left}' +
    '.isg-near__list button.isg-near__row,.isg-near__list a.isg-near__row{display:flex;width:100%;height:auto;min-height:48px;margin:0;padding:9px 0;gap:14px;align-items:center;justify-content:space-between;border:0;border-top:1.5px solid #dcdce0;border-radius:0;background:none;color:#0C0F24;text-align:left;box-shadow:none;cursor:pointer;letter-spacing:0;text-transform:none}' +
    '.isg-near__list .isg-near__row.is-first{border-top:0}.isg-near__row span{display:block;min-width:0}.isg-near__row b{display:block;font:500 15px/1.3 Roboto,Arial,sans-serif}' +
    '.isg-near__row i{display:block;font:400 13px/1.35 Roboto,Arial,sans-serif;color:#444}.isg-near__row span+span{flex:0 0 auto;text-align:right}.isg-near__row:hover b,.isg-near__row.is-on b:first-child{text-decoration:underline;text-underline-offset:3px}' +
    '.isg-near__list a.isg-near__home{display:flex;gap:16px;align-items:flex-start;padding:16px 0;border-top:1.5px solid #dcdce0;color:#0C0F24;text-align:left;text-decoration:none!important;letter-spacing:0}.isg-near__list a.isg-near__home.is-first{border-top:0}' +
    '.isg-near__pic{position:relative;flex:0 0 156px;height:117px;background:#dcdce0;overflow:hidden}.isg-near__pic img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:0}.isg-near__pic em{position:absolute;left:6px;top:6px;padding:4px 7px;background:#0C0F24;color:#fff;font:500 10px/1.2 Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase}' +
    '.isg-near__txt{display:block;flex:1 1 auto;min-width:0}.isg-near__txt b{display:block;margin:-3px 0 5px;font:800 20px/1.2 Manrope,Arial,sans-serif;letter-spacing:-.01em;color:#0C0F24}.isg-near__txt i{display:block;font:400 14px/1.4 Roboto,Arial,sans-serif;color:#444}.isg-near__txt i.isg-near__at{color:#0C0F24}' +
    '.isg-near__home:hover .isg-near__at,.isg-near__home.is-on .isg-near__at{text-decoration:underline;text-underline-offset:3px}.isg-near__txt i.isg-near__facts{margin:4px 0 4px -17px;clip-path:inset(0 0 0 17px)}.isg-near__facts span{display:inline-block;white-space:nowrap}.isg-near__facts span::before{content:"";display:inline-block;width:1px;height:11px;margin:0 8px;background:#8b8a96}' +
    '.isg-near__txt i.isg-near__by{font-size:12px;color:#55545f}.isg-near__body.is-homes{grid-template-columns:460px minmax(0,1fr)}@media (min-width:992px) and (max-width:1199px){.isg-near__body.is-homes{grid-template-columns:400px minmax(0,1fr)}.isg-near__pic{flex-basis:128px;height:96px}}@media (max-width:480px){.isg-near__pic{flex-basis:128px;height:96px}.isg-near__list a.isg-near__home{gap:14px}.isg-near__txt i.isg-near__facts{font-size:13px}}' +
    '.isg-near__row b.isg-near__min{font-weight:700;text-decoration:none!important}' +
    '.isg-near__src{margin:10px 0 0!important;font:400 12px/1.45 Roboto,Arial,sans-serif!important;letter-spacing:0!important;color:#686672!important}' +
    '.isg-near :focus-visible{outline:2px solid #0C0F24;outline-offset:2px}' +
    '.isg-near__side{order:0}.isg-near__map{order:1}.isg-near__page{display:none;flex-direction:column;flex:1 1 auto;min-width:0;min-height:0}.isg-near__page.is-now{display:flex}.isg-near__page .isg-near__list{flex:1 1 auto;min-height:0}' +
    /* phones and upright tablets (Alex 2026-12-23: "Make the list of places under the map swipable ... like a carousel", "make map + list 1 viewport or
       it gets a scroll on the list"): one row of names, then the map and the list share one screen (--near-h, set in fit()), and the list is a row of
       pages the thumb swipes through. A page longer than its room scrolls inside; at its end the site scrolls on */
    '.isg-near__arrow,.isg-near__dots{display:none}' +
    /* the arrows are the site's photo arrows, the names its caps labels, the cards its flat gray tiles; idx puts its own look on top, below */
    '@media (max-width:991px){.isg-near__head{order:1;display:flex;align-items:center;gap:10px;min-width:0;padding:14px 0 0}' +
    '.isg-near__head button.isg-near__arrow{position:relative;display:flex;flex:0 0 30px;width:30px;height:52px;min-height:0;margin:0;padding:0;align-items:center;justify-content:center;border:0;border-radius:0;background:#eee;color:#0C0F24;box-shadow:none;cursor:pointer}.isg-near__head button.isg-near__arrow:after{content:"";position:absolute;inset:0 -9px}.isg-near__arrow svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9}' +
    '.isg-near__bar,.isg-near__bar.is-nine{position:relative;flex:1 1 0;display:flex;flex-wrap:nowrap;gap:0 28px;margin:0;padding:0;min-width:0;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 44px,#000 calc(100% - 44px),transparent 100%);mask-image:linear-gradient(to right,transparent 0,#000 44px,#000 calc(100% - 44px),transparent 100%)}.isg-near__bar:before,.isg-near__bar:after{content:"";flex:0 0 50%}.isg-near__bar::-webkit-scrollbar,.isg-near__side::-webkit-scrollbar{display:none}' +
    '.isg-near__bar button.isg-near__k{min-height:46px;white-space:nowrap;font:500 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:.09em;color:#686672}.isg-near__bar button.isg-near__k.is-on{color:#000;box-shadow:none}' +
    '.isg-near__body,.isg-near__body.is-free,.isg-near__body.is-homes{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,40fr) auto auto minmax(0,60fr);height:var(--near-h,640px);min-height:0}.isg-near .isg-near__body,.isg-near .isg-near__side{background:none}.isg-near__map{order:0}' +
    /* the row of cards runs to both edges of the screen (--out, set in fit()) */
    '.isg-near__side{--in:30px;--gap:10px;order:3;flex-direction:row;gap:var(--gap);margin:0 calc(var(--out,0px)*-1);padding:0;box-sizing:border-box;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none}.isg-near__side:before,.isg-near__side:after{content:"";flex:0 0 calc(var(--in) - var(--gap))}' +
    '.isg-near__page,.isg-near__page.is-now{display:block;position:relative;flex:0 0 calc(100% - var(--in) - var(--in));background:#eee;box-sizing:border-box;height:100%;overflow-x:hidden;overflow-y:auto;scroll-snap-align:center;scroll-snap-stop:always}' +
    '.isg-near__page .isg-near__list{padding:2px 18px 14px;overflow:visible;background:none}.isg-near__find{padding:16px 18px 2px}.isg-near__opts{left:18px;right:18px;max-height:230px}' +
    '.isg-near__dots{order:2;display:flex;align-items:center;justify-content:center;gap:8px;height:20px;padding:0 0 12px;margin-top:-8px}.isg-near__dots i{width:6px;height:6px;border-radius:50%;background:#b9b9c0}.isg-near__dots i.is-on{background:#0C0F24}.isg-near__page h4.is-same{display:none}.isg-near__page h4.is-same+.isg-near__row{margin-top:6px}}' +
    '@media (max-width:479px){.isg-near__side{--in:26px}.isg-near__page .isg-near__list{padding-left:14px;padding-right:14px}.isg-near__find{padding-left:14px;padding-right:14px}.isg-near__opts{left:14px;right:14px}.isg-near__page .isg-near__pic{flex-basis:104px;height:78px}.isg-near__page .isg-near__home{gap:10px}}' +
    '.isg-near-off{display:none!important}';
  /* site.css hides this section on phones, where Lofty's own map was no use */
  if (IDX) CSS = CSS.replace(/font:(400|800) ([^;}]*?)(Roboto|Manrope),/g, 'font:400 $2font-$3-$1,$3,').replace(/font:(500) ([^;}]*?)Roboto,/g, 'font:400 $2font-Roboto-500,Roboto,') +
    '.md-map[data-isg-near][data-isg-near]{display:block!important}.md-map[data-isg-near]>.mg-container>*:not(.isg-near):not(.mg-title){display:none!important}' +
    '.isg-near{padding-bottom:10px}.isg-near__bar{margin-top:6px}.isg-near__body{background:#fff;box-shadow:var(--isg-sh-2)}.isg-near__list,.isg-near__side{background:#fff}.isg-near__row b.isg-near__min{font-family:font-Roboto-700,Roboto,sans-serif;font-weight:400}' +
    '.md-map[data-isg-near] .mg-title{margin-bottom:0!important}' +
    '@media (max-width:991px){.isg-near__head button.isg-near__arrow{flex:0 0 40px;width:40px;height:40px;border-radius:50%;background:#fff;color:#111;box-shadow:var(--isg-sh-1)}.isg-near__arrow svg{width:20px;height:20px}.isg-near .isg-near__body{box-shadow:none}.isg-near__map{box-shadow:var(--isg-sh-2)}.isg-near__bar{margin-top:0}' +
    '.isg-near__side{padding:14px 0 26px;margin-top:-14px;margin-bottom:-14px}.isg-near .isg-near__page{background:#fff;box-shadow:var(--isg-sh-2)}}' +
    '@media (max-width:767px){.md-map[data-isg-near]>.mg-container{padding-left:15px!important;padding-right:15px!important;box-sizing:border-box}}';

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
    var city = IDX ? [].filter.call(document.querySelectorAll('.detail-info-header .city, .md-sold-detail h1.address .city'), function (e) { return e.textContent.trim(); })[0] : document.querySelector('.isg-ld-head .lofty-city-address'), st = city ? ((city.textContent.split(',')[1] || '').trim().split(' ')[0] || 'WI') : 'WI', zip = city ? (city.textContent.match(/[0-9]{5}/) || [''])[0] : '';
    var cos = Math.cos(home[1] * Math.PI / 180), map = null, ready = false, now = -1, started = 0, shown = [];
    if (!document.getElementById('isg-near-css')) { var css = mk('style', '', document.head, CSS); css.id = 'isg-near-css'; }
    if (!IDX) [].forEach.call(host.children, function (c) { if (!c.classList.contains('lofty-detail-title')) c.classList.add('isg-near-off'); });
    var title = host.querySelector('.lofty-detail-title'); if (title) title.textContent = 'What’s Nearby';
    var box = mk('div', 'isg-near', host); if (IDX) hold1(host, box);
    var head = mk('div', 'isg-near__head', box); arrow('Previous category', 'M15 5l-7 7 7 7', -1);
    var bar = mk('div', 'isg-near__bar', head), body = mk('div', 'isg-near__body', box), side = mk('div', 'isg-near__side', null), hold = mk('div', 'isg-near__map', null), src = mk('p', 'isg-near__src', box);
    if (matchMedia('(max-width:991px)').matches) { body.appendChild(hold); body.appendChild(side); } else { body.appendChild(side); body.appendChild(hold); }
    /* one page of the list for each name; schools are Wisconsin's own, so elsewhere there is no such page */
    var pages = KINDS.map(function (k, i) { if (i === 1 && st !== 'WI') return null; var e = mk('div', 'isg-near__page' + (i ? '' : ' is-now'), side), f = i ? null : mk('div', 'isg-near__find', e); return { el: e, find: f, list: mk('div', 'isg-near__list', e), shown: [], note: '', state: 0 }; });
    var order = KINDS.map(function (k, i) { return i; }).filter(function (i) { return pages[i]; }), find = pages[0].find, list = pages[0].list, stack = matchMedia('(max-width:991px)');
    /* on phones the names sit on the list they turn, under the map (Alex 2026-12-23: "the location of the categories and the animations do not make it intuitive"; "I don't know if a user would see it and expect it to work that way"): arrows, one card a category, dots */
    function seat() { if (stack.matches) body.insertBefore(head, side); else box.insertBefore(head, body); }
    var dots1 = mk('div', 'isg-near__dots', body); dots1.setAttribute('aria-hidden', 'true'); var dot = order.map(function () { return mk('i', '', dots1); });
    function arrow(say, d, by) {
      var b = mk('button', 'isg-near__arrow', head); b.type = 'button'; b.setAttribute('aria-label', say); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
      b.addEventListener('click', function () { start(); choose(order[(order.indexOf(now) + by + order.length) % order.length]); }); return b;
    }
    seat(); if (stack.addEventListener) stack.addEventListener('change', function () { seat(); setTimeout(fit, 0); });
    arrow('Next category', 'M9 5l7 7-7 7', 1);
    bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'What’s nearby');
    var el = mk('div', '', hold);
    var keys = KINDS.map(function (k, i) { if (!pages[i]) return null; var b = mk('button', 'isg-near__k', bar, k[0]); b.type = 'button'; b.addEventListener('click', function () { start(); choose(i); }); return b; });

    function get(url, abs) {
      var id = 'isg-near:' + url, old = null; try { old = sessionStorage.getItem(id); } catch (e) { }
      if (old) return Promise.resolve(JSON.parse(old));
      return fetch(abs ? url : 'https://api.mapbox.com/' + url + (url.indexOf('?') < 0 ? '?' : '&') + 'access_token=' + token).then(function (r) { if (!r.ok) throw Error(r.status); return r.json(); })
        .then(function (j) { if (j.error) throw Error('service'); try { sessionStorage.setItem(id, JSON.stringify(j)); } catch (e) { } return j; });
    }
    function flat(p) { return Math.hypot((p[0] - home[0]) * 69.17 * cos, (p[1] - home[1]) * 69.05); }
    function drive(p) {
      /* the island needs the ferry; everywhere else a ferry is never the way */
      return get('directions/v5/mapbox/driving/' + home.map(function (v) { return v.toFixed(5); }).join(',') + ';' + (+p[0]).toFixed(5) + ',' + (+p[1]).toFixed(5) + '?geometries=geojson&overview=full' + (zip === '54850' ? '' : '&exclude=ferry'))
        .then(function (j) { return j.routes && j.routes[0] || null; }).catch(function () { return null; });
    }
    function time(s) { var m = s / 60; m = m < 30 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5; return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr' + (m % 60 ? ' ' + m % 60 + ' min' : ''); }
    function miles(m) { m /= 1609.344; var t = m < 10 ? m.toFixed(1) : String(Math.round(m)); return t + (t === '1.0' ? ' mile' : ' miles'); }
    /* drive to each, quickest first; a place across water, near on the map and far by road, is dropped */
    /* Mapbox gives La Pointe 14 minutes from Bayfield even with ferries left out, so island places stay off a mainland home's lists */
    function ferried(p) { return zip !== '54850' && /(^|, )La Pointe$/i.test(p.sub || ''); }
    function timed(places) {
      places = places.filter(function (p) { return !ferried(p); });
      return Promise.all(places.map(function (p) { return drive(p.at).then(function (r) { p.route = r; return p; }); })).then(function (all) {
        var some = all.some(function (p) { return p.route; });
        return all.filter(function (p) { return p.route ? p.route.distance / 1609.344 < flat(p.at) * 3 + 6 : !some; }).sort(function (a, b) { return a.route && b.route ? a.route.duration - b.route.duration : flat(a.at) - flat(b.at); });
      });
    }
    /* One store is one row, at its own address. Mapbox lists many stores two or three times: under their own name and under the co-op, fuel brand
       or old name. Same street number in the same town is the same store, and its own name wins. Restaurants are left alone: two can share a building. */
    function rank(n) { return /^(hardware hank|ace hardware)$/i.test(n) ? 1 : /^true value$/i.test(n) ? 2 : /^do it best/i.test(n) ? 3 : /^(bp|amoco|cenex|citgo.*|mobil|shell|sunoco|exxon|marathon|holiday station.*)$|gas station$|lp gas|^atm/i.test(n) ? 2 : /^flambeau/i.test(n) ? 3 : /^er -|memorial|sacred heart|maintenance|storage/i.test(n) ? 2 : /^(essentia|aspirus|tamarack|marshfield)/i.test(n) ? -1 : 0; }
    function door(p) { var m = String(p.address || '').match(/^[A-Z]*[0-9]+[A-Z]?(?![A-Za-z])/i); return m ? m[0].toLowerCase() + '|' + (p.place_formatted || '').split(',')[0].toLowerCase() : ''; }
    function places(k) {
      return get('search/searchbox/v1/category/' + k[1] + '?proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=25&country=us&language=en').then(function (j) {
        var out = [], had = {};
        (j.features || []).map(function (f) {
          var p = f.properties, d = door(p);
          return { name: String(p.name).replace(/^ER - /, ''), rank: rank(p.name) + (d ? 0 : 4), cat: (p.poi_category || []).slice(0, 1), at: MOVED[d] || f.geometry.coordinates, door: d, sub: [calm(p.address), (p.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') };
        }).filter(function (p) { return !ferried(p) && !NEVER.test(p.name + ' ' + p.cat) && !(k[3] && !k[3].test(p.name)) && !(k[4] && k[4].test(p.name)) && flat(p.at) <= k[2]; })
          .sort(function (a, b) { return a.rank - b.rank || flat(a.at) - flat(b.at); }).forEach(function (p) {
            var twin = out.some(function (q) {
              var gap = Math.hypot((p.at[0] - q.at[0]) * 48, (p.at[1] - q.at[1]) * 69);
              if (k[0] === 'Dining') return false;
              return (p.door && q.door === p.door) || (!p.door && gap < .04) || (k[0] === 'Hospital' && gap < .3) || (/^(true value|do it best)$/i.test(p.name) && gap < .12);
            });
            if (!twin) out.push(p);
          });
        /* a chain shows once, at its nearest store; hardware brands are many separate stores, so they all stay */
        return out.sort(function (a, b) { return flat(a.at) - flat(b.at); }).filter(function (p) { if (k[0] === 'Hardware') return true; var n = p.name.toLowerCase().replace(/[^a-z0-9]/g, ''); if (had[n]) return false; return had[n] = 1; });
      });
    }
    function stores() { return places(KINDS[kind('Hardware')]); }
    function bigStores() {
      return Promise.all(BIG.map(function (q) {
        return get('search/searchbox/v1/forward?q=' + encodeURIComponent(q[0]) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=5&country=us&types=poi&language=en').then(function (j) {
          return timed((j.features || []).filter(function (f) { return q[1].test(f.properties.name) && flat(f.geometry.coordinates) < 115; })
            .map(function (f) { return { name: q[0], far: 1, at: f.geometry.coordinates, sub: (f.properties.place_formatted || '').split(',').slice(0, 1).join('') }; }).sort(function (a, b) { return flat(a.at) - flat(b.at); }).slice(0, 2));
        }).then(function (L) { return L.filter(function (p) { return p.route && p.route.duration < BIGMAX; }).slice(0, 1); }).catch(function () { return []; });
      })).then(function (q) { return [].concat.apply([], q).sort(function (a, b) { return a.route.duration - b.route.duration; }); });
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
            return { name: String(calm(x.streetAddress) || '').replace(/ (RD|LN|DR|ST|AVE|CT|TRL|BLVD|PL|CIR|WAY|HWY)(?= |$)/g, function (w) { return w.slice(0, 2) + w.slice(2).toLowerCase(); }) || 'Address not given', at: at, far1: far, score: unlike(a, b, land, far), url: x.detailUrl, price: '$' + b.price.toLocaleString('en-US'), facts: facts.filter(Boolean), soon: /^coming/i.test(x.listingStatus || ''), town: x.city, pic: /^https:/.test(x.previewPicture || '') ? x.previewPicture.replace('/original_', '/w300_original_') : '', by: [x.agentName, x.agentOrganizationName].filter(Boolean).join(' of ') };
          }).sort(function (p, q) { return p.score - q.score; });
          var good = out.filter(function (p) { return p.score < 2.1; });
          if (good.length < 4 && rs.length > 1) return look(rs.slice(1));
          return (good.length > 2 ? good : out.filter(function (p) { return p.score < 3; })).slice(0, 6).sort(function (p, q) { return p.far1 - q.far1; });
        });
      }
      alike = look([10, 22, 45]); alike.catch(function () { alike = null; }); return alike;
    }
    /* the site's own listing card, laid on its side: photo, price, address, facts, who lists it (Alex 2026-12-23) */
    function homeCard(p, first) {
      var a = mk('a', 'isg-near__home' + (first ? ' is-first' : ''), list), ph = mk('span', 'isg-near__pic', a), t = mk('span', 'isg-near__txt', a); a.href = p.url;
      if (p.pic) { var im = mk('img', '', ph); im.alt = ''; im.loading = 'lazy'; im.onerror = function () { if (im.src.indexOf('/w300_original_') > 0) im.src = im.src.replace('/w300_original_', '/original_'); else im.remove(); }; im.src = p.pic; }
      if (p.soon) mk('em', '', ph, 'Coming Soon');
      mk('b', '', t, p.price); mk('i', 'isg-near__at', t, p.name); mk('i', '', t, [p.town, miles(p.far1 * 1609.344)].filter(Boolean).join(', '));
      if (p.facts.length) { var f = mk('i', 'isg-near__facts', t); p.facts.forEach(function (x) { mk('span', '', f, x); }); }
      if (p.by) mk('i', 'isg-near__by', t, 'Listed by ' + p.by); p.row = a;
      a.addEventListener('mouseenter', function () { shown.forEach(function (q) { if (q.row) q.row.classList.toggle('is-on', q === p); }); });
    }
    function towns() {
      var by = TOWNS.slice().sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }), near = by.filter(function (t) { return !t[3]; }).slice(0, 3).filter(function (t, i) { return !i || flat([t[1], t[2]]) < 45; }), big = by.filter(function (t) { return t[3]; }).slice(0, 1);
      return near.concat(big).filter(function (t) { return flat([t[1], t[2]]) < 160; }).map(function (t) { return { name: t[0], at: [t[1], t[2]], sub: '' }; });
    }
    function airports() {
      var by = AIR.slice(0, -1).sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }).slice(0, 2);
      return by.concat(AIR.slice(-1)).map(function (t) { return { name: t[0], at: [t[1], t[2]], sub: '', quiet: 1 }; });
    }
    /* ---- the visitor's own places (Alex 2026-12-22: "add a text field ... so someone can type in their own address. maybe someone wants to
       search for their job"). Suggestions come from Mapbox as they type. Kept for the visit only, in this browser, so the same places show
       on the next listing they open. ---- */
    var MINE = 'isg-near-mine', mine = [], base = null;
    try { mine = (JSON.parse(sessionStorage.getItem(MINE)) || []).slice(0, 5); } catch (e) { }
    function keep() { try { sessionStorage.setItem(MINE, JSON.stringify(mine.map(function (p) { return { name: p.name, sub: p.sub, at: p.at }; }))); } catch (e) { } }
    function route(p) { return drive(p.at).then(function (r) { p.route = r; return p; }); }
    function first(fresh) {
      var was = list; list = pages[0].list; list.innerHTML = '';
      if (mine.length) {
        mk('h4', '', list, 'Your places');
        mine.forEach(function (p, i) {
          var w = mk('div', 'isg-near__mine' + (i ? '' : ' is-first'), list), b = row(p, true); w.appendChild(b);
          if (!p.route) mk('i', '', b.lastChild, 'No driving route');
          var x = mk('button', 'isg-near__x', w, String.fromCharCode(215)); x.type = 'button'; x.setAttribute('aria-label', 'Remove ' + p.name);
          x.addEventListener('click', function () { mine.splice(mine.indexOf(p), 1); keep(); first(); ask.focus(); });
        });
      }
      base.forEach(function (g) { if (g[1].length) group(g[0], g[1]); });
      pages[0].note = source(0); /* Mapbox drives across to the island in six minutes, so the ferry is said in words */
      pages[0].shown = mine.concat.apply(mine, base.map(function (g) { return g[1].filter(function (p) { return !p.quiet; }); })); list = was;
      if (now) return; shown = pages[0].shown; src.textContent = pages[0].note; paint(!fresh);
      if (fresh) { list.scrollTop = pages[0].el.scrollTop = 0; pick(fresh); }
    }
    var ask, opts, hits = [], at = -1, typed = 0, wait = 0;
    (function () {
      var id = 'isg-near-q', l = mk('label', '', find, 'Drive time to your own places'); l.htmlFor = id;
      ask = mk('input', 'isg-near__q', find); ask.type = 'search'; ask.id = id; ask.placeholder = 'Work, an address, any place'; ask.maxLength = 120;
      opts = mk('ul', 'isg-near__opts', find); opts.id = id + '-list'; opts.hidden = true; opts.setAttribute('role', 'listbox'); opts.setAttribute('aria-label', 'Places found');
      [['autocomplete', 'off'], ['autocorrect', 'off'], ['spellcheck', 'false'], ['enterkeyhint', 'search'], ['role', 'combobox'], ['aria-autocomplete', 'list'], ['aria-expanded', 'false'], ['aria-controls', opts.id]].forEach(function (a) { ask.setAttribute(a[0], a[1]); });
      ask.addEventListener('focus', start);
      ask.addEventListener('input', function () { clearTimeout(wait); typed++; var q = ask.value.trim(); if (q.length < 3) return shut(); wait = setTimeout(function () { seek(q); }, 280); });
      ask.addEventListener('blur', function () { setTimeout(shut, 150); });
      ask.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { if (!opts.hidden) { e.preventDefault(); shut(); } return; }
        if (e.key === 'Enter') { e.preventDefault(); if (!opts.hidden && hits.length) take(hits[Math.max(0, at)]); else if (ask.value.trim().length > 2) { clearTimeout(wait); typed++; seek(ask.value.trim()); } return; }
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !opts.hidden && hits.length) { e.preventDefault(); mark((at + (e.key === 'ArrowDown' ? 1 : hits.length - (at < 0 ? 0 : 1))) % hits.length); }
      });
    })();
    function shut() { opts.hidden = true; opts.innerHTML = ''; hits = []; at = -1; ask.setAttribute('aria-expanded', 'false'); ask.removeAttribute('aria-activedescendant'); }
    function mark(i) { at = i; [].forEach.call(opts.children, function (o, j) { o.classList.toggle('is-on', j === i); o.setAttribute('aria-selected', j === i ? 'true' : 'false'); if (j === i) { ask.setAttribute('aria-activedescendant', o.id); if (o.offsetTop < opts.scrollTop) opts.scrollTop = o.offsetTop; else if (o.offsetTop + o.offsetHeight > opts.scrollTop + opts.clientHeight) opts.scrollTop = o.offsetTop + o.offsetHeight - opts.clientHeight; } }); }
    function seek(q) {
      var t = typed;
      fetch('https://api.mapbox.com/search/searchbox/v1/forward?q=' + encodeURIComponent(q) + '&auto_complete=true&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=10&country=us&language=en&types=address,street,poi,place,locality,postcode&access_token=' + token)
        .then(function (r) { if (!r.ok) throw Error(r.status); return r.json(); }).then(function (j) {
          if (t !== typed) return; var had = {};
          shut(); hits = (j.features || []).map(function (f) {
            var p = f.properties, n = calm(p.name) || '', full = String(p.full_address || p.place_formatted || '').replace(/, United States$/, '');
            /* the second line never repeats the first */
            return { name: n, at: f.geometry.coordinates, sub: calm(p.address) === n || !p.address ? String(p.place_formatted || '').replace(/, United States$/, '') : full };
          }).filter(function (p) { var k = p.name + '|' + p.sub; if (!p.name || had[k]) return false; had[k] = 1; return true; });
          /* a place across the country (Hayward, California) shows only when nothing within a day's drive matches */
          var near = hits.filter(function (p) { return flat(p.at) < 400; }); hits = (near.length ? near : hits).slice(0, 6);
          hits.forEach(function (p, i) {
            var o = mk('li', '', opts); o.id = 'isg-near-o' + i; o.setAttribute('role', 'option'); mk('b', '', o, p.name); if (p.sub) mk('i', '', o, p.sub);
            o.addEventListener('mousedown', function (e) { e.preventDefault(); }); o.addEventListener('click', function () { take(p); });
          });
          if (!hits.length) mk('li', 'is-none', opts, 'Nothing found. Try adding the town.');
          opts.hidden = false; ask.setAttribute('aria-expanded', 'true');
        }).catch(function () { if (t !== typed) return; shut(); mk('li', 'is-none', opts, 'Search could not be reached. Try again.'); opts.hidden = false; });
    }
    function take(p) {
      typed++; clearTimeout(wait); shut(); ask.value = '';
      if (matchMedia('(max-width:991px)').matches) ask.blur();
      mine = mine.filter(function (q) { return Math.hypot(q.at[0] - p.at[0], q.at[1] - p.at[1]) > 1e-5 || q.name !== p.name; });
      route(p).then(function () { mine = [p].concat(mine).slice(0, 5); keep(); if (now === 0 && base) first(p); });
    }
    function grades(a) { var g = String(a.GRADE_RANGE || '').split('-').map(function (x) { return x === 'PK' || x === 'KG' ? x.replace('KG', 'K') : String(Number(x) || x); }); return g[0] ? 'Grades ' + g.filter(function (x, i) { return !i || x !== g[0]; }).join(' to ') : ''; }
    function schools() {
      return get(DPI + 'Wisconsin_School_Districts/FeatureServer/9/query?f=json&where=1%3D1&outFields=DISTRICT,SDID,TYPE&returnGeometry=false&geometry=' + home.map(function (v) { return v.toFixed(5); }).join(',') + '&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects', 1).then(function (d) {
        var ds = (d.features || []).map(function (f) { return f.attributes; }); if (!ds.length) return { ds: [], list: [] };
        var where = 'SDID IN (' + ds.map(function (x) { return "'" + String(x.SDID).replace(/[^0-9]/g, '') + "'"; }).join(',') + ") AND VIRTUAL='No'";
        return get(DPI + 'Wisconsin_Public_Schools/FeatureServer/20/query?f=json&where=' + encodeURIComponent(where) + '&outFields=SCHOOL,SCHOOLTYPE,GRADE_RANGE,CITY,LAT,LON&returnGeometry=false', 1).then(function (s) {
          var n = {}, L = (s.features || []).map(function (f) { var a = f.attributes; return { name: a.SCHOOL, at: [a.LON, a.LAT], sub: [grades(a), a.CITY].filter(Boolean).join(', '), type: a.SCHOOLTYPE }; }).filter(function (p) { return p.at[0] && p.at[1]; })
            .sort(function (a, b) { return flat(a.at) - flat(b.at); }).filter(function (p) { n[p.type] = (n[p.type] || 0) + 1; return n[p.type] <= 3; }).slice(0, 8);
          return { ds: ds, list: L };
        });
      });
    }

    function row(p, first) {
      var b = mk('button', 'isg-near__row' + (first ? ' is-first' : ''), list), l = mk('span', '', b), r = mk('span', '', b); b.type = 'button';
      mk('b', '', l, p.name); if (p.sub) mk('i', '', l, p.sub);
      if (p.route) { mk('b', 'isg-near__min', r, time(p.route.duration)); mk('i', '', r, miles(p.route.distance)); }
      p.row = b; b.addEventListener('click', function () { pick(p); }); return b;
    }
    function group(name, L, note) { mk('h4', KINDS.some(function (k) { return k[0] === name; }) ? 'is-same' : '', list, name); if (note) mk('p', '', list, note); L.forEach(function (p, i) { row(p, !i); }); }
    function source(i) { return (i === 1 ? 'School districts and schools: Wisconsin Department of Public Instruction. Confirm the assigned school with the district. ' : 'Places and drive times: Mapbox. ') + (zip === '54850' || (!i && mine.some(function (p) { return /54850|la pointe/i.test(p.name + p.sub); })) ? 'Allow extra time for the Madeline Island ferry.' : ''); }

    function choose(i, swiped) {
      var k = KINDS[i], P = pages[i]; now = i; list = P.list; shown = P.shown; shut();
      keys.forEach(function (b, j) { if (b) { b.classList.toggle('is-on', i === j); b.setAttribute('aria-pressed', i === j ? 'true' : 'false'); } });
      pages.forEach(function (q, j) { if (!q) return; q.el.classList.toggle('is-now', i === j); q.el.inert = i !== j; q.list.setAttribute('aria-live', i === j ? 'polite' : 'off'); });
      body.classList.toggle('is-free', i === 0); body.classList.toggle('is-homes', k[0] === 'Similar Properties'); P.note = P.note || source(i); src.textContent = P.note;
      if (stack.matches) { if (!swiped) slide(i); follow(); var nx = order[order.indexOf(i) + 1]; if (nx != null) setTimeout(function () { load(nx); }, 400); }
      if (P.state === 2) paint(true); else load(i);
    }
    function calmly() { return matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'; }
    function left(n) { return pages[order[n]].el.offsetLeft - pages[order[0]].el.offsetLeft; }
    /* where the list stands between two names, as a number: 1.4 is four tenths of the way from the second to the third */
    function stand() { var step = left(1) || 1; return Math.max(0, Math.min(order.length - 1, side.scrollLeft / step)); }
    var jump = 0;
    function slide(i) {
      var x = left(order.indexOf(i)), far = Math.abs(x - side.scrollLeft) > left(1) * 1.5;
      if (far) { bar.classList.add('is-jump'); clearTimeout(jump); jump = setTimeout(function () { bar.classList.remove('is-jump'); }, 320); }
      side.scrollTo({ left: x, behavior: far ? 'auto' : calmly() });
    }
    /* the row of names moves with the finger */
    function follow() {
      if (!stack.matches) return;
      var v = stand(), n = Math.floor(v), t = v - n, a = keys[order[n]], b = keys[order[Math.min(n + 1, order.length - 1)]], x = a.offsetLeft + (b.offsetLeft - a.offsetLeft) * t, w = a.offsetWidth + (b.offsetWidth - a.offsetWidth) * t;
      bar.scrollTo({ left: x + w / 2 - bar.clientWidth / 2, behavior: bar.classList.contains('is-jump') ? calmly() : 'auto' });
      var m = Math.round(v), on = order[m]; dot.forEach(function (e, j) { e.classList.toggle('is-on', j === m); }); keys.forEach(function (k, j) { if (k) k.classList.toggle('is-on', j === on); });
    }
    /* the next list shows its edge; a tap there turns to it */
    side.addEventListener('click', function (e) { if (!stack.matches || e.target !== side) return; var n = order.indexOf(now) + (e.clientX - side.getBoundingClientRect().left > side.clientWidth / 2 ? 1 : -1); if (order[n] != null) { start(); choose(order[n]); } });
    /* the page the thumb came to rest on is the one the map shows */
    var rest = 0;
    side.addEventListener('scroll', function () { follow(); clearTimeout(rest); rest = setTimeout(function () { if (!stack.matches || !started) return; var i = order[Math.round(stand())]; if (i != null && i !== now) choose(i, true); }, 90); }, { passive: true });
    /* the pages on either side are filled as soon as a finger lands, so a swipe never opens on an empty one */
    side.addEventListener('touchstart', function () { if (!started) return; var n = order.indexOf(now); [order[n + 1], order[n - 1]].forEach(function (i) { if (i != null) load(i); }); }, { passive: true });
    /* what the site keeps fixed over the top and bottom of a phone screen: its header, and the Get in Touch bar */
    function covered(top) {
      var most = 0; [40, innerWidth / 2].forEach(function (x) {
        document.elementsFromPoint(x, top ? 3 : innerHeight - 3).forEach(function (e) {
          for (; e && e !== document.body && !box.contains(e); e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) { [e].concat([].slice.call(e.querySelectorAll('img,a,div'), 0, 60)).forEach(function (c) { var q = c.getBoundingClientRect(), h = top ? q.bottom : innerHeight - q.top; if (q.width && q.height && h < innerHeight * .3) most = Math.max(most, h); }); }
        });
      }); return Math.round(most);
    }
    function fit() {
      if (!stack.matches) return;
      box.style.setProperty('--out', Math.max(0, Math.round(box.getBoundingClientRect().left)) + 'px');
      box.style.setProperty('--near-h', 'clamp(400px,calc(100svh - ' + (covered(true) + covered(false) + 20) + 'px),860px)');
      if (now > 0) side.scrollLeft = left(order.indexOf(now)); follow(); if (map) map.resize();
    }
    var turned = 0, wide = innerWidth; window.addEventListener('resize', function () { if (innerWidth === wide) return; wide = innerWidth; clearTimeout(turned); turned = setTimeout(fit, 200); });

    function load(i) {
      var P = pages[i], k = KINDS[i]; if (P.state) return; P.state = 1;
      function draw(fill) { var was = list; list = P.list; list.innerHTML = ''; fill(); list = was; }
      draw(function () { mk('p', '', list, 'Loading').style.marginTop = '16px'; });
      function done(fill, all) { draw(fill); P.state = 2; P.shown = all; if (now === i) { shown = all; src.textContent = P.note; paint(true); } }
      function none(s, again) { done(function () { mk('p', '', list, s).style.marginTop = '16px'; }, []); if (again) P.state = 0; }
      if (i === 0) {
        /* only what no other tab shows: hospital and groceries have their own (Alex 2026-12-23: "eliminate hte redundant items") */
        Promise.all([timed(towns()),
          Promise.all(airports().map(route)).then(function (L) { return L.filter(function (p) { return p.route; }).sort(function (a, b) { return a.route.duration - b.route.duration; }); }), Promise.all(mine.map(route))]).then(function (q) {
          if (!q[0].some(function (p) { return p.route; }) && !mine.length) return none('Drive times could not be loaded.', 1);
          base = [['Towns', q[0]], ['Airports with airline flights', q[1]]]; P.state = 2; first();
        });
      } else if (i === 1) {
        schools().then(function (s) {
          if (!s.ds.length) { var d = keyOf('school district'); return none(d ? 'School district: ' + d : 'No school district found for this address.'); }
          return timed(s.list).then(function (L) { done(function () { group(s.ds.map(function (d) { return d.DISTRICT; }).join(' and ') + ' School District', L); }, L); });
        }).catch(function () { var d = keyOf('school district'); none(d ? 'School district: ' + d : 'Schools could not be loaded.', 1); });
      } else if (k[0] === 'Similar Properties') {
        similar().then(function (L) {
          if (!L.length) return none('No similar properties for sale nearby right now.');
          done(function () { L.forEach(function (p, j) { homeCard(p, !j); }); P.note = 'Closest matches by type, price and size. Distances are in a straight line.'; }, L);
        }).catch(function () { none('This list could not be loaded.', 1); });
      } else if (k[0] === 'Hardware') {
        Promise.all([stores().then(function (L) { return timed(L.slice(0, 4)); }).catch(function () { return []; }), bigStores()]).then(function (q) {
          if (!q[0].length && !q[1].length) return none('None within a two hour drive.');
          done(function () { if (q[0].length) group('Hardware', q[0]); if (q[1].length) group('Large home stores', q[1]); }, q[0].concat(q[1]));
        });
      } else {
        places(k).then(function (L) { return timed(L.slice(0, 6)); }).then(function (L) { if (!L.length) return none('None within ' + k[2] + ' miles.'); done(function () { group(k[0], L); }, L); }).catch(function () { none('This list could not be loaded.', 1); });
      }
    }

    /* ---- the map ---- */
    function pt(p, props) { return { type: 'Feature', geometry: { type: 'Point', coordinates: p }, properties: props || {} }; }
    function set(id, f) { map.getSource(id).setData({ type: 'FeatureCollection', features: f }); }
    function pick(p) {
      shown.forEach(function (q) { if (q.row) q.row.classList.toggle('is-on', q === p); });
      if (!ready) return; dots(p.quiet ? shown.concat([p]) : shown); if (!p.route) { set('isg-near-way', []); frame([p]); return; } set('isg-near-way', [{ type: 'Feature', geometry: p.route.geometry, properties: {} }]); frame([p]);
    }
    function frame(L) { map.resize();
      var b = new window.__isgGL.LngLatBounds(home, home); L.forEach(function (p) { b.extend(p.at); if (L.length === 1 && p.route) p.route.geometry.coordinates.forEach(function (c) { b.extend(c); }); });
      var small = el.clientWidth < 600; map.fitBounds(b, { padding: small ? { top: 44, bottom: 44, left: 84, right: 96 } : { top: 60, bottom: 60, left: 90, right: 110 }, maxZoom: 14, duration: matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 600 });
    }
    function paint(fit) {
      if (!ready) return;
      set('isg-near-way', shown.some(function (p) { return p.far; }) || now === 0 ? shown.filter(function (p) { return p.route && (now === 0 || p.far); }).map(function (p) { return { type: 'Feature', geometry: p.route.geometry, properties: {} }; }) : []);
      dots(shown);
      if (fit && shown.length) frame(shown); else if (fit) map.easeTo({ center: home, zoom: 12 });
    }
    function dots(L) {
      set('isg-near-pts', L.map(function (p, i) { return pt(p.at, { i: i, name: p.price ? p.price : p.name + (p.route ? String.fromCharCode(10) + time(p.route.duration) : '') }); }));
    }
    /* the lake maps' own pin (pin() in isg-depth), a quarter larger and in this map's blue, since #283362 is lost on the navy
       water (Alex, same evening: "The blues are still too dark"); its point stands on the home */
    function pin() {
      var c = document.createElement('canvas'), k = 3 * 1.25, g; c.width = Math.round(28 * k); c.height = Math.round(38 * k); g = c.getContext('2d');
      g.setTransform(k, 0, 0, k, 14 * k, 38 * k); g.fillStyle = '#506caa'; g.fill(new Path2D('M0 0L-10.1 -18.8A11.5 11.5 0 1 1 10.1 -18.8Z'));
      g.beginPath(); g.arc(0, -24.3, 5, 0, 7); g.fillStyle = '#fff'; g.fill(); return g.getImageData(0, 0, c.width, c.height);
    }
    function layers() {
      if (map.getSource('isg-near-pts')) return;
      var font = ['Open Sans Regular', 'Arial Unicode MS Regular'], none = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
      (map.getStyle().layers || []).some(function (l) { var f = l.layout && l.layout['text-font']; if (Array.isArray(f) && typeof f[0] === 'string' && f[0] !== 'literal') { font = f; return true; } return false; });
      map.addSource('isg-near-way', none); map.addSource('isg-near-pts', none); map.addSource('isg-near-home', { type: 'geojson', data: pt(home, { name: 'This property' }) });
      map.addLayer({ id: 'isg-near-case', type: 'line', source: 'isg-near-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 6 } });
      map.addLayer({ id: 'isg-near-way', type: 'line', source: 'isg-near-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#0C0F24', 'line-width': 3 } });
      /* dots are brand blue, solid, no outline: never navy or white (Alex 2026-12-22). The property is the pin from the lake maps, never a dot
         (Alex: "the subject property and map items need to have different icons"), and its name wins any clash */
      map.addLayer({ id: 'isg-near-pts', type: 'circle', source: 'isg-near-pts', paint: { 'circle-radius': 8, 'circle-color': '#506caa' } });
      if (!map.hasImage('isg-near-pin')) map.addImage('isg-near-pin', pin(), { pixelRatio: 3 });
      [['isg-near-names', 'isg-near-pts'], ['isg-near-homename', 'isg-near-home']].forEach(function (q) {
        var own = q[1] === 'isg-near-home';
        map.addLayer({ id: q[0], type: 'symbol', source: q[1], layout: Object.assign(own ? { 'icon-image': 'isg-near-pin', 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'text-optional': true } : {}, { 'text-field': ['get', 'name'], 'text-font': font, 'text-size': 13, 'text-variable-anchor': own ? ['left', 'right', 'top'] : ['left', 'right', 'top', 'bottom'], 'text-radial-offset': own ? 1.4 : 1, 'text-justify': 'auto', 'text-max-width': el.clientWidth < 600 ? 8 : 11 }), paint: { 'text-color': '#0C0F24', 'text-halo-color': '#fff', 'text-halo-width': 2 } });
      });
      ['isg-near-pts', 'isg-near-names'].forEach(function (id) {
        map.on('click', id, function (e) { var p = e.features[0] && shown[e.features[0].properties.i]; if (p) { pick(p); var w = stack.matches ? pages[now].el : list; if (p.row && w.scrollHeight > w.clientHeight + 2) w.scrollTop += p.row.getBoundingClientRect().top - w.getBoundingClientRect().top - 60; } });
        map.on('mouseenter', id, function () { map.getCanvas().style.cursor = 'pointer'; }); map.on('mouseleave', id, function () { map.getCanvas().style.cursor = ''; });
      });
    }
    /* the site's own copy of the map library, loaded the way the bundle loads it */
    function gl(cb) {
      if (window.__isgGL) return cb(); var was = window.mapboxgl, v = 'https://api.mapbox.com/mapbox-gl-js/v3.27.0/mapbox-gl', n = 0;
      if (!document.querySelector('link[href*="v3.27.0/mapbox-gl.css"]')) { var l = mk('link', '', document.head); l.rel = 'stylesheet'; l.href = v + '.css'; }
      if (!document.querySelector('script[src*="v3.27.0/mapbox-gl.js"]')) { var s = document.createElement('script'); s.src = v + '.js'; document.head.appendChild(s); }
      var t = setInterval(function () { n++; if (window.mapboxgl && mapboxgl.Map && mapboxgl !== was) { window.__isgGL = mapboxgl; if (was) window.mapboxgl = was; clearInterval(t); cb(); } else if (n > 100) clearInterval(t); }, 150);
    }
    function start() {
      if (started) return; started = 1; fit(); setTimeout(fit, 1200); if (now < 0) choose(0);
      gl(function () {
        var G = window.__isgGL; G.accessToken = token;
        try { map = new G.Map({ container: el, style: mapStyle(), center: home, zoom: 10, projection: 'mercator', cooperativeGestures: true, attributionControl: true, pitchWithRotate: false, dragRotate: false }); } catch (e) { return; }
        if (el.clientWidth >= 600) map.addControl(new G.NavigationControl({ showCompass: false }), 'bottom-right'); if (map.touchZoomRotate) map.touchZoomRotate.disableRotation();
        /* a style with imports never says it is fully loaded, so try until the layers take */
        var n = 0, t = setInterval(function () { n++; try { layers(); ready = true; clearInterval(t); paint(true); } catch (e) { if (n > 60) clearInterval(t); } }, 250);
      });
    }
    source(false);
    function look() { if (started || BOT) return; var r = box.getBoundingClientRect(); if (r.top < innerHeight + 250 && r.bottom > -250) { off(); start(); } }
    function off() { window.removeEventListener('scroll', look); }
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
