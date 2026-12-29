# Lakes & Rivers table and town rows: sold homes read back a whole year, not up to the first older sale.
# Found 2026-12-29: the feed's first 100 are mixed, so one sale over a year old in them ended the read (Round Lake 5 sold, really 19).
# python3 -I lake-sold-counts.py <isg-water-75ad291a.min.js> <out folder>
import hashlib, sys
s = open(sys.argv[1], encoding='utf-8').read()
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
i = s.index('return Promise.resolve(a&&n[a]?n[a]:d(1)).then(function(e){var t=e&&e.data||{}')
j = s.index('}var ue={};', i)
new = '''var K=i+s,M=n.__isgLe=n.__isgLe||{};if(M[K]){return M[K]}
var sold=i==="sold-listing",cap=Math.max(r,sold?25:20),yr=Date.now()-365.25*864e5,at=function(t){return Date.parse(String(t.soldDateStr||"").slice(0,10))};
var ok=function(e){return e&&e.data&&Array.isArray(e.data.listings)?e.data:null},get=function(p){return d(p).then(function(e){return ok(e)||d(p).then(ok)})};
return M[K]=Promise.resolve(a&&n[a]?n[a]:d(1)).then(function(e){return ok(e)||get(1)}).then(function(t){if(!t){delete M[K];return null}
var all=t.listings.slice(),max=Number(t.totalPage)||Math.ceil((Number(t.counts)||0)/100)||1,to=Math.min(max,cap),bad=0,old=0;
var go=function(p){if(p>to||old||bad){return Promise.resolve()}var q=[];for(var k=p;k<=to&&k<p+4;k++){q.push(get(k))}
return Promise.all(q).then(function(P){P.forEach(function(L){if(!L){bad=1;return}all=all.concat(L.listings);if(sold&&L.listings.length&&L.listings.every(function(t){return at(t)<yr})){old=1}});return go(p+4)})};
return go(2).then(function(){if(bad){delete M[K]}var ids={},seen={};all=all.filter(function(t){if(ids[t.id]){return false}ids[t.id]=1;if(!sold){return true}
if(!(Number(t.soldPrice)>0)||isNaN(at(t))||+t.price>0&&t.soldPrice>20*t.price){return false}
var no=parseInt(t.streetAddress,10)||0,k=t.soldPrice+"|"+(no||Math.round(t.latitude*200)+","+Math.round(t.longitude*200)),g=seen[k]=seen[k]||[];if(g.some(function(o){return Math.abs(o-at(t))<=14*864e5})){return false}g.push(at(t));return true});
return{list:all,complete:!bad&&(old||max<=cap)}})})'''.replace('\n', '')
s = s[:i] + new + s[j:]
# share the pages the numbers row already asked for (same addresses, same store)
r(',{credentials:"same-origin"}).then(function(e){return e.json()}).catch(function(){return null})};var K=', ';return(G[u]||(G[u]=fetch(u,{credentials:"same-origin"}).then(function(t){if(!t.ok){delete G[u]}return t.text()}),G[u].catch(function(){delete G[u]}),G[u])).then(function(t){return JSON.parse(t)}).catch(function(){delete G[u];return null})};var K=')
r('var d=function(e){return fetch("/wp-admin/admin-ajax.php?action=lofty_idx_api&path="+encodeURIComponent("/search/realTimeListings")+"&condition="+encodeURIComponent(s)', 'var G=window.__isgGets=window.__isgGets||{};var d=function(e){var u="/wp-admin/admin-ajax.php?action=lofty_idx_api&path="+encodeURIComponent("/search/realTimeListings")+"&condition="+encodeURIComponent(s)')
# a for-sale count from an unfinished read is not shown
r('fe(r,a,o);r=i(r.filter', 'a=a&&a.complete?a:null;fe(r,a,o);r=i(r.filter')
h = hashlib.md5(s.encode()).hexdigest()[:8]; fn = '%s/isg-water-%s.min.js' % (sys.argv[2], h); open(fn, 'w', encoding='utf-8').write(s); print(fn, len(s))
