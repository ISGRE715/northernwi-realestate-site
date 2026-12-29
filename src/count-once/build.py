# python3 -I build.py <isg-site-b2e0ee29.min.js> <isg-water-d48412be.min.js> <out folder>   (reads match.js and once.js beside it)
import hashlib, os, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__))
m = open(D + '/match.js').read() if os.path.exists(D + '/match.js') else open(D + '/../listing-dup/match.js').read()
once = open(D + '/once.js').read().replace('//MATCH', m)
open('/tmp/once-full.js', 'w').write(once)
once = subprocess.run(['node', '/root/.npm/_npx/ce069792d930b475/node_modules/terser/bin/terser', '/tmp/once-full.js', '-c', '-m'], check=True, capture_output=True, text=True).stdout.strip()
assert '\\' not in once, 'backslash'
if not once.endswith(';'): once += ';'
s = open(sys.argv[1], encoding='utf-8').read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
r('g.push(at(t));return true});return{data:{listings:all}}', 'g.push(at(t));return true});if(!sold){all=ISG_ONCE(all)}return{data:{listings:all}}')
r('var n=i.r.map(function(){return 0}),a=i.l.map(function(){return 0}),r={},o={};L.forEach(', 'L=[ISG_ONCE([].concat.apply([],L))];var n=i.r.map(function(){return 0}),a=i.l.map(function(){return 0}),r={},o={};L.forEach(')
r('function St(t,e,L){L=L||', 'function St(t,e,L){var isgSold=!!L;L=L||')
r('var i=t.filter(L[2]).length;return\'<button type="button" class="isg-fstoggle"', 'var i=ISG_ONCE(t.filter(L[2]),isgSold).length;return\'<button type="button" class="isg-fstoggle"')
r('var d=a.filter(function(t){return Date.now()-c(t)<=365*864e5});var p=d.length?d:a;', 'var d=ISG_ONCE(a.filter(function(t){return Date.now()-c(t)<=365*864e5}),1);var p=d.length?d:a;')
r('else{var h=L.u?a.filter(function(t){return _t(t)==="u"}).length:0,M=a.length-h;var v=a.map(', 'else{var isgO=ISG_ONCE(a);var h=L.u?isgO.filter(function(t){return _t(t)==="u"}).length:0,M=isgO.length-h;var v=isgO.map(')
r('y=a.filter(function(t){return t.mlsListDateL&&b-t.mlsListDateL<=90*86400}).length;var w=', 'y=isgO.filter(function(t){return t.mlsListDateL&&b-t.mlsListDateL<=90*86400}).length;var w=')
r('var e=Zt(n);var L=function(t){return mt.filter(', 'var e=ISG_ONCE(Zt(n));var L=function(t){return mt.filter(')
r('i[t.id]=1;return St-It(t)<=kt});', 'i[t.id]=1;return St-It(t)<=kt});l=ISG_ONCE(l,1);')
s = once + s
h = hashlib.sha1(s.encode()).hexdigest()[:8]; f = '%s/isg-site-%s.min.js' % (sys.argv[3], h); open(f, 'w', encoding='utf-8').write(s); print(f, len(s))
s = open(sys.argv[2], encoding='utf-8').read()
r('e.fs=t?t.list.filter(function(t){return o(e,t)}).length:null', 'e.fs=t?isgL.filter(function(t){return o(e,t)}).length:null')
r('e.forEach(function(e){e.fs=t?', 'var isgL=t?window.ISG_ONCE?window.ISG_ONCE(t.list):t.list:null;e.forEach(function(e){e.fs=t?')
r('(i&&i.list||[]).forEach(function(e){var t=g(e);if(t){t.fs++;', 'var isgOn={};(window.ISG_ONCE&&i&&i.list?window.ISG_ONCE(i.list):i&&i.list||[]).forEach(function(e){isgOn[e.id]=1});(i&&i.list||[]).forEach(function(e){var t=g(e);if(t){if(isgOn[e.id]){t.fs++}')
h = hashlib.md5(s.encode()).hexdigest()[:8]; f = '%s/isg-water-%s.min.js' % (sys.argv[3], h); open(f, 'w', encoding='utf-8').write(s); print(f, len(s))
