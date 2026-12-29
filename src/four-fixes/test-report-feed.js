window.oldS=(function(){var W=window,D=document,nf=window.fetch.bind(window),DAY=864e5,MIN=5,CAP=10,FORM='application/x-www-form-urlencoded; charset=UTF-8',AJAX='/wp-admin/admin-ajax.php?action=lofty_idx_api';function each(o,f){Object.keys(o).forEach(function(k){f(k,o[k])})}
  function at(l) { return Date.parse(String(l.soldDateStr || '').slice(0, 10)); }
  function post(p) { var q = new URLSearchParams(); each(p, function (k, v) { q.set(k, v); }); return nf(AJAX, { method: 'POST', headers: { 'Content-Type': FORM }, body: q.toString(), credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('feed ' + r.status); return r.json(); }); }
  function once(L) {
    var seen = {}, out = [];
    L.forEach(function (l) {
      if (!(Number(l.soldPrice) > 0) || isNaN(at(l)) || (+l.price > 0 && l.soldPrice > 20 * l.price)) return; /* a price typed with three zeros too many: $49,000 lot, "sold" at $25,000,000 */
      var no = parseInt(l.streetAddress, 10) || 0, key = l.soldPrice + '|' + (no || Math.round(l.latitude * 200) + ',' + Math.round(l.longitude * 200)), g = seen[key] = seen[key] || [];
      if (g.some(function (o) { return Math.abs(o - at(l)) <= 14 * DAY; })) return; g.push(at(l)); out.push(l);
    });
    return out;
  }
  function since(L, m) { var f = Date.now() - m * 365.25 / 12 * DAY; return L.filter(function (l) { return at(l) >= f; }); }
  /* newest first, a page at a time: the report's own window first (now), then back to five calendar years for the chart (all) */
  var asked = {};
  function sales(c) {
    var k = JSON.stringify(c), a = asked[k]; if (a) return a;
    a = asked[k] = {}; var raw = [], stop = Date.UTC(new Date().getFullYear() - 4, 0, 1), told = 0, tell, no;
    a.now = new Promise(function (y, n) { tell = y; no = n; });
    function window_(L, from) {
      var m = [12, 24, 36].filter(function (x) { return since(L, x).length >= MIN; })[0] || 36, S = since(L, m);
      return { S: S, months: m, short: from > Date.now() - m * 365.25 / 12 * DAY ? from : 0 };
    }
    /* one page after another took about 14 seconds to reach the charts (seen live 2026-12-28): the first page's dates say about how many are needed, so up to four more are asked for together */
    var got = {};
    function get(p) { return got[p] || (got[p] = post({ action: 'lofty_idx_api', path: '/search/realTimeListings', condition: k, pageSize: '100', page: String(p), currPage: String(p), listingSort: 'SOLD_DATE_L_DESC', listingType: 'sold-listing', timezone: 'GMT-0600' })); }
    function ahead(last) { var n = Math.min(5, CAP, Math.ceil((Date.now() - stop) / Math.max(DAY, Date.now() - last))), i; for (i = 2; i <= n; i++) get(i).catch(function () { }); }
    function go(p) {
      return get(p).then(function (j) {
        if (!j.data) throw new Error('feed empty');
        var L = j.data.listings || []; raw = raw.concat(L); L.forEach(function (h) { h.mlsOrg = h.mlsOrg || { id: h.mlsOrgId }; });
        var last = L.length ? at(L[L.length - 1]) : 0, end = L.length < 100, from = end ? 0 : last, over = end || p >= CAP, u = once(raw);
        if (!told && (over || (last < Date.now() - 366 * DAY && since(u, 12).length >= MIN) || last < Date.now() - 1097 * DAY)) { told = 1; tell(window_(u, from)); }
        if (p === 1 && !over && last >= stop) ahead(last);
        return over || last < stop ? { L: u, from: from } : go(p + 1);
      });
    }
    a.all = go(1); a.all.catch(function (e) { delete asked[k]; no(e); }); a.now.catch(function () { });
    return a;
  }

return sales})();window.newS=(function(){var W=window,D=document,nf=window.fetch.bind(window),DAY=864e5,MIN=5,CAP=10,FORM='application/x-www-form-urlencoded; charset=UTF-8',AJAX='/wp-admin/admin-ajax.php?action=lofty_idx_api';function each(o,f){Object.keys(o).forEach(function(k){f(k,o[k])})}
  function at(l) { return Date.parse(String(l.soldDateStr || '').slice(0, 10)); }
  function post(p) { var q = new URLSearchParams(); each(p, function (k, v) { q.set(k, v); }); return nf(AJAX, { method: 'POST', headers: { 'Content-Type': FORM }, body: q.toString(), credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('feed ' + r.status); return r.json(); }); }
  function once(L) {
    var seen = {}, out = [];
    L.forEach(function (l) {
      if (!(Number(l.soldPrice) > 0) || isNaN(at(l)) || (+l.price > 0 && l.soldPrice > 20 * l.price)) return; /* a price typed with three zeros too many: $49,000 lot, "sold" at $25,000,000 */
      var no = parseInt(l.streetAddress, 10) || 0, key = l.soldPrice + '|' + (no || Math.round(l.latitude * 200) + ',' + Math.round(l.longitude * 200)), g = seen[key] = seen[key] || [];
      if (g.some(function (o) { return Math.abs(o - at(l)) <= 14 * DAY; })) return; g.push(at(l)); out.push(l);
    });
    return out;
  }
  function since(L, m) { var f = Date.now() - m * 365.25 / 12 * DAY; return L.filter(function (l) { return at(l) >= f; }); }
  /* newest first, a page at a time: the report's own window first (now), then back to five calendar years for the chart (all) */
  var asked = {};
  function sales(c) {
    var k = JSON.stringify(c), a = asked[k]; if (a) return a;
    a = asked[k] = {}; var raw = [], stop = Date.UTC(new Date().getFullYear() - 4, 0, 1), told = 0, tell, no;
    a.now = new Promise(function (y, n) { tell = y; no = n; });
    /* where the feed stops short, only the stretch it covers whole is counted: our own older sales come first in it and would tilt every figure */
    function whole(L, from) { return from ? L.filter(function (l) { return at(l) >= from; }) : L; }
    function window_(L, from) {
      L = whole(L, from);
      var m = [12, 24, 36].filter(function (x) { return since(L, x).length >= MIN; })[0] || 36, S = since(L, m);
      return { S: S, months: m, short: from > Date.now() - m * 365.25 / 12 * DAY ? from : 0 };
    }
    /* one page after another took about 14 seconds to reach the charts (seen live 2026-12-28): the first page's dates say about how many are needed, so up to four more are asked for together */
    var got = {};
    function get(p) { return got[p] || (got[p] = post({ action: 'lofty_idx_api', path: '/search/realTimeListings', condition: k, pageSize: '100', page: String(p), currPage: String(p), listingSort: 'SOLD_DATE_L_DESC', listingType: 'sold-listing', timezone: 'GMT-0600' })); }
    function ahead(last, p) { var n = Math.min(p + 4, CAP, p - 1 + Math.ceil((Date.now() - stop) / Math.max(DAY, Date.now() - last))), i; for (i = p + 1; i <= n; i++) get(i).catch(function () { }); }
    /* the feed puts our own sales first, newest to oldest, and only then everyone else's, newest to oldest. Until the dates jump back up, an old date may only be the end
       of ours: a search with 100 or more of them on its first page (all of Wisconsin) stopped there and read 42 sales (2026-12-29). So the next page is looked at first */
    var past = 0;
    function jump(L, d) { return L.some(function (l) { var t = at(l), up = d && t > d + DAY; if (!isNaN(t)) d = t; return up; }); }
    function go(p, was) {
      return get(p).then(function (j) {
        if (!j.data) throw new Error('feed empty');
        var L = j.data.listings || []; if (!L.__in) { L.__in = 1; raw = raw.concat(L); } L.forEach(function (h) { h.mlsOrg = h.mlsOrg || { id: h.mlsOrgId }; });
        var last = L.length ? at(L[L.length - 1]) : 0, end = L.length < 100, from = end ? 0 : last, over = end || p >= CAP, u = once(raw);
        var up = !past && jump(L, was); if (up) past = 1;
        if (!past && !over && last < Date.now() - 366 * DAY) return get(p + 1).then(function (n) { if (jump((n.data || {}).listings || [], last)) return go(p + 1, last); past = 1; return go(p, was); });
        if (!told && (over || (last < Date.now() - 366 * DAY && since(u, 12).length >= MIN) || last < Date.now() - 1097 * DAY)) { told = 1; tell(window_(u, from)); }
        if ((p === 1 || up) && !over && last >= stop) ahead(last, p);
        return over || last < stop ? { L: whole(u, from), from: from } : go(p + 1, last);
      });
    }
    a.all = go(1); a.all.catch(function (e) { delete asked[k]; no(e); }); a.now.catch(function () { });
    return a;
  }

return sales})();
var med=function(v){v.sort(function(a,b){return a-b});return v[v.length>>1]};
async function T(n,c){var o={};for(var k of ['oldS','newS']){var t=Date.now(),a=window[k](c),r=await a.now,z=await a.all,sd=r.S.map(function(l){return l.soldDateStr.slice(0,10)}).sort();o[k]={sold:r.S.length,months:r.months,since:r.short&&new Date(r.short).toISOString().slice(0,10),first:sd[0],med:med(r.S.map(function(l){return +l.soldPrice})),all:z.L.length,ms:Date.now()-t}}return n+': '+JSON.stringify(o)}
var R=[];R.push(await T('WI',{}));R.push(await T('Superior',{location:{city:['Superior, WI']}}));R.push(await T('Ashland',{location:{city:['Ashland, WI'],zipCode:['54806']}}));R.push(await T('AshCo',{location:{county:['Ashland, WI']}}));R.join(String.fromCharCode(10))