"""Puts isg-clickmap.js together: the styles and each map's shape go inside it, and the file is named by its hash.

    python3 -I src/clickmap/build.py        writes js/isg-clickmap-{hash}.js

The page loads that file at a pinned commit; it reads clickmap/*.json from the same commit.
"""
import glob, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))


def read(p): return open(p, encoding='utf-8').read()


css = re.sub(r'/\*.*?\*/', '', read(os.path.join(HERE, 'isg-clickmap.css')), flags=re.S).replace('\n', '')
ratio = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'clickmap', '*.json'))):
    d = json.loads(read(f)); ratio[os.path.basename(f)[:-5]] = round(d['H'] / d['W'], 4)
js = read(os.path.join(HERE, 'isg-clickmap.js'))
assert js.count('/*RATIO*/{}') == 1 and js.count("/*CSS*/''") == 1
js = js.replace('/*RATIO*/{}', json.dumps(ratio, separators=(',', ':'))).replace("/*CSS*/''", json.dumps(css))
h = 5381
for ch in js: h = ((h * 33) ^ ord(ch)) & 0xffffffff
for old in glob.glob(os.path.join(ROOT, 'js', 'isg-clickmap-*.js')): os.remove(old)
out = 'js/isg-clickmap-%08x.js' % h
open(os.path.join(ROOT, out), 'w', encoding='utf-8', newline='').write(js); print(out, len(js) // 1024, 'KB')
