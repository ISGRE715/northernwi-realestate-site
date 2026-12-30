# The daily Wisconsin map numbers (zap 386803954 step 5): homes the MLS files as houses but types as manufactured count as mobile homes,
# read from the same file the site uses (stats/home-types.json). No list in the code.
# NOT PUBLISHED: waits on Alex's yes naming the zap. python3 -I zap-step5-types.py <live step code> <out>
import sys
s = open(sys.argv[1]).read()
def swap(a, b):
    global s
    assert s.count(a) == 1, a
    s = s.replace(a, b)
swap("const hidden=(()=>{\n", """// Home types: ids of manufactured homes, any price. If the file can't be read the numbers still go out, without this test.
const TYPES = 'https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/claude/project-thread-29g67e/stats/home-types.json';
const typed = await (async () => { try { const j = await getJson(TYPES); return j && Array.isArray(j.mobile) && j.mobile.length ? j.mobile.map(String) : []; } catch (e) { return []; } })();
const hidden=(()=>{
""")
swap("  function mobile(l){return ", "  function mobile(l){return typed.indexOf(String(l.id))>=0||")
open(sys.argv[2], 'w').write(s); print(len(s))
