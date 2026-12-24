/* node test.js [build]: made-up homes through ISG_ONE, and the search page part in a real browser page. */
var fs = require('fs'), path = require('path'), assert = require('assert');
var src = ['match.js', 'one.js'].map(function (f) { return fs.readFileSync(path.join(__dirname, f), 'utf8'); }).join('\n');
var ONE = new Function(src + ';return ISG_ONE')();
var n = 100;
function home(o) { return Object.assign({ id: ++n, mlsOrgId: 983, streetAddress: '100 Lake St', zipCode: '54806', price: 200000, lotSize: 20000, sqft: 1500, bedrooms: 3, bathrooms: 2, propertyType: 'Single Family Home', listingStatus: 'Active', agentName: 'A', previewPicture: 'x', latitude: 46.5, longitude: -90.8 }, o); }
function ids(l) { return l.map(function (x) { return x.id; }); }
var T = {
  'two MLSs, one home, keeps one': function () { var a = home(), b = home({ mlsOrgId: 821, streetAddress: '100 Lake Street' }); assert.deepEqual(ids(ONE([b, a])), [a.id]); },
  'same copy whatever the order': function () { var a = home(), b = home({ mlsOrgId: 821 }); assert.deepEqual(ids(ONE([a, b])), ids(ONE([b, a]))); },
  'ours stays': function () { var a = home({ previewPicture: 'x' }), b = home({ mlsOrgId: 821, agentId: 'ADEMPSEY', previewPicture: '' }); assert.deepEqual(ids(ONE([a, b])), [b.id]); },
  'nonmember copy goes': function () { var a = home({ agentName: 'Nonmember NONMEMBER' }), b = home({ mlsOrgId: 821 }); assert.deepEqual(ids(ONE([a, b])), [b.id]); },
  'under contract copy stays': function () { var a = home(), b = home({ mlsOrgId: 821, listingStatus: 'Contingent' }); assert.deepEqual(ids(ONE([a, b])), [b.id]); },
  'different units stay two': function () { assert.equal(ONE([home({ streetAddress: '100 Lake St Unit 1' }), home({ mlsOrgId: 821, streetAddress: '100 Lake St Unit 2' })]).length, 2); },
  'different numbers stay two': function () { assert.equal(ONE([home(), home({ mlsOrgId: 821, streetAddress: '102 Lake St' })]).length, 2); },
  'east and west stay two': function () { assert.equal(ONE([home({ streetAddress: '100 E Lake St' }), home({ mlsOrgId: 821, streetAddress: '100 W Lake St' })]).length, 2); },
  'far apart prices stay two': function () { assert.equal(ONE([home(), home({ mlsOrgId: 821, price: 300000 })]).length, 2); },
  'bare lots that could be either stay': function () { var L = { propertyType: 'Vacant Land', sqft: -1, streetAddress: 'TBD Lake Rd', price: 50000 }; assert.equal(ONE([home(L), home(L), home(Object.assign({ mlsOrgId: 821 }, L))]).length, 3); },
  'sold twice in a year stays two': function () { var s = { listingStatus: 'Sold', soldPrice: 200000 }; assert.equal(ONE([home(Object.assign({ soldDateStr: '2026-02-01 00:00:00' }, s)), home(Object.assign({ mlsOrgId: 821, soldDateStr: '2026-10-01 00:00:00' }, s))]).length, 2); },
  'one sale in two MLSs is one': function () { var s = { listingStatus: 'Sold', soldPrice: 200000 }; assert.equal(ONE([home(Object.assign({ soldDateStr: '2026-02-01 00:00:00' }, s)), home(Object.assign({ mlsOrgId: 821, soldDateStr: '2026-02-03 00:00:00' }, s))]).length, 1); },
  'sold and for sale stay two': function () { assert.equal(ONE([home({ listingStatus: 'Sold', soldPrice: 200000, soldDateStr: '2026-02-01' }), home({ mlsOrgId: 821 })]).length, 2); },
  'order kept, values untouched': function () { var l = [home({ streetAddress: '1 A St' }), home({ streetAddress: '2 A St' }), home({ mlsOrgId: 821, streetAddress: '1 A St' }), home({ streetAddress: '3 A St' })], was = JSON.stringify(l); assert.deepEqual(ids(ONE(l)), [l[0].id, l[1].id, l[3].id]); assert.equal(JSON.stringify(l), was); },
  'junk does not break it': function () { var l = [{}, { id: 1 }, null]; assert.equal(ONE(l).length, 3); assert.deepEqual(ONE([]), []); },
  '2,500 homes under half a second': function () { var l = []; for (var i = 0; i < 1250; i++) { var o = { streetAddress: (i + 1) + ' Oak St', price: 100000 + i * 300, zipCode: String(54800 + i % 12) }; l.push(home(o), home(Object.assign({ mlsOrgId: 821 }, o))); } var t = Date.now(); assert.equal(ONE(l).length, 1250); t = Date.now() - t; console.log('   ' + t + ' ms'); assert(t < 500); }
};
var bad = 0; Object.keys(T).forEach(function (k) { try { T[k](); console.log('ok   ' + k); } catch (e) { bad++; console.log('FAIL ' + k + ': ' + e.message.split('\n')[0]); } });

async function page() {
  var file = process.argv[2]; if (!file) return;
  var b = await require('playwright').chromium.launch(), p = await b.newPage();
  await p.route('**/*', function (r) { r.fulfill({ contentType: 'text/html', body: '<html><head></head><body><div class="r"></div></body></html>' }); });
  await p.goto('https://example.test/listing/?condition=%7B%7D');
  await p.addScriptTag({ content: fs.readFileSync(file, 'utf8') });
  var a = home(), a2 = home({ mlsOrgId: 821 }), c = home({ streetAddress: '7 Elm Rd' }), d = home({ streetAddress: '9 Elm Rd' }), c2 = home({ mlsOrgId: 821, streetAddress: '7 Elm Road', agentId: 'ADEMPSEY' });
  var show = function (list) { return p.evaluate(function (list) { window.__ISG_LST = window.__ISG_LST || {}; list.forEach(function (l) { window.__ISG_LST[l.id] = l; }); document.querySelector('.r').innerHTML = list.map(function (l) { return '<div class="lofty-house-item"><a href="/listing-detail/' + l.id + '/x">x</a></div>'; }).join(''); return new Promise(function (ok) { setTimeout(function () { ok([].filter.call(document.querySelectorAll('.lofty-house-item'), function (e) { return getComputedStyle(e).display !== 'none'; }).map(function (e) { return Number(e.textContent && e.querySelector('a').getAttribute('href').match(/[0-9]+/)[0]); })); }, 300); }); }, list); };
  var eq = function (name, got, want) { try { assert.deepEqual(got, want); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + ': ' + JSON.stringify(got) + ' want ' + JSON.stringify(want)); } };
  eq('search page: copy on the same page goes', await show([a, a2, c]), [a.id, c.id]);
  eq('search page: copy on the next page goes', await show([d, c2]), [d.id]);
  eq('search page: back to page one is unchanged', await show([a, a2, c]), [a.id, c.id]);
  await p.evaluate(function () { history.pushState(0, '', '/listing/?condition=%7B%22x%22%3A1%7D'); });
  eq('search page: a new search starts over', await show([d, c2]), [d.id, c2.id]);
  await b.close();
}
page().then(function () { console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0); });
