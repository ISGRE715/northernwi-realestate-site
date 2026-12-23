/* Share > Print on listing and sold pages gives the one-page client data sheet (Alex 2026-11-05), laid out like the data sheets sent to
   clients: letterhead on top, Listing Detail, General, Features, Remarks, the listing photos last, contact line and mark at the foot.
   One US letter page, always. Printing from the browser's own menu gives the same sheet, without the small map. */
(function () {
  if (!/^\/(listing-detail|sold-listing\/detail)\//.test(location.pathname) || window.__isgSheet) return;
  window.__isgSheet = 1;
  /* also runs on idx.inter-state.realestate, on Lofty's own page, with the Inter-State Group logo from that site's header */
  var IDX = /(^|[.])idx[.]inter-state[.]realestate$/.test(location.hostname);
  var LOCKUP = 'https://assets.agentfire3.com/uploads/sites/2744/2026/11/2027v1-NWIRE-eXp-Lockup-9600.svg';
  /* the site's theme (Bootstrap) prints every page at least 992px wide, and the browser then shrinks a letter page to 82%: the width rules under @media print undo that */
  var CSS = '#isg-sheet{position:absolute;left:-12000px;top:0;width:8.5in;height:11in;overflow:hidden;box-sizing:border-box;background:#fff;color:#000;font:400 var(--fs,8.4pt)/1.36 Roboto,Arial,sans-serif;letter-spacing:0;text-align:left;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '#isg-sheet *{box-sizing:border-box;letter-spacing:0;text-shadow:none}' +
    '#isg-sheet .s-top{position:absolute;left:.25in;top:0;width:8in;height:1.5in}#isg-sheet .s-top img{display:block;width:100%;height:auto;max-width:none}' +
    '#isg-sheet .s-in{position:absolute;left:.5in;right:.5in;top:1.62in;height:8.42in;overflow:hidden}' +
    '#isg-sheet .s-bar{margin:0 0 .07in;padding:.035in .08in;background:#e9ebea;font:800 10pt/1.3 Manrope,Arial,sans-serif;text-transform:uppercase;color:#0c0f24}' +
    '#isg-sheet .s-sec{margin:0 0 .13in}#isg-sheet .s-one{display:grid;grid-template-columns:2.55in minmax(0,1fr) 1.95in;gap:.2in;align-items:start}' +
    '#isg-sheet .s-one.no-map{grid-template-columns:2.55in minmax(0,1fr)}#isg-sheet .s-one img{display:block;width:100%;height:1.95in;object-fit:cover}' +
    '#isg-sheet .s-addr{margin:0 0 .05in;font:800 13pt/1.2 Manrope,Arial,sans-serif}#isg-sheet .s-row{display:flex;gap:.08in;break-inside:avoid}' +
    '#isg-sheet .s-row b{flex:0 0 auto;font-weight:700}#isg-sheet .s-row span{min-width:0;overflow-wrap:anywhere}#isg-sheet .s-one .s-row b{width:1.05in}' +
    '#isg-sheet .s-cols{columns:3;column-gap:.25in}#isg-sheet .s-text{text-align:justify;hyphens:none}' +
    '#isg-sheet .s-pics{display:grid;justify-content:center;gap:10px;overflow:hidden}#isg-sheet .s-pics img{display:block;width:100%;height:100%;min-height:0;object-fit:cover}' +
    '#isg-sheet .s-foot{position:absolute;left:0;right:0;top:10.17in;text-align:center;font:400 9pt/1.5 Manrope,Arial,sans-serif}#isg-sheet .s-foot b{display:block;margin-top:.07in;font:500 9pt/1.4 Roboto,Arial,sans-serif;letter-spacing:.17em;text-transform:uppercase}' +
    '#isg-sheet .s-mark{position:absolute;right:.5in;top:10.2in;width:.72in;height:.48in;display:flex;justify-content:flex-end}#isg-sheet .s-mark svg{height:100%;width:auto}' +
    '@media print{@page{size:letter;margin:0}html,body{margin:0!important;padding:0!important;height:auto!important;min-height:0!important;overflow:visible!important;background:#fff!important;opacity:1!important;visibility:visible!important}html.isg-sheeted:root,html.isg-sheeted:root body{width:auto!important;min-width:0!important;max-width:none!important;zoom:1!important;transform:none!important}html.isg-sheeted body>*:not(#isg-sheet){display:none!important}html.isg-sheeted #isg-sheet{display:block!important;position:relative!important;left:0!important;margin:0!important;height:10.98in!important}}';
  if (IDX) CSS = CSS.replace(/font:(400|500|800) ([^;}]*?)(Roboto|Manrope),/g, 'font:400 $2font-$3-$1,$3,') +
    '#isg-sheet .s-top{left:.5in;right:.5in;width:auto;border-bottom:1.5pt solid #0c0f24;height:1.42in}#isg-sheet .s-top img{width:auto;height:.92in;margin-top:.3in}#isg-sheet .s-row b,#isg-sheet .s-text b{font-family:font-Roboto-700,Roboto,sans-serif;font-weight:400}' +
    '.tour-btn-container .share-btn{gap:14px}.share-btn .share-item.isg-print svg{display:block;width:20px;height:20px}.fixed-banner .share-item.isg-print svg,.pc-fixed-banner .share-item.isg-print svg{width:26px;height:26px}.share-btn .share-item.isg-print{display:inline-flex!important;align-items:center;justify-content:center;cursor:pointer}';
  function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function txt(root, s) { var e = root.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }

  function facts(page) {
    var out = [], seen = {};
    if (IDX) {
      document.querySelectorAll('.detail-info-group .key-info .info-content').forEach(function (r) {
        var k = txt(r, '.info-title').replace(/:$/, ''), v = txt(r, '.info-data'), w = r.closest('.key-info'), sec = w ? txt(w, '.detail-title') : ''; if (!k || !v || seen[k.toLowerCase()]) return;
        if (v === 'true') v = 'Yes'; if (v === 'false') v = 'No'; seen[k.toLowerCase()] = 1; out.push({ k: k, v: v, sec: sec });
      }); return out;
    }
    page.querySelectorAll('.lofty-detail-key-detail-item').forEach(function (r) {
      var k = txt(r, '.lofty-key'), v = txt(r, '.lofty-value'), sec = ''; if (!k || !v || seen[k.toLowerCase()]) return;
      var w = r.closest('.lofty-detail-wrapper, .lofty-key-detail') || r, t = w;
      while (t && !sec) { var p = t.previousElementSibling; while (p && !sec) { if (p.classList.contains('lofty-info-title')) sec = p.textContent.trim(); p = p.previousElementSibling; } t = t.parentElement; if (t && t.classList.contains('isg-ld-head')) { if (!sec) sec = 'Key Details'; break; } }
      /* the sold price carries its percent off list in the same box */
      var off = v.match(/^([$][0-9]{1,3}(?:,[0-9]{3})+)-?[0-9.]+%$/); if (off) v = off[1];
      if (v === 'true') v = 'Yes'; if (v === 'false') v = 'No';
      seen[k.toLowerCase()] = 1; out.push({ k: k, v: v, sec: sec });
    }); return out;
  }
  function photos(page) {
    var had = {}; return [].map.call(page.querySelectorAll(IDX ? '.listing-detail-banner .slide-pc img, .listing-detail-banner .swiper-slide img' : '.lofty-listing-detail .swiper swiper-slide img, .lofty-listing-detail .swiper .swiper-slide img'), function (i) { return i.currentSrc || i.src || i.getAttribute('data-src') || ''; }).filter(function (s) { var k = s.replace(/\/w[0-9]+_/, '/'); if (!s || had[k]) return false; had[k] = 1; return true; });
  }
  function spot() {
    if (IDX) { var f = document.querySelector('.md-map iframe[src*="maps.google"]'), q = f && decodeURIComponent(f.src).match(/[?&]q=(-?[0-9.]+),[ +]?(-?[0-9.]+)/); return q ? [Number(q[2]), Number(q[1])] : null; }
    var h = document.documentElement.innerHTML, i = h.indexOf('mapCenter'); if (i < 0) return null; var s = h.slice(i, i + 220).split('&quot;').join('"');
    function n(k) { var m = s.match(new RegExp('"' + k + '"\\s*:\\s*"?(-?[0-9.]+)')); return m ? parseFloat(m[1]) : NaN; } var p = [n('lng'), n('lat')]; return p[1] > 41 && p[1] < 50 && p[0] < -84 && p[0] > -98 ? p : null;
  }

  function make(withMap) {
    var page = IDX ? document.querySelector('main, body') : document.querySelector('.lofty-listing-detail-page'), head = IDX ? document.querySelector('.md-detail-info, .md-sold-detail') : page && page.querySelector('.isg-ld-head'); if (!head) return null;
    if (!document.getElementById('isg-sheet-css')) mk('style', '', document.head, CSS).id = 'isg-sheet-css';
    var old = document.getElementById('isg-sheet'); if (old) old.remove();
    var F = facts(page), used = {}, S = mk('div', '', null); S.id = 'isg-sheet'; S.setAttribute('aria-hidden', 'true');
    function take(re) { var f = F.filter(function (x) { return re.test(x.k) && !used[x.k]; })[0]; if (f) used[f.k] = 1; return f ? f.v : ''; }
    function row(p, k, v) { if (!v) return; var r = mk('div', 's-row', p); mk('b', '', r, k); mk('span', '', r, v); }
    var im = mk('img', '', mk('div', 's-top', S)); im.src = IDX ? ((document.querySelector('.md-header .logo img') || {}).src || '').replace('/h200_', '/h800_') : LOCKUP; im.alt = '';
    var box = mk('div', 's-in', S), P = photos(page), c = spot(), tok = window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN), hasMap = !!(withMap && c && tok);
    function bar(name) { var s = mk('div', 's-sec', box); mk('div', 's-bar', s, name); return s; }

    var one = mk('div', 's-one' + (hasMap ? '' : ' no-map'), bar('Listing Detail'));
    if (P[0]) { var m0 = mk('img', '', one); m0.src = P[0]; m0.alt = ''; } else one.style.gridTemplateColumns = 'minmax(0,1fr)' + (hasMap ? ' 1.95in' : '');
    var mid = mk('div', '', one), addr = head.querySelector('.lofty-address-text'), city = txt(head, '.lofty-city-address'), street = addr ? addr.textContent.replace(/\s+/g, ' ').trim() : '';
    if (IDX) { addr = [].filter.call(head.querySelectorAll('.address .street, .address-container .street'), function (e) { return e.textContent.trim(); })[0]; street = addr ? txt(addr.parentNode, '.street') : ''; city = addr ? txt(addr.parentNode, '.city') : ''; }
    if (city && street.slice(-city.length) === city) street = street.slice(0, -city.length).trim();
    /* the city always starts the second line (Alex 2026-12-22) */
    var line = mk('div', 's-addr', mid, street); if (city) mk('div', '', line, city.replace(/ ([0-9]{5})/, '\u00a0$1'));
    var status = txt(head, IDX ? '.count-sold-date .sold-date, .house-status .status-text' : '.isg-ld-status'), listStatus = take(/^listing status$/i), upd = IDX ? [].map.call(head.querySelectorAll('.mls-provided-container'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x.indexOf(' on market') > 0; })[0] || '' : txt(head, '.isg-updated');
    row(mid, 'Price', txt(head, IDX ? '.price-number, .first-price' : '.lofty-mls-price')); row(mid, 'Status', status || listStatus); row(mid, 'MLS #', take(/^mls (listing )?(id|#|number)$/i).replace(/^[A-Z]{3}(?=[0-9])/, ''));
    head.querySelectorAll('.isg-cnt').forEach(function (x) { row(mid, txt(x, 'small'), txt(x, 'b')); });
    if (IDX) { var cnt = head.querySelector('.count-container, .count-sold-date .count, .detail-info .count'); if (cnt) [].forEach.call(cnt.querySelectorAll('.number'), function (n) { var h = n.parentNode.querySelector('.house'); if (h) row(mid, h.textContent.trim(), n.textContent.trim()); }); }
    row(mid, 'County', take(/^county$/i)); row(mid, 'Type', take(/^property type$/i)); row(mid, 'Sub Type', take(/^sub type$/i));
    if (upd.indexOf('·') > 0) row(mid, 'On Market', upd.split('·')[1].replace(' on market', '').trim());
    head.querySelectorAll('.lofty-mls-info').forEach(function (x) { x.innerText.split(String.fromCharCode(10)).forEach(function (l) { l = l.replace(/\s+/g, ' ').trim(); /* the page puts hard spaces in this line */ var m = l.match(/^(Listed by|Bought with|Listing Agent|Selling Agent):? (.+)$/i); if (m) row(mid, m[1], m[2]); }); });
    if (IDX) { var said = {}; head.querySelectorAll('.mls-provided').forEach(function (x) { x.innerText.split(String.fromCharCode(10)).forEach(function (l) { var m = l.replace(/\s*•\s*/g, ' • ').replace(/\s+/g, ' ').trim().match(/^(Listed by|Bought with|Listing Agent|Selling Agent):? (.+)$/i); if (m && !said[m[1]]) { said[m[1]] = 1; row(mid, m[1], m[2]); } }); }); }
    if (hasMap) { var mp = mk('img', '', one); mp.alt = ''; mp.crossOrigin = 'anonymous'; mp.src = 'https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/pin-l+0c0f24(' + c.map(function (v) { return v.toFixed(5); }).join(',') + ')/' + c.map(function (v) { return v.toFixed(5); }).join(',') + ',12.5,0/390x390@2x?access_token=' + tok; mp.onerror = function () { mp.remove(); one.classList.add('no-map'); }; }

    /* the feed repeats some facts under two names */
    [[/^architectural style$/i, /^style$/i], [/^high schools?$/i, /^school district$/i]].forEach(function (q) {
      var a = F.filter(function (f) { return q[0].test(f.k); })[0], b = F.filter(function (f) { return q[1].test(f.k); })[0]; if (a && b && a.v === b.v) used[a.k] = 1;
    });
    /* left out unless there is room at the end, and never when the sheet already says the same thing */
    var spare = F.filter(function (f) { return !used[f.k] && /^listing terms$/i.test(f.k); });
    F.forEach(function (f) { if (/^(bedrooms|square footage|state|area|source|property sub-type|purchase type|listing terms|sold price|sold date)$/i.test(f.k)) used[f.k] = 1; });
    var feat = /interior|exterior|rooms|others|community|water|utilit/i, G = F.filter(function (f) { return !used[f.k] && !feat.test(f.sec); }), H = F.filter(function (f) { return !used[f.k] && feat.test(f.sec); });
    function cols(name, L) { if (!L.length) return null; var d = mk('div', 's-cols', bar(name)); L.forEach(function (f) { row(d, f.k, f.v); }); return d; }
    /* directions run long: they close the sheet's facts, on a full row, and are the first to go when space is short */
    var dir = G.concat(H).filter(function (f) { return /^directions?$/i.test(f.k); })[0]; G = G.filter(function (f) { return f !== dir; }); H = H.filter(function (f) { return f !== dir; });
    var gc = cols('General', G), fc = cols('Features', H);
    var desc = txt(head, IDX ? '.info-des .info-data' : '.lofty-detail-content'), rs = desc ? bar('Remarks') : null, re = rs ? mk('div', 's-text', rs, desc) : null, de = null;
    if (dir) { de = mk('div', 's-text', rs || bar('Directions')); de.style.marginTop = rs ? '.06in' : ''; mk('b', '', de, 'Directions '); de.appendChild(document.createTextNode(dir.v)); }
    var more = P.slice(1), pc = more.length ? mk('div', 's-pics', box) : null; function strip(h) { if (pc) pc.style.height = h + 'px'; } strip(83);

    var foot = mk('div', 's-foot', S), ag = page.querySelector('.isg-ld-agent') || document.querySelector('.isg-ld-agent'), who = ag ? txt(ag, 'strong') : '', tel = '', mail = '';
    if (ag) ag.querySelectorAll('a').forEach(function (a) { var h = a.getAttribute('href') || ''; if (h.indexOf('tel:') === 0) tel = a.textContent.trim(); if (h.indexOf('mailto:') === 0) mail = a.textContent.trim(); });
    if (IDX) {
      var ld = document.querySelector('.detail-schedule-container, .est-request-container'), fm = document.querySelector('.md-form .info-agent'), at = function (q) { return (ld && ld.querySelector(q)) || (fm && fm.querySelector(q)); };
      who = fm ? txt(fm, '.name') : ''; var tl = at('a[href^="tel:"]'), ml = at('a[href^="mailto:"]');
      tel = tl ? tl.textContent.trim().replace(/^[+]1\s*/, '') : ''; mail = ml ? decodeURIComponent(ml.getAttribute('href').slice(7).split('?')[0]) : '';
    }
    if (!who || /inter-state group/i.test(who)) { who = 'Inter-State Group, eXp Realty'; tel = tel || '(715) 200-9424'; }
    foot.appendChild(document.createTextNode([who, tel.replace(/[()]/g, '').replace(' ', '-'), mail].filter(Boolean).join(' | '))); mk('b', '', foot, IDX && !/, WI/.test(city) ? 'idx.inter-state.realestate' : 'www.northernwi.realestate');
    if (window.ISG && ISG.mark) { try { mk('div', 's-mark', S).appendChild(ISG.mark(46)); } catch (e) { } }
    document.body.appendChild(S);

    /* one page: tighten the type and the photo row first, then drop directions, then the least needed facts, then the end of the remarks */
    var fs = 8.4; function over() { return box.scrollHeight > box.clientHeight + 1; } function size(v) { fs = Math.round(v * 10) / 10; S.style.setProperty('--fs', fs + 'pt'); }
    while (over() && fs > 7.6) size(fs - 0.2);
    if (over()) strip(60);
    while (over() && fs > 7) size(fs - 0.2);
    if (over() && de) { de.remove(); }
    while (over() && fc && fc.children.length > 9) fc.lastChild.remove();
    if (over() && re) { var w = desc.split(' '); while (over() && w.length > 40) { w = w.slice(0, -8); re.textContent = w.join(' ') + ' …'; } }
    /* room left over: first the facts left out above, then the type, up to a comfortable size */
    var said1 = box.textContent.toLowerCase();
    if (fs === 8.4) spare.forEach(function (f) { if (!gc || over() || said1.indexOf(f.v.toLowerCase()) >= 0) return; row(gc, f.k, f.v); if (over()) gc.lastChild.remove(); });
    if (fs === 8.4) { while (!over() && fs < 9.6) size(fs + 0.2); if (over()) size(fs - 0.2); }
    /* then the page fills down to the footer, so the space above it matches the space under the header (Alex 2026-12-23):
       the photos take the room, in whichever grid keeps them nearest their own shape */
    function room() { var e = box.lastElementChild; return Math.max(0, Math.floor(box.getBoundingClientRect().bottom - e.getBoundingClientRect().bottom - (parseFloat(getComputedStyle(e).marginBottom) || 0))); }
    var top1 = one.querySelectorAll('img'), left = room();
    if (P[0] && (left > 260 || (left > 60 && more.length < 3))) { var up = Math.min(58, Math.floor(left / 3)); [].forEach.call(top1, function (i) { i.style.height = 187 + up + 'px'; }); one.style.gridTemplateColumns = '2.95in minmax(0,1fr)' + (hasMap ? ' 1.95in' : ''); }
    if (pc) {
      var H = pc.offsetHeight + room(), W = box.clientWidth, best = null;
      for (var c1 = 1; c1 <= 6; c1++) for (var r1 = 1; r1 <= 3 && c1 * r1 <= more.length; r1++) {
        var h1 = (H - 10 * (r1 - 1)) / r1, w1 = Math.min((W - 10 * (c1 - 1)) / c1, h1 * 1.6), h2 = Math.min(h1, w1 / 1.2);
        var bad = Math.abs(Math.log(w1 / h2 / 1.4)) + 2 * (1 - (w1 * c1 + 10 * (c1 - 1)) / W) + 2 * (1 - (h2 * r1 + 10 * (r1 - 1)) / H) + .02 * c1 * r1;
        if (!best || bad < best.bad) best = { bad: bad, c: c1, r: r1, w: w1, h: h2 };
      }
      strip(Math.floor(best.h * best.r + 10 * (best.r - 1))); pc.style.gridTemplateColumns = 'repeat(' + best.c + ',' + Math.floor(best.w * 10) / 10 + 'px)'; pc.style.gridTemplateRows = 'repeat(' + best.r + ',minmax(0,1fr))';
      more.slice(0, best.c * best.r).forEach(function (u) { var i = mk('img', '', pc); i.src = u; i.alt = ''; });
    }
    /* few or no photos: what is still left is shared evenly above, between and below the sections */
    left = room(); if (left > 6) { var each = Math.floor(left / (box.children.length + 1)); [].forEach.call(box.children, function (e, n) { e.style.marginTop = each + 'px'; }); }
    return S;
  }
  function loaded(S) {
    return Promise.race([Promise.all([].map.call(S.querySelectorAll('img'), function (i) { return i.complete ? 1 : new Promise(function (ok) { i.addEventListener('load', ok); i.addEventListener('error', ok); }); }).concat(document.fonts ? [document.fonts.ready] : [])), new Promise(function (ok) { setTimeout(ok, 6000); })]);
  }
  var native = window.print, busy = 0, fresh = 0;
  function go() {
    if (busy) return; busy = 1; var S = make(true); if (!S) { busy = 0; return native.call(window); }
    loaded(S).then(function () { document.documentElement.classList.add('isg-sheeted'); fresh = 1; busy = 0; native.call(window); });
  }
  window.print = go;
  /* the idx site's Share menu has no Print of its own: one more round button, in every copy of the menu */
  if (IDX) {
    var printer = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M7 8V3h10v5M7 17H4.5A1.5 1.5 0 0 1 3 15.500V9.500A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17"/><path d="M7 14h10v7H7z"/></svg>';
    var addPrint = function () {
      if (!document.getElementById('isg-sheet-css')) mk('style', '', document.head, CSS).id = 'isg-sheet-css';
      document.querySelectorAll('.share-btn').forEach(function (m) {
        if (m.querySelector('.isg-print')) return;
        var a = mk('a', 'share-item isg-print', m); a.href = '#'; a.title = 'Print'; a.setAttribute('aria-label', 'Print a one-page data sheet'); a.innerHTML = printer;
      });
    };
    /* listened for on the page: site.js copies the menu, and a copy carries no listeners */
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.isg-print'); if (a) { e.preventDefault(); e.stopPropagation(); go(); } }, true);
    addPrint(); setInterval(addPrint, 1000);
  }
  window.addEventListener('beforeprint', function () { if (fresh) return; if (make(false)) document.documentElement.classList.add('isg-sheeted'); });
  window.addEventListener('afterprint', function () { fresh = 0; document.documentElement.classList.remove('isg-sheeted'); });
  window.ISG_sheet = make;
})();
