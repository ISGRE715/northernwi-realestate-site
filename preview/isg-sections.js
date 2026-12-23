/* ISG shared sections: home additions and property-type pages. Backslash free. */
(function () {
  var W = window, I = W.ISG = W.ISG || {}, D = document;
  var NM = ['Ashland', 'Barron', 'Bayfield', 'Burnett', 'Douglas', 'Iron', 'Price', 'Rusk', 'Sawyer', 'Washburn'];
  var two = function (n) { return [n + ' County, WI', n + ', WI']; };
  var ALL = [].concat.apply([], NM.map(two));
  var HOMES = ['Single Family Home', 'Multi-Family', 'Mobile Home', 'Manufactured Home'];
  var T = {
    homes: { t: 'Homes', u: '/homes/', c: { propertyType: HOMES }, d: 'Year-round homes in town and in the country, from older houses in the harbor and mill towns to newer builds on acreage.' },
    waterfront: { t: 'Waterfront', u: '/lakefront-homes/', c: { 'waterFrontY/N': ['Yes'] }, d: 'Inland lakes, flowages, rivers and the Lake Superior shore, from year-round lake homes to undeveloped frontage.' },
    land: { t: 'Land', u: '/land-acreage/', c: { propertyType: ['Vacant Land'] }, d: 'Wooded acreage for hunting, recreation and future building sites.' },
    cabins: { t: 'Cabins', u: '/cabins-vacation-properties/', c: { propertyType: HOMES, keyword: ['cabin'] }, d: 'Seasonal cabins and recreational homes, many near water or public forest. Some are built for year-round use, others for summer only.' },
    condos: { t: 'Condos', u: '/condos/', c: { propertyType: ['Condo', 'Townhouse'] }, d: 'Condominiums and townhomes, mostly in resort and harbor communities, often sold with shared frontage or amenities.' },
    commercial: { t: 'Commercial', u: '/commercial/', c: { propertyType: ['Commercial'] }, d: 'Storefronts, resorts, campgrounds, other income property and commercial land on the main highways.' },
    hunting: { t: 'Hunting Land', u: '/hunting-land/', c: { propertyType: ['Vacant Land'], lotSize: '217800,', keyword: ['hunting'] }, d: 'Wooded parcels of five acres and up for deer, bear and grouse hunting.' },
    /* the listing search returns nothing at all once property types times keywords passes about 8 */
    farms: { t: 'Farms & Hobby Farms', u: '/farms/', c: { propertyType: ['Single Family Home', 'Vacant Land'], lotSize: '217800,', keyword: ['farm', 'farmhouse', 'pasture', 'homestead'] }, d: 'Farmhouses, homesteads and open land on five acres and up.' },
    businesses: { t: 'Resorts, Bars & Businesses', u: '/businesses/', c: { propertyType: ['Commercial'], keyword: ['resort', 'tavern', 'bar', 'restaurant', 'motel', 'turnkey'] }, d: 'Resorts, taverns, restaurants and motels.' }
  };
  var cond = function (c, counties) { return Object.assign({ location: { county: counties || ALL } }, c || {}); };
  var url = function (c, sold) { return (sold ? '/sold-listing/' : '/listing/') + '?condition=' + encodeURIComponent(JSON.stringify(c)) + '&listingSort=RELEVANCE&hideMap=0'; };
  var q = function (c, n, sort, type) {
    return fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings&condition=' + encodeURIComponent(JSON.stringify(c)) +
      '&pageSize=' + (n || 1) + '&page=1&currPage=1&listingSort=' + (sort || 'RELEVANCE') + '&listingType=' + (type || 'all-listing') + '&timezone=GMT-0500')
      .then(function (r) { return r.json(); }).then(function (j) { return j.data || { counts: 0, listings: [] }; });
  };
  var css = [
    '.isgx{box-sizing:border-box;padding:0 var(--isgx-r,16px) 0 var(--isgx-l,16px);background:#fff;color:#000}',
    '.isgx__in{padding:72px 0 0}',
    '.isgx.is-last .isgx__in{padding-bottom:72px}',
    '.isgx__hd{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin:0 0 28px}',
    '.isgx h2.cb-title{margin:0 !important;text-align:left !important}',
    '.isgx__all{white-space:nowrap}',
    '.isgx .btn{margin:0;border-radius:0 !important}',
    '.isgx__types{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid #000;border-bottom:1px solid #000}',
    '.isgx__types a{display:flex;flex-direction:column;padding:28px 32px 30px;color:#000 !important;text-decoration:none !important;border-right:1px solid #000}',
    '.isgx__types a:nth-child(3n){border-right:0;padding-right:0}.isgx__types a:nth-child(3n+1){padding-left:0}',
    '.isgx__types a:nth-child(n+4){border-top:1px solid #000}',
    '.isgx__types h3{font-family:Manrope,sans-serif !important;font-size:28px !important;font-weight:800;letter-spacing:1px !important;line-height:1.2 !important;text-transform:none !important;color:#000 !important;margin:0 0 10px !important}',
    '.isgx__types p{font-family:Roboto,sans-serif;font-size:16px;line-height:1.6;margin:0 0 18px;color:#000}',
    '.isgx__n{margin-top:auto;font-family:Roboto,sans-serif;font-weight:500;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#0c0f24}',
    '.isgx__types a:hover h3{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}',
    '.isgx__two{display:grid;grid-template-columns:1fr 1fr;gap:20px}',
    '.isgx__p{background:#eee;padding:40px 44px 44px;display:flex;flex-direction:column;align-items:flex-start;gap:24px}',
    '.isgx__p.is-n{background:#0c0f24}',
    '.isgx__p h3{font-family:Manrope,sans-serif !important;font-size:34px !important;font-weight:700;letter-spacing:1.5px !important;line-height:1.2 !important;text-transform:none !important;color:#000 !important;margin:0 !important}',
    '.isgx__p.is-n h3{color:#fff !important}',
    '.isgx__p .btn{margin-top:auto}',
    '.isgx__p.is-n .btn{background:#fff !important;color:#0c0f24 !important}',
    '.isgx .isg-fstype{margin:0}',
    'body .isgx .btn.isg-ghost{background:transparent !important;color:#0c0f24 !important;border:2px solid #0c0f24 !important}body .isgx .btn.isg-ghost:hover{background:#0c0f24 !important;color:#fff !important}.isgx .btn.isg-ghost:before,.isgx .btn.isg-ghost:after{display:none !important}',
    'html.isgx-home .isg-hp.pv4gw,html.isgx-home .block_2fyrurpgzp0p{display:none !important}',
    '.block_1xhlyn3pe6fz>.isgx{position:relative}.block_1xhlyn3pe6fz>.isgx-new>.isgx__in{padding-top:0}.block_1xhlyn3pe6fz>.isgx-types>.isgx__in{padding-bottom:52px}@media(max-width:767px){.block_1xhlyn3pe6fz>.isgx-types>.isgx__in{padding-bottom:24px}}html.isgx-home .isgx-sales>.isgx__in{padding-top:0}',
    '@media(max-width:991px){.isgx__in{padding-top:56px}.isgx.is-last .isgx__in{padding-bottom:56px}.isgx__types{grid-template-columns:1fr 1fr}.isgx__types a,.isgx__types a:nth-child(3n),.isgx__types a:nth-child(3n+1){padding:24px;border-right:1px solid #000}.isgx__types a:nth-child(2n){border-right:0;padding-right:0}.isgx__types a:nth-child(2n+1){padding-left:0}.isgx__types a:nth-child(n+3){border-top:1px solid #000}}',
    '@media(max-width:767px){.isgx__in{padding-top:44px}.isgx.is-last .isgx__in{padding-bottom:44px}.isgx__hd{margin:0 0 20px}.isgx__hd .isgx__all{display:none}.isgx__types{grid-template-columns:1fr}.isgx .isgx__types.isgx__types a{padding:20px 0;border-right:0}.isgx .isgx__types.isgx__types a+a{border-top:1px solid #000}.isgx__types h3{font-size:24px !important}.isgx__two{grid-template-columns:1fr;gap:12px}.isgx__p{padding:28px 24px;gap:20px}.isgx__p h3{font-size:26px !important}.isgx__p .btn{width:100%;text-align:center;justify-content:center}}',
    '.isgx__hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:stretch}.isgx-hero .isgx__in{padding-top:0}',
    '.isgx-hero .isg-kicker{margin:0 !important;font-size:34px !important;letter-spacing:4px !important;line-height:1.2 !important;color:#686672 !important;text-transform:uppercase !important}',
    '.isgx-hero h1.cb-title{margin:0 0 22px -4px !important;text-align:left !important}',
    '.isgx__lead p{font-family:Roboto,sans-serif;font-size:16px;line-height:1.8;margin:0 0 16px;color:#000;text-align:justify;hyphens:none}',
    '.isgx-hero .isg-cta2{margin-top:22px}',
    '.isgx__st{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:32px}',
    '.isgx__st div{padding:14px 12px 14px 20px;border-left:2.4px solid #000}.isgx__st div:first-child{border-left:0;padding-left:0}',
    '.isgx__st span{display:block;font:500 12px/1.3 Roboto,sans-serif;letter-spacing:.11em;text-transform:uppercase;margin:0 0 10px}',
    '.isgx__st b{display:block;font-family:Manrope,sans-serif;font-weight:700;font-size:34px;line-height:1;letter-spacing:1px}',
    '.isgx__map{position:relative;min-height:600px}.isgx__map .isg-heromap{position:absolute;inset:0;height:100% !important;aspect-ratio:auto !important}.isgx__map .isg-maplist-map{position:absolute;inset:0;height:100% !important}',
    'html body .isgx__grid .isg-fstype .isg-fstype__grid.isg-fstype__grid.isg-fstype__grid{display:grid !important;gap:20px !important;grid-auto-flow:row !important;grid-template-columns:repeat(3,minmax(0,1fr)) !important;grid-auto-columns:auto !important;overflow:visible !important;row-gap:20px}',
    '.isgx__cty{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}',
    '.isgx__cty a,.isgx__cty span.o{display:block;padding:26px 28px;transition:background .12s;border:0 solid #000;border-right-width:2.4px;color:#000 !important;text-decoration:none !important}',
    '.isgx__cty a:hover{background:#eee}.isgx__cty b{display:block;font-family:Manrope,sans-serif;font-weight:600;font-size:22px;line-height:1.25;letter-spacing:.5px;margin:0 0 8px}.isgx__cty a:hover b{color:#2f4b62}.isgx__cty .o{color:#686672 !important}',
    '.isgx-hero .isg-kicker a{color:inherit !important;text-decoration:none}.isgx-hero .isg-kicker a:hover,.isgx-hero .isg-kicker a:focus-visible{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}',
    '.isgx-hero .isg-kicker{white-space:nowrap}@media(min-width:992px){.isgx__tx{display:flex;flex-direction:column;justify-content:space-between}.isgx__tx .isgx__st{margin-top:28px}.isgx-hero .isgx__ti h1.cb-title{margin-bottom:12px !important}.isgx__hero{min-height:calc(100vh - var(--isg-hdr,140px) - 24px)}.isgx__map{min-height:0}}@media(min-width:992px){.isgx-hero.is-bare .isgx__hero{min-height:480px}}@media(min-width:1400px){.isgx__lead p{font-size:18px;line-height:1.85}}@media(min-width:992px) and (max-width:1279px){.isgx-hero .isg-kicker{font-size:24px !important;letter-spacing:3px !important}}',
    /* site grid standard (as .isg-wifeat__grid on /wi/): lines only between cells, 2.4px, never an outer border */
    '@media(min-width:992px){.isgx__cty>*:nth-child(5n){border-right-width:0}.isgx-cty .isgx__cty>*:nth-child(-n+5){border-bottom-width:2.4px}}',
    '@media(max-width:991px){.isgx__cty>*:nth-child(2n),.isgx__cty>*:last-child{border-right-width:0}.isgx__cty>*{border-bottom-width:2.4px !important}.isgx-cty .isgx__cty>*:nth-child(n+9),.isgx-types .isgx__cty>*:nth-child(n+7){border-bottom-width:0 !important}}',
    /* eight types: four across on a computer, two across below that */
    '@media(min-width:992px){.isgx-types .isgx__cty{grid-template-columns:repeat(4,minmax(0,1fr))}.isgx-types .isgx__cty>*:nth-child(n){border-right-width:2.4px}.isgx-types .isgx__cty>*:nth-child(4n){border-right-width:0}.isgx-types .isgx__cty>*:nth-child(-n+4){border-bottom-width:2.4px}}',
    '@media(max-width:991px){.isgx__hero{grid-template-columns:1fr}.isgx__map{min-height:420px}html body .isgx__grid .isg-fstype .isg-fstype__grid.isg-fstype__grid.isg-fstype__grid{grid-template-columns:1fr 1fr !important}.isgx__cty{grid-template-columns:1fr 1fr}.isgx__cty a,.isgx__cty span.o{padding:18px 16px}.isgx__cty b{font-size:19px}}',
    '@media(max-width:767px){.isgx-hero .isgx__in{padding-top:18px}.isgx-hero h1.cb-title{margin:0 0 14px -2px !important;font-size:40px !important;line-height:1.15 !important}.isgx__lead{padding-right:16px}.isgx__lead p{line-height:1.6;margin-bottom:12px}.isgx-hero .isg-cta2{margin-top:16px}.isgx__st{margin-top:20px}.isgx-hero .isgx__hero{gap:20px}.isgx-hero .isg-kicker{font-size:20px !important;letter-spacing:2.5px !important}.isgx__st b{font-size:24px}.isgx__st div{padding:16px 6px 16px 12px}.isgx__st span{font-size:11px;letter-spacing:.06em}html body .isgx__grid .isg-fstype .isg-fstype__grid.isg-fstype__grid.isg-fstype__grid{grid-template-columns:1fr !important}.isgx .isg-cta2{grid-template-columns:1fr}.isgx .isg-cta2.is-row{grid-template-columns:1fr 1fr;gap:8px}.isgx .isg-cta2.is-row .btn{padding-left:4px !important;padding-right:4px !important;letter-spacing:.06em !important;white-space:nowrap}.isgx__st{grid-template-columns:1fr 1.15fr 1.25fr}}@media(max-width:420px){.isgx__st b{font-size:20px}.isgx__st div{padding-left:9px}.isgx__st span{font-size:10.5px;letter-spacing:.03em}}',
    '.isgx__more{display:none}@media(max-width:767px){.isgx__grid .cbw-slider__slide:nth-child(n+7){display:none !important}.isgx .isgx__more{display:flex;align-items:center;justify-content:center;height:44px;margin-top:16px;border:1px solid #000;background:#fff;color:#0c0f24 !important;font:500 14px Roboto,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none !important}}'
  ].join('');
  var X = I.sections = { T: T, ALL: ALL, NM: NM, two: two, cond: cond, url: url, q: q, HOMES: HOMES };
  X.css = function () { if (!D.getElementById('isgx-css')) { var s = D.createElement('style'); s.id = 'isgx-css'; s.textContent = css; D.head.appendChild(s); } if (I.fsMirrorCss) { I.fsMirrorCss(); } };
  X.sec = function (cls, inner) { var e = D.createElement('section'); e.className = 'isgx ' + (cls || ''); e.innerHTML = '<div class="isgx__in">' + inner + '</div>'; return e; };
  X.head = function (t, href, lbl) {
    return '<div class="isgx__hd"><h2 class="cb-title h2">' + t + '</h2>' + (href ? '<a class="btn btn-spark btn-spark--square isg-ghost isgx__all" href="' + href + '">' + lbl + '</a>' : '') + '</div>';
  };
  X.car = function (list) {
    return '<div class="isg-fstype"><div class="isg-car"><div class="cbw-slider isg-fstype__grid">' + list.map(function (l) { return I.fsCard(l, 1); }).join('') +
      '</div><button type="button" class="isg-car-btn isg-car-prev" aria-label="Previous" hidden></button><button type="button" class="isg-car-btn isg-car-next" aria-label="Next"></button></div></div>';
  };
  X.more = function (href, lbl) { return '<a class="isgx__more" href="' + href + '">' + lbl + '</a>'; };
  X.done = function () { if (I.__carEnds) { I.__carEnds(); } if (I.fitStreets) { I.fitStreets(); } };
  X.edges = function (ref) {
    var f = function () { var r = ref(); if (!r) { return; } var b = r.getBoundingClientRect(), h = D.documentElement; if (b.width) { h.style.setProperty('--isgx-l', b.left + 'px'); h.style.setProperty('--isgx-r', (h.clientWidth - b.right) + 'px'); } };
    f(); W.addEventListener('resize', f); setTimeout(f, 1500); setTimeout(f, 5000);
  };
  var num = function (n) { return Number(n || 0).toLocaleString(); };
  X.types = function (skip, title) {
    var ks = Object.keys(T).filter(function (k) { return k !== skip; });
    var e = X.sec('isgx-types', X.head(title || 'By Property Type') + '<div class="isgx__types">' + ks.map(function (k) {
      return '<a data-k="' + k + '" href="' + url(cond(T[k].c)) + '"><h3>' + T[k].t + '</h3><p>' + T[k].d + '</p><span class="isgx__n">&nbsp;</span></a>';
    }).join('') + '</div>');
    ks.forEach(function (k) { q(cond(T[k].c)).then(function (d) { e.querySelector('[data-k=' + k + '] .isgx__n').textContent = num(d.counts) + ' for sale'; }); });
    return e;
  };
  X.typeRow = function (skip) {
    var ks = Object.keys(T).filter(function (k) { return k !== skip; });
    var e = X.sec('isgx-types', X.head('By Property Type') + '<div class="isgx__cty">' + ks.map(function (k) { return '<a data-k="' + k + '" href="' + T[k].u + '"><b>' + T[k].t + '</b><span class="isgx__n">&nbsp;</span></a>'; }).join('') + '</div>');
    ks.forEach(function (k) { q(cond(T[k].c)).then(function (d) { e.querySelector('[data-k=' + k + '] .isgx__n').textContent = num(d.counts) + ' for sale'; }); });
    return e;
  };
  X.newest = function (c, title, max) {
    var e = X.sec('isgx-new', X.head(title, url(c), 'View Listings') + '<div class="isgx__slot"></div>' + X.more(url(c), 'View Listings'));
    return q(c, 40, 'MLS_LIST_DATE_L_DESC').then(function (d) {
      var L = d.listings.filter(function (l) { return l.previewPicture && !/pending|contingent|contract/i.test(l.listingStatus || ''); }).slice(0, max || 9);
      e.querySelector('.isgx__slot').innerHTML = X.car(L); return e;
    });
  };
  X.sales = function (title) {
    var e = X.sec('isgx-sales', X.head(title, '/our-sales/', 'View All Sales') + '<div class="isgx__slot"></div>' + X.more('/our-sales/', 'View All Sales'));
    return fetch('https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/main/buyers/sold.json').then(function (r) { return r.json(); }).then(function (j) {
      var L = j.sales.filter(function (l) { return l.previewPicture; }).sort(function (a, b) { return a.soldDateStr < b.soldDateStr ? 1 : -1; }).slice(0, 9);
      e.querySelector('.isgx__slot').innerHTML = X.car(L); return e;
    });
  };
  X.two = function (c) {
    return X.sec('isgx-two', '<div class="isgx__two"><div class="isgx__p is-n"><h3>What is your property worth?</h3><a class="btn btn-spark btn-spark--square" href="/evaluation/">Request an Evaluation</a></div>' +
      '<div class="isgx__p"><h3>Get new listings by email</h3><a class="btn btn-spark btn-spark--square isg-alert-btn" href="#" data-isg-cond="' + JSON.stringify(c || cond()).replace(/"/g, '&quot;') + '">Get Alerts</a></div></div>');
  };
  /* drafts: shown only with ?text=new until Alex approves the words (VOICE.md) */
  X.OK = { homes: 1, waterfront: 1, land: 1, cabins: 1, condos: 1, commercial: 1, hunting: 1, farms: 1, businesses: 1 };
  X.COPY = {
    homes: ["Homes in Northern Wisconsin come with lakes, public forest and trails close by in every season. In town, a house keeps shops, restaurants and services within a few minutes. In the country, a house can bring acreage, privacy and room for a garden or a workshop.",
      "A house used for part of the year is a base for summer on the water, hunting in the fall and snowmobiling once the trails open. Duplexes and other multi-family homes let an owner live in one unit and rent out the others."],
    waterfront: ["Waterfront property in Northern Wisconsin lies on inland lakes, on rivers and along the shore of Lake Superior. A house on the water puts swimming, boating and fishing outside the door, and winter brings ice fishing and snowshoeing to the same shoreline.",
      "Lake cabins suit long summer stays and fall weekends, when the woods around the water turn color and boat traffic thins out. Vacant frontage suitable for building lets you choose where the house stands and what its windows look out on."],
    land: ["Land in Northern Wisconsin includes building lots near town and large wooded parcels far from the nearest neighbor. A wooded parcel is a private place to hunt, hike, cut firewood and ride an ATV on your own trails, and the work you put into it stays with the property.",
      "Parcels suitable for building let you pick the setting first and then the house, whether that is a year-round home or a small cabin. On larger acreage, more of the forest around the house belongs to you."],
    cabins: ["Cabins in Northern Wisconsin stand in the woods, many of them on or near a lake. Summer days there go to swimming, boating and fishing, and fall weekends to hunting and hiking. A cabin of your own keeps the boat, the bikes and the hunting gear in one place, ready for the next visit.",
      "Cabins built for year-round use stay open for snowmobiling, skiing and ice fishing after the lakes freeze. Those suitable for short-term rentals can also bring in income during the weeks you are away."],
    condos: ["Many condos in Northern Wisconsin are close to the water, on the shore of Lake Superior or on inland lakes. Living in one year-round means lake views in every season, with boating and swimming in summer and skiing and snowmobiling nearby once the snow arrives.",
      "As seasonal residences, condos provide a home base for a week on the lake in July or a winter weekend on the trails. Condo cabins on inland lakes give each owner a separate cabin and shared use of the shoreline."],
    commercial: ["Commercial property in Northern Wisconsin serves residents all year and visitors in season. Storefronts, offices and restaurants stand on main streets and highways that customers already travel, while shops and warehouses have room for equipment, inventory and repair work.",
      "Apartment buildings and leased storefronts bring in rent from tenants and suit an owner who wants an investment. A vacant commercial site lets you build for the business you have in mind, with the parking, storage and road frontage that business needs."],
    hunting: ["Hunting land in Northern Wisconsin gives you your own woods for deer, bear and grouse, often near large tracts of public forest. Owning the parcel means going back to the same stands every November and watching the food plots and trails improve from one year to the next.",
      "Acreage suitable for building has room for a hunting camp where family and friends gather for opening weekend. After the season closes, the woods are still yours for snowshoeing in winter, hiking in spring and ATV riding in summer."],
    farms: ["Farms in Northern Wisconsin have room to raise animals, grow food and live on your own acreage. A hobby farm with pasture, gardens and outbuildings has space for chickens, horses or a few head of cattle, all a short walk from the house.",
      "Open fields can grow hay for your own animals or crops to sell, and barns and pole buildings give livestock and machinery a place out of the weather. Where a farm includes woods, the owner also has firewood to cut, deer to hunt and trails to ride without leaving home."],
    businesses: ["Resorts, bars and other businesses in Northern Wisconsin let you work for yourself in a place people visit in every season. A bar or restaurant serves residents through the week and visitors who arrive for the lakes and trails. Resorts and motels earn their income from summer vacations, fall hunting trips and winter snowmobiling.",
      "Properties with living quarters let you live where you work. A turnkey business comes with its equipment in place, so a new owner can open the doors without starting from an empty building."]
  };
  X.text = function (k) { return X.OK[k] || location.search.indexOf('text=new') > -1 ? X.COPY[k] || [] : []; };
  var med = function (a) { a.sort(function (x, y) { return x - y; }); return a.length ? a[Math.floor(a.length / 2)] : 0; };
  X.all = function (c, sort) {
    var out = [], first = 0, go = function (p) {
      return fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings&condition=' + encodeURIComponent(JSON.stringify(c)) + '&pageSize=100&page=' + p + '&currPage=' + p + '&listingSort=' + sort + '&listingType=all-listing&timezone=GMT-0500')
        .then(function (r) { return r.json(); }).then(function (j) { var L = (j.data || {}).listings || []; if (p === 1) { first = (j.data || {}).counts; } out = out.concat(L); return L.length === 100 && p < 8 ? go(p + 1) : { n: first, L: out }; });
    };
    return go(1);
  };
  X.polys = function () {
    var o = [];
    Object.keys(I.COUNTIES || {}).forEach(function (k) {
      if (NM.map(function (n) { return n.toLowerCase(); }).indexOf(k.split('-')[0]) < 0) { return; }
      String(I.COUNTIES[k].o || '').split(';').filter(Boolean).forEach(function (g) {
        o.push(g.split('|').map(function (r) { var e = r.split(','), L = [], x = 0, y = 0; for (var a = 0; a + 1 < e.length; a += 2) { x += +e[a]; y += +e[a + 1]; L.push([x / 1e4, y / 1e4]); } L.push(L[0]); return L; }));
      });
    });
    return o;
  };
  X.type = function (k, host) {
    X.css(); var t = T[k], c = cond(t.c), lc = t.t.toLowerCase();
    var hero = X.sec('isgx-hero', '<div class="isgx__hero"><div class="isgx__tx"><div class="isgx__ti"><p class="cb-title h2 isg-kicker"><a href="/wi/">Northern Wisconsin</a></p><h1 class="cb-title h1">' + t.t + '</h1></div><div class="isgx__lead">' +
      X.text(k).map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div><div class="isg-cta2"><a class="btn btn-spark btn-spark--square" href="' + url(c) + '">Browse Listings</a><a class="btn btn-spark btn-spark--square isg-ghost" href="/evaluation/">Sell with us</a></div>' +
      '<div class="isgx__st"><div><span>For sale</span><b data-s="n">&nbsp;</b></div><div><span>New in 30 days</span><b data-s="w">&nbsp;</b></div><div><span>Median price</span><b data-s="m">&nbsp;</b></div></div></div>' +
      '<div class="isgx__map"><div class="isg-heromap"><div class="isg-maplist-map"></div></div></div></div>');
    if (!X.text(k).length) { hero.classList.add('is-bare'); }
    var grid = X.sec('isgx-list', X.head('For Sale', url(c), 'View All') + '<div class="isgx__grid isgx__slot"></div>' + X.more(url(c), 'View All'));
    var cty = X.sec('isgx-cty', X.head('By County') + '<div class="isgx__cty">' + NM.map(function (n) { var u = cond(t.c, two(n)); return '<a data-c="' + n + '" href="' + url(u) + '"><b>' + n + ' County</b><span class="isgx__n">&nbsp;</span></a>'; }).join('') + '</div>');
    var two2 = X.two(c); two2.classList.add('is-last');
    [hero, grid, cty, X.typeRow(k), two2].forEach(function (e) { host.appendChild(e); });
    NM.forEach(function (n) { q(cond(t.c, two(n))).then(function (d) { var a = cty.querySelector('[data-c="' + n + '"]'); if (!a) { return; } a.querySelector('.isgx__n').textContent = d.counts ? num(d.counts) + ' for sale' : 'None for sale'; if (!d.counts) { a.removeAttribute('href'); a.classList.add('o'); } }); });
    if (W.ISG_MAP) { W.ISG_MAPLIST_CFG = { condition: c, type: 'all-listing', sort: 'RELEVANCE', limit: 100, pages: 5, style: I.MAP_STYLE, token: I.MAP_TOKEN, polys: X.polys() };
      /* the ten counties need a wider view than the bundle's floor of 8 */
      var wide = function (G) { if (G && G.Map && !G.Map.prototype.isgx) { var p = G.Map.prototype, o = p.setMinZoom; p.isgx = 1; p.setMinZoom = function (z) { return o.call(this, z > 5.5 ? 5.5 : z); }; } return G; }, gl = wide(W.__isgGL);
      if (!gl) { Object.defineProperty(W, '__isgGL', { configurable: true, get: function () { return gl; }, set: function (v) { gl = wide(v); } }); }
      W.ISG_MAP(); }
    return X.all(c, 'MLS_LIST_DATE_L_DESC').then(function (r) {
      var cut = Date.now() / 1000 - 30 * 86400, set = function (s, v) { hero.querySelector('[data-s=' + s + ']').textContent = v; };
      set('n', num(r.n)); set('w', num(r.L.filter(function (l) { return Number(l.mlsListDateL) > cut; }).length));
      var m = med(r.L.map(function (l) { return Number(l.price); }).filter(function (p) { return p > 0; })); set('m', '$' + num(m));
      var S = r.L.filter(function (l) { return l.previewPicture && !/pending|contingent|contract/i.test(l.listingStatus || ''); }).slice(0, 12);
      grid.querySelector('.isgx__slot').innerHTML = '<div class="isg-fstype"><div class="cbw-slider isg-fstype__grid">' + S.map(function (l) { return I.fsCard(l, 1); }).join('') + '</div></div>';
      X.done(); return { n: r.n, got: r.L.length };
    });
  };
  X.home = function () {
    X.css();
    var rv = D.querySelector('.block_1xhlyn3pe6fz');
    X.edges(function () { return D.querySelector('.isg-rw'); });
    /* wait for the top section to reach its final height, so nothing is drawn over it */
    var still = new Promise(function (go) {
      var h = -1, same = 0, n = 0, iv = setInterval(function () {
        var a = D.querySelector('.block_dkt9snl1pn2'), v = a ? Math.round(a.getBoundingClientRect().height) : 0, f = D.querySelector('.isg-hp__h');
        same = v === h && v > 400 && f && f.getBoundingClientRect().height ? same + 1 : 0; h = v;
        if (same >= 6 || ++n > 100) { clearInterval(iv); go(); }
      }, 100);
    });
    return Promise.all([X.newest(cond(), 'New Listings'), X.sales('Our Sales'), still]).then(function (r) {
      D.documentElement.classList.add('isgx-home');
      /* same rule as pull() in isg-homesec-js, but run whenever the top section changes height: pull() stops after 10 s */
      var hp = D.querySelector('.isg-wi.is-home .isg-hp'), bk = hp && hp.closest('.afe-block'), nx = bk && bk.nextElementSibling;
      var meet = function () {
        if (!nx || !hp.offsetHeight || getComputedStyle(hp).position !== 'absolute') { return; }
        var want = Math.round(hp.getBoundingClientRect().bottom - bk.getBoundingClientRect().bottom), now = parseFloat(nx.style.marginTop) || 0;
        if (Math.abs(want - now) > 2) { nx.style.marginTop = want + 'px'; }
      };
      if (nx && W.ResizeObserver) { var ro = new ResizeObserver(function () { setTimeout(meet, 60); }); ro.observe(bk); ro.observe(hp); }
      var mt = 0, mi = setInterval(function () { meet(); if (++mt > 150) { clearInterval(mi); } }, 80);
      rv.prepend(X.types()); rv.prepend(r[0]);
      rv.after(r[1]); var t = X.two(); t.classList.add('is-last'); r[1].after(t); X.done();
    });
  };
  /* phones: the first screen ends on a clean edge (rule 18): the map takes the room that is left; when it cannot, the
     numbers or the buttons end the screen and the spare height is shared between the gaps */
  X.fit = function (host) {
    var m = host.querySelector('.isgx__map'), tx = host.querySelector('.isgx__tx'), ld = host.querySelector('.isgx__lead'), ct = host.querySelector('.isg-cta2'), st = host.querySelector('.isgx__st'), sec = host.querySelector('.isgx__hero');
    var ps = [].slice.call(ld.querySelectorAll('p'));
    [m, ct, st, sec].forEach(function (e) { e.style.cssText = ''; }); ps.forEach(function (p) { p.style.cssText = ''; });
    ct.classList.remove('is-row'); if (W.innerWidth >= 768) { return; }
    var H = W.innerHeight, y = function (e, k) { return e.getBoundingClientRect()[k] + W.scrollY; }, set = function (f, l) { ps.forEach(function (p) { p.style.fontSize = f + 'px'; p.style.lineHeight = l; }); };
    var tries = [[16, 1.6], [15.5, 1.5], [15, 1.45], [14.5, 1.42]], n = 0, two, pass = function (ok) {
      for (two = 0; two < 2; two++) { ct.classList.toggle('is-row', !!two); for (n = 0; n < tries.length; n++) { set(tries[n][0], tries[n][1]); if (ok()) { return true; } } } return false; };
    if (pass(function () { return H - y(m, 'top') >= 190; })) { m.style.minHeight = '0'; m.style.height = (H - y(m, 'top')) + 'px'; return; }
    pass(function () { return y(st, 'bottom') <= H - 12; }) || pass(function () { return y(ct, 'bottom') <= H - 12; });
    var last = y(st, 'bottom') <= H - 12 ? st : ct, spare = H - y(last, 'bottom'), k = last === st ? 3 : 2, g = Math.max(0, Math.min(22, spare / k - 8));
    ct.style.marginTop = (16 + g) + 'px'; if (last === st) { st.style.marginTop = (20 + g) + 'px'; }
    var rest = H - y(last, 'bottom'); if (rest < 0) { return; }
    if (last === st) { sec.style.gap = Math.min(rest, 56) + 'px'; } else { st.style.marginTop = Math.min(rest, 56) + 'px'; }
  };
  /* property-type pages: the page holds only <div id="isg-ptype" data-k="..."></div> */
  var img = function () { return [].slice.call(D.querySelectorAll('header img, .sp-header img')).filter(function (i) { var r = i.getBoundingClientRect(); return r.width > 150 && r.width / r.height > 3; })[0]; };
  X.head2 = function () {
    /* content edges are the header's: navy square on the left, ISG logo on the right (rule 89); one margin both sides under 992 */
    var h = D.documentElement, w = h.clientWidth, i = img(), row = i && i.closest('.cbl__row, .row'); if (!i) { return; }
    var r = i.getBoundingClientRect(), l = r.left + r.width / 32, R = l;
    if (W.innerWidth >= 992) { [].forEach.call(D.querySelectorAll('header img, header svg, .sp-header img, .sp-header svg'), function (g) { var b = g.getBoundingClientRect(); if (b.width > 60 && b.width < 220 && b.left > w / 2) { R = w - b.right; } }); }
    if (l > 0 && l < w / 3) { h.style.setProperty('--isgx-l', l + 'px'); h.style.setProperty('--isgx-r', Math.max(R, 8) + 'px'); }
  };
  var boot = function () {
    var p = D.getElementById('isg-ptype'); if (!p || p.dataset.on) { return !!p; }
    if (!I.fsCard || !I.COUNTIES || !W.ISG_MAP) { return false; }
    p.dataset.on = 1; var m = D.getElementById('page-container'); m.innerHTML = ''; m.appendChild(p); p.innerHTML = '';
    X.head2(); W.addEventListener('resize', X.head2); [300, 1500, 4000].forEach(function (t) { setTimeout(X.head2, t); });
    X.type(p.dataset.k, p); p.classList.add('on');
    var ww = 0, fit = function () { X.fit(p); if (W.dispatchEvent && !fit.busy) { fit.busy = 1; W.dispatchEvent(new Event('resize')); fit.busy = 0; } };
    fit(); [400, 1600].forEach(function (t) { setTimeout(fit, t); }); W.addEventListener('resize', function () { if (fit.busy || W.innerWidth === ww) { return; } ww = W.innerWidth; fit(); }); return true;
  };
  if (D.getElementById('isg-ptype') && !boot()) { var bn = 0, bi = setInterval(function () { if (boot() || ++bn > 200) { clearInterval(bi); } }, 50); }
})();
