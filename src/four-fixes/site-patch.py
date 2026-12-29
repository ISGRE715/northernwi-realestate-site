import hashlib
s=open('/tmp/site.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r('var g=c.map(function(t){return t.daysOnList}).filter(function(t){return t>=0});if(g.length){d.push(["Days to sell"',
  'var g=c.filter(function(t){return Number(t.mlsListDateL)>0}).map(function(t){return Math.round((Date.parse(String(t.soldDateStr).slice(0,10))-t.mlsListDateL*1e3)/864e5)}).filter(function(t){return t>=0});if(g.length){d.push(["Days to sell"')
# homes placed far from the rest never decide a map's view
r('var a=new L.LngLatBounds;var s={};var l=[],d=function(){return true}',
  'var isgFar=function(k){var v=i.map(function(t){return Number(t[k])}).filter(function(t){return isFinite(t)&&t}).sort(function(t,e){return t-e}),q=function(f){return v[Math.floor((v.length-1)*f)]},o=Math.max((q(.9)-q(.1))*1.5,.15);return v.length<10?function(){return false}:function(t){return t<q(.1)-o||t>q(.9)+o}},isgFx=isgFar("longitude"),isgFy=isgFar("latitude");var a=new L.LngLatBounds;var s={};var l=[],d=function(){return true}')
r('g.__ll=[p,d];l.push(g);a.extend([p,d])})','g.__ll=[p,d];g.__far=isgFx(p)||isgFy(d);l.push(g);if(!g.__far)a.extend([p,d])})')
r('if(L){e.extend(t.__ll);i=true}});if(!t||!p)return;','if(L&&!t.__far){e.extend(t.__ll);i=true}});if(!t||!p)return;')
h=hashlib.sha1(s.encode()).hexdigest()[:8];fn='/tmp/isg-site-%s.min.js'%h;open(fn,'w').write(s);print(fn)
t=open('/tmp/rpt.js').read()
def q(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a); t=t.replace(a,b)
q("    function window_(L, from) {\n","    /* where the feed stops short, only the stretch it covers whole is counted: our own older sales come first in it and would tilt every figure */\n    function whole(L, from) { return from ? L.filter(function (l) { return at(l) >= from; }) : L; }\n    function window_(L, from) {\n      L = whole(L, from);\n")
q("function ahead(last) { var n = Math.min(5, CAP, Math.ceil((Date.now() - stop) / Math.max(DAY, Date.now() - last))), i; for (i = 2; i <= n; i++) get(i).catch(function () { }); }",
  "function ahead(last, p) { var n = Math.min(p + 4, CAP, p - 1 + Math.ceil((Date.now() - stop) / Math.max(DAY, Date.now() - last))), i; for (i = p + 1; i <= n; i++) get(i).catch(function () { }); }\n    /* the feed puts our own sales first, newest to oldest, and only then everyone else's, newest to oldest. Until the dates jump back up, an old date may only be the end\n       of ours: a search with 100 or more of them on its first page (all of Wisconsin) stopped there and read 42 sales (2026-12-29). So the next page is looked at first */\n    var past = 0;\n    function jump(L, d) { return L.some(function (l) { var t = at(l), up = d && t > d + DAY; if (!isNaN(t)) d = t; return up; }); }")
q("    function go(p) {\n      return get(p).then(function (j) {","    function go(p, was) {\n      return get(p).then(function (j) {")
q("        if (!told && (over","        var up = !past && jump(L, was); if (up) past = 1;\n        if (!past && !over && last < Date.now() - 366 * DAY) return get(p + 1).then(function (n) { if (jump((n.data || {}).listings || [], last)) return go(p + 1, last); past = 1; return go(p, was); });\n        if (!told && (over")
q("if (p === 1 && !over && last >= stop) ahead(last);","if ((p === 1 || up) && !over && last >= stop) ahead(last, p);")
q("return over || last < stop ? { L: u, from: from } : go(p + 1);","return over || last < stop ? { L: whole(u, from), from: from } : go(p + 1, last);")
open('/tmp/isg-rpt.js','w').write(t)
