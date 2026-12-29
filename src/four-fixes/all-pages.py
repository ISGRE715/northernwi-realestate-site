# The numbers row, the for-sale lists and the sold list on area pages read past the feed's first 100 homes.
# Found 2026-12-29, when Northwest Wisconsin MLS homes came in: the city of Hayward page said 96 sold and 100 for sale; the feed had 383 and 213.
# Run on js/isg-site-73a718a5.min.js: python3 -I all-pages.py <in> <out folder>
import hashlib, sys
s = open(sys.argv[1]).read()
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
HELP = r'''function ISG_WHOLE(p,key,sold){return Promise.resolve(p).then(function(t){var D=t&&t.data;if(!D||!Array.isArray(D.listings)){return t}
var type=sold?"sold-listing":"all-listing",max=Math.min(Math.ceil((Number(D.counts)||0)/100),sold?25:10),all=D.listings.slice(),yr=Date.now()-365.25*864e5;
var at=function(t){return Date.parse(String(t.soldDateStr||"").slice(0,10))};
var one=function(n){return ISG_GET("/wp-admin/admin-ajax.php?action=lofty_idx_api&path="+encodeURIComponent("/search/realTimeListings")+"&condition="+encodeURIComponent(key.slice(type.length))+"&pageSize=100&page="+n+"&currPage="+n+"&listingSort=RELEVANCE&listingType="+type+"&timezone=GMT-0500").then(function(t){if(!t||!t.data||!Array.isArray(t.data.listings)){throw new Error("feed")}return t.data.listings})};
var get=function(n){return one(n).catch(function(){return one(n)})};
var last=function(L){for(var k=L.length;k--;){var d=at(L[k]);if(!isNaN(d)){return d}}return 0};
var go=function(p,d){if(p>=max||sold&&d<yr){return}
var to=sold?Math.min(max,p+5,Math.max(p+1,Math.ceil(p*(Date.now()-yr)/Math.max(864e5,Date.now()-d)))):max,q=[];for(var n=p+1;n<=to;n++){q.push(get(n))}
return Promise.all(q).then(function(P){P.forEach(function(L){all=all.concat(L)});return go(to,last(P[P.length-1]))})};
return Promise.resolve(go(1,last(all))).then(function(){var ids={},seen={};all=all.filter(function(t){if(ids[t.id]){return false}ids[t.id]=1;if(!sold){return true}
if(!(Number(t.soldPrice)>0)||isNaN(at(t))||+t.price>0&&t.soldPrice>20*t.price){return false}
var no=parseInt(t.streetAddress,10)||0,k=t.soldPrice+"|"+(no||Math.round(t.latitude*200)+","+Math.round(t.longitude*200)),g=seen[k]=seen[k]||[];if(g.some(function(o){return Math.abs(o-at(t))<=14*864e5})){return false}g.push(at(t));return true});
return{data:{listings:all}}})})}'''.replace('\n', '')
r('function ISG_NEAR(el,f){', HELP + 'function ISG_NEAR(el,f){')
r('Promise.all([Promise.resolve(n[a]),Promise.resolve(n[r])]).then(function(t){var L=function(t){return t&&t.data&&Array.isArray(t.data.listings)',
  'Promise.all([ISG_WHOLE(n[a],a,0),ISG_WHOLE(n[r],r,1)]).then(function(t){var L=function(t){return t&&t.data&&Array.isArray(t.data.listings)')
# homes we keep off the site come out of a page before it is counted, so a full page can hold 98: go by the feed's own count, never by the page's length
assert s.count('if(e.length<100){return t}var L=function(t){return ISG_GET(') == 2
s = s.replace('if(e.length<100){return t}var L=function(t){return ISG_GET(', 'var N=Number(t&&t.data&&t.data.counts)||e.length;if(N<=100){return t}var L=function(t){return ISG_GET(')
r('return t.length===100&&n<=25&&Date.now()-e<=365*864e5?a()', 'return(n-1)*100<N&&n<=25&&Date.now()-e<=365*864e5?a()')
r('return t.length===100&&n<=5?a():{data:{listings:i}}', 'return(n-1)*100<N&&n<=5?a():{data:{listings:i}}')
h = hashlib.sha1(s.encode()).hexdigest()[:8]; fn = '%s/isg-site-%s.min.js' % (sys.argv[2], h); open(fn, 'w').write(s); print(fn, len(s))
