"""Builds the shared map look for both sites from standard.css. Run it here after any change:
     python3 -I build.py [path to the idx repository]
   Writes js/isg-mapstd-<hash>.js for northernwi.realestate, and the marked block of site.css and site.js for idx.inter-state.realestate."""
import hashlib, pathlib, re, sys
here = pathlib.Path(__file__).resolve().parent; repo = here.parents[1]
read = lambda n: (here / n).read_text()
def small(css): return re.sub(r'\s*([{};,])\s*', r'\1', re.sub(r'\s+', ' ', re.sub(r'/\*.*?\*/', '', css, flags=re.S))).replace(';}', '}').strip()
std = small(read('standard.css') + read('lofty.css'))
# every color, size and typeface has one home: a name used anywhere is set in standard.css, and no site file carries its own status color
named = set(re.findall(r'(--isg-[\w-]+):', read('standard.css')))
for f in ('lofty.css', 'northernwi.css', 'search.css', 'idx.css', 'northernwi.js', 'idx.js', 'many.js'):
    lost = set(re.findall(r'var\((--isg-[\w-]+)', read(f))) - named; own = re.findall(r'(?i)#(?:22c55e|506caa|d85a30|ef9f27|283362|a9adb8)\b', read(f))
    if lost or own: sys.exit('%s: not in standard.css: %s %s' % (f, sorted(lost), own))
for f in ('northernwi.css', 'search.css', 'lofty.css', 'idx.css'):
    if ':has(' in read(f): sys.exit(f + ': no :has(), it slows every page; mark the element from the script')
fit = lambda t: t.replace('  __FIT__', read('fit.js').strip().replace('\n', '\n  ').join(['  ', ''])).replace('  __MANY__', read('many.js').rstrip())
js = fit(read('northernwi.js')).replace("'__SEARCH__'", repr(small(read('search.css')))).replace("'__CSS__'", repr(std + small(read('northernwi.css'))))
twice = [n for n in set(re.findall(r'^  function (\w+)\(', js, re.M)) if len(re.findall(r'^  function %s\(' % n, js, re.M)) > 1]
if twice: sys.exit('northernwi.js: function named twice, the last one silently wins: %s' % twice)
name = 'isg-mapstd-%s.js' % hashlib.sha1(js.encode()).hexdigest()[:8]
# older builds stay: a page may still name one
(repo / 'js' / name).write_text(js); print('northernwi', name, len(js))
if len(sys.argv) > 1:
    out = pathlib.Path(sys.argv[1])
    # the finished files are the last block of that site's own site.css and site.js, so the site still makes one request for each
    for f, text in (('site.css', std + '\n' + small(read('idx.css'))), ('site.js', fit(read('idx.js')).strip())):
        a, b = '/* MAP STANDARD START: built from src/map-standard in the northernwi-realestate-site repository. Edit it there, never here. */', '/* MAP STANDARD END */'
        was = (out / f).read_text(); cut = was.find(a)
        block = a + '\n' + text + '\n' + b
        # the block keeps its place in the file: other work may sit below it
        (out / f).write_text(was[:cut] + block + was[was.index(b) + len(b):] if cut >= 0 else was.rstrip() + '\n\n' + block + '\n')
    print('idx written')
