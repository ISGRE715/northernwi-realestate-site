/* "We toured this property" / "We sold this property" on listing and sold pages of both sites (Alex 2026-12-29). Shows the photo of every one
   of our agents who toured it, or who sold it, the names only where we sold it, and one Contact Us button. The button opens the page's own question form, which is routed inside:
   nothing here or in the form says who will answer. The data file has hashed property keys and agent letters only. If anything fails, no note. */
(function () {
  var SOLD = /^[/]sold-listing[/]detail[/]/.test(location.pathname);
  if ((!SOLD && !/^[/]listing-detail[/][0-9]+/.test(location.pathname)) || window.isgTby) return;
  window.isgTby = 1;
  var IDX = /^idx[.]/.test(location.hostname), D = document, data = null, who = '', sold = false, n = 0, PATH = location.pathname;
  var FILE = window.isgTbyFile || 'https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@main/data/toured.json', UP = 'https://assets.agentfire3.com/uploads/sites/2744/2026/12/';
  var PEOPLE = { a: ['Alexander Dempsey', 'alexander-dempsey-headshot-150x150.jpg'], g: ['Giselle Smith', 'giselle-smith-headshot-150x150.jpg'], d: ['Dave Shaffer', 'dave-shaffer-headshot-150x150.jpg'] };
  function all(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function mk(t, c, x) { var e = D.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function tidy(s) { return String(s || '').split(String.fromCharCode(160)).join(' ').split(String.fromCharCode(10)).join(' ').replace(/ +/g, ' ').trim(); }
  function fact(name) {
    var k = all(IDX ? '.key-info .info-title' : '.lofty-key').filter(function (e) { return tidy(e.textContent).replace(/:$/, '').toLowerCase() === name; })[0], v = k && k.parentNode.querySelector(IDX ? '.info-data' : '.lofty-value');
    return tidy(v && v.textContent);
  }
  function spot() {
    var t = all(IDX ? '.detail-info-group .detail-title' : '.isg-ld-head .lofty-info-title').filter(function (e) { return /^key details$/i.test(tidy(e.textContent)); })[0], p;
    if (IDX) t = t && t.closest('.key-info');
    while (t && (p = t.previousElementSibling) && /isg-(dm|lt|lot)/.test(p.className + ' ' + p.id)) t = p; /* a lake or lot map sits above Key Details: the note goes above the map */
    return t;
  }
  function lines() {
    var s = '', c = '', e, q, x;
    if (IDX) {
      try { window.$pinia.state._rawValue.page.moduleData.forEach(function (m) { var i = m && m.data && m.data.listingDetail && m.data.listingDetail.info; if (i && i.streetAddress && location.pathname.indexOf('/' + i.id) >= 0) x = i; }); } catch (err) { x = null; }
      return x ? { street: tidy(x.streetAddress), city: tidy(x.city), state: String(x.state || '').toUpperCase(), zip: String(x.zipCode || '').slice(0, 5), no: tidy(x.mlsListingId) } : null;
    }
    else {
      e = all('.isg-ld-head .lofty-address-text').filter(function (y) { return y.textContent.trim(); })[0]; if (!e) return null;
      q = e.cloneNode(true); all('.lofty-city-address', q).forEach(function (y) { c = tidy(y.textContent); y.remove(); }); s = tidy(q.textContent);
      if (!c) { x = D.querySelector('.isg-ld-head .lofty-detail-address'); c = tidy(x && x.textContent).split(s).pop(); }
    }
    s = s.replace(/[, ]+$/, ''); c = c.replace(/^[, ]+/, '');
    x = c.match(/^(.*?), *([A-Za-z]{2}),? *([0-9]{5})?/); if (!s || !x) return null;
    return { street: s, city: x[1], state: x[2].toUpperCase(), zip: x[3] || '' };
  }
  /* our own closings, for sales no MLS file of ours carries: number, first word of the street, town */
  function saleKey(street, city) {
    var SUF = { street: 'st', avenue: 'ave', road: 'rd', drive: 'dr', lane: 'ln', court: 'ct', highway: 'hwy', county: 'cty', cth: 'cty', co: 'cty' }, DIRS = ' n s e w ne nw se sw north south east west ';
    var t = street.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean), m = t[0] && t[0].match(/^([a-z]?)([0-9]+)([a-z]?)$/), r = t.slice(1).filter(function (w) { return DIRS.indexOf(' ' + w + ' ') < 0; });
    return m && Number(m[2]) && t[0].indexOf('x') < 0 && r.length ? m[2] + '|' + (SUF[r[0]] || r[0]) + '|' + city.toLowerCase().trim() : '';
  }
  function closed() { /* the day this page says it sold: 12/22/26 or 12/22/2026 */
    var m = fact('sold date').match(/([0-9]{1,2})[/]([0-9]{1,2})[/]([0-9]{2,4})/);
    return m ? Date.UTC(Number(m[3]) + (m[3].length < 4 ? 2000 : 0), m[1] - 1, Number(m[2])) : 0;
  }
  function near(day, on) { return !!on && Math.abs(Date.parse(day) - on) < 45 * 864e5; } /* an older sale of ours never claims a later one */
  function decide(a) {
    if (a.state !== 'WI') return true; /* the one state all three are licensed in */
    var no = a.no || fact('mls listing id'), keys = isgTourKeys(a.street, a.city, a.zip, no), on, s = {}, g, k;
    all('.isg-dup-a a').forEach(function (l) { keys = keys.concat(isgTourKeys('', '', a.zip, l.textContent)); }); /* the same home under its other MLS number */
    if (SOLD) {
      on = closed(); Object.keys(data.sold).forEach(function (x) { s[x] = data.sold[x].filter(function (v) { return near(v[3], on); }); });
      g = isgTourFind(s, keys); k = saleKey(a.street, a.city); k = !g && k && data.ours[isgTourHash('s|' + k)]; if (k && near(k[1], on)) g = k[0];
      if (g) { who = g; sold = true; return true; }
    }
    who = isgTourFind(data.toured, keys); return !!who;
  }
  function fresh() { /* another listing opened without a page load */
    PATH = location.pathname; SOLD = /^[/]sold-listing[/]detail[/]/.test(PATH); who = ''; sold = false; var b = D.getElementById('isg-tby'); if (b) b.remove(); D.body.classList.remove('isg-tby-ask');
  }
  /* northernwi.realestate, side by side widths: the note and the agent box beside it end on one line (Alex 2026-12-30: "misaligns", "no its not").
     The difference is shared out in small parts. While the note is on screen both move with the page; once it has gone under the header the agent box slides
     in and follows as before. Too far apart to share out (a very long address): nothing is touched. */
  var lvSig = '', lvEye = null, lvFirst = true;
  function level() {
    var n = D.getElementById('isg-tby'), c = D.querySelector('.lofty-right-panel > .lofty-request-tour.lofty-right-container'), p = c && c.parentNode, g = c && c.querySelector('.isg-ld-agent'), H = D.documentElement;
    if (IDX || SOLD || !n || !p) return;
    var w = window.innerWidth, col = p.parentNode, sig = function () { return [w, c.offsetHeight, n.offsetHeight, Math.round(n.getBoundingClientRect().top - col.getBoundingClientRect().top)].join('|'); };
    if (sig() === lvSig) return;
    [[n, 'margin-top'], [n, 'padding-top'], [n, 'padding-bottom'], [c, 'padding-bottom'], [g, 'margin-top']].forEach(function (x) { if (x[0]) x[0].style.removeProperty(x[1]); });
    var on = w >= 992 && getComputedStyle(p).position !== 'fixed' && c.offsetWidth && p.getBoundingClientRect().left > n.getBoundingClientRect().right, d = 0, px = function (e, k) { return parseFloat(getComputedStyle(e)[k]) || 0; };
    function add(e, k, v) { if (e && v) e.style.setProperty(k, Math.round((px(e, k) + v) * 100) / 100 + 'px', 'important'); }
    if (on) {
      d = col.getBoundingClientRect().top + px(c, 'marginTop') + c.getBoundingClientRect().height - n.getBoundingClientRect().bottom;
      on = Math.abs(d) <= 40;
    }
    if (on && d < 0) add(c, 'padding-bottom', -d);
    if (on && d > 0) {
      var x = g ? Math.min(8, d) : 0, y = Math.min(6, d - x), z = (d - x - y) / 2;
      add(g, 'margin-top', -x); add(n, 'margin-top', y); add(n, 'padding-top', z); add(n, 'padding-bottom', z);
    }
    H.classList.toggle('isg-tby-lv', !!on); lvSig = sig();
    if (lvEye) { lvEye.disconnect(); lvEye = null; }
    if (!on || !window.IntersectionObserver) { H.classList.remove('isg-tby-on'); return; }
    lvFirst = true;
    lvEye = new IntersectionObserver(function (l) {
      var r = l[l.length - 1], see = r.isIntersecting || r.boundingClientRect.top > 160, was = p.getBoundingClientRect().top, off;
      if (see === H.classList.contains('isg-tby-on')) { lvFirst = false; return; }
      H.classList.toggle('isg-tby-on', see); off = was - p.getBoundingClientRect().top;
      if (!lvFirst && Math.abs(off) > 2 && p.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) p.animate([{ transform: 'translateY(' + off + 'px)' }, { transform: 'none' }], { duration: 350, easing: 'ease-out' });
      lvFirst = false;
    }, { rootMargin: '-160px 0px 0px 0px' });
    lvEye.observe(n);
  }
  function names(l) { return l.length < 3 ? l.join(' and ') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]; }
  function put() {
    var at = spot(), a, box = D.getElementById('isg-tby'); if (!at || !data) return false;
    if (!who) { a = lines(); if (a) decide(a); if (!who) return false; }
    if (box) { if (IDX && !box.isConnected) at.parentNode.insertBefore(box, at); return true; }
    a = lines(); if (!a) return false;
    var l = 'agd'.split('').filter(function (x) { return who.indexOf(x) >= 0; }), pics = mk('div', 'isg-tby__pics'), t = mk('div', 'isg-tby__t'), go = mk('button', 'isg-tby__go', 'Contact Us');
    box = mk('section', IDX ? 'is-idx' : ''); box.id = 'isg-tby'; go.type = 'button';
    l.forEach(function (x) { var i = mk('img'); i.alt = ''; i.width = i.height = 60; i.src = UP + PEOPLE[x][1]; pics.appendChild(i); });
    t.appendChild(mk('h2', '', sold ? 'We sold this property' : 'We toured this property'));
    if (sold) t.appendChild(mk('p', '', names(l.map(function (x) { return PEOPLE[x][0]; })))); /* names only where we sold it, never where we only toured it (Alex 2026-12-29) */
    [pics, t, go].forEach(function (e) { box.appendChild(e); });
    var words = 'Please contact me about ' + (/undisclosed|not disclosed/i.test(a.street) ? 'this property' : a.street) + '.';
    go.addEventListener('click', IDX ? function () { ask(words); } : via(box, go, words));
    at.parentNode.insertBefore(box, at); return true;
  }
  /* northernwi.realestate: the page's own question form (block isg-tour-form) opens over the page with the message in it */
  function via(box, go, words) {
    var v = mk('div', 'isg-tby__via'), w = mk('textarea', 'message-textarea'), b = mk('button', 'get-touch-submit-btn'); b.type = 'button'; v.setAttribute('aria-hidden', 'true');
    v.appendChild(w); v.appendChild(b); box.appendChild(v); b.focus = function () { go.focus(); };
    return function () {
      w.value = words; b.click(); var h = D.getElementById('isg-tf-h'), f = h && h.closest('.isg-tf'); if (h) h.textContent = 'Contact us';
      all('.isg-tf__agent', f || mk('div')).forEach(function (e) { e.remove(); }); /* no one is named beside this form */
    };
  }
  D.addEventListener('isg:lead', function (e) { var q = e.detail; if (q && q.kind === 'message' && q.payload && String(q.payload.question).indexOf('Please contact me about') === 0) q.formName = sold ? 'Sold listing contact' : 'Toured listing contact'; }, true);
  /* the Portal: its "Get more information" form further down the page */
  function ask(words) {
    var f = D.querySelector('.md-form'), t = f && f.querySelector('textarea'); if (!t) return;
    var was = t.value.trim(); if (/^I'm interested in this listing[.]?$/.test(was)) was = ''; /* Lofty's own starter line */
    if (was.indexOf(words) < 0) { Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(t, was ? words + String.fromCharCode(10) + was : words); ['input', 'change'].forEach(function (k) { t.dispatchEvent(new Event(k, { bubbles: true })); }); }
    D.body.classList.add('isg-tby-ask'); var h = f.querySelector('.title h2'); if (h) h.textContent = 'Contact us'; /* no one is named beside the form once this button opened it */
    f.scrollIntoView({ block: 'center' });
    var e = all('input', f).filter(function (i) { return i.offsetWidth && !i.value && /^(text|email|tel|)$/.test(i.type); })[0]; if (e) e.focus({ preventScroll: true });
  }
  fetch(FILE, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
    data = j; var s = mk('style'); s.id = 'isg-tby-css'; s.textContent = isgTourStyle; D.head.appendChild(s);
    window.addEventListener('resize', function () { setTimeout(level, 80); });
    (function look() { if (location.pathname !== PATH) fresh(); put(); level(); if (++n < 80 || IDX) setTimeout(look, n < 40 ? 250 : 1000); })();
  }).catch(function () { });
})();
