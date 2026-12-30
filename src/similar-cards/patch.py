"""Similar homes row on listing pages: our cards on every feed (Alex 2026-12-29, "These are not our regular cards?").
Northwest Wisconsin MLS homes (feed 700, on the site since 2026-12-29) carry the property type "Other Types"; a search for that
finds nothing, so the plugin's stock cards stayed. The home's real type is read by asking the search which type holds its MLS number.
Run: python3 src/similar-cards/patch.py js/isg-listing-detail-e6bc5ad8.min.js  (writes js/isg-listing-detail-{hash}.min.js)"""
import sys, hashlib
s = open(sys.argv[1], encoding='utf-8').read()

def one(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)

# no endless retries when a search comes back empty
one('if(!a||!l)return;e.__isgSim=1;', 'if(!a||!l||e.__isgTry>3)return;e.__isgSim=1;e.__isgTry=(e.__isgTry||0)+1;')
# a home outside Wisconsin searches its own state
one('var a=(i.textContent.split(",")[1]||"").trim().split(" ")[1]||"";',
    'var Z=(i.textContent.split(",")[1]||"").trim().split(" "),a=Z[1]||"",ST=Z[0]||"WI";')
one('[c+", WI"]},propertyType:[l]}', '[c+", "+ST]},propertyType:[l]}')
# the search can also ask for sold homes, to look up this one
one('function f(e){return fetch(', 'function f(e,T){return fetch(')
one('&listingSort=RELEVANCE&listingType=all-listing",{credentials:"same-origin"}).then(function(e){return e.json()}).then(function(e){return e&&e.data&&e.data.listings||[]}).catch(function(){return[]})}function k(e)',
    '&listingSort=RELEVANCE&listingType="+(T||"all-listing"),{credentials:"same-origin"}).then(function(e){return e.json()}).then(function(e){return e&&e.data&&e.data.listings||[]}).catch(function(){return[]})}function k(e)')
TYPE = '''function R(){if(!/^other( types?)?$/i.test(l))return Promise.resolve();var A=["Single Family Home","Vacant Land","Condo","Townhouse","Multi-Family","Commercial"],B=(o["sub type"]||o["property sub-type"]||"").toLowerCase(),I=o["mls listing id"]||"",D=parseInt(o["bedrooms"],10)>0;var G=/condo/.test(B)?A[2]:/townh/.test(B)?A[3]:/plex|multi|apartment/.test(B)?A[4]:/single|mobile|manufactured/.test(B)?A[0]:/land|acreage/.test(B)?A[1]:/commercial|industrial|office|business/.test(B)?A[5]:D?A[0]:A[1];function Q(e){return f({mlsListingId:[I],propertyType:[e]},/sold-listing/.test(location.pathname)?"sold-listing":"").then(function(t){return t.some(function(e){return String(e.id)===u})?e:""})}return(I?Q(G):Promise.resolve("")).then(function(e){if(e||!I)return e;return Promise.all(A.filter(function(e){return e!==G}).map(Q)).then(function(e){return e.filter(Boolean)[0]})}).then(function(e){l=e||G})}'''
one('var M=K(k(', TYPE + 'var M,N=k(')
one('||[])[1]),s);function P(e)', '||[])[1]);function P(e)')
one('f({location:{zipCode:[a]},propertyType:[l]}).then(function(e){if(!c||P(e).length>=6)return e;',
    'R().then(function(){M=K(N,s);return f({location:{zipCode:[a]},propertyType:[l]})}).then(function(e){if(!c||P(e).length>=6)return e;')
# nothing of its type in the county: the county's nearest prices, still in our cards
one('.then(function(t){return e.concat(t)})}).then(function(n){n=P(n);',
    '.then(function(t){t=e.concat(t);return P(t).length?t:f({location:{county:[c+", "+ST]}})})}).then(function(n){n=P(n);')
h = hashlib.sha256(s.encode()).hexdigest()[:8]
p = 'js/isg-listing-detail-%s.min.js' % h
open(p, 'w', encoding='utf-8', newline='').write(s)
print(p)
