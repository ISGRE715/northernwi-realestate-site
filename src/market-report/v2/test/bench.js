/* The report on the site's real search app, off the site. Shell: a stored page (speed lab). App and styles: the plugin's own public files in LI.
   Feed: stand-in answers built from sale rows (scratch file, never committed).  node bench.js <url path+query> <w> <h> <shot.png> [steps.js] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const LAB = process.env.LAB || '/home/claude/work/lab', LI = process.env.LI || '/tmp/claude-0/li', ROWS = process.env.ROWS, S = LAB + '/store/';
const [url, w, h_, shot, steps] = process.argv.slice(2), h = h_, O = 'https://northernwi.realestate';
const idx = JSON.parse(fs.readFileSync(S + 'index.json')), rpt = fs.readFileSync(path.join(__dirname, '../isg-rpt.js'), 'utf8'), fwd = fs.readFileSync(path.join(__dirname, '../fwd.html'), 'utf8');
const TY = ['Single Family Home', 'Vacant Land', 'Condo', 'Townhouse', 'Multi-Family', 'Commercial'], d = s => '20' + s.slice(0, 2) + '-' + s.slice(2, 4) + '-' + s.slice(4, 6);
const L = fs.readFileSync(ROWS, 'utf8').trim().split(';').map(r => r.split(',')).map((r, i) => ({
  id: 1000 + i, mlsListingId: 'M' + i, mlsOrgId: 821, mlsOrg: { id: 821 }, listingStatus: 'Sold', soldDateStr: d(r[0]) + ' 00:00:00', mlsListDateL: Date.parse(d(r[1])) / 1000, soldPrice: +r[2], price: +r[3], propertyType: TY[r[4]],
  streetAddress: (r[6] === 'x' ? '' : r[6] + ' ') + 'Test Rd', city: 'Bayfield', state: 'WI', county: 'Bayfield', zipCode: '54814', latitude: 46 + r[7] / 1e4, longitude: -90 - r[8] / 1e4,
  bedrooms: i % 5, bathrooms: i % 3, sqft: 900 + i * 7, detailUrl: '/sold-listing/detail/' + (1000 + i) })).sort((x, y) => x.soldDateStr < y.soldDateStr ? 1 : -1);
const box = (label, name, min) => ({ label, name, inputType: 'inputBox', dataType: name === 'price' ? 'money' : 'none', mask: { mode: '', minTitle: 'Min ' + label, maxTitle: 'Max ' + label, opt: { min, max: min }, minTag: '#min_value#+', maxTag: 'Up to #max_value#', minMaxTag: '$##1 - $##1', mask: name === 'price' ? 'money' : 'none' }, descriptionOrLabel: label });
const pick = (label, name) => ({ label, name, inputType: 'multiSelect', mask: {}, descriptionOrLabel: label });
/* the live filter bar's own settings, read 12/28 */
const CONF = [{ name: 'Basic Info', label: 'Basic Info', conditions: [{ label: 'Location', name: 'location', inputType: 'suggestion', mask: {}, suggestionUrl: '/search/suggestions/listing/location', freeInput: false, typeLabels: { city: 'City', county: 'County', zipCode: 'ZIP Code' }, descriptionOrLabel: 'Location' }, box('Price', 'price', '100000\n200000\n400000'), box('Beds', 'beds', '1\n2\n3'), box('Baths', 'baths', '1\n2\n3'), pick('Property Type', 'propertyType'), pick('Listing Status', 'listingStatus')] }];
const asks = [];
const card = x => '<div class="lofty-house-item lofty-reset-style" house-id="' + x.id + '"><div class="lofty-house-img"><a href="' + x.detailUrl + '"><img src="/zz.jpg"></a><div class="lofty-status-tag sold">Sold</div></div><p class="lofty-item-price">$' + x.soldPrice.toLocaleString() + '</p><p class="lofty-item-address"><a href="' + x.detailUrl + '">' + x.streetAddress + ', ' + x.city + ', WI</a></p></div>';
function answer(p) {
  asks.push(p);
  const c = JSON.parse(p.condition || '{}'), loc = JSON.stringify(c.location || {}); let l = L;
  if (loc.includes('Washburn')) l = L.filter((x, i) => i % 9 === 0);
  if (loc.includes('Tiny')) l = L.slice(0, 2);
  if (c.propertyType) l = l.filter(x => [].concat(c.propertyType).includes(x.propertyType));
  if (c.price) { const [a, b] = c.price.split(','); l = l.filter(x => x.soldPrice >= (+a || 0) && x.soldPrice <= (+b || 1e12)); }
  if (c.mlsListingId) l = L.filter(x => [].concat(c.mlsListingId).includes(x.mlsListingId));
  const n = +p.pageSize || 12, g = +p.page || 1, some = l.slice((g - 1) * n, g * n);
  if (p.mapSearch === 'true') return { status: { code: 0 }, data: { house: l, aggregation: [], counts: l.length } };
  return { status: { code: 0 }, data: { listings: some, counts: l.length, currentCount: some.length, totalPage: Math.ceil(l.length / n), searchType: 'All', html: some.map(card).join('') } };
}
function build() {
  let t = fs.readFileSync(S + idx[O + '/about/'].f, 'utf8'); const a = t.indexOf('<main id="page-container"'), b = t.indexOf('</main>', a);
  const m = { counts: 2109, totalPage: 90, searchType: 'All', mls_list: [821, 983, 22000], sold: false, hasMap: true, shortcode_config: [], featureListingName: '', mapCenter: null };
  t = t.slice(0, a) + '<main id="page-container" role="main"><div id="module36741" class="lofty-listing-page lofty-reset-style"><div id="lofty-listing-search"></div><div id="lofty_filter_container"></div><div class="lofty-result-listing has-map"><div id="lofty-map-container"></div><div id="lofty-listing-container"><div class="lofty-listing">' + L.slice(0, 12).map(card).join('') + '</div><div id="lofty_pagination_container"></div></div></div><div class="lofty-disclaimer-list"></div><input type="hidden" id="lofty-data" value=\'' + JSON.stringify(m) + '\'></div>' + t.slice(b);
  const css = ['templates_style_iconfont', 'templates_style_common', 'templates_style_listing', 'assets__plugin-vue_export-helper', 'assets_index7', 'assets_index5', 'assets_index2', 'assets_mobileFilter', 'assets_index11', 'assets_index10', 'assets_index4', 'assets_standard', 'assets_index8', 'assets_index6', 'assets_google', 'assets_index12', 'assets_useConfirm', 'assets_listing'].map(f => '<link rel="stylesheet" href="/li/css/' + f + '.css">').join('');
  const put = (at, x) => { const k = t.indexOf(at); if (k < 0) throw new Error('no ' + at); t = t.slice(0, k) + x + t.slice(k); };
  put('</head>', css + '<script>window.LoftyIdxUtils={plugin_root_url:"/li/",ajax_url:"/wp-admin/admin-ajax.php",ajax_nonce:"x"}</script>');
  if (process.env.FULL) put('<script id="isg-long-search"', '<script>window.__isgRptFull={base:"/full/",towns:["bayfield"]}</script>'); /* FULL=1: made-up Portal file; FULL=bad: the file is missing */
  put('<script id="isg-long-search"', '<script>' + rpt.split('</script').join('<\\/script') + '</script>');
  const k = t.indexOf('<head>') + 6; t = t.slice(0, k) + fwd + t.slice(k);
  const e = t.lastIndexOf('</body>'); t = t.slice(0, e) + '<script src="/li/css/public_js_lofty-idx-utils.js"></script><script type="module" src="/li/assets/listing.js"></script>' + t.slice(e);
  return t.split('hooks.zapier.com').join('hooks.zapier.invalid');
}
const state = () => {
  const t = s => { const e = document.querySelector(s); return e && e.innerText.split(/\s+/).join(' ').trim(); };
  return { url: decodeURIComponent(location.pathname + location.search).slice(0, 420), title: document.title, kicker: t('.isg-kicker'), href: (document.querySelector('.isg-kicker a') || {}).href, lead: t('.isgr__lead'), st: t('.isgr__st'), note: t('.isgr__note'), count: t('.lofty-page-title'), cards: document.querySelectorAll('.lofty-house-item').length, wait: document.documentElement.className.includes('rptwait'), bars: document.querySelectorAll('.isgr__bar').length, over: document.documentElement.scrollWidth - innerWidth };
};
/* Safari's engine: node bench.js serve <port>, then test/wk.py opens it */
if (url === 'serve') {
  const TAP = `<script>window.__e=[];(function(){var o=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){this.addEventListener('error',function(){__e.push('xhr '+u)});return o.apply(this,arguments)}})();addEventListener('error',function(e){__e.push(e.message||'res '+((e.target||{}).src||(e.target||{}).href))},true);addEventListener('unhandledrejection',function(e){__e.push('rej '+e.reason)});addEventListener('load',function(){if(location.pathname.indexOf('/wi/')===0)return;var W=function(t){return new Promise(function(r){setTimeout(r,t)})},S=${state.toString()},o={};(async function(){try{for(var i=0;i<60&&!document.querySelector("#lofty_pagination_container li.page-num a");i++)await W(250);o.ready=i*250;await W(1500);o.open=S();
document.querySelector('.isgr__f input[name=first]').value='Kept';var n=[].filter.call(document.querySelectorAll('#lofty_pagination_container li.page-num a'),function(a){return a.textContent.trim()==='2'})[0];if(n){n.click();await W(1500);o.page2=S()}
var x=document.querySelector('.lofty-suggestion-tag i');if(x){x.click();await W(1500);o.chip=S()}
var m=document.querySelector('.lofty-listing-top > span.lofty-map-filter');if(m&&m.offsetHeight){m.click();await W(1500);o.map=S();m.click();await W(1500);o.mapOff=S()}
o.typed=document.querySelector('.isgr__f input[name=first]').value;scrollTo(0,document.body.scrollHeight);await W(400);scrollTo(0,0);await W(600)}catch(e){o.threw=String(e)}o.e=__e;fetch('/done',{method:'POST',body:JSON.stringify(o)})})()})</script>`;
  let h = build().split(O).join('').split(O.split('/').join('\\/')).join(''); Object.keys(idx).sort((a, b) => b.length - a.length).forEach(k => { if (!k.startsWith(O)) h = h.split(k).join('/x/' + idx[k].f).split(k.replace(/&/g, '&amp;')).join('/x/' + idx[k].f); });
  h = h.replace('<head>', '<head>' + TAP); const ct = {}; Object.values(idx).forEach(v => ct['/x/' + v.f] = v.ct);
  require('http').createServer((q, r) => {
    const u = new URL(q.url, 'http://x'); let b = ''; if (process.env.LOG) fs.appendFileSync(process.env.LOG, q.method + ' ' + q.url.slice(0, 120) + '\n'); q.on('data', d => b += d); q.on('end', () => {
      const send = (t, v) => { r.writeHead(200, { 'Content-Type': t }); r.end(v); };
      if (u.pathname === '/done') { fs.writeFileSync(shot || '/tmp/done.json', b); return send('text/plain', 'ok'); }
      if (u.pathname === '/wp-admin/admin-ajax.php') { const p = Object.fromEntries(u.searchParams); Object.assign(p, Object.fromEntries(new URLSearchParams(b))); return setTimeout(() => send('application/json', JSON.stringify(/realTimeListings/.test(p.path) ? answer(p) : { status: { code: 0 }, data: /center.conditions/.test(p.path) ? { configs: CONF } : /options/.test(p.path) ? TY.map(x => ({ label: x, value: x })) : {} })), 200); }
      if (u.pathname.startsWith('/li/')) { const f = LI + u.pathname.slice(3); return fs.existsSync(f) ? send(f.endsWith('css') ? 'text/css' : 'text/javascript', fs.readFileSync(f)) : (r.writeHead(404), r.end()); }
      if (ct[u.pathname]) return send(ct[u.pathname], fs.readFileSync(S + u.pathname.slice(3)));
      const e = idx[O + q.url]; if (e && !/html/.test(e.ct)) return send(e.ct, fs.readFileSync(S + e.f));
      if (/^[/](wi|listing|report)[/]/.test(u.pathname)) return send('text/html; charset=utf-8', h); r.writeHead(404); r.end();
    });
  }).listen(+w); return;
}
(async () => {
  const html = build(), small = +w < 768, errs = [], miss = {};
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: +w, height: +h }, isMobile: small, hasTouch: small, userAgent: small ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' : undefined }), g = await c.newPage();
  g.on('pageerror', e => errs.push(e.message));
  await c.route('**/*', async r => {
    const q = r.request(), u = new URL(q.url());
    if (u.pathname.startsWith('/li/')) { const f = LI + u.pathname.slice(3); return fs.existsSync(f) ? r.fulfill({ path: f, contentType: f.endsWith('css') ? 'text/css' : 'text/javascript' }) : r.abort(); }
    if (u.pathname.startsWith('/full/')) { const t = Date.now(), z = n => new Date(t - n * 864e5).toISOString().slice(0, 10); return process.env.FULL === 'bad' ? r.fulfill({ status: 404, body: '' }) : r.fulfill({ json: { asof: z(0), from: '2023-01-01', rows: Array.from({ length: 400 }, (_, i) => [100000 + i * 500, z(i * 3), i % 7 ? 40 + i % 30 : null, 'hhhlco'[i % 6]]) } }); }
    if (u.pathname === '/wp-admin/admin-ajax.php') {
      const p = Object.fromEntries(u.searchParams); if (q.method() === 'POST') { try { Object.assign(p, Object.fromEntries(new URLSearchParams(q.postData() || ''))); } catch (e) { } }
      if (process.env.DOWN && /realTimeListings/.test(p.path)) return r.fulfill({ status: 500, body: '' }); if (/realTimeListings/.test(p.path)) { await new Promise(s => setTimeout(s, +process.env.SLOW || 250)); return r.fulfill({ json: answer(p) }); }
      if (/center.conditions/.test(p.path)) return r.fulfill({ json: { status: { code: 0 }, data: { configs: CONF } } });
      if (/options/.test(p.path)) return r.fulfill({ json: { status: { code: 0 }, data: TY.map(x => ({ label: x, value: x })) } });
      return r.fulfill({ json: { status: { code: 0 }, data: {} } });
    }
    if (u.origin === O && q.resourceType() === 'document') return r.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
    const e = idx[u.href]; if (e) return r.fulfill({ path: S + e.f, contentType: e.ct, headers: { 'access-control-allow-origin': '*' } });
    miss[u.host] = (miss[u.host] || 0) + 1; return r.abort();
  });
  await g.goto(O + url, { waitUntil: 'load' }); await g.waitForTimeout(3500 + (+process.env.SLOW || 0) * 1.6);
  const out = {}; if (steps) out.steps = await require(path.resolve(steps))(g, asks, state, shot);
  out.state = await g.evaluate(state); await g.screenshot({ path: shot, fullPage: true });
  console.log(JSON.stringify({ ...out, errs: errs.slice(0, 8), asks: asks.map(a => [a.listingType, a.page, a.pageSize, (a.condition || '').slice(0, 90)]).slice(0, 14), miss }, null, 1)); await b.close();
})();
