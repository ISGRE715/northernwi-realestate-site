# The daily Wisconsin map numbers (zap 386803954 step 5): add Northwest Wisconsin MLS (700) and count a home once.
# python3 -I zap-step5.py <live step code> <isg-site file that starts with ISG_ONCE> <out>
import sys
s = open(sys.argv[1]).read(); t = open(sys.argv[2]).read(); once = t[:t.index('function ISG_GET')]
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
assert once.startswith('window.ISG_ONCE='), once[:40]
r('const ORGS = [983, 821];', 'const ORGS = [983, 821, 700];')
r('const forSale = L =>', 'const once = ' + once[len('window.ISG_ONCE='):].rstrip().rstrip(';') + ';\nconst forSale = L =>')
r('const f = forSale(a.filter(ours));', 'const f = once(forSale(a.filter(ours)));')
r('sy = b.filter(ours).filter(x => {', 'sy = once(b.filter(ours).filter(x => {')
r('ss[x.id] = 1; return now - sdt(x) <= YR; });', 'ss[x.id] = 1; return now - sdt(x) <= YR; }), 1);')
assert s.count('{{') == open(sys.argv[1]).read().count('{{'), 'double brace'
open(sys.argv[3], 'w').write(s); print(len(s))
