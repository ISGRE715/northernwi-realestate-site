/* isg-lsphone: the listing search on phones and tablets under 992px (/listing/, for sale and sold).
   Alex 2026-12-26: "This looks like shit on mobile. The /listing/ page". Approved 11:34 AM CT the same day.
   1 one row of equal tools (Switch, Type, Price) under the search box, off the map, everything on the logo's left edge
     Type in place of School, Alex 2026-12-26: "who cares about schools make it a type dropdown there"; Draw is an icon on the map, same day: "move the draw buttons from being a bof up there to an icon in the corner of the map"
   2 the site's own Mapbox street map (ISG 2D) in place of the stock one; satellite stays the plugin's tiles
   3 homes that share a spot become one number, as on the town maps (rule: map-standard/northernwi.js, seat)
   4 the map ends on the screen's bottom edge, with one square bar; the round pill is gone
   5 a search for the whole state opens on its homes instead of a street in the woods */
(function () {
  if (!/^[/]listing[/]?$/.test(location.pathname) || window.__isgLsPhone) return;
  window.__isgLsPhone = 1;
  var D = document, R = D.documentElement, small = window.matchMedia('(max-width: 991px)');
  var STYLE = 'adempseyre/cmo4qdxei000v01qu1nq2go1k';

  var css = D.createElement('style'); css.id = 'isg-lsphone-css';
  css.textContent = '@media (max-width:991px){' + [
    /* the page's side margins are the logo square's own edge */
    'html body .lofty-listing-page.lofty-listing-page{padding:6px 0 0!important}html body .lofty-listing-page>#lofty-listing-search,html body .lofty-listing-page>#lofty_filter_container,html body .lofty-listing-page>.lofty-result-listing{padding-left:0!important;padding-right:0!important;margin-left:var(--lsp-x)!important;margin-right:var(--lsp-x)!important;width:auto!important;max-width:none!important}',
    'html body .lofty-listing-page #lofty-listing-search .lofty-listing-search{margin:0!important;padding:0!important;width:100%!important}',
    /* 600 to 991 wide the plugin holds the map to 55% and adds 20 px above it */
    'html.lsp-on body .lofty-listing-page .has-map #lofty-map-container{max-width:none!important}html.lsp-on body .lofty-listing-page .lofty-result-listing.has-map{padding-top:0!important}',
    'html body .lofty-listing-page .has-map #lofty-map-container{width:100%!important;margin:0!important;padding:0!important}',
    /* the row of tools: the switch is in the page, Type and Price are ours, lifted onto the same row */
    'html.lsp-on body .isg-stsw-row{margin:0!important;padding:0!important;height:40px;display:block!important}',
    'html.lsp-on body .isg-stsw-row .isg-stsw-map{position:static;display:flex!important;align-items:center;justify-content:center;box-sizing:border-box;width:var(--lsp-w);height:40px;margin:0!important;padding:0 4px!important;border:1px solid #ddd!important;font:400 14px/1 Roboto,sans-serif!important;letter-spacing:.3px!important}',
    'html.lsp-on body #lofty_filter_container{margin-top:8px!important;margin-bottom:12px!important;padding-top:0!important;padding-bottom:0!important}',
    'html.lsp-on body .lofty-result-listing.has-map{margin-top:0!important}',
    'html.lsp-on body .site-map .school.map-tool{display:none!important}html:not(.lsp-on) :is(.lsp-type,.lsp-price){display:none!important}',
    'html.lsp-on body .site-map :is(.lsp-type,.lsp-price){position:absolute!important;top:-52px!important;bottom:auto!important;right:auto!important;box-sizing:border-box!important;width:var(--lsp-w)!important;height:40px!important;margin:0!important;border:1px solid #ddd!important;border-radius:0!important;box-shadow:none!important;background:#fff!important;z-index:5}',
    'html.lsp-on body .site-map .lsp-type{left:calc(var(--lsp-w) + 8px)!important}',
    'html.lsp-on body .site-map .lsp-price{left:calc(var(--lsp-w)*2 + 16px)!important}',
    /* with a breadcrumb the switch stays in its row (Alex 11-07), so Type and Price share a row of two */
    'html.lsp-crumb body .lofty-result-listing.has-map{margin-top:60px!important}',
    'html.lsp-crumb body .site-map .lsp-type{left:0!important}',
    'html.lsp-crumb body .site-map .lsp-price{left:calc(var(--lsp-w) + 8px)!important}',
    'html.lsp-on body .site-map .lsp-type__btn{box-sizing:border-box!important;width:100%!important;height:38px!important;padding:0!important;border:0!important;box-shadow:none!important;display:flex!important;align-items:center;justify-content:center;font:400 14px/1 Roboto,sans-serif!important;letter-spacing:.3px!important}',
    'html.lsp-on body .site-map>:is(.lsp-type,.lsp-price).is-open{z-index:12!important}:is(.lsp-type,.lsp-price) *{box-sizing:border-box}',
    'html.lsp-on body .site-map .lsp-type__btn{background:none!important;color:#191919!important;cursor:pointer;gap:8px;padding:0 6px!important;margin:0!important;border-radius:0!important}.lsp-type__btn b{font:inherit;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lsp-type__btn i{flex:none;width:8px;height:8px;margin-top:-4px;border:solid #191919;border-width:0 1px 1px 0;transform:rotate(45deg)}.is-open>.lsp-type__btn i{margin-top:4px;transform:rotate(225deg)}',
    '.lsp-type__menu{display:none;position:absolute;left:-1px;top:43px;width:calc(var(--lsp-w)*2 + 8px);max-width:calc(100vw - 2*var(--lsp-x));max-height:calc(var(--lsp-h) - 64px);overflow-y:auto;padding:8px 0;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2)}html.lsp-crumb .lsp-type__menu{max-width:260px}.is-open>.lsp-type__menu{display:block}',
    '.lsp-price .lsp-type__menu{left:auto;right:-1px;padding:16px;overflow:visible}html.lsp-crumb .lsp-price .lsp-type__menu{width:260px}.is-open>.lsp-price__menu{display:flex!important;gap:12px}.lsp-price__menu label{flex:1 1 0;min-width:0;margin:0;color:#191919;font:400 13px/1 Roboto,sans-serif}html body .lsp-price__menu select{-webkit-appearance:none!important;appearance:none!important;display:block;width:100%;height:42px!important;margin:8px 0 0!important;padding:0 26px 0 10px!important;border:0!important;border-radius:0!important;outline:0!important;box-shadow:none!important;text-overflow:ellipsis;background:#eee url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 7%27%3E%3Cpath fill=%27none%27 stroke=%27%23191919%27 d=%27M.7.7 6 6 11.3.7%27/%3E%3C/svg%3E") right 10px center/12px 7px no-repeat!important;color:#191919!important;-webkit-text-fill-color:#191919;opacity:1;font:400 16px/42px Roboto,sans-serif!important;letter-spacing:0!important}',
    /* Safari draws its own look on any button or list left to it (Alex 2026-12-26, iPhone 18 Pro Max), so none is left to it; a tap leaves no grey flash, blue ring or underline */
    'html body :is(.lsp-type__btn,.lsp-type__menu button){-webkit-appearance:none!important;appearance:none!important;outline:0!important;text-decoration:none!important}html body :is(.lsp-type__btn,.lsp-type__menu button):focus-visible,html body .lsp-price__menu select:focus-visible{outline:2px solid #0c0f24!important;outline-offset:-2px!important}',
    'html:is(.lsp-on,.lsp-grid) body .lofty-listing-page :is(.isg-stsw,.isg-stsw-map,.lofty-mobile-filter,.lofty-sort-filter,.lofty-map-mobile-btn,.map-tool,.map-tool *,.lsp-type *,.lsp-price *){-webkit-tap-highlight-color:transparent;touch-action:manipulation}html.lsp-on body .isg-stsw-row .isg-stsw-map,html.lsp-on body .isg-stsw-row .isg-stsw-map:hover{color:#191919!important;background:#fff!important;text-decoration:none!important;white-space:nowrap!important}',
    'html body .lsp-type__menu button{display:flex!important;align-items:center;gap:12px;width:100%!important;height:42px!important;margin:0!important;padding:0 16px!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:#191919!important;font:400 14px/1 Roboto,sans-serif!important;letter-spacing:.3px!important;text-transform:none!important;text-align:left!important}',
    '.lsp-type__menu i{flex:none;position:relative;width:18px;height:18px;background:#eee}.lsp-type__menu [aria-checked=true] i{background:#0c0f24}.lsp-type__menu [aria-checked=true] i::after{content:"";position:absolute;left:6px;top:2px;width:6px;height:11px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}',
    /* a home's card is never cut short by its own scroll box */
    /* the site's holder is 280 wide and its card 288, so the card's right edge was cut off */
    'html.lsp-on body .site-map .isg-lpop{max-height:none!important}html.lsp-on body .site-map .marker-pop:has(> .isg-lpop){width:var(--isg-card-wide,288px)!important}',
    /* the satellite and locate buttons step aside while a card is open, so they never sit on it */
    'html.lsp-on body .site-map:has(.marker-house.active .isg-lpop) .map-tool:is(.lofty-icon-satellite,.lofty-icon-hybrid,.nearby,.draw){visibility:hidden!important}',
    '@media (max-width:389px){html.lsp-on body .isg-stsw-row .isg-stsw-map,html.lsp-on body .site-map .lsp-type__btn{font-size:13px!important;letter-spacing:0!important}}',
    /* the buttons on the map, one size, on one edge */
    'html.lsp-on body .site-map .lofty-icon-satellite.map-tool,html.lsp-on body .site-map .lofty-icon-hybrid.map-tool,html.lsp-on body .site-map .nearby.map-tool,html.lsp-on body .site-map .draw.map-tool{right:12px!important;box-sizing:border-box!important;width:40px!important;height:40px!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:#eee!important;color:#0c0f24!important;display:flex!important;align-items:center;justify-content:center}',
    'html.lsp-on body .site-map .lofty-icon-satellite.map-tool,html.lsp-on body .site-map .lofty-icon-hybrid.map-tool{bottom:112px!important}',
    'html.lsp-on body .site-map .nearby.map-tool{bottom:64px!important}',
    /* Draw: a pencil whose two choices open beside it; with a shape on the map the same button reads Clear */
    'html.lsp-on body .site-map .draw.map-tool{top:auto!important;left:auto!important;bottom:160px!important;padding:0!important}',
    'html.lsp-on body .site-map .draw :is(.btn-lofty,.btn-lofty-select){box-sizing:border-box!important;width:40px!important;min-width:0!important;height:40px!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;display:flex!important;align-items:center;justify-content:center}',
    'html.lsp-on body .site-map .draw .btn-lofty-select>:is(.btn-lofty-txt,.lofty_iconfont){display:none!important}',
    'html.lsp-on body .site-map .draw .btn-lofty-select::before{content:"";width:18px;height:18px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 18 18%27%3E%3Cpath fill=%27%230c0f24%27 d=%27M1 17l1.1-4.6 8.6-8.6 3.5 3.5-8.6 8.6zM11.8 2.7l1.4-1.4a1 1 0 0 1 1.4 0l2.1 2.1a1 1 0 0 1 0 1.4l-1.4 1.4z%27/%3E%3C/svg%3E") center/18px no-repeat}',
    'html.lsp-on body .site-map .draw .btn-lofty-txt.clear{margin:0!important;padding:0!important;color:#0c0f24!important;font:500 12px/40px Roboto,sans-serif!important;letter-spacing:0!important}',
    'html.lsp-on body .site-map .draw .select-item{left:auto!important;right:48px!important;top:0!important;bottom:auto!important;width:120px!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:#fff!important;box-shadow:0 2px 6px rgba(0,0,0,.2)!important}',
    'html.lsp-on body .site-map .draw .select-item p{margin:0!important;padding:0 16px!important;color:#191919!important;font:400 14px/42px Roboto,sans-serif!important;letter-spacing:.3px!important;text-align:left!important}',
    /* the bar along the foot of the map */
    /* typing beside a chosen place keeps both on one line; the plugin's 220 px box pushed the place out of the search box */
    'html body .lofty-listing-page .location-suggestion .lofty-input-tags{flex-wrap:nowrap!important;min-width:0}html body .lofty-listing-page .location-suggestion .lofty-input-tags input{min-width:40px!important}',
    'html.lsp-on body .site-map .lofty-search.map-tool{left:0!important;right:0!important;bottom:0!important;top:auto!important;transform:none!important;box-sizing:border-box!important;width:100%!important;height:52px!important;margin:0!important;padding:0!important;border:0!important;border-top:1px solid #0c0f24!important;border-radius:0!important;box-shadow:none!important;background:#fff!important;display:flex!important;align-items:stretch!important}',
    'html.lsp-on body .site-map .lofty-search .search-text,html.lsp-on body .site-map .lofty-search .change-grid{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:8px;margin:0!important;padding:0!important;height:51px!important;color:#0c0f24!important;font:500 14px/1 Roboto,sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase}',
    'html.lsp-on body .site-map .lofty-search .change-grid span{font:inherit!important;letter-spacing:inherit!important}',
    'html.lsp-on body .site-map .lofty-search .change-grid{background:#0c0f24!important;color:#fff!important}',
    'html.lsp-on body .site-map .lofty-search .change-grid *{color:#fff!important}',
    'html.lsp-on body .site-map .lofty-search .split-line{display:none!important}',
    /* the grid: the count, then sort and switch as two equal boxes; Map is the same bar in the same place as Grid */
    'html.lsp-grid body .lofty-listing-top{display:flex!important;flex-flow:row wrap!important;gap:12px 8px!important;margin:12px 0 4px!important;padding:0!important}',
    'html.lsp-grid body .lofty-listing-top>.lofty-page-title{flex:1 0 100%!important;margin:0!important}',
    'html.lsp-grid body .lofty-listing-top>.lofty-sort-filter,html.lsp-grid body .lofty-listing-top>.isg-stsw{flex:1 1 0!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;height:40px!important;margin:0!important;padding:0 4px!important;border:1px solid #ddd!important;background:#fff!important;font:400 14px/1 Roboto,sans-serif!important;letter-spacing:.3px!important}',
    /* the words inside Sort carry the plugin's own outline: one box, not a box in a box */
    'html.lsp-grid body .lofty-listing-top>.lofty-sort-filter :is(.trigger,.lofty-map-filter){display:flex!important;align-items:center;justify-content:center;width:100%!important;height:38px!important;margin:0!important;padding:0!important;border:0!important;background:none!important;white-space:nowrap;font:inherit!important;letter-spacing:inherit!important}html.lsp-grid body .lofty-listing-top>.isg-stsw .lofty-filter-name{margin:0!important}',
    'html.lsp-grid body .lofty-listing-top>.lofty-map-mobile-btn{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;transform:none!important;box-sizing:border-box!important;width:100%!important;height:52px!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:#0c0f24!important;color:#fff!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px}',
    'html.lsp-grid body .lofty-map-mobile-btn *{color:#fff!important;margin:0!important;font-weight:500!important;letter-spacing:.08em!important;text-transform:uppercase}',
    /* the closed side menu casts no shadow over the page edge */
    'html.lsp-on body .sp-menu-mobile:not(.is-open){box-shadow:none!important}',
    'html.lsp-on body .site-map .map-box{isolation:isolate!important;z-index:0!important}html.lsp-on body .site-map>.map-tool{z-index:4!important}html.lsp-on body .site-map>:is(.lsp-type,.lsp-price,.draw.map-tool){z-index:5!important}',
    '.lsp-credit{position:absolute;left:0;bottom:52px;z-index:3;padding:2px 6px;background:rgba(255,255,255,.75);font:400 10px/14px Roboto,sans-serif}',
    '.lsp-credit a{color:#444!important;text-decoration:none!important;font:inherit!important}',
    /* counts on a sold search are the sold color */
    'html.lsp-sold body .marker-aggre.marker-aggre.marker-aggre.marker-aggre{background:var(--isg-bub-sold)!important;color:var(--isg-bub-sold-ink)!important}',
    /* homes that share a spot */
    'html.lsp-on body .marker-house .marker-shape.marker-shape.lsp-many{display:block!important;width:26px!important;min-width:26px!important;height:26px!important;padding:0!important;border-radius:50%!important;font-size:0!important;line-height:0!important;text-align:center!important;position:relative!important}',
    'html.lsp-on body .marker-house .marker-shape.marker-shape.lsp-many::before{content:attr(data-n)!important;position:absolute!important;inset:0!important;display:flex!important;align-items:center;justify-content:center;font:500 12px/1 Roboto,Arial,sans-serif!important;letter-spacing:0!important;color:inherit!important}',
    /* a new bubble shows once its spot is settled */
    'html.lsp-on body .marker-house:not(.lsp-set){visibility:hidden!important}',
    'html.lsp-on body .marker-house.lsp-pair,html.lsp-on body .marker-house.lsp-pair *{visibility:hidden!important;pointer-events:none!important}html:not(.lsp-on) .lsp-twin{display:none!important}html.lsp-on body .marker-house.lsp-twin.active .marker-pop{display:block!important}',
    'html.lsp-on body .marker-house.lsp-under{visibility:hidden!important;pointer-events:none!important}',
    /* one dot per home when a number at one address is tapped; the space around each dot takes the tap too */
    'html.lsp-on body .marker-house.lsp-split::after{content:"";position:absolute;left:50%;top:50%;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%}',
    'html.lsp-on body .marker-house.lsp-lead:not(.active) .marker-pop{display:none!important}'
  ].join('') + '}';
  D.head.appendChild(css);

  /* the height left when Safari's address bar is showing, so the bar at the map's foot never slides under it */
  function screenH() { var e = D.createElement('div'); e.style.cssText = 'position:fixed;top:0;width:0;height:100svh;visibility:hidden'; D.body.appendChild(e); var h = e.offsetHeight; e.remove(); return h > 200 ? Math.min(h, innerHeight) : innerHeight; }

  /* ---- layout ---- */
  function lay() {
    if (!small.matches) { R.classList.remove('lsp-on', 'lsp-grid', 'lsp-crumb', 'lsp-sold'); return; }
    var page = D.querySelector('.lofty-listing-page'), map = D.querySelector('.site-map.mobile'), box = D.getElementById('lofty-map-container');
    if (!page) return;
    var img = [].filter.call(D.querySelectorAll('.sp-header img,.sp-header svg'), function (i) { var r = i.getBoundingClientRect(); return r.width > innerWidth * .8; })[0];
    var x = img ? Math.max(0, img.getBoundingClientRect().left + img.getBoundingClientRect().width / 32) : innerWidth / 32;
    if (x > 60) x = innerWidth / 32;
    var w = innerWidth - 2 * x, seen = !!(map && box && getComputedStyle(box).display !== 'none'), on = !!(seen && (D.querySelector('.isg-stsw-row') || D.querySelector('.isg-crumb'))), crumb = on && !D.querySelector('.isg-stsw-row');
    R.style.setProperty('--lsp-x', x.toFixed(2) + 'px');
    R.style.setProperty('--lsp-w', (crumb ? (w - 8) / 2 : (w - 16) / 3).toFixed(2) + 'px');
    R.classList.toggle('lsp-sold', /[?&]status=sold/.test(location.search)); R.classList.toggle('lsp-on', on); R.classList.toggle('lsp-grid', !seen && !!D.querySelector('.lofty-map-mobile-btn')); R.classList.toggle('lsp-crumb', crumb);
    /* the status switch builds its row only while the plugin's own top bar is hidden, so grid must be off before it looks; it looks on every change to the page, so give it one (live 2026-12-26: the row never came) */
    if (seen && !on && (lay.n = (lay.n || 0) + 1) < 40) setTimeout(function () { var c = D.createComment(''); D.body.appendChild(c); c.remove(); }, 50);
    /* while the page is still coming in, a header that lands late moves the map down, so it is measured again (never after a scroll) */
    var top = on ? Math.round(map.getBoundingClientRect().top + scrollY) : 0, late = on && lay.top !== top && !scrollY && performance.now() < 15000;
    if (on && (lay.w !== innerWidth + '|' + crumb || !map.style.height || late)) {
      var h = Math.max(360, Math.round(screenH() - top)); lay.top = top;
      lay.w = innerWidth + '|' + crumb; R.style.setProperty('--lsp-h', h + 'px');
      [box, map, map.querySelector('.map-box')].forEach(function (e) { if (e) ['height', 'max-height', 'min-height'].forEach(function (k) { e.style.setProperty(k, h + 'px', 'important'); }); });
    }
    if (on) { type(map); price(map); }
  }

  /* ---- property type: our menu presses the same boxes the Filters drawer has, so the two always agree ---- */
  /* Condo covers Townhouse too (isg-types.js, Alex 2026-12-26); SAME reads the new name in Filters as Condo */
  var TYPES = ['Any', 'Single Family Home', 'Multi-Family', 'Condo', 'Mobile Home', 'Vacant Land', 'Commercial'], SHORT = { 'Single Family Home': 'Single Family', 'Vacant Land': 'Land', 'Condo': 'Condos' }, LONG = { 'Condo': 'Condos &amp; Townhomes' }, SAME = { 'Condos & Townhomes': 'Condo' };
  function drawerBox(name) { return [].filter.call(D.querySelectorAll('.lofty-drawer .lofty-condition-label-input'), function (e) { var l = e.querySelector('.lofty-condition-label'); return l && l.textContent.trim() === name; })[0]; }
  function cond() { try { return JSON.parse(new URLSearchParams(location.search).get('condition') || '{}'); } catch (e) { return {}; } }
  function typeBox() { return drawerBox('Property Type'); }
  function typeItem(name) { var b = typeBox(); return b && [].filter.call(b.querySelectorAll('.lofty-result-item:not(.loading)'), function (e) { var t = e.textContent.trim(); return (SAME[t] || t) === name; })[0]; }
  function typeOn() { return cond().propertyType || []; }
  /* the drawer fetches its list the first time its own menu opens; it is closed again at once */
  function typeLoad() {
    var b = typeBox(), t = b && b.querySelector('.trigger'); if (!t || b.__asked || typeItem('Condo')) return; b.__asked = 1; t.click();
    var n = 0, i = setInterval(function () { if (!typeItem('Condo') && ++n < 60) return; clearInterval(i); b.__asked = 0; var m = b.querySelector('.lofty-menu'); if (m && m.style.display !== 'none') t.click(); }, 100);
  }
  function typePick(name, n) { var e = typeItem(name); if (e && typeItem('Condo')) { e.click(); setTimeout(lay, 50); setTimeout(lay, 400); } else if ((n || 0) < 60) { typeLoad(); setTimeout(function () { typePick(name, (n || 0) + 1); }, 100); } }
  function type(map) {
    var w = map.querySelector('.lsp-type');
    if (!w) {
      w = D.createElement('div'); w.className = 'lsp-type';
      w.innerHTML = '<button type="button" class="lsp-type__btn" aria-haspopup="true"><b></b><i></i></button><div class="lsp-type__menu" role="group" aria-label="Property type">' + TYPES.map(function (t) { return '<button type="button" role="checkbox" data-t="' + t + '"><i></i>' + (LONG[t] || t) + '</button>'; }).join('') + '</div>';
      w.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.t) typePick(b.dataset.t); else { w.classList.toggle('is-open'); typeLoad(); }
      });
      map.appendChild(w);
    }
    var on = typeOn(), k = on.join('|'); if (w.__k === k) return; w.__k = k;
    w.querySelector('.lsp-type__btn b').textContent = !on.length ? 'Type' : on.length > 1 ? on.length + ' types' : SHORT[on[0]] || on[0];
    [].forEach.call(w.querySelectorAll('[data-t]'), function (b) { b.setAttribute('aria-checked', String(b.dataset.t === 'Any' ? !on.length : on.indexOf(b.dataset.t) > -1)); });
  }
  /* ---- price: two lists that fill in the drawer's own Min and Max boxes, so the two always agree ---- */
  var STEPS = [50, 100, 150, 200, 250, 300, 350, 400, 500, 600, 750, 1000, 1500, 2000, 3000].map(function (k) { return k * 1000; });
  function money(n) { return n >= 1e6 ? +(n / 1e6).toFixed(2) + 'M' : n >= 1000 ? +(n / 1000).toFixed(1) + 'K' : String(n); }
  function pricePick(i, v) {
    var b = drawerBox('Price'), f = b && b.querySelectorAll('input')[i]; if (!f) return;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(f, v);
    f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); f.dispatchEvent(new Event('blur'));
    setTimeout(lay, 50); setTimeout(lay, 400);
  }
  function price(map) {
    var w = map.querySelector('.lsp-price');
    if (!w) {
      w = D.createElement('div'); w.className = 'lsp-price';
      w.innerHTML = '<button type="button" class="lsp-type__btn"><b></b><i></i></button><div class="lsp-type__menu lsp-price__menu"><label>Min price<select></select></label><label>Max price<select></select></label></div>';
      w.querySelector('button').addEventListener('click', function () { w.classList.toggle('is-open'); });
      [].forEach.call(w.querySelectorAll('select'), function (s, i) { s.addEventListener('change', function () { pricePick(i, s.value); }); });
      map.appendChild(w);
    }
    var p = String(cond().price || ','), k = p + '|' + innerWidth; if (w.__k === k) return; w.__k = k;
    var v = p.split(','), lo = +v[0] || 0, hi = +v[1] || 0;
    var b = w.querySelector('b'); b.textContent = lo && hi ? '$' + money(lo) + ' to $' + money(hi) : lo ? '$' + money(lo) + '+' : hi ? 'Up to $' + money(hi) : 'Price';
    if (lo && hi && b.scrollWidth > b.clientWidth) b.textContent = '$' + money(lo) + '-' + money(hi); /* a narrow phone */
    [].forEach.call(w.querySelectorAll('select'), function (s, i) {
      var mine = i ? hi : lo, all = STEPS.concat(mine && STEPS.indexOf(mine) < 0 ? [mine] : []).sort(function (a, b) { return a - b; });
      s.innerHTML = '<option value="">Any</option>' + all.filter(function (n) { return i ? !lo || n > lo || n === mine : !hi || n < hi || n === mine; }).map(function (n) { return '<option value="' + n + '">$' + money(n) + '</option>'; }).join('');
      s.value = mine || '';
    });
  }
  D.addEventListener('pointerdown', function (e) { [].forEach.call(D.querySelectorAll('.lsp-type.is-open,.lsp-price.is-open'), function (w) { if (!w.contains(e.target)) w.classList.remove('is-open'); });
    /* the plugin leaves its Draw choices open until Draw itself is tapped again */
    var d = R.classList.contains('lsp-on') && D.querySelector('.site-map .draw .select-item'); if (d && d.style.display !== 'none' && !d.closest('.draw').contains(e.target)) d.closest('.btn-lofty-select').click();
  }, true);

  /* ---- where each home really is, read off the answers the plugin gets ---- */
  var place = {};
  function keep(d) { d = (d && d.data) || {}; [].concat(d.house || [], d.listings || []).forEach(function (x) { if (x && +x.latitude && +x.longitude) place[x.id] = [+x.latitude, +x.longitude]; }); }
  function idOf(m) { var a = m.querySelector('.house-list a[href]'), k = a && a.getAttribute('href').match(/detail[/]([0-9]+)/); return k ? k[1] : ''; }

  /* ---- the street map: the plugin draws HERE's square tiles; the same squares are asked of our own Mapbox style. Its layer can't be swapped (HARP engine ignores one). ---- */
  var map = null, fitted = 0, X = XMLHttpRequest.prototype, open = X.open, head = X.setRequestHeader;
  X.open = function (how, url) {
    var m = small.matches && window.ISG_MAP_TOKEN && String(url).match(/^https:[/][/]maps[.]hereapi[.]com[/]v3[/]base[/]mc[/]([0-9]+)[/]([0-9]+)[/]([0-9]+)[/].*style=explore[.]day.*size=512/), a = [].slice.call(arguments);
    this.__ours = !!m;
    if (small.matches && /realTimeListings/.test(decodeURIComponent(String(url)))) this.addEventListener('load', function () { try { keep(JSON.parse(this.responseText)); } catch (e) { } });
    if (m) a[1] = 'https://api.mapbox.com/styles/v1/' + STYLE + '/tiles/512/' + m[1] + '/' + m[2] + '/' + m[3] + (window.devicePixelRatio > 1 ? '@2x' : '') + '?access_token=' + window.ISG_MAP_TOKEN;
    return open.apply(this, a);
  };
  X.setRequestHeader = function () { if (!this.__ours) return head.apply(this, arguments); };
  function hook() {
    var P = window.H && window.H.Map && window.H.Map.prototype; if (!P || P.__lspHook) return; P.__lspHook = 1;
    /* the plugin slides the map to fit its own hidden card when a home is tapped; ours is placed by clear() */
    var sc = P.setCenter; P.setCenter = function () { return small.matches && !mine && Date.now() - tapped < 700 ? this : sc.apply(this, arguments); };
    ['getZoom', 'getViewPort', 'getViewModel'].forEach(function (k) { var f = P[k]; P[k] = function () { if (map !== this) { map = this; setTimeout(dress, 0); } return f.apply(this, arguments); }; });
    [P, window.H.map.Group && window.H.map.Group.prototype].forEach(function (T) {
      if (T) ['addObject', 'addObjects'].forEach(function (k) { var f = T[k]; if (f) T[k] = function (o) { try { [].concat(o).forEach(shade); } catch (e) { } return f.apply(this, arguments); }; });
    });
  }
  /* the searched place: a light shade and no outline, as on our other maps; a whole state gets none, and an area the visitor drew keeps its line. Done as the shape is added: map.getObjects() never ends on the plugin's wrapped map. */
  function shade(o) {
    if (!small.matches || !o || !o.getStyle || /mapPath|radius/i.test(decodeURIComponent(location.search))) return;
    var y = o.getStyle(); if (!y || y.fillColor !== 'rgba(25, 25, 25, 0.2)') return;
    o.setStyle({ fillColor: /"state":/.test(decodeURIComponent(location.search)) ? 'rgba(12, 15, 36, 0)' : 'rgba(12, 15, 36, 0.07)', strokeColor: 'rgba(12, 15, 36, 0)', lineWidth: 0 });
  }
  function dress() {
    if (!map || map.__lsp || !small.matches) return;
    map.__lsp = 1;
    map.addEventListener('mapviewchangeend', function () { seat(120); });
    var c = D.createElement('div'); c.className = 'lsp-credit';
    c.innerHTML = '<a href="https://www.mapbox.com/about/maps/" target="_blank" rel="noopener">© Mapbox</a> <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
    var f = D.querySelector('.site-map.mobile'); if (f) f.appendChild(c);
    setTimeout(fit, 0);
  }

  /* one move, so the plugin asks for the homes of the final view only */
  function go(n, so, w, ea, most, slow) {
    var k = D.querySelector('.site-map .map-box').getBoundingClientRect(), my = function (v) { return (1 - Math.log(Math.tan(v * Math.PI / 180) + 1 / Math.cos(v * Math.PI / 180)) / Math.PI) / 2; };
    var z = Math.min(Math.log((k.width - 60) / 256 / Math.max((ea - w) / 360, 1e-7)) / Math.LN2, Math.log((k.height - 150) / 256 / Math.max(my(so) - my(n), 1e-7)) / Math.LN2, most);
    map.getViewModel().setLookAtData({ position: { lat: (n + so) / 2, lng: (w + ea) / 2 }, zoom: z }, !!slow);
  }

  /* ---- a search for a whole state opens on its homes ---- */
  function fit() {
    if (fitted) return; fitted = 1;
    var q = new URLSearchParams(location.search), c; try { c = JSON.parse(q.get('condition') || '{}'); } catch (e) { return; }
    var l = c.location || {}, keys = Object.keys(l).filter(function (k) { return l[k] && l[k].length; });
    if (keys.length !== 1 || keys[0] !== 'state') return;
    var u = '/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings&mobile=true&mapSearch=true&layoutType=map&listingSort=RELEVANCE&listingType=' + (q.get('status') === 'sold' ? 'sold-listing' : 'all-listing') + '&featureListingName=&zoom=10&rect=90,-180,-90,180&condition=' + encodeURIComponent(JSON.stringify(c)) + '&timezone=GMT-0600';
    fetch(u).then(function (r) { return r.json(); }).then(function (d) {
      keep(d);
      var h = ((d.data || {}).house || []).filter(function (x) { return +x.latitude && +x.longitude; }); if (!h.length || !map) return;
      var mid = function (k, f) { var v = h.map(function (x) { return +x[k]; }).sort(function (a, b) { return a - b; }); return v[Math.min(v.length - 1, Math.floor(v.length * f))]; };
/* a stray home far from the rest does not decide the view */
      var span = function (k) { var lo = mid(k, .1), hi = mid(k, .9), out = Math.max((hi - lo) * .7, .05), v = h.map(function (x) { return +x[k]; }).filter(function (x) { return x >= lo - out && x <= hi + out; }); return [Math.min.apply(0, v), Math.max.apply(0, v)]; };
      var la = span('latitude'), lo = span('longitude'); go(la[1], la[0], lo[0], lo[1], 13);
    }).catch(function () {});
  }

  /* ---- a price where it fits, a dot where it does not, a number where homes share a spot ---- */
  var due = 0, since = 0, split = '', tapped = 0, mine = false;
  function seat(ms) { var now = Date.now(); if (!since) since = now; clearTimeout(due); due = setTimeout(function () { since = 0; group(); }, now - since > 500 ? 0 : ms); }
  function dot(s, yes) { s.__dot = yes; if (s.classList.contains('is-dot') !== yes) s.classList.toggle('is-dot', yes); }
  function hit(a, b) { return a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]; }
  function around(t, r) { return [t.x - r, t.y - r, t.x + r, t.y + r]; }
  /* homes at the very same point come as one bubble holding a list; each gets a bubble of its own, so none ever opens a list */
  function twins() {
    [].forEach.call(D.querySelectorAll('.marker-house:not(.lsp-twin)'), function (m) {
      var li = m.querySelectorAll('.house-list > li'), k = li.length > 1 ? [].map.call(li, function (e) { var a = e.querySelector('a[href]'); return a ? a.getAttribute('href') : ''; }).join() : '';
      if ((m.__twins || '') === k) { if (k) m.classList.add('lsp-pair', 'lsp-set'); return; }
      m.__twins = k; [].forEach.call(m.parentNode.querySelectorAll('.lsp-twin'), function (t) { t.remove(); }); m.classList.toggle('lsp-pair', !!k); if (!k) return;
      m.__cls = ['lsp-pair', 'lsp-set']; m.__id = idOf(m); m.classList.add('lsp-set');
      [].forEach.call(li, function (e, i) {
        var t = m.cloneNode(true), p = t.querySelector('.marker-pop'), old = t.querySelector('.isg-lpop'); t.className = 'marker-house map-marker lsp-twin'; t.style.translate = '';
        if (old) old.remove(); p.removeAttribute('data-isg'); p.classList.remove('multi', 'isg-lpop-on');
        [].forEach.call(t.querySelectorAll('.house-list > li'), function (x, j) { if (j !== i) x.remove(); });
        m.parentNode.appendChild(t);
      });
    });
  }
  function group() {
    if (!small.matches) return;
    var frame = D.querySelector('.site-map'); if (!frame) return; frame = frame.getBoundingClientRect();
    twins();
    var all = [].map.call(D.querySelectorAll('.marker-house:not(.lsp-pair)'), function (m) {
      var s = m.querySelector('.marker-shape'); m.classList.remove('lsp-under', 'lsp-lead'); m.classList.add('lsp-set'); s.classList.remove('lsp-many', 'is-dot'); m.classList.remove('lsp-split'); m.style.translate = ''; return { m: m, s: s };
    });
    all.forEach(function (t) { var r = t.s.getBoundingClientRect(); t.x = r.left + r.width / 2; t.y = r.top + r.height / 2; t.w = r.width; t.k = /sold|closed/i.test(t.s.className) ? 2 : /conting|pending|contract|bump|accepted/i.test(t.s.className) ? 1 : 0; t.r = [r.left - 2, r.top - 2, r.right + 2, r.bottom + 2]; });
    all = all.filter(function (t) { return t.w; }).sort(function (a, b) { return a.k - b.k || a.y - b.y || a.x - b.x; });
    var lead = [];
    all.forEach(function (t) { var l = lead.filter(function (u) { return Math.hypot(u.x - t.x, u.y - t.y) < 13; })[0]; if (l) l.all.push(t); else { t.all = [t]; lead.push(t); } });
    /* each one takes in what it touches, then looks again, until nothing touches */
    for (var i = 0; i < lead.length; i++) for (var j = i + 1; j < lead.length; j++) {
      var a = lead[i], b = lead[j], big = (a.all.length > 1) + (b.all.length > 1);
      if (Math.abs(a.y - b.y) < 30 && Math.hypot(a.x - b.x, a.y - b.y) < (big > 1 ? 30 : big ? 24 : 15)) { a.all = a.all.concat(b.all); lead.splice(j, 1); if (a.all.length - b.all.length === 1) { i = -1; break; } j = i; }
    }
    /* numbers and lone homes keep their own spot; a price shows only where it touches none of them */
    var set = [];
    lead.forEach(function (t) { t.d = around(t, t.all.length > 1 ? 14 : 8); });
    lead.forEach(function (t) {
      if (t.all.length > 1 && split && split === keyOf(t.all.map(function (u) { return u.m; }))) {
        var n = t.all.length, ring = n < 3 ? 20 : Math.max(24, 20 / Math.sin(Math.PI / n));
        t.all.forEach(function (u, i) { var w = 2 * Math.PI * i / n + (n < 3 ? Math.PI : -Math.PI / 2); dot(u.s, true); u.m.classList.add('lsp-split'); u.m.style.translate = Math.round(t.x - u.x + ring * Math.cos(w)) + 'px ' + Math.round(t.y - u.y + ring * Math.sin(w)) + 'px'; });
        return;
      }
      if (t.all.length > 1) {
        t.s.classList.add('lsp-many'); dot(t.s, false); t.s.setAttribute('data-n', t.all.length); t.m.classList.add('lsp-lead'); t.m.__in = t.all.map(function (u) { return u.m; });
        t.all.slice(1).forEach(function (u) { dot(u.s, true); u.m.classList.add('lsp-under'); }); return;
      }
      var no = t.r[0] < frame.left + 2 || t.r[2] > frame.right - 2 || lead.some(function (u) { return u !== t && hit(t.r, u.d); }) || set.some(function (q) { return hit(t.r, q); });
      dot(t.s, no); if (!no) set.push(t.r);
    });
    all.forEach(function (t) { t.m.__id = idOf(t.m); t.m.__cls = ['lsp-set', 'lsp-lead', 'lsp-under', 'lsp-split', 'lsp-twin'].filter(function (c) { return t.m.classList.contains(c); }); });
  }
  /* the plugin rewrites a bubble's classes when it is pointed at or tapped; ours go straight back, or the bubble hides under the finger and the tap is lost */
  function again(m) { if (!m.__cls || m.__id !== idOf(m)) { seat(60); return; } m.classList.add.apply(m.classList, m.__cls); }
  /* a tap on a number moves in on its homes; the plugin, which would open one home's card, never hears of it. Homes at one address, or as close
     as the map goes, split into one dot per home, and each dot opens its own card (Alex 2026-12-24, on the Lake Superior map: no list, no "1 of 2" with arrows). */
  function spread(m) {
    var f = D.querySelector('.site-map .map-box').getBoundingClientRect(), la = [], lo = [];
    m.__in.forEach(function (e) {
      var g = place[idOf(e)]; if (!g) { var r = e.querySelector('.marker-shape').getBoundingClientRect(), q = map.screenToGeo(r.left + r.width / 2 - f.left, r.top + r.height / 2 - f.top); g = [q.lat, q.lng]; }
      la.push(g[0]); lo.push(g[1]);
    });
    return [Math.max.apply(0, la), Math.min.apply(0, la), Math.min.apply(0, lo), Math.max.apply(0, lo)];
  }
  function keyOf(list) { return list.map(idOf).sort().join(); }
  ['pointerover', 'pointerenter', 'mouseover', 'mouseenter', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click'].forEach(function (k) {
    window.addEventListener(k, function (ev) {
      if (ev.target.closest && ev.target.closest('.marker-house')) tapped = Date.now();
      var m = ev.target.closest && ev.target.closest('.marker-house.lsp-lead'); if (!m || !map || !small.matches || ev.target.closest('.marker-pop')) { if (k === 'click' && split && !(ev.target.closest && ev.target.closest('.lsp-split'))) { split = ''; seat(0); } return; }
      var b = spread(m), known = m.__in.every(function (e) { return place[idOf(e)]; });
      ev.stopImmediatePropagation(); if (k !== 'click') return; ev.preventDefault();
      if (map.getZoom() >= 17.5 || (known && b[0] - b[1] < .0002 && b[3] - b[2] < .0003)) { split = keyOf(m.__in); seat(0); return; }
      go(b[0], b[1], b[2], b[3], 18, true);
    }, { capture: true, passive: k === 'touchstart' || k === 'touchend' });
  });

  /* a home's whole card stays on the map, above the bar: the photo gives way on a short phone, then the map slides just far enough, never a zoom */
  function clear(m) {
    var pop = m.querySelector('.marker-pop'), c = pop && pop.querySelector('.isg-lpop'), box = D.querySelector('.site-map .map-box'); if (!c || !map || !box) return;
    var f = box.getBoundingClientRect(), b = m.getBoundingClientRect(), top = f.top + 8, foot = f.bottom - 60, ph = c.querySelector('.isg-mc__photo');
    if (ph) { ph.style.removeProperty('height'); var over = c.getBoundingClientRect().height - (foot - top - b.height - 10); if (over > 0) ph.style.setProperty('height', Math.max(40, ph.getBoundingClientRect().height - over) + 'px', 'important'); }
    var h = c.getBoundingClientRect().height, below = pop.style.top.indexOf('100%') > -1, short = below ? b.bottom + 10 + h - foot : top - (b.top - 10 - h);
    var dot = m.querySelector('.marker-shape').getBoundingClientRect(); short = Math.min(short, below ? dot.top - f.top - 6 : f.bottom - 58 - dot.bottom); /* the home itself never leaves the map */
    if (short > 1) { mine = true; try { map.setCenter(map.screenToGeo(f.width / 2, f.height / 2 + (below ? short : -short)), true); } finally { mine = false; } }
  }
  /* the plugin knows nothing of the twins, so theirs are opened and closed here */
  window.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.marker-house'); if (e.target.closest && e.target.closest('.marker-pop')) return;
    [].forEach.call(D.querySelectorAll('.lsp-twin.active'), function (x) { if (x !== t) x.classList.remove('active'); });
    if (!t || !t.matches('.lsp-twin:not(.lsp-lead)')) return;
    [].forEach.call(D.querySelectorAll('.marker-house.active:not(.lsp-twin)'), function (x) { x.classList.remove('active'); }); t.classList.add('active');
  }, true);
  D.addEventListener('click', function (e) {
    var m = small.matches && R.classList.contains('lsp-on') && e.target.closest && e.target.closest('.marker-house'); if (!m || e.target.closest('.marker-pop')) return;
    var n = 0, i = setInterval(function () { if (++n > 20) clearInterval(i); else if (m.querySelector('.marker-pop .isg-lpop')) { clearInterval(i); setTimeout(function () { clear(m); }, 60); } }, 80);
  });

  /* ---- start ---- */
  function tick() { hook(); lay(); }
  tick(); var n = 0, t = setInterval(function () { tick(); if (++n > 60) clearInterval(t); }, 250);
  window.addEventListener('resize', lay);
  /* the map's own files are caught as each one lands, before the plugin builds its map */
  D.addEventListener('load', function (e) { if (e.target.tagName === 'SCRIPT') hook(); }, true);
  new MutationObserver(function (l) { if (l.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && (n.matches('.marker-dom,.marker-house,.marker-shape') || n.querySelector('.marker-house')); }); })) seat(80); lay(); }).observe(D.body, { childList: true, subtree: true });
  /* the shared map file also picks dots; the pick made here stands */
  new MutationObserver(function (l) { if (small.matches) l.forEach(function (m) { var s = m.target; var b = s.matches('.marker-house,.marker-shape') && s.closest('.marker-house:not(.lsp-set)'); if (b) again(b); if (s.__dot != null && s.classList.contains('marker-shape')) dot(s, s.__dot); }); }).observe(D.body, { attributes: true, attributeFilter: ['class'], subtree: true });
  seat(400);
  window.__lsp = { group: group, lay: lay, map: function () { return map; } };
})();
