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
    commercial: { t: 'Commercial', u: '/commercial/', c: { propertyType: ['Commercial'] }, d: 'Storefronts, resorts, campgrounds, other income property and commercial land on the main highways.' }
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
    '.block_1xhlyn3pe6fz>.isgx{position:relative}.block_1xhlyn3pe6fz>.isgx-new>.isgx__in{padding-top:0}.block_1xhlyn3pe6fz>.isgx-types>.isgx__in{padding-bottom:52px}@media(max-width:767px){.block_1xhlyn3pe6fz>.isgx-types>.isgx__in{padding-bottom:24px}}',
    '@media(max-width:991px){.isgx__in{padding-top:56px}.isgx.is-last .isgx__in{padding-bottom:56px}.isgx__types{grid-template-columns:1fr 1fr}.isgx__types a,.isgx__types a:nth-child(3n),.isgx__types a:nth-child(3n+1){padding:24px;border-right:1px solid #000}.isgx__types a:nth-child(2n){border-right:0;padding-right:0}.isgx__types a:nth-child(2n+1){padding-left:0}.isgx__types a:nth-child(n+3){border-top:1px solid #000}}',
    '@media(max-width:767px){.isgx__in{padding-top:44px}.isgx.is-last .isgx__in{padding-bottom:44px}.isgx__hd{margin:0 0 20px}.isgx__hd .isgx__all{display:none}.isgx__types{grid-template-columns:1fr}.isgx .isgx__types.isgx__types a{padding:20px 0;border-right:0}.isgx .isgx__types.isgx__types a+a{border-top:1px solid #000}.isgx__types h3{font-size:24px !important}.isgx__two{grid-template-columns:1fr;gap:12px}.isgx__p{padding:28px 24px;gap:20px}.isgx__p h3{font-size:26px !important}.isgx__p .btn{width:100%;text-align:center;justify-content:center}}',
    '.isgx__more{display:none}@media(max-width:767px){.isgx .isgx__more{display:flex;align-items:center;justify-content:center;height:44px;margin-top:16px;border:1px solid #000;background:#fff;color:#0c0f24 !important;font:500 14px Roboto,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none !important}}'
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
  X.two = function () {
    return X.sec('isgx-two', '<div class="isgx__two"><div class="isgx__p is-n"><h3>What is your property worth?</h3><a class="btn btn-spark btn-spark--square" href="/evaluation/">Request an Evaluation</a></div>' +
      '<div class="isgx__p"><h3>Get new listings by email</h3><a class="btn btn-spark btn-spark--square isg-alert-btn" href="#" data-isg-cond="' + JSON.stringify(cond()).replace(/"/g, '&quot;') + '">Get Alerts</a></div></div>');
  };
  X.home = function () {
    X.css();
    var rv = D.querySelector('.block_1xhlyn3pe6fz');
    X.edges(function () { return D.querySelector('.isg-rw'); });
    return Promise.all([X.newest(cond(), 'New Listings'), X.sales('Our Sales')]).then(function (r) {
      D.documentElement.classList.add('isgx-home');
      rv.prepend(X.types()); rv.prepend(r[0]);
      rv.after(r[1]); var t = X.two(); t.classList.add('is-last'); r[1].after(t); X.done();
    });
  };
})();
