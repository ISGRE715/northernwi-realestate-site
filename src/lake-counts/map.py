# County map lists (zip codes, lakes, rivers): every home for sale is counted, not the first 300, and a lake with its own page is counted by that page's outline.
# Found 2026-12-29: Sawyer County has 370 for sale since the Northwest Wisconsin MLS came in; Lac Courte Oreilles read 10, its page 12.
# python3 -I lake-sold-counts-map.py <isg-site-17a7367b.min.js> <out folder>
import hashlib, sys
s = open(sys.argv[1], encoding='utf-8').read()
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
r('&listingSort=RELEVANCE&listingType=all-listing&timezone=GMT-0500").then(function(t){return t&&t.data&&t.data.listings||[]}).catch(function(){return[]})};var ue=i.l',
  '&listingSort=RELEVANCE&listingType=all-listing&timezone=GMT-0500").then(function(t){if(!t||!t.data||!Array.isArray(t.data.listings)){throw new Error("feed")}return t.data})};'
  'var isgFeed=function(t,L){return ge(t,L).catch(function(){return ge(t,L)})};'
  'var isgFeedAll=function(){return isgFeed(1).then(function(t){var q=[t.listings],N=Math.min(20,Math.ceil((Number(t.counts)||0)/100));for(var p=2;p<=N;p++){q.push(isgFeed(p).then(function(t){return t.listings}))}return Promise.all(q)}).catch(function(){return[]})};var ue=i.l')
r('var be=i.l.map(function(t,e){return he&&', 'var isgPageRing=function(L){var o=t.WATER_PAGES&&t.WATER_PAGES[e.county+"|"+L],c=o&&t.PLACES&&t.PLACES[o]&&t.PLACES[o].cond,m=c&&c.location&&c.location.mapPath;return m&&m.length>2&&Object.keys(c).length===1?m.map(function(t){return de(+t.lng,+t.lat)}):null};var be=i.l.map(function(t,e){return he&&')
r('Promise.all([ge(1),ge(2),ge(3),i.sup?ge(1,Object.assign({},e.cond,{waterBody:["Lake Superior","Lake Superior Bay","Superior"]})):[]]).then(function(L){var supN=L.pop().length;',
  'Promise.all([isgFeedAll(),i.sup?isgFeed(1,Object.assign({},e.cond,{waterBody:["Lake Superior","Lake Superior Bay","Superior"]})).then(function(t){return Number(t.counts)||t.listings.length}).catch(function(){return 0}):0]).then(function(L){var supN=L[1];L=L[0];be=i.l.map(function(t,e){return isgPageRing(t[0])||be[e]});')
h = hashlib.sha1(s.encode()).hexdigest()[:8]; fn = '%s/isg-site-%s.min.js' % (sys.argv[2], h); open(fn, 'w', encoding='utf-8').write(s); print(fn, len(s))
