"""Builds the shared map look for both sites from standard.css. Run it here after any change:
     python3 -I build.py [path to the idx repository]
   Writes js/isg-mapstd-<hash>.js for northernwi.realestate, and map-standard.css and map-standard.js for idx.inter-state.realestate."""
import hashlib, pathlib, re, sys
here = pathlib.Path(__file__).resolve().parent; repo = here.parents[1]
read = lambda n: (here / n).read_text()
def small(css): return re.sub(r'\s*([{};,])\s*', r'\1', re.sub(r'\s+', ' ', re.sub(r'/\*.*?\*/', '', css, flags=re.S))).replace(';}', '}').strip()
std = small(read('standard.css'))
js = read('northernwi.js').replace("'__CSS__'", repr(std + small(read('northernwi.css'))))
name = 'isg-mapstd-%s.js' % hashlib.sha1(js.encode()).hexdigest()[:8]
for old in (repo / 'js').glob('isg-mapstd-*.js'): old.unlink()
(repo / 'js' / name).write_text(js); print('northernwi', name, len(js))
if len(sys.argv) > 1 and (here / 'idx.css').exists():
    out = pathlib.Path(sys.argv[1])
    (out / 'map-standard.css').write_text('/* Built from src/map-standard in the northernwi-realestate-site repository. Edit it there, never here. */\n' + std + '\n' + small(read('idx.css')) + '\n')
    (out / 'map-standard.js').write_text(read('idx.js')); print('idx written')
