# The daily Wisconsin map numbers (zap 386803954 step 5): leave out the mobile homes the MLS files as houses, as the site does.
# NOT PUBLISHED: waits on Alex's yes. python3 -I zap-step5-mobile.py <live step code> <isg-hidden-homes.js> <out>
import sys, re
s = open(sys.argv[1]).read(); ids = re.search(r"var MADE=('[0-9,]+')", open(sys.argv[2]).read()).group(1)
a = "  function mobile(l){return "
assert s.count(a) == 1
s = s.replace(a, "  var MADE=" + ids + ".split(',');\n  function mobile(l){return MADE.indexOf(String(l.id))>=0||")
open(sys.argv[3], 'w').write(s); print(len(ids.split(',')), 'ids', len(s))
