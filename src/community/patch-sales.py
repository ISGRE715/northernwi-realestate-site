# Two sales counted as one, and one counted as two (2026-12-29: Lakewoods' page said 20, its lot maps 22; Bolder Pointe 17 and 16).
# Two deeds for two units of a building in the same days are two sales. A listed sale and a deed at one price in the same days, put on
# neighboring lots by their two sources, are one. Patches the live built file and the sources: python3 src/community/patch-sales.py LIVE_FILE
import sys,os
sys.path.insert(0,os.path.dirname(__file__)); from importlib import import_module; import hashlib
patch=import_module('patch-survey').patch
A=("return days <= 10 || days < 75 &&","return !(s.deed && s.unit !== q[3]) && (days <= 10 || days < 75 &&")
A2=("(q[2] > 1 && s.price <= q[1])); })[0];","(q[2] > 1 && s.price <= q[1]))); })[0];")
B=("    sales.sort(function (a, b) { return a.on < b.on ? 1 : -1; });\n    var out = [], n = sales.length",
"    sales = sales.filter(function (s) { return s.id || !sales.some(function (q) { return q.id && q.price === s.price && Math.abs(new Date(q.on) - new Date(s.on)) <= 10 * 864e5; }); });\n    sales.sort(function (a, b) { return a.on < b.on ? 1 : -1; });\n    var out = [], n = sales.length")
t=patch(open(sys.argv[1]).read(),[A,A2,B]); f='js/isg-community-'+hashlib.sha256(t.encode()).hexdigest()[:8]+'.js'; open(f,'w').write(t); print(f,len(t))
for p,q in (('src/community/community-map.js',[A,A2]),('src/community/loader.js',[B])):
    s=open(p).read()
    if q[0][1] not in s: open(p,'w').write(patch(s,q))
